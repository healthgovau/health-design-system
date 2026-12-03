import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import headingsSource from "../../../source/templates/02-Typography/headings/headings.hbs?raw";

const renderHeadings = compileTemplate(headingsSource);

export default {
  title: "Components/Typography/Headings",
  decorators: [componentDecorator],
  render: (args) => renderHeadings(args),
};

export const Default = {
  name: "Headings",
  args: {},
};
