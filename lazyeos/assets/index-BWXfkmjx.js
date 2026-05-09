(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();/**
* @vue/shared v3.5.30
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function qn(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const X={},Et=[],Be=()=>{},Xs=()=>!1,hn=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Gn=e=>e.startsWith("onUpdate:"),ue=Object.assign,Xn=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},so=Object.prototype.hasOwnProperty,W=(e,t)=>so.call(e,t),N=Array.isArray,wt=e=>Gt(e)==="[object Map]",Ys=e=>Gt(e)==="[object Set]",ms=e=>Gt(e)==="[object Date]",j=e=>typeof e=="function",oe=e=>typeof e=="string",ze=e=>typeof e=="symbol",q=e=>e!==null&&typeof e=="object",Zs=e=>(q(e)||j(e))&&j(e.then)&&j(e.catch),Qs=Object.prototype.toString,Gt=e=>Qs.call(e),ro=e=>Gt(e).slice(8,-1),er=e=>Gt(e)==="[object Object]",Yn=e=>oe(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Ft=qn(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),gn=e=>{const t=Object.create(null);return n=>t[n]||(t[n]=e(n))},oo=/-\w/g,Me=gn(e=>e.replace(oo,t=>t.slice(1).toUpperCase())),lo=/\B([A-Z])/g,yt=gn(e=>e.replace(lo,"-$1").toLowerCase()),tr=gn(e=>e.charAt(0).toUpperCase()+e.slice(1)),kn=gn(e=>e?`on${tr(e)}`:""),Ve=(e,t)=>!Object.is(e,t),nn=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},nr=(e,t,n,s=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:s,value:n})},Zn=e=>{const t=parseFloat(e);return isNaN(t)?e:t};let vs;const _n=()=>vs||(vs=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Qn(e){if(N(e)){const t={};for(let n=0;n<e.length;n++){const s=e[n],r=oe(s)?uo(s):Qn(s);if(r)for(const o in r)t[o]=r[o]}return t}else if(oe(e)||q(e))return e}const io=/;(?![^(]*\))/g,ao=/:([^]+)/,co=/\/\*[^]*?\*\//g;function uo(e){const t={};return e.replace(co,"").split(io).forEach(n=>{if(n){const s=n.split(ao);s.length>1&&(t[s[0].trim()]=s[1].trim())}}),t}function dt(e){let t="";if(oe(e))t=e;else if(N(e))for(let n=0;n<e.length;n++){const s=dt(e[n]);s&&(t+=s+" ")}else if(q(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const fo="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",po=qn(fo);function sr(e){return!!e||e===""}function ho(e,t){if(e.length!==t.length)return!1;let n=!0;for(let s=0;n&&s<e.length;s++)n=es(e[s],t[s]);return n}function es(e,t){if(e===t)return!0;let n=ms(e),s=ms(t);if(n||s)return n&&s?e.getTime()===t.getTime():!1;if(n=ze(e),s=ze(t),n||s)return e===t;if(n=N(e),s=N(t),n||s)return n&&s?ho(e,t):!1;if(n=q(e),s=q(t),n||s){if(!n||!s)return!1;const r=Object.keys(e).length,o=Object.keys(t).length;if(r!==o)return!1;for(const l in e){const i=e.hasOwnProperty(l),c=t.hasOwnProperty(l);if(i&&!c||!i&&c||!es(e[l],t[l]))return!1}}return String(e)===String(t)}const rr=e=>!!(e&&e.__v_isRef===!0),I=e=>oe(e)?e:e==null?"":N(e)||q(e)&&(e.toString===Qs||!j(e.toString))?rr(e)?I(e.value):JSON.stringify(e,or,2):String(e),or=(e,t)=>rr(t)?or(e,t.value):wt(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[s,r],o)=>(n[Cn(s,o)+" =>"]=r,n),{})}:Ys(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>Cn(n))}:ze(t)?Cn(t):q(t)&&!N(t)&&!er(t)?String(t):t,Cn=(e,t="")=>{var n;return ze(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.30
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let xe;class go{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=xe,!t&&xe&&(this.index=(xe.scopes||(xe.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].pause();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].resume();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].resume()}}run(t){if(this._active){const n=xe;try{return xe=this,t()}finally{xe=n}}}on(){++this._on===1&&(this.prevScope=xe,xe=this)}off(){this._on>0&&--this._on===0&&(xe=this.prevScope,this.prevScope=void 0)}stop(t){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,s=this.scopes.length;n<s;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}}function _o(){return xe}let Y;const En=new WeakSet;class lr{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,xe&&xe.active&&xe.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,En.has(this)&&(En.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||ar(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,bs(this),cr(this);const t=Y,n=Ie;Y=this,Ie=!0;try{return this.fn()}finally{ur(this),Y=t,Ie=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)ss(t);this.deps=this.depsTail=void 0,bs(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?En.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Fn(this)&&this.run()}get dirty(){return Fn(this)}}let ir=0,jt,$t;function ar(e,t=!1){if(e.flags|=8,t){e.next=$t,$t=e;return}e.next=jt,jt=e}function ts(){ir++}function ns(){if(--ir>0)return;if($t){let t=$t;for($t=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;jt;){let t=jt;for(jt=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(s){e||(e=s)}t=n}}if(e)throw e}function cr(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function ur(e){let t,n=e.depsTail,s=n;for(;s;){const r=s.prevDep;s.version===-1?(s===n&&(n=r),ss(s),mo(s)):t=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=r}e.deps=t,e.depsTail=n}function Fn(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(fr(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function fr(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Kt)||(e.globalVersion=Kt,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Fn(e))))return;e.flags|=2;const t=e.dep,n=Y,s=Ie;Y=e,Ie=!0;try{cr(e);const r=e.fn(e._value);(t.version===0||Ve(r,e._value))&&(e.flags|=128,e._value=r,t.version++)}catch(r){throw t.version++,r}finally{Y=n,Ie=s,ur(e),e.flags&=-3}}function ss(e,t=!1){const{dep:n,prevSub:s,nextSub:r}=e;if(s&&(s.nextSub=r,e.prevSub=void 0),r&&(r.prevSub=s,e.nextSub=void 0),n.subs===e&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let o=n.computed.deps;o;o=o.nextDep)ss(o,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function mo(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Ie=!0;const dr=[];function tt(){dr.push(Ie),Ie=!1}function nt(){const e=dr.pop();Ie=e===void 0?!0:e}function bs(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=Y;Y=void 0;try{t()}finally{Y=n}}}let Kt=0;class vo{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class rs{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Y||!Ie||Y===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Y)n=this.activeLink=new vo(Y,this),Y.deps?(n.prevDep=Y.depsTail,Y.depsTail.nextDep=n,Y.depsTail=n):Y.deps=Y.depsTail=n,pr(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Y.depsTail,n.nextDep=void 0,Y.depsTail.nextDep=n,Y.depsTail=n,Y.deps===n&&(Y.deps=s)}return n}trigger(t){this.version++,Kt++,this.notify(t)}notify(t){ts();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{ns()}}}function pr(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let s=t.deps;s;s=s.nextDep)pr(s)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const jn=new WeakMap,vt=Symbol(""),$n=Symbol(""),zt=Symbol("");function pe(e,t,n){if(Ie&&Y){let s=jn.get(e);s||jn.set(e,s=new Map);let r=s.get(n);r||(s.set(n,r=new rs),r.map=s,r.key=n),r.track()}}function Qe(e,t,n,s,r,o){const l=jn.get(e);if(!l){Kt++;return}const i=c=>{c&&c.trigger()};if(ts(),t==="clear")l.forEach(i);else{const c=N(e),m=c&&Yn(n);if(c&&n==="length"){const d=Number(s);l.forEach((y,C)=>{(C==="length"||C===zt||!ze(C)&&C>=d)&&i(y)})}else switch((n!==void 0||l.has(void 0))&&i(l.get(n)),m&&i(l.get(zt)),t){case"add":c?m&&i(l.get("length")):(i(l.get(vt)),wt(e)&&i(l.get($n)));break;case"delete":c||(i(l.get(vt)),wt(e)&&i(l.get($n)));break;case"set":wt(e)&&i(l.get(vt));break}}ns()}function St(e){const t=z(e);return t===e?t:(pe(t,"iterate",zt),Ae(e)?t:t.map(Ne))}function mn(e){return pe(e=z(e),"iterate",zt),e}function He(e,t){return st(e)?Pt(bt(e)?Ne(t):t):Ne(t)}const bo={__proto__:null,[Symbol.iterator](){return wn(this,Symbol.iterator,e=>He(this,e))},concat(...e){return St(this).concat(...e.map(t=>N(t)?St(t):t))},entries(){return wn(this,"entries",e=>(e[1]=He(this,e[1]),e))},every(e,t){return Ge(this,"every",e,t,void 0,arguments)},filter(e,t){return Ge(this,"filter",e,t,n=>n.map(s=>He(this,s)),arguments)},find(e,t){return Ge(this,"find",e,t,n=>He(this,n),arguments)},findIndex(e,t){return Ge(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return Ge(this,"findLast",e,t,n=>He(this,n),arguments)},findLastIndex(e,t){return Ge(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return Ge(this,"forEach",e,t,void 0,arguments)},includes(...e){return On(this,"includes",e)},indexOf(...e){return On(this,"indexOf",e)},join(e){return St(this).join(e)},lastIndexOf(...e){return On(this,"lastIndexOf",e)},map(e,t){return Ge(this,"map",e,t,void 0,arguments)},pop(){return Nt(this,"pop")},push(...e){return Nt(this,"push",e)},reduce(e,...t){return ys(this,"reduce",e,t)},reduceRight(e,...t){return ys(this,"reduceRight",e,t)},shift(){return Nt(this,"shift")},some(e,t){return Ge(this,"some",e,t,void 0,arguments)},splice(...e){return Nt(this,"splice",e)},toReversed(){return St(this).toReversed()},toSorted(e){return St(this).toSorted(e)},toSpliced(...e){return St(this).toSpliced(...e)},unshift(...e){return Nt(this,"unshift",e)},values(){return wn(this,"values",e=>He(this,e))}};function wn(e,t,n){const s=mn(e),r=s[t]();return s!==e&&!Ae(e)&&(r._next=r.next,r.next=()=>{const o=r._next();return o.done||(o.value=n(o.value)),o}),r}const yo=Array.prototype;function Ge(e,t,n,s,r,o){const l=mn(e),i=l!==e&&!Ae(e),c=l[t];if(c!==yo[t]){const y=c.apply(e,o);return i?Ne(y):y}let m=n;l!==e&&(i?m=function(y,C){return n.call(this,He(e,y),C,e)}:n.length>2&&(m=function(y,C){return n.call(this,y,C,e)}));const d=c.call(l,m,s);return i&&r?r(d):d}function ys(e,t,n,s){const r=mn(e),o=r!==e&&!Ae(e);let l=n,i=!1;r!==e&&(o?(i=s.length===0,l=function(m,d,y){return i&&(i=!1,m=He(e,m)),n.call(this,m,He(e,d),y,e)}):n.length>3&&(l=function(m,d,y){return n.call(this,m,d,y,e)}));const c=r[t](l,...s);return i?He(e,c):c}function On(e,t,n){const s=z(e);pe(s,"iterate",zt);const r=s[t](...n);return(r===-1||r===!1)&&as(n[0])?(n[0]=z(n[0]),s[t](...n)):r}function Nt(e,t,n=[]){tt(),ts();const s=z(e)[t].apply(e,n);return ns(),nt(),s}const xo=qn("__proto__,__v_isRef,__isVue"),hr=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(ze));function So(e){ze(e)||(e=String(e));const t=z(this);return pe(t,"has",e),t.hasOwnProperty(e)}class gr{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,s){if(n==="__v_skip")return t.__v_skip;const r=this._isReadonly,o=this._isShallow;if(n==="__v_isReactive")return!r;if(n==="__v_isReadonly")return r;if(n==="__v_isShallow")return o;if(n==="__v_raw")return s===(r?o?Mo:br:o?vr:mr).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(s)?t:void 0;const l=N(t);if(!r){let c;if(l&&(c=bo[n]))return c;if(n==="hasOwnProperty")return So}const i=Reflect.get(t,n,he(t)?t:s);if((ze(n)?hr.has(n):xo(n))||(r||pe(t,"get",n),o))return i;if(he(i)){const c=l&&Yn(n)?i:i.value;return r&&q(c)?Un(c):c}return q(i)?r?Un(i):ls(i):i}}class _r extends gr{constructor(t=!1){super(!1,t)}set(t,n,s,r){let o=t[n];const l=N(t)&&Yn(n);if(!this._isShallow){const m=st(o);if(!Ae(s)&&!st(s)&&(o=z(o),s=z(s)),!l&&he(o)&&!he(s))return m||(o.value=s),!0}const i=l?Number(n)<t.length:W(t,n),c=Reflect.set(t,n,s,he(t)?t:r);return t===z(r)&&(i?Ve(s,o)&&Qe(t,"set",n,s):Qe(t,"add",n,s)),c}deleteProperty(t,n){const s=W(t,n);t[n];const r=Reflect.deleteProperty(t,n);return r&&s&&Qe(t,"delete",n,void 0),r}has(t,n){const s=Reflect.has(t,n);return(!ze(n)||!hr.has(n))&&pe(t,"has",n),s}ownKeys(t){return pe(t,"iterate",N(t)?"length":vt),Reflect.ownKeys(t)}}class ko extends gr{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const Co=new _r,Eo=new ko,wo=new _r(!0);const Hn=e=>e,Qt=e=>Reflect.getPrototypeOf(e);function Oo(e,t,n){return function(...s){const r=this.__v_raw,o=z(r),l=wt(o),i=e==="entries"||e===Symbol.iterator&&l,c=e==="keys"&&l,m=r[e](...s),d=n?Hn:t?Pt:Ne;return!t&&pe(o,"iterate",c?$n:vt),ue(Object.create(m),{next(){const{value:y,done:C}=m.next();return C?{value:y,done:C}:{value:i?[d(y[0]),d(y[1])]:d(y),done:C}}})}}function en(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function To(e,t){const n={get(r){const o=this.__v_raw,l=z(o),i=z(r);e||(Ve(r,i)&&pe(l,"get",r),pe(l,"get",i));const{has:c}=Qt(l),m=t?Hn:e?Pt:Ne;if(c.call(l,r))return m(o.get(r));if(c.call(l,i))return m(o.get(i));o!==l&&o.get(r)},get size(){const r=this.__v_raw;return!e&&pe(z(r),"iterate",vt),r.size},has(r){const o=this.__v_raw,l=z(o),i=z(r);return e||(Ve(r,i)&&pe(l,"has",r),pe(l,"has",i)),r===i?o.has(r):o.has(r)||o.has(i)},forEach(r,o){const l=this,i=l.__v_raw,c=z(i),m=t?Hn:e?Pt:Ne;return!e&&pe(c,"iterate",vt),i.forEach((d,y)=>r.call(o,m(d),m(y),l))}};return ue(n,e?{add:en("add"),set:en("set"),delete:en("delete"),clear:en("clear")}:{add(r){const o=z(this),l=Qt(o),i=z(r),c=!t&&!Ae(r)&&!st(r)?i:r;return l.has.call(o,c)||Ve(r,c)&&l.has.call(o,r)||Ve(i,c)&&l.has.call(o,i)||(o.add(c),Qe(o,"add",c,c)),this},set(r,o){!t&&!Ae(o)&&!st(o)&&(o=z(o));const l=z(this),{has:i,get:c}=Qt(l);let m=i.call(l,r);m||(r=z(r),m=i.call(l,r));const d=c.call(l,r);return l.set(r,o),m?Ve(o,d)&&Qe(l,"set",r,o):Qe(l,"add",r,o),this},delete(r){const o=z(this),{has:l,get:i}=Qt(o);let c=l.call(o,r);c||(r=z(r),c=l.call(o,r)),i&&i.call(o,r);const m=o.delete(r);return c&&Qe(o,"delete",r,void 0),m},clear(){const r=z(this),o=r.size!==0,l=r.clear();return o&&Qe(r,"clear",void 0,void 0),l}}),["keys","values","entries",Symbol.iterator].forEach(r=>{n[r]=Oo(r,e,t)}),n}function os(e,t){const n=To(e,t);return(s,r,o)=>r==="__v_isReactive"?!e:r==="__v_isReadonly"?e:r==="__v_raw"?s:Reflect.get(W(n,r)&&r in s?n:s,r,o)}const Po={get:os(!1,!1)},Ao={get:os(!1,!0)},Lo={get:os(!0,!1)};const mr=new WeakMap,vr=new WeakMap,br=new WeakMap,Mo=new WeakMap;function Io(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function No(e){return e.__v_skip||!Object.isExtensible(e)?0:Io(ro(e))}function ls(e){return st(e)?e:is(e,!1,Co,Po,mr)}function Ro(e){return is(e,!1,wo,Ao,vr)}function Un(e){return is(e,!0,Eo,Lo,br)}function is(e,t,n,s,r){if(!q(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;const o=No(e);if(o===0)return e;const l=r.get(e);if(l)return l;const i=new Proxy(e,o===2?s:n);return r.set(e,i),i}function bt(e){return st(e)?bt(e.__v_raw):!!(e&&e.__v_isReactive)}function st(e){return!!(e&&e.__v_isReadonly)}function Ae(e){return!!(e&&e.__v_isShallow)}function as(e){return e?!!e.__v_raw:!1}function z(e){const t=e&&e.__v_raw;return t?z(t):e}function Do(e){return!W(e,"__v_skip")&&Object.isExtensible(e)&&nr(e,"__v_skip",!0),e}const Ne=e=>q(e)?ls(e):e,Pt=e=>q(e)?Un(e):e;function he(e){return e?e.__v_isRef===!0:!1}function Z(e){return Fo(e,!1)}function Fo(e,t){return he(e)?e:new jo(e,t)}class jo{constructor(t,n){this.dep=new rs,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:z(t),this._value=n?t:Ne(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,s=this.__v_isShallow||Ae(t)||st(t);t=s?t:z(t),Ve(t,n)&&(this._rawValue=t,this._value=s?t:Ne(t),this.dep.trigger())}}function Te(e){return he(e)?e.value:e}const $o={get:(e,t,n)=>t==="__v_raw"?e:Te(Reflect.get(e,t,n)),set:(e,t,n,s)=>{const r=e[t];return he(r)&&!he(n)?(r.value=n,!0):Reflect.set(e,t,n,s)}};function yr(e){return bt(e)?e:new Proxy(e,$o)}class Ho{constructor(t,n,s){this.fn=t,this.setter=n,this._value=void 0,this.dep=new rs(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Kt-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Y!==this)return ar(this,!0),!0}get value(){const t=this.dep.track();return fr(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Uo(e,t,n=!1){let s,r;return j(e)?s=e:(s=e.get,r=e.set),new Ho(s,r,n)}const tn={},an=new WeakMap;let mt;function Vo(e,t=!1,n=mt){if(n){let s=an.get(n);s||an.set(n,s=[]),s.push(e)}}function Bo(e,t,n=X){const{immediate:s,deep:r,once:o,scheduler:l,augmentJob:i,call:c}=n,m=P=>r?P:Ae(P)||r===!1||r===0?et(P,1):et(P);let d,y,C,w,K=!1,M=!1;if(he(e)?(y=()=>e.value,K=Ae(e)):bt(e)?(y=()=>m(e),K=!0):N(e)?(M=!0,K=e.some(P=>bt(P)||Ae(P)),y=()=>e.map(P=>{if(he(P))return P.value;if(bt(P))return m(P);if(j(P))return c?c(P,2):P()})):j(e)?t?y=c?()=>c(e,2):e:y=()=>{if(C){tt();try{C()}finally{nt()}}const P=mt;mt=d;try{return c?c(e,3,[w]):e(w)}finally{mt=P}}:y=Be,t&&r){const P=y,te=r===!0?1/0:r;y=()=>et(P(),te)}const Q=_o(),G=()=>{d.stop(),Q&&Q.active&&Xn(Q.effects,d)};if(o&&t){const P=t;t=(...te)=>{P(...te),G()}}let U=M?new Array(e.length).fill(tn):tn;const J=P=>{if(!(!(d.flags&1)||!d.dirty&&!P))if(t){const te=d.run();if(r||K||(M?te.some((Re,O)=>Ve(Re,U[O])):Ve(te,U))){C&&C();const Re=mt;mt=d;try{const O=[te,U===tn?void 0:M&&U[0]===tn?[]:U,w];U=te,c?c(t,3,O):t(...O)}finally{mt=Re}}}else d.run()};return i&&i(J),d=new lr(y),d.scheduler=l?()=>l(J,!1):J,w=P=>Vo(P,!1,d),C=d.onStop=()=>{const P=an.get(d);if(P){if(c)c(P,4);else for(const te of P)te();an.delete(d)}},t?s?J(!0):U=d.run():l?l(J.bind(null,!0),!0):d.run(),G.pause=d.pause.bind(d),G.resume=d.resume.bind(d),G.stop=G,G}function et(e,t=1/0,n){if(t<=0||!q(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,he(e))et(e.value,t,n);else if(N(e))for(let s=0;s<e.length;s++)et(e[s],t,n);else if(Ys(e)||wt(e))e.forEach(s=>{et(s,t,n)});else if(er(e)){for(const s in e)et(e[s],t,n);for(const s of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,s)&&et(e[s],t,n)}return e}/**
* @vue/runtime-core v3.5.30
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Xt(e,t,n,s){try{return s?e(...s):e()}catch(r){vn(r,t,n)}}function We(e,t,n,s){if(j(e)){const r=Xt(e,t,n,s);return r&&Zs(r)&&r.catch(o=>{vn(o,t,n)}),r}if(N(e)){const r=[];for(let o=0;o<e.length;o++)r.push(We(e[o],t,n,s));return r}}function vn(e,t,n,s=!0){const r=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:l}=t&&t.appContext.config||X;if(t){let i=t.parent;const c=t.proxy,m=`https://vuejs.org/error-reference/#runtime-${n}`;for(;i;){const d=i.ec;if(d){for(let y=0;y<d.length;y++)if(d[y](e,c,m)===!1)return}i=i.parent}if(o){tt(),Xt(o,null,10,[e,c,m]),nt();return}}Ko(e,n,r,s,l)}function Ko(e,t,n,s=!0,r=!1){if(r)throw e;console.error(e)}const me=[];let $e=-1;const Ot=[];let ft=null,kt=0;const xr=Promise.resolve();let cn=null;function zo(e){const t=cn||xr;return e?t.then(this?e.bind(this):e):t}function Wo(e){let t=$e+1,n=me.length;for(;t<n;){const s=t+n>>>1,r=me[s],o=Wt(r);o<e||o===e&&r.flags&2?t=s+1:n=s}return t}function cs(e){if(!(e.flags&1)){const t=Wt(e),n=me[me.length-1];!n||!(e.flags&2)&&t>=Wt(n)?me.push(e):me.splice(Wo(t),0,e),e.flags|=1,Sr()}}function Sr(){cn||(cn=xr.then(Cr))}function Jo(e){N(e)?Ot.push(...e):ft&&e.id===-1?ft.splice(kt+1,0,e):e.flags&1||(Ot.push(e),e.flags|=1),Sr()}function xs(e,t,n=$e+1){for(;n<me.length;n++){const s=me[n];if(s&&s.flags&2){if(e&&s.id!==e.uid)continue;me.splice(n,1),n--,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function kr(e){if(Ot.length){const t=[...new Set(Ot)].sort((n,s)=>Wt(n)-Wt(s));if(Ot.length=0,ft){ft.push(...t);return}for(ft=t,kt=0;kt<ft.length;kt++){const n=ft[kt];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}ft=null,kt=0}}const Wt=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Cr(e){try{for($e=0;$e<me.length;$e++){const t=me[$e];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),Xt(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;$e<me.length;$e++){const t=me[$e];t&&(t.flags&=-2)}$e=-1,me.length=0,kr(),cn=null,(me.length||Ot.length)&&Cr()}}let Pe=null,Er=null;function un(e){const t=Pe;return Pe=e,Er=e&&e.type.__scopeId||null,t}function qo(e,t=Pe,n){if(!t||e._n)return e;const s=(...r)=>{s._d&&Ms(-1);const o=un(t);let l;try{l=e(...r)}finally{un(o),s._d&&Ms(1)}return l};return s._n=!0,s._c=!0,s._d=!0,s}function at(e,t){if(Pe===null)return e;const n=Sn(Pe),s=e.dirs||(e.dirs=[]);for(let r=0;r<t.length;r++){let[o,l,i,c=X]=t[r];o&&(j(o)&&(o={mounted:o,updated:o}),o.deep&&et(l),s.push({dir:o,instance:n,value:l,oldValue:void 0,arg:i,modifiers:c}))}return e}function gt(e,t,n,s){const r=e.dirs,o=t&&t.dirs;for(let l=0;l<r.length;l++){const i=r[l];o&&(i.oldValue=o[l].value);let c=i.dir[s];c&&(tt(),We(c,n,8,[e.el,i,e,t]),nt())}}function Go(e,t){if(ve){let n=ve.provides;const s=ve.parent&&ve.parent.provides;s===n&&(n=ve.provides=Object.create(s)),n[e]=t}}function sn(e,t,n=!1){const s=Xl();if(s||Tt){let r=Tt?Tt._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(r&&e in r)return r[e];if(arguments.length>1)return n&&j(t)?t.call(s&&s.proxy):t}}const Xo=Symbol.for("v-scx"),Yo=()=>sn(Xo);function Tn(e,t,n){return wr(e,t,n)}function wr(e,t,n=X){const{immediate:s,deep:r,flush:o,once:l}=n,i=ue({},n),c=t&&s||!t&&o!=="post";let m;if(qt){if(o==="sync"){const w=Yo();m=w.__watcherHandles||(w.__watcherHandles=[])}else if(!c){const w=()=>{};return w.stop=Be,w.resume=Be,w.pause=Be,w}}const d=ve;i.call=(w,K,M)=>We(w,d,K,M);let y=!1;o==="post"?i.scheduler=w=>{ye(w,d&&d.suspense)}:o!=="sync"&&(y=!0,i.scheduler=(w,K)=>{K?w():cs(w)}),i.augmentJob=w=>{t&&(w.flags|=4),y&&(w.flags|=2,d&&(w.id=d.uid,w.i=d))};const C=Bo(e,t,i);return qt&&(m?m.push(C):c&&C()),C}function Zo(e,t,n){const s=this.proxy,r=oe(e)?e.includes(".")?Or(s,e):()=>s[e]:e.bind(s,s);let o;j(t)?o=t:(o=t.handler,n=t);const l=Yt(this),i=wr(r,o.bind(s),n);return l(),i}function Or(e,t){const n=t.split(".");return()=>{let s=e;for(let r=0;r<n.length&&s;r++)s=s[n[r]];return s}}const Qo=Symbol("_vte"),el=e=>e.__isTeleport,tl=Symbol("_leaveCb");function us(e,t){e.shapeFlag&6&&e.component?(e.transition=t,us(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function nl(e,t){return j(e)?ue({name:e.name},t,{setup:e}):e}function Tr(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Ss(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const fn=new WeakMap;function Ht(e,t,n,s,r=!1){if(N(e)){e.forEach((M,Q)=>Ht(M,t&&(N(t)?t[Q]:t),n,s,r));return}if(Ut(s)&&!r){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&Ht(e,t,n,s.component.subTree);return}const o=s.shapeFlag&4?Sn(s.component):s.el,l=r?null:o,{i,r:c}=e,m=t&&t.r,d=i.refs===X?i.refs={}:i.refs,y=i.setupState,C=z(y),w=y===X?Xs:M=>Ss(d,M)?!1:W(C,M),K=(M,Q)=>!(Q&&Ss(d,Q));if(m!=null&&m!==c){if(ks(t),oe(m))d[m]=null,w(m)&&(y[m]=null);else if(he(m)){const M=t;K(m,M.k)&&(m.value=null),M.k&&(d[M.k]=null)}}if(j(c))Xt(c,i,12,[l,d]);else{const M=oe(c),Q=he(c);if(M||Q){const G=()=>{if(e.f){const U=M?w(c)?y[c]:d[c]:K()||!e.k?c.value:d[e.k];if(r)N(U)&&Xn(U,o);else if(N(U))U.includes(o)||U.push(o);else if(M)d[c]=[o],w(c)&&(y[c]=d[c]);else{const J=[o];K(c,e.k)&&(c.value=J),e.k&&(d[e.k]=J)}}else M?(d[c]=l,w(c)&&(y[c]=l)):Q&&(K(c,e.k)&&(c.value=l),e.k&&(d[e.k]=l))};if(l){const U=()=>{G(),fn.delete(e)};U.id=-1,fn.set(e,U),ye(U,n)}else ks(e),G()}}}function ks(e){const t=fn.get(e);t&&(t.flags|=8,fn.delete(e))}_n().requestIdleCallback;_n().cancelIdleCallback;const Ut=e=>!!e.type.__asyncLoader,Pr=e=>e.type.__isKeepAlive;function sl(e,t){Ar(e,"a",t)}function rl(e,t){Ar(e,"da",t)}function Ar(e,t,n=ve){const s=e.__wdc||(e.__wdc=()=>{let r=n;for(;r;){if(r.isDeactivated)return;r=r.parent}return e()});if(bn(t,s,n),n){let r=n.parent;for(;r&&r.parent;)Pr(r.parent.vnode)&&ol(s,t,n,r),r=r.parent}}function ol(e,t,n,s){const r=bn(t,e,s,!0);Lr(()=>{Xn(s[t],r)},n)}function bn(e,t,n=ve,s=!1){if(n){const r=n[e]||(n[e]=[]),o=t.__weh||(t.__weh=(...l)=>{tt();const i=Yt(n),c=We(t,n,e,l);return i(),nt(),c});return s?r.unshift(o):r.push(o),o}}const rt=e=>(t,n=ve)=>{(!qt||e==="sp")&&bn(e,(...s)=>t(...s),n)},ll=rt("bm"),fs=rt("m"),il=rt("bu"),al=rt("u"),cl=rt("bum"),Lr=rt("um"),ul=rt("sp"),fl=rt("rtg"),dl=rt("rtc");function pl(e,t=ve){bn("ec",e,t)}const hl=Symbol.for("v-ndc");function Pn(e,t,n,s){let r;const o=n,l=N(e);if(l||oe(e)){const i=l&&bt(e);let c=!1,m=!1;i&&(c=!Ae(e),m=st(e),e=mn(e)),r=new Array(e.length);for(let d=0,y=e.length;d<y;d++)r[d]=t(c?m?Pt(Ne(e[d])):Ne(e[d]):e[d],d,void 0,o)}else if(typeof e=="number"){r=new Array(e);for(let i=0;i<e;i++)r[i]=t(i+1,i,void 0,o)}else if(q(e))if(e[Symbol.iterator])r=Array.from(e,(i,c)=>t(i,c,void 0,o));else{const i=Object.keys(e);r=new Array(i.length);for(let c=0,m=i.length;c<m;c++){const d=i[c];r[c]=t(e[d],d,c,o)}}else r=[];return r}const Vn=e=>e?Zr(e)?Sn(e):Vn(e.parent):null,Vt=ue(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Vn(e.parent),$root:e=>Vn(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Ir(e),$forceUpdate:e=>e.f||(e.f=()=>{cs(e.update)}),$nextTick:e=>e.n||(e.n=zo.bind(e.proxy)),$watch:e=>Zo.bind(e)}),An=(e,t)=>e!==X&&!e.__isScriptSetup&&W(e,t),gl={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:s,data:r,props:o,accessCache:l,type:i,appContext:c}=e;if(t[0]!=="$"){const C=l[t];if(C!==void 0)switch(C){case 1:return s[t];case 2:return r[t];case 4:return n[t];case 3:return o[t]}else{if(An(s,t))return l[t]=1,s[t];if(r!==X&&W(r,t))return l[t]=2,r[t];if(W(o,t))return l[t]=3,o[t];if(n!==X&&W(n,t))return l[t]=4,n[t];Bn&&(l[t]=0)}}const m=Vt[t];let d,y;if(m)return t==="$attrs"&&pe(e.attrs,"get",""),m(e);if((d=i.__cssModules)&&(d=d[t]))return d;if(n!==X&&W(n,t))return l[t]=4,n[t];if(y=c.config.globalProperties,W(y,t))return y[t]},set({_:e},t,n){const{data:s,setupState:r,ctx:o}=e;return An(r,t)?(r[t]=n,!0):s!==X&&W(s,t)?(s[t]=n,!0):W(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(o[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:s,appContext:r,props:o,type:l}},i){let c;return!!(n[i]||e!==X&&i[0]!=="$"&&W(e,i)||An(t,i)||W(o,i)||W(s,i)||W(Vt,i)||W(r.config.globalProperties,i)||(c=l.__cssModules)&&c[i])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:W(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function Cs(e){return N(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let Bn=!0;function _l(e){const t=Ir(e),n=e.proxy,s=e.ctx;Bn=!1,t.beforeCreate&&Es(t.beforeCreate,e,"bc");const{data:r,computed:o,methods:l,watch:i,provide:c,inject:m,created:d,beforeMount:y,mounted:C,beforeUpdate:w,updated:K,activated:M,deactivated:Q,beforeDestroy:G,beforeUnmount:U,destroyed:J,unmounted:P,render:te,renderTracked:Re,renderTriggered:O,errorCaptured:ce,serverPrefetch:we,expose:De,inheritAttrs:Je,components:ot,directives:ht,filters:lt}=t;if(m&&ml(m,s,null),l)for(const L in l){const V=l[L];j(V)&&(s[L]=V.bind(n))}if(r){const L=r.call(n,n);q(L)&&(e.data=ls(L))}if(Bn=!0,o)for(const L in o){const V=o[L],Se=j(V)?V.bind(n,n):j(V.get)?V.get.bind(n,n):Be,ne=!j(V)&&j(V.set)?V.set.bind(n):Be,ie=ut({get:Se,set:ne});Object.defineProperty(s,L,{enumerable:!0,configurable:!0,get:()=>ie.value,set:ge=>ie.value=ge})}if(i)for(const L in i)Mr(i[L],s,n,L);if(c){const L=j(c)?c.call(n):c;Reflect.ownKeys(L).forEach(V=>{Go(V,L[V])})}d&&Es(d,e,"c");function le(L,V){N(V)?V.forEach(Se=>L(Se.bind(n))):V&&L(V.bind(n))}if(le(ll,y),le(fs,C),le(il,w),le(al,K),le(sl,M),le(rl,Q),le(pl,ce),le(dl,Re),le(fl,O),le(cl,U),le(Lr,P),le(ul,we),N(De))if(De.length){const L=e.exposed||(e.exposed={});De.forEach(V=>{Object.defineProperty(L,V,{get:()=>n[V],set:Se=>n[V]=Se,enumerable:!0})})}else e.exposed||(e.exposed={});te&&e.render===Be&&(e.render=te),Je!=null&&(e.inheritAttrs=Je),ot&&(e.components=ot),ht&&(e.directives=ht),we&&Tr(e)}function ml(e,t,n=Be){N(e)&&(e=Kn(e));for(const s in e){const r=e[s];let o;q(r)?"default"in r?o=sn(r.from||s,r.default,!0):o=sn(r.from||s):o=sn(r),he(o)?Object.defineProperty(t,s,{enumerable:!0,configurable:!0,get:()=>o.value,set:l=>o.value=l}):t[s]=o}}function Es(e,t,n){We(N(e)?e.map(s=>s.bind(t.proxy)):e.bind(t.proxy),t,n)}function Mr(e,t,n,s){let r=s.includes(".")?Or(n,s):()=>n[s];if(oe(e)){const o=t[e];j(o)&&Tn(r,o)}else if(j(e))Tn(r,e.bind(n));else if(q(e))if(N(e))e.forEach(o=>Mr(o,t,n,s));else{const o=j(e.handler)?e.handler.bind(n):t[e.handler];j(o)&&Tn(r,o,e)}}function Ir(e){const t=e.type,{mixins:n,extends:s}=t,{mixins:r,optionsCache:o,config:{optionMergeStrategies:l}}=e.appContext,i=o.get(t);let c;return i?c=i:!r.length&&!n&&!s?c=t:(c={},r.length&&r.forEach(m=>dn(c,m,l,!0)),dn(c,t,l)),q(t)&&o.set(t,c),c}function dn(e,t,n,s=!1){const{mixins:r,extends:o}=t;o&&dn(e,o,n,!0),r&&r.forEach(l=>dn(e,l,n,!0));for(const l in t)if(!(s&&l==="expose")){const i=vl[l]||n&&n[l];e[l]=i?i(e[l],t[l]):t[l]}return e}const vl={data:ws,props:Os,emits:Os,methods:Dt,computed:Dt,beforeCreate:_e,created:_e,beforeMount:_e,mounted:_e,beforeUpdate:_e,updated:_e,beforeDestroy:_e,beforeUnmount:_e,destroyed:_e,unmounted:_e,activated:_e,deactivated:_e,errorCaptured:_e,serverPrefetch:_e,components:Dt,directives:Dt,watch:yl,provide:ws,inject:bl};function ws(e,t){return t?e?function(){return ue(j(e)?e.call(this,this):e,j(t)?t.call(this,this):t)}:t:e}function bl(e,t){return Dt(Kn(e),Kn(t))}function Kn(e){if(N(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function _e(e,t){return e?[...new Set([].concat(e,t))]:t}function Dt(e,t){return e?ue(Object.create(null),e,t):t}function Os(e,t){return e?N(e)&&N(t)?[...new Set([...e,...t])]:ue(Object.create(null),Cs(e),Cs(t??{})):t}function yl(e,t){if(!e)return t;if(!t)return e;const n=ue(Object.create(null),e);for(const s in t)n[s]=_e(e[s],t[s]);return n}function Nr(){return{app:null,config:{isNativeTag:Xs,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let xl=0;function Sl(e,t){return function(s,r=null){j(s)||(s=ue({},s)),r!=null&&!q(r)&&(r=null);const o=Nr(),l=new WeakSet,i=[];let c=!1;const m=o.app={_uid:xl++,_component:s,_props:r,_container:null,_context:o,_instance:null,version:ni,get config(){return o.config},set config(d){},use(d,...y){return l.has(d)||(d&&j(d.install)?(l.add(d),d.install(m,...y)):j(d)&&(l.add(d),d(m,...y))),m},mixin(d){return o.mixins.includes(d)||o.mixins.push(d),m},component(d,y){return y?(o.components[d]=y,m):o.components[d]},directive(d,y){return y?(o.directives[d]=y,m):o.directives[d]},mount(d,y,C){if(!c){const w=m._ceVNode||Ke(s,r);return w.appContext=o,C===!0?C="svg":C===!1&&(C=void 0),e(w,d,C),c=!0,m._container=d,d.__vue_app__=m,Sn(w.component)}},onUnmount(d){i.push(d)},unmount(){c&&(We(i,m._instance,16),e(null,m._container),delete m._container.__vue_app__)},provide(d,y){return o.provides[d]=y,m},runWithContext(d){const y=Tt;Tt=m;try{return d()}finally{Tt=y}}};return m}}let Tt=null;const kl=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${Me(t)}Modifiers`]||e[`${yt(t)}Modifiers`];function Cl(e,t,...n){if(e.isUnmounted)return;const s=e.vnode.props||X;let r=n;const o=t.startsWith("update:"),l=o&&kl(s,t.slice(7));l&&(l.trim&&(r=n.map(d=>oe(d)?d.trim():d)),l.number&&(r=n.map(Zn)));let i,c=s[i=kn(t)]||s[i=kn(Me(t))];!c&&o&&(c=s[i=kn(yt(t))]),c&&We(c,e,6,r);const m=s[i+"Once"];if(m){if(!e.emitted)e.emitted={};else if(e.emitted[i])return;e.emitted[i]=!0,We(m,e,6,r)}}const El=new WeakMap;function Rr(e,t,n=!1){const s=n?El:t.emitsCache,r=s.get(e);if(r!==void 0)return r;const o=e.emits;let l={},i=!1;if(!j(e)){const c=m=>{const d=Rr(m,t,!0);d&&(i=!0,ue(l,d))};!n&&t.mixins.length&&t.mixins.forEach(c),e.extends&&c(e.extends),e.mixins&&e.mixins.forEach(c)}return!o&&!i?(q(e)&&s.set(e,null),null):(N(o)?o.forEach(c=>l[c]=null):ue(l,o),q(e)&&s.set(e,l),l)}function yn(e,t){return!e||!hn(t)?!1:(t=t.slice(2).replace(/Once$/,""),W(e,t[0].toLowerCase()+t.slice(1))||W(e,yt(t))||W(e,t))}function Ts(e){const{type:t,vnode:n,proxy:s,withProxy:r,propsOptions:[o],slots:l,attrs:i,emit:c,render:m,renderCache:d,props:y,data:C,setupState:w,ctx:K,inheritAttrs:M}=e,Q=un(e);let G,U;try{if(n.shapeFlag&4){const P=r||s,te=P;G=Ue(m.call(te,P,d,y,w,C,K)),U=i}else{const P=t;G=Ue(P.length>1?P(y,{attrs:i,slots:l,emit:c}):P(y,null)),U=t.props?i:wl(i)}}catch(P){Bt.length=0,vn(P,e,1),G=Ke(pt)}let J=G;if(U&&M!==!1){const P=Object.keys(U),{shapeFlag:te}=J;P.length&&te&7&&(o&&P.some(Gn)&&(U=Ol(U,o)),J=At(J,U,!1,!0))}return n.dirs&&(J=At(J,null,!1,!0),J.dirs=J.dirs?J.dirs.concat(n.dirs):n.dirs),n.transition&&us(J,n.transition),G=J,un(Q),G}const wl=e=>{let t;for(const n in e)(n==="class"||n==="style"||hn(n))&&((t||(t={}))[n]=e[n]);return t},Ol=(e,t)=>{const n={};for(const s in e)(!Gn(s)||!(s.slice(9)in t))&&(n[s]=e[s]);return n};function Tl(e,t,n){const{props:s,children:r,component:o}=e,{props:l,children:i,patchFlag:c}=t,m=o.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return s?Ps(s,l,m):!!l;if(c&8){const d=t.dynamicProps;for(let y=0;y<d.length;y++){const C=d[y];if(Dr(l,s,C)&&!yn(m,C))return!0}}}else return(r||i)&&(!i||!i.$stable)?!0:s===l?!1:s?l?Ps(s,l,m):!0:!!l;return!1}function Ps(e,t,n){const s=Object.keys(t);if(s.length!==Object.keys(e).length)return!0;for(let r=0;r<s.length;r++){const o=s[r];if(Dr(t,e,o)&&!yn(n,o))return!0}return!1}function Dr(e,t,n){const s=e[n],r=t[n];return n==="style"&&q(s)&&q(r)?!es(s,r):s!==r}function Pl({vnode:e,parent:t},n){for(;t;){const s=t.subTree;if(s.suspense&&s.suspense.activeBranch===e&&(s.el=e.el),s===e)(e=t.vnode).el=n,t=t.parent;else break}}const Fr={},jr=()=>Object.create(Fr),$r=e=>Object.getPrototypeOf(e)===Fr;function Al(e,t,n,s=!1){const r={},o=jr();e.propsDefaults=Object.create(null),Hr(e,t,r,o);for(const l in e.propsOptions[0])l in r||(r[l]=void 0);n?e.props=s?r:Ro(r):e.type.props?e.props=r:e.props=o,e.attrs=o}function Ll(e,t,n,s){const{props:r,attrs:o,vnode:{patchFlag:l}}=e,i=z(r),[c]=e.propsOptions;let m=!1;if((s||l>0)&&!(l&16)){if(l&8){const d=e.vnode.dynamicProps;for(let y=0;y<d.length;y++){let C=d[y];if(yn(e.emitsOptions,C))continue;const w=t[C];if(c)if(W(o,C))w!==o[C]&&(o[C]=w,m=!0);else{const K=Me(C);r[K]=zn(c,i,K,w,e,!1)}else w!==o[C]&&(o[C]=w,m=!0)}}}else{Hr(e,t,r,o)&&(m=!0);let d;for(const y in i)(!t||!W(t,y)&&((d=yt(y))===y||!W(t,d)))&&(c?n&&(n[y]!==void 0||n[d]!==void 0)&&(r[y]=zn(c,i,y,void 0,e,!0)):delete r[y]);if(o!==i)for(const y in o)(!t||!W(t,y))&&(delete o[y],m=!0)}m&&Qe(e.attrs,"set","")}function Hr(e,t,n,s){const[r,o]=e.propsOptions;let l=!1,i;if(t)for(let c in t){if(Ft(c))continue;const m=t[c];let d;r&&W(r,d=Me(c))?!o||!o.includes(d)?n[d]=m:(i||(i={}))[d]=m:yn(e.emitsOptions,c)||(!(c in s)||m!==s[c])&&(s[c]=m,l=!0)}if(o){const c=z(n),m=i||X;for(let d=0;d<o.length;d++){const y=o[d];n[y]=zn(r,c,y,m[y],e,!W(m,y))}}return l}function zn(e,t,n,s,r,o){const l=e[n];if(l!=null){const i=W(l,"default");if(i&&s===void 0){const c=l.default;if(l.type!==Function&&!l.skipFactory&&j(c)){const{propsDefaults:m}=r;if(n in m)s=m[n];else{const d=Yt(r);s=m[n]=c.call(null,t),d()}}else s=c;r.ce&&r.ce._setProp(n,s)}l[0]&&(o&&!i?s=!1:l[1]&&(s===""||s===yt(n))&&(s=!0))}return s}const Ml=new WeakMap;function Ur(e,t,n=!1){const s=n?Ml:t.propsCache,r=s.get(e);if(r)return r;const o=e.props,l={},i=[];let c=!1;if(!j(e)){const d=y=>{c=!0;const[C,w]=Ur(y,t,!0);ue(l,C),w&&i.push(...w)};!n&&t.mixins.length&&t.mixins.forEach(d),e.extends&&d(e.extends),e.mixins&&e.mixins.forEach(d)}if(!o&&!c)return q(e)&&s.set(e,Et),Et;if(N(o))for(let d=0;d<o.length;d++){const y=Me(o[d]);As(y)&&(l[y]=X)}else if(o)for(const d in o){const y=Me(d);if(As(y)){const C=o[d],w=l[y]=N(C)||j(C)?{type:C}:ue({},C),K=w.type;let M=!1,Q=!0;if(N(K))for(let G=0;G<K.length;++G){const U=K[G],J=j(U)&&U.name;if(J==="Boolean"){M=!0;break}else J==="String"&&(Q=!1)}else M=j(K)&&K.name==="Boolean";w[0]=M,w[1]=Q,(M||W(w,"default"))&&i.push(y)}}const m=[l,i];return q(e)&&s.set(e,m),m}function As(e){return e[0]!=="$"&&!Ft(e)}const ds=e=>e==="_"||e==="_ctx"||e==="$stable",ps=e=>N(e)?e.map(Ue):[Ue(e)],Il=(e,t,n)=>{if(t._n)return t;const s=qo((...r)=>ps(t(...r)),n);return s._c=!1,s},Vr=(e,t,n)=>{const s=e._ctx;for(const r in e){if(ds(r))continue;const o=e[r];if(j(o))t[r]=Il(r,o,s);else if(o!=null){const l=ps(o);t[r]=()=>l}}},Br=(e,t)=>{const n=ps(t);e.slots.default=()=>n},Kr=(e,t,n)=>{for(const s in t)(n||!ds(s))&&(e[s]=t[s])},Nl=(e,t,n)=>{const s=e.slots=jr();if(e.vnode.shapeFlag&32){const r=t._;r?(Kr(s,t,n),n&&nr(s,"_",r,!0)):Vr(t,s)}else t&&Br(e,t)},Rl=(e,t,n)=>{const{vnode:s,slots:r}=e;let o=!0,l=X;if(s.shapeFlag&32){const i=t._;i?n&&i===1?o=!1:Kr(r,t,n):(o=!t.$stable,Vr(t,r)),l=t}else t&&(Br(e,t),l={default:1});if(o)for(const i in r)!ds(i)&&l[i]==null&&delete r[i]},ye=Hl;function Dl(e){return Fl(e)}function Fl(e,t){const n=_n();n.__VUE__=!0;const{insert:s,remove:r,patchProp:o,createElement:l,createText:i,createComment:c,setText:m,setElementText:d,parentNode:y,nextSibling:C,setScopeId:w=Be,insertStaticContent:K}=e,M=(a,f,_,b=null,x=null,p=null,u=void 0,v=null,h=!!f.dynamicChildren)=>{if(a===f)return;a&&!Rt(a,f)&&(b=Fe(a),ge(a,x,p,!0),a=null),f.patchFlag===-2&&(h=!1,f.dynamicChildren=null);const{type:g,ref:T,shapeFlag:S}=f;switch(g){case xn:Q(a,f,_,b);break;case pt:G(a,f,_,b);break;case rn:a==null&&U(f,_,b,u);break;case Ce:ot(a,f,_,b,x,p,u,v,h);break;default:S&1?te(a,f,_,b,x,p,u,v,h):S&6?ht(a,f,_,b,x,p,u,v,h):(S&64||S&128)&&g.process(a,f,_,b,x,p,u,v,h,qe)}T!=null&&x?Ht(T,a&&a.ref,p,f||a,!f):T==null&&a&&a.ref!=null&&Ht(a.ref,null,p,a,!0)},Q=(a,f,_,b)=>{if(a==null)s(f.el=i(f.children),_,b);else{const x=f.el=a.el;f.children!==a.children&&m(x,f.children)}},G=(a,f,_,b)=>{a==null?s(f.el=c(f.children||""),_,b):f.el=a.el},U=(a,f,_,b)=>{[a.el,a.anchor]=K(a.children,f,_,b,a.el,a.anchor)},J=({el:a,anchor:f},_,b)=>{let x;for(;a&&a!==f;)x=C(a),s(a,_,b),a=x;s(f,_,b)},P=({el:a,anchor:f})=>{let _;for(;a&&a!==f;)_=C(a),r(a),a=_;r(f)},te=(a,f,_,b,x,p,u,v,h)=>{if(f.type==="svg"?u="svg":f.type==="math"&&(u="mathml"),a==null)Re(f,_,b,x,p,u,v,h);else{const g=a.el&&a.el._isVueCE?a.el:null;try{g&&g._beginPatch(),we(a,f,x,p,u,v,h)}finally{g&&g._endPatch()}}},Re=(a,f,_,b,x,p,u,v)=>{let h,g;const{props:T,shapeFlag:S,transition:E,dirs:A}=a;if(h=a.el=l(a.type,p,T&&T.is,T),S&8?d(h,a.children):S&16&&ce(a.children,h,null,b,x,Ln(a,p),u,v),A&&gt(a,null,b,"created"),O(h,a,a.scopeId,u,b),T){for(const R in T)R!=="value"&&!Ft(R)&&o(h,R,null,T[R],p,b);"value"in T&&o(h,"value",null,T.value,p),(g=T.onVnodeBeforeMount)&&je(g,b,a)}A&&gt(a,null,b,"beforeMount");const H=jl(x,E);H&&E.beforeEnter(h),s(h,f,_),((g=T&&T.onVnodeMounted)||H||A)&&ye(()=>{g&&je(g,b,a),H&&E.enter(h),A&&gt(a,null,b,"mounted")},x)},O=(a,f,_,b,x)=>{if(_&&w(a,_),b)for(let p=0;p<b.length;p++)w(a,b[p]);if(x){let p=x.subTree;if(f===p||qr(p.type)&&(p.ssContent===f||p.ssFallback===f)){const u=x.vnode;O(a,u,u.scopeId,u.slotScopeIds,x.parent)}}},ce=(a,f,_,b,x,p,u,v,h=0)=>{for(let g=h;g<a.length;g++){const T=a[g]=v?Ze(a[g]):Ue(a[g]);M(null,T,f,_,b,x,p,u,v)}},we=(a,f,_,b,x,p,u)=>{const v=f.el=a.el;let{patchFlag:h,dynamicChildren:g,dirs:T}=f;h|=a.patchFlag&16;const S=a.props||X,E=f.props||X;let A;if(_&&_t(_,!1),(A=E.onVnodeBeforeUpdate)&&je(A,_,f,a),T&&gt(f,a,_,"beforeUpdate"),_&&_t(_,!0),(S.innerHTML&&E.innerHTML==null||S.textContent&&E.textContent==null)&&d(v,""),g?De(a.dynamicChildren,g,v,_,b,Ln(f,x),p):u||V(a,f,v,null,_,b,Ln(f,x),p,!1),h>0){if(h&16)Je(v,S,E,_,x);else if(h&2&&S.class!==E.class&&o(v,"class",null,E.class,x),h&4&&o(v,"style",S.style,E.style,x),h&8){const H=f.dynamicProps;for(let R=0;R<H.length;R++){const $=H[R],B=S[$],se=E[$];(se!==B||$==="value")&&o(v,$,B,se,x,_)}}h&1&&a.children!==f.children&&d(v,f.children)}else!u&&g==null&&Je(v,S,E,_,x);((A=E.onVnodeUpdated)||T)&&ye(()=>{A&&je(A,_,f,a),T&&gt(f,a,_,"updated")},b)},De=(a,f,_,b,x,p,u)=>{for(let v=0;v<f.length;v++){const h=a[v],g=f[v],T=h.el&&(h.type===Ce||!Rt(h,g)||h.shapeFlag&198)?y(h.el):_;M(h,g,T,null,b,x,p,u,!0)}},Je=(a,f,_,b,x)=>{if(f!==_){if(f!==X)for(const p in f)!Ft(p)&&!(p in _)&&o(a,p,f[p],null,x,b);for(const p in _){if(Ft(p))continue;const u=_[p],v=f[p];u!==v&&p!=="value"&&o(a,p,v,u,x,b)}"value"in _&&o(a,"value",f.value,_.value,x)}},ot=(a,f,_,b,x,p,u,v,h)=>{const g=f.el=a?a.el:i(""),T=f.anchor=a?a.anchor:i("");let{patchFlag:S,dynamicChildren:E,slotScopeIds:A}=f;A&&(v=v?v.concat(A):A),a==null?(s(g,_,b),s(T,_,b),ce(f.children||[],_,T,x,p,u,v,h)):S>0&&S&64&&E&&a.dynamicChildren&&a.dynamicChildren.length===E.length?(De(a.dynamicChildren,E,_,x,p,u,v),(f.key!=null||x&&f===x.subTree)&&zr(a,f,!0)):V(a,f,_,T,x,p,u,v,h)},ht=(a,f,_,b,x,p,u,v,h)=>{f.slotScopeIds=v,a==null?f.shapeFlag&512?x.ctx.activate(f,_,b,u,h):lt(f,_,b,x,p,u,h):Zt(a,f,h)},lt=(a,f,_,b,x,p,u)=>{const v=a.component=Gl(a,b,x);if(Pr(a)&&(v.ctx.renderer=qe),Yl(v,!1,u),v.asyncDep){if(x&&x.registerDep(v,le,u),!a.el){const h=v.subTree=Ke(pt);G(null,h,f,_),a.placeholder=h.el}}else le(v,a,f,_,x,p,u)},Zt=(a,f,_)=>{const b=f.component=a.component;if(Tl(a,f,_))if(b.asyncDep&&!b.asyncResolved){L(b,f,_);return}else b.next=f,b.update();else f.el=a.el,b.vnode=f},le=(a,f,_,b,x,p,u)=>{const v=()=>{if(a.isMounted){let{next:S,bu:E,u:A,parent:H,vnode:R}=a;{const ae=Wr(a);if(ae){S&&(S.el=R.el,L(a,S,u)),ae.asyncDep.then(()=>{ye(()=>{a.isUnmounted||g()},x)});return}}let $=S,B;_t(a,!1),S?(S.el=R.el,L(a,S,u)):S=R,E&&nn(E),(B=S.props&&S.props.onVnodeBeforeUpdate)&&je(B,H,S,R),_t(a,!0);const se=Ts(a),re=a.subTree;a.subTree=se,M(re,se,y(re.el),Fe(re),a,x,p),S.el=se.el,$===null&&Pl(a,se.el),A&&ye(A,x),(B=S.props&&S.props.onVnodeUpdated)&&ye(()=>je(B,H,S,R),x)}else{let S;const{el:E,props:A}=f,{bm:H,m:R,parent:$,root:B,type:se}=a,re=Ut(f);_t(a,!1),H&&nn(H),!re&&(S=A&&A.onVnodeBeforeMount)&&je(S,$,f),_t(a,!0);{B.ce&&B.ce._hasShadowRoot()&&B.ce._injectChildStyle(se,a.parent?a.parent.type:void 0);const ae=a.subTree=Ts(a);M(null,ae,_,b,a,x,p),f.el=ae.el}if(R&&ye(R,x),!re&&(S=A&&A.onVnodeMounted)){const ae=f;ye(()=>je(S,$,ae),x)}(f.shapeFlag&256||$&&Ut($.vnode)&&$.vnode.shapeFlag&256)&&a.a&&ye(a.a,x),a.isMounted=!0,f=_=b=null}};a.scope.on();const h=a.effect=new lr(v);a.scope.off();const g=a.update=h.run.bind(h),T=a.job=h.runIfDirty.bind(h);T.i=a,T.id=a.uid,h.scheduler=()=>cs(T),_t(a,!0),g()},L=(a,f,_)=>{f.component=a;const b=a.vnode.props;a.vnode=f,a.next=null,Ll(a,f.props,b,_),Rl(a,f.children,_),tt(),xs(a),nt()},V=(a,f,_,b,x,p,u,v,h=!1)=>{const g=a&&a.children,T=a?a.shapeFlag:0,S=f.children,{patchFlag:E,shapeFlag:A}=f;if(E>0){if(E&128){ne(g,S,_,b,x,p,u,v,h);return}else if(E&256){Se(g,S,_,b,x,p,u,v,h);return}}A&8?(T&16&&Le(g,x,p),S!==g&&d(_,S)):T&16?A&16?ne(g,S,_,b,x,p,u,v,h):Le(g,x,p,!0):(T&8&&d(_,""),A&16&&ce(S,_,b,x,p,u,v,h))},Se=(a,f,_,b,x,p,u,v,h)=>{a=a||Et,f=f||Et;const g=a.length,T=f.length,S=Math.min(g,T);let E;for(E=0;E<S;E++){const A=f[E]=h?Ze(f[E]):Ue(f[E]);M(a[E],A,_,null,x,p,u,v,h)}g>T?Le(a,x,p,!0,!1,S):ce(f,_,b,x,p,u,v,h,S)},ne=(a,f,_,b,x,p,u,v,h)=>{let g=0;const T=f.length;let S=a.length-1,E=T-1;for(;g<=S&&g<=E;){const A=a[g],H=f[g]=h?Ze(f[g]):Ue(f[g]);if(Rt(A,H))M(A,H,_,null,x,p,u,v,h);else break;g++}for(;g<=S&&g<=E;){const A=a[S],H=f[E]=h?Ze(f[E]):Ue(f[E]);if(Rt(A,H))M(A,H,_,null,x,p,u,v,h);else break;S--,E--}if(g>S){if(g<=E){const A=E+1,H=A<T?f[A].el:b;for(;g<=E;)M(null,f[g]=h?Ze(f[g]):Ue(f[g]),_,H,x,p,u,v,h),g++}}else if(g>E)for(;g<=S;)ge(a[g],x,p,!0),g++;else{const A=g,H=g,R=new Map;for(g=H;g<=E;g++){const fe=f[g]=h?Ze(f[g]):Ue(f[g]);fe.key!=null&&R.set(fe.key,g)}let $,B=0;const se=E-H+1;let re=!1,ae=0;const it=new Array(se);for(g=0;g<se;g++)it[g]=0;for(g=A;g<=S;g++){const fe=a[g];if(B>=se){ge(fe,x,p,!0);continue}let de;if(fe.key!=null)de=R.get(fe.key);else for($=H;$<=E;$++)if(it[$-H]===0&&Rt(fe,f[$])){de=$;break}de===void 0?ge(fe,x,p,!0):(it[de-H]=g+1,de>=ae?ae=de:re=!0,M(fe,f[de],_,null,x,p,u,v,h),B++)}const Mt=re?$l(it):Et;for($=Mt.length-1,g=se-1;g>=0;g--){const fe=H+g,de=f[fe],It=f[fe+1],_s=fe+1<T?It.el||Jr(It):b;it[g]===0?M(null,de,_,_s,x,p,u,v,h):re&&($<0||g!==Mt[$]?ie(de,_,_s,2):$--)}}},ie=(a,f,_,b,x=null)=>{const{el:p,type:u,transition:v,children:h,shapeFlag:g}=a;if(g&6){ie(a.component.subTree,f,_,b);return}if(g&128){a.suspense.move(f,_,b);return}if(g&64){u.move(a,f,_,qe);return}if(u===Ce){s(p,f,_);for(let S=0;S<h.length;S++)ie(h[S],f,_,b);s(a.anchor,f,_);return}if(u===rn){J(a,f,_);return}if(b!==2&&g&1&&v)if(b===0)v.beforeEnter(p),s(p,f,_),ye(()=>v.enter(p),x);else{const{leave:S,delayLeave:E,afterLeave:A}=v,H=()=>{a.ctx.isUnmounted?r(p):s(p,f,_)},R=()=>{p._isLeaving&&p[tl](!0),S(p,()=>{H(),A&&A()})};E?E(p,H,R):R()}else s(p,f,_)},ge=(a,f,_,b=!1,x=!1)=>{const{type:p,props:u,ref:v,children:h,dynamicChildren:g,shapeFlag:T,patchFlag:S,dirs:E,cacheIndex:A}=a;if(S===-2&&(x=!1),v!=null&&(tt(),Ht(v,null,_,a,!0),nt()),A!=null&&(f.renderCache[A]=void 0),T&256){f.ctx.deactivate(a);return}const H=T&1&&E,R=!Ut(a);let $;if(R&&($=u&&u.onVnodeBeforeUnmount)&&je($,f,a),T&6)be(a.component,_,b);else{if(T&128){a.suspense.unmount(_,b);return}H&&gt(a,null,f,"beforeUnmount"),T&64?a.type.remove(a,f,_,qe,b):g&&!g.hasOnce&&(p!==Ce||S>0&&S&64)?Le(g,f,_,!1,!0):(p===Ce&&S&384||!x&&T&16)&&Le(h,f,_),b&&Oe(a)}(R&&($=u&&u.onVnodeUnmounted)||H)&&ye(()=>{$&&je($,f,a),H&&gt(a,null,f,"unmounted")},_)},Oe=a=>{const{type:f,el:_,anchor:b,transition:x}=a;if(f===Ce){ke(_,b);return}if(f===rn){P(a);return}const p=()=>{r(_),x&&!x.persisted&&x.afterLeave&&x.afterLeave()};if(a.shapeFlag&1&&x&&!x.persisted){const{leave:u,delayLeave:v}=x,h=()=>u(_,p);v?v(a.el,p,h):h()}else p()},ke=(a,f)=>{let _;for(;a!==f;)_=C(a),r(a),a=_;r(f)},be=(a,f,_)=>{const{bum:b,scope:x,job:p,subTree:u,um:v,m:h,a:g}=a;Ls(h),Ls(g),b&&nn(b),x.stop(),p&&(p.flags|=8,ge(u,a,f,_)),v&&ye(v,f),ye(()=>{a.isUnmounted=!0},f)},Le=(a,f,_,b=!1,x=!1,p=0)=>{for(let u=p;u<a.length;u++)ge(a[u],f,_,b,x)},Fe=a=>{if(a.shapeFlag&6)return Fe(a.component.subTree);if(a.shapeFlag&128)return a.suspense.next();const f=C(a.anchor||a.el),_=f&&f[Qo];return _?C(_):f};let xt=!1;const Lt=(a,f,_)=>{let b;a==null?f._vnode&&(ge(f._vnode,null,null,!0),b=f._vnode.component):M(f._vnode||null,a,f,null,null,null,_),f._vnode=a,xt||(xt=!0,xs(b),kr(),xt=!1)},qe={p:M,um:ge,m:ie,r:Oe,mt:lt,mc:ce,pc:V,pbc:De,n:Fe,o:e};return{render:Lt,hydrate:void 0,createApp:Sl(Lt)}}function Ln({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function _t({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function jl(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function zr(e,t,n=!1){const s=e.children,r=t.children;if(N(s)&&N(r))for(let o=0;o<s.length;o++){const l=s[o];let i=r[o];i.shapeFlag&1&&!i.dynamicChildren&&((i.patchFlag<=0||i.patchFlag===32)&&(i=r[o]=Ze(r[o]),i.el=l.el),!n&&i.patchFlag!==-2&&zr(l,i)),i.type===xn&&(i.patchFlag===-1&&(i=r[o]=Ze(i)),i.el=l.el),i.type===pt&&!i.el&&(i.el=l.el)}}function $l(e){const t=e.slice(),n=[0];let s,r,o,l,i;const c=e.length;for(s=0;s<c;s++){const m=e[s];if(m!==0){if(r=n[n.length-1],e[r]<m){t[s]=r,n.push(s);continue}for(o=0,l=n.length-1;o<l;)i=o+l>>1,e[n[i]]<m?o=i+1:l=i;m<e[n[o]]&&(o>0&&(t[s]=n[o-1]),n[o]=s)}}for(o=n.length,l=n[o-1];o-- >0;)n[o]=l,l=t[l];return n}function Wr(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Wr(t)}function Ls(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Jr(e){if(e.placeholder)return e.placeholder;const t=e.component;return t?Jr(t.subTree):null}const qr=e=>e.__isSuspense;function Hl(e,t){t&&t.pendingBranch?N(e)?t.effects.push(...e):t.effects.push(e):Jo(e)}const Ce=Symbol.for("v-fgt"),xn=Symbol.for("v-txt"),pt=Symbol.for("v-cmt"),rn=Symbol.for("v-stc"),Bt=[];let Ee=null;function D(e=!1){Bt.push(Ee=e?null:[])}function Ul(){Bt.pop(),Ee=Bt[Bt.length-1]||null}let Jt=1;function Ms(e,t=!1){Jt+=e,e<0&&Ee&&t&&(Ee.hasOnce=!0)}function Gr(e){return e.dynamicChildren=Jt>0?Ee||Et:null,Ul(),Jt>0&&Ee&&Ee.push(e),e}function F(e,t,n,s,r,o){return Gr(k(e,t,n,s,r,o,!0))}function Vl(e,t,n,s,r){return Gr(Ke(e,t,n,s,r,!0))}function Xr(e){return e?e.__v_isVNode===!0:!1}function Rt(e,t){return e.type===t.type&&e.key===t.key}const Yr=({key:e})=>e??null,on=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?oe(e)||he(e)||j(e)?{i:Pe,r:e,k:t,f:!!n}:e:null);function k(e,t=null,n=null,s=0,r=null,o=e===Ce?0:1,l=!1,i=!1){const c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Yr(t),ref:t&&on(t),scopeId:Er,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:o,patchFlag:s,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Pe};return i?(hs(c,n),o&128&&e.normalize(c)):n&&(c.shapeFlag|=oe(n)?8:16),Jt>0&&!l&&Ee&&(c.patchFlag>0||o&6)&&c.patchFlag!==32&&Ee.push(c),c}const Ke=Bl;function Bl(e,t=null,n=null,s=0,r=null,o=!1){if((!e||e===hl)&&(e=pt),Xr(e)){const i=At(e,t,!0);return n&&hs(i,n),Jt>0&&!o&&Ee&&(i.shapeFlag&6?Ee[Ee.indexOf(e)]=i:Ee.push(i)),i.patchFlag=-2,i}if(ti(e)&&(e=e.__vccOpts),t){t=Kl(t);let{class:i,style:c}=t;i&&!oe(i)&&(t.class=dt(i)),q(c)&&(as(c)&&!N(c)&&(c=ue({},c)),t.style=Qn(c))}const l=oe(e)?1:qr(e)?128:el(e)?64:q(e)?4:j(e)?2:0;return k(e,t,n,s,r,l,o,!0)}function Kl(e){return e?as(e)||$r(e)?ue({},e):e:null}function At(e,t,n=!1,s=!1){const{props:r,ref:o,patchFlag:l,children:i,transition:c}=e,m=t?Wl(r||{},t):r,d={__v_isVNode:!0,__v_skip:!0,type:e.type,props:m,key:m&&Yr(m),ref:t&&t.ref?n&&o?N(o)?o.concat(on(t)):[o,on(t)]:on(t):o,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:i,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==Ce?l===-1?16:l|16:l,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&At(e.ssContent),ssFallback:e.ssFallback&&At(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return c&&s&&us(d,c.clone(d)),d}function Xe(e=" ",t=0){return Ke(xn,null,e,t)}function zl(e,t){const n=Ke(rn,null,e);return n.staticCount=t,n}function ee(e="",t=!1){return t?(D(),Vl(pt,null,e)):Ke(pt,null,e)}function Ue(e){return e==null||typeof e=="boolean"?Ke(pt):N(e)?Ke(Ce,null,e.slice()):Xr(e)?Ze(e):Ke(xn,null,String(e))}function Ze(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:At(e)}function hs(e,t){let n=0;const{shapeFlag:s}=e;if(t==null)t=null;else if(N(t))n=16;else if(typeof t=="object")if(s&65){const r=t.default;r&&(r._c&&(r._d=!1),hs(e,r()),r._c&&(r._d=!0));return}else{n=32;const r=t._;!r&&!$r(t)?t._ctx=Pe:r===3&&Pe&&(Pe.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else j(t)?(t={default:t,_ctx:Pe},n=32):(t=String(t),s&64?(n=16,t=[Xe(t)]):n=8);e.children=t,e.shapeFlag|=n}function Wl(...e){const t={};for(let n=0;n<e.length;n++){const s=e[n];for(const r in s)if(r==="class")t.class!==s.class&&(t.class=dt([t.class,s.class]));else if(r==="style")t.style=Qn([t.style,s.style]);else if(hn(r)){const o=t[r],l=s[r];l&&o!==l&&!(N(o)&&o.includes(l))&&(t[r]=o?[].concat(o,l):l)}else r!==""&&(t[r]=s[r])}return t}function je(e,t,n,s=null){We(e,t,7,[n,s])}const Jl=Nr();let ql=0;function Gl(e,t,n){const s=e.type,r=(t?t.appContext:e.appContext)||Jl,o={uid:ql++,vnode:e,type:s,parent:t,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new go(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(r.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Ur(s,r),emitsOptions:Rr(s,r),emit:null,emitted:null,propsDefaults:X,inheritAttrs:s.inheritAttrs,ctx:X,data:X,props:X,attrs:X,slots:X,refs:X,setupState:X,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=t?t.root:o,o.emit=Cl.bind(null,o),e.ce&&e.ce(o),o}let ve=null;const Xl=()=>ve||Pe;let pn,Wn;{const e=_n(),t=(n,s)=>{let r;return(r=e[n])||(r=e[n]=[]),r.push(s),o=>{r.length>1?r.forEach(l=>l(o)):r[0](o)}};pn=t("__VUE_INSTANCE_SETTERS__",n=>ve=n),Wn=t("__VUE_SSR_SETTERS__",n=>qt=n)}const Yt=e=>{const t=ve;return pn(e),e.scope.on(),()=>{e.scope.off(),pn(t)}},Is=()=>{ve&&ve.scope.off(),pn(null)};function Zr(e){return e.vnode.shapeFlag&4}let qt=!1;function Yl(e,t=!1,n=!1){t&&Wn(t);const{props:s,children:r}=e.vnode,o=Zr(e);Al(e,s,o,t),Nl(e,r,n||t);const l=o?Zl(e,t):void 0;return t&&Wn(!1),l}function Zl(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,gl);const{setup:s}=n;if(s){tt();const r=e.setupContext=s.length>1?ei(e):null,o=Yt(e),l=Xt(s,e,0,[e.props,r]),i=Zs(l);if(nt(),o(),(i||e.sp)&&!Ut(e)&&Tr(e),i){if(l.then(Is,Is),t)return l.then(c=>{Ns(e,c)}).catch(c=>{vn(c,e,0)});e.asyncDep=l}else Ns(e,l)}else Qr(e)}function Ns(e,t,n){j(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:q(t)&&(e.setupState=yr(t)),Qr(e)}function Qr(e,t,n){const s=e.type;e.render||(e.render=s.render||Be);{const r=Yt(e);tt();try{_l(e)}finally{nt(),r()}}}const Ql={get(e,t){return pe(e,"get",""),e[t]}};function ei(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,Ql),slots:e.slots,emit:e.emit,expose:t}}function Sn(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(yr(Do(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Vt)return Vt[n](e)},has(t,n){return n in t||n in Vt}})):e.proxy}function ti(e){return j(e)&&"__vccOpts"in e}const ut=(e,t)=>Uo(e,t,qt),ni="3.5.30";/**
* @vue/runtime-dom v3.5.30
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Jn;const Rs=typeof window<"u"&&window.trustedTypes;if(Rs)try{Jn=Rs.createPolicy("vue",{createHTML:e=>e})}catch{}const eo=Jn?e=>Jn.createHTML(e):e=>e,si="http://www.w3.org/2000/svg",ri="http://www.w3.org/1998/Math/MathML",Ye=typeof document<"u"?document:null,Ds=Ye&&Ye.createElement("template"),oi={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,s)=>{const r=t==="svg"?Ye.createElementNS(si,e):t==="mathml"?Ye.createElementNS(ri,e):n?Ye.createElement(e,{is:n}):Ye.createElement(e);return e==="select"&&s&&s.multiple!=null&&r.setAttribute("multiple",s.multiple),r},createText:e=>Ye.createTextNode(e),createComment:e=>Ye.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Ye.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,s,r,o){const l=n?n.previousSibling:t.lastChild;if(r&&(r===o||r.nextSibling))for(;t.insertBefore(r.cloneNode(!0),n),!(r===o||!(r=r.nextSibling)););else{Ds.innerHTML=eo(s==="svg"?`<svg>${e}</svg>`:s==="mathml"?`<math>${e}</math>`:e);const i=Ds.content;if(s==="svg"||s==="mathml"){const c=i.firstChild;for(;c.firstChild;)i.appendChild(c.firstChild);i.removeChild(c)}t.insertBefore(i,n)}return[l?l.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},li=Symbol("_vtc");function ii(e,t,n){const s=e[li];s&&(t=(t?[t,...s]:[...s]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const Fs=Symbol("_vod"),ai=Symbol("_vsh"),ci=Symbol(""),ui=/(?:^|;)\s*display\s*:/;function fi(e,t,n){const s=e.style,r=oe(n);let o=!1;if(n&&!r){if(t)if(oe(t))for(const l of t.split(";")){const i=l.slice(0,l.indexOf(":")).trim();n[i]==null&&ln(s,i,"")}else for(const l in t)n[l]==null&&ln(s,l,"");for(const l in n)l==="display"&&(o=!0),ln(s,l,n[l])}else if(r){if(t!==n){const l=s[ci];l&&(n+=";"+l),s.cssText=n,o=ui.test(n)}}else t&&e.removeAttribute("style");Fs in e&&(e[Fs]=o?s.display:"",e[ai]&&(s.display="none"))}const js=/\s*!important$/;function ln(e,t,n){if(N(n))n.forEach(s=>ln(e,t,s));else if(n==null&&(n=""),t.startsWith("--"))e.setProperty(t,n);else{const s=di(e,t);js.test(n)?e.setProperty(yt(s),n.replace(js,""),"important"):e[s]=n}}const $s=["Webkit","Moz","ms"],Mn={};function di(e,t){const n=Mn[t];if(n)return n;let s=Me(t);if(s!=="filter"&&s in e)return Mn[t]=s;s=tr(s);for(let r=0;r<$s.length;r++){const o=$s[r]+s;if(o in e)return Mn[t]=o}return t}const Hs="http://www.w3.org/1999/xlink";function Us(e,t,n,s,r,o=po(t)){s&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(Hs,t.slice(6,t.length)):e.setAttributeNS(Hs,t,n):n==null||o&&!sr(n)?e.removeAttribute(t):e.setAttribute(t,o?"":ze(n)?String(n):n)}function Vs(e,t,n,s,r){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?eo(n):n);return}const o=e.tagName;if(t==="value"&&o!=="PROGRESS"&&!o.includes("-")){const i=o==="OPTION"?e.getAttribute("value")||"":e.value,c=n==null?e.type==="checkbox"?"on":"":String(n);(i!==c||!("_value"in e))&&(e.value=c),n==null&&e.removeAttribute(t),e._value=n;return}let l=!1;if(n===""||n==null){const i=typeof e[t];i==="boolean"?n=sr(n):n==null&&i==="string"?(n="",l=!0):i==="number"&&(n=0,l=!0)}try{e[t]=n}catch{}l&&e.removeAttribute(r||t)}function Ct(e,t,n,s){e.addEventListener(t,n,s)}function pi(e,t,n,s){e.removeEventListener(t,n,s)}const Bs=Symbol("_vei");function hi(e,t,n,s,r=null){const o=e[Bs]||(e[Bs]={}),l=o[t];if(s&&l)l.value=s;else{const[i,c]=gi(t);if(s){const m=o[t]=vi(s,r);Ct(e,i,m,c)}else l&&(pi(e,i,l,c),o[t]=void 0)}}const Ks=/(?:Once|Passive|Capture)$/;function gi(e){let t;if(Ks.test(e)){t={};let s;for(;s=e.match(Ks);)e=e.slice(0,e.length-s[0].length),t[s[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):yt(e.slice(2)),t]}let In=0;const _i=Promise.resolve(),mi=()=>In||(_i.then(()=>In=0),In=Date.now());function vi(e,t){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;We(bi(s,n.value),t,5,[s])};return n.value=e,n.attached=mi(),n}function bi(e,t){if(N(t)){const n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},t.map(s=>r=>!r._stopped&&s&&s(r))}else return t}const zs=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,yi=(e,t,n,s,r,o)=>{const l=r==="svg";t==="class"?ii(e,s,l):t==="style"?fi(e,n,s):hn(t)?Gn(t)||hi(e,t,n,s,o):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):xi(e,t,s,l))?(Vs(e,t,s),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Us(e,t,s,l,o,t!=="value")):e._isVueCE&&(Si(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!oe(s)))?Vs(e,Me(t),s,o,t):(t==="true-value"?e._trueValue=s:t==="false-value"&&(e._falseValue=s),Us(e,t,s,l))};function xi(e,t,n,s){if(s)return!!(t==="innerHTML"||t==="textContent"||t in e&&zs(t)&&j(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const r=e.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return zs(t)&&oe(n)?!1:t in e}function Si(e,t){const n=e._def.props;if(!n)return!1;const s=Me(t);return Array.isArray(n)?n.some(r=>Me(r)===s):Object.keys(n).some(r=>Me(r)===s)}const Ws=e=>{const t=e.props["onUpdate:modelValue"]||!1;return N(t)?n=>nn(t,n):t};function ki(e){e.target.composing=!0}function Js(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const Nn=Symbol("_assign");function qs(e,t,n){return t&&(e=e.trim()),n&&(e=Zn(e)),e}const ct={created(e,{modifiers:{lazy:t,trim:n,number:s}},r){e[Nn]=Ws(r);const o=s||r.props&&r.props.type==="number";Ct(e,t?"change":"input",l=>{l.target.composing||e[Nn](qs(e.value,n,o))}),(n||o)&&Ct(e,"change",()=>{e.value=qs(e.value,n,o)}),t||(Ct(e,"compositionstart",ki),Ct(e,"compositionend",Js),Ct(e,"change",Js))},mounted(e,{value:t}){e.value=t??""},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:s,trim:r,number:o}},l){if(e[Nn]=Ws(l),e.composing)return;const i=(o||e.type==="number")&&!/^0\d/.test(e.value)?Zn(e.value):e.value,c=t??"";i!==c&&(document.activeElement===e&&e.type!=="range"&&(s&&t===n||r&&e.value.trim()===c)||(e.value=c))}},Ci=["ctrl","shift","alt","meta"],Ei={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>Ci.some(n=>e[`${n}Key`]&&!t.includes(n))},Rn=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),s=t.join(".");return n[s]||(n[s]=(r,...o)=>{for(let l=0;l<t.length;l++){const i=Ei[t[l]];if(i&&i(r,t))return}return e(r,...o)})},wi=ue({patchProp:yi},oi);let Gs;function Oi(){return Gs||(Gs=Dl(wi))}const Ti=(...e)=>{const t=Oi().createApp(...e),{mount:n}=t;return t.mount=s=>{const r=Ai(s);if(!r)return;const o=t._component;!j(o)&&!o.render&&!o.template&&(o.template=r.innerHTML),r.nodeType===1&&(r.textContent="");const l=n(r,!1,Pi(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),l},t};function Pi(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Ai(e){return oe(e)?document.querySelector(e):e}const to="127.0.0.1",no=80;async function Li(e,t={}){const n=t.host??to,s=t.port??no,r=`http://${n}:${s}/api/session/python/execute`,o=new AbortController,l=setTimeout(()=>o.abort(),t.timeout??3e4);try{const i=await fetch(r,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({script:e}),signal:o.signal});return i.ok?await i.json():{status:{code:i.status,message:`HTTP ${i.status} ${i.statusText}`},d3Log:"",pythonLog:null,returnValue:null}}catch(i){return{status:{code:-1,message:i instanceof DOMException&&i.name==="AbortError"?"Request timed out":i instanceof Error?i.message:String(i)},d3Log:"",pythonLog:null,returnValue:null}}finally{clearTimeout(l)}}function Mi(e){if(e===null||e==="None")return null;let t=e;return t.startsWith('"')&&t.endsWith('"')&&(t=t.slice(1,-1),t=t.replace(/\\"/g,'"')),t=t.replace(/\\n/g,`
`),t}function Ii(e){const t=Mi(e);if(t===null)return null;try{return JSON.parse(t)}catch{return t}}function Ni(){if(typeof window>"u")return`${to}:${no}`;const e=new URLSearchParams(window.location.search),t=e.get("director");if(t)return t.includes(":")?t:`${t}:${e.get("port")||"80"}`;const n=window.location.host||"localhost";return n.includes(":")?n:`${n}:80`}function Ri(){const e=Z(Ni()),t=Z(!1);function n(){const l=e.value.split(":");return{host:l[0]||"127.0.0.1",port:parseInt(l[1]||"80",10)}}async function s(l){const{host:i,port:c}=n();return Li(l,{host:i,port:c})}async function r(l){const i=await s(l);return i.status.code!==0?null:Ii(i.returnValue)}async function o(){try{const l=await s("return 'connected'");return t.value=l.status.code===0,t.value}catch{return t.value=!1,!1}}return fs(()=>o()),{endpoint:e,connected:t,execute:s,executeAndParse:r,testConnection:o}}const Di=`import json

def get_tracks():
    import d3 as _d3
    try:
        all_tracks = resourceManager.allResources(_d3.Track)
    except BaseException as e:
        return json.dumps({'ok': False, 'error': 'allResources failed: ' + str(e), 'tracks': [], 'current': ''})
    current_path = ''
    try:
        ct = guisystem.track
        if ct is not None:
            current_path = str(ct.path)
    except BaseException:
        pass
    tracks = []
    for i in range(len(all_tracks)):
        try:
            t = all_tracks[i]
            path = ''
            name = ''
            try:
                path = str(t.path)
            except BaseException:
                pass
            try:
                name = str(t.description) or path
            except BaseException:
                name = path
            if path:
                tracks.append({'path': path, 'name': name})
        except BaseException:
            pass
    return json.dumps({'ok': True, 'tracks': tracks, 'current': current_path})


def get_cues(track_path=''):
    try:
        if track_path:
            import d3 as _d3
            track = resourceManager.load(track_path, _d3.Track)
        else:
            track = guisystem.track
        if track is None:
            return json.dumps({'ok': False, 'error': 'No track loaded', 'cues': []})

        cue_beats = track.cueBeats()
        cues = []

        for bi in range(len(cue_beats)):
            try:
                beat = float(cue_beats[bi])
                cue = track.cueAtBeat(beat)

                label = ''
                try:
                    raw = track.noteAtBeat(beat)
                    if raw is not None:
                        label = str(raw)
                except:
                    pass

                time_secs = 0.0
                try:
                    time_secs = float(track.beatToTime(beat))
                except:
                    time_secs = beat

                if not cue.hasTags():
                    continue

                tags = cue.getTags()
                for ti in range(len(tags)):
                    try:
                        tag = tags[ti]
                        if int(tag.type) != 1:
                            continue
                        tag_text = str(tag.text).strip()
                        parts = tag_text.split('.')
                        if len(parts) < 2:
                            continue
                        while len(parts) < 3:
                            parts.append('0')
                        xx = int(parts[0]) if parts[0].isdigit() else 0
                        yy = int(parts[1]) if parts[1].isdigit() else 0
                        zz = int(parts[2]) if parts[2].isdigit() else 0
                        cues.append({
                            'beat': beat,
                            'time': time_secs,
                            'tag': tag_text,
                            'xx': xx,
                            'yy': yy,
                            'zz': zz,
                            'label': label,
                        })
                    except:
                        pass
            except:
                pass

        return json.dumps({'ok': True, 'cues': cues})
    except:
        return json.dumps({'ok': False, 'error': 'Failed to read cues', 'cues': []})
`,Fi=`import json

def query_eos_cues(params_json):
    import socket as _socket
    import struct
    import select as _select

    SLIP_END = b'\\xc0'
    SLIP_ESC = b'\\xdb'

    def osc_pad4(b):
        r = len(b) % 4
        return b if r == 0 else b + b'\\x00' * (4 - r)

    def make_osc_no_args(addr):
        return osc_pad4(addr.encode('utf-8') + b'\\x00') + b',\\x00\\x00\\x00'

    def make_osc_int(addr, val):
        a = osc_pad4(addr.encode('utf-8') + b'\\x00')
        t = b',i\\x00\\x00'
        v = struct.pack('>i', val)
        return a + t + v

    def slip_wrap(data):
        data = data.replace(SLIP_ESC, SLIP_ESC + b'\\xdd')
        data = data.replace(SLIP_END, SLIP_ESC + b'\\xdc')
        return SLIP_END + data + SLIP_END

    def slip_unwrap(buf):
        packets = []
        for part in buf.split(SLIP_END):
            if not part:
                continue
            part = part.replace(SLIP_ESC + b'\\xdc', SLIP_END)
            part = part.replace(SLIP_ESC + b'\\xdd', SLIP_ESC)
            packets.append(part)
        return packets

    def osc_addr(data):
        try:
            return data[:data.index(b'\\x00')].decode('utf-8', errors='replace')
        except BaseException:
            return ''

    def osc_first_num(data):
        try:
            null1 = data.index(b'\\x00')
            addr_end = ((null1 + 4) // 4) * 4
            null2 = data.index(b'\\x00', addr_end)
            tag_end = ((null2 + 4) // 4) * 4
            tags = data[addr_end + 1:null2].decode('ascii', errors='replace')
            pos = tag_end
            for t in tags:
                if t == 'i':
                    return struct.unpack('>i', data[pos:pos + 4])[0]
                elif t == 'f':
                    return int(struct.unpack('>f', data[pos:pos + 4])[0])
                elif t == 's':
                    n = data.index(b'\\x00', pos)
                    pos = ((n + 4) // 4) * 4
        except BaseException:
            pass
        return None

    osc_first_int = osc_first_num

    def osc_nth_str(data, n):
        try:
            null1 = data.index(b'\\x00')
            addr_end = ((null1 + 4) // 4) * 4
            null2 = data.index(b'\\x00', addr_end)
            tag_end = ((null2 + 4) // 4) * 4
            tags = data[addr_end + 1:null2].decode('ascii', errors='replace')
            pos = tag_end
            str_count = 0
            for t in tags:
                if t in ('i', 'f'):
                    pos += 4
                elif t == 's':
                    null3 = data.index(b'\\x00', pos)
                    val = data[pos:null3].decode('utf-8', errors='replace')
                    pos = ((null3 + 4) // 4) * 4
                    if str_count == n:
                        return val
                    str_count += 1
        except BaseException:
            pass
        return None

    def osc_first_str(data):
        try:
            null1 = data.index(b'\\x00')
            addr_end = ((null1 + 4) // 4) * 4
            null2 = data.index(b'\\x00', addr_end)
            tag_end = ((null2 + 4) // 4) * 4
            tags = data[addr_end + 1:null2].decode('ascii', errors='replace')
            pos = tag_end
            for t in tags:
                if t == 's':
                    n = data.index(b'\\x00', pos)
                    return data[pos:n].decode('utf-8', errors='replace')
                elif t in ('i', 'f'):
                    pos += 4
        except BaseException:
            pass
        return None

    def recv_burst(s):
        buf = b''
        s.settimeout(0.01)
        for _ in range(500):
            try:
                chunk = s.recv(4096)
                if chunk:
                    buf += chunk
                else:
                    break
            except BaseException:
                break
        return buf

    def collect_pkts(s, first_timeout_s, gap_s=0.1):
        buf = b''
        try:
            r, _, _ = _select.select([s], [], [], first_timeout_s)
        except BaseException:
            return []
        if not r:
            return []
        buf += recv_burst(s)
        while True:
            try:
                r2, _, _ = _select.select([s], [], [], gap_s)
            except BaseException:
                break
            if not r2:
                break
            buf += recv_burst(s)
        return slip_unwrap(buf)

    try:
        p = json.loads(params_json)
        ip = str(p['ip'])
        tcp_port = int(p.get('http_port', 3579))
        cue_list = max(1, int(p.get('cue_list', 1)))
        cue_list_s = str(cue_list)

        s = _socket.socket(_socket.AF_INET, _socket.SOCK_STREAM)
        s.setblocking(0)
        try:
            s.connect((ip, tcp_port))
        except _socket.error:
            pass  # non-blocking connect raises EINPROGRESS immediately
        _, writable, _ = _select.select([], [s], [s], 3.0)
        if not writable:
            s.close()
            return json.dumps({'ok': False, 'error': 'EOS TCP timeout — not reachable at ' + ip + ':' + str(tcp_port)})
        err = s.getsockopt(_socket.SOL_SOCKET, _socket.SO_ERROR)
        if err != 0:
            s.close()
            return json.dumps({'ok': False, 'error': 'EOS TCP refused at ' + ip + ':' + str(tcp_port)})
        s.setblocking(1)

        try:
            drain_pkts = collect_pkts(s, 0.2)

            if p.get('probe'):
                s.sendall(slip_wrap(make_osc_no_args('/eos/get/cue/' + cue_list_s + '/count')))
                pkts = collect_pkts(s, 0.5)
                count_val = None
                count_addrs = []
                for pk in pkts:
                    addr = osc_addr(pk)
                    count_addrs.append(addr)
                    if b'count' in pk and count_val is None:
                        count_val = osc_first_num(pk)

                def decode_pkt(pk):
                    try:
                        null1 = pk.index(b'\\x00')
                        ae = ((null1 + 4) // 4) * 4
                        null2 = pk.index(b'\\x00', ae)
                        te = ((null2 + 4) // 4) * 4
                        tags = pk[ae + 1:null2].decode('ascii', errors='replace')
                        pos = te
                        args = []
                        for t in tags[:8]:
                            if t == 'i':
                                args.append(struct.unpack('>i', pk[pos:pos+4])[0])
                                pos += 4
                            elif t == 'f':
                                args.append(round(struct.unpack('>f', pk[pos:pos+4])[0], 3))
                                pos += 4
                            elif t == 's':
                                n = pk.index(b'\\x00', pos)
                                args.append(pk[pos:n].decode('utf-8', errors='replace'))
                                pos = ((n + 4) // 4) * 4
                        return 'tags=[' + tags + '] args=' + repr(args)
                    except BaseException as ex:
                        return 'err=' + str(ex)

                active_num = None
                drain_addrs = [osc_addr(pk) for pk in drain_pkts if osc_addr(pk)]
                for a in drain_addrs + count_addrs:
                    if '/eos/out/active/cue/' in a and a.count('/') == 6:
                        active_num = a.split('/')[-1]
                        break

                num_info = []
                if active_num:
                    s.sendall(slip_wrap(make_osc_no_args(
                        '/eos/get/cue/' + cue_list_s + '/' + active_num)))
                    pkts_num = collect_pkts(s, 0.5)
                    num_info = [osc_addr(pk) + ' ' + decode_pkt(pk)
                                for pk in pkts_num if osc_addr(pk)]

                s.sendall(slip_wrap(make_osc_no_args(
                    '/eos/get/cue/' + cue_list_s + '/index=0')))
                pkts_idx = collect_pkts(s, 0.5)
                idx_info = [osc_addr(pk) + ' ' + decode_pkt(pk)
                            for pk in pkts_idx if osc_addr(pk)]

                return json.dumps({'ok': True, 'raw':
                    'count=' + str(count_val) +
                    ' | active=' + str(active_num) +
                    ' | drain=' + repr(drain_addrs[:4]) +
                    ' | by_num=' + repr(num_info[:6]) +
                    ' | idx0=' + repr(idx_info[:4])})

            # Scan mode — get ALL cues in this list by count + index
            if p.get('scan'):
                s.sendall(slip_wrap(make_osc_no_args(
                    '/eos/get/cue/' + cue_list_s + '/count')))
                count_pkts = collect_pkts(s, 0.5)
                count_val = 0
                for pk in count_pkts:
                    if b'count' in pk:
                        v = osc_first_num(pk)
                        if v is not None and int(v) > 0:
                            count_val = int(v)
                            break
                if count_val == 0:
                    return json.dumps({'ok': True, 'eos_cues': [], 'count': 0})
                collect_pkts(s, 0.1)
                for i in range(count_val):
                    s.sendall(slip_wrap(make_osc_no_args(
                        '/eos/get/cue/' + cue_list_s + '/index/' + str(i))))
                pkts = collect_pkts(s, 1.5, gap_s=0.3)
                prefix = '/eos/out/get/cue/' + cue_list_s + '/'
                found = {}
                for pk in pkts:
                    addr = osc_addr(pk)
                    if addr.startswith(prefix):
                        rest = addr[len(prefix):]
                        parts = rest.split('/')
                        if len(parts) >= 4 and parts[1] == '0' and parts[2] == 'list':
                            num_str = parts[0]
                            if num_str not in found:
                                label = osc_nth_str(pk, 1) or ''
                                scene = osc_nth_str(pk, 8) or ''
                                found[num_str] = {'number': num_str, 'label': label, 'scene': scene}
                return json.dumps({'ok': True, 'eos_cues': list(found.values()), 'count': count_val})

            cue_nums = p.get('cue_nums', [])
            if not cue_nums:
                return json.dumps({'ok': True, 'eos_cues': [], 'count': 0})

            def norm_cue(s):
                s = str(s)
                if '.' in s:
                    s = s.rstrip('0').rstrip('.')
                return s

            collect_pkts(s, 0.1)

            for num in cue_nums:
                s.sendall(slip_wrap(make_osc_no_args(
                    '/eos/get/cue/' + cue_list_s + '/' + norm_cue(num))))

            pkts = collect_pkts(s, 0.6, gap_s=0.2)

            prefix = '/eos/out/get/cue/' + cue_list_s + '/'
            found = {}
            for pk in pkts:
                addr = osc_addr(pk)
                if addr.startswith(prefix):
                    rest = addr[len(prefix):]
                    parts = rest.split('/')
                    if len(parts) >= 4 and parts[1] == '0' and parts[2] == 'list':
                        num_str = parts[0]
                        if num_str not in found:
                            label = osc_nth_str(pk, 1) or ''
                            found[num_str] = {'number': num_str, 'label': label, 'scene': ''}

            return json.dumps({'ok': True, 'eos_cues': list(found.values()), 'count': len(cue_nums)})

        finally:
            try:
                s.close()
            except BaseException:
                pass

    except BaseException as e:
        return json.dumps({'ok': False, 'error': str(e)})
`,ji=`import json

def program_eos(params_json):
    import socket

    def osc_pad(b):
        l = len(b) % 4
        return b if l == 0 else b + b'\\x00' * (4 - l)

    def osc_str_msg(addr, arg):
        a = osc_pad(addr.encode('utf-8') + b'\\x00')
        t = b',s\\x00\\x00'
        s = osc_pad(arg.encode('utf-8') + b'\\x00')
        return a + t + s

    try:
        p = json.loads(params_json)
        ip = str(p['ip'])
        port = int(p.get('port', 8000))
        eos_user = max(0, int(p.get('eos_user', 1)))
        cue_list = max(1, int(p.get('cue_list', 1)))
        cue_list_name = str(p.get('cue_list_name', '') or '').replace('"', "'")
        eos_chan = int(p['eos_chan'])
        clear_first = bool(p.get('clear_first', False))
        cues = p['cues']
    except:
        return json.dumps({'ok': False, 'error': 'Invalid params'})

    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    target = (ip, port)
    addr = '/eos/user/' + str(eos_user) + '/newcmd'

    def send(cmd):
        sock.sendto(osc_str_msg(addr, cmd), target)

    try:
        ch = str(eos_chan)

        if cue_list_name:
            list_label_addr = '/eos/set/cuelist/' + str(float(cue_list)) + '/label'
            sock.sendto(osc_str_msg(list_label_addr, cue_list_name), target)


        def cue_num(base, zz):
            if zz == 0:
                return str(base)
            return str(base) + '.' + str(zz).zfill(2).rstrip('0')

        if clear_first:
            for cue in cues:
                n = cue_num(int(cue.get('xx', 0)) * 100 + int(cue.get('yy', 0)),
                            int(cue.get('zz', 0)))
                send('Delete Cue ' + str(cue_list) + ' / ' + n + '#')

        for cue in cues:
            xx = int(cue.get('xx', 0))
            yy = int(cue.get('yy', 0))
            zz = int(cue.get('zz', 0))
            eos_cue = cue_num(xx * 100 + yy, zz)

            raw_label = str(cue.get('label', '') or cue.get('tag', ''))
            raw_label = raw_label.replace('"', "'")

            if '//' in raw_label:
                parts = [p.strip() for p in raw_label.split('//') if p.strip()]
                scene_name = parts[0] if len(parts) > 0 else ''
                label = parts[1] if len(parts) > 1 else ''
            else:
                scene_name = ''
                label = raw_label

            xx_s = str(xx).zfill(2)
            yy_s = str(yy).zfill(2)
            zz_s = str(zz).zfill(2)
            send('Chan ' + ch + ' _Cue ' + xx_s + ' Cue_2 ' + yy_s + ' Cue_3 ' + zz_s + '#')
            send('Record Cue ' + str(cue_list) + ' / ' + eos_cue + '#')

            if label:
                send('Cue ' + str(cue_list) + ' / ' + eos_cue + ' Label ' + label + '#')

            scene_addr = ('/eos/set/cue/' + str(float(cue_list)) +
                          '/' + eos_cue + '/scene')
            sock.sendto(osc_str_msg(scene_addr, scene_name), target)

        return json.dumps({'ok': True, 'programmed': len(cues)})
    except:
        return json.dumps({'ok': False, 'error': 'Send failed'})
    finally:
        sock.close()


def set_cuelist_name(params_json):
    import socket

    def osc_pad(b):
        l = len(b) % 4
        return b if l == 0 else b + b'\\x00' * (4 - l)

    def osc_str_msg(addr, arg):
        a = osc_pad(addr.encode('utf-8') + b'\\x00')
        t = b',s\\x00\\x00'
        s = osc_pad(arg.encode('utf-8') + b'\\x00')
        return a + t + s

    try:
        p = json.loads(params_json)
        ip = str(p['ip'])
        port = int(p.get('port', 8000))
        eos_user = max(0, int(p.get('eos_user', 1)))
        cue_list = max(1, int(p.get('cue_list', 1)))
        name = str(p.get('name', '') or '').replace('"', "'")
    except:
        return json.dumps({'ok': False, 'error': 'Invalid params'})

    if not name:
        return json.dumps({'ok': False, 'error': 'No name provided'})

    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        osc_addr = '/eos/set/cuelist/' + str(float(cue_list)) + '/label'
        sock.sendto(osc_str_msg(osc_addr, name), (ip, port))
        return json.dumps({'ok': True})
    except:
        return json.dumps({'ok': False, 'error': 'Send failed'})
    finally:
        sock.close()


def delete_eos_cues(params_json):
    import socket

    def osc_pad(b):
        l = len(b) % 4
        return b if l == 0 else b + b'\\x00' * (4 - l)

    def osc_str_msg(addr, arg):
        a = osc_pad(addr.encode('utf-8') + b'\\x00')
        t = b',s\\x00\\x00'
        s = osc_pad(arg.encode('utf-8') + b'\\x00')
        return a + t + s

    try:
        p = json.loads(params_json)
        ip = str(p['ip'])
        port = int(p.get('port', 8000))
        eos_user = max(0, int(p.get('eos_user', 1)))
        cue_list = max(1, int(p.get('cue_list', 1)))
        cue_nums = p.get('cue_nums', [])
    except:
        return json.dumps({'ok': False, 'error': 'Invalid params'})

    def osc_no_args(addr):
        return osc_pad(addr.encode('utf-8') + b'\\x00') + b',\\x00\\x00\\x00'

    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    target = (ip, port)
    addr = '/eos/user/' + str(eos_user) + '/newcmd'

    def send(cmd):
        sock.sendto(osc_str_msg(addr, cmd), target)

    try:
        import time as _t
        cue_str = ' + '.join(str(n) for n in cue_nums)
        send('Delete Cue ' + str(cue_list) + ' / ' + cue_str + '#')
        _t.sleep(0.25)
        sock.sendto(osc_no_args('/eos/user/' + str(eos_user) + '/key/Enter'), target)
        return json.dumps({'ok': True, 'deleted': len(cue_nums)})
    except:
        return json.dumps({'ok': False, 'error': 'Send failed'})
    finally:
        sock.close()
`,$i={class:"app"},Hi={class:"header"},Ui={class:"help-modal"},Vi={class:"help-header"},Bi={class:"config-panel"},Ki={class:"toggle-arrow"},zi={key:0,class:"config-summary"},Wi={key:0,class:"config-body"},Ji={class:"cfg-row"},qi={class:"cfg-row"},Gi=["disabled"],Xi={class:"track-bar"},Yi=["value","disabled"],Zi=["value"],Qi=["disabled"],ea={class:"toolbar"},ta={class:"toolbar-label"},na=["disabled"],sa=["disabled"],ra=["disabled"],oa=["disabled"],la=["disabled"],ia=["disabled"],aa={key:1,class:"status-bar status-error"},ca={key:0},ua={key:1},fa={key:0},da={key:1},pa={key:2},ha={key:3,class:"status-bar status-error"},ga={key:0},_a={key:1},ma={key:5,class:"status-bar status-error"},va={key:6,class:"status-bar status-ok"},ba={key:7,class:"status-bar status-error"},ya={class:"content-area"},xa={class:"table-wrap"},Sa={key:0,class:"cue-table"},ka={key:0,class:"col-eos"},Ca={key:1,class:"col-eos"},Ea=["onClick"],wa={class:"col-chk"},Oa=["checked","onClick"],Ta={class:"mono accent"},Pa={class:"label-col"},Aa={class:"mono eos-cue"},La={key:0,class:"check-cell"},Ma={key:0,class:"chk-miss",title:"Not in EOS"},Ia=["title"],Na=["title"],Ra={key:1,class:"check-cell"},Da={key:0,class:"chk-ok"},Fa={key:1,class:"chk-miss"},ja={key:1,class:"empty"},$a={key:0},Ha={key:1},Ua={key:2},Va={key:0,class:"orphan-panel"},Ba={class:"orphan-toolbar"},Ka={class:"toolbar-label"},za=["disabled"],Wa=["disabled"],Ja={key:0,class:"orphan-ok"},qa={key:1,class:"orphan-err"},Ga=["disabled"],Xa={class:"orphan-scroll"},Ya={key:0,class:"cue-table"},Za=["onClick"],Qa={class:"col-chk"},ec=["checked","onClick"],tc={class:"mono eos-cue"},nc={class:"label-col"},Dn="lazyeos-config-v2",sc=nl({__name:"App",setup(e){const{execute:t,connected:n}=Ri(),s=Z([]),r=Z(!1),o=Z(""),l=Z(!1),i=Z(null),c=Z(""),m=Z(!1),d=Z(!1),y=Z([]),C=Z(""),w=Z([]);function K(){w.value=s.value.map(()=>!1)}function M(){w.value=s.value.map(()=>!0)}function Q(){w.value=s.value.map(()=>!1)}function G(p){const u=w.value.slice();u[p]=!u[p],w.value=u}const U=ut(()=>w.value.filter(Boolean).length),J=ut(()=>s.value.filter((p,u)=>w.value[u]));function P(){return{eosIp:"",eosPort:8e3,eosHttpPort:3037,eosUser:1,eosCueList:1,eosCueListName:"",eosChan:101,startCue:1,cueStep:1,lxCueStack:1}}function te(){try{const p=localStorage.getItem(Dn);if(p){const u=JSON.parse(p),v={...P(),...u};return v.eosUser=Math.max(0,v.eosUser??1),v.eosCueList=Math.max(1,v.eosCueList),v.startCue=Math.max(1,v.startCue),v.cueStep=Math.max(1,v.cueStep),v}}catch{}return P()}function Re(){localStorage.removeItem(Dn),O.value=P()}const O=Z(te());function ce(){try{localStorage.setItem(Dn,JSON.stringify(O.value))}catch{}}function we(p){if(p.status.code!==0)return null;const u=p.returnValue;if(!u||u==="None")return null;try{let v=u;if(v.startsWith('"')&&v.endsWith('"'))try{v=JSON.parse(u)}catch{v=u.slice(1,-1).replace(/\\"/g,'"')}return JSON.parse(v)}catch{return null}}function De(p){return Di+`
return `+p}function Je(p){return Fi+`
return `+p}function ot(p){return ji+`
return `+p}async function ht(){try{const p=await t(De("get_tracks()")),u=we(p);u!=null&&u.ok&&(y.value=u.tracks,!C.value&&u.current&&(C.value=u.current))}catch{}}async function lt(){r.value=!0,o.value="",s.value=[],L.value=new Map,ie.value=[];try{const p=await t(De(`get_cues(track_path=${JSON.stringify(C.value)})`));if(p.status.code!==0){o.value="Designer error: "+p.status.message;return}const u=we(p);if(!u){o.value="No response from Designer";return}if(!u.ok){o.value=u.error??"Failed to read cues";return}s.value=u.cues,K()}catch(p){o.value=String(p)}finally{r.value=!1}}async function Zt(){l.value=!0,i.value=null,c.value="";try{const p=O.value.eosIp.trim();if(!p){c.value="Enter EOS IP first";return}if(J.value.length===0){c.value="No cues selected";return}const u=O.value,v=JSON.stringify({ip:p,port:u.eosPort,eos_user:u.eosUser,cue_list:u.eosCueList,cue_list_name:u.eosCueListName||"",eos_chan:u.eosChan,cues:J.value}),h=await t(ot(`program_eos(${JSON.stringify(v)})`)),g=we(h);if(!g){c.value=h.status.code!==0?"Designer error: "+h.status.message:"No response";return}if(i.value=g,!g.ok){c.value=g.error??"Programming failed";return}await qe()}catch(p){c.value=String(p)}finally{l.value=!1}}function le(p){const u=p.replace(/"/g,"'");if(u.includes("//")){const v=u.split("//").map(h=>h.trim()).filter(h=>h);return{scene:v[0]??"",label:v[1]??""}}return{scene:"",label:u.trim()}}const L=Z(new Map),V=Z(!1),Se=Z(""),ne=Z(""),ie=Z([]),ge=Z(!1),Oe=Z(""),ke=Z([]),be=Z([]),Le=Z(!1),Fe=Z(""),xt=ut(()=>be.value.filter(Boolean).length),Lt=ut(()=>ke.value.filter((p,u)=>be.value[u]));async function qe(){V.value=!0,Se.value="Reloading cues…",L.value=new Map,ne.value="",ke.value=[],be.value=[],Fe.value="";try{await lt();const p=O.value.eosIp.trim();if(!p){ne.value="Enter EOS IP first";return}Se.value="Checking EOS…";const u=JSON.stringify({ip:p,http_port:O.value.eosHttpPort,cue_list:O.value.eosCueList,scan:!0}),v=await t(Je(`query_eos_cues(${JSON.stringify(u)})`));if(v.status.code!==0){ne.value="Designer error: "+(v.status.message||String(v.status.code));return}const h=we(v);if(!h){ne.value="Parse failed: "+(v.returnValue??"").slice(0,120);return}if(!h.ok){ne.value=h.error??"Query failed";return}const g=R=>R.replace(/\.(\d*[1-9])0+$/,".$1").replace(/\.0+$/,""),T=new Map;for(const R of h.eos_cues){if(!R)continue;const $=g(String(R.number??""));$&&T.set($,R)}const S=new Map,E=[];if(_.value.forEach((R,$)=>{var se,re;const B=T.get(g(String(R)));if(!B)S.set($,{eosCue:R,found:!1,actualLabel:"",actualScene:"",labelMatch:!1,sceneMatch:!1}),E.push(String(R));else{const ae=le(((se=s.value[$])==null?void 0:se.label)||((re=s.value[$])==null?void 0:re.tag)||"");S.set($,{eosCue:R,found:!0,actualLabel:B.label??"",actualScene:B.scene??"",labelMatch:(B.label??"")===ae.label,sceneMatch:(B.scene??"")===ae.scene})}}),E.length>0){Se.value="Verifying missing…";const R=JSON.stringify({ip:p,http_port:O.value.eosHttpPort,cue_list:O.value.eosCueList,cue_nums:E}),$=await t(Je(`query_eos_cues(${JSON.stringify(R)})`)),B=we($);if(B!=null&&B.ok){const se=new Map;for(const re of B.eos_cues)re&&se.set(g(String(re.number??"")),re);_.value.forEach((re,ae)=>{var it,Mt,fe;if(!((it=S.get(ae))!=null&&it.found)){const de=se.get(g(String(re)));if(de){const It=le(((Mt=s.value[ae])==null?void 0:Mt.label)||((fe=s.value[ae])==null?void 0:fe.tag)||"");S.set(ae,{eosCue:re,found:!0,actualLabel:de.label??"",actualScene:de.scene??"",labelMatch:(de.label??"")===It.label,sceneMatch:(de.scene??"")===It.scene})}}})}}L.value=S,w.value=_.value.map((R,$)=>{const B=S.get($);return!(B!=null&&B.found)||!B.labelMatch||!B.sceneMatch});const A=new Set(_.value.map(R=>g(String(R)))),H=h.eos_cues.filter(R=>!A.has(g(R.number)));ke.value=H,be.value=H.map(()=>!1)}catch(p){ne.value=String(p)}finally{V.value=!1,Se.value=""}}async function gs(){ge.value=!0,ie.value=[],Oe.value="";try{const p=O.value.eosIp.trim();if(!p){Oe.value="Enter EOS IP first";return}if(s.value.length===0){Oe.value="No cues loaded";return}const u=JSON.stringify({ip:p,http_port:O.value.eosHttpPort,cue_list:O.value.lxCueStack,cue_nums:_.value}),v=await t(Je(`query_eos_cues(${JSON.stringify(u)})`)),h=we(v);if(!h){Oe.value="No response from Designer";return}if(!h.ok){Oe.value=h.error??"LX stack query failed";return}const g=S=>S.replace(/\.(\d*[1-9])0+$/,".$1").replace(/\.0+$/,""),T=new Map;for(const S of h.eos_cues){if(!S)continue;const E=g(String(S.number??""));E&&T.set(E,!0)}ie.value=_.value.map(S=>T.has(g(String(S))))}catch(p){Oe.value=String(p)}finally{ge.value=!1}}async function a(){const p=O.value.eosIp.trim(),u=O.value.eosCueListName.trim();if(!p||!u)return;const v=JSON.stringify({ip:p,port:O.value.eosPort,eos_user:O.value.eosUser,cue_list:O.value.eosCueList,name:u});await t(ot(`set_cuelist_name(${JSON.stringify(v)})`))}async function f(){Le.value=!0,Fe.value="";try{const p=O.value.eosIp.trim();if(!p||Lt.value.length===0)return;const u=JSON.stringify({ip:p,port:O.value.eosPort,eos_user:O.value.eosUser,cue_list:O.value.eosCueList,cue_nums:Lt.value.map(g=>g.number)}),v=await t(ot(`delete_eos_cues(${JSON.stringify(u)})`)),h=we(v);if(!(h!=null&&h.ok)){ne.value=(h==null?void 0:h.error)??"Delete failed";return}Fe.value=`✓ Deleted ${h.deleted} cues from EOS list ${O.value.eosCueList}`,await qe()}catch(p){ne.value=String(p)}finally{Le.value=!1}}const _=ut(()=>s.value.map(p=>{const u=p.xx*100+p.yy;if(p.zz===0)return String(u);const v=String(p.zz).padStart(2,"0").replace(/0+$/,"");return`${u}.${v}`})),b=ut(()=>{if(!L.value.size)return null;const p=[...L.value.values()],u=p.filter(g=>!g.found).length,v=p.filter(g=>g.found&&(!g.labelMatch||!g.sceneMatch)).length;return{ok:p.length-u-v,missing:u,mismatch:v,total:p.length}}),x=ut(()=>{if(!ie.value.length)return null;const p=ie.value.filter(Boolean).length;return{found:p,total:ie.value.length,missing:ie.value.length-p}});return fs(async()=>{await ht(),await lt()}),(p,u)=>{var v;return D(),F("div",$i,[k("header",Hi,[u[20]||(u[20]=k("h1",{class:"title"},[Xe("LazyEOS "),k("span",{class:"version"},"v1 · 20260509.1107")],-1)),k("span",{class:dt(["badge",{ok:Te(n)}])},"d3 "+I(Te(n)?"Connected":"Offline"),3),k("button",{class:"btn-help",onClick:u[0]||(u[0]=h=>d.value=!0),title:"Help"},"?")]),d.value?(D(),F("div",{key:0,class:"help-overlay",onClick:u[2]||(u[2]=Rn(h=>d.value=!1,["self"]))},[k("div",Ui,[k("div",Vi,[u[21]||(u[21]=k("span",{class:"help-title"},"LazyEOS — Help",-1)),k("button",{class:"help-close",onClick:u[1]||(u[1]=h=>d.value=!1)},"✕")]),u[22]||(u[22]=zl('<div class="help-body" data-v-02d75f4f><div class="help-section" data-v-02d75f4f><div class="help-section-title" data-v-02d75f4f>What is LazyEOS?</div><p data-v-02d75f4f>LazyEOS links disguise cue tags on a timeline to EOS lighting cues. It reads your disguise cue stack, converts tag numbers into EOS cue numbers, lets you program them directly into EOS, and verifies they match.</p></div><div class="help-section" data-v-02d75f4f><div class="help-section-title" data-v-02d75f4f>Configuration</div><table class="help-table" data-v-02d75f4f><tr data-v-02d75f4f><td class="help-field" data-v-02d75f4f>EOS IP</td><td data-v-02d75f4f>Network IP address of the EOS lighting console (or onPC).</td></tr><tr data-v-02d75f4f><td class="help-field" data-v-02d75f4f>OSC Port</td><td data-v-02d75f4f>UDP port EOS listens on for OSC commands. Default is <b data-v-02d75f4f>8000</b>. Used when programming cues.</td></tr><tr data-v-02d75f4f><td class="help-field" data-v-02d75f4f>TCP Port</td><td data-v-02d75f4f>TCP port EOS uses for OSC query responses. Default is <b data-v-02d75f4f>3037</b>. Used when checking cues.</td></tr><tr data-v-02d75f4f><td class="help-field" data-v-02d75f4f>EOS User</td><td data-v-02d75f4f>EOS user number to send commands as. Typically <b data-v-02d75f4f>1</b> for the primary console user.</td></tr><tr data-v-02d75f4f><td class="help-field" data-v-02d75f4f>Video Cue List</td><td data-v-02d75f4f>The EOS cue list number where video/disguise cues are stored (e.g. <b data-v-02d75f4f>10</b>).</td></tr><tr data-v-02d75f4f><td class="help-field" data-v-02d75f4f>EOS D3 Channel</td><td data-v-02d75f4f>The EOS channel that represents disguise. This channel is recorded into each cue so EOS tracks media state.</td></tr><tr data-v-02d75f4f><td class="help-field" data-v-02d75f4f>LX Stack</td><td data-v-02d75f4f>EOS cue stack number used by <b data-v-02d75f4f>Check LX</b> to verify lighting cues exist for each disguise cue.</td></tr></table></div><div class="help-section" data-v-02d75f4f><div class="help-section-title" data-v-02d75f4f>Cue Number Mapping</div><p data-v-02d75f4f>Disguise cue tags use the format <code data-v-02d75f4f>XX.YY.ZZ</code>. LazyEOS converts these to EOS cue numbers:</p><p data-v-02d75f4f><code data-v-02d75f4f>XX.YY.ZZ</code> → EOS cue <code data-v-02d75f4f>XXYY.ZZ</code></p><div class="help-example" data-v-02d75f4f><span data-v-02d75f4f>Tag <code data-v-02d75f4f>59.91.00</code> → EOS cue <code data-v-02d75f4f>5991</code></span><br data-v-02d75f4f><span data-v-02d75f4f>Tag <code data-v-02d75f4f>59.91.01</code> → EOS cue <code data-v-02d75f4f>5991.01</code></span><br data-v-02d75f4f><span data-v-02d75f4f>Tag <code data-v-02d75f4f>00.01.00</code> → EOS cue <code data-v-02d75f4f>1</code></span></div></div><div class="help-section" data-v-02d75f4f><div class="help-section-title" data-v-02d75f4f>Cue Labels &amp; Scene Names</div><p data-v-02d75f4f>The disguise cue tag&#39;s label field controls what is programmed into EOS:</p><ul class="help-list" data-v-02d75f4f><li data-v-02d75f4f><code data-v-02d75f4f>My Label</code> — sets the EOS cue <b data-v-02d75f4f>label</b> to &quot;My Label&quot;, no scene name set.</li><li data-v-02d75f4f><code data-v-02d75f4f>Scene Name // Cue Label</code> — sets the EOS <b data-v-02d75f4f>scene name</b> to &quot;Scene Name&quot; and the <b data-v-02d75f4f>cue label</b> to &quot;Cue Label&quot;. The <code data-v-02d75f4f>//</code> is the separator.</li></ul><div class="help-example" data-v-02d75f4f><span data-v-02d75f4f><code data-v-02d75f4f>Act 1 // Doors Open</code> → scene: <i data-v-02d75f4f>Act 1</i>, label: <i data-v-02d75f4f>Doors Open</i></span></div></div><div class="help-section" data-v-02d75f4f><div class="help-section-title" data-v-02d75f4f>Workflow</div><ol class="help-list" data-v-02d75f4f><li data-v-02d75f4f><b data-v-02d75f4f>Select Timeline</b> — choose the disguise timeline containing your cue tags.</li><li data-v-02d75f4f><b data-v-02d75f4f>Reload</b> — loads all CUE-type tags from the selected timeline.</li><li data-v-02d75f4f><b data-v-02d75f4f>Check EOS</b> — scans EOS and verifies every disguise cue exists in EOS with matching label and scene name. Unused EOS cues (in EOS but not in disguise) are listed below.</li><li data-v-02d75f4f><b data-v-02d75f4f>Select cues</b> — tick the cues you want to program (rows highlighted in red or amber are missing or mismatched).</li><li data-v-02d75f4f><b data-v-02d75f4f>Program EOS</b> — sends the selected cues to EOS via OSC, creating or overwriting them.</li><li data-v-02d75f4f><b data-v-02d75f4f>Check LX</b> — verifies cues exist in the LX lighting cue stack (optional).</li><li data-v-02d75f4f><b data-v-02d75f4f>Delete from EOS</b> — removes unused EOS cues that exist in EOS but are no longer in disguise.</li></ol></div><div class="help-section" data-v-02d75f4f><div class="help-section-title" data-v-02d75f4f>Check EOS — Status Icons</div><table class="help-table" data-v-02d75f4f><tr data-v-02d75f4f><td class="chk-ok help-icon" data-v-02d75f4f>✓</td><td data-v-02d75f4f>Cue found in EOS with matching label and scene name.</td></tr><tr data-v-02d75f4f><td class="chk-warn help-icon" data-v-02d75f4f>⚠</td><td data-v-02d75f4f>Cue found in EOS but label or scene name differs. Hover for actual EOS values.</td></tr><tr data-v-02d75f4f><td class="chk-miss help-icon" data-v-02d75f4f>✗</td><td data-v-02d75f4f>Cue not found in EOS. Program it to create it.</td></tr></table></div></div>',1))])])):ee("",!0),k("div",Bi,[k("button",{class:"config-toggle",onClick:u[3]||(u[3]=h=>m.value=!m.value)},[k("span",Ki,I(m.value?"▼":"▶"),1),u[23]||(u[23]=k("span",{class:"toggle-label"},"Configuration",-1)),m.value?ee("",!0):(D(),F("span",zi,I(O.value.eosIp||"—")+" · Port "+I(O.value.eosPort)+" · List "+I(O.value.eosCueList)+" · Chan "+I(O.value.eosChan),1))]),m.value?(D(),F("div",Wi,[k("div",Ji,[u[24]||(u[24]=k("label",{class:"lbl"},"EOS IP",-1)),at(k("input",{class:"inp","onUpdate:modelValue":u[4]||(u[4]=h=>O.value.eosIp=h),onChange:ce,placeholder:"192.168.x.x"},null,544),[[ct,O.value.eosIp]]),u[25]||(u[25]=k("label",{class:"lbl"},[Xe("OSC Port"),k("span",{class:"lbl-hint"},"default 8000")],-1)),at(k("input",{class:"inp narrow",type:"number","onUpdate:modelValue":u[5]||(u[5]=h=>O.value.eosPort=h),onChange:ce,min:"1",max:"65535",placeholder:"8000"},null,544),[[ct,O.value.eosPort,void 0,{number:!0}]]),u[26]||(u[26]=k("label",{class:"lbl"},[Xe("TCP Port"),k("span",{class:"lbl-hint"},"default 3037")],-1)),at(k("input",{class:"inp narrow",type:"number","onUpdate:modelValue":u[6]||(u[6]=h=>O.value.eosHttpPort=h),onChange:ce,min:"1",max:"65535",placeholder:"3037"},null,544),[[ct,O.value.eosHttpPort,void 0,{number:!0}]])]),k("div",qi,[u[27]||(u[27]=k("label",{class:"lbl"},"EOS User",-1)),at(k("input",{class:"inp narrow",type:"number","onUpdate:modelValue":u[7]||(u[7]=h=>O.value.eosUser=h),onChange:ce,min:"0"},null,544),[[ct,O.value.eosUser,void 0,{number:!0}]]),u[28]||(u[28]=k("label",{class:"lbl"},"Video Cue List",-1)),at(k("input",{class:"inp narrow",type:"number","onUpdate:modelValue":u[8]||(u[8]=h=>O.value.eosCueList=h),onChange:ce,min:"1"},null,544),[[ct,O.value.eosCueList,void 0,{number:!0}]]),u[29]||(u[29]=k("label",{class:"lbl"},"Cue List Name",-1)),at(k("input",{class:"inp","onUpdate:modelValue":u[9]||(u[9]=h=>O.value.eosCueListName=h),onChange:ce,placeholder:"e.g. D3 Video",style:{"min-width":"90px",width:"90px"}},null,544),[[ct,O.value.eosCueListName]]),k("button",{class:"btn-tiny",disabled:!O.value.eosCueListName.trim()||!Te(n),onClick:a,title:"Send name to EOS now"},"Apply",8,Gi),u[30]||(u[30]=k("label",{class:"lbl"},"EOS D3 Channel",-1)),at(k("input",{class:"inp narrow",type:"number","onUpdate:modelValue":u[10]||(u[10]=h=>O.value.eosChan=h),onChange:ce,min:"1"},null,544),[[ct,O.value.eosChan,void 0,{number:!0}]]),u[31]||(u[31]=k("label",{class:"lbl"},"LX Stack",-1)),at(k("input",{class:"inp narrow",type:"number","onUpdate:modelValue":u[11]||(u[11]=h=>O.value.lxCueStack=h),onChange:ce,min:"1",title:"EOS cue stack number to verify against (Check LX)"},null,544),[[ct,O.value.lxCueStack,void 0,{number:!0}]]),k("button",{class:"btn-tiny",onClick:Re},"Reset")]),u[32]||(u[32]=k("div",{class:"cfg-hint"},"EOS IP is the lighting console's network address · Cue numbers: tag 59.91.01 → EOS cue 5991.01",-1))])):ee("",!0)]),k("div",Xi,[u[34]||(u[34]=k("span",{class:"toolbar-label"},"Timeline",-1)),k("select",{class:"track-select",value:C.value,onChange:u[12]||(u[12]=h=>{C.value=h.target.value,lt()}),disabled:!Te(n)},[u[33]||(u[33]=k("option",{value:""},"Active track",-1)),(D(!0),F(Ce,null,Pn(y.value,h=>(D(),F("option",{key:h.path,value:h.path},I(h.name),9,Zi))),128))],40,Yi),k("button",{class:"btn-tiny",disabled:!Te(n),onClick:ht},"↻",8,Qi)]),k("div",ea,[k("span",ta,"Cues ("+I(s.value.length)+")",1),k("button",{class:"btn-sm",disabled:r.value||!Te(n),onClick:lt},I(r.value?"Loading…":"Reload"),9,na),u[35]||(u[35]=k("div",{class:"toolbar-sep"},null,-1)),k("button",{class:"btn-sm",disabled:s.value.length===0,onClick:M},"All",8,sa),k("button",{class:"btn-sm",disabled:s.value.length===0,onClick:Q},"None",8,ra),u[36]||(u[36]=k("div",{class:"toolbar-sep"},null,-1)),k("button",{class:"btn-check",disabled:V.value||!Te(n),onClick:qe},I(V.value?Se.value:"Check EOS"),9,oa),k("button",{class:"btn-check",disabled:ge.value||s.value.length===0||!Te(n),onClick:gs},I(ge.value?"Checking…":"Check LX"),9,la),k("button",{class:"btn-program",disabled:l.value||U.value===0||!Te(n),onClick:Zt},I(l.value?"Programming…":`Program EOS (${U.value})`),9,ia)]),o.value?(D(),F("div",aa,[Xe(I(o.value)+" ",1),k("button",{class:"dismiss",onClick:u[13]||(u[13]=h=>o.value="")},"✕")])):ee("",!0),b.value?(D(),F("div",{key:2,class:dt(["status-bar",b.value.missing>0?"status-error":b.value.mismatch>0?"status-warn":"status-ok"])},[b.value.missing===0&&b.value.mismatch===0?(D(),F("span",ca,"✓ All "+I(b.value.total)+" cues match EOS list "+I(O.value.eosCueList),1)):(D(),F("span",ua,[b.value.missing>0?(D(),F("span",fa,"✗ "+I(b.value.missing)+" missing",1)):ee("",!0),b.value.missing>0&&b.value.mismatch>0?(D(),F("span",da," · ")):ee("",!0),b.value.mismatch>0?(D(),F("span",pa,"⚠ "+I(b.value.mismatch)+" name mismatch",1)):ee("",!0),k("span",null," · "+I(b.value.ok)+" / "+I(b.value.total)+" correct · "+I(U.value)+" selected",1)]))],2)):ee("",!0),ne.value?(D(),F("div",ha,[Xe(I(ne.value)+" ",1),k("button",{class:"dismiss",onClick:u[14]||(u[14]=h=>ne.value="")},"✕")])):ee("",!0),x.value?(D(),F("div",{key:4,class:dt(["status-bar",x.value.missing>0?"status-warn":"status-ok"])},[x.value.missing===0?(D(),F("span",ga,"✓ All "+I(x.value.total)+" cues found in EOS cue stack "+I(O.value.lxCueStack),1)):(D(),F("span",_a,"⚠ "+I(x.value.missing)+" missing from cue stack "+I(O.value.lxCueStack)+" · "+I(x.value.found)+" / "+I(x.value.total)+" found",1))],2)):ee("",!0),Oe.value?(D(),F("div",ma,[Xe(I(Oe.value)+" ",1),k("button",{class:"dismiss",onClick:u[15]||(u[15]=h=>Oe.value="")},"✕")])):ee("",!0),(v=i.value)!=null&&v.ok?(D(),F("div",va," ✓ "+I(i.value.programmed)+" cues sent → EOS "+I(O.value.eosIp)+":"+I(O.value.eosPort)+" list "+I(O.value.eosCueList),1)):ee("",!0),c.value?(D(),F("div",ba,[Xe(I(c.value)+" ",1),k("button",{class:"dismiss",onClick:u[16]||(u[16]=h=>c.value="")},"✕")])):ee("",!0),k("div",ya,[k("div",xa,[s.value.length?(D(),F("table",Sa,[k("thead",null,[k("tr",null,[u[37]||(u[37]=k("th",{class:"col-chk"},null,-1)),u[38]||(u[38]=k("th",null,"D3 Cue",-1)),u[39]||(u[39]=k("th",null,"Section Name",-1)),u[40]||(u[40]=k("th",null,"→ EOS Cue",-1)),L.value.size?(D(),F("th",ka,"EOS")):ee("",!0),ie.value.length?(D(),F("th",Ca,"LX")):ee("",!0)])]),k("tbody",null,[(D(!0),F(Ce,null,Pn(s.value,(h,g)=>{var T,S,E;return D(),F("tr",{key:g,class:dt({"row-missing":((T=L.value.get(g))==null?void 0:T.found)===!1,"row-warn":((S=L.value.get(g))==null?void 0:S.found)===!0&&(!L.value.get(g).labelMatch||!L.value.get(g).sceneMatch),"row-found":((E=L.value.get(g))==null?void 0:E.found)===!0&&L.value.get(g).labelMatch&&L.value.get(g).sceneMatch,"row-selected":w.value[g]}),onClick:A=>G(g)},[k("td",wa,[k("input",{type:"checkbox",checked:w.value[g],onClick:Rn(A=>G(g),["stop"])},null,8,Oa)]),k("td",Ta,I(h.tag),1),k("td",Pa,I(h.label||"—"),1),k("td",Aa,I(O.value.eosCueList)+"/"+I(_.value[g]),1),L.value.size?(D(),F("td",La,[L.value.has(g)?(D(),F(Ce,{key:0},[L.value.get(g).found?!L.value.get(g).labelMatch||!L.value.get(g).sceneMatch?(D(),F("span",{key:1,class:"chk-warn",title:"Label: "+L.value.get(g).actualLabel+`
Scene: `+L.value.get(g).actualScene},"⚠",8,Ia)):(D(),F("span",{key:2,class:"chk-ok",title:L.value.get(g).actualLabel},"✓",8,Na)):(D(),F("span",Ma,"✗"))],64)):ee("",!0)])):ee("",!0),ie.value.length?(D(),F("td",Ra,[ie.value[g]?(D(),F("span",Da,"✓")):(D(),F("span",Fa,"✗"))])):ee("",!0)],10,Ea)}),128))])])):(D(),F("div",ja,[r.value?(D(),F("span",$a,"Loading cues from Designer…")):Te(n)?(D(),F("span",Ua,"No CUE-type tags found on the current track.")):(D(),F("span",Ha,"Waiting for Designer connection…"))]))]),ke.value.length>0||ne.value&&L.value.size?(D(),F("div",Va,[k("div",Ba,[k("span",Ka,"Unused EOS Cues ("+I(ke.value.length)+")",1),k("button",{class:"btn-sm",disabled:ke.value.length===0,onClick:u[17]||(u[17]=h=>be.value=ke.value.map(()=>!0))},"All",8,za),k("button",{class:"btn-sm",disabled:ke.value.length===0,onClick:u[18]||(u[18]=h=>be.value=ke.value.map(()=>!1))},"None",8,Wa),u[41]||(u[41]=k("div",{class:"toolbar-sep"},null,-1)),Fe.value?(D(),F("span",Ja,I(Fe.value),1)):ee("",!0),ne.value&&Le.value?(D(),F("span",qa,[Xe(I(ne.value),1),k("button",{class:"dismiss",onClick:u[19]||(u[19]=h=>ne.value="")},"✕")])):ee("",!0),k("button",{class:"btn-program",disabled:Le.value||xt.value===0||!Te(n),onClick:f},I(Le.value?"Deleting…":`Delete from EOS (${xt.value})`),9,Ga)]),k("div",Xa,[ke.value.length?(D(),F("table",Ya,[u[42]||(u[42]=k("thead",null,[k("tr",null,[k("th",{class:"col-chk"}),k("th",null,"EOS Cue"),k("th",null,"Label")])],-1)),k("tbody",null,[(D(!0),F(Ce,null,Pn(ke.value,(h,g)=>(D(),F("tr",{key:h.number,class:dt({"row-selected":be.value[g]}),onClick:T=>be.value=be.value.map((S,E)=>E===g?!S:S)},[k("td",Qa,[k("input",{type:"checkbox",checked:be.value[g],onClick:Rn(T=>be.value=be.value.map((S,E)=>E===g?!S:S),["stop"])},null,8,ec)]),k("td",tc,I(O.value.eosCueList)+"/"+I(h.number),1),k("td",nc,I(h.label||"—"),1)],10,Za))),128))])])):ee("",!0)])])):ee("",!0)])])}}}),rc=(e,t)=>{const n=e.__vccOpts||e;for(const[s,r]of t)n[s]=r;return n},oc=rc(sc,[["__scopeId","data-v-02d75f4f"]]);Ti(oc).mount("#app");
