const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const { analyticsPages } = require("./analytics-test-harness.cjs")().load(
  "lib/analytics-pages.ts",
);
const expected = new Set();
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.name === "page.tsx") {
      const route = "/" + path.relative("app", dir).split(path.sep).join("/");
      if (!route.includes("[") && !route.startsWith("/redesign"))
        expected.add(route);
    }
  }
}
walk("app");
for (const [file, prefix] of [
  ["lib/projects.ts", "/projects/"],
  ["lib/insights.ts", "/insights/"],
]) {
  for (const match of fs
    .readFileSync(file, "utf8")
    .matchAll(/["']?slug["']?:\s*["']([^"']+)["']/g))
    expected.add(prefix + match[1]);
}
assert.deepEqual(
  [...expected].sort(),
  [...analyticsPages].sort(),
  "Update the published-route analytics allowlist when routes change",
);
console.log(
  `${expected.size} published routes covered by the analytics privacy allowlist`,
);
