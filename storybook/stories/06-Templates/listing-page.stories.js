import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import listingPageTemplate from "../../../source/templates/06-Templates/listing-page/listing-page.hbs?raw";
import { Simple as Header } from "../03-Components/header.stories";
import { Default as Listing } from "../03-Components/listing.stories";
import { Default as SubHeader } from "../03-Components/sub-header.stories";

export default {
  title: "Templates/Listing Page",
  decorators: [fullPageDecorator],
  render: (args) => {
    const template = compileTemplate(listingPageTemplate);
    return template(args);
  },
};

export const Default = {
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
};
