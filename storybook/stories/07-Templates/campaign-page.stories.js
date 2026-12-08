import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import campaignPageTemplate from "../../../source/templates/07-Templates/campaign-page/campaign-page.hbs?raw";
import { Simple as Header } from "../03-Components/header.stories";
import { Campaign as SubHeader } from "../03-Components/sub-header.stories";
import {
  Featured as BandFeatured,
  Hotline as BandHotline,
  VideoListing as BandVideoListing,
} from "../04-Layouts/band.stories";

export default {
  title: "Templates/Campaign Page",
  decorators: [fullPageDecorator],
  render: (args) => {
    const template = compileTemplate(campaignPageTemplate);
    return template(args);
  },
};

export const Default = {
  args: {
    backToTop: {
      isVisible: false,
    },
    bandFeatured: {
      ...BandFeatured.args,
    },
    bandHotline: {
      ...BandHotline.args,
    },
    bandVideoListing: {
      ...BandVideoListing.args,
    },
    header: {
      ...Header.args,
    },
    subheader: {
      ...SubHeader.args,
    },
  },
};
