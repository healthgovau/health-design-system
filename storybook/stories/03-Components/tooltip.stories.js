import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import tooltipTemplate from "../../../source/templates/03-Components/tooltip/tooltip.hbs?raw";
import tooltipWithArrowTemplate from "../../../source/templates/03-Components/tooltip/tooltip--with-arrow.hbs?raw";
import tooltipWithCloseButtonTemplate from "../../../source/templates/03-Components/tooltip/tooltip--with-close-button.hbs?raw";

export default {
  title: "Components/Tooltip",
  decorators: [componentDecorator],
  args: {},
};

export const Default = {
  render: (args) => {
    const template = compileTemplate(tooltipTemplate);
    return template(args);
  },
};

export const WithArrow = {
  render: (args) => {
    const template = compileTemplate(tooltipWithArrowTemplate);
    return template(args);
  },
};

export const WithCloseButton = {
  render: (args) => {
    const template = compileTemplate(tooltipWithCloseButtonTemplate);
    return template(args);
  },
};
