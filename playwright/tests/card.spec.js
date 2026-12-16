import test from './utilities/VisualRegressionTest';

const viewport = {
  width: 440,
  height: 570,
};

const components = [
  {
    id: "components-card--default",
    description: "Card - Default",
    file: "card-default.webp",
    viewport,
  },
  {
    id: "components-card--card-without-image",
    description: "Card - Without Image",
    file: "card-without-image.webp",
    viewport,
  },
  {
    id: "components-card--not-clickable",
    description: "Card - Not Clickable",
    file: "card-not-clickable.webp",
    viewport,
  },
  {
    id: "components-card--borderless",
    description: "Card - Borderless",
    file: "card-borderless.webp",
    viewport,
  },
  {
    id: "components-card--highlight",
    description: "Card - Highlight",
    file: "card-highlight.webp",
    viewport,
  },
  {
    id: "components-card--centred",
    description: "Card - Centred",
    file: "card-centred.webp",
    viewport,
  },
  {
    id: "components-card--horizontal",
    description: "Card - Horizontal",
    file: "card-horizontal.webp",
    viewport,
  },
  {
    id: "components-card--contact",
    description: "Card - Contact",
    file: "card-contact.webp",
    viewport,
  },
  {
    id: "components-card--contact-horizontal",
    description: "Card - Contact Horizontal",
    file: "card-contact-horizontal.webp",
    viewport,
  },
  {
    id: "components-card--full-colour-primary",
    description: "Card - Full Colour Primary",
    file: "card-full-colour-primary.webp",
    viewport,
  },
  {
    id: "components-card--full-colour-secondary",
    description: "Card - Full Colour Secondary",
    file: "card-full-colour-secondary.webp",
    viewport,
  },
  {
    id: "components-card--full-colour-tertiary",
    description: "Card - Full Colour Tertiary",
    file: "card-full-colour-tertiary.webp",
    viewport,
  },
  {
    id: "components-card--full-colour-quaternary",
    description: "Card - Full Colour Quaternary",
    file: "card-full-colour-quaternary.webp",
    viewport,
  },
  {
    id: "components-card--multiple-links",
    description: "Card - Multiple Links",
    file: "card-multiple-links.webp",
    viewport,
  },
];

test(components);
