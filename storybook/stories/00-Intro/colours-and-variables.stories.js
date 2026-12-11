import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import coloursAndVariablesTemplate from "../../../source/templates/00-Intro/colours-and-variables/colours-and-variables.hbs?raw";

export default {
  title: "Colours and variables",
  decorators: [fullPageDecorator],
  parameters: {
    docs: { codePanel: false },
  },
  render: (args) => {
    const template = compileTemplate(coloursAndVariablesTemplate);
    return template(args);
  },
  tags: ["hide-addon-panel"],
};

export const Default = {
  name: "Colours and variables",
  args: {},
};
