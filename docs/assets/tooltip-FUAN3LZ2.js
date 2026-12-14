import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{F as t,I as n,S as r,a as i,l as a}from"./blocks-Bs7e1Dd5.js";import{n as o,t as s}from"./tooltip.stories-GluIYhLJ.js";function c(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{of:o}),`
`,(0,u.jsx)(t.h1,{id:`tooltip`,children:`Tooltip`}),`
`,(0,u.jsxs)(t.p,{children:[`Tooltips use the `,(0,u.jsx)(t.a,{href:`https://github.com/floating-ui/floating-ui`,rel:`nofollow`,children:`FloatingUI`}),` library.`]}),`
`,(0,u.jsx)(t.h2,{id:`usage`,children:`Usage`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{children:`health.tooltip(selector, options)
`})}),`
`,(0,u.jsx)(t.h2,{id:`arguments`,children:`Arguments`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`selector:`}),` `,(0,u.jsx)(t.code,{children:`{string|HTMLElement|NodeList}`}),` the element or elements to which the tooltip should be applied. When using a string then it must be a valid CSS selector string.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`options:`}),` `,(0,u.jsx)(t.code,{children:`{object}`}),` tooltip options.`,`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`arrow:`}),` `,(0,u.jsx)(t.code,{children:`{boolean}`}),` If true, an arrow will be displayed between the tooltip and the triggering element. If false, no arrow will be displayed.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`autoPosition:`}),` `,(0,u.jsx)(t.code,{children:`{boolean}`}),` If true, the popup will automattically appear above or below the tooltip marker so that it remains visible on the screen. If false, then the popup will appear below the tooltip marker.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`boundary:`}),` `,(0,u.jsx)(t.code,{children:`{string|Element|Array<Element>|Rect}`}),` Used to determine the boundary that the tooltip will be constrained to. See the FloatingUI documentation on the `,(0,u.jsx)(t.a,{href:`https://floating-ui.com/docs/detectoverflow#boundary`,rel:`nofollow`,children:`boundary`}),` property for more information on its usage.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`closeButton:`}),` `,(0,u.jsx)(t.code,{children:`{boolean}`}),` If true, a close button will be displayed. If false, no close button will be displayed.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`html:`}),` `,(0,u.jsx)(t.code,{children:`{string|null}`}),` Tooltip content. If not provided, the title attribute of the element will be used assuming it is present. If neither are present, the tooltip will be empty.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`postProcess:`}),` `,(0,u.jsx)(t.code,{children:`{function}`}),` Anonymous function to be executed after the tooltip has been initialized. This can be used to perform post initialisation actions.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`triggerOn:`}),` `,(0,u.jsx)(t.code,{children:`{string}`}),` Event or events which will trigger the display of the tooltip. Multiple events should be separated by a space.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`triggerOff:`}),` `,(0,u.jsx)(t.code,{children:`{string}`}),` Event or events which will trigger the hiding of the tooltip. Multiple events should be separated by a space.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,u.jsx)(t.p,{children:`Default options`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-javascript`,children:`{
  arrow: false,
  autoPosition: true,
  boundary: 'clippingAncestors',
  closeButton: false,
  html: null,
  postProcess: () => {},
  triggerOn: 'mouseenter touchstart',
  triggerOff: 'blur mouseleave touchend',
}
`})})]})}function l(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),t(),a(),s()})))()}d();export{l as default};