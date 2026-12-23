import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{F as t,I as n,S as r,a as i,l as a}from"./blocks-Qci7bmH8.js";import{n as o,t as s}from"./quick-exit.stories-ZCfQDh_E.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return u.jsxs(u.Fragment,{children:[u.jsx(i,{of:o}),`
`,u.jsx(t.h1,{id:`quick-exit`,children:`Quick exit`}),`
`,u.jsx(t.p,{children:`This provides a control to allow users to leave the current page quickly and should be implemented at a page-level for sensitive content pages.`}),`
`,u.jsx(t.h2,{id:`presentation`,children:`Presentation`}),`
`,u.jsx(t.p,{children:`The control is fixed to the top of page and remains on scroll. The page body is offset vertically by the height of the control.`}),`
`,u.jsx(t.h2,{id:`trigger`,children:`Trigger`}),`
`,u.jsx(t.p,{children:`The user can click anywhere in the banner (except the 'what is this?' link) or press the 'escape' key to leave the page.`}),`
`,u.jsx(t.h2,{id:`behaviour`,children:`Behaviour`}),`
`,u.jsxs(t.ul,{children:[`
`,u.jsx(t.li,{children:`The browser DOM is cleared`}),`
`,u.jsx(t.li,{children:`The current page is removed from the browser's history`}),`
`,u.jsx(t.li,{children:`https://www.google.com is loaded`}),`
`]}),`
`,u.jsx(t.h2,{id:`accessibility-and-usability`,children:`Accessibility and usability`}),`
`,u.jsxs(t.ul,{children:[`
`,u.jsxs(t.li,{children:[`The control is semantically a `,u.jsx(t.code,{children:`button`}),` and is focusable using keyboard.`]}),`
`,u.jsx(t.li,{children:`The control is presented after the skip link control, which are presented on top of the control on keyboard focus.`}),`
`,u.jsx(t.li,{children:`The control's colours provide sufficient colour contrast and are designed to grab the users' attention.`}),`
`]})]})}function l(e={}){let{wrapper:t}={...n(),...e.components};return t?u.jsx(t,{...e,children:u.jsx(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),t(),a(),s()})))()}d();export{l as default};