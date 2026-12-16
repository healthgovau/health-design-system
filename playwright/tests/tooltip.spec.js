import test from "./utilities/VisualRegressionTest";

const components = [
  {
    id: "components-tooltip--default",
    description: "Tooltip",
    file: "tooltip.webp",
    hover: ".health-references__link >> nth=-1",
  },
];

test(components);
