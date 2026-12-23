import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,i as n,n as r,r as i}from"./decorators-B9yiY0Bw.js";import{i as a,n as o}from"./header.stories-BZ7sS_-K.js";import{r as s,t as c}from"./sub-header.stories-C-1mDFSn.js";import{a as l,i as u,l as d,s as f}from"./band.stories-D7p_nq1m.js";var p;function m(){return(m=e((()=>{p=`{{> @skip }}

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
`})))()}var h,g,_;function v(){return(v=e((()=>{t(),i(),m(),a(),s(),d(),h={title:`Templates/Campaign Page`,decorators:[r],render:e=>n(p)(e)},g={name:`Campaign Page`,args:{backToTop:{isVisible:!0},bandFeatured:{...u.args},bandHotline:{...l.args},bandVideoListing:{...f.args},header:{...o.args},subheader:{...c.args}}},_=[`Default`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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