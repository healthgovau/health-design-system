import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 400,
  height: 570,
};

const components = [
  {
    id: "components-step-indicator--default",
    description: "Step Indicator - Default",
    file: "step-indicator--default.webp",
    viewport,
  },
  {
    id: "components-step-indicator--numbered",
    description: "Step Indicator - Numbered",
    file: "step-indicator--numbered.webp",
    viewport,
  },
  {
    id: "components-step-indicator--progress",
    description: "Step Indicator - Progress",
    file: "step-indicator--progress.webp",
    viewport,
  },
];

test(components);
