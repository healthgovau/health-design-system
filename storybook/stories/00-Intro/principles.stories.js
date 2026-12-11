import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import principlesTemplate from "../../../source/templates/00-Intro/principles/principles.hbs?raw";

export default {
  title: "Principles",
  decorators: [fullPageDecorator],
  parameters: {
    docs: { codePanel: false },
  },
  render: (args) => {
    const template = compileTemplate(principlesTemplate);
    return template(args);
  },
  tags: ["hide-addon-panel"],
};

export const Default = {
  name: "Principles",
  args: {},
};
