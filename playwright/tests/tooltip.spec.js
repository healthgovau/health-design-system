import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 800,
  height: 400,
};

const components = [
  {
    id: "components-tooltip--default",
    description: "Tooltip",
    viewport,
    file: "tooltip.webp",
    hover: ".health-references__link >> nth=-1",
  },
];

test(components);
