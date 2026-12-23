import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{F as t,I as n,S as r,a as i,l as a}from"./blocks-Qci7bmH8.js";import{n as o,t as s}from"./inpage-nav.stories-D8-ENQj6.js";function c(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...n(),...e.components};return u.jsxs(u.Fragment,{children:[u.jsx(i,{of:o}),`
`,u.jsx(t.h1,{id:`in-page-nav`,children:`In page nav`}),`
`,u.jsx(t.p,{children:u.jsxs(t.strong,{children:[`⭐ `,u.jsx(t.a,{href:`https://gold.designsystemau.org/components/inpage-nav/`,rel:`nofollow`,children:`Design System - Inpage nav`})]})}),`
`,u.jsx(t.h2,{id:`dynamic-generation`,children:`Dynamic generation`}),`
`,u.jsx(t.p,{children:`Rather than outputting the markup for the in page nav, this function
will automatically identify all the H2's and generate the navigation
based on that.`}),`
`,u.jsx(t.pre,{children:u.jsx(t.code,{className:`language-javascript`,children:`  /**
   * Dynamically generate the in page nav links.
   *
   * Will only look for and link to H2's.
   *
   * @param selector
   *   The area to look for the links, in a jQuery selector.
   */
  health.inpagenav(selector);
`})}),`
`,u.jsxs(t.p,{children:[`Requires the `,u.jsx(t.a,{href:`https://github.com/renettarenula/anchorific.js/`,rel:`nofollow`,children:`anchorific library`}),`, available in the build/js/libraries folder.`]})]})}function l(e={}){let{wrapper:t}={...n(),...e.components};return t?u.jsx(t,{...e,children:u.jsx(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),t(),a(),s()})))()}d();export{l as default};