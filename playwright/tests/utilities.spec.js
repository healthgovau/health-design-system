import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-utilities-spacing--default",
    description: "Utilities - Spacing - Default",
    path: "/components/preview/spacing--default",
    file: "utilities--spacing--default.webp",
    viewport,
  },
  {
    id: "components-utilities-spacing--standard-gap",
    description: "Utilities - Spacing - Standard Gap",
    path: "/components/preview/spacing--standard-gap",
    file: "utilities--spacing--standard-gap.webp",
    viewport,
  },
  {
    id: "components-utilities-spacing--standard-gap-mobile-only",
    description: "Utilities - Spacing - Large Gap Mobile Only",
    path: "/components/preview/spacing--standard-gap---mobile-only",
    file: "utilities--spacing--standard-gap---mobile-only.webp",
    viewport,
  },
  {
    id: "components-utilities-spacing--standard-gap-bottom",
    description: "Utilities - Spacing - Standard Gap Bottom",
    path: "/components/preview/spacing--standard-gap---bottom",
    file: "utilities--spacing--standard-gap---bottom.webp",
    viewport,
  },
];

test(components);
