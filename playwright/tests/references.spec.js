import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-references-inline-reference--default",
    description: "References - Inline Reference - Default",
    file: "references--inline-reference--default.webp",
    viewport,
  },
  {
    id: "components-references-inline-reference--contact",
    description: "References - Inline Reference - Contact",
    file: "references--inline-reference--contact.webp",
    viewport,
  },
  {
    id: "components-references-inline-reference--video",
    description: "References - Inline Reference - Video",
    file: "references--inline-reference--video.webp",
    viewport,
  },
  {
    id: "components-references-references--default",
    description: "References - References",
    file: "references--references.webp",
    viewport,
  },
];

test(components);
