import { compileTemplate } from "../../handlebars";
import decorators from "../../decorators";
import searchResultTemplate from "../../../source/templates/03-Components/search-result/search-result.hbs?raw";

export default {
  title: "Components/Search result",
  decorators,
  render: (args) => {
    const template = compileTemplate(searchResultTemplate);
    return template(args);
  },
};

export const Default = { args: {} };
