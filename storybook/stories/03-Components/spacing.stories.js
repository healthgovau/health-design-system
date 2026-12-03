import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import spacingTemplate from "../../../source/templates/03-Components/utilities/spacing/spacing.hbs?raw";

export default {
  title: "Components/Utilities/Spacing",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(spacingTemplate);
    return template(args);
  },
};

export const Default = {
  args: {
    modifier: "",
  },
};

export const StandardGap = {
  args: {
    ...Default.args,
    modifier: "standard-gap",
  },
};

export const StandardGapMobileOnly = {
  name: "Standard gap - Mobile only",
  args: {
    ...Default.args,
    modifier: "standard-gap--mobile-only",
  },
};

export const StandardGapBottom = {
  args: {
    ...Default.args,
    modifier: "standard-gap--bottom",
  },
};

export const MarginTop = {
  args: {
    ...Default.args,
    modifier: "margin-top--large sm:margin-top--standard md:margin-top--none",
  },
};

export const MarginBottom = {
  args: {
    ...Default.args,
    modifier:
      "margin-bottom--large sm:margin-bottom--standard md:margin-bottom--none",
  },
};
