import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import tabsTemplate from "../../../source/templates/05-Navigation/tabs/tabs.hbs?raw";
import tabsMobileScrollTemplate from "../../../source/templates/05-Navigation/tabs/tabs--mobile-scroll.hbs?raw";

export default {
  title: "Components/Navigation/Tabs",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(tabsTemplate);
    return template(args);
  },
};

export const Default = { args: {} };

export const MobileScroll = {
  args: {},
  render: (args) => {
    const template = compileTemplate(tabsMobileScrollTemplate);
    return template(args);
  },
};
