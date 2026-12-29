"use client";
/**
 * prince-bangladesh
 * Developer: Prince — Bangladesh (npm: prince-on-github)
 * Made in Bangladesh
 */
"use strict";

/**
 * prince-bangladesh
 * A glowing meteor orbits the border of the button.
 * Works with React, Next.js and Tailwind CSS (pass className).
 * No CSS file needed — styles are built in.
 */

var React = require("react");

var STYLE_ID = "prince-bangladesh-style";

var CSS = [
  "@keyframes prince-meteor-trail{to{stroke-dashoffset:-100}}",
  "@keyframes prince-meteor-pulse{0%,100%{opacity:1}50%{opacity:.55}}",
  ".prince-meteor-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;cursor:pointer;font-family:inherit;font-weight:700;line-height:1;text-decoration:none;transition:transform .15s ease,filter .15s ease;isolation:isolate}",
  ".prince-meteor-btn:hover:not(:disabled){filter:brightness(1.12);transform:translateY(-1px)}",
  ".prince-meteor-btn:active:not(:disabled){transform:translateY(0) scale(.98)}",
  ".prince-meteor-btn:disabled{opacity:.55;cursor:not-allowed}",
  ".prince-meteor-btn:focus-visible{outline:3px solid rgba(168,85,247,.55);outline-offset:3px}",
  ".prince-meteor-btn__orbit{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}",
  ".prince-meteor-btn__label{position:relative;z-index:1;display:inline-flex;align-items:center;gap:8px}",
  "@keyframes prince-king-color{to{filter:hue-rotate(360deg)}}",
  "@keyframes prince-king-water{0%,100%{border-radius:999px 999px 999px 999px;transform:translateY(0) scale(1,1)}25%{border-radius:60% 40% 55% 45%/100% 100% 100% 100%;transform:translateY(-2px) scale(1.02,.97)}50%{border-radius:45% 55% 40% 60%/100% 100% 100% 100%;transform:translateY(1px) scale(.98,1.03)}75%{border-radius:55% 45% 60% 40%/100% 100% 100% 100%;transform:translateY(-1px) scale(1.01,.98)}}",
  ".prince-king-water{animation:prince-king-water 3s ease-in-out infinite}",
  ".prince-torn-btn{clip-path:polygon(0% 3%,5% 9%,10% 8%,15% 2%,20% 5%,25% 14%,30% 9%,35% 7%,40% 10%,45% 9%,50% 1%,55% 9%,60% 0%,65% 14%,70% 13%,75% 7%,80% 4%,85% 8%,90% 3%,95% 3%,100% 11%,100% 50%,100% 93%,95% 94%,90% 99%,85% 94%,80% 93%,75% 92%,70% 96%,65% 99%,60% 88%,55% 89%,50% 96%,45% 88%,40% 99%,35% 100%,30% 94%,25% 92%,20% 97%,15% 86%,10% 96%,5% 98%,0% 87%,0% 50%) !important}",
  ".prince-zigzag-btn{clip-path:polygon(4% 0,10% 18%,16% 0,22% 18%,28% 0,34% 18%,40% 0,46% 18%,52% 0,58% 18%,64% 0,70% 18%,76% 0,82% 18%,88% 0,94% 18%,100% 0,96% 50%,100% 100%,94% 82%,88% 100%,82% 82%,76% 100%,70% 82%,64% 100%,58% 82%,52% 100%,46% 82%,40% 100%,34% 82%,28% 100%,22% 82%,16% 100%,10% 82%,4% 100%,0 100%,4% 50%,0 0) !important}",
  ".prince-stone-btn{border-radius:42% 58% 38% 62%/58% 42% 64% 36% !important;clip-path:polygon(6% 22%,18% 6%,38% 12%,55% 2%,74% 10%,90% 4%,98% 28%,94% 52%,100% 74%,86% 92%,66% 84%,48% 98%,30% 88%,12% 96%,2% 72%,8% 48%,0% 34%);box-shadow:inset -8px -10px 18px rgba(0,0,0,.45),inset 6px 8px 14px rgba(255,255,255,.35),0 14px 28px -12px rgba(0,0,0,.6) !important}",
  ".prince-king-btn{animation:prince-king-color 4s linear infinite}",
  "@keyframes prince-spider-shoot{0%{opacity:0;transform:scale(.2) rotate(-4deg)}16%{opacity:1}55%{opacity:1;transform:scale(1) rotate(0deg)}100%{opacity:0;transform:scale(1.1) rotate(2deg)}}",
  ".prince-spider-burst{transform-origin:center;transform-box:fill-box;animation:prince-spider-shoot .65s ease-out forwards;pointer-events:none}",
  "@media (prefers-reduced-motion:reduce){.prince-meteor-btn__orbit *{animation:none!important}.prince-spider-burst{animation:none!important;opacity:0}}"

].join("");

function ensureStyle() {
  if (typeof document === "undefined") return;
  if (document.getElementById(STYLE_ID)) return;
  var el = document.createElement("style");
  el.id = STYLE_ID;
  el.textContent = CSS;
  document.head.appendChild(el);
}


// PrinceSanta jingle-bell sound (no audio file needed, WebAudio)
function playJingle() {
  try {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    var ctx = playJingle.ctx || (playJingle.ctx = new AC());
    if (ctx.state === "suspended") ctx.resume();
    var notes = [659,659,659, 659,659,659, 659,784,523,587,659, 698,698,698,698,659,659,659,659,587,587,659,587,784];
    var t = ctx.currentTime + 0.02;
    notes.forEach(function (f, i) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "triangle"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + 0.25);
      t += (i === 2 || i === 5 || i === 10) ? 0.34 : 0.17;
    });
  } catch (e) {}
}

// PrinceSpider web-shooter sound #2 style (King chose #2) — code-synthesized
// matching its character: low thump + rising hiss-whistle (3k -> 7k -> 4.5k),
// ~0.45s. Original mp3 file is NOT embedded in the package.
function playThwip() {
  try {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    var ctx = playThwip.ctx || (playThwip.ctx = new AC());
    if (ctx.state === "suspended") ctx.resume();
    var t = ctx.currentTime + 0.01;
    var master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    // 1) Low thump (shooter mechanism) ~300Hz -> 90Hz
    var th = ctx.createOscillator(), tg = ctx.createGain();
    th.type = "sine";
    th.frequency.setValueAtTime(300, t);
    th.frequency.exponentialRampToValueAtTime(90, t + 0.12);
    tg.gain.setValueAtTime(0.0001, t);
    tg.gain.exponentialRampToValueAtTime(0.5, t + 0.012);
    tg.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    th.connect(tg); tg.connect(master); th.start(t); th.stop(t + 0.18);
    // 2) Web spray hiss: noise through bandpass sweeping up then down
    var len = Math.floor(ctx.sampleRate * 0.5);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    var src = ctx.createBufferSource(); src.buffer = buf;
    var bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 0.9;
    bp.frequency.setValueAtTime(2600, t);
    bp.frequency.exponentialRampToValueAtTime(7400, t + 0.15);
    bp.frequency.exponentialRampToValueAtTime(4600, t + 0.42);
    var hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 1800;
    var ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, t);
    ng.gain.exponentialRampToValueAtTime(0.55, t + 0.025);
    ng.gain.setValueAtTime(0.5, t + 0.18);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.46);
    src.connect(bp); bp.connect(hp); hp.connect(ng); ng.connect(master);
    src.start(t); src.stop(t + 0.5);
    // 3) Whistle tone riding the spray 3.2k -> 7.2k -> 4.6k
    var wh = ctx.createOscillator(), wg = ctx.createGain();
    wh.type = "sine";
    wh.frequency.setValueAtTime(3200, t);
    wh.frequency.exponentialRampToValueAtTime(7200, t + 0.15);
    wh.frequency.exponentialRampToValueAtTime(4600, t + 0.42);
    wg.gain.setValueAtTime(0.0001, t);
    wg.gain.exponentialRampToValueAtTime(0.07, t + 0.04);
    wg.gain.exponentialRampToValueAtTime(0.0001, t + 0.44);
    wh.connect(wg); wg.connect(master); wh.start(t); wh.stop(t + 0.46);
  } catch (e) {}
}


// PrinceSpider walking spider: code-drawn (common emoji na) — body, head,
// 8 legs. Button er radius/border er upor jal (web strand) dhore hate,
// paa step kore, mukh travel direction e (rotate=auto tangent facing).
function walkingSpider(box, path, speed, spiderColor) {
  var scale = Math.max(0.62, Math.min(1, box.h / 56));
  var lap = Math.max(4, speed * 2); // full radius ekbar ghurte somoy (speed diye control)
  var legs = [
    // [hipX, hipY, kneeX, kneeY, footX, footY, phase]
    [6, -3, 13, -9, 17, -13, 0], [3, -4, 8, -12, 12, -16, 1],
    [0, -4, 1, -13, 3, -17, 0], [-3, -3, -8, -11, -14, -14, 1],
    [6, 3, 13, 9, 17, 13, 1], [3, 4, 8, 12, 12, 16, 0],
    [0, 4, 1, 13, 3, 17, 1], [-3, 3, -8, 11, -14, 14, 0]
  ];
  var legEls = legs.map(function (L, i) {
    var amp = L[1] < 0 ? 13 : -13; // paa shamne-pichone swing (step)
    var ax = (L[2] + L[4]) / 2 + (L[3] < 0 ? 1.5 : -1.5), ay = (L[3] + L[5]) / 2 + (L[3] < 0 ? -2.5 : 2.5);
    var d = "M " + L[0] + " " + L[1] + " L " + L[2] + " " + L[3] + " L " + ax + " " + ay + " L " + L[4] + " " + L[5];
    return React.createElement(
      "g",
      { key: "leg" + i },
      React.createElement("animateTransform", {
        attributeName: "transform", type: "rotate", dur: "0.36s",
        begin: L[6] ? "-0.18s" : "0s", repeatCount: "indefinite",
        values: (-amp) + " " + L[0] + " " + L[1] + ";" + amp + " " + L[0] + " " + L[1] + ";" + (-amp) + " " + L[0] + " " + L[1]
      }),
      React.createElement("path", { d: d, fill: "none", stroke: "#111827", strokeWidth: 2.7, strokeLinecap: "round", strokeLinejoin: "round" }),
      React.createElement("path", { d: d, fill: "none", stroke: "rgba(147,197,253,.55)", strokeWidth: 0.9, strokeLinecap: "round", strokeLinejoin: "round" }),
      React.createElement("circle", { cx: L[2], cy: L[3], r: 1.7, fill: "#1e3a8a", stroke: "rgba(147,197,253,.9)", strokeWidth: 0.7 }),
      React.createElement("circle", { cx: ax, cy: ay, r: 1.25, fill: "#111827", stroke: "rgba(253,164,175,.85)", strokeWidth: 0.6 }),
      React.createElement("circle", { cx: L[4], cy: L[5], r: 1.05, fill: "#fda4af" })
    );
  });
  return React.createElement(
    "g",
    { key: "walking-spider", style: { filter: "drop-shadow(0 0 3px rgba(59,130,246,.9)) drop-shadow(0 0 5px rgba(239,68,68,.65))" } },
    // Radius path dhore hata — direction left/right path ei thake (orbitPath)
    React.createElement("animateMotion", {
      dur: lap + "s", repeatCount: "indefinite", rotate: "auto", path: path
    }),
    React.createElement(
      "g",
      { transform: "scale(" + scale + ")" },
      React.createElement(
        "g",
        null,
        React.createElement("animateTransform", {
          attributeName: "transform", type: "translate", dur: "0.36s",
          repeatCount: "indefinite", values: "0 0;0 -1.1;0 0"
        }),
        legEls,
        // Premium glossy spider: shadow, lal abdomen highlight+pattern,
        // nil cephalothorax, boro shiny chokh, fang, pedipalp
        React.createElement("ellipse", { cx: -1, cy: 7.5, rx: 13, ry: 3.4, fill: "rgba(0,0,0,.38)" }),
        React.createElement("ellipse", { cx: -7.5, cy: 0.8, rx: 9.4, ry: 7.4, fill: "#450a0a" }),
        React.createElement("ellipse", { cx: -7.5, cy: 0, rx: 8.8, ry: 6.8, fill: spiderColor, stroke: "#7f1d1d", strokeWidth: 0.9 }),
        React.createElement("ellipse", { cx: -8.6, cy: -1.2, rx: 6.4, ry: 4.7, fill: "rgba(248,113,113,.55)" }),
        React.createElement("path", { d: "M -13.5 -3.4 Q -8 0 -13.5 3.4 M -11 -5.2 Q -5.5 0 -11 5.2 M -7 -6 Q -3.5 0 -7 6", fill: "none", stroke: "rgba(255,255,255,.8)", strokeWidth: 1.05, strokeLinecap: "round" }),
        React.createElement("path", { d: "M -12 0 L -8.5 -2.6 L -5 0 L -8.5 2.6 Z", fill: "rgba(255,255,255,.9)" }),
        React.createElement("circle", { cx: -11.5, cy: -3.6, r: 1.15, fill: "#fda4af" }),
        React.createElement("circle", { cx: -11.5, cy: 3.6, r: 1.15, fill: "#fda4af" }),
        React.createElement("ellipse", { cx: -10.5, cy: -3.8, rx: 4.6, ry: 1.9, fill: "rgba(255,255,255,.75)", transform: "rotate(-24 -10.5 -3.8)" }),
        React.createElement("ellipse", { cx: -12.6, cy: -4.4, rx: 1.7, ry: 0.8, fill: "#ffffff", transform: "rotate(-24 -12.6 -4.4)" }),
        React.createElement("path", { d: "M -15.6 2.5 Q -13 6.4 -8 6.8", fill: "none", stroke: "rgba(56,189,248,.95)", strokeWidth: 1.3, strokeLinecap: "round" }),
        React.createElement("circle", { cx: 2.5, cy: 0.5, r: 5.6, fill: "#172554" }),
        React.createElement("circle", { cx: 2.5, cy: 0, r: 5.2, fill: "#1d4ed8", stroke: "rgba(147,197,253,.95)", strokeWidth: 1 }),
        React.createElement("ellipse", { cx: 1.2, cy: -2.2, rx: 3.2, ry: 1.7, fill: "rgba(191,219,254,.8)", transform: "rotate(-18 1.2 -2.2)" }),
        React.createElement("circle", { cx: 7.5, cy: 0, r: 3.9, fill: "#111827", stroke: "rgba(248,113,113,.9)", strokeWidth: 0.9 }),
        React.createElement("ellipse", { cx: 6.4, cy: -1.8, rx: 1.9, ry: 1, fill: "rgba(147,197,253,.65)", transform: "rotate(-20 6.4 -1.8)" }),
        React.createElement("ellipse", { cx: 9.7, cy: -1.8, rx: 1.55, ry: 1.9, fill: "#ffffff", transform: "rotate(18 9.7 -1.8)" }),
        React.createElement("ellipse", { cx: 9.7, cy: 1.8, rx: 1.55, ry: 1.9, fill: "#ffffff", transform: "rotate(-18 9.7 1.8)" }),
        React.createElement("circle", { cx: 10.25, cy: -1.8, r: 0.62, fill: "#dc2626" }),
        React.createElement("circle", { cx: 10.25, cy: 1.8, r: 0.62, fill: "#dc2626" }),
        React.createElement("circle", { cx: 10.05, cy: -2.35, r: 0.34, fill: "#ffffff" }),
        React.createElement("circle", { cx: 10.05, cy: 1.25, r: 0.34, fill: "#ffffff" }),
        React.createElement("path", { d: "M 10.6 -3 Q 12.8 -4.4 13.6 -3.2 M 10.6 3 Q 12.8 4.4 13.6 3.2", fill: "none", stroke: "#e5e7eb", strokeWidth: 1.35, strokeLinecap: "round" }),
        React.createElement("path", { d: "M 8.5 -3.6 Q 11 -6 13 -5.6 M 8.5 3.6 Q 11 6 13 5.6", fill: "none", stroke: "#93c5fd", strokeWidth: 1.5, strokeLinecap: "round" }),
        React.createElement("circle", { cx: 13.1, cy: -5.6, r: 1.15, fill: "#1d4ed8" }),
        React.createElement("circle", { cx: 13.1, cy: 5.6, r: 1.15, fill: "#1d4ed8" })
      )
    )
  );
}


