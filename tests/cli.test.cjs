const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { test } = require("node:test");

function setup(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "healthds-cli-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const bin = path.join(root, "package", "bin");
  const docs = path.join(root, "package", "docs");
  const cwd = path.join(root, "project");
  fs.mkdirSync(bin, { recursive: true });
  fs.mkdirSync(cwd);
  fs.copyFileSync(path.join(__dirname, "../bin/cli.js"), path.join(bin, "cli.js"));
  return { cli: path.join(bin, "cli.js"), docs, cwd };
}

function run(cli, cwd, command) {
  return spawnSync(process.execPath, [cli, command], { cwd, encoding: "utf8" });
}

test("build-guide copies the guide and overwrites existing files without copying dotfiles", (t) => {
  const { cli, docs, cwd } = setup(t);
  fs.mkdirSync(path.join(docs, "assets"), { recursive: true });
  fs.mkdirSync(path.join(docs, ".hidden"));
  fs.writeFileSync(path.join(docs, "index.html"), "guide");
  fs.writeFileSync(path.join(docs, "assets", "style.css"), "style");
  fs.writeFileSync(path.join(docs, ".gitkeep"), "");
  fs.writeFileSync(path.join(docs, ".hidden", "secret"), "hidden");
  const dest = path.join(cwd, "hds_style_guide");
  fs.mkdirSync(dest);
  fs.writeFileSync(path.join(dest, "index.html"), "old");

  const result = run(cli, cwd, "build-guide");

  assert.equal(result.status, 0, result.stderr);
  assert.equal(fs.readFileSync(path.join(dest, "index.html"), "utf8"), "guide");
  assert.equal(fs.readFileSync(path.join(dest, "assets", "style.css"), "utf8"), "style");
  assert.equal(fs.existsSync(path.join(dest, ".gitkeep")), false);
  assert.equal(fs.existsSync(path.join(dest, ".hidden")), false);
});

test("build-guide fails when the source guide is missing", (t) => {
  const { cli, cwd } = setup(t);
  const result = run(cli, cwd, "build-guide");

  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /ENOENT/);
});

test("build-guide fails when the guide has no index", (t) => {
  const { cli, docs, cwd } = setup(t);
  fs.mkdirSync(docs, { recursive: true });
  const result = run(cli, cwd, "build-guide");

  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Style Guide Build failed/);
});
