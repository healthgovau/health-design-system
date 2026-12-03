import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import toolbarTemplate from "../../../source/templates/03-Components/toolbar/toolbar.hbs?raw";

export default {
  title: "Components/Toolbar",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(toolbarTemplate);
    return template(args);
  },
};

export const Default = { args: {} };
