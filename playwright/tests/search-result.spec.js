import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-search-result--default",
    description: "Search Result",
    file: "search-result.webp",
    viewport,
  },
];

test(components);
