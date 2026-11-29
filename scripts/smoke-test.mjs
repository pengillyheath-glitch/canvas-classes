import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const js = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
assert.deepEqual([...new Set(duplicates)], [], "HTML IDs must be unique");

const idSet = new Set(ids);
const internalLinks = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
const brokenLinks = internalLinks.filter((id) => !idSet.has(id));
assert.deepEqual(brokenLinks, [], "Every in-page navigation link must have a destination");

for (const id of [
  "foundations",
  "chapter-seven",
  "chapter-eight",\n  "chapter-nine",\n  "chapter-ten",
  "chapter-seven-formulas",
  "chapter-eight-formulas",
  "practice",
  "knowledge-quiz",
  "test-selector",
  "chapter8-check",
  "chapter8-reset",
  "sample-mean",
  "sample-size",
  "population-sd",
  "lab-tail",
  "lab-alpha",
  "p-result",
  "decision-result",
]) {
  assert.ok(idSet.has(id), `Missing required interface element: #${id}`);
}

for (const selector of [
  "#answers .answer",
  "[data-c8]",
  "next-question",
  "chapter8-reset",
  "selector-parameter",
  "selector-design",
  "lab-tail",
  "lab-alpha",
]) {
  assert.ok(js.includes(selector), `Missing JavaScript interaction hook: ${selector}`);
}

assert.ok(js.includes("function normalCdf"), "Z lab must calculate an approximate normal probability");
assert.ok(js.includes("function updateTestSelector"), "Method selector must update its recommendation");
assert.ok(js.includes("study-studio-busn230-xp-v3"), "Quiz progress must persist locally");\nassert.ok(js.includes("CHAPTER 09 · ANOVA") && js.includes("CHAPTER 10 · CORRELATION"), "Quiz must cover the later course topics");\nassert.ok(html.includes("QUESTION 01 OF 08") && html.includes("UP TO 80 XP"), "Quiz progress labels must match the eight-question challenge");
assert.ok(css.includes(":focus-visible"), "Keyboard focus styling must be present");
assert.ok(!html.includes("chapters-7-8.html"), "Retired duplicate chapter guide must not be linked");

console.log("Study Studio smoke tests passed.");
console.log(`Checked ${ids.length} unique HTML IDs and ${internalLinks.length} internal links.`);
