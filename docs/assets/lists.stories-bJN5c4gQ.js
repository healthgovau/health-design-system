import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{r as n,t as r}from"./decorators-BhIu7tQC.js";import{Dt as i,Ot as a,n as o,t as s}from"./handlebars-BDQEpJ33.js";var c;function l(){return(l=e((()=>{c=`<p><strong>Unordered</strong></p>
<ul{{#if modifier}} class="{{modifier}}"{{/if}}>
  <li> One.</li>
  <li> Two.</li>
  <li> Three. Well, probably this list item should be longer. Note that
    for short items lists look better if they are compactly presented,
    whereas for long items, it would be better to have more vertical spacing between items.</li>
  <li> Four. This is the last item in this list.
    Let us terminate the list now without making any more fuss about it.
  </li>
</ul>

<p><strong>Ordered</strong></p>
<ol{{#if modifier}} class="{{modifier}}"{{/if}}>
  <li> One.</li>
  <li> Two.</li>
  <li> Three. Well, probably this list item should be longer. Note that
    for short items lists look better if they are compactly presented,
    whereas for long items, it would be better to have more vertical spacing between items.</li>
  <li> Four. This is the last item in this list.
  Let us terminate the list now without making any more fuss about it.

  </li>
</ol>`})))()}var u=t({Checklist:()=>h,Default:()=>f,DefinitionList:()=>g,Large:()=>p,LargePlain:()=>m,__namedExportsOrder:()=>_,default:()=>d}),d,f,p,m,h,g,_;function v(){return(v=e((()=>{o(),n(),l(),i(),d={title:`Components/Lists`,decorators:[r],render:e=>s(c)(e)},f={args:{modifier:``}},p={args:{...f.args,modifier:`list--large`}},m={args:{...f.args,modifier:`list--large--plain`}},h={args:{...f.args,modifier:`list--large--checklist`}},g={args:{},render:e=>s(a)(e)},_=[`Default`,`Large`,`LargePlain`,`Checklist`,`DefinitionList`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    modifier: "",
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    modifier: "list--large",
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    modifier: "list--large--plain",
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    modifier: "list--large--checklist",
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {},
  render: (args) => {
    const template = compileTemplate(listsDefinitionListTemplate);
    return template(args);
  },
}`,...g.parameters?.docs?.source}}}})))()}export{v as n,u as r,g as t};