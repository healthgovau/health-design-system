import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ot as n,a as r,i,kt as a,r as o,t as s}from"./decorators-B9yiY0Bw.js";var c;function l(){return(l=e((()=>{c=`<h4>Generic fields</h4>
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
`})))()}var u=t({Default:()=>f,IconOnly:()=>_,Inline:()=>m,InlineCommaSeparated:()=>h,InlineLabelWithIcon:()=>g,ListOfIcons:()=>v,StackedLabelWithIcon:()=>p,__namedExportsOrder:()=>y,default:()=>d}),d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{r(),o(),a(),l(),d={title:`Components/Metadata/Field`,decorators:[s],render:e=>i(n)(e)},f={name:`Stacked`,args:{label:`Genus`,item:`Tyrannosaurus rex`,modifier:``}},p={name:`Stacked (label with icon)`,args:{...f.args,modifier:`health-field--icon`}},m={args:{...f.args,modifier:`health-field--inline`}},h={name:`Inline - comma separated`,args:{...f.args,modifier:`health-field--inline-comma-separated`}},g={name:`Inline (label with icon)`,args:{...f.args,modifier:`health-field--inline health-field--icon`}},_={args:{...f.args,modifier:`health-field--icon-only`}},v={name:`List of icons`,args:{...f.args,modifier:`health-field--icon-only`},render:e=>i(c)(e)},y=[`Default`,`StackedLabelWithIcon`,`Inline`,`InlineCommaSeparated`,`InlineLabelWithIcon`,`IconOnly`,`ListOfIcons`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    modifier: "health-field--inline",
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Inline - comma separated",
  args: {
    ...Default.args,
    modifier: "health-field--inline-comma-separated",
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Inline (label with icon)",
  args: {
    ...Default.args,
    modifier: "health-field--inline health-field--icon",
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    modifier: "health-field--icon-only",
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "List of icons",
  args: {
    ...Default.args,
    modifier: "health-field--icon-only",
  },
  render: (args) => {
    const template = compileTemplate(fieldIconsTemplate);
    return template(args);
  },
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,u as t};