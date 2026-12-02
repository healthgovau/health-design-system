import { compileTemplate } from "../../handlebars";
import decorators from "../../decorators";
import separatorTemplate from "../../../source/templates/03-Components/separator/separator.hbs?raw";

export default {
  title: "Components/Separator",
  decorators,
  render: (args) => {
    const template = compileTemplate(separatorTemplate);
    return template(args);
  },
};

export const Default = { args: {} };
