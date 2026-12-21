import compileTemplate from "../../handlebars";
import { componentDecorator } from "../../decorators";
import linkTemplate from "../../../source/templates/03-Components/link/link.hbs?raw";
import linkCallToActionListTemplate from "../../../source/templates/03-Components/link/link--call-to-action-list.hbs?raw";

export default {
  title: "Components/Link",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(linkTemplate);
    return template(args);
  },
};

export const Default = {
  args: {
    type: "",
    modifier: "",
  },
};

export const Primary = {
  name: "Primary",
  args: {
    type: "Primary",
    modifier: "au-btn",
  },
};

export const Secondary = {
  args: {
    ...Default.args,
    type: "Secondary",
    modifier: "au-btn au-btn--secondary",
  },
};

export const Tertiary = {
  args: {
    ...Default.args,
    type: "Tertiary",
    modifier: "au-btn au-btn--tertiary"
  },
};

export const CallToAction = {
  args: {
    ...Default.args,
    type: "Call to action",
    modifier: "au-cta-link",
  },
};

export const CallToActionList = {
  args: {},
  render: (args) => {
    const template = compileTemplate(linkCallToActionListTemplate);
    return template(args);
  },
};
