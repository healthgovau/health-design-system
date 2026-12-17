import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{r as n,t as r}from"./decorators-BhIu7tQC.js";import{J as i,Q as a,X as o,Y as s,Z as c,n as l,q as u,t as d}from"./handlebars-DFxjejd7.js";var f;function p(){return(p=e((()=>{f=`<ul class="health-listing health-listing--compact">
  <li>
    <h3><a href="">Dinosaurs</a></h3>
  </li>
  <li>
    <h3><a href="">Mammals</a></h3>
  </li>
  <li>
    <h3><a href="">Reptiles</a></h3>
  </li>
  <li>
    <h3><a href="">Insects</a></h3>
  </li>
  <li>
    <h3><a href="">Birds</a></h3>
  </li>
</ul>`})))()}var m=t({Compact:()=>_,Default:()=>g,Publication:()=>v,Video:()=>y,__namedExportsOrder:()=>b,default:()=>h}),h,g,_,v,y,b;function x(){return(x=e((()=>{l(),n(),s(),p(),a(),i(),h={title:`Components/Listing`,decorators:[r],render:e=>d(o)(e)},g={args:{publicationImage:{link:!0,url:`./images/picsum-20-1865x1319.jpg`,width:800,height:450,ratio:56.25,modifier:`image--link image--border`},videoImage:{link:!0,url:`./images/picsum-867-800x450.jpg`,ratio:56.25,modifier:`image--link image--border`,width:800,height:450}}},_={args:{...g.args},render:e=>d(f)(e)},v={args:{...g.args,image:{link:!0,url:`./images/picsum-20-1865x1319.jpg`,width:800,height:450,ratio:56.25,modifier:`image--link image--border`}},render:e=>d(c)(e)},y={args:{image:{link:!0,url:`./images/picsum-867-800x450.jpg`,ratio:56.25,modifier:`image--link image--border`,width:800,height:450}},render:e=>d(u)(e)},b=[`Default`,`Compact`,`Publication`,`Video`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    publicationImage: {
      link: true,
      url: "./images/picsum-20-1865x1319.jpg",
      width: 800,
      height: 450,
      ratio: 56.25,
      modifier: "image--link image--border",
    },
    videoImage: {
      link: true,
      url: "./images/picsum-867-800x450.jpg",
      ratio: 56.25,
      modifier: "image--link image--border",
      width: 800,
      height: 450,
    },
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
  },
  render: (args) => {
    const template = compileTemplate(listingCompactTemplate);
    return template(args);
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    image: {
      link: true,
      url: "./images/picsum-20-1865x1319.jpg",
      width: 800,
      height: 450,
      ratio: 56.25,
      modifier: "image--link image--border",
    },
  },
  render: (args) => {
    const template = compileTemplate(listingPublicationTemplate);
    return template(args);
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
    const template = compileTemplate(listingVideoTemplate);
    return template(args);
  },
}`,...y.parameters?.docs?.source}}}})))()}export{x as n,m as r,g as t};