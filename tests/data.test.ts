import assert from "node:assert/strict";
import { test } from "node:test";
import {
  candidates,
  categories,
  normalize,
  safeSourceUrl,
  score,
  searchTerms,
  terms,
  weights,
} from "../src/data.ts";

test("weights preserve the approved five-factor rubric", () => {
  assert.deepEqual(weights, [0.3, 0.25, 0.2, 0.15, 0.1]);
  assert.equal(score([100, 100, 100, 100, 100]), 100);
  assert.equal(score([90, 90, 95, 50, 85]), 84.5);
  assert.equal(score([0, 0, 0, 0, 0]), 0);
});
test("SOTA aliases, punctuation, case and whitespace resolve identically", () => {
  for (const q of [
    "SOTA",
    "sota",
    "소타",
    "State-of-the-Art",
    "state of the art",
    "  SOTA  ",
  ])
    assert.equal(searchTerms(q)[0]?.id, "sota");
  assert.equal(normalize("AI·디지털"), "ai디지털");
});
test("category filter intersects search and handles empty results", () => {
  assert.equal(searchTerms("", "전체").length, terms.length);
  assert.equal(searchTerms("SOTA", "경제·생활").length, 0);
  assert.equal(searchTerms("없는단어").length, 0);
  for (const c of categories.slice(1))
    assert.ok(searchTerms("", c).every((t) => t.category === c));
});
test("definitions are searchable and IDs are unique", () => {
  assert.ok(searchTerms("순배출량").some((t) => t.id === "carbon-neutral"));
  assert.equal(new Set(terms.map((t) => t.id)).size, terms.length);
});
test("all terms have two different explanations, examples and safe reference links", () => {
  for (const t of terms) {
    assert.ok(t.definition && t.beginner && t.expert && t.example && t.caution);
    assert.notEqual(t.beginner, t.expert);
    assert.ok(safeSourceUrl(t.source.url));
  }
});
test("comic data provides four to eight panels for each level", () => {
  assert.equal(terms.filter((t) => t.comic).length, 4);
  for (const t of terms.filter((t) => t.comic))
    for (const level of ["beginner", "expert"] as const) {
      assert.ok(t.comic![level].length >= 4 && t.comic![level].length <= 8);
      assert.ok(t.comic![level].every((p) => p.title && p.text && p.scene));
    }
});
test("recommendations are score-ordered and demand uses transparent neutral values", () => {
  candidates.forEach((c, i) => {
    assert.equal(c.values[3], 50);
    assert.ok(terms.some((t) => t.id === c.id));
    if (i) assert.ok(score(candidates[i - 1].values) >= score(c.values));
  });
});
test("source links reject executable protocols and embedded credentials", () => {
  for (const url of [
    "javascript:alert(1)",
    "data:text/html,<script>",
    "file:///etc/passwd",
    "not-a-url",
    "https://user:secret@example.com",
  ])
    assert.equal(safeSourceUrl(url), false);
  for (const url of ["https://example.com/feed", "http://example.com/"])
    assert.equal(safeSourceUrl(url), true);
});
