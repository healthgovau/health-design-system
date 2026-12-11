import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import radiosTemplateSource from "../../../source/templates/03-Components/form-controls/radios/radios.hbs?raw";

export default {
  title: "Components/Form Controls/Radios",
  decorators: [componentDecorator],
  argTypes: {
    error: { control: "boolean" },
    radios: { control: "object" },
  },
  render: (args) => {
    const template = compileTemplate(radiosTemplateSource);
    return template(args);
  },
};

export const Default = {
  args: {
    error: false,
    radios: {
      label: "Is this feedback for:",
    },
  },
};

export const Error = {
  args: {
    ...Default.args,
    error: true,
  },
};
