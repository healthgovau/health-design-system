import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import breadcrumbTemplate from "../../../source/templates/05-Navigation/breadcrumb/breadcrumb.hbs?raw";

export default {
  title: "Components/Navigation/Breadcrumb",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(breadcrumbTemplate);
    return template(args);
  },
};

export const Default = { args: {} };
