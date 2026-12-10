import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import referencesTemplate from "../../../source/templates/03-Components/references/reference/references.hbs?raw";

export default {
  title: "Components/References/References",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(referencesTemplate);
    return template(args);
  },
};

export const Default = { args: {} };
