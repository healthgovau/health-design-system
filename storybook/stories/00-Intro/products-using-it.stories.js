import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import productsUsingItTemplate from "../../../source/templates/00-Intro/products-using-it/products-using-it.hbs?raw";

export default {
  title: "Products Using It",
  decorators: [fullPageDecorator],
  parameters: {
    docs: { codePanel: false },
  },
  render: (args) => {
    const template = compileTemplate(productsUsingItTemplate);
    return template(args);
  },
  tags: ["hide-addon-panel"],
};

export const Default = {
  name: "Products Using It",
  args: {},
};
