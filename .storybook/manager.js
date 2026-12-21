/**
 * Storybook UI configuration.
 */
import { createElement } from "react";
import { AddonPanel } from "storybook/internal/components";
import { addons, types, useParameter } from "storybook/manager-api";
import { defaultConfig } from "storybook-addon-tag-badges/manager-helpers";
import DOMPurify from "dompurify";
import { Marked } from "marked";
import { version } from "../package.json";
import healthDesignSystemTheme from "./HealthDesignSystemTheme";

/**
 * Show the current version of the Health Design System in the UI sidebar.
 */
function processSidebarHeader() {
  document.querySelectorAll(".sidebar-header").forEach((header) => {
    if (!header) return;

    const sidebarHeaderWrapper = header.parentElement;

    if (sidebarHeaderWrapper.parentElement.classList.contains("hds-sidebar-header--processed")) return;

    // Create the logo element.
    const logo = document.createElement("img");
    logo.src = "./images/dhda-crest-stacked-16-9.png";
    logo.alt = "Health Design System Logo";
    logo.classList.add("hds-logo");

    const heading = header.querySelector(":scope > div");
    if (heading) {
      heading.classList.add("hds-heading");
      const link = heading.querySelector(":scope > a");
      link.insertAdjacentElement("afterbegin", logo);
    }

    const information = document.createElement("div");
    information.className = "hds-information";

    const versionInfo = document.createElement("div");
    versionInfo.classList.add("hds-version");
    versionInfo.textContent = `Version: ${version}`;
    information.appendChild(versionInfo);

    header.insertAdjacentElement("afterend", information);
    sidebarHeaderWrapper.parentElement.classList.add("hds-sidebar-header--processed");
  });
}

const versionObserver = new MutationObserver(processSidebarHeader);
versionObserver.observe(document.documentElement, { childList: true, subtree: true });
processSidebarHeader();

/**
 * Markdown-only parser: raw HTML in notes is escaped and shown as literal text.
 */
const markdown = new Marked({
  renderer: {
    html({ text }) {
      return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    },
  },
});

/**
 * Render the Notes panel in the Storybook UI.
 */
function NotesPanel({ active }) {
  const notes = useParameter("notes", "No notes for this story.");

  return createElement(
    AddonPanel,
    { active },
    createElement("div", {
      style: { padding: "1rem" },
      dangerouslySetInnerHTML: {
        __html: DOMPurify.sanitize(markdown.parse(notes)),
      },
    }),
  );
}

addons.register("health/notes", () => {
  addons.add("health/notes/panel", {
    type: types.PANEL,
    title: "Notes",
    render: ({ active }) => createElement(NotesPanel, { active }),
  });
});

/**
 * Define the WIP tag for Storybook stories.
 */
addons.setConfig({
  layout: {
    navSize: 380,
    recentVisibleSizes: {
      navSize: 380,
    },
  },
  layoutCustomisations: {
    showPanel({ storyId, index }, defaultValue) {
      return index?.[storyId]?.tags?.includes("hide-addon-panel")
        ? false
        : defaultValue;
    },
  },
  tagBadges: [
    {
      tags: "wip",
      badge: {
        text: "WIP",
        style: { backgroundColor: "#f0ad4e", color: "#000000" },
        tooltip: "Work in progress",
      },
    },
    ...defaultConfig,
  ],
  theme: healthDesignSystemTheme,
});
