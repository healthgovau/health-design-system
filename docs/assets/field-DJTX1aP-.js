import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{F as t,I as n,S as r,a as i,l as a}from"./blocks-Qci7bmH8.js";import{n as o,t as s}from"./field.stories-D7_c24mc.js";function c(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return u.jsxs(u.Fragment,{children:[u.jsx(i,{of:s}),`
`,u.jsx(t.h1,{id:`fields`,children:`Fields`}),`
`,u.jsx(t.p,{children:`Fields are supplementary content elements via the output of information/metedata.`}),`
`,u.jsx(t.h2,{id:`elements`,children:`Elements`}),`
`,u.jsx(t.p,{children:`Fields comprise of the following elements:`}),`
`,u.jsxs(t.ul,{children:[`
`,u.jsx(t.li,{children:`Label`}),`
`,u.jsx(t.li,{children:`Value`}),`
`,u.jsx(t.li,{children:`Icon (optional)`}),`
`]}),`
`,u.jsx(t.h2,{id:`layouts`,children:`Layouts`}),`
`,u.jsx(t.p,{children:`Label/value pairs are available in 2 layouts:`}),`
`,u.jsxs(t.ul,{children:[`
`,u.jsx(t.li,{children:`Stacked`}),`
`,u.jsx(t.li,{children:`Inline`}),`
`]}),`
`,u.jsx(t.h2,{id:`icons`,children:`Icons`}),`
`,u.jsx(t.p,{children:`Icons can be output in 2 ways:`}),`
`,u.jsxs(t.ul,{children:[`
`,u.jsx(t.li,{children:`Icon to supplement the label`}),`
`,u.jsx(t.li,{children:`Icon only (label visibly hidden but available to screen readers)`}),`
`]}),`
`,u.jsx(t.h2,{id:`icon-set`,children:`Icon set`}),`
`,u.jsxs(t.p,{children:[`The HDS uses the Font Awesome icon set and applies these via the `,u.jsx(t.code,{children:`::before`}),` pseudo-element as dataURIs via an icon class, such as `,u.jsx(t.code,{children:`health-field--icon-DATE`}),` (where `,u.jsx(t.code,{children:`DATE`}),` is replaced by the appropriate class). This means that application doens't require image references or additional HTML mark-up in the DOM.`]}),`
`,u.jsx(t.h3,{id:`application-of-icons`,children:`Application of icons`}),`
`,u.jsx(t.p,{children:`Icon-oonly must not be used if:`}),`
`,u.jsxs(t.ul,{children:[`
`,u.jsx(t.li,{children:`it does not describe the meaning of a value (such as a link); OR`}),`
`,u.jsx(t.li,{children:`if multiple fields use the same icon (e.g. multiple date fields)`}),`
`]}),`
`,u.jsx(t.h3,{id:`field-groups`,children:`Field groups`}),`
`,u.jsxs(t.p,{children:[`See `,u.jsx(t.a,{href:`/components/detail/field-groups--vertical-group`,children:`field groups`}),` for information about output multiple fields.`]})]})}function l(e={}){let{wrapper:t}={...n(),...e.components};return t?u.jsx(t,{...e,children:u.jsx(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),t(),a(),o()})))()}d();export{l as default};