import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import footerTemplate from "../../../source/templates/03-Components/page-regions/footer/footer.hbs?raw";

export default {
  title: "Components/Page regions/Footer",
  parameters: { layout: "fullscreen" },
  decorators: [fullPageDecorator],
  render: (args) => {
    const template = compileTemplate(footerTemplate);
    return template(args);
  },
};

export const Default = { args: {} };
