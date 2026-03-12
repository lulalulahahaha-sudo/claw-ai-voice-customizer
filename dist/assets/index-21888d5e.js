(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function t(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(l){if(l.ep)return;l.ep=!0;const i=t(l);fetch(l.href,i)}})();function rc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Wu={exports:{}},el={},Qu={exports:{}},T={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xt=Symbol.for("react.element"),lc=Symbol.for("react.portal"),ic=Symbol.for("react.fragment"),oc=Symbol.for("react.strict_mode"),uc=Symbol.for("react.profiler"),sc=Symbol.for("react.provider"),ac=Symbol.for("react.context"),cc=Symbol.for("react.forward_ref"),dc=Symbol.for("react.suspense"),fc=Symbol.for("react.memo"),pc=Symbol.for("react.lazy"),Io=Symbol.iterator;function mc(e){return e===null||typeof e!="object"?null:(e=Io&&e[Io]||e["@@iterator"],typeof e=="function"?e:null)}var Ku={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Yu=Object.assign,Xu={};function it(e,n,t){this.props=e,this.context=n,this.refs=Xu,this.updater=t||Ku}it.prototype.isReactComponent={};it.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};it.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Gu(){}Gu.prototype=it.prototype;function Ui(e,n,t){this.props=e,this.context=n,this.refs=Xu,this.updater=t||Ku}var $i=Ui.prototype=new Gu;$i.constructor=Ui;Yu($i,it.prototype);$i.isPureReactComponent=!0;var Mo=Array.isArray,Zu=Object.prototype.hasOwnProperty,Ai={current:null},Ju={key:!0,ref:!0,__self:!0,__source:!0};function qu(e,n,t){var r,l={},i=null,o=null;if(n!=null)for(r in n.ref!==void 0&&(o=n.ref),n.key!==void 0&&(i=""+n.key),n)Zu.call(n,r)&&!Ju.hasOwnProperty(r)&&(l[r]=n[r]);var u=arguments.length-2;if(u===1)l.children=t;else if(1<u){for(var s=Array(u),a=0;a<u;a++)s[a]=arguments[a+2];l.children=s}if(e&&e.defaultProps)for(r in u=e.defaultProps,u)l[r]===void 0&&(l[r]=u[r]);return{$$typeof:Xt,type:e,key:i,ref:o,props:l,_owner:Ai.current}}function hc(e,n){return{$$typeof:Xt,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function Vi(e){return typeof e=="object"&&e!==null&&e.$$typeof===Xt}function vc(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Oo=/\/+/g;function xl(e,n){return typeof e=="object"&&e!==null&&e.key!=null?vc(""+e.key):n.toString(36)}function yr(e,n,t,r,l){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Xt:case lc:o=!0}}if(o)return o=e,l=l(o),e=r===""?"."+xl(o,0):r,Mo(l)?(t="",e!=null&&(t=e.replace(Oo,"$&/")+"/"),yr(l,n,t,"",function(a){return a})):l!=null&&(Vi(l)&&(l=hc(l,t+(!l.key||o&&o.key===l.key?"":(""+l.key).replace(Oo,"$&/")+"/")+e)),n.push(l)),1;if(o=0,r=r===""?".":r+":",Mo(e))for(var u=0;u<e.length;u++){i=e[u];var s=r+xl(i,u);o+=yr(i,n,t,s,l)}else if(s=mc(e),typeof s=="function")for(e=s.call(e),u=0;!(i=e.next()).done;)i=i.value,s=r+xl(i,u++),o+=yr(i,n,t,s,l);else if(i==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return o}function nr(e,n,t){if(e==null)return e;var r=[],l=0;return yr(e,r,"","",function(i){return n.call(t,i,l++)}),r}function gc(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var se={current:null},xr={transition:null},yc={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:xr,ReactCurrentOwner:Ai};function bu(){throw Error("act(...) is not supported in production builds of React.")}T.Children={map:nr,forEach:function(e,n,t){nr(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return nr(e,function(){n++}),n},toArray:function(e){return nr(e,function(n){return n})||[]},only:function(e){if(!Vi(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};T.Component=it;T.Fragment=ic;T.Profiler=uc;T.PureComponent=Ui;T.StrictMode=oc;T.Suspense=dc;T.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=yc;T.act=bu;T.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Yu({},e.props),l=e.key,i=e.ref,o=e._owner;if(n!=null){if(n.ref!==void 0&&(i=n.ref,o=Ai.current),n.key!==void 0&&(l=""+n.key),e.type&&e.type.defaultProps)var u=e.type.defaultProps;for(s in n)Zu.call(n,s)&&!Ju.hasOwnProperty(s)&&(r[s]=n[s]===void 0&&u!==void 0?u[s]:n[s])}var s=arguments.length-2;if(s===1)r.children=t;else if(1<s){u=Array(s);for(var a=0;a<s;a++)u[a]=arguments[a+2];r.children=u}return{$$typeof:Xt,type:e.type,key:l,ref:i,props:r,_owner:o}};T.createContext=function(e){return e={$$typeof:ac,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:sc,_context:e},e.Consumer=e};T.createElement=qu;T.createFactory=function(e){var n=qu.bind(null,e);return n.type=e,n};T.createRef=function(){return{current:null}};T.forwardRef=function(e){return{$$typeof:cc,render:e}};T.isValidElement=Vi;T.lazy=function(e){return{$$typeof:pc,_payload:{_status:-1,_result:e},_init:gc}};T.memo=function(e,n){return{$$typeof:fc,type:e,compare:n===void 0?null:n}};T.startTransition=function(e){var n=xr.transition;xr.transition={};try{e()}finally{xr.transition=n}};T.unstable_act=bu;T.useCallback=function(e,n){return se.current.useCallback(e,n)};T.useContext=function(e){return se.current.useContext(e)};T.useDebugValue=function(){};T.useDeferredValue=function(e){return se.current.useDeferredValue(e)};T.useEffect=function(e,n){return se.current.useEffect(e,n)};T.useId=function(){return se.current.useId()};T.useImperativeHandle=function(e,n,t){return se.current.useImperativeHandle(e,n,t)};T.useInsertionEffect=function(e,n){return se.current.useInsertionEffect(e,n)};T.useLayoutEffect=function(e,n){return se.current.useLayoutEffect(e,n)};T.useMemo=function(e,n){return se.current.useMemo(e,n)};T.useReducer=function(e,n,t){return se.current.useReducer(e,n,t)};T.useRef=function(e){return se.current.useRef(e)};T.useState=function(e){return se.current.useState(e)};T.useSyncExternalStore=function(e,n,t){return se.current.useSyncExternalStore(e,n,t)};T.useTransition=function(){return se.current.useTransition()};T.version="18.3.1";Qu.exports=T;var I=Qu.exports;const xc=rc(I);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wc=I,kc=Symbol.for("react.element"),Sc=Symbol.for("react.fragment"),Ec=Object.prototype.hasOwnProperty,jc=wc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Cc={key:!0,ref:!0,__self:!0,__source:!0};function es(e,n,t){var r,l={},i=null,o=null;t!==void 0&&(i=""+t),n.key!==void 0&&(i=""+n.key),n.ref!==void 0&&(o=n.ref);for(r in n)Ec.call(n,r)&&!Cc.hasOwnProperty(r)&&(l[r]=n[r]);if(e&&e.defaultProps)for(r in n=e.defaultProps,n)l[r]===void 0&&(l[r]=n[r]);return{$$typeof:kc,type:e,key:i,ref:o,props:l,_owner:jc.current}}el.Fragment=Sc;el.jsx=es;el.jsxs=es;Wu.exports=el;var d=Wu.exports,Ql={},ns={exports:{}},xe={},ts={exports:{}},rs={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(j,P){var z=j.length;j.push(P);e:for(;0<z;){var Q=z-1>>>1,Z=j[Q];if(0<l(Z,P))j[Q]=P,j[z]=Z,z=Q;else break e}}function t(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var P=j[0],z=j.pop();if(z!==P){j[0]=z;e:for(var Q=0,Z=j.length,bt=Z>>>1;Q<bt;){var gn=2*(Q+1)-1,yl=j[gn],yn=gn+1,er=j[yn];if(0>l(yl,z))yn<Z&&0>l(er,yl)?(j[Q]=er,j[yn]=z,Q=yn):(j[Q]=yl,j[gn]=z,Q=gn);else if(yn<Z&&0>l(er,z))j[Q]=er,j[yn]=z,Q=yn;else break e}}return P}function l(j,P){var z=j.sortIndex-P.sortIndex;return z!==0?z:j.id-P.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,u=o.now();e.unstable_now=function(){return o.now()-u}}var s=[],a=[],h=1,v=null,m=3,x=!1,k=!1,w=!1,M=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,c=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function f(j){for(var P=t(a);P!==null;){if(P.callback===null)r(a);else if(P.startTime<=j)r(a),P.sortIndex=P.expirationTime,n(s,P);else break;P=t(a)}}function g(j){if(w=!1,f(j),!k)if(t(s)!==null)k=!0,vl(S);else{var P=t(a);P!==null&&gl(g,P.startTime-j)}}function S(j,P){k=!1,w&&(w=!1,p(_),_=-1),x=!0;var z=m;try{for(f(P),v=t(s);v!==null&&(!(v.expirationTime>P)||j&&!_e());){var Q=v.callback;if(typeof Q=="function"){v.callback=null,m=v.priorityLevel;var Z=Q(v.expirationTime<=P);P=e.unstable_now(),typeof Z=="function"?v.callback=Z:v===t(s)&&r(s),f(P)}else r(s);v=t(s)}if(v!==null)var bt=!0;else{var gn=t(a);gn!==null&&gl(g,gn.startTime-P),bt=!1}return bt}finally{v=null,m=z,x=!1}}var C=!1,N=null,_=-1,W=5,L=-1;function _e(){return!(e.unstable_now()-L<W)}function st(){if(N!==null){var j=e.unstable_now();L=j;var P=!0;try{P=N(!0,j)}finally{P?at():(C=!1,N=null)}}else C=!1}var at;if(typeof c=="function")at=function(){c(st)};else if(typeof MessageChannel<"u"){var Do=new MessageChannel,tc=Do.port2;Do.port1.onmessage=st,at=function(){tc.postMessage(null)}}else at=function(){M(st,0)};function vl(j){N=j,C||(C=!0,at())}function gl(j,P){_=M(function(){j(e.unstable_now())},P)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(j){j.callback=null},e.unstable_continueExecution=function(){k||x||(k=!0,vl(S))},e.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<j?Math.floor(1e3/j):5},e.unstable_getCurrentPriorityLevel=function(){return m},e.unstable_getFirstCallbackNode=function(){return t(s)},e.unstable_next=function(j){switch(m){case 1:case 2:case 3:var P=3;break;default:P=m}var z=m;m=P;try{return j()}finally{m=z}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(j,P){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var z=m;m=j;try{return P()}finally{m=z}},e.unstable_scheduleCallback=function(j,P,z){var Q=e.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?Q+z:Q):z=Q,j){case 1:var Z=-1;break;case 2:Z=250;break;case 5:Z=1073741823;break;case 4:Z=1e4;break;default:Z=5e3}return Z=z+Z,j={id:h++,callback:P,priorityLevel:j,startTime:z,expirationTime:Z,sortIndex:-1},z>Q?(j.sortIndex=z,n(a,j),t(s)===null&&j===t(a)&&(w?(p(_),_=-1):w=!0,gl(g,z-Q))):(j.sortIndex=Z,n(s,j),k||x||(k=!0,vl(S))),j},e.unstable_shouldYield=_e,e.unstable_wrapCallback=function(j){var P=m;return function(){var z=m;m=P;try{return j.apply(this,arguments)}finally{m=z}}}})(rs);ts.exports=rs;var Nc=ts.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _c=I,ye=Nc;function y(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ls=new Set,Lt={};function Ln(e,n){qn(e,n),qn(e+"Capture",n)}function qn(e,n){for(Lt[e]=n,e=0;e<n.length;e++)ls.add(n[e])}var Qe=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Kl=Object.prototype.hasOwnProperty,Pc=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Fo={},Uo={};function zc(e){return Kl.call(Uo,e)?!0:Kl.call(Fo,e)?!1:Pc.test(e)?Uo[e]=!0:(Fo[e]=!0,!1)}function Tc(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Lc(e,n,t,r){if(n===null||typeof n>"u"||Tc(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function ae(e,n,t,r,l,i,o){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=i,this.removeEmptyString=o}var ne={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ne[e]=new ae(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];ne[n]=new ae(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ne[e]=new ae(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ne[e]=new ae(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ne[e]=new ae(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ne[e]=new ae(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ne[e]=new ae(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ne[e]=new ae(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ne[e]=new ae(e,5,!1,e.toLowerCase(),null,!1,!1)});var Bi=/[\-:]([a-z])/g;function Hi(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(Bi,Hi);ne[n]=new ae(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(Bi,Hi);ne[n]=new ae(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(Bi,Hi);ne[n]=new ae(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ne[e]=new ae(e,1,!1,e.toLowerCase(),null,!1,!1)});ne.xlinkHref=new ae("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ne[e]=new ae(e,1,!1,e.toLowerCase(),null,!0,!0)});function Wi(e,n,t,r){var l=ne.hasOwnProperty(n)?ne[n]:null;(l!==null?l.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(Lc(n,t,l,r)&&(t=null),r||l===null?zc(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):l.mustUseProperty?e[l.propertyName]=t===null?l.type===3?!1:"":t:(n=l.attributeName,r=l.attributeNamespace,t===null?e.removeAttribute(n):(l=l.type,t=l===3||l===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var Ge=_c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,tr=Symbol.for("react.element"),In=Symbol.for("react.portal"),Mn=Symbol.for("react.fragment"),Qi=Symbol.for("react.strict_mode"),Yl=Symbol.for("react.profiler"),is=Symbol.for("react.provider"),os=Symbol.for("react.context"),Ki=Symbol.for("react.forward_ref"),Xl=Symbol.for("react.suspense"),Gl=Symbol.for("react.suspense_list"),Yi=Symbol.for("react.memo"),Je=Symbol.for("react.lazy"),us=Symbol.for("react.offscreen"),$o=Symbol.iterator;function ct(e){return e===null||typeof e!="object"?null:(e=$o&&e[$o]||e["@@iterator"],typeof e=="function"?e:null)}var B=Object.assign,wl;function yt(e){if(wl===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);wl=n&&n[1]||""}return`
`+wl+e}var kl=!1;function Sl(e,n){if(!e||kl)return"";kl=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(a){var r=a}Reflect.construct(e,[],n)}else{try{n.call()}catch(a){r=a}e.call(n.prototype)}else{try{throw Error()}catch(a){r=a}e()}}catch(a){if(a&&r&&typeof a.stack=="string"){for(var l=a.stack.split(`
`),i=r.stack.split(`
`),o=l.length-1,u=i.length-1;1<=o&&0<=u&&l[o]!==i[u];)u--;for(;1<=o&&0<=u;o--,u--)if(l[o]!==i[u]){if(o!==1||u!==1)do if(o--,u--,0>u||l[o]!==i[u]){var s=`
`+l[o].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=o&&0<=u);break}}}finally{kl=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?yt(e):""}function Rc(e){switch(e.tag){case 5:return yt(e.type);case 16:return yt("Lazy");case 13:return yt("Suspense");case 19:return yt("SuspenseList");case 0:case 2:case 15:return e=Sl(e.type,!1),e;case 11:return e=Sl(e.type.render,!1),e;case 1:return e=Sl(e.type,!0),e;default:return""}}function Zl(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Mn:return"Fragment";case In:return"Portal";case Yl:return"Profiler";case Qi:return"StrictMode";case Xl:return"Suspense";case Gl:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case os:return(e.displayName||"Context")+".Consumer";case is:return(e._context.displayName||"Context")+".Provider";case Ki:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Yi:return n=e.displayName||null,n!==null?n:Zl(e.type)||"Memo";case Je:n=e._payload,e=e._init;try{return Zl(e(n))}catch{}}return null}function Dc(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Zl(n);case 8:return n===Qi?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function fn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ss(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ic(e){var n=ss(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var l=t.get,i=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function rr(e){e._valueTracker||(e._valueTracker=Ic(e))}function as(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=ss(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function Tr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Jl(e,n){var t=n.checked;return B({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function Ao(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=fn(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function cs(e,n){n=n.checked,n!=null&&Wi(e,"checked",n,!1)}function ql(e,n){cs(e,n);var t=fn(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?bl(e,n.type,t):n.hasOwnProperty("defaultValue")&&bl(e,n.type,fn(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Vo(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function bl(e,n,t){(n!=="number"||Tr(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var xt=Array.isArray;function Kn(e,n,t,r){if(e=e.options,n){n={};for(var l=0;l<t.length;l++)n["$"+t[l]]=!0;for(t=0;t<e.length;t++)l=n.hasOwnProperty("$"+e[t].value),e[t].selected!==l&&(e[t].selected=l),l&&r&&(e[t].defaultSelected=!0)}else{for(t=""+fn(t),n=null,l=0;l<e.length;l++){if(e[l].value===t){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}n!==null||e[l].disabled||(n=e[l])}n!==null&&(n.selected=!0)}}function ei(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(y(91));return B({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Bo(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(y(92));if(xt(t)){if(1<t.length)throw Error(y(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:fn(t)}}function ds(e,n){var t=fn(n.value),r=fn(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Ho(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function fs(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ni(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?fs(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var lr,ps=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,l){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,l)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(lr=lr||document.createElement("div"),lr.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=lr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function Rt(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var St={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Mc=["Webkit","ms","Moz","O"];Object.keys(St).forEach(function(e){Mc.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),St[n]=St[e]})});function ms(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||St.hasOwnProperty(e)&&St[e]?(""+n).trim():n+"px"}function hs(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,l=ms(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,l):e[t]=l}}var Oc=B({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ti(e,n){if(n){if(Oc[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(y(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(y(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(y(61))}if(n.style!=null&&typeof n.style!="object")throw Error(y(62))}}function ri(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var li=null;function Xi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ii=null,Yn=null,Xn=null;function Wo(e){if(e=Jt(e)){if(typeof ii!="function")throw Error(y(280));var n=e.stateNode;n&&(n=il(n),ii(e.stateNode,e.type,n))}}function vs(e){Yn?Xn?Xn.push(e):Xn=[e]:Yn=e}function gs(){if(Yn){var e=Yn,n=Xn;if(Xn=Yn=null,Wo(e),n)for(e=0;e<n.length;e++)Wo(n[e])}}function ys(e,n){return e(n)}function xs(){}var El=!1;function ws(e,n,t){if(El)return e(n,t);El=!0;try{return ys(e,n,t)}finally{El=!1,(Yn!==null||Xn!==null)&&(xs(),gs())}}function Dt(e,n){var t=e.stateNode;if(t===null)return null;var r=il(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(y(231,n,typeof t));return t}var oi=!1;if(Qe)try{var dt={};Object.defineProperty(dt,"passive",{get:function(){oi=!0}}),window.addEventListener("test",dt,dt),window.removeEventListener("test",dt,dt)}catch{oi=!1}function Fc(e,n,t,r,l,i,o,u,s){var a=Array.prototype.slice.call(arguments,3);try{n.apply(t,a)}catch(h){this.onError(h)}}var Et=!1,Lr=null,Rr=!1,ui=null,Uc={onError:function(e){Et=!0,Lr=e}};function $c(e,n,t,r,l,i,o,u,s){Et=!1,Lr=null,Fc.apply(Uc,arguments)}function Ac(e,n,t,r,l,i,o,u,s){if($c.apply(this,arguments),Et){if(Et){var a=Lr;Et=!1,Lr=null}else throw Error(y(198));Rr||(Rr=!0,ui=a)}}function Rn(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function ks(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Qo(e){if(Rn(e)!==e)throw Error(y(188))}function Vc(e){var n=e.alternate;if(!n){if(n=Rn(e),n===null)throw Error(y(188));return n!==e?null:e}for(var t=e,r=n;;){var l=t.return;if(l===null)break;var i=l.alternate;if(i===null){if(r=l.return,r!==null){t=r;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===t)return Qo(l),e;if(i===r)return Qo(l),n;i=i.sibling}throw Error(y(188))}if(t.return!==r.return)t=l,r=i;else{for(var o=!1,u=l.child;u;){if(u===t){o=!0,t=l,r=i;break}if(u===r){o=!0,r=l,t=i;break}u=u.sibling}if(!o){for(u=i.child;u;){if(u===t){o=!0,t=i,r=l;break}if(u===r){o=!0,r=i,t=l;break}u=u.sibling}if(!o)throw Error(y(189))}}if(t.alternate!==r)throw Error(y(190))}if(t.tag!==3)throw Error(y(188));return t.stateNode.current===t?e:n}function Ss(e){return e=Vc(e),e!==null?Es(e):null}function Es(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Es(e);if(n!==null)return n;e=e.sibling}return null}var js=ye.unstable_scheduleCallback,Ko=ye.unstable_cancelCallback,Bc=ye.unstable_shouldYield,Hc=ye.unstable_requestPaint,K=ye.unstable_now,Wc=ye.unstable_getCurrentPriorityLevel,Gi=ye.unstable_ImmediatePriority,Cs=ye.unstable_UserBlockingPriority,Dr=ye.unstable_NormalPriority,Qc=ye.unstable_LowPriority,Ns=ye.unstable_IdlePriority,nl=null,Ue=null;function Kc(e){if(Ue&&typeof Ue.onCommitFiberRoot=="function")try{Ue.onCommitFiberRoot(nl,e,void 0,(e.current.flags&128)===128)}catch{}}var Re=Math.clz32?Math.clz32:Gc,Yc=Math.log,Xc=Math.LN2;function Gc(e){return e>>>=0,e===0?32:31-(Yc(e)/Xc|0)|0}var ir=64,or=4194304;function wt(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ir(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,l=e.suspendedLanes,i=e.pingedLanes,o=t&268435455;if(o!==0){var u=o&~l;u!==0?r=wt(u):(i&=o,i!==0&&(r=wt(i)))}else o=t&~l,o!==0?r=wt(o):i!==0&&(r=wt(i));if(r===0)return 0;if(n!==0&&n!==r&&!(n&l)&&(l=r&-r,i=n&-n,l>=i||l===16&&(i&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-Re(n),l=1<<t,r|=e[t],n&=~l;return r}function Zc(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Jc(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-Re(i),u=1<<o,s=l[o];s===-1?(!(u&t)||u&r)&&(l[o]=Zc(u,n)):s<=n&&(e.expiredLanes|=u),i&=~u}}function si(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function _s(){var e=ir;return ir<<=1,!(ir&4194240)&&(ir=64),e}function jl(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Gt(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-Re(n),e[n]=t}function qc(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var l=31-Re(t),i=1<<l;n[l]=0,r[l]=-1,e[l]=-1,t&=~i}}function Zi(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-Re(t),l=1<<r;l&n|e[r]&n&&(e[r]|=n),t&=~l}}var D=0;function Ps(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var zs,Ji,Ts,Ls,Rs,ai=!1,ur=[],rn=null,ln=null,on=null,It=new Map,Mt=new Map,be=[],bc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Yo(e,n){switch(e){case"focusin":case"focusout":rn=null;break;case"dragenter":case"dragleave":ln=null;break;case"mouseover":case"mouseout":on=null;break;case"pointerover":case"pointerout":It.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Mt.delete(n.pointerId)}}function ft(e,n,t,r,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:i,targetContainers:[l]},n!==null&&(n=Jt(n),n!==null&&Ji(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}function ed(e,n,t,r,l){switch(n){case"focusin":return rn=ft(rn,e,n,t,r,l),!0;case"dragenter":return ln=ft(ln,e,n,t,r,l),!0;case"mouseover":return on=ft(on,e,n,t,r,l),!0;case"pointerover":var i=l.pointerId;return It.set(i,ft(It.get(i)||null,e,n,t,r,l)),!0;case"gotpointercapture":return i=l.pointerId,Mt.set(i,ft(Mt.get(i)||null,e,n,t,r,l)),!0}return!1}function Ds(e){var n=kn(e.target);if(n!==null){var t=Rn(n);if(t!==null){if(n=t.tag,n===13){if(n=ks(t),n!==null){e.blockedOn=n,Rs(e.priority,function(){Ts(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function wr(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=ci(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);li=r,t.target.dispatchEvent(r),li=null}else return n=Jt(t),n!==null&&Ji(n),e.blockedOn=t,!1;n.shift()}return!0}function Xo(e,n,t){wr(e)&&t.delete(n)}function nd(){ai=!1,rn!==null&&wr(rn)&&(rn=null),ln!==null&&wr(ln)&&(ln=null),on!==null&&wr(on)&&(on=null),It.forEach(Xo),Mt.forEach(Xo)}function pt(e,n){e.blockedOn===n&&(e.blockedOn=null,ai||(ai=!0,ye.unstable_scheduleCallback(ye.unstable_NormalPriority,nd)))}function Ot(e){function n(l){return pt(l,e)}if(0<ur.length){pt(ur[0],e);for(var t=1;t<ur.length;t++){var r=ur[t];r.blockedOn===e&&(r.blockedOn=null)}}for(rn!==null&&pt(rn,e),ln!==null&&pt(ln,e),on!==null&&pt(on,e),It.forEach(n),Mt.forEach(n),t=0;t<be.length;t++)r=be[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<be.length&&(t=be[0],t.blockedOn===null);)Ds(t),t.blockedOn===null&&be.shift()}var Gn=Ge.ReactCurrentBatchConfig,Mr=!0;function td(e,n,t,r){var l=D,i=Gn.transition;Gn.transition=null;try{D=1,qi(e,n,t,r)}finally{D=l,Gn.transition=i}}function rd(e,n,t,r){var l=D,i=Gn.transition;Gn.transition=null;try{D=4,qi(e,n,t,r)}finally{D=l,Gn.transition=i}}function qi(e,n,t,r){if(Mr){var l=ci(e,n,t,r);if(l===null)Il(e,n,r,Or,t),Yo(e,r);else if(ed(l,e,n,t,r))r.stopPropagation();else if(Yo(e,r),n&4&&-1<bc.indexOf(e)){for(;l!==null;){var i=Jt(l);if(i!==null&&zs(i),i=ci(e,n,t,r),i===null&&Il(e,n,r,Or,t),i===l)break;l=i}l!==null&&r.stopPropagation()}else Il(e,n,r,null,t)}}var Or=null;function ci(e,n,t,r){if(Or=null,e=Xi(r),e=kn(e),e!==null)if(n=Rn(e),n===null)e=null;else if(t=n.tag,t===13){if(e=ks(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Or=e,null}function Is(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Wc()){case Gi:return 1;case Cs:return 4;case Dr:case Qc:return 16;case Ns:return 536870912;default:return 16}default:return 16}}var nn=null,bi=null,kr=null;function Ms(){if(kr)return kr;var e,n=bi,t=n.length,r,l="value"in nn?nn.value:nn.textContent,i=l.length;for(e=0;e<t&&n[e]===l[e];e++);var o=t-e;for(r=1;r<=o&&n[t-r]===l[i-r];r++);return kr=l.slice(e,1<r?1-r:void 0)}function Sr(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function sr(){return!0}function Go(){return!1}function we(e){function n(t,r,l,i,o){this._reactName=t,this._targetInst=l,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(t=e[u],this[u]=t?t(i):i[u]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?sr:Go,this.isPropagationStopped=Go,this}return B(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=sr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=sr)},persist:function(){},isPersistent:sr}),n}var ot={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},eo=we(ot),Zt=B({},ot,{view:0,detail:0}),ld=we(Zt),Cl,Nl,mt,tl=B({},Zt,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:no,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==mt&&(mt&&e.type==="mousemove"?(Cl=e.screenX-mt.screenX,Nl=e.screenY-mt.screenY):Nl=Cl=0,mt=e),Cl)},movementY:function(e){return"movementY"in e?e.movementY:Nl}}),Zo=we(tl),id=B({},tl,{dataTransfer:0}),od=we(id),ud=B({},Zt,{relatedTarget:0}),_l=we(ud),sd=B({},ot,{animationName:0,elapsedTime:0,pseudoElement:0}),ad=we(sd),cd=B({},ot,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),dd=we(cd),fd=B({},ot,{data:0}),Jo=we(fd),pd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},md={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},hd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vd(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=hd[e])?!!n[e]:!1}function no(){return vd}var gd=B({},Zt,{key:function(e){if(e.key){var n=pd[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Sr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?md[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:no,charCode:function(e){return e.type==="keypress"?Sr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Sr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),yd=we(gd),xd=B({},tl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qo=we(xd),wd=B({},Zt,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:no}),kd=we(wd),Sd=B({},ot,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ed=we(Sd),jd=B({},tl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Cd=we(jd),Nd=[9,13,27,32],to=Qe&&"CompositionEvent"in window,jt=null;Qe&&"documentMode"in document&&(jt=document.documentMode);var _d=Qe&&"TextEvent"in window&&!jt,Os=Qe&&(!to||jt&&8<jt&&11>=jt),bo=String.fromCharCode(32),eu=!1;function Fs(e,n){switch(e){case"keyup":return Nd.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Us(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var On=!1;function Pd(e,n){switch(e){case"compositionend":return Us(n);case"keypress":return n.which!==32?null:(eu=!0,bo);case"textInput":return e=n.data,e===bo&&eu?null:e;default:return null}}function zd(e,n){if(On)return e==="compositionend"||!to&&Fs(e,n)?(e=Ms(),kr=bi=nn=null,On=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Os&&n.locale!=="ko"?null:n.data;default:return null}}var Td={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nu(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Td[e.type]:n==="textarea"}function $s(e,n,t,r){vs(r),n=Fr(n,"onChange"),0<n.length&&(t=new eo("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Ct=null,Ft=null;function Ld(e){Zs(e,0)}function rl(e){var n=$n(e);if(as(n))return e}function Rd(e,n){if(e==="change")return n}var As=!1;if(Qe){var Pl;if(Qe){var zl="oninput"in document;if(!zl){var tu=document.createElement("div");tu.setAttribute("oninput","return;"),zl=typeof tu.oninput=="function"}Pl=zl}else Pl=!1;As=Pl&&(!document.documentMode||9<document.documentMode)}function ru(){Ct&&(Ct.detachEvent("onpropertychange",Vs),Ft=Ct=null)}function Vs(e){if(e.propertyName==="value"&&rl(Ft)){var n=[];$s(n,Ft,e,Xi(e)),ws(Ld,n)}}function Dd(e,n,t){e==="focusin"?(ru(),Ct=n,Ft=t,Ct.attachEvent("onpropertychange",Vs)):e==="focusout"&&ru()}function Id(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return rl(Ft)}function Md(e,n){if(e==="click")return rl(n)}function Od(e,n){if(e==="input"||e==="change")return rl(n)}function Fd(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Ie=typeof Object.is=="function"?Object.is:Fd;function Ut(e,n){if(Ie(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var l=t[r];if(!Kl.call(n,l)||!Ie(e[l],n[l]))return!1}return!0}function lu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function iu(e,n){var t=lu(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=lu(t)}}function Bs(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Bs(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Hs(){for(var e=window,n=Tr();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Tr(e.document)}return n}function ro(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Ud(e){var n=Hs(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&Bs(t.ownerDocument.documentElement,t)){if(r!==null&&ro(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var l=t.textContent.length,i=Math.min(r.start,l);r=r.end===void 0?i:Math.min(r.end,l),!e.extend&&i>r&&(l=r,r=i,i=l),l=iu(t,i);var o=iu(t,r);l&&o&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(n=n.createRange(),n.setStart(l.node,l.offset),e.removeAllRanges(),i>r?(e.addRange(n),e.extend(o.node,o.offset)):(n.setEnd(o.node,o.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var $d=Qe&&"documentMode"in document&&11>=document.documentMode,Fn=null,di=null,Nt=null,fi=!1;function ou(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;fi||Fn==null||Fn!==Tr(r)||(r=Fn,"selectionStart"in r&&ro(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Nt&&Ut(Nt,r)||(Nt=r,r=Fr(di,"onSelect"),0<r.length&&(n=new eo("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Fn)))}function ar(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Un={animationend:ar("Animation","AnimationEnd"),animationiteration:ar("Animation","AnimationIteration"),animationstart:ar("Animation","AnimationStart"),transitionend:ar("Transition","TransitionEnd")},Tl={},Ws={};Qe&&(Ws=document.createElement("div").style,"AnimationEvent"in window||(delete Un.animationend.animation,delete Un.animationiteration.animation,delete Un.animationstart.animation),"TransitionEvent"in window||delete Un.transitionend.transition);function ll(e){if(Tl[e])return Tl[e];if(!Un[e])return e;var n=Un[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Ws)return Tl[e]=n[t];return e}var Qs=ll("animationend"),Ks=ll("animationiteration"),Ys=ll("animationstart"),Xs=ll("transitionend"),Gs=new Map,uu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function mn(e,n){Gs.set(e,n),Ln(n,[e])}for(var Ll=0;Ll<uu.length;Ll++){var Rl=uu[Ll],Ad=Rl.toLowerCase(),Vd=Rl[0].toUpperCase()+Rl.slice(1);mn(Ad,"on"+Vd)}mn(Qs,"onAnimationEnd");mn(Ks,"onAnimationIteration");mn(Ys,"onAnimationStart");mn("dblclick","onDoubleClick");mn("focusin","onFocus");mn("focusout","onBlur");mn(Xs,"onTransitionEnd");qn("onMouseEnter",["mouseout","mouseover"]);qn("onMouseLeave",["mouseout","mouseover"]);qn("onPointerEnter",["pointerout","pointerover"]);qn("onPointerLeave",["pointerout","pointerover"]);Ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ln("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var kt="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Bd=new Set("cancel close invalid load scroll toggle".split(" ").concat(kt));function su(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,Ac(r,n,void 0,e),e.currentTarget=null}function Zs(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],l=r.event;r=r.listeners;e:{var i=void 0;if(n)for(var o=r.length-1;0<=o;o--){var u=r[o],s=u.instance,a=u.currentTarget;if(u=u.listener,s!==i&&l.isPropagationStopped())break e;su(l,u,a),i=s}else for(o=0;o<r.length;o++){if(u=r[o],s=u.instance,a=u.currentTarget,u=u.listener,s!==i&&l.isPropagationStopped())break e;su(l,u,a),i=s}}}if(Rr)throw e=ui,Rr=!1,ui=null,e}function F(e,n){var t=n[gi];t===void 0&&(t=n[gi]=new Set);var r=e+"__bubble";t.has(r)||(Js(n,e,2,!1),t.add(r))}function Dl(e,n,t){var r=0;n&&(r|=4),Js(t,e,r,n)}var cr="_reactListening"+Math.random().toString(36).slice(2);function $t(e){if(!e[cr]){e[cr]=!0,ls.forEach(function(t){t!=="selectionchange"&&(Bd.has(t)||Dl(t,!1,e),Dl(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[cr]||(n[cr]=!0,Dl("selectionchange",!1,n))}}function Js(e,n,t,r){switch(Is(n)){case 1:var l=td;break;case 4:l=rd;break;default:l=qi}t=l.bind(null,n,t,e),l=void 0,!oi||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(n,t,{capture:!0,passive:l}):e.addEventListener(n,t,!0):l!==void 0?e.addEventListener(n,t,{passive:l}):e.addEventListener(n,t,!1)}function Il(e,n,t,r,l){var i=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var u=r.stateNode.containerInfo;if(u===l||u.nodeType===8&&u.parentNode===l)break;if(o===4)for(o=r.return;o!==null;){var s=o.tag;if((s===3||s===4)&&(s=o.stateNode.containerInfo,s===l||s.nodeType===8&&s.parentNode===l))return;o=o.return}for(;u!==null;){if(o=kn(u),o===null)return;if(s=o.tag,s===5||s===6){r=i=o;continue e}u=u.parentNode}}r=r.return}ws(function(){var a=i,h=Xi(t),v=[];e:{var m=Gs.get(e);if(m!==void 0){var x=eo,k=e;switch(e){case"keypress":if(Sr(t)===0)break e;case"keydown":case"keyup":x=yd;break;case"focusin":k="focus",x=_l;break;case"focusout":k="blur",x=_l;break;case"beforeblur":case"afterblur":x=_l;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=Zo;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=od;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=kd;break;case Qs:case Ks:case Ys:x=ad;break;case Xs:x=Ed;break;case"scroll":x=ld;break;case"wheel":x=Cd;break;case"copy":case"cut":case"paste":x=dd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=qo}var w=(n&4)!==0,M=!w&&e==="scroll",p=w?m!==null?m+"Capture":null:m;w=[];for(var c=a,f;c!==null;){f=c;var g=f.stateNode;if(f.tag===5&&g!==null&&(f=g,p!==null&&(g=Dt(c,p),g!=null&&w.push(At(c,g,f)))),M)break;c=c.return}0<w.length&&(m=new x(m,k,null,t,h),v.push({event:m,listeners:w}))}}if(!(n&7)){e:{if(m=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",m&&t!==li&&(k=t.relatedTarget||t.fromElement)&&(kn(k)||k[Ke]))break e;if((x||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,x?(k=t.relatedTarget||t.toElement,x=a,k=k?kn(k):null,k!==null&&(M=Rn(k),k!==M||k.tag!==5&&k.tag!==6)&&(k=null)):(x=null,k=a),x!==k)){if(w=Zo,g="onMouseLeave",p="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(w=qo,g="onPointerLeave",p="onPointerEnter",c="pointer"),M=x==null?m:$n(x),f=k==null?m:$n(k),m=new w(g,c+"leave",x,t,h),m.target=M,m.relatedTarget=f,g=null,kn(h)===a&&(w=new w(p,c+"enter",k,t,h),w.target=f,w.relatedTarget=M,g=w),M=g,x&&k)n:{for(w=x,p=k,c=0,f=w;f;f=Dn(f))c++;for(f=0,g=p;g;g=Dn(g))f++;for(;0<c-f;)w=Dn(w),c--;for(;0<f-c;)p=Dn(p),f--;for(;c--;){if(w===p||p!==null&&w===p.alternate)break n;w=Dn(w),p=Dn(p)}w=null}else w=null;x!==null&&au(v,m,x,w,!1),k!==null&&M!==null&&au(v,M,k,w,!0)}}e:{if(m=a?$n(a):window,x=m.nodeName&&m.nodeName.toLowerCase(),x==="select"||x==="input"&&m.type==="file")var S=Rd;else if(nu(m))if(As)S=Od;else{S=Id;var C=Dd}else(x=m.nodeName)&&x.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(S=Md);if(S&&(S=S(e,a))){$s(v,S,t,h);break e}C&&C(e,m,a),e==="focusout"&&(C=m._wrapperState)&&C.controlled&&m.type==="number"&&bl(m,"number",m.value)}switch(C=a?$n(a):window,e){case"focusin":(nu(C)||C.contentEditable==="true")&&(Fn=C,di=a,Nt=null);break;case"focusout":Nt=di=Fn=null;break;case"mousedown":fi=!0;break;case"contextmenu":case"mouseup":case"dragend":fi=!1,ou(v,t,h);break;case"selectionchange":if($d)break;case"keydown":case"keyup":ou(v,t,h)}var N;if(to)e:{switch(e){case"compositionstart":var _="onCompositionStart";break e;case"compositionend":_="onCompositionEnd";break e;case"compositionupdate":_="onCompositionUpdate";break e}_=void 0}else On?Fs(e,t)&&(_="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(_="onCompositionStart");_&&(Os&&t.locale!=="ko"&&(On||_!=="onCompositionStart"?_==="onCompositionEnd"&&On&&(N=Ms()):(nn=h,bi="value"in nn?nn.value:nn.textContent,On=!0)),C=Fr(a,_),0<C.length&&(_=new Jo(_,e,null,t,h),v.push({event:_,listeners:C}),N?_.data=N:(N=Us(t),N!==null&&(_.data=N)))),(N=_d?Pd(e,t):zd(e,t))&&(a=Fr(a,"onBeforeInput"),0<a.length&&(h=new Jo("onBeforeInput","beforeinput",null,t,h),v.push({event:h,listeners:a}),h.data=N))}Zs(v,n)})}function At(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Fr(e,n){for(var t=n+"Capture",r=[];e!==null;){var l=e,i=l.stateNode;l.tag===5&&i!==null&&(l=i,i=Dt(e,t),i!=null&&r.unshift(At(e,i,l)),i=Dt(e,n),i!=null&&r.push(At(e,i,l))),e=e.return}return r}function Dn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function au(e,n,t,r,l){for(var i=n._reactName,o=[];t!==null&&t!==r;){var u=t,s=u.alternate,a=u.stateNode;if(s!==null&&s===r)break;u.tag===5&&a!==null&&(u=a,l?(s=Dt(t,i),s!=null&&o.unshift(At(t,s,u))):l||(s=Dt(t,i),s!=null&&o.push(At(t,s,u)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var Hd=/\r\n?/g,Wd=/\u0000|\uFFFD/g;function cu(e){return(typeof e=="string"?e:""+e).replace(Hd,`
`).replace(Wd,"")}function dr(e,n,t){if(n=cu(n),cu(e)!==n&&t)throw Error(y(425))}function Ur(){}var pi=null,mi=null;function hi(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var vi=typeof setTimeout=="function"?setTimeout:void 0,Qd=typeof clearTimeout=="function"?clearTimeout:void 0,du=typeof Promise=="function"?Promise:void 0,Kd=typeof queueMicrotask=="function"?queueMicrotask:typeof du<"u"?function(e){return du.resolve(null).then(e).catch(Yd)}:vi;function Yd(e){setTimeout(function(){throw e})}function Ml(e,n){var t=n,r=0;do{var l=t.nextSibling;if(e.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(r===0){e.removeChild(l),Ot(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=l}while(t);Ot(n)}function un(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function fu(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var ut=Math.random().toString(36).slice(2),Fe="__reactFiber$"+ut,Vt="__reactProps$"+ut,Ke="__reactContainer$"+ut,gi="__reactEvents$"+ut,Xd="__reactListeners$"+ut,Gd="__reactHandles$"+ut;function kn(e){var n=e[Fe];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Ke]||t[Fe]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=fu(e);e!==null;){if(t=e[Fe])return t;e=fu(e)}return n}e=t,t=e.parentNode}return null}function Jt(e){return e=e[Fe]||e[Ke],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function $n(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(y(33))}function il(e){return e[Vt]||null}var yi=[],An=-1;function hn(e){return{current:e}}function U(e){0>An||(e.current=yi[An],yi[An]=null,An--)}function O(e,n){An++,yi[An]=e.current,e.current=n}var pn={},ie=hn(pn),fe=hn(!1),Nn=pn;function bn(e,n){var t=e.type.contextTypes;if(!t)return pn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var l={},i;for(i in t)l[i]=n[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=l),l}function pe(e){return e=e.childContextTypes,e!=null}function $r(){U(fe),U(ie)}function pu(e,n,t){if(ie.current!==pn)throw Error(y(168));O(ie,n),O(fe,t)}function qs(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var l in r)if(!(l in n))throw Error(y(108,Dc(e)||"Unknown",l));return B({},t,r)}function Ar(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||pn,Nn=ie.current,O(ie,e),O(fe,fe.current),!0}function mu(e,n,t){var r=e.stateNode;if(!r)throw Error(y(169));t?(e=qs(e,n,Nn),r.__reactInternalMemoizedMergedChildContext=e,U(fe),U(ie),O(ie,e)):U(fe),O(fe,t)}var Ve=null,ol=!1,Ol=!1;function bs(e){Ve===null?Ve=[e]:Ve.push(e)}function Zd(e){ol=!0,bs(e)}function vn(){if(!Ol&&Ve!==null){Ol=!0;var e=0,n=D;try{var t=Ve;for(D=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}Ve=null,ol=!1}catch(l){throw Ve!==null&&(Ve=Ve.slice(e+1)),js(Gi,vn),l}finally{D=n,Ol=!1}}return null}var Vn=[],Bn=0,Vr=null,Br=0,ke=[],Se=0,_n=null,Be=1,He="";function xn(e,n){Vn[Bn++]=Br,Vn[Bn++]=Vr,Vr=e,Br=n}function ea(e,n,t){ke[Se++]=Be,ke[Se++]=He,ke[Se++]=_n,_n=e;var r=Be;e=He;var l=32-Re(r)-1;r&=~(1<<l),t+=1;var i=32-Re(n)+l;if(30<i){var o=l-l%5;i=(r&(1<<o)-1).toString(32),r>>=o,l-=o,Be=1<<32-Re(n)+l|t<<l|r,He=i+e}else Be=1<<i|t<<l|r,He=e}function lo(e){e.return!==null&&(xn(e,1),ea(e,1,0))}function io(e){for(;e===Vr;)Vr=Vn[--Bn],Vn[Bn]=null,Br=Vn[--Bn],Vn[Bn]=null;for(;e===_n;)_n=ke[--Se],ke[Se]=null,He=ke[--Se],ke[Se]=null,Be=ke[--Se],ke[Se]=null}var ge=null,ve=null,$=!1,Le=null;function na(e,n){var t=Ee(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function hu(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,ge=e,ve=un(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,ge=e,ve=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=_n!==null?{id:Be,overflow:He}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=Ee(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,ge=e,ve=null,!0):!1;default:return!1}}function xi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function wi(e){if($){var n=ve;if(n){var t=n;if(!hu(e,n)){if(xi(e))throw Error(y(418));n=un(t.nextSibling);var r=ge;n&&hu(e,n)?na(r,t):(e.flags=e.flags&-4097|2,$=!1,ge=e)}}else{if(xi(e))throw Error(y(418));e.flags=e.flags&-4097|2,$=!1,ge=e}}}function vu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;ge=e}function fr(e){if(e!==ge)return!1;if(!$)return vu(e),$=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!hi(e.type,e.memoizedProps)),n&&(n=ve)){if(xi(e))throw ta(),Error(y(418));for(;n;)na(e,n),n=un(n.nextSibling)}if(vu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){ve=un(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}ve=null}}else ve=ge?un(e.stateNode.nextSibling):null;return!0}function ta(){for(var e=ve;e;)e=un(e.nextSibling)}function et(){ve=ge=null,$=!1}function oo(e){Le===null?Le=[e]:Le.push(e)}var Jd=Ge.ReactCurrentBatchConfig;function ht(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(y(309));var r=t.stateNode}if(!r)throw Error(y(147,e));var l=r,i=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===i?n.ref:(n=function(o){var u=l.refs;o===null?delete u[i]:u[i]=o},n._stringRef=i,n)}if(typeof e!="string")throw Error(y(284));if(!t._owner)throw Error(y(290,e))}return e}function pr(e,n){throw e=Object.prototype.toString.call(n),Error(y(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function gu(e){var n=e._init;return n(e._payload)}function ra(e){function n(p,c){if(e){var f=p.deletions;f===null?(p.deletions=[c],p.flags|=16):f.push(c)}}function t(p,c){if(!e)return null;for(;c!==null;)n(p,c),c=c.sibling;return null}function r(p,c){for(p=new Map;c!==null;)c.key!==null?p.set(c.key,c):p.set(c.index,c),c=c.sibling;return p}function l(p,c){return p=dn(p,c),p.index=0,p.sibling=null,p}function i(p,c,f){return p.index=f,e?(f=p.alternate,f!==null?(f=f.index,f<c?(p.flags|=2,c):f):(p.flags|=2,c)):(p.flags|=1048576,c)}function o(p){return e&&p.alternate===null&&(p.flags|=2),p}function u(p,c,f,g){return c===null||c.tag!==6?(c=Hl(f,p.mode,g),c.return=p,c):(c=l(c,f),c.return=p,c)}function s(p,c,f,g){var S=f.type;return S===Mn?h(p,c,f.props.children,g,f.key):c!==null&&(c.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Je&&gu(S)===c.type)?(g=l(c,f.props),g.ref=ht(p,c,f),g.return=p,g):(g=zr(f.type,f.key,f.props,null,p.mode,g),g.ref=ht(p,c,f),g.return=p,g)}function a(p,c,f,g){return c===null||c.tag!==4||c.stateNode.containerInfo!==f.containerInfo||c.stateNode.implementation!==f.implementation?(c=Wl(f,p.mode,g),c.return=p,c):(c=l(c,f.children||[]),c.return=p,c)}function h(p,c,f,g,S){return c===null||c.tag!==7?(c=Cn(f,p.mode,g,S),c.return=p,c):(c=l(c,f),c.return=p,c)}function v(p,c,f){if(typeof c=="string"&&c!==""||typeof c=="number")return c=Hl(""+c,p.mode,f),c.return=p,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case tr:return f=zr(c.type,c.key,c.props,null,p.mode,f),f.ref=ht(p,null,c),f.return=p,f;case In:return c=Wl(c,p.mode,f),c.return=p,c;case Je:var g=c._init;return v(p,g(c._payload),f)}if(xt(c)||ct(c))return c=Cn(c,p.mode,f,null),c.return=p,c;pr(p,c)}return null}function m(p,c,f,g){var S=c!==null?c.key:null;if(typeof f=="string"&&f!==""||typeof f=="number")return S!==null?null:u(p,c,""+f,g);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case tr:return f.key===S?s(p,c,f,g):null;case In:return f.key===S?a(p,c,f,g):null;case Je:return S=f._init,m(p,c,S(f._payload),g)}if(xt(f)||ct(f))return S!==null?null:h(p,c,f,g,null);pr(p,f)}return null}function x(p,c,f,g,S){if(typeof g=="string"&&g!==""||typeof g=="number")return p=p.get(f)||null,u(c,p,""+g,S);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case tr:return p=p.get(g.key===null?f:g.key)||null,s(c,p,g,S);case In:return p=p.get(g.key===null?f:g.key)||null,a(c,p,g,S);case Je:var C=g._init;return x(p,c,f,C(g._payload),S)}if(xt(g)||ct(g))return p=p.get(f)||null,h(c,p,g,S,null);pr(c,g)}return null}function k(p,c,f,g){for(var S=null,C=null,N=c,_=c=0,W=null;N!==null&&_<f.length;_++){N.index>_?(W=N,N=null):W=N.sibling;var L=m(p,N,f[_],g);if(L===null){N===null&&(N=W);break}e&&N&&L.alternate===null&&n(p,N),c=i(L,c,_),C===null?S=L:C.sibling=L,C=L,N=W}if(_===f.length)return t(p,N),$&&xn(p,_),S;if(N===null){for(;_<f.length;_++)N=v(p,f[_],g),N!==null&&(c=i(N,c,_),C===null?S=N:C.sibling=N,C=N);return $&&xn(p,_),S}for(N=r(p,N);_<f.length;_++)W=x(N,p,_,f[_],g),W!==null&&(e&&W.alternate!==null&&N.delete(W.key===null?_:W.key),c=i(W,c,_),C===null?S=W:C.sibling=W,C=W);return e&&N.forEach(function(_e){return n(p,_e)}),$&&xn(p,_),S}function w(p,c,f,g){var S=ct(f);if(typeof S!="function")throw Error(y(150));if(f=S.call(f),f==null)throw Error(y(151));for(var C=S=null,N=c,_=c=0,W=null,L=f.next();N!==null&&!L.done;_++,L=f.next()){N.index>_?(W=N,N=null):W=N.sibling;var _e=m(p,N,L.value,g);if(_e===null){N===null&&(N=W);break}e&&N&&_e.alternate===null&&n(p,N),c=i(_e,c,_),C===null?S=_e:C.sibling=_e,C=_e,N=W}if(L.done)return t(p,N),$&&xn(p,_),S;if(N===null){for(;!L.done;_++,L=f.next())L=v(p,L.value,g),L!==null&&(c=i(L,c,_),C===null?S=L:C.sibling=L,C=L);return $&&xn(p,_),S}for(N=r(p,N);!L.done;_++,L=f.next())L=x(N,p,_,L.value,g),L!==null&&(e&&L.alternate!==null&&N.delete(L.key===null?_:L.key),c=i(L,c,_),C===null?S=L:C.sibling=L,C=L);return e&&N.forEach(function(st){return n(p,st)}),$&&xn(p,_),S}function M(p,c,f,g){if(typeof f=="object"&&f!==null&&f.type===Mn&&f.key===null&&(f=f.props.children),typeof f=="object"&&f!==null){switch(f.$$typeof){case tr:e:{for(var S=f.key,C=c;C!==null;){if(C.key===S){if(S=f.type,S===Mn){if(C.tag===7){t(p,C.sibling),c=l(C,f.props.children),c.return=p,p=c;break e}}else if(C.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Je&&gu(S)===C.type){t(p,C.sibling),c=l(C,f.props),c.ref=ht(p,C,f),c.return=p,p=c;break e}t(p,C);break}else n(p,C);C=C.sibling}f.type===Mn?(c=Cn(f.props.children,p.mode,g,f.key),c.return=p,p=c):(g=zr(f.type,f.key,f.props,null,p.mode,g),g.ref=ht(p,c,f),g.return=p,p=g)}return o(p);case In:e:{for(C=f.key;c!==null;){if(c.key===C)if(c.tag===4&&c.stateNode.containerInfo===f.containerInfo&&c.stateNode.implementation===f.implementation){t(p,c.sibling),c=l(c,f.children||[]),c.return=p,p=c;break e}else{t(p,c);break}else n(p,c);c=c.sibling}c=Wl(f,p.mode,g),c.return=p,p=c}return o(p);case Je:return C=f._init,M(p,c,C(f._payload),g)}if(xt(f))return k(p,c,f,g);if(ct(f))return w(p,c,f,g);pr(p,f)}return typeof f=="string"&&f!==""||typeof f=="number"?(f=""+f,c!==null&&c.tag===6?(t(p,c.sibling),c=l(c,f),c.return=p,p=c):(t(p,c),c=Hl(f,p.mode,g),c.return=p,p=c),o(p)):t(p,c)}return M}var nt=ra(!0),la=ra(!1),Hr=hn(null),Wr=null,Hn=null,uo=null;function so(){uo=Hn=Wr=null}function ao(e){var n=Hr.current;U(Hr),e._currentValue=n}function ki(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function Zn(e,n){Wr=e,uo=Hn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(de=!0),e.firstContext=null)}function Ce(e){var n=e._currentValue;if(uo!==e)if(e={context:e,memoizedValue:n,next:null},Hn===null){if(Wr===null)throw Error(y(308));Hn=e,Wr.dependencies={lanes:0,firstContext:e}}else Hn=Hn.next=e;return n}var Sn=null;function co(e){Sn===null?Sn=[e]:Sn.push(e)}function ia(e,n,t,r){var l=n.interleaved;return l===null?(t.next=t,co(n)):(t.next=l.next,l.next=t),n.interleaved=t,Ye(e,r)}function Ye(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var qe=!1;function fo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function oa(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function We(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function sn(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,R&2){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,Ye(e,t)}return l=r.interleaved,l===null?(n.next=n,co(r)):(n.next=l.next,l.next=n),r.interleaved=n,Ye(e,t)}function Er(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Zi(e,t)}}function yu(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var l=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};i===null?l=i=o:i=i.next=o,t=t.next}while(t!==null);i===null?l=i=n:i=i.next=n}else l=i=n;t={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function Qr(e,n,t,r){var l=e.updateQueue;qe=!1;var i=l.firstBaseUpdate,o=l.lastBaseUpdate,u=l.shared.pending;if(u!==null){l.shared.pending=null;var s=u,a=s.next;s.next=null,o===null?i=a:o.next=a,o=s;var h=e.alternate;h!==null&&(h=h.updateQueue,u=h.lastBaseUpdate,u!==o&&(u===null?h.firstBaseUpdate=a:u.next=a,h.lastBaseUpdate=s))}if(i!==null){var v=l.baseState;o=0,h=a=s=null,u=i;do{var m=u.lane,x=u.eventTime;if((r&m)===m){h!==null&&(h=h.next={eventTime:x,lane:0,tag:u.tag,payload:u.payload,callback:u.callback,next:null});e:{var k=e,w=u;switch(m=n,x=t,w.tag){case 1:if(k=w.payload,typeof k=="function"){v=k.call(x,v,m);break e}v=k;break e;case 3:k.flags=k.flags&-65537|128;case 0:if(k=w.payload,m=typeof k=="function"?k.call(x,v,m):k,m==null)break e;v=B({},v,m);break e;case 2:qe=!0}}u.callback!==null&&u.lane!==0&&(e.flags|=64,m=l.effects,m===null?l.effects=[u]:m.push(u))}else x={eventTime:x,lane:m,tag:u.tag,payload:u.payload,callback:u.callback,next:null},h===null?(a=h=x,s=v):h=h.next=x,o|=m;if(u=u.next,u===null){if(u=l.shared.pending,u===null)break;m=u,u=m.next,m.next=null,l.lastBaseUpdate=m,l.shared.pending=null}}while(1);if(h===null&&(s=v),l.baseState=s,l.firstBaseUpdate=a,l.lastBaseUpdate=h,n=l.shared.interleaved,n!==null){l=n;do o|=l.lane,l=l.next;while(l!==n)}else i===null&&(l.shared.lanes=0);zn|=o,e.lanes=o,e.memoizedState=v}}function xu(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],l=r.callback;if(l!==null){if(r.callback=null,r=t,typeof l!="function")throw Error(y(191,l));l.call(r)}}}var qt={},$e=hn(qt),Bt=hn(qt),Ht=hn(qt);function En(e){if(e===qt)throw Error(y(174));return e}function po(e,n){switch(O(Ht,n),O(Bt,e),O($e,qt),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:ni(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=ni(n,e)}U($e),O($e,n)}function tt(){U($e),U(Bt),U(Ht)}function ua(e){En(Ht.current);var n=En($e.current),t=ni(n,e.type);n!==t&&(O(Bt,e),O($e,t))}function mo(e){Bt.current===e&&(U($e),U(Bt))}var A=hn(0);function Kr(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Fl=[];function ho(){for(var e=0;e<Fl.length;e++)Fl[e]._workInProgressVersionPrimary=null;Fl.length=0}var jr=Ge.ReactCurrentDispatcher,Ul=Ge.ReactCurrentBatchConfig,Pn=0,V=null,X=null,J=null,Yr=!1,_t=!1,Wt=0,qd=0;function te(){throw Error(y(321))}function vo(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Ie(e[t],n[t]))return!1;return!0}function go(e,n,t,r,l,i){if(Pn=i,V=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,jr.current=e===null||e.memoizedState===null?tf:rf,e=t(r,l),_t){i=0;do{if(_t=!1,Wt=0,25<=i)throw Error(y(301));i+=1,J=X=null,n.updateQueue=null,jr.current=lf,e=t(r,l)}while(_t)}if(jr.current=Xr,n=X!==null&&X.next!==null,Pn=0,J=X=V=null,Yr=!1,n)throw Error(y(300));return e}function yo(){var e=Wt!==0;return Wt=0,e}function Oe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return J===null?V.memoizedState=J=e:J=J.next=e,J}function Ne(){if(X===null){var e=V.alternate;e=e!==null?e.memoizedState:null}else e=X.next;var n=J===null?V.memoizedState:J.next;if(n!==null)J=n,X=e;else{if(e===null)throw Error(y(310));X=e,e={memoizedState:X.memoizedState,baseState:X.baseState,baseQueue:X.baseQueue,queue:X.queue,next:null},J===null?V.memoizedState=J=e:J=J.next=e}return J}function Qt(e,n){return typeof n=="function"?n(e):n}function $l(e){var n=Ne(),t=n.queue;if(t===null)throw Error(y(311));t.lastRenderedReducer=e;var r=X,l=r.baseQueue,i=t.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}r.baseQueue=l=i,t.pending=null}if(l!==null){i=l.next,r=r.baseState;var u=o=null,s=null,a=i;do{var h=a.lane;if((Pn&h)===h)s!==null&&(s=s.next={lane:0,action:a.action,hasEagerState:a.hasEagerState,eagerState:a.eagerState,next:null}),r=a.hasEagerState?a.eagerState:e(r,a.action);else{var v={lane:h,action:a.action,hasEagerState:a.hasEagerState,eagerState:a.eagerState,next:null};s===null?(u=s=v,o=r):s=s.next=v,V.lanes|=h,zn|=h}a=a.next}while(a!==null&&a!==i);s===null?o=r:s.next=u,Ie(r,n.memoizedState)||(de=!0),n.memoizedState=r,n.baseState=o,n.baseQueue=s,t.lastRenderedState=r}if(e=t.interleaved,e!==null){l=e;do i=l.lane,V.lanes|=i,zn|=i,l=l.next;while(l!==e)}else l===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function Al(e){var n=Ne(),t=n.queue;if(t===null)throw Error(y(311));t.lastRenderedReducer=e;var r=t.dispatch,l=t.pending,i=n.memoizedState;if(l!==null){t.pending=null;var o=l=l.next;do i=e(i,o.action),o=o.next;while(o!==l);Ie(i,n.memoizedState)||(de=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,r]}function sa(){}function aa(e,n){var t=V,r=Ne(),l=n(),i=!Ie(r.memoizedState,l);if(i&&(r.memoizedState=l,de=!0),r=r.queue,xo(fa.bind(null,t,r,e),[e]),r.getSnapshot!==n||i||J!==null&&J.memoizedState.tag&1){if(t.flags|=2048,Kt(9,da.bind(null,t,r,l,n),void 0,null),q===null)throw Error(y(349));Pn&30||ca(t,n,l)}return l}function ca(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=V.updateQueue,n===null?(n={lastEffect:null,stores:null},V.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function da(e,n,t,r){n.value=t,n.getSnapshot=r,pa(n)&&ma(e)}function fa(e,n,t){return t(function(){pa(n)&&ma(e)})}function pa(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Ie(e,t)}catch{return!0}}function ma(e){var n=Ye(e,1);n!==null&&De(n,e,1,-1)}function wu(e){var n=Oe();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Qt,lastRenderedState:e},n.queue=e,e=e.dispatch=nf.bind(null,V,e),[n.memoizedState,e]}function Kt(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=V.updateQueue,n===null?(n={lastEffect:null,stores:null},V.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function ha(){return Ne().memoizedState}function Cr(e,n,t,r){var l=Oe();V.flags|=e,l.memoizedState=Kt(1|n,t,void 0,r===void 0?null:r)}function ul(e,n,t,r){var l=Ne();r=r===void 0?null:r;var i=void 0;if(X!==null){var o=X.memoizedState;if(i=o.destroy,r!==null&&vo(r,o.deps)){l.memoizedState=Kt(n,t,i,r);return}}V.flags|=e,l.memoizedState=Kt(1|n,t,i,r)}function ku(e,n){return Cr(8390656,8,e,n)}function xo(e,n){return ul(2048,8,e,n)}function va(e,n){return ul(4,2,e,n)}function ga(e,n){return ul(4,4,e,n)}function ya(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function xa(e,n,t){return t=t!=null?t.concat([e]):null,ul(4,4,ya.bind(null,n,e),t)}function wo(){}function wa(e,n){var t=Ne();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&vo(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function ka(e,n){var t=Ne();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&vo(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function Sa(e,n,t){return Pn&21?(Ie(t,n)||(t=_s(),V.lanes|=t,zn|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,de=!0),e.memoizedState=t)}function bd(e,n){var t=D;D=t!==0&&4>t?t:4,e(!0);var r=Ul.transition;Ul.transition={};try{e(!1),n()}finally{D=t,Ul.transition=r}}function Ea(){return Ne().memoizedState}function ef(e,n,t){var r=cn(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},ja(e))Ca(n,t);else if(t=ia(e,n,t,r),t!==null){var l=ue();De(t,e,r,l),Na(t,n,r)}}function nf(e,n,t){var r=cn(e),l={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(ja(e))Ca(n,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var o=n.lastRenderedState,u=i(o,t);if(l.hasEagerState=!0,l.eagerState=u,Ie(u,o)){var s=n.interleaved;s===null?(l.next=l,co(n)):(l.next=s.next,s.next=l),n.interleaved=l;return}}catch{}finally{}t=ia(e,n,l,r),t!==null&&(l=ue(),De(t,e,r,l),Na(t,n,r))}}function ja(e){var n=e.alternate;return e===V||n!==null&&n===V}function Ca(e,n){_t=Yr=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Na(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Zi(e,t)}}var Xr={readContext:Ce,useCallback:te,useContext:te,useEffect:te,useImperativeHandle:te,useInsertionEffect:te,useLayoutEffect:te,useMemo:te,useReducer:te,useRef:te,useState:te,useDebugValue:te,useDeferredValue:te,useTransition:te,useMutableSource:te,useSyncExternalStore:te,useId:te,unstable_isNewReconciler:!1},tf={readContext:Ce,useCallback:function(e,n){return Oe().memoizedState=[e,n===void 0?null:n],e},useContext:Ce,useEffect:ku,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,Cr(4194308,4,ya.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Cr(4194308,4,e,n)},useInsertionEffect:function(e,n){return Cr(4,2,e,n)},useMemo:function(e,n){var t=Oe();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=Oe();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=ef.bind(null,V,e),[r.memoizedState,e]},useRef:function(e){var n=Oe();return e={current:e},n.memoizedState=e},useState:wu,useDebugValue:wo,useDeferredValue:function(e){return Oe().memoizedState=e},useTransition:function(){var e=wu(!1),n=e[0];return e=bd.bind(null,e[1]),Oe().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=V,l=Oe();if($){if(t===void 0)throw Error(y(407));t=t()}else{if(t=n(),q===null)throw Error(y(349));Pn&30||ca(r,n,t)}l.memoizedState=t;var i={value:t,getSnapshot:n};return l.queue=i,ku(fa.bind(null,r,i,e),[e]),r.flags|=2048,Kt(9,da.bind(null,r,i,t,n),void 0,null),t},useId:function(){var e=Oe(),n=q.identifierPrefix;if($){var t=He,r=Be;t=(r&~(1<<32-Re(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=Wt++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=qd++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},rf={readContext:Ce,useCallback:wa,useContext:Ce,useEffect:xo,useImperativeHandle:xa,useInsertionEffect:va,useLayoutEffect:ga,useMemo:ka,useReducer:$l,useRef:ha,useState:function(){return $l(Qt)},useDebugValue:wo,useDeferredValue:function(e){var n=Ne();return Sa(n,X.memoizedState,e)},useTransition:function(){var e=$l(Qt)[0],n=Ne().memoizedState;return[e,n]},useMutableSource:sa,useSyncExternalStore:aa,useId:Ea,unstable_isNewReconciler:!1},lf={readContext:Ce,useCallback:wa,useContext:Ce,useEffect:xo,useImperativeHandle:xa,useInsertionEffect:va,useLayoutEffect:ga,useMemo:ka,useReducer:Al,useRef:ha,useState:function(){return Al(Qt)},useDebugValue:wo,useDeferredValue:function(e){var n=Ne();return X===null?n.memoizedState=e:Sa(n,X.memoizedState,e)},useTransition:function(){var e=Al(Qt)[0],n=Ne().memoizedState;return[e,n]},useMutableSource:sa,useSyncExternalStore:aa,useId:Ea,unstable_isNewReconciler:!1};function ze(e,n){if(e&&e.defaultProps){n=B({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function Si(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:B({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var sl={isMounted:function(e){return(e=e._reactInternals)?Rn(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=ue(),l=cn(e),i=We(r,l);i.payload=n,t!=null&&(i.callback=t),n=sn(e,i,l),n!==null&&(De(n,e,l,r),Er(n,e,l))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=ue(),l=cn(e),i=We(r,l);i.tag=1,i.payload=n,t!=null&&(i.callback=t),n=sn(e,i,l),n!==null&&(De(n,e,l,r),Er(n,e,l))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=ue(),r=cn(e),l=We(t,r);l.tag=2,n!=null&&(l.callback=n),n=sn(e,l,r),n!==null&&(De(n,e,r,t),Er(n,e,r))}};function Su(e,n,t,r,l,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):n.prototype&&n.prototype.isPureReactComponent?!Ut(t,r)||!Ut(l,i):!0}function _a(e,n,t){var r=!1,l=pn,i=n.contextType;return typeof i=="object"&&i!==null?i=Ce(i):(l=pe(n)?Nn:ie.current,r=n.contextTypes,i=(r=r!=null)?bn(e,l):pn),n=new n(t,i),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=sl,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=i),n}function Eu(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&sl.enqueueReplaceState(n,n.state,null)}function Ei(e,n,t,r){var l=e.stateNode;l.props=t,l.state=e.memoizedState,l.refs={},fo(e);var i=n.contextType;typeof i=="object"&&i!==null?l.context=Ce(i):(i=pe(n)?Nn:ie.current,l.context=bn(e,i)),l.state=e.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(Si(e,n,i,t),l.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(n=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),n!==l.state&&sl.enqueueReplaceState(l,l.state,null),Qr(e,t,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function rt(e,n){try{var t="",r=n;do t+=Rc(r),r=r.return;while(r);var l=t}catch(i){l=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:n,stack:l,digest:null}}function Vl(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function ji(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var of=typeof WeakMap=="function"?WeakMap:Map;function Pa(e,n,t){t=We(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){Zr||(Zr=!0,Ii=r),ji(e,n)},t}function za(e,n,t){t=We(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=n.value;t.payload=function(){return r(l)},t.callback=function(){ji(e,n)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(t.callback=function(){ji(e,n),typeof r!="function"&&(an===null?an=new Set([this]):an.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})}),t}function ju(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new of;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(t)||(l.add(t),e=wf.bind(null,e,n,t),n.then(e,e))}function Cu(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function Nu(e,n,t,r,l){return e.mode&1?(e.flags|=65536,e.lanes=l,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=We(-1,1),n.tag=2,sn(t,n,1))),t.lanes|=1),e)}var uf=Ge.ReactCurrentOwner,de=!1;function oe(e,n,t,r){n.child=e===null?la(n,null,t,r):nt(n,e.child,t,r)}function _u(e,n,t,r,l){t=t.render;var i=n.ref;return Zn(n,l),r=go(e,n,t,r,i,l),t=yo(),e!==null&&!de?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,Xe(e,n,l)):($&&t&&lo(n),n.flags|=1,oe(e,n,r,l),n.child)}function Pu(e,n,t,r,l){if(e===null){var i=t.type;return typeof i=="function"&&!Po(i)&&i.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=i,Ta(e,n,i,r,l)):(e=zr(t.type,null,r,n,n.mode,l),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!(e.lanes&l)){var o=i.memoizedProps;if(t=t.compare,t=t!==null?t:Ut,t(o,r)&&e.ref===n.ref)return Xe(e,n,l)}return n.flags|=1,e=dn(i,r),e.ref=n.ref,e.return=n,n.child=e}function Ta(e,n,t,r,l){if(e!==null){var i=e.memoizedProps;if(Ut(i,r)&&e.ref===n.ref)if(de=!1,n.pendingProps=r=i,(e.lanes&l)!==0)e.flags&131072&&(de=!0);else return n.lanes=e.lanes,Xe(e,n,l)}return Ci(e,n,t,r,l)}function La(e,n,t){var r=n.pendingProps,l=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},O(Qn,he),he|=t;else{if(!(t&1073741824))return e=i!==null?i.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,O(Qn,he),he|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:t,O(Qn,he),he|=r}else i!==null?(r=i.baseLanes|t,n.memoizedState=null):r=t,O(Qn,he),he|=r;return oe(e,n,l,t),n.child}function Ra(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function Ci(e,n,t,r,l){var i=pe(t)?Nn:ie.current;return i=bn(n,i),Zn(n,l),t=go(e,n,t,r,i,l),r=yo(),e!==null&&!de?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,Xe(e,n,l)):($&&r&&lo(n),n.flags|=1,oe(e,n,t,l),n.child)}function zu(e,n,t,r,l){if(pe(t)){var i=!0;Ar(n)}else i=!1;if(Zn(n,l),n.stateNode===null)Nr(e,n),_a(n,t,r),Ei(n,t,r,l),r=!0;else if(e===null){var o=n.stateNode,u=n.memoizedProps;o.props=u;var s=o.context,a=t.contextType;typeof a=="object"&&a!==null?a=Ce(a):(a=pe(t)?Nn:ie.current,a=bn(n,a));var h=t.getDerivedStateFromProps,v=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";v||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(u!==r||s!==a)&&Eu(n,o,r,a),qe=!1;var m=n.memoizedState;o.state=m,Qr(n,r,o,l),s=n.memoizedState,u!==r||m!==s||fe.current||qe?(typeof h=="function"&&(Si(n,t,h,r),s=n.memoizedState),(u=qe||Su(n,t,u,r,m,s,a))?(v||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(n.flags|=4194308)):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=s),o.props=r,o.state=s,o.context=a,r=u):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{o=n.stateNode,oa(e,n),u=n.memoizedProps,a=n.type===n.elementType?u:ze(n.type,u),o.props=a,v=n.pendingProps,m=o.context,s=t.contextType,typeof s=="object"&&s!==null?s=Ce(s):(s=pe(t)?Nn:ie.current,s=bn(n,s));var x=t.getDerivedStateFromProps;(h=typeof x=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(u!==v||m!==s)&&Eu(n,o,r,s),qe=!1,m=n.memoizedState,o.state=m,Qr(n,r,o,l);var k=n.memoizedState;u!==v||m!==k||fe.current||qe?(typeof x=="function"&&(Si(n,t,x,r),k=n.memoizedState),(a=qe||Su(n,t,a,r,m,k,s)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,k,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,k,s)),typeof o.componentDidUpdate=="function"&&(n.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof o.componentDidUpdate!="function"||u===e.memoizedProps&&m===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&m===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=k),o.props=r,o.state=k,o.context=s,r=a):(typeof o.componentDidUpdate!="function"||u===e.memoizedProps&&m===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&m===e.memoizedState||(n.flags|=1024),r=!1)}return Ni(e,n,t,r,i,l)}function Ni(e,n,t,r,l,i){Ra(e,n);var o=(n.flags&128)!==0;if(!r&&!o)return l&&mu(n,t,!1),Xe(e,n,i);r=n.stateNode,uf.current=n;var u=o&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&o?(n.child=nt(n,e.child,null,i),n.child=nt(n,null,u,i)):oe(e,n,u,i),n.memoizedState=r.state,l&&mu(n,t,!0),n.child}function Da(e){var n=e.stateNode;n.pendingContext?pu(e,n.pendingContext,n.pendingContext!==n.context):n.context&&pu(e,n.context,!1),po(e,n.containerInfo)}function Tu(e,n,t,r,l){return et(),oo(l),n.flags|=256,oe(e,n,t,r),n.child}var _i={dehydrated:null,treeContext:null,retryLane:0};function Pi(e){return{baseLanes:e,cachePool:null,transitions:null}}function Ia(e,n,t){var r=n.pendingProps,l=A.current,i=!1,o=(n.flags&128)!==0,u;if((u=o)||(u=e!==null&&e.memoizedState===null?!1:(l&2)!==0),u?(i=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),O(A,l&1),e===null)return wi(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(o=r.children,e=r.fallback,i?(r=n.mode,i=n.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=dl(o,r,0,null),e=Cn(e,r,t,null),i.return=n,e.return=n,i.sibling=e,n.child=i,n.child.memoizedState=Pi(t),n.memoizedState=_i,e):ko(n,o));if(l=e.memoizedState,l!==null&&(u=l.dehydrated,u!==null))return sf(e,n,o,r,u,l,t);if(i){i=r.fallback,o=n.mode,l=e.child,u=l.sibling;var s={mode:"hidden",children:r.children};return!(o&1)&&n.child!==l?(r=n.child,r.childLanes=0,r.pendingProps=s,n.deletions=null):(r=dn(l,s),r.subtreeFlags=l.subtreeFlags&14680064),u!==null?i=dn(u,i):(i=Cn(i,o,t,null),i.flags|=2),i.return=n,r.return=n,r.sibling=i,n.child=r,r=i,i=n.child,o=e.child.memoizedState,o=o===null?Pi(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~t,n.memoizedState=_i,r}return i=e.child,e=i.sibling,r=dn(i,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function ko(e,n){return n=dl({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function mr(e,n,t,r){return r!==null&&oo(r),nt(n,e.child,null,t),e=ko(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function sf(e,n,t,r,l,i,o){if(t)return n.flags&256?(n.flags&=-257,r=Vl(Error(y(422))),mr(e,n,o,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(i=r.fallback,l=n.mode,r=dl({mode:"visible",children:r.children},l,0,null),i=Cn(i,l,o,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,n.mode&1&&nt(n,e.child,null,o),n.child.memoizedState=Pi(o),n.memoizedState=_i,i);if(!(n.mode&1))return mr(e,n,o,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var u=r.dgst;return r=u,i=Error(y(419)),r=Vl(i,r,void 0),mr(e,n,o,r)}if(u=(o&e.childLanes)!==0,de||u){if(r=q,r!==null){switch(o&-o){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(r.suspendedLanes|o)?0:l,l!==0&&l!==i.retryLane&&(i.retryLane=l,Ye(e,l),De(r,e,l,-1))}return _o(),r=Vl(Error(y(421))),mr(e,n,o,r)}return l.data==="$?"?(n.flags|=128,n.child=e.child,n=kf.bind(null,e),l._reactRetry=n,null):(e=i.treeContext,ve=un(l.nextSibling),ge=n,$=!0,Le=null,e!==null&&(ke[Se++]=Be,ke[Se++]=He,ke[Se++]=_n,Be=e.id,He=e.overflow,_n=n),n=ko(n,r.children),n.flags|=4096,n)}function Lu(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),ki(e.return,n,t)}function Bl(e,n,t,r,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:l}:(i.isBackwards=n,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=t,i.tailMode=l)}function Ma(e,n,t){var r=n.pendingProps,l=r.revealOrder,i=r.tail;if(oe(e,n,r.children,t),r=A.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Lu(e,t,n);else if(e.tag===19)Lu(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(O(A,r),!(n.mode&1))n.memoizedState=null;else switch(l){case"forwards":for(t=n.child,l=null;t!==null;)e=t.alternate,e!==null&&Kr(e)===null&&(l=t),t=t.sibling;t=l,t===null?(l=n.child,n.child=null):(l=t.sibling,t.sibling=null),Bl(n,!1,l,t,i);break;case"backwards":for(t=null,l=n.child,n.child=null;l!==null;){if(e=l.alternate,e!==null&&Kr(e)===null){n.child=l;break}e=l.sibling,l.sibling=t,t=l,l=e}Bl(n,!0,t,null,i);break;case"together":Bl(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Nr(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Xe(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),zn|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(y(153));if(n.child!==null){for(e=n.child,t=dn(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=dn(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function af(e,n,t){switch(n.tag){case 3:Da(n),et();break;case 5:ua(n);break;case 1:pe(n.type)&&Ar(n);break;case 4:po(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,l=n.memoizedProps.value;O(Hr,r._currentValue),r._currentValue=l;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(O(A,A.current&1),n.flags|=128,null):t&n.child.childLanes?Ia(e,n,t):(O(A,A.current&1),e=Xe(e,n,t),e!==null?e.sibling:null);O(A,A.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return Ma(e,n,t);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),O(A,A.current),r)break;return null;case 22:case 23:return n.lanes=0,La(e,n,t)}return Xe(e,n,t)}var Oa,zi,Fa,Ua;Oa=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};zi=function(){};Fa=function(e,n,t,r){var l=e.memoizedProps;if(l!==r){e=n.stateNode,En($e.current);var i=null;switch(t){case"input":l=Jl(e,l),r=Jl(e,r),i=[];break;case"select":l=B({},l,{value:void 0}),r=B({},r,{value:void 0}),i=[];break;case"textarea":l=ei(e,l),r=ei(e,r),i=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Ur)}ti(t,r);var o;t=null;for(a in l)if(!r.hasOwnProperty(a)&&l.hasOwnProperty(a)&&l[a]!=null)if(a==="style"){var u=l[a];for(o in u)u.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else a!=="dangerouslySetInnerHTML"&&a!=="children"&&a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Lt.hasOwnProperty(a)?i||(i=[]):(i=i||[]).push(a,null));for(a in r){var s=r[a];if(u=l!=null?l[a]:void 0,r.hasOwnProperty(a)&&s!==u&&(s!=null||u!=null))if(a==="style")if(u){for(o in u)!u.hasOwnProperty(o)||s&&s.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in s)s.hasOwnProperty(o)&&u[o]!==s[o]&&(t||(t={}),t[o]=s[o])}else t||(i||(i=[]),i.push(a,t)),t=s;else a==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,u=u?u.__html:void 0,s!=null&&u!==s&&(i=i||[]).push(a,s)):a==="children"?typeof s!="string"&&typeof s!="number"||(i=i||[]).push(a,""+s):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&(Lt.hasOwnProperty(a)?(s!=null&&a==="onScroll"&&F("scroll",e),i||u===s||(i=[])):(i=i||[]).push(a,s))}t&&(i=i||[]).push("style",t);var a=i;(n.updateQueue=a)&&(n.flags|=4)}};Ua=function(e,n,t,r){t!==r&&(n.flags|=4)};function vt(e,n){if(!$)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function re(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var l=e.child;l!==null;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function cf(e,n,t){var r=n.pendingProps;switch(io(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return re(n),null;case 1:return pe(n.type)&&$r(),re(n),null;case 3:return r=n.stateNode,tt(),U(fe),U(ie),ho(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(fr(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,Le!==null&&(Fi(Le),Le=null))),zi(e,n),re(n),null;case 5:mo(n);var l=En(Ht.current);if(t=n.type,e!==null&&n.stateNode!=null)Fa(e,n,t,r,l),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(y(166));return re(n),null}if(e=En($e.current),fr(n)){r=n.stateNode,t=n.type;var i=n.memoizedProps;switch(r[Fe]=n,r[Vt]=i,e=(n.mode&1)!==0,t){case"dialog":F("cancel",r),F("close",r);break;case"iframe":case"object":case"embed":F("load",r);break;case"video":case"audio":for(l=0;l<kt.length;l++)F(kt[l],r);break;case"source":F("error",r);break;case"img":case"image":case"link":F("error",r),F("load",r);break;case"details":F("toggle",r);break;case"input":Ao(r,i),F("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},F("invalid",r);break;case"textarea":Bo(r,i),F("invalid",r)}ti(t,i),l=null;for(var o in i)if(i.hasOwnProperty(o)){var u=i[o];o==="children"?typeof u=="string"?r.textContent!==u&&(i.suppressHydrationWarning!==!0&&dr(r.textContent,u,e),l=["children",u]):typeof u=="number"&&r.textContent!==""+u&&(i.suppressHydrationWarning!==!0&&dr(r.textContent,u,e),l=["children",""+u]):Lt.hasOwnProperty(o)&&u!=null&&o==="onScroll"&&F("scroll",r)}switch(t){case"input":rr(r),Vo(r,i,!0);break;case"textarea":rr(r),Ho(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Ur)}r=l,n.updateQueue=r,r!==null&&(n.flags|=4)}else{o=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=fs(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(t,{is:r.is}):(e=o.createElement(t),t==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,t),e[Fe]=n,e[Vt]=r,Oa(e,n,!1,!1),n.stateNode=e;e:{switch(o=ri(t,r),t){case"dialog":F("cancel",e),F("close",e),l=r;break;case"iframe":case"object":case"embed":F("load",e),l=r;break;case"video":case"audio":for(l=0;l<kt.length;l++)F(kt[l],e);l=r;break;case"source":F("error",e),l=r;break;case"img":case"image":case"link":F("error",e),F("load",e),l=r;break;case"details":F("toggle",e),l=r;break;case"input":Ao(e,r),l=Jl(e,r),F("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=B({},r,{value:void 0}),F("invalid",e);break;case"textarea":Bo(e,r),l=ei(e,r),F("invalid",e);break;default:l=r}ti(t,l),u=l;for(i in u)if(u.hasOwnProperty(i)){var s=u[i];i==="style"?hs(e,s):i==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&ps(e,s)):i==="children"?typeof s=="string"?(t!=="textarea"||s!=="")&&Rt(e,s):typeof s=="number"&&Rt(e,""+s):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Lt.hasOwnProperty(i)?s!=null&&i==="onScroll"&&F("scroll",e):s!=null&&Wi(e,i,s,o))}switch(t){case"input":rr(e),Vo(e,r,!1);break;case"textarea":rr(e),Ho(e);break;case"option":r.value!=null&&e.setAttribute("value",""+fn(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Kn(e,!!r.multiple,i,!1):r.defaultValue!=null&&Kn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=Ur)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return re(n),null;case 6:if(e&&n.stateNode!=null)Ua(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(y(166));if(t=En(Ht.current),En($e.current),fr(n)){if(r=n.stateNode,t=n.memoizedProps,r[Fe]=n,(i=r.nodeValue!==t)&&(e=ge,e!==null))switch(e.tag){case 3:dr(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&dr(r.nodeValue,t,(e.mode&1)!==0)}i&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[Fe]=n,n.stateNode=r}return re(n),null;case 13:if(U(A),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if($&&ve!==null&&n.mode&1&&!(n.flags&128))ta(),et(),n.flags|=98560,i=!1;else if(i=fr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(y(318));if(i=n.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(y(317));i[Fe]=n}else et(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;re(n),i=!1}else Le!==null&&(Fi(Le),Le=null),i=!0;if(!i)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||A.current&1?G===0&&(G=3):_o())),n.updateQueue!==null&&(n.flags|=4),re(n),null);case 4:return tt(),zi(e,n),e===null&&$t(n.stateNode.containerInfo),re(n),null;case 10:return ao(n.type._context),re(n),null;case 17:return pe(n.type)&&$r(),re(n),null;case 19:if(U(A),i=n.memoizedState,i===null)return re(n),null;if(r=(n.flags&128)!==0,o=i.rendering,o===null)if(r)vt(i,!1);else{if(G!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(o=Kr(e),o!==null){for(n.flags|=128,vt(i,!1),r=o.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)i=t,e=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return O(A,A.current&1|2),n.child}e=e.sibling}i.tail!==null&&K()>lt&&(n.flags|=128,r=!0,vt(i,!1),n.lanes=4194304)}else{if(!r)if(e=Kr(o),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),vt(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!$)return re(n),null}else 2*K()-i.renderingStartTime>lt&&t!==1073741824&&(n.flags|=128,r=!0,vt(i,!1),n.lanes=4194304);i.isBackwards?(o.sibling=n.child,n.child=o):(t=i.last,t!==null?t.sibling=o:n.child=o,i.last=o)}return i.tail!==null?(n=i.tail,i.rendering=n,i.tail=n.sibling,i.renderingStartTime=K(),n.sibling=null,t=A.current,O(A,r?t&1|2:t&1),n):(re(n),null);case 22:case 23:return No(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?he&1073741824&&(re(n),n.subtreeFlags&6&&(n.flags|=8192)):re(n),null;case 24:return null;case 25:return null}throw Error(y(156,n.tag))}function df(e,n){switch(io(n),n.tag){case 1:return pe(n.type)&&$r(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return tt(),U(fe),U(ie),ho(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return mo(n),null;case 13:if(U(A),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(y(340));et()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return U(A),null;case 4:return tt(),null;case 10:return ao(n.type._context),null;case 22:case 23:return No(),null;case 24:return null;default:return null}}var hr=!1,le=!1,ff=typeof WeakSet=="function"?WeakSet:Set,E=null;function Wn(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){H(e,n,r)}else t.current=null}function Ti(e,n,t){try{t()}catch(r){H(e,n,r)}}var Ru=!1;function pf(e,n){if(pi=Mr,e=Hs(),ro(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var l=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{t.nodeType,i.nodeType}catch{t=null;break e}var o=0,u=-1,s=-1,a=0,h=0,v=e,m=null;n:for(;;){for(var x;v!==t||l!==0&&v.nodeType!==3||(u=o+l),v!==i||r!==0&&v.nodeType!==3||(s=o+r),v.nodeType===3&&(o+=v.nodeValue.length),(x=v.firstChild)!==null;)m=v,v=x;for(;;){if(v===e)break n;if(m===t&&++a===l&&(u=o),m===i&&++h===r&&(s=o),(x=v.nextSibling)!==null)break;v=m,m=v.parentNode}v=x}t=u===-1||s===-1?null:{start:u,end:s}}else t=null}t=t||{start:0,end:0}}else t=null;for(mi={focusedElem:e,selectionRange:t},Mr=!1,E=n;E!==null;)if(n=E,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,E=e;else for(;E!==null;){n=E;try{var k=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(k!==null){var w=k.memoizedProps,M=k.memoizedState,p=n.stateNode,c=p.getSnapshotBeforeUpdate(n.elementType===n.type?w:ze(n.type,w),M);p.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var f=n.stateNode.containerInfo;f.nodeType===1?f.textContent="":f.nodeType===9&&f.documentElement&&f.removeChild(f.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(y(163))}}catch(g){H(n,n.return,g)}if(e=n.sibling,e!==null){e.return=n.return,E=e;break}E=n.return}return k=Ru,Ru=!1,k}function Pt(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var i=l.destroy;l.destroy=void 0,i!==void 0&&Ti(n,t,i)}l=l.next}while(l!==r)}}function al(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function Li(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function $a(e){var n=e.alternate;n!==null&&(e.alternate=null,$a(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[Fe],delete n[Vt],delete n[gi],delete n[Xd],delete n[Gd])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Aa(e){return e.tag===5||e.tag===3||e.tag===4}function Du(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Aa(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ri(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Ur));else if(r!==4&&(e=e.child,e!==null))for(Ri(e,n,t),e=e.sibling;e!==null;)Ri(e,n,t),e=e.sibling}function Di(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Di(e,n,t),e=e.sibling;e!==null;)Di(e,n,t),e=e.sibling}var b=null,Te=!1;function Ze(e,n,t){for(t=t.child;t!==null;)Va(e,n,t),t=t.sibling}function Va(e,n,t){if(Ue&&typeof Ue.onCommitFiberUnmount=="function")try{Ue.onCommitFiberUnmount(nl,t)}catch{}switch(t.tag){case 5:le||Wn(t,n);case 6:var r=b,l=Te;b=null,Ze(e,n,t),b=r,Te=l,b!==null&&(Te?(e=b,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):b.removeChild(t.stateNode));break;case 18:b!==null&&(Te?(e=b,t=t.stateNode,e.nodeType===8?Ml(e.parentNode,t):e.nodeType===1&&Ml(e,t),Ot(e)):Ml(b,t.stateNode));break;case 4:r=b,l=Te,b=t.stateNode.containerInfo,Te=!0,Ze(e,n,t),b=r,Te=l;break;case 0:case 11:case 14:case 15:if(!le&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var i=l,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Ti(t,n,o),l=l.next}while(l!==r)}Ze(e,n,t);break;case 1:if(!le&&(Wn(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(u){H(t,n,u)}Ze(e,n,t);break;case 21:Ze(e,n,t);break;case 22:t.mode&1?(le=(r=le)||t.memoizedState!==null,Ze(e,n,t),le=r):Ze(e,n,t);break;default:Ze(e,n,t)}}function Iu(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new ff),n.forEach(function(r){var l=Sf.bind(null,e,r);t.has(r)||(t.add(r),r.then(l,l))})}}function Pe(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var l=t[r];try{var i=e,o=n,u=o;e:for(;u!==null;){switch(u.tag){case 5:b=u.stateNode,Te=!1;break e;case 3:b=u.stateNode.containerInfo,Te=!0;break e;case 4:b=u.stateNode.containerInfo,Te=!0;break e}u=u.return}if(b===null)throw Error(y(160));Va(i,o,l),b=null,Te=!1;var s=l.alternate;s!==null&&(s.return=null),l.return=null}catch(a){H(l,n,a)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Ba(n,e),n=n.sibling}function Ba(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Pe(n,e),Me(e),r&4){try{Pt(3,e,e.return),al(3,e)}catch(w){H(e,e.return,w)}try{Pt(5,e,e.return)}catch(w){H(e,e.return,w)}}break;case 1:Pe(n,e),Me(e),r&512&&t!==null&&Wn(t,t.return);break;case 5:if(Pe(n,e),Me(e),r&512&&t!==null&&Wn(t,t.return),e.flags&32){var l=e.stateNode;try{Rt(l,"")}catch(w){H(e,e.return,w)}}if(r&4&&(l=e.stateNode,l!=null)){var i=e.memoizedProps,o=t!==null?t.memoizedProps:i,u=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{u==="input"&&i.type==="radio"&&i.name!=null&&cs(l,i),ri(u,o);var a=ri(u,i);for(o=0;o<s.length;o+=2){var h=s[o],v=s[o+1];h==="style"?hs(l,v):h==="dangerouslySetInnerHTML"?ps(l,v):h==="children"?Rt(l,v):Wi(l,h,v,a)}switch(u){case"input":ql(l,i);break;case"textarea":ds(l,i);break;case"select":var m=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!i.multiple;var x=i.value;x!=null?Kn(l,!!i.multiple,x,!1):m!==!!i.multiple&&(i.defaultValue!=null?Kn(l,!!i.multiple,i.defaultValue,!0):Kn(l,!!i.multiple,i.multiple?[]:"",!1))}l[Vt]=i}catch(w){H(e,e.return,w)}}break;case 6:if(Pe(n,e),Me(e),r&4){if(e.stateNode===null)throw Error(y(162));l=e.stateNode,i=e.memoizedProps;try{l.nodeValue=i}catch(w){H(e,e.return,w)}}break;case 3:if(Pe(n,e),Me(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{Ot(n.containerInfo)}catch(w){H(e,e.return,w)}break;case 4:Pe(n,e),Me(e);break;case 13:Pe(n,e),Me(e),l=e.child,l.flags&8192&&(i=l.memoizedState!==null,l.stateNode.isHidden=i,!i||l.alternate!==null&&l.alternate.memoizedState!==null||(jo=K())),r&4&&Iu(e);break;case 22:if(h=t!==null&&t.memoizedState!==null,e.mode&1?(le=(a=le)||h,Pe(n,e),le=a):Pe(n,e),Me(e),r&8192){if(a=e.memoizedState!==null,(e.stateNode.isHidden=a)&&!h&&e.mode&1)for(E=e,h=e.child;h!==null;){for(v=E=h;E!==null;){switch(m=E,x=m.child,m.tag){case 0:case 11:case 14:case 15:Pt(4,m,m.return);break;case 1:Wn(m,m.return);var k=m.stateNode;if(typeof k.componentWillUnmount=="function"){r=m,t=m.return;try{n=r,k.props=n.memoizedProps,k.state=n.memoizedState,k.componentWillUnmount()}catch(w){H(r,t,w)}}break;case 5:Wn(m,m.return);break;case 22:if(m.memoizedState!==null){Ou(v);continue}}x!==null?(x.return=m,E=x):Ou(v)}h=h.sibling}e:for(h=null,v=e;;){if(v.tag===5){if(h===null){h=v;try{l=v.stateNode,a?(i=l.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(u=v.stateNode,s=v.memoizedProps.style,o=s!=null&&s.hasOwnProperty("display")?s.display:null,u.style.display=ms("display",o))}catch(w){H(e,e.return,w)}}}else if(v.tag===6){if(h===null)try{v.stateNode.nodeValue=a?"":v.memoizedProps}catch(w){H(e,e.return,w)}}else if((v.tag!==22&&v.tag!==23||v.memoizedState===null||v===e)&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===e)break e;for(;v.sibling===null;){if(v.return===null||v.return===e)break e;h===v&&(h=null),v=v.return}h===v&&(h=null),v.sibling.return=v.return,v=v.sibling}}break;case 19:Pe(n,e),Me(e),r&4&&Iu(e);break;case 21:break;default:Pe(n,e),Me(e)}}function Me(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Aa(t)){var r=t;break e}t=t.return}throw Error(y(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(Rt(l,""),r.flags&=-33);var i=Du(e);Di(e,i,l);break;case 3:case 4:var o=r.stateNode.containerInfo,u=Du(e);Ri(e,u,o);break;default:throw Error(y(161))}}catch(s){H(e,e.return,s)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function mf(e,n,t){E=e,Ha(e)}function Ha(e,n,t){for(var r=(e.mode&1)!==0;E!==null;){var l=E,i=l.child;if(l.tag===22&&r){var o=l.memoizedState!==null||hr;if(!o){var u=l.alternate,s=u!==null&&u.memoizedState!==null||le;u=hr;var a=le;if(hr=o,(le=s)&&!a)for(E=l;E!==null;)o=E,s=o.child,o.tag===22&&o.memoizedState!==null?Fu(l):s!==null?(s.return=o,E=s):Fu(l);for(;i!==null;)E=i,Ha(i),i=i.sibling;E=l,hr=u,le=a}Mu(e)}else l.subtreeFlags&8772&&i!==null?(i.return=l,E=i):Mu(e)}}function Mu(e){for(;E!==null;){var n=E;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:le||al(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!le)if(t===null)r.componentDidMount();else{var l=n.elementType===n.type?t.memoizedProps:ze(n.type,t.memoizedProps);r.componentDidUpdate(l,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=n.updateQueue;i!==null&&xu(n,i,r);break;case 3:var o=n.updateQueue;if(o!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}xu(n,o,t)}break;case 5:var u=n.stateNode;if(t===null&&n.flags&4){t=u;var s=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&t.focus();break;case"img":s.src&&(t.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var a=n.alternate;if(a!==null){var h=a.memoizedState;if(h!==null){var v=h.dehydrated;v!==null&&Ot(v)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(y(163))}le||n.flags&512&&Li(n)}catch(m){H(n,n.return,m)}}if(n===e){E=null;break}if(t=n.sibling,t!==null){t.return=n.return,E=t;break}E=n.return}}function Ou(e){for(;E!==null;){var n=E;if(n===e){E=null;break}var t=n.sibling;if(t!==null){t.return=n.return,E=t;break}E=n.return}}function Fu(e){for(;E!==null;){var n=E;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{al(4,n)}catch(s){H(n,t,s)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var l=n.return;try{r.componentDidMount()}catch(s){H(n,l,s)}}var i=n.return;try{Li(n)}catch(s){H(n,i,s)}break;case 5:var o=n.return;try{Li(n)}catch(s){H(n,o,s)}}}catch(s){H(n,n.return,s)}if(n===e){E=null;break}var u=n.sibling;if(u!==null){u.return=n.return,E=u;break}E=n.return}}var hf=Math.ceil,Gr=Ge.ReactCurrentDispatcher,So=Ge.ReactCurrentOwner,je=Ge.ReactCurrentBatchConfig,R=0,q=null,Y=null,ee=0,he=0,Qn=hn(0),G=0,Yt=null,zn=0,cl=0,Eo=0,zt=null,ce=null,jo=0,lt=1/0,Ae=null,Zr=!1,Ii=null,an=null,vr=!1,tn=null,Jr=0,Tt=0,Mi=null,_r=-1,Pr=0;function ue(){return R&6?K():_r!==-1?_r:_r=K()}function cn(e){return e.mode&1?R&2&&ee!==0?ee&-ee:Jd.transition!==null?(Pr===0&&(Pr=_s()),Pr):(e=D,e!==0||(e=window.event,e=e===void 0?16:Is(e.type)),e):1}function De(e,n,t,r){if(50<Tt)throw Tt=0,Mi=null,Error(y(185));Gt(e,t,r),(!(R&2)||e!==q)&&(e===q&&(!(R&2)&&(cl|=t),G===4&&en(e,ee)),me(e,r),t===1&&R===0&&!(n.mode&1)&&(lt=K()+500,ol&&vn()))}function me(e,n){var t=e.callbackNode;Jc(e,n);var r=Ir(e,e===q?ee:0);if(r===0)t!==null&&Ko(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&Ko(t),n===1)e.tag===0?Zd(Uu.bind(null,e)):bs(Uu.bind(null,e)),Kd(function(){!(R&6)&&vn()}),t=null;else{switch(Ps(r)){case 1:t=Gi;break;case 4:t=Cs;break;case 16:t=Dr;break;case 536870912:t=Ns;break;default:t=Dr}t=Ja(t,Wa.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Wa(e,n){if(_r=-1,Pr=0,R&6)throw Error(y(327));var t=e.callbackNode;if(Jn()&&e.callbackNode!==t)return null;var r=Ir(e,e===q?ee:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=qr(e,r);else{n=r;var l=R;R|=2;var i=Ka();(q!==e||ee!==n)&&(Ae=null,lt=K()+500,jn(e,n));do try{yf();break}catch(u){Qa(e,u)}while(1);so(),Gr.current=i,R=l,Y!==null?n=0:(q=null,ee=0,n=G)}if(n!==0){if(n===2&&(l=si(e),l!==0&&(r=l,n=Oi(e,l))),n===1)throw t=Yt,jn(e,0),en(e,r),me(e,K()),t;if(n===6)en(e,r);else{if(l=e.current.alternate,!(r&30)&&!vf(l)&&(n=qr(e,r),n===2&&(i=si(e),i!==0&&(r=i,n=Oi(e,i))),n===1))throw t=Yt,jn(e,0),en(e,r),me(e,K()),t;switch(e.finishedWork=l,e.finishedLanes=r,n){case 0:case 1:throw Error(y(345));case 2:wn(e,ce,Ae);break;case 3:if(en(e,r),(r&130023424)===r&&(n=jo+500-K(),10<n)){if(Ir(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){ue(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=vi(wn.bind(null,e,ce,Ae),n);break}wn(e,ce,Ae);break;case 4:if(en(e,r),(r&4194240)===r)break;for(n=e.eventTimes,l=-1;0<r;){var o=31-Re(r);i=1<<o,o=n[o],o>l&&(l=o),r&=~i}if(r=l,r=K()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*hf(r/1960))-r,10<r){e.timeoutHandle=vi(wn.bind(null,e,ce,Ae),r);break}wn(e,ce,Ae);break;case 5:wn(e,ce,Ae);break;default:throw Error(y(329))}}}return me(e,K()),e.callbackNode===t?Wa.bind(null,e):null}function Oi(e,n){var t=zt;return e.current.memoizedState.isDehydrated&&(jn(e,n).flags|=256),e=qr(e,n),e!==2&&(n=ce,ce=t,n!==null&&Fi(n)),e}function Fi(e){ce===null?ce=e:ce.push.apply(ce,e)}function vf(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var l=t[r],i=l.getSnapshot;l=l.value;try{if(!Ie(i(),l))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function en(e,n){for(n&=~Eo,n&=~cl,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-Re(n),r=1<<t;e[t]=-1,n&=~r}}function Uu(e){if(R&6)throw Error(y(327));Jn();var n=Ir(e,0);if(!(n&1))return me(e,K()),null;var t=qr(e,n);if(e.tag!==0&&t===2){var r=si(e);r!==0&&(n=r,t=Oi(e,r))}if(t===1)throw t=Yt,jn(e,0),en(e,n),me(e,K()),t;if(t===6)throw Error(y(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,wn(e,ce,Ae),me(e,K()),null}function Co(e,n){var t=R;R|=1;try{return e(n)}finally{R=t,R===0&&(lt=K()+500,ol&&vn())}}function Tn(e){tn!==null&&tn.tag===0&&!(R&6)&&Jn();var n=R;R|=1;var t=je.transition,r=D;try{if(je.transition=null,D=1,e)return e()}finally{D=r,je.transition=t,R=n,!(R&6)&&vn()}}function No(){he=Qn.current,U(Qn)}function jn(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,Qd(t)),Y!==null)for(t=Y.return;t!==null;){var r=t;switch(io(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&$r();break;case 3:tt(),U(fe),U(ie),ho();break;case 5:mo(r);break;case 4:tt();break;case 13:U(A);break;case 19:U(A);break;case 10:ao(r.type._context);break;case 22:case 23:No()}t=t.return}if(q=e,Y=e=dn(e.current,null),ee=he=n,G=0,Yt=null,Eo=cl=zn=0,ce=zt=null,Sn!==null){for(n=0;n<Sn.length;n++)if(t=Sn[n],r=t.interleaved,r!==null){t.interleaved=null;var l=r.next,i=t.pending;if(i!==null){var o=i.next;i.next=l,r.next=o}t.pending=r}Sn=null}return e}function Qa(e,n){do{var t=Y;try{if(so(),jr.current=Xr,Yr){for(var r=V.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}Yr=!1}if(Pn=0,J=X=V=null,_t=!1,Wt=0,So.current=null,t===null||t.return===null){G=1,Yt=n,Y=null;break}e:{var i=e,o=t.return,u=t,s=n;if(n=ee,u.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var a=s,h=u,v=h.tag;if(!(h.mode&1)&&(v===0||v===11||v===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var x=Cu(o);if(x!==null){x.flags&=-257,Nu(x,o,u,i,n),x.mode&1&&ju(i,a,n),n=x,s=a;var k=n.updateQueue;if(k===null){var w=new Set;w.add(s),n.updateQueue=w}else k.add(s);break e}else{if(!(n&1)){ju(i,a,n),_o();break e}s=Error(y(426))}}else if($&&u.mode&1){var M=Cu(o);if(M!==null){!(M.flags&65536)&&(M.flags|=256),Nu(M,o,u,i,n),oo(rt(s,u));break e}}i=s=rt(s,u),G!==4&&(G=2),zt===null?zt=[i]:zt.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,n&=-n,i.lanes|=n;var p=Pa(i,s,n);yu(i,p);break e;case 1:u=s;var c=i.type,f=i.stateNode;if(!(i.flags&128)&&(typeof c.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(an===null||!an.has(f)))){i.flags|=65536,n&=-n,i.lanes|=n;var g=za(i,u,n);yu(i,g);break e}}i=i.return}while(i!==null)}Xa(t)}catch(S){n=S,Y===t&&t!==null&&(Y=t=t.return);continue}break}while(1)}function Ka(){var e=Gr.current;return Gr.current=Xr,e===null?Xr:e}function _o(){(G===0||G===3||G===2)&&(G=4),q===null||!(zn&268435455)&&!(cl&268435455)||en(q,ee)}function qr(e,n){var t=R;R|=2;var r=Ka();(q!==e||ee!==n)&&(Ae=null,jn(e,n));do try{gf();break}catch(l){Qa(e,l)}while(1);if(so(),R=t,Gr.current=r,Y!==null)throw Error(y(261));return q=null,ee=0,G}function gf(){for(;Y!==null;)Ya(Y)}function yf(){for(;Y!==null&&!Bc();)Ya(Y)}function Ya(e){var n=Za(e.alternate,e,he);e.memoizedProps=e.pendingProps,n===null?Xa(e):Y=n,So.current=null}function Xa(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=df(t,n),t!==null){t.flags&=32767,Y=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{G=6,Y=null;return}}else if(t=cf(t,n,he),t!==null){Y=t;return}if(n=n.sibling,n!==null){Y=n;return}Y=n=e}while(n!==null);G===0&&(G=5)}function wn(e,n,t){var r=D,l=je.transition;try{je.transition=null,D=1,xf(e,n,t,r)}finally{je.transition=l,D=r}return null}function xf(e,n,t,r){do Jn();while(tn!==null);if(R&6)throw Error(y(327));t=e.finishedWork;var l=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(y(177));e.callbackNode=null,e.callbackPriority=0;var i=t.lanes|t.childLanes;if(qc(e,i),e===q&&(Y=q=null,ee=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||vr||(vr=!0,Ja(Dr,function(){return Jn(),null})),i=(t.flags&15990)!==0,t.subtreeFlags&15990||i){i=je.transition,je.transition=null;var o=D;D=1;var u=R;R|=4,So.current=null,pf(e,t),Ba(t,e),Ud(mi),Mr=!!pi,mi=pi=null,e.current=t,mf(t),Hc(),R=u,D=o,je.transition=i}else e.current=t;if(vr&&(vr=!1,tn=e,Jr=l),i=e.pendingLanes,i===0&&(an=null),Kc(t.stateNode),me(e,K()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)l=n[t],r(l.value,{componentStack:l.stack,digest:l.digest});if(Zr)throw Zr=!1,e=Ii,Ii=null,e;return Jr&1&&e.tag!==0&&Jn(),i=e.pendingLanes,i&1?e===Mi?Tt++:(Tt=0,Mi=e):Tt=0,vn(),null}function Jn(){if(tn!==null){var e=Ps(Jr),n=je.transition,t=D;try{if(je.transition=null,D=16>e?16:e,tn===null)var r=!1;else{if(e=tn,tn=null,Jr=0,R&6)throw Error(y(331));var l=R;for(R|=4,E=e.current;E!==null;){var i=E,o=i.child;if(E.flags&16){var u=i.deletions;if(u!==null){for(var s=0;s<u.length;s++){var a=u[s];for(E=a;E!==null;){var h=E;switch(h.tag){case 0:case 11:case 15:Pt(8,h,i)}var v=h.child;if(v!==null)v.return=h,E=v;else for(;E!==null;){h=E;var m=h.sibling,x=h.return;if($a(h),h===a){E=null;break}if(m!==null){m.return=x,E=m;break}E=x}}}var k=i.alternate;if(k!==null){var w=k.child;if(w!==null){k.child=null;do{var M=w.sibling;w.sibling=null,w=M}while(w!==null)}}E=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,E=o;else e:for(;E!==null;){if(i=E,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Pt(9,i,i.return)}var p=i.sibling;if(p!==null){p.return=i.return,E=p;break e}E=i.return}}var c=e.current;for(E=c;E!==null;){o=E;var f=o.child;if(o.subtreeFlags&2064&&f!==null)f.return=o,E=f;else e:for(o=c;E!==null;){if(u=E,u.flags&2048)try{switch(u.tag){case 0:case 11:case 15:al(9,u)}}catch(S){H(u,u.return,S)}if(u===o){E=null;break e}var g=u.sibling;if(g!==null){g.return=u.return,E=g;break e}E=u.return}}if(R=l,vn(),Ue&&typeof Ue.onPostCommitFiberRoot=="function")try{Ue.onPostCommitFiberRoot(nl,e)}catch{}r=!0}return r}finally{D=t,je.transition=n}}return!1}function $u(e,n,t){n=rt(t,n),n=Pa(e,n,1),e=sn(e,n,1),n=ue(),e!==null&&(Gt(e,1,n),me(e,n))}function H(e,n,t){if(e.tag===3)$u(e,e,t);else for(;n!==null;){if(n.tag===3){$u(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(an===null||!an.has(r))){e=rt(t,e),e=za(n,e,1),n=sn(n,e,1),e=ue(),n!==null&&(Gt(n,1,e),me(n,e));break}}n=n.return}}function wf(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=ue(),e.pingedLanes|=e.suspendedLanes&t,q===e&&(ee&t)===t&&(G===4||G===3&&(ee&130023424)===ee&&500>K()-jo?jn(e,0):Eo|=t),me(e,n)}function Ga(e,n){n===0&&(e.mode&1?(n=or,or<<=1,!(or&130023424)&&(or=4194304)):n=1);var t=ue();e=Ye(e,n),e!==null&&(Gt(e,n,t),me(e,t))}function kf(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Ga(e,t)}function Sf(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(t=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(y(314))}r!==null&&r.delete(n),Ga(e,t)}var Za;Za=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||fe.current)de=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return de=!1,af(e,n,t);de=!!(e.flags&131072)}else de=!1,$&&n.flags&1048576&&ea(n,Br,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;Nr(e,n),e=n.pendingProps;var l=bn(n,ie.current);Zn(n,t),l=go(null,n,r,e,l,t);var i=yo();return n.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,pe(r)?(i=!0,Ar(n)):i=!1,n.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,fo(n),l.updater=sl,n.stateNode=l,l._reactInternals=n,Ei(n,r,e,t),n=Ni(null,n,r,!0,i,t)):(n.tag=0,$&&i&&lo(n),oe(null,n,l,t),n=n.child),n;case 16:r=n.elementType;e:{switch(Nr(e,n),e=n.pendingProps,l=r._init,r=l(r._payload),n.type=r,l=n.tag=jf(r),e=ze(r,e),l){case 0:n=Ci(null,n,r,e,t);break e;case 1:n=zu(null,n,r,e,t);break e;case 11:n=_u(null,n,r,e,t);break e;case 14:n=Pu(null,n,r,ze(r.type,e),t);break e}throw Error(y(306,r,""))}return n;case 0:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:ze(r,l),Ci(e,n,r,l,t);case 1:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:ze(r,l),zu(e,n,r,l,t);case 3:e:{if(Da(n),e===null)throw Error(y(387));r=n.pendingProps,i=n.memoizedState,l=i.element,oa(e,n),Qr(n,r,null,t);var o=n.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){l=rt(Error(y(423)),n),n=Tu(e,n,r,t,l);break e}else if(r!==l){l=rt(Error(y(424)),n),n=Tu(e,n,r,t,l);break e}else for(ve=un(n.stateNode.containerInfo.firstChild),ge=n,$=!0,Le=null,t=la(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(et(),r===l){n=Xe(e,n,t);break e}oe(e,n,r,t)}n=n.child}return n;case 5:return ua(n),e===null&&wi(n),r=n.type,l=n.pendingProps,i=e!==null?e.memoizedProps:null,o=l.children,hi(r,l)?o=null:i!==null&&hi(r,i)&&(n.flags|=32),Ra(e,n),oe(e,n,o,t),n.child;case 6:return e===null&&wi(n),null;case 13:return Ia(e,n,t);case 4:return po(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=nt(n,null,r,t):oe(e,n,r,t),n.child;case 11:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:ze(r,l),_u(e,n,r,l,t);case 7:return oe(e,n,n.pendingProps,t),n.child;case 8:return oe(e,n,n.pendingProps.children,t),n.child;case 12:return oe(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,l=n.pendingProps,i=n.memoizedProps,o=l.value,O(Hr,r._currentValue),r._currentValue=o,i!==null)if(Ie(i.value,o)){if(i.children===l.children&&!fe.current){n=Xe(e,n,t);break e}}else for(i=n.child,i!==null&&(i.return=n);i!==null;){var u=i.dependencies;if(u!==null){o=i.child;for(var s=u.firstContext;s!==null;){if(s.context===r){if(i.tag===1){s=We(-1,t&-t),s.tag=2;var a=i.updateQueue;if(a!==null){a=a.shared;var h=a.pending;h===null?s.next=s:(s.next=h.next,h.next=s),a.pending=s}}i.lanes|=t,s=i.alternate,s!==null&&(s.lanes|=t),ki(i.return,t,n),u.lanes|=t;break}s=s.next}}else if(i.tag===10)o=i.type===n.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(y(341));o.lanes|=t,u=o.alternate,u!==null&&(u.lanes|=t),ki(o,t,n),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===n){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}oe(e,n,l.children,t),n=n.child}return n;case 9:return l=n.type,r=n.pendingProps.children,Zn(n,t),l=Ce(l),r=r(l),n.flags|=1,oe(e,n,r,t),n.child;case 14:return r=n.type,l=ze(r,n.pendingProps),l=ze(r.type,l),Pu(e,n,r,l,t);case 15:return Ta(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:ze(r,l),Nr(e,n),n.tag=1,pe(r)?(e=!0,Ar(n)):e=!1,Zn(n,t),_a(n,r,l),Ei(n,r,l,t),Ni(null,n,r,!0,e,t);case 19:return Ma(e,n,t);case 22:return La(e,n,t)}throw Error(y(156,n.tag))};function Ja(e,n){return js(e,n)}function Ef(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ee(e,n,t,r){return new Ef(e,n,t,r)}function Po(e){return e=e.prototype,!(!e||!e.isReactComponent)}function jf(e){if(typeof e=="function")return Po(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ki)return 11;if(e===Yi)return 14}return 2}function dn(e,n){var t=e.alternate;return t===null?(t=Ee(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function zr(e,n,t,r,l,i){var o=2;if(r=e,typeof e=="function")Po(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Mn:return Cn(t.children,l,i,n);case Qi:o=8,l|=8;break;case Yl:return e=Ee(12,t,n,l|2),e.elementType=Yl,e.lanes=i,e;case Xl:return e=Ee(13,t,n,l),e.elementType=Xl,e.lanes=i,e;case Gl:return e=Ee(19,t,n,l),e.elementType=Gl,e.lanes=i,e;case us:return dl(t,l,i,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case is:o=10;break e;case os:o=9;break e;case Ki:o=11;break e;case Yi:o=14;break e;case Je:o=16,r=null;break e}throw Error(y(130,e==null?e:typeof e,""))}return n=Ee(o,t,n,l),n.elementType=e,n.type=r,n.lanes=i,n}function Cn(e,n,t,r){return e=Ee(7,e,r,n),e.lanes=t,e}function dl(e,n,t,r){return e=Ee(22,e,r,n),e.elementType=us,e.lanes=t,e.stateNode={isHidden:!1},e}function Hl(e,n,t){return e=Ee(6,e,null,n),e.lanes=t,e}function Wl(e,n,t){return n=Ee(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function Cf(e,n,t,r,l){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=jl(0),this.expirationTimes=jl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jl(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function zo(e,n,t,r,l,i,o,u,s){return e=new Cf(e,n,t,u,s),n===1?(n=1,i===!0&&(n|=8)):n=0,i=Ee(3,null,null,n),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},fo(i),e}function Nf(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:In,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function qa(e){if(!e)return pn;e=e._reactInternals;e:{if(Rn(e)!==e||e.tag!==1)throw Error(y(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(pe(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(y(171))}if(e.tag===1){var t=e.type;if(pe(t))return qs(e,t,n)}return n}function ba(e,n,t,r,l,i,o,u,s){return e=zo(t,r,!0,e,l,i,o,u,s),e.context=qa(null),t=e.current,r=ue(),l=cn(t),i=We(r,l),i.callback=n??null,sn(t,i,l),e.current.lanes=l,Gt(e,l,r),me(e,r),e}function fl(e,n,t,r){var l=n.current,i=ue(),o=cn(l);return t=qa(t),n.context===null?n.context=t:n.pendingContext=t,n=We(i,o),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=sn(l,n,o),e!==null&&(De(e,l,o,i),Er(e,l,o)),o}function br(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Au(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function To(e,n){Au(e,n),(e=e.alternate)&&Au(e,n)}function _f(){return null}var ec=typeof reportError=="function"?reportError:function(e){console.error(e)};function Lo(e){this._internalRoot=e}pl.prototype.render=Lo.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(y(409));fl(e,n,null,null)};pl.prototype.unmount=Lo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Tn(function(){fl(null,e,null,null)}),n[Ke]=null}};function pl(e){this._internalRoot=e}pl.prototype.unstable_scheduleHydration=function(e){if(e){var n=Ls();e={blockedOn:null,target:e,priority:n};for(var t=0;t<be.length&&n!==0&&n<be[t].priority;t++);be.splice(t,0,e),t===0&&Ds(e)}};function Ro(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ml(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Vu(){}function Pf(e,n,t,r,l){if(l){if(typeof r=="function"){var i=r;r=function(){var a=br(o);i.call(a)}}var o=ba(n,r,e,0,null,!1,!1,"",Vu);return e._reactRootContainer=o,e[Ke]=o.current,$t(e.nodeType===8?e.parentNode:e),Tn(),o}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var u=r;r=function(){var a=br(s);u.call(a)}}var s=zo(e,0,!1,null,null,!1,!1,"",Vu);return e._reactRootContainer=s,e[Ke]=s.current,$t(e.nodeType===8?e.parentNode:e),Tn(function(){fl(n,s,t,r)}),s}function hl(e,n,t,r,l){var i=t._reactRootContainer;if(i){var o=i;if(typeof l=="function"){var u=l;l=function(){var s=br(o);u.call(s)}}fl(n,o,e,l)}else o=Pf(t,n,e,l,r);return br(o)}zs=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=wt(n.pendingLanes);t!==0&&(Zi(n,t|1),me(n,K()),!(R&6)&&(lt=K()+500,vn()))}break;case 13:Tn(function(){var r=Ye(e,1);if(r!==null){var l=ue();De(r,e,1,l)}}),To(e,1)}};Ji=function(e){if(e.tag===13){var n=Ye(e,134217728);if(n!==null){var t=ue();De(n,e,134217728,t)}To(e,134217728)}};Ts=function(e){if(e.tag===13){var n=cn(e),t=Ye(e,n);if(t!==null){var r=ue();De(t,e,n,r)}To(e,n)}};Ls=function(){return D};Rs=function(e,n){var t=D;try{return D=e,n()}finally{D=t}};ii=function(e,n,t){switch(n){case"input":if(ql(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var l=il(r);if(!l)throw Error(y(90));as(r),ql(r,l)}}}break;case"textarea":ds(e,t);break;case"select":n=t.value,n!=null&&Kn(e,!!t.multiple,n,!1)}};ys=Co;xs=Tn;var zf={usingClientEntryPoint:!1,Events:[Jt,$n,il,vs,gs,Co]},gt={findFiberByHostInstance:kn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Tf={bundleType:gt.bundleType,version:gt.version,rendererPackageName:gt.rendererPackageName,rendererConfig:gt.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ge.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ss(e),e===null?null:e.stateNode},findFiberByHostInstance:gt.findFiberByHostInstance||_f,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var gr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!gr.isDisabled&&gr.supportsFiber)try{nl=gr.inject(Tf),Ue=gr}catch{}}xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=zf;xe.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ro(n))throw Error(y(200));return Nf(e,n,null,t)};xe.createRoot=function(e,n){if(!Ro(e))throw Error(y(299));var t=!1,r="",l=ec;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),n=zo(e,1,!1,null,null,t,!1,r,l),e[Ke]=n.current,$t(e.nodeType===8?e.parentNode:e),new Lo(n)};xe.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(y(188)):(e=Object.keys(e).join(","),Error(y(268,e)));return e=Ss(n),e=e===null?null:e.stateNode,e};xe.flushSync=function(e){return Tn(e)};xe.hydrate=function(e,n,t){if(!ml(n))throw Error(y(200));return hl(null,e,n,!0,t)};xe.hydrateRoot=function(e,n,t){if(!Ro(e))throw Error(y(405));var r=t!=null&&t.hydratedSources||null,l=!1,i="",o=ec;if(t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),n=ba(n,null,e,1,t??null,l,!1,i,o),e[Ke]=n.current,$t(e),r)for(e=0;e<r.length;e++)t=r[e],l=t._getVersion,l=l(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,l]:n.mutableSourceEagerHydrationData.push(t,l);return new pl(n)};xe.render=function(e,n,t){if(!ml(n))throw Error(y(200));return hl(null,e,n,!1,t)};xe.unmountComponentAtNode=function(e){if(!ml(e))throw Error(y(40));return e._reactRootContainer?(Tn(function(){hl(null,null,e,!1,function(){e._reactRootContainer=null,e[Ke]=null})}),!0):!1};xe.unstable_batchedUpdates=Co;xe.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!ml(t))throw Error(y(200));if(e==null||e._reactInternals===void 0)throw Error(y(38));return hl(e,n,t,!1,r)};xe.version="18.3.1-next-f1338f8080-20240426";function nc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(nc)}catch(e){console.error(e)}}nc(),ns.exports=xe;var Lf=ns.exports,Bu=Lf;Ql.createRoot=Bu.createRoot,Ql.hydrateRoot=Bu.hydrateRoot;function Rf({onVoiceUpload:e}){const[n,t]=I.useState(!1),[r,l]=I.useState(0),i=a=>{const h=a.target.files[0];if(h){if(!h.type.startsWith("audio/")){alert("请上传音频文件");return}if(h.size>50*1024*1024){alert("文件大小不能超过50MB");return}o(h)}},o=a=>{t(!0),l(0);const h=setInterval(()=>{l(v=>v>=100?(clearInterval(h),t(!1),e(a),100):v+10)},200)},u=a=>{a.preventDefault();const h=a.dataTransfer.files[0];h&&i({target:{files:[h]}})},s=a=>{a.preventDefault()};return d.jsxs("div",{className:"voice-upload",children:[d.jsx("h2",{children:"🎤 上传你的声音样本"}),d.jsx("p",{className:"description",children:"请上传清晰的音频文件，建议时长30秒以上，包含多种音调"}),d.jsx("div",{className:"upload-area",onDrop:u,onDragOver:s,children:n?d.jsxs("div",{className:"upload-progress",children:[d.jsx("div",{className:"progress-bar",children:d.jsx("div",{className:"progress-fill",style:{width:`${r}%`}})}),d.jsxs("p",{children:["上传中... ",r,"%"]}),d.jsx("p",{className:"tip",children:"AI正在分析你的声音特征..."})]}):d.jsxs("div",{className:"upload-prompt",children:[d.jsx("div",{className:"upload-icon",children:"🎵"}),d.jsx("p",{children:"点击或拖拽音频文件到这里"}),d.jsx("p",{className:"file-types",children:"支持 MP3, WAV, M4A 格式，最大50MB"}),d.jsx("input",{type:"file",accept:"audio/*",onChange:i,className:"file-input"})]})}),d.jsxs("div",{className:"tips",children:[d.jsx("h3",{children:"📝 录制建议："}),d.jsxs("ul",{children:[d.jsx("li",{children:"在安静环境下录制，避免背景噪音"}),d.jsx("li",{children:"保持稳定的距离和音量"}),d.jsx("li",{children:"包含说话、唱歌等多种声音表现"}),d.jsx("li",{children:"建议录制1-3分钟以获得最佳效果"})]})]}),d.jsx("style",{jsx:!0,children:`
        .voice-upload {
          text-align: center;
        }

        h2 {
          color: #333;
          margin-bottom: 10px;
        }

        .description {
          color: #666;
          margin-bottom: 30px;
        }

        .upload-area {
          border: 2px dashed #ccc;
          border-radius: 10px;
          padding: 40px;
          margin: 20px 0;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .upload-area:hover {
          border-color: #667eea;
          background: #f8f9ff;
        }

        .upload-prompt {
          color: #666;
        }

        .upload-icon {
          font-size: 3rem;
          margin-bottom: 10px;
        }

        .file-types {
          font-size: 0.9rem;
          color: #999;
          margin-top: 5px;
        }

        .file-input {
          position: absolute;
          opacity: 0;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          cursor: pointer;
        }

        .progress-bar {
          width: 100%;
          height: 8px;
          background: #eee;
          border-radius: 4px;
          overflow: hidden;
          margin: 20px 0;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #4CAF50, #45a049);
          transition: width 0.3s ease;
        }

        .tip {
          color: #666;
          font-size: 0.9rem;
        }

        .tips {
          text-align: left;
          margin-top: 30px;
          background: #f5f5f5;
          padding: 20px;
          border-radius: 8px;
        }

        .tips h3 {
          margin-bottom: 10px;
          color: #333;
        }

        .tips ul {
          color: #666;
          line-height: 1.6;
        }

        .tips li {
          margin-bottom: 5px;
        }
      `})]})}const Df="https://claw-ai-voice-customizer-production.up.railway.app",Hu={baseURL:Df,endpoints:{uploadVoice:"/api/upload-voice",songTemplates:"/api/song-templates",createOrder:"/api/create-order",health:"/health"}},If=({onRecordingComplete:e})=>{const[n,t]=I.useState(!1),[r,l]=I.useState(null),[i,o]=I.useState(0),[u,s]=I.useState(null),a=I.useRef(null),h=I.useRef(null),v=I.useRef(null),m=async()=>{try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){alert("您的设备不支持录音功能，请使用支持录音的浏览器（如Chrome、Safari）");return}const c=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,sampleRate:44100}});h.current=c;const f=new MediaRecorder(c,{mimeType:"audio/webm;codecs=opus"});a.current=f;const g=[];f.ondataavailable=S=>{S.data.size>0&&g.push(S.data)},f.onstop=()=>{const S=new Blob(g,{type:"audio/webm"}),C=URL.createObjectURL(S);s(S),l(C),k(S)},f.start(1e3),t(!0),o(0),v.current=setInterval(()=>{o(S=>S+1)},1e3)}catch(c){console.error("录音失败:",c),alert("无法访问麦克风，请检查权限设置")}},x=()=>{a.current&&n&&(a.current.stop(),t(!1),v.current&&clearInterval(v.current),h.current&&h.current.getTracks().forEach(c=>c.stop()))},k=async c=>{console.log("录音完成，文件大小:",c.size,"bytes")},w=async()=>{if(!u){alert("请先录制声音");return}const c=new FormData;c.append("voice",u,"recording.webm");try{const f=await fetch(`${Hu.baseURL}${Hu.endpoints.uploadVoice}`,{method:"POST",body:c});if(f.ok){const g=await f.json();e(g)}else throw new Error("上传失败")}catch(f){console.error("上传失败:",f),alert("上传失败，请重试")}},M=()=>{l(null),s(null),o(0)},p=c=>{const f=Math.floor(c/60),g=c%60;return`${f.toString().padStart(2,"0")}:${g.toString().padStart(2,"0")}`};return d.jsxs("div",{className:"voice-recorder",children:[d.jsxs("div",{className:"recorder-header",children:[d.jsx("h3",{children:"🎤 录制你的声音"}),d.jsx("p",{children:"建议录制30秒以上，包含说话和唱歌内容"})]}),d.jsxs("div",{className:"recording-status",children:[n&&d.jsxs("div",{className:"recording-indicator",children:[d.jsx("div",{className:"pulse"}),d.jsxs("span",{children:["录音中... ",p(i)]})]}),r&&!n&&d.jsxs("div",{className:"recording-complete",children:["✅ 录音完成 (",p(i),")"]})]}),d.jsx("div",{className:"recorder-controls",children:r?d.jsxs("div",{className:"recording-preview",children:[d.jsx("audio",{controls:!0,src:r,className:"audio-preview"}),d.jsxs("div",{className:"preview-actions",children:[d.jsx("button",{onClick:w,className:"upload-btn",children:"✅ 使用这个录音"}),d.jsx("button",{onClick:M,className:"rerecord-btn",children:"🔄 重新录制"})]})]}):d.jsxs(d.Fragment,{children:[d.jsx("button",{className:`record-button ${n?"recording":""}`,onClick:n?x:m,children:n?"⏹️ 停止录音":"🎤 开始录音"}),n&&d.jsxs("div",{className:"recording-tips",children:[d.jsx("p",{children:"💡 录音提示："}),d.jsxs("ul",{children:[d.jsx("li",{children:"在安静的环境下录音"}),d.jsx("li",{children:"保持手机距离嘴巴15-20厘米"}),d.jsx("li",{children:"尝试不同的音调和情感"})]})]})]})}),d.jsxs("div",{className:"quality-requirements",children:[d.jsx("h4",{children:"🎯 录音质量要求"}),d.jsxs("ul",{children:[d.jsx("li",{children:"✅ 时长：至少30秒"}),d.jsx("li",{children:"✅ 环境：安静无噪音"}),d.jsx("li",{children:"✅ 内容：包含说话和唱歌"}),d.jsx("li",{children:"✅ 设备：使用手机或电脑麦克风"})]})]})]})};function Mf({onSongSelect:e}){const[n,t]=I.useState("流行"),[r,l]=I.useState(""),i=["流行","摇滚","民谣","电子","R&B","古风","动漫","怀旧"],u=[{id:1,title:"起风了",artist:"买辣椒也用券",category:"流行",duration:"4:15",difficulty:"中等",price:29.9,preview:"/previews/qifengle.mp3",image:"/images/qifengle.jpg"},{id:2,title:"光年之外",artist:"G.E.M.邓紫棋",category:"流行",duration:"3:55",difficulty:"高",price:39.9,preview:"/previews/guangnian.mp3",image:"/images/guangnian.jpg"},{id:3,title:"平凡之路",artist:"朴树",category:"民谣",duration:"4:15",difficulty:"低",price:24.9,preview:"/previews/pingfan.mp3",image:"/images/pingfan.jpg"},{id:4,title:"追光者",artist:"岑宁儿",category:"流行",duration:"3:50",difficulty:"中等",price:29.9,preview:"/previews/zhuiguang.mp3",image:"/images/zhuiguang.jpg"},{id:5,title:"岁月神偷",artist:"金玟岐",category:"流行",duration:"4:10",difficulty:"中等",price:27.9,preview:"/previews/suiyue.mp3",image:"/images/suiyue.jpg"},{id:6,title:"红色高跟鞋",artist:"蔡健雅",category:"流行",duration:"3:26",difficulty:"低",price:22.9,preview:"/previews/redshoes.mp3",image:"/images/redshoes.jpg"}].filter(a=>a.category===n&&(a.title.toLowerCase().includes(r.toLowerCase())||a.artist.toLowerCase().includes(r.toLowerCase()))),s=a=>{e(a)};return d.jsxs("div",{className:"song-selection",children:[d.jsx("h2",{children:"🎵 选择歌曲模板"}),d.jsx("p",{className:"description",children:"选择你喜欢的歌曲，我们将用你的声音重新演绎"}),d.jsxs("div",{className:"filters",children:[d.jsxs("div",{className:"search-box",children:[d.jsx("input",{type:"text",placeholder:"搜索歌曲或歌手...",value:r,onChange:a=>l(a.target.value)}),d.jsx("span",{className:"search-icon",children:"🔍"})]}),d.jsx("div",{className:"categories",children:i.map(a=>d.jsx("button",{className:`category-btn ${n===a?"active":""}`,onClick:()=>t(a),children:a},a))})]}),d.jsx("div",{className:"song-grid",children:u.map(a=>d.jsxs("div",{className:"song-card",children:[d.jsxs("div",{className:"song-image",children:[d.jsx("div",{className:"image-placeholder",children:"🎵"}),d.jsx("div",{className:"song-overlay",children:d.jsx("button",{className:"preview-btn",onClick:()=>console.log("播放预览:",a.title),children:"▶️ 试听"})})]}),d.jsxs("div",{className:"song-info",children:[d.jsx("h3",{children:a.title}),d.jsx("p",{className:"artist",children:a.artist}),d.jsxs("div",{className:"song-meta",children:[d.jsxs("span",{className:"duration",children:["⏱️ ",a.duration]}),d.jsxs("span",{className:`difficulty ${a.difficulty}`,children:[a.difficulty==="高"?"🔥":a.difficulty==="中"?"⚡":"🌱"," ",a.difficulty]})]}),d.jsxs("div",{className:"price-section",children:[d.jsxs("span",{className:"price",children:["¥",a.price]}),d.jsx("button",{className:"select-btn",onClick:()=>s(a),children:"选择此歌"})]})]})]},a.id))}),d.jsx("style",{jsx:!0,children:`
        .song-selection {
          text-align: center;
        }

        h2 {
          color: #333;
          margin-bottom: 10px;
        }

        .description {
          color: #666;
          margin-bottom: 30px;
        }

        .filters {
          margin-bottom: 30px;
        }

        .search-box {
          position: relative;
          max-width: 400px;
          margin: 0 auto 20px;
        }

        .search-box input {
          width: 100%;
          padding: 12px 40px 12px 15px;
          border: 1px solid #ddd;
          border-radius: 25px;
          font-size: 16px;
          outline: none;
        }

        .search-box input:focus {
          border-color: #667eea;
        }

        .search-icon {
          position: absolute;
          right: 15px;
          top: 50%;
          transform: translateY(-50%);
        }

        .categories {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
        }

        .category-btn {
          padding: 8px 16px;
          border: 1px solid #ddd;
          background: white;
          border-radius: 20px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .category-btn.active {
          background: #667eea;
          color: white;
          border-color: #667eea;
        }

        .song-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }

        .song-card {
          background: white;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          overflow: hidden;
          transition: transform 0.3s ease;
        }

        .song-card:hover {
          transform: translateY(-5px);
        }

        .song-image {
          position: relative;
          height: 160px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .image-placeholder {
          font-size: 3rem;
          color: white;
        }

        .song-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .song-card:hover .song-overlay {
          opacity: 1;
        }

        .preview-btn {
          background: rgba(255,255,255,0.9);
          border: none;
          padding: 8px 16px;
          border-radius: 20px;
          cursor: pointer;
        }

        .song-info {
          padding: 15px;
        }

        .song-info h3 {
          margin-bottom: 5px;
          color: #333;
        }

        .artist {
          color: #666;
          margin-bottom: 10px;
        }

        .song-meta {
          display: flex;
          justify-content: space-between;
          margin-bottom: 15px;
          font-size: 0.9rem;
          color: #888;
        }

        .difficulty.high { color: #e74c3c; }
        .difficulty.medium { color: #f39c12; }
        .difficulty.low { color: #27ae60; }

        .price-section {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .price {
          font-size: 1.2rem;
          font-weight: bold;
          color: #e74c3c;
        }

        .select-btn {
          background: #667eea;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 5px;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .select-btn:hover {
          background: #5a6fd8;
        }
      `})]})}function Of({userVoice:e,selectedSong:n,generatedAudio:t,onConfirm:r}){const[l,i]=I.useState(!1),[o,u]=I.useState(0),[s,a]=I.useState(null);I.useEffect(()=>{t&&(i(!1),a(t))},[t]),I.useEffect(()=>{if(n&&!t){i(!0),u(0);const m=setInterval(()=>{u(x=>x>=100?(clearInterval(m),i(!1),100):x+10)},500)}},[n,t]);const h=()=>{r()},v=()=>{const m={title:`我用AI唱了《${n==null?void 0:n.title}》`,text:"快来听听我的AI声音定制作品！",url:window.location.href};navigator.share?navigator.share(m).then(()=>console.log("分享成功")).catch(x=>console.log("分享失败:",x)):(navigator.clipboard.writeText(m.url),alert("链接已复制到剪贴板，快去分享吧！"))};return d.jsxs("div",{className:"preview-player",children:[d.jsx("h2",{children:"🎧 预览试听"}),l?d.jsxs("div",{className:"processing-section",children:[d.jsxs("div",{className:"processing-animation",children:[d.jsx("div",{className:"spinner"}),d.jsx("h3",{children:"AI正在处理你的声音..."}),d.jsxs("p",{children:["将你的声音与《",n==null?void 0:n.title,"》完美融合"]})]}),d.jsxs("div",{className:"progress-container",children:[d.jsx("div",{className:"progress-bar",children:d.jsx("div",{className:"progress-fill",style:{width:`${o}%`}})}),d.jsxs("div",{className:"progress-text",children:[o,"%"]})]}),d.jsxs("div",{className:"processing-tips",children:[d.jsx("h4",{children:"🤖 AI处理中..."}),d.jsxs("ul",{children:[d.jsx("li",{children:"✓ 声音特征提取"}),d.jsx("li",{children:"✓ 音调匹配分析"}),d.jsx("li",{children:"✓ 音乐合成处理"}),d.jsx("li",{children:"✓ 音质优化增强"})]})]})]}):d.jsxs("div",{className:"preview-section",children:[d.jsxs("div",{className:"song-info",children:[d.jsxs("h3",{children:["《",n==null?void 0:n.title,"》"]}),d.jsxs("p",{children:["原唱：",n==null?void 0:n.artist]}),d.jsxs("div",{className:"song-details",children:[d.jsxs("span",{children:["🎵 ",n==null?void 0:n.duration]}),d.jsxs("span",{children:["🔥 ",n==null?void 0:n.difficulty]}),d.jsxs("span",{className:"price",children:["¥",n==null?void 0:n.price]})]})]}),d.jsxs("div",{className:"audio-player",children:[d.jsxs("div",{className:"player-controls",children:[d.jsx("button",{className:"play-btn",children:"▶️ 播放试听"}),d.jsxs("div",{className:"volume-control",children:[d.jsx("span",{children:"🔊"}),d.jsx("input",{type:"range",min:"0",max:"100",defaultValue:"80"})]})]}),d.jsx("div",{className:"audio-wave",children:Array.from({length:20}).map((m,x)=>d.jsx("div",{className:"wave-bar",style:{height:`${Math.random()*40+10}px`}},x))})]}),d.jsxs("div",{className:"action-buttons",children:[d.jsxs("button",{className:"confirm-btn",onClick:h,children:["💝 确认购买 (¥",n==null?void 0:n.price,")"]}),d.jsx("button",{className:"share-btn",onClick:v,children:"📤 分享给好友"})]}),d.jsx("div",{className:"preview-notice",children:d.jsxs("p",{children:["💡 ",d.jsx("strong",{children:"试听说明："}),"当前为30秒预览版本，购买后可获得完整高质量音频文件"]})})]}),d.jsx("style",{jsx:!0,children:`
        .preview-player {
          text-align: center;
        }

        h2 {
          color: #333;
          margin-bottom: 20px;
        }

        .processing-section {
          padding: 40px 20px;
        }

        .processing-animation {
          margin-bottom: 30px;
        }

        .spinner {
          width: 60px;
          height: 60px;
          border: 4px solid #f3f3f3;
          border-top: 4px solid #667eea;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 20px;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .progress-container {
          max-width: 400px;
          margin: 30px auto;
        }

        .progress-bar {
          width: 100%;
          height: 8px;
          background: #f0f0f0;
          border-radius: 4px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #4CAF50, #45a049);
          transition: width 0.3s ease;
        }

        .progress-text {
          text-align: center;
          margin-top: 10px;
          font-weight: bold;
          color: #667eea;
        }

        .processing-tips {
          background: #f8f9ff;
          padding: 20px;
          border-radius: 10px;
          margin-top: 20px;
        }

        .processing-tips h4 {
          margin-bottom: 10px;
          color: #333;
        }

        .processing-tips ul {
          text-align: left;
          color: #666;
          line-height: 1.8;
        }

        .preview-section {
          padding: 20px;
        }

        .song-info h3 {
          color: #333;
          margin-bottom: 5px;
          font-size: 1.5rem;
        }

        .song-details {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin: 15px 0;
          color: #666;
        }

        .song-details .price {
          color: #e74c3c;
          font-weight: bold;
        }

        .audio-player {
          background: #f5f5f5;
          border-radius: 10px;
          padding: 20px;
          margin: 20px 0;
        }

        .player-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .play-btn {
          background: #667eea;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 20px;
          cursor: pointer;
          font-size: 1rem;
        }

        .volume-control {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .audio-wave {
          display: flex;
          justify-content: center;
          align-items: end;
          height: 50px;
          gap: 2px;
        }

        .wave-bar {
          width: 3px;
          background: #667eea;
          border-radius: 2px;
          animation: wave 1s ease-in-out infinite alternate;
        }

        .wave-bar:nth-child(odd) {
          animation-delay: 0.2s;
        }

        @keyframes wave {
          0% { height: 10px; }
          100% { height: 40px; }
        }

        .action-buttons {
          display: flex;
          gap: 15px;
          justify-content: center;
          margin: 30px 0;
        }

        .confirm-btn {
          background: #e74c3c;
          color: white;
          border: none;
          padding: 15px 25px;
          border-radius: 25px;
          font-size: 1.1rem;
          cursor: pointer;
          font-weight: bold;
        }

        .share-btn {
          background: #3498db;
          color: white;
          border: none;
          padding: 15px 25px;
          border-radius: 25px;
          font-size: 1.1rem;
          cursor: pointer;
        }

        .preview-notice {
          background: #fff3cd;
          border: 1px solid #ffeaa7;
          border-radius: 5px;
          padding: 15px;
          color: #856404;
        }
      `})]})}function Ff({userVoice:e,selectedSong:n,generatedAudio:t}){I.useState("ready_to_download");const[r,l]=I.useState(0),i={orderId:"CLAW"+Date.now().toString().slice(-6),product:n==null?void 0:n.title,artist:n==null?void 0:n.artist,price:(n==null?void 0:n.price)||29.9,createdAt:new Date().toLocaleString("zh-CN"),downloadLink:t,validUntil:new Date(Date.now()+7*24*60*60*1e3).toLocaleString("zh-CN"),maxDownloads:3};I.useEffect(()=>{new URLSearchParams(window.location.search).get("from")==="xiaohongshu"&&console.log("用户通过小红书链接访问")},[]);const o=()=>{if(r>=i.maxDownloads){alert(`下载次数已达上限（${i.maxDownloads}次），请联系客服获取新链接`);return}const s=document.createElement("a");s.href=i.downloadLink,s.download=`ClawAI_${n==null?void 0:n.title}_${i.orderId}.mp3`,s.click(),l(a=>a+1),console.log(`用户下载了订单 ${i.orderId}，第${r+1}次下载`),r+1===i.maxDownloads&&setTimeout(()=>{alert("🎉 下载完成！感谢使用Claw AI声音定制服务")},500)},u=()=>{const s=`🎵 我刚用AI唱了《${n==null?void 0:n.title}》，快来听听我的作品！ #AI声音定制 #ClawAI`;navigator.share?navigator.share({title:"我的AI声音作品",text:s,url:window.location.href}):(navigator.clipboard.writeText(s+" "+window.location.href),alert("分享文案已复制到剪贴板！分享后可获得优惠券奖励"))};return d.jsxs("div",{className:"order-management",children:[d.jsx("h2",{children:"🎵 作品已生成"}),d.jsxs("div",{className:"order-summary",children:[d.jsxs("div",{className:"summary-card",children:[d.jsx("h3",{children:"订单详情"}),d.jsxs("div",{className:"order-info",children:[d.jsxs("p",{children:[d.jsx("strong",{children:"订单号："}),i.orderId]}),d.jsxs("p",{children:[d.jsx("strong",{children:"作品："}),"《",i.product,"》"]}),d.jsxs("p",{children:[d.jsx("strong",{children:"原唱："}),i.artist]}),d.jsxs("p",{children:[d.jsx("strong",{children:"生成时间："}),i.createdAt]}),d.jsxs("p",{children:[d.jsx("strong",{children:"下载次数："}),r,"/",i.maxDownloads]})]})]}),d.jsxs("div",{className:"price-breakdown",children:[d.jsx("h3",{children:"服务信息"}),d.jsxs("div",{className:"price-item",children:[d.jsx("span",{children:"服务价格"}),d.jsxs("span",{children:["¥",i.price]})]}),d.jsxs("div",{className:"price-item",children:[d.jsx("span",{children:"有效期"}),d.jsx("span",{children:"7天"})]}),d.jsxs("div",{className:"price-item",children:[d.jsx("span",{children:"下载次数"}),d.jsxs("span",{children:[i.maxDownloads,"次"]})]}),d.jsxs("div",{className:"price-item total",children:[d.jsx("span",{children:d.jsx("strong",{children:"服务状态"})}),d.jsx("span",{children:d.jsx("strong",{children:"✅ 已支付"})})]})]})]}),d.jsxs("div",{className:"completed-section",children:[d.jsxs("div",{className:"success-message",children:[d.jsx("div",{className:"success-icon",children:"🎉"}),d.jsx("h3",{children:"AI声音定制完成！"}),d.jsx("p",{children:"您的专属音乐作品已准备就绪"})]}),d.jsxs("div",{className:"download-info",children:[d.jsxs("p",{children:[d.jsx("strong",{children:"有效期至："}),i.validUntil]}),d.jsxs("p",{children:[d.jsx("strong",{children:"剩余下载："}),i.maxDownloads-r,"次"]}),d.jsxs("p",{className:"notice",children:["💡 链接7天内有效，最多下载",i.maxDownloads,"次"]})]}),d.jsxs("div",{className:"action-buttons",children:[d.jsxs("button",{className:"download-btn",onClick:o,children:["⬇️ 下载作品 (",r,"/",i.maxDownloads,")"]}),d.jsx("button",{className:"share-btn",onClick:u,children:"📤 分享到小红书"})]}),d.jsxs("div",{className:"bonus-section",children:[d.jsx("h4",{children:"🎁 分享奖励"}),d.jsxs("p",{children:["将作品分享到小红书并@我们，下次购买可享受",d.jsx("strong",{children:"8折优惠"}),"！"]}),d.jsx("button",{className:"get-coupon-btn",onClick:()=>{const s=`🎵 我刚用Claw AI定制了《${n==null?void 0:n.title}》，效果太棒了！推荐大家试试～ #AI声音定制 #ClawAI`;navigator.clipboard.writeText(s),alert("分享文案已复制，发布到小红书后截图发给客服即可享受优惠！")},children:"复制分享文案"})]}),d.jsxs("div",{className:"customer-service",children:[d.jsx("h4",{children:"💁 客服支持"}),d.jsxs("p",{children:["如有问题，请联系小红书客服：",d.jsx("strong",{children:"@ClawAI客服"})]}),d.jsxs("p",{children:["或添加微信：",d.jsx("strong",{children:"ClawAI_Service"})]})]})]}),d.jsx("style",{jsx:!0,children:`
        .order-management {
          max-width: 600px;
          margin: 0 auto;
        }

        h2 {
          text-align: center;
          color: #333;
          margin-bottom: 30px;
        }

        .order-summary {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 30px;
        }

        .summary-card, .price-breakdown {
          background: #f8f9ff;
          padding: 20px;
          border-radius: 10px;
          border-left: 4px solid #667eea;
        }

        .summary-card h3, .price-breakdown h3 {
          color: #667eea;
          margin-bottom: 15px;
        }

        .order-info p {
          margin: 8px 0;
          color: #666;
        }

        .price-item {
          display: flex;
          justify-content: space-between;
          margin: 10px 0;
          padding-bottom: 10px;
          border-bottom: 1px solid #eee;
        }

        .price-item.discount {
          color: #27ae60;
          font-weight: bold;
        }

        .price-item.total {
          border-bottom: none;
          border-top: 2px solid #667eea;
          padding-top: 10px;
          margin-top: 10px;
        }

        .payment-section {
          background: white;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .coupon-section, .payment-methods {
          margin-bottom: 25px;
        }

        .coupon-input {
          display: flex;
          gap: 10px;
          margin: 10px 0;
        }

        .coupon-input input {
          flex: 1;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 5px;
        }

        .coupon-input button {
          background: #667eea;
          color: white;
          border: none;
          padding: 10px 15px;
          border-radius: 5px;
          cursor: pointer;
        }

        .available-coupons {
          background: #fff3cd;
          padding: 10px;
          border-radius: 5px;
          font-size: 0.9rem;
          color: #856404;
        }

        .method-options {
          display: flex;
          gap: 15px;
          margin-top: 10px;
        }

        .method-option {
          display: flex;
          align-items: center;
          padding: 10px 15px;
          border: 2px solid #ddd;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .method-option.active {
          border-color: #667eea;
          background: #f0f4ff;
        }

        .method-option input {
          margin-right: 8px;
        }

        .pay-now-btn {
          width: 100%;
          background: #e74c3c;
          color: white;
          border: none;
          padding: 15px;
          border-radius: 8px;
          font-size: 1.1rem;
          font-weight: bold;
          cursor: pointer;
          margin-top: 20px;
        }

        .processing-section {
          text-align: center;
          padding: 40px;
        }

        .spinner {
          width: 50px;
          height: 50px;
          border: 4px solid #f3f3f3;
          border-top: 4px solid #667eea;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 20px;
        }

        .completed-section {
          text-align: center;
        }

        .success-message {
          background: #d4edda;
          color: #155724;
          padding: 20px;
          border-radius: 10px;
          margin-bottom: 20px;
        }

        .success-icon {
          font-size: 3rem;
          margin-bottom: 10px;
        }

        .download-info {
          background: #e7f3ff;
          padding: 15px;
          border-radius: 5px;
          margin: 20px 0;
          text-align: left;
        }

        .notice {
          font-size: 0.9rem;
          color: #666;
          margin-top: 10px;
        }

        .action-buttons {
          display: flex;
          gap: 15px;
          justify-content: center;
          margin: 25px 0;
        }

        .download-btn, .share-btn {
          padding: 12px 25px;
          border: none;
          border-radius: 25px;
          font-size: 1rem;
          cursor: pointer;
          font-weight: bold;
        }

        .download-btn {
          background: #27ae60;
          color: white;
        }

        .share-btn {
          background: #3498db;
          color: white;
        }

        .bonus-section {
          background: #fff3cd;
          padding: 20px;
          border-radius: 10px;
          margin-top: 20px;
        }

        .get-coupon-btn {
          background: #e74c3c;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 20px;
          cursor: pointer;
          margin-top: 10px;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `})]})}function Uf(){const[e,n]=I.useState(1),[t,r]=I.useState(null),[l,i]=I.useState(null),[o,u]=I.useState(null),[s,a]=I.useState("recorder"),h=[{id:1,title:"录制声音",description:"录制或上传你的声音"},{id:2,title:"选择歌曲",description:"选择要替换的歌曲模板"},{id:3,title:"预览试听",description:"试听生成效果"},{id:4,title:"确认订单",description:"支付并获取成品"}],v=w=>{r(w),n(2)},m=w=>{r(w),n(2)},x=w=>{i(w),n(3),setTimeout(()=>{u("/mock-generated-audio.mp3")},2e3)},k=()=>{n(4)};return d.jsxs("div",{className:"container",children:[d.jsxs("div",{className:"header",children:[d.jsx("h1",{children:"🎵 Claw AI 声音定制"}),d.jsx("p",{children:"让你的声音唱出美妙旋律，创造专属音乐体验"})]}),d.jsx("div",{className:"steps",children:h.map(w=>d.jsxs("div",{className:`step ${w.id===e?"active":""} ${w.id<e?"completed":""}`,children:[d.jsx("div",{className:"step-number",children:w.id}),d.jsxs("div",{className:"step-info",children:[d.jsx("div",{className:"step-title",children:w.title}),d.jsx("div",{className:"step-desc",children:w.description})]})]},w.id))}),d.jsxs("div",{className:"content",children:[e===1&&d.jsxs("div",{children:[d.jsxs("div",{className:"upload-method-selector",children:[d.jsx("h3",{children:"选择上传方式"}),d.jsxs("div",{className:"method-buttons",children:[d.jsx("button",{className:`method-btn ${s==="recorder"?"active":""}`,onClick:()=>a("recorder"),children:"🎤 直接录音（推荐）"}),d.jsx("button",{className:`method-btn ${s==="upload"?"active":""}`,onClick:()=>a("upload"),children:"📁 上传音频文件"})]}),s==="recorder"&&d.jsx("div",{className:"method-info",children:d.jsxs("p",{children:["💡 ",d.jsx("strong",{children:"推荐使用录音功能"})," - 移动端用户可直接录制，无需准备音频文件"]})})]}),s==="recorder"?d.jsx(If,{onRecordingComplete:m}):d.jsx(Rf,{onVoiceUpload:v})]}),e===2&&d.jsx(Mf,{onSongSelect:x}),e===3&&d.jsx(Of,{userVoice:t,selectedSong:l,generatedAudio:o,onConfirm:k}),e===4&&d.jsx(Ff,{userVoice:t,selectedSong:l,generatedAudio:o})]}),d.jsx("style",{jsx:!0,children:`
        .steps {
          display: flex;
          justify-content: center;
          margin-bottom: 40px;
          gap: 20px;
        }

        .step {
          display: flex;
          align-items: center;
          opacity: 0.6;
          transition: all 0.3s ease;
        }

        .step.active {
          opacity: 1;
          transform: scale(1.05);
        }

        .step.completed {
          opacity: 0.8;
        }

        .step-number {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255,255,255,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          margin-right: 10px;
        }

        .step.active .step-number {
          background: #4CAF50;
        }

        .step.completed .step-number {
          background: #2196F3;
        }

        .step-info {
          color: white;
        }

        .step-title {
          font-weight: bold;
          margin-bottom: 2px;
        }

        .step-desc {
          font-size: 0.9rem;
          opacity: 0.8;
        }

        .content {
          background: white;
          border-radius: 15px;
          padding: 40px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          min-height: 400px;
        }

        /* 上传方式选择器样式 */
        .upload-method-selector {
          margin-bottom: 30px;
          text-align: center;
        }

        .upload-method-selector h3 {
          margin-bottom: 15px;
          color: #333;
        }

        .method-buttons {
          display: flex;
          gap: 15px;
          justify-content: center;
          margin-bottom: 15px;
        }

        .method-btn {
          padding: 12px 20px;
          border: 2px solid #e0e0e0;
          background: white;
          border-radius: 25px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 14px;
        }

        .method-btn.active {
          border-color: #667eea;
          background: #667eea;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }

        .method-btn:hover:not(.active) {
          border-color: #667eea;
          color: #667eea;
        }

        .method-info {
          background: #f0f7ff;
          padding: 15px;
          border-radius: 10px;
          border-left: 4px solid #3498db;
        }

        .method-info p {
          margin: 0;
          color: #2c3e50;
        }

        /* 移动端优化 */
        @media (max-width: 768px) {
          .steps {
            flex-direction: column;
            align-items: center;
            gap: 15px;
          }

          .step {
            width: 100%;
            max-width: 300px;
          }

          .content {
            padding: 20px;
            margin: 0 10px;
            border-radius: 12px;
          }

          .method-buttons {
            flex-direction: column;
            gap: 10px;
          }

          .method-btn {
            width: 100%;
          }

          .header h1 {
            font-size: 1.5em;
          }

          .header p {
            font-size: 0.9em;
          }
        }
      `})]})}Ql.createRoot(document.getElementById("root")).render(d.jsx(xc.StrictMode,{children:d.jsx(Uf,{})}));
