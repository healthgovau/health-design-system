import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-navigation-book-nav--default",
    description: "Navigation - Book Navigation",
    path: "/components/preview/book-nav",
    file: "navigation--book-nav.webp",
    viewport,
  },
  {
    id: "components-navigation-breadcrumb--default",
    description: 'Navigation - Breadcrumb',
    path: '/components/preview/breadcrumb',
    file: "navigation--breadcrumb.webp",
    viewport,
  },
  {
    id: "components-navigation-inpage-navigation--default",
    description: 'Navigation - Inpage Nav - Default',
    path: '/components/preview/inpage-nav--default',
    file: "navigation--inpage-nav--default.webp",
    viewport,
  },
  {
    id: "components-navigation-inpage-navigation--dynamic",
    description: 'Navigation - Inpage Nav - Dynamic',
    path: '/components/preview/inpage-nav--dynamic',
    file: "navigation--inpage-nav--dynamic.webp",
    viewport,
  },
  {
    id: "components-navigation-main-navigation--default",
    description: 'Navigation - Main Nav - Default',
    path: '/components/preview/main-nav--default',
    file: "navigation--main-nav--default.webp",
    viewport,
  },
  {
    id: "components-navigation-main-navigation--drop-down",
    description: 'Navigation - Main Nav - Drop Down',
    path: '/components/preview/main-nav--drop-down',
    file: "navigation--main-nav--drop-down.webp",
    viewport,
  },
  {
    id: "components-navigation-pager--default",
    description: 'Navigation - Pager',
    path: '/components/preview/pager',
    file: "navigation--pager.webp",
    viewport,
  },
  {
    id: "components-navigation-side-navigation--default",
    description: 'Navigation - Side Nav - Default',
    path: '/components/preview/side-nav--default',
    file: "navigation--side-nav--default.webp",
    viewport,
  },
  {
    id: "components-navigation-side-navigation--accordion",
    description: 'Navigation - Side Nav - Accordion',
    path: '/components/preview/side-nav--accordion',
    file: "navigation--side-nav--accordion.webp",
    viewport,
  },
  {
    id: "components-navigation-tabs--default",
    description: 'Navigation - Tabs - Default',
    path: '/components/preview/tabs--default',
    file: "navigation--tabs--default.webp",
    viewport,
  },
  {
    id: "components-navigation-tabs--mobile-scroll",
    description: 'Navigation - Tabs - Mobile Scroll',
    path: '/components/preview/tabs--mobile-scroll',
    file: "navigation--tabs--mobile-scroll.webp",
    viewport,
  },
];

test(components);