// PrinceSpider inner jal: reference chobir moto proper radial web —
// hub theke radial spokes, majhe sagging concentric arcs (asol jaler moto
// jhule thake), strand e dew-drop (shishir) dots, bam dike nil glow,
// dan dike lal glow. Button er vitore clip kora, text pora jay.
function spiderWebParts(w, h) {
  var cx = w * 0.66, cy = h * 0.5; // hub dan dike (reference chobi moto)
  var spokes = 14, rings = [0.14, 0.3, 0.48, 0.68, 0.9, 1.14];
  function pt(k, deg) {
    var rad = deg * Math.PI / 180;
    return [cx + Math.cos(rad) * w * 0.6 * k, cy + Math.sin(rad) * h * 1.02 * k];
  }
  function col(x) { // bam = nil, majh = beguni, dan = lal
    var t = Math.max(0, Math.min(1, x / w));
    return t < 0.38 ? "#38bdf8" : t < 0.62 ? "#c084fc" : "#fb7185";
  }
  var spokePaths = [], arcPaths = [], dew = [];
  for (var i = 0; i < spokes; i++) {
    var deg = -90 + i * (360 / spokes) + (i % 2 ? 4 : -3);
    var a = pt(0.05, deg), b = pt(1.3, deg), m = pt(0.62, deg + 3);
    spokePaths.push({ d: "M " + a[0].toFixed(1) + " " + a[1].toFixed(1) + " Q " + m[0].toFixed(1) + " " + m[1].toFixed(1) + " " + b[0].toFixed(1) + " " + b[1].toFixed(1), c: col((a[0] + b[0]) / 2) });
  }
  rings.forEach(function (k, ri) {
    for (var i = 0; i < spokes; i++) {
      var d1 = -90 + i * (360 / spokes) + (i % 2 ? 4 : -3);
      var d2 = -90 + (i + 1) * (360 / spokes) + ((i + 1) % 2 ? 4 : -3);
      var p1 = pt(k, d1), p2 = pt(k, d2), mid = pt(k * 0.8, (d1 + d2) / 2); // sag: hub er dike jhule
      arcPaths.push({ d: "M " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Q " + mid[0].toFixed(1) + " " + mid[1].toFixed(1) + " " + p2[0].toFixed(1) + " " + p2[1].toFixed(1), c: col((p1[0] + p2[0]) / 2), o: 0.95 - ri * 0.07 });
      if ((i * 7 + ri * 3) % 3 !== 0) dew.push({ x: p1[0], y: p1[1], r: 1 + ((i + ri) % 3) * 0.55, c: col(p1[0]) });
      if ((i + ri) % 2 === 0) { var q = pt(k * 0.9, (d1 + d2) / 2); dew.push({ x: q[0], y: q[1], r: 0.8 + ((i * ri) % 3) * 0.4, c: col(q[0]) }); }
    }
  });
  return { cx: cx, cy: cy, spokePaths: spokePaths, arcPaths: arcPaths, dew: dew };
}

function innerSpiderWeb(box, radius, webColor, clipId) {
  var w = box.w, h = box.h, web = spiderWebParts(w, h);
  var custom = webColor && webColor.toLowerCase() !== "#ffffff";
  function stroke(c) { return custom ? webColor : c; }
  var els = [
    React.createElement("defs", { key: "defs" },
      React.createElement("clipPath", { id: clipId },
        React.createElement("rect", { x: 1, y: 1, width: Math.max(0, w - 2), height: Math.max(0, h - 2), rx: Math.max(2, Math.min(radius, h / 2 - 1)) }))),
    // Text er pichone halka dark shade — jal sundor, lekha pora jay
    React.createElement("ellipse", { key: "shade1", cx: w / 2, cy: h / 2, rx: w * 0.4, ry: h * 0.52, fill: "rgba(8,4,32,.20)" }),
    React.createElement("ellipse", { key: "shade2", cx: w / 2, cy: h / 2, rx: w * 0.3, ry: h * 0.42, fill: "rgba(8,4,32,.20)" })
  ];
  web.spokePaths.forEach(function (sp, i) {
    els.push(React.createElement("path", { key: "sg" + i, d: sp.d, fill: "none", stroke: stroke(sp.c), strokeWidth: 3.2, opacity: 0.16, strokeLinecap: "round" }));
    els.push(React.createElement("path", { key: "sp" + i, d: sp.d, fill: "none", stroke: stroke(sp.c), strokeWidth: 1.15, opacity: 0.85, strokeLinecap: "round" }));
  });
  web.arcPaths.forEach(function (ap, i) {
    els.push(React.createElement("path", { key: "ag" + i, d: ap.d, fill: "none", stroke: stroke(ap.c), strokeWidth: 3.4, opacity: 0.18, strokeLinecap: "round" }));
    els.push(React.createElement("path", { key: "ap" + i, d: ap.d, fill: "none", stroke: stroke(ap.c), strokeWidth: 1.25, opacity: ap.o, strokeLinecap: "round" }));
    els.push(React.createElement("path", { key: "aw" + i, d: ap.d, fill: "none", stroke: "#ffffff", strokeWidth: 0.45, opacity: 0.5, strokeLinecap: "round" }));
  });
  web.dew.forEach(function (d, i) {
    els.push(React.createElement("circle", { key: "dew" + i, cx: d.x, cy: d.y, r: d.r + 0.9, fill: stroke(d.c), opacity: 0.25 }));
    els.push(React.createElement("circle", { key: "dewc" + i, cx: d.x, cy: d.y, r: d.r, fill: "#ffffff", opacity: 0.92 }));
    els.push(React.createElement("circle", { key: "dewh" + i, cx: d.x - d.r * 0.35, cy: d.y - d.r * 0.35, r: d.r * 0.38, fill: stroke(d.c), opacity: 0.95 }));
  });
  // Center hub — ghono jal er kendro, lal glow
  els.push(React.createElement("circle", { key: "hubg", cx: web.cx, cy: web.cy, r: 9, fill: "rgba(244,63,94,.35)" }));
  els.push(React.createElement("circle", { key: "hub1", cx: web.cx, cy: web.cy, r: 4.6, fill: "none", stroke: custom ? webColor : "#fda4af", strokeWidth: 1.4, opacity: 0.95 }));
  els.push(React.createElement("circle", { key: "hub2", cx: web.cx, cy: web.cy, r: 2.2, fill: "#ffffff", opacity: 0.95 }));
  return React.createElement("g", { key: "spider-inner-web", clipPath: "url(#" + clipId + ")" }, els);
}

// PrinceForest click sound: realistic tiger roar/growl (WebAudio synth,
// kono audio file lage na) — low growl fundamental ~70-120Hz + harmonics,
// formant filter, amplitude-modulation growl, noise breath, ~1.2s roar swell.
// Eta code-synthesized, real tiger recording na. sound={false} dile off,
// music="..." dile developer er nijer sound bajbe (override).
function playForest() {
  try {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    var ctx = playForest.ctx || (playForest.ctx = new AC());
    if (ctx.state === "suspended") ctx.resume();
    var t = ctx.currentTime + 0.01;
    var dur = 1.25;
    var master = ctx.createGain(); master.gain.value = 0.9;
    var comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.ratio.value = 6;
    master.connect(comp); comp.connect(ctx.destination);
    // Roar envelope: swell up, sustain growl, decay
    var env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(0.5, t + 0.22);
    env.gain.setValueAtTime(0.5, t + 0.55);
    env.gain.exponentialRampToValueAtTime(0.28, t + 0.9);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    // Formant / throat filter: dark, chesty roar body
    var lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.Q.value = 0.8;
    lp.frequency.setValueAtTime(420, t);
    lp.frequency.exponentialRampToValueAtTime(950, t + 0.3);
    lp.frequency.exponentialRampToValueAtTime(380, t + dur);
    var formant = ctx.createBiquadFilter(); formant.type = "peaking";
    formant.frequency.value = 520; formant.Q.value = 1.1; formant.gain.value = 7;
    lp.connect(formant); formant.connect(env); env.connect(master);
    // Growl amplitude modulation (~24Hz throat flutter + slow 7Hz pulse)
    var am = ctx.createGain(); am.gain.value = 0.78; am.connect(lp);
    [[24, 0.22], [7, 0.12]].forEach(function (m) {
      var lfo = ctx.createOscillator(), lg = ctx.createGain();
      lfo.type = "sine"; lfo.frequency.value = m[0]; lg.gain.value = m[1];
      lfo.connect(lg); lg.connect(am.gain); lfo.start(t); lfo.stop(t + dur + 0.05);
    });
    // Fundamental sweep 78 -> 118 -> 72 Hz with harmonics (saw + sub sine)
    [[1, "sawtooth", 0.55], [2, "sawtooth", 0.28], [3, "triangle", 0.18], [4, "triangle", 0.09], [0.5, "sine", 0.5]].forEach(function (h) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = h[1];
      o.frequency.setValueAtTime(78 * h[0], t);
      o.frequency.exponentialRampToValueAtTime(118 * h[0], t + 0.32);
      o.frequency.exponentialRampToValueAtTime(96 * h[0], t + 0.7);
      o.frequency.exponentialRampToValueAtTime(72 * h[0], t + dur);
      // Pitch jitter: golay kapuni, real growl er moto rough
      var jl = ctx.createOscillator(), jg = ctx.createGain();
      jl.type = "sine"; jl.frequency.value = 31; jg.gain.value = 2.2 * h[0];
      jl.connect(jg); jg.connect(o.frequency); jl.start(t); jl.stop(t + dur + 0.05);
      g.gain.value = h[2];
      o.connect(g); g.connect(am); o.start(t); o.stop(t + dur + 0.05);
    });
    // Breath / hiss noise: mukh theke hawa ber howar shobdo
    var len = Math.floor(ctx.sampleRate * dur);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0), last = 0;
    for (var i = 0; i < len; i++) { var w = Math.random() * 2 - 1; last = (last + 0.06 * w) / 1.06; d[i] = last * 3.2; }
    var src = ctx.createBufferSource(); src.buffer = buf;
    var bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 0.55;
    bp.frequency.setValueAtTime(380, t);
    bp.frequency.exponentialRampToValueAtTime(780, t + 0.35);
    bp.frequency.exponentialRampToValueAtTime(340, t + dur);
    var ng = ctx.createGain(); ng.gain.value = 0.5;
    src.connect(bp); bp.connect(ng); ng.connect(am);
    src.start(t); src.stop(t + dur + 0.05);
  } catch (e) {}
}

