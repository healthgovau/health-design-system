import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{r as n,t as r}from"./decorators-BhIu7tQC.js";import{n as i,t as a}from"./handlebars-DFxjejd7.js";var o;function s(){return(s=e((()=>{o=`<div class="au-page-alerts{{#if modifier}} {{modifier}}{{/if}}">
  <h2 class="au-display-md">{{title}}</h2>
  <p>{{text}}</p>
</div>`})))()}var c=t({Default:()=>u,Error:()=>p,Success:()=>d,Warning:()=>f,__namedExportsOrder:()=>m,default:()=>l}),l,u,d,f,p,m;function h(){return(h=e((()=>{i(),n(),s(),l={title:`Components/Page alerts`,decorators:[r],render:e=>a(o)(e)},u={args:{title:`Notice`,text:`Remember to always tie up your dinosaur when you leave the house.`,modifier:``}},d={args:{title:`Submission successful`,text:`Thanks for sending us information on your favourite dinosaur.`,modifier:`au-page-alerts--success`}},f={args:{title:`Warning`,text:`Dinosaurs are on the loose in Canberra!`,modifier:`au-page-alerts--warning`}},p={args:{title:`Error`,text:`You cannot register your dinosaur as it is too big.`,modifier:`au-page-alerts--error`}},m=[`Default`,`Success`,`Warning`,`Error`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Notice",
    text: "Remember to always tie up your dinosaur when you leave the house.",
    modifier: "",
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Submission successful",
    text: "Thanks for sending us information on your favourite dinosaur.",
    modifier: "au-page-alerts--success",
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Warning",
    text: "Dinosaurs are on the loose in Canberra!",
    modifier: "au-page-alerts--warning",
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Error",
    text: "You cannot register your dinosaur as it is too big.",
    modifier: "au-page-alerts--error",
  },
}`,...p.parameters?.docs?.source}}}})))()}export{c as n,h as t};