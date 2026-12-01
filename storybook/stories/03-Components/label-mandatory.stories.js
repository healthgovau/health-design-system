import { compileTemplate } from "../../handlebars";
import decorators from "../../decorators";
import labelMandatoryTemplate from "../../../source/templates/03-Components/form-controls/label-mandatory/label-mandatory.hbs?raw";

export default {
  title: "Components/Form Controls/Label mandatory",
  decorators,
  render: (args) => {
    const template = compileTemplate(labelMandatoryTemplate);
    return template(args);
  },
};

export const Default = { args: {} };
