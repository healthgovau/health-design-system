import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./decorators-BhIu7tQC.js";import{n as r,t as i}from"./handlebars-DFxjejd7.js";import{r as a,t as o}from"./accordion-group.stories-BjIj76pZ.js";import{r as s,t as c}from"./callout.stories-BZHZOvv6.js";import{i as l,t as u}from"./header.stories-CL6muoUq.js";import{i as d,n as f,r as p,t as m}from"./inline-reference.stories-BYuKXtK4.js";import{n as h,t as g}from"./lists.stories-CWPDbtSi.js";import{n as _,t as v}from"./references.stories-BE0ky4J7.js";import{n as y,r as b}from"./sub-header.stories-iMHmI6os.js";import{n as x,t as S}from"./video.stories-CPrPZkRa.js";import{r as C,t as w}from"./book-nav.stories-BnhkIdC1.js";var T;function E(){return(E=e((()=>{T=`{{> @skip }}

<div class="au-body">

  {{> @header header }}
  {{> @sub-header subheader }}

  <div class="container health-content">
    <div class="row">

      <div class="col-sm-8" id="content">

        {{> @inpage-nav }}

        <h2 id="description">Description</h2>
        <h3>Size</h3>
        <p>
          Tyrannosaurus Rex was one of the largest land carnivores of all time. One of the largest and the most complete
          specimen, nicknamed Sue (FMNH PR2081), is located at the Field Museum of Natural History. Sue measured 12.8
          meters (42 ft) long,was 3.66 meters (12 ft) tall at the hips, and according to the most recent
          studies, using a variety of techniques, estimated to have weighed between 8.4 metric tons (9.3 short tons) to 14
          metric tons (15.4 short tons).
        </p>

        <h2 id="accordion"></h2>
        {{> @accordion-group accordionGroup }}

        <p>
          A specimen nicknamed Scotty (RSM P2523.8), located at the Royal
          Saskatchewan Museum, is reported to measure 13 m (43 ft) in length. Using a mass estimation technique that
          extrapolates from the circumference of the femur, Scotty was estimated as the largest known specimen at 8.8
          metric tons (9.7 short tons) in weight
          <span class="health-references__links">
            (<span class="health-references__link" title="Boyle J &amp;amp; Eades S (2016) Closing the gap in Aboriginal women’s reproductive health: some progress, but still a long way to go. <cite>Aust N Z J Obstet Gynaecol </cite>56(3): 223-4">Anderson, J. F. 1985</span>)
          </span>.
        </p>

        {{> @figure }}

        <p>
          The discovery of feathered dinosaurs led to debates if, and to what extent, Tyrannosaurus might have been
          feathered. Filamentous structures, which are commonly recognized as the precursors of feathers, have
          been reported in the small-bodied, basal tyrannosauroid Dilong paradoxus from the Early Cretaceous Yixian
          Formation of China in 2004. Because integumentary impressions of larger tyrannosauroids known at that time
          showed evidence of scales, the researchers who studied Dilong speculated that insulating feathers might have
          been lost by larger species due to their smaller surface-to-volume ratio.
        </p>

        {{> @table }}

        <h3>Get the factsheet on how awesome the Tyrannosaurus is</h3>

        <p>
          The discovery of feathered dinosaurs led to debates if, and to what extent, Tyrannosaurus might have been
          feathered.
        </p>

        {{> @file }}

        <h3>Skeleton</h3>

        <p>
          The largest known Tyrannosaurus rex skull measures up to 1.52 meters (5 ft) in length. Large fenestrae
          (openings) in the skull reduced weight, as in all carnivorous theropods. In other respects Tyrannosaurus's skull
          was significantly different from those of large non-tyrannosaurid theropods.
        </p>

        {{> @image image }}

        <h2 id="history">History of research</h2>

        {{> @callout callout }}

        <p>Teeth from what is now documented as a Tyrannosaurus rex were found in 1874 by Arthur Lakes near Golden,
          Colorado. In the early 1890s, John Bell Hatcher collected postcranial elements in eastern Wyoming. The fossils
          were believed to be from a large species of Ornithomimus (O. grandis, now Deinodon grandis) but are now
          considered Tyrannosaurus rex remains.</p>

        {{> @video video }}

        <p>
          The largest known Tyrannosaurus rex skull measures up to 1.52 meters (5 ft) in length. Large fenestrae
          (openings) in the skull reduced weight, as in all carnivorous theropods. In other respects Tyrannosaurus's skull
          was significantly different from those of large non-tyrannosaurid theropods.
        </p>

        {{> @inline-reference inlineReference }}
        {{> @inline-reference--video inlineReferenceVideo }}

        <h2 id="facts">Amazing facts</h2>

        <p>Impress your friends with these amazing Tyrannosaurus rex facts:</p>

        <ol class="list--large">
          <li>The T. Rex roamed the planet during the late Cretaceous Period 65 million years ago, in what’s now the USA and Canada.</li>
          <li>The name Tyrannosaurus Rex comes from Greek and Latin words meaning ‘Tyrant Lizard King’.</li>
          <li>The terrific T. Rex was a seriously big beast, growing up to 12m long and 6m tall!</li>
        </ol>

        <h2 id="getting-away">Getting away from a Tyrannosaurus rex</h2>

        <p>These are some things you can try if you ever see a Tyrannosaurus rex:</p>
        <ul class="list--large--checklist">
          <li>Run away as fast as you can</li>
          <li>Laugh at its little arms</li>
          <li>Play dead</li>
        </ul>

        <h2>Contacts</h2>

        {{> @inline-reference--contact inlineReferenceContact }}

        <h2>Glossary</h2>

        {{> @lists--definition-list definitionList }}

        <h2>References</h2>

        {{> @references }}

        {{> @footnotes }}

        {{> @book-nav }}

        {{> @separator }}

        {{> @field--inline field }}

        <div class="health-field health-field--inline">
          <div class="health-field__label">Tags:</div>
          <div class="health-field__item">
            <ul class="au-tags au-tags--inline">
              <li><a href="#">Dinosaurs</a></li>
              <li><a href="#">Theropod</a></li>
            </ul>
          </div>
        </div>

      </div>

      <div class="col-sm-4">
        {{> @side-nav }}
      </div>

    </div>
  </div>

  {{> @something-wrong }}

</div>

{{> @footer }}

{{> @back-to-top backToTop }}`})))()}var D;function O(){return(O=e((()=>{D=`{{> @skip }}

{{!-- {{> @release-status status="New" modifier="launch" }} --}}

<div class="au-body">
  {{> @quick-exit }}
  {{> @header header }}
  {{> @sub-header subheader }}

  <div class="container health-content">

    <div class="row">

      <div class="col-sm-8" id="content">

        {{> @inpage-nav }}

        <form class="au-form">

          {{> @text-area--counter label=textArea.label error=error }}

        </form>

        <h2 id="description">Description</h2>
        <h3>Size</h3>
        <p>
          Tyrannosaurus Rex was one of the largest land carnivores of all time. One of the largest and the most complete
          specimen, nicknamed Sue (FMNH PR2081), is located at the Field Museum of Natural History. Sue measured 12.8
          meters (42 ft) long,was 3.66 meters (12 ft) tall at the hips, and according to the most recent
          studies, using a variety of techniques, estimated to have weighed between 8.4 metric tons (9.3 short tons) to 14
          metric tons (15.4 short tons).
        </p>

        <h2 id="accordion"></h2>
        {{> @accordion-group accordionGroup }}

        <p>
          A specimen nicknamed Scotty (RSM P2523.8), located at the Royal
          Saskatchewan Museum, is reported to measure 13 m (43 ft) in length. Using a mass estimation technique that
          extrapolates from the circumference of the femur, Scotty was estimated as the largest known specimen at 8.8
          metric tons (9.7 short tons) in weight
          <span class="health-references__links">
            (<span class="health-references__link" title="Boyle J &amp;amp; Eades S (2016) Closing the gap in Aboriginal women’s reproductive health: some progress, but still a long way to go. <cite>Aust N Z J Obstet Gynaecol </cite>56(3): 223-4">Anderson, J. F. 1985</span>)
          </span>.
        </p>

        {{> @figure }}

        <p>
          The discovery of feathered dinosaurs led to debates if, and to what extent, Tyrannosaurus might have been
          feathered. Filamentous structures, which are commonly recognized as the precursors of feathers, have
          been reported in the small-bodied, basal tyrannosauroid Dilong paradoxus from the Early Cretaceous Yixian
          Formation of China in 2004. Because integumentary impressions of larger tyrannosauroids known at that time
          showed evidence of scales, the researchers who studied Dilong speculated that insulating feathers might have
          been lost by larger species due to their smaller surface-to-volume ratio.
        </p>

        {{> @table }}

        <h3>Get the factsheet on how awesome the Tyrannosaurus is</h3>

        <p>
          The discovery of feathered dinosaurs led to debates if, and to what extent, Tyrannosaurus might have been
          feathered.
        </p>

        {{> @file }}

        <h3>Skeleton</h3>

        <p>
          The largest known Tyrannosaurus rex skull measures up to 1.52 meters (5 ft) in length. Large fenestrae
          (openings) in the skull reduced weight, as in all carnivorous theropods. In other respects Tyrannosaurus's skull
          was significantly different from those of large non-tyrannosaurid theropods.
        </p>

        {{> @image image }}

        <h2 id="history">History of research</h2>

        {{> @callout callout }}

        <p>Teeth from what is now documented as a Tyrannosaurus rex were found in 1874 by Arthur Lakes near Golden,
          Colorado. In the early 1890s, John Bell Hatcher collected postcranial elements in eastern Wyoming. The fossils
          were believed to be from a large species of Ornithomimus (O. grandis, now Deinodon grandis) but are now
          considered Tyrannosaurus rex remains.</p>

        {{> @video video }}

        <p>
          The largest known Tyrannosaurus rex skull measures up to 1.52 meters (5 ft) in length. Large fenestrae
          (openings) in the skull reduced weight, as in all carnivorous theropods. In other respects Tyrannosaurus's skull
          was significantly different from those of large non-tyrannosaurid theropods.
        </p>

        {{> @inline-reference inlineReference }}
        {{> @inline-reference--video inlineReferenceVideo }}

        <h2 id="facts">Amazing facts</h2>

        <p>Impress your friends with these amazing Tyrannosaurus rex facts:</p>

        <ol class="list--large">
          <li>The T. Rex roamed the planet during the late Cretaceous Period 65 million years ago, in what’s now the USA and Canada.</li>
          <li>The name Tyrannosaurus Rex comes from Greek and Latin words meaning ‘Tyrant Lizard King’.</li>
          <li>The terrific T. Rex was a seriously big beast, growing up to 12m long and 6m tall!</li>
        </ol>

        <h2 id="getting-away">Getting away from a Tyrannosaurus rex</h2>

        <p>These are some things you can try if you ever see a Tyrannosaurus rex:</p>
        <ul class="list--large--checklist">
          <li>Run away as fast as you can</li>
          <li>Laugh at its little arms</li>
          <li>Play dead</li>
        </ul>

        <h2>Contacts</h2>

        {{> @inline-reference--contact }}

        <h2>Glossary</h2>

        {{> @lists--definition-list }}

        <h2>References</h2>

        {{> @references }}

        {{> @footnotes }}

        {{> @book-nav }}

        {{> @separator }}

        {{> @field--inline field }}

        <div class="health-field health-field--inline">
          <div class="health-field__label">Tags:</div>
          <div class="health-field__item">
            <ul class="au-tags au-tags--inline">
              <li><a href="#">Dinosaurs</a></li>
              <li><a href="#">Theropod</a></li>
            </ul>
          </div>
        </div>

      </div>

      <div class="col-sm-4">
        {{> @side-nav }}
      </div>

    </div>
  </div>

  {{> @something-wrong }}

</div>

{{> @footer }}

{{> @back-to-top backToTop }}`})))()}var k,A,j,M;function N(){return(N=e((()=>{r(),n(),E(),O(),a(),s(),l(),d(),C(),h(),_(),b(),x(),k={title:`Templates/Content Page`,decorators:[t],render:e=>i(T)(e)},A={args:{accordionGroup:{...o.args},backToTop:{isVisible:!0},bookNav:{...w.args},callout:{...c.args},definitionList:{...g.args},field:{label:`Last updated`,item:`20 June 2019`,modifier:`health-field--inline`},header:{...u.args},image:{url:`./images/picsum-20-1865x1319.jpg`,width:800,height:450,ratio:56.25},inlineReference:{...f.args},inlineReferenceContact:{...m.args},inlineReferenceVideo:{...p.args},references:{...v.args},subheader:{...y.args},video:{...S.args}}},j={args:{...A.args,textArea:{label:`Feedback`}},render:e=>i(D)(e)},M=[`Default`,`WithQuickExit`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    accordionGroup: {
      ...AccordionGroup.args,
    },
    backToTop: {
      isVisible: true,
    },
    bookNav: {
      ...BookNav.args,
    },
    callout: {
      ...Callout.args,
    },
    definitionList: {
      ...DefinitionList.args,
    },
    field: {
      label: "Last updated",
      item: "20 June 2019",
      modifier: "health-field--inline",
    },
    header: {
      ...Header.args,
    },
    image: {
      url: "./images/picsum-20-1865x1319.jpg",
      width: 800,
      height: 450,
      ratio: 56.25,
    },
    inlineReference: {
      ...InlineReference.args,
    },
    inlineReferenceContact: {
      ...InlineReferenceContact.args,
    },
    inlineReferenceVideo: {
      ...InlineReferenceVideo.args,
    },
    references: {
      ...References.args,
    },
    subheader: {
      ...SubHeader.args,
    },
    video: {
      ...Video.args,
    },
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    textArea: { label: "Feedback" },
  },
  render: (args) => {
    const template = compileTemplate(contentPageQuickExitTemplate);
    return template(args);
  },
}`,...j.parameters?.docs?.source}}}})))()}N();export{A as Default,j as WithQuickExit,M as __namedExportsOrder,k as default};