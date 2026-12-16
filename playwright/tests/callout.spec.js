import test from './utilities/VisualRegressionTest';

const viewport = {
  width: 440,
  height: 570,
};

const components = [
  {
    id: "components-callout--default",
    description: "Callout - Default",
    file: "callout--default.webp",
    viewport,
  },
  {
    id: "components-callout--secondary",
    description: "Callout - Colour Secondary",
    file: "callout--colour---secondary.webp",
    viewport,
  },
  {
    id: "components-callout--tertiary",
    description: "Callout - Colour Tertiary",
    file: "callout--colour---tertiary.webp",
    viewport,
  },
  {
    id: "components-callout--quaternary",
    description: "Callout - Colour Quaternary",
    file: "callout--colour---quaternary.webp",
    viewport,
  },
  {
    id: "components-callout--success",
    description: "Callout - Colour Success",
    file: "callout--colour---success.webp",
    viewport,
  },
  {
    id: "components-callout--simple",
    description: "Callout - Simple",
    file: "callout--simple.webp",
    viewport,
  },
];

test(components);
