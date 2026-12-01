import { compileTemplate } from "../../handlebars";
import decorators from "../../decorators";
import footnotesTemplate from "../../../source/templates/03-Components/supplementary-content/footnotes/footnotes.hbs?raw";

export default {
  title: "Components/Supplementary content/Footnotes",
  decorators: decorators,
  render: (args) => {
    const template = compileTemplate(footnotesTemplate);
    return template(args);
  },
};

export const Default = { args: {} };
