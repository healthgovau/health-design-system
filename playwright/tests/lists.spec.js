import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-lists--default",
    description: "Lists - Default",
    file: "lists--default.webp",
    viewport,
  },
  {
    id: "components-lists--large",
    description: "Lists - Large",
    file: "lists--large.webp",
    viewport,
  },
  {
    id: "components-lists--large-plain",
    description: "Lists - Large Plain",
    file: "lists--large-plain.webp",
    viewport,
  },
  {
    id: "components-lists--checklist",
    description: "Lists - Checklist",
    file: "lists--checklist.webp",
    viewport,
  },
  {
    id: "components-lists--definition-list",
    description: "Lists - Definition List",
    file: "lists--definition-list.webp",
    viewport,
  },
];

test(components);
