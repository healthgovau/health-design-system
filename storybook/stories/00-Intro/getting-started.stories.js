import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import gettingStartedTemplate from "../../../source/templates/00-Intro/getting-started/getting-started.hbs?raw";

export default {
  title: "Getting started",
  decorators: [fullPageDecorator],
  parameters: {
    docs: { codePanel: false },
  },
  render: (args) => {
    const template = compileTemplate(gettingStartedTemplate);
    return template(args);
  },
  tags: ["hide-addon-panel"],
};

export const Default = {
  name: "Getting started",
  args: {},
};
