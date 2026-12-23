import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{F as t,I as n,S as r,a as i,l as a}from"./blocks-Qci7bmH8.js";import{n as o,t as s}from"./tooltip.stories-B34mIpV4.js";function c(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return u.jsxs(u.Fragment,{children:[u.jsx(i,{of:o}),`
`,u.jsx(t.h1,{id:`tooltip`,children:`Tooltip`}),`
`,u.jsxs(t.p,{children:[`Tooltips use the `,u.jsx(t.a,{href:`https://github.com/floating-ui/floating-ui`,rel:`nofollow`,children:`FloatingUI`}),` library.`]}),`
`,u.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,u.jsx(t.pre,{children:u.jsx(t.code,{children:`health.tooltip(selector, options)
`})}),`
`,u.jsx(t.h2,{id:`arguments`,children:`Arguments`}),`
`,u.jsxs(t.ul,{children:[`
`,u.jsxs(t.li,{children:[u.jsx(t.strong,{children:`selector:`}),` `,u.jsx(t.code,{children:`{string|HTMLElement|NodeList}`}),` the element or elements to which the tooltip should be applied. When using a string then it must be a valid CSS selector string.`]}),`
`,u.jsxs(t.li,{children:[u.jsx(t.strong,{children:`options:`}),` `,u.jsx(t.code,{children:`{object}`}),` tooltip options.`,`
`,u.jsxs(t.ul,{children:[`
`,u.jsxs(t.li,{children:[u.jsx(t.strong,{children:`arrow:`}),` `,u.jsx(t.code,{children:`{boolean}`}),` If true, an arrow will be displayed between the tooltip and the triggering element. If false, no arrow will be displayed.`]}),`
`,u.jsxs(t.li,{children:[u.jsx(t.strong,{children:`autoPosition:`}),` `,u.jsx(t.code,{children:`{boolean}`}),` If true, the popup will automattically appear above or below the tooltip marker so that it remains visible on the screen. If false, then the popup will appear below the tooltip marker.`]}),`
`,u.jsxs(t.li,{children:[u.jsx(t.strong,{children:`boundary:`}),` `,u.jsx(t.code,{children:`{string|Element|Array<Element>|Rect}`}),` Used to determine the boundary that the tooltip will be constrained to. See the FloatingUI documentation on the `,u.jsx(t.a,{href:`https://floating-ui.com/docs/detectoverflow#boundary`,rel:`nofollow`,children:`boundary`}),` property for more information on its usage.`]}),`
`,u.jsxs(t.li,{children:[u.jsx(t.strong,{children:`closeButton:`}),` `,u.jsx(t.code,{children:`{boolean}`}),` If true, a close button will be displayed. If false, no close button will be displayed.`]}),`
`,u.jsxs(t.li,{children:[u.jsx(t.strong,{children:`html:`}),` `,u.jsx(t.code,{children:`{string|null}`}),` Tooltip content. If not provided, the title attribute of the element will be used assuming it is present. If neither are present, the tooltip will be empty.`]}),`
`,u.jsxs(t.li,{children:[u.jsx(t.strong,{children:`postProcess:`}),` `,u.jsx(t.code,{children:`{function}`}),` Anonymous function to be executed after the tooltip has been initialized. This can be used to perform post initialisation actions.`]}),`
`,u.jsxs(t.li,{children:[u.jsx(t.strong,{children:`triggerOn:`}),` `,u.jsx(t.code,{children:`{string}`}),` Event or events which will trigger the display of the tooltip. Multiple events should be separated by a space.`]}),`
`,u.jsxs(t.li,{children:[u.jsx(t.strong,{children:`triggerOff:`}),` `,u.jsx(t.code,{children:`{string}`}),` Event or events which will trigger the hiding of the tooltip. Multiple events should be separated by a space.`]}),`
`]}),`
`]}),`
`]}),`
`,u.jsx(t.p,{children:`Default options`}),`
`,u.jsx(t.pre,{children:u.jsx(t.code,{className:`language-javascript`,children:`{
  arrow: false,
  autoPosition: true,
  boundary: 'clippingAncestors',
  closeButton: false,
  html: null,
  postProcess: () => {},
  triggerOn: 'mouseenter touchstart',
  triggerOff: 'blur mouseleave touchend',
}
`})})]})}function l(e={}){let{wrapper:t}={...n(),...e.components};return t?u.jsx(t,{...e,children:u.jsx(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),t(),a(),s()})))()}d();export{l as default};