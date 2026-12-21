/**
 * Contains shared Handlebars partials for the project.
 *
 * These partials provide a mapping between partial names and their corresponding Handlebars templates.
 */
import accordionGroupTemplate from "../source/templates/03-Components/accordion-group/accordion-group.hbs?raw";
import backToTopTemplate from "../source/templates/03-Components/back-to-top/back-to-top.hbs?raw";
import bandCardsCallToActionTemplate from "../source/templates/04-Layouts/band/band--cards-call-to-action.hbs?raw";
import bandCardsImageTemplate from "../source/templates/04-Layouts/band/band--cards-image.hbs?raw";
import bandCardsResourcesTemplate from "../source/templates/04-Layouts/band/band--cards-resources.hbs?raw";
import bandFeaturedTemplate from "../source/templates/04-Layouts/band/band--featured.hbs?raw";
import bandHotlineTemplate from "../source/templates/04-Layouts/band/band--hotline.hbs?raw";
import bandStatisticsTemplate from "../source/templates/04-Layouts/band/band--statistics.hbs?raw";
import bandVideoListingTemplate from "../source/templates/04-Layouts/band/band--video-listing.hbs?raw";
import bookNavTemplate from "../source/templates/05-Navigation/book-nav/book-nav.hbs?raw";
import breadcrumbTemplate from "../source/templates/05-Navigation/breadcrumb/breadcrumb.hbs?raw";
import buttonStickyTemplate from "../source/templates/03-Components/form-controls/button/button--sticky.hbs?raw";
import buttonTemplate from "../source/templates/03-Components/form-controls/button/button.hbs?raw";
import calloutTemplate from "../source/templates/03-Components/callout/callout.hbs?raw";
import callToActionListTemplate from "../source/templates/03-Components/link/link--call-to-action-list.hbs?raw";
import cardTemplate from "../source/templates/03-Components/card/card.hbs?raw";
import cardWithoutImageTemplate from "../source/templates/03-Components/card/card--no-image.hbs?raw";
import checkboxesTemplate from "../source/templates/03-Components/form-controls/checkboxes/checkboxes.hbs?raw";
import definitionListTemplate from "../source/templates/03-Components/lists/lists--definition-list.hbs?raw";
import facetTemplate from "../source/templates/03-Components/facet/facet.hbs?raw";
import fieldTemplate from "../source/templates/03-Components/metadata/field/field.hbs?raw";
import figureTemplate from "../source/templates/03-Components/figure/figure.hbs?raw";
import fileTemplate from "../source/templates/03-Components/file/file.hbs?raw";
import filterTemplate from "../source/templates/03-Components/filter/filter.hbs?raw";
import footerTemplate from "../source/templates/03-Components/page-regions/footer/footer.hbs?raw";
import footnotesTemplate from "../source/templates/03-Components/supplementary-content/footnotes/footnotes.hbs?raw";
import headerSimpleTemplate from "../source/templates/03-Components/page-regions/header/02-header--simple.hbs?raw";
import headerTemplate from "../source/templates/03-Components/page-regions/header/header.hbs?raw";
import imageTemplate from "../source/templates/03-Components/image/image.hbs?raw";
import inlineReferenceContactTemplate from "../source/templates/03-Components/references/inline-reference/inline-reference--contact.hbs?raw";
import inlineReferenceTemplate from "../source/templates/03-Components/references/inline-reference/inline-reference.hbs?raw";
import inlineReferenceVideoTemplate from "../source/templates/03-Components/references/inline-reference/inline-reference--video.hbs?raw";
import inpageNavTemplate from "../source/templates/05-Navigation/inpage-nav/inpage-nav.hbs?raw";
import labelMandatoryTemplate from "../source/templates/03-Components/form-controls/label-mandatory/label-mandatory.hbs?raw";
import listingPublicationTemplate from "../source/templates/03-Components/listing/_listing-publication.hbs?raw";
import listingTemplate from "../source/templates/03-Components/listing/listing.hbs?raw";
import listingVideoTemplate from "../source/templates/03-Components/listing/_listing-video.hbs?raw";
import loadingTemplate from "../source/templates/03-Components/_loading/loading.hbs?raw";
import mainNavTemplate from "../source/templates/05-Navigation/main-nav/main-nav.hbs?raw";
import metadataTemplate from "../source/templates/03-Components/supplementary-content/metadata/metadata.hbs?raw";
import pagerTemplate from "../source/templates/05-Navigation/pager/pager.hbs?raw";
import quickExitTemplate from "../source/templates/03-Components/quick-exit/quick-exit.hbs?raw";
import radiosTemplate from "../source/templates/03-Components/form-controls/radios/radios.hbs?raw";
import referencesTemplate from "../source/templates/03-Components/references/reference/references.hbs?raw";
import releaseStatusTemplate from "../source/templates/03-Components/release-status/release-status.hbs?raw";
import searchResultTemplate from "../source/templates/03-Components/search-result/search-result.hbs?raw";
import searchTemplate from "../source/templates/03-Components/search/search.hbs?raw";
import selectTemplate from "../source/templates/03-Components/form-controls/select/select.hbs?raw";
import separatorTemplate from "../source/templates/03-Components/separator/separator.hbs?raw";
import sideNavTemplate from "../source/templates/05-Navigation/side-nav/side-nav.hbs?raw";
import skipTemplate from "../source/templates/06-Templates/extra/_skip.hbs?raw";
import somethingWrongTemplate from "../source/templates/06-Templates/extra/_something-wrong.hbs?raw";
import subHeaderCampaignTemplate from "../source/templates/03-Components/page-regions/sub-header/sub-header--campaign.hbs?raw";
import subHeaderTemplate from "../source/templates/03-Components/page-regions/sub-header/sub-header.hbs?raw";
import subNavTemplate from "../source/templates/03-Components/page-regions/_sub-nav/sub-nav.hbs?raw";
import tableTemplate from "../source/templates/03-Components/table/table.hbs?raw";
import textAreaCounterTemplate from "../source/templates/03-Components/form-controls/text-area/text-area--counter.hbs?raw";
import textCounterTemplate from "../source/templates/03-Components/form-controls/text/text--counter.hbs?raw";
import toolbarTemplate from "../source/templates/03-Components/toolbar/toolbar.hbs?raw";
import videoPreviewTemplate from "../source/templates/03-Components/video/video--preview.hbs?raw";
import videoTemplate from "../source/templates/03-Components/video/video.hbs?raw";

