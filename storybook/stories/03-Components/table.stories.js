import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import tableTemplate from "../../../source/templates/03-Components/table/table.hbs?raw";

export default {
  title: "Components/Table",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(tableTemplate);
    return template(args);
  },
};

export const Default = {
  args: {
    modifier: "",
  },
};
