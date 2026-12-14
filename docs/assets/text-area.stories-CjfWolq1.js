import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{r as t,t as n}from"./decorators-BhIu7tQC.js";import{d as r,f as i,n as a,t as o}from"./handlebars-DFxjejd7.js";var s;function c(){return(c=e((()=>{s=`<div class="au-form__item">
  <label for="email">
    {{label}}
    {{> @label-mandatory }}
  </label>
  <div class="au-form__item-description">
    Please do not include any personal or financial information - limit is 1200 characters
  </div>
  <textarea class="au-text-input au-text-input--block{{#if error}} error{{/if}}" id="description" name="description"></textarea>
</div>`})))()}var l,u,d,f,p;function m(){return(m=e((()=>{a(),t(),c(),r(),l={title:`Components/Form Controls/Text area`,decorators:[n],argTypes:{error:{control:`boolean`},textArea:{control:`object`}},render:e=>o(s)(e)},u={args:{error:!1,label:`Feedback`}},d={args:{...u.args,error:!0}},f={args:{...u.args},render:e=>o(i)(e)},p=[`Default`,`Error`,`Counter`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    error: false,
    label: "Feedback",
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
    const template = compileTemplate(textAreaCounterTemplate);
    return template(args);
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as Counter,u as Default,d as Error,p as __namedExportsOrder,l as default};