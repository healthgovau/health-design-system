import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-toolbar--default",
    description: "Toolbar",
    file: "toolbar.webp",
    viewport,
    click: "#health-toolbar__share",
  },
];

test(components);
