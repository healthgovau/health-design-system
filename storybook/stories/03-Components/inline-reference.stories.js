import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";

import inlineReferenceTemplate from "../../../source/templates/03-Components/references/inline-reference/inline-reference.hbs?raw";
import inlineReferenceContactTemplate from "../../../source/templates/03-Components/references/inline-reference/inline-reference--contact.hbs?raw";
import inlineReferenceVideoTemplate from "../../../source/templates/03-Components/references/inline-reference/inline-reference--video.hbs?raw";

export default {
  title: "Components/References/Inline reference",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(inlineReferenceTemplate);
    return template(args);
  },
};

export const Default = {
  args: {
    image: {
      link: true,
      url: "./images/picsum-20-1865x1319.jpg",
      width: 800,
      height: 450,
      ratio: 56.25,
      modifier: "image--link image--border",
    },
  },
};

export const Contact = {
  args: {
    ...Default.args,
  },
  render: (args) => {
    const template = compileTemplate(inlineReferenceContactTemplate);
    return template(args);
  },
};

export const Video = {
  args: {
    image: {
      link: true,
      url: "https://picsum.photos/id/867/800/450",
      ratio: 56.25,
      modifier: "image--link image--border",
      width: 800,
      height: 450,
    },
  },
  render: (args) => {
    const template = compileTemplate(inlineReferenceVideoTemplate);
    return template(args);
  },
};
