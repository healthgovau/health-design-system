import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-link--default",
    description: "Link - Default",
    file: 'link--default.webp',
    viewport,
  },
  {
    id: "components-link--default",
    description: 'Link - Primary',
    file: 'link--primary.webp',
    viewport,
  },
  {
    id: "components-link--secondary",
    description: 'Link - Secondary',
    file: 'link--secondary.webp',
    viewport,
  },
  {
    id: "components-link--tertiary",
    description: 'Link - Tertiary',
    file: 'link--tertiary.webp',
    viewport,
  },
  {
    id: "components-link--call-to-action",
    description: 'Link - Call to Action',
    file: 'link--call-to-action.webp',
    viewport,
  },
  {
    id: "components-link--call-to-action-list",
    description: 'Link - Call to Action List',
    file: 'link--call-to-action-list.webp',
    viewport,
  },
];

test(components);
