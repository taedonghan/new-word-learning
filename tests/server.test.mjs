import assert from "node:assert/strict";
import { before, after, test } from "node:test";
import { once } from "node:events";
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { createApp, parsePort } from "../server.mjs";

let root, server, origin;
before(async () => {
  mkdirSync(new URL("../.cache/", import.meta.url), { recursive: true });
  root = mkdtempSync(
    new URL("../.cache/server-test-", import.meta.url).pathname,
  );
  mkdirSync(join(root, "assets"));
  writeFileSync(
    join(root, "index.html"),
    "<!doctype html><title>Dictionary</title>",
  );
  writeFileSync(
    join(root, "assets", "index-abcdefgh.js"),
    "console.log('static')",
  );
  writeFileSync(
    join(root, "favicon.svg"),
    '<svg xmlns="http://www.w3.org/2000/svg"/>',
  );
  writeFileSync(join(root, ".env"), "SECRET=do-not-serve");
  server = createApp(root).listen(0, "127.0.0.1");
  await once(server, "listening");
  origin = `http://127.0.0.1:${server.address().port}`;
});
after(async () => {
  await new Promise((resolve) => server.close(resolve));
  rmSync(root, { recursive: true, force: true });
});
test("healthcheck is ready on Railway's healthcheck host and uncached", async () => {
  const response = await fetch(`${origin}/healthz`, {
    headers: { Host: "healthcheck.railway.app" },
  });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
  assert.equal(response.headers.get("cache-control"), "no-store");
});
test("serves the built page with security headers and revalidation", async () => {
  const response = await fetch(origin);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /text\/html/);
  assert.equal(response.headers.get("cache-control"), "no-cache");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.match(
    response.headers.get("content-security-policy"),
    /frame-ancestors 'none'/,
  );
  assert.equal(response.headers.get("x-powered-by"), null);
  assert.match(await response.text(), /Dictionary/);
});
test("fingerprinted assets have immutable caching and correct MIME", async () => {
  const response = await fetch(`${origin}/assets/index-abcdefgh.js`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("cache-control"), /31536000, immutable/);
  assert.match(response.headers.get("content-type"), /javascript/);
  const icon = await fetch(`${origin}/favicon.svg`);
  assert.equal(icon.headers.get("cache-control"), "no-cache");
});
test("HEAD works without a response body", async () => {
  const response = await fetch(origin, { method: "HEAD" });
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "");
});
test("missing assets, APIs, source, dotfiles and traversal do not expose data", async () => {
  for (const path of [
    "/assets/missing.js",
    "/api/words",
    "/.env",
    "/.git/config",
    "/server.mjs",
    "/package.json",
    "/src/App.tsx",
    "/%2e%2e%2fpackage.json",
  ]) {
    const response = await fetch(`${origin}${path}`);
    assert.ok(response.status >= 400 && response.status < 500, path);
    assert.doesNotMatch(
      await response.text(),
      /SECRET|stranger-dictionary|<!doctype/i,
    );
  }
});
test("non-read HTTP methods are rejected", async () => {
  const response = await fetch(origin, { method: "POST", body: "unused" });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "GET, HEAD");
});
test("build output is required before reporting healthy", () => {
  assert.throws(() => createApp(join(root, "missing")));
});
test("PORT is validated and defaults to 8080", () => {
  assert.equal(parsePort(), 8080);
  assert.equal(parsePort("4567"), 4567);
  for (const value of ["0", "65536", "-1", "NaN", "123abc", "", "80.1"])
    assert.throws(() => parsePort(value));
});
test("invalid PORT exits with an actionable error", async () => {
  const child = spawn(process.execPath, ["server.mjs"], {
    cwd: new URL("../", import.meta.url),
    env: { ...process.env, PORT: "bad" },
  });
  let stderr = "";
  child.stderr.on("data", (chunk) => {
    stderr += chunk;
  });
  const [code] = await once(child, "close");
  assert.equal(code, 1);
  assert.match(stderr, /PORT must be an integer/);
});