// PrinceForest: button er vitore ghono bon — onek gach (pine + gol gach),
// jhop, ghas, pata, jonaki. Sob code-drawn, button er vitore clip kora.
function forestTree(x, baseY, s, color, dark, key) {
  // Ekta pine gach: kand + 3 stor trikon pata + highlight
  return React.createElement("g", { key: key },
    React.createElement("rect", { x: x - 1.6 * s, y: baseY - 7 * s, width: 3.2 * s, height: 8 * s, rx: 1.2 * s, fill: "#451a03" }),
    React.createElement("path", { d: "M " + x + " " + (baseY - 34 * s) + " L " + (x + 10 * s) + " " + (baseY - 16 * s) + " L " + (x + 5 * s) + " " + (baseY - 16 * s) + " L " + (x + 12 * s) + " " + (baseY - 4 * s) + " L " + (x - 12 * s) + " " + (baseY - 4 * s) + " L " + (x - 5 * s) + " " + (baseY - 16 * s) + " L " + (x - 10 * s) + " " + (baseY - 16 * s) + " Z", fill: color, stroke: dark, strokeWidth: 0.8 }),
    React.createElement("path", { d: "M " + x + " " + (baseY - 34 * s) + " L " + (x + 6 * s) + " " + (baseY - 20 * s) + " L " + x + " " + (baseY - 20 * s) + " Z", fill: "rgba(167,243,208,.45)" })
  );
}
function forestRoundTree(x, baseY, s, color, dark, key) {
  return React.createElement("g", { key: key },
    React.createElement("path", { d: "M " + (x - 1.8 * s) + " " + baseY + " Q " + x + " " + (baseY - 10 * s) + " " + (x + 1.8 * s) + " " + baseY + " Z", fill: "#451a03" }),
    React.createElement("circle", { cx: x, cy: baseY - 17 * s, r: 10.5 * s, fill: color, stroke: dark, strokeWidth: 0.8 }),
    React.createElement("circle", { cx: x - 8 * s, cy: baseY - 11 * s, r: 7 * s, fill: color, opacity: 0.92 }),
    React.createElement("circle", { cx: x + 8 * s, cy: baseY - 11 * s, r: 7 * s, fill: color, opacity: 0.92 }),
    React.createElement("circle", { cx: x - 3.5 * s, cy: baseY - 21 * s, r: 3.4 * s, fill: "rgba(167,243,208,.5)" }),
    React.createElement("circle", { cx: x + 4 * s, cy: baseY - 14 * s, r: 1.5 * s, fill: "#fde68a" }),
    React.createElement("circle", { cx: x - 6 * s, cy: baseY - 12 * s, r: 1.3 * s, fill: "#fda4af" })
  );
}
function innerForest(box, radius, treeColor, clipId) {
  var w = box.w, h = box.h;
  var dark = "rgba(2,44,34,.85)";
  var els = [
    React.createElement("defs", { key: "defs" },
      React.createElement("clipPath", { id: clipId },
        React.createElement("rect", { x: 1, y: 1, width: Math.max(0, w - 2), height: Math.max(0, h - 2), rx: Math.max(2, Math.min(radius, h / 2 - 1)) })),
      // Lekhar pichone norom dark backdrop (majhe ghono, pase fade)
      React.createElement("radialGradient", { id: clipId + "-textshade", cx: "50%", cy: "50%", r: "50%" },
        React.createElement("stop", { offset: "0%", stopColor: "#011a12", stopOpacity: 0.68 }),
        React.createElement("stop", { offset: "55%", stopColor: "#011a12", stopOpacity: 0.55 }),
        React.createElement("stop", { offset: "100%", stopColor: "#011a12", stopOpacity: 0 }))),
    // Uporer halka alo
    React.createElement("ellipse", { key: "glow", cx: w * 0.5, cy: -h * 0.35, rx: w * 0.55, ry: h * 0.75, fill: "rgba(167,243,208,.20)" })
  ];
  // Pichoner sarir gach (halka, choto) — bon ghono dekhanor jonno
  var back = [0.06, 0.16, 0.27, 0.38, 0.5, 0.62, 0.73, 0.84, 0.94];
  back.forEach(function (fx, i) {
    // Lekhar pichoner (majher) gach halka, jate likha pora jay
    var centre = fx > 0.3 && fx < 0.7;
    els.push(forestTree(w * fx, h * 0.86, 0.52 + (i % 3) * 0.07, centre ? "rgba(16,185,129,.30)" : "rgba(16,185,129,.55)", dark, "bt" + i));
  });
  // Majher gol gach gula (lekhar kase gula halka)
  [0.11, 0.33, 0.67, 0.89].forEach(function (fx, i) {
    var centre = fx > 0.3 && fx < 0.7;
    els.push(forestRoundTree(w * fx, h * 0.98, 0.62, centre ? "rgba(5,150,105,.55)" : "rgba(5,150,105,.88)", dark, "rt" + i));
  });
  // Samner boro pine gach — dui pase + majhe majhe
  [[0.045, 1.05], [0.2, 0.82], [0.8, 0.82], [0.955, 1.05]].forEach(function (t, i) {
    els.push(forestTree(w * t[0], h * 1.04, t[1], treeColor, dark, "ft" + i));
  });
  // Jhop + ghas niche
  [0.08, 0.24, 0.42, 0.58, 0.76, 0.92].forEach(function (fx, i) {
    els.push(React.createElement("ellipse", { key: "bush" + i, cx: w * fx, cy: h * 0.97, rx: 13, ry: 6, fill: "rgba(21,128,61,.9)" }));
    els.push(React.createElement("path", { key: "grass" + i, d: "M " + (w * fx - 8) + " " + h + " Q " + (w * fx - 10) + " " + (h * 0.82) + " " + (w * fx - 13) + " " + (h * 0.78) + " M " + (w * fx) + " " + h + " Q " + (w * fx) + " " + (h * 0.8) + " " + (w * fx + 3) + " " + (h * 0.74) + " M " + (w * fx + 8) + " " + h + " Q " + (w * fx + 10) + " " + (h * 0.84) + " " + (w * fx + 13) + " " + (h * 0.8), fill: "none", stroke: "#4ade80", strokeWidth: 1.6, strokeLinecap: "round" }));
  });
  // Pata + jonaki (halka jholok)
  [[0.18, 0.22], [0.46, 0.14], [0.7, 0.2], [0.86, 0.34]].forEach(function (p, i) {
    els.push(React.createElement("path", { key: "leaf" + i, d: "M " + (w * p[0]) + " " + (h * p[1]) + " q 5 -6 10 -4 q -2 7 -10 4 Z", fill: "rgba(134,239,172,.85)" }));
  });
  [[0.3, 0.3], [0.56, 0.24], [0.78, 0.42]].forEach(function (p, i) {
    els.push(React.createElement("circle", { key: "fly" + i, cx: w * p[0], cy: h * p[1], r: 1.7, fill: "#fef08a", style: { filter: "drop-shadow(0 0 4px #fde047)" } },
      React.createElement("animate", { attributeName: "opacity", dur: (1.6 + i * 0.5) + "s", repeatCount: "indefinite", values: "1;.25;1" })));
  });
  // Sob seshe lekhar pichone dark backdrop — gach thakbe, likha clear hobe
  els.push(React.createElement("ellipse", { key: "textshade", cx: w / 2, cy: h / 2, rx: w * 0.44, ry: h * 0.56, fill: "url(#" + clipId + "-textshade)" }));
  return React.createElement("g", { key: "forest-inner", clipPath: "url(#" + clipId + ")" }, els);
}

// PrinceForest click: sundor code-drawn bagh (tiger) button er
// border/radius borabor hete ghure ekbar. Constant ghure na —
// sudhu click korle ashe, paa step kore, mukh travel direction e.
function forestTiger(box, radius, direction, speed, tigerColor, burst) {
  var dur = Math.max(3, speed * 1.4);
  var path = orbitPath(box.w, box.h, radius, 0, direction);
  var leg = function (x, phase, key) {
    return React.createElement("g", { key: key },
      React.createElement("animateTransform", { attributeName: "transform", type: "rotate", dur: "0.42s", begin: phase ? "-0.21s" : "0s", repeatCount: "indefinite", values: "-24 " + x + " 6;24 " + x + " 6;-24 " + x + " 6" }),
      React.createElement("path", { d: "M " + x + " 6 L " + x + " 17", stroke: tigerColor, strokeWidth: 5, strokeLinecap: "round" }),
      React.createElement("path", { d: "M " + (x - 2.5) + " 11 L " + (x + 2.5) + " 11", stroke: "#111827", strokeWidth: 2, strokeLinecap: "round" }),
      React.createElement("ellipse", { cx: x + 1.5, cy: 17.5, rx: 4, ry: 2.2, fill: "#fff7ed" })
    );
  };
  return React.createElement("g", { key: "tiger" + burst, opacity: 0, style: { filter: "drop-shadow(0 3px 5px rgba(0,0,0,.45))" } },
    React.createElement("animate", { attributeName: "opacity", dur: dur + "s", repeatCount: "1", fill: "freeze", values: "0;1;1;0", keyTimes: "0;0.08;0.9;1" }),
    React.createElement("animateMotion", { dur: dur + "s", repeatCount: "1", fill: "freeze", rotate: "auto", path: path }),
    React.createElement("g", { transform: "scale(0.82)" },
      React.createElement("g", null,
        React.createElement("animateTransform", { attributeName: "transform", type: "translate", dur: "0.42s", repeatCount: "indefinite", values: "0 0;0 -1.6;0 0" }),
        // Lej (tail) stripe shoho
        React.createElement("path", { d: "M -24 -4 Q -38 -12 -36 -24", fill: "none", stroke: tigerColor, strokeWidth: 5, strokeLinecap: "round" },
          React.createElement("animate", { attributeName: "d", dur: "0.84s", repeatCount: "indefinite", values: "M -24 -4 Q -38 -12 -36 -24;M -24 -4 Q -40 -6 -38 -18;M -24 -4 Q -38 -12 -36 -24" })),
        React.createElement("circle", { cx: -36, cy: -24, r: 3.4, fill: "#111827" }),
        // Pichoner paa (age, halka dark)
        leg(-17, 1, "leg-bl"), leg(15, 0, "leg-fl"),
        // Shorir
        React.createElement("ellipse", { cx: 0, cy: 0, rx: 27, ry: 13, fill: tigerColor }),
        React.createElement("ellipse", { cx: 2, cy: 5, rx: 19, ry: 7.5, fill: "#fff7ed" }),
        React.createElement("ellipse", { cx: -6, cy: -6, rx: 15, ry: 5, fill: "rgba(255,255,255,.35)" }),
        // Gaye kalo stripe
        [-19, -11, -3, 5, 13].map(function (x, i) {
          return React.createElement("path", { key: "st" + i, d: "M " + x + " -12 Q " + (x + 3) + " -4 " + x + " 3", fill: "none", stroke: "#111827", strokeWidth: 3.2, strokeLinecap: "round" });
        }),
        // Samner paa
        leg(-11, 0, "leg-br"), leg(20, 1, "leg-fr"),
        // Matha: kan, mukh, chokh, nak, gof
        React.createElement("circle", { cx: 25, cy: -15, r: 5.5, fill: tigerColor, stroke: "#111827", strokeWidth: 1.4 }),
        React.createElement("circle", { cx: 25, cy: -15, r: 2.6, fill: "#fda4af" }),
        React.createElement("circle", { cx: 37, cy: -14, r: 5.5, fill: tigerColor, stroke: "#111827", strokeWidth: 1.4 }),
        React.createElement("circle", { cx: 37, cy: -14, r: 2.6, fill: "#fda4af" }),
        React.createElement("circle", { cx: 31, cy: -6, r: 13.5, fill: tigerColor }),
        React.createElement("ellipse", { cx: 34, cy: 0, rx: 9, ry: 7, fill: "#fff7ed" }),
        React.createElement("path", { d: "M 24 -18 Q 27 -12 25 -8 M 31 -19 Q 32 -13 31 -9 M 38 -18 Q 36 -12 38 -8", fill: "none", stroke: "#111827", strokeWidth: 2.4, strokeLinecap: "round" }),
        React.createElement("circle", { cx: 28, cy: -9, r: 2.5, fill: "#14532d" }),
        React.createElement("circle", { cx: 37, cy: -9, r: 2.5, fill: "#14532d" }),
        React.createElement("circle", { cx: 28.8, cy: -9.8, r: 0.9, fill: "#ffffff" }),
        React.createElement("circle", { cx: 37.8, cy: -9.8, r: 0.9, fill: "#ffffff" }),
        React.createElement("path", { d: "M 36 -3 L 41 -3 L 38.5 0.5 Z", fill: "#be123c" }),
        React.createElement("path", { d: "M 38.5 0.5 Q 38.5 4 35 4.5 M 38.5 0.5 Q 39 4 42 4", fill: "none", stroke: "#111827", strokeWidth: 1.5, strokeLinecap: "round" }),
        React.createElement("path", { d: "M 41 -1 L 49 -3 M 41 1 L 49 1 M 40 3 L 47 6", fill: "none", stroke: "rgba(255,255,255,.9)", strokeWidth: 1.1, strokeLinecap: "round" })
      )
    )
  );
}


function playMusicUrl(url, loop) {
  try {
    var a = new Audio(url);
    a.loop = !!loop;
    var pr = a.play();
    if (pr && pr.catch) pr.catch(function () {});
    return a;
  } catch (e) { return null; }
}

