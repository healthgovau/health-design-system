import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{a as n,ct as r,dt as i,i as a,lt as o,ot as s,r as c,st as l,t as u,ut as d}from"./decorators-B9yiY0Bw.js";var f=t({Contact:()=>h,Default:()=>m,Video:()=>g,__namedExportsOrder:()=>_,default:()=>p}),p,m,h,g,_;function v(){return(v=e((()=>{n(),c(),r(),d(),s(),p={title:`Components/References/Inline reference`,decorators:[u],render:e=>a(o)(e)},m={args:{image:{link:!0,url:`./images/picsum-20-1865x1319.jpg`,width:800,height:450,ratio:56.25,modifier:`image--link image--border`}}},h={args:{...m.args},render:e=>a(i)(e)},g={args:{image:{link:!0,url:`./images/picsum-867-800x450.jpg`,ratio:56.25,modifier:`image--link image--border`,width:800,height:450}},render:e=>a(l)(e)},_=[`Default`,`Contact`,`Video`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
      url: "./images/picsum-867-800x450.jpg",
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