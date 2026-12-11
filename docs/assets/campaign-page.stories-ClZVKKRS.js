import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./decorators-BhIu7tQC.js";import{n as r,t as i}from"./handlebars-BDQEpJ33.js";import{i as a,n as o}from"./header.stories-Bj7venea.js";import{r as s,t as c}from"./sub-header.stories-D8Rn-BMx.js";import{a as l,i as u,l as d,s as f}from"./band.stories-B3BzGHJ-.js";var p;function m(){return(m=e((()=>{p=`{{> @skip }}

<div class="au-body">
  {{> @header--simple header }}
  {{> @sub-header--campaign subheader }}

  <div class="container health-content health-content--flush">
    <div class="row">
      {{> @band--featured bandFeatured }}
      {{> @band--hotline bandHotline }}
      {{> @band--video-listing bandVideoListing }}
    </div>
  </div>

  {{> @something-wrong }}

</div>

{{> @footer }}

{{> @back-to-top backToTop }}
`})))()}var h,g,_;function v(){return(v=e((()=>{r(),n(),m(),a(),s(),d(),h={title:`Templates/Campaign Page`,decorators:[t],render:e=>i(p)(e)},g={name:`Campaign Page`,args:{backToTop:{isVisible:!0},bandFeatured:{...u.args},bandHotline:{...l.args},bandVideoListing:{...f.args},header:{...o.args},subheader:{...c.args}}},_=[`Default`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Campaign Page",
  args: {
    backToTop: {
      isVisible: true,
    },
    bandFeatured: {
      ...BandFeatured.args,
    },
    bandHotline: {
      ...BandHotline.args,
    },
    bandVideoListing: {
      ...BandVideoListing.args,
    },
    header: {
      ...Header.args,
    },
    subheader: {
      ...SubHeader.args,
    },
  },
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as Default,_ as __namedExportsOrder,h as default};