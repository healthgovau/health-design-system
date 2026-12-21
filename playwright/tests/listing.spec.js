import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-listing--default",
    description: 'Listing - Default',
    file: 'listing--default.webp',
    viewport,
  },
  {
    id: "components-listing--compact",
    description: 'Listing - Compact',
    file: 'listing--compact.webp',
    viewport,
  },
];

test(components);
