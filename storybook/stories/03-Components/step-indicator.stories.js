import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import stepIndicatorTemplate from "../../../source/templates/03-Components/step-indicator/step-indicator.hbs?raw";
import stepIndicatorProgressTemplate from "../../../source/templates/03-Components/step-indicator/step-indicator--progress.hbs?raw";
import numberedNotes from "./step-indicator--numbered.notes.md?raw";
import progressNotes from "./step-indicator--progress.notes.md?raw";

export default {
  title: "Components/Step indicator",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(stepIndicatorTemplate);
    return template(args);
  },
};

export const Default = {
  args: {
    title: "Simple steps",
    desc: "The default step timeline uses empty nodes to indicate steps.",
    type: "ul",
    modifier: "",
  },
};

export const Numbered = {
  parameters: {
    notes: numberedNotes,
  },
  args: {
    ...Default.args,
    modifier: "health-steps--numbered",
    title: "Numbered steps",
    desc: "This variant uses an ordered list to create semantically correct numbered steps.",
    type: "ol",
  },
};

export const Progress = {
  parameters: {
    notes: progressNotes,
  },
  args: {
    ...Default.args,
    modifier: "health-steps--status",
    title: "Progress steps",
    desc: "This variant uses icons to indicate upcoming, current and completed steps.",
    type: "ul",
  },
  render: (args) => {
    const template = compileTemplate(stepIndicatorProgressTemplate);
    return template(args);
  },
};
