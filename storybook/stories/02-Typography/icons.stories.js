import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import iconsSource from "../../../source/templates/02-Typography/icons/icons.hbs?raw";

const renderIcons = compileTemplate(iconsSource);

export default {
  title: "Components/Typography/Icons",
  decorators: [componentDecorator],
  render: (args) => renderIcons(args),
};

export const Default = {
  name: "Icons",
  args: {},
};
