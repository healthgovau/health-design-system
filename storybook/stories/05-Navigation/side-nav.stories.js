import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import sideNavTemplate from "../../../source/templates/05-Navigation/side-nav/side-nav.hbs?raw";
import sideNavAccordionTemplate from "../../../source/templates/05-Navigation/side-nav/side-nav--accordion.hbs?raw";

export default {
  title: "Components/Navigation/Side navigation",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(sideNavTemplate);
    return template(args);
  },
};

export const Default = { args: {} };

export const Accordion = {
  args: {},
  render: (args) => {
    const template = compileTemplate(sideNavAccordionTemplate);
    return template(args);
  },
};
