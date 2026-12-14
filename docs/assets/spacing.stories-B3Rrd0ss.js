import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{r as n,t as r}from"./decorators-BhIu7tQC.js";import{n as i,t as a}from"./handlebars-DFxjejd7.js";var o;function s(){return(s=e((()=>{o=`<div style="background: lightblue">
  <p>Content above</p>
</div>
<div class="{{modifier}}" style="background: lightpink">
  <p>Content</p>
</div>
<div style="background: lightgreen">
  <p>Content below</p>
</div>

`})))()}var c;function l(){return(l=e((()=>{c=`Default spacing applied to the body.
`})))()}var u;function d(){return(d=e((()=>{u=`Applies a gap above the content.
`})))()}var f;function p(){return(p=e((()=>{f=`Used on mobile when the grid stacks
`})))()}var m=t({Default:()=>g,MarginBottom:()=>x,MarginTop:()=>b,StandardGap:()=>_,StandardGapBottom:()=>y,StandardGapMobileOnly:()=>v,__namedExportsOrder:()=>S,default:()=>h}),h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{i(),n(),s(),l(),d(),p(),h={title:`Components/Utilities/Spacing`,decorators:[r],render:e=>a(o)(e)},g={parameters:{notes:c},args:{modifier:``}},_={parameters:{notes:u},args:{...g.args,modifier:`standard-gap`}},v={name:`Standard gap - Mobile only`,parameters:{notes:f},args:{...g.args,modifier:`standard-gap--mobile-only`}},y={parameters:{notes:f},args:{...g.args,modifier:`standard-gap--bottom`}},b={args:{...g.args,modifier:`margin-top--large sm:margin-top--standard md:margin-top--none`}},x={args:{...g.args,modifier:`margin-bottom--large sm:margin-bottom--standard md:margin-bottom--none`}},S=[`Default`,`StandardGap`,`StandardGapMobileOnly`,`StandardGapBottom`,`MarginTop`,`MarginBottom`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    notes: defaultNotes,
  },
  args: {
    modifier: "",
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: {
    notes: standardGapNotes,
  },
  args: {
    ...Default.args,
    modifier: "standard-gap",
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Standard gap - Mobile only",
  parameters: {
    notes: stackedGapNotes,
  },
  args: {
    ...Default.args,
    modifier: "standard-gap--mobile-only",
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    notes: stackedGapNotes,
  },
  args: {
    ...Default.args,
    modifier: "standard-gap--bottom",
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    modifier: "margin-top--large sm:margin-top--standard md:margin-top--none",
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    modifier:
      "margin-bottom--large sm:margin-bottom--standard md:margin-bottom--none",
  },
}`,...x.parameters?.docs?.source}}}})))()}export{m as n,C as t};