var SIZES = {
  sm: { padding: "10px 22px", fontSize: 14 },
  md: { padding: "14px 34px", fontSize: 16 },
  lg: { padding: "18px 46px", fontSize: 19 }
};

/**
 * MeteorButton
 *
 * Props:
 *  children / text   Button label. Default: "Enroll Now"
 *  color             Background gradient start color. Default "#7c3aed"
 *  colorTo           Background gradient end color.   Default "#db2777"
 *  textColor         Label color.                     Default "#ffffff"
 *  meteorColor       Meteor + trail color.            Default "#fde68a"
 *  size              "sm" | "md" | "lg".              Default "md"
 *  speed             Seconds per orbit.               Default 3
 *  radius            Border radius in px.             Default 999 (pill)
 *  href              If set, renders an <a> instead of <button>
 *  className         Your own classes (Tailwind works)
 *  style             Extra inline styles
 *  ...rest           onClick, type, disabled, aria-label, etc.
 */
function orbitPath(w, h, radius, inset, direction) {
  // Exact rounded-rectangle path for the button's real size, so the meteor
  // follows the radius smoothly on both sides with no stretching/wobble.
  inset = inset == null ? 1.5 : inset;
  var r = Math.max(2, Math.min(radius, h / 2 - inset, w / 2 - inset));
  var x0 = inset, y0 = inset, x1 = w - inset, y1 = h - inset;
  if (direction === "left") {
    // Counter-clockwise: developer chose left direction
    return (
      "M " + (x1 - r) + " " + y0 +
      " H " + (x0 + r) +
      " A " + r + " " + r + " 0 0 0 " + x0 + " " + (y0 + r) +
      " V " + (y1 - r) +
      " A " + r + " " + r + " 0 0 0 " + (x0 + r) + " " + y1 +
      " H " + (x1 - r) +
      " A " + r + " " + r + " 0 0 0 " + x1 + " " + (y1 - r) +
      " V " + (y0 + r) +
      " A " + r + " " + r + " 0 0 0 " + (x1 - r) + " " + y0 + " Z"
    );
  }
  return (
    "M " + (x0 + r) + " " + y0 +
    " H " + (x1 - r) +
    " A " + r + " " + r + " 0 0 1 " + x1 + " " + (y0 + r) +
    " V " + (y1 - r) +
    " A " + r + " " + r + " 0 0 1 " + (x1 - r) + " " + y1 +
    " H " + (x0 + r) +
    " A " + r + " " + r + " 0 0 1 " + x0 + " " + (y1 - r) +
    " V " + (y0 + r) +
    " A " + r + " " + r + " 0 0 1 " + (x0 + r) + " " + y0 + " Z"
  );
}

