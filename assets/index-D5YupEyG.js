(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=class extends Error{constructor(e){let t=Error,n=t.stackTraceLimit;n&&(t.stackTraceLimit=0),super(),n&&(t.stackTraceLimit=n),this.source=e}},t=class extends Error{constructor(e,t){try{var n=String(t instanceof Error?t.message:t)}catch{}super(n,{cause:t}),this.source=e}};function n(e){return e instanceof t?e.cause:e}var r=1024,i=2048,a=4096,o=8192,s=16384,c=1<<17,l=1<<18,u=1<<19,d=1<<22,f=1<<23,p=1<<20,m=1024,h=4096,g=1<<18,_=1<<21,v=1<<22,y={},b={},ee=Symbol(`refresh`),te=Set;function x(e){let t=e.pe;for(;t;)t.R|=32,x(t),t=t.Ge}var ne;function re(e){try{e()}catch(e){ne||=[e],E()}}function ie(e){let t=ne;if(ne=void 0,t&&!e)throw t[0]}function ae(e,t=!1,n){let r=e.R;if(r&64)return;t&&(n||e.T===null||e.T.me===null&&e.T.Le===null||ae(e,!1,!0),e.R=r|64,e.X&&(sn(e),(e.m&1&&e.T?.Re!=null||r&2048||wt.length)&&E()));let i=n?e.T.me:e.pe;for(n?e.T.me=null:e.pe=null;i;)i.l&=-33,Vt(i,w),Zt(i),i.Me=i,ae(i,!0),i=i.Ge;if(n||(e.be=0),t&&!n&&!(r&32)&&e._parent!==null&&!(e._parent.R&64)){let t=e.Me,n=e.Ge;t===null?e._parent.pe=n:t.Ge=n,n!==null&&(n.Me=t),e.Me=null}if(se(e,n),t&&e.ze){let t=e.ze;e.ze=void 0,re(t)}}function oe(e,t){let n=e.pe;t.Me=null,t.Ge=n,n!==null&&(n.Me=t),e.pe=t}function se(e,t){let n=t?e.T.Le:e.ke;if(n){if(t?e.T.Le=null:e.ke=null,Array.isArray(n))for(let e=n.length-1;e>=0;e--)re(n[e]);else re(n)}}function ce(e,t){for(;e.l&4&&e._parent;)e=e._parent;if(e.id!=null)return de(e.id,t?e.be++:e.be);throw Error()}function le(e){return ce(e,!0)}function ue(e,t,n){return e?.id??(t?n?.id:n?.id==null?void 0:le(n))}function de(e,t){let n=t.toString(36),r=n.length-1;return e+(r?String.fromCharCode(64+r):``)+n}function fe(){return Dn?O:null}function pe(){return O}function me(e,t=O){return t&&(t.ke?Array.isArray(t.ke)?t.ke.push(e):t.ke=[t.ke,e]:t.ke=e),e}function he(e){return!!(e.R&64)}function ge(e=!0){ae(this,e),ne&&!D.Y&&ie()}function _e(e){let t=O,n=e?.transparent??!1,r={id:ue(e,n,t),l:n?4:0,R:0,Qe:!0,Ke:t?.Qe?t.Ke:t,pe:null,Ge:null,Me:null,ke:null,A:t?.A||b,be:0,T:null,_parent:t,dispose:ge};return t&&oe(t,r),r}function ve(e,t){let n=_e(t);return vr(n,()=>e(ge.bind(n,!0)))}var ye=null,be=null,xe=null,Se=null,Ce=null,we=null,Te=null,Ee=null,De=null,Oe=null,ke=null,Ae=null,je=null,Me=null;function Ne(e,t){je=e,Me=t}var Pe=null,Fe=null,Ie=null,Le=null,Re=null,ze=null,Be=void 0,Ve=[];function He(e,t=null){let n={ln:[],rn:[[],[]],fn:[],eo:null,_parent:t,P:e,Pe:null,tt:0,nt:!1,nn:null,Ue:!1,un:!1,I:null};return e||Ve.push(n),n}var Ue=null,S=null,We=null;function Ge(e,t){if(D.Y&&!t||S!==null)return Je(e);We===null?We=qe(e):Ye(qe(e),We),E()}function C(e){return e.T.Re=qe(e.T.Re)}function Ke(e){return e=qe(e),Ve.indexOf(e)===-1?null:e}function qe(e){for(;e.eo!==null;)e=e.eo;return e}function Je(e){let t=e&&Ke(e),n=S;n===null?(e===null||t)&&(S=t||He(!1)):t&&Ye(t,n),D.Y||E()}function Ye(e,t){e=qe(e),t=qe(t),e===t||e.P||t.P||(e.eo=t,t.tt+=e.tt,t.nt||=e.nt,Ct(t.ln,e.ln),Ct(t.rn[0],e.rn[0]),Ct(t.rn[1],e.rn[1]),Ct(t.fn,e.fn),e.I!==null&&Ct(t.I??=[],e.I),Ve.splice(Ve.indexOf(e),1))}function Xe(e){return e.tt!==0||Qe(e.ln,e)||!!Ce?.(e)}var Ze=null;function Qe(e,t,n){for(let r=0;r<e.length;r++){let i=e[r];if(!(!(i.m&1)||i.R&64||i.l&8192||i.T.Re!==null&&C(i)!==t||n&&!n(i,t))){if(i.i===1){if($e(i,Ze??t))return!0}else for(let e=i.o;e!==null;e=e.t){let n=e.u;if((n.i===1&&n.m&1||n.R&2048||n.l&16384&&n.m===1)&&(e.Ne===n.de||n.T?.U!=null)&&!(n.R&64)&&$e(n,Ze??t))return!0}}}return!1}function $e(e,t){return!Oe?.(e)&&!(e.R&32&&et(e,t))}function et(e,t){for(;e?.R&32;)e=e._parent;return e?.l&256&&e.T?.Re!=null&&C(e)===qe(t)}var tt=[];function nt(e){tt.push(e)}var rt=[];function it(e){Vt(e,w),e.R&=-4,rt.push(e)}function at(e,t){e.l|=256,ot(e,t)}function ot(e,t){let n=Mn(e);n.Re!==t&&(n.Re=t,t.ln.push(e))}function st(e,t){for(let n=e.pe;n!==null;n=n.Ge)n.T?.Re?.P||(n.X!==void 0&&(n.l&256||at(n,t),n.l|=p),st(n,t))}var w={et:Array(2e3).fill(void 0),p:!1,Fe:0,Et:0},T=0,ct=!1,lt=!1,ut=!1,dt=0,ft=0,pt=0;function mt(e){pt=e}function E(){lt?vt():ct||(ct=!0,!dt&&!D.Y&&queueMicrotask(Ft))}var ht=Symbol.for(`solid-js/root-error-hook`),gt=`[REACTIVITY_HALTED]`;function _t(e){if(lt)return;lt=!0,ie(!0);let t=gt,n=e!==void 0&&globalThis.reportError;n||e===void 0?console.error(t):console.error(t,e),n&&n(e)}function vt(){ut||(ut=!0,console.error(gt))}var yt=class e{rn=[[],[]];Y=!1;flush(){if(!this.Y){this.Y=!0,ar(),Ue=null,We=null;try{nn(),Wt(w,e._e),this.settle(),T++,ct=w.Et>=w.Fe||wt.length!==0,this.run(1),this.run(2)}finally{this.Y=!1,We=null}}}settle(){xe?.()&&Wt(w,e._e);let t=S;S=null,be?.(t);let n=t!==null&&!t.P?qe(t):null;if(n!==null){let e=wt.length;for(let t=0;t<e;t++){let e=wt[t];if(!(e.l&2304)&&(e.T===null||e.T.Re===null||!e.T.Re.P)){if(e.ue===y&&e.m&4&&e.i!==1)continue;if(e.ue!==y&&!(e.m&5)&&e.T?.me==null&&e.T?.Le==null&&!e.T?.Te&&hr(e,e.le,e.ue)){e.ue=y,e.l&=-129;continue}at(e,n)}e.l&128&&st(e,n)}wt.length=0,je?.(n),rt.splice(0)}else{Pt();for(let e=0;e<tt.length;e++){let t=tt[e];t.T?.U==null&&!t.Ae&&Xt(t)}}tt.length&&=0;let r=this.rn;this.rn=[[],[]];for(let e=Ve.length-1;e>=0;e--){let t=Ve[e];Xe(t)||(Ve.splice(e,1),Se?.(t),xt(t),e=Ve.length)}Me?.();let i=n&&Ke(n);Pe?.(i);let a=i!==null;for(let e=0;e<2;e++)a&&Ct(i.rn[e],r[e]),this.rn[e]=a||this.rn[e].length?[].concat(a?[]:r[e],this.rn[e]):r[e];if(rt.length!==0){let e=rt.splice(0).sort((e,t)=>e.he-t.he);for(let t=0;t<e.length;t++)e[t].R&64||kn(e[t])}ke?.()}run(e){let t=this.rn[e-1];t.length&&(this.rn[e-1]=[],It(t,e))}enqueue(e,t,n=Ue){e&&(n?.P?n:this).rn[e-1].push(t),E()}notify(e,t,n,r){return Ee?.(e,n&t,r)?!0:t&1?(n&1&&Ue===null&&Je(null),!0):!1}};function bt(e){let t;for(let n=0;n<e.fn.length;n++){let r=e.fn[n],a=r.T?.U?.source;if(!(r.R&64||r.m&2&&(r.i||!(r.l&8388608))&&a!==r&&(a?.m??2)&2)&&r.R&2048){t=1,e.P||(r.R&=~i),r.Ae=!1;for(let e=r.pe;e!==null;e=e.Ge)e.i&&(e.Ae=!1);we?.(r),Lt(r)}}return e.fn.length=0,t}function xt(e){let t=bt(e);for(let t=0;t<e.ln.length;t++){let n=e.ln[t];n.T.Re!==null&&C(n)===e&&(n.T.Re=null,Nt(n))}t?D.rn[1].push(()=>St(e)):St(e)}function St(e){for(let t=0;t<2;t++)Ct(D.rn[t],e.rn[t]),e.rn[t]=[]}function Ct(e,t){for(let n=0;n<t.length;n++)e.push(t[n])}var wt=[];function Tt(e,t){t.fn.push(e),e.R|=i}function Et(e){wt.push(e),D.Y||er()}var Dt=0;function Ot(){Dt++}function kt(e){e.we=Dt;let t=!!(e.l&512)&&e.T?.De!==void 0;for(let n=e.o;n!==null;n=n.t){let r=n.u;r.R&4&&n.Ne===r.de&&(n!==r._||!e.X)&&(r.R|=a),t&&r.l&8?r.R|=256:(Lt(r),r.R&8388608&&Ut(r._parent,1))}}function At(e){e.Ae=!0,D.enqueue(e.i,e.W??=yt.q.bind(null,e))}function jt(e){return e.ue!==y&&(e.le=e.ue,e.ue=y)}function Mt(e){return!(e.m&4)&&!!e.T?.Ee&&!e.T.Ve&&(e.ue=y,!0)}function Nt(e){if(!e.X){e.l&=-385,jt(e);return}let t=!!(e.m&1)&&(e.ue===y||Mt(e)),n=e.l&_;if(!t&&e.T&&(e.T.Te=null),e.l=t?e.l&-1048833|m:e.l&-3147137,n){let t=e.ue;e.ue=y,e.ie=T+1,Tn(e,2,t)}else jt(e)&&(e.m&=-5,e.T!=null&&(e.T.Ve=!1,e.T.je=y),e.i&&e.i!==3&&At(e));e.Ie=!1,e.R&=~r,e.T?.U??Xt(e),e.m&1||(e.m&=-5),t||e.T==null||e.T.me===null&&e.T.Le===null||yt.Ce(e,!1,!0)}function Pt(){for(let e=0;e<wt.length;e++){let t=wt[e];t.l&2304||Nt(t)}wt.length=0}var D=new yt;function Ft(e){if(ft>0)return e?e():void 0;if(e){dt++;try{return e()}finally{try{Ft()}finally{dt--}}}if(!D.Y&&!lt){for(;ct;)D.flush();ie()}}function It(e,t){for(let n=0;n<e.length;n++)e[n](t)}function Lt(e){w.Fe>e.he&&(w.Fe=e.he),zt(e,w)}function Rt(e,t){let n=(e._parent?.Qe?e._parent.Ke?.he:e._parent?.he)??-1;n>=e.he&&(e.he=n+1);let r=e.he,i=t.et[r];if(i===void 0)t.et[r]=e;else{let t=i.We;t.ve=e,e.We=t,i.We=e}r>t.Et&&(t.Et=r)}function zt(e,t){let n=e.R;n&12||(n&1?e.R=n&-4|10:(e.R=n|8,t.p&&Ut(e)),n&16||Rt(e,t))}function Bt(e,t){let n=e.R;n&28||(e.R=n|16,Rt(e,t))}function Vt(e,t){let n=e.R;if(!(n&24))return;e.R=n&-25;let r=e.he;if(e.We===e)t.et[r]=void 0;else{let n=e.ve,i=t.et[r],a=n??i;e===i?t.et[r]=n:e.We.ve=n,a.We=e.We}e.We=e,e.ve=void 0}function Ht(e){if(!e.p){e.p=!0;for(let t=0;t<=e.Et;t++)for(let n=e.et[t];n!==void 0;n=n.ve)n.R&8&&Ut(n)}}function Ut(e,t=2){let n=e.R;if(!((n&3)>=t)){e.R=n&-4|t;for(let t=e.o;t!==null;t=t.t)Ut(t.u,1)}}function Wt(e,t){for(e.p=!1,e.Fe=0;e.Fe<=e.Et;e.Fe++){let n=e.et[e.Fe];for(;n!==void 0;)n.R&8?t(n):Gt(n,e),n=e.et[e.Fe]}e.Et=0}function Gt(e,t){Vt(e,t);let n=e.he;for(let t=e.C;t;t=t.G){let e=t.S;e.X&&e.he>=n&&(n=e.he+1)}if(e.he!==n){e.he=n,Kt(e,n);for(let n=e.o;n!==null;n=n.t)n.u!==e._parent&&Bt(n.u,t)}}function Kt(e,t){for(let n=e.pe;n;n=n.Ge)if(n.Qe)Kt(n,t);else if(n.he<=t){let e=n.R&24;Vt(n,w),n.he=t+1,e&&(e&8?zt:Bt)(n,w),Kt(n,t+1)}}var qt;function Jt(e){qt=e}function Yt(e){let t=e.S,n=e.G,r=e.t,i=e.en;return r===null?t.Ze=i:r.en=i,i===null?(t.o=r,r===null&&(t.l&4096?qt(t):t.T?.Ye&&re(t.T.Ye),t.X&&t.l&32&&!(t.R&32)&&!(t.m&1)&&(Qt?Qt.push(t):en(t)))):i.t=r,n}function Xt(e){let t=e._,n=t===null?e.C:t.G;if(n!==null){do n=Yt(n);while(n!==null);t===null?e.C=null:t.G=null}}function Zt(e){e.C&&(e._=null,Xt(e))}var Qt=null,$t=e=>Qt=e;function en(e){Vt(e,w),Zt(e),ae(e,!0)}var tn=new te;function nn(){if(tn.size!==0){for(let e of tn)!e.o&&e.l&32&&!(e.m&1)&&!(e.R&96)&&en(e);tn.clear()}}function rn(e,t){let n=t._;if(n!==null&&n.S===e)return;let r=null,i=t.R&4;if(i&&(r=n===null?t.C:n.G,r!==null&&r.S===e))return r.Ne=t.de,t._=r;let a=e.Ze;if(a!==null&&a.u===t&&(!i||a.Ne===t.de))return;let o=t._=e.Ze={S:e,u:t,G:r,en:a,t:null,Ne:t.de};n===null?t.C=o:n.G=o,a===null?e.o=o:a.t=o,Ot()}function an(e,t){return!e.T?.se?.has(t)&&((Mn(e).se??=new te).add(t),!0)}function on(e,t){let n=e.T?.se;return n?.delete(t)?(n.size||(e.T.se=void 0),!0):!1}function sn(e){e.T!==null&&(e.T.Ee=null)}function cn(e){e.T!==null&&(e.T.se=void 0)}function ln(e,t){for(let n=e.C;n;n=n.G){let e=n.S;if(!(e.R&64)&&(e===t?e.m&1:e.T?.se?.has(t)))return!0}return!1}function un(e,t){Mn(e).fe=!0,t.source&&an(e,t.source),e.m&2||dn(e,t.source,t)}function dn(t,n,r){if(!n){t.T!==null&&(t.T.U=null);return}let i=r instanceof e&&r.source===n?r:t.T?.U;Mn(t).U=i instanceof e&&i.source===n?i:new e(n)}function fn(e,t){for(let n=e.o;n!==null;n=n.t)t(n.u,n)}function pn(e,t){let n=new te,r=e=>{let i=n.has(e);t(e,i)!==!1&&!i&&(n.add(e),fn(e,r))};fn(e,r)}function mn(e){e.X&&e.l&32&&!e.o&&!(e.R&32)&&!(e.m&1)&&(e.R&8?e.R|=d:en(e))}function hn(e){let t;if(pn(e,(e,n)=>{!n&&!e.o&&e.l&32&&(t??=[]).push(e)}),t)for(let e of t)mn(e)}function gn(e,n,r){return!(e.l&256||r&&e.R&16384&&D.Y&&!e.rr)||Ue?!1:(cn(e),e.T&&(e.T.fe=!1),(e.m&=6)&2||dn(e),e.ue=n instanceof t?n:new t(e,n),e.l|=128|_,vn(e),E(),!0)}function _n(e,t){let n=!1;pn(e,(e,r)=>{!r&&e.T?.U===t&&(Lt(e),n=!0)}),n&&E()}function vn(e,t=e){on(e,t);let n=!1,r;if(pn(e,(i,a)=>{if(a||t!==e&&ln(i,t)||!on(i,t))return!1;i.ie=T;let o=i.T?.se?.values().next().value,s=i.m&2;o?s||dn(i,o):(i.m&=-2,s||dn(i),i.l&256&&!(t.m&1)&&Je(C(i)),i.T?.fe?(Lt(i),n=!0):je&&i.rr?.st(),i.T!==null&&(i.T.fe=!1),!i.o&&i.l&32&&(r??=[]).push(i),Le?.(i,e))}),r)for(let e of r)mn(e);n&&E()}function yn(e){return typeof e==`object`&&!!e&&typeof e.then==`function`}function bn(e){let t=e.T?.Se;t!=null&&(e.T.Se=null,t())}function xn(e,t,n,r,i){try{n(t)}catch(e){return i(e),!1}return e.l&256||(e.T.Te=null,e.l&=~m),r&&wn(e,!0),!0}function Sn(t,n,r,i){let a=!1,o=!1;if(typeof n==`object`&&n&&Jn(()=>{a=n[Symbol.asyncIterator],o=!a&&yn(n)}),!o&&!a)return t.T!==null&&(t.T.Ee=null),t.Ie=!1,n;Mn(t).Ee=n,t.T.ce=pt||0x7fffffff,t.T.se=void 0;let s,c=r=>{if(t.T?.Ee!==n)return;let a=r instanceof e;a&&t.Ie?(sn(t),un(t,r),t.ie=T):((a||!gn(t,r))&&(Tn(t,a?1:2,r),a||ae(t,!1,!0)),a&&vn(t),t.ie=T,a||hn(t),i?.(r,a))},l=(e,i)=>{if(t.T?.Ee!==n||t.R&2)return;let a=Ie&&wt.some(e=>e.ue!==y),o=t.m&4;if(wn(t),r){if(!r(e,o,c))return}else gr(t,()=>e);t.ue===y&&(t.Ie=!1,Xt(t)),vn(t),E(),(i||!a)&&Ft(),i?.()},u=()=>t.l&32&&!t.o&&!(t.m&1)?(en(t),!0):!1,d=(e,r)=>{let i=e[Symbol.asyncIterator](),a=!1,o=!1,d=!r,f=()=>{if(!o){o=!0;try{let e=i.return?.();yn(e)&&e.then(void 0,()=>{})}catch{}}};me(f,r),Mn(t).Se=f;let p=()=>{try{u()||m()}catch(e){c(e)}},m=()=>{let e,r,f=!1,h=!1,g=!0,_=i.next();if((yn(_)?_:{then:e=>void e(_)}).then(r=>{if(g&&d)e=r,f=!0,r.done&&(o=!0);else if(t.T?.Ee!==n)return;else r.done?(o=!0,a?(E(),Ft()):l(void 0),u()):(a=!0,l(r.value,p))},e=>{g&&d?(r=e,h=!0):t.T?.Ee===n&&(o=!0,c(e),u())}),g=!1,h){if(o=!0,c(r),d)throw r;return!0}return f&&!e.done?(s=e.value,a=!0,m()):f&&e.done},h=m();return d=!1,a||h},f=null,p=(e,t)=>{let n=!1;if(typeof e==`object`&&e&&Jn(()=>{n=e[Symbol.asyncIterator]}),!n)return!1;s=void 0;let r=d(e,t);return t||(f=r),!0};if(o){let e=!1,r=!1,i,a=!0;if(n.then(r=>{if(a)s=r,e=!0;else{try{if(t.T?.Ee===n&&!(t.R&64)&&p(r,t))return;l(r)}catch(e){c(e)}u()}},e=>{a?(i=e,r=!0):(c(e),u())}),a=!1,r)throw c(i),i;e?p(s)||(t.Ie=!1):f=!1}if(a&&p(n),f!==null){if(!f){if(t.Ie)return t.le;throw new e(O)}t.Ie=!1}return s}function Cn(e,t=!1){e.T?.se&&cn(e),e.T?.fe&&(e.T.fe=!1),e.m=t?0:e.m&4,e.T?.U&&dn(e);let n=Vn(e);n&&n.call(e)}function wn(e,t=!1){let n=e.T?.se;n&&(n.delete(e),n.size)?(e.T.fe=!1,t&&(e.m=1),dn(e,n.values().next().value)):Cn(e,t)}function Tn(n,r,i){r===2&&!(i instanceof t)&&!(i instanceof e)&&(i=new t(n,i));let a=r===1&&i instanceof e&&i.source;a?(n.m&2&&(n.T.Te=n.T.U),an(n,a)):cn(n),n.m=r|(r===2?n.m&12?8:0:r===1&&n.m&8?4:n.m&4),a?dn(n,a,i):Mn(n).U=i;let o=Vn(n);o?o.call(n):En(n,r,i)}function En(t,n,r){let i=n===1&&r instanceof e&&r.source;fn(t,(e,a)=>{e.ie=T,e.l&16384||n===1&&a.Ne!==e.de?(n!==1&&on(e,t)&&vn(e,t),Lt(e),E()):i&&e.T?.se?.has(i)?Ue===null&&(e.l&2304)==256&&D.Y&&!De?.(e,i.ie===T)&&Je(C(e)):(i||n!==1&&(e.T?.U!==r||e.T?.se))&&(Et(e),n!==1||(e.l&2304)!=256||e.i||Je(C(e)),Tn(e,n,r),e.rr?.st(n,r))})}yt._e=e=>{e.i===3?(Vt(e,w),e.Ae=!0,D.enqueue(2,e.Z)):e.R&32&&!(e.R&65536)?it(e):kn(e)},yt.Ce=ae;var Dn=!1,O=null,On;function kn(t,n=!1){Ot();let r=t.i,f,p=Ue,m=ye&&(On=n&&(p||On)),h=t.l&_;if(!n){if(Vt(t,w),t.T!==null&&(t.T.Ee=null,bn(t)),t.l&256){let e=C(t);e.P||t.l&524288||(t.l&8421376?e!==S&&!(t.m&4||t.l&1048576)&&(t.ue!==y&&kt(t),t.ue=y,t.l&=-257):Ge(e,De?.(t,t.m&4)))}if(r===3||t.l&128){let e=Qt;$t(f=[]),ae(t),$t(e)}else(t.pe!==null||t.ke!==null)&&Ln(t);t.l&2097152&&(t.ue=y,t.l^=_)}let g=t.m&4,v=t.m&2&&t.T?.U,b=!!(t.m&1)&&t.T?.se,ee=t.T?.se?.has(t),te=!1,x=!!(t.R&8192)&&!(t.T!==null&&!t.T.Ve&&(t.m&1||t.ue!==y&&!t.T.Ht&&!(t.R&1024))),ne=O;O=t,t._=null,t.de++;let re=t.R&d;t.R=4|t.R&(32|o),t.ie=T;let ie=t.ue===y?t.le:t.ue,oe=t.he,se=!1,ce=!1,le=Dn;Dn=!0;try{if(t.l&64)ie=t.X(ie),t.T!==null&&(t.T.Ee=null),t.Ie=!1;else{let e=t.T?.Ee,n=t.X(ie),r=typeof n==`object`&&!!n,i=t.T?.Ee!==e;ie=i||!r?n:Sn(t,n),!i&&!r&&(t.T!==null&&(t.T.Ee=null),t.Ie=!1)}t.m===0&&t.T===null||Cn(t,n)}catch(n){let r=n instanceof e;if(r&&t.Ie)un(t,n);else if((r||!(te=gn(t,n,!0)))&&(r&&(Mn(t).fe=!0),Tn(t,r?1:2,n),r&&ee&&!t.T?.Ee&&vn(t)),(r||te)&&b)for(let e of b)e!==t&&!(t.T?.se?.has(e)&&(e.m&1||ln(t,e)))&&vn(t,e)}finally{if(Dn=le,se=(t.R&a)!==0,ce=!!(t.R&(m?p||r||!(t.m&1)?128|s:0:128)),t.R=t.R&(96|i|s|c|l|u)|(n?t.R&256:0),O=ne,f)for(let e of f)mn(e);t.T!==null&&(t.T.Ve=x&&!!(t.m&1))}if(t.R&64){Zt(t),sn(t);return}let ue=!!t.T?.U||te;if(!ue){let e=t.ue===y,i=e?t.le:t.ue,a=S??We,o=e&&g&&!r||!!t.T?.Te||!!(v&&a)||!!h||!hr(t,i,ie);if(r&&o&&!(t.R&262144&&!t.Ae&&Object.is(t.ge,ie))&&e&&(t.Ae=!t.T?.U,n||D.enqueue(r,t.W??=yt.q.bind(null,t),null)),!ue){if(o)(n?!(a!==null&&(ce||In(ne)?.R&128)):r&&t.ue===y)?t.le=ie:(t.ue=ie,v&&(t.T.Te=v),n&&(at(t,a),t.m|=4,De?.(t,!m&&S))),t.o!==null&&kt(t);else if(t.he!=oe)for(let e=t.o;e!==null;e=e.t)Bt(e.u,w)}if(!o&&!t.T?.U&&(v&&_n(t,v),b))for(let e of b)e!==t&&vn(t,e);ee&&!(t.m&5)&&vn(t)}if(n&&ce&&t.m&1){let e=S??We;e&&!e.P&&(r&&De?.(t)===2||at(t,e))}t.T?.U||t.ue!==y||r&&t.Ae||(n||r===3?Xt(t):nt(t)),(t.ue!==y||t.T!==null&&(t.T.me!==null||t.T.Le!==null)||t.m&5&&(!n||t.m&1))&&(t.l|=128,Et(t)),se&&(Lt(t),E()),re&&mn(t)}function An(e){if(!(e.R&68)){if(e.R&1)for(let t=e.C;t;t=t.G){let n=t.S;if(n.X&&An(n),e.R&2)break}(e.R&2||e.T?.U&&e.ie<T&&!e.T?.Ee)&&kn(e),e.R&=376|r|i|s|c|l|u}}function jn(e,t){let n=t?.transparent??!1,r=typeof t==`object`&&!!t&&`loadingValue`in t,i={id:ue(t,n,O),l:(n?4:0)|!!t?.ownedWrite|(!O||t?.lazy?32:0)|(t?.sync?64:0)|(t?.ae?2:0)|(t?.xe??0),ye:t?.equals??Gn,ke:null,A:O?.A??b,be:0,X:e,le:r?t.loadingValue:void 0,he:0,ve:void 0,We:null,C:null,_:null,de:0,o:null,Ze:null,_parent:O,Ge:null,Me:null,pe:null,R:t?.lazy?512:0,m:r?0:4,ie:T,ue:y,we:-1,Ie:r,T:null};return t?.unobserved&&(Mn(i).Ye=t.unobserved),Un(i,t),i}function Mn(e){return e.T??={Ee:null,Se:null,U:void 0,fe:void 0,se:void 0,Ye:void 0,De:void 0,me:null,Le:null,Re:null,Ve:!1,je:y,Be:-1,ce:0,Ue:!1,I:0,Te:null}}function Nn(e,t){e.R|=128,(t.m&4||e.i!==1)&&Ge(C(t),!e.i&&e.m&4||De?.(e))}function Pn(e,t){let n=Fe&&e.l&32768,r=ye&&Ue!==null;if(!(n&&ze(e,t))&&!((!r||e.m&4&&t.m&1)&&!n&&(!(e.l&1<<23)||t.l&1024))){let i=C(t);if(r&&Ue.over&&qe(Ue.over)===i&&!n)return!1;if(!(!r&&i===S&&!n||Fn(e,i)))return Tt(e,i),(r||n)&&Te(e,t),!0}return Nn(e,t),!1}function Fn(e,t){return(e.m&4||e.l&1048576)&&e.l&256&&C(e)===t}function In(e){return e!==null&&e.Qe?e.Ke:e}function Ln(e){x(e);let t=Mn(e);t.Le=e.ke,t.me=e.pe,e.ke=null,e.pe=null,e.be=0}function Rn(e,t,n,r,i){let a=i?.transparent??!1,o={id:ue(i,a,O),l:r<<23|(a?4:0)|!!i?.ownedWrite|(i?.sync?64:0)|(i?.xe??0),ye:!1,ke:null,A:O?.A??b,be:0,X:e,le:void 0,he:0,ve:void 0,We:null,C:null,_:null,de:0,o:null,Ze:null,_parent:O,Ge:null,Me:null,pe:null,R:512,m:4,ie:T,ue:y,we:-1,Ie:!1,Ae:!1,ge:void 0,qe:t,Je:n,ze:void 0,i:r,T:null};return i?.unobserved&&(Mn(o).Ye=i.unobserved),Un(o,Hn),o}var zn=null;function Bn(e){zn=e}function Vn(e){return e.i?zn:null}var Hn={lazy:!0};function Un(e,t){e.We=e;let n=O?.Qe?O.Ke:O;O&&oe(O,e),n&&(e.he=n.he+1),Be?.(e),!t?.lazy&&kn(e,!0)}function Wn(e,t){let n={ye:t?.equals??Gn,l:+!!t?.ownedWrite|(t?.ae?2:0),le:e,o:null,Ze:null,ie:T,ue:y,we:-1,T:null};return t?.unobserved&&(Mn(n).Ye=t.unobserved),n}function Gn(e,t){return e===t}function Kn(e,t,n,r,i){return{ye:t,l:1|h,le:e,o:null,Ze:null,ie:T,ue:y,we:-1,T:null,O:n,Xe:r,acc:i,px:void 0,pxv:void 0}}var qn=null;function Jn(e,t){let n=Dn;Dn=!1;try{return e()}finally{Dn=n}}var Yn=0;function Xn(e){Yn++;try{Jn(e)}finally{Yn--}}function Zn(e,t){if(e.R&512)e.R&=-513,kn(e,!0);else if(e.R&64&&e.l&32){let t=e._parent;if(t!==null){if(t.R&64){e.l&=-33;return}e.R&32||oe(t,e)}kn(e,!0)}}function Qn(e,t){return!t||e.ue===y||t.l&16}var $n=!1;function er(){$n=!0}function tr(e){return D.Y||e.ue===y||e.l&4194304?y:e.l&256?e.T.Be===T?e.T.je:y:e.le}function nr(e){let t=e.T;t.Be!==T&&(t.je=e.ue,t.Be=T,$n=!0)}var rr=[];function ir(e){return e.R|=a,!0}function ar(){if($n=!1,rr.length!==0){for(let e of rr)e.l&=~v;rr.length=0}}function or(e,t){e.he>=w.Fe||e.R&1?(Ut(t),Ht(w),An(e)):t.l&65536&&An(e);let n=e.he;e._parent===t?e.R|=f:n>=t.he&&Kt(t,t.he=n+1)}function sr(){return O.R&i}function cr(e){let t=O;if(t?.Qe&&(t=t.Ke),qn!==null)return qn(e,t);if(typeof e.X==`function`&&Zn(e),!e.X&&e.T?.De===void 0&&(!$n||e.ue===y)&&!(e.l&2048))return t&&(Dn&&rn(e,t),e.l&256&&!(t.l&16)&&Pn(t,e))||!t||e.ue===y||t.l&16||e.ue===e.le&&Object.is(e.ue,e.le)?e.le:(dr(t),e.ue);let n=!1,r;if(t&&(Dn&&(r=rn(e,t),e.X&&or(e,t)),e.l&256&&!(e.l&2048)&&!(t.l&16)&&(e.m&4?Nn(t,e):n=Pn(t,e))),e.m&1&&!n){if(t){if(!(t.l&16||Yn&&!Dn)||e.m&4)throw!Dn&&e!==t&&rn(e,t),e.T?.U}else if(e.m&4)throw e.T?.U}if(e.X&&e.m&2){if(r&&e.ie<T&&!(e.R&32))return kn(e),cr(e);throw!n&&e.l&2097152&&ur(e,t),e.T?.U}(n||!t)&&lr(e);let i=ur(e,n?null:t);return!t&&typeof e.X==`function`&&e.l&32&&!(e.m&1)&&!e.o&&(tn.add(e),E()),i}function lr(e){if(e.T?.Te)throw e.T.Te}function ur(t,n){if(t.ue!==y&&t.m&4&&(!n||n.l&16)){if(Yn>0){let e=In(O);if(e&&t.l&256&&Fn(e,C(t)))return t.ue}throw new e(null)}let r=n&&$n?tr(t):y;if(r!==y)return ir(n),r;if(Qn(t,n))return t.le;if(dr(n,t),t.l&2097152)throw t.ue;return t.ue}function dr(e,t){t?.m&4||(e.R|=s)}function fr(e,t){return S===null||Fn(e,S)||(t?.l&2304)==256?!1:(Tt(e,S),!0)}function pr(e){D.Y||e.l&4194304||(e.l|=v,rr.push(e))}var mr=null;function hr(t,n,r){if(t.ye===Gn)return n===r;try{return t.ye&&t.ye(n,r)}catch(n){if(!(n instanceof e))return Tn(t,2,n),!0}}function gr(e,t){mr!==null&&mr(e);let n=e.ue===y?e.le:e.ue;if(typeof t==`function`&&(t=t(n)),e.l&256&&Je(C(e)),!(e.m&4||e.T?.Te||!hr(e,n,t)))return t;let r=e.ue!==y;return r?e.l&256&&!D.Y&&nr(e):Et(e),e.ue=t,O!==null&&pr(e),e.X!==void 0&&(e.ie=T),r&&e.we===Dt||(kt(e),E()),t}function _r(e,t){let n=e.l&256&&!(e.R&1024)&&C(e)!==S;if(n&&typeof t==`function`){let n=t(e.le);t=()=>n}return e.m&2&&(e.T.Te=e.T.U,Tn(e,0)),t=gr(e,t),e.l&=~_,n?(e.R=e.R&-2|2,zt(e,w),E()):e.ue!==y&&(e.R|=r),t}function vr(e,t){let n=O,r=Dn;O=e,Dn=!1;try{return t()}finally{O=n,Dn=r}}function yr(e,t=!0){try{return e()}finally{}}var br=null;function xr(e,t,n,r){let i=Rn(e,t,n,r?.user?2:1,r);kn(i,!0),r?.defer?jt(i):i.ue===y&&(i.T?.Re?.P||i.i===2||r?.schedule?D.enqueue(i.i,wr.bind(null,i),i.T?.Re):wr(i,0))}function Sr(){let e=this.m,t=this.T?.U;if(e&2){if(D.notify(this,1,0),this.i===2){this.m&2&&At(this);return}Cr(this,n(t))}else this.i===2?e&1&&this.Ae&&!t?.source?.T?.Ve&&(Mn(this).fe=!(this.Ae=!1)):this.i===1&&D.notify(this,3,e,t)}function Cr(e,t,n){if(!D.notify(e,2,2))throw _t(t),t}function wr(e,r){if(!e.Ae||e.R&64||r&&Ae?.(e)||r&&Re?.(e))return;if(e.m&2&&e.i===2){let t=n(e.T?.U);e.ge=e.le,e.Ae=!1;try{e.Je?e.Je(t,()=>{let t=e.ze;e.ze=void 0,t?.()}):console.error(t)}catch(t){Cr(e,t)}return}let i=e.T?.U==null,a=e.ze;e.ze=void 0;try{a?.(),e.ze=e.qe(e.le,e.ge)}catch(n){Mn(e).U=new t(e,n),e.m|=2,Cr(e,n)}finally{e.ge=e.le,e.Ae=!1,i&&Xt(e)}}yt.q=wr;function Tr(e,t){let n=!1,r,i=()=>{if(!a.Ae||a.R&64||Ae?.(a))return;let e=Dt;n=!1;try{a.Ae=!1,kn(a)}finally{}for(let t=a.C;t!==null;t=t.G){let o=t.S;if(o.ue!==y&&!(o.l&2048)&&(o.ue!==o.le||!Object.is(o.ue,o.le))){if(o.l&256)n||(n=!0,C(o).rn[1].push(r||=()=>{n&&(a.Ae=!0,i())}));else if(o.we<=e||o.X){Lt(a),E();break}}}},a=jn(()=>{let t=a.ze;a.ze=void 0,t?.();let n=yr(e);a.ze=n},{...t,lazy:!0});a.ze=void 0,a.l=a.l&-33|16,a.Ae=!0,a.i=3,a.Z=i,Lt(a),E()}Bn(Sr);var Er=Symbol(0),Dr=Symbol(0),k=Symbol(0),Or=Symbol(0),kr=Symbol(0),Ar=new WeakSet,jr=!1;function Mr(e){return jr&&Ar.has(e)}function Nr(e){if(A(e)){if(e[k]!==void 0)return;jr=!0,Ar.add(e)}}function Pr(e){if(Array.isArray(e))for(let t=0,n=e.length;t<n;t++)Nr(e[t]);else for(let t in e)Nr(e[t])}var Fr=Object.prototype,Ir=new WeakMap;function A(e){if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);if(t===Fr||t===null||Array.isArray(e))return!0;let n=Ir.get(t);return n===void 0&&(n=Object.prototype.toString.call(e)===`[object Object]`&&(typeof Node>`u`||!(e instanceof Node))&&A(t),Ir.set(t,n)),n}var j=!1;function Lr(e){j=e}var Rr=null;function zr(e){Rr=e}function Br(e){return me(e)}function Vr(e){let t=cr.bind(null,e);return t[ee]=e,t}function Hr(e,t){if(typeof e==`function`){let n=jn(e,t);return n.l&=-33,[Vr(n),_r.bind(null,n)]}let n=Wn(e,t);return br!==null&&br(n),[Vr(n),gr.bind(null,n)]}function Ur(e,t){return Vr(jn(e,t))}function Wr(e,t,n){xr(e,t.effect||t,t.error,{user:!0,...n})}function Gr(e,t,n){xr(e,t,void 0,n)}function Kr(e){let t=pe();t&&!(t.l&16)?Tr(()=>Jn(e),void 0):D.enqueue(2,function t(){if(w.Et>=w.Fe)return D.enqueue(2,t);e()})}function qr(e){E(),queueMicrotask(()=>{e(),Ft()})}function Jr(e,t,n){let r=typeof n?.keyed==`function`?n.keyed:void 0,i=t.length>1,a=t,o={H:_e(),it:0,st:e,ot:[],ft:a,ht:[],ln:[],Xe:r,ct:r||n?.keyed===!1?[]:void 0,lt:i&&n?.keyed!==!1?[]:void 0,ut:n?.keyed===!1,L:n?.fallback},s=jn(ti.bind(o),void 0);return s.l&=-33,Vr(s)}var Yr={ownedWrite:!0};function Xr(e,t,n,r){let i=e.ot,a=e.it-1,o=[],s=[],c=[],l=256,u=r,d=r;for(;u<=a&&d<=n-1;){let e=i[u],r=t[d];if(e===r){let e=u;do d++;while(++u<=a&&d<n&&i[u]===t[d]);c.push(e,d-u+e,u-e);continue}let f=-1,p=Math.min(32-o.length,a-u,l);for(let e=1;e<=p;e++)if(i[u+e]===r){f=e;break}l-=f===-1?p:f;let m=-1;p=Math.min(32-s.length,n-1-d,l);for(let n=1;n<=p;n++)if(t[d+n]===e){m=n;break}if(l-=m===-1?p:m,f!==-1&&(m===-1||f<=m))for(;f-->0;)o.push(u++);else if(m!==-1)for(;m-->0;)s.push(d++);else{if(l<=0||o.length===32||s.length===32)return!1;o.push(u++),s.push(d++)}}for(;u<=a;u++){if(o.length===32)return!1;o.push(u)}for(;d<=n-1;d++){if(s.length===32)return!1;s.push(d)}return Zr(e,t,n,r,o,s,c)}function Zr(e,t,n,r,i,a,o){let s=e.ot,c,l,u;if(a.length!==0)for(u=Array(i.length),l=0;l<a.length;l++){let e=-1;for(c=0;c<i.length;c++)if(!u[c]&&s[i[c]]===t[a[l]]){e=c;break}if(e===-1)return!1;u[e]=!0,a[l]=a[l]<<6|e}for(c=0;c<i.length;c++){let e=s[i[c]];if(e===void 0)return!1;for(l=r-1;(l=s.indexOf(e,l+1))!==-1;)if(!i.includes(l))return!1}let d=e.ht,f=e.ln,p=d.slice(0,n),m=f.slice(0,n);for(let e=0;e<o.length;e+=3){let t=o[e],n=o[e+1];if(t!==n)for(let r=0;r<o[e+2];r++)p[n+r]=d[t+r],m[n+r]=f[t+r]}for(l=0;l<a.length;l++){let e=a[l]>>6,t=i[a[l]&63];p[e]=d[t],m[e]=f[t]}for(e.ht=p,e.ln=m,e.it=n,e.ot=t,c=0;c<i.length;c++)u!==void 0&&u[c]||f[i[c]].dispose();return!0}function Qr(e,t,n,r,i,a,o,s,c){let l=e.Xe,u=e.ot,d=e.ln,f=[],p=n;for(let m=n;m<=i;p++,m++){let i=l?l(t[m]):t[m];for(;p<=r&&(l?l(u[p]):u[p])!==i;)f.push(d[p++]);if(p>r)return o.fill(void 0),null;a[m]=e.ht[p],o[m-n]=d[p],s&&(s[m-n]=e.ct[p]),c&&(c[m-n]=e.lt[p])}for(;p<=r;p++)f.push(d[p]);return f}function $r(e,t,n,r,i,a,o,s,c){let l=e.ln,u=e.ct,d=e.lt,f=e.it,p=n-f,m,h;if(p>0)for(l.length=n,u&&(u.length=n),d&&(d.length=n),m=f-1,h=n-1;m>i;m--,h--)l[h]=l[m],u&&(u[h]=u[m]),d&&(d[h]=d[m]);else if(p<0){for(m=i+1,h=a+1;m<f;m++,h++)l[h]=l[m],u&&(u[h]=u[m]),d&&(d[h]=d[m]);l.length=n,u&&(u.length=n),d&&(d.length=n)}for(h=r;h<=a;h++)l[h]=o[h-r],u&&ei(u[h]=s[h-r],t[h]),d&&gr(d[h]=c[h-r],h);for(h=a+1;h<n;h++)u&&ei(u[h],t[h]),d&&p!==0&&gr(d[h],h)}var ei=(e,t)=>e.le===t&&e.ue===y||gr(e,t);function ti(){this.H.Ke=pe();let e=this.st()||[];e[Er],e=Rr?.(e[k])??e;let t=e.length;return vr(this.H,ni.bind(this,e,t)),this.ht}function ni(e,t){let n=e.slice(0),r,i,a,o,s,c=this.ct?this.ut?()=>(o[a]=Wn(n[i],Yr),this.ft(Vr(o[a]),i)):()=>(o[a]=Wn(n[i],Yr),s&&(s[a]=Wn(i,Yr)),this.ft(Vr(o[a]),s?Vr(s[a]):void 0)):this.lt?()=>{let e=n[i];return s[a]=Wn(i,Yr),this.ft(e,Vr(s[a]))}:()=>{let e=n[i];return this.ft(e)};if(t===0)this.it!==0&&(this.H.dispose(!1),this.ln=[],this.ot=[],this.ht=[],this.it=0,this.ct&&=[],this.lt&&=[]),this.L&&!this.ht.length&&(this.ln[0]?.dispose(),this.ht[0]=vr(this.ln[0]=_e(),this.L));else if(this.it===0){let e=Array(t),l=Array(t);o=this.ct&&Array(t),s=this.lt&&Array(t);try{for(i=0;i<t;i++)a=i,e[i]=vr(l[i]=_e(),c)}catch(e){for(r=0;r<=i;r++)l[r]?.dispose();throw e}this.ln[0]&&this.ln[0].dispose(),this.ht=e,this.ln=l,o&&(this.ct=o),s&&(this.lt=s),this.ot=n,this.it=t}else{let e,l,u,d,f,p,m,h,g;for(e=0,l=Math.min(this.it,t);e<l&&(this.ot[e]===n[e]||this.ct&&ri(this.Xe,this.ot[e],n[e]));e++)this.ct&&ei(this.ct[e],n[e]);for(l=this.it-1,u=t-1;l>=e&&u>=e&&(this.ot[l]===n[u]||this.ct&&ri(this.Xe,this.ot[l],n[u]));l--,u--);if(e===t&&this.it===t){this.ot=n;return}if(t<=this.it&&l-e>64&&this.ct===void 0&&this.lt===void 0){let r=e+(u-e>>1),i=n[r],a=Math.min(l,r+32),o=Math.max(e,r-32);for(;o<=a&&this.ot[o]!==i;)o++;if(o<=a&&Xr(this,n,t,e))return}let _=t-this.it,v=u-e+1,y=Array(t),b=Array(v);o=this.ct?Array(v):void 0,s=this.lt?Array(v):void 0;let ee=_<0?Qr(this,n,e,l,u,y,b,o,s):null;if(ee!==null)ee.length!==0&&(h=ee);else{for(p=new Map,m=Array(v),i=u;i>=e;i--)d=n[i],f=this.Xe?this.Xe(d):d,r=p.get(f),m[i-e]=r===void 0?-1:r,p.set(f,i);for(r=e;r<=l;r++)d=this.ot[r],f=this.Xe?this.Xe(d):d,i=p.get(f),i!==void 0&&i!==-1?(y[i]=this.ht[r],b[i-e]=this.ln[r],o&&(o[i-e]=this.ct[r]),s&&(s[i-e]=this.lt[r]),i=m[i-e],p.set(f,i)):(h??=[]).push(this.ln[r]);try{for(i=e;i<=u;i++)b[i-e]===void 0&&((g??=[]).push(b[i-e]=_e()),a=i-e,y[i]=vr(b[i-e],c))}catch(e){if(g)for(r=0;r<g.length;r++)g[r].dispose();throw e}}for(r=0;r<e;r++)y[r]=this.ht[r];for(i=u+1;i<t;i++)y[i]=this.ht[i-_];if($r(this,n,t,e,l,u,b,o,s),this.ht=y,this.it=t,this.ot=n,h)for(r=0;r<h.length;r++)h[r].dispose()}}function ri(e,t,n){return!e||e(t)===e(n)}var M=Symbol(0),ii=new WeakMap;function ai(e,t){(t.rr?.map??ii).set(e,t)}function oi(e){return e[M]!==void 0}function si(e,t){let n=e[M];return n!==void 0&&n.rr===t?n:(t?.map??ii).get(e)}function ci(e){let t=e;for(;t&&!t.d;)t.d=!0,t=t.u}var N=null,li=null,ui=Symbol(0);function di(e,t,n,r){this.v=e,this.ch=e[k]!==void 0,this.pb=null,this.n=null,this.h=null,this.k=null,this.dk=null,this.u=t,this.pk=n,this.px=null,this.d=!1,this.a=!1,this.sc=0,this.kc=0,this.nc=0,this.hc=0,this.rr=r,this.o=r!==null&&r.opt===!0,this.s=!1,this.ovl=!1,this.del=null,this.wk=null}function fi(e,t,n,r=t?.rr??null){let i=new di(e,t,n,r);return i.px=new Proxy(Array.isArray(e)?[]:{},i),ai(e,i),i}function pi(e,t=null,n=null,r=t?.rr??null){if(jr&&Mr(e))return e;let i=si(e,r);if(i!==void 0)return i.px;let a=e[k];return a?.px===e&&(r===null||a.rr===r)?e:fi(e,t,n,r).px}function mi(e){if(typeof e!=`object`||!e)return e;let t=e[k];return t!==void 0&&(t.px===e||si(e,t.rr)===t)&&t.v!==void 0?(t.ovl&&Ji(t),t.pb??t.v):e}var hi=function(e,t){return Gn(e,t)||vi(this.O,e,t)};function gi(e,t){return e===t||e!==e&&t!==t}var _i=function(e,t){return e===t};function vi(e,t,n){if(typeof t!=`object`||!t||typeof n!=`object`||!n)return!1;let r=si(t,e.rr);return r!==void 0&&r===si(n,e.rr)}var yi=new Set;function bi(e){let t=e.O,n=e.Xe;if(n===Er)t.k===e&&(t.k=null);else if(n===Dr)return;else n===ui?t.dk===e&&(t.dk=null):t.n?.[n]===e?(delete t.n[n],--t.nc===0&&(t.n=null)):t.h?.[n]===e&&(delete t.h[n],--t.hc===0&&(t.h=null));t.rr!==null&&t.nc===0&&t.k===null&&t.dk===null&&t.h===null&&t.rr.live.delete(t)}function xi(e,t,n){e.rr!==null&&e.rr.live.add(e),ci(e),li!==null&&li.ro(e,t,n)}var Si=e=>e.ue!==y||e.l&2048||e.O.k?.l&256;Jt(e=>{Si(e)?yi.add(e):bi(e)});function Ci(e,t,n,r){if(t.ye&&t.ye(t.le,n))return;Et(t),t.ue=n;let i=e.k;if(i!==null){if(i.l&256&&La(e,r)){let e=C(i);(!(i.l&2048)||e.folded)&&at(t,qe(e._parent??e))}i.l&4194304&&pr(t)}}function wi(e,t,n=-1){let r=e.n??=Object.create(null),i=r[t];if(i===void 0){let a=e.pb,o=i=Kn(Pa(e)[t],hi,e,t,n===-1?Li(a??e.v,t):n===1);a!==null&&!o.acc&&Ci(e,o,e.del?.has(t)?void 0:a[t],t),r[t]=i,e.nc++,xi(e,o,t)}return i}function Ti(e,t){let n=e.h??=Object.create(null),r=n[t];if(r===void 0){let i=r=Kn(t in Pa(e),Gn,e,t,!1),a=e.pb;a!==null&&Ci(e,i,t in a&&!e.del?.has(t),t),n[t]=r,e.hc++,xi(e,i,t)}return r}function Ei(e){let t=e.k;return t===null&&(t=e.k=Kn(e.v,_i,e,Er,!1),xi(e,t,Er),e.pb!==null&&!la&&(t.le=sa(e),t.ue=e.pb,Et(t))),t}function Di(e,t){if(e.k===null&&Ue===null&&(O===null||D.Y)&&!Oi(e))return;let n=Ei(e);n.ue===y&&Et(n),n.ue=t,O!==null&&pr(n),e.rr!==null&&!F&&Xa(e,n)}function Oi(e){let t=e.rr?.node;return t!=null&&!F&&!!(t.l&256)}var ki=e=>{for(let t=0;t<ta.length;t++){let n=ta[t];n.k===null&&n.pb!==null&&at(Ei(n),e)}N?.park(e)};function Ai(e,t){(e.l&10240)==10240?gr(e,t):(e.l&256&&Je(C(e)),kt(e),E())}var P=Object.prototype.hasOwnProperty,ji=Object.getPrototypeOf,Mi=Object.setPrototypeOf,Ni=Object.prototype.__lookupGetter__,Pi=Object.prototype.__lookupSetter__,Fi=Object.prototype.propertyIsEnumerable;function Ii(e,t){return P.call(e,t)&&(Ni.call(e,t)!==void 0||Pi.call(e,t)!==void 0)}function Li(e,t){return Ii(e,t)||t!==`__proto__`&&!P.call(e,t)&&Ni.call(e,t)!==void 0}function Ri(e,t){if(t.sc||Vi(t),t.sc===2){let n={...e};return n[M]=t,n}let n;if(!t.a&&t.kc<=e.length+1&&ji(e)===Array.prototype)n=e.slice();else{let r=Object.getOwnPropertyDescriptors(e);for(let n of Reflect.ownKeys(r)){let i=r[n];n===`length`&&Array.isArray(e)||(i.configurable=!0,!i.get&&!i.set?i.writable=!0:t.a=!0)}n=Object.defineProperties(Array.isArray(e)?Mi([],ji(e)):Object.create(ji(e)),r)}return n[M]=t,n}function zi(e,t){let n=Object.create(null);for(let t of Reflect.ownKeys(e))n[t]=e[t];return Mi(n,Object.prototype),n[M]=t,n}function Bi(e,t,n){let r=Object.getOwnPropertyDescriptor(t,n);r.get||r.set||!r.enumerable||!r.writable||!r.configurable?Object.defineProperty(e,n,r):e[n]=r.value}function Vi(e){let t=e.v,n=Reflect.ownKeys(t),r=ji(t)===Object.prototype;for(let i of n){if(Ii(t,i)){e.a=!0,r=!1;break}r&&!Fi.call(t,i)&&(r=!1)}return e.sc=r?2:1,e.kc=n.length,!e.a}var Hi=32,Ui=1024,Wi=16,Gi=new Set,Ki=e=>{let t=ji(e);return t===Object.prototype||t===Array.prototype||t===null};function qi(e,t){if(e.kc>Ui)return!1;if(e.del?.size)return!0;let n=e.wk;if(n!==null&&n!==Gi&&n.u===void 0&&n.size<=Wi)return!1;let r=e.v,i=0;for(let e of Reflect.ownKeys(t))if(!P.call(r,e)&&++i>Wi)return!0;return!1}function Ji(e){let t=e.pb;if(!e.ovl)return t;let n=$i(e,e.sc===2?zi(e.v,e):Ri(e.v,e),t);return e.pb=n,e.k?.ue===t&&(e.k.ue=n),n}function Yi(t){let n=t.pb;if(N!==null&&t.o&&F&&!Aa.has(t))return t.pb=N.draft(t);if(n!==null&&!oi(n)){n=t.pb=Ri(n,t);let e=t.k;e===null||e.l&256&&C(e)!==S||(e.ue=n)}else if(n===null){let r=t.v;if(la||oa(t),!t.ch&&!Array.isArray(r)&&(t.sc===0?Vi(t):!t.a)&&t.kc>Hi&&oi(r))n=t.pb=Object.create(r),t.ovl=!0;else try{n=t.pb=Ri(r,t)}catch(t){if(!(t instanceof e))throw t;return{}}la||Di(t,n)}return n}function Xi(e){if(oi(e.v))return;let t=e.v;if(e.v=Ri(t,e),e.ch=!1,e.u){Xi(e.u);let n=e.u.v,r=Zi(e,t);n[r]===t&&(n[r]=e.v)}}function Zi(e,t){let n=e.pk,r=e.u.v;if(r[n]===t||r[n]===e.v||!Array.isArray(r))return n;let i=r.indexOf(t);return i===-1?n:(e.pk=i,i)}function Qi(e,t){Xi(e),$i(e,e.v,t)}function $i(e,t,n){for(let r of Reflect.ownKeys(n))e.sc===2?t[r]=n[r]:Bi(t,n,r);if(e.del!==null){for(let n of e.del)delete t[n];e.kc-=e.del.size,e.del=null}return e.ovl=!1,t}function ea(e,t,n=!0){la||oa(e);let r;if(e.pb===null?r=e.v:(e.ovl&&Ji(e),r=e.pb),F&&e.k?.l&256&&!Array.isArray(r))for(let n in{...r,...t})yi.add(wi(e,n));la?(e.pb=null,e.k!==null&&(e.k.le=t)):(e.pb=t,Di(e,t)),e.v=t,e.ch=t[k]!==void 0,e.ovl=!1,e.del=null,e.sc=0,e.a=!1,e.wk=null,t[M]?.rr===e.rr?t[M]=e:ai(t,e),N!==null&&e.o&&N.judge(e,t),n&&r!==t&&Da(e,r,t)}var ta=[],na=[],ra=[],ia=[],aa=null;function oa(e){e.pb===null&&(E(),aa!==null&&aa.set(e,ta.length),ta.push(e),na.push(e.v))}function sa(e){if(aa===null){aa=new Map;for(let e=0;e<ta.length;e++)aa.set(ta[e],e)}let t=aa.get(e);return t===void 0?e.v:na[t]}function ca(){if(ta.length!==0){let e=ta,t=na;ta=ra,na=ia,ra=e,ia=t,aa=null;for(let n=0;n<e.length;n++){let r=e[n];if(r.pb===null)continue;let i=r.k;i!==null&&i.ue!==y?(ta.push(r),na.push(t[n])):da(r,t[n])}e.length=0,t.length=0}if(yi.size!==0)for(let e of yi)e.o===null&&!Si(e)&&(yi.delete(e),bi(e))}yt.k=e=>!!((e.O?.rr)?.node?.m&1),Ne(ki,()=>{ca(),N?.sweep()}),yt.so=wi,yt.fo=A;var la=!1;function ua(e){let t=la;la=!0;try{e()}finally{la=t}}function da(e,t){{let n=e.k,r=e.pb;if(r!==null){if(r!==e.v){if(e.ovl&&(e.v!==t||!qi(e,r)&&n?.T?.De!==t))Qi(e,r);else if(e.v!==t){Xi(e);let n=e.v,i=e.wk;if(i!==null&&i!==Gi)for(let e=i;e!==void 0;e=e.u)for(let t of e)P.call(r,t)?Bi(n,r,t):delete n[t];else{for(let e of Reflect.ownKeys(r))e!==M&&Bi(n,r,e);for(let e of Reflect.ownKeys(t))e!==M&&!P.call(r,e)&&delete n[e]}}else e.v=e.ovl?Ji(e):r,e.ch=e.v[k]!==void 0}e.pb=null,e.wk=null}if(n!==null&&(n.o===null?e.k=null:n.le=e.v),e.v!==t&&e.u){let n=Zi(e,t);e.u.v[n]===t&&(Xi(e.u),e.u.v[n]=e.v)}}}var fa=!1,F=!1,pa=null;function ma(){return F}function ha(e,t,n){if(e.rr===null||!F)return!1;if(t!==void 0)return(t.l&262400)==256&&C(t)!==S;let r=e.k;return r!==null&&!!(r.l&256)&&C(r)!==S&&La(e,n)}function ga(e){let t=e.pb;if(t===null)return;if(N!==null&&e.o){if(F){e.pb=null,e.wk=null,e.pb=N.writes(e,t);return}N.pair(e,t),N.judge(e,t)}let n=e.v,r=e.n,i=e.wk,a=i===Gi||e.a===!0||!Ki(e.ovl?e.v:t)?null:i;if(e.rr!==null&&!fa&&a!==null){for(let t of a)if(ha(e,r?.[t],t)){fa=!0;break}}if(r!==null){let i=a??Reflect.ownKeys(r);for(let a of i){let i=r[a];if(i===void 0)continue;let o=!1;if(i.acc===!0||(o=P.call(t,a))&&Ni.call(t,a)!==void 0){i.acc=Li(t,a);let e=Object.getOwnPropertyDescriptor(n,a),r=Object.getOwnPropertyDescriptor(t,a);if(!r||r.get||r.set){(e?.get!==r?.get||e?.set!==r?.set||e?.value!==r?.value)&&gr(i,()=>va);continue}(e?.get||e?.set||!Gn(e?.value,r.value))&&gr(i,()=>r.value);continue}let s=o||!(e.del?.has(a)||a===`__proto__`)?t[a]:void 0;N!==null&&e.o&&N.covers(e,a,!1)?_a(i,s):(gr(i,()=>s),e.rr!==null&&(F?i.l|=g:(i.l&=~g,Xa(e,i))))}}let o=e.h;if(o!==null){let n=a??Reflect.ownKeys(o);for(let r of n){let n=o[r];if(n!==void 0){if(N!==null&&e.o&&N.covers(e,r,!0)){_a(n,r in t&&!e.del?.has(r));continue}gr(n,r in t&&!e.del?.has(r)),e.rr!==null&&!F&&Xa(e,n)}}}let s=e.k;if(s!==null&&(s.o!==null||s.l&2048)){let r;if(e.ovl){if(r=!!e.del?.size,!r){for(let e of Reflect.ownKeys(t))if(!P.call(n,e)){r=!0;break}}}else r=Array.isArray(t)&&Array.isArray(n)?ba(n,t):xa(n,t);r&&Ai(s,t)}}function _a(e,t){e.le=t,e.ue!==y&&(e.ue=t)}var va=Symbol();function ya(e,t){if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;let n=si(e,null);return n!==void 0&&n===si(t,null)}function ba(e,t){if(e.length!==t.length)return!0;for(let n=0;n<t.length;n++){let r=e[n],i=t[n];if(!Gn(r,i)&&!ya(r,i))return!0}return!1}function xa(e,t){let n=Reflect.ownKeys(t);if(Reflect.ownKeys(e).length-+oi(e)!=n.length-+oi(t))return!0;for(let t of n)if(t!==M&&!(t in e))return!0;return!1}function Sa(e,t){let n=e.O;N!==null&&n.o&&N.covers(n,e.Xe,n.h?.[e.Xe]===e)?_a(e,typeof t==`function`?t():t):(gr(e,t),Ue!==null&&!F&&e.O.rr!==null&&Xa(e.O,e))}function Ca(e,t,n,r,i=!0){if(e.acc===!0||i&&P.call(r,t)&&Ni.call(r,t)!==void 0){e.acc=Li(r,t);let i=Object.getOwnPropertyDescriptor(n,t),a=Object.getOwnPropertyDescriptor(r,t);if(!a||a.get||a.set){(i?.get!==a?.get||i?.set!==a?.set||i?.value!==a?.value)&&Sa(e,()=>va);return}let o=i?.value,s=a?.value;(i?.get||i?.set||!Gn(o,s)&&!ya(o,s))&&Sa(e,typeof s==`function`?()=>s:s)}else{let i=n[t],a=r[t];(n[k]||!Gn(i,a)&&!ya(i,a))&&Sa(e,typeof a==`function`?()=>a:a)}}function wa(e){return e.acc===!0}function Ta(e,t,n,r,i,a){e.acc===!0?Ca(e,t,i,a,!1):!Gn(n,r)&&!ya(n,r)&&Sa(e,typeof r==`function`?()=>r:r)}function Ea(e,t,n){let r=e.h,i=t[k];if(r!==null)for(let e of Reflect.ownKeys(r))(i||e in t!=e in n)&&Sa(r[e],e in n);let a=e.k;a!==null&&(a.o!==null||a.l&2048)&&(i||(Array.isArray(n)&&Array.isArray(t)?ba(t,n):xa(t,n)))&&Ai(a,n)}function Da(e,t,n){let r=e.n;if(r!==null)for(let e of Reflect.ownKeys(r))Ca(r[e],e,t,n);Ea(e,t,n)}var Oa=0,ka=null,Aa=new Set;function ja(e){if(e.rr!==null)return e.rr;let t=e;for(;t.u!==null;)t=t.u;return t}function I(e){return ka!==null&&ka.has(ja(e))}function Ma(e,t,n){return typeof n==`object`&&n&&n[k]!==void 0?Na(e,pi(n,e,t)):n}function Na(e,t){if(ka!==null&&I(e)){let e=t?.[k];e?.v!==void 0&&ka.add(ja(e))}return t}function Pa(e){let t=e.k;return t===null?e.pb===null?e.v:sa(e):t.ue===y?e.v:t.le}function Fa(){let e=O;return e===null?null:(e.Qe&&(e=e.Ke??null),e===null||e.l&16?null:e)}function Ia(e,t,n=!1){if(N!==null&&F&&e.o&&!Aa.has(e)&&I(e)){let t=Yi(e);return Aa.add(e),t}let r=e.pb;if(r===null)return e.v;if(I(e)||j){if(F!==j){let n=t===void 0?void 0:e.n?.[t],r=n??e.k;r!=null&&(r.l&2304)==256&&(n!==void 0||t===void 0||La(e,t))&&(F?pa=C(r):Ge(C(r)))}return r}let i=e.k;if(t!==void 0){let n=e.n?.[t];if(n?.l&2048&&i?.T?.Re!==(n.T.Re||0))return Pa(e)}let a=i!==null&&!!(i.l&256);if(a&&t!==void 0&&!La(e,t,n))return r;let o=Fa();if(o===null)return fe()!==null||Ha(e)?r:qn===null||!a&&t!==void 0&&!Ua(e,t,n)?a?i.le:e.v:i===null?Pa(e):cr(i);if(!a){if(o.R&16384&&!(o.l&32784))return r;if(t!==void 0&&!Ua(e,t,n))return Pa(e);if(i===null)return o.l&32768&&fr(o)?Pa(e):(dr(o),r)}return Jn(()=>cr(i))}function La(e,t,n=!0){return Wa(e,e.k.le,e.k.ue,t,n)&&!Va(e,t)}var Ra=new WeakMap;function za(e){let t=Ra.get(e);return t===void 0&&Ra.set(e,t=new Set(Object.values(e))),t}function Ba(e,t,n){return typeof e==`object`&&!!e&&typeof t==`object`&&!!t&&(n===null||gi(n(e),n(t)))}function Va(e,t){let n=e.k,r=n.le,i=r[t],a=n.ue[t],o=Array.isArray(r)?e.rr?.key:null;if(e.s||o===void 0||!Ba(i,a,o)||!A(i)||!A(a)||Array.isArray(i)!==Array.isArray(a)||si(i,e.rr)!==void 0||si(a,e.rr)!==void 0||za(r).has(a)||za(n.ue).has(i))return!1;let s=pi(i,e,t)[k];return s?.v===i&&(ea(s,a,!1),at(Ei(s),C(n)),!0)}function Ha(e){return e.rr!==null&&O===null&&!(e.k?.l&256)}function Ua(e,t,n=!0){return Wa(e,Pa(e),e.pb,t,n)}function Wa(e,t,n,r,i){if(e.ch||n[k]!==void 0||ji(n)!==ji(t)||!Ki(t))return!0;if(e.del?.has(r))return r in t;let a=P.call(n,r)||e.ovl&&P.call(e.v,r);if(a!==P.call(t,r))return!0;if(!a)return!1;if((i||e.a)&&(Ii(t,r)||Ii(n,r)||Fi.call(t,r)!==Fi.call(n,r)))return!0;let o=n[r],s=t[r];return!Gn(s,o)&&!vi(e,s,o)}function Ga(e,t,n){let r;return e.ue!==y&&!(e.l&256)&&n.rr!==null&&(O===null||n.rr.node?.m&4)?(O!==null&&Dn&&rn(e,O),r=e.ue):r=cr(e),r===va?t:r}function Ka(e,t,n,r,i,a=-1){let o=e.ch&&r===e.v,s=n;if(!I(e)&&!j&&(i===void 0&&fe()!==null&&(i=wi(e,t,a)),i!==void 0)){let t=Ga(i,n,e);o?i.le=n:s=t}if(e.ch&&!o&&typeof s==`object`&&s&&s[k]?.px!==s&&(s=Za(e,t,s)),e.s)return Ma(e,t,s);if(i!==void 0){if(i.pxv===s&&s!==void 0)return Na(e,i.px);if(!A(s))return s;let n=pi(s,e,t);return i.px=n,i.pxv=s,Na(e,n)}return A(s)?Na(e,pi(s,e,t)):s}function qa(e,t){for(let n=t.o;n!==null;n=n.t)if(n.u===e)return!0;return!1}function Ja(e,t){for(let n=e.C;n;n=n.G){let e=n.S;if(e===t||e.he>t.he&&Ja(e,t))return!0}return!1}function Ya(e){let t=e.rr.node;if(t===null||j||I(e))return;let n=O;if(!(n?.o&&Ja(t,n))){if(t.m&3||t.l&2097152){if(qn===null&&t.m&1&&N?.stands(e)||n!==null&&n.i===1&&t.m&1&&t.l&256&&S!==C(t)&&!qa(n,t))return;n?.C!==void 0&&t.l&2097152&&rn(t,n),cr(t)}else{let e=O;e?.Qe&&(e=e.Ke),e&&or(t,e),Jn(()=>cr(t))}}}function Xa(e,t,n=Ue){let r=e.rr?.node;r!=null&&r.l&256&&t.ue!==y&&!(t.l&2304)&&(at(t,C(r)),t.T.Ve=r.T.Ve)}function Za(e,t,n){let r=e.v[k];if(r.ch){let e=Za(r,t,n);return e===n?n:pi(e,r,t)}let i=si(n,r.rr);return i===void 0?(r.v[t]===n||r.pb?.[t]===n)&&A(n)?pi(n,r,t):n:i.px}function Qa(e){if(!I(e)&&!j&&fe()!==null){let t=cr(Ei(e));if(N!==null&&e.o){let t=N.frame(e);if(t!==y)return t}return t}let t=Ia(e);return $a(e)?N.view(e,t):t}function $a(e){return N!==null&&e.o&&!I(e)&&!j}var eo=new Set([`__proto__`,`prototype`,`constructor`]);function to(e,t){let n=e.wk;Aa.has(e)||(Aa.add(e),n!==null&&n!==Gi&&(n=new Set,n.u=e.wk,e.wk=n)),n!==Gi&&(e.wk??=new Set).add(t)}di.prototype={get(e,t,n){let r=this;if(typeof t!=`string`){if(t===k)return r;if(t===Or)return n;if(t===M||t===kr)return;if(t===ee)return r.rr?.node??void 0;if(t===Er){if(r.rr!==null&&Ya(r),!I(r)&&fe()!==null){cr(Ei(r)),N!==null&&r.o&&!j&&N.frame(r);let e=Ia(r);e[k]!==void 0&&e[Er]}return}}if(qn!==null&&li!==null&&fe()===null&&li.io(r,t),r.rr!==null&&Ya(r),N!==null&&r.o&&!j){if(I(r))N.drafted(r,t);else{let e=N.read(r,t);if(e!==y)return e}}let i=r.n?.[t];if(ka===null&&!j){let e=i;if(e!==void 0&&e.acc!==!0&&!r.ch){let n=Ga(e,void 0,r);if(typeof n!=`object`||!n)return n;if(r.s)return Ma(r,t,n);if(e.pxv===n)return e.px;if(A(n)){let i=pi(n,r,t);return e.px=i,e.pxv=n,i}return n}}let a=Ia(r,t);if(a===r.pb&&r.del?.has(t)){!I(r)&&fe()!==null&&cr(wi(r,t));return}let o=-1;{let e;if(i===void 0?!I(r)&&fe()!==null?(e=Li(a,t),a===(r.pb??r.v)&&(o=+!!e)):e=!1:e=i.acc===!0,e){!I(r)&&fe()!==null&&cr(i??wi(r,t,o));let e=Reflect.get(a,t,n);return r.s?Ma(r,t,e):A(e)?Na(r,pi(e,r,t)):e}}let s=r.ovl&&a===r.pb;if((t===`constructor`?j||I(r):t===`__proto__`||t===`prototype`)&&!P.call(a,t)&&!(s&&P.call(r.v,t)))return;let c=a[t];if(c===void 0&&!P.call(a,t)&&!(s&&P.call(r.v,t))){if(c=Reflect.get(a,t,n),typeof c==`function`)return c;if(r.ch&&a===r.v)return Ka(r,t,c,a,i,o);if(c===void 0&&!I(r)){fe()!==null&&wi(r,t,o);let e=r.n?.[t];if(e){let n=Ga(e,void 0,r);return r.s?Ma(r,t,n):A(n)?Na(r,pi(n,r,t)):n}}return r.s?Ma(r,t,c):A(c)?Na(r,pi(c,r,t)):c}return typeof c==`function`&&!P.call(a,t)&&!(s&&P.call(r.v,t))?c:Ka(r,t,c,a,i,o)},has(e,t){let n=this;if(t===k||t===Or||t===Er)return!0;if(t===M||t===kr)return!1;if(qn!==null&&li!==null&&fe()===null&&li.io(n,t),n.rr!==null&&Ya(n),N!==null&&n.o&&!j&&I(n)&&N.drafted(n,t,!0),$a(n)){let e=N.has(n,t);if(e!==void 0)return e}let r=Ia(n,t);if(!I(n)&&!j&&fe()!==null){let e=Ti(n,t),i=cr(e);if(!n.ch||r!==n.v)return!!i;let a=t in r;return e.le=a,a}return t in r&&!(r===n.pb&&n.del?.has(t))},ownKeys(){let e=this;return qn!==null&&li!==null&&fe()===null&&li.io(e,void 0),e.rr!==null&&Ya(e),N!==null&&e.o&&!j&&I(e)&&N.drafted(e,void 0,!0),ao(e,Qa(e))},getOwnPropertyDescriptor(e,t){let n=this;if(t===M||t===kr)return;let r=fe();qn!==null&&li!==null&&r===null&&li.io(n,t),n.rr!==null&&Ya(n);let i=r!==null&&!I(n)&&!j,a=i&&no(n,r);if(!a&&$a(n)){let r=N.descriptor(n,t,Array.isArray(e));if(r!==void 0)return r===null?void 0:r}let o;if(a)o=Qa(n);else if(i){let e=cr(Ti(n,t));if(o=Ia(n,t,!0),!e&&(!n.ch||!(t in o)))return}else o=Ia(n,t,!0);let s;if(s??=oo(n,o,t),s!==void 0)return t===`length`&&Array.isArray(e)?s.writable=!0:s.configurable=!0,s},set(e,t,n){let r=this,i=I(r);if(!i&&!j||t===`__proto__`)return!0;let a=r.s||r.rr&&n?.[k]?.rr!==r.rr?n:mi(n),o=Yi(r);F&&r.k?.l&256&&yi.add(wi(r,t)),Array.isArray(o)?(to(r,t),t===`length`?r.wk=Gi:to(r,`length`)):(to(r,t),t in o||r.kc++);let s=eo.has(t);return s||r.ovl&&r.sc!==2&&!P.call(o,t)?Object.defineProperty(o,t,{value:a,writable:!0,enumerable:!0,configurable:!0}):o[t]=a,r.del?.delete(t),s||(r.s&&typeof a==`object`&&a&&Nr(a),i||ga(r)),!0},defineProperty(e,t,n){let r=this,i=I(r);if(!i&&!j||t===`__proto__`)return!0;(n.get||n.set)&&(r.a=!0),`value`in n&&(n={...n,value:mi(n.value)});let a=Yi(r);return(r.a||!(n.enumerable&&n.writable&&n.configurable))&&(r.sc=1),to(r,t),Object.defineProperty(a,t,n),r.del?.delete(t),i||ga(r),!0},deleteProperty(e,t){let n=this,r=I(n);if(!r&&!j)return!0;let i=Yi(n);to(n,t);let a=n.ovl&&P.call(n.v,t);return P.call(i,t)&&(delete i[t],a||n.kc--),a&&(n.del??=new Set).add(t),r||ga(n),!0},getPrototypeOf(){return ji(this.v)},preventExtensions:()=>!1,setPrototypeOf:()=>!1};function no(e,t){let n=e.k;if(n===null)return!1;let r=n.Ze;return r!==null&&r.u===t&&(!(t.R&4)||r.Ne===t.de)}function ro(e,t,n=!0){mr!==null&&mr(e);let r=e[k],i=ka;ka=new Set,ka.add(ja(r));let a=F;F=n,Oa===0&&Aa.size&&Aa.clear(),Oa++;let o;try{o=t(e),N!==null&&n&&r.o&&!j&&o!==void 0&&o!==e&&A(o)&&(N.reconcile(e,mi(o),r.rr?.key??null),o=void 0)}finally{if(Oa--,ka=i,Oa===0&&Aa.size){pa!==null&&Je(pa);let e=[...Aa];Aa.clear();for(let t of e)ga(t);if(la)for(let t of e)t.pb!==null&&da(t,t.v)}F=a,Oa===0&&(pa=null)}if(o!==void 0&&o!==e&&A(o)&&ea(r,mi(o)),n&&fa){fa=!1;let e=r.rr.node;e.R&2||(e.R=e.R&-2|2,zt(e,w),E())}}function io(e,t){let n=t?.shallow===!0,r=pi(e);return br!==null&&br(r[k]),n&&(r[k].s=!0,Pr(e)),[r,e=>ro(r,e)]}zr(e=>{if(e?.s&&!(e.ch||e.a||ka||j||e.rr?.opt))return e.rr&&Ya(e),Ia(e)});function ao(e,t){let n;if(e.ovl&&t===e.pb){n=Reflect.ownKeys(e.v);let r=e.del;r?.size&&(n=n.filter(e=>!r.has(e)));for(let r of Reflect.ownKeys(t))P.call(e.v,r)||n.push(r)}else n=Reflect.ownKeys(t);for(let e=n.length-1;e>=0&&typeof n[e]==`symbol`;e--)if(n[e]===M){n.splice(e,1);break}return n}function oo(e,t,n){let r=Object.getOwnPropertyDescriptor(t,n);if(e.ovl&&t===e.pb){if(e.del?.has(n))return;r===void 0&&(r=Object.getOwnPropertyDescriptor(e.v,n))}return r}function so(e,t,n,r=!1){if(t==null)throw Error(``);let i=t[k];if(i?.px!==t)throw Error(``);let a=n===null?null:typeof n==`string`?e=>e?.[n]:n;if(N!==null&&i.o&&ma()){N.reconcile(t,mi(e),a);return}if(r&&e!==t&&e?.[k]!==void 0){if((i.pb??i.v)===e)return;ea(i,e);return}let o=mi(e);if(a){let e=i.pb??i.v,t=a(e);if(t!==void 0&&!gi(a(o),t)){if(!r)throw Error(``);oi(e)?delete e[M]:(i.rr?.map??ii).delete(e),ea(i,o);return}}co(i,o,a,r)}function co(e,t,n,r=!1){let i=e.ovl?Ji(e):e.pb??e.v;if(t===i&&!oi(i))return;let a=N!==null&&e.o?(N.pair(e,t,!0),N.view(e,i)):i,o=Array.isArray(t),s=e.s===!0;if(ea(e,t,!1),s&&Pr(t),e.dk,Array.isArray(a)!==o||i[k]){Da(e,i,t);return}if(o){let o=e.n,c=0;if(n&&!s){let s=a.length,l=t.length,u=0;for(let d=Math.min(s,l);u<d;u++){let s=t[u],l=a[u];if(l!==s&&!Ba(l,s,n))break;if(typeof s==`object`&&s&&(l!==s||oi(s))&&uo(mi(l),s,n,r,e,u),o!==null){let e=o[u];e!==void 0&&(c++,Ta(e,u,i[u],s,i,t))}}let d=u,f=null;for(;u<t.length;u++){let s=t[u];if(typeof s==`object`&&s){let t=n(s),i;if(t!==void 0){if(f===null){f=new Map;for(let e=d;e<a.length;e++){let t=mi(a[e]);if(typeof t==`object`&&t){let r=n(t);if(r===void 0)continue;let i=f.get(r);i===void 0?f.set(r,e):Array.isArray(i)?i.push(e):f.set(r,[i,e])}}}let e=f.get(t);e===void 0?i=void 0:Array.isArray(e)?(i=mi(a[e.shift()]),e.length===1&&f.set(t,e[0])):(i=mi(a[e]),f.delete(t))}else i=mi(a[u]);uo(i,s,n,r,e,u)}if(o!==null){let e=o[u];e!==void 0&&(c++,Ca(e,u,i,t,!1))}}}else{let l=Math.min(a.length,t.length),u=t.length;for(let d=0;d<u;d++){let u=t[d];if(!s&&d<l&&typeof u==`object`&&u&&uo(mi(a[d]),u,n,r,e,d),o!==null){let e=o[d];e!==void 0&&(c++,Ca(e,d,i,t,!1))}}}if(o!==null&&c<e.nc)for(let e of Reflect.ownKeys(o)){let n=typeof e==`string`?+e:NaN;n>=0&&n<t.length||Ca(o[e],e,i,t,!1)}Ea(e,i,t);return}let c=e.n,l=0;for(let o in t){let u=t[o],d=i[o],f=typeof u==`object`&&!!u;if(d===u&&(!f||!oi(u))&&(c===null||c[o]===void 0||!wa(c[o])))c?.[o]!==void 0&&l++;else if(f&&!s&&uo(mi(a[o]),u,n,r,e,o),c!==null){let e=c[o];e!==void 0&&(l++,Ta(e,o,d,u,i,t))}}let u=Object.getOwnPropertySymbols(t);for(let a=0;a<u.length;a++){let o=u[a];if(o===M)continue;let d=t[o];if(!s&&typeof d==`object`&&d&&uo(mi(i[o]),d,n,r,e,o),c!==null){let e=c[o];e!==void 0&&(l++,Ta(e,o,i[o],d,i,t))}}if(c!==null&&l<e.nc)for(let e of Reflect.ownKeys(c))lo.call(t,e)||Ca(c[e],e,i,e===`__proto__`?Object.create(null):t,!1);Ea(e,i,t)}var lo=Object.prototype.hasOwnProperty;function uo(e,t,n,r,i,a){if(typeof e!=`object`||!e)return;let o=i.rr;t=mi(t);let s=si(e,o),c=si(t,o);if(s!==void 0&&s.pk!==a&&(s.pk!=a&&i.v[s.pk]===s.v?s=void 0:s.u===i&&(s.pk=a)),c!==void 0&&c!==s){if(c.v===t){c.u===i&&(c.pk=a);return}(o?.map??ii).delete(t)}if(s!==void 0&&A(t)&&!(jr&&Mr(t))&&Array.isArray(e)===Array.isArray(t)){if(typeof a!=`number`&&n){let r=n(e),i=n(t);if(r!==void 0&&i!==void 0&&!gi(r,i))return}(r||n===null||s.d)&&co(s,t,n,r)}}function fo(e,t,n,r,i,a){let o=e=>{if(!t())return!0;Lr(!0);let r=pt;a!==void 0&&mt(a());try{n?n(e):e()}finally{Lr(!1),mt(r)}return i&&i(),!0},s=e=>{Lr(!0);try{return e()}finally{Lr(!1)}},c=new Proxy(Array.isArray(e)?[]:{},{get(o,c){let l=s(()=>e[c]);return!r&&typeof l==`object`&&l&&c!==k?fo(l,t,n,!1,i,a):l},has:(t,n)=>s(()=>n in e),set:(t,n,r)=>o(()=>{e[n]=r}),deleteProperty:(t,n)=>o(()=>{delete e[n]}),ownKeys:()=>s(()=>Reflect.ownKeys(e)),getPrototypeOf:()=>ji(e),getOwnPropertyDescriptor(t,n){let r=s(()=>Reflect.getOwnPropertyDescriptor(e,n));return r&&(r.configurable=!0),r},defineProperty:(t,n,r)=>o(()=>{Reflect.defineProperty(e,n,r)})}),l=e[k];return l!==void 0&&ai(c,l),c}function po(e,t){return t?Array.isArray(e)?e.slice():{...e}:JSON.parse(JSON.stringify(e))}function mo(t){let n=t.node,r=new e(n);t.Tt=!0;let i=N?.ask(t);vo(t,e=>{e.o===null||i?.(e)||(an(e,n),En(e,1,r))})}function ho(e,t){vo(e,e=>{e.o!==null&&fn(e,e=>{e.m&2&&e.T.U===t||Lt(e)})}),E()}function go(e){if(!e.Tt)return;e.Tt=!1;let t=e.node;vo(e,e=>{e.o!==null&&vn(e,t)}),kt(t)}function _o(e,t){e&1?mo(this):e?e&2&&ho(this,t):go(this)}function vo(e,t){for(let n of e.live){let e=n.n;if(e!==null)for(let n of Reflect.ownKeys(e))t(e[n]);let r=n.h;if(r!==null)for(let e of Reflect.ownKeys(r))t(r[e]);n.k!==null&&t(n.k),n.dk!==null&&t(n.dk)}}function yo(t,n,r,i,a){let o=pe(),s=t[k],c=s.rr,l=c.run=(c.run||0)+1,u,d=o.Ie?po(s.v,s.s):null,f=()=>pt||(o.T!==null&&o.T.Ee!==null?o.T.ce:0),p=fo(t,()=>c.run===l&&!he(o),a,s.s,()=>{!(o.m&1)&&!o.Ie&&E()},f),m=l===1,h=()=>ro(p,e=>{u=n(d??e);let a=(n,a=1)=>{if(d&&(n===void 0||n===d)&&(n=po(d,s.s)),n!==e&&n!==void 0){let e=()=>{let e=pt;mt(f());try{ro(t,e=>so(n,e,r,!0),!1)}finally{mt(e)}};i?i(e,n):e()}m&&o.m&4||go(c),a&&kt(o)},l=Sn(o,u,(e,t,n)=>xn(o,e,a,t,n),(e,t)=>{m&&o.m&4||(t?mo(c):ho(c,e))});o.Ie||a(l,o.m&3)},!1);try{m?ua(h):h()}catch(t){throw m||(t instanceof e?mo(c):ho(c,t)),t}return o.m&1&&o.T.Ee!==null&&!o.Ie&&!m&&mo(c),o}function bo(e,t,n,r){t||={};let i=n?.key===void 0?`id`:n.key,a={map:new WeakMap,node:null,live:new Set,st:_o,It:!!n?.shallow,opt:r,key:typeof i==`function`?i:i===null?null:e=>A(e)?e[i]:void 0},o=pi(t,null,null,a);a.It&&(o[k].s=!0,Pr(t));let s;if(n?.seedLoadingValue&&(s={loadingValue:void 0}),e){let t=jn(()=>{a.node||=pe(),yo(o,e,i)},s);t.l&=-33,a.node=t,t.rr=a}return o}function xo(e,t,n){let r=bo(e,t,n);return[r,e=>ro(r,e)]}function So(e,t,n){return typeof e==`function`?xo(e,t,n):io(e,t)}function Co(e,t){if(typeof e==`function`&&!e.length){if(t?.doNotUnwrap)return e;do e=e();while(typeof e==`function`&&!e.length)}if(!t?.skipNonRendered||e!=null&&e!==!0&&e!==!1&&e!==``){if(Array.isArray(e)){let n=[];return wo(e,n,t)?()=>{let e=[];return wo(n,e,{...t,doNotUnwrap:!1}),e}:n}return e}}function wo(t,n=[],r){let i=null,a=!1;for(let o=0;o<t.length;o++)try{let e=t[o];if(typeof e==`function`&&!e.length){if(r?.doNotUnwrap){n.push(e),a=!0;continue}do e=e();while(typeof e==`function`&&!e.length)}Array.isArray(e)?a=wo(e,n,r)||a:r?.skipNonRendered&&(e==null||e===!0||e===!1||e===``)||n.push(e)}catch(t){if(!(t instanceof e))throw t;i=t}if(i)throw i;return a}var To=!1;function Eo(e){let t=Ur(e,{lazy:!0}),n=Ur(()=>Co(t()),{lazy:!0,sync:!0});return n.toArray=()=>{let e=n();return Array.isArray(e)?e:e==null?[]:[e]},n}var Do={hydrating:!1,registry:void 0,done:!1},Oo,ko=(...e)=>Ur(...e),L=Hr,Ao=(...e)=>typeof e[0]==`function`&&Do.hydrating?Oo(So,e[0],e[1]??{},e[2]):So(...e),jo=ve,Mo=Gr,No=(...e)=>Wr(...e);function R(e,t,n,r){return Jn(()=>e(t||{}))}var Po=0;function Fo(){return Do.hydrating?Do.getNextContextId():`cl-${Po++}`}var Io=e=>{throw`Stale read from <${e}>.`};function z(e){let t=`fallback`in e?{keyed:e.keyed,fallback:()=>e.fallback}:{keyed:e.keyed},n=pe(),r,i=()=>vr(n,()=>Jr(()=>e.each,e.children,t));return Do.hydrating&&(r=i()),()=>(r??=i())()}function Lo(e){let t=e.keyed,n=Ur(()=>e.when,void 0),r=t?n:Ur(n,{equals:(e,t)=>!e==!t,sync:!0});return Ur(()=>{let i=r();if(i){let a=e.children;return typeof a==`function`&&a.length>0?Jn(t?()=>a(i):()=>a(()=>(r()||Io(`Show`),n())),To):a}return e.fallback},{sync:!0})}function Ro(e){let t=Eo(()=>e.children),n=Ur(()=>{let e=t.toArray(),n=()=>void 0;for(let t=0;t<e.length;t++){let r=t,i=e[t];if(i==null)continue;let a=n,o=Ur(()=>a()?void 0:i.when,void 0),s=i.keyed?o:Ur(o,{equals:(e,t)=>!e==!t,sync:!0});n=()=>{let e=a();if(e)return e;let t=s();return t?[r,t,o,i]:void 0}}return n},{sync:!0});return Ur(()=>{let t=n()();if(!t)return e.fallback;let[r,i,a,o]=t,s=o.children;return typeof s==`function`&&s.length>0?o.keyed?Jn(()=>s(i),To):Jn(()=>s(()=>(Jn(n)()?.[0]===r||Io(`Match`),a())),To):s},{sync:!0})}function zo(e){return e}var Bo=sr,Vo=Do,Ho=Symbol(`slot`),Uo=Symbol(`index`),Wo=Symbol(`host`),Go={transparent:!0,sync:!0},Ko={sync:!0};function B(e,t,n){Mo(e,t,n?{sync:!0,...n,transparent:!n.scope}:Go)}function V(e){return pe()?ko(()=>e(),Ko):e}function qo(e,t,n,r){let i=n.length,a=t.length,o=i,s=0,c=0,l,u,d,f;for(;s<a&&t[s]===n[c];)s++,c++;if(s===a&&c===o)return;let p=e.moveBefore&&e.isConnected,m=r||e,h=(t,n)=>{p&&t.isConnected?e.moveBefore(t,n):e.insertBefore(t,n),(r||t[Ho])&&(t[Ho]=m)};if(!a){for(let e of n)h(e,r);return}let g=t=>t&&t.parentNode===e&&(!(t=t[Ho])||t===m),_=t=>{for(;t<i&&!g(n[t]);)t++;return n[t]||(u&&u.parentNode!==e?r||null:u)};for(u=g(f=t[a-1])?f.nextSibling:r||null;s<a||c<o;)if(t[s]===n[c])s++,c++;else{for(;a>s&&o>c&&t[a-1]===n[o-1];)a--,o--;if(a===s)for(f=_(o);c<o;)h(n[c++],f);else if(!g(f=t[s]))s++;else if(n[c]===t[a-1]&&(f===n[o-1]||!l&&f===n[c+1]&&t[s+1]===n[c+2]))do h(t[--a],f),c++;while(s<a-1&&c<o&&f===n[o-1]&&n[c]===t[a-1]);else if(c<o&&f===n[o-1]&&t[s+1]!==n[o-2]&&g(n[c])&&g(t[a-1]))h(f,_(o)),s++,o--;else{if(!l)for(l=1,d=c;d<o;)n[d][Uo]=d++;if((d=f[Uo])>=0&&n[d]===f){if(c<d&&d<o){let i=s,l=1;for(;++i<a&&i<o&&t[i]===n[d+l];)l++;if(l>d-c)for(;c<d;)h(n[c++],f);else{let t=n[c++];s++,p?h(t,f):e.replaceChild(t,f),(r||t[Ho])&&(t[Ho]=m)}}else s++}else f.remove(),s++}}}var Jo=`_$$`,Yo=`_$SOLID_EVENT_OWNER`,Xo=Object.prototype.hasOwnProperty,Zo={},Qo=new Set,$o=new Map;function es(e,t,n,r={}){let i;rs(t);try{jo(a=>{i=a,r.onError&&(pe()[ht]=r.onError);let o=e();t===document?B(()=>Co(o),()=>{}):K(t,()=>o,t.firstChild?null:void 0,n,{...r.insertOptions,schedule:!0})},{id:r.renderId}),Ft()}catch(e){throw i&&i(),is(t),e}return()=>{i(),is(t),t.textContent=``}}function ts(e,t,n){let r=document.createElement(`template`);r.innerHTML=e;let i=r.content.firstChild;return n===2?i.firstChild:i}function H(e,t){let n;return r=>(n||=ts(e,r,t),t===1?document.importNode(n,!0):n.cloneNode(!0))}function ns(e){for(let t of e)Qo.has(t)||(Qo.add(t),$o.forEach((e,n)=>cs(t,n,e)))}function rs(e){as(e,e)}function is(e){os(e,e)}function as(e,t=e){if(!e||!t)return;let n=$o.get(e);n||$o.set(e,n={owners:new Map,handlers:new Map}),n.owners.set(t,(n.owners.get(t)||0)+1),Qo.forEach(t=>cs(t,e,n))}function os(e,t=e){let n=$o.get(e);if(!n)return;let r=n.owners.get(t);r>1?n.owners.set(t,r-1):n.owners.delete(t),n.owners.size||(n.handlers.forEach((t,n)=>{e.removeEventListener(n,ss,!0),e.removeEventListener(n,t)}),$o.delete(e))}function ss(e){delete e[Yo]}function cs(e,t,n){if(n.handlers.has(e))return;let r=e=>js(e,t,n);n.handlers.set(e,r),t.addEventListener(e,ss,!0),t.addEventListener(e,r)}function ls(e){for(;e;){if($o.get(e)?.owners.has(e))return e;e=us(e)}}var us=e=>e._$host||e.parentNode||e.host;function ds(e,t){let n=0;for(;e;){if(t.owners.has(e))return{owner:e,distance:n};n++,e=us(e)}}function fs(e,t,n){if(Ds(e))return;let r=e.nodeName;t===`value`&&r===`SELECT`?Ps(e,n):(t===`value`||t===`defaultValue`)&&(r===`INPUT`||r===`TEXTAREA`)?n==null&&/^(checkbox|radio)$/.test(e.type)?e.removeAttribute(`value`):e[t]=n??``:e[t]=n,gs(e,t)}var ps=null,ms=[];function hs(e,t){for(let n=0;n<e.length;n++)e[n](t)}function gs(e,t){ps!==null&&e._$claimed&&ms.some(e=>e.includes(t.slice(t.indexOf(`:`)+1)))&&hs(ps,e)}function _s(e,t){return ps!==null&&!e._$claimed&&(e._$claimed=!0,t===void 0?hs(ps,e):vr(t,()=>hs(ps,e))),e}function U(e,t,n){if(Ds(e))return;let r=t===`multiple`&&e.localName===`select`;if(n==null||n===!1)e.removeAttribute(t);else if(e.setAttribute(t,n===!0?``:n),r&&!e._$multiple){let t=e.options;for(let e=0;e<t.length;e++)t[e].defaultSelected&&(t[e].selected=!0)}r&&(e._$multiple=!0),gs(e,t)}function W(e,t,n){if(typeof t==`number`&&(t=``+t),typeof n==`number`&&(n=``+n),Ds(e)){e._$classes=t&&typeof t==`object`?ks(t):void 0;return}if(t==null||t===!1){(n||e._$classes)&&(e.removeAttribute(`class`),e._$classes=void 0);return}if(typeof t==`string`){e._$classes&&=void 0,t!==n&&e.setAttribute(`class`,t);return}let r;typeof n==`string`?(r={},e.removeAttribute(`class`)):r=e._$classes||ks(n||{}),t=ks(t);let i=Object.keys(t),a=Object.keys(r),o,s;for(o=0,s=a.length;o<s;o++){let n=a[o];n&&n!==`undefined`&&!t[n]&&e.classList.remove(n)}for(o=0,s=i.length;o<s;o++){let n=i[o],a=!!t[n];n&&n!==`undefined`&&r[n]!==a&&a&&e.classList.add(n)}e._$classes=t}function vs(e,t,n){if(Ds(e))return;if(!t){(n||e._$styles)&&(U(e,`style`),e._$styles=void 0);return}let r=e.style;if(typeof t==`string`)return e._$styles=void 0,r.cssText=t;typeof n==`string`&&(r.cssText=``,n=void 0);let i=e._$styles;i||=e._$styles=n?{...n}:{};let a,o;for(o in i)Xo.call(t,o)&&t[o]!=null||(r.removeProperty(o),delete i[o]);for(o in t)Xo.call(t,o)&&(a=t[o],a!=null&&a!==i[o]&&(r.setProperty(o,a),i[o]=a))}function G(e){if(typeof e!=`object`||!e)return e;if(Array.isArray(e))return e.map(G);if(e[Or]!==e)return e;let t=Reflect.ownKeys(e),n={};for(let r=0;r<t.length;r++){let i=t[r];typeof i==`string`&&(n[i]=e[i])}return n}function ys(e,t,n){Ds(e)||(n==null?e.style.removeProperty(t):e.style.setProperty(t,n))}function bs(e,t){Array.isArray(e)?e.flat(1/0).forEach(e=>e&&e(t)):e(t)}function xs(e,t){let n=Jn(e);Xn(()=>bs(n,t))}var Ss={scope:!0},Cs=null,ws=null,Ts=null;function Es(){Ts=Rs}function K(e,t,n,r,i){let a=n!==void 0;if(a&&!r&&(r=[]),Cs!==null&&(r=Cs.claimInitial(e,a,r)),typeof t!=`function`&&(t=Is(t,r,a,!0),typeof t!=`function`)){Ms(e,t,r,n),Ts!==null&&i&&i.host&&Ts(t,i.host);return}if(a&&r.length===0){let t=document.createTextNode(``);e.insertBefore(t,n),r=[t]}let o=!1;B(()=>{Cs!==null&&(r=Cs.reclaimRegion(r,e,n));let s=Is(t(),r,a,!0),c=o;return o=!0,typeof s==`function`?(B(()=>(Cs!==null&&(r=Cs.reclaimRegion(r,e,n)),Is(s,r,a)),t=>{r=Ms(e,t,r,n),Ts!==null&&i&&i.host&&Ts(r,i.host)},c&&!(i&&i.schedule)?{...i,schedule:!0}:i),Zo):s},t=>{t!==Zo&&(r=Ms(e,t,r,n),Ts!==null&&i&&i.host&&Ts(r,i.host))},t.$s?i?{...i,scope:!0}:Ss:i)}function Ds(e){return!Vo.hydrating||Vo.isClaiming&&!Vo.isClaiming()?!1:!e||e.isConnected?!0:Os!==null&&Os.claimed(e)}var Os=null;function ks(e){if(Array.isArray(e)){let t={};As(e,t),e=t}if(e&&typeof e==`object`){let t={},n=Object.keys(e);for(let r=0,i=n.length;r<i;r++){let i=n[r];if(!e[i])continue;let a=i.trim().split(/\s+/);for(let e=0,n=a.length;e<n;e++)a[e]&&(t[a[e]]=!0)}return t}return e}function As(e,t){for(let n=0,r=e.length;n<r;n++){let r=e[n];Array.isArray(r)?As(r,t):typeof r==`object`&&r?Object.assign(t,r):typeof r!=`boolean`&&(r||r===0)&&(t[r]=!0)}}function js(e,t,n){if(Cs!==null&&Cs.dedupEvent(e))return;let r=e[Yo],i;if(r){if(r===!0||r===t||!t.contains(r))return;i=r}let a=n.owners.size===1&&n.owners.has(t)?t:ds(e.target,n)?.owner;if(!a||a===i)return;e[Yo]=a;let o=i||e.target,s=Jo+e.type,c=(t,n)=>Object.defineProperty(e,t,{configurable:!0,value:n}),l=()=>{let t=o[s];if(t&&!o.disabled){c(`currentTarget`,o);let n=o[`${s}Data`];if(n===void 0?typeof t==`function`?t.call(o,e):t.handleEvent(e):t.call(o,n,e),e.cancelBubble)return}return o.host&&typeof o.host!=`string`&&!o.host._$host&&o.contains(e.target)&&c(`target`,o.host),!0},u=()=>o===a||o.parentNode===a,d=()=>{for(;o&&l()&&!u();)o=us(o)};if(i)i===e.target&&(o=us(i)),o&&o!==a&&d();else if(e.composedPath){let t=e.composedPath();if(t.length){c(`target`,t[0]);for(let e=0;e<t.length&&(o=t[e],l());e++){if(o._$host){o=o._$host,d();break}if(u())break}}else d()}else d();delete e.target,delete e.currentTarget}function Ms(e,t,n,r){if(Cs!==null&&Ds(e)){if(t&&t!==n){let e=Array.isArray(t);for(let r of e?t:[t])if(r&&r.nodeType){if(!Ds(r))return n}else if(e&&(typeof r==`string`||typeof r==`number`))return n}return t}if(t===n)return t;if(Cs!==null&&Vo.hydrating&&t&&t.length!==0){let r=[].concat(n??[]);if([].concat(t).every(t=>(t===r[0]&&r.shift(),t?.parentNode===e))&&!r.length)return t}let i=typeof t;if(i===`string`||i===`number`){let r=typeof n;r===`string`||r===`number`?e.firstChild.data=t:zs(e,n)?e.textContent=t:(Bs(e,n),e.insertBefore(document.createTextNode(t),e.firstChild))}else if(t===void 0)Vs(e,n,r);else if(t.nodeType)Array.isArray(n)?Vs(e,n,r??null,t):n!=null&&n.nodeType?n.parentNode===e?e.replaceChild(t,n):e.appendChild(t):n!=null&&e.firstChild?e.replaceChild(t,e.firstChild):e.appendChild(t),(r||t[Ho])&&(t[Ho]=r||e);else if(Array.isArray(t)){let i=Array.isArray(n);for(let e=0,r=t.length;e<r;e++){let r=t[e],a=typeof r;if(a===`string`||a===`number`){let a=i?n[e]:void 0;if(a&&a.nodeType===3){let n=a._$d;n!==r&&(n!==void 0||a.data!==``+r)&&(a.data=a._$d=r),t[e]=a}else t[e]=document.createTextNode(r)}}t.length===0?Vs(e,n,r):i?qo(e,n,t,r):(n!=null&&Vs(e,n),qo(e,[],t))}return ws&&ws(e),t}function Ns(e){(e=e.currentTarget||e)._$v=null,e.removeEventListener(`change`,Ns,!0)}function Ps(e,t){let n=e._$v&&e._$v.map;t!=null&&t.map?n||e.addEventListener(`change`,Ns,!0):n&&e.removeEventListener(`change`,Ns,!0);let r=e._$n=(e._$n||0)+1;if(t==null)return e._$v=null,queueMicrotask(()=>e._$n===r&&(e.value=t))||(e.value=t);e._$v=t,(ws||=Fs)(e),queueMicrotask(()=>ws(e))}function Fs(e){e&&e._$v==null&&(e=e.parentNode);let t=e&&e._$v;if(t!=null){if(t.map){let n=[...e.options];for(let e=0;e<n.length;e++)n[e].selected=t.some(t=>t==n[e].value);t.every(e=>n.some(t=>t.value==e))&&Ns(e)}else e.value=t,e.selectedIndex>-1&&e.value==t&&(e._$v=null)}}function Is(e,t,n,r){if(e=Co(e,{skipNonRendered:!0,doNotUnwrap:r}),r&&typeof e==`function`)return e;if(n&&!Array.isArray(e)&&(e=[e??``]),Cs!==null&&Vo.hydrating&&Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n],i=t&&t[n],a=typeof r;(a===`string`||a===`number`)&&i&&i.nodeType===3&&Ds(i)&&(e[n]=i)}return e}function Ls(){return this[Wo]()}function Rs(e,t){if(Array.isArray(e))for(let n=0,r=e.length;n<r;n++)Rs(e[n],t);else e&&e.nodeType&&e[Wo]!==t&&(e[Wo]=t,Object.defineProperty(e,"_$host",{get:Ls,configurable:!0}))}function zs(e,t){if(t==null)return!0;if(Array.isArray(t))return t.length?e.firstChild===t[0]&&e.lastChild===t[t.length-1]:e.firstChild===null;if(t===``)return e.firstChild===null;if(t.nodeType)return e.firstChild===t&&e.lastChild===t;let n=e.firstChild;return n!==null&&n.nodeType===3&&e.lastChild===n}function Bs(e,t){if(Array.isArray(t))for(let n=0;n<t.length;n++){let r=t[n];r.parentNode===e&&r.remove()}else if(t.nodeType)t.parentNode===e&&t.remove();else{let t=e.firstChild;t&&t.nodeType===3&&t.remove()}}function Vs(e,t,n,r){if(n===void 0)return zs(e,t)?e.textContent=``:Bs(e,t);if(t.length){let i=!1;for(let a=t.length-1;a>=0;a--){let o=t[a];if(r!==o){let t=o[Ho],s=o.parentNode===e&&(!t||t===(n||e));r&&!i&&!a?s?e.replaceChild(r,o):e.insertBefore(r,n):s&&o.remove()}else i=!0}}else r&&e.insertBefore(r,n);r&&(n||r[Ho])&&(r[Ho]=n||e)}function Hs(e){return vr(_e(),()=>Ws(e))}var Us;function Ws(e){let t=[],n=document.createTextNode(``),r=document.createTextNode(``),i=document.createTextNode(``),a=()=>e.mount||document.body,o=ko(()=>{let n=Us;t=[],Us=e=>t.push(e);try{return[r,e.children]}finally{Us=n}},{ssrSource:`client`,loadingValue:void 0});return Us&&Us(r),Mo(()=>[a(),o(),pe()],([,e,o])=>{let s=Jn(a);s.insertBefore(i,t.find(e=>e.parentNode===s)||null);let c=vr(o,()=>jo(t=>(Es(),K(s,e,i,void 0,{host:()=>n.parentNode}),t)));return()=>{c();let e=r;for(;e;){let t=e.nextSibling;if(s.removeChild(e),e===i)break;e=t}}},{schedule:!0,ssrSource:`client`}),No(a,()=>{let e=Jn(a),t=ls(n);if(t&&!t.contains(e))return as(e,t),()=>os(e,t)},{ssrSource:`client`}),Vo.hydrating?ko(()=>n,{ssrSource:`client`,loadingValue:void 0}):n}function Gs(){for(var e=`#0078d4`,t=[{id:`default`,label:`Blue (Default)`,hex:`#0078d4`},{id:`purple`,label:`Purple`,hex:`#8b5cf6`},{id:`pink`,label:`Pink`,hex:`#ec4899`},{id:`red`,label:`Red`,hex:`#ef4444`},{id:`orange`,label:`Orange`,hex:`#f97316`},{id:`amber`,label:`Amber`,hex:`#d97706`},{id:`green`,label:`Green`,hex:`#10b981`},{id:`teal`,label:`Teal`,hex:`#06b6d4`},{id:`slate`,label:`Slate`,hex:`#64748b`},{id:`green-yuri`,label:`GreenYuri`,hex:`#b1fe00`}],n={},r=0;r<t.length;r++)n[t[r].id]=t[r].hex;function i(t){if(!t||t==="default")return e;var r=String(t).trim().toLowerCase();if(n[r])return n[r];var i=r.replace(`#`,``);return/^([0-9a-f]{3}|[0-9a-f]{6})$/.test(i)?(i.length===3&&(i=i[0]+i[0]+i[1]+i[1]+i[2]+i[2]),`#`+i):e}function a(e){var t=parseInt(i(e).slice(1),16);return[t>>16&255,t>>8&255,t&255]}function o(e,t,n){var r=function(e){return Math.max(0,Math.min(255,Math.round(e)))},i=(r(e)<<16|r(t)<<8|r(n)).toString(16);return`#`+`000000`.slice(i.length)+i}function s(e,t){var n=t/100,r=a(e);if(n>=0)return o(r[0]+(255-r[0])*n,r[1]+(255-r[1])*n,r[2]+(255-r[2])*n);var i=1+n;return o(r[0]*i,r[1]*i,r[2]*i)}function c(e,t,n){e/=255,t/=255,n/=255;var r=Math.max(e,t,n),i=Math.min(e,t,n),a=0,o=0,s=(r+i)/2;if(r!==i){var c=r-i;o=s>.5?c/(2-r-i):c/(r+i),a=r===e?(t-n)/c+(t<n?6:0):r===t?(n-e)/c+2:(e-t)/c+4,a/=6}return[a*360,o,s]}function l(e,t,n){if(e=e%360/360,e<0&&(e+=1),t===0)return[Math.round(n*255),Math.round(n*255),Math.round(n*255)];var r=function(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*(2/3-n)*6:e},i=n<.5?n*(1+t):n+t-n*t,a=2*n-i;return[Math.round(r(a,i,e+1/3)*255),Math.round(r(a,i,e)*255),Math.round(r(a,i,e-1/3)*255)]}function u(e){var t=a(e);return(t[0]*299+t[1]*587+t[2]*114)/1e3>=125?`#000000`:`#ffffff`}function d(e,t,n){t===void 0&&(t=.14),n===void 0&&(n=.75);var r=a(e),i=c(r[0],r[1],r[2]),s=i[0]>=45&&i[0]<=95,u=l(i[0],Math.min(i[1],n),s?Math.min(t,.11):t);return o(u[0],u[1],u[2])}function f(e,t){var n=a(e),r=c(n[0],n[1],n[2]),i=r[0],s=r[1],u,d;return t?(u=i>=45&&i<=95?.6:.7,d=l(i,Math.max(.65,Math.min(s,.9)),u),o(d[0],d[1],d[2])):(u=i>=45&&i<=95?.22:i>95&&i<190?.28:i>=190&&i<=250?.36:.34,d=l(i,Math.max(.6,Math.min(s,.95)),u),o(d[0],d[1],d[2]))}function p(e,t){var n=i(e),r=function(e){return s(n,e)},a=t===`dark`,o=t===`high-contrast`,c=a||o,l=u(n),d=f(n,c),p=n,m=r(10),h=r(-12),g=r(-22),_=n,v=r(90),y=r(78),b=c?s(d,15):s(d,-15);return a?(p=r(18),m=r(28),h=r(5),g=r(-15),_=r(22),v=r(-72),y=r(-55),d=r(18),b=r(32)):o&&(p=r(25),m=r(38),h=r(10),g=r(-10),_=r(30),v=r(-60),y=r(-45),d=r(25),b=r(40)),{"--sys-accent":n,"--sys-primary":p,"--sys-primary-border":g,"--sys-primary-hover":m,"--sys-primary-active":h,"--sys-highlight-bg":n,"--sys-highlight-text":l,"--sys-border-focus":_,"--sys-button-hover":v,"--sys-button-active":y,"--sys-button-primary-bg":n,"--sys-button-primary-border":r(-15),"--sys-button-primary-hover":r(c?10:-8),"--sys-button-primary-active":r(c?-10:-15),"--sys-link":d,"--sys-link-hover":b}}return{DEFAULT_HEX:e,PRESETS:t,resolveHex:i,parseHex:a,toHex:o,adjust:s,rgbToHsl:c,hslToRgb:l,contrastText:u,deepText:d,linkColor:f,accentPalette:p}}var Ks={light:{family:`light`,label:`Light`,meta:`#f5f5f5`,bg:`#ececec`,text:`#000000`},dark:{family:`dark`,label:`Dark`,meta:`#181818`,bg:`#1e1e1e`,text:`#e0e0e0`},"high-contrast":{family:`high-contrast`,label:`High Contrast`,meta:`#000000`,bg:`#000000`,text:`#ffffff`}},qs=[`compact`,`comfortable`,`touch`],Js=[`auto`,`desktop`,`mobile`,`mobile-dense`];function Ys(e){e||={};var t=e.themes||Ks;return{storagePrefix:e.storagePrefix==null?`sw-`:e.storagePrefix,themes:t,defaultTheme:e.defaultTheme&&(e.defaultTheme===`system`||t[e.defaultTheme])?e.defaultTheme:`system`,density:e.density||`comfortable`,layout:e.layout&&Js.indexOf(e.layout)>=0?e.layout:null,mobileQuery:e.mobileQuery||`(max-width: 768px), (max-height: 550px) and (orientation: landscape), (pointer: coarse) and (max-width: 1024px)`,autoMobile:e.autoMobile===`mobile-dense`?`mobile-dense`:`mobile`,layoutKey:e.layoutKey||`layout`,legacyLayoutKey:e.legacyLayoutKey===void 0?`ui-mode`:e.legacyLayoutKey,metaId:e.metaId||`sw-theme-color-meta`,legacyClassPrefix:e.legacyClassPrefix||null}}var Xs=Gs();function Zs(e){var t=Ys(e),n=Object.keys(t.themes),r=new Set,i=typeof document<`u`,a=i?document.documentElement:null,o=null;function s(e){try{var n=window.localStorage.getItem(t.storagePrefix+e);if(n==null)return null;try{return JSON.parse(n)}catch{return n.replace(/^["']|["']$/g,``).trim().toLowerCase()}}catch{return null}}function c(e,n){try{window.localStorage.setItem(t.storagePrefix+e,JSON.stringify(n))}catch{}}function l(){return!!(typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-color-scheme: dark)`).matches)}function u(){return!!(typeof window<`u`&&window.matchMedia&&window.matchMedia(t.mobileQuery).matches)}function d(){var e=s(t.layoutKey);if(typeof e==`string`&&Js.indexOf(e)>=0)return e;var n=t.legacyLayoutKey?s(t.legacyLayoutKey):null;return n===`mobile`?`mobile-dense`:n===`auto`||n===`desktop`?n:t.layout||`auto`}function f(e){return e===`auto`?u()?t.autoMobile:`desktop`:e}function p(){return t.defaultTheme===`system`?l()&&t.themes.dark?`dark`:t.themes.light?`light`:n[0]:t.defaultTheme}var m=s(`theme`),h=!(typeof m==`string`&&t.themes[m]),g={theme:h?p():m,accent:(function(){var e=s(`accent-color`);return typeof e==`string`&&e?e.trim().toLowerCase():`default`})(),density:(function(){var e=t.density;return e===`auto`&&(e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches?`touch`:`comfortable`),e})(),layoutPref:t.layout?d():null,layout:`desktop`};g.layoutPref&&(g.layout=f(g.layoutPref));function _(){return t.themes[g.theme]}function v(){var e=_().family;return e===`dark`||e===`high-contrast`}function y(){var e={theme:g.theme,accent:g.accent,density:g.density,layout:g.layout,layoutPref:g.layoutPref||`auto`};r.forEach(function(t){t(e)})}function b(){a&&(a.classList.add(`ds-disable-transitions`),a.offsetHeight,o!==null&&clearTimeout(o),requestAnimationFrame(function(){requestAnimationFrame(function(){o=setTimeout(function(){o=null,a.classList.remove(`ds-disable-transitions`)},150)})}))}function ee(){if(a){var e=Xs.accentPalette(Xs.DEFAULT_HEX,`light`);if(g.accent==="default")for(var t in e)a.style.removeProperty(t);else for(var n in e=Xs.accentPalette(g.accent,_().family),e)a.style.setProperty(n,e[n])}}function te(){if(a){var e=_();if(b(),a.style.removeProperty(`background-color`),a.style.removeProperty(`color`),a.style.colorScheme=v()?`dark`:`light`,a.setAttribute(`data-theme`,g.theme),t.legacyClassPrefix&&document.body){var r=t.legacyClassPrefix;n.forEach(function(e){document.body.classList.remove(r+e)}),document.body.classList.add(r+g.theme),document.body.classList.toggle(r+`dark`,v())}var i=document.getElementById(t.metaId);if(i&&i.setAttribute(`content`,e.meta),window.AndroidThemeBridge&&window.AndroidThemeBridge.updateTheme)try{window.AndroidThemeBridge.updateTheme(v(),e.meta)}catch{}ee()}}function x(){a&&(g.density===`comfortable`?a.removeAttribute(`data-density`):a.setAttribute(`data-density`,g.density))}function ne(){a&&g.layoutPref&&a.setAttribute(`data-layout`,g.layout)}function re(){if(g.layoutPref){var e=f(g.layoutPref);e!==g.layout&&(g.layout=e,ne(),y())}}if(i){if(te(),x(),ne(),window.matchMedia){var ie=window.matchMedia(t.mobileQuery);ie.addEventListener&&ie.addEventListener(`change`,re)}if(window.matchMedia){var ae=window.matchMedia(`(prefers-color-scheme: dark)`);ae.addEventListener&&ae.addEventListener(`change`,function(){h&&(g.theme=p(),te(),y())})}window.addEventListener(`storage`,function(e){if(e.key===t.storagePrefix+`theme`||e.key===t.storagePrefix+`accent-color`){var n=s(`theme`),r=s(`accent-color`);typeof n==`string`&&t.themes[n]&&(g.theme=n,h=!1),g.accent=typeof r==`string`&&r?r:`default`,te(),y()}else e.key===t.storagePrefix+t.layoutKey&&g.layoutPref&&(g.layoutPref=d(),g.layout=f(g.layoutPref),ne(),y())})}return{kit:Xs,themes:t.themes,theme:function(){return g.theme},themeDef:_,isDark:v,setTheme:function(e){t.themes[e]&&(g.theme=e,h=!1,c(`theme`,e),te(),y())},cycleTheme:function(){this.setTheme(n[(n.indexOf(g.theme)+1)%n.length])},accent:function(){return g.accent},setAccent:function(e){g.accent=String(e||`default`).trim().toLowerCase()||`default`,c(`accent-color`,g.accent),ee(),y()},density:function(){return g.density},setDensity:function(e){qs.indexOf(e)<0||(g.density=e,x(),y())},layout:function(){return g.layout},layoutPref:function(){return g.layoutPref||`auto`},isMobile:function(){return g.layout!==`desktop`},setLayout:function(e){Js.indexOf(e)<0||(g.layoutPref=e,g.layout=f(e),c(t.layoutKey,e),ne(),y())},subscribe:function(e){return r.add(e),function(){r.delete(e)}}}}function Qs(e,t){var n=t||document.documentElement,r=getComputedStyle(n),i={},a=new Set,o=Array.prototype.slice.call(document.styleSheets),s=function(t){for(var n=0;n<t.length;n++){var r=t[n];if(r.style)for(var i=0;i<r.style.length;i++){var o=r.style[i];o.indexOf(e)===0&&a.add(o)}r.cssRules&&s(r.cssRules)}};return o.forEach(function(e){try{s(e.cssRules)}catch{}}),a.forEach(function(t){var n=t.slice(e.length).replace(/-([a-z0-9])/g,function(e,t){return t.toUpperCase()});i[n]=r.getPropertyValue(t).trim()}),i}var $s=[`a`,`b`,`c`,`d`,`e`,`f`,`g`],ec={0:`abcdef`,1:`bc`,2:`abdeg`,3:`abcdg`,4:`bcfg`,5:`acdfg`,6:`acdefg`,7:`abc`,8:`abcdefg`,9:`abcdfg`,"-":`g`,"—":`g`," ":``};function tc(e,t,n){return e+`,`+n+` `+(e+1)+`,`+(n-1)+` `+(t-1)+`,`+(n-1)+` `+t+`,`+n+` `+(t-1)+`,`+(n+1)+` `+(e+1)+`,`+(n+1)}function nc(e,t,n){return e+`,`+t+` `+(e+1)+`,`+(t+1)+` `+(e+1)+`,`+(n-1)+` `+e+`,`+n+` `+(e-1)+`,`+(n-1)+` `+(e-1)+`,`+(t+1)}var rc={a:tc(1.6,10.4,1),b:nc(11,1.6,9.4),c:nc(11,10.6,18.4),d:tc(1.6,10.4,19),e:nc(1,10.6,18.4),f:nc(1,1.6,9.4),g:tc(1.6,10.4,10)},q=Zs({storagePrefix:`sw-site-`,layout:`auto`}),ic=new URLSearchParams(location.search),ac=ic.get(`theme`);ac&&ac in q.themes&&q.setTheme(ac);var oc=ic.get(`accent`);oc&&q.setAccent(oc);var sc=ic.get(`density`);(sc===`compact`||sc===`comfortable`||sc===`touch`)&&q.setDensity(sc);var cc=ic.get(`layout`);(cc===`auto`||cc===`desktop`||cc===`mobile`||cc===`mobile-dense`)&&q.setLayout(cc);var lc=H(`<i>`);function J(e){var t=lc();return t._$$click=t=>e.onClick?.(t),B(()=>({e:`bi bi-${e.name}${e.spin?` ds-spin`:``}${e.class?` ${e.class}`:``}`,t:{...e.size===void 0?{}:{"font-size":typeof e.size==`number`?`${e.size}px`:e.size},...e.color?{color:e.color}:{},...e.style},a:e.title,o:e.title?void 0:`true`}),({e,t:n,a:r,o:i},a)=>{W(t,e,a?.e),vs(t,n,a?.t),r!==a?.a&&U(t,`title`,r),i!==a?.o&&U(t,`aria-hidden`,i)}),t}ns([`click`]);var[uc,dc]=Ao({close:`Close`,clear:`Clear`,retry:`Retry`,delete:`Delete`,confirm:`Click again to confirm`,expandSection:`Expand section`,collapseSection:`Collapse section`,loading:`Loading`,layout:`Layout`,layoutAuto:`Auto`,layoutDesktop:`Desktop`,layoutMobile:`Mobile`,layoutMobileDense:`Mobile dense`,back:`Back`});function fc(e){return uc[e]}function pc(){if(typeof document>`u`)return!1;let e=document.documentElement;return e.getAttribute(`data-density`)===`touch`||(e.getAttribute(`data-layout`)??``).startsWith(`mobile`)}function mc(e){return e===void 0?void 0:e?`true`:`false`}var hc=H(`<span class=ds-btn-icon-wrap><span class=ds-btn-spinner aria-hidden=true>`),gc=H(`<span class=ds-btn-icon-wrap>`),_c=H(`<span>`),vc=H(`<button>`),yc=H(`<span><span class=ds-icon-inline></span><span>`),bc=H(`<div role=radiogroup>`),xc=H(`<button type=button role=switch><span class=ds-switch-track><span class=ds-switch-thumb>`),Sc=H(`<span class=ds-switch-label>`),Cc=H(`<select>`),wc=H(`<option>`),Tc=H(`<div><span class=ds-stat-val></span><span class=ds-stat-lbl>`),Ec=/(?:^|\s)ds-(?:btn-(?:compact|sm|xs|icon|icon-sm)|segmented-btn|subtab|modal-close)(?:$|\s)/;function Y(e){let t=()=>e.text!==void 0&&e.text!==``||e.children!==void 0,n=()=>e.class&&Ec.test(e.class)?``:`ds-btn-${e.size??(e.icon&&!t()?`icon`:`compact`)}`,r=()=>[`win-button`,n(),e.variant===`primary`?`primary`:``,e.variant===`danger`?`ds-btn-danger`:``,e.class??``].filter(Boolean).join(` `),i=()=>e.loading?hc():e.icon?(()=>{var t=gc();return K(t,()=>e.icon),t})():null,a=()=>t()?(()=>{var t=_c();return K(t,()=>e.text??e.children),B(()=>G(e.textClass??`ds-btn-text`),(e,n)=>{W(t,e,n)}),t})():null;var o=vc();o._$$click=t=>e.onClick?.(t);var s=e.ref;return typeof s==`function`||Array.isArray(s)?xs(()=>s,o):e.ref=o,K(o,(()=>{var t=V(()=>!!e.reverse);return()=>t()?[V(a),V(i)]:[V(i),V(a)]})()),B(()=>({e:e.type??`button`,t:e.id,a:G([r(),{active:!!e.active,"ds-btn-loading":!!e.loading},e.classList??{}]),o:G(e.style),i:pc()?void 0:e.title,n:e[`aria-label`]??(typeof e.text==`string`&&e.text?e.text:e.title),s:e.role,h:mc(e[`aria-checked`]),r:mc(e[`aria-pressed`]),d:mc(e[`aria-selected`]),l:mc(e[`aria-expanded`]),u:e[`aria-haspopup`],c:mc(e.loading||void 0),w:e.disabled||e.loading}),({e,t,a:n,o:r,i,n:a,s,h:c,r:l,d:u,l:d,u:f,c:p,w:m},h)=>{e!==h?.e&&U(o,`type`,e),t!==h?.t&&U(o,`id`,t),W(o,n,h?.a),vs(o,r,h?.o),i!==h?.i&&U(o,`title`,i),a!==h?.n&&U(o,`aria-label`,a),s!==h?.s&&U(o,`role`,s),c!==h?.h&&U(o,`aria-checked`,c),l!==h?.r&&U(o,`aria-pressed`,l),u!==h?.d&&U(o,`aria-selected`,u),d!==h?.l&&U(o,`aria-expanded`,d),f!==h?.u&&U(o,`aria-haspopup`,f),p!==h?.c&&U(o,`aria-busy`,p),m!==h?.w&&U(o,`disabled`,m)}),o}function Dc(e){let t,[n,r]=L(!1),[i,a]=L(!1),o,s=()=>{clearTimeout(o),r(!1)};Br(()=>clearTimeout(o)),No(()=>n(),e=>{if(!e)return;let n=e=>{t&&!t.contains(e.target)&&s()};return document.addEventListener(`pointerdown`,n),()=>document.removeEventListener(`pointerdown`,n)}),No(()=>!!e.disabled,e=>{e&&s()});let c=()=>!e.text&&!e.children;return R(Y,{ref:e=>t=e,get id(){return e.id},get class(){return e.class},get size(){return e.size},get style(){return e.style},get variant(){return n()?`danger`:`default`},get title(){return V(()=>!!n())()?fc(`confirm`):e.title},get"aria-label"(){return e[`aria-label`]},get disabled(){return e.disabled},get loading(){return i()},get icon(){return V(()=>!!n())()?R(J,{name:`check-lg`}):e.icon},get text(){return V(()=>!!n())()?V(()=>!!c())()?void 0:e.confirmText??`${fc(`delete`)}?`:e.text??e.children},get textClass(){return e.textClass},onClick:async t=>{if(t.stopPropagation(),!(i()||e.disabled)){if(!n())r(!0),o=setTimeout(()=>r(!1),3e3);else{s(),a(!0);try{await e.onConfirm()}finally{a(!1)}}}}})}function Oc(e){var t=yc(),n=t.firstChild,r=n.nextSibling;return K(n,()=>e.icon),K(r,()=>e.children),B(()=>`ds-icon-text${e.class?` ${e.class}`:``}`,(e,n)=>{W(t,e,n)}),t}function kc(e){var t=bc();return K(t,R(z,{get each(){return e.options},children:t=>R(Y,{get id(){return t.id},role:`radio`,get"aria-checked"(){return e.value===t.value},get class(){return`ds-segmented-btn${e.value===t.value?` active`:``}`},get icon(){return t.icon},get text(){return t.text},get title(){return t.title},get disabled(){return t.disabled},onClick:()=>e.onChange?.(t.value)})})),B(()=>({e:`ds-segmented-switch${e.fill?` ds-segmented-switch--fill`:``}`,t:e.id,a:e[`aria-label`]}),({e,t:n,a:r},i)=>{W(t,e,i?.e),n!==i?.t&&U(t,`id`,n),r!==i?.a&&U(t,`aria-label`,r)}),t}function Ac(e){var t=xc();return t._$$click=t=>{t.preventDefault(),e.disabled||e.onChange?.(!e.checked)},K(t,(()=>{var t=V(()=>!!e.label);return()=>t()?(()=>{var t=Sc();return K(t,()=>e.label),t})():e.label})(),null),B(()=>({e:e.id,t:`ds-switch${e.checked?` checked`:``}${e.class?` ${e.class}`:``}`,a:mc(e.checked),o:e[`aria-label`]??(typeof e.label==`string`?e.label:void 0),i:e.disabled,n:e.title}),({e,t:n,a:r,o:i,i:a,n:o},s)=>{e!==s?.e&&U(t,`id`,e),W(t,n,s?.t),r!==s?.a&&U(t,`aria-checked`,r),i!==s?.o&&U(t,`aria-label`,i),a!==s?.i&&U(t,`disabled`,a),o!==s?.n&&U(t,`title`,o)}),t}function jc(e){var t=Cc();return t.addEventListener(`change`,t=>e.onChange?.(t.currentTarget.value)),K(t,R(z,{get each(){return e.options},children:t=>(()=>{var n=wc();return K(n,()=>t.label),B(()=>({e:t.value,t:t.value===e.value,a:Bo()}),({e,t,a:r},i)=>{e===i?.e&&r||(n.value=e),t===i?.t&&r||(n.selected=t)}),n})()})),B(()=>({e:e.id,t:`input-field ds-select${e.class?` ${e.class}`:``}`,a:G(e.style),o:e.value,i:e.disabled,n:e.title,s:e[`aria-label`],h:Bo()}),({e,t:n,a:r,o:i,i:a,n:o,s,h:c},l)=>{e!==l?.e&&U(t,`id`,e),W(t,n,l?.t),vs(t,r,l?.a),i===l?.o&&c||fs(t,`value`,i),a!==l?.i&&U(t,`disabled`,a),o!==l?.n&&U(t,`title`,o),s!==l?.s&&U(t,`aria-label`,s)}),t}function Mc(e){var t=Tc(),n=t.firstChild,r=n.nextSibling;return K(n,()=>e.value),K(r,()=>e.label),B(()=>`ds-stat-card${e.variant?` ds-stat-card--${e.variant}`:``}`,(e,n)=>{W(t,e,n)}),t}ns([`click`]);var Nc=H(`<div><div class=group-box-title><!><!></div><div>`),Pc=H(`<button type=button class=group-box-collapse-btn><i class="bi bi-chevron-down">`),Fc=H(`<div class=group-box-actions>`);function Ic(e){let[t,n]=L(0),r=typeof ResizeObserver>`u`?void 0:new ResizeObserver(e=>{let t=e[e.length-1]?.target;t&&n(t.offsetWidth)});Br(()=>r?.disconnect());let i=e=>{r?.disconnect(),r?.observe(e)};var a=Nc(),o=a.firstChild,s=o.firstChild,c=s.nextSibling,l=o.nextSibling;return o._$$click=()=>{e.collapsible&&e.onToggle?.()},K(o,()=>e.title,s),K(o,(()=>{var t=V(()=>!!e.collapsible);return()=>t()?(()=>{var t=Pc();return t._$$click=t=>{t.stopPropagation(),e.onToggle?.()},B(()=>({e:e.collapsed?fc(`expandSection`):fc(`collapseSection`),t:mc(!e.collapsed),a:e.collapsed?fc(`expandSection`):fc(`collapseSection`)}),({e,t:n,a:r},i)=>{e!==i?.e&&U(t,`aria-label`,e),n!==i?.t&&U(t,`aria-expanded`,n),r!==i?.a&&U(t,`title`,r)}),t})():void 0})(),c),K(a,(()=>{var t=V(()=>!!e.actions);return()=>t()?(()=>{var t=Fc();return xs(()=>i,t),K(t,()=>e.actions),t})():void 0})(),l),K(l,()=>e.children),B(()=>({e:e.id,t:`group-box${e.collapsible&&e.collapsed?` collapsed`:``}${e.actions?` group-box--has-actions`:``}${e.class?` ${e.class}`:``}`,a:G(t()>0?{"--ds-group-actions-w":`${t()+12}px`}:void 0),o:!!e.collapsible,i:`group-box-body${e.bodyClass?` ${e.bodyClass}`:``}`}),({e,t,a:n,o:r,i},s)=>{e!==s?.e&&U(a,`id`,e),W(a,t,s?.t),vs(a,n,s?.a),r!==s?.o&&o.classList.toggle(`group-box-title--collapsible`,r),W(l,i,s?.i)}),a}ns([`click`]);var Lc=H(`<div><input><!><!>`),Rc=H(`<button type=button class=input-clear-btn tabindex=-1>`);function zc(e){let t,[n,r]=L(()=>e.value??``);var i=Lc(),a=i.firstChild,o=a.nextSibling,s=o.nextSibling;return a._$$keydown=t=>{e.onKeyDown?.(t),t.defaultPrevented||t.isComposing||(t.key===`Enter`?(t.preventDefault(),e.onEnter?.()):t.key===`Escape`&&e.onEscape?.())},a._$$input=t=>{r(t.currentTarget.value),e.onInput?.(t.currentTarget.value)},a.addEventListener(`blur`,()=>e.onBlur?.()),a.addEventListener(`focus`,()=>e.onFocus?.()),xs(()=>n=>{t=n,e.ref?.(n)},a),K(i,(()=>{var n=V(()=>!e.noClear);return()=>n()&&(()=>{var n=Rc();return n._$$click=()=>{t&&(t.value=``),r(``),e.onInput?.(``),e.onClear?.(),t?.focus()},K(n,R(J,{name:`x-lg`})),B(()=>({e:fc(`clear`),t:fc(`clear`)}),({e,t},r)=>{e!==r?.e&&U(n,`title`,e),t!==r?.t&&U(n,`aria-label`,t)}),n})()})(),o),K(i,()=>e.dropdown,s),B(()=>({e:G([`input-wrapper`,e.wrapperClass,{"has-value":!e.noClear&&!e.disabled&&n().length>0}]),t:G(e.wrapperStyle),a:e.id,o:e.type??`text`,i:`input-field${e.noClear?``:` has-clear`}${e.class?` ${e.class}`:``}`,n:G(e.style),s:e.placeholder,h:e.title,r:e.autocomplete,d:e.autofocus,l:e.disabled,u:e.inputmode,c:e.enterkeyhint,w:e[`aria-label`]??e.placeholder,m:e.role,f:e[`aria-autocomplete`],y:mc(e[`aria-expanded`]),g:e[`aria-controls`],p:e[`aria-activedescendant`],b:n(),T:Bo()}),({e,t,a:n,o:r,i:o,n:s,s:c,h:l,r:u,d,l:f,u:p,c:m,w:h,m:g,f:_,y:v,g:y,p:b,b:ee,T:te},x)=>{W(i,e,x?.e),vs(i,t,x?.t),n!==x?.a&&U(a,`id`,n),r!==x?.o&&U(a,`type`,r),W(a,o,x?.i),vs(a,s,x?.n),c!==x?.s&&U(a,`placeholder`,c),l!==x?.h&&U(a,`title`,l),u!==x?.r&&U(a,`autocomplete`,u),d!==x?.d&&U(a,`autofocus`,d),f!==x?.l&&U(a,`disabled`,f),p!==x?.u&&U(a,`inputmode`,p),m!==x?.c&&U(a,`enterkeyhint`,m),h!==x?.w&&U(a,`aria-label`,h),g!==x?.m&&U(a,`role`,g),_!==x?.f&&U(a,`aria-autocomplete`,_),v!==x?.y&&U(a,`aria-expanded`,v),y!==x?.g&&U(a,`aria-controls`,y),b!==x?.p&&U(a,`aria-activedescendant`,b),ee===x?.b&&te||fs(a,`value`,ee)}),i}ns([`input`,`keydown`,`click`]);var Bc=H(`<div class=ds-subtabs><div class=ds-subtabs-left role=tablist>`),Vc=H(`<span class=ds-subtab-label>`),Hc=H(`<span class=ds-subtab-count>`),Uc=H(`<i>`),Wc=H(`<div class=ds-subtabs-right>`);function Gc(e){let t;Kr(()=>{let e=t;if(!e)return;let n=!1,r=!1,i=0,a=0,o=()=>e.scrollWidth>e.clientWidth,s=t=>{!o()||Math.abs(t.deltaY)<Math.abs(t.deltaX)||t.deltaY===0||(t.deltaY<0?e.scrollLeft>0:e.scrollLeft<e.scrollWidth-e.clientWidth)&&(t.preventDefault(),e.scrollLeft+=t.deltaY)},c=t=>{t.pointerType===`mouse`&&t.button===0&&o()&&(n=!0,r=!1,i=t.clientX,a=e.scrollLeft)},l=t=>{if(!n)return;let o=t.clientX-i;!r&&Math.abs(o)>3&&(r=!0,e.classList.add(`is-dragging`),e.setPointerCapture(t.pointerId)),r&&(e.scrollLeft=a-o)},u=()=>{n&&(n=!1,r&&(e.classList.remove(`is-dragging`),setTimeout(()=>r=!1,50)))},d=e=>{r&&(e.preventDefault(),e.stopPropagation())};return e.addEventListener(`wheel`,s,{passive:!1}),e.addEventListener(`pointerdown`,c),e.addEventListener(`pointermove`,l),e.addEventListener(`pointerup`,u),e.addEventListener(`pointercancel`,u),e.addEventListener(`click`,d,!0),()=>{e.removeEventListener(`wheel`,s),e.removeEventListener(`pointerdown`,c),e.removeEventListener(`pointermove`,l),e.removeEventListener(`pointerup`,u),e.removeEventListener(`pointercancel`,u),e.removeEventListener(`click`,d,!0)}}),No(()=>e.activeTab,()=>{let e=requestAnimationFrame(()=>{t?.querySelector(`.ds-subtab.active`)?.scrollIntoView({block:`nearest`,inline:`nearest`})});return()=>cancelAnimationFrame(e)});var n=Bc(),r=n.firstChild,i=t;return typeof i==`function`||Array.isArray(i)?xs(()=>i,r):t=r,K(r,R(z,{get each(){return e.tabs},children:t=>R(Y,{get class(){return`ds-subtab${e.activeTab===t.id?` active`:``}`},role:`tab`,get"aria-selected"(){return e.activeTab===t.id},get title(){return V(()=>typeof t.count==`number`)()?`${t.label} (${t.count})`:t.label},onClick:()=>e.onSwitch(t.id),get children(){return[V(()=>V(()=>!!t.icon)()?(()=>{var e=Uc();return B(()=>`bi ${t.icon}`,(t,n)=>{W(e,t,n)}),e})():void 0),(()=>{var n=Vc();return K(n,(()=>{var n=V(()=>!!e.compact);return()=>n()?t.shortLabel??t.label:t.label})()),n})(),R(Lo,{get when(){return typeof t.count==`number`},get children(){var e=Hc();return K(e,()=>t.count),e}})]}})})),K(n,(()=>{var t=V(()=>!!e.right);return()=>t()?(()=>{var t=Wc();return K(t,()=>e.right),t})():void 0})(),null),B(()=>e[`aria-label`],e=>{U(r,`aria-label`,e)}),n}var Kc=H(`<div><div class=ds-modal-window role=dialog aria-modal=true tabindex=-1><!><!><!>`),qc=H(`<div class=ds-modal-header><span class=ds-modal-title>`),Jc=H(`<div class=ds-modal-body>`),Yc=H(`<div class=ds-modal-footer>`),Xc=`button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])`;function Zc(e){return Array.from(e.querySelectorAll(Xc)).filter(e=>e.getAttribute(`aria-hidden`)!==`true`&&(e.offsetParent!==null||e.getClientRects().length>0))}var Qc=80;function $c(e){let t,n,r=Fo(),i=()=>{(!e.canClose||e.canClose())&&e.onClose?.()},a=t=>{if(!e.sheet||!pc()||!n||t.button!==0||t.target.closest(`button`))return;let r=t.clientY,a=t.timeStamp,o=t.currentTarget,s=0;o.setPointerCapture(t.pointerId),n.classList.add(`sw-dragging`);let c=e=>{s=Math.max(0,e.clientY-r),n&&(n.style.transform=s?`translateY(${s}px)`:``)},l=e=>{o.removeEventListener(`pointermove`,c),o.removeEventListener(`pointerup`,l),o.removeEventListener(`pointercancel`,l);let t=s>24&&s/Math.max(1,e.timeStamp-a)>.6;n&&(n.classList.remove(`sw-dragging`),n.style.transform=``),e.type===`pointerup`&&(s>Qc||t)&&i()};o.addEventListener(`pointermove`,c),o.addEventListener(`pointerup`,l),o.addEventListener(`pointercancel`,l)};return No(()=>!!e.open,e=>{if(!e)return;let t=document.activeElement instanceof HTMLElement?document.activeElement:null,r=e=>{if(e.key===`Escape`){e.preventDefault(),i();return}if(e.key!==`Tab`||!n)return;let t=Zc(n),r=t[0],a=t[t.length-1];!r||!a?(e.preventDefault(),n.focus()):n.contains(document.activeElement)?e.shiftKey&&(document.activeElement===r||document.activeElement===n)?(e.preventDefault(),a.focus()):!e.shiftKey&&document.activeElement===a&&(e.preventDefault(),r.focus()):(e.preventDefault(),(e.shiftKey?a:r).focus())},a=e=>{n&&!n.contains(e.target)&&(Zc(n)[0]??n).focus()};return window.addEventListener(`keydown`,r),document.addEventListener(`focusin`,a),queueMicrotask(()=>{n&&!n.contains(document.activeElement)&&(n.querySelector(`[autofocus]`)??Zc(n)[0]??n).focus()}),()=>{window.removeEventListener(`keydown`,r),document.removeEventListener(`focusin`,a),t?.isConnected&&t.focus()}}),V(()=>V(()=>!!e.open)()?R(Hs,{get mount(){return document.body},get children(){var o=Kc(),s=o.firstChild,c=s.firstChild,l=c.nextSibling,u=l.nextSibling;o._$$click=e=>{e.target===t&&i()};var d=t;typeof d==`function`||Array.isArray(d)?xs(()=>d,o):t=o;var f=n;return typeof f==`function`||Array.isArray(f)?xs(()=>f,s):n=s,K(s,(()=>{var t=V(()=>e.title!==void 0);return()=>t()?(()=>{var t=qc(),n=t.firstChild;return t._$$pointerdown=a,U(n,`id`,r),K(n,()=>e.title),K(t,R(Y,{class:`ds-modal-close`,get title(){return`${fc(`close`)} (Esc)`},get icon(){return R(J,{name:`x-lg`})},onClick:i}),null),t})():void 0})(),c),K(s,(()=>{var t=V(()=>e.children!==void 0);return()=>t()?(()=>{var t=Jc();return K(t,()=>e.children),t})():void 0})(),l),K(s,(()=>{var t=V(()=>e.footer!==void 0);return()=>t()?(()=>{var t=Yc();return K(t,()=>e.footer),t})():void 0})(),u),B(()=>({e:`ds-modal-backdrop${e.floating?` ds-modal--floating`:``}${e.sheet?` ds-modal--sheet`:``}${e.class?` ${e.class}`:``}`,t:e.id,a:e.title===void 0?void 0:r,o:G(e.width?{width:`${e.width}px`}:void 0)}),({e,t,a:n,o:r},i)=>{W(o,e,i?.e),t!==i?.t&&U(o,`id`,t),n!==i?.a&&U(s,`aria-labelledby`,n),vs(s,r,i?.o)}),o}}):void 0)}ns([`click`,`pointerdown`]);var el=H(`<div><!><div class=ds-fill><!><!></div><!>`),tl=H(`<div class=ds-item-corner-mark>`),nl=H(`<div class=ds-item-actions>`);function rl(e){var t=el(),n=t.firstChild,r=n.nextSibling,i=r.firstChild,a=i.nextSibling,o=r.nextSibling;return t._$$keydown=t=>{e.onClick&&t.target===t.currentTarget&&(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),e.onClick())},t._$$click=()=>e.onClick?.(),K(t,(()=>{var t=V(()=>!!e.followed);return()=>t()?(()=>{var t=tl();return B(()=>e.followedTitle,e=>{U(t,`title`,e)}),t})():void 0})(),n),K(t,()=>e.leading,r),K(r,()=>e.title,i),K(r,()=>e.body,a),K(t,(()=>{var t=V(()=>!!e.actions);return()=>t()?(()=>{var t=nl();return t._$$click=e=>e.stopPropagation(),K(t,()=>e.actions),t})():void 0})(),o),B(()=>({e:G([`ds-item`,e.class,{selected:!!e.selected,"ds-item-read":!!e.read,"ds-item-blacklisted":!!e.blacklisted,"ds-item-followed":!!e.followed}]),t:G(e.style),a:e.onClick?`button`:void 0,o:e.onClick?0:void 0,i:mc(e.onClick&&e.selected!==void 0?e.selected:void 0),n:G(e.fillStyle)}),({e,t:n,a:i,o:a,i:o,n:s},c)=>{W(t,e,c?.e),vs(t,n,c?.t),i!==c?.a&&U(t,`role`,i),a!==c?.o&&U(t,`tabindex`,a),o!==c?.i&&U(t,`aria-pressed`,o),vs(r,s,c?.n)}),t}ns([`click`,`keydown`]);var il=H(`<div class=ds-settings-row><div class=ds-settings-row-label><div class=ds-label></div></div><div class=ds-settings-row-control>`),al=H(`<div class="ds-muted ds-settings-row-desc">`);function ol(e){var t=il(),n=t.firstChild,r=n.firstChild,i=n.nextSibling;return K(r,()=>e.label),K(n,(()=>{var t=V(()=>!!e.desc);return()=>t()?(()=>{var t=al();return K(t,()=>e.desc),t})():e.desc})(),null),K(i,()=>e.children),B(()=>({e:!!e.divider,t:!!e.stacked}),({e,t:n},r)=>{e!==r?.e&&t.classList.toggle(`has-divider`,e),n!==r?.t&&t.classList.toggle(`is-stacked`,n)}),t}function sl(e){return R(ol,{get label(){return e.label},get desc(){return e.desc},get divider(){return e.divider},get children(){return R(Ac,{get id(){return e.id},get checked(){return e.checked},get onChange(){return e.onChange},get disabled(){return e.disabled},get title(){return e.title},get"aria-label"(){return V(()=>typeof e.label==`string`)()?e.label:void 0}})}})}var cl=H(`<div role=status aria-live=polite><svg class=ds-yinyang-spinner viewBox="0 0 100 100"width=18 height=18 aria-hidden=true><circle cx=50 cy=50 r=46 fill=#ffffff stroke=#c62828 stroke-width=4></circle><path d="M 50 4 A 46 46 0 0 1 50 96 A 23 23 0 0 1 50 50 A 23 23 0 0 0 50 4 Z"fill=#e53935></path><circle cx=50 cy=27 r=7.5 fill=#e53935></circle><circle cx=50 cy=73 r=7.5 fill=#ffffff></circle></svg><span class=ds-loading-text>…`),ll=H(`<div class=ds-empty-state><!><!>`),ul=H(`<div role=alert><span class=ds-muted>`),dl=H(`<div><span></span><!>`),fl=H(`<span class=ds-banner-actions>`),pl=H(`<div role=progressbar aria-valuemin=0 aria-valuemax=100><div class=ds-progress-fill>`),ml=H(`<div><div class=ds-drop-icon></div><span>`);function hl(e,t=140){let[n,r]=L(!1);return No(()=>e(),e=>{if(!e){r(!1);return}let n=setTimeout(()=>r(!0),t);return()=>clearTimeout(n)}),n}function gl(e){var t=cl(),n=t.firstChild.nextSibling;return K(n,()=>e.message??fc(`loading`),n.firstChild),B(()=>`ds-loading-screen${e.inline?` ds-loading-screen--inline`:``}`,(e,n)=>{W(t,e,n)}),t}function _l(e){var t=ll(),n=t.firstChild,r=n.nextSibling;return K(t,(()=>{var t=V(()=>!!e.icon);return()=>t()?R(J,{get name(){return e.icon}}):void 0})(),n),K(t,()=>e.children,r),B(()=>G(e.style),(e,n)=>{vs(t,e,n)}),t}function vl(e){var t=ul();return K(t.firstChild,()=>e.message),K(t,R(Y,{get icon(){return R(J,{name:`arrow-clockwise`})},get text(){return e.retryText??fc(`retry`)},onClick:()=>e.onRetry()}),null),B(()=>`ds-error-row${e.class?` ${e.class}`:``}`,(e,n)=>{W(t,e,n)}),t}function yl(e){var t=dl(),n=t.firstChild,r=n.nextSibling;return K(t,(()=>{var t=V(()=>!!e.icon);return()=>t()?R(J,{get name(){return e.icon}}):void 0})(),n),K(n,()=>e.children),K(t,(()=>{var t=V(()=>!!e.actions);return()=>t()?(()=>{var t=fl();return K(t,()=>e.actions),t})():void 0})(),r),B(()=>({e:`ds-banner${e.tone&&e.tone!==`info`?` ds-banner--${e.tone}`:``}`,t:e.tone===`error`?`alert`:`status`}),({e,t:n},r)=>{W(t,e,r?.e),n!==r?.t&&U(t,`role`,n)}),t}function bl(e){let t=()=>e.value===void 0?void 0:Math.min(100,Math.max(0,e.value*100)),n=()=>`ds-progress-track`+(t()===void 0?` ds-progress-track--indeterminate`:``)+(e.thin?` ds-progress-track--thin`:``)+(e.error?` ds-progress-track--error`:``)+(e.class?` ${e.class}`:``);var r=pl(),i=r.firstChild;return B(()=>({e:G(n()),t:G(e.style),a:e[`aria-label`],o:t()===void 0?void 0:Math.round(t()),i:G(t()===void 0?void 0:`width: ${t()}%`)}),({e,t,a:n,o:a,i:o},s)=>{W(r,e,s?.e),vs(r,t,s?.t),n!==s?.a&&U(r,`aria-label`,n),a!==s?.o&&U(r,`aria-valuenow`,a),vs(i,o,s?.i)}),r}function xl(e){var t=ml(),n=t.firstChild,r=n.nextSibling;return K(n,R(J,{get name(){return e.icon??`image`}})),K(r,()=>e.children),B(()=>({e:`ds-drop-zone${e.active?` ds-drop-active`:``}${e.class?` ${e.class}`:``}`,t:G(e.style)}),({e,t:n},r)=>{W(t,e,r?.e),vs(t,n,r?.t)}),t}function Sl(e){let[t,n]=L(e.theme()),[r,i]=L(e.accent()),[a,o]=L(e.density()),[s,c]=L(e.layout()),[l,u]=L(e.layoutPref()),d=e.subscribe(e=>{n(e.theme),i(e.accent),o(e.density),c(e.layout),u(e.layoutPref)});return pe()&&Br(d),{theme:t,accent:r,density:a,isDark:()=>(t(),e.isDark()),layout:s,layoutPref:l,isMobile:()=>s()!==`desktop`}}var Cl=H(`<header><div class=sw-appbar-leading></div><h1 class=sw-appbar-title></h1><div class=sw-appbar-actions>`),wl=H(`<nav>`),Tl=H(`<button type=button><span class=sw-bottom-nav-icon><!><!></span><span class=sw-bottom-nav-text>`),El=H(`<span class=sw-bottom-nav-badge>`);function Dl(e){let t=Sl(e.sw),n=(t,n,r)=>({value:t,id:e.id?`${e.id}-${t}`:void 0,icon:R(J,{name:n}),text:e.iconsOnly?void 0:fc(r),title:fc(r)});return R(kc,{get id(){return e.id},get fill(){return e.fill},get"aria-label"(){return fc(`layout`)},get value(){return t.layoutPref()},onChange:t=>{e.sw.setLayout(t),e.onChange?.(t)},get options(){return[n(`auto`,`display`,`layoutAuto`),n(`desktop`,`pc-display`,`layoutDesktop`),n(`mobile`,`phone`,`layoutMobile`),n(`mobile-dense`,`grid-3x3-gap`,`layoutMobileDense`)]}})}function Ol(e){var t=Cl(),n=t.firstChild,r=n.nextSibling,i=r.nextSibling;return K(n,(()=>{var t=V(()=>!!e.onBack);return()=>t()?R(Y,{class:`sw-appbar-back`,size:`sm`,get icon(){return R(J,{name:`chevron-left`})},get text(){return e.backText??fc(`back`)},onClick:t=>e.onBack?.(t)}):e.leading})()),K(r,()=>e.title),K(i,()=>e.actions),B(()=>({e:`sw-appbar${e.class?` ${e.class}`:``}`,t:e.id}),({e,t:n},r)=>{W(t,e,r?.e),n!==r?.t&&U(t,`id`,n)}),t}function kl(e){var t=wl();return K(t,R(z,{get each(){return e.items},children:t=>(()=>{var n=Tl(),r=n.firstChild,i=r.firstChild,a=i.nextSibling,o=r.nextSibling;return n._$$click=()=>e.onChange?.(t.value),K(r,()=>t.icon,i),K(r,(()=>{var e=V(()=>t.badge!==void 0&&t.badge!==0&&t.badge!==``);return()=>e()?(()=>{var e=El();return K(e,()=>t.badge),e})():void 0})(),a),K(o,()=>t.text),B(()=>({e:t.id,t:`sw-bottom-nav-item${e.value===t.value?` active`:``}`,a:e.value===t.value?`page`:void 0,o:t.disabled}),({e,t,a:r,o:i},a)=>{e!==a?.e&&U(n,`id`,e),W(n,t,a?.t),r!==a?.a&&U(n,`aria-current`,r),i!==a?.o&&U(n,`disabled`,i)}),n})()})),B(()=>({e:`sw-bottom-nav${e.class?` ${e.class}`:``}`,t:e.id,a:e[`aria-label`]}),({e,t:n,a:r},i)=>{W(t,e,i?.e),n!==i?.t&&U(t,`id`,n),r!==i?.a&&U(t,`aria-label`,r)}),t}ns([`click`]);var Al=()=>decodeURIComponent(location.hash.replace(/^#\/?/,``).split(/[?#]/)[0]??``),[jl,Ml]=L(Al());window.addEventListener(`hashchange`,()=>Ml(Al()));function Nl(e){return e?`#/${e}`:`#/`}function Pl(e){location.hash=Nl(e)}var Fl=H(`<div><pre><code>`),Il=H(`<p class=site-p>`),Ll=H(`<div class=site-demo>`),Rl=H(`<div class=site-table-wrap><table class=site-table><thead><tr></tr></thead><tbody>`),zl=H(`<th scope=col>`),Bl=H(`<tr>`),Vl=H(`<td>`),Hl=H(`<span class=site-props-title>`),Ul=H(`<code>`),Wl=H(`<code class=site-type>`),Gl=H(`<span class=ds-muted>–`),Kl=[{id:`start`,label:`Getting started`},{id:`foundations`,label:`Foundations`},{id:`controls`,label:`Controls`},{id:`containers`,label:`Containers`},{id:`feedback`,label:`Feedback`},{id:`mobile`,label:`Mobile layout`},{id:`pro`,label:`Editor layer (pro)`},{id:`vanilla`,label:`Without a framework`}];function ql(e){let[t,n]=L(!1),r,i=()=>{navigator.clipboard?.writeText(e.code).then(()=>{clearTimeout(r),n(!0),r=setTimeout(()=>n(!1),1500)})};var a=Fl();return K(a.firstChild.firstChild,()=>e.code),K(a,R(Y,{class:`site-code-copy`,size:`xs`,get icon(){return R(J,{get name(){return t()?`check-lg`:`clipboard`}})},get text(){return t()?`Copied`:`Copy`},title:`Copy the code`,onClick:i}),null),B(()=>`site-code${e.class?` ${e.class}`:``}`,(e,t)=>{W(a,e,t)}),a}function X(e){let[t,n]=L(!0);return R(Ic,{class:`site-example`,get title(){return e.title},get actions(){return R(Y,{size:`xs`,get icon(){return R(J,{name:`code-slash`})},text:`Code`,get active(){return t()},get"aria-pressed"(){return t()},get title(){return t()?`Hide the code`:`Show the code`},onClick:()=>n(!t())})},get children(){return[R(Lo,{get when(){return e.desc},get children(){var t=Il();return K(t,()=>e.desc),t}}),(()=>{var t=Ll();return K(t,()=>e.children),t})(),R(Lo,{get when(){return t()},get children(){return R(ql,{get code(){return e.code}})}})]}})}function Jl(e){var t=Rl(),n=t.firstChild,r=n.firstChild,i=r.firstChild,a=r.nextSibling;return K(i,R(z,{get each(){return e.headers},children:e=>(()=>{var t=zl();return K(t,e),t})()})),K(a,R(z,{get each(){return e.rows},children:e=>(()=>{var t=Bl();return K(t,R(z,{each:e,children:e=>(()=>{var t=Vl();return K(t,e),t})()})),t})()})),B(()=>e[`aria-label`],e=>{U(n,`aria-label`,e)}),t}function Z(e){return R(Ic,{class:`site-props`,get title(){var t=Hl();return K(t,()=>e.title),t},get children(){return R(Jl,{get"aria-label"(){return e.title},headers:[`Prop`,`Type`,`Default`,`Description`],get rows(){return e.rows.map(([e,t,n,r])=>[(()=>{var t=Ul();return K(t,e),t})(),(()=>{var e=Wl();return K(e,t),e})(),n?(()=>{var e=Ul();return K(e,n),e})():Gl(),r])}})}})}function Q(e){return R(Ic,{class:`site-props`,get title(){return e.title??`CSS classes`},get children(){return R(Jl,{get"aria-label"(){return e.title??`CSS classes`},headers:[`Class`,`What it is`],get rows(){return e.rows.map(([e,t])=>[(()=>{var t=Ul();return K(t,e),t})(),t])}})}})}function Yl(e){var t=Il();return K(t,()=>e.children),t}var Xl=H(`<ul class=site-list>`),Zl=H(`<li><b>.</b> `),Ql=`npm install github:FuouM/soulwindow#v1.1.0     # or: bun add github:FuouM/soulwindow#v1.1.0`,$l=`// vite.config.ts: paints the saved theme before first paint (no white flash in dark mode)
import { soulwindow } from "soulwindow/vite";
export default defineConfig({
  plugins: [solid(), soulwindow({ storagePrefix: "myapp-", layout: "auto" })],
});`,eu=`// main.tsx
import "bootstrap-icons/font/bootstrap-icons.css";
import "soulwindow/css";
import "soulwindow/css/pro/daw.css"; // editors only
import { createSoulWindow } from "soulwindow/runtime";

export const sw = createSoulWindow({ storagePrefix: "myapp-", layout: "auto" }); // same options as the plugin`,tu=`import { Button, GroupBox, IconText, Icon } from "soulwindow/solid";

<GroupBox title={<IconText icon={<Icon name="gear" />}>Settings</IconText>}>
  <Button variant="primary" text="Save" onClick={save} />
</GroupBox>`,nu=[[`Import, never copy`,`Use soulwindow/css, /solid, /vanilla and /runtime. Copies are what drifted apart.`],[`Colours come from tokens`,`No hex or rgb in app CSS: var(--sys-*), var(--sw-*). Canvas code uses readTokens().`],[`Sizes come from density`,`var(--sw-control-h) and friends, never per-context !important overrides.`],[`App CSS goes in @layer app`,`No unlayered rules, no !important to win a specificity fight. z-index only from --z-*.`],[`Use the existing primitive`,`.win-button, .group-box, .ds-modal-*, .ds-segmented-switch before making a new one.`]],ru=[{id:``,title:`SoulWindow`,group:`start`,icon:`house`,summary:`The WinForms-style design system shared by DynastyReader, Lyric-Sync, probable-video-editor and Project-Curator: dense, flat, 1px borders, Segoe UI, group boxes rather than cards.`,render:()=>[R(Yl,{children:`One set of tokens and themes, one cascade-layer order and one class vocabulary. Solid components and plain-DOM helpers render the same markup on top of it, a pro layer adds editor chrome, and a layout switch gives phones an Apple HIG-sized UI that keeps the WinForms look. Every page here is live: change the theme, accent, density or layout from the toolbar and everything follows.`}),R(Ic,{get title(){return R(Oc,{get icon(){return R(J,{name:`box-seam`})},children:`Install`})},get children(){return[R(ql,{code:Ql}),R(Yl,{children:`The Solid components need Solid 2 (solid-js and @solidjs/web 2.x) and ship as TypeScript sources the app's Solid plugin compiles. CSS, runtime and vanilla are plain files and need no framework.`})]}}),R(Ic,{get title(){return R(Oc,{get icon(){return R(J,{name:`gear-wide-connected`})},children:`Set up`})},get children(){return[R(ql,{code:$l}),R(ql,{code:eu}),R(ql,{code:tu})]}}),R(Z,{title:`createSoulWindow options (and the Vite plugin's)`,rows:[[`storagePrefix`,`string`,`"sw-"`,`localStorage key prefix.`],[`themes`,`Record<string, ThemeDef>`,`DEFAULT_THEMES`,`Theme registry; each id needs a :root[data-theme] block.`],[`defaultTheme`,`string`,`"system"`,`A theme id, or "system" to follow the OS.`],[`density`,`"compact" | "comfortable" | "touch" | "auto"`,`"comfortable"`,`auto picks touch on coarse pointers.`],[`layout`,`"auto" | "desktop" | "mobile" | "mobile-dense"`,``,`Turns the layout switch on and sets the default. Left out: no data-layout, the app is unchanged.`],[`mobileQuery`,`string`,`MOBILE_QUERY`,`Media query that makes auto pick a mobile layout.`],[`autoMobile`,`"mobile" | "mobile-dense"`,`"mobile"`,`Which mobile layout auto picks on a phone.`],[`layoutKey / legacyLayoutKey`,`string`,`"layout" / "ui-mode"`,`Storage keys for the layout choice.`]]}),R(Ic,{get title(){return R(Oc,{get icon(){return R(J,{name:`journal-check`})},children:`Rules for apps`})},get children(){var e=Xl();return K(e,()=>nu.map(([e,t])=>(()=>{var n=Zl(),r=n.firstChild;return K(r,e,r.firstChild),K(n,t,null),n})())),e}})]}];function iu(e){let t=new Map;for(let n of e.matchAll(/^[ \t]*\/\/ #region ([\w-]+)[^\n]*\n([\s\S]*?)^[ \t]*\/\/ #endregion/gm))t.set(n[1],au(n[2]));return e=>{let n=t.get(e);if(n===void 0)throw Error(`No #region ${e} in the page source`);return n}}function au(e){let t=e.replace(/\s+$/,``).split(`
`),n=t.filter(e=>e.trim()).map(e=>/^[ \t]*/.exec(e)[0].length),r=n.length?Math.min(...n):0;return t.map(e=>e.slice(r)).join(`
`)}var ou=`import { For } from "solid-js";
import { Button, Icon, InputField, LayoutSwitch, SegmentedSwitch, Switch, useSoulWindow } from "../../../solid";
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

const SPACE_TOKENS = ["--space-1", "--space-2", "--space-3", "--space-4", "--space-5", "--space-6"];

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
    summary: "Light, dark and high contrast, and any accent colour. Themes change colours only, so components need no per-theme CSS.",
    imports: \`import { createSoulWindow } from "soulwindow/runtime";\`,
    render: () => (
      <>
        <Example title="Theme" desc="The choice is saved; until then the theme follows the system (light or dark)." code={code("theme")}>
          <ThemePicker />
          <Sample />
        </Example>
        <Example
          title="Accent"
          desc="One colour, a preset or any hex, drives primary buttons, selection, toggles, focus rings and links. It is adjusted per theme so it stays readable."
          code={code("accent")}
        >
          <AccentPicker />
          <Sample />
        </Example>
        <PropsTable
          title="Controller (createSoulWindow)"
          rows={[
            ["theme() / setTheme(id)", "string", "", "Current theme id; setTheme saves it."],
            ["cycleTheme()", "", "", "Next theme in the registry."],
            ["isDark()", "boolean", "", "For canvas code and images."],
            ["accent() / setAccent(color)", "string", '"default"', '"default", a preset id ("pink") or a hex colour.'],
            ["themes / kit.PRESETS", "", "", "The theme registry and the accent presets."],
            ["subscribe(fn)", "() => void", "", "Called on every change; returns an unsubscribe function. In Solid use useSoulWindow(sw)."],
          ]}
        />
        <P>
          Add a theme by passing <code>themes</code> to createSoulWindow and the Vite plugin, with a matching <code>:root[data-theme="id"]</code> block
          of tokens. A component never has theme selectors; if a theme needs a different value, it gets a component token.
        </P>
      </>
    ),
  },
  {
    id: "density-layout",
    title: "Density and layout",
    group: "foundations",
    icon: "aspect-ratio",
    summary: "Density changes sizes only (compact, comfortable, touch). The layout switch picks the desktop or phone UI.",
    imports: \`import { createSoulWindow } from "soulwindow/runtime";\\nimport { LayoutSwitch } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Density" desc='Not saved: an app decides density from the platform on each start (density: "auto" picks touch on touch screens).' code={code("density")}>
          <DensityPicker />
          <Sample />
        </Example>
        <DocTable
          aria-label="Densities"
          headers={["Density", "What changes"]}
          rows={[
            [<b>Compact</b>, "Editors (the pro layer): the tightest rows."],
            [<b>Comfortable</b>, "The desktop default: 24px controls."],
            [<b>Touch</b>, "The WinForms look kept, with 32px row actions, scrolling tab rows, stacked settings and full-screen dialogs."],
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
    summary: "Colours, sizes and spacing as CSS custom properties, with their values right now. Apps use tokens, never raw colours.",
    render: () => (
      <>
        <Example title="Colour tokens" desc="Values follow the theme and accent: switch them in the toolbar and watch." code={\`.my-panel {\\n  background: var(--sys-window-bg);\\n  border: 1px solid var(--sys-border-dark);\\n  color: var(--sys-control-text);\\n}\`}>
          <ColorTokens />
        </Example>
        <Example title="Size tokens" desc="Values follow the density and the layout." code={\`.my-toolbar .win-button {\\n  height: var(--sw-control-h);\\n}\`}>
          <SizeTokens />
        </Example>
        <Example title="Spacing" code={\`.my-row {\\n  display: flex;\\n  gap: var(--space-3);\\n}\`}>
          <SpaceTokens />
        </Example>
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
          Auto follows the screen. Mobile is the phone UI at Apple HIG sizes in the WinForms look; Mobile dense is the desktop UI made tappable. On
          screen now: <b>{s.layout()}</b>.
        </>
      }
      code={\`// main.tsx and vite.config.ts: opt in with the same options\\nconst sw = createSoulWindow({ storagePrefix: "myapp-", layout: "auto" });\\n\\n// anywhere in the UI\\n<LayoutSwitch sw={sw} />\`}
    >
      <LayoutSwitch sw={sw} />
    </Example>
  );
}
`,su=H(`<div class=site-row><!><!><!><a href=#/themes>A link`),cu=H(`<div class=site-row><span class=site-swatches role=group aria-label="Accent colour"></span><input type=color class=site-color aria-label="Any colour"title="Any colour"><span class=ds-muted>accent: `),lu=H(`<button class=site-swatch>`),uu=H(`<div class=ds-label-sm>`),du=H(`<div class=site-tokens>`),fu=H(`<div class=site-token><span class=site-chip></span><code></code><span class="ds-muted site-token-value">`),pu=H(`<code>`),mu=H(`<div class=site-col>`),hu=H(`<div class=site-row><code class=site-space-name></code><span class=site-space-bar></span><span class=ds-muted>`),gu=H(`<code>themes`),_u=H(`<code>:root[data-theme="id"]`),vu=H(`<b>Compact`),yu=H(`<b>Comfortable`),bu=H(`<b>Touch`),xu=H(`<code>readTokens("--tl-")`),Su=H(`<code>--z-*`),Cu=H(`<code>@layer app`),wu=H(`<b>`),Tu=iu(ou);function Eu(){var e=su(),t=e.firstChild,n=t.nextSibling,r=n.nextSibling,i=r.nextSibling;return K(e,R(Y,{text:`Default`}),t),K(e,R(Y,{variant:`primary`,get icon(){return R(J,{name:`save`})},text:`Primary`}),n),K(e,R(Ac,{checked:!0,label:`On`}),r),K(e,R(zc,{placeholder:`Input`,noClear:!0,wrapperStyle:{width:`120px`}}),i),_s(i),e}function Du(){let e=Sl(q);return R(kc,{"aria-label":`Theme`,get value(){return e.theme()},onChange:e=>q.setTheme(e),get options(){return Object.entries(q.themes).map(([e,t])=>({value:e,text:t.label}))}})}function Ou(){let e=Sl(q);var t=cu(),n=t.firstChild,r=n.nextSibling,i=r.nextSibling;return K(n,R(z,{get each(){return q.kit.PRESETS},children:t=>(()=>{var n=lu();return n._$$click=()=>q.setAccent(t.id),B(()=>({e:t.hex,t:t.label,a:t.label,o:e.accent()===t.id?`true`:`false`}),({e,t,a:r,o:i},a)=>{e!==a?.e&&ys(n,`background`,e),t!==a?.t&&U(n,`title`,t),r!==a?.a&&U(n,`aria-label`,r),i!==a?.o&&U(n,`aria-pressed`,i)}),n})()})),r._$$input=e=>q.setAccent(e.currentTarget.value),K(i,()=>e.accent(),null),B(()=>q.kit.resolveHex(e.accent()),e=>{r.value=e??``}),t}function ku(){let e=Sl(q);return R(kc,{"aria-label":`Density`,get value(){return e.density()},onChange:e=>q.setDensity(e),options:[{value:`compact`,text:`Compact`},{value:`comfortable`,text:`Comfortable`},{value:`touch`,text:`Touch`}]})}var Au=[[`Surfaces`,[`--sys-control-bg`,`--sys-window-bg`,`--sys-card-bg`,`--sys-menu-bg`,`--sys-status-bg`,`--sys-hover-bg`,`--sys-bg-active`]],[`Text`,[`--sys-control-text`,`--sys-text-secondary`,`--sys-text-muted`,`--sys-link`,`--sys-highlight-text`]],[`Lines`,[`--sys-border-light`,`--sys-border-medium`,`--sys-border-dark`,`--sys-border-focus`,`--sys-button-border`]],[`Accent`,[`--sys-accent`,`--sys-primary`,`--sys-highlight-bg`,`--sys-button-hover`,`--sys-button-active`]],[`Status`,[`--sw-ok`,`--sw-warn`,`--sw-err`,`--ds-danger-bg`,`--ds-status-fresh-bg`,`--ds-status-stale-bg`]]],ju=[[`--sw-control-h`,`Buttons, inputs, selects, segmented switches, sub-tabs`],[`--sw-control-h-sm`,`Buttons in group-box headers`],[`--sw-icon-btn`,`Square icon-only buttons`],[`--sw-row-action`,`Action buttons at the end of a list row`],[`--sw-font-base`,`Body text`],[`--sw-header-h`,`Dialog and sheet header`],[`--sw-appbar-h`,`App bar, without the safe area`],[`--sw-bottom-nav-h`,`Bottom nav items, without the safe area`],[`--sw-gutter`,`Side margin of .sw-app-main`],[`--sw-row-pad`,`List row padding`]],Mu=[`--space-1`,`--space-2`,`--space-3`,`--space-4`,`--space-5`,`--space-6`];function Nu(){let e=Sl(q);return t=>(e.theme(),e.accent(),e.density(),e.layout(),getComputedStyle(document.documentElement).getPropertyValue(t).trim())}function Pu(){let e=Nu();return R(z,{each:Au,children:([t,n])=>[(()=>{var e=uu();return K(e,t),e})(),(()=>{var t=du();return K(t,R(z,{each:n,children:t=>(()=>{var n=fu(),r=n.firstChild,i=r.nextSibling,a=i.nextSibling;return ys(r,`background`,`var(${t})`),K(i,t),K(a,()=>e(t)),B(()=>`${t}: ${e(t)}`,e=>{U(n,`title`,e)}),n})()})),t})()]})}function Fu(){let e=Nu();return R(Jl,{"aria-label":`Size tokens`,headers:[`Token`,`Now`,`Used for`],get rows(){return ju.map(([t,n])=>[(()=>{var e=pu();return K(e,t),e})(),(()=>{var n=pu();return K(n,()=>e(t)),n})(),n])}})}function Iu(){let e=Nu();var t=mu();return K(t,R(z,{each:Mu,children:t=>(()=>{var n=hu(),r=n.firstChild,i=r.nextSibling,a=i.nextSibling;return K(r,t),ys(i,`width`,`var(${t})`),K(a,()=>e(t)),n})()})),t}var Lu=[{id:`themes`,title:`Themes and accents`,group:`foundations`,icon:`palette`,summary:`Light, dark and high contrast, and any accent colour. Themes change colours only, so components need no per-theme CSS.`,imports:`import { createSoulWindow } from "soulwindow/runtime";`,render:()=>[R(X,{title:`Theme`,desc:`The choice is saved; until then the theme follows the system (light or dark).`,get code(){return Tu(`theme`)},get children(){return[R(Du,{}),R(Eu,{})]}}),R(X,{title:`Accent`,desc:`One colour, a preset or any hex, drives primary buttons, selection, toggles, focus rings and links. It is adjusted per theme so it stays readable.`,get code(){return Tu(`accent`)},get children(){return[R(Ou,{}),R(Eu,{})]}}),R(Z,{title:`Controller (createSoulWindow)`,rows:[[`theme() / setTheme(id)`,`string`,``,`Current theme id; setTheme saves it.`],[`cycleTheme()`,``,``,`Next theme in the registry.`],[`isDark()`,`boolean`,``,`For canvas code and images.`],[`accent() / setAccent(color)`,`string`,`"default"`,`"default", a preset id ("pink") or a hex colour.`],[`themes / kit.PRESETS`,``,``,`The theme registry and the accent presets.`],[`subscribe(fn)`,`() => void`,``,`Called on every change; returns an unsubscribe function. In Solid use useSoulWindow(sw).`]]}),R(Yl,{get children(){return[`Add a theme by passing `,gu(),` to createSoulWindow and the Vite plugin, with a matching `,_u(),` block of tokens. A component never has theme selectors; if a theme needs a different value, it gets a component token.`]}})]},{id:`density-layout`,title:`Density and layout`,group:`foundations`,icon:`aspect-ratio`,summary:`Density changes sizes only (compact, comfortable, touch). The layout switch picks the desktop or phone UI.`,imports:`import { createSoulWindow } from "soulwindow/runtime";
import { LayoutSwitch } from "soulwindow/solid";`,render:()=>[R(X,{title:`Density`,desc:`Not saved: an app decides density from the platform on each start (density: "auto" picks touch on touch screens).`,get code(){return Tu(`density`)},get children(){return[R(ku,{}),R(Eu,{})]}}),R(Jl,{"aria-label":`Densities`,headers:[`Density`,`What changes`],get rows(){return[[vu(),`Editors (the pro layer): the tightest rows.`],[yu(),`The desktop default: 24px controls.`],[bu(),`The WinForms look kept, with 32px row actions, scrolling tab rows, stacked settings and full-screen dialogs.`]]}}),R(Ru,{})]},{id:`tokens`,title:`Tokens`,group:`foundations`,icon:`droplet-half`,summary:`Colours, sizes and spacing as CSS custom properties, with their values right now. Apps use tokens, never raw colours.`,render:()=>[R(X,{title:`Colour tokens`,desc:`Values follow the theme and accent: switch them in the toolbar and watch.`,code:`.my-panel {
  background: var(--sys-window-bg);
  border: 1px solid var(--sys-border-dark);
  color: var(--sys-control-text);
}`,get children(){return R(Pu,{})}}),R(X,{title:`Size tokens`,desc:`Values follow the density and the layout.`,code:`.my-toolbar .win-button {
  height: var(--sw-control-h);
}`,get children(){return R(Fu,{})}}),R(X,{title:`Spacing`,code:`.my-row {
  display: flex;
  gap: var(--space-3);
}`,get children(){return R(Iu,{})}}),R(Yl,{get children(){return[`Canvas code reads tokens with `,xu(),` from soulwindow/runtime. z-index values come only from the `,Su(),` `,`tokens, and app CSS goes in `,Cu(),`.`]}})]}];function Ru(){let e=Sl(q);return R(X,{title:`Layout`,get desc(){return[`Auto follows the screen. Mobile is the phone UI at Apple HIG sizes in the WinForms look; Mobile dense is the desktop UI made tappable. On screen now: `,(()=>{var t=wu();return K(t,()=>e.layout()),t})(),`.`]},code:`// main.tsx and vite.config.ts: opt in with the same options
const sw = createSoulWindow({ storagePrefix: "myapp-", layout: "auto" });

// anywhere in the UI
<LayoutSwitch sw={sw} />`,get children(){return R(Dl,{sw:q})}})}ns([`input`,`click`]);var zu=`import { createSignal, onSettled } from "solid-js";
import { Button, ConfirmDeleteButton, Icon, IconText, InputField, SegmentedSwitch, Select, Switch } from "../../../solid";
import { ClassTable, Example, P, PropsTable, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./controls.tsx?raw";

const code = regions(source);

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
    summary: "The .win-button: flat, 1px border, default / primary / danger, five sizes, a loading state and a two-click delete.",
    imports,
    render: () => (
      <>
        <Example title="Variants" code={code("button-variants")}>
          <ButtonVariants />
        </Example>
        <Example title="Sizes" desc="Icon-only buttons are square. Sizes come from the density, so the same size grows in touch density and the mobile layout." code={code("button-sizes")}>
          <ButtonSizes />
        </Example>
        <Example title="Loading and busy" desc="loading shows a spinner, sets aria-busy and disables the button. Click Download." code={code("button-loading")}>
          <ButtonLoading />
        </Example>
        <Example title="ConfirmDeleteButton" desc="The first click arms it (red, with a check); a second click within 3 seconds runs onConfirm. Clicking elsewhere disarms it." code={code("confirm-delete")}>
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
    summary: "One choice out of a few, as joined buttons (a radio group). Text, icons or both.",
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
    summary: "An on/off toggle with a square WinForms track. For settings, see also SettingsToggleRow.",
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
    id: "select",
    title: "Select",
    group: "controls",
    icon: "menu-down",
    summary: "A native <select> in the input style. Keeps its value when the options arrive later.",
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
    summary: "Text input with an inline clear button, Enter / Escape handlers and a slot for a typeahead list.",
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
];
`,Bu=H(`<div class=site-row><!><!><!><!><!><!>`),Vu=H(`<div class=site-row><!><!>`),Hu=H(`<div class=site-row><!><span class=ds-muted> items left</span><!>`),Uu=H(`<div class=site-row><span class=ds-muted>value: `),Wu=H(`<div class=site-row>`),Gu=H(`<div class=site-row><!><!><!>`),Ku=H(`<div class=site-row><!><span class=ds-muted>value: `),qu=H(`<div class=site-col><span class=ds-muted>Last key: `),Ju=H(`<div class=site-col><!><!><!>`),Yu=H(`<code>&lt;Icon name=… />`),Xu=iu(zu);function Zu(){var e=Bu(),t=e.firstChild,n=t.nextSibling,r=n.nextSibling,i=r.nextSibling,a=i.nextSibling,o=a.nextSibling;return K(e,R(Y,{text:`Default`}),t),K(e,R(Y,{variant:`primary`,get icon(){return R(J,{name:`save`})},text:`Save`}),n),K(e,R(Y,{variant:`danger`,get icon(){return R(J,{name:`trash`})},text:`Delete`}),r),K(e,R(Y,{active:!0,text:`Active`}),i),K(e,R(Y,{disabled:!0,text:`Disabled`}),a),K(e,R(Y,{variant:`primary`,disabled:!0,text:`Disabled primary`}),o),e}function Qu(){var e=Bu(),t=e.firstChild,n=t.nextSibling,r=n.nextSibling,i=r.nextSibling,a=i.nextSibling,o=a.nextSibling;return K(e,R(Y,{text:`Compact (default)`}),t),K(e,R(Y,{size:`sm`,text:`Small`}),n),K(e,R(Y,{size:`xs`,text:`Extra small`}),r),K(e,R(Y,{get icon(){return R(J,{name:`gear`})},title:`Icon button`}),i),K(e,R(Y,{size:`icon-sm`,get icon(){return R(J,{name:`x-lg`})},title:`Small icon button`}),a),K(e,R(Y,{get icon(){return R(J,{name:`box-arrow-up-right`})},text:`Icon after`,reverse:!0}),o),e}function $u(){let[e,t]=L(!1),n=()=>{t(!0),setTimeout(()=>t(!1),1500)};var r=Vu(),i=r.firstChild,a=i.nextSibling;return K(r,R(Y,{get loading(){return e()},get icon(){return R(J,{name:`cloud-arrow-down`})},get text(){return e()?`Downloading`:`Download`},onClick:n}),i),K(r,R(Y,{get icon(){return R(J,{name:`arrow-clockwise`,spin:!0})},text:`Checking`}),a),r}function ed(){let[e,t]=L(3);var n=Hu(),r=n.firstChild,i=r.nextSibling,a=i.firstChild,o=i.nextSibling;return K(n,R(Dc,{get icon(){return R(J,{name:`trash`})},text:`Delete`,get disabled(){return e()===0},onConfirm:()=>void t(e()-1)}),r),K(n,R(Dc,{get icon(){return R(J,{name:`trash`})},title:`Delete`,get disabled(){return e()===0},onConfirm:()=>void t(e()-1)}),i),K(i,e,a),K(n,R(Y,{size:`xs`,text:`Reset`,onClick:()=>t(3)}),o),n}function td(){var e=Vu(),t=e.firstChild,n=t.nextSibling;return K(e,R(Oc,{get icon(){return R(J,{name:`folder2-open`})},children:`Library`}),t),K(e,R(Oc,{get icon(){return R(J,{name:`clock-history`})},children:`History`}),n),e}function nd(){let[e,t]=L(`rtl`);var n=Uu(),r=n.firstChild;return K(n,R(kc,{"aria-label":`Reading direction`,get value(){return e()},onChange:t,options:[{value:`ltr`,text:`LTR`},{value:`rtl`,text:`RTL`},{value:`ttb`,text:`Vertical`}]}),r),K(r,e,null),n}function rd(){let[e,t]=L(`grid`);var n=Wu();return K(n,R(kc,{"aria-label":`View`,get value(){return e()},onChange:t,get options(){return[{value:`grid`,icon:R(J,{name:`grid`}),title:`Grid`},{value:`list`,icon:R(J,{name:`list`}),title:`List`},{value:`table`,icon:R(J,{name:`table`}),title:`Table (not available)`,disabled:!0}]}})),n}function id(){let[e,t]=L(`list`);return R(kc,{fill:!0,"aria-label":`View`,get value(){return e()},onChange:t,get options(){return[{value:`grid`,icon:R(J,{name:`grid`}),text:`Grid`},{value:`list`,icon:R(J,{name:`list`}),text:`List`}]}})}function ad(){let[e,t]=L(!0);var n=Gu(),r=n.firstChild,i=r.nextSibling,a=i.nextSibling;return K(n,R(Ac,{get checked(){return e()},onChange:t,label:`Open chapters in the reader`}),r),K(n,R(Ac,{checked:!1,disabled:!0,label:`Disabled`}),i),K(n,R(Ac,{get checked(){return e()},onChange:t,"aria-label":`No visible label`,title:`No visible label`}),a),n}function od(){let[e,t]=L(`ja`);var n=Ku(),r=n.firstChild,i=r.nextSibling;return K(n,R(jc,{"aria-label":`Language`,get value(){return e()},onChange:t,options:[{value:`en`,label:`English`},{value:`ja`,label:`日本語`},{value:`vi`,label:`Tiếng Việt`}]}),r),K(n,R(jc,{"aria-label":`Disabled`,value:`a`,disabled:!0,options:[{value:`a`,label:`Disabled`}]}),i),K(i,e,null),n}function sd(){let[e,t]=L(`archive`),[n,r]=L([]),i=()=>{r([]),setTimeout(()=>r([{value:`inbox`,label:`Inbox`},{value:`archive`,label:`Archive`},{value:`trash`,label:`Trash`}]),800)};Kr(i);var a=Vu(),o=a.firstChild,s=o.nextSibling;return K(a,R(jc,{"aria-label":`Folder`,get value(){return e()},onChange:t,get options(){return n()}}),o),K(a,R(Y,{size:`sm`,get icon(){return R(J,{name:`arrow-clockwise`})},text:`Reload list`,onClick:i}),s),a}function cd(){let[e,t]=L(``),[n,r]=L(`nothing yet`);var i=qu(),a=i.firstChild;return K(i,R(zc,{placeholder:`Search titles`,get value(){return e()},onInput:t,onEnter:()=>r(`Enter: "${e()}"`),onEscape:()=>r(`Escape`),onClear:()=>r(`Cleared`),enterkeyhint:`search`}),a),K(a,n,null),i}function ld(){var e=Ju(),t=e.firstChild,n=t.nextSibling,r=n.nextSibling;return K(e,R(zc,{placeholder:`No clear button`,noClear:!0}),t),K(e,R(zc,{type:`number`,placeholder:`Offset (s)`,value:`0.120`,inputmode:`decimal`,noClear:!0,wrapperStyle:{width:`140px`}}),n),K(e,R(zc,{placeholder:`Disabled`,value:`Read only here`,disabled:!0}),r),e}var ud=[{id:`button`,title:`Button`,group:`controls`,icon:`hand-index`,summary:`The .win-button: flat, 1px border, default / primary / danger, five sizes, a loading state and a two-click delete.`,imports:`import { Button, ConfirmDeleteButton, IconText, Icon } from "soulwindow/solid";`,render:()=>[R(X,{title:`Variants`,get code(){return Xu(`button-variants`)},get children(){return R(Zu,{})}}),R(X,{title:`Sizes`,desc:`Icon-only buttons are square. Sizes come from the density, so the same size grows in touch density and the mobile layout.`,get code(){return Xu(`button-sizes`)},get children(){return R(Qu,{})}}),R(X,{title:`Loading and busy`,desc:`loading shows a spinner, sets aria-busy and disables the button. Click Download.`,get code(){return Xu(`button-loading`)},get children(){return R($u,{})}}),R(X,{title:`ConfirmDeleteButton`,desc:`The first click arms it (red, with a check); a second click within 3 seconds runs onConfirm. Clicking elsewhere disarms it.`,get code(){return Xu(`confirm-delete`)},get children(){return R(ed,{})}}),R(X,{title:`IconText`,desc:`An icon and a label inline, for group-box titles and labels.`,get code(){return Xu(`icon-text`)},get children(){return R(td,{})}}),R(Z,{title:`ButtonProps`,get rows(){return[[`text`,`JSX.Element`,``,`The label. Children work too.`],[`icon`,`JSX.Element`,``,[`Usually `,Yu(),`. Without text the button is square.`]],[`variant`,`"default" | "primary" | "danger"`,`"default"`,`Primary takes the accent colour.`],[`size`,`"compact" | "sm" | "xs" | "icon" | "icon-sm"`,`"compact" / "icon"`,`Icon-only buttons default to icon.`],[`active`,`boolean`,`false`,`Pressed / selected look.`],[`loading`,`boolean`,`false`,`Spinner in place of the icon; disables the button.`],[`disabled`,`boolean`,`false`,``],[`reverse`,`boolean`,`false`,`Icon after the text.`],[`title`,`string`,``,`Tooltip (not shown on touch screens) and the accessible name of icon-only buttons.`],[`aria-label`,`string`,``,`Accessible name when text and title are not enough.`],[`onClick`,`(ev: MouseEvent) => void`,``,``],[`type`,`"button" | "submit" | "reset"`,`"button"`,``],[`class / classList / style`,``,``,`Extra classes and styles. A ds-btn-* class in class replaces size.`],[`textClass`,`string`,`"ds-btn-text"`,`Class of the text span.`],[`role, aria-checked, aria-pressed, aria-selected, aria-expanded, aria-haspopup`,``,``,`Passed to the <button>.`]]}}),R(Z,{title:`ConfirmDeleteButtonProps`,rows:[[`onConfirm`,`() => void | Promise<void>`,``,`Runs on the second click; the button shows a spinner while a promise is pending.`],[`confirmText`,`string`,`"Delete?"`,`Text while armed (text buttons only).`],[`…`,`ButtonProps`,``,`Everything else from Button except onClick and variant.`]]}),R(Q,{rows:[[`win-button`,`The button itself; works on any <button> or <a>.`],[`primary / ds-btn-danger / active`,`Variant and pressed state.`],[`ds-btn-compact, ds-btn-sm, ds-btn-xs, ds-btn-icon, ds-btn-icon-sm`,`Sizes.`],[`ds-btn-loading, ds-btn-spinner`,`Loading state and its spinner.`],[`ds-icon-text`,`IconText.`]]})]},{id:`segmented-switch`,title:`SegmentedSwitch`,group:`controls`,icon:`toggles`,summary:`One choice out of a few, as joined buttons (a radio group). Text, icons or both.`,imports:`import { SegmentedSwitch, Icon } from "soulwindow/solid";`,render:()=>[R(X,{title:`Text options`,get code(){return Xu(`segmented-text`)},get children(){return R(nd,{})}}),R(X,{title:`Icon options`,desc:`Give icon-only options a title: it is the tooltip and the accessible name. Options can be disabled.`,get code(){return Xu(`segmented-icons`)},get children(){return R(rd,{})}}),R(X,{title:`Fill the width`,get code(){return Xu(`segmented-fill`)},get children(){return R(id,{})}}),R(Z,{title:`SegmentedSwitchProps<T>`,rows:[[`value`,`T`,``,`The selected option's value.`],[`options`,`SegmentedOption<T>[]`,``,`{ value, text?, icon?, title?, disabled?, id? }`],[`onChange`,`(value: T) => void`,``,``],[`fill`,`boolean`,`false`,`Stretch to the container with equal segments.`],[`aria-label`,`string`,``,`Name of the group.`],[`id`,`string`,``,``]]}),R(Q,{rows:[[`ds-segmented-switch`,`The group (role="radiogroup").`],[`ds-segmented-switch--fill`,`Equal segments across the width.`],[`ds-segmented-btn (.active)`,`Each option (role="radio").`]]})]},{id:`switch`,title:`Switch`,group:`controls`,icon:`toggle-on`,summary:`An on/off toggle with a square WinForms track. For settings, see also SettingsToggleRow.`,imports:`import { Switch } from "soulwindow/solid";`,render:()=>[R(X,{title:`Switch`,get code(){return Xu(`switch-basic`)},get children(){return R(ad,{})}}),R(Z,{title:`SwitchProps`,rows:[[`checked`,`boolean`,``,``],[`onChange`,`(next: boolean) => void`,``,`Called with the new value.`],[`label`,`JSX.Element`,``,`Text after the track; a string label is also the accessible name.`],[`aria-label`,`string`,``,`Accessible name without a visible label.`],[`disabled`,`boolean`,`false`,``],[`title`,`string`,``,`Tooltip.`],[`id / class`,`string`,``,``]]}),R(Q,{rows:[[`ds-switch (.checked)`,`The button (role="switch").`],[`ds-switch-track, ds-switch-thumb, ds-switch-label`,`Its parts.`]]})]},{id:`select`,title:`Select`,group:`controls`,icon:`menu-down`,summary:`A native <select> in the input style. Keeps its value when the options arrive later.`,imports:`import { Select } from "soulwindow/solid";`,render:()=>[R(X,{title:`Select`,get code(){return Xu(`select-basic`)},get children(){return R(od,{})}}),R(X,{title:`Options that arrive later`,desc:`The value is set before its option exists. Each option carries selected, so the select still shows Archive once the list loads (a plain value would show the first option).`,get code(){return Xu(`select-async`)},get children(){return R(sd,{})}}),R(Z,{title:`SelectProps<T>`,rows:[[`value`,`T`,``,``],[`options`,`{ value: T; label: string }[]`,``,`May change or arrive after value.`],[`onChange`,`(value: T) => void`,``,``],[`disabled`,`boolean`,`false`,``],[`aria-label / title`,`string`,``,``],[`id / class / style`,``,``,``]]}),R(Q,{rows:[[`input-field ds-select`,`The <select>; any native select with these classes matches.`]]})]},{id:`input-field`,title:`InputField`,group:`controls`,icon:`input-cursor-text`,summary:`Text input with an inline clear button, Enter / Escape handlers and a slot for a typeahead list.`,imports:`import { InputField } from "soulwindow/solid";`,render:()=>[R(X,{title:`Search field`,desc:`Type, then press Enter or Escape, or click the clear button.`,get code(){return Xu(`input-basic`)},get children(){return R(cd,{})}}),R(X,{title:`Variants`,get code(){return Xu(`input-variants`)},get children(){return R(ld,{})}}),R(Yl,{children:`In the mobile layout inputs use 16px text, so iOS does not zoom the page when one gets focus.`}),R(Z,{title:`InputFieldProps`,rows:[[`value`,`string`,`""`,`Follows the parent; typing updates it locally in between.`],[`onInput`,`(value: string) => void`,``,`Every keystroke, and "" on clear.`],[`onEnter / onEscape`,`() => void`,``,`Enter (not while composing IME text) and Escape.`],[`onClear`,`() => void`,``,`After the clear button empties the field.`],[`placeholder`,`string`,``,`Also the accessible name unless aria-label is given.`],[`noClear`,`boolean`,`false`,`No clear button.`],[`type`,`string`,`"text"`,``],[`disabled / autofocus`,`boolean`,`false`,``],[`inputmode / enterkeyhint / autocomplete`,`string`,``,`Passed to the <input>; pick the phone keyboard.`],[`dropdown`,`JSX.Element`,``,`Rendered inside the wrapper, e.g. a typeahead list.`],[`onKeyDown / onFocus / onBlur`,``,``,``],[`role, aria-autocomplete, aria-expanded, aria-controls, aria-activedescendant`,``,``,`For combobox use.`],[`class / style / wrapperClass / wrapperStyle`,``,``,`The input and its .input-wrapper.`],[`ref`,`(el: HTMLInputElement) => void`,``,``]]}),R(Q,{rows:[[`input-wrapper (.has-value)`,`The box around the input and its clear button.`],[`input-field (.has-clear)`,`The input; usable on any <input>, <select> or <textarea>.`],[`input-clear-btn`,`The clear button.`]]})]}],dd=`import { createSignal, For } from "solid-js";
import { Button, GroupBox, Icon, IconText, InputField, ListItem, Modal, SegmentedSwitch, SettingsRow, SettingsToggleRow, SubTabs } from "../../../solid";
import { ClassTable, Example, P, PropsTable, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./containers.tsx?raw";

const code = regions(source);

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
    summary: "The WinForms fieldset: a bordered box with the title on its top edge, optional actions and collapse.",
    imports: \`import { GroupBox, IconText, Icon } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Group box" code={code("groupbox-basic")}>
          <GroupBoxBasic />
        </Example>
        <Example title="With actions" desc="Small buttons sit on the right of the top edge. The title shrinks so it never runs under them." code={code("groupbox-actions")}>
          <GroupBoxActions />
        </Example>
        <Example title="Collapsible" desc="Click the title or the chevron." code={code("groupbox-collapsible")}>
          <GroupBoxCollapsible />
        </Example>
        <PropsTable
          title="GroupBoxProps"
          rows={[
            ["title", "JSX.Element", "", <>Usually <code>{"<IconText icon={…}>Title</IconText>"}</code>.</>],
            ["actions", "JSX.Element", "", "Buttons on the top edge; use size xs."],
            ["collapsible", "boolean", "false", "Adds the chevron and makes the title clickable."],
            ["collapsed", "boolean", "false", "Controlled by the app."],
            ["onToggle", "() => void", "", "Title or chevron clicked."],
            ["class / bodyClass / id", "string", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["group-box (.collapsed, .group-box--has-actions)", "The box."],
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
    summary: "A row of tab buttons with counts and a slot on the right. Scrolls sideways when it does not fit.",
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
    summary: "A list row: leading visual, title and body, actions at the end. Selected, read, followed and blacklisted states.",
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
    summary: "Label and description on the left, the control on the right. SettingsToggleRow is the common case with a Switch.",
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
    id: "modal",
    title: "Modal",
    group: "containers",
    icon: "window-stack",
    summary: "A dialog rendered into <body>. Escape and the backdrop close it, Tab stays inside, focus returns to the opener.",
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
];
`,fd=H(`<p class=site-p>A bordered box with its title on the top edge, the WinForms way. SoulWindow uses these instead of cards.`),pd=H(`<span class=ds-muted> downloads`),md=H(`<div class=site-col>`),hd=H(`<div class=site-cover>`),gd=H(`<div class=ds-item-title>`),_d=H(`<div class=ds-item-meta>24 pages · added <!> days ago`),vd=H(`<div class=site-col><!><!><!>`),yd=H(`<div class=ds-item-title>Followed series`),bd=H(`<div class=site-row><span class="tag-pill tag-character">character</span><span class="tag-pill tag-artist">artist</span><span class="tag-pill tag-status">ongoing`),xd=H(`<div class=ds-item-title>Read chapter`),Sd=H(`<div class=ds-item-meta>Read 2 days ago`),Cd=H(`<div class=ds-item-title>Hidden by a blacklisted tag`),wd=H(`<span class=ds-muted>Name: `),Td=H(`<p class=site-p>Stays a small centred window on phones too.`),Ed=H(`<p class=site-p>On a phone this slides up from the bottom, sized to its content. Pull the header down to close it.`),Dd=H(`<code>&lt;IconText icon={…}>Title&lt;/IconText>`),Od=H(`<code>ds-item-title`),kd=H(`<code>ds-item-meta`),Ad=H(`<div class=site-row>`),jd=iu(dd);function Md(){return R(Ic,{get title(){return R(Oc,{get icon(){return R(J,{name:`folder2`})},children:`Library`})},get children(){return fd()}})}function Nd(){let[e,t]=L(0);return R(Ic,{get title(){return R(Oc,{get icon(){return R(J,{name:`download`})},children:`Downloads with a very long title that gets cut before the buttons`})},get actions(){return[R(Y,{size:`xs`,text:`Clear`,onClick:()=>t(0)}),R(Y,{size:`xs`,variant:`primary`,text:`Add`,onClick:()=>t(e()+1)})]},get children(){var t=pd(),n=t.firstChild;return K(t,e,n),t}})}function Pd(){let[e,t]=L(!1);return R(Ic,{title:`Advanced`,collapsible:!0,get collapsed(){return e()},onToggle:()=>t(!e()),get children(){return R(sl,{label:`Prefetch next chapter`,checked:!0,onChange:()=>{}})}})}function Fd(){let[e,t]=L(`all`),[n,r]=L(`grid`);return R(Gc,{"aria-label":`Shelves`,tabs:[{id:`all`,label:`All`,icon:`bi-collection`,count:128},{id:`reading`,label:`Reading`,icon:`bi-book`,count:7},{id:`done`,label:`Finished`,icon:`bi-check2-all`,count:42},{id:`dropped`,label:`Dropped`,icon:`bi-x-circle`}],get activeTab(){return e()},onSwitch:t,get right(){return R(kc,{"aria-label":`View`,get value(){return n()},onChange:r,get options(){return[{value:`grid`,icon:R(J,{name:`grid`}),title:`Grid`},{value:`list`,icon:R(J,{name:`list`}),title:`List`}]}})}})}function Id(){let[e,t]=L(`history`);return R(Gc,{compact:!0,tabs:[{id:`history`,label:`Reading history`,shortLabel:`History`,count:31},{id:`bookmarks`,label:`Bookmarked chapters`,shortLabel:`Bookmarks`,count:4},{id:`notes`,label:`Notes and highlights`,shortLabel:`Notes`}],get activeTab(){return e()},onSwitch:t})}function Ld(){let[e,t]=L(1),n=[`Chapter 12: The rain`,`Chapter 11: Paper cranes`,`Chapter 10: Lanterns`];var r=md();return K(r,R(z,{each:n,children:(n,r)=>R(rl,{get selected(){return e()===r()},get leading(){return hd()},get title(){var e=gd();return K(e,n),e},get body(){var e=_d();return K(e,()=>r()+2,e.firstChild.nextSibling),e},get actions(){return[R(Y,{get icon(){return R(J,{name:`bookmark`})},title:`Bookmark`}),R(Y,{get icon(){return R(J,{name:`download`})},text:`Get`})]},onClick:()=>t(r())})})),r}function Rd(){var e=vd(),t=e.firstChild,n=t.nextSibling,r=n.nextSibling;return K(e,R(rl,{followed:!0,followedTitle:`Followed`,get title(){return yd()},get body(){return bd()}}),t),K(e,R(rl,{read:!0,get title(){return xd()},get body(){return Sd()}}),n),K(e,R(rl,{blacklisted:!0,get title(){return Cd()}}),r),e}function zd(){let[e,t]=L(!0),[n,r]=L(`rtl`);return[R(sl,{label:`Open chapters in the reader`,desc:`Otherwise they open in the browser.`,get checked(){return e()},onChange:t}),R(ol,{label:`Reading direction`,desc:`Right to left for manga.`,divider:!0,get children(){return R(kc,{"aria-label":`Reading direction`,get value(){return n()},onChange:r,options:[{value:`ltr`,text:`LTR`},{value:`rtl`,text:`RTL`},{value:`ttb`,text:`Vertical`}]})}}),R(ol,{label:`Download folder`,desc:`Where finished chapters are saved.`,divider:!0,stacked:!0,get children(){return R(zc,{value:`~/Manga`,noClear:!0})}})]}function Bd(){let[e,t]=L(!1),[n,r]=L(`Untitled`);return[R(Y,{variant:`primary`,text:`Rename…`,onClick:()=>t(!0)}),(()=>{var e=wd();return K(e,n,null),e})(),R($c,{get open(){return e()},get title(){return R(Oc,{get icon(){return R(J,{name:`pencil`})},children:`Rename`})},width:380,onClose:()=>t(!1),get footer(){return[R(Y,{text:`Cancel`,onClick:()=>t(!1)}),R(Y,{variant:`primary`,text:`OK`,onClick:()=>t(!1)})]},get children(){return R(ol,{label:`Name`,stacked:!0,get children(){return R(zc,{get value(){return n()},onInput:r,autofocus:!0})}})}})]}function Vd(){let[e,t]=L(!1),[n,r]=L(!0);return[R(Y,{text:`Open editor`,onClick:()=>t(!0)}),R($c,{get open(){return e()},title:`Unsaved changes`,width:380,canClose:()=>!n(),onClose:()=>t(!1),get footer(){return R(Y,{variant:`primary`,text:`Save`,onClick:()=>r(!1)})},get children(){return R(sl,{label:`Has unsaved changes`,desc:`While on, Escape, the backdrop and × do nothing.`,get checked(){return n()},onChange:r})}})]}function Hd(){let[e,t]=L(null);return[R(Y,{text:`Floating prompt`,onClick:()=>t(`floating`)}),R(Y,{text:`Bottom sheet`,onClick:()=>t(`sheet`)}),R($c,{floating:!0,get open(){return e()===`floating`},title:`Delete 3 chapters?`,width:320,onClose:()=>t(null),get footer(){return[R(Y,{text:`Cancel`,onClick:()=>t(null)}),R(Y,{variant:`danger`,text:`Delete`,onClick:()=>t(null)})]},get children(){return Td()}}),R($c,{sheet:!0,get open(){return e()===`sheet`},title:`Chapter 12`,width:360,onClose:()=>t(null),get children(){return Ed()}})]}var Ud=[{id:`group-box`,title:`GroupBox`,group:`containers`,icon:`bounding-box`,summary:`The WinForms fieldset: a bordered box with the title on its top edge, optional actions and collapse.`,imports:`import { GroupBox, IconText, Icon } from "soulwindow/solid";`,render:()=>[R(X,{title:`Group box`,get code(){return jd(`groupbox-basic`)},get children(){return R(Md,{})}}),R(X,{title:`With actions`,desc:`Small buttons sit on the right of the top edge. The title shrinks so it never runs under them.`,get code(){return jd(`groupbox-actions`)},get children(){return R(Nd,{})}}),R(X,{title:`Collapsible`,desc:`Click the title or the chevron.`,get code(){return jd(`groupbox-collapsible`)},get children(){return R(Pd,{})}}),R(Z,{title:`GroupBoxProps`,get rows(){return[[`title`,`JSX.Element`,``,[`Usually `,Dd(),`.`]],[`actions`,`JSX.Element`,``,`Buttons on the top edge; use size xs.`],[`collapsible`,`boolean`,`false`,`Adds the chevron and makes the title clickable.`],[`collapsed`,`boolean`,`false`,`Controlled by the app.`],[`onToggle`,`() => void`,``,`Title or chevron clicked.`],[`class / bodyClass / id`,`string`,``,``]]}}),R(Q,{rows:[[`group-box (.collapsed, .group-box--has-actions)`,`The box.`],[`group-box-title, group-box-actions, group-box-body`,`Its parts.`],[`ds-drop-active`,`On the box while files are dragged over it.`]]})]},{id:`sub-tabs`,title:`SubTabs`,group:`containers`,icon:`segmented-nav`,summary:`A row of tab buttons with counts and a slot on the right. Scrolls sideways when it does not fit.`,imports:`import { SubTabs } from "soulwindow/solid";`,render:()=>[R(X,{title:`Tabs with counts and a right slot`,get code(){return jd(`subtabs-basic`)},get children(){return R(Fd,{})}}),R(X,{title:`Compact labels`,desc:`compact swaps in each tab's shortLabel. When the row overflows, the mouse wheel scrolls it and the mouse can drag it.`,get code(){return jd(`subtabs-compact`)},get children(){return R(Id,{})}}),R(Z,{title:`SubTabsProps<T>`,rows:[[`tabs`,`SubTab<T>[]`,``,`{ id, label, shortLabel?, icon? (a bi-* class), count? }`],[`activeTab`,`T`,``,``],[`onSwitch`,`(id: T) => void`,``,``],[`compact`,`boolean`,`false`,`Use shortLabel.`],[`right`,`JSX.Element`,``,`Search, view switch…`],[`aria-label`,`string`,``,`Name of the tab list.`]]}),R(Q,{rows:[[`ds-subtabs, ds-subtabs-left, ds-subtabs-right`,`The row and its two sides.`],[`ds-subtab (.active), ds-subtab-count`,`Each tab (role="tab") and its count.`]]})]},{id:`list-item`,title:`ListItem`,group:`containers`,icon:`list-ul`,summary:`A list row: leading visual, title and body, actions at the end. Selected, read, followed and blacklisted states.`,imports:`import { ListItem } from "soulwindow/solid";`,render:()=>[R(X,{title:`Rows`,desc:`Rows with onClick are buttons for the keyboard (Enter or Space). Clicks on the actions do not reach the row.`,get code(){return jd(`listitem-basic`)},get children(){return R(Ld,{})}}),R(X,{title:`States`,get code(){return jd(`listitem-states`)},get children(){return R(Rd,{})}}),R(Z,{title:`ListItemProps`,get rows(){return[[`title / body`,`JSX.Element`,``,[`In the fill column; use `,Od(),` and `,kd(),`.`]],[`leading`,`JSX.Element`,``,`Cover, icon or avatar on the left.`],[`actions`,`JSX.Element`,``,`Buttons at the end. In touch layouts they become square targets.`],[`onClick`,`() => void`,``,`Makes the row a button.`],[`selected`,`boolean`,`false`,``],[`read`,`boolean`,`false`,`Dimmed, accent bar on the left.`],[`followed / followedTitle`,`boolean / string`,``,`Accent corner mark and its tooltip.`],[`blacklisted`,`boolean`,`false`,``],[`class / style / fillStyle`,``,``,``]]}}),R(Q,{rows:[[`ds-item (.selected, .ds-item-read, .ds-item-followed, .ds-item-blacklisted)`,`The row.`],[`ds-fill, ds-item-actions, ds-item-corner-mark`,`Its parts.`],[`ds-item-title, ds-item-meta`,`Title and secondary line.`]]})]},{id:`settings-row`,title:`SettingsRow`,group:`containers`,icon:`sliders`,summary:`Label and description on the left, the control on the right. SettingsToggleRow is the common case with a Switch.`,imports:`import { SettingsRow, SettingsToggleRow } from "soulwindow/solid";`,render:()=>[R(X,{title:`Settings rows`,desc:`Rows stack (control under the label) in touch density and on phones.`,get code(){return jd(`settings-rows`)},get children(){return R(zd,{})}}),R(Z,{title:`SettingsRowProps`,rows:[[`label`,`JSX.Element`,``,``],[`desc`,`JSX.Element`,``,`Muted line under the label.`],[`divider`,`boolean`,`false`,`Line above the row; leave it off the first row of a group.`],[`stacked`,`boolean`,`false`,`Control on its own line under the label.`],[`children`,`JSX.Element`,``,`The control.`]]}),R(Z,{title:`SettingsToggleRowProps`,rows:[[`label / desc / divider`,``,``,`As SettingsRow.`],[`checked`,`boolean`,``,``],[`onChange`,`(next: boolean) => void`,``,``],[`disabled / title / id`,``,``,`Passed to the Switch.`]]}),R(Q,{rows:[[`ds-settings-row (.has-divider, .is-stacked)`,`The row; parts are ds-settings-row-label and ds-settings-row-control.`]]})]},{id:`modal`,title:`Modal`,group:`containers`,icon:`window-stack`,summary:`A dialog rendered into <body>. Escape and the backdrop close it, Tab stays inside, focus returns to the opener.`,imports:`import { Modal } from "soulwindow/solid";`,render:()=>[R(X,{title:`Dialog`,get code(){return jd(`modal-basic`)},get children(){var e=Ad();return K(e,R(Bd,{})),e}}),R(X,{title:`Guarding unsaved changes`,desc:`canClose returning false keeps the dialog open.`,get code(){return jd(`modal-canclose`)},get children(){var e=Ad();return K(e,R(Vd,{})),e}}),R(X,{title:`Floating prompt and bottom sheet`,desc:`On phones (touch density or a mobile layout) a dialog fills the screen. floating keeps small prompts centred; sheet slides up from the bottom instead. Switch the layout to Mobile to see the difference.`,get code(){return jd(`modal-kinds`)},get children(){var e=Ad();return K(e,R(Hd,{})),e}}),R(Z,{title:`ModalProps`,rows:[[`open`,`boolean`,``,``],[`onClose`,`() => void`,``,`Escape, the backdrop or ×.`],[`title`,`JSX.Element`,``,`Header; leave out for no header.`],[`footer`,`JSX.Element`,``,`Buttons, right-aligned (full width on phones).`],[`width`,`number`,``,`Window width in px on desktop.`],[`canClose`,`() => boolean`,``,`Return false to keep it open.`],[`floating`,`boolean`,`false`,`Stay a centred window on phones.`],[`sheet`,`boolean`,`false`,`Bottom sheet on phones, pull down to close; centred on desktop.`],[`id / class`,`string`,``,`On the backdrop.`]]}),R(Q,{rows:[[`ds-modal-backdrop (.ds-modal--floating, .ds-modal--sheet)`,`The backdrop.`],[`ds-modal-window, ds-modal-header, ds-modal-title, ds-modal-body, ds-modal-footer`,`The window and its parts.`]]}),R(Yl,{children:`Use Modal for every dialog rather than a custom one, so focus, Escape and the phone sheet behave the same everywhere.`})]}],Wd=`import { createSignal, For, onSettled, Show } from "solid-js";
import { Banner, Button, DropZone, EmptyState, ErrorRetryRow, GroupBox, Loading, ProgressBar, StatCard, useDelayedSpinner } from "../../../solid";
import { ClassTable, Example, PropsTable, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./feedback.tsx?raw";

const code = regions(source);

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
    summary: "A one-line notice across a panel, in four tones, with optional actions.",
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
    summary: "The spinning yin-yang orb, the empty state, a failure with a retry, and a spinner that waits before it shows.",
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
    title: "ProgressBar and DropZone",
    group: "feedback",
    icon: "bar-chart-steps",
    summary: "Determinate and busy progress bars, a thin line for rows, and a dashed file drop target.",
    imports: \`import { ProgressBar, DropZone } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Progress bars" desc="Leave value out for a busy bar. thin is a 3px line for under a row; error turns it red." code={code("progress-bars")}>
          <ProgressBars />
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
    summary: "A number with its label, in five tones, and the coloured tag pills.",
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
];
`,Gd=H(`<div class=site-col><!><!><!><!>`),Kd=H(`<div class=site-col><div class=site-frame>`),qd=H(`<div class=site-col><!><!>`),Jd=H(`<div class=site-row><!><!><!>`),Yd=H(`<span class=ds-muted>`),Xd=H(`<div class=site-col><div class=ds-progress-col><div class=ds-progress-header><span>Exporting matte</span><span class=ds-progress-pct>%</span></div></div><!><!><!>`),Zd=H(`<div class=site-row><!><!><!><!><!><!>`),Qd=H(`<div class=site-row>`),$d=H(`<span>`),ef=iu(Wd);function tf(){var e=Gd(),t=e.firstChild,n=t.nextSibling,r=n.nextSibling,i=r.nextSibling;return K(e,R(yl,{icon:`info-circle`,children:`A new version is available.`}),t),K(e,R(yl,{tone:`ok`,icon:`check-circle`,children:`Saved.`}),n),K(e,R(yl,{tone:`warn`,icon:`exclamation-triangle`,get actions(){return R(Y,{size:`xs`,text:`Details`})},children:`WebGPU is not available; prepare runs on the CPU.`}),r),K(e,R(yl,{tone:`error`,icon:`x-octagon`,children:`Access to the library was lost. Reopen it.`}),i),e}function nf(){var e=Kd(),t=e.firstChild;return K(e,R(gl,{inline:!0,message:`Extracting pitch contour`}),t),K(t,R(gl,{message:`Downloading model`})),e}function rf(){let[e,t]=L(0);var n=qd(),r=n.firstChild,i=r.nextSibling;return K(n,R(_l,{icon:`inbox`,children:`Nothing here yet.`}),r),K(n,R(vl,{get message(){return`The server did not answer (${e()} retries).`},onRetry:()=>t(e()+1)}),i),n}function af(){let[e,t]=L(!1),n=hl(e),r=e=>{t(!0),setTimeout(()=>t(!1),e)};var i=Jd(),a=i.firstChild,o=a.nextSibling,s=o.nextSibling;return K(i,R(Y,{text:`Fast load (80 ms)`,onClick:()=>r(80)}),a),K(i,R(Y,{text:`Slow load (1.5 s)`,onClick:()=>r(1500)}),o),K(i,(()=>{var t=V(()=>!!n());return()=>t()?R(gl,{inline:!0}):(()=>{var t=Yd();return K(t,()=>e()?`loading, no spinner yet`:`idle`),t})()})(),s),i}function of(){let[e,t]=L(.42);Kr(()=>{let e=setInterval(()=>t(e=>e>=1?0:Math.round((e+.02)*100)/100),200);return()=>clearInterval(e)});var n=Xd(),r=n.firstChild,i=r.firstChild.firstChild.nextSibling,a=i.firstChild,o=r.nextSibling,s=o.nextSibling,c=s.nextSibling;return K(i,()=>Math.round(e()*100),a),K(r,R(bl,{get value(){return e()},"aria-label":`Export progress`}),null),K(n,R(bl,{"aria-label":`Loading model`}),o),K(n,R(bl,{thin:!0,value:.7,"aria-label":`Download progress`}),s),K(n,R(bl,{thin:!0,error:!0,value:.35,"aria-label":`Failed download`}),c),n}function sf(){let[e,t]=L(!1);return R(Ic,{get class(){return e()?`ds-drop-active`:void 0},title:`Import`,get actions(){return R(Y,{size:`xs`,get active(){return e()},text:`Simulate drag`,onClick:()=>t(!e())})},get children(){return R(xl,{icon:`file-earmark-arrow-down`,get active(){return e()},children:`Drop an image here`})}})}function cf(){var e=Zd(),t=e.firstChild,n=t.nextSibling,r=n.nextSibling,i=r.nextSibling,a=i.nextSibling,o=a.nextSibling;return K(e,R(Mc,{value:`1,284`,label:`Chapters`}),t),K(e,R(Mc,{value:`12`,label:`Series`,variant:`primary`}),n),K(e,R(Mc,{value:`96%`,label:`Cached`,variant:`success`}),r),K(e,R(Mc,{value:`5`,label:`Stale`,variant:`warning`}),i),K(e,R(Mc,{value:`3`,label:`Failed`,variant:`danger`}),a),K(e,R(Mc,{value:`–`,label:`Unknown`,variant:`neutral`}),o),e}function lf(){var e=Qd();return K(e,R(z,{each:[`character`,`copyright`,`meta`,`artist`,`pairing`,`status`,`rank-3`],children:e=>(()=>{var t=$d();return K(t,e),B(()=>`tag-pill tag-${e}`,(e,n)=>{W(t,e,n)}),t})()})),e}var uf=[{id:`banner`,title:`Banner`,group:`feedback`,icon:`exclamation-square`,summary:`A one-line notice across a panel, in four tones, with optional actions.`,imports:`import { Banner } from "soulwindow/solid";`,render:()=>[R(X,{title:`Tones`,desc:`Error banners are announced right away (role="alert"); the others politely (role="status").`,get code(){return ef(`banner-tones`)},get children(){return R(tf,{})}}),R(Z,{title:`BannerProps`,rows:[[`children`,`JSX.Element`,``,`The message, one line.`],[`tone`,`"info" | "ok" | "warn" | "error"`,`"info"`,``],[`icon`,`string`,``,`Bootstrap Icons name without bi-.`],[`actions`,`JSX.Element`,``,`Small buttons at the end.`]]}),R(Q,{rows:[[`ds-banner (--ok, --warn, --error), ds-banner-actions`,`The banner and its actions.`]]})]},{id:`loading`,title:`Loading, empty and error`,group:`feedback`,icon:`hourglass-split`,summary:`The spinning yin-yang orb, the empty state, a failure with a retry, and a spinner that waits before it shows.`,imports:`import { Loading, EmptyState, ErrorRetryRow, useDelayedSpinner } from "soulwindow/solid";`,render:()=>[R(X,{title:`Loading`,desc:`Say what is happening as a gerund; the ellipsis is added.`,get code(){return ef(`loading-states`)},get children(){return R(nf,{})}}),R(X,{title:`Empty and error`,get code(){return ef(`empty-error`)},get children(){return R(rf,{})}}),R(X,{title:`useDelayedSpinner`,desc:`Fast loads never flash a spinner. Try both buttons.`,get code(){return ef(`delayed-spinner`)},get children(){return R(af,{})}}),R(Z,{title:`Loading`,rows:[[`message`,`JSX.Element`,`"Loading"`,`What is happening.`],[`inline`,`boolean`,`false`,`Small and left-aligned, for panels and rows.`]]}),R(Z,{title:`EmptyState, ErrorRetryRow, useDelayedSpinner`,rows:[[`EmptyState icon / children`,`string / JSX.Element`,``,`Icon name and the message.`],[`ErrorRetryRow message`,`JSX.Element`,``,`role="alert"`],[`ErrorRetryRow onRetry`,`() => void`,``,``],[`ErrorRetryRow retryText`,`string`,`"Retry"`,``],[`useDelayedSpinner(loading, delayMs)`,`(Accessor<boolean>, number) => Accessor<boolean>`,`140`,`True once loading has stayed true for delayMs.`]]}),R(Q,{rows:[[`ds-loading-screen (--inline), ds-yinyang-spinner, ds-loading-text`,`Loading.`],[`ds-empty-state`,`Empty state.`],[`ds-error-row`,`Error with retry.`]]})]},{id:`progress`,title:`ProgressBar and DropZone`,group:`feedback`,icon:`bar-chart-steps`,summary:`Determinate and busy progress bars, a thin line for rows, and a dashed file drop target.`,imports:`import { ProgressBar, DropZone } from "soulwindow/solid";`,render:()=>[R(X,{title:`Progress bars`,desc:`Leave value out for a busy bar. thin is a 3px line for under a row; error turns it red.`,get code(){return ef(`progress-bars`)},get children(){return R(of,{})}}),R(X,{title:`Drop zone`,desc:`To light up a whole panel while files are over it, put ds-drop-active on the panel. isPointOver() in soulwindow/runtime does the hit test.`,get code(){return ef(`drop-zone`)},get children(){return R(sf,{})}}),R(Z,{title:`ProgressBarProps`,rows:[[`value`,`number`,``,`0..1, clamped. Undefined: busy.`],[`thin`,`boolean`,`false`,``],[`error`,`boolean`,`false`,``],[`aria-label`,`string`,``,`Give every bar a name.`],[`class / style`,``,``,``]]}),R(Z,{title:`DropZoneProps`,rows:[[`children`,`JSX.Element`,``,`The line of text.`],[`icon`,`string`,`"image"`,``],[`active`,`boolean`,`false`,`Files are being dragged over it.`],[`class / style`,``,``,``]]}),R(Q,{rows:[[`ds-progress-track (--indeterminate, --thin, --error), ds-progress-fill`,`Progress bar.`],[`ds-progress-col, ds-progress-header, ds-progress-pct`,`A label and percentage over a bar.`],[`ds-drop-zone, ds-drop-icon, ds-drop-active`,`Drop target.`],[`sw-checker`,`Transparency checkerboard behind images.`]]})]},{id:`stat-card`,title:`StatCard and tag pills`,group:`feedback`,icon:`123`,summary:`A number with its label, in five tones, and the coloured tag pills.`,imports:`import { StatCard } from "soulwindow/solid";`,render:()=>[R(X,{title:`Stat cards`,get code(){return ef(`stat-cards`)},get children(){return R(cf,{})}}),R(X,{title:`Tag pills`,desc:`Plain CSS: .tag-pill plus a kind class.`,get code(){return ef(`tag-pills`)},get children(){return R(lf,{})}}),R(Z,{title:`StatCardProps`,rows:[[`value`,`JSX.Element`,``,``],[`label`,`JSX.Element`,``,``],[`variant`,`"primary" | "success" | "warning" | "danger" | "neutral"`,``,`Colour of the value.`]]}),R(Q,{rows:[[`ds-stat-card (--primary …), ds-stat-val, ds-stat-lbl`,`Stat card.`],[`tag-pill + tag-character, tag-copyright, tag-meta, tag-artist, tag-pairing, tag-status, tag-rank-3`,`Tag pills.`]]})]}],df=`import { createSignal, For } from "solid-js";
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
  ["Auto", "Follows the screen: phones get Mobile, everything else Desktop. The default."],
  ["Desktop", "The dense WinForms UI at the current density."],
  ["Mobile", "The WinForms look at Apple HIG sizes: 44px tap targets, 16px gutters, iOS text sizes, a tab bar and bottom sheets."],
  ["Mobile dense", "The desktop UI made tappable (touch density), for people who want more on screen. The older mobile mode."],
];

export const pages: PageDef[] = [
  {
    id: "layout-switch",
    title: "LayoutSwitch",
    group: "mobile",
    icon: "phone",
    summary: "The Auto / Desktop / Mobile / Mobile dense toggle. It saves the choice and sets data-layout on <html>.",
    imports: \`import { LayoutSwitch } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Layout switch" desc="This is the same switch as in the site's toolbar: try Mobile here and the whole site changes." code={code("layout-switch")}>
          <LayoutSwitchDemo />
        </Example>
        <DocTable aria-label="Layouts" headers={["Choice", "What you get"]} rows={LAYOUTS.map(([a, b]) => [<b>{a}</b>, b])} />
        <PropsTable
          title="LayoutSwitchProps"
          rows={[
            ["sw", "SoulWindow", "", "The app's controller from createSoulWindow()."],
            ["fill", "boolean", "false", "Equal segments across the width."],
            ["iconsOnly", "boolean", "false", "Titles stay as tooltips."],
            ["onChange", "(pref: LayoutPref) => void", "", "After the controller has switched."],
            ["id", "string", "", "Each option gets id-<value>."],
          ]}
        />
        <P>
          The switch only exists when the app opts in with <code>layout: "auto"</code> (or a fixed choice) in createSoulWindow and the Vite plugin.
          Without it nothing sets data-layout and the app looks as before.
        </P>
      </>
    ),
  },
  {
    id: "app-bar",
    title: "AppBar",
    group: "mobile",
    icon: "window-dock",
    summary: "The top bar of a screen: back button with the previous screen's name, title, two or three actions. Pads for the notch.",
    imports: \`import { AppBar } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="App bar" code={code("app-bar")}>
          <AppBarDemo />
        </Example>
        <PropsTable
          title="AppBarProps"
          rows={[
            ["title", "JSX.Element", "", "Cut with an ellipsis when long."],
            ["onBack", "(ev: MouseEvent) => void", "", "Shows the back button in place of leading."],
            ["backText", "JSX.Element", '"Back"', "Name of the screen it returns to."],
            ["leading", "JSX.Element", "", "Buttons before the title when there is no back button."],
            ["actions", "JSX.Element", "", "Two or three icon buttons on a phone."],
            ["id / class", "string", "", ""],
          ]}
        />
        <ClassTable rows={[["sw-appbar, sw-appbar-leading, sw-appbar-title, sw-appbar-actions, sw-appbar-back", "The bar and its parts."]]} />
      </>
    ),
  },
  {
    id: "bottom-nav",
    title: "BottomNav",
    group: "mobile",
    icon: "menu-button-wide",
    summary: "The tab bar for an app's three to five top-level views, with badges. Pads for the home indicator.",
    imports: \`import { BottomNav } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Bottom nav" code={code("bottom-nav")}>
          <BottomNavDemo />
        </Example>
        <PropsTable
          title="BottomNavProps<T>"
          rows={[
            ["items", "BottomNavItem<T>[]", "", "{ value, icon, text, badge?, disabled?, id? }"],
            ["value", "T | null", "", "The current view; null when none is."],
            ["onChange", "(value: T) => void", "", ""],
            ["aria-label", "string", "", ""],
            ["id / class", "string", "", ""],
          ]}
        />
        <ClassTable rows={[["sw-bottom-nav, sw-bottom-nav-item (.active), sw-bottom-nav-icon, sw-bottom-nav-text, sw-bottom-nav-badge", "The bar and its items."]]} />
      </>
    ),
  },
  {
    id: "app-shell",
    title: "Phone app shell",
    group: "mobile",
    icon: "phone-flip",
    summary: "Putting it together: .sw-app with an app bar, one scrolling main area, a tab bar and a bottom sheet.",
    imports: \`import { AppBar, BottomNav, Modal } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example
          title="A phone screen"
          desc="Tap a chapter for its bottom sheet. In a real app .sw-app is the whole page; here it sits in a 390px frame. Sizes follow the layout, so switch to Mobile to see the HIG sizes."
          code={code("phone-app")}
        >
          <PhoneApp />
        </Example>
        <ClassTable
          rows={[
            ["sw-app", "Full-height column: app bar, scrolling main, bottom nav."],
            ["sw-app-main (--flush)", "The one scrolling region, padded by --sw-gutter and the safe area."],
            ["sw-mobile-only / sw-desktop-only", "Show a part in the mobile layouts only, or on desktop only."],
          ]}
        />
        <P>Use one shell for both: on desktop the same app bar is compact, and the bottom nav can be hidden with sw-mobile-only.</P>
      </>
    ),
  },
];
`,ff=H(`<div class=site-col><!><span class=ds-muted>Choice: <!> · on screen: <!>`),pf=H(`<div class=site-col><span class=ds-muted>Back goes to the list; the ⋯ button opens the chapter again.`),mf=H(`<div class="sw-app site-phone"><main class="sw-app-main site-phone-main"><!><!></main><!><!>`),hf=H(`<div class=ds-item-title>`),gf=H(`<div class=ds-item-meta>Read 2 days ago`),_f=H(`<code>layout: "auto"`),vf=H(`<b>`),yf=iu(df);function bf(){let e=Sl(q);var t=ff(),n=t.firstChild,r=n.nextSibling,i=r.firstChild.nextSibling,a=i.nextSibling.nextSibling;return K(t,R(Dl,{sw:q}),n),K(t,R(Dl,{sw:q,iconsOnly:!0}),r),K(r,()=>e.layoutPref(),i),K(r,()=>e.layout(),a),t}function xf(){let[e,t]=L(`detail`);var n=pf(),r=n.firstChild;return K(n,R(Ol,{get title(){return e()===`detail`?`Chapter 12`:`Library`},get onBack(){return e()===`detail`?()=>t(`list`):void 0},backText:`Library`,get leading(){return R(Y,{get icon(){return R(J,{name:`list`})},title:`Menu`})},get actions(){return[R(Y,{get icon(){return R(J,{name:`search`})},title:`Search`}),R(Y,{get icon(){return R(J,{name:`three-dots`})},title:`More`,onClick:()=>t(`detail`)})]}}),r),n}function Sf(){let[e,t]=L(`library`);return R(kl,{"aria-label":`Sections`,get value(){return e()},onChange:t,get items(){return[{value:`browse`,icon:R(J,{name:`compass`}),text:`Browse`},{value:`library`,icon:R(J,{name:`collection`}),text:`Library`},{value:`downloads`,icon:R(J,{name:`download`}),text:`Downloads`,badge:3},{value:`settings`,icon:R(J,{name:`gear`}),text:`Settings`}]}})}function Cf(){let[e,t]=L(`library`),[n,r]=L(`list`),[i,a]=L(null),[o,s]=L(!1);var c=mf(),l=c.firstChild,u=l.firstChild,d=u.nextSibling,f=l.nextSibling,p=f.nextSibling;return K(c,R(Ol,{title:`Library`,get actions(){return[R(Y,{get icon(){return R(J,{name:`search`})},title:`Search`}),R(Y,{get icon(){return R(J,{name:`three-dots`})},title:`More`})]}}),l),K(l,R(kc,{fill:!0,"aria-label":`View`,get value(){return n()},onChange:r,get options(){return[{value:`grid`,icon:R(J,{name:`grid`}),text:`Grid`},{value:`list`,icon:R(J,{name:`list`}),text:`List`}]}}),u),K(l,R(z,{each:[`Chapter 12`,`Chapter 11`,`Chapter 10`,`Chapter 9`,`Chapter 8`],children:e=>R(rl,{get title(){var t=hf();return K(t,e),t},get body(){return gf()},get actions(){return R(Y,{get icon(){return R(J,{name:`download`})},title:`Download`})},onClick:()=>a(e)})}),d),K(c,R(kl,{"aria-label":`Sections`,get value(){return e()},onChange:t,get items(){return[{value:`browse`,icon:R(J,{name:`compass`}),text:`Browse`},{value:`library`,icon:R(J,{name:`collection`}),text:`Library`},{value:`downloads`,icon:R(J,{name:`download`}),text:`Downloads`,badge:3},{value:`settings`,icon:R(J,{name:`gear`}),text:`Settings`}]}}),f),K(c,R($c,{sheet:!0,get open(){return i()!==null},get title(){return i()??``},width:360,onClose:()=>a(null),get footer(){return[R(Y,{text:`Cancel`,onClick:()=>a(null)}),R(Y,{variant:`primary`,text:`Read`,onClick:()=>a(null)})]},get children(){return R(sl,{label:`Mark as read`,get checked(){return o()},onChange:s})}}),p),c}var wf=[[`Auto`,`Follows the screen: phones get Mobile, everything else Desktop. The default.`],[`Desktop`,`The dense WinForms UI at the current density.`],[`Mobile`,`The WinForms look at Apple HIG sizes: 44px tap targets, 16px gutters, iOS text sizes, a tab bar and bottom sheets.`],[`Mobile dense`,`The desktop UI made tappable (touch density), for people who want more on screen. The older mobile mode.`]],Tf=[{id:`layout-switch`,title:`LayoutSwitch`,group:`mobile`,icon:`phone`,summary:`The Auto / Desktop / Mobile / Mobile dense toggle. It saves the choice and sets data-layout on <html>.`,imports:`import { LayoutSwitch } from "soulwindow/solid";`,render:()=>[R(X,{title:`Layout switch`,desc:`This is the same switch as in the site's toolbar: try Mobile here and the whole site changes.`,get code(){return yf(`layout-switch`)},get children(){return R(bf,{})}}),R(Jl,{"aria-label":`Layouts`,headers:[`Choice`,`What you get`],get rows(){return wf.map(([e,t])=>[(()=>{var t=vf();return K(t,e),t})(),t])}}),R(Z,{title:`LayoutSwitchProps`,rows:[[`sw`,`SoulWindow`,``,`The app's controller from createSoulWindow().`],[`fill`,`boolean`,`false`,`Equal segments across the width.`],[`iconsOnly`,`boolean`,`false`,`Titles stay as tooltips.`],[`onChange`,`(pref: LayoutPref) => void`,``,`After the controller has switched.`],[`id`,`string`,``,`Each option gets id-<value>.`]]}),R(Yl,{get children(){return[`The switch only exists when the app opts in with `,_f(),` (or a fixed choice) in createSoulWindow and the Vite plugin. Without it nothing sets data-layout and the app looks as before.`]}})]},{id:`app-bar`,title:`AppBar`,group:`mobile`,icon:`window-dock`,summary:`The top bar of a screen: back button with the previous screen's name, title, two or three actions. Pads for the notch.`,imports:`import { AppBar } from "soulwindow/solid";`,render:()=>[R(X,{title:`App bar`,get code(){return yf(`app-bar`)},get children(){return R(xf,{})}}),R(Z,{title:`AppBarProps`,rows:[[`title`,`JSX.Element`,``,`Cut with an ellipsis when long.`],[`onBack`,`(ev: MouseEvent) => void`,``,`Shows the back button in place of leading.`],[`backText`,`JSX.Element`,`"Back"`,`Name of the screen it returns to.`],[`leading`,`JSX.Element`,``,`Buttons before the title when there is no back button.`],[`actions`,`JSX.Element`,``,`Two or three icon buttons on a phone.`],[`id / class`,`string`,``,``]]}),R(Q,{rows:[[`sw-appbar, sw-appbar-leading, sw-appbar-title, sw-appbar-actions, sw-appbar-back`,`The bar and its parts.`]]})]},{id:`bottom-nav`,title:`BottomNav`,group:`mobile`,icon:`menu-button-wide`,summary:`The tab bar for an app's three to five top-level views, with badges. Pads for the home indicator.`,imports:`import { BottomNav } from "soulwindow/solid";`,render:()=>[R(X,{title:`Bottom nav`,get code(){return yf(`bottom-nav`)},get children(){return R(Sf,{})}}),R(Z,{title:`BottomNavProps<T>`,rows:[[`items`,`BottomNavItem<T>[]`,``,`{ value, icon, text, badge?, disabled?, id? }`],[`value`,`T | null`,``,`The current view; null when none is.`],[`onChange`,`(value: T) => void`,``,``],[`aria-label`,`string`,``,``],[`id / class`,`string`,``,``]]}),R(Q,{rows:[[`sw-bottom-nav, sw-bottom-nav-item (.active), sw-bottom-nav-icon, sw-bottom-nav-text, sw-bottom-nav-badge`,`The bar and its items.`]]})]},{id:`app-shell`,title:`Phone app shell`,group:`mobile`,icon:`phone-flip`,summary:`Putting it together: .sw-app with an app bar, one scrolling main area, a tab bar and a bottom sheet.`,imports:`import { AppBar, BottomNav, Modal } from "soulwindow/solid";`,render:()=>[R(X,{title:`A phone screen`,desc:`Tap a chapter for its bottom sheet. In a real app .sw-app is the whole page; here it sits in a 390px frame. Sizes follow the layout, so switch to Mobile to see the HIG sizes.`,get code(){return yf(`phone-app`)},get children(){return R(Cf,{})}}),R(Q,{rows:[[`sw-app`,`Full-height column: app bar, scrolling main, bottom nav.`],[`sw-app-main (--flush)`,`The one scrolling region, padded by --sw-gutter and the safe area.`],[`sw-mobile-only / sw-desktop-only`,`Show a part in the mobile layouts only, or on desktop only.`]]}),R(Yl,{children:`Use one shell for both: on desktop the same app bar is compact, and the bottom nav can be hidden with sw-mobile-only.`})]}],Ef=H(`<svg class=daw-seg7 viewBox="0 0 12 20"aria-hidden=true>`),Df=H(`<svg><polygon></svg>`,2),Of=H(`<svg class="daw-seg7 daw-seg7-narrow"viewBox="0 0 4 20"aria-hidden=true>`),kf=H(`<svg><rect class=daw-seg7-on x=1 width=2 height=2></svg>`,2),Af=H(`<span role=img>`),jf=H(`<span class=daw-seg7-text>`);function Mf(e){var t=Ef();return K(t,R(z,{each:$s,children:t=>(()=>{var n=Df();return B(()=>({e:rc[t],t:!!(ec[e.ch]??``).includes(t)}),({e,t},r)=>{e!==r?.e&&U(n,`points`,e),t!==r?.t&&n.classList.toggle(`daw-seg7-on`,t)}),n})()})),t}function Nf(e){var t=Of();return K(t,R(z,{get each(){return e.dots},children:e=>(()=>{var t=kf();return U(t,`y`,e),t})()})),t}function Pf(e){var t=Af();return K(t,R(z,{get each(){return[...e.text]},keyed:!1,children:e=>V(()=>V(()=>e()===`:`)()?R(Nf,{dots:[5.5,12.5]}):V(()=>e()===`.`)()?R(Nf,{dots:[18]}):V(()=>e()in ec)()?R(Mf,{get ch(){return e()}}):(()=>{var t=jf();return K(t,e),t})())})),B(()=>({e:`daw-seg7-row${e.class?` ${e.class}`:``}`,t:e.text}),({e,t:n},r)=>{W(t,e,r?.e),n!==r?.t&&U(t,`aria-label`,n)}),t}var Ff=H(`<div class=daw-menubar role=menubar><!><div class=daw-menubar-right>`),If=H(`<span class=daw-brand>`),Lf=H(`<div class=daw-menu><button class=daw-menu-btn aria-haspopup=menu>`),Rf=H(`<div class=daw-menu-pop role=menu>`),zf=H(`<div class=daw-menu-sep role=separator>`),Bf=H(`<button class=daw-menu-item><span class=daw-menu-check></span><span class=daw-menu-label></span><span class=daw-menu-shortcut>`),Vf=H(`<i class="bi bi-check2">`);function Hf(e){let[t,n]=L(null),r,i=[],a=e=>{r.contains(e.target)||n(null)};Kr(()=>(document.addEventListener(`pointerdown`,a),()=>document.removeEventListener(`pointerdown`,a)));let o=()=>Array.from(r.querySelectorAll(`.daw-menu-pop .daw-menu-item:not(:disabled)`)),s=(t,r)=>{let a=e.menus.length,s=(t%a+a)%a;n(s),i[s]?.focus(),r&&queueMicrotask(()=>o()[0]?.focus())},c=e=>{let r=t();if(e.key===`Escape`&&r!==null)e.preventDefault(),n(null),i[r]?.focus();else if(r!==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`))e.preventDefault(),s(r+(e.key===`ArrowRight`?1:-1),!0);else if(e.key===`ArrowDown`||e.key===`ArrowUp`){if(e.preventDefault(),r===null){let e=i.indexOf(document.activeElement);e>=0&&s(e,!0);return}let t=o();t[(t.indexOf(document.activeElement)+(e.key===`ArrowDown`?1:-1)+t.length)%t.length]?.focus()}};var l=Ff(),u=l.firstChild,d=u.nextSibling;l._$$keydown=c;var f=r;return typeof f==`function`||Array.isArray(f)?xs(()=>f,l):r=l,K(l,(()=>{var t=V(()=>!!e.brand);return()=>t()?(()=>{var t=If();return K(t,()=>e.brand),t})():void 0})(),u),K(l,R(z,{get each(){return e.menus},children:(e,r)=>(()=>{var a=Lf(),o=a.firstChild;return o.addEventListener(`pointerenter`,()=>t()!==null&&n(r())),o._$$click=()=>n(t()===r()?null:r()),xs(()=>e=>i[r()]=e,o),K(o,()=>e.label),K(a,(()=>{var i=V(()=>t()===r());return()=>i()?(()=>{var t=Rf();return K(t,R(z,{get each(){return e.items},children:e=>e===`separator`?zf():(()=>{var t=Bf(),r=t.firstChild,i=r.nextSibling,a=i.nextSibling;return t._$$click=()=>{qr(()=>n(null)),e.action()},K(r,(()=>{var t=V(()=>!!e.checked);return()=>t()?Vf():null})()),K(i,()=>e.label),K(a,()=>e.shortcut??``),B(()=>({e:e.checked===void 0?`menuitem`:`menuitemcheckbox`,t:mc(e.checked),a:e.disabled}),({e,t:n,a:r},i)=>{e!==i?.e&&U(t,`role`,e),n!==i?.t&&U(t,`aria-checked`,n),r!==i?.a&&U(t,`disabled`,r)}),t})()})),B(()=>e.label,e=>{U(t,`aria-label`,e)}),t})():void 0})(),null),B(()=>({e:t()===r(),t:mc(t()===r())}),({e,t},n)=>{e!==n?.e&&o.classList.toggle(`daw-menu-btn--open`,e),t!==n?.t&&U(o,`aria-expanded`,t)}),a})()}),d),K(d,()=>e.children),l}ns([`keydown`,`click`]);var Uf=H(`<div role=slider aria-valuemin=0><div class=daw-seek-fill></div><!><!>`),Wf=H(`<div class=daw-seek-mark>`),Gf=H(`<div class=daw-seek-tip>`);function Kf(e){let t,[n,r]=L(null),[i,a]=L(!1),o=t=>Math.min(e.max,Math.max(0,Math.round(t))),s=t=>e.max>0?o(t)/e.max*100:0,c=()=>e.disabled||e.max<=0,l=t=>{let n=o(t);n!==e.value&&e.onInput(n)},u=n=>{let r=t.getBoundingClientRect();return o((n.clientX-r.left)/Math.max(r.width,1)*e.max)},d=n=>{t.hasPointerCapture(n.pointerId)&&(t.releasePointerCapture(n.pointerId),a(!1),e.onScrubEnd?.())};var f=Uf(),p=f.firstChild,m=p.nextSibling,h=m.nextSibling;f._$$keydown=t=>{if(c())return;let n={ArrowLeft:-1,ArrowRight:1,ArrowDown:-1,ArrowUp:1,PageDown:-10,PageUp:10}[t.key];if(n!==void 0)l(e.value+n);else if(t.key===`Home`)l(0);else if(t.key===`End`)l(e.max);else return;t.preventDefault(),t.stopPropagation()},f.addEventListener(`pointercancel`,d),f._$$pointerup=d,f.addEventListener(`pointerleave`,()=>r(null)),f._$$pointermove=e=>{if(c())return;let n=u(e);r(n),t.hasPointerCapture(e.pointerId)&&l(n)},f._$$pointerdown=n=>{c()||n.button!==0||(t.setPointerCapture(n.pointerId),t.focus(),a(!0),e.onScrubStart?.(),l(u(n)))};var g=t;return typeof g==`function`||Array.isArray(g)?xs(()=>g,f):t=f,K(f,R(z,{get each(){return e.marks??[]},children:e=>(()=>{var t=Wf();return B(()=>({e:`${s(e.value)}%`,t:e.title}),({e,t:n},r)=>{e!==r?.e&&ys(t,`left`,e),n!==r?.t&&U(t,`title`,n)}),t})()}),m),K(f,(()=>{var t=V(()=>!!(e.format&&(i()?e.value:n())!==null));return()=>t()?(()=>{var t=Gf();return K(t,()=>e.format(i()?e.value:n())),B(()=>`${Math.min(94,Math.max(6,s(i()?e.value:n())))}%`,e=>{ys(t,`left`,e)}),t})():void 0})(),h),B(()=>({e:G([`daw-seek`,e.class,{"is-dragging":i()}]),t:c()?-1:0,a:e[`aria-label`],o:e.max,i:e.value,n:e.format?.(e.value),s:c()?`true`:void 0,h:`${s(e.value)}%`}),({e,t,a:n,o:r,i,n:a,s:o,h:s},c)=>{W(f,e,c?.e),t!==c?.t&&U(f,`tabindex`,t),n!==c?.a&&U(f,`aria-label`,n),r!==c?.o&&U(f,`aria-valuemax`,r),i!==c?.i&&U(f,`aria-valuenow`,i),a!==c?.n&&U(f,`aria-valuetext`,a),o!==c?.s&&U(f,`aria-disabled`,o),s!==c?.h&&ys(p,`width`,s)}),f}ns([`pointerdown`,`pointermove`,`pointerup`,`keydown`]);function $(e,t,n){var r=document.createElement(e);if(t&&(r.className=t),n)for(var i in n)n[i]!=null&&n[i]!==!1&&r.setAttribute(i,n[i]===!0?``:n[i]);return r}function qf(e,t){t!=null&&(typeof t==`string`?e.appendChild(document.createTextNode(t)):e.appendChild(t))}function Jf(e){return $(`i`,`bi bi-`+e,{"aria-hidden":`true`})}function Yf(e){var t=e.text!=null&&e.text!==``,n=`win-button ds-btn-`+(e.size||(e.icon&&!t?`icon`:`compact`));e.variant===`primary`&&(n+=` primary`),e.variant===`danger`&&(n+=` ds-btn-danger`),e.active&&(n+=` active`),e.class&&(n+=` `+e.class);var r=$(`button`,n,{type:`button`,title:e.title,"aria-label":e.ariaLabel||(t?null:e.title)});if(r.disabled=!!e.disabled,e.icon){var i=$(`span`,`ds-btn-icon-wrap`);qf(i,typeof e.icon==`string`?Jf(e.icon):e.icon),r.appendChild(i)}if(t){var a=$(`span`,`ds-btn-text`);qf(a,e.text),r.appendChild(a)}return e.onClick&&r.addEventListener(`click`,e.onClick),r}function Xf(e,t){var n=$(`span`,`ds-icon-text`),r=$(`span`,`ds-icon-inline`);r.appendChild(Jf(e)),n.appendChild(r);var i=$(`span`);return qf(i,t),n.appendChild(i),n}function Zf(e){var t=$(`div`,`group-box`+(e.class?` `+e.class:``)),n=$(`div`,`group-box-title`);if(qf(n,e.icon?Xf(e.icon,e.title):e.title),t.appendChild(n),e.actions&&e.actions.length){var r=$(`div`,`group-box-actions`);e.actions.forEach(function(e){r.appendChild(e)}),t.appendChild(r),t.classList.add(`group-box--has-actions`)}var i=$(`div`,`group-box-body`);return t.appendChild(i),{root:t,body:i}}function Qf(e){var t=$(`button`,`ds-switch`,{type:`button`,role:`switch`,"aria-label":e.ariaLabel,title:e.title}),n=$(`span`,`ds-switch-track`);if(n.appendChild($(`span`,`ds-switch-thumb`)),t.appendChild(n),e.label){var r=$(`span`,`ds-switch-label`);qf(r,e.label),t.appendChild(r)}var i=!!e.checked,a=function(e){i=!!e,t.classList.toggle(`checked`,i),t.setAttribute(`aria-checked`,String(i))};return a(i),t.disabled=!!e.disabled,t.addEventListener(`click`,function(){a(!i),e.onChange&&e.onChange(i)}),t.set=a,t}function $f(e){var t=$(`div`,`ds-segmented-switch`+(e.fill?` ds-segmented-switch--fill`:``),{role:`radiogroup`,"aria-label":e.ariaLabel}),n=e.value,r=e.options.map(function(n){var r=Yf({icon:n.icon,text:n.text,title:n.title,class:`ds-segmented-btn`,onClick:function(){i(n.value),e.onChange&&e.onChange(n.value)}});return r.className=r.className.replace(/ ds-btn-\S+/,``),r.setAttribute(`role`,`radio`),r.dataset.value=n.value,t.appendChild(r),r}),i=function(e){n=e,r.forEach(function(t){var n=t.dataset.value===e;t.classList.toggle(`active`,n),t.setAttribute(`aria-checked`,String(n))})};return i(n),t.set=i,t}function ep(e){var t=$(`div`,`ds-banner`+(e.tone&&e.tone!==`info`?` ds-banner--`+e.tone:``),{role:e.tone===`error`?`alert`:`status`});e.icon&&t.appendChild(Jf(e.icon));var n=$(`span`);if(qf(n,e.text),t.appendChild(n),e.actions&&e.actions.length){var r=$(`span`,`ds-banner-actions`);e.actions.forEach(function(e){r.appendChild(e)}),t.appendChild(r)}return t}function tp(e){e||={};var t=$(`div`,`ds-progress-track`+(e.thin?` ds-progress-track--thin`:``)+(e.error?` ds-progress-track--error`:``)+(e.class?` `+e.class:``),{role:`progressbar`,"aria-label":e.ariaLabel,"aria-valuemin":`0`,"aria-valuemax":`100`}),n=$(`div`,`ds-progress-fill`);t.appendChild(n);var r=function(e){var r=e==null;if(t.classList.toggle(`ds-progress-track--indeterminate`,r),r)t.removeAttribute(`aria-valuenow`),n.style.removeProperty(`width`);else{var i=Math.min(100,Math.max(0,e*100));t.setAttribute(`aria-valuenow`,String(Math.round(i))),n.style.width=i+`%`}};return r(e.value),t.set=r,t}function np(e){e||={};var t=$(`div`,`ds-drop-zone`+(e.class?` `+e.class:``)),n=$(`div`,`ds-drop-icon`);n.appendChild(Jf(e.icon||`image`)),t.appendChild(n);var r=$(`span`);return qf(r,e.text),t.appendChild(r),t.setActive=function(e){t.classList.toggle(`ds-drop-active`,!!e)},t.setActive(e.active),t}function rp(e,t){t||={};var n=t.labels||{},r=function(e,r){return t.iconsOnly?void 0:n[e]||r},i=$f({value:e.layoutPref(),fill:t.fill,ariaLabel:n.layout||`Layout`,options:[{value:`auto`,icon:`display`,text:r(`auto`,`Auto`),title:n.auto||`Auto`},{value:`desktop`,icon:`pc-display`,text:r(`desktop`,`Desktop`),title:n.desktop||`Desktop`},{value:`mobile`,icon:`phone`,text:r(`mobile`,`Mobile`),title:n.mobile||`Mobile`},{value:`mobile-dense`,icon:`grid-3x3-gap`,text:r(`mobileDense`,`Mobile dense`),title:n.mobileDense||`Mobile dense`}],onChange:function(n){e.setLayout(n),t.onChange&&t.onChange(n)}});return i.destroy=e.subscribe(function(e){i.set(e.layoutPref)}),i}function ip(e){var t=$(`header`,`sw-appbar`+(e.class?` `+e.class:``)),n=$(`div`,`sw-appbar-leading`);e.onBack?n.appendChild(Yf({icon:`chevron-left`,text:e.backText||`Back`,size:`sm`,class:`sw-appbar-back`,onClick:e.onBack})):e.leading&&e.leading.forEach(function(e){n.appendChild(e)});var r=$(`h1`,`sw-appbar-title`);qf(r,e.title);var i=$(`div`,`sw-appbar-actions`);return(e.actions||[]).forEach(function(e){i.appendChild(e)}),t.append(n,r,i),t.setTitle=function(e){r.textContent=``,qf(r,e)},t}function ap(e){var t=$(`nav`,`sw-bottom-nav`+(e.class?` `+e.class:``),{"aria-label":e.ariaLabel}),n=e.items.map(function(n){var r=$(`button`,`sw-bottom-nav-item`,{type:`button`,id:n.id});r.disabled=!!n.disabled,r.dataset.value=n.value;var i=$(`span`,`sw-bottom-nav-icon`);qf(i,typeof n.icon==`string`?Jf(n.icon):n.icon);var a=$(`span`,`sw-bottom-nav-badge`);i.appendChild(a);var o=$(`span`,`sw-bottom-nav-text`);return qf(o,n.text),r.append(i,o),r.addEventListener(`click`,function(){e.onChange&&e.onChange(n.value)}),t.appendChild(r),{value:n.value,btn:r,badge:a}});return t.set=function(e){n.forEach(function(t){var n=t.value===e;t.btn.classList.toggle(`active`,n),n?t.btn.setAttribute(`aria-current`,`page`):t.btn.removeAttribute(`aria-current`)})},t.setBadge=function(e,t){n.forEach(function(n){if(n.value===e){var r=t!=null&&t!==0&&t!==``;n.badge.textContent=r?String(t):``,n.badge.hidden=!r}})},e.items.forEach(function(e){t.setBadge(e.value,e.badge)}),t.set(e.value==null?null:e.value),t}var op=H(`<canvas style=width:100%;height:100%;display:block>`),sp=H(`<span class=daw-doc-title><span class=daw-dirty-dot></span> song.json <span class=daw-doc-path>~/songs/demo`),cp=H(`<div class="daw-app sc-daw"data-density=compact><div class=daw-transport><div class=daw-transport-group><button class=daw-tbtn title="To start"></button><button class=daw-tbtn title="Previous frame (Left)"></button><button class="daw-tbtn daw-tbtn-play"title=Play></button><button class=daw-tbtn title="Next frame (Right)"></button><button class=daw-tbtn title=Loop></button></div><div class=daw-lcd><div class=daw-lcd-glass><span class="daw-lcd-ann daw-lcd-ann--on"></span><span class=daw-lcd-main></span><span class=daw-lcd-sub><span class=daw-lcd-label>BAR</span><span class=daw-lcd-label>BPM</span><span class=daw-lcd-amber></span></span></div></div><div class=daw-transport-spacer></div><div class=daw-transport-group><span class="daw-chip daw-chip--ok">GPU</span><span class="daw-chip daw-chip--warn">UNSAVED</span><button class="daw-tbtn daw-tbtn--accent"> Solve</button></div></div><div class=sc-seek></div><div class=daw-upper><div class=daw-dock><div class=daw-tabs><span class="daw-tab daw-tab--active">Project <span class=daw-tab-count>12</span></span><span class=daw-tab>Lyrics</span></div><div class=daw-panel-body><!><!></div></div><div class=daw-center><div class=daw-panel-title>Program monitor<span class=daw-panel-title-actions></span></div><div class=daw-panel-body style=display:grid;place-items:center></div></div><div class=daw-dock style=width:220px><div class=daw-panel-title>Inspector</div><div class=daw-panel-body><!><!></div></div></div><div class=daw-splitter></div><div class=daw-timeline-panel style=height:100px><div class=daw-timeline></div></div><div class=daw-statusbar><span class=daw-status-cell><span class=daw-status-dot></span> Ready</span><span class="daw-status-cell daw-status-cell--grow"><span class=daw-status-msg>Solved 128 syllables in 1.4 s</span></span><span class=daw-status-cell>48 kHz`),lp=H(`<div class=ds-item-title>Verse 1`),up=H(`<div class=ds-item-meta>00:12 – 00:41`),dp=H(`<div class=ds-item-title>Chorus`),fp=H(`<div class=ds-item-meta>00:41 – 01:05`);function pp(e){let t,n=()=>{let e=Qs(`--tl-`),n=window.devicePixelRatio||1,r=t.clientWidth,i=t.clientHeight;t.width=r*n,t.height=i*n;let a=t.getContext(`2d`);a.scale(n,n),a.fillStyle=e.bg,a.fillRect(0,0,r,i),a.fillStyle=e.ruler,a.fillRect(0,0,r,18);for(let t=0,n=0;t<r;t+=24,n++)a.fillStyle=n%4==0?e.downbeat:e.beat,a.fillRect(t,18,1,i-18),n%4==0&&(a.fillStyle=e.rulerText,a.font=`10px sans-serif`,a.fillText(String(n/4+1),t+3,12));a.strokeStyle=e.laneBorder,a.beginPath(),a.moveTo(0,60.5),a.lineTo(r,60.5),a.stroke(),a.fillStyle=e.waveVocal;for(let e=0;e<r;e+=2){let t=14*Math.abs(Math.sin(e/17)*Math.cos(e/41));a.fillRect(e,40-t,1,t*2)}let o=[[30,90,e.clip,e.clipHead,`shi`],[130,70,e.clipPinned,e.clipPinnedHead,`ra`],[210,110,e.clipSelected,e.clipSelected,`nai`],[330,80,e.clip,e.clipHead,`yo`]];for(let[t,n,r,i,s]of o)a.fillStyle=r,a.fillRect(t,66,n,26),a.fillStyle=i,a.fillRect(t,66,n,4),a.fillStyle=e.clipText,a.font=`11px sans-serif`,a.fillText(s,t+5,85);a.fillStyle=e.playhead,a.fillRect(250,0,2,i)};Kr(()=>{n();let e=new ResizeObserver(n);return e.observe(t),()=>e.disconnect()}),No(()=>e.tick,()=>{let e=requestAnimationFrame(n);return()=>cancelAnimationFrame(e)},{defer:!0});var r=op(),i=t;return typeof i==`function`||Array.isArray(i)?xs(()=>i,r):t=r,r}function mp(e){let[t,n]=L(!1),[r,i]=L(!0),[a,o]=L(40);var s=cp(),c=s.firstChild,l=c.firstChild,u=l.firstChild,d=u.nextSibling,f=d.nextSibling,p=f.nextSibling,m=p.nextSibling,h=l.nextSibling,g=h.firstChild.firstChild,_=g.nextSibling,v=_.nextSibling,y=v.firstChild.nextSibling,b=y.nextSibling,ee=h.nextSibling.nextSibling.firstChild.nextSibling.nextSibling,te=ee.firstChild,x=c.nextSibling,ne=x.nextSibling,re=ne.firstChild,ie=re.firstChild.nextSibling,ae=ie.firstChild,oe=ae.nextSibling,se=re.nextSibling,ce=se.firstChild,le=ce.firstChild.nextSibling,ue=ce.nextSibling,de=se.nextSibling.firstChild.nextSibling,fe=de.firstChild,pe=fe.nextSibling,me=ne.nextSibling.nextSibling.firstChild;return K(s,R(Hf,{get brand(){return[R(J,{name:`soundwave`}),` editor`]},get menus(){return[{label:`File`,items:[{label:`Open folder…`,shortcut:`Ctrl+O`,action:()=>{}},{label:`Save`,shortcut:`Ctrl+S`,action:()=>{}},`separator`,{label:`Export…`,action:()=>{},disabled:!0}]},{label:`Edit`,items:[{label:`Undo`,shortcut:`Ctrl+Z`,action:()=>{}},{label:`Redo`,shortcut:`Ctrl+Y`,action:()=>{}}]},{label:`View`,items:[{label:`Loop playback`,checked:r(),action:()=>i(!r())},{label:`Snap to beats`,checked:!0,action:()=>{}}]}]},get children(){return sp()}}),c),K(u,R(J,{name:`skip-start-fill`})),d._$$click=()=>o(Math.max(0,a()-1)),K(d,R(J,{name:`caret-left-fill`})),f._$$click=()=>n(!t()),K(f,R(J,{get name(){return t()?`pause-fill`:`play-fill`}})),p._$$click=()=>o(Math.min(239,a()+1)),K(p,R(J,{name:`caret-right-fill`})),m._$$click=()=>i(!r()),K(m,R(J,{name:`repeat`})),K(g,()=>t()?`PLAY`:`STOP`),K(_,R(Pf,{text:`01:23.45`})),K(v,R(Pf,{text:`012.3`}),y),K(b,R(Pf,{text:`128.0`})),K(ee,R(J,{name:`magic`}),te),K(x,R(Kf,{"aria-label":`Seek`,get value(){return a()},max:239,marks:[{value:96,title:`Key frame 96`}],format:e=>`Frame ${e} · 0:${String(Math.floor(e/24)).padStart(2,`0`)}`,onInput:o})),K(ie,R(rl,{selected:!0,get title(){return lp()},get body(){return up()},onClick:()=>{}}),ae),K(ie,R(rl,{get title(){return dp()},get body(){return fp()},onClick:()=>{}}),oe),K(le,R(Y,{size:`icon-sm`,get icon(){return R(J,{name:`fullscreen`})},title:`Fullscreen`})),K(ue,R(gl,{inline:!0,message:`Extracting pitch contour`})),K(de,R(sl,{label:`Pinned`,checked:!0,onChange:()=>{}}),fe),K(de,R(ol,{label:`Offset`,stacked:!0,get children(){return R(zc,{value:`0.120`,noClear:!0})}}),pe),K(me,R(pp,{get tick(){return e.tick}})),B(()=>({e:!!t(),t:!!r()}),({e,t},n)=>{e!==n?.e&&f.classList.toggle(`daw-on`,e),t!==n?.t&&m.classList.toggle(`daw-on`,t)}),s}ns([`click`]);var hp=`import { createEffect, createSignal, For, onCleanup, onSettled } from "solid-js";
import type { JSX } from "@solidjs/web";
import type { SoulWindow } from "../../runtime/soulwindow";
import { readTokens } from "../../runtime/index.js";
import * as v from "../../vanilla/index.js";
import {
  AppBar,
  Banner,
  BottomNav,
  Button,
  ConfirmDeleteButton,
  DropZone,
  EmptyState,
  ErrorRetryRow,
  GroupBox,
  Icon,
  IconText,
  InputField,
  LayoutSwitch,
  ListItem,
  Loading,
  Modal,
  ProgressBar,
  SegmentedSwitch,
  Select,
  SettingsRow,
  SettingsToggleRow,
  StatCard,
  SubTabs,
  Switch,
  useSoulWindow,
} from "../../solid";
import { LcdDigits, MenuBar, SeekBar } from "../../solid/pro";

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
      <div class="daw-splitter" />
      <div class="daw-timeline-panel" style={{ height: "100px" }}>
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
  const [dropping, setDropping] = createSignal(false);
  const [navTab, setNavTab] = createSignal<"browse" | "library" | "downloads" | "settings">("library");
  const [sheet, setSheet] = createSignal(false);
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
`,gp=`import { createSignal, For, onSettled } from "solid-js";
import { Button, Icon, useSoulWindow } from "../../../solid";
import { LcdDigits, MenuBar, SeekBar } from "../../../solid/pro";
import { Daw } from "../../../showcase/src/App";
import "../../../showcase/src/showcase.css";
import showcaseSource from "../../../showcase/src/App.tsx?raw";
import { sw } from "../sw";
import { ClassTable, Example, P, PropsTable, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./pro.tsx?raw";

const code = regions(source);
const showcaseCode = regions(showcaseSource);

// #region menu-bar
function MenuBarDemo() {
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
    summary: "The DAW / NLE chrome Lyric-Sync and probable-video-editor share: menu bar, transport, docks, timeline, status bar.",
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
            ["daw-splitter (--v)", "Resize handle."],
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
    summary: "The classic File / Edit / View menu bar with shortcut hints, check marks and keyboard navigation.",
    imports: \`import { MenuBar } from "soulwindow/solid/pro";\`,
    render: () => (
      <>
        <Example title="Menu bar" desc="Click a menu; while one is open, hovering another switches to it. Escape closes it; the arrow keys move between items and menus." code={code("menu-bar")}>
          <MenuBarDemo />
        </Example>
        <PropsTable
          title="MenuBarProps"
          rows={[
            ["menus", "MenuDef[]", "", "{ label, items }; an item is { label, action, shortcut?, disabled?, checked? } or \\"separator\\"."],
            ["brand", "JSX.Element", "", "App icon and name on the left."],
            ["children", "JSX.Element", "", "Right side: document title, status."],
          ]}
        />
      </>
    ),
  },
  {
    id: "transport",
    title: "Transport and VFD readout",
    group: "pro",
    icon: "play-btn",
    summary: "Transport buttons, the seven-segment VFD clock (LcdDigits) and status chips. Press play.",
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
    summary: "A frame seek bar for players: drag, click, arrow keys, marks and a hover tip.",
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
    id: "editor-parts",
    title: "Tone buttons, beat dots, range",
    group: "pro",
    icon: "sliders2-vertical",
    summary: "The small editor parts: tone modifiers for buttons, a square beat indicator and a flat range slider.",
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
];
`,_p=H(`<span class=daw-doc-title><span class=daw-dirty-dot></span> song.json <span class=daw-doc-path>last: `),vp=H(`<div class="daw-app site-daw-frame"data-density=compact>`),yp=H(`<div class="daw-app site-daw-frame"data-density=compact><div class=daw-transport><div class=daw-transport-group><button class=daw-tbtn title="To start"></button><button class="daw-tbtn daw-tbtn-play"title=Play></button><button class=daw-tbtn title=Loop></button></div><div class=daw-lcd><div class=daw-lcd-glass><span class=daw-lcd-ann></span><span class=daw-lcd-main></span><span class=daw-lcd-sub><span class=daw-lcd-label>BPM</span><span class=daw-lcd-amber></span></span></div></div><div class=daw-transport-spacer></div><div class=daw-transport-group><span class="daw-chip daw-chip--ok">GPU</span><span class="daw-chip daw-chip--warn">UNSAVED`),bp=H(`<div class=site-col data-density=compact><span class=ds-muted>Frame <!>: drag, click, or use the arrow keys.`),xp=H(`<div class=site-col data-density=compact><div class=site-row><button class="win-button ds-btn-compact daw-btn-err"> Render</button><button class="win-button ds-btn-compact daw-btn-ok"> Encode</button><button class="win-button ds-btn-compact daw-btn-warn">Re-solve</button><button class="win-button ds-btn-compact daw-btn-err daw-btn-ghost"> Remove</button></div><div class=site-row><span class=site-row role=img aria-label="Beat indicator"></span><input class="daw-range site-range"type=range min=0 max=100 value=70 aria-label=Volume>`),Sp=H(`<span class=daw-beat-dot>`),Cp=H(`<code>soulwindow/css/pro/daw.css`),wp=H(`<code>--tl-*`),Tp=H(`<code>readTokens("--tl-")`),Ep=H(`<code>seg7Html()`),Dp=H(`<code>seg7Set()`),Op=iu(gp),kp=iu(hp);function Ap(){let[e,t]=L(!0),[n,r]=L(`–`);var i=vp();return K(i,R(Hf,{get brand(){return[R(J,{name:`soundwave`}),` editor`]},get menus(){return[{label:`File`,items:[{label:`Open folder…`,shortcut:`Ctrl+O`,action:()=>r(`Open folder`)},{label:`Save`,shortcut:`Ctrl+S`,action:()=>r(`Save`)},`separator`,{label:`Export…`,action:()=>{},disabled:!0}]},{label:`Edit`,items:[{label:`Undo`,shortcut:`Ctrl+Z`,action:()=>r(`Undo`)},{label:`Redo`,shortcut:`Ctrl+Y`,action:()=>r(`Redo`)}]},{label:`View`,items:[{label:`Loop playback`,checked:e(),action:()=>t(!e())}]}]},get children(){var e=_p();return K(e.firstChild.nextSibling.nextSibling,n,null),e}})),i}function jp(){let[e,t]=L(!1),[n,r]=L(!0),[i,a]=L(83.45);Kr(()=>{let t=setInterval(()=>{e()&&a(e=>Math.round((e+.05)*100)/100)},50);return()=>clearInterval(t)});let o=()=>{let e=i();return`${String(Math.floor(e/60)).padStart(2,`0`)}:${(e%60).toFixed(2).padStart(5,`0`)}`};var s=yp(),c=s.firstChild.firstChild,l=c.firstChild,u=l.nextSibling,d=u.nextSibling,f=c.nextSibling.firstChild.firstChild,p=f.nextSibling,m=p.nextSibling.firstChild.nextSibling;return l._$$click=()=>a(0),K(l,R(J,{name:`skip-start-fill`})),u._$$click=()=>t(!e()),K(u,R(J,{get name(){return e()?`pause-fill`:`play-fill`}})),d._$$click=()=>r(!n()),K(d,R(J,{name:`repeat`})),K(f,()=>e()?`PLAY`:`STOP`),K(p,R(Pf,{get text(){return o()}})),K(m,R(Pf,{text:`128.0`})),B(()=>({e:!!e(),t:!!n(),a:!!e()}),({e,t,a:n},r)=>{e!==r?.e&&u.classList.toggle(`daw-on`,e),t!==r?.t&&d.classList.toggle(`daw-on`,t),n!==r?.a&&f.classList.toggle(`daw-lcd-ann--on`,n)}),s}function Mp(){let[e,t]=L(40);var n=bp(),r=n.firstChild,i=r.firstChild.nextSibling;return K(n,R(Kf,{"aria-label":`Seek`,get value(){return e()},max:239,marks:[{value:96,title:`Key frame 96`},{value:180,title:`Key frame 180`}],format:e=>`Frame ${e} · 0:${String(Math.floor(e/24)).padStart(2,`0`)}`,onInput:t}),r),K(r,e,i),n}function Np(){let[e,t]=L(0);Kr(()=>{let e=setInterval(()=>t(e=>(e+1)%4),500);return()=>clearInterval(e)});var n=xp(),r=n.firstChild,i=r.firstChild,a=i.firstChild,o=i.nextSibling,s=o.firstChild,c=o.nextSibling.nextSibling,l=c.firstChild,u=r.nextSibling.firstChild;return K(i,R(J,{name:`record-circle`}),a),K(o,R(J,{name:`film`}),s),K(c,R(J,{name:`trash`}),l),K(r,R(Y,{class:`ds-btn-compact daw-btn-ghost`,text:`Ghost`}),null),K(u,R(z,{each:[0,1,2,3],children:t=>(()=>{var n=Sp();return n.classList.toggle(`daw-beat-dot--down`,t===0),B(()=>e()===t,e=>{n.classList.toggle(`daw-beat-dot--on`,e)}),n})()})),n}function Pp(){let e=Sl(q),t=()=>`${e.theme()}|${e.accent()}|${e.density()}`.length+Math.random();return R(mp,{get tick(){return t()}})}var Fp=[{id:`editor`,title:`Editor layout`,group:`pro`,icon:`soundwave`,summary:`The DAW / NLE chrome Lyric-Sync and probable-video-editor share: menu bar, transport, docks, timeline, status bar.`,imports:`import "soulwindow/css/pro/daw.css";
import { MenuBar, LcdDigits, SeekBar } from "soulwindow/solid/pro";`,render:()=>[R(Yl,{get children(){return[`The editor layer is opt-in: import `,Cp(),`. Editors use compact density. Timeline canvases read their colours from the `,wp(),` tokens with `,Tp(),`, so they follow the theme and accent.`]}}),R(X,{title:`A whole editor`,desc:`The same layout as the showcase page (showcase/src/App.tsx).`,get code(){return kp(`daw`)},get children(){return R(Pp,{})}}),R(Q,{rows:[[`daw-app`,`The editor's root: full-height column, compact text.`],[`daw-menubar …`,`Menu bar (use MenuBar).`],[`daw-transport, daw-transport-group, daw-tbtn (.daw-on, .daw-tbtn-play)`,`Transport bar and its buttons.`],[`daw-upper, daw-dock, daw-center, daw-panel-title, daw-panel-body`,`Docks and panels.`],[`daw-tabs, daw-tab (--active), daw-tab-count`,`Dock tabs.`],[`daw-splitter (--v)`,`Resize handle.`],[`daw-timeline-panel, daw-timeline, daw-track-header(s)`,`Timeline frame around a canvas.`],[`daw-statusbar, daw-status-cell (--grow), daw-status-dot`,`Status bar.`],[`daw-cm-host`,`Host for CodeMirror 6, with its autocomplete popup.`]]})]},{id:`menu-bar`,title:`MenuBar`,group:`pro`,icon:`menu-app`,summary:`The classic File / Edit / View menu bar with shortcut hints, check marks and keyboard navigation.`,imports:`import { MenuBar } from "soulwindow/solid/pro";`,render:()=>[R(X,{title:`Menu bar`,desc:`Click a menu; while one is open, hovering another switches to it. Escape closes it; the arrow keys move between items and menus.`,get code(){return Op(`menu-bar`)},get children(){return R(Ap,{})}}),R(Z,{title:`MenuBarProps`,rows:[[`menus`,`MenuDef[]`,``,`{ label, items }; an item is { label, action, shortcut?, disabled?, checked? } or "separator".`],[`brand`,`JSX.Element`,``,`App icon and name on the left.`],[`children`,`JSX.Element`,``,`Right side: document title, status.`]]})]},{id:`transport`,title:`Transport and VFD readout`,group:`pro`,icon:`play-btn`,summary:`Transport buttons, the seven-segment VFD clock (LcdDigits) and status chips. Press play.`,imports:`import { LcdDigits } from "soulwindow/solid/pro";`,render:()=>[R(X,{title:`Transport`,get code(){return Op(`transport`)},get children(){return R(jp,{})}}),R(Z,{title:`LcdDigits`,rows:[[`text`,`string`,``,`Digits, colon, dot, minus and space. Updates in place, one glow per row.`],[`class`,`string`,``,``]]}),R(Q,{rows:[[`daw-lcd, daw-lcd-glass`,`The always-dark glass.`],[`daw-lcd-main, daw-lcd-sub, daw-lcd-label, daw-lcd-amber`,`Big clock, second row, labels, amber digits.`],[`daw-lcd-ann (--on)`,`Annunciator (PLAY / STOP).`],[`daw-chip (--ok, --warn, --err)`,`Status chips.`]]}),R(Yl,{get children(){return[`Without Solid, `,Ep(),` and `,Dp(),` in soulwindow/runtime render and update the same digits.`]}})]},{id:`seek-bar`,title:`SeekBar`,group:`pro`,icon:`skip-forward`,summary:`A frame seek bar for players: drag, click, arrow keys, marks and a hover tip.`,imports:`import { SeekBar } from "soulwindow/solid/pro";`,render:()=>[R(X,{title:`Seek bar`,get code(){return Op(`seek-bar`)},get children(){return R(Mp,{})}}),R(Z,{title:`SeekBarProps`,rows:[[`value`,`number`,``,`0..max.`],[`max`,`number`,``,`Last position (frame count − 1); 0 makes the bar inert.`],[`onInput`,`(value: number) => void`,``,`Every change while dragging or stepping.`],[`onScrubStart / onScrubEnd`,`() => void`,``,`Pause playback while scrubbing, resume after.`],[`marks`,`{ value: number; title?: string }[]`,``,`Ticks on the track.`],[`format`,`(value: number) => string`,``,`Hover tip and screen-reader value.`],[`disabled`,`boolean`,`false`,``],[`aria-label / class`,`string`,``,``]]}),R(Q,{rows:[[`daw-seek …`,`Same markup as seekBar() in soulwindow/vanilla.`]]})]},{id:`editor-parts`,title:`Tone buttons, beat dots, range`,group:`pro`,icon:`sliders2-vertical`,summary:`The small editor parts: tone modifiers for buttons, a square beat indicator and a flat range slider.`,imports:`import "soulwindow/css/pro/daw.css";`,render:()=>[R(X,{title:`Parts`,get code(){return Op(`tone-parts`)},get children(){return R(Np,{})}}),R(Q,{rows:[[`daw-btn-ok, daw-btn-warn, daw-btn-err`,`Tone modifiers on .win-button and .daw-tbtn.`],[`daw-btn-ghost`,`No fill until hover.`],[`daw-beat-dot (--on, --down)`,`Beat indicator; --down marks the downbeat.`],[`daw-range`,`Flat input[type=range].`]]})]}];ns([`click`]);var Ip=`import { onSettled } from "solid-js";
import * as v from "../../../vanilla/index.js";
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

export const pages: PageDef[] = [
  {
    id: "vanilla",
    title: "Plain DOM helpers",
    group: "vanilla",
    icon: "code-slash",
    summary: "soulwindow/vanilla builds the same markup without a framework: buttons, toggles, group boxes, banners, progress, app bar, tab bar.",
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
            [<code>appBar(opts) / bottomNav(opts)</code>, "App bar with setTitle; tab bar with set and setBadge"],
          ]}
        />
      </>
    ),
  },
];
`,Lp=H(`<div class=site-col>`),Rp=H(`<code>button(opts)`),zp=H(`<code>icon(name) / iconText(icon, text)`),Bp=H(`<code>groupBox(opts)`),Vp=H(`<code>toggle(opts)`),Hp=H(`<code>segmented(opts)`),Up=H(`<code>banner(opts) / loading(msg, inline)`),Wp=H(`<code>progressBar(opts)`),Gp=H(`<code>dropZone(opts)`),Kp=H(`<code>seekBar(opts)`),qp=H(`<code>layoutSwitch(sw, opts)`),Jp=H(`<code>appBar(opts) / bottomNav(opts)`),Yp=iu(Ip);function Xp(e){let t;Kr(()=>e.build(t));var n=Lp(),r=t;return typeof r==`function`||Array.isArray(r)?xs(()=>r,n):t=n,n}function Zp(e){let t=document.createElement(`span`);t.className=`ds-muted`,t.textContent=`view: grid`;let n=document.createElement(`div`);n.className=`sw-row sw-wrap`,n.append(Yf({text:`Save`,icon:`save`,variant:`primary`,onClick:()=>t.textContent=`saved`}),Yf({icon:`gear`,title:`Settings`}),Qf({checked:!0,label:`Enabled`,onChange:e=>t.textContent=`enabled: ${e}`}),$f({value:`grid`,ariaLabel:`View`,options:[{value:`grid`,icon:`grid`,title:`Grid`},{value:`list`,icon:`list`,title:`List`}],onChange:e=>t.textContent=`view: ${e}`})),e.append(n,t)}function Qp(e){let t=tp({value:.2,ariaLabel:`Import progress`}),n=np({text:`Drop files here`,icon:`file-earmark-arrow-down`}),r=Zf({title:`Import`,icon:`box-arrow-in-down`,actions:[Yf({text:`Drag`,size:`xs`,onClick:()=>n.setActive(!n.classList.contains(`ds-drop-active`))})]});r.body.append(ep({text:`Same markup as the Solid components.`,tone:`ok`,icon:`check-circle`}),t,tp({ariaLabel:`Busy`}),n),e.append(r.root);let i=.2,a=setInterval(()=>t.set(i=i>=1?0:i+.05),300);return()=>clearInterval(a)}function $p(e){let t=ip({title:`Library`,actions:[Yf({icon:`search`,title:`Search`})]}),n=ap({value:`library`,ariaLabel:`Sections`,items:[{value:`browse`,icon:`compass`,text:`Browse`},{value:`library`,icon:`collection`,text:`Library`},{value:`downloads`,icon:`download`,text:`Downloads`,badge:2}],onChange:e=>{n.set(e),t.setTitle(e[0].toUpperCase()+e.slice(1))}}),r=rp(q,{iconsOnly:!0});return e.append(t,n,r),()=>r.destroy()}var em=[{id:`vanilla`,title:`Plain DOM helpers`,group:`vanilla`,icon:`code-slash`,summary:`soulwindow/vanilla builds the same markup without a framework: buttons, toggles, group boxes, banners, progress, app bar, tab bar.`,imports:`import "soulwindow/css";
import * as v from "soulwindow/vanilla";`,render:()=>[R(Yl,{children:`Every helper returns a real element (some with set… methods), so it works in any app, framework or not. CSS is the same file.`}),R(X,{title:`Controls`,get code(){return Yp(`vanilla-controls`)},get children(){return R(Xp,{build:Zp})}}),R(X,{title:`Group box, banner, progress, drop zone`,get code(){return Yp(`vanilla-box`)},get children(){return R(Xp,{build:Qp})}}),R(X,{title:`App bar, bottom nav, layout switch`,get code(){return Yp(`vanilla-mobile`)},get children(){return R(Xp,{build:$p})}}),R(Jl,{"aria-label":`Vanilla helpers`,headers:[`Helper`,`Returns`],get rows(){return[[Rp(),`<button class="win-button">`],[zp(),`Bootstrap icon, icon with text`],[Bp(),`{ root, body }`],[Vp(),`Switch with set(checked)`],[Hp(),`Segmented switch with set(value)`],[Up(),`Banner, loading row`],[Wp(),`Bar with set(value)`],[Gp(),`Drop zone with setActive(on)`],[Kp(),`Pro seek bar with set, setMax, setMarks, setDisabled`],[qp(),`Layout switch with set(pref) and destroy()`],[Jp(),`App bar with setTitle; tab bar with set and setBadge`]]}})]}],tm=[...ru,...Lu,...ud,...Ud,...uf,...Tf,...Fp,...em],nm=Kl.flatMap(e=>tm.filter(t=>t.group===e.id)),rm=new Map(nm.map(e=>[e.id,e])),im=H(`<span class=site-swatches role=group aria-label="Accent colour"><input type=color class=site-color aria-label="Any colour"title="Any colour">`),am=H(`<button class=site-swatch>`),om=H(`<p class=site-p>SoulWindow <!>. Source, issues and releases are on <a href=https://github.com/FuouM/soulwindow>GitHub</a>.`),sm=H(`<div class=site-page><!><!>`),cm=H(`<div class=site-page><header class=site-head><h1 class=site-title></h1></header><div class=site-index>`),lm=H(`<span class=site-index-icon>`),um=H(`<div class=ds-item-title>`),dm=H(`<div class=ds-item-meta>`),fm=H(`<article class=site-page><header class=site-head><div class=site-crumb></div><h1 class=site-title> <!></h1><p class=site-summary></p></header><nav class=site-pager aria-label="Previous and next page"><span class=sw-grow></span><!>`),pm=H(`<a class="win-button ds-btn-compact"> <span class=ds-btn-text>`),mm=H(`<a class="win-button ds-btn-compact"><span class=ds-btn-text></span> `),hm=H(`<a>Go to the overview`),gm=H(`<div class=site-page>`),_m=H(`<a class=site-nav-link><span class=sw-truncate>`),vm=H(`<nav class=site-nav aria-label=Pages><div class=site-nav-search></div><div class=site-nav-list><!><!>`),ym=H(`<div class="site-nav-group ds-label-sm">`),bm=H(`<div class="sw-app site-app"><header class=site-toolbar><a class=site-brand> SoulWindow <span class="ds-muted site-version"></span></a><!><!><!><!><span class=sw-grow></span><a class="win-button ds-btn-compact"href=https://github.com/FuouM/soulwindow title="SoulWindow on GitHub"> <span class=ds-btn-text>Source</span></a></header><div class=site-body><main class=site-main></main></div><footer class=site-status><span class=site-status-cell> pages</span><span class=site-status-cell>Theme: </span><span class=site-status-cell>Density: </span><span class=site-status-cell>Layout: <!><!></span><span class="site-status-cell sw-grow"></span><span class=site-status-cell>v`),xm=H(`<div class="sw-app site-app"><main class="sw-app-main site-mobile-main"></main><!>`),Sm=[`controls`,`containers`,`feedback`,`mobile`,`pro`,`vanilla`],Cm=[`start`,`foundations`],wm=e=>Kl.find(t=>t.id===e)?.label??``,Tm={components:{title:`Components`,groups:Sm},foundations:{title:`Foundations`,groups:Cm}};function Em(e){return e===`settings`?`Appearance`:Tm[e]?.title??rm.get(e)?.title}function Dm(){let e=Sl(q);return R(jc,{"aria-label":`Theme`,get value(){return e.theme()},get options(){return Object.entries(q.themes).map(([e,t])=>({value:e,label:t.label}))},onChange:e=>q.setTheme(e)})}function Om(e){let t=Sl(q);return R(kc,{"aria-label":`Density`,get fill(){return e.fill},get value(){return t.density()},onChange:e=>q.setDensity(e),options:[{value:`compact`,text:`Compact`},{value:`comfortable`,text:`Comfortable`},{value:`touch`,text:`Touch`}]})}function km(){let e=Sl(q);var t=im(),n=t.firstChild;return K(t,R(z,{get each(){return q.kit.PRESETS},children:t=>(()=>{var n=am();return n._$$click=()=>q.setAccent(t.id),B(()=>({e:t.hex,t:t.label,a:t.label,o:e.accent()===t.id?`true`:`false`}),({e,t,a:r,o:i},a)=>{e!==a?.e&&ys(n,`background`,e),t!==a?.t&&U(n,`title`,t),r!==a?.a&&U(n,`aria-label`,r),i!==a?.o&&U(n,`aria-pressed`,i)}),n})()}),n),n._$$input=e=>q.setAccent(e.currentTarget.value),B(()=>q.kit.resolveHex(e.accent()),e=>{n.value=e??``}),t}function Am(){var e=sm(),t=e.firstChild,n=t.nextSibling;return K(e,R(Ic,{get title(){return R(Oc,{get icon(){return R(J,{name:`palette`})},children:`Appearance`})},get children(){return[R(ol,{label:`Theme`,get children(){return R(Dm,{})}}),R(ol,{label:`Accent colour`,divider:!0,stacked:!0,get children(){return R(km,{})}}),R(ol,{label:`Density`,desc:`Sizes only; not saved.`,divider:!0,stacked:!0,get children(){return R(Om,{fill:!0})}}),R(ol,{label:`Layout`,desc:`Auto follows the screen.`,divider:!0,stacked:!0,get children(){return R(Dl,{sw:q,fill:!0})}})]}}),t),K(e,R(Ic,{get title(){return R(Oc,{get icon(){return R(J,{name:`info-circle`})},children:`About`})},get children(){var e=om(),t=e.firstChild.nextSibling,n=t.nextSibling.nextSibling;return K(e,`1.1.0`,t),_s(n),e}}),n),e}function jm(e){var t=cm(),n=t.firstChild,r=n.firstChild,i=n.nextSibling;return K(r,()=>e.title),K(i,R(z,{get each(){return e.groups},children:e=>R(Ic,{get title(){return wm(e)},get children(){return R(z,{get each(){return nm.filter(t=>t.group===e)},children:e=>R(rl,{class:`site-index-row`,get leading(){var t=lm();return K(t,R(J,{get name(){return e.icon}})),t},get title(){var t=um();return K(t,(()=>{var t=V(()=>!!e.id);return()=>t()?e.title:`Overview`})()),t},get body(){var t=dm();return K(t,()=>e.summary),t},onClick:()=>Pl(e.id)})})}})})),t}function Mm(e){let t=()=>nm.indexOf(e.page),n=()=>nm[t()-1],r=()=>nm[t()+1];var i=fm(),a=i.firstChild,o=a.firstChild,s=o.nextSibling,c=s.firstChild,l=c.nextSibling,u=s.nextSibling,d=a.nextSibling,f=d.firstChild,p=f.nextSibling;return K(o,()=>wm(e.page.group)),K(s,R(J,{get name(){return e.page.icon}}),c),K(s,()=>e.page.title,l),K(u,()=>e.page.summary),K(a,R(Lo,{get when(){return e.page.imports},children:e=>R(ql,{class:`site-imports`,get code(){return e()}})}),null),K(i,()=>e.page.render(),d),K(d,R(Lo,{get when(){return n()},children:e=>(()=>{var t=pm(),n=t.firstChild,r=n.nextSibling,i=pe();return K(t,R(J,{name:`chevron-left`}),n),K(r,(()=>{var t=V(()=>!!e().id);return()=>t()?e().title:`Overview`})()),B(()=>Nl(e().id),e=>{U(t,`href`,e),_s(t,i)}),t})()}),f),K(d,R(Lo,{get when(){return r()},children:e=>(()=>{var t=mm(),n=t.firstChild,r=pe();return K(n,()=>e().title),K(t,R(J,{name:`chevron-right`}),null),B(()=>Nl(e().id),e=>{U(t,`href`,e),_s(t,r)}),t})()}),p),i}function Nm(){var e=gm();return K(e,R(_l,{icon:`question-square`,get children(){return[`No page called “`,V(()=>jl()),`”. `,(()=>{var e=hm(),t=pe();return B(()=>Nl(``),n=>{U(e,`href`,n),_s(e,t)}),e})(),`.`]}})),e}function Pm(){let e=ko(()=>rm.get(jl()));return R(Ro,{get fallback(){return R(Nm,{})},get children(){return[R(zo,{get when(){return jl()===`settings`},get children(){return R(Am,{})}}),R(zo,{get when(){return Tm[jl()]},keyed:!0,children:e=>R(jm,{get title(){return e.title},get groups(){return e.groups}})}),R(zo,{get when(){return e()},keyed:!0,children:e=>R(Mm,{page:e})})]}})}function Fm(){let[e,t]=L(``),n=t=>{let n=e().trim().toLowerCase();return!n||`${t.title} ${t.summary}`.toLowerCase().includes(n)},r=(e,t,n)=>(()=>{var r=_m(),i=r.firstChild,a=pe();return K(r,R(J,{name:t}),i),K(i,n),B(()=>({e:Nl(e),t:jl()===e?`page`:void 0}),({e,t},n)=>{e!==n?.e&&U(r,`href`,e),t!==n?.t&&U(r,`aria-current`,t),_s(r,a)}),r})();var i=vm(),a=i.firstChild,o=a.nextSibling,s=o.firstChild,c=s.nextSibling;return K(a,R(zc,{placeholder:`Filter pages`,get value(){return e()},onInput:t,enterkeyhint:`search`})),K(o,R(Lo,{get when(){return!e()},get children(){return r(`components`,`grid-3x3-gap`,`All components`)}}),s),K(o,R(z,{each:Kl,children:e=>V(()=>V(()=>!!nm.some(t=>t.group===e.id&&n(t)))()?[(()=>{var t=ym();return K(t,()=>e.label),t})(),R(z,{get each(){return nm.filter(t=>t.group===e.id)},children:e=>R(Lo,{get when(){return n(e)},get children(){return r(e.id,e.icon,e.id?e.title:`Overview`)}})})]:void 0)}),c),i}var Im=[{value:`components`,label:`All components`},...nm.map(e=>({value:e.id||`overview`,label:e.id?e.title:`Overview`})),{value:`settings`,label:`Appearance`}],Lm=()=>{let e=jl();return e===``||!Im.some(t=>t.value===e)?`overview`:e};function Rm(e){let t=Sl(q);var n=bm(),r=n.firstChild,i=r.firstChild,a=i.firstChild,o=a.nextSibling,s=i.nextSibling,c=s.nextSibling,l=c.nextSibling,u=l.nextSibling,d=u.nextSibling,f=d.nextSibling,p=f.firstChild,m=r.nextSibling,h=m.firstChild,g=m.nextSibling.firstChild,_=g.firstChild,v=g.nextSibling,y=v.nextSibling,b=y.nextSibling,ee=b.firstChild.nextSibling,te=ee.nextSibling,x=b.nextSibling.nextSibling,ne=pe();K(i,R(J,{name:`window`}),a),K(o,`1.1.0`),K(r,R(jc,{class:`site-page-select`,"aria-label":`Page`,get value(){return Lm()},options:Im,onChange:e=>Pl(e===`overview`?``:e)}),s),K(r,R(Dm,{}),c),K(r,R(Om,{}),l),K(r,R(Dl,{sw:q,iconsOnly:!0,id:`site-layout`}),u),K(r,R(km,{}),d),_s(f),K(f,R(J,{name:`github`}),p),K(m,R(Fm,{}),h);var re=e.scroller;return typeof re==`function`||Array.isArray(re)?xs(()=>re,h):e.scroller=h,K(h,R(Pm,{})),K(g,()=>nm.length,_),K(v,()=>q.themes[t.theme()]?.label??t.theme(),null),K(y,()=>t.density(),null),K(b,()=>t.layout(),ee),K(b,()=>t.layoutPref()===`auto`?` (auto)`:``,te),K(x,`1.1.0`,null),B(()=>Nl(``),e=>{U(i,`href`,e),_s(i,ne)}),n}var zm={home:``,components:`components`,foundations:`foundations`,settings:`settings`};function Bm(e){let t=ko(()=>{let e=rm.get(jl());return!e||e.id===``?null:Cm.includes(e.group)?`foundations`:`components`}),n=ko(()=>{let e=jl();return e===``?`home`:e===`settings`?`settings`:e===`foundations`||t()===`foundations`?`foundations`:`components`});var r=xm(),i=r.firstChild,a=i.nextSibling;K(r,R(Ol,{get title(){return V(()=>jl()===``)()?`SoulWindow`:Em(jl())??`Not found`},get onBack(){return t()?()=>Pl(t()):void 0},get backText(){return V(()=>!!t())()?Tm[t()].title:void 0},get actions(){return R(Lo,{get when(){return jl()!==`settings`},get children(){return R(Y,{get icon(){return R(J,{name:`sliders`})},title:`Appearance`,onClick:()=>Pl(`settings`)})}})}}),i);var o=e.scroller;return typeof o==`function`||Array.isArray(o)?xs(()=>o,i):e.scroller=i,K(i,R(Pm,{})),K(r,R(kl,{"aria-label":`Sections`,get value(){return n()},onChange:e=>Pl(zm[e]),get items(){return[{value:`home`,icon:R(J,{name:`house`}),text:`Home`},{value:`components`,icon:R(J,{name:`grid-3x3-gap`}),text:`Components`},{value:`foundations`,icon:R(J,{name:`palette`}),text:`Foundations`},{value:`settings`,icon:R(J,{name:`sliders`}),text:`Appearance`}]}}),a),r}function Vm(){let e=Sl(q),t,n=e=>t=e;return No(()=>jl(),()=>t?.scrollTo(0,0),{defer:!0}),No(()=>Em(jl()),e=>{document.title=e&&e!==`SoulWindow`?`${e} · SoulWindow components`:`SoulWindow components`}),V(()=>V(()=>!!e.isMobile())()?R(Bm,{scroller:n}):R(Rm,{scroller:n}))}ns([`input`,`click`]),es(()=>R(Vm,{}),document.getElementById(`app`));