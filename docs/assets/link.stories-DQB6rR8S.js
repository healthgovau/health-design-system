import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{r as t,t as n}from"./decorators-BhIu7tQC.js";import{Ft as r,It as i,n as a,t as o}from"./handlebars-DFxjejd7.js";var s;function c(){return(c=e((()=>{s=`<p>Some text content followed by a {{#if modifier}}</p><p>{{/if}}<a href="#" class="{{#if modifier}} {{modifier}}{{/if}}">{{type}} link
</a></p>`})))()}var l,u,d,f,p,m,h;function g(){return(g=e((()=>{a(),t(),c(),r(),l={title:`Components/Link`,decorators:[n],render:e=>o(s)(e)},u={name:`Primary`,args:{type:`Primary`,modifier:`au-btn`}},d={args:{...u.args,type:`Secondary`,modifier:`au-btn au-btn--secondary`}},f={args:{...u.args,type:`Tertiary`,modifier:`au-btn au-btn--tertiary`}},p={args:{...u.args,type:`Call to action`,modifier:`au-cta-link`}},m={args:{},render:e=>o(i)(e)},h=[`Default`,`Secondary`,`Tertiary`,`CallToAction`,`CallToActionList`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Primary",
  args: {
    type: "Primary",
    modifier: "au-btn",
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    type: "Secondary",
    modifier: "au-btn au-btn--secondary",
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    type: "Tertiary",
    modifier: "au-btn au-btn--tertiary"
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    type: "Call to action",
    modifier: "au-cta-link",
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {},
  render: (args) => {
    const template = compileTemplate(linkCallToActionListTemplate);
    return template(args);
  },
}`,...m.parameters?.docs?.source}}}})))()}g();export{p as CallToAction,m as CallToActionList,u as Default,d as Secondary,f as Tertiary,h as __namedExportsOrder,l as default};