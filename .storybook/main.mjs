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
  addons: [
    "@etchteam/storybook-addon-status",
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