const sharedPartials = {
  "@accordion-group": accordionGroupTemplate,
  "@back-to-top": backToTopTemplate,
  "@band--cards-call-to-action": bandCardsCallToActionTemplate,
  "@band--cards-image": bandCardsImageTemplate,
  "@band--cards-resources": bandCardsResourcesTemplate,
  "@band--featured": bandFeaturedTemplate,
  "@band--hotline": bandHotlineTemplate,
  "@band--statistics": bandStatisticsTemplate,
  "@band--video-listing": bandVideoListingTemplate,
  "@book-nav": bookNavTemplate,
  "@breadcrumb": breadcrumbTemplate,
  "@button": buttonTemplate,
  "@button--sticky": buttonStickyTemplate,
  "@callout": calloutTemplate,
  "@card": cardTemplate,
  "@card--horizontal": cardTemplate,
  "@card--without-image": cardWithoutImageTemplate,
  "@checkboxes": checkboxesTemplate,
  "@facet": facetTemplate,
  "@field--inline": fieldTemplate,
  "@figure": figureTemplate,
  "@file": fileTemplate,
  "@filter": filterTemplate,
  "@footer": footerTemplate,
  "@footnotes": footnotesTemplate,
  "@header": headerTemplate,
  "@header--simple": headerSimpleTemplate,
  "@image": imageTemplate,
  "@inline-reference": inlineReferenceTemplate,
  "@inline-reference--contact": inlineReferenceContactTemplate,
  "@inline-reference--video": inlineReferenceVideoTemplate,
  "@inpage-nav": inpageNavTemplate,
  "@label-mandatory": labelMandatoryTemplate,
  "@link--call-to-action-list": callToActionListTemplate,
  "@listing": listingTemplate,
  "@listing-publication": listingPublicationTemplate,
  "@listing-video": listingVideoTemplate,
  "@lists--definition-list": definitionListTemplate,
  "@loading": loadingTemplate,
  "@main-nav": mainNavTemplate,
  "@metadata": metadataTemplate,
  "@pager": pagerTemplate,
  "@quick-exit": quickExitTemplate,
  "@radios": radiosTemplate,
  "@references": referencesTemplate,
  "@release-status": releaseStatusTemplate,
  "@search": searchTemplate,
  "@search-result": searchResultTemplate,
  "@select": selectTemplate,
  "@separator": separatorTemplate,
  "@side-nav": sideNavTemplate,
  "@skip": skipTemplate,
  "@something-wrong": somethingWrongTemplate,
  "@sub-header": subHeaderTemplate,
  "@sub-header--campaign": subHeaderCampaignTemplate,
  "@sub-nav": subNavTemplate,
  "@table": tableTemplate,
  "@text--counter": textCounterTemplate,
  "@text-area--counter": textAreaCounterTemplate,
  "@toolbar": toolbarTemplate,
  "@video": videoTemplate,
  "@video--preview": videoPreviewTemplate,
};

export default sharedPartials;