function MeteorButton(props) {
  props = props || {};
  ensureStyle();

  var btnRef = React.useRef(null);
  var burstState = React.useState(0); // PrinceSpider click web-shoot burst
  var spiderUid = React.useId ? React.useId().replace(/[^a-zA-Z0-9]/g, "") : "x";
  var spiderClipId = "prince-spider-web-" + spiderUid;
  var forestClipId = "prince-forest-" + spiderUid;
  var burst = burstState[0];
  var setBurst = burstState[1];
  var sizeState = React.useState({ w: 200, h: 48 });
  var box = sizeState[0];
  var setBox = sizeState[1];
  React.useEffect(function () {
    var el = btnRef.current;
    if (!el) return;
    function measure() {
      var r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        setBox(function (prev) {
          return Math.abs(prev.w - r.width) < 0.5 && Math.abs(prev.h - r.height) < 0.5
            ? prev
            : { w: r.width, h: r.height };
        });
      }
    }
    measure();
    if (typeof ResizeObserver !== "undefined") {
      var ro = new ResizeObserver(measure);
      ro.observe(el);
      return function () { ro.disconnect(); };
    }
    window.addEventListener("resize", measure);
    return function () { window.removeEventListener("resize", measure); };
  }, []);

  var size = SIZES[props.size] || SIZES.md;
  var color = props.color || "#7c3aed";
  var colorTo = props.colorTo || "#db2777";
  var textColor = props.textColor || "#ffffff";
  var meteorColor = props.meteorColor || "#fde68a";
  var speed = props.speed || 3;
  var radius = props.radius == null ? 999 : props.radius;
  var label = props.children != null ? props.children : (props.text || "Enroll Now");
  var icon = props.model || props.icon || "meteor"; // model change: meteor|rocket|satellite|star|car|plane
  var iconColor = props.carColor || props.iconColor || "#ef4444"; // car color, developer's choice
  var carSize = props.carSize || props.iconSize || 1; // 0.7 small, 1 normal, 1.4 big
  var windowColor = props.windowColor || "#bae6fd";
  var wheelColor = props.wheelColor || "#111827";
  var carModel = props.carModel || "sedan"; // sedan | sports | truck | bmw
  var bulletColor = props.bulletColor || "#fbbf24";
  var crownColor = props.crownColor || "#f59e0b";
  var animal = props.animal || ""; // any animal emoji instead of dog
  var webColor = props.webColor || "#ffffff"; // PrinceSpider web color
  var spiderColor = props.spiderColor || "#b91c1c"; // PrinceSpider body color
  var treeColor = props.treeColor || "#15803d"; // PrinceForest tree color
  var tigerColor = props.tigerColor || "#f59e0b"; // PrinceForest tiger color
  var design = props.design || "real"; // earth design: real|classic|night
  var direction = (props.direction === "left" || props.direction === "counterclockwise" || props.direction === "ccw" || props.direction === "reverse") ? "left" : "right"; // any button, any direction // developer: left or right
  var gunColor = props.gunColor || "#111827"; // gun modify: color
  var gunSize = props.gunSize || 1; // gun modify: size
  var showTarget = props.showTarget === true; // target OFF by default (King dislikes it)
  var CAR_MODELS = {'sedan': ['M -14 3 L -13 -1 Q -12.5 -3.5 -9 -4 L -5 -8.5 Q -4 -10.5 -1 -10.5 L 4 -10.5 Q 6.5 -10.5 8.5 -7.5 L 11 -4 L 13.5 -3 Q 15 -2.5 15 0 L 15 3 Q 15 4.5 13.5 4.5 L 11.5 4.5 A 3.6 3.6 0 0 0 4.5 4.5 L -4.5 4.5 A 3.6 3.6 0 0 0 -11.5 4.5 L -13 4.5 Q -14.5 4.5 -14 3 Z', 'M -3.5 -9 L -0.5 -9 L -0.5 -4.5 L -6 -4.5 Z M 1 -9 L 3.8 -9 Q 5.5 -9 7 -6.5 L 8.5 -4.5 L 1 -4.5 Z'], 'sports': ['M -15 3 L -14.5 0 Q -14 -2 -9 -2.8 L -3 -6.8 Q -1.5 -8 2 -7.8 L 7 -6.5 Q 12 -4.5 14.5 -2 Q 15.8 -1 15.8 1.2 L 15.8 3 Q 15.8 4.5 14.3 4.5 L 12 4.5 A 3.6 3.6 0 0 0 5 4.5 L -4 4.5 A 3.6 3.6 0 0 0 -11 4.5 L -13.5 4.5 Q -15 4.5 -15 3 Z', 'M -1 -6.8 L 2.5 -6.6 Q 6 -5.8 9 -3.8 L 1 -3.6 Z M -5.5 -3.6 L -2 -6.6 L -2.5 -3.6 Z'], 'truck': ['M -15 4 L -15 -9 Q -15 -10.5 -13.5 -10.5 L 0 -10.5 Q 1.5 -10.5 1.5 -9 L 1.5 -2.5 L 5 -2.5 L 8 -7.5 Q 9 -9 11 -9 L 13 -9 Q 15 -9 15 -6.5 L 15 4 Q 15 5 13.8 5 L 12 5 A 3.6 3.6 0 0 0 5 5 L -5 5 A 3.6 3.6 0 0 0 -12 5 L -13.8 5 Q -15 5 -15 4 Z', 'M 6.5 -3.8 L 9 -7.8 L 13.5 -7.8 L 13.5 -3.8 Z']};
  CAR_MODELS.bmw = ['M -16 3 L -15.5 -0.5 Q -15 -3 -10 -3.8 L -5 -8 Q -3.5 -9.8 0 -9.8 L 4.5 -9.8 Q 7 -9.8 9.5 -6.8 L 12 -4.2 L 15.5 -3.2 Q 17 -2.6 17 0 L 17 3 Q 17 4.6 15.4 4.6 L 13.2 4.6 A 3.7 3.7 0 0 0 5.8 4.6 L -5.8 4.6 A 3.7 3.7 0 0 0 -13.2 4.6 L -14.6 4.6 Q -16.2 4.6 -16 3 Z', 'M -3.8 -8.8 L -0.4 -8.8 L -0.4 -4.6 L -6.4 -4.6 Z M 0.8 -8.8 L 4.2 -8.8 Q 6.2 -8.8 8.2 -6.2 L 9.8 -4.6 L 0.8 -4.6 Z', 'M 14.2 -2.2 L 16.4 -1.8 L 16.4 1.6 L 14.6 1.8 Q 13.8 0 14.2 -2.2 Z M 11.8 -3.4 L 14 -2.9 L 13.6 -1.4 L 11.6 -2 Z'];
  var carShape = CAR_MODELS[carModel] || CAR_MODELS.sedan; // "meteor" | "rocket" | "satellite" | "star" | "car" | "plane"

  var style = Object.assign(
    {
      padding: size.padding,
      fontSize: props.textSize || props.fontSize || (icon === "forest" ? size.fontSize + 1 : size.fontSize),
      fontWeight: icon === "forest" ? 800 : undefined,
      letterSpacing: icon === "forest" ? "0.01em" : undefined,
      color: textColor,
      borderRadius: radius,
      background: icon === "forest" ? "linear-gradient(180deg," + color + "," + colorTo + ")" : "linear-gradient(135deg," + color + "," + colorTo + ")",
      border: icon === "forest" ? "1px solid rgba(167,243,208,.5)" : undefined,
      boxShadow: icon === "forest" ? "0 10px 28px rgba(6,95,70,.5), inset 0 1px 0 rgba(255,255,255,.25)" : "0 10px 30px -8px " + color,
      textShadow: icon === "spider" ? "0 1px 6px rgba(8,4,32,.75), 0 0 2px rgba(8,4,32,.9)" : icon === "forest" ? "0 1px 2px rgba(0,0,0,.95), 0 2px 6px rgba(0,0,0,.9), 0 0 14px rgba(1,26,18,.95), 0 0 3px rgba(236,253,245,.35)" : undefined
    },
    props.style || {}
  );

  // Everything runs exactly on top of the radius border (inset 0),
  // including the meteor (ulka pindo) and its trail.
  var path = orbitPath(box.w, box.h, radius, 0, direction);

  var orbit = React.createElement(
    "svg",
    {
      key: "orbit",
      className: "prince-meteor-btn__orbit",
      viewBox: "0 0 " + box.w + " " + box.h,
      "aria-hidden": "true"
    },
    // Faint full border (meteor only — rocket button shows only the rocket)
    (icon !== "meteor" && icon !== "king")
      ? null
      : React.createElement("path", {
      d: path,
      fill: "none",
      stroke: meteorColor,
      strokeOpacity: 0.35,
      strokeWidth: 2,
      vectorEffect: "non-scaling-stroke"
    }),
    // Glowing trail chasing the meteor (meteor only)
    (icon !== "meteor" && icon !== "king")
      ? null
      : React.createElement("path", {
      d: path,
      fill: "none",
      stroke: meteorColor,
      strokeWidth: 3,
      strokeLinecap: "round",
      pathLength: 100,
      strokeDasharray: "14 86",
      vectorEffect: "non-scaling-stroke",
      style: {
        filter: "drop-shadow(0 0 5px " + meteorColor + ")",
        animation: "prince-meteor-trail " + speed + "s linear infinite" + (direction === "left" ? " reverse" : "")
      }
    }),
    // Meteor head — or a rocket flying around the radius
    (icon !== "meteor" && icon !== "king")
      ? React.createElement(
          "g",
          null,
          // The rocket emoji points diagonally up-right; rotate it 45deg so
          // its nose faces the direction of travel instead of moving crooked.
          icon === "car"
            ? React.createElement(
                "g",
                { transform: "scale(" + carSize + ")", style: { filter: "drop-shadow(0 2px 3px rgba(0,0,0,.35))" } },
                // Car body — fill is the developer-chosen carColor
                React.createElement("path", {
                  d: carShape[0],
                  fill: iconColor
                }),
                // Windows
                React.createElement("path", {
                  d: carShape[1],
                  fill: windowColor
                }),
                carShape[2]
                  ? React.createElement("path", { d: carShape[2], fill: "#111827" })
                  : null,
                // Wheels
                React.createElement("circle", { cx: -8, cy: 4.5, r: 3.2, fill: wheelColor }),
                React.createElement("circle", { cx: 8, cy: 4.5, r: 3.2, fill: wheelColor }),
                React.createElement("circle", { cx: -8, cy: 4.5, r: 1.3, fill: "#e5e7eb" }),
                React.createElement("circle", { cx: 8, cy: 4.5, r: 1.3, fill: "#e5e7eb" })
              )
            : icon === "gun"
            ? React.createElement(
                "g",
                { transform: "scale(" + gunSize + ")", style: { filter: "drop-shadow(0 2px 3px rgba(0,0,0,.4))" } },
                React.createElement("path", { d: "M -13 -6 H 12 Q 15 -6 15 -3.5 L 15 -2 Q 15 0 12.5 0 H -1 L 1 8.5 Q 1.4 10.6 -0.8 11 L -4.5 11.4 Q -6.6 11.6 -7.2 9.5 L -9 0 H -13 Q -14.5 0 -14.5 -2 L -14.5 -4 Q -14.5 -6 -13 -6 Z", fill: gunColor }),
                React.createElement("path", { d: "M -12 -4.2 H 13 M -6 2 L -4.8 9 M 3 0.8 Q 5 3 3.4 5.4", fill: "none", stroke: "rgba(255,255,255,.55)", strokeWidth: 1.2, strokeLinecap: "round" }),
                React.createElement(
                  "text",
                  { x: 19, y: -3, fontSize: 13, textAnchor: "middle", dominantBaseline: "central" },
                  "\uD83D\uDCA5",
                  React.createElement("animate", { attributeName: "opacity", dur: "0.9s", repeatCount: "indefinite", values: "1;0.15;1" })
                )
              )
            : React.createElement(
                "g",
                { transform: icon === "rocket" || icon === "plane" ? "rotate(45)" : undefined },
                React.createElement(
                  "text",
                  {
                    fontSize: 17,
                    textAnchor: "middle",
                    dominantBaseline: "central",
                    style: { filter: "drop-shadow(0 0 6px " + meteorColor + ")" }
                  },
                  icon === "rocket" ? "\uD83D\uDE80" : icon === "plane" ? "\u2708\uFE0F" : icon === "star" ? "\u2B50" : icon === "gun" ? "\uD83D\uDD2B" : icon === "train" ? "\uD83D\uDE82" : icon === "ship" ? "\uD83D\uDEA2" : icon === "heart" ? "\u2764\uFE0F" : icon === "fire" ? "\uD83D\uDD25" : icon === "moon" ? "\uD83C\uDF19" : icon === "sun" ? "\u2600\uFE0F" : icon === "crown" ? "\uD83D\uDC51" : icon === "ball" ? "\u26BD" : icon === "butterfly" ? "\uD83E\uDD8B" : icon === "tomjerry" ? "\uD83D\uDC31" : icon === "saturn" ? "\uD83E\uDE90" : icon === "sparkle" ? "\u2728" : (icon === "king" || icon === "kingcrown" || icon === "planets" || icon === "dino" || icon === "moonlight" || icon === "moonstar" || icon === "earth" || icon === "jupiter" || icon === "galaxy" || icon === "stone" || icon === "zigzag" || icon === "torn" || icon === "dogwalk" || icon === "rain" || icon === "spider" || icon === "forest") ? "" : icon === "santa" ? "\uD83D\uDEF7" : "\uD83D\uDEF0\uFE0F"
                )
              ),
          React.createElement("animateMotion", {
            dur: speed + "s",
            repeatCount: "indefinite",
            rotate: icon === "rocket" || icon === "car" || icon === "plane" || icon === "gun" || icon === "train" ? "auto" : 0,
            path: path
          })
        )
      : React.createElement(
          "circle",
          {
            r: 4,
            fill: "#ffffff",
            style: {
              filter:
                "drop-shadow(0 0 6px " + meteorColor + ") drop-shadow(0 0 12px " + meteorColor + ")",
              animation: "prince-meteor-pulse 1s ease-in-out infinite"
            }
          },
          React.createElement("animateMotion", {
            dur: speed + "s",
            repeatCount: "indefinite",
            path: path
          })
        ),
    // PrinceGun target: bullet hits it every lap (thik marbe)
    icon !== "gun" || !showTarget
      ? null
      : React.createElement(
          "g",
          null,
          React.createElement(
            "text",
            { x: Math.min(radius, box.h / 2), y: 0, fontSize: 18, textAnchor: "middle", dominantBaseline: "central" },
            "\uD83C\uDFAF"
          ),
          React.createElement(
            "text",
            { x: Math.min(radius, box.h / 2), y: 0, fontSize: 20, textAnchor: "middle", dominantBaseline: "central", opacity: 0 },
            "\uD83D\uDCA5",
            React.createElement("animate", {
              attributeName: "opacity",
              dur: speed + "s",
              repeatCount: "indefinite",
              values: "0;0;1;0;0",
              keyTimes: "0;0.88;0.91;0.97;1"
            })
          )
        ),
    // PrinceGun: the fired bullet orbits the radius ahead of the gun
    icon !== "gun"
      ? null
      : React.createElement(
          "g",
          null,
          React.createElement("line", { x1: -11, y1: 0, x2: -4, y2: 0, stroke: bulletColor, strokeWidth: 2, strokeLinecap: "round", opacity: 0.7 }),
          React.createElement("ellipse", { rx: 4, ry: 2, fill: bulletColor, style: { filter: "drop-shadow(0 0 5px " + bulletColor + ")" } }),
          React.createElement("animateMotion", {
            dur: speed + "s",
            begin: "-" + speed * 0.09 + "s",
            repeatCount: "indefinite",
            rotate: "auto",
            path: path
          })
        ),
    // PrinceSanta: 2 reindeer pull Santa (sitting on sleigh, gift behind)
    icon !== "santa"
      ? null
      : React.createElement(
          "g",
          null,
          React.createElement("g", null,
            React.createElement("g", { transform: "translate(0 -10)" },
              React.createElement("text", { fontSize: 19, textAnchor: "middle", dominantBaseline: "central" }, "\uD83C\uDF85")),
            React.createElement("animateMotion", { dur: speed + "s", repeatCount: "indefinite", path: path })),
          React.createElement("text", { fontSize: 16, textAnchor: "middle", dominantBaseline: "central" }, "\uD83C\uDF81",
            React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0.955 + "s", repeatCount: "indefinite", path: path })),
          React.createElement("g", null,
            React.createElement("g", { transform: "scale(-1 1)" },
              React.createElement("text", { fontSize: 17, textAnchor: "middle", dominantBaseline: "central" }, "\uD83E\uDD8C")),
            React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0.07 + "s", repeatCount: "indefinite", path: path })),
          React.createElement("g", null,
            React.createElement("g", { transform: "scale(-1 1)" },
              React.createElement("text", { fontSize: 17, textAnchor: "middle", dominantBaseline: "central" }, "\uD83E\uDD8C")),
            React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0.12 + "s", repeatCount: "indefinite", path: path }))
        ),
    // PrinceKing: code-drawn crown (mukut) orbits, crownColor changeable
    icon !== "kingcrown"
      ? null
      : React.createElement("g", null,
          React.createElement("path", { d: "M -15 9 L -17 -7 L -6 1 L 0 -12 L 6 1 L 17 -7 L 15 9 Z", fill: crownColor, stroke: "rgba(0,0,0,.25)", strokeWidth: 1, strokeLinejoin: "round" }),
          React.createElement("rect", { x: -15, y: 9, width: 30, height: 4.5, rx: 2, fill: crownColor, stroke: "rgba(0,0,0,.25)" }),
          React.createElement("circle", { cx: 0, cy: 3, r: 2.6, fill: "#ef4444" }),
          React.createElement("circle", { cx: -8, cy: 5, r: 2, fill: "#3b82f6" }),
          React.createElement("circle", { cx: 8, cy: 5, r: 2, fill: "#22c55e" }),
          React.createElement("animateMotion", { dur: speed + "s", repeatCount: "indefinite", path: path })),
    // PrincePlanets: sun, earth, saturn, mars, moon, star all orbit
    icon !== "planets"
      ? null
      : React.createElement("g", null,
          React.createElement("text", { fontSize: 20, textAnchor: "middle", dominantBaseline: "central" }, "\u2600\uFE0F",
            React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0 + "s", repeatCount: "indefinite", path: path })),
          React.createElement("text", { fontSize: 19, textAnchor: "middle", dominantBaseline: "central" }, "\uD83C\uDF0D",
            React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0.18 + "s", repeatCount: "indefinite", path: path })),
          React.createElement("text", { fontSize: 20, textAnchor: "middle", dominantBaseline: "central" }, "\uD83E\uDE90",
            React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0.36 + "s", repeatCount: "indefinite", path: path })),
          React.createElement("text", { fontSize: 16, textAnchor: "middle", dominantBaseline: "central" }, "\uD83D\uDD34",
            React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0.54 + "s", repeatCount: "indefinite", path: path })),
          React.createElement("text", { fontSize: 17, textAnchor: "middle", dominantBaseline: "central" }, "\uD83C\uDF19",
            React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0.72 + "s", repeatCount: "indefinite", path: path })),
          React.createElement("text", { fontSize: 15, textAnchor: "middle", dominantBaseline: "central" }, "\u2B50",
            React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0.88 + "s", repeatCount: "indefinite", path: path }))),
    // PrinceStar: bright first star, fading connected stars behind
    icon !== "star"
      ? null
      : React.createElement("g", null,
          React.createElement("path", { d: path, fill: "none", stroke: "#facc15", strokeWidth: 2.5, strokeLinecap: "round", pathLength: 100, strokeDasharray: "16 84", opacity: 0.75, style: { filter: "drop-shadow(0 0 5px #facc15)", animation: "prince-meteor-trail " + speed + "s linear infinite" + (direction === "left" ? " reverse" : "") } }),
          React.createElement("text", { fontSize: 14, textAnchor: "middle", dominantBaseline: "central", opacity: 0.65 }, "\u2B50",
            React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0.95 + "s", repeatCount: "indefinite", path: path })),
          React.createElement("text", { fontSize: 13, textAnchor: "middle", dominantBaseline: "central", opacity: 0.55 }, "\u2B50",
            React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0.91 + "s", repeatCount: "indefinite", path: path })),
          React.createElement("text", { fontSize: 11, textAnchor: "middle", dominantBaseline: "central", opacity: 0.45 }, "\u2B50",
            React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0.87 + "s", repeatCount: "indefinite", path: path }))),
    // PrinceDino: dinosaur + egg orbit, speckled egg design inside
    icon !== "dino"
      ? null
      : React.createElement("g", null,
          React.createElement("ellipse", { cx: box.w / 2, cy: box.h / 2, rx: box.w / 2 - 14, ry: box.h / 2 - 6, fill: "rgba(254,243,199,.28)" }),
          React.createElement("circle", { cx: box.w * 0.28, cy: box.h * 0.35, r: 5, fill: "rgba(180,83,9,.35)" }),
          React.createElement("circle", { cx: box.w * 0.72, cy: box.h * 0.62, r: 6, fill: "rgba(180,83,9,.3)" }),
          React.createElement("circle", { cx: box.w * 0.58, cy: box.h * 0.28, r: 4, fill: "rgba(180,83,9,.35)" }),
          React.createElement("circle", { cx: box.w * 0.4, cy: box.h * 0.7, r: 4.5, fill: "rgba(180,83,9,.3)" }),
          React.createElement("text", { fontSize: 20, textAnchor: "middle", dominantBaseline: "central" }, "\uD83E\uDD96",
            React.createElement("animateMotion", { dur: speed + "s", repeatCount: "indefinite", path: path }))),
    // PrinceMoonlight: moon design inside (craters), moon orbits
    icon !== "moonlight"
      ? null
      : React.createElement("g", null,
          React.createElement("ellipse", { cx: box.w / 2, cy: box.h / 2, rx: box.w / 2 - 12, ry: box.h / 2 - 5, fill: "rgba(226,232,240,.22)" }),
          React.createElement("circle", { cx: box.w * 0.3, cy: box.h * 0.38, r: 7, fill: "rgba(148,163,184,.45)" }),
          React.createElement("circle", { cx: box.w * 0.68, cy: box.h * 0.6, r: 9, fill: "rgba(148,163,184,.4)" }),
          React.createElement("circle", { cx: box.w * 0.55, cy: box.h * 0.3, r: 5, fill: "rgba(148,163,184,.45)" }),
          React.createElement("circle", { cx: box.w * 0.42, cy: box.h * 0.72, r: 5.5, fill: "rgba(148,163,184,.35)" }),
          React.createElement("text", { fontSize: 20, textAnchor: "middle", dominantBaseline: "central" }, "\uD83C\uDF19",
            React.createElement("animateMotion", { dur: speed + "s", repeatCount: "indefinite", path: path })),
          React.createElement("text", { fontSize: 13, textAnchor: "middle", dominantBaseline: "central" }, "\u2B50",
            React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0.94 + "s", repeatCount: "indefinite", path: path }))),
    // PrinceMoonStar: moon + stars inside, they do NOT orbit (twinkle only)
    icon !== "moonstar"
      ? null
      : React.createElement("g", null,
          React.createElement("text", { x: 26, y: box.h / 2, fontSize: 22, textAnchor: "middle", dominantBaseline: "central" }, "\uD83C\uDF19"),
          React.createElement("text", { x: box.w - 26, y: box.h / 2, fontSize: 18, textAnchor: "middle", dominantBaseline: "central" }, "\u2B50",
            React.createElement("animate", { attributeName: "opacity", dur: "1.6s", repeatCount: "indefinite", values: "1;.35;1" })),
          React.createElement("text", { x: box.w - 52, y: 14, fontSize: 12, textAnchor: "middle", dominantBaseline: "central" }, "\u2728",
            React.createElement("animate", { attributeName: "opacity", dur: "2.2s", repeatCount: "indefinite", values: ".35;1;.35" })),
          React.createElement("text", { x: 52, y: box.h - 13, fontSize: 11, textAnchor: "middle", dominantBaseline: "central" }, "\u2728",
            React.createElement("animate", { attributeName: "opacity", dur: "1.9s", repeatCount: "indefinite", values: "1;.4;1" }))),
    // PrinceEarth: earth design inside (continents), earth orbits
    icon !== "earth"
      ? null
      : React.createElement("g", null,
          React.createElement("ellipse", { cx: box.w * 0.3, cy: box.h * 0.42, rx: 26, ry: 13, fill: design === "classic" ? "rgba(34,197,94,.8)" : design === "night" ? "rgba(30,41,59,.9)" : "rgba(180,83,9,.8)" }),
          React.createElement("ellipse", { cx: box.w * 0.66, cy: box.h * 0.62, rx: 30, ry: 14, fill: design === "classic" ? "rgba(22,163,74,.8)" : design === "night" ? "rgba(15,23,42,.9)" : "rgba(21,128,61,.75)" }),
          React.createElement("ellipse", { cx: box.w * 0.52, cy: box.h * 0.3, rx: 18, ry: 9, fill: "rgba(255,255,255,.8)" }),
          React.createElement("ellipse", { cx: box.w * 0.82, cy: box.h * 0.34, rx: 14, ry: 8, fill: "rgba(255,255,255,.65)" }),
          React.createElement("path", { d: path, fill: "none", stroke: "#7dd3fc", strokeWidth: 3, strokeLinecap: "round", pathLength: 100, strokeDasharray: "14 86", style: { filter: "drop-shadow(0 0 6px #38bdf8)", animation: "prince-meteor-trail " + speed + "s linear infinite" + (direction === "left" ? " reverse" : "") } }),
          React.createElement("text", { fontSize: 20, textAnchor: "middle", dominantBaseline: "central" }, "\uD83D\uDEF0\uFE0F",
            React.createElement("animateMotion", { dur: speed + "s", repeatCount: "indefinite", path: path }))),
    // PrinceJupiter: exact Jupiter bands + Great Red Spot inside
    icon !== "jupiter"
      ? null
      : React.createElement("g", null,
          React.createElement("rect", { x: 0, y: box.h * 0.16, width: box.w, height: box.h * 0.14, fill: "rgba(217,164,120,.75)" }),
          React.createElement("rect", { x: 0, y: box.h * 0.34, width: box.w, height: box.h * 0.16, fill: "rgba(194,105,62,.8)" }),
          React.createElement("rect", { x: 0, y: box.h * 0.54, width: box.w, height: box.h * 0.13, fill: "rgba(245,230,205,.85)" }),
          React.createElement("rect", { x: 0, y: box.h * 0.72, width: box.w, height: box.h * 0.14, fill: "rgba(176,124,88,.75)" }),
          React.createElement("ellipse", { cx: box.w * 0.78, cy: box.h * 0.62, rx: 24, ry: 13, fill: "#ea580c" }),
          React.createElement("ellipse", { cx: box.w * 0.78, cy: box.h * 0.62, rx: 14, ry: 8, fill: "#c2410c" }),
          React.createElement("path", { d: path, fill: "none", stroke: "#fff7ed", strokeWidth: 4, strokeLinecap: "round", pathLength: 100, strokeDasharray: "14 86", style: { filter: "drop-shadow(0 0 6px #fb923c)", animation: "prince-meteor-trail " + speed + "s linear infinite" + (direction === "left" ? " reverse" : "") } }),
          React.createElement("text", { fontSize: 19, textAnchor: "middle", dominantBaseline: "central" }, "\uD83D\uDEF0\uFE0F",
            React.createElement("animateMotion", { dur: speed + "s", repeatCount: "indefinite", path: path }))),
    // PrinceGalaxy: galaxy effect inside, star orbits
    icon !== "galaxy"
      ? null
      : React.createElement("g", null,
          React.createElement("ellipse", { cx: box.w * 0.5, cy: box.h * 0.5, rx: box.w * 0.34, ry: box.h * 0.34, fill: "rgba(168,85,247,.45)" }),
          React.createElement("ellipse", { cx: box.w * 0.5, cy: box.h * 0.5, rx: box.w * 0.2, ry: box.h * 0.24, fill: "rgba(236,72,153,.4)" }),
          React.createElement("ellipse", { cx: box.w * 0.5, cy: box.h * 0.5, rx: box.w * 0.09, ry: box.h * 0.15, fill: "rgba(255,255,255,.75)" }),
          React.createElement("circle", { cx: box.w * 0.33799999999999997, cy: box.h * 0.207, r: 2.0, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.107, cy: box.h * 0.53, r: 1.6, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.09300000000000001, cy: box.h * 0.506, r: 1.1, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.439, cy: box.h * 0.139, r: 1.1, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.431, cy: box.h * 0.775, r: 1.2, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.245, cy: box.h * 0.607, r: 2.5, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.5710000000000001, cy: box.h * 0.413, r: 2.6, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.083, cy: box.h * 0.8009999999999999, r: 1.5, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.17300000000000001, cy: box.h * 0.179, r: 1.5, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.7909999999999999, cy: box.h * 0.23199999999999998, r: 1.9, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.628, cy: box.h * 0.39299999999999996, r: 1.9, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.098, cy: box.h * 0.13, r: 1.3, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.6659999999999999, cy: box.h * 0.439, r: 1.5, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.579, cy: box.h * 0.461, r: 1.5, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.7709999999999999, cy: box.h * 0.667, r: 1.4, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.568, cy: box.h * 0.521, r: 2.4, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.711, cy: box.h * 0.322, r: 2.6, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.149, cy: box.h * 0.431, r: 2.2, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.18, cy: box.h * 0.491, r: 1.1, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.655, cy: box.h * 0.722, r: 1.9, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.845, cy: box.h * 0.344, r: 2.1, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.5870000000000001, cy: box.h * 0.5670000000000001, r: 1.7, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.813, cy: box.h * 0.8740000000000001, r: 1.8, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.6509999999999999, cy: box.h * 0.131, r: 2.1, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.635, cy: box.h * 0.914, r: 2.3, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.302, cy: box.h * 0.40399999999999997, r: 2.1, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.061, cy: box.h * 0.46799999999999997, r: 1.3, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.14800000000000002, cy: box.h * 0.13, r: 2.2, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.159, cy: box.h * 0.28800000000000003, r: 1.6, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.8420000000000001, cy: box.h * 0.14800000000000002, r: 1.7, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.545, cy: box.h * 0.8220000000000001, r: 2.3, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.835, cy: box.h * 0.314, r: 1.7, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.37, cy: box.h * 0.823, r: 2.5, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.179, cy: box.h * 0.228, r: 1.4, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.255, cy: box.h * 0.48700000000000004, r: 1.9, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("circle", { cx: box.w * 0.282, cy: box.h * 0.083, r: 1.7, fill: "#ffffff", opacity: 0.9 }),
          React.createElement("text", { fontSize: 20, textAnchor: "middle", dominantBaseline: "central" }, "\u2B50",
            React.createElement("animateMotion", { dur: speed + "s", repeatCount: "indefinite", path: path }))),
    // PrinceStone: stone cracks inside, rock orbits
    icon !== "stone" || design === "smooth"
      ? null
      : React.createElement("g", { stroke: "rgba(0,0,0,.65)", strokeWidth: 2.6, fill: "none" },
          React.createElement("path", { d: "M " + box.w * 0.18 + " " + box.h * 0.2 + " L " + box.w * 0.3 + " " + box.h * 0.45 + " L " + box.w * 0.24 + " " + box.h * 0.7 }),
          React.createElement("path", { d: "M " + box.w * 0.82 + " " + box.h * 0.25 + " L " + box.w * 0.72 + " " + box.h * 0.5 + " L " + box.w * 0.8 + " " + box.h * 0.78 }),
          design === "plain" ? null : design === "static"
            ? React.createElement("text", { x: box.w - 30, y: box.h / 2, fontSize: 19, textAnchor: "middle", dominantBaseline: "central", stroke: "none" }, "\uD83E\uDEA8")
            : React.createElement("text", { fontSize: 19, textAnchor: "middle", dominantBaseline: "central", stroke: "none" }, "\uD83E\uDEA8",
                React.createElement("animateMotion", { dur: speed + "s", repeatCount: "indefinite", path: path }))),
    // PrinceZigzag: lightning orbits zigzag button
    icon !== "zigzag"
      ? null
      : React.createElement("text", { fontSize: 20, textAnchor: "middle", dominantBaseline: "central" }, "\u26A1",
          React.createElement("animateMotion", { dur: speed + "s", repeatCount: "indefinite", path: path })),
    // PrinceTorn alter: design="radius" shows dashed radius line
    icon !== "torn" || design !== "radius"
      ? null
      : React.createElement("path", { d: path, fill: "none", stroke: "rgba(220,38,38,.45)", strokeWidth: 1.6, strokeDasharray: "4 5", transform: "translate(" + box.w / 2 + " " + box.h / 2 + ") scale(0.93 0.8) translate(" + -box.w / 2 + " " + -box.h / 2 + ")" }),
    // PrinceTorn: scissors orbit torn button
    icon !== "torn"
      ? null
      : React.createElement("g", { transform: "translate(" + box.w / 2 + " " + box.h / 2 + ") scale(0.93 0.8) translate(" + -box.w / 2 + " " + -box.h / 2 + ")" },
          React.createElement("animateMotion", { dur: speed + "s", repeatCount: "indefinite", path: path, rotate: "auto" }),
          React.createElement("g", null,
            React.createElement("animateTransform", { attributeName: "transform", type: "rotate", dur: "0.45s", repeatCount: "indefinite", values: "-16;4;-16" }),
            React.createElement("path", { d: "M -11 -7 L 13 2 L -9 3 Z", fill: "#d1d5db", stroke: "#374151", strokeWidth: 1 }),
            React.createElement("circle", { cx: -12, cy: -8, r: 4.5, fill: "none", stroke: "#dc2626", strokeWidth: 2.4 })),
          React.createElement("g", null,
            React.createElement("animateTransform", { attributeName: "transform", type: "rotate", dur: "0.45s", repeatCount: "indefinite", values: "16;-4;16" }),
            React.createElement("path", { d: "M -11 7 L 13 -2 L -9 -3 Z", fill: "#e5e7eb", stroke: "#374151", strokeWidth: 1 }),
            React.createElement("circle", { cx: -12, cy: 8, r: 4.5, fill: "none", stroke: "#dc2626", strokeWidth: 2.4 })),
          React.createElement("circle", { cx: -4, cy: 0, r: 2, fill: "#111827" })),
    // Park inside DogWalk button: trees, grass, bench
    icon !== "dogwalk"
      ? null
      : React.createElement("g", null,
          React.createElement("ellipse", { cx: box.w * 0.5, cy: box.h * 0.92, rx: box.w * 0.46, ry: box.h * 0.2, fill: "rgba(34,197,94,.55)" }),
          React.createElement("text", { x: box.w * 0.14, y: box.h * 0.52, fontSize: 22, textAnchor: "middle", dominantBaseline: "central" }, "\uD83C\uDF33"),
          React.createElement("text", { x: box.w * 0.86, y: box.h * 0.52, fontSize: 22, textAnchor: "middle", dominantBaseline: "central" }, "\uD83C\uDF33"),
          React.createElement("text", { x: box.w * 0.5, y: box.h * 0.3, fontSize: 15, textAnchor: "middle", dominantBaseline: "central" }, "\u2600\uFE0F")),
    // PrinceDogWalk: man + dog walking, leash dog neck to man hand
    icon !== "dogwalk"
      ? null
      : React.createElement("g", null,
          React.createElement("animateMotion", { dur: speed + "s", repeatCount: "indefinite", path: path }),
          React.createElement("line", { x1: 14, y1: -2, x2: -14, y2: -4, stroke: "#92400e", strokeWidth: 2 }),
          React.createElement("circle", { cx: -14, cy: -4, r: 3, fill: "none", stroke: "#dc2626", strokeWidth: 2 }),
          React.createElement("circle", { cx: 22, cy: -14, r: 5, fill: "#fbbf24" }),
          React.createElement("line", { x1: 22, y1: -9, x2: 20, y2: 4, stroke: "#1d4ed8", strokeWidth: 4, strokeLinecap: "round" }),
          React.createElement("line", { x1: 21, y1: -5, x2: 14, y2: -2, stroke: "#f59e0b", strokeWidth: 3, strokeLinecap: "round" }),
          React.createElement("g", null,
            React.createElement("animateTransform", { attributeName: "transform", type: "rotate", dur: "0.5s", repeatCount: "indefinite", values: "-22 20 4;22 20 4;-22 20 4" }),
            React.createElement("line", { x1: 20, y1: 4, x2: 20, y2: 16, stroke: "#111827", strokeWidth: 3.4, strokeLinecap: "round" })),
          React.createElement("g", null,
            React.createElement("animateTransform", { attributeName: "transform", type: "rotate", dur: "0.5s", repeatCount: "indefinite", values: "22 20 4;-22 20 4;22 20 4" }),
            React.createElement("line", { x1: 20, y1: 4, x2: 20, y2: 16, stroke: "#374151", strokeWidth: 3.4, strokeLinecap: "round" })),
          React.createElement("ellipse", { cx: -22, cy: 2, rx: 13, ry: 7, fill: animal ? "transparent" : "#d97706" }),
          animal ? React.createElement("g", null,
            React.createElement("animateTransform", { attributeName: "transform", type: "translate", dur: "0.4s", repeatCount: "indefinite", values: "0 0;0 -2.5;0 0" }),
            React.createElement("text", { x: -24, y: 2, fontSize: 26, textAnchor: "middle", dominantBaseline: "central" }, animal),
            React.createElement("g", null,
              React.createElement("animateTransform", { attributeName: "transform", type: "rotate", dur: "0.4s", repeatCount: "indefinite", values: "-26 -32 10;26 -32 10;-26 -32 10" }),
              React.createElement("line", { x1: -32, y1: 10, x2: -32, y2: 18, stroke: "#374151", strokeWidth: 3, strokeLinecap: "round" })),
            React.createElement("g", null,
              React.createElement("animateTransform", { attributeName: "transform", type: "rotate", dur: "0.4s", repeatCount: "indefinite", values: "26 -17 10;-26 -17 10;26 -17 10" }),
              React.createElement("line", { x1: -17, y1: 10, x2: -17, y2: 18, stroke: "#374151", strokeWidth: 3, strokeLinecap: "round" }))) : null,
          React.createElement("circle", { cx: -11, cy: -4, r: 6, fill: "#f59e0b" }),
          React.createElement("path", { d: "M -15 -9 L -12 -15 L -8 -9 Z", fill: "#92400e" }),
          React.createElement("path", { d: "M -34 0 Q -42 -8 -38 -14", fill: "none", stroke: "#92400e", strokeWidth: 3, strokeLinecap: "round" }),
          React.createElement("g", null,
            React.createElement("animateTransform", { attributeName: "transform", type: "rotate", dur: "0.4s", repeatCount: "indefinite", values: "-24 -30 7;24 -30 7;-24 -30 7" }),
            React.createElement("line", { x1: -30, y1: 7, x2: -30, y2: 16, stroke: "#92400e", strokeWidth: 3, strokeLinecap: "round" })),
          React.createElement("g", null,
            React.createElement("animateTransform", { attributeName: "transform", type: "rotate", dur: "0.4s", repeatCount: "indefinite", values: "24 -16 7;-24 -16 7;24 -16 7" }),
            React.createElement("line", { x1: -16, y1: 7, x2: -16, y2: 16, stroke: "#92400e", strokeWidth: 3, strokeLinecap: "round" }))),
    // PrinceRain: rain falls, lightning flashes
    icon !== "rain"
      ? null
      : React.createElement("g", null,
          React.createElement("text", { x: box.w * 0.16, y: box.h * 0.3, fontSize: 24, textAnchor: "middle", dominantBaseline: "central" }, "\u2601\uFE0F", React.createElement("animate", { attributeName: "x", dur: "5s", repeatCount: "indefinite", values: design === "static" ? (box.w * 0.16) + ";" + (box.w * 0.16) : (box.w * 0.12) + ";" + (box.w * 0.3) + ";" + (box.w * 0.12) })),
          React.createElement("text", { x: box.w * 0.84, y: box.h * 0.3, fontSize: 24, textAnchor: "middle", dominantBaseline: "central" }, "\u2601\uFE0F", React.createElement("animate", { attributeName: "x", dur: "5s", repeatCount: "indefinite", values: design === "static" ? (box.w * 0.84) + ";" + (box.w * 0.84) : (box.w * 0.88) + ";" + (box.w * 0.7) + ";" + (box.w * 0.88) })),
          React.createElement("line", { x1: box.w * 0.465, y1: box.h * 0.22399999999999998, x2: box.w * 0.465 - 3, y2: box.h * 0.22399999999999998 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.22399999999999998) + ";" + (box.h * 0.22399999999999998 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.22399999999999998 + 11) + ";" + (box.h * 0.22399999999999998 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.16, y1: box.h * 0.52, x2: box.w * 0.16 - 3, y2: box.h * 0.52 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.52) + ";" + (box.h * 0.52 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.52 + 11) + ";" + (box.h * 0.52 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.036000000000000004, y1: box.h * 0.302, x2: box.w * 0.036000000000000004 - 3, y2: box.h * 0.302 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.302) + ";" + (box.h * 0.302 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.302 + 11) + ";" + (box.h * 0.302 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.8740000000000001, y1: box.h * 0.048, x2: box.w * 0.8740000000000001 - 3, y2: box.h * 0.048 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.048) + ";" + (box.h * 0.048 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.048 + 11) + ";" + (box.h * 0.048 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.551, y1: box.h * 0.37, x2: box.w * 0.551 - 3, y2: box.h * 0.37 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.37) + ";" + (box.h * 0.37 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.37 + 11) + ";" + (box.h * 0.37 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.068, y1: box.h * 0.22699999999999998, x2: box.w * 0.068 - 3, y2: box.h * 0.22699999999999998 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.22699999999999998) + ";" + (box.h * 0.22699999999999998 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.22699999999999998 + 11) + ";" + (box.h * 0.22699999999999998 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.691, y1: box.h * 0.271, x2: box.w * 0.691 - 3, y2: box.h * 0.271 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.271) + ";" + (box.h * 0.271 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.271 + 11) + ";" + (box.h * 0.271 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.7120000000000001, y1: box.h * 0.094, x2: box.w * 0.7120000000000001 - 3, y2: box.h * 0.094 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.094) + ";" + (box.h * 0.094 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.094 + 11) + ";" + (box.h * 0.094 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.254, y1: box.h * 0.067, x2: box.w * 0.254 - 3, y2: box.h * 0.067 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.067) + ";" + (box.h * 0.067 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.067 + 11) + ";" + (box.h * 0.067 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.506, y1: box.h * 0.5539999999999999, x2: box.w * 0.506 - 3, y2: box.h * 0.5539999999999999 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.5539999999999999) + ";" + (box.h * 0.5539999999999999 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.5539999999999999 + 11) + ";" + (box.h * 0.5539999999999999 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.585, y1: box.h * 0.465, x2: box.w * 0.585 - 3, y2: box.h * 0.465 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.465) + ";" + (box.h * 0.465 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.465 + 11) + ";" + (box.h * 0.465 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.391, y1: box.h * 0.44799999999999995, x2: box.w * 0.391 - 3, y2: box.h * 0.44799999999999995 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.44799999999999995) + ";" + (box.h * 0.44799999999999995 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.44799999999999995 + 11) + ";" + (box.h * 0.44799999999999995 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.126, y1: box.h * 0.175, x2: box.w * 0.126 - 3, y2: box.h * 0.175 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.175) + ";" + (box.h * 0.175 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.175 + 11) + ";" + (box.h * 0.175 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.664, y1: box.h * 0.435, x2: box.w * 0.664 - 3, y2: box.h * 0.435 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.435) + ";" + (box.h * 0.435 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.435 + 11) + ";" + (box.h * 0.435 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.426, y1: box.h * 0.053, x2: box.w * 0.426 - 3, y2: box.h * 0.053 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.053) + ";" + (box.h * 0.053 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.053 + 11) + ";" + (box.h * 0.053 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.281, y1: box.h * 0.126, x2: box.w * 0.281 - 3, y2: box.h * 0.126 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.126) + ";" + (box.h * 0.126 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.126 + 11) + ";" + (box.h * 0.126 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.294, y1: box.h * 0.486, x2: box.w * 0.294 - 3, y2: box.h * 0.486 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.486) + ";" + (box.h * 0.486 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.486 + 11) + ";" + (box.h * 0.486 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.218, y1: box.h * 0.532, x2: box.w * 0.218 - 3, y2: box.h * 0.532 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.532) + ";" + (box.h * 0.532 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.532 + 11) + ";" + (box.h * 0.532 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.857, y1: box.h * 0.033, x2: box.w * 0.857 - 3, y2: box.h * 0.033 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.033) + ";" + (box.h * 0.033 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.033 + 11) + ";" + (box.h * 0.033 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.386, y1: box.h * 0.295, x2: box.w * 0.386 - 3, y2: box.h * 0.295 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.295) + ";" + (box.h * 0.295 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.295 + 11) + ";" + (box.h * 0.295 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.052000000000000005, y1: box.h * 0.255, x2: box.w * 0.052000000000000005 - 3, y2: box.h * 0.255 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.255) + ";" + (box.h * 0.255 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.255 + 11) + ";" + (box.h * 0.255 + box.h * 0.55 + 11) })),
          React.createElement("line", { x1: box.w * 0.882, y1: box.h * 0.067, x2: box.w * 0.882 - 3, y2: box.h * 0.067 + 11, stroke: "#7dd3fc", strokeWidth: 2, strokeLinecap: "round", opacity: 0.85 }, React.createElement("animate", { attributeName: "y1", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.067) + ";" + (box.h * 0.067 + box.h * 0.55) }), React.createElement("animate", { attributeName: "y2", dur: "0.7s", repeatCount: "indefinite", values: (box.h * 0.067 + 11) + ";" + (box.h * 0.067 + box.h * 0.55 + 11) })),
          React.createElement("text", { x: box.w * 0.5, y: box.h * 0.42, fontSize: 26, textAnchor: "middle", dominantBaseline: "central" }, "\u26A1",
            React.createElement("animate", { attributeName: "opacity", dur: "2.4s", repeatCount: "indefinite", values: "0;0;1;0;1;0;0" }))),
    // PrinceSparkle: smaller sparkles follow around the radius
    icon !== "sparkle"
      ? null
      : React.createElement(
          "g",
          null,
          React.createElement("text", { fontSize: 12, textAnchor: "middle", dominantBaseline: "central" }, "\u2728",
            React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0.965 + "s", repeatCount: "indefinite", path: path })),
          React.createElement("text", { fontSize: 10, textAnchor: "middle", dominantBaseline: "central" }, "\u2728",
            React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0.5 + "s", repeatCount: "indefinite", path: path }))
        ),
    // PrinceTomJerry: Jerry runs ahead, Tom chases him around the radius
    icon !== "tomjerry"
      ? null
      : React.createElement(
          "text",
          { fontSize: 16, textAnchor: "middle", dominantBaseline: "central" },
          "\uD83D\uDC2D",
          React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0.07 + "s", repeatCount: "indefinite", path: path })
        ),
    // PrinceSpider: vitore proper radial jal (hub, spokes, sagging arcs,
    // dew-drop, nil->lal glow) - button color ager motoi sundor.
    icon !== "spider" ? null : innerSpiderWeb(box, radius, webColor, spiderClipId),
    // PrinceSpider: radius borabor jal strand (web ring) — spider ei jale hate
    icon !== "spider"
      ? null
      : React.createElement("g", { key: "spider-radius-web", style: { filter: "drop-shadow(0 0 4px rgba(255,255,255,.8)) drop-shadow(0 0 6px rgba(239,68,68,.7))" } },
          React.createElement("path", { d: path, fill: "none", stroke: webColor, strokeWidth: 1.7, opacity: 0.9 }),
          React.createElement("path", { d: orbitPath(box.w, box.h, radius, 8, direction), fill: "none", stroke: "#93c5fd", strokeWidth: 1.1, strokeDasharray: "5 6", opacity: 0.75 }),
          React.createElement("path", { d: orbitPath(box.w, box.h, radius, 15, direction), fill: "none", stroke: "#fca5a5", strokeWidth: 0.9, strokeDasharray: "3 7", opacity: 0.55 })),
    // PrinceSpider: code-drawn spider walks ON the radius (emoji na)
    icon !== "spider" ? null : walkingSpider(box, path, speed, spiderColor),
    // PrinceSpider click burst: web lines shoot out beyond the button
    icon !== "spider" || burst === 0
      ? null
      : React.createElement("g", { key: "burst" + burst, className: "prince-spider-burst", style: { filter: "drop-shadow(0 0 5px rgba(255,255,255,.9)) drop-shadow(0 0 9px rgba(239,68,68,.8))" } },
          [0, 40, 80, 120, 160, 200, 240, 280, 320].map(function (deg, i) {
            var rad = deg * Math.PI / 180;
            return React.createElement("line", { key: "bl" + i, x1: box.w / 2, y1: box.h / 2, x2: box.w / 2 + Math.cos(rad) * (box.w * 0.72 + 46), y2: box.h / 2 + Math.sin(rad) * (box.h * 1.15 + 52), stroke: i % 3 === 0 ? "#fca5a5" : i % 3 === 1 ? webColor : "#93c5fd", strokeWidth: 2.2, strokeLinecap: "round", opacity: 0.95 });
          }),
          [0.55, 0.85, 1.18].map(function (k, i) {
            return React.createElement("ellipse", { key: "be" + i, cx: box.w / 2, cy: box.h / 2, rx: (box.w * 0.72 + 46) * k, ry: (box.h * 1.15 + 52) * k, fill: "none", stroke: i % 2 ? "#93c5fd" : "#fca5a5", strokeWidth: 1.8, opacity: 0.85 });
          }),
          React.createElement("circle", { cx: box.w / 2, cy: box.h / 2, r: 7, fill: webColor, opacity: 0.95 })),
    // PrinceForest: vitore ghono bon (onek gach), bagh sudhu click e ashe
    icon !== "forest" ? null : innerForest(box, radius, treeColor, forestClipId),
    icon !== "forest" || burst === 0 ? null : forestTiger(box, radius, direction, speed, tigerColor, burst),
    // PrinceTrain bogies follow the engine around the radius
    icon !== "train"
      ? null
      : React.createElement(
          "g",
          null,
          React.createElement(
            "text",
            { fontSize: 16, textAnchor: "middle", dominantBaseline: "central" },
            "\uD83D\uDE83",
            React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0.94 + "s", repeatCount: "indefinite", rotate: "auto", path: path })
          ),
          React.createElement(
            "text",
            { fontSize: 16, textAnchor: "middle", dominantBaseline: "central" },
            "\uD83D\uDE83",
            React.createElement("animateMotion", { dur: speed + "s", begin: "-" + speed * 0.88 + "s", repeatCount: "indefinite", rotate: "auto", path: path })
          )
        )
  );

  var content = [
    orbit,
    React.createElement("span", { key: "label", className: "prince-meteor-btn__label" }, label)
  ];

  var rest = {};
  Object.keys(props).forEach(function (k) {
    if (
      ["children", "text", "color", "colorTo", "textColor", "meteorColor",
       "size", "speed", "radius", "icon", "model", "carModel", "textSize", "fontSize", "iconColor", "carColor", "carSize", "iconSize", "windowColor", "wheelColor", "bulletColor", "gunColor", "gunSize", "showTarget", "direction", "sound", "music", "musicUrl", "soundUrl", "autoMusic", "loopMusic", "crownColor", "webColor", "spiderColor", "treeColor", "tigerColor", "animal", "design", "className", "style"].indexOf(k) === -1
    ) {
      rest[k] = props[k];
    }
  });

  var musicUrl = props.music || props.musicUrl || props.soundUrl || (typeof props.sound === "string" ? props.sound : null);
  var soundOn = props.sound != null ? !!props.sound : icon === "santa" || icon === "spider" || icon === "forest";
  if (musicUrl || soundOn || icon === "spider" || icon === "forest") {
    var userClick = rest.onClick;
    rest.onClick = function (e) {
      if (icon === "spider" || icon === "forest") setBurst(function (b) { return b + 1; }); // spider: jal shoot, forest: bagh ashe!
      if (musicUrl) playMusicUrl(musicUrl, props.loopMusic);
      else if (soundOn) { if (icon === "spider") playThwip(); else if (icon === "forest") playForest(); else playJingle(); }
      if (userClick) userClick(e);
    };
  }
  // Auto music: tries to start on load (browser may block until first click)
  React.useEffect(function () {
    if (!props.autoMusic) return;
    var a = musicUrl ? playMusicUrl(musicUrl, props.loopMusic !== false) : null;
    if (!musicUrl) { if (icon === "spider") playThwip(); else if (icon === "forest") playForest(); else playJingle(); }
    return function () { if (a) { a.pause(); a.src = ""; } };
  }, []);

  var className = "prince-meteor-btn" + (icon === "torn" ? " prince-torn-btn" : icon === "zigzag" ? " prince-zigzag-btn" : icon === "stone" && design !== "smooth" ? " prince-stone-btn" : icon === "king" ? (" prince-king-water" + (!props.color ? " prince-king-btn" : "")) : "") + (props.className ? " " + props.className : "");

  if (props.href) {
    return React.createElement(
      "a",
      Object.assign({}, rest, { ref: btnRef, className: className, style: style, "data-developer": "Prince \u2014 Bangladesh" }),
      content
    );
  }
  return React.createElement(
    "button",
    Object.assign({ type: "button" }, rest, { ref: btnRef, className: className, style: style, "data-developer": "Prince \u2014 Bangladesh" }),
    content
  );
}

