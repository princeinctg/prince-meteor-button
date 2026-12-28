"use strict";
// Smoke test without a DOM: stub React minimally via require cache if needed.
const assert = require("assert");
const fs = require("fs");
const path = require("path");

const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "package.json"), "utf8"));
assert.strictEqual(pkg.name, "prince-meteor-button");
assert.ok(pkg.version, "version exists");

for (const f of ["src/index.js", "src/index.d.ts", "src/vanilla.js", "src/vanilla.d.ts", "README.md", "LICENSE"]) {
  assert.ok(fs.existsSync(path.join(__dirname, "..", f)), f + " exists");
}

const vanilla = require("../src/vanilla.js");
assert.strictEqual(typeof vanilla.createMeteorButton, "function");
assert.throws(() => vanilla.createMeteorButton({ text: "Enroll Now" }), /browser/);

let reactAvailable = true;
try { require.resolve("react"); require.resolve("react-dom/server"); } catch (e) { reactAvailable = false; }
if (reactAvailable) {
  const React = require("react");
  const { renderToString } = require("react-dom/server");
  const MeteorButton = require("../src/index.js");
  const html = renderToString(React.createElement(MeteorButton, { color: "#059669" }, "Enroll Now"));
  assert.ok(html.includes("Enroll Now"), "label renders");
  assert.ok(html.includes("#059669"), "custom color applied");
  assert.ok(html.includes("prince-meteor-btn"), "class applied");
  const link = renderToString(React.createElement(MeteorButton, { href: "/enroll", text: "Enroll Now" }));
  assert.ok(link.startsWith("<a"), "href renders link");
  // Exact-size orbit: no stretching, both radius sides smooth
  const path = MeteorButton.orbitPath(180, 48, 999);
  assert.ok(path.startsWith("M 24 1.5"), "pill radius uses real height: " + path);
  assert.ok(path.includes("178.5"), "right side at real width");
  console.log("React render checks: PASS");
} else {
  console.log("React not installed here — file/vanilla checks only");
}
console.log("smoke test: PASS");
