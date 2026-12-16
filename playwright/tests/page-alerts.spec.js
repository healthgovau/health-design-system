import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-page-alerts--default",
    description: "Page Alerts - Default",
    file: "page-alerts--default.webp",
    viewport,
  },
  {
    id: "components-page-alerts--success",
    description: "Page Alerts - Success",
    file: "page-alerts--success.webp",
    viewport,
  },
  {
    id: "components-page-alerts--warning",
    description: "Page Alerts - Warning",
    file: "page-alerts--warning.webp",
    viewport,
  },
  {
    id: "components-page-alerts--error",
    description: "Page Alerts - Error",
    file: "page-alerts--error.webp",
    viewport,
  },
];

test(components);
