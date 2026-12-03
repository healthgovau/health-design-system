import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import tagsTemplate from "../../../source/templates/03-Components/tags/tags.hbs?raw";
import tagsLinkedTemplate from "../../../source/templates/03-Components/tags/tags--linked.hbs?raw";

export default {
  title: "Components/Tags",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(tagsTemplate);
    return template(args);
  },
};

export const Default = { args: {} };

export const Linked = {
  args: {},
  render: (args) => {
    const template = compileTemplate(tagsLinkedTemplate);
    return template(args);
  },
};
