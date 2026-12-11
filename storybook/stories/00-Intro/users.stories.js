import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import usersTemplate from "../../../source/templates/00-Intro/users/users.hbs?raw";

export default {
  title: "Who should use it?",
  decorators: [fullPageDecorator],
  parameters: {
    docs: { codePanel: false },
  },
  render: (args) => {
    const template = compileTemplate(usersTemplate);
    return template(args);
  },
  tags: ["hide-addon-panel"],
};

export const Default = {
  name: "Who should use it?",
  args: {},
};
