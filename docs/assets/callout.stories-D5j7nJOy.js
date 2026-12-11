import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{r as n,t as r}from"./decorators-BhIu7tQC.js";import{Lt as i,Rt as a,n as o,t as s}from"./handlebars-BDQEpJ33.js";var c;function l(){return(l=e((()=>{c=`<div class="au-callout {{#if modifier}}{{modifier}}{{/if}}">
  <h2 class="au-display-md">This is our new website</h2>
  <p>{{content}}</p>
</div>`})))()}var u=t({Default:()=>f,Quaternary:()=>h,Secondary:()=>p,Simple:()=>_,Success:()=>g,Tertiary:()=>m,__namedExportsOrder:()=>v,default:()=>d}),d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{o(),n(),a(),l(),d={title:`Components/Callout`,decorators:[r],argTypes:{content:{control:`text`},modifier:{control:`text`}},render:e=>s(i)(e)},f={args:{content:`More than 20 almost-complete t rex skeletons have been found. The most perfect, nicknamed Sue, was unearthed in South Dakota, USA, 20 years ago.`,modifier:``}},p={args:{...f.args,modifier:`au-callout--secondary`}},m={args:{...f.args,modifier:`au-callout--tertiary`}},h={args:{...f.args,modifier:`au-callout--quaternary`}},g={args:{...f.args,modifier:`au-callout--success`}},_={args:{...f.args,modifier:`au-callout--simple`},render:e=>s(c)(e)},v=[`Default`,`Secondary`,`Tertiary`,`Quaternary`,`Success`,`Simple`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    content: "More than 20 almost-complete t rex skeletons have been found. The most perfect, nicknamed Sue, was unearthed in South Dakota, USA, 20 years ago.",
    modifier: "",
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    modifier: "au-callout--secondary",
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    modifier: "au-callout--tertiary",
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    modifier: "au-callout--quaternary",
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    modifier: "au-callout--success",
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    modifier: "au-callout--simple",
  },
  render: (args) => {
    const template = compileTemplate(calloutSimpleTemplate);
    return template(args);
  },
}`,..._.parameters?.docs?.source}}}})))()}export{u as n,y as r,f as t};