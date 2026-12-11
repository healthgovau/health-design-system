import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./decorators-BhIu7tQC.js";import{n as r,t as i}from"./handlebars-BDQEpJ33.js";import{r as a,t as o}from"./accordion-group.stories-Bsh4Og0u.js";import{i as s,t as c}from"./header.stories-Bj7venea.js";import{n as l,r as u}from"./sub-header.stories-D8Rn-BMx.js";import{a as d,i as f,l as p,n as m,o as h,r as g,s as _,t as v}from"./band.stories-B3BzGHJ-.js";var y;function b(){return(b=e((()=>{y=`{{> @skip }}

{{> @release-status releaseStatus }}

<div class="au-body">
  {{> @header header }}
  {{> @sub-header subheader}}

  <div class="container health-content health-content--flush">
    <div class="row">
      {{> @band--cards-call-to-action bandCardsCallToAction }}
      {{> @band--cards-image bandCardsImage }}
      {{> @accordion-group accordionGroup }}
      {{> @band--hotline bandHotline }}
      {{> @band--featured bandFeatured }}
      {{> @band--cards-resources bandCardsResources }}
      {{> @band--statistics bandStatistics }}
      {{> @band--video-listing bandVideoListing }}
    </div>
  </div>

  {{> @something-wrong }}

</div>

{{> @footer }}

{{> @back-to-top backToTop }}
`})))()}var x,S,C;function w(){return(w=e((()=>{r(),n(),b(),a(),p(),s(),u(),x={decorators:[t],title:`Templates/Landing Page`,render:e=>i(y)(e)},S={name:`Landing Page`,args:{accordionGroup:{...o.args},backToTop:{isVisible:!0},bandCardsCallToAction:{...v.args},bandCardsImage:{...m.args},bandHotline:{...d.args},bandCardsResources:{...g.args},bandFeatured:{...f.args},bandStatistics:{...h.args},bandVideoListing:{..._.args},header:{...c.args},releaseStatus:{status:`Launch`,modifier:`launch`},subheader:{...l.args}}},C=[`Default`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "Landing Page",
  args: {
    accordionGroup: {
      ...AccordionGroup.args,
    },
    backToTop: {
      isVisible: true,
    },
    bandCardsCallToAction: {
      ...BandCardsCallToAction.args,
    },
    bandCardsImage: {
      ...BandCardsImage.args,
    },
    bandHotline: {
      ...BandHotline.args,
    },
    bandCardsResources: {
      ...BandCardsResources.args,
    },
    bandFeatured: {
      ...BandFeatured.args,
    },
    bandStatistics: {
      ...BandStatistics.args,
    },
    bandVideoListing: {
      ...BandVideoListing.args,
    },
    header: {
      ...Header.args,
    },
    releaseStatus: {
      status: "Launch",
      modifier: "launch",
    },
    subheader: {
      ...SubHeader.args,
    },
  },
}`,...S.parameters?.docs?.source}}}})))()}w();export{S as Default,C as __namedExportsOrder,x as default};