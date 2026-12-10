import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import inpageNavTemplate from "../../../source/templates/03-Components/navigation/inpage-nav/inpage-nav.hbs?raw";
import inpageNavDynamicTemplate from "../../../source/templates/03-Components/navigation/inpage-nav/inpage-nav--dynamic.hbs?raw";

export default {
  title: "Components/Navigation/Inpage navigation",
  decorators: [componentDecorator],
};

export const Default = {
  args: {},
  render: (args) => {
    const template = compileTemplate(inpageNavTemplate);
    return template(args);
  },
};

export const Dynamic = {
  args: {},
  render: (args) => {
    const template = compileTemplate(inpageNavDynamicTemplate);
    return template(args);
  },
};
