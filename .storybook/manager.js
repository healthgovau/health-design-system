/**
 * Storybook UI configuration.
 */
import { createElement } from "react";
import { AddonPanel } from "storybook/internal/components";
import { addons, types, useParameter } from "storybook/manager-api";
import { defaultConfig } from "storybook-addon-tag-badges/manager-helpers";
import DOMPurify from "dompurify";
import { Marked } from "marked";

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
});
