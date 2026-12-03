import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import bookNavTemplate from "../../../source/templates/06-Navigation/book-nav/book-nav.hbs?raw";

export default {
  title: 'Components/Navigation/Book Nav',
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(bookNavTemplate);
    return template(args);
  },
};

export const Default = {
  args: {
    title: "Book Navigation",
    label: "Book Navigation",
  },
};
