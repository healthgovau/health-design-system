import { compileTemplate } from "../../handlebars";
import decorators from "../../decorators";
import metadataTemplate from "../../../source/templates/03-Components/supplementary-content/metadata/metadata.hbs?raw";

export default {
  title: "Components/Supplementary content/Metadata",
  decorators,
  render: (args) => {
    const template = compileTemplate(metadataTemplate);
    return template(args);
  },
};

export const Default = { args: {} };