module.exports = MeteorButton;
module.exports.default = MeteorButton;
module.exports.MeteorButton = MeteorButton;
module.exports.PrinceMeteorButton = MeteorButton;
module.exports.orbitPath = orbitPath;

// Second button: a rocket orbits the radius instead of the meteor dot.
function RocketButton(props) {
  return MeteorButton(Object.assign({ icon: "rocket" }, props || {}));
}
module.exports.RocketButton = RocketButton;
module.exports.PrinceRocketButton = RocketButton;
module.exports.PrinceRocket = RocketButton;

// Third button: only a satellite orbits the radius.
function SatelliteButton(props) {
  return MeteorButton(Object.assign({ icon: "satellite" }, props || {}));
}
module.exports.SatelliteButton = SatelliteButton;
module.exports.PrinceSatellite = SatelliteButton;
module.exports.PrinceMeteor = MeteorButton;

// Fourth button: only a twinkling star orbits the radius.
function StarButton(props) {
  return MeteorButton(Object.assign({ icon: "star" }, props || {}));
}
module.exports.StarButton = StarButton;
module.exports.PrinceStar = StarButton;

// Fifth button: only a car drives around the radius.
function CarButton(props) {
  return MeteorButton(Object.assign({ icon: "car" }, props || {}));
}
module.exports.CarButton = CarButton;
module.exports.PrinceCar = CarButton;

