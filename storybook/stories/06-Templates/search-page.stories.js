import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import searchPageTemplate from "../../../source/templates/06-Templates/search-page/search-page.hbs?raw";
import { Default as Header } from "../03-Components/header.stories";
import { Default as SubHeader } from "../03-Components/sub-header.stories";

export default {
  title: "Templates/Search Page",
  parameters: {
    layout: "fullscreen",
  },
  decorators: [fullPageDecorator],
  render: (args) => {
    const template = compileTemplate(searchPageTemplate);
    return template(args);
  },
};

export const Default = {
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
};
