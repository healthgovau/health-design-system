import test from "./utilities/VisualRegressionTest";

const viewport = {
  width: 600,
  height: 570,
};

const components = [
  {
    id: "components-form-controls-button--primary",
    description: "Form Controls - Button - Default",
    path: "/components/preview/button--default",
    file: "button--default.webp",
    viewport,
  },
  {
    id: "components-form-controls-button--secondary",
    description: "Form Controls - Button - Secondary",
    path: "/components/preview/button--secondary",
    file: "button--secondary.webp",
    viewport,
  },
  {
    id: "components-form-controls-button--tertiary",
    description: "Form Controls - Button - Tertiary",
    path: "/components/preview/button--tertiary",
    file: "button--tertiary.webp",
    viewport,
  },
  {
    id: "components-form-controls-button--sticky",
    description: "Form Controls - Button - Sticky",
    path: "/components/preview/button--sticky",
    file: "button--sticky.webp",
    viewport,
  },
  {
    id: "components-form-controls-checkboxes--default",
    description: "Form Controls - Checkboxes - Default",
    path: "/components/preview/checkboxes--default",
    file: "checkboxes--default.webp",
    viewport,
  },
  {
    id: "components-form-controls-checkboxes--error",
    description: "Form Controls - Checkboxes - Error",
    path: "/components/preview/checkboxes--error",
    file: "checkboxes--error.webp",
    viewport,
  },
  {
    id: "components-form-controls-label-mandatory--default",
    description: "Form Controls - Label Mandatory",
    path: "/components/preview/label-mandatory",
    file: "label-mandatory.webp",
    viewport,
  },
  {
    id: "components-form-controls-radios--default",
    description: "Form Controls - Radio Buttons - Default",
    path: "/components/preview/radios--default",
    file: "radios--default.webp",
    viewport,
  },
  {
    id: "components-form-controls-radios--error",
    description: "Form Controls - Radio Buttons - Error",
    path: "/components/preview/radios--error",
    file: "radios--error.webp",
    viewport,
  },
  {
    id: "components-form-controls-select--default",
    description: "Form Controls - Select - Default",
    path: "/components/preview/select--default",
    file: "select--default.webp",
    viewport,
  },
  {
    id: "components-form-controls-select--error",
    description: "Form Controls - Select - Error",
    path: "/components/preview/select--error",
    file: "select--error.webp",
    viewport,
  },
  {
    id: "components-form-controls-text-input--default",
    description: "Form Controls - Text - Default",
    path: "/components/preview/text--default",
    file: "text--default.webp",
    viewport,
  },
  {
    id: "components-form-controls-text-input--error",
    description: "Form Controls - Text - Error",
    path: "/components/preview/text--error",
    file: "text--error.webp",
    viewport,
  },
  {
    id: "components-form-controls-text-input--counter",
    description: "Form Controls - Text - Counter",
    path: "/components/preview/text--counter",
    file: "text--counter.webp",
    viewport,
  },
  {
    id: "components-form-controls-text-area--default",
    description: "Form Controls - Text Area - Default",
    path: "/components/preview/text-area--default",
    file: "text-area--default.webp",
    viewport,
  },
  {
    id: "components-form-controls-text-area--error",
    description: "Form Controls - Text Area - Error",
    path: "/components/preview/text-area--error",
    file: "text-area--error.webp",
    viewport,
  },
  {
    id: "components-form-controls-text-area--counter",
    description: "Form Controls - Text Area - Counter",
    path: "/components/preview/text-area--counter",
    file: "text-area--counter.webp",
    viewport,
  },
];

test(components);
