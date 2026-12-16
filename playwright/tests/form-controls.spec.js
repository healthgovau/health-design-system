import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 600,
  height: 570,
};

const components = [
  {
    id: "components-form-controls-button--primary",
    description: "Form Controls - Button - Default",
    file: "button--default.webp",
    viewport,
  },
  {
    id: "components-form-controls-button--secondary",
    description: "Form Controls - Button - Secondary",
    file: "button--secondary.webp",
    viewport,
  },
  {
    id: "components-form-controls-button--tertiary",
    description: "Form Controls - Button - Tertiary",
    file: "button--tertiary.webp",
    viewport,
  },
  {
    id: "components-form-controls-button--sticky",
    description: "Form Controls - Button - Sticky",
    file: "button--sticky.webp",
    viewport,
  },
  {
    id: "components-form-controls-checkboxes--default",
    description: "Form Controls - Checkboxes - Default",
    file: "checkboxes--default.webp",
    viewport,
  },
  {
    id: "components-form-controls-checkboxes--error",
    description: "Form Controls - Checkboxes - Error",
    file: "checkboxes--error.webp",
    viewport,
  },
  {
    id: "components-form-controls-label-mandatory--default",
    description: "Form Controls - Label Mandatory",
    file: "label-mandatory.webp",
    viewport,
  },
  {
    id: "components-form-controls-radios--default",
    description: "Form Controls - Radio Buttons - Default",
    file: "radios--default.webp",
    viewport,
  },
  {
    id: "components-form-controls-radios--error",
    description: "Form Controls - Radio Buttons - Error",
    file: "radios--error.webp",
    viewport,
  },
  {
    id: "components-form-controls-select--default",
    description: "Form Controls - Select - Default",
    file: "select--default.webp",
    viewport,
  },
  {
    id: "components-form-controls-select--error",
    description: "Form Controls - Select - Error",
    file: "select--error.webp",
    viewport,
  },
  {
    id: "components-form-controls-text-input--default",
    description: "Form Controls - Text - Default",
    file: "text--default.webp",
    viewport,
  },
  {
    id: "components-form-controls-text-input--error",
    description: "Form Controls - Text - Error",
    file: "text--error.webp",
    viewport,
  },
  {
    id: "components-form-controls-text-input--counter",
    description: "Form Controls - Text - Counter",
    file: "text--counter.webp",
    viewport,
  },
  {
    id: "components-form-controls-text-area--default",
    description: "Form Controls - Text Area - Default",
    file: "text-area--default.webp",
    viewport,
  },
  {
    id: "components-form-controls-text-area--error",
    description: "Form Controls - Text Area - Error",
    file: "text-area--error.webp",
    viewport,
  },
  {
    id: "components-form-controls-text-area--counter",
    description: "Form Controls - Text Area - Counter",
    file: "text-area--counter.webp",
    viewport,
  },
];

test(components);
