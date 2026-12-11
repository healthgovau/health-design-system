import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./decorators-BhIu7tQC.js";import{n as r,t as i}from"./handlebars-BDQEpJ33.js";var a;function o(){return(o=e((()=>{a=`<div class="au-body">
  <div class="Document-header">
    <h1 class="Document-title">Colours and variables</h1>
  </div>
  <div class="Document-content">
    <div class="Prose">
      <h2>Colours</h2>

      <h3>Default colours</h3>
      <p>The Health Design System is pre-configured to apply the departmental visual identity. The default HDS colours should only be applied to department products that are delivered via the health.gov.au domain.</p>
      <p>The Health brand has a range of colours in the palette which enable the creation of clear and accessible colour schemes.</p>

      <div class="au-body">
        <h3>Primary colours</h3>
        <ul class="colour__swatches">
          <li class="colour__swatch" style="background-color: #002058;">
            <p class="colour__info colour__info--dark">#002058</p>
          </li>
          <li class="colour__swatch" style="background-color: #041E42;">
            <p class="colour__info colour__info--dark">#041E42</p>
          </li>
          <li class="colour__swatch" style="background-color: #007680;">
            <p class="colour__info colour__info--dark">#007680</p>
          </li>
          <li class="colour__swatch" style="background-color: #006269;">
            <p class="colour__info colour__info--dark">#006269</p>
          </li>
        </ul>
        <h3>Complementary colours</h3>
        <ul class="colour__swatches">
          <li class="colour__swatch" style="background-color: #0077C8;">
            <p class="colour__info colour__info--dark">#0077C8</p>
          </li>
          <li class="colour__swatch" style="background-color: #910048;">
            <p class="colour__info colour__info--dark">#910048</p>
          </li>
          <li class="colour__swatch" style="background-color: #B5BD00;">
            <p class="colour__info colour__info--light">#B5BD00</p>
          </li>
          <li class="colour__swatch" style="background-color: #0057B8;">
            <p class="colour__info colour__info--dark">#0057B8</p>
          </li>
          <li class="colour__swatch" style="background-color: #0093B2;">
            <p class="colour__info colour__info--dark">#0093B2</p>
          </li>
        </ul>
        <h3>Accents colours</h3>
        <ul class="colour__swatches">
          <li class="colour__swatch" style="background-color: #D50032;">
            <p class="colour__info colour__info--dark">#D50032</p>
          </li>
          <li class="colour__swatch" style="background-color: #E86335;">
            <p class="colour__info colour__info--dark">#E86335</p>
          </li>
          <li class="colour__swatch" style="background-color: #CFB5000;">
            <p class="colour__info colour__info--dark">#CFB5000</p>
          </li>
        </ul>
        <h3>Neutral colours</h3>
        <ul class="colour__swatches">
          <li class="colour__swatch" style="background-color: #5B6770;">
            <p class="colour__info colour__info--dark">#5B6770</p>
          </li>
          <li class="colour__swatch" style="background-color: #A2AAAD;">
            <p class="colour__info colour__info--dark">#A2AAAD</p>
          </li>
          <li class="colour__swatch" style="background-color: #C1C6C8;">
            <p class="colour__info colour__info--dalightk">#C1C6C8</p>
          </li>
          <li class="colour__swatch" style="background-color: #ececec;">
            <p class="colour__info colour__info--light">#ececec</p>
          </li>
          <li class="colour__swatch" style="background-color: #f8f8f8;">
            <p class="colour__info colour__info--light">#f8f8f8</p>
          </li>
        </ul>
      </div>

      <p>The full range of colours is specified as SCSS variables in <code>/source/sass/themes/health/_colours.scss</code>.</p>

      <h3>Colours for aligned products</h3>
      <p>The above palette is reserved for products delivered via health.gov.au. Other departmental products should generate their own co-branded palette. The HDS has been architected to permit you to override the reserved palette easily.</p>

      <div class="au-callout">
        <p>More information about aligned products coming soon.</p>
      </div>

      <p>The HDS contains a <code>/source/sass/themes/my-theme</code> folder. Colours and variables should be declared/overridden here, following the process of application described below.</p>

      <h2>Applying to components</h2>
      <h3>SCSS colour variables</h3>
      <p>The HDS uses many colours defined in the GOLD Design System. It declares its own ones in <code>/source/sass/themes/health/_colours.scss</code>.</p>

      <h3>Mapping colours to their applications</h3>
      <p>If we declare <code>$blue: #0077C8</code> and apply this thoughout the HDS, it creates two issues:</p>
      <ul>
        <li>What happens when we wish to change blue to green?</li>
        <li>How do we know what <code>$blue</code> applies to?</li>
      </ul>
      <p>Therefore, the HDS applies a mapping of SCSS colour variables to their applications. For example:</p>
      <ul>
        <li>Declare variable: <code>$blue: #0077C8</code></li>
        <li>Map to application: <code>$header-border-colour: $blue</code></li>
      </ul>
      <p>This means that updates and remapping can be done with confidence.</p>

      <h3>CSS custom variables</h3>
      <blockquote>
        <p>New in v2.0.0</p>
      </blockquote>
      <p>SCSS variables are only available pre-compilation. For example, applying the above variable to a selector like this:</p>
      <pre><code>.border {
    border-color: $header-border-colour;
}</code></pre>
      <p>compiles into</p>
      <pre><code>.border{
    border-color: #0077C8;
}</code></pre>
      <p>CSS custom variables allow much easier redeclaration/overrides and are accessible client-side (i.e. in the browser).</p>
      <p>The file at <code>/source/sass/themes/health/_custom-property-map.scss</code> maps SCSS variables to CSS custom variables and the v2.0.0 update replaces the SCSS ones used by components.</p>
      <p>Inspecting a product using the HDS shows the following CSS custom variables:</p>

      <div class="au-body">
        <div class="health-grid health-listing health-grid--4col-md">
          <div>
            <h4>Default variables</h4>
            <img src="../images/hga-vars.png" />
          </div>
          <div>
            <h4>Overridden variables</h4>
            <img src="../images/cdc-vars.png" />
          </div>
        </div>
      </div>

      <h2>Variables</h2>
      <p>Variables work in the same way as colours, but apply to other properties of components, such as a sizes.</p>
      <pre><code>// Hero
$hero-content-width--md: 60%;
$hero-content-width--lg: 60%;
$hero-image-width--md: 100%;
$hero-image-width--lg: 50%;</code></pre>
      <p>These are available in <code>/source/sass/themes/health/_variables.scss</code>.</p>
    </div>
  </div>
</div>
`})))()}var s,c,l;function u(){return(u=e((()=>{r(),n(),o(),s={title:`Colours and variables`,decorators:[t],parameters:{docs:{codePanel:!1}},render:e=>i(a)(e),tags:[`hide-addon-panel`]},c={name:`Colours and variables`,args:{}},l=[`Default`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Colours and variables",
  args: {},
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as Default,l as __namedExportsOrder,s as default};