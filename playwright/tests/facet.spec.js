import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 800,
  height: 570,
};
const components = [
  {
    id: "components-facet--default",
    description: "Facet",
    file: "facet.webp",
    viewport,
  },
];

test(components);
