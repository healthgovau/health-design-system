import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n,r}from"./decorators-BhIu7tQC.js";import{_ as i,b as a,n as o,t as s,v as c,y as l}from"./handlebars-DFxjejd7.js";var u;function d(){return(d=e((()=>{u=`
<div class="health-sub-header">
  <div class="container">
    <div class="row">
      <div class="col-xs-12 col-md-8">
        {{> @breadcrumb }}
        <div class="health-sub-header__section-title">
          <a class="au-direction-link au-direction-link--left" href="/about-us">About us</a>
        </div>
        <h1>{{ title }}</h1>
        <p class="au-introduction">
          {{ summary }}
        </p>
      </div>
      <div class="col-xs-12 col-md-4">
        {{> @toolbar }}
      </div>
    </div>
  </div>
</div>`})))()}var f=t({Campaign:()=>g,Default:()=>m,Light:()=>h,__namedExportsOrder:()=>_,default:()=>p}),p,m,h,g,_;function v(){return(v=e((()=>{o(),r(),i(),d(),l(),p={title:`Components/Page regions/Sub header`,parameters:{layout:`fullscreen`},decorators:[n],render:e=>s(c)(e)},m={name:`Dark`,args:{title:`Page title`,summary:`Mauris quis lacinia neque. Nullam tellus sapien, fringilla pharetra ligula et, vulputate luctus erat. Sed ac nibh lacinia, porta justo ac, dignissim dolor.`,callout:``,image:``,color:``}},h={args:{...m.args,summary:`Mauris quis lacinia neque. Nullam tellus sapien, fringilla pharetra ligula et, vulputate luctus erat. Sed ac nibh lacinia, porta justo ac, dignissim dolor.`},render:e=>s(u)(e)},g={args:{...m.args,title:`Campaign title`,summary:`Mauris quis lacinia neque. Nullam tellus sapien, fringilla pharetra ligula et, vulputate luctus erat. Sed ac nibh lacinia, porta justo ac, dignissim dolor.`,callout:`Callout button`,image:`./images/picsum-867-1920x700.jpg`,color:``},render:e=>s(a)(e)},_=[`Default`,`Light`,`Campaign`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Dark",
  args: {
    title: "Page title",
    summary:
      "Mauris quis lacinia neque. Nullam tellus sapien, fringilla pharetra ligula et, vulputate luctus erat. Sed ac nibh lacinia, porta justo ac, dignissim dolor.",
    callout: "",
    image: "",
    color: "",
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    summary:
      "Mauris quis lacinia neque. Nullam tellus sapien, fringilla pharetra ligula et, vulputate luctus erat. Sed ac nibh lacinia, porta justo ac, dignissim dolor.",
  },
  render: (args) => {
    const template = compileTemplate(subHeaderLightTemplate);
    return template(args);
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    title: "Campaign title",
    summary:
      "Mauris quis lacinia neque. Nullam tellus sapien, fringilla pharetra ligula et, vulputate luctus erat. Sed ac nibh lacinia, porta justo ac, dignissim dolor.",
    callout: "Callout button",
    image: "./images/picsum-867-1920x700.jpg",
    color: "",
  },
  render: (args) => {
    const template = compileTemplate(subHeaderCampaignTemplate);
    return template(args);
  },
}`,...g.parameters?.docs?.source}}}})))()}export{f as i,m as n,v as r,g as t};