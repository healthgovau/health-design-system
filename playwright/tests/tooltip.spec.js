import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-tooltip--default",
    description: "Tooltip",
    file: "tooltip.webp",
    viewport,
  },
];

test(components);
