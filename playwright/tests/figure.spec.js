import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 700,
  height: 570,
};

const components = [
  {
    id: "components-figure--default",
    description: "Figure",
    path: "/components/preview/figure",
    file: "figure.webp",
    viewport,
  },
];

test(components);
