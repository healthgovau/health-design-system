import { compileTemplate } from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import subHeaderTemplate from "../../../source/templates/03-Components/page-regions/sub-header/sub-header.hbs?raw";
import subHeaderLightTemplate from "../../../source/templates/03-Components/page-regions/sub-header/sub-header--light.hbs?raw";
import subHeaderCampaignTemplate from "../../../source/templates/03-Components/page-regions/sub-header/sub-header--campaign.hbs?raw";

export default {
  title: "Components/Page regions/Sub header",
  parameters: {
    layout: "fullscreen",
  },
  decorators: [fullPageDecorator],
  render: (args) => {
    const template = compileTemplate(subHeaderTemplate);
    return template(args);
  },
};

export const Default = {
  name: "Dark",
  args: {
    title: "Page title",
    summary:
      "Mauris quis lacinia neque. Nullam tellus sapien, fringilla pharetra ligula et, vulputate luctus erat. Sed ac nibh lacinia, porta justo ac, dignissim dolor.",
    callout: "",
    image: "",
    color: "",
  },
};

export const Light = {
  args: {
    ...Default.args,
    summary:
      "Mauris quis lacinia neque. Nullam tellus sapien, fringilla pharetra ligula et, vulputate luctus erat. Sed ac nibh lacinia, porta justo ac, dignissim dolor.",
  },
  render: (args) => {
    const template = compileTemplate(subHeaderLightTemplate);
    return template(args);
  },
};

export const Campaign = {
  args: {
    ...Default.args,
    title: "Campaign title",
    summary:
      "Mauris quis lacinia neque. Nullam tellus sapien, fringilla pharetra ligula et, vulputate luctus erat. Sed ac nibh lacinia, porta justo ac, dignissim dolor.",
    callout: "Callout button",
    image: "./images/picsum-867-1920x700.jpg",
    color: "",
  },
  render: (args) => {
    const template = compileTemplate(subHeaderCampaignTemplate);
    return template(args);
  },
};
