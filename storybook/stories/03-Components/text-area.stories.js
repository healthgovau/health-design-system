import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import textAreaTemplate from "../../../source/templates/03-Components/form-controls/text-area/text-area.hbs?raw";
import textAreaCounterTemplate from "../../../source/templates/03-Components/form-controls/text-area/text-area--counter.hbs?raw";

export default {
  title: "Components/Form Controls/Text area",
  decorators: [componentDecorator],
  argTypes: {
    error: { control: "boolean" },
    textArea: { control: "object" },
  },
  render: (args) => {
    const template = compileTemplate(textAreaTemplate);
    return template(args);
  },
};

export const Default = {
  args: {
    error: false,
    label: "Feedback",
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
    const template = compileTemplate(textAreaCounterTemplate);
    return template(args);
  },
};
