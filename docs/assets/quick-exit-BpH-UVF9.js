import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{F as t,I as n,S as r,a as i,l as a}from"./blocks-Bs7e1Dd5.js";import{n as o,t as s}from"./quick-exit.stories-CMwfYo6F.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{of:o}),`
`,(0,u.jsx)(t.h1,{id:`quick-exit`,children:`Quick exit`}),`
`,(0,u.jsx)(t.p,{children:`This provides a control to allow users to leave the current page quickly and should be implemented at a page-level for sensitive content pages.`}),`
`,(0,u.jsx)(t.h2,{id:`presentation`,children:`Presentation`}),`
`,(0,u.jsx)(t.p,{children:`The control is fixed to the top of page and remains on scroll. The page body is offset vertically by the height of the control.`}),`
`,(0,u.jsx)(t.h2,{id:`trigger`,children:`Trigger`}),`
`,(0,u.jsx)(t.p,{children:`The user can click anywhere in the banner (except the 'what is this?' link) or press the 'escape' key to leave the page.`}),`
`,(0,u.jsx)(t.h2,{id:`behaviour`,children:`Behaviour`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsx)(t.li,{children:`The browser DOM is cleared`}),`
`,(0,u.jsx)(t.li,{children:`The current page is removed from the browser's history`}),`
`,(0,u.jsx)(t.li,{children:`https://www.google.com is loaded`}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`accessibility-and-usability`,children:`Accessibility and usability`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[`The control is semantically a `,(0,u.jsx)(t.code,{children:`button`}),` and is focusable using keyboard.`]}),`
`,(0,u.jsx)(t.li,{children:`The control is presented after the skip link control, which are presented on top of the control on keyboard focus.`}),`
`,(0,u.jsx)(t.li,{children:`The control's colours provide sufficient colour contrast and are designed to grab the users' attention.`}),`
`]})]})}function l(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),t(),a(),s()})))()}d();export{l as default};