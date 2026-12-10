/**
 * Storybook project configuration file.
 *
 * Defines project setup—story globs, enabled addons, framework/builder options,
 * and server/build configuration.
 */
const config = {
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
        "Base",
        "Components",
        ["Content Page"],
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
