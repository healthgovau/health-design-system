import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{F as t,I as n,S as r,a as i,l as a}from"./blocks-Qci7bmH8.js";import{n as o,r as s}from"./accordion-group.stories-jy2IpaZ2.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...n(),...e.components};return u.jsxs(u.Fragment,{children:[u.jsx(i,{of:o}),`
`,u.jsx(t.h1,{id:`accordion-group`,children:`Accordion group`}),`
`,u.jsx(t.p,{children:`The accordion group permits multiple accordions to be used together, as well as multiple accordion groups on a page.`}),`
`,u.jsx(t.h2,{id:`implementation`,children:`Implementation`}),`
`,u.jsx(t.p,{children:`The accordion component is wrapped in:`}),`
`,u.jsx(t.pre,{children:u.jsx(t.code,{children:`<ul class="au-accordion-group" id="accordion-group-X">
  <li>
    ACCORDION
  </li>
</ul>
`})}),`
`,u.jsx(t.h2,{id:`openclose-all-controls`,children:`Open/close all controls`}),`
`,u.jsx(t.p,{children:`The open/close controls are placed before the accordion group and teh JavaScript references the accordion group ID, as described above.`}),`
`,u.jsx(t.pre,{children:u.jsx(t.code,{children:`<div class="au-accordion-group__controls">
    <button class="au-accordion-group__control" onclick="return AU.accordion.Open(document.querySelector('#accordion-group-X').getElementsByClassName('js-au-accordion'))">Open all</button>
    <button class="au-accordion-group__control" onclick="return AU.accordion.Close(document.querySelector('#accordion-group-X').getElementsByClassName('js-au-accordion'))">Close all</button>
</div>
`})}),`
`,u.jsx(t.h3,{id:`multiple-accordion-groups`,children:`Multiple accordion groups`}),`
`,u.jsx(t.p,{children:`To ensure that controls do not operate the equivalent accordion across groups, use unique IDs on the accordion body and match aria-control references.`}),`
`,u.jsxs(t.p,{children:[`For example `,u.jsx(t.code,{children:`accordion-1-1`}),` below:`]}),`
`,u.jsx(t.pre,{children:u.jsx(t.code,{children:`<section class="au-accordion">
    <button class="au-accordion__title js-au-accordion au-accordion--closed" aria-controls="accordion-1-1"
    aria-expanded="false" onclick="return AU.accordion.Toggle( this )">
        TITLE
    </button>

    <div class="au-accordion__body au-accordion--closed" id="accordion-1-1">
        <div class="au-accordion__body-wrapper">
            BODY CONTENTS
        </div>
    </div>
</section>
`})}),`
`,u.jsx(t.h2,{id:`variants`,children:`Variants`}),`
`,u.jsx(t.p,{children:`Whilst the behaviour of accordion groups is consistent across types, the following variants exist to suit applications.`}),`
`,u.jsxs(t.p,{children:[`Note that variant classes should be applied to the `,u.jsx(t.code,{children:`.au-accordion-group`}),`. Accordion variant classes are applied to the `,u.jsx(t.code,{children:`au.accordion`}),` elements directly.`]}),`
`,u.jsx(t.h3,{id:`default`,children:`Default`}),`
`,u.jsx(t.p,{children:`Standard group behaviours and styles`}),`
`,u.jsx(t.h3,{id:`flush`,children:`Flush`}),`
`,u.jsx(t.p,{children:`The accordions are grouped togther without spacing. This is particularly suited to applications and can be extended to include rows/tablular data or similar.`}),`
`,u.jsx(t.h2,{id:`tokens`,children:`Tokens`}),`
`,u.jsx(t.p,{children:`The following CSS custom variables allow customisation:`}),`
`,u.jsxs(t.ol,{children:[`
`,u.jsxs(t.li,{children:[u.jsx(t.strong,{children:`--accordion-control-link-text`}),`: accordion control link colour`]}),`
`]})]})}function l(e={}){let{wrapper:t}={...n(),...e.components};return t?u.jsx(t,{...e,children:u.jsx(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),t(),a(),s()})))()}d();export{l as default};