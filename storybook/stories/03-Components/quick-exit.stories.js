import { compileTemplate } from "../../handlebars";
import quickExitTemplate from "../../../source/templates/03-Components/quick-exit/quick-exit.hbs?raw";

export default {
  title: "Components/Quick exit",
  parameters: {
    layout: "fullscreen",
  },
  decorators: [(story) => `<div class="au-body au-grid">${story()}</div>`],
  render: (args) => {
    const template = compileTemplate(quickExitTemplate);
    return template(args);
  },
};

export const Default = {
  args: {},
};
