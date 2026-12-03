import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import referencesTemplate from "../../../style-guide/components/01-components/references/reference/references.hbs?raw";

export default {
  title: "Components/References/References",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(referencesTemplate);
    return template(args);
  },
};

export const Default = { args: {} };
