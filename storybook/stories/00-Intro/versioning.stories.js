import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import versioningTemplate from "../../../source/templates/00-Intro/versioning/versioning.hbs?raw";

export default {
    title: "Versioning",
    decorators: [fullPageDecorator],
    parameters: {
        docs: { codePanel: false },
    },
    render: (args) => {
        const template = compileTemplate(versioningTemplate);
        return template(args);
    },
    tags: ["hide-addon-panel"],
};

export const Default = {
    name: "Versioning",
    args: {},
};
