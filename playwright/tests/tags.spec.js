import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-tags--default",
    description: "Tags - Default",
    file: "tags--default.webp",
    viewport,
  },
  {
    id: "components-tags--linked",
    description: "Tags - Linked",
    file: "tags--linked.webp",
    viewport,
  }
];

test(components);
