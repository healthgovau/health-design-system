import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import pagerTemplate from "../../../source/templates/06-Navigation/pager/pager.hbs?raw";

export default {
  title: "Components/Navigation/Pager",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(pagerTemplate);
    return template(args);
  },
};

export const Default = { args: {} };
