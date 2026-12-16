import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 600,
  height: 500,
};

const components = [
  {
    id: "components-tooltip--default",
    description: "Tooltip",
    file: "tooltip.webp",
    viewport,
    hover: ".health-references__link >> nth=-1",
  },
];

test(components);
