import{r}from"./react-vendor-C9DUDPxG.js";import{u as P,e as k,a as F}from"./r3f-BYYPHA7p.js";import{k as z,M as x,h as E,a as O,V,l as $,i as j}from"./three-core-Dz50y7sl.js";const I="modulepreload",T=function(e){return"/she-cakelicious/"+e},A={},G=function(t,a,s){let d=Promise.resolve();if(a&&a.length>0){let c=function(o){return Promise.all(o.map(l=>Promise.resolve(l).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const i=document.querySelector("meta[property=csp-nonce]"),v=(i==null?void 0:i.nonce)||(i==null?void 0:i.getAttribute("nonce"));d=c(a.map(o=>{if(o=T(o),o in A)return;A[o]=!0;const l=o.endsWith(".css"),u=l?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${o}"]${u}`))return;const n=document.createElement("link");if(n.rel=l?"stylesheet":I,l||(n.as="script"),n.crossOrigin="",n.href=o,v&&n.setAttribute("nonce",v),document.head.appendChild(n),l)return new Promise((p,m)=>{n.addEventListener("load",p),n.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${o}`)))})}))}function f(c){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=c,window.dispatchEvent(i),!i.defaultPrevented)throw c}return d.then(c=>{for(const i of c||[])i.status==="rejected"&&f(i.reason);return t().catch(f)})};function b(){return b=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var s in a)({}).hasOwnProperty.call(a,s)&&(e[s]=a[s])}return e},b.apply(null,arguments)}const U=()=>parseInt(z.replace(/\D+/g,"")),L=U(),J=r.forwardRef(({children:e,enabled:t=!0,speed:a=1,rotationIntensity:s=1,floatIntensity:d=1,floatingRange:f=[-.1,.1],autoInvalidate:c=!1,...i},v)=>{const o=r.useRef(null);r.useImperativeHandle(v,()=>o.current,[]);const l=r.useRef(Math.random()*1e4);return P(u=>{var n,p;if(!t||a===0)return;c&&u.invalidate();const m=l.current+u.clock.elapsedTime;o.current.rotation.x=Math.cos(m/4*a)/8*s,o.current.rotation.y=Math.sin(m/4*a)/8*s,o.current.rotation.z=Math.sin(m/4*a)/20*s;let g=Math.sin(m/4*a)/10;g=x.mapLinear(g,-.1,.1,(n=f==null?void 0:f[0])!==null&&n!==void 0?n:-.1,(p=f==null?void 0:f[1])!==null&&p!==void 0?p:.1),o.current.position.y=g*d,o.current.updateMatrix()}),r.createElement("group",i,r.createElement("group",{ref:o,matrixAutoUpdate:!1},e))});class q extends j{constructor(){super({uniforms:{time:{value:0},pixelRatio:{value:1}},vertexShader:`
        uniform float pixelRatio;
        uniform float time;
        attribute float size;  
        attribute float speed;  
        attribute float opacity;
        attribute vec3 noise;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vOpacity;

        void main() {
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);
          modelPosition.y += sin(time * speed + modelPosition.x * noise.x * 100.0) * 0.2;
          modelPosition.z += cos(time * speed + modelPosition.x * noise.y * 100.0) * 0.2;
          modelPosition.x += cos(time * speed + modelPosition.x * noise.z * 100.0) * 0.2;
          vec4 viewPosition = viewMatrix * modelPosition;
          vec4 projectionPostion = projectionMatrix * viewPosition;
          gl_Position = projectionPostion;
          gl_PointSize = size * 25. * pixelRatio;
          gl_PointSize *= (1.0 / - viewPosition.z);
          vColor = color;
          vOpacity = opacity;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vOpacity;
        void main() {
          float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
          float strength = 0.05 / distanceToCenter - 0.1;
          gl_FragColor = vec4(vColor, strength * vOpacity);
          #include <tonemapping_fragment>
          #include <${L>=154?"colorspace_fragment":"encodings_fragment"}>
        }
      `})}get time(){return this.uniforms.time.value}set time(t){this.uniforms.time.value=t}get pixelRatio(){return this.uniforms.pixelRatio.value}set pixelRatio(t){this.uniforms.pixelRatio.value=t}}const S=e=>e&&e.constructor===Float32Array,H=e=>[e.r,e.g,e.b],w=e=>e instanceof O||e instanceof V||e instanceof $,M=e=>Array.isArray(e)?e:w(e)?e.toArray():[e,e,e];function h(e,t,a){return r.useMemo(()=>{if(t!==void 0){if(S(t))return t;if(t instanceof E){const s=Array.from({length:e*3},()=>H(t)).flat();return Float32Array.from(s)}else if(w(t)||Array.isArray(t)){const s=Array.from({length:e*3},()=>M(t)).flat();return Float32Array.from(s)}return Float32Array.from({length:e},()=>t)}return Float32Array.from({length:e},a)},[t])}const N=r.forwardRef(({noise:e=1,count:t=100,speed:a=1,opacity:s=1,scale:d=1,size:f,color:c,children:i,...v},o)=>{r.useMemo(()=>k({SparklesImplMaterial:q}),[]);const l=r.useRef(null),u=F(y=>y.viewport.dpr),n=M(d),p=r.useMemo(()=>Float32Array.from(Array.from({length:t},()=>n.map(x.randFloatSpread)).flat()),[t,...n]),m=h(t,f,Math.random),g=h(t,s),R=h(t,a),_=h(t*3,e),C=h(c===void 0?t*3:t,S(c)?c:new E(c),()=>1);return P(y=>{l.current&&l.current.material&&(l.current.material.time=y.clock.elapsedTime)}),r.useImperativeHandle(o,()=>l.current,[]),r.createElement("points",b({key:`particle-${t}-${JSON.stringify(d)}`},v,{ref:l}),r.createElement("bufferGeometry",null,r.createElement("bufferAttribute",{attach:"attributes-position",args:[p,3]}),r.createElement("bufferAttribute",{attach:"attributes-size",args:[m,1]}),r.createElement("bufferAttribute",{attach:"attributes-opacity",args:[g,1]}),r.createElement("bufferAttribute",{attach:"attributes-speed",args:[R,1]}),r.createElement("bufferAttribute",{attach:"attributes-color",args:[C,3]}),r.createElement("bufferAttribute",{attach:"attributes-noise",args:[_,3]})),i||r.createElement("sparklesImplMaterial",{transparent:!0,pixelRatio:u,depthWrite:!1}))});export{J as F,N as S,G as _};