// Sixth button: only a plane flies around the radius.
function PlaneButton(props) {
  return MeteorButton(Object.assign({ icon: "plane" }, props || {}));
}
module.exports.PlaneButton = PlaneButton;
module.exports.PrincePlane = PlaneButton;

// Seventh button: a gun fires and its bullet orbits the radius.
function GunButton(props) {
  return MeteorButton(Object.assign({ icon: "gun" }, props || {}));
}
module.exports.GunButton = GunButton;
module.exports.PrinceGun = GunButton;

// Eighth button: a train with bogies runs around the radius.
function TrainButton(props) {
  return MeteorButton(Object.assign({ icon: "train" }, props || {}));
}
module.exports.TrainButton = TrainButton;
module.exports.PrinceTrain = TrainButton;

function ShipButton(props) {
  return MeteorButton(Object.assign({ icon: "ship" }, props || {}));
}
module.exports.ShipButton = ShipButton;
module.exports.PrinceShip = ShipButton;

function HeartButton(props) {
  return MeteorButton(Object.assign({ icon: "heart" }, props || {}));
}
module.exports.HeartButton = HeartButton;
module.exports.PrinceHeart = HeartButton;

function FireButton(props) {
  return MeteorButton(Object.assign({ icon: "fire" }, props || {}));
}
module.exports.FireButton = FireButton;
module.exports.PrinceFire = FireButton;

