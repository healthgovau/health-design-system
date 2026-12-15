import test from './utilities/VisualRegressionTest';

const viewport = {
  width: 440,
  height: 570,
};

const components = [
  {
    id: "components-card--default",
    description: "Card - Default",
    path: "/components/preview/card--default",
    file: "card-default.webp",
    viewport,
  },
  {
    id: "components-card--card-without-image",
    description: "Card - Without Image",
    path: "/components/preview/card--without-image",
    file: "card-without-image.webp",
    viewport,
  },
  {
    id: "components-card--not-clickable",
    description: "Card - Not Clickable",
    path: "/components/preview/card--not-clickable",
    file: "card-not-clickable.webp",
    viewport,
  },
  {
    id: "components-card--borderless",
    description: "Card - Borderless",
    path: "/components/preview/card--borderless",
    file: "card-borderless.webp",
    viewport,
  },
  {
    id: "components-card--highlight",
    description: "Card - Highlight",
    path: "/components/preview/card--highlight",
    file: "card-highlight.webp",
    viewport,
  },
  {
    id: "components-card--centred",
    description: "Card - Centred",
    path: "/components/preview/card--centred",
    file: "card-centred.webp",
    viewport,
  },
  {
    id: "components-card--horizontal",
    description: "Card - Horizontal",
    path: "/components/preview/card--horizontal",
    file: "card-horizontal.webp",
    viewport,
  },
  {
    id: "components-card--contact",
    description: "Card - Contact",
    path: "/components/preview/card--contact",
    file: "card-contact.webp",
    viewport,
  },
  {
    id: "components-card--contact-horizontal",
    description: "Card - Contact Horizontal",
    path: "/components/preview/card--contact-(horizontal)",
    file: "card-contact-horizontal.webp",
    viewport,
  },
  {
    id: "components-card--full-colour-primary",
    description: "Card - Full Colour Primary",
    path: "/components/preview/card--full-colour-(primary)",
    file: "card-full-colour-primary.webp",
    viewport,
  },
  {
    id: "components-card--full-colour-secondary",
    description: "Card - Full Colour Secondary",
    path: "/components/preview/card--full-colour-(secondary)",
    file: "card-full-colour-secondary.webp",
    viewport,
  },
  {
    id: "components-card--full-colour-tertiary",
    description: "Card - Full Colour Tertiary",
    path: "/components/preview/card--full-colour-(tertiary)",
    file: "card-full-colour-tertiary.webp",
    viewport,
  },
  {
    id: "components-card--full-colour-quaternary",
    description: "Card - Full Colour Quaternary",
    path: "/components/preview/card--full-colour-(quaternary)",
    file: "card-full-colour-quaternary.webp",
    viewport,
  },
  {
    id: "components-card--multiple-links",
    description: "Card - Multiple Links",
    path: "/components/preview/card--multple-links",
    file: "card-multiple-links.webp",
    viewport,
  },
];

test(components);
