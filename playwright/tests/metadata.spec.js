import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-metadata-field--default",
    description: 'Metadata - Field - Stacked',
    file: "metadata--field--stacked.webp",
    viewport,
  },
  {
    id: "components-metadata-field--stacked-label-with-icon",
    description: 'Metadata - Field - Stacked Label with Icon',
    file: "metadata--field--stacked-label-with-icon.webp",
    viewport,
  },
  {
    id: "components-metadata-field--inline",
    description: 'Metadata - Field - Inline',
    file: "metadata--field--inline.webp",
    viewport,
  },
  {
    id: "components-metadata-field--inline-label-with-icon",
    description: 'Metadata - Field - Inline Label with Icon',
    file: "metadata--field--inline-label-with-icon.webp",
    viewport,
  },
  {
    id: "components-metadata-field--icon-only",
    description: 'Metadata - Field - Icon only',
    file: "metadata--field--icon-only.webp",
    viewport,
  },
  {
    id: "components-metadata-field--list-of-icons",
    description: 'Metadata - Field - List of Icons',
    file: "metadata--field--list-of-icons.webp",
    viewport,
  },
  {
    id: "components-metadata-field-groups--default",
    description: 'Metadata - Field Groups - Vertical Group',
    file: "metadata--field-groups--vertical-group.webp",
    viewport,
  },
  {
    id: "components-metadata-field-groups--horizontal",
    description: 'Metadata - Field Groups - Horizontal Group',
    file: "metadata--field-groups--horizontal-group.webp",
    viewport,
  },
  {
    id: "components-metadata-field-groups--horizontal-fixed",
    description: 'Metadata - Field Groups - Horizontal Fixed Group',
    file: "metadata--field-groups--horizontal-(fixed)-group.webp",
    viewport,
  },
];

test(components);