function MoonButton(props) {
  return MeteorButton(Object.assign({ icon: "moon" }, props || {}));
}
module.exports.MoonButton = MoonButton;
module.exports.PrinceMoon = MoonButton;

function SunButton(props) {
  return MeteorButton(Object.assign({ icon: "sun" }, props || {}));
}
module.exports.SunButton = SunButton;
module.exports.PrinceSun = SunButton;

function CrownButton(props) {
  return MeteorButton(Object.assign({ icon: "crown" }, props || {}));
}
module.exports.CrownButton = CrownButton;
module.exports.PrinceCrown = CrownButton;

function BallButton(props) {
  return MeteorButton(Object.assign({ icon: "ball" }, props || {}));
}
module.exports.BallButton = BallButton;
module.exports.PrinceBall = BallButton;

function ButterflyButton(props) {
  return MeteorButton(Object.assign({ icon: "butterfly" }, props || {}));
}
module.exports.ButterflyButton = ButterflyButton;
module.exports.PrinceButterfly = ButterflyButton;
function TomJerryButton(props) {
  return MeteorButton(Object.assign({ icon: "tomjerry" }, props || {}));
}
module.exports.TomJerryButton = TomJerryButton;
module.exports.PrinceTomJerry = TomJerryButton;

function SparkleButton(props) {
  return MeteorButton(Object.assign({ icon: "sparkle" }, props || {}));
}
module.exports.SparkleButton = SparkleButton;
module.exports.PrinceSparkle = SparkleButton;

function SantaButton(props) {
  return MeteorButton(Object.assign({ icon: "santa" }, props || {}));
}
module.exports.SantaButton = SantaButton;
module.exports.PrinceSanta = SantaButton;

// PrinceWave: radius light orbits, button color keeps changing around the radius
function KingButton(props) {
  return MeteorButton(Object.assign({ icon: "king", color: "#16a34a", colorTo: "#22c55e" }, props || {}));
}
module.exports.KingButton = KingButton;
module.exports.PrinceWave = KingButton;
module.exports.WaveButton = KingButton;

// PrinceKing: crown (mukut) orbits the radius
function CrownKingButton(props) {
  return MeteorButton(Object.assign({ icon: "kingcrown", color: "#7c3aed", colorTo: "#db2777" }, props || {}));
}
module.exports.PrinceKing = CrownKingButton;

// PrincePlanets: all planets move around the radius
function PlanetsButton(props) {
  return MeteorButton(Object.assign({ icon: "planets", color: "#0f172a", colorTo: "#1e3a8a", speed: 6 }, props || {}));
}
module.exports.PlanetsButton = PlanetsButton;
module.exports.PrincePlanets = PlanetsButton;

// PrinceDino: dinosaur egg design
function DinoButton(props) {
  return MeteorButton(Object.assign({ icon: "dino", color: "#65a30d", colorTo: "#365314" }, props || {}));
}
module.exports.DinoButton = DinoButton;
module.exports.PrinceDino = DinoButton;

// PrinceMoonlight: moon design inside the button
function MoonlightButton(props) {
  return MeteorButton(Object.assign({ icon: "moonlight", color: "#334155", colorTo: "#0f172a" }, props || {}));
}
module.exports.MoonlightButton = MoonlightButton;
module.exports.PrinceMoonlight = MoonlightButton;

// PrinceSaturn: Saturn-color button, ring planet orbits
function SaturnButton(props) {
  return MeteorButton(Object.assign({ icon: "saturn", color: "#d97706", colorTo: "#92400e", textColor: "#fffbeb" }, props || {}));
}
module.exports.SaturnButton = SaturnButton;
module.exports.PrinceSaturn = SaturnButton;

// PrinceMoonStar: moon + star inside, no orbiting
function MoonStarButton(props) {
  return MeteorButton(Object.assign({ icon: "moonstar", color: "#312e81", colorTo: "#581c87" }, props || {}));
}
module.exports.MoonStarButton = MoonStarButton;
module.exports.PrinceMoonStar = MoonStarButton;

// PrinceEarth: earth-like button
function EarthButton(props) {
  return MeteorButton(Object.assign({ icon: "earth", color: "#2563eb", colorTo: "#172554" }, props || {}));
}
module.exports.EarthButton = EarthButton;
module.exports.PrinceEarth = EarthButton;

// PrinceJupiter: Jupiter-color button
function JupiterButton(props) {
  return MeteorButton(Object.assign({ icon: "jupiter", color: "#e7c9a9", colorTo: "#b07c58", textColor: "#ffffff" }, props || {}));
}
module.exports.JupiterButton = JupiterButton;
module.exports.PrinceJupiter = JupiterButton;

// PrinceGalaxy: galaxy effect button
function GalaxyButton(props) {
  return MeteorButton(Object.assign({ icon: "galaxy", color: "#1e1b4b", colorTo: "#581c87" }, props || {}));
}
module.exports.GalaxyButton = GalaxyButton;
module.exports.PrinceGalaxy = GalaxyButton;

// PrinceStone: stone-shaped (irregular) button
function StoneButton(props) {
  return MeteorButton(Object.assign({ icon: "stone", color: "#9ca3af", colorTo: "#4b5563" }, props || {}));
}
module.exports.StoneButton = StoneButton;
module.exports.PrinceStone = StoneButton;

// PrinceZigzag: zigzag-edge button
function ZigzagButton(props) {
  return MeteorButton(Object.assign({ icon: "zigzag", color: "#f59e0b", colorTo: "#dc2626" }, props || {}));
}
module.exports.ZigzagButton = ZigzagButton;
module.exports.PrinceZigzag = ZigzagButton;

// PrinceTorn: torn-paper edge button
function TornButton(props) {
  return MeteorButton(Object.assign({ icon: "torn", color: "#f5f0e1", colorTo: "#e7dcc3", textColor: "#44403c" }, props || {}));
}
module.exports.TornButton = TornButton;
module.exports.PrinceTorn = TornButton;

// PrinceDogWalk: man walking dog on leash
function DogWalkButton(props) {
  return MeteorButton(Object.assign({ icon: "dogwalk", color: "#16a34a", colorTo: "#166534" }, props || {}));
}
module.exports.DogWalkButton = DogWalkButton;
module.exports.PrinceDogWalk = DogWalkButton;

// PrinceRain: rain + lightning button
function RainButton(props) {
  return MeteorButton(Object.assign({ icon: "rain", color: "#334155", colorTo: "#0f172a" }, props || {}));
}
module.exports.RainButton = RainButton;
module.exports.PrinceRain = RainButton;

// PrinceSpider: Spider-Man effect — click korle jal shoot + thwip sound
function SpiderButton(props) {
  return MeteorButton(Object.assign({ icon: "spider", color: "#dc2626", colorTo: "#1d4ed8", meteorColor: "#fca5a5" }, props || {}));
}
module.exports.SpiderButton = SpiderButton;
module.exports.PrinceSpider = SpiderButton;

// PrinceForest: premium deep-green forest, onek gach vitore;
// click korle sundor bagh border/radius borabor hete ghure ekbar (constant ghure na)
function ForestButton(props) {
  return MeteorButton(Object.assign({ icon: "forest", color: "#065f46", colorTo: "#022c22", textColor: "#ffffff", meteorColor: "#a7f3d0" }, props || {}));
}
module.exports.ForestButton = ForestButton;
module.exports.PrinceForest = ForestButton;
