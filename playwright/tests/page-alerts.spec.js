import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-page-alerts--default",
    description: "Page Alerts - Default",
    path: "/components/preview/page-alerts--default",
    file: "page-alerts--default.webp",
    viewport,
  },
  {
    id: "components-page-alerts--success",
    description: "Page Alerts - Success",
    path: "/components/preview/page-alerts--success",
    file: "page-alerts--success.webp",
    viewport,
  },
  {
    id: "components-page-alerts--warning",
    description: "Page Alerts - Warning",
    path: "/components/preview/page-alerts--warning",
    file: "page-alerts--warning.webp",
    viewport,
  },
  {
    id: "components-page-alerts--error",
    description: "Page Alerts - Error",
    path: "/components/preview/page-alerts--error",
    file: "page-alerts--error.webp",
    viewport,
  },
];

test(components);
