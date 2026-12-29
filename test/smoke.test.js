"use strict";
// Smoke test without a DOM: stub React minimally via require cache if needed.
const assert = require("assert");
const fs = require("fs");
const path = require("path");

const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "package.json"), "utf8"));
assert.strictEqual(pkg.name, "prince-bangladesh");
assert.ok(pkg.version, "version exists");

for (const f of ["src/index.js", "src/index.d.ts", "src/vanilla.js", "src/vanilla.d.ts", "README.md", "LICENSE"]) {
  assert.ok(fs.existsSync(path.join(__dirname, "..", f)), f + " exists");
}

const vanilla = require("../src/vanilla.js");
assert.strictEqual(typeof vanilla.createMeteorButton, "function");
assert.strictEqual(typeof vanilla.createSpiderButton, "function", "PrinceSpider vanilla exists");
assert.strictEqual(typeof vanilla.createForestButton, "function", "PrinceForest vanilla exists");
for (const f of ["src/index.js", "src/vanilla.js", "src/index.d.ts", "src/vanilla.d.ts", "README.md", "index.html"]) {
  const src = fs.readFileSync(path.join(__dirname, "..", f), "utf8");
  assert.ok(/PrinceSpider|createSpiderButton/.test(src), f + " has PrinceSpider");
}
assert.throws(() => vanilla.createMeteorButton({ text: "Enroll Now" }), /browser/);
// PrinceSpider: code-drawn walking spider, common spider emoji na
for (const f of ["src/index.js", "src/vanilla.js"]) {
  const src = fs.readFileSync(path.join(__dirname, "..", f), "utf8");
  assert.ok(!src.includes("\\uD83D\\uDD77"), f + " has no spider emoji");
  assert.ok(/walkingSpider/.test(src), f + " has walking spider");
  assert.ok(src.includes("spiderColor"), f + " has spiderColor");
  // Spider radius er upor hate: animateMotion rotate=auto path dhore
  assert.ok(/walkingSpider[^}]*animateMotion/.test(src) || src.includes("animateMotion"), f + " spider radius motion");
  assert.ok(src.includes('rotate: "auto"') || src.includes('rotate="auto"'), f + " spider faces travel direction");
  // Inner jal: proper radial web (hub/spokes/sagging arcs/dew) + clip
  assert.ok(src.includes("spiderWebParts"), f + " radial inner web");
  assert.ok(src.includes("clipPath"), f + " inner web clipped inside button");
  assert.ok(src.includes("#38bdf8") && src.includes("#fb7185"), f + " blue-to-red web glow");
}

// PrinceForest: onek gach vitore, bagh sudhu click e (constant ghure na)
for (const f of ["src/index.js", "src/vanilla.js", "src/index.d.ts", "src/vanilla.d.ts", "README.md", "index.html"]) {
  const src = fs.readFileSync(path.join(__dirname, "..", f), "utf8");
  assert.ok(/PrinceForest|createForestButton/.test(src), f + " has PrinceForest");
}
for (const f of ["src/index.js", "src/vanilla.js"]) {
  const src = fs.readFileSync(path.join(__dirname, "..", f), "utf8");
  assert.ok(src.includes("forestTree"), f + " code-drawn trees");
  assert.ok(src.includes("tigerColor") && src.includes("treeColor"), f + " forest colors");
  assert.ok(src.includes("playForest") && src.includes("tiger roar"), f + " tiger roar sound");
  // Bagh click-only: burst/click handler diye ashe, indefinite orbit na
  assert.ok(/forestTiger|walkForestTiger/.test(src), f + " click tiger");
  // Likha clear: dark text backdrop + strong text shadow
  assert.ok(src.includes("textshade"), f + " forest text backdrop");
  assert.ok(src.includes("rgba(1,26,18,.95)"), f + " forest strong text shadow");
}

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
