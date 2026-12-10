import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import landingPageTemplate from "../../../source/templates/06-Templates/landing-page/landing-page.hbs?raw";
import { Default as AccordionGroup } from "../03-Components/accordion-group.stories";
import {
  CardsCallToAction as BandCardsCallToAction,
  CardsImage as BandCardsImage,
  CardsResources as BandCardsResources,
  Featured as BandFeatured,
  Hotline as BandHotline,
  Statistics as BandStatistics,
  VideoListing as BandVideoListing,
} from "../04-Layouts/band.stories";
import { Default as Header } from "../03-Components/header.stories";
import { Default as SubHeader } from "../03-Components/sub-header.stories";

export default {
  decorators: [fullPageDecorator],
  title: "Templates/Landing Page",
  render: (args) => {
    const template = compileTemplate(landingPageTemplate);
    return template(args);
  },
};

export const Default = {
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
};
