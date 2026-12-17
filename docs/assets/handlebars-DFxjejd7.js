import{a as ee,n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t}from"./decorators-BhIu7tQC.js";import{n as te,t as ne}from"./file-CWqCfjRJ.js";var n;function r(){return(r=e((()=>{n=`<div class="au-accordion-group__controls">
    <button class="au-accordion-group__control" onclick="return AU.accordion.Open(document.querySelector('#accordion-group-1').getElementsByClassName('js-au-accordion'))">Open all</button>
    <button class="au-accordion-group__control" onclick="return AU.accordion.Close(document.querySelector('#accordion-group-1').getElementsByClassName('js-au-accordion'))">Close all</button>
</div>

<ul class="au-accordion-group{{# if modifier }} {{ modifier }}{{/ if }}" id="accordion-group-1">
  <li>
    <section class="au-accordion">
      <button class="au-accordion__title js-au-accordion au-accordion--closed" aria-controls="accordion-1-1"
        aria-expanded="false" onclick="return AU.accordion.Toggle( this )">
        {{ title }}
      </button>

      <div class="au-accordion__body au-accordion--closed" id="accordion-1-1">
        <div class="au-accordion__body-wrapper">
          {{{ content }}}
        </div>
      </div>
    </section>
  </li>
  <li>
    <section class="au-accordion">
      <button class="au-accordion__title js-au-accordion au-accordion--closed" aria-controls="accordion-1-2"
        aria-expanded="false" onclick="return AU.accordion.Toggle( this )">
        {{ title }}
      </button>

      <div class="au-accordion__body au-accordion--closed" id="accordion-1-2">
        <div class="au-accordion__body-wrapper">
          {{{ content }}}
        </div>
      </div>
    </section>
  </li>
  <li>
    <section class="au-accordion">
      <button class="au-accordion__title js-au-accordion au-accordion--closed" aria-controls="accordion-1-3"
        aria-expanded="false" onclick="return AU.accordion.Toggle( this )">
        {{ title }}
      </button>

      <div class="au-accordion__body au-accordion--closed" id="accordion-1-3">
        <div class="au-accordion__body-wrapper">
          {{{ content }}}
        </div>
      </div>
    </section>
  </li>
</ul>`})))()}var i;function a(){return(a=e((()=>{i=`<button class="health-back-to-top {{#if isVisible }}isVisible{{/if}}">
  <a class="au-btn au-btn--secondary" href="#">
    <span class="svg-inline--fa fa-fw">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M240.971 130.524l194.343 194.343c9.373 9.373 9.373 24.569 0 33.941l-22.667 22.667c-9.357 9.357-24.522 9.375-33.901.04L224 227.495 69.255 381.516c-9.379 9.335-24.544 9.317-33.901-.04l-22.667-22.667c-9.373-9.373-9.373-24.569 0-33.941L207.03 130.525c9.372-9.373 24.568-9.373 33.941-.001z"></path></svg>
    </span>
    Back to top
  </a>
</button>`})))()}var o;function s(){return(s=e((()=>{o=`<div class="health-band health-band--full-width-bg{{#if modifier}} health-band--{{ modifier }}{{/if}}">
  <div class="health-band__container">
    <h2>List of call-to-action cards</h2>
    <div class="row">
      <div class="col-xs-12 col-sm-3">
        {{> @card--without-image card }}
      </div>
      <div class="col-xs-12 col-sm-3">
        {{> @card--without-image card }}
      </div>
      <div class="col-xs-12 col-sm-3">
        {{> @card--without-image card }}
      </div>
      <div class="col-xs-12 col-sm-3">
        {{> @card--without-image card }}
      </div>
    </div>
  </div>
</div>
`})))()}var c;function l(){return(l=e((()=>{c=`<div class="health-band health-band--full-width-bg{{#if modifier}} health-band--{{ modifier }}{{/if}}">
  <div class="health-band__container">
    <h2>List of image (vertical) cards</h2>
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
    <h2>List of image (horizontal) cards</h2>
    <div class="row">
      <div class="col-xs-12 col-sm-6">
        {{> @card--horizontal horizontalCard }}
      </div>
      <div class="col-xs-12 col-sm-6">
        {{> @card--horizontal horizontalCard }}
      </div>
    </div>
    <div class="row standard-gap">
      <div class="col-xs-12 text--align-right">
        <a href="#" class="au-cta-link">All news</a>
      </div>
    </div>
  </div>
</div>
`})))()}var u;function d(){return(d=e((()=>{u=`<div class="health-band">
  <div class="health-band__container">
    <div class="row">
      <div class="col-xs-12">
        <h2>{{title}}</h2>
      </div>
    </div>
    <div class="row">
      <div class="col-sm-6">
        {{> @card--without-image card }}
      </div>
      <div class="col-sm-6">
        {{> @card--without-image card }}
      </div>
      <div class="col-sm-6">
        {{> @card--without-image card }}
      </div>
      <div class="col-sm-6">
        {{> @card--without-image card }}
      </div>
    </div>
    <div class="row standard-gap">
      <div class="col-xs-12 text--align-right">
        <a href="#" class="au-cta-link">View more resources</a>
      </div>
    </div>
  </div>
</div>`})))()}var f;function p(){return(p=e((()=>{f=`<div class="health-band{{#if modifier}} health-band--{{ modifier }}{{/if}}">
  <div class="health-band__container">
    <div class="row">
      <div class="col-xs-12">
        <h2>{{ title }}</h2>
      </div>
    </div>
    <div class="row standard-gap">
      <div class="col-sm-3 col-xs-4">
        {{> @image image }}
      </div>
      <div class="col-sm-9 col-xs-8">
        <h3><a href="#">Tyrannosaurus</a></h3>
        <p>Tyrannosaurus is a genus of coelurosaurian theropod dinosaur. The species Tyrannosaurus rex (rex meaning
          "king" in Latin), often called T. rex or colloquially T-Rex, is one of the most well-represented of the large
          theropods.</p>
      </div>
    </div>
  </div>
</div>
`})))()}var m;function h(){return(h=e((()=>{m=`<div class="health-band{{#if modifier}} health-band--{{ modifier }}{{/if}} au-body au-body--dark">
  <div class="health-band__container">
    <div class="row">
      <div class="col-sm-4">
        <h2>{{ title }}</h2>
      </div>
      <div class="col-sm-8 standard-gap--mobile-only">
        <a href="tel:{{ number }}" class="au-display-lg au-display--inline">
          <span class="svg-inline--fa">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z"></path></svg>
          </span>
          {{ number }}
        </a>
        <p>
          {{ text }}
        </p>
      </div>
    </div>
  </div>
</div>`})))()}var g;function _(){return(_=e((()=>{g=`<div class="health-band health-band--secondary au-body au-body--dark">
  <div class="health-band__container">
    <div class="row">
      <h2 class="col-xs-12">Did you know?</h2>
    </div>
    <div class="row">
      <div class="col-sm-4 stat">
        <div class="wrapper">
          <p class="au-display-xxxl">94.14%</p>
          <p class="au-display-md--text">of people think dinosaurs are awesome</p>
          <div class="stat__trend">
            <span class="svg-inline--fa">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 448 512"
              ><path
                  d="M34.9 289.5l-22.2-22.2c-9.4-9.4-9.4-24.6 0-33.9L207 39c9.4-9.4 24.6-9.4 33.9 0l194.3 194.3c9.4 9.4 9.4 24.6 0 33.9L413 289.4c-9.5 9.5-25 9.3-34.3-.4L264 168.6V456c0 13.3-10.7 24-24 24h-32c-13.3 0-24-10.7-24-24V168.6L69.2 289.1c-9.3 9.8-24.8 10-34.3.4z"
                ></path></svg>
            </span>
            <p class="stat__trend-value">13% increase in 2019</p>
          </div>
        </div>
      </div>
      <div class="col-sm-4 stat stat--no-trend">
        <div class="wrapper">
          <p class="au-display-xxxl">100%</p>
          <p class="au-display-md--text">of dinosaurs are extinct</p>
        </div>
      </div>
      <div class="col-sm-4 stat">
        <div class="wrapper">
          <p class="au-display-xxxl">$8.6 million</p>
          <p class="au-display-md--text">is spent every year on dinosaur
            containment</p>
          <div class="stat__trend">
            <span class="svg-inline--fa">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 448 512"
              ><path
                  d="M413.1 222.5l22.2 22.2c9.4 9.4 9.4 24.6 0 33.9L241 473c-9.4 9.4-24.6 9.4-33.9 0L12.7 278.6c-9.4-9.4-9.4-24.6 0-33.9l22.2-22.2c9.5-9.5 25-9.3 34.3.4L184 343.4V56c0-13.3 10.7-24 24-24h32c13.3 0 24 10.7 24 24v287.4l114.8-120.5c9.3-9.8 24.8-10 34.3-.4z"
                ></path></svg>
            </span>
            <p class="stat__trend-value">25% decrease over 2017-19</p>
          </div>
        </div>
      </div>
    </div>
    <div class="row">
      <div class="col-xs-12">
        <p>Source: Australian Bureau of Dinosaurs</p>
      </div>
    </div>
    <div class="row">
      <div class="col-xs-12">
        <a href="#" class="au-cta-link">More amazing dinosaur facts</a>
      </div>
    </div>
  </div>
</div>`})))()}var v;function y(){return(y=e((()=>{v=`<div class="health-band{{#if modifier}} health-band--{{ modifier }}{{/if}}">
  <div class="health-band__container">
    <div class="row">
      <div class="col-xs-12">
        <h2>{{ title }}</h2>
      </div>
    </div>
    <div class="row standard-gap">
      <div class="col-sm-4">
        {{> @video--preview image=image }}
      </div>
      <div class="col-sm-4">
        {{> @video--preview image=image }}
      </div>
      <div class="col-sm-4">
        {{> @video--preview image=image }}
      </div>
    </div>
    <div class="row standard-gap">
      <div class="col-xs-12 text--align-right">
        <a href="#" class="au-cta-link">View more videos</a>
      </div>
    </div>
  </div>
</div>
`})))()}var b;function x(){return(x=e((()=>{b=`<div class="health-book-nav standard-gap" role="navigation" aria-label="Book">
  <div class="row">
    <div class="col-xs-6">
      <a class="health-book-nav--left" href="#">
        <span class="au-direction-link au-direction-link--left">Previous</span>
        <span class="au-display-lg au-display--light health-book-nav__title">Diplodocus</span>
      </a>
    </div>

    <div class="col-xs-6">
      <a class="health-book-nav--right" href="#">
        <span class="au-direction-link au-direction-link--right">Next</span>
        <span class="au-display-lg au-display--light health-book-nav__title">Velociraptor</span>
      </a>
    </div>
  </div>
</div>`})))()}var S;function C(){return(C=e((()=>{S=`<nav class="au-breadcrumbs" aria-label="Breadcrumb">
  <h2 class="au-sronly">You are here</h2>
  <ol class="au-link-list au-link-list--inline">
    <li><a href="#">Home</a></li>
    <li><a href="#">Dinosaurs</a></li>
    <li><a href="#">Theropods</a></li>
  </ol>
</nav>
`})))()}var w;function T(){return(T=e((()=>{w=`<div class="health-btn--sticky-bottom">
    <button class="au-btn au-btn--primary">Register for webinar</button>
</div>`})))()}var E;function D(){return(D=e((()=>{E=`<button class="au-btn{{#if modifier}} au-btn--{{modifier}}{{/if}}">{{title}}</button>`})))()}var O;function k(){return(k=e((()=>{O=`<p class="au-callout {{#if modifier}}{{modifier}}{{/if}}">
  {{content}}
</p>`})))()}var A;function j(){return(j=e((()=>{A=`<ul class="list--cta-links">
  <li><a href="#" class="list--cta-links__link">Link one</a></li>
  <li><a href="#" class="list--cta-links__link">Link two</a></li>
  <li><a href="#" class="list--cta-links__link">Link three</a></li>
  <li><a href="#" class="list--cta-links__link">Link four</a></li>
  <li><a href="#" class="list--cta-links__link">Link five</a></li>
  <li><a href="#" class="list--cta-links__link">Link with a longer title to
      cause wrapping</a></li>
</ul>`})))()}var M;function N(){return(N=e((()=>{M=`<div class="health-card health-card--clickable health-card--shadow {{class}}">
  {{! <div class="health-card__header">
    <p>Header</p>
  </div> }}
  <div class="health-card__image">
    <img src="./images/picsum-867-1280x720.jpg" />
  </div>
  <div class="health-card__body">
    <h2 class="health-card__title">
      <a class="health-card__link" href="#">{{title}}</a>
    </h2>
    <div class="health-card__text">
      <p>{{content}}</p>
    </div>
    <div class="health-card__date">{{date}}</div>
    <div class="health-card__tag">{{tag}}</div>
  </div>
  {{! <div class="health-card__footer">
    <p>Footer</p>
  </div> }}
</div>`})))()}var P;function F(){return(F=e((()=>{P=`<div class="health-card health-card--clickable health-card--shadow {{class}}">
  {{! <div class="health-card__header">
    <p>Header</p>
  </div> }}
  <div class="health-card__body">
    <h2 class="health-card__title">
      <a class="health-card__link" href="#">{{title}}</a>
    </h2>
    <div class="health-card__text">
      <p>{{content}}</p>
    </div>
    <div class="health-card__date">{{date}}</div>
    <div class="health-card__tag">{{tag}}</div>
  </div>
  {{! <div class="health-card__footer">
    <p>Footer</p>
  </div> }}
</div>`})))()}var I;function L(){return(L=e((()=>{I=`<div class="au-form__item">
  <label for="is-this-feedback-for">
    {{label}}
    {{> @label-mandatory }}
  </label>
  <div class="au-form__item-description">
    Check all that apply
  </div>
  <div id="interested-in" class="form-checkboxes">
    <div class="au-form__item-type--checkbox">
      <div class="au-control-input">
        <input required="required" type="checkbox" id="interested-in-1"
               name="submitted[is_this_feedback_for]"
               value="Dinosaurs"
               class="au-control-input__input{{#if error}} error{{/if}}"/>
        <label class="au-control-input__text" for="interested-in-1">
          Dinosaurs
        </label>
      </div>
    </div>

    <div class="au-form__item-type--checkbox">
      <div class="au-control-input">
        <input required="required" type="checkbox" id="interested-in-2"
               name="submitted[is_this_feedback_for]"
               value="Birds"
               class="au-control-input__input{{#if error}} error{{/if}}"/>
        <label class="au-control-input__text" for="interested-in-2">
          Birds
        </label>
      </div>
    </div>

    <div class="au-form__item-type--checkbox">
      <div class="au-control-input">
        <input required="required" type="checkbox" id="interested-in-2"
               name="submitted[is_this_feedback_for]"
               value="Mammals"
               class="au-control-input__input{{#if error}} error{{/if}}"/>
        <label class="au-control-input__text" for="interested-in-2">
          Mammals
        </label>
      </div>
    </div>
  </div>
</div>`})))()}var R;function z(){return(z=e((()=>{R=`<dl class="health-dl">
  <dt>AFBP</dt>
  <dd>Aboriginal Family Birthing Program</dd>
  <dt>AFP</dt>
  <dd>α-fetoprotein</dd>
  <dt>AGREE</dt>
  <dd>Appraisal of Guidelines Research and Evaluation</dd>
  <dt>AHMAC</dt>
  <dd>Australian Health Ministers’ Advisory Council</dd>
</dl>`})))()}var B;function V(){return(V=e((()=>{B=`<div class="health-facet">
  <h2 class="au-display-sm">Classification</h2>
  <div id="interested-in" class="health-facet__list">
    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-1"
             name="topic"
             value="1"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-1">Prosauropoda (25)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-2"
             name="topic"
             value="2"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-2">Sauropoda (164)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-3"
             name="topic"
             value="3"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-3">Ceratosauria (35)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-4"
             name="topic"
             value="4"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-4">Tetanurae (29)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-5"
             name="topic"
             value="5"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-5">Ornithopoda (11)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-6"
             name="topic"
             value="6"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-6">Pachycephalosauria (5)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-7"
             name="topic"
             value="7"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-7">Ceratopsia (44)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-8"
             name="topic"
             value="8"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-8">Stegosauria (7)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-9"
             name="topic"
             value="9"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-9">Ankylosauria (6)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-2"
             name="topic"
             value="2"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-2">Sauropoda (164)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-3"
             name="topic"
             value="3"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-3">Ceratosauria (35)</label>
    </div>

  </div>

  <script language="JavaScript">
    $(document).ready(function () {
      health.facetShowMore('.health-facet', 8);
    });
  <\/script>
</div>

`})))()}var H;function U(){return(U=e((()=>{H=`<div class="health-field{{#if modifier}} {{modifier}}{{/if}} health-field--icon-date">
  <div class="health-field__label">Date published:</div>
  <div class="health-field__item">23 May 2024</div>
</div>
`})))()}var W;function G(){return(G=e((()=>{W=`<div class="health-figure health-figure--border">

  <p class="au-display-sm">Lorem ipsum dolor sit amet, consectetur adipisicing elithic!
  </p>

  <figure role="group" class="au-accordion au-accordion--small">

    <a href="{{ path './images/picsum-20-1865x1319.jpg' }}" data-lightbox="fancybox" class="health-figure__image-link" aria-label="Zoom in">
      <span class="health-figure__image-link__icon svg-inline--fa fa-2x">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M304 192v32c0 6.6-5.4 12-12 12h-56v56c0 6.6-5.4 12-12 12h-32c-6.6 0-12-5.4-12-12v-56h-56c-6.6 0-12-5.4-12-12v-32c0-6.6 5.4-12 12-12h56v-56c0-6.6 5.4-12 12-12h32c6.6 0 12 5.4 12 12v56h56c6.6 0 12 5.4 12 12zm201 284.7L476.7 505c-9.4 9.4-24.6 9.4-33.9 0L343 405.3c-4.5-4.5-7-10.6-7-17V372c-35.3 27.6-79.7 44-128 44C93.1 416 0 322.9 0 208S93.1 0 208 0s208 93.1 208 208c0 48.3-16.4 92.7-44 128h16.3c6.4 0 12.5 2.5 17 7l99.7 99.7c9.3 9.4 9.3 24.6 0 34zM344 208c0-75.2-60.8-136-136-136S72 132.8 72 208s60.8 136 136 136 136-60.8 136-136z"></path></svg>
      </span>
      <img src="{{ path './images/picsum-20-1865x1319.jpg' }}"/>
    </a>
    <div class="text--minor standard-gap">
      <p>
        Source: <a href="https://en.wikipedia.org/wiki/Tyrannosaurus#/media/File:Tyrannosaurus-rex-Profile-steveoc86.png">Wikipedia</a>
      </p>
    </div>

    <a href="#figcaption"
       class="standard-gap au-accordion__title au-accordion--closed js-au-accordion"
       aria-controls="figcaption" aria-expanded="false"
       onclick="return AU.accordion.Toggle( this )">
      Show description of image
    </a>

    <figcaption class="au-accordion__body au-accordion--closed" id="figcaption">
      <div class="au-accordion__body-wrapper">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio dolores voluptate amet quidem sit asperiores ex tempora possimus vitae aperiam voluptatum enim, eos quibusdam quo dolore fugiat porro nemo officia?</p>
      </div>
    </figcaption>

  </figure>

</div>`})))()}var K;function q(){return(q=e((()=>{K=`<div class="health-filter">
  <h3 class="health-filter__title au-display-md">
    <span class="svg-inline--fa fa-fw"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M487.976 0H24.028C2.71 0-8.047 25.866 7.058 40.971L192 225.941V432c0 7.831 3.821 15.17 10.237 19.662l80 55.98C298.02 518.69 320 507.493 320 487.98V225.941l184.947-184.97C520.021 25.896 509.338 0 487.976 0z"/></svg></span>
    Filter results
  </h3>
  <p class="au-sronly">You can narrow down the results using the filters</p>
</div>`})))()}var J;function Y(){return(Y=e((()=>{J=`<footer class="au-footer au-footer--dark au-body au-body--dark" role="contentinfo">
  <div class="container">
    <nav class="au-footer__navigation row" aria-label="footer">
      <div class="col-sm-6 col-md-3 au-footer__navigation-section">
        <h3>About Dinosaurs</h3>
        <ul class="au-link-list">
          <li><a href="#">About us</a></li>
          <li><a href="#">Careers</a></li>
          <li><a href="#">Corporate reporting</a></li>
          <li><a href="#">Portfolio agencies</a></li>
          <li><a href="#">Contact us</a></li>
        </ul>
      </div>
      <div class="col-sm-6 col-md-3 au-footer__navigation-section">
        <h3>Using our websites</h3>
        <ul class="au-link-list">
          <li><a href="#">About our website</a></li>
          <li><a href="#">Accessibility</a></li>
          <li><a href="#">Copyright</a></li>
          <li><a href="#">Disclaimer</a></li>
          <li><a href="#">Privacy</a></li>
          <li><a href="#">Social media</a></li>
          <li><a href="#">RSS feed</a></li>
        </ul>
      </div>
      <div class="col-sm-6 col-md-3 au-footer__navigation-section" >
        <h3>Follow us</h3>
        <ul class="au-link-list">
          <li><a href="#">Media centre</a></li>
          <li><a href="#">News</a></li>
          <li><a href="#">Facebook</a></li>
          <li><a href="#">LinkedIn</a></li>
          <li><a href="#">Twitter</a></li>
          <li><a href="#">Youtube</a></li>
        </ul>
      </div>
      <div class="col-sm-6 col-md-3 au-footer__navigation-section">
        <h3>Help us improve</h3>
        <p>We are always looking for ways to improve our website.</p>
        <a href="#" class="au-btn au-btn--secondary au-btn--dark standard-gap">Provide feedback</a>
      </div>
    </nav>
    <div class="au-footer__end">
      <div class="row">
        <div class="col-xs-12">
          <p><small>© Commonwealth of Australia</small></p>
        </div>
      </div>
    </div>
  </div>
</footer>`})))()}var X;function Z(){return(Z=e((()=>{X=`<ul class="health-footnotes list--remove text--minor">
  <li class="row">
    <span class="col-xs-2 col-sm-1">1</span>
    <span class="col-xs-10 col-sm-11">One study of Tyrannosaurus specimens with tooth marks in the bones attributable to the same genus was presented as evidence of cannibalism.</span>
  </li>
  <li class="row">
    <span class="col-xs-2 col-sm-1">2</span>
    <span class="col-xs-10 col-sm-11">Evidence of intraspecific attack were found by Joseph Peterson and his colleagues in the juvenile Tyrannosaurus nicknamed Jane</span>
  </li>
</ul>`})))()}var Q;function re(){return(re=e((()=>{Q=`<header class="au-header au-header--simple pillars-container" role="banner">
  <div class="container">
    <div id="pillars"></div>
    <div class="row">
      <div class="col-sm-5">
        <a href="/" title="Home" rel="home" class="au-header__logo">
          <img
            src="{{path './images/{{ image }}'}}"
            alt="Australia Government Department of Health and Aged Care"
            class="au-header__logo-image au-responsive-media-img"
            width="600"
            height="146"
          />
        </a>
        <div class="au-sronly">
          <p>Australian Government Department of Health and Aged Care</p>
        </div>
      </div>
    </div>
  </div>
</header>`})))()}var ie;function ae(){return(ae=e((()=>{ie=`<header class="au-header pillars-container" role="banner">
  <div class="container">
    <div id="pillars"></div>
    <div class="row">
      <div class="col-xs-12 col-md-6">
        <a href="/" title="Home" rel="home" class="au-header__logo">
          <img
            src="{{path './images/{{ image }}'}}"
            alt="Australia Government Department of Health"
            class="au-header__logo-image au-responsive-media-img"
          />
        </a>
        <div class="au-sronly">
          <p>Australian Government Department of Health and Aged Care</p>
        </div>
      </div>
      <div class="col-xs-12 col-md-6">
        {{> @sub-nav }}
        {{> @search placeholder=searchForm.placeholder id=searchForm.id global=searchForm.global searchLoading=searchForm.searchLoading }}
      </div>
    </div>
  </div>
</header>

{{> @main-nav mainNav }}`})))()}var oe;function se(){return(se=e((()=>{oe=`
{{#if modifier}}
  <div class="{{modifier}}">
{{/if}}
{{#if link}}
  <a href="#">
{{/if}}
  <div class="image-outer">
    <div class="image-placeholder" style="max-width: {{width}}px;">
      <div style="padding-top: {{ratio}}%;"></div>
    </div>
    <div class="image-wrapper image-loading">
      <div class="image">
        <img width="{{width}}" height="{{height}}" data-src="{{ path url}}">
      </div>
    </div>
  </div>

{{#if link}}
  </a>
{{/if}}
{{#if modifier}}
  </div>
{{/if}}`})))()}var ce;function le(){return(le=e((()=>{ce=`<div class="row au-callout au-callout--secondary au-callout--grid-row">
  <div about="/contacts/cancer-council" typeof="sioc:Item foaf:Document">

    <div class=" col-sm-2 col-xs-3">
      <div class="image--circle">
        <a href="#">
          <img src="{{ path './images/contact-single.png'}}"/>
        </a>
      </div>
    </div>

    <div class=" col-sm-10 col-xs-9">

      <p class="au-display-md">Dinosaur containment hotline</p>
      <p>Call us if you spot a dinosaur on the loose.</p>

      <div class="health-field health-field--label-hidden">

        <div class="health-field__item">
          <div class="health-field health-field--light health-field--inline">
            <div class="health-field__label">
              Switchboard
            </div>
            <div class="health-field__item">
              <span class="svg-inline--fa fa-fw fa-left">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z"/></svg>
              </span><a href="#">0123 456 789</a>
            </div>
          </div>
        </div>

        <div class="health-field__item">
          <div class="health-field health-field--light health-field--inline">
            <div class="health-field__label">
              After hours
            </div>
            <div class="health-field__item">
              <span class="svg-inline--fa fa-fw fa-left">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z"/></svg>
              </span><a href="#">0123 456 789</a>
            </div>
          </div>
        </div>

      </div>

      <div class="health-field health-field--label-hidden">
        <div class="health-field__item">
          <span class="svg-inline--fa fa-fw fa-left">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z"/></svg>
          </span><a href="#">info@dinosaurs-r-us.com.au</a>
        </div>
      </div>

      <div class="health-field health-field--label-hidden">
        <div class="health-field__item">
          <span class="svg-inline--fa fa-fw fa-left">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512"><path d="M248 8C111.03 8 0 119.03 0 256s111.03 248 248 248 248-111.03 248-248S384.97 8 248 8zm82.29 357.6c-3.9 3.88-7.99 7.95-11.31 11.28-2.99 3-5.1 6.7-6.17 10.71-1.51 5.66-2.73 11.38-4.77 16.87l-17.39 46.85c-13.76 3-28 4.69-42.65 4.69v-27.38c1.69-12.62-7.64-36.26-22.63-51.25-6-6-9.37-14.14-9.37-22.63v-32.01c0-11.64-6.27-22.34-16.46-27.97-14.37-7.95-34.81-19.06-48.81-26.11-11.48-5.78-22.1-13.14-31.65-21.75l-.8-.72a114.792 114.792 0 0 1-18.06-20.74c-9.38-13.77-24.66-36.42-34.59-51.14 20.47-45.5 57.36-82.04 103.2-101.89l24.01 12.01C203.48 89.74 216 82.01 216 70.11v-11.3c7.99-1.29 16.12-2.11 24.39-2.42l28.3 28.3c6.25 6.25 6.25 16.38 0 22.63L264 112l-10.34 10.34c-3.12 3.12-3.12 8.19 0 11.31l4.69 4.69c3.12 3.12 3.12 8.19 0 11.31l-8 8a8.008 8.008 0 0 1-5.66 2.34h-8.99c-2.08 0-4.08.81-5.58 2.27l-9.92 9.65a8.008 8.008 0 0 0-1.58 9.31l15.59 31.19c2.66 5.32-1.21 11.58-7.15 11.58h-5.64c-1.93 0-3.79-.7-5.24-1.96l-9.28-8.06a16.017 16.017 0 0 0-15.55-3.1l-31.17 10.39a11.95 11.95 0 0 0-8.17 11.34c0 4.53 2.56 8.66 6.61 10.69l11.08 5.54c9.41 4.71 19.79 7.16 30.31 7.16s22.59 27.29 32 32h66.75c8.49 0 16.62 3.37 22.63 9.37l13.69 13.69a30.503 30.503 0 0 1 8.93 21.57 46.536 46.536 0 0 1-13.72 32.98zM417 274.25c-5.79-1.45-10.84-5-14.15-9.97l-17.98-26.97a23.97 23.97 0 0 1 0-26.62l19.59-29.38c2.32-3.47 5.5-6.29 9.24-8.15l12.98-6.49C440.2 193.59 448 223.87 448 256c0 8.67-.74 17.16-1.82 25.54L417 274.25z"/></svg>
          </span><a href="#">www.dinosaurs-r-us.com.au</a>
        </div>
      </div>

      <div class="health-field">
        <div class="health-field__label">Postal addresses:</div>
        <div class="health-field__item">
          <div>GPO Box 1234</div>
          <div>Sydney NSW 2001</div>
        </div>
      </div>

      <div class="health-field">
        <div class="health-field__label">Street addresses:</div>
        <div class="health-field__item">
          <div>1 Dinosaur Lane</div>
          <div>Sydney NSW 2001</div>
        </div>
      </div>

      <p><a href="#">View contact</a></p>
    </div>

  </div>

</div>`})))()}var ue;function de(){return(de=e((()=>{ue=`<div class="row au-callout au-callout--secondary au-callout--grid-row ">
  <div class=" col-xs-3 col-md-2">
    {{> @image url=image.url width=image.width height=image.height ratio=image.ratio modifier=image.modifier link=image.link }}
  </div>
  <div class=" col-xs-9 col-md-10">
    <p class="au-display-md"><a href="#">Tyrannosaurus factsheet</a></p>
    <p>Tyrannosaurus is a genus of coelurosaurian theropod dinosaur. The species Tyrannosaurus rex (rex meaning
      "king" in Latin), often called T. rex or colloquially T-Rex, is one of the most well-represented of the large
      theropods.</p>
  </div>
</div>`})))()}var fe;function pe(){return(pe=e((()=>{fe=`<div class="row au-callout au-callout--secondary au-callout--grid-row ">
  <div class=" col-xs-3 col-md-2">
    {{> @video--preview image=image }}
  </div>
  <div class=" col-xs-9 col-md-10">
    <p class="au-display-md"><a href="#">Tyrannosaurus video</a></p>
    <p>Tyrannosaurus is a genus of coelurosaurian theropod dinosaur. The species Tyrannosaurus rex (rex meaning
      "king" in Latin), often called T. rex or colloquially T-Rex, is one of the most well-represented of the large
      theropods.</p>
  </div>
</div>`})))()}var me;function he(){return(he=e((()=>{me=`<nav class="au-inpage-nav-links" aria-label="On this page">
  <div class="au-inpage-nav-links__heading">On this page</div>
  <ul>
    <li><a href="#description">Description</a></li>
    <li><a href="#what-can-you-disclose">History of research</a></li>
    <li><a href="#who-can-make-a-disclosure">Amazing facts</a></li>
    <li><a href="#how-to-make-a-disclosure">Getting away from a Tyrannosaurus rex</a></li>
    <li><a href="#what-happens-next">Glossary</a></li>
    <li><a href="#contact">References</a></li>
  </ul>
</nav>`})))()}var ge;function _e(){return(_e=e((()=>{ge=`<span class="form-required">(mandatory)</span>`})))()}var ve;function $(){return($=e((()=>{ve=`<div class="row">
  <div class=" col-xs-3">
    {{> @image url=image.url link=image.link width=image.width height=image.height ratio=image.ratio modifier=image.modifier }}
  </div>

  <div class="col-xs-9">
    <h2 class="au-display-lg"><a href="#">Why the Tyrannosaurus is the best</a></h2>
    {{> @metadata }}
    <div class="health-field health-field--label-hidden">
      <div class="health-field__item">
        Tyrannosaurus is a genus of coelurosaurian theropod dinosaur. The species Tyrannosaurus rex (rex meaning
        "king" in Latin), often called T. rex or colloquially T-Rex, is one of the most well-represented of the
        large theropods.
      </div>
    </div>
  </div>
</div>`})))()}var ye;function be(){return(be=e((()=>{ye=`<ul class="health-listing">
  <li>
    {{> @listing-video image=videoImage }}
  </li>
  <li>
    {{> @listing-publication image=publicationImage }}
  </li>
  <li>
    {{> @listing-video image=videoImage }}
  </li>
  <li>
    {{> @listing-publication image=publicationImage }}
  </li>
  <li>
    {{> @listing-video image=videoImage }}
  </li>
  <li>
    {{> @listing-publication image=publicationImage }}
  </li>
  <li>
    {{> @listing-video image=videoImage }}
  </li>
  <li>
    {{> @listing-publication image=publicationImage }}
  </li>
  <li>
    {{> @listing-video image=videoImage }}
  </li>
  <li>
    {{> @listing-publication image=publicationImage }}
  </li>
</ul>
`})))()}var xe;function Se(){return(Se=e((()=>{xe=`<div class="row">
  <div class=" col-xs-3">
    {{> @video--preview image=image }}
  </div>

  <div class="col-xs-9">
    <h2 class="au-display-lg"><a href="#">Tyrannosaurus</a></h2>
    {{> @metadata }}
    <div class="health-field health-field--label-hidden">
      <div class="health-field__item">
        Tyrannosaurus is a genus of coelurosaurian theropod dinosaur. The species Tyrannosaurus rex (rex meaning
        "king" in Latin), often called T. rex or colloquially T-Rex, is one of the most well-represented of the
        large theropods.
      </div>
    </div>
  </div>
</div>`})))()}var Ce;function we(){return(we=e((()=>{Ce=`<div class="health-loading{{#if active}} health-loading--active{{/if}}{{#if modifier}} {{modifier}}{{/if}}"></div>`})))()}var Te;function Ee(){return(Ee=e((()=>{Te=`<nav class="au-main-nav {{# if modifier }} {{ modifier }}{{/ if }}" aria-label="main">
  <div class="container">
    <div class="row">
      <div class="col-md-12">
        <div id="main-nav-default" class="au-main-nav__content">
          <button aria-controls="main-nav-default" class="au-main-nav__toggle au-main-nav__toggle--open" onclick="return AU.mainNav.Toggle( this )">
            <span class="svg-inline--fa fa-fw">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M16 132h416c8.837 0 16-7.163 16-16V76c0-8.837-7.163-16-16-16H16C7.163 60 0 67.163 0 76v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16z"></path></svg>
            </span>
            Menu
          </button>
          <button class="au-main-nav__toggle au-main-nav__toggle--search au-main-nav__toggle--open">
            <span class="svg-inline--fa fa-fw au-main-nav__toggle--search__closed">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z"></path></svg>
            </span>
            <span class="svg-inline--fa fa-fw au-main-nav__toggle--search__open">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 352 512"><path d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"></path></svg>
            </span>
            Search
          </button>
          <div class="au-main-nav__menu">
            <div class="au-main-nav__menu-inner">
              <div class="au-main-nav__focus-trap-top"></div>
              <button aria-controls="main-nav-default" class="au-main-nav__toggle au-main-nav__toggle--close"
                onclick="return AU.mainNav.Toggle( this )">
                <span class="svg-inline--fa fa-fw">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 352 512"><path d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"></path></svg>
                </span>
                Close
              </button>
              <ul class="au-link-list">
                <li class="active"><a href="#" aria-current="page">Home</a></li>
                <li><a href="#">Dinosaurs</a></li>
                <li><a href="#">Interesting facts</a></li>
                <li><a href="#">Resources</a></li>
              </ul>
              <div class="au-main-nav__focus-trap-bottom"></div>
            </div>
          </div>
          <div class="au-main-nav__overlay" aria-controls="main-nav-default" onclick="return AU.mainNav.Toggle( this )">
          </div>
        </div>
      </div>
    </div>
  </div>
</nav>`})))()}var De;function Oe(){return(Oe=e((()=>{De=`<div class="health-metadata health-metadata--inline au-display-sm--text">
  <div class="health-field health-field--label-hidden">
    <div class="health-field__item">3 April 2019</div>
  </div>
  <div class="health-field health-field--label-hidden">
    <div class="health-field__item">Factsheet</div>
  </div>
</div>`})))()}var ke;function Ae(){return(Ae=e((()=>{ke=`<div class="health-pager">
  <h2 class="sr-only">Pages</h2>
  <ul class="au-link-list au-link-list--inline">
    <li><a href="#">« first</a></li>
    <li><a href="#">‹ previous</a></li>
    <li><a href="#">1</a></li>
    <li><a href="#">2</a></li>
    <li><a href="#">3</a></li>
    <li><a href="#">4</a></li>
    <li class="active">5</li>
    <li><a href="#">6</a></li>
    <li><a href="#">7</a></li>
    <li><a href="#">8</a></li>
    <li><a href="#">9</a></li>
    <li>…</li>
    <li><a href="#">next ›</a></li>
    <li><a href="#">last »</a></li>
  </ul>
</div>`})))()}var je;function Me(){return(Me=e((()=>{je=`<div id="quickexit" class="quick-exit">
  <button tabindex="1" class="quick-exit__action">
    <div class="quick-exit__container container">
      <div class="quick-exit__icon">
        <span class="svg-inline--fa fa-fw fa-left">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path
              d="M497 273L329 441c-15 15-41 4.5-41-17v-96H152c-13.3 0-24-10.7-24-24v-96c0-13.3 10.7-24 24-24h136V88c0-21.4 25.9-32 41-17l168 168c9.3 9.4 9.3 24.6 0 34zM192 436v-40c0-6.6-5.4-12-12-12H96c-17.7 0-32-14.3-32-32V160c0-17.7 14.3-32 32-32h84c6.6 0 12-5.4 12-12V76c0-6.6-5.4-12-12-12H96c-53 0-96 43-96 96v192c0 53 43 96 96 96h84c6.6 0 12-5.4 12-12z"
            ></path>
          </svg>
        </span>
      </div>
      <div class="quick-exit__text">
        <div class="quick-exit__title">Quick exit</div>
        <div class="quick-exit__subline">Click anywhere in this banner
          <span class="mobile-hidden">or press
            <span class="quick-exit__subline-key">esc<span
                class="sr-only"
              >ape</span></span></span>
          to exit.
          <a href="https://www.health.gov.au" class="quick-exit__link">What is
            this?</a>
        </div>
      </div>
    </div>
  </button>
</div>`})))()}var Ne;function Pe(){return(Pe=e((()=>{Ne=`<div class="au-form__item">
  <label for="is-this-feedback-for">
    {{radios.label}}
    {{> @label-mandatory }}
  </label>
  <div id="is-this-feedback-for" class="form-radios">
    <div class="au-form__item-type--radio">
      <div class="au-control-input">
        <input required="required" type="radio" id="is-this-feedback-for-1"
               name="submitted[is_this_feedback_for]"
               value="The whole website"
               class="au-control-input__input{{#if error}} error{{/if}}"/>
        <label class="au-control-input__text" for="is-this-feedback-for-1">
          The whole website
        </label>
      </div>
    </div>
    <div class="au-form__item-type--radio">
      <div class="au-control-input">
        <input required="required" type="radio" id="is-this-feedback-for-2"
               name="submitted[is_this_feedback_for]"
               value="The page you were just on"
               class="au-control-input__input{{#if error}} error{{/if}}"/>
        <label class="au-control-input__text" for="is-this-feedback-for-2">
          The page you were just on
        </label>
      </div>
    </div>
  </div>
</div>`})))()}var Fe;function Ie(){return(Ie=e((()=>{Fe=`<ul class="list--remove text--minor standard-gap">
  <li>
    Anderson, J. F.; Hall-Martin, A. J.; Russell, D. (1985). "Long bone circumference and weight in mammals, birds and
    dinosaurs". Journal of Zoology. 207 (1): 53–61
  </li>
  <li>
    Henderson, D. M. (1999-01-01). "Estimating the masses and centers of mass of extinct animals by 3-D mathematical
    slicing". Paleobiology. 25 (1): 88–106.
  </li>
  <li>
    Carr, T. D.; Williamson, T. E. (2004). "Diversity of late Maastrichtian Tyrannosauridae (Dinosauria: Theropoda) from
    western North America". Zoological Journal of the Linnean Society. 142 (4): 479–523
  </li>
</ul>`})))()}var Le;function Re(){return(Re=e((()=>{Le=`<div class="health-release-status au-body au-body--dark">
  <div class="container">
    <div class="row">
      <div class="col-xs-12">
        <span class="health-release-status__icon{{#if modifier}} health-release-status__icon--{{modifier}}{{/if}}">
          {{status}}
        </span>
        <div class="health-release-status--desktop">
          Welcome to our new website. <a href="#">Learn more about it</a>. This
          is still a work in progress, so please <a href="#">let us know what you
          think</a>.
        </div>
        <div class="health-release-status--mobile">
          Welcome to Health’s new website. <a href="#">Learn more about it</a>.
        </div>
      </div>
    </div>
  </div>
</div>`})))()}var ze;function Be(){return(Be=e((()=>{ze=`<div class="health-search-result">
  <a href="#" class="health-search-result__link">
    <h2 class="au-display-md health-search-result__link-title">
      Tyrannosaurus Rex
    </h2>
  </a>
  <nav class="au-breadcrumbs au-breadcrumbs--flush rs_skip" aria-label="Breadcrumb">
    <ol class="health-search-result__link-path au-link-list au-link-list--inline">
      <li><a href="#">Dinosaurs</a></li>
      <li><a href="#">Theropods</a></li>
    </ol>
  </nav>
  <p class="health-search-result__summary">
    <span class="health-search-result__summary-date">
      16 July 2019
    </span>
    -
    Tyrannosaurus is a genus of coelurosaurian theropod dinosaur. The species Tyrannosaurus rex (rex meaning "king" in
    Latin), often called T. rex or colloquially T-Rex, is one of the most well-represented of the large theropods.
  </p>
  <div class="health-metadata health-metadata--inline text--minor">
    Tags:
    <ul class="au-tags au-tags--inline text--minor">
      <li><a href="#">Dinosaurs</a></li>
      <li><a href="#">Theropods</a></li>
    </ul>
    <br />
    Audience: General public
  </div>
</div>`})))()}var Ve;function He(){return(He=e((()=>{Ve=`<div class="health-search{{#if global}} health-search--global{{/if}}">
  <form class="au-form">
    <div class="health-search__form__input-wrapper">
      <div class="au-form__item">
        <label class="au-sronly" for="search-field">Search</label>
        <input placeholder="{{placeholder}}"
               class="health-search__form__input au-text-input au-text-input au-text-input--block ui-autocomplete-input"
               size="30" type="text" id="{{id}}" name="funnelback_search_field" value=""
               maxlength="128" autocomplete="off">
      </div>
      {{> @loading loading=searchLoading.loading modifier=searchLoading.modifier link=searchLoading.link }}
    </div>
    <input class="health-search__form__submit au-btn au-btn" type="submit" name="submit" value="Search">
  </form>
</div>

<script language="JavaScript">
  $(document).ready(function () {
    health.searchAutocomplete('#{{id}}', dinosaurData);
  });
<\/script>`})))()}var Ue;function We(){return(We=e((()=>{Ue=`<div class="au-form__item">
  <label for="favourite">
    {{label}}
    {{> @label-mandatory }}
  </label>
  <select class="au-select{{#if error}} error{{/if}}" id="favourite">
    <option>Dinosaurs</option>
    <option>Birds</option>
    <option>Mammals</option>
  </select>
</div>
`})))()}var Ge;function Ke(){return(Ke=e((()=>{Ge=`<div class="health-separator"></div>`})))()}var qe;function Je(){return(Je=e((()=>{qe=`<aside class="au-side-nav" aria-label="side navigation">
  <div id="nav-default" class="au-side-nav__content">
    <h2 class="au-sidenav__title"><a href="#">Animals</a></h2>
    <nav>
      <ul class="au-link-list">
        <li><a href="#">Mammals</a></li>
        <li class="collapsed"><a href="#">Reptiles</a></li>
        <li class="collapsed"><a href="#">Insects</a></li>
        <li class="expanded active-trail"><a href="#">Dinosaurs</a>
          <ul class="au-link-list">
            <li><a href="#">Ornithischia</a></li>
            <li><a href="#">Sauropodomorpha </a></li>
            <li class="expanded active-trail"><a href="#">Theropods</a>
              <ul class="au-link-list">
                <li><a href="#" class="active">Tyrannosaurus</a></li>
                <li><a href="#">Massospondylus</a></li>
                <li><a href="#">Baryonyx</a></li>
              </ul>
            </li>
          </ul>
        </li>
        <li><a href="#">Birds</a></li>
      </ul>
    </nav>
  </div>
</aside>`})))()}var Ye;function Xe(){return(Xe=e((()=>{Ye=`<nav class="au-skip-link" aria-label="skip links navigation">
  <a class="au-skip-link__link" href="#content">Skip to main content</a>
  <a class="au-skip-link__link" href="#nav">Skip to main navigation</a>
</nav>`})))()}var Ze;function Qe(){return(Qe=e((()=>{Ze=`<div class="container standard-gap print--hide">
  <div class="row">
    <p class="col-xs-12">
      <a class="link-help-improve" href="#" rel="nofollow" aria-controls="block-webform-client-block-1291" aria-expanded="false">
        Is there anything wrong with this page?
      </a>
    </p>
  </div>
</div>`})))()}var $e;function et(){return(et=e((()=>{$e=` <!--
   Output inline style for image for more granular control
   Preferably add to CSS but this depends on the implementation
-->
<style>
  .health-sub-header--campaign {
    background-image: url('{{ image }}') !important; // reqd to override .au-body--dark bg
  }
</style>

<div class="health-sub-header health-sub-header--campaign au-body au-body--dark">
  <div class="container">
    <div class="row">
      <div class="health-sub-header__content{{ color }} col-sm-7">
        <h1>{{ title }}</h1>
        <p class="au-introduction">
          {{ summary }}
        </p>
        <p>
          <a class="au-btn au-btn--dark au-btn--large" href="#">
            {{ callout }}
          </a>
        </p>
      </div>
    </div>
  </div>
</div>`})))()}var tt;function nt(){return(nt=e((()=>{tt=`
<div class="health-sub-header health-sub-header--dark">
  <div class="container">
    <div class="row">
      <div class="col-xs-12 col-md-8">
        {{> @breadcrumb }}
        <div class="health-sub-header__section-title">
          <a class="au-direction-link au-direction-link--left" href="/about-us">About us</a>
        </div>
        <h1>{{ title }}</h1>
        <p class="au-introduction">
          {{ summary }}
        </p>
      </div>
      <div class="col-xs-12 col-md-4">
        {{> @toolbar }}
      </div>
    </div>
  </div>
</div>

<style>.health-sub-header.health-sub-header--dark .health-toolbar .au-btn.au-btn--tertiary{color: #FFF;}</style>`})))()}var rt;function it(){return(it=e((()=>{rt=`<div class="health-sub-nav text--align-right">
  <h3 class="au-sronly">Sub menu</h3>
  <ul class="au-link-list au-link-list--inline">
    <li><a href="#">Link 1</a></li>
    <li><a href="#">Link 2</a></li>
    <li><a href="#">Link 3</a></li>
  </ul>
</div>`})))()}var at;function ot(){return(ot=e((()=>{at=`<div class="health-table__responsive">
  <table class="health-table{{#if modifier}}{{modifier}}{{/if}}">
    <caption><p class="au-display-sm">Comparison of dinosaur sizes</p></caption>
    <tbody>
    <tr>
      <th>Dinosaur</th>
      <th>Weight</th>
      <th>Length</th>
    </tr>
    <tr>
      <td>Spinosaurus
        <sup class="health-footnotes__links">
          [<span class="health-footnotes__link" title="Sizes are given with a range, where possible, of estimates that have not been contradicted by more recent studies">1</span>]
        </sup>
      </td>
      <td>21 tonnes</td>
      <td>18 meters</td>
    </tr>
    <tr>
      <td>Tyrannosaurus rex</td>
      <td>18 tonnes</td>
      <td>13 meters</td>
    </tr>
    <tr>
      <td>Carcharodontosaurus</td>
      <td>15 tonnes</td>
      <td>14 meters</td>
    </tr>
    <tr>
      <td>Giganotosaurus</td>
      <td>14 tonnes</td>
      <td>14 meters</td>
    </tr>
    <tr>
      <td>Acrocanthosaurus
        <sup class="health-footnotes__links">
          [<span class="health-footnotes__link" title="Sauropodomorph size is difficult to estimate given their usually fragmentary state of preservation">2</span>]
        </sup>
      </td>
      <td>7 tonnes</td>
      <td>11 meters</td>
    </tr>
    </tbody>
    <tfoot>
    <tr>
      <td colspan="3">
        <ul class="health-footnotes list--remove text--minor">
          <li class="row">
            <span class="col-xs-1">1</span>
            <span class="col-xs-11">One study of Tyrannosaurus specimens with tooth marks in the bones attributable to the same genus was presented as evidence of cannibalism.</span>
          </li>
          <li class="row">
            <span class="col-xs-1">2</span>
            <span class="col-xs-11">Evidence of intraspecific attack were found by Joseph Peterson and his colleagues in the juvenile Tyrannosaurus nicknamed Jane</span>
          </li>
        </ul>
      </td>
    </tr>
    </tfoot>
  </table>
</div>`})))()}var st;function ct(){return(ct=e((()=>{st=`<div class="au-form__item">
  <label for="email">
    {{label}}
    {{> @label-mandatory }}
  </label>
  <div class="au-form__item-description">
    Please do not include any personal or financial information
  </div>
  <textarea class="au-text-input au-text-input--block{{#if error}} error{{/if}}" id="description" name="description" maxlength="1200"></textarea>
</div>

<script language="JavaScript">
  $(document).ready(function () {
    health.fieldLengthCounter('#description');
  });
<\/script>
`})))()}var lt;function ut(){return(ut=e((()=>{lt=`<div class="au-form__item">
  <label for="email">
    {{label}}
    {{> @label-mandatory }}
  </label>
  <div class="au-form__item-description">
    Health will not share this email. It will only be used to contact you regarding your feedback.
  </div>
  <input class="au-text-input au-text-input--block{{#if error}} error{{/if}}" type="email" id="email" name="email" maxlength="50">
</div>

<script language="JavaScript">
  $(document).ready(function () {
    health.fieldLengthCounter('#email');
  });
<\/script>
`})))()}var dt;function ft(){return(ft=e((()=>{dt=`<div class="health-toolbar">
  <ul class="health-toolbar__items au-link-list au-link-list--inline">
    <li>
      <button id="health-toolbar__listen" href="#" class="au-btn au-btn--tertiary">
        <span class="svg-inline--fa fa-fw fa-left">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
            <path
              d="M215.03 71.05L126.06 160H24c-13.26 0-24 10.74-24 24v144c0 13.25 10.74 24 24 24h102.06l88.97 88.95c15.03 15.03 40.97 4.47 40.97-16.97V88.02c0-21.46-25.96-31.98-40.97-16.97zm233.32-51.08c-11.17-7.33-26.18-4.24-33.51 6.95-7.34 11.17-4.22 26.18 6.95 33.51 66.27 43.49 105.82 116.6 105.82 195.58 0 78.98-39.55 152.09-105.82 195.58-11.17 7.32-14.29 22.34-6.95 33.5 7.04 10.71 21.93 14.56 33.51 6.95C528.27 439.58 576 351.33 576 256S528.27 72.43 448.35 19.97zM480 256c0-63.53-32.06-121.94-85.77-156.24-11.19-7.14-26.03-3.82-33.12 7.46s-3.78 26.21 7.41 33.36C408.27 165.97 432 209.11 432 256s-23.73 90.03-63.48 115.42c-11.19 7.14-14.5 22.07-7.41 33.36 6.51 10.36 21.12 15.14 33.12 7.46C447.94 377.94 480 319.54 480 256zm-141.77-76.87c-11.58-6.33-26.19-2.16-32.61 9.45-6.39 11.61-2.16 26.2 9.45 32.61C327.98 228.28 336 241.63 336 256c0 14.38-8.02 27.72-20.92 34.81-11.61 6.41-15.84 21-9.45 32.61 6.43 11.66 21.05 15.8 32.61 9.45 28.23-15.55 45.77-45 45.77-76.88s-17.54-61.32-45.78-76.86z">
            </path>
          </svg>
        </span>Listen
      </button>
    </li>
    <li>
      <button id="health-toolbar__print" class="au-btn au-btn--tertiary">
        <span class="svg-inline--fa fa-fw fa-left">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
            <path
              d="M448 192V77.25c0-8.49-3.37-16.62-9.37-22.63L393.37 9.37c-6-6-14.14-9.37-22.63-9.37H96C78.33 0 64 14.33 64 32v160c-35.35 0-64 28.65-64 64v112c0 8.84 7.16 16 16 16h48v96c0 17.67 14.33 32 32 32h320c17.67 0 32-14.33 32-32v-96h48c8.84 0 16-7.16 16-16V256c0-35.35-28.65-64-64-64zm-64 256H128v-96h256v96zm0-224H128V64h192v48c0 8.84 7.16 16 16 16h48v96zm48 72c-13.25 0-24-10.75-24-24 0-13.26 10.75-24 24-24s24 10.74 24 24c0 13.25-10.75 24-24 24z">
            </path>
          </svg>
        </span>Print
      </button>
    </li>
    <li>
      <button id="health-toolbar__share" class="au-btn au-btn--tertiary">
        <span class="svg-inline--fa fa-fw fa-left">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
            <path
              d="M352 320c-22.608 0-43.387 7.819-59.79 20.895l-102.486-64.054a96.551 96.551 0 0 0 0-41.683l102.486-64.054C308.613 184.181 329.392 192 352 192c53.019 0 96-42.981 96-96S405.019 0 352 0s-96 42.981-96 96c0 7.158.79 14.13 2.276 20.841L155.79 180.895C139.387 167.819 118.608 160 96 160c-53.019 0-96 42.981-96 96s42.981 96 96 96c22.608 0 43.387-7.819 59.79-20.895l102.486 64.054A96.301 96.301 0 0 0 256 416c0 53.019 42.981 96 96 96s96-42.981 96-96-42.981-96-96-96z">
            </path>
          </svg>
        </span>Share
      </button>
      <div id="health-share-menu">
        <ul class="au-link-list">
          <li>
            <span class="svg-inline--fa fa-fw"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                <path
                  d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z">
                </path>
              </svg></span>
            <a href="#">X (Twitter)</a>
          </li>
          <li>
            <span class="svg-inline--fa fa-fw"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                <path
                  d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z">
                </path>
              </svg></span>
            <a href="#">Facebook</a>
          </li>
          <li>
            <span class="svg-inline--fa fa-fw"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                <path
                  d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z">
                </path>
              </svg></span>
            <a href="#">Email</a>
          </li>
        </ul>
      </div>
    </li>
  </ul>
</div>

<div id="health-tooltip" class="health-tooltip">
    <div class="health-tooltip__content"></div>
</div>

<script language="JavaScript">
  (function ($) {
    $(document).ready(function() {
      var element = document.getElementById("health-toolbar__share");
      health.tooltip(element, {
        html: document.getElementById("health-share-menu").outerHTML,
        triggerOn: 'click'
      });
    });
  })(jQuery);
<\/script>
`})))()}var pt;function mt(){return(mt=e((()=>{pt=`<div class="health-video">
  <div class="health-video__preview">
    {{> @image image }}
    <div class="health-video__preview__length health-video__preview__length--small">
      <span class="svg-inline--fa">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm0 448c-110.5 0-200-89.5-200-200S145.5 56 256 56s200 89.5 200 200-89.5 200-200 200zm61.8-104.4l-84.9-61.7c-3.1-2.3-4.9-5.9-4.9-9.7V116c0-6.6 5.4-12 12-12h32c6.6 0 12 5.4 12 12v141.7l66.8 48.6c5.4 3.9 6.5 11.4 2.6 16.8L334.6 349c-3.9 5.3-11.4 6.5-16.8 2.6z"/></svg>
      </span>
      3:35
    </div>
  </div>
</div>`})))()}var ht;function gt(){return(gt=e((()=>{ht=`<div class="health-video">
  <div class="health-video__preview">
    <a class="health-video__preview__link" href="" data-youtubeid="soDUaoPKcjY">
      <div class="au-responsive-media-img">
        <img src="{{ path "https://picsum.photos/id/867/1600/900" }}">
      </div>
      <div class="health-video__preview__play-button">
        <span class="svg-inline--fa">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path
            d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"/></svg>
        </span>
      </div>
    </a>
    <div class="au-video__preview__length health-video__preview__length">
      <span class="svg-inline--fa">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm0 448c-110.5 0-200-89.5-200-200S145.5 56 256 56s200 89.5 200 200-89.5 200-200 200zm61.8-104.4l-84.9-61.7c-3.1-2.3-4.9-5.9-4.9-9.7V116c0-6.6 5.4-12 12-12h32c6.6 0 12 5.4 12 12v141.7l66.8 48.6c5.4 3.9 6.5 11.4 2.6 16.8L334.6 349c-3.9 5.3-11.4 6.5-16.8 2.6z"/></svg>
      </span>
      3:35
    </div>
  </div>
</div>

<section class="health-video__transcript au-accordion">
    <button class="au-accordion__title js-au-accordion au-accordion--closed"
            aria-controls="accordion-default"
            aria-expanded="false"
            onclick="return AU.accordion.Toggle( this )">
        {{ accordion.title }}
    </button>

    <div class="au-accordion__body au-accordion--closed" id="accordion-default">
        <div class="au-accordion__body-wrapper">
          {{{ accordion.content }}}
        </div>
    </div>
</section>`})))()}var _t;function vt(){return(vt=e((()=>{r(),a(),s(),l(),d(),p(),h(),_(),y(),x(),C(),T(),D(),k(),j(),N(),F(),L(),z(),V(),U(),G(),te(),q(),Y(),Z(),re(),ae(),se(),le(),de(),pe(),he(),_e(),$(),be(),Se(),we(),Ee(),Oe(),Ae(),Me(),Pe(),Ie(),Re(),Be(),He(),We(),Ke(),Je(),Xe(),Qe(),et(),nt(),it(),ot(),ct(),ut(),ft(),mt(),gt(),_t={"@accordion-group":n,"@back-to-top":i,"@band--cards-call-to-action":o,"@band--cards-image":c,"@band--cards-resources":u,"@band--featured":f,"@band--hotline":m,"@band--statistics":g,"@band--video-listing":v,"@book-nav":b,"@breadcrumb":S,"@button":E,"@button--sticky":w,"@callout":O,"@card":M,"@card--horizontal":M,"@card--without-image":P,"@checkboxes":I,"@facet":B,"@field--inline":H,"@figure":W,"@file":ne,"@filter":K,"@footer":J,"@footnotes":X,"@header":ie,"@header--simple":Q,"@image":oe,"@inline-reference":ue,"@inline-reference--contact":ce,"@inline-reference--video":fe,"@inpage-nav":me,"@label-mandatory":ge,"@link--call-to-action-list":A,"@listing":ye,"@listing-publication":ve,"@listing-video":xe,"@lists--definition-list":R,"@loading":Ce,"@main-nav":Te,"@metadata":De,"@pager":ke,"@quick-exit":je,"@radios":Ne,"@references":Fe,"@release-status":Le,"@search":Ve,"@search-result":ze,"@select":Ue,"@separator":Ge,"@side-nav":qe,"@skip":Ye,"@something-wrong":Ze,"@sub-header":tt,"@sub-header--campaign":$e,"@sub-nav":rt,"@table":at,"@text--counter":lt,"@text-area--counter":st,"@toolbar":dt,"@video":ht,"@video--preview":pt}})))()}function yt(ee,e={}){let t=bt.default.create();return t.registerPartial({..._t,...e}),t.registerHelper(`path`,function(ee){return t.compile(ee)(this)}),t.compile(ee)}var bt;function xt(){return(xt=e((()=>{bt=ee(t()),vt()})))()}export{_e as $,f as $t,ze as A,L as At,ke as B,D as Bt,Ke as C,H as Ct,He as D,z as Dt,Ue as E,V as Et,Pe as F,j as Ft,we as G,b as Gt,De as H,T as Ht,Ne as I,A as It,Se as J,y as Jt,Ce as K,x as Kt,Me as L,O as Lt,Le as M,F as Mt,Ie as N,M as Nt,Ve as O,R as Ot,Fe as P,N as Pt,$ as Q,h as Qt,je as R,k as Rt,qe as S,G as St,We as T,B as Tt,Ee as U,S as Ut,Oe as V,w as Vt,Te as W,C as Wt,ye as X,_ as Xt,be as Y,g as Yt,ve as Z,m as Zt,nt as _,J as _t,mt as a,o as an,de as at,$e as b,q as bt,dt as c,a as cn,ce as ct,ct as d,ie as dt,p as en,ge as et,st as f,ae as ft,rt as g,Z as gt,it as h,X as ht,ht as i,l as in,fe as it,Re as j,P as jt,Be as k,I as kt,ut as l,n as ln,oe as lt,at as m,re as mt,xt as n,d as nn,me as nt,pt as o,s as on,ue as ot,ot as p,Q as pt,xe as q,v as qt,gt as r,c as rn,pe as rt,ft as s,i as sn,le as st,yt as t,u as tn,he as tt,lt as u,r as un,se as ut,tt as v,Y as vt,Ge as w,U as wt,Je as x,W as xt,et as y,K as yt,Ae as z,E as zt};