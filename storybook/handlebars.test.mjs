import assert from "node:assert/strict";
import { after, test } from "node:test";
// eslint-disable-next-line import-x/no-unresolved -- Vite uses package exports.
import { createServer } from "vite";

const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
after(() => server.close());

const { default: compileTemplate } = await server.ssrLoadModule(
  "/storybook/handlebars.js",
);
const { getStory, getStoryModule, renderStory } = await server.ssrLoadModule(
  "/storybook/story-test-utils.js",
);

/**
 * Check that new arguments change the rendered card title.
 */
test("card story accepts updated title args", async () => {
  const { story: Default } = await getStory("Components/Card", "Default");
  const updated = await renderStory("Components/Card", "Default", {
    ...Default.args,
    title: "Updated title",
  });
  assert.match(
    updated,
    /class="health-card__link" href="#">Updated title<\/a>/,
  );
});

/**
 * Check that example image URLs work when Storybook is served from a
 * subdirectory.
 */
test("example images resolve within a Storybook subdirectory", async () => {
  await Promise.all(
    [
      "Home",
      "Products Using It",
      "Colours and variables",
      "Templates/Content Page",
    ].map(async (title) => {
      const stories = await getStoryModule(title);
      const html = stories.default.render(stories.Default.args);
      const paths = [
        ...html.matchAll(/(?:src|href)="([^"]*\/images\/[^"]+)"/g),
      ];
      assert.ok(paths.length > 0, `No example images found in ${title}`);
      paths.forEach(([, path]) => {
        const resolved = new URL(
          path,
          "https://example.test/guide/iframe.html",
        );
        assert.ok(
          resolved.pathname.startsWith("/guide/images/"),
          `${title}: ${path}`,
        );
      });
    }),
  );
});

/**
 * Check that a partial uses the image data passed to it, not another story's
 * defaults.
 */
test("component data is supplied by the caller, not by another story's defaults", async () => {
  const first = compileTemplate("{{> @image image}}")({
    image: {
      url: "/explicit-image.jpg",
      width: 400,
      height: 225,
      ratio: 56.25,
    },
  });
  const second = await renderStory("Components/Image", "Border");
  assert.match(first, /width="400"/);
  assert.match(first, /data-src="\/explicit-image.jpg"/);
  assert.match(second, /width="800"/);
});

/**
 * Check that registering a partial for one template does not affect other
 * templates.
 */
test("partial registrations are local to each compiled template", () => {
  const render = compileTemplate("{{> @example child}}", {
    "@example": "<strong>{{label}}</strong>",
  });
  assert.equal(
    render({ label: "Parent", child: { label: "Child" } }),
    "<strong>Child</strong>",
  );
  assert.equal(render({ label: "Parent", child: {} }), "<strong></strong>");
  assert.throws(
    () => compileTemplate("{{> @example child}}")({ child: {} }),
    /partial @example could not be found/,
  );
});

/**
 * Check that page overrides reach child components and the quick-exit variant
 * renders.
 */
test("content page passes updated data to its components", async () => {
  const stories = await getStoryModule("Templates/Content Page");
  const updated = stories.default.render({
    ...stories.Default.args,
    subheader: { title: "Updated page", summary: "Updated summary" },
    image: { url: "/updated.jpg", width: 320, height: 180, ratio: 56.25 },
    inlineReferenceVideo: {
      image: {
        url: "/video-preview.jpg",
        width: 640,
        height: 360,
        ratio: 56.25,
      },
    },
  });
  assert.match(updated, /<h1>Updated page<\/h1>/);
  assert.match(updated, /width="320" height="180" data-src="\/updated.jpg"/);
  assert.match(
    updated,
    /width="640" height="360" data-src="\/video-preview.jpg"/,
  );
  assert.doesNotThrow(() => stories.default.render(stories.WithQuickExit.args));
});
