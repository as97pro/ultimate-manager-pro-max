// Smoke tests for Ultimate Manager Pro Max.
// Run from the repository root:  node --test tests/app.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "index.html"), "utf8");

function inlineScript(source) {
  const start = source.lastIndexOf("<script>");
  const end = source.indexOf("</script>", start);
  assert.ok(start >= 0 && end > start, "inline <script> block exists");
  return source.slice(start + "<script>".length, end);
}
const js = inlineScript(html);

test("inline script is syntactically valid", () => {
  new vm.Script(js, { filename: "index.html#inline" });
});

test("esc() escapes every HTML-significant character exactly once", () => {
  const m = js.match(/function esc\(s\) \{[^\n]*\}/);
  assert.ok(m, "esc() is defined");
  const esc = new Function(`'use strict'; ${m[0]}; return esc;`)();
  assert.equal(esc(`<img src="x" onerror='y'>&`), "&lt;img src=&quot;x&quot; onerror=&#39;y&#39;&gt;&amp;");
  assert.equal(esc(esc("<")), "&amp;lt;", "no double-encoding bug");
  assert.equal(esc(""), "");
  assert.equal(esc(null), "");
  assert.equal(esc("نص عربي طبيعي"), "نص عربي طبيعي");
});

test("AI_CHAT_STATE initialization is null-safe before DB loads", () => {
  assert.match(js, /geminiKey: \(DB && DB\.settings && DB\.settings\.geminiKey\)/);
  assert.match(js, /apiMode: \(DB && DB\.settings && DB\.settings\.aiApiMode\)/);
  assert.ok(!/geminiKey: \(DB\.settings/.test(js), "no unguarded DB.settings access");
});

test("viewport allows pinch zoom", () => {
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1\.0">/);
  assert.ok(!html.includes("user-scalable=no"));
  assert.ok(!html.includes("maximum-scale=1.0"));
});

test("social meta and inline favicon are present", () => {
  assert.match(html, /<meta property="og:image" content="https:\/\/as97pro\.github\.io\/ultimate-manager-pro-max\/screenshot\.png">/);
  assert.match(html, /<link rel="icon" href="data:image\/svg\+xml,/);
  assert.match(html, /<meta name="description" content="[^"]+">/);
});

test("no hardcoded credentials in shipped files", () => {
  for (const f of ["index.html", "README.md", "LICENSE"]) {
    const text = readFileSync(join(root, f), "utf8");
    assert.ok(!/AIza[0-9A-Za-z_-]{30,}/.test(text), `no Google API key in ${f}`);
    assert.ok(!/gh[pousr]_[A-Za-z0-9]{30,}/.test(text), `no GitHub token in ${f}`);
  }
});

test("restore file inputs use unique ids", () => {
  assert.equal((html.match(/id="restoreFile"/g) || []).length, 1, "only the topbar input keeps restoreFile");
  assert.match(html, /restoreFileSettings/, "settings page input has its own id");
});

test("README assets and license exist", () => {
  const readme = readFileSync(join(root, "README.md"), "utf8");
  for (const asset of ["screenshot.png", "pos.png", "LICENSE"]) {
    assert.ok(existsSync(join(root, asset)), `${asset} exists`);
    assert.ok(readme.includes(asset), `README references ${asset}`);
  }
});
