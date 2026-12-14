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

async function renderStory(file, name, args) {
  const stories = await server.ssrLoadModule(
    `/storybook/stories/${file}.stories.js`,
  );
  const story = stories[name];
  return (story.render || stories.default.render)(args || story.args);
}

test("default card renders its configured and updated card data", async () => {
  const { Default } = await server.ssrLoadModule(
    "/storybook/stories/03-Components/card.stories.js",
  );
  const html = Default.render(Default.args);
  assert.match(html, /class="health-card__link" href="#">Card Title<\/a>/);
  assert.match(html, /Card content goes here\./);
  assert.match(html, /2024-06-05/);
  assert.match(html, /class="health-card__tag">Tag/);

  const updated = Default.render({
    card: { ...Default.args.card, title: "Updated title" },
  });
  assert.match(updated, /class="health-card__link" href="#">Updated title<\/a>/);
});

test("card variant notes are available to the notes panel", async () => {
  const { NotClickable, Borderless } = await server.ssrLoadModule(
    "/storybook/stories/03-Components/card.stories.js",
  );
  assert.equal(
    NotClickable.parameters.notes.trim(),
    "This card variant removes click focus from the whole card. This is to accommodate multiple links.",
  );
  assert.equal(
    Borderless.parameters.notes.trim(),
    "This card variant removes border and padding. The card operates as a container for elements without the visual prominence. Combining with `health-card--clickable` allows the whole card to remain clickable.",
  );
});

test("spacing variant notes are available to the notes panel", async () => {
  const { Default, StandardGap, StandardGapMobileOnly, StandardGapBottom } =
    await server.ssrLoadModule(
      "/storybook/stories/03-Components/spacing.stories.js",
    );
  assert.equal(
    Default.parameters.notes.trim(),
    "Default spacing applied to the body.",
  );
  assert.equal(
    StandardGap.parameters.notes.trim(),
    "Applies a gap above the content.",
  );
  assert.equal(
    StandardGapMobileOnly.parameters.notes.trim(),
    "Used on mobile when the grid stacks",
  );
  assert.equal(
    StandardGapBottom.parameters.notes.trim(),
    "Used on mobile when the grid stacks",
  );
});

test("nested variant contexts retain default image attributes", async () => {
  const html = await renderStory("image", "BorderLink");
  assert.match(html, /class="image--link image--border"/);
  assert.match(html, /width="800" height="450"/);
  assert.match(html, /data-src="\.\/images\/picsum-20-1865x1319.jpg"/);
});

test("native partials compose components with their explicit example data", async () => {
  const cards = await renderStory("band", "CardsResources");
  assert.equal((cards.match(/class="health-card /g) || []).length, 4);
  assert.match(cards, /class="health-card__link" href="#">[^<]+/);

  const imageCards = await renderStory("band", "CardsImage");
  assert.equal((imageCards.match(/class="health-card /g) || []).length, 5);
  assert.equal((imageCards.match(/health-card--horizontal/g) || []).length, 2);

  const videos = await renderStory("band", "VideoListing");
  assert.equal(
    (videos.match(/class="health-video__preview"/g) || []).length,
    3,
  );
  assert.match(videos, /data-src="\.\/images\/picsum-867-1280x720.jpg"/);
  assert.match(
    await renderStory("search", "Default"),
    /health-loading--search/,
  );
});

test("each story explicitly selects its alternate template", async () => {
  assert.match(await renderStory("step-indicator", "Numbered"), /<ol>/);
  assert.match(
    await renderStory("step-indicator", "Progress"),
    /data-counter-start="5"/,
  );
  assert.match(
    await renderStory("sub-header", "CampaignSecondary"),
    /health-sub-header__content--secondary/,
  );
  assert.match(await renderStory("video", "Preview"), /data-src="https:/);
});

test("header paths and explicitly composed dark navigation resolve", async () => {
  assert.match(
    await renderStory("header", "Default"),
    /src="\.\/images\/logo.svg"/,
  );
  const dark = await renderStory("header", "Dark");
  assert.match(dark, /src="\.\/images\/logo--reverse.svg"/);
  assert.match(dark, /au-main-nav--dark/);
});

test("example images resolve within a Storybook subdirectory", async () => {
  for (const name of [
    "00-Intro/home",
    "00-Intro/products-using-it",
    "00-Intro/colours-and-variables",
    "06-Templates/content-page",
  ]) {
    const stories = await server.ssrLoadModule(
      `/storybook/stories/${name}.stories.js`,
    );
    const html = stories.default.render(stories.Default.args);
    const paths = [...html.matchAll(/(?:src|href)="([^"]*\/images\/[^"]+)"/g)];
    assert.ok(paths.length > 0, `No example images found in ${name}`);
    for (const [, path] of paths) {
      const resolved = new URL(path, "https://example.test/guide/iframe.html");
      assert.ok(
        resolved.pathname.startsWith("/guide/images/"),
        `${name}: ${path}`,
      );
    }
  }
});

test("component data is supplied by the caller, not by another story's defaults", async () => {
  const first = compileTemplate("{{> @image image=image}}")({
    image: {
      url: "/explicit-image.jpg",
      width: 400,
      height: 225,
      ratio: 56.25,
    },
  });
  const second = await renderStory("image", "Border");
  assert.match(first, /width="400"/);
  assert.match(first, /data-src="\/explicit-image.jpg"/);
  assert.match(second, /width="800"/);
});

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

test("content page renders its components with explicit page data", async () => {
  const stories = await server.ssrLoadModule(
    "/storybook/stories/06-Templates/content-page.stories.js",
  );
  const html = stories.default.render(stories.Default.args);
  for (const fragment of [
    "Skip to main content",
    'src="./images/logo.svg"',
    "<h1>Tyrannosaurus</h1>",
    "On this page",
    "Accordion title",
    'class="health-figure',
    "Comparison of dinosaur sizes",
    'class="health-file"',
    "More than 20 almost-complete t rex skeletons",
    "Transcript",
    "Tyrannosaurus factsheet",
    "Tyrannosaurus video",
    "Dinosaur containment hotline",
    'class="health-dl"',
    "Long bone circumference and weight",
    'class="health-footnotes',
    'class="health-book-nav',
    'class="health-separator"',
    "health-field--inline",
    'class="au-side-nav"',
    "Is there anything wrong with this page?",
    'class="au-footer',
    "Back to top",
  ]) {
    assert.ok(html.includes(fragment), `Missing page component: ${fragment}`);
  }
  assert.match(html, /data-src="\.\/images\/picsum-20-1865x1319.jpg"/);
  assert.match(html, /data-src="https:\/\/picsum.photos\/id\/867\/800\/450"/);
  assert.match(html, /width="800" height="450"/);

  const updated = stories.default.render({
    ...stories.Default.args,
    subheader: { title: "Updated page", summary: "Updated summary" },
    image: { url: "/updated.jpg", width: 320, height: 180, ratio: 56.25 },
    inlineReferenceVideo: {
      image: { url: "/video-preview.jpg", width: 640, height: 360, ratio: 56.25 },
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
