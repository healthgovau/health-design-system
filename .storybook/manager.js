/**
 * Storybook UI configuration.
 */
import { addons } from "storybook/manager-api";

// Create work in progress status for Storybook.
addons.setConfig({
  status: {
    statuses: {
      wip: {
        background: "#f0ad4e",
        color: "#000000",
        description: "Work in progress",
      },
    },
    sidebarTags: "single",
  },
});
