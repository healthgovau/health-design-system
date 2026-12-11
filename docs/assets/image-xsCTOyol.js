import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{F as t,I as n,S as r,a as i,l as a}from"./blocks-BUfIS3HS.js";import{n as o,t as s}from"./image.stories-D55PTP4k.js";function c(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...n(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{of:s}),`
`,(0,u.jsx)(t.h1,{id:`lazy-load`,children:`Lazy load`}),`
`,(0,u.jsxs)(t.p,{children:[`Images should be lazy loaded to improve `,(0,u.jsx)(t.a,{href:`https://developers.google.com/web/tools/lighthouse/audits/time-to-interactive`,rel:`nofollow`,children:`time to interactive`}),`.`]}),`
`,(0,u.jsx)(t.p,{children:`Images should use width and height attributes.`}),`
`,(0,u.jsx)(t.h2,{id:`reserving-space`,children:`Reserving space`}),`
`,(0,u.jsx)(t.p,{children:`To make sure the page doesn't jump around as images are loaded, we reserve the space initially.`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.code,{children:`max-width`}),` is the original image width`]}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.code,{children:`padding-top`}),` is calculated as a percentage of height width `,(0,u.jsx)(t.code,{children:`height / width * 100`})]}),`
`,(0,u.jsxs)(t.p,{children:[`Requires `,(0,u.jsx)(t.a,{href:`https://github.com/verlok/lazyload`,rel:`nofollow`,children:`LazyLoad`}),`, jQuery and `,(0,u.jsx)(t.a,{href:`/js/health/health.lazyload.js`,children:`health.lazyload.js`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`image-loaded-event`,children:`Image loaded event`}),`
`,(0,u.jsxs)(t.p,{children:[`When an image is loaded `,(0,u.jsx)(t.code,{children:`lazyLoad_loaded`}),` is fired on the image.`]}),`
`,(0,u.jsx)(t.p,{children:`To listen for this event, register an event listener to the image, for example`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-javascript`,children:`$('img[data-src]').on('lazyLoad_loaded', function(event, element) {
  // do something
});
`})})]})}function l(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),t(),a(),o()})))()}d();export{l as default};