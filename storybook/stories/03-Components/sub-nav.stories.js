import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import subNavTemplate from "../../../source/templates/03-Components/page-regions/_sub-nav/sub-nav.hbs?raw";

export default {
  title: "Components/Navigation/Sub navigation",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(subNavTemplate);
    return template(args);
  },
};

export const Default = { args: {} };
