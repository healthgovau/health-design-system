import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import searchTemplate from "../../../source/templates/03-Components/search/search.hbs?raw";

export default {
  title: "Components/Search",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(searchTemplate);
    return template(args);
  },
};

export const Default = {
  args: {
    placeholder: "Search this website",
    id: "search-field",
    global: true,
    searchLoading: {
      loading: {
        active: true,
      },
      modifier: "health-loading--small health-loading--search",
      link: true,
    },
  },
};
