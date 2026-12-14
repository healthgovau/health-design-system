import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import heroTemplate from "../../../source/templates/03-Components/page-regions/hero/hero.hbs?raw";

export default {
  title: "Components/Page regions/Hero",
  parameters: { layout: "fullscreen" },
  decorators: [fullPageDecorator],
  render: (args) => {
    const template = compileTemplate(heroTemplate);
    return template(args);
  },
};

export const Default = {
  name: "Hero title",
  args: {
    title: "Hero title",
    summary:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam maxime eum, incidunt quisquam corrupti qui. Tempora, iste? Illum, unde. Assumenda incidunt voluptatum.",
    image: "./images/hero_1600x900-alt.jpg",
    "cta-primary": "Primary call-to-action",
    "cta-secondary": "",
  },
};

export const InsetBox = {
  name: "Hero inset box",
  args: {
    ...Default.args,
    modifier: "inset-box",
    image: "./images/hero_1600x900-alt.jpg",
  },
};

export const InsetBoxOverlapping = {
  name: "Hero inset box (overlapping)",
  args: {
    ...Default.args,
    modifer: "inset-box-overlap",
    image: "./images/hero_1098x898.png",
  },
};

export const Gradient = {
  name: "Hero gradient",
  args: {
    ...Default.args,
    modifier: "bg-gradient",
    image: "./images/hero_1098x898.png",
  },
};

export const GradientVertical = {
  name: "Hero gradient (vertical)",
  args: {
    ...Default.args,
    modifier: "bg-gradient--vertical",
    image: "./images/hero_1600x900-alt.jpg",
    "cta-primary": "",
    "summary": "",
  },
};
