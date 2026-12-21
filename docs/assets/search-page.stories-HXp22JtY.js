import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./decorators-BhIu7tQC.js";import{n as r,t as i}from"./handlebars-DFxjejd7.js";import{i as a,t as o}from"./header.stories-CL6muoUq.js";import{n as s,r as c}from"./sub-header.stories-iMHmI6os.js";var l;function u(){return(u=e((()=>{l=`{{> @skip }}

{{> @release-status releaseStatus }}

<div class="au-body">

  {{> @header header }}
  {{> @sub-header subheader }}

  <div class="container health-content">
    <div class="row">

      <div class="col-sm-4 col-md-3">
        {{> @facet }}
        {{> @facet }}
        {{> @facet }}
        {{> @facet }}
      </div>

      <div class="col-sm-8 col-md-9">

        <div class="row">

          <form class="col-sm-8 col-md-9">
            {{> @search }}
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

        <ul class="health-listing">
          <li>
            {{> @search-result }}
          </li>
          <li>
            {{> @search-result }}
          </li>
          <li>
            {{> @search-result }}
          </li>
          <li>
            {{> @search-result }}
          </li>
          <li>
            {{> @search-result }}
          </li>
          <li>
            {{> @search-result }}
          </li>
          <li>
            {{> @search-result }}
          </li>
          <li>
            {{> @search-result }}
          </li>
          <li>
            {{> @search-result }}
          </li>
          <li>
            {{> @search-result }}
          </li>
          <li>
            {{> @search-result }}
          </li>
        </ul>

        {{> @pager }}
      </div>

    </div>
  </div>

  {{> @something-wrong }}

</div>

{{> @footer }}

{{> @back-to-top backToTop }}`})))()}var d,f,p;function m(){return(m=e((()=>{r(),n(),u(),a(),c(),d={title:`Templates/Search Page`,parameters:{layout:`fullscreen`},decorators:[t],render:e=>i(l)(e)},f={name:`Search Page`,args:{header:{...o.args},releaseStatus:{status:`Launch`,modifier:`launch`},subheader:{...s.args},backToTop:{isVisible:!0},search:{placeholder:`Search this website`,global:!1,id:`search-field`}}},p=[`Default`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Search Page",
  args: {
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
    backToTop: {
      isVisible: true,
    },
    search: {
      placeholder: "Search this website",
      global: false,
      id: "search-field",
    },
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as Default,p as __namedExportsOrder,d as default};