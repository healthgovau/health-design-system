import { compileTemplate } from "../../handlebars";
import releaseStatusTemplate from "../../../source/templates/03-Components/release-status/release-status.hbs?raw";

export default {
  title: "Components/Release status",
  decorators: [(story) => `<div class="au-body au-grid">${story()}</div>`],
  parameters: {
    layout: "fullscreen",
  },
  render: (args) => {
    const template = compileTemplate(releaseStatusTemplate);
    return template(args);
  },
};

export const Default = {
  name: "Alpha",
  args: {
    status: "Alpha",
    modifier: "alpha",
  },
};

export const Beta = {
  args: {
    status: "Beta",
    modifier: "beta",
  },
};

export const Launch = {
  args: {
    status: "New",
    modifier: "launch",
  },
};
