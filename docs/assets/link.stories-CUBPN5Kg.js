import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Bt as t,Vt as n,a as r,i,r as a,t as o}from"./decorators-B9yiY0Bw.js";var s;function c(){return(c=e((()=>{s=`<p>Some text content followed by a {{#if modifier}}</p><p>{{/if}}<a href="#" class="{{#if modifier}} {{modifier}}{{/if}}">{{type}} link
</a></p>`})))()}var l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{r(),a(),c(),t(),l={title:`Components/Link`,decorators:[o],render:e=>i(s)(e)},u={args:{type:``,modifier:``}},d={name:`Primary`,args:{type:`Primary`,modifier:`au-btn`}},f={args:{...u.args,type:`Secondary`,modifier:`au-btn au-btn--secondary`}},p={args:{...u.args,type:`Tertiary`,modifier:`au-btn au-btn--tertiary`}},m={args:{...u.args,type:`Call to action`,modifier:`au-cta-link`}},h={args:{},render:e=>i(n)(e)},g=[`Default`,`Primary`,`Secondary`,`Tertiary`,`CallToAction`,`CallToActionList`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    type: "",
    modifier: "",
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Primary",
  args: {
    type: "Primary",
    modifier: "au-btn",
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    type: "Secondary",
    modifier: "au-btn au-btn--secondary",
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    type: "Tertiary",
    modifier: "au-btn au-btn--tertiary"
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    type: "Call to action",
    modifier: "au-cta-link",
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {},
  render: (args) => {
    const template = compileTemplate(linkCallToActionListTemplate);
    return template(args);
  },
}`,...h.parameters?.docs?.source}}}})))()}_();export{m as CallToAction,h as CallToActionList,u as Default,d as Primary,f as Secondary,p as Tertiary,g as __namedExportsOrder,l as default};