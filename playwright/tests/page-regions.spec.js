import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 1920,
  height: 570,
};

const components = [
  {
    id: "components-page-regions-footer--default",
    description: "Page Regions - Footer",
    file: "page-regions--footer.webp",
    viewport,
  },
  {
    id: "components-page-regions-header--default",
    description: "Page Regions - Header - Default",
    file: "page-regions--header--default.webp",
    viewport,
  },
  {
    id: "components-page-regions-header--simple",
    description: "Page Regions - Header - Simple",
    file: "page-regions--header--simple.webp",
    viewport,
  },

  {
    id: "components-page-regions-header--brand-name-lockup",
    description: "Page Regions - Header - Brand name lockup",
    file: "page-regions--header--brand-name-lockup.webp",
    viewport,
  },
  {
    id: "components-page-regions-header--brand-name-with-subline",
    description: "Page Regions - Header - Brand name with subline",
    file: "page-regions--header--brand-name-with-subline.webp",
    viewport,
  },
  {
    id: "components-page-regions-header--dual-logo-lockup",
    description: "Page Regions - Header - Dual logo lockup",
    file: "page-regions--header--dual-logo-lockup.webp",
    viewport,
  },
  {
    id: "components-page-regions-hero--default",
    description: "Page Regions - Hero - Default",
    file: "page-regions--hero--default.webp",
    viewport,
  },
  {
    id: "components-page-regions-hero--inset-box",
    description: "Page Regions - Hero - Hero Inset Box",
    file: "page-regions--hero--hero-inset-box.webp",
    viewport,
  },
  {
    id: "components-page-regions-hero--inset-box-overlapping",
    description: "Page Regions - Hero - Hero Inset Box Overlapping",
    file: "page-regions--hero--hero-inset-box-(overlapping).webp",
    viewport,
  },
  {
    id: "components-page-regions-hero--gradient",
    description: "Page Regions - Hero - Hero Gradient",
    file: "page-regions--hero--hero-gradient.webp",
    viewport,
  },
  {
    id: "components-page-regions-hero--gradient-vertical",
    description: "Page Regions - Hero - Hero Gradient Vertical",
    file: "page-regions--hero--hero-gradient-(vertical).webp",
    viewport,
  },
  {
    id: "components-page-regions-sub-header--default",
    description: "Page Regions - Sub Header - Dark",
    file: "page-regions--sub-header--dark.webp",
    viewport,
  },
  {
    id: "components-page-regions-sub-header--light",
    description: "Page Regions - Sub Header - Light",
    file: "page-regions--sub-header--light.webp",
    viewport,
  },
  {
    id: "components-page-regions-sub-header--campaign",
    description: "Page Regions - Sub Header - Campaign",
    file: "page-regions--sub-header--campaign.webp",
    viewport,
  },
];

test(components);
