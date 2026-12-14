import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{r as n,t as r}from"./decorators-BhIu7tQC.js";import{n as i,t as a}from"./handlebars-DFxjejd7.js";var o;function s(){return(s=e((()=>{o=`<h2>{{ name }} group variant</h2>
<p>{{notes}}</p>

<h3>{{ name }} group of stacked fields</h3>
<div class="health-field-group {{#if modifier}} {{modifier}}{{/if}}">
  <div class="health-field">
    <div class="health-field__label">Date published:</div>
    <div class="health-field__item">23 May 2024</div>
  </div>
  <div class="health-field">
    <div class="health-field__label">Duration:</div>
    <div class="health-field__item">30 minutes</div>
  </div>
  <div class="health-field">
    <div class="health-field__label">Type:</div>
    <div class="health-field__item">News article</div>
  </div>
</div>

<hr>

<h3>{{ name }} group of stacked (label with icon) fields</h3>
<div class="health-field-group {{#if modifier}} {{modifier}}{{/if}}">
  <div class="health-field health-field--icon health-field--icon-date">
    <div class="health-field__label">Date published:</div>
    <div class="health-field__item">23 May 2024</div>
  </div>
  <div class="health-field health-field--icon health-field--icon-duration">
    <div class="health-field__label">Duration:</div>
    <div class="health-field__item">30 minutes</div>
  </div>
  <div class="health-field health-field--icon health-field--icon-type">
    <div class="health-field__label">Type:</div>
    <div class="health-field__item">News article</div>
  </div>
</div>

<hr>

<h3>{{ name }} group of inline fields</h3>
<div class="health-field-group {{#if modifier}} {{modifier}}{{/if}}">
  <div class="health-field health-field--inline">
    <div class="health-field__label">Date published:</div>
    <div class="health-field__item">23 May 2024</div>
  </div>
  <div class="health-field health-field--inline">
    <div class="health-field__label">Duration:</div>
    <div class="health-field__item">30 minutes</div>
  </div>
  <div class="health-field health-field--inline">
    <div class="health-field__label">Type:</div>
    <div class="health-field__item">News article</div>
  </div>
</div>

<hr>

<h3>{{ name }} group of inline (label with icon) fields</h3>
<div class="health-field-group {{#if modifier}} {{modifier}}{{/if}}">
  <div class="health-field health-field--inline health-field--icon health-field--icon-date">
    <div class="health-field__label">Date published:</div>
    <div class="health-field__item">23 May 2024</div>
  </div>
  <div class="health-field health-field--inline health-field--icon health-field--icon-duration">
    <div class="health-field__label">Duration:</div>
    <div class="health-field__item">30 minutes</div>
  </div>
  <div class="health-field health-field--inline health-field--icon health-field--icon-type">
    <div class="health-field__label">Type:</div>
    <div class="health-field__item">News article</div>
  </div>
</div>

<hr>


<h3>{{ name }} group of icon-only fields</h3>
<div class="health-field-group {{#if modifier}} {{modifier}}{{/if}}">
  <div class="health-field health-field--icon-only health-field--icon-date">
    <div class="health-field__label">Date published:</div>
    <div class="health-field__item">23 May 2024</div>
  </div>
  <div class="health-field health-field--icon-only health-field--icon-duration">
    <div class="health-field__label">Duration:</div>
    <div class="health-field__item">30 minutes</div>
  </div>
  <div class="health-field health-field--icon-only health-field--icon-type">
    <div class="health-field__label">Type:</div>
    <div class="health-field__item">News article</div>
  </div>
</div>`})))()}var c=t({Default:()=>u,Horizontal:()=>d,HorizontalFixed:()=>f,__namedExportsOrder:()=>p,default:()=>l}),l,u,d,f,p;function m(){return(m=e((()=>{i(),n(),s(),l={title:`Components/Metadata/Field groups`,decorators:[r],render:e=>a(o)(e)},u={name:`Vertical group`,args:{name:`Vertical`,modifier:``,notes:`The default vertical group stacks fields on top of each other on all devices.`}},d={name:`Horizontal group`,args:{...u.args,name:`Horizontal`,modifier:`health-field-group--horizontal`,notes:`The horizontal group displays fields inline but responsively switches to vertical on mobile.`}},f={name:`Horizontal (fixed) group`,args:{...u.args,name:`Horizontal (fixed)`,modifier:`health-field-group--horizontal-stubborn`,notes:`The horizontal (fixed) group looks the same across all devices and doesn't stack on mobile. A great space-saver for few fields but to be used judiciously.`}},p=[`Default`,`Horizontal`,`HorizontalFixed`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Vertical group",
  args: {
    name: "Vertical",
    modifier: "",
    notes:
      "The default vertical group stacks fields on top of each other on all devices.",
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Horizontal group",
  args: {
    ...Default.args,
    name: "Horizontal",
    modifier: "health-field-group--horizontal",
    notes:
      "The horizontal group displays fields inline but responsively switches to vertical on mobile.",
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Horizontal (fixed) group",
  args: {
    ...Default.args,
    name: "Horizontal (fixed)",
    modifier: "health-field-group--horizontal-stubborn",
    notes:
      "The horizontal (fixed) group looks the same across all devices and doesn't stack on mobile. A great space-saver for few fields but to be used judiciously.",
  },
}`,...f.parameters?.docs?.source}}}})))()}export{m as n,c as t};