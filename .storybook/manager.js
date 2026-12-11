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
function showVersion() {
  document.querySelectorAll(".sidebar-header").forEach((header) => {
    const logo = header.querySelector('img[alt="Health Design System"]');
    const link = logo?.closest("a");
    const brandArea = link?.parentElement;

    if (!brandArea || brandArea.querySelector(".hds-version")) return;

    brandArea.classList.add("hds-brand-area");

    const label = document.createElement("span");
    label.className = "hds-version";
    label.textContent = `Version ${version}`;
    link.after(label);
  });
}

const observer = new MutationObserver(showVersion);
observer.observe(document.documentElement, { childList: true, subtree: true });
showVersion();

// Markdown-only parser: raw HTML in notes is escaped and shown as literal text.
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

  return createElement(AddonPanel, { active }, createElement("div", {
    style: { padding: "1rem" },
    dangerouslySetInnerHTML: {
      __html: DOMPurify.sanitize(markdown.parse(notes)),
    },
  }));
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
