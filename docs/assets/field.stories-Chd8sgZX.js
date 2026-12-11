import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{r as n,t as r}from"./decorators-BhIu7tQC.js";import{Ct as i,n as a,t as o,wt as s}from"./handlebars-BDQEpJ33.js";var c;function l(){return(l=e((()=>{c=`<h4>Generic fields</h4>
<p>These apply broadly across products to describe field types.</p>
<div class="health-field{{#if modifier}} {{modifier}}{{/if}} health-field--icon-date">
  <div class="health-field__label">Date label:</div>
  <div class="health-field__item">Date-based field</div>
</div>

<div class="health-field{{#if modifier}} {{modifier}}{{/if}} health-field--icon-duration">
  <div class="health-field__label">Time label:</div>
  <div class="health-field__item">Time-based field</div>
</div>

<div class="health-field{{#if modifier}} {{modifier}}{{/if}} health-field--icon-type">
  <div class="health-field__label">Type/category label:</div>
  <div class="health-field__item">Type/category-based field</div>
</div>

<div class="health-field{{#if modifier}} {{modifier}}{{/if}} health-field--icon-location">
  <div class="health-field__label">Location label:</div>
  <div class="health-field__item">Location-based field</div>
</div>

<div class="health-field{{#if modifier}} {{modifier}}{{/if}} health-field--icon-contact">
  <div class="health-field__label">Contact label:</div>
  <div class="health-field__item">Contact-based field</div>
</div>

<div class="health-field{{#if modifier}} {{modifier}}{{/if}} health-field--icon-link">
  <div class="health-field__label">Link label:</div>
  <div class="health-field__item"><a href="https://www.health.gov.au">Link-based field</a></div>
</div>

<h4>Specific fields</h4>
<p>These are product-specific and can be applied as appropriate.</p>
<div class="health-field{{#if modifier}} {{modifier}}{{/if}} health-field--icon-news">
  <div class="health-field__label">News type:</div>
  <div class="health-field__item">News type field</div>
</div>
`})))()}var u=t({Default:()=>f,IconOnly:()=>g,Inline:()=>m,InlineLabelWithIcon:()=>h,ListOfIcons:()=>_,StackedLabelWithIcon:()=>p,__namedExportsOrder:()=>v,default:()=>d}),d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{a(),n(),s(),l(),d={title:`Components/Metadata/Field`,decorators:[r],render:e=>o(i)(e)},f={name:`Stacked`,args:{label:`Genus`,item:`Tyrannosaurus rex`,modifier:``}},p={name:`Stacked (label with icon)`,args:{...f.args,modifier:`health-field--icon`},render:e=>o(c)(e)},m={args:{...f.args,modifier:`health-field--inline`}},h={name:`Inline (label with icon)`,args:{...f.args,modifier:`health-field--inline health-field--icon`},render:e=>o(c)(e)},g={args:{...f.args,modifier:`health-field--icon-only`}},_={name:`List of icons`,args:{...f.args,modifier:`health-field--icon-only`},render:e=>o(c)(e)},v=[`Default`,`StackedLabelWithIcon`,`Inline`,`InlineLabelWithIcon`,`IconOnly`,`ListOfIcons`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Stacked",
  args: {
    label: "Genus",
    item: "Tyrannosaurus rex",
    modifier: "",
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Stacked (label with icon)",
  args: {
    ...Default.args,
    modifier: "health-field--icon",
  },
  render: (args) => {
    const template = compileTemplate(fieldIconsTemplate);
    return template(args);
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    modifier: "health-field--inline",
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Inline (label with icon)",
  args: {
    ...Default.args,
    modifier: "health-field--inline health-field--icon",
  },
  render: (args) => {
    const template = compileTemplate(fieldIconsTemplate);
    return template(args);
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    modifier: "health-field--icon-only",
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "List of icons",
  args: {
    ...Default.args,
    modifier: "health-field--icon-only",
  },
  render: (args) => {
    const template = compileTemplate(fieldIconsTemplate);
    return template(args);
  },
}`,..._.parameters?.docs?.source}}}})))()}export{y as n,u as t};