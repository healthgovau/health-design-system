import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{$t as n,Qt as r,a as i,an as a,cn as o,dn as s,en as c,i as l,in as u,ln as d,nn as f,on as p,r as m,rn as h,sn as g,t as _,tn as v,un as y}from"./decorators-B9yiY0Bw.js";var b;function x(){return(x=e((()=>{b=`<div class="health-band health-band--full-width-bg health-band--neutral">
  <div class="health-band__container">
    <h2>Neutral 1 full-width</h2>
    <p>Full-width band using the default neutral grey colour.</p>
  </div>
</div>

<div
  class="health-band health-band--full-width-bg health-band--neutral--darker"
>
  <div class="health-band__container">
    <h2>Neutral 2 full-width</h2>
    <p>Full-width band using the darker neutral grey colour.</p>
  </div>
</div>

<div class="health-band health-band--neutral">
  <div class="health-band__container">
    <h2>Neutral 1 contained</h2>
    <p>Container-width band using the neutral neutral grey colour.</p>
  </div>
</div>

<div class="health-band health-band--neutral--darker">
  <div class="health-band__container">
    <h2>Neutral 2 contained</h2>
    <p>Container-width band using the darker neutral grey colour.</p>
  </div>
</div>

<div class="health-band health-band--primary">
  <div class="health-band__container">
    <h2>Primary contained</h2>
    <p>Container-width band using the primary colour.</p>
  </div>
</div>

<div class="health-band health-band--secondary">
  <div class="health-band__container">
    <h2>Secondary contained</h2>
    <p>Container-width band using the secondary colour.</p>
  </div>
</div>

<div class="health-band health-band--tertiary">
  <div class="health-band__container">
    <h2>Tertiary contained</h2>
    <p>Container-width band using the tertiary colour.</p>
  </div>
</div>

<div class="health-band health-band--quaternary">
  <div class="health-band__container">
    <h2>Quaternary contained</h2>
    <p>Container-width band using the quaternary colour.</p>
  </div>
</div>
`})))()}var S;function C(){return(C=e((()=>{S=`<div class="health-band health-band--full-width-bg{{#if modifier}} health-band--{{ modifier }}{{/if}}">
  <div class="health-band__container">
    <h2>List of borderless cards</h2>
    <div class="row">
      <div class="col-xs-12 col-sm-4">
        {{> @card card }}
      </div>
      <div class="col-xs-12 col-sm-4">
        {{> @card card }}
      </div>
      <div class="col-xs-12 col-sm-4">
        {{> @card card }}
      </div>
    </div>
    <div class="row standard-gap">
      <div class="col-xs-12 text--align-right">
        <a href="#" class="au-cta-link">All news</a>
      </div>
    </div>
  </div>
</div>
`})))()}var w;function T(){return(T=e((()=>{w=`<div class="health-band{{#if modifier}} health-band--{{ modifier }}{{/if}}">
  <div class="health-band__container">
    <div class="row standard-gap">
      <div class="col-sm-2">
        <div class="health-band__image {{#if modifier}} health-band__image--{{ modifier }}{{/if}}">
          {{{ image }}}
        </div>
      </div>
      <div class="col-sm-10 standard-gap--mobile-only">
        {{{ content }}}
      </div>
    </div>
  </div>
</div>
`})))()}var E=t({CardsBorderless:()=>F,CardsCallToAction:()=>j,CardsImage:()=>A,CardsResources:()=>M,Default:()=>O,Featured:()=>N,Hotline:()=>k,ImageTextHorizontal:()=>P,Statistics:()=>L,VideoListing:()=>I,__namedExportsOrder:()=>R,default:()=>D}),D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{i(),m(),x(),s(),h(),d(),g(),C(),a(),T(),v(),n(),D={title:`Components/Layouts/Band`,decorators:[_],parameters:{layout:`fullscreen`},render:e=>l(b)(e)},O={args:{title:`Band title`}},k={args:{...O.args,modifier:`primary`,title:`Dinosaur escape hotline`,number:`1800 671 811`,text:`Call us on 1800 671 811 if you spot a dinosaur on the loose.`},render:e=>l(f)(e)},A={args:{...O.args,title:`Latest news`,modifier:`neutral`,card:{title:`Nemo enim ipsam voluptatem quia voluptas sit aspernatur`,date:`20 July 2019`,tag:`News`,content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.`},horizontalCard:{title:`Nemo enim ipsam voluptatem quia voluptas sit aspernatur`,date:`20 July 2019`,tag:`News`,content:`This card presents image and body side-by-side.`,class:`health-card--horizontal`}},render:e=>l(o)(e)},j={args:{...O.args,card:{title:`Nemo enim ipsam voluptatem quia voluptas sit aspernatur`,date:`20 July 2019`,tag:`News`,content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.`}},render:e=>l(y)(e)},M={args:{...O.args,title:`Latest resources`,card:{title:`Nemo enim ipsam voluptatem quia voluptas sit aspernatur`,date:`20 July 2019`,tag:`News`,content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.`}},render:e=>l(p)(e)},N={args:{...O.args,title:`Featured resource`,image:{link:!0,url:`./images/picsum-20-1865x1319.jpg`,width:800,height:450,ratio:56.25,modifier:`image--link image--border`}},render:e=>l(u)(e)},P={name:`Image text horizontal`,args:{...O.args,content:`<h2>Archaeopteryx</h2><p>All described specimens of Sinosauropteryx preserve integumentary structures (filaments arising from the skin) which most palaeontologists interpret as very primitive type of feathers. These short, down-like filaments are preserved along the back half of the skull, the arms, neck, back, and top and bottom of the tail. </p><ul><li>Despite its feathers, most palaeontologists do not consider Sinosauropteryx to be a bird.</li><li>There is only one named species of Sinosauropteryx, S. prima.</li></ul>`,image:`<svg viewBox="0 0 86 70" xmlns="http: //www.w3.org/2000/svg"><g stroke="#222829" stroke-width="2.15" fill="none" fill-rule="evenodd" stroke-linejoin="round"><path d="M35 63.333H7V2h30.667L43 7.333 48.333 2H79v61.333H51"/><path d="M79.333 7h5.334v61.333H47.333v-4c0-2.208-1.792-4-4-4s-4 1.792-4 4v4H2V7h5.333"/><path d="M21 27c0 2.208-1.792 4-4 4s-4-1.792-4-4 1.792-4 4-4 4 1.792 4 4zM37 27c0 2.208-1.792 4-4 4s-4-1.792-4-4 1.792-4 4-4 4 1.792 4 4zM29 14c0 2.208-1.792 4-4 4s-4-1.792-4-4 1.792-4 4-4 4 1.792 4 4zM49 10.333h26.667M49 15.333h26.667M49 50.333h26.667M49 44.333h26.667M49 55.333h26.667M11 39.333h26.667M11 44.333h26.667M11 50.333h26.667M11 55.333h26.667M22 17l-4 6.667M27 17l4 6.667M29 27.333h-8M75.333 39H50V19M55 39v-4M61 39v-4M66 39v-4M71 39v-4"/><path d="M50 28.667h4l5.333-5.334 5.334 5.334L71.333 22h4M43 11v45.333"/></g></svg>`,modifier:`image-text-horizontal`},render:e=>l(w)(e)},F={args:{...O.args,card:{title:`Nemo enim ipsam voluptatem quia voluptas sit aspernatur`,date:`20 July 2019`,tag:`News`,content:`This card removes the border and internal padding.`,class:`health-card--borderless`}},render:e=>l(S)(e)},I={name:`Video listing`,args:{...O.args,title:`Your stories`,image:{link:!0,url:`./images/picsum-867-1280x720.jpg`,width:800,height:450,ratio:56.25,modifier:`image--link image--border`}},render:e=>l(r)(e)},L={args:{...O.args},render:e=>l(c)(e)},R=[`Default`,`Hotline`,`CardsImage`,`CardsCallToAction`,`CardsResources`,`Featured`,`ImageTextHorizontal`,`CardsBorderless`,`VideoListing`,`Statistics`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Band title",
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    modifier: "primary",
    title: "Dinosaur escape hotline",
    number: "1800 671 811",
    text: "Call us on 1800 671 811 if you spot a dinosaur on the loose.",
  },
  render: (args) => {
    const template = compileTemplate(bandHotlineTemplate);
    return template(args);
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    title: "Latest news",
    modifier: "neutral",
    card: {
      title: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur",
      date: "20 July 2019",
      tag: "News",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    },
    horizontalCard: {
      title: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur",
      date: "20 July 2019",
      tag: "News",
      content: "This card presents image and body side-by-side.",
      class: "health-card--horizontal",
    },
  },
  render: (args) => {
    const template = compileTemplate(bandCardsImageTemplate);
    return template(args);
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    card: {
      title: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur",
      date: "20 July 2019",
      tag: "News",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    },
  },
  render: (args) => {
    const template = compileTemplate(bandCardsCallToActionTemplate);
    return template(args);
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    title: "Latest resources",
    card: {
      title: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur",
      date: "20 July 2019",
      tag: "News",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    },
  },
  render: (args) => {
    const template = compileTemplate(bandCardsResourcesTemplate);
    return template(args);
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    title: "Featured resource",
    image: {
      link: true,
      url: "./images/picsum-20-1865x1319.jpg",
      width: 800,
      height: 450,
      ratio: 56.25,
      modifier: "image--link image--border",
    },
  },
  render: (args) => {
    const template = compileTemplate(bandFeaturedTemplate);
    return template(args);
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "Image text horizontal",
  args: {
    ...Default.args,
    content:
      "<h2>Archaeopteryx</h2><p>All described specimens of Sinosauropteryx preserve integumentary structures (filaments arising from the skin) which most palaeontologists interpret as very primitive type of feathers. These short, down-like filaments are preserved along the back half of the skull, the arms, neck, back, and top and bottom of the tail. </p><ul><li>Despite its feathers, most palaeontologists do not consider Sinosauropteryx to be a bird.</li><li>There is only one named species of Sinosauropteryx, S. prima.</li></ul>",
    image: \`<svg viewBox="0 0 86 70" xmlns="http: //www.w3.org/2000/svg"><g stroke="#222829" stroke-width="2.15" fill="none" fill-rule="evenodd" stroke-linejoin="round"><path d="M35 63.333H7V2h30.667L43 7.333 48.333 2H79v61.333H51"/><path d="M79.333 7h5.334v61.333H47.333v-4c0-2.208-1.792-4-4-4s-4 1.792-4 4v4H2V7h5.333"/><path d="M21 27c0 2.208-1.792 4-4 4s-4-1.792-4-4 1.792-4 4-4 4 1.792 4 4zM37 27c0 2.208-1.792 4-4 4s-4-1.792-4-4 1.792-4 4-4 4 1.792 4 4zM29 14c0 2.208-1.792 4-4 4s-4-1.792-4-4 1.792-4 4-4 4 1.792 4 4zM49 10.333h26.667M49 15.333h26.667M49 50.333h26.667M49 44.333h26.667M49 55.333h26.667M11 39.333h26.667M11 44.333h26.667M11 50.333h26.667M11 55.333h26.667M22 17l-4 6.667M27 17l4 6.667M29 27.333h-8M75.333 39H50V19M55 39v-4M61 39v-4M66 39v-4M71 39v-4"/><path d="M50 28.667h4l5.333-5.334 5.334 5.334L71.333 22h4M43 11v45.333"/></g></svg>\`,
    modifier: "image-text-horizontal",
  },
  render: (args) => {
    const template = compileTemplate(bandImageTextHorizontalTemplate);
    return template(args);
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    card: {
      title: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur",
      date: "20 July 2019",
      tag: "News",
      content: "This card removes the border and internal padding.",
      class: "health-card--borderless",
    },
  },
  render: (args) => {
    const template = compileTemplate(bandCardsBorderlessTemplate);
    return template(args);
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "Video listing",
  args: {
    ...Default.args,
    title: "Your stories",
    image: {
      link: true,
      url: "./images/picsum-867-1280x720.jpg",
      width: 800,
      height: 450,
      ratio: 56.25,
      modifier: "image--link image--border",
    },
  },
  render: (args) => {
    const template = compileTemplate(bandVideoListingTemplate);
    return template(args);
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
  },
  render: (args) => {
    const template = compileTemplate(bandStatisticsTemplate);
    return template(args);
  },
}`,...L.parameters?.docs?.source}}}})))()}export{k as a,E as c,N as i,z as l,A as n,L as o,M as r,I as s,j as t};