import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{r as t,t as n}from"./decorators-BhIu7tQC.js";import{l as r,n as i,t as a,u as o}from"./handlebars-BDQEpJ33.js";var s;function c(){return(c=e((()=>{s=`<div class="au-form__item">
  <label for="email">
    {{label}}
    {{> @label-mandatory }}
  </label>
  <div class="au-form__item-description">
    Health will not share this email. It will only be used to contact you regarding your feedback.
  </div>
  <input class="au-text-input au-text-input--block{{#if error}} error{{/if}}" type="email" id="email" name="email">
</div>
`})))()}var l,u,d,f,p;function m(){return(m=e((()=>{i(),t(),c(),r(),l={title:`Components/Form Controls/Text input`,decorators:[n],argTypes:{error:{control:`boolean`},label:{control:`text`}},render:e=>a(s)(e)},u={args:{error:!1,label:`Email address`}},d={args:{...u.args,error:!0}},f={args:{...u.args},render:e=>a(o)(e)},p=[`Default`,`Error`,`Counter`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    error: false,
    label: "Email address",
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    error: true,
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
  },
  render: (args) => {
    const template = compileTemplate(textInputCounterTemplate);
    return template(args);
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as Counter,u as Default,d as Error,p as __namedExportsOrder,l as default};