import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import spacingTemplate from "../../../source/templates/03-Components/utilities/spacing/spacing.hbs?raw";
import defaultNotes from "./spacing--default.notes.md?raw";
import standardGapNotes from "./spacing--standard-gap.notes.md?raw";
import stackedGapNotes from "./spacing--stacked-gap.notes.md?raw";

export default {
  title: "Components/Utilities/Spacing",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(spacingTemplate);
    return template(args);
  },
};

export const Default = {
  parameters: {
    notes: defaultNotes,
  },
  args: {
    modifier: "",
  },
};

export const StandardGap = {
  parameters: {
    notes: standardGapNotes,
  },
  args: {
    ...Default.args,
    modifier: "standard-gap",
  },
};

export const StandardGapMobileOnly = {
  name: "Standard gap - Mobile only",
  parameters: {
    notes: stackedGapNotes,
  },
  args: {
    ...Default.args,
    modifier: "standard-gap--mobile-only",
  },
};

export const StandardGapBottom = {
  parameters: {
    notes: stackedGapNotes,
  },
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
