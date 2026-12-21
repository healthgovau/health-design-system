import test from './utilities/VisualRegressionTest';

const components = [
  {
    id: "components-accordion--default",
    description: "Accordion - Default",
    file: "accordion--default.webp",
  },
  {
    id: "components-accordion--block",
    description: "Accordion - Block",
    file: "accordion--block.webp",
  },
  {
    id: "components-accordion--shadow",
    description: "Accordion - Shadow",
    file: "accordion--shadow.webp",
  },
  {
    id: "components-accordion--compact",
    description: "Accordion - Compact",
    file: "accordion--compact.webp",
  },
];

test(components);
