import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 375,
  height: 667,
};

const components = [
  {
    id: "components-filter--default",
    description: "Filter",
    file: "filter.webp",
    viewport,
  }
];

test(components);
