import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import listingTemplate from "../../../source/templates/03-Components/listing/listing.hbs?raw";
import listingCompactTemplate from "../../../source/templates/03-Components/listing/listing--compact.hbs?raw";
import listingPublicationTemplate from "../../../source/templates/03-Components/listing/_listing-publication.hbs?raw";
import listingVideoTemplate from "../../../source/templates/03-Components/listing/_listing-video.hbs?raw";

export default {
  title: "Components/Listing",
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(listingTemplate);
    return template(args);
  },
};

export const Default = {
  args: {
    publicationImage: {
      link: true,
      url: "./images/picsum-20-1865x1319.jpg",
      width: 800,
      height: 450,
      ratio: 56.25,
      modifier: "image--link image--border",
    },
    videoImage: {
      link: true,
      url: "./images/picsum-867-800x450.jpg",
      ratio: 56.25,
      modifier: "image--link image--border",
      width: 800,
      height: 450,
    },
  },
};

export const Compact = {
  args: {
    ...Default.args,
  },
  render: (args) => {
    const template = compileTemplate(listingCompactTemplate);
    return template(args);
  },
};

export const Publication = {
  args: {
    ...Default.args,
    image: {
      link: true,
      url: "./images/picsum-20-1865x1319.jpg",
      width: 800,
      height: 450,
      ratio: 56.25,
      modifier: "image--link image--border",
    },
  },
  render: (args) => {
    const template = compileTemplate(listingPublicationTemplate);
    return template(args);
  },
};

export const Video = {
  args: {
    image: {
      link: true,
      url: "./images/picsum-867-800x450.jpg",
      ratio: 56.25,
      modifier: "image--link image--border",
      width: 800,
      height: 450,
    },
  },
  render: (args) => {
    const template = compileTemplate(listingVideoTemplate);
    return template(args);
  },
};
