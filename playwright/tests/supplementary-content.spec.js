import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-supplementary-content-footnotes--default",
    description: "Supplementary Content - Footnotes",
    file: "footnotes.webp",
    viewport,
  },
  {
    id: "components-supplementary-content-metadata--default",
    description: "Supplementary Content - Metadata",
    file: "metadata.webp",
    viewport,
  }
];

test(components);
