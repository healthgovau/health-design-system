import test from './utilities/VisualRegressionTest';

const viewport = {
  width: 440,
  height: 570,
};

const components = [
  {
    id: "components-callout--default",
    description: "Callout - Default",
    path: "/components/preview/callout--default",
    file: "callout--default.webp",
    viewport,
  },
  {
    id: "components-callout--secondary",
    description: "Callout - Colour Secondary",
    path: "/components/preview/callout--colour---secondary",
    file: "callout--colour---secondary.webp",
    viewport,
  },
  {
    id: "components-callout--tertiary",
    description: "Callout - Colour Tertiary",
    path: "/components/preview/callout--colour---tertiary",
    file: "callout--colour---tertiary.webp",
    viewport,
  },
  {
    id: "components-callout--quaternary",
    description: "Callout - Colour Quaternary",
    path: "/components/preview/callout--colour---quaternary",
    file: "callout--colour---quaternary.webp",
    viewport,
  },
  {
    id: "components-callout--success",
    description: "Callout - Colour Success",
    path: "/components/preview/callout--colour---success",
    file: "callout--colour---success.webp",
    viewport,
  },
  {
    id: "components-callout--simple",
    description: "Callout - Simple",
    path: "/components/preview/callout--simple",
    file: "callout--simple.webp",
    viewport,
  },
];

test(components);
