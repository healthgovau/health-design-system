import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-search--default",
    description: "Search",
    path: "/components/preview/search",
    file: "search.webp",
    viewport,
  },
];

test(components);
