import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import fieldTemplate from "../../../source/templates/03-Components/metadata/field/field.hbs?raw";
import fieldIconsTemplate from "../../../source/templates/03-Components/metadata/field/field--icons.hbs?raw";

export default {
  title: "Components/Metadata/Field",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(fieldTemplate);
    return template(args);
  },
};

export const Default = {
  name: "Stacked",
  args: {
    label: "Genus",
    item: "Tyrannosaurus rex",
    modifier: "",
  },
};

export const StackedLabelWithIcon = {
  name: "Stacked (label with icon)",
  args: {
    ...Default.args,
    modifier: "health-field--icon",
  },
  render: (args) => {
    const template = compileTemplate(fieldIconsTemplate);
    return template(args);
  },
};

export const Inline = {
  args: {
    ...Default.args,
    modifier: "health-field--inline",
  },
};

export const InlineLabelWithIcon = {
  name: "Inline (label with icon)",
  args: {
    ...Default.args,
    modifier: "health-field--inline health-field--icon",
  },
  render: (args) => {
    const template = compileTemplate(fieldIconsTemplate);
    return template(args);
  },
};

export const IconOnly = {
  args: {
    ...Default.args,
    modifier: "health-field--icon-only",
  },
};

export const ListOfIcons = {
  name: "List of icons",
  args: {
    ...Default.args,
    modifier: "health-field--icon-only",
  },
  render: (args) => {
    const template = compileTemplate(fieldIconsTemplate);
    return template(args);
  },
};
