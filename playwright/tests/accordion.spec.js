import test from './utilities/VisualRegressionTest';

const components = [
  {
    id: "components-accordion--default",
    description: "Accordion - Default",
    path: "/components/preview/accordion--default",
    file: "accordion--default.webp",
  },
  {
    id: "components-accordion--block",
    description: "Accordion - Block",
    path: "/components/preview/accordion--block",
    file: "accordion--block.webp",
  },
  {
    id: "components-accordion--shadow",
    description: "Accordion - Shadow",
    path: "/components/preview/accordion--shadow",
    file: "accordion--shadow.webp",
  },
  {
    id: "components-accordion--compact",
    description: "Accordion - Compact",
    path: "/components/preview/accordion--compact",
    file: "accordion--compact.webp",
  },
];

test(components);
