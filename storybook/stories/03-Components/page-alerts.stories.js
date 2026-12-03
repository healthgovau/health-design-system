import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import pageAlertsTemplate from "../../../source/templates/03-Components/page-alerts/page-alerts.hbs?raw";

export default {
  title: "Components/Page alerts",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(pageAlertsTemplate);
    return template(args);
  },
};

export const Default = {
  args: {
    title: "Notice",
    text: "Remember to always tie up your dinosaur when you leave the house.",
    modifier: "",
  },
};

export const Success = {
  args: {
    title: "Submission successful",
    text: "Thanks for sending us information on your favourite dinosaur.",
    modifier: "au-page-alerts--success",
  },
};

export const Warning = {
  args: {
    title: "Warning",
    text: "Dinosaurs are on the loose in Canberra!",
    modifier: "au-page-alerts--warning",
  },
};

export const Error = {
  args: {
    title: "Error",
    text: "You cannot register your dinosaur as it is too big.",
    modifier: "au-page-alerts--error",
  },
};
