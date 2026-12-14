import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{r as n,t as r}from"./decorators-BhIu7tQC.js";import{at as i,ct as a,it as o,n as s,ot as c,rt as l,st as u,t as d}from"./handlebars-DFxjejd7.js";var f=t({Contact:()=>h,Default:()=>m,Video:()=>g,__namedExportsOrder:()=>_,default:()=>p}),p,m,h,g,_;function v(){return(v=e((()=>{s(),n(),i(),u(),l(),p={title:`Components/References/Inline reference`,decorators:[r],render:e=>d(c)(e)},m={args:{image:{link:!0,url:`./images/picsum-20-1865x1319.jpg`,width:800,height:450,ratio:56.25,modifier:`image--link image--border`}}},h={args:{...m.args},render:e=>d(a)(e)},g={args:{image:{link:!0,url:`https://picsum.photos/id/867/800/450`,ratio:56.25,modifier:`image--link image--border`,width:800,height:450}},render:e=>d(o)(e)},_=[`Default`,`Contact`,`Video`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    image: {
      link: true,
      url: "./images/picsum-20-1865x1319.jpg",
      width: 800,
      height: 450,
      ratio: 56.25,
      modifier: "image--link image--border",
    },
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
  },
  render: (args) => {
    const template = compileTemplate(inlineReferenceContactTemplate);
    return template(args);
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    image: {
      link: true,
      url: "https://picsum.photos/id/867/800/450",
      ratio: 56.25,
      modifier: "image--link image--border",
      width: 800,
      height: 450,
    },
  },
  render: (args) => {
    const template = compileTemplate(inlineReferenceVideoTemplate);
    return template(args);
  },
}`,...g.parameters?.docs?.source}}}})))()}export{f as a,v as i,m as n,g as r,h as t};