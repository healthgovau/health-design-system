import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-search--default",
    description: "Search",
    file: "search.webp",
    viewport,
  },
];

test(components);
