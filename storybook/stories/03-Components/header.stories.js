import compileTemplate from "../../handlebars";
import { fullPageDecorator } from "../../decorators";
import headerTemplate from "../../../source/templates/03-Components/page-regions/header/header.hbs?raw";
import headerWithSiteTitleTemplate from "../../../source/templates/03-Components/page-regions/header/01-header--with-site-title.hbs?raw";
import headerSimpleTemplate from "../../../source/templates/03-Components/page-regions/header/02-header--simple.hbs?raw";
import headerDarkTemplate from "../../../source/templates/03-Components/page-regions/header/03-header--dark.hbs?raw";
import headerAlignedTemplate from "../../../source/templates/03-Components/page-regions/header/_02-header--aligned.hbs?raw";
import headerBrandNameLockupTemplate from "../../../source/templates/03-Components/page-regions/header/header--brand-name-lockup.hbs?raw";
import headerBrandNameWithSublineTemplate from "../../../source/templates/03-Components/page-regions/header/header--brand-name-with-subline.hbs?raw";
import headerDualLogoLockupTemplate from "../../../source/templates/03-Components/page-regions/header/header--dual-logo-lockup.hbs?raw";

export default {
  title: "Components/Page regions/Header",
  parameters: { layout: "fullscreen" },
  decorators: [fullPageDecorator],
  render: (args) => {
    const template = compileTemplate(headerTemplate);
    return template(args);
  },
};

export const Default = {
  args: {
    title: "Site title",
    tagline: "Optional tagline for the website or product",
    image: "logo.svg",
    searchForm: {
      placeholder: "Search this website",
      id: "search-field",
      global: true,
      searchLoading: {
        loading: {
          active: true,
        },
        modifier: "health-loading--small health-loading--search",
        link: true,
      },
    },
    mainNav: {},
  },
};

export const WithSiteTitle = {
  tags: ["wip"],
  args: {
    ...Default.args,
  },
  render: (args) => {
    const template = compileTemplate(headerWithSiteTitleTemplate);
    return template(args);
  },
};

export const Simple = {
  args: {
    ...Default.args,
  },
  render: (args) => {
    const template = compileTemplate(headerSimpleTemplate);
    return template(args);
  },
};

export const Dark = {
  tags: ["wip"],
  args: {
    ...Default.args,
    image: "DoHCrest-white.png",
  },
  render: (args) => {
    const template = compileTemplate(headerDarkTemplate);
    return template(args);
  },
};

export const Aligned = {
  tags: ["wip"],
  args: {
    ...Default.args,
  },
  render: (args) => {
    const template = compileTemplate(headerAlignedTemplate);
    return template(args);
  },
};

export const BrandNameLockup = {
  args: {
    ...Default.args,
  },
  render: (args) => {
    const template = compileTemplate(headerBrandNameLockupTemplate);
    return template(args);
  },
};

export const BrandNameWithSubline = {
  args: {
    ...Default.args,
  },
  render: (args) => {
    const template = compileTemplate(headerBrandNameWithSublineTemplate);
    return template(args);
  },
};

export const DualLogoLockup = {
  args: {
    ...Default.args,
  },
  render: (args) => {
    const template = compileTemplate(headerDualLogoLockupTemplate);
    return template(args);
  },
};
