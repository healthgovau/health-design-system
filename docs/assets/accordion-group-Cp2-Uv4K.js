import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{F as t,I as n,S as r,a as i,l as a}from"./blocks-BUfIS3HS.js";import{n as o,r as s}from"./accordion-group.stories-Bsh4Og0u.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...n(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{of:o}),`
`,(0,u.jsx)(t.h1,{id:`accordion-group`,children:`Accordion group`}),`
`,(0,u.jsx)(t.p,{children:`The accordion group permits multiple accordions to be used together, as well as multiple accordion groups on a page.`}),`
`,(0,u.jsx)(t.h2,{id:`implementation`,children:`Implementation`}),`
`,(0,u.jsx)(t.p,{children:`The accordion component is wrapped in:`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{children:`<ul class="au-accordion-group" id="accordion-group-X">
  <li>
    ACCORDION
  </li>
</ul>
`})}),`
`,(0,u.jsx)(t.h2,{id:`openclose-all-controls`,children:`Open/close all controls`}),`
`,(0,u.jsx)(t.p,{children:`The open/close controls are placed before the accordion group and teh JavaScript references the accordion group ID, as described above.`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{children:`<div class="au-accordion-group__controls">
    <button class="au-accordion-group__control" onclick="return AU.accordion.Open(document.querySelector('#accordion-group-X').getElementsByClassName('js-au-accordion'))">Open all</button>
    <button class="au-accordion-group__control" onclick="return AU.accordion.Close(document.querySelector('#accordion-group-X').getElementsByClassName('js-au-accordion'))">Close all</button>
</div>
`})}),`
`,(0,u.jsx)(t.h3,{id:`multiple-accordion-groups`,children:`Multiple accordion groups`}),`
`,(0,u.jsx)(t.p,{children:`To ensure that controls do not operate the equivalent accordion across groups, use unique IDs on the accordion body and match aria-control references.`}),`
`,(0,u.jsxs)(t.p,{children:[`For example `,(0,u.jsx)(t.code,{children:`accordion-1-1`}),` below:`]}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{children:`<section class="au-accordion">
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
`,(0,u.jsx)(t.h2,{id:`variants`,children:`Variants`}),`
`,(0,u.jsx)(t.p,{children:`Whilst the behaviour of accordion groups is consistent across types, the following variants exist to suit applications.`}),`
`,(0,u.jsxs)(t.p,{children:[`Note that variant classes should be applied to the `,(0,u.jsx)(t.code,{children:`.au-accordion-group`}),`. Accordion variant classes are applied to the `,(0,u.jsx)(t.code,{children:`au.accordion`}),` elements directly.`]}),`
`,(0,u.jsx)(t.h3,{id:`default`,children:`Default`}),`
`,(0,u.jsx)(t.p,{children:`Standard group behaviours and styles`}),`
`,(0,u.jsx)(t.h3,{id:`flush`,children:`Flush`}),`
`,(0,u.jsx)(t.p,{children:`The accordions are grouped togther without spacing. This is particularly suited to applications and can be extended to include rows/tablular data or similar.`}),`
`,(0,u.jsx)(t.h2,{id:`tokens`,children:`Tokens`}),`
`,(0,u.jsx)(t.p,{children:`The following CSS custom variables allow customisation:`}),`
`,(0,u.jsxs)(t.ol,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`--accordion-control-link-text`}),`: accordion control link colour`]}),`
`]})]})}function l(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=r(),t(),a(),s()})))()}d();export{l as default};