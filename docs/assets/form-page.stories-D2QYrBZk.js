import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./decorators-BhIu7tQC.js";import{n as r,t as i}from"./handlebars-BDQEpJ33.js";import{i as a,t as o}from"./header.stories-Bj7venea.js";import{n as s,r as c}from"./sub-header.stories-D8Rn-BMx.js";import{n as l,t as u}from"./video.stories-C26MiUXH.js";var d;function f(){return(f=e((()=>{d=`{{> @skip }}

{{> @release-status releaseStatus }}

<div class="au-body">

  {{> @header header }}
  {{> @sub-header subheader }}

  <div class="container health-content">
    <div class="row">
      <div class="col-sm-8">
        <p>Your feedback comments are covered by our privacy policy.</p>

        <form class="au-form">

          {{#if error}}
            <div class="au-page-alerts au-page-alerts--error">
              <h2 class="au-display-md">Please fix the following errors</h2>
              <ul>
                <li>{{checkboxes.label}} field is required.</li>
                <li>{{textArea.label}} field is required.</li>
                <li>{{textCounter.label}} field is required.</li>
              </ul>
            </div>
          {{/if}}

          {{> @radios radios }}

          {{> @checkboxes checkboxes }}

          {{> @select select }}

          {{> @text-area--counter textArea }}

          {{> @text--counter textCounter }}

          <div class="au-form__item">
            {{> @button button }}
          </div>

        </form>
      </div>

    </div>
  </div>
</div>

{{> @footer }}

{{> @back-to-top }}`})))()}var p;function m(){return(m=e((()=>{p=`{{> @skip }}

{{> @release-status releaseStatus }}

<div class="au-body">

  {{> @header header }}
  {{> @sub-header subheader }}

  <div class="container health-content">
    <div class="row">
      <div class="col-sm-8">

        {{> @video video }}
      </div>

      <div class="col-sm-4">
        <h3>Webinar details</h3>
        <div class="health-field-group ">
          <div class="health-field health-field--icon-only health-field--icon-date">
            <div class="health-field__label">Date:</div>
            <div class="health-field__item">23 May 2024, 10:00am AEST</div>
          </div>
          <div class="health-field health-field--icon-only health-field--icon-duration">
            <div class="health-field__label">Duration:</div>
            <div class="health-field__item">30 minutes</div>
          </div>
          <div class="health-field health-field--icon-only health-field--icon-type">
            <div class="health-field__label">Type:</div>
            <div class="health-field__item">Webinar</div>
          </div>
        </div>
        <p>
          {{> @button button }}
        </p>
      </div>

    </div>

    <h2>About the webinar</h2>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque nulla id ut dolor minus voluptas, quidem nobis autem inventore impedit dolorum veritatis doloribus natus deserunt optio iusto ex sed minima!</p>
    <p>Dolorem veritatis obcaecati tempore corrupti ipsa ullam numquam commodi temporibus magni iusto molestias maxime non tempora expedita dolor maiores eligendi unde dicta quibusdam necessitatibus, laborum culpa ipsum. Cupiditate, ut soluta.</p>

    {{> @separator }}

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
</div>

{{> @footer }}
`})))()}var h,g,_,v,y;function b(){return(b=e((()=>{r(),n(),f(),m(),a(),c(),l(),h={title:`Templates/Form Page`,decorators:[t],render:e=>i(d)(e)},g={args:{header:{...o.args},video:{...u.args},releaseStatus:{status:`launch`,label:`Launch`},subheader:{...s.args},backToTop:{isVisible:!1},button:{title:`Submit`},select:{label:`My least favourite animal is:`},textArea:{label:`Feedback`},textCounter:{label:`Email address`},radios:{label:`Is this feedback for:`},checkboxes:{label:`My favourite animals are:`},error:!1}},_={args:{...g.args,error:!0}},v={args:{...g.args,button:{title:`Register for webinar`},subheader:{title:`Vaccinations and outbreak preparedness`,summary:`Residential aged care providers must minimise infection-related risks. This means preparing for and managing infectious disease outbreaks and providing access to timely vaccinations. This webinar helps providers and workers prepare and manage outbreaks and organise vaccination clinics.`}},render:e=>i(p)(e)},y=[`Default`,`Error`,`StickyButton`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    header: {
      ...Header.args,
    },
    video: {
      ...Video.args,
    },
    releaseStatus: {
      status: "launch",
      label: "Launch",
    },
    subheader: {
      ...SubHeader.args,
    },
    backToTop: {
      isVisible: false,
    },
    button: {
      title: "Submit",
    },
    select: {
      label: "My least favourite animal is:",
    },
    textArea: {
      label: "Feedback",
    },
    textCounter: {
      label: "Email address",
    },
    radios: {
      label: "Is this feedback for:",
    },
    checkboxes: {
      label: "My favourite animals are:",
    },
    error: false,
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    error: true,
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    button: {
      title: "Register for webinar",
    },
    subheader: {
      title: "Vaccinations and outbreak preparedness",
      summary: \`Residential aged care providers must minimise infection-related risks. This means preparing for and managing infectious disease outbreaks and providing access to timely vaccinations. This webinar helps providers and workers prepare and manage outbreaks and organise vaccination clinics.\`,
    },
  },
  render: (args) => {
    const template = compileTemplate(formPageStickyButtonTemplate);
    return template(args);
  },
}`,...v.parameters?.docs?.source}}}})))()}b();export{g as Default,_ as Error,v as StickyButton,y as __namedExportsOrder,h as default};