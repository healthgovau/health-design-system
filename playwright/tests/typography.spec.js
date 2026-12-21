import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-typography-abbreviations--default",
    description: "Typography - Abbreviations",
    file: "typography--abbreviations.webp",
    viewport,
  },
  {
    id: "components-typography-headings--default",
    description: "Typography - Headings",
    file: "typography--headings.webp",
    viewport,
  },
  {
    id: "components-typography-icons--default",
    description: "Typography - Icons",
    file: "typography--icons.webp",
    viewport,
  },
  {
    id: "components-typography-paragraph--default",
    description: "Typography - Paragraph - Default",
    file: "typography--paragraph--default.webp",
    viewport,
  },
  {
    id: "components-typography-paragraph--introduction",
    description: "Typography - Paragraph - Introduction",
    file: "typography--paragraph--introduction.webp",
    viewport,
  },
  {
    id: "components-typography-paragraph--introduction-dark",
    description: "Typography - Paragraph - Introduction Dark",
    file: "typography--paragraph--introduction---dark.webp",
    viewport,
  },
  {
    id: "components-typography-paragraph--minor",
    description: "Typography - Paragraph - Minor",
    file: "typography--paragraph--minor.webp",
    viewport,
  },
  {
    id: "components-typography-paragraph--align-right",
    description: "Typography - Paragraph - Align Right",
    file: "typography--paragraph--align-right.webp",
    viewport,
  },
  {
    id: "components-typography-paragraph--align-center",
    description: "Typography - Paragraph - Align Center",
    file: "typography--paragraph--align-center.webp",
    viewport,
  },
];

test(components);
