import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import abbreviationsTemplate from "../../../source/templates/02-Typography/abbreviations/abbreviations.hbs?raw";

const renderAbbreviations = compileTemplate(abbreviationsTemplate);

export default {
  title: "Components/Typography/Abbreviations",
  decorators: [componentDecorator],
  render: (args) => renderAbbreviations(args),
};

export const Default = {
  name: "Abbreviations",
  args: {},
};
