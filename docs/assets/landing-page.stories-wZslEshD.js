import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,i as n,n as r,r as i}from"./decorators-B9yiY0Bw.js";import{r as a,t as o}from"./accordion-group.stories-jy2IpaZ2.js";import{i as s,t as c}from"./header.stories-BZ7sS_-K.js";import{n as l,r as u}from"./sub-header.stories-C-1mDFSn.js";import{a as d,i as f,l as p,n as m,o as h,r as g,s as _,t as v}from"./band.stories-D7p_nq1m.js";var y;function b(){return(b=e((()=>{y=`{{> @skip }}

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
`})))()}var x,S,C;function w(){return(w=e((()=>{t(),i(),b(),a(),p(),s(),u(),x={decorators:[r],title:`Templates/Landing Page`,render:e=>n(y)(e)},S={name:`Landing Page`,args:{accordionGroup:{...o.args},backToTop:{isVisible:!0},bandCardsCallToAction:{...v.args},bandCardsImage:{...m.args},bandHotline:{...d.args},bandCardsResources:{...g.args},bandFeatured:{...f.args},bandStatistics:{...h.args},bandVideoListing:{..._.args},header:{...c.args},releaseStatus:{status:`Launch`,modifier:`launch`},subheader:{...l.args}}},C=[`Default`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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