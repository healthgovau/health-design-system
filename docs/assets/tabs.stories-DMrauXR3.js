import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{r as t,t as n}from"./decorators-BhIu7tQC.js";import{n as r,t as i}from"./handlebars-DFxjejd7.js";var a;function o(){return(o=e((()=>{a=`<ul class="health-tabs au-link-list au-link-list--inline">
  <li class="active"><a href="#">Theropods</a></li>
  <li><a href="#">Sauropodomorpha </a></li>
  <li><a href="#">Ornithischia</a></li>
  <li><a href="#">Spinosaurus</a></li>
  <li><a href="#">Acrocanthosaurus</a></li>
  <li><a href="#">Ornithischia</a></li>
</ul>`})))()}var s;function c(){return(c=e((()=>{s=`<h1>Mobile scrolling tabs</h1>
<p>Adding a wrapper to the tabs forces horizontal scrolling on mobile devices.</p>

<div class="health-tabs-wrapper">
  <div class="health-tabs-wrapper-inner">
    <ul class="health-tabs au-link-list au-link-list--inline">
      <li class="active"><a href="#">Theropods</a></li>
      <li><a href="#">Sauropodomorpha </a></li>
      <li><a href="#">Ornithischia</a></li>
      <li><a href="#">Spinosaurus</a></li>
      <li><a href="#">Acrocanthosaurus</a></li>
      <li><a href="#">Ornithischia</a></li>
    </ul>
  </div>
</div>
`})))()}var l,u,d,f;function p(){return(p=e((()=>{r(),t(),o(),c(),l={title:`Components/Navigation/Tabs`,decorators:[n],render:e=>i(a)(e)},u={args:{}},d={args:{},render:e=>i(s)(e)},f=[`Default`,`MobileScroll`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{ args: {} }`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {},
  render: (args) => {
    const template = compileTemplate(tabsMobileScrollTemplate);
    return template(args);
  },
}`,...d.parameters?.docs?.source}}}})))()}p();export{u as Default,d as MobileScroll,f as __namedExportsOrder,l as default};