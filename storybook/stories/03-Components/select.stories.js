import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import templateSource from "../../../source/templates/03-Components/form-controls/select/select.hbs?raw";

export default {
  title: "Components/Form Controls/Select",
  decorators: [componentDecorator],
  argTypes: {
    error: { control: "boolean" },
    select: { control: "object" },
  },
  render: (args) => {
    const template = compileTemplate(templateSource);
    return template(args);
  },
};

export const Default = {
  args: {
    error: false,
    label: "Favourite animal",
  },
};

export const Error = {
  args: {
    ...Default.args,
    error: true,
  },
};
