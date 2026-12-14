import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./decorators-BhIu7tQC.js";import{n as r,t as i}from"./handlebars-DFxjejd7.js";import{i as a,n as o}from"./header.stories-CL6muoUq.js";import{n as s,t as c}from"./listing.stories--NAwDr57.js";import{n as l,r as u}from"./sub-header.stories-iMHmI6os.js";var d;function f(){return(f=e((()=>{d=`{{> @skip }}

{{> @release-status releaseStatus }}

<div class="au-body">

  {{> @header header }}
  {{> @sub-header subheader }}

  <div class="container health-content">
    <div class="row">

      <div class="col-sm-4 col-md-3">
        {{> @filter }}
        {{> @facet }}
        {{> @facet }}
        {{> @facet }}
        {{> @facet }}
      </div>

      <div class="col-sm-8 col-md-9">

        <div class="row">

          <div class="col-md-3 col-xs-12 standard-gap--mobile-only">
            <span class="au-display-xl au-display--inline">517</span> results
          </div>
          <form class="col-sm-8 col-md-9">
            {{> @search search }}
          </form>

          <div class="col-xs-12 standard-gap">
            <span>Filters applied:</span>
            <ul class="au-tags au-tags--inline">
              <li>
                <a href="#">General public
                  <span class="svg-inline--fa fa-fw">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm121.6 313.1c4.7 4.7 4.7 12.3 0 17L338 377.6c-4.7 4.7-12.3 4.7-17 0L256 312l-65.1 65.6c-4.7 4.7-12.3 4.7-17 0L134.4 338c-4.7-4.7-4.7-12.3 0-17l65.6-65-65.6-65.1c-4.7-4.7-4.7-12.3 0-17l39.6-39.6c4.7-4.7 12.3-4.7 17 0l65 65.7 65.1-65.6c4.7-4.7 12.3-4.7 17 0l39.6 39.6c4.7 4.7 4.7 12.3 0 17L312 256l65.6 65.1z"></path></svg>
                  </span>
                </a>
              </li>
            </ul>
            <a href="#">Clear all</a>
          </div>
        </div>

        {{> @listing listing }}
        {{> @pager }}
      </div>

    </div>
  </div>

  {{> @something-wrong }}

</div>

{{> @footer }}

{{> @back-to-top backToTop }}`})))()}var p,m,h;function g(){return(g=e((()=>{r(),n(),f(),a(),s(),u(),p={title:`Templates/Listing Page`,decorators:[t],render:e=>i(d)(e)},m={name:`Listing Page`,args:{backToTop:{isVisible:!0},header:{...o.args},listing:{...c.args},releaseStatus:{status:`Launch`,modifier:`launch`},subheader:{...l.args},search:{placeholder:`Search this list`,global:!1,id:`search-field`}}},h=[`Default`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Listing Page",
  args: {
    backToTop: {
      isVisible: true,
    },
    header: {
      ...Header.args,
    },
    listing: {
      ...Listing.args,
    },
    releaseStatus: {
      status: "Launch",
      modifier: "launch",
    },
    subheader: {
      ...SubHeader.args,
    },
    search: {
      placeholder: "Search this list",
      global: false,
      id: "search-field",
    },
  },
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as Default,h as __namedExportsOrder,p as default};