import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,h as n,i as r,m as i,r as a,t as o}from"./decorators-B9yiY0Bw.js";var s;function c(){return(c=e((()=>{s=`<div class="au-form__item">
  <label for="email">
    {{label}}
    {{> @label-mandatory }}
  </label>
  <div class="au-form__item-description">
    Please do not include any personal or financial information - limit is 1200 characters
  </div>
  <textarea class="au-text-input au-text-input--block{{#if error}} error{{/if}}" id="description" name="description"></textarea>
</div>`})))()}var l,u,d,f,p;function m(){return(m=e((()=>{t(),a(),c(),i(),l={title:`Components/Form Controls/Text area`,decorators:[o],argTypes:{error:{control:`boolean`},textArea:{control:`object`}},render:e=>r(s)(e)},u={args:{error:!1,label:`Feedback`}},d={args:{...u.args,error:!0}},f={args:{...u.args},render:e=>r(n)(e)},p=[`Default`,`Error`,`Counter`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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