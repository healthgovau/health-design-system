import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import formPageTemplate from "../../../source/templates/07-Templates/form-page/form-page.hbs?raw";
import formPageStickyButtonTemplate from "../../../source/templates/07-Templates/form-page/form-page--sticky-button.hbs?raw";
import { Default as Header } from "../03-Components/header.stories";
import { Default as SubHeader } from "../03-Components/sub-header.stories";
import { Default as Video } from "../03-Components/video.stories";

export default {
  title: "Templates/Form Page",
  decorators: [fullPageDecorator],
  render: (args) => {
    const template = compileTemplate(formPageTemplate);
    return template(args);
  },
};

export const Default = {
  args: {
    header: {
      ...Header.args,
    },
    video: {
      ...Video.args,
    },
    releaseStatus: {
      status: "launch",
      label: "Launch",
    },
    subheader: {
      ...SubHeader.args,
    },
    backToTop: {
      isVisible: false,
    },
    button: {
      title: "Submit",
    },
    select: {
      label: "My least favourite animal is:",
    },
    textArea: {
      label: "Feedback",
    },
    textCounter: {
      label: "Email address",
    },
    radios: {
      label: "Is this feedback for:",
    },
    checkboxes: {
      label: "My favourite animals are:",
    },
    error: false,
  },
};

export const Error = {
  args: {
    ...Default.args,
    error: true,
  },
};

export const StickyButton = {
  args: {
    ...Default.args,
    button: {
      title: "Register for webinar",
    },
    subheader: {
      title: "Vaccinations and outbreak preparedness",
      summary: `Residential aged care providers must minimise infection-related risks. This means preparing for and managing infectious disease outbreaks and providing access to timely vaccinations. This webinar helps providers and workers prepare and manage outbreaks and organise vaccination clinics.`,
    },
  },
  render: (args) => {
    const template = compileTemplate(formPageStickyButtonTemplate);
    return template(args);
  },
};
