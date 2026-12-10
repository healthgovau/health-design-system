import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import homeTemplate from "../../../source/templates/00-Intro/home/home.hbs?raw";

export default {
  title: "Home",
  component: "Home",
  decorators: [fullPageDecorator],
  parameters: {
    docs: { codePanel: false },
  },
  render: (args) => {
    const template = compileTemplate(homeTemplate);
    return template(args);
  },
};

export const Default = {
  name: "Home",
  args: {},
};
