import { compileTemplate } from "../../handlebars";
import decorators from "../../decorators";
import loadingTemplace from "../../../source/templates/03-Components/_loading/loading.hbs?raw";

export default {
  title: "Components/Loading",
  tags: ["wip"],
  decorators,
  render: (args) => {
    const template = compileTemplate(loadingTemplace);
    return template(args);
  },
};

export const Default = {
  args: {
    active: true,
    modifier: "",
  },
};

export const Small = {
  args: {
    ...Default.args,
    modifier: "health-loading--small",
  },
};

export const Search = {
  args: {
    ...Default.args,
    modifier: "health-loading--small health-loading--search",
  },
};
