import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 900,
  height: 570,
};

const components = [
  {
    id: "components-image--default",
    description: "Image - Default",
    path: "/components/preview/image--default",
    file: "image--default.webp",
    viewport,
  },
  {
    id: "components-image--border",
    description: 'Image - Border',
    path: '/components/preview/image--border',
    file: "image--border.webp",
    viewport,
  },
  {
    id: "components-image--link",
    description: 'Image - Link',
    path: '/components/preview/image--link',
    file: "image--link.webp",
    viewport,
    hover: "img",
  },
  {
    id: "components-image--border-link",
    description: 'Image - Border Link',
    path: '/components/preview/image--border-link',
    file: "image--border-link.webp",
    viewport,
    hover: "img",
  },
];

test(components);
