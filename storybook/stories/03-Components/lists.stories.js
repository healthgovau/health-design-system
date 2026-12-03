import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import listsTemplate from "../../../source/templates/03-Components/lists/lists.hbs?raw";
import listsDefinitionListTemplate from "../../../source/templates/03-Components/lists/lists--definition-list.hbs?raw";

export default {
  title: "Components/Lists",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(listsTemplate);
    return template(args);
  },
};

export const Default = {
  args: {
    modifier: "",
  },
};

export const Large = {
  args: {
    ...Default.args,
    modifier: "list--large",
  },
};

export const LargePlain = {
  args: {
    ...Default.args,
    modifier: "list--large--plain",
  },
};

export const Checklist = {
  args: {
    ...Default.args,
    modifier: "list--large--checklist",
  },
};

export const DefinitionList = {
  args: {},
  render: (args) => {
    const template = compileTemplate(listsDefinitionListTemplate);
    return template(args);
  },
};
