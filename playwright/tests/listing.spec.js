import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-listing--default",
    description: 'Listing - Default',
    path: '/components/preview/listing--default',
    file: 'listing--default.webp',
    viewport,
  },
  {
    id: "components-listing--compact",
    description: 'Listing - Compact',
    path: '/components/preview/listing--compact',
    file: 'listing--compact.webp',
    viewport,
  },
];

test(components);
