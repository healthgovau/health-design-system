import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 540,
  height: 570,
};

const components = [
  {
    id: "components-file--default",
    description: "File",
    file: "file.webp",
    viewport,
  },
];

test(components);
