import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{r as n,t as r}from"./decorators-BhIu7tQC.js";import{S as i,n as a,t as o,x as s}from"./handlebars-DFxjejd7.js";var c;function l(){return(l=e((()=>{c=`<aside class="au-side-nav au-accordion" aria-label="side navigation">
  <a
    href="#"
    class="au-side-nav__toggle au-accordion__title au-accordion--closed"
    aria-controls="nav-default"
    aria-expanded="false"
    onclick="return AU.accordion.Toggle( this )"
  >
    In this section
  </a>
  <div
    id="nav-default"
    class="au-side-nav__content au-accordion--closed au-accordion__body"
  >
    <h2 class="au-sidenav__title"><a href="#">Animals</a></h2>
    <ul class="au-link-list">
      <li><a href="#">Mammals</a></li>
      <li class="collapsed"><a href="#">Reptiles</a></li>
      <li class="collapsed"><a href="#">Insects</a></li>
      <li class="expanded active-trail"><a href="#">Dinosaurs</a>
        <ul class="au-link-list">
          <li><a href="#">Ornithischia</a></li>
          <li><a href="#">Sauropodomorpha </a></li>
          <li class="expanded active-trail"><a href="#">Theropods</a>
            <ul class="au-link-list">
              <li><a href="#" class="active">Tyrannosaurus</a></li>
              <li><a href="#">Massospondylus</a></li>
              <li><a href="#">Baryonyx</a></li>
            </ul>
          </li>
        </ul>
      </li>
      <li><a href="#">Birds</a></li>
    </ul>
  </div>
</aside>`})))()}var u=t({Accordion:()=>p,Default:()=>f,__namedExportsOrder:()=>m,default:()=>d}),d,f,p,m;function h(){return(h=e((()=>{a(),n(),s(),l(),d={title:`Components/Navigation/Side navigation`,decorators:[r],render:e=>o(i)(e)},f={args:{}},p={args:{},render:e=>o(c)(e)},m=[`Default`,`Accordion`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ args: {} }`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {},
  render: (args) => {
    const template = compileTemplate(sideNavAccordionTemplate);
    return template(args);
  },
}`,...p.parameters?.docs?.source}}}})))()}export{u as n,h as t};