import test from './utilities/VisualRegressionTest';

const components = [
  {
    id: "components-accordion-group--default",
    description: "Accordion Group - Default",
    path: "/components/preview/accordion-group--default",
    file: "accordion-group--default.webp",
  },
  {
    id: "components-accordion-group--flush",
    description: "Accordion Group - Flush",
    path: "/components/preview/accordion-group--flush",
    file: "accordion-group--flush.webp",
  },
];

test(components);
