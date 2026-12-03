import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import subtitleTemplate from "../../../source/templates/03-Components/subtitle/subtitle.hbs?raw";

export default {
  title: "Components/Subtitle",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(subtitleTemplate);
    return template(args);
  },
};

export const Default = { args: {} };
