import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import buttonTemplate from "../../../source/templates/03-Components/form-controls/button/button.hbs?raw";
import stickyButtonTemplate from "../../../source/templates/03-Components/form-controls/button/button--sticky.hbs?raw";

export default {
  title: "Components/Form controls/Button",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(buttonTemplate);
    return template(args);
  },
};

export const Primary = {
  args: {
    title: "Primary",
  },
};

export const Secondary = {
  args: {
    title: "Secondary",
    modifier: "secondary",
  },
};

export const Tertiary = {
  args: {
    title: "Tertiary",
    modifier: "tertiary",
  },
};

export const Sticky = {
  render: () => {
    const template = compileTemplate(stickyButtonTemplate);
    return template({});
  },
};
