import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import textInputTemplate from "../../../source/templates/03-Components/form-controls/text/text.hbs?raw";
import textInputCounterTemplate from "../../../source/templates/03-Components/form-controls/text/text--counter.hbs?raw";

export default {
  title: "Components/Form Controls/Text input",
  decorators: [componentDecorator],
  argTypes: {
    error: { control: "boolean" },
    label: { control: "text" },
  },
  render: (args) => {
    const template = compileTemplate(textInputTemplate);
    return template(args);
  },
};

export const Default = {
  args: {
    error: false,
    label: "Email address",
  },
};

export const Error = {
  args: {
    ...Default.args,
    error: true,
  },
};

export const Counter = {
  args: {
    ...Default.args,
  },
  render: (args) => {
    const template = compileTemplate(textInputCounterTemplate);
    return template(args);
  },
};
