import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n,r}from"./decorators-BhIu7tQC.js";import{n as i,t as a}from"./handlebars-DFxjejd7.js";var o;function s(){return(s=e((()=>{o=`<div class="health-hero health-hero--{{modifier}}">
  <div class="health-hero__bg"></div>
  {{#if image}}
    <div class="health-hero__image-container">
      <img class="health-hero__image" src="{{image}}" alt="Hero image" />
    </div>
  {{/if}}
  <div class="container">
    <div class="health-hero__content">
      <h1 class="health-hero__title">{{title}}</h1>
      {{#if summary}}
        <p class="health-hero__summary">{{summary}}</p>
      {{/if}}
      {{#if cta-primary }}
      <p class="health-hero__call-to-action">
        {{#if cta-primary}}
        <a href="#" class="au-btn au-btn--dark au-btn--large">{{cta-primary}}</a>
        {{/if}}

        {{#if cta-secondary}}
          <a href="#" class="au-btn au-btn--dark au-btn--large au-btn--secondary">{{cta-secondary}}</a>
        {{/if}}
      </p>
      {{/if}}
    </div>
  </div>
</div>`})))()}var c=t({Default:()=>u,Gradient:()=>p,GradientVertical:()=>m,InsetBox:()=>d,InsetBoxOverlapping:()=>f,__namedExportsOrder:()=>h,default:()=>l}),l,u,d,f,p,m,h;function g(){return(g=e((()=>{i(),r(),s(),l={title:`Components/Page regions/Hero`,parameters:{layout:`fullscreen`},decorators:[n],render:e=>a(o)(e)},u={name:`Hero title`,args:{title:`Hero title`,summary:`Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam maxime eum, incidunt quisquam corrupti qui. Tempora, iste? Illum, unde. Assumenda incidunt voluptatum.`,image:`./images/hero_1600x900-alt.jpg`,"cta-primary":`Primary call-to-action`,"cta-secondary":``}},d={name:`Hero inset box`,args:{...u.args,modifier:`inset-box`,image:`./images/hero_1600x900-alt.jpg`}},f={name:`Hero inset box (overlapping)`,args:{...u.args,modifer:`inset-box-overlap`,image:`./images/hero_1098x898.png`}},p={name:`Hero gradient`,args:{...u.args,modifier:`bg-gradient`,image:`./images/hero_1098x898.png`}},m={name:`Hero gradient (vertical)`,args:{...u.args,modifier:`bg-gradient--vertical`,image:`./images/hero_1600x900-alt.jpg`,"cta-primary":``,summary:``}},h=[`Default`,`InsetBox`,`InsetBoxOverlapping`,`Gradient`,`GradientVertical`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Hero title",
  args: {
    title: "Hero title",
    summary:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam maxime eum, incidunt quisquam corrupti qui. Tempora, iste? Illum, unde. Assumenda incidunt voluptatum.",
    image: "./images/hero_1600x900-alt.jpg",
    "cta-primary": "Primary call-to-action",
    "cta-secondary": "",
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Hero inset box",
  args: {
    ...Default.args,
    modifier: "inset-box",
    image: "./images/hero_1600x900-alt.jpg",
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Hero inset box (overlapping)",
  args: {
    ...Default.args,
    modifer: "inset-box-overlap",
    image: "./images/hero_1098x898.png",
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Hero gradient",
  args: {
    ...Default.args,
    modifier: "bg-gradient",
    image: "./images/hero_1098x898.png",
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Hero gradient (vertical)",
  args: {
    ...Default.args,
    modifier: "bg-gradient--vertical",
    image: "./images/hero_1600x900-alt.jpg",
    "cta-primary": "",
    "summary": "",
  },
}`,...m.parameters?.docs?.source}}}})))()}export{g as n,c as t};