// Let Vite discover stories recursively so callers don't depend on folder layout.
const storyLoaders = import.meta.glob("./stories/**/*.stories.js");

let storiesPromise;

/**
 * Load the discovered story modules once for reuse by title-based lookups.
 * @returns {Promise<Array<{ file: string, module: Record<string, unknown> }>>}
 *   Loaded modules paired with their paths relative to the Vite glob.
 */
async function getStories() {
  storiesPromise ??= Promise.all(
    Object.entries(storyLoaders).map(async ([file, load]) => ({
      file,
      module: await load(),
    })),
  );
  return storiesPromise;
}

/**
 * Find the unique story module whose default export has the requested title.
 *
 * @throws {Error} If no module or multiple modules match the title.
 * @param {string} title Storybook title to match against each module's default export.
 * @returns {Promise<Record<string, unknown>>} The matching Vite module namespace.
 */
export async function getStoryModule(title) {
  const matches = (await getStories()).filter(
    ({ module }) => module.default?.title === title,
  );

  if (matches.length === 0) {
    throw new Error(`No story module found with title "${title}".`);
  }
  if (matches.length > 1) {
    throw new Error(
      `Multiple story modules found with title "${title}": ${matches
        .map(({ file }) => file)
        .join(", ")}`,
    );
  }

  return matches[0].module;
}

/**
 * Return a story module together with one of its named CSF story exports.
 *
 * @throws {Error} If the story export is not found in the module.
 * @param {string} title Storybook title identifying the module.
 * @param {string} exportName Name of the story export to retrieve.
 * @returns {Promise<{ module: Record<string, unknown>, story: Record<string, unknown> }>}
 *   The module namespace and the selected story export.
 */
export async function getStory(title, exportName) {
  const module = await getStoryModule(title);
  if (!Object.hasOwn(module, exportName)) {
    throw new Error(
      `Story "${exportName}" was not found in module "${title}".`,
    );
  }

  return { module, story: module[exportName] };
}

/**
 * Render a named story using its own renderer or the module's default renderer.
 *
 * @throws {Error} If the story export is not found or has no render function.
 * @param {string} title Storybook title identifying the module.
 * @param {string} exportName Name of the story export to render.
 * @param {Record<string, unknown>} [args] Arguments to pass to the renderer;
 *   defaults to the story's configured args.
 * @returns {Promise<string>} The rendered story HTML.
 */
export async function renderStory(title, exportName, args) {
  const { module, story } = await getStory(title, exportName);
  // CSF variants can override the default component renderer.
  const render = story.render ?? module.default.render;
  if (typeof render !== "function") {
    throw new Error(
      `Story "${exportName}" in "${title}" has no render function.`,
    );
  }

  return render(args ?? story.args);
}
