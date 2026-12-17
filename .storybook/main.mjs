/**
 * Storybook project configuration file.
 *
 * Defines project setup—story globs, enabled addons, framework/builder options,
 * and server/build configuration.
 */
const config = {
  core: {
    allowedHosts: ["host.docker.internal"],
    disableTelemetry: true,
  },
  stories: [
    "../storybook/stories/**/*.stories.js",
    "../storybook/stories/**/*.mdx",
  ],
  storySorts: [
    {
      method: "alphabetical",
      order: [
        "Home",
        "Who should use it?",
        "Getting started",
        "Principles",
        "Versioning",
        "Colours and variables",
        "Products Using It",
        "Components",
        "Templates",
        [
          "Content Page",
          "Landing Page",
          "Campaign Page",
          "Listing Page",
          "Form Page",
          "Search Page",
        ],
      ],
    },
  ],
  addons: [
    "storybook-addon-tag-badges",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
  ],
  framework: {
    name: "@storybook/html-vite",
    options: {},
  },
  staticDirs: ["../public"],
};

export default config;
