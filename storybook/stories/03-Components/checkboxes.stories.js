import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import checkboxesTemplate from "../../../source/templates/03-Components/form-controls/checkboxes/checkboxes.hbs?raw";

export default {
  title: "Components/Form controls/Checkboxes",
  decorators: [componentDecorator],
  argTypes: {
    error: { control: "boolean" },
    checkboxes: { control: "object" },
  },
  render: (args) => {
    const template = compileTemplate(checkboxesTemplate);
    return template(args);
  },
};

export const Default = {
  args: {
    label: "My favourite animals are",
    error: false,
  },
};

export const Error = {
  args: {
    ...Default.args,
    error: true,
  },
};
