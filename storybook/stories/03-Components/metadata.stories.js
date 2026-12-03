import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import metadataTemplate from "../../../source/templates/03-Components/supplementary-content/metadata/metadata.hbs?raw";

export default {
  title: "Components/Supplementary content/Metadata",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(metadataTemplate);
    return template(args);
  },
};

export const Default = { args: {} };
