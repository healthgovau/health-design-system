import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import fieldGroupsTemplate from "../../../source/templates/03-Components/metadata/field-groups/field-groups.hbs?raw";

export default {
  title: "Components/Metadata/Field groups",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(fieldGroupsTemplate);
    return template(args);
  },
};

export const Default = {
  name: "Vertical group",
  args: {
    name: "Vertical",
    modifier: "",
    notes:
      "The default vertical group stacks fields on top of each other on all devices.",
  },
};

export const Horizontal = {
  name: "Horizontal group",
  args: {
    ...Default.args,
    name: "Horizontal",
    modifier: "health-field-group--horizontal",
    notes:
      "The horizontal group displays fields inline but responsively switches to vertical on mobile.",
  },
};

export const HorizontalFixed = {
  name: "Horizontal (fixed) group",
  args: {
    ...Default.args,
    name: "Horizontal (fixed)",
    modifier: "health-field-group--horizontal-stubborn",
    notes:
      "The horizontal (fixed) group looks the same across all devices and doesn't stack on mobile. A great space-saver for few fields but to be used judiciously.",
  },
};
