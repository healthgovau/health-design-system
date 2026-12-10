import assert from "node:assert/strict";
import { test } from "node:test";
import { ESLint } from "eslint";

test("ESLint retains Prettier formatting for JavaScript and YAML", async () => {
  const eslint = new ESLint({ fix: true });
  const [javascript] = await eslint.lintText(
    "const value={text:'hello'}\nexport default value\n",
    { filePath: "storybook/stories/check.stories.js" },
  );
  const [yaml] = await eslint.lintText("example:\n  key: 'value'\n", {
    filePath: "playwright/check.yml",
  });

  assert.equal(
    javascript.output,
    'const value = { text: "hello" };\nexport default value;\n',
  );
  assert.equal(yaml.output, 'example:\n  key: "value"\n');
  assert.equal(javascript.errorCount, 0);
  assert.equal(yaml.errorCount, 0);
});

test("Storybook raw imports are ignored while missing imports are reported", async () => {
  const eslint = new ESLint();
  const [raw] = await eslint.lintText(
    'import template from "./missing.hbs?raw";\nexport default template;\n',
    { filePath: "storybook/stories/check.stories.js" },
  );
  const [missing] = await eslint.lintText(
    'import template from "./missing-file";\nexport default template;\n',
    { filePath: "storybook/stories/check.stories.js" },
  );

  assert.ok(
    !raw.messages.some(
      (message) => message.ruleId === "import-x/no-unresolved",
    ),
  );
  assert.ok(
    missing.messages.some(
      (message) => message.ruleId === "import-x/no-unresolved",
    ),
  );
});

test("unused catch bindings remain allowed", async () => {
  const eslint = new ESLint();
  const [result] = await eslint.lintText(
    'try { throw new Error("x"); } catch (error) { throw new Error("failed"); }\n',
    { filePath: "storybook/stories/check.stories.js" },
  );

  assert.ok(
    !result.messages.some((message) => message.ruleId === "no-unused-vars"),
  );
});
