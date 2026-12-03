import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import quickExitTemplate from "../../../source/templates/03-Components/quick-exit/quick-exit.hbs?raw";

export default {
  title: "Components/Quick exit",
  parameters: {
    layout: "fullscreen",
  },
  decorators: [fullPageDecorator],
  render: (args) => {
    const template = compileTemplate(quickExitTemplate);
    return template(args);
  },
};

export const Default = {
  args: {},
};
