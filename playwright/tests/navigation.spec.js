import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-navigation-book-nav--default",
    description: "Navigation - Book Navigation",
    file: "navigation--book-nav.webp",
    viewport,
  },
  {
    id: "components-navigation-breadcrumb--default",
    description: 'Navigation - Breadcrumb',
    file: "navigation--breadcrumb.webp",
    viewport,
  },
  {
    id: "components-navigation-inpage-navigation--default",
    description: 'Navigation - Inpage Nav - Default',
    file: "navigation--inpage-nav--default.webp",
    viewport,
  },
  {
    id: "components-navigation-inpage-navigation--dynamic",
    description: 'Navigation - Inpage Nav - Dynamic',
    file: "navigation--inpage-nav--dynamic.webp",
    viewport,
  },
  {
    id: "components-navigation-main-navigation--default",
    description: 'Navigation - Main Nav - Default',
    file: "navigation--main-nav--default.webp",
    viewport,
  },
  {
    id: "components-navigation-main-navigation--drop-down",
    description: 'Navigation - Main Nav - Drop Down',
    file: "navigation--main-nav--drop-down.webp",
    viewport,
  },
  {
    id: "components-navigation-pager--default",
    description: 'Navigation - Pager',
    file: "navigation--pager.webp",
    viewport,
  },
  {
    id: "components-navigation-side-navigation--default",
    description: 'Navigation - Side Nav - Default',
    file: "navigation--side-nav--default.webp",
    viewport,
  },
  {
    id: "components-navigation-side-navigation--accordion",
    description: 'Navigation - Side Nav - Accordion',
    file: "navigation--side-nav--accordion.webp",
    viewport,
  },
  {
    id: "components-navigation-tabs--default",
    description: 'Navigation - Tabs - Default',
    file: "navigation--tabs--default.webp",
    viewport,
  },
  {
    id: "components-navigation-tabs--mobile-scroll",
    description: 'Navigation - Tabs - Mobile Scroll',
    file: "navigation--tabs--mobile-scroll.webp",
    viewport,
  },
];

test(components);
