import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-typography-abbreviations--default",
    description: "Typography - Abbreviations",
    path: "/components/preview/abbreviations",
    file: "typography--abbreviations.webp",
    viewport,
  },
  {
    id: "components-typography-headings--default",
    description: "Typography - Headings",
    path: "/components/preview/headings",
    file: "typography--headings.webp",
    viewport,
  },
  {
    id: "components-typography-icons--default",
    description: "Typography - Icons",
    path: "/components/preview/icons",
    file: "typography--icons.webp",
    viewport,
  },
  {
    id: "components-typography-paragraph--default",
    description: "Typography - Paragraph - Default",
    path: "/components/preview/paragraph--default",
    file: "typography--paragraph--default.webp",
    viewport,
  },
  {
    id: "components-typography-paragraph--introduction",
    description: "Typography - Paragraph - Introduction",
    path: "/components/preview/paragraph--introduction",
    file: "typography--paragraph--introduction.webp",
    viewport,
  },
  {
    id: "components-typography-paragraph--introduction-dark",
    description: "Typography - Paragraph - Introduction Dark",
    path: "/components/preview/paragraph--introduction---dark",
    file: "typography--paragraph--introduction---dark.webp",
    viewport,
  },
  {
    id: "components-typography-paragraph--minor",
    description: "Typography - Paragraph - Minor",
    path: "/components/preview/paragraph--minor",
    file: "typography--paragraph--minor.webp",
    viewport,
  },
  {
    id: "components-typography-paragraph--align-right",
    description: "Typography - Paragraph - Align Right",
    path: "/components/preview/paragraph--align-right",
    file: "typography--paragraph--align-right.webp",
    viewport,
  },
  {
    id: "components-typography-paragraph--align-center",
    description: "Typography - Paragraph - Align Center",
    path: "/components/preview/paragraph--align-center",
    file: "typography--paragraph--align-center.webp",
    viewport,
  },
];

test(components);
