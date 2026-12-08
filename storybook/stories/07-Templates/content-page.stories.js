import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import contentPageTemplate from "../../../source/templates/07-Templates/content-page/content-page.hbs?raw";
import contentPageQuickExitTemplate from "../../../source/templates/07-Templates/content-page/content-page--with-quick-exit.hbs?raw";
import { Default as AccordionGroup } from "../03-Components/accordion-group.stories";
import { Default as Callout } from "../03-Components/callout.stories";
import { Default as Header } from "../03-Components/header.stories";
import {
  Contact as InlineReferenceContact,
  Default as InlineReference,
  Video as InlineReferenceVideo
} from "../03-Components/inline-reference.stories";
import { Default as BookNav } from "../06-Navigation/book-nav.stories";
import { DefinitionList } from "../03-Components/lists.stories";
import { Default as References } from "../03-Components/references.stories";
import { Default as SubHeader } from "../03-Components/sub-header.stories";
import { Default as Video } from "../03-Components/video.stories";

export default {
  title: "Templates/Content Page",
  decorators: [fullPageDecorator],
  render: (args) => {
    const template = compileTemplate(contentPageTemplate);
    return template(args);
  },
};

export const Default = {
  args: {
    accordionGroup: {
      ...AccordionGroup.args,
    },
    backToTop: {
      isVisible: false,
    },
    bookNav: {
      ...BookNav.args,
    },
    callout: {
      ...Callout.args,
    },
    definitionList: {
      ...DefinitionList.args,
    },
    field: {
      label: "Last updated",
      item: "20 June 2019",
      modifier: "health-field--inline",
    },
    header: {
      ...Header.args,
    },
    image: {
      url: "/images/picsum-20-1865x1319.jpg",
      width: 800,
      height: 450,
      ratio: 56.25,
    },
    inlineReference: {
      ...InlineReference.args,
    },
    inlineReferenceContact: {
      ...InlineReferenceContact.args,
    },
    inlineReferenceVideo: {
      ...InlineReferenceVideo.args,
    },
    references: {
      ...References.args,
    },
    subheader: {
      ...SubHeader.args,
    },
    video: {
      ...Video.args,
    },
  },
};

export const WithQuickExit = {
  args: {
    ...Default.args,
    textArea: { label: "Feedback" },
  },
  render: (args) => {
    const template = compileTemplate(contentPageQuickExitTemplate);
    return template(args);
  },
};
