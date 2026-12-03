import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import contentPageTemplate from "../../../source/templates/07-Templates/content-page/content-page.hbs?raw";
import contentPageQuickExitTemplate from "../../../source/templates/07-Templates/content-page/content-page--with-quick-exit.hbs?raw";
import videoConfig from "../../../source/templates/03-Components/video/video.config.json";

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
    header: {
      image: "logo.svg",
      searchForm: {
        placeholder: "Search this website",
        id: "search-field",
        global: true,
        searchLoading: {
          loading: { active: true },
          modifier: "health-loading--small health-loading--search",
          link: true,
        },
      },
      mainNav: {},
    },
    subheader: {
      title: "Tyrannosaurus",
      summary: `Tyrannosaurus is a genus of coelurosaurian theropod dinosaur. The species Tyrannosaurus rex (rex meaning "king" in Latin), often called T. rex or colloquially T-Rex, is one of the most well-represented of the large theropods.`,
    },
    backToTop: {
      isVisible: false,
    },
    field: {
      label: "Last updated",
      item: "20 June 2019",
      modifier: "health-field--inline",
    },
    accordionGroup: {
      title: "Accordion title",
      content:
        "Duis lacinia sed mi ornare vulputate. Nam dictum eros at orci finibus, quis porttitor ante viverra. Proin et posuere urna, ut placerat nulla. Nam iaculis commodo nulla, at eleifend urna rutrum at. Mauris id aliquet nibh, et porta quam. Cras iaculis lorem eget faucibus consectetur. Ut nec scelerisque tortor. Pellentesque consectetur massa sapien, non mattis justo hendrerit a. Nunc pulvinar nibh ut lectus lacinia pharetra.",
    },
    image: {
      url: "/images/picsum-20-1865x1319.jpg",
      width: 800,
      height: 450,
      ratio: 56.25,
    },
    callout: {
      content:
        "More than 20 almost-complete t rex skeletons have been found. The most perfect, nicknamed Sue, was unearthed in South Dakota, USA, 20 years ago.",
    },
    video: videoConfig.context,
    inlineReference: {
      image: {
        link: true,
        url: "/images/picsum-20-1865x1319.jpg",
        width: 800,
        height: 450,
        ratio: 56.25,
        modifier: "image--link image--border",
      },
    },
    inlineReferenceVideo: {
      image: videoConfig.context.image,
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
