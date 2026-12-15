import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-supplementary-content-footnotes--default",
    description: "Supplementary Content - Footnotes",
    path: "/components/preview/footnotes",
    file: "footnotes.webp",
    viewport,
  },
  {
    id: "components-supplementary-content-metadata--default",
    description: "Supplementary Content - Metadata",
    path: "/components/preview/metadata",
    file: "metadata.webp",
    viewport,
  }
];

test(components);
