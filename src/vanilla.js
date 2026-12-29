/**
 * prince-bangladesh
 * Developer: Prince — Bangladesh (npm: prince-on-github)
 * Made in Bangladesh
 */
"use strict";

/**
 * Plain JavaScript version — no React needed.
 *
 *   const { createMeteorButton } = require("prince-bangladesh/vanilla");
 *   const btn = createMeteorButton({ text: "Enroll Now", onClick: () => alert("Hi!") });
 *   document.body.appendChild(btn);
 */

var STYLE_ID = "prince-bangladesh-style";
var CSS = [
  "@keyframes prince-meteor-trail{to{stroke-dashoffset:-100}}",
  "@keyframes prince-meteor-pulse{0%,100%{opacity:1}50%{opacity:.55}}",
  ".prince-meteor-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;cursor:pointer;font-family:inherit;font-weight:700;line-height:1;text-decoration:none;transition:transform .15s ease,filter .15s ease;isolation:isolate}",
  ".prince-meteor-btn:hover:not(:disabled){filter:brightness(1.12);transform:translateY(-1px)}",
  ".prince-meteor-btn:active:not(:disabled){transform:translateY(0) scale(.98)}",
  ".prince-meteor-btn:disabled{opacity:.55;cursor:not-allowed}",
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

function ensureStyle(doc) {
  if (doc.getElementById(STYLE_ID)) return;
  var el = doc.createElement("style");
  el.id = STYLE_ID;
  el.textContent = CSS;
  doc.head.appendChild(el);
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
  sm: { padding: "10px 22px", fontSize: "14px" },
  md: { padding: "14px 34px", fontSize: "16px" },
  lg: { padding: "18px 46px", fontSize: "19px" }
};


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

// PrinceSpider click: jal (web) shoot hoy button theke char dike
function shootSpiderWeb(btn, webColor) {
  try {
    var r = btn.getBoundingClientRect();
    var w = Math.max(120, r.width), h = Math.max(40, r.height);
    var padX = 90, padY = 70;
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", (-padX) + " " + (-padY) + " " + (w + padX * 2) + " " + (h + padY * 2));
    svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = "position:absolute;left:" + (-padX) + "px;top:" + (-padY) + "px;width:" + (w + padX * 2) + "px;height:" + (h + padY * 2) + "px;pointer-events:none;overflow:visible;z-index:2";
    var cx = w / 2, cy = h / 2, html = '<g class="prince-spider-burst" style="filter:drop-shadow(0 0 5px rgba(255,255,255,.9)) drop-shadow(0 0 9px rgba(239,68,68,.8))">';
    [0, 40, 80, 120, 160, 200, 240, 280, 320].forEach(function (deg, i) {
      var rad = deg * Math.PI / 180;
      html += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Math.cos(rad) * (w * 0.72 + 46)) + '" y2="' + (cy + Math.sin(rad) * (h * 1.15 + 52)) + '" stroke="' + (i % 3 === 0 ? "#fca5a5" : i % 3 === 1 ? webColor : "#93c5fd") + '" stroke-width="2.2" stroke-linecap="round" opacity="0.95"/>';
    });
    [0.55, 0.85, 1.18].forEach(function (k, i) {
      html += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + ((w * 0.72 + 46) * k) + '" ry="' + ((h * 1.15 + 52) * k) + '" fill="none" stroke="' + (i % 2 ? "#93c5fd" : "#fca5a5") + '" stroke-width="1.8" opacity="0.85"/>';
    });
    html += '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="' + webColor + '" opacity="0.95"/></g>';
    svg.innerHTML = html;
    btn.appendChild(svg);
    setTimeout(function () { if (svg.parentNode) svg.parentNode.removeChild(svg); }, 700);
  } catch (e) {}
}


// PrinceSpider walking spider: code-drawn (common emoji na) — body, head,
// 8 legs. Button er radius/border er upor jal dhore hate, paa step kore,
// mukh travel direction e (rotate=auto tangent facing).
function walkingSpiderSvg(path, h, speed, spiderColor) {
  var scale = Math.max(0.62, Math.min(1, h / 56));
  var lap = Math.max(4, speed * 2); // full radius ekbar ghurte somoy
  var legs = [
    [6, -3, 13, -9, 17, -13, 0], [3, -4, 8, -12, 12, -16, 1],
    [0, -4, 1, -13, 3, -17, 0], [-3, -3, -8, -11, -14, -14, 1],
    [6, 3, 13, 9, 17, 13, 1], [3, 4, 8, 12, 12, 16, 0],
    [0, 4, 1, 13, 3, 17, 1], [-3, 3, -8, 11, -14, 14, 0]
  ];
  var out = '<g style="filter:drop-shadow(0 0 3px rgba(59,130,246,.9)) drop-shadow(0 0 5px rgba(239,68,68,.65))">' +
    '<animateMotion dur="' + lap + 's" repeatCount="indefinite" rotate="auto" path="' + path + '"/>' +
    '<g transform="scale(' + scale + ')">' +
    '<g><animateTransform attributeName="transform" type="translate" dur="0.36s" repeatCount="indefinite" values="0 0;0 -1.1;0 0"/>';
  legs.forEach(function (L) {
    var amp = L[1] < 0 ? 13 : -13;
    var ax = (L[2] + L[4]) / 2 + (L[3] < 0 ? 1.5 : -1.5), ay = (L[3] + L[5]) / 2 + (L[3] < 0 ? -2.5 : 2.5);
    var d = 'M ' + L[0] + ' ' + L[1] + ' L ' + L[2] + ' ' + L[3] + ' L ' + ax + ' ' + ay + ' L ' + L[4] + ' ' + L[5];
    out += '<g><animateTransform attributeName="transform" type="rotate" dur="0.36s" begin="' + (L[6] ? '-0.18s' : '0s') +
      '" repeatCount="indefinite" values="' + (-amp) + ' ' + L[0] + ' ' + L[1] + ';' + amp + ' ' + L[0] + ' ' + L[1] + ';' + (-amp) + ' ' + L[0] + ' ' + L[1] + '"/>' +
      '<path d="' + d + '" fill="none" stroke="#111827" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="rgba(147,197,253,.55)" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="' + L[2] + '" cy="' + L[3] + '" r="1.7" fill="#1e3a8a" stroke="rgba(147,197,253,.9)" stroke-width="0.7"/>' +
      '<circle cx="' + ax + '" cy="' + ay + '" r="1.25" fill="#111827" stroke="rgba(253,164,175,.85)" stroke-width="0.6"/>' +
      '<circle cx="' + L[4] + '" cy="' + L[5] + '" r="1.05" fill="#fda4af"/></g>';
  });
  out += '<ellipse cx="-1" cy="7.5" rx="13" ry="3.4" fill="rgba(0,0,0,.38)"/>' +
    '<ellipse cx="-7.5" cy="0.8" rx="9.4" ry="7.4" fill="#450a0a"/>' +
    '<ellipse cx="-7.5" cy="0" rx="8.8" ry="6.8" fill="' + spiderColor + '" stroke="#7f1d1d" stroke-width="0.9"/>' +
    '<ellipse cx="-8.6" cy="-1.2" rx="6.4" ry="4.7" fill="rgba(248,113,113,.55)"/>' +
    '<path d="M -13.5 -3.4 Q -8 0 -13.5 3.4 M -11 -5.2 Q -5.5 0 -11 5.2 M -7 -6 Q -3.5 0 -7 6" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="1.05" stroke-linecap="round"/>' +
    '<path d="M -12 0 L -8.5 -2.6 L -5 0 L -8.5 2.6 Z" fill="rgba(255,255,255,.9)"/>' +
    '<circle cx="-11.5" cy="-3.6" r="1.15" fill="#fda4af"/><circle cx="-11.5" cy="3.6" r="1.15" fill="#fda4af"/>' +
    '<ellipse cx="-10.5" cy="-3.8" rx="4.6" ry="1.9" fill="rgba(255,255,255,.75)" transform="rotate(-24 -10.5 -3.8)"/>' +
    '<ellipse cx="-12.6" cy="-4.4" rx="1.7" ry="0.8" fill="#ffffff" transform="rotate(-24 -12.6 -4.4)"/>' +
    '<path d="M -15.6 2.5 Q -13 6.4 -8 6.8" fill="none" stroke="rgba(56,189,248,.95)" stroke-width="1.3" stroke-linecap="round"/>' +
    '<circle cx="2.5" cy="0.5" r="5.6" fill="#172554"/>' +
    '<circle cx="2.5" cy="0" r="5.2" fill="#1d4ed8" stroke="rgba(147,197,253,.95)" stroke-width="1"/>' +
    '<ellipse cx="1.2" cy="-2.2" rx="3.2" ry="1.7" fill="rgba(191,219,254,.8)" transform="rotate(-18 1.2 -2.2)"/>' +
    '<circle cx="7.5" cy="0" r="3.9" fill="#111827" stroke="rgba(248,113,113,.9)" stroke-width="0.9"/>' +
    '<ellipse cx="6.4" cy="-1.8" rx="1.9" ry="1" fill="rgba(147,197,253,.65)" transform="rotate(-20 6.4 -1.8)"/>' +
    '<ellipse cx="9.7" cy="-1.8" rx="1.55" ry="1.9" fill="#ffffff" transform="rotate(18 9.7 -1.8)"/>' +
    '<ellipse cx="9.7" cy="1.8" rx="1.55" ry="1.9" fill="#ffffff" transform="rotate(-18 9.7 1.8)"/>' +
    '<circle cx="10.25" cy="-1.8" r="0.62" fill="#dc2626"/><circle cx="10.25" cy="1.8" r="0.62" fill="#dc2626"/>' +
    '<circle cx="10.05" cy="-2.35" r="0.34" fill="#ffffff"/><circle cx="10.05" cy="1.25" r="0.34" fill="#ffffff"/>' +
    '<path d="M 10.6 -3 Q 12.8 -4.4 13.6 -3.2 M 10.6 3 Q 12.8 4.4 13.6 3.2" fill="none" stroke="#e5e7eb" stroke-width="1.35" stroke-linecap="round"/>' +
    '<path d="M 8.5 -3.6 Q 11 -6 13 -5.6 M 8.5 3.6 Q 11 6 13 5.6" fill="none" stroke="#93c5fd" stroke-width="1.5" stroke-linecap="round"/>' +
    '<circle cx="13.1" cy="-5.6" r="1.15" fill="#1d4ed8"/><circle cx="13.1" cy="5.6" r="1.15" fill="#1d4ed8"/>' +
    '</g></g></g>';
  return out;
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

var spiderWebSeq = 0;
function innerSpiderWebSvg(w, h, radius, webColor, clipId) {
  var web = spiderWebParts(w, h);
  var custom = webColor && webColor.toLowerCase() !== "#ffffff";
  function stroke(c) { return custom ? webColor : c; }
  var out = '<defs><clipPath id="' + clipId + '"><rect x="1" y="1" width="' + Math.max(0, w - 2) + '" height="' + Math.max(0, h - 2) + '" rx="' + Math.max(2, Math.min(radius, h / 2 - 1)) + '"/></clipPath></defs>' +
    '<g clip-path="url(#' + clipId + ')">' +
    '<ellipse cx="' + (w / 2) + '" cy="' + (h / 2) + '" rx="' + (w * 0.4) + '" ry="' + (h * 0.52) + '" fill="rgba(8,4,32,.20)"/>' +
    '<ellipse cx="' + (w / 2) + '" cy="' + (h / 2) + '" rx="' + (w * 0.3) + '" ry="' + (h * 0.42) + '" fill="rgba(8,4,32,.20)"/>';
  web.spokePaths.forEach(function (sp) {
    out += '<path d="' + sp.d + '" fill="none" stroke="' + stroke(sp.c) + '" stroke-width="3.2" opacity="0.16" stroke-linecap="round"/>' +
      '<path d="' + sp.d + '" fill="none" stroke="' + stroke(sp.c) + '" stroke-width="1.15" opacity="0.85" stroke-linecap="round"/>';
  });
  web.arcPaths.forEach(function (ap) {
    out += '<path d="' + ap.d + '" fill="none" stroke="' + stroke(ap.c) + '" stroke-width="3.4" opacity="0.18" stroke-linecap="round"/>' +
      '<path d="' + ap.d + '" fill="none" stroke="' + stroke(ap.c) + '" stroke-width="1.25" opacity="' + ap.o + '" stroke-linecap="round"/>' +
      '<path d="' + ap.d + '" fill="none" stroke="#ffffff" stroke-width="0.45" opacity="0.5" stroke-linecap="round"/>';
  });
  web.dew.forEach(function (d) {
    out += '<circle cx="' + d.x.toFixed(1) + '" cy="' + d.y.toFixed(1) + '" r="' + (d.r + 0.9) + '" fill="' + stroke(d.c) + '" opacity="0.25"/>' +
      '<circle cx="' + d.x.toFixed(1) + '" cy="' + d.y.toFixed(1) + '" r="' + d.r + '" fill="#ffffff" opacity="0.92"/>' +
      '<circle cx="' + (d.x - d.r * 0.35).toFixed(1) + '" cy="' + (d.y - d.r * 0.35).toFixed(1) + '" r="' + (d.r * 0.38) + '" fill="' + stroke(d.c) + '" opacity="0.95"/>';
  });
  out += '<circle cx="' + web.cx + '" cy="' + web.cy + '" r="9" fill="rgba(244,63,94,.35)"/>' +
    '<circle cx="' + web.cx + '" cy="' + web.cy + '" r="4.6" fill="none" stroke="' + (custom ? webColor : "#fda4af") + '" stroke-width="1.4" opacity="0.95"/>' +
    '<circle cx="' + web.cx + '" cy="' + web.cy + '" r="2.2" fill="#ffffff" opacity="0.95"/></g>';
  return out;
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
function forestTreeSvg(x, baseY, s, color) {
  var dark = "rgba(2,44,34,.85)";
  return '<rect x="' + (x - 1.6 * s) + '" y="' + (baseY - 7 * s) + '" width="' + (3.2 * s) + '" height="' + (8 * s) + '" rx="' + (1.2 * s) + '" fill="#451a03"/>' +
    '<path d="M ' + x + ' ' + (baseY - 34 * s) + ' L ' + (x + 10 * s) + ' ' + (baseY - 16 * s) + ' L ' + (x + 5 * s) + ' ' + (baseY - 16 * s) + ' L ' + (x + 12 * s) + ' ' + (baseY - 4 * s) + ' L ' + (x - 12 * s) + ' ' + (baseY - 4 * s) + ' L ' + (x - 5 * s) + ' ' + (baseY - 16 * s) + ' L ' + (x - 10 * s) + ' ' + (baseY - 16 * s) + ' Z" fill="' + color + '" stroke="' + dark + '" stroke-width="0.8"/>' +
    '<path d="M ' + x + ' ' + (baseY - 34 * s) + ' L ' + (x + 6 * s) + ' ' + (baseY - 20 * s) + ' L ' + x + ' ' + (baseY - 20 * s) + ' Z" fill="rgba(167,243,208,.45)"/>';
}
function forestRoundTreeSvg(x, baseY, s, color) {
  var dark = "rgba(2,44,34,.85)";
  return '<path d="M ' + (x - 1.8 * s) + ' ' + baseY + ' Q ' + x + ' ' + (baseY - 10 * s) + ' ' + (x + 1.8 * s) + ' ' + baseY + ' Z" fill="#451a03"/>' +
    '<circle cx="' + x + '" cy="' + (baseY - 17 * s) + '" r="' + (10.5 * s) + '" fill="' + color + '" stroke="' + dark + '" stroke-width="0.8"/>' +
    '<circle cx="' + (x - 8 * s) + '" cy="' + (baseY - 11 * s) + '" r="' + (7 * s) + '" fill="' + color + '" opacity="0.92"/>' +
    '<circle cx="' + (x + 8 * s) + '" cy="' + (baseY - 11 * s) + '" r="' + (7 * s) + '" fill="' + color + '" opacity="0.92"/>' +
    '<circle cx="' + (x - 3.5 * s) + '" cy="' + (baseY - 21 * s) + '" r="' + (3.4 * s) + '" fill="rgba(167,243,208,.5)"/>' +
    '<circle cx="' + (x + 4 * s) + '" cy="' + (baseY - 14 * s) + '" r="' + (1.5 * s) + '" fill="#fde68a"/>' +
    '<circle cx="' + (x - 6 * s) + '" cy="' + (baseY - 12 * s) + '" r="' + (1.3 * s) + '" fill="#fda4af"/>';
}
var forestSeq = 0;
function innerForestSvg(w, h, radius, treeColor, clipId) {
  var out = '<defs><clipPath id="' + clipId + '"><rect x="1" y="1" width="' + Math.max(0, w - 2) + '" height="' + Math.max(0, h - 2) + '" rx="' + Math.max(2, Math.min(radius, h / 2 - 1)) + '"/></clipPath>' +
    // Lekhar pichone norom dark backdrop (majhe ghono, pase fade)
    '<radialGradient id="' + clipId + '-textshade" cx="50%" cy="50%" r="50%">' +
    '<stop offset="0%" stop-color="#011a12" stop-opacity="0.68"/>' +
    '<stop offset="55%" stop-color="#011a12" stop-opacity="0.55"/>' +
    '<stop offset="100%" stop-color="#011a12" stop-opacity="0"/></radialGradient></defs>' +
    '<g clip-path="url(#' + clipId + ')">' +
    '<ellipse cx="' + (w * 0.5) + '" cy="' + (-h * 0.35) + '" rx="' + (w * 0.55) + '" ry="' + (h * 0.75) + '" fill="rgba(167,243,208,.20)"/>';
  [0.06, 0.16, 0.27, 0.38, 0.5, 0.62, 0.73, 0.84, 0.94].forEach(function (fx, i) {
    // Lekhar pichoner (majher) gach halka, jate likha pora jay
    var centre = fx > 0.3 && fx < 0.7;
    out += forestTreeSvg(w * fx, h * 0.86, 0.52 + (i % 3) * 0.07, centre ? "rgba(16,185,129,.30)" : "rgba(16,185,129,.55)");
  });
  [0.11, 0.33, 0.67, 0.89].forEach(function (fx) {
    var centre = fx > 0.3 && fx < 0.7;
    out += forestRoundTreeSvg(w * fx, h * 0.98, 0.62, centre ? "rgba(5,150,105,.55)" : "rgba(5,150,105,.88)");
  });
  [[0.045, 1.05], [0.2, 0.82], [0.8, 0.82], [0.955, 1.05]].forEach(function (t) {
    out += forestTreeSvg(w * t[0], h * 1.04, t[1], treeColor);
  });
  [0.08, 0.24, 0.42, 0.58, 0.76, 0.92].forEach(function (fx) {
    out += '<ellipse cx="' + (w * fx) + '" cy="' + (h * 0.97) + '" rx="13" ry="6" fill="rgba(21,128,61,.9)"/>' +
      '<path d="M ' + (w * fx - 8) + ' ' + h + ' Q ' + (w * fx - 10) + ' ' + (h * 0.82) + ' ' + (w * fx - 13) + ' ' + (h * 0.78) +
      ' M ' + (w * fx) + ' ' + h + ' Q ' + (w * fx) + ' ' + (h * 0.8) + ' ' + (w * fx + 3) + ' ' + (h * 0.74) +
      ' M ' + (w * fx + 8) + ' ' + h + ' Q ' + (w * fx + 10) + ' ' + (h * 0.84) + ' ' + (w * fx + 13) + ' ' + (h * 0.8) +
      '" fill="none" stroke="#4ade80" stroke-width="1.6" stroke-linecap="round"/>';
  });
  [[0.18, 0.22], [0.46, 0.14], [0.7, 0.2], [0.86, 0.34]].forEach(function (p) {
    out += '<path d="M ' + (w * p[0]) + ' ' + (h * p[1]) + ' q 5 -6 10 -4 q -2 7 -10 4 Z" fill="rgba(134,239,172,.85)"/>';
  });
  [[0.3, 0.3], [0.56, 0.24], [0.78, 0.42]].forEach(function (p, i) {
    out += '<circle cx="' + (w * p[0]) + '" cy="' + (h * p[1]) + '" r="1.7" fill="#fef08a" style="filter:drop-shadow(0 0 4px #fde047)"><animate attributeName="opacity" dur="' + (1.6 + i * 0.5) + 's" repeatCount="indefinite" values="1;.25;1"/></circle>';
  });
  // Sob seshe lekhar pichone dark backdrop — gach thakbe, likha clear hobe
  out += '<ellipse cx="' + (w / 2) + '" cy="' + (h / 2) + '" rx="' + (w * 0.44) + '" ry="' + (h * 0.56) + '" fill="url(#' + clipId + '-textshade)"/>';
  return out + "</g>";
}

// PrinceForest click: sundor code-drawn bagh button er border/radius
// borabor hete ghure ekbar. Constant ghure na — sudhu click korle ashe,
// paa step kore, mukh travel direction e (rotate=auto).
function forestTigerSvg(path, speed, tigerColor) {
  var dur = Math.max(3, speed * 1.4);
  function leg(x, phase) {
    return '<g><animateTransform attributeName="transform" type="rotate" dur="0.42s" begin="' + (phase ? "-0.21s" : "0s") + '" repeatCount="indefinite" values="-24 ' + x + ' 6;24 ' + x + ' 6;-24 ' + x + ' 6"/>' +
      '<path d="M ' + x + ' 6 L ' + x + ' 17" stroke="' + tigerColor + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M ' + (x - 2.5) + ' 11 L ' + (x + 2.5) + ' 11" stroke="#111827" stroke-width="2" stroke-linecap="round"/>' +
      '<ellipse cx="' + (x + 1.5) + '" cy="17.5" rx="4" ry="2.2" fill="#fff7ed"/></g>';
  }
  var stripes = [-19, -11, -3, 5, 13].map(function (x) {
    return '<path d="M ' + x + ' -12 Q ' + (x + 3) + ' -4 ' + x + ' 3" fill="none" stroke="#111827" stroke-width="3.2" stroke-linecap="round"/>';
  }).join("");
  return '<g opacity="0" style="filter:drop-shadow(0 3px 5px rgba(0,0,0,.45))">' +
    '<animate attributeName="opacity" dur="' + dur + 's" repeatCount="1" fill="freeze" values="0;1;1;0" keyTimes="0;0.08;0.9;1"/>' +
    '<animateMotion dur="' + dur + 's" repeatCount="1" fill="freeze" rotate="auto" path="' + path + '"/>' +
    '<g transform="scale(0.82)"><g>' +
    '<animateTransform attributeName="transform" type="translate" dur="0.42s" repeatCount="indefinite" values="0 0;0 -1.6;0 0"/>' +
    '<path d="M -24 -4 Q -38 -12 -36 -24" fill="none" stroke="' + tigerColor + '" stroke-width="5" stroke-linecap="round">' +
    '<animate attributeName="d" dur="0.84s" repeatCount="indefinite" values="M -24 -4 Q -38 -12 -36 -24;M -24 -4 Q -40 -6 -38 -18;M -24 -4 Q -38 -12 -36 -24"/></path>' +
    '<circle cx="-36" cy="-24" r="3.4" fill="#111827"/>' +
    leg(-17, 1) + leg(15, 0) +
    '<ellipse cx="0" cy="0" rx="27" ry="13" fill="' + tigerColor + '"/>' +
    '<ellipse cx="2" cy="5" rx="19" ry="7.5" fill="#fff7ed"/>' +
    '<ellipse cx="-6" cy="-6" rx="15" ry="5" fill="rgba(255,255,255,.35)"/>' +
    stripes + leg(-11, 0) + leg(20, 1) +
    '<circle cx="25" cy="-15" r="5.5" fill="' + tigerColor + '" stroke="#111827" stroke-width="1.4"/>' +
    '<circle cx="25" cy="-15" r="2.6" fill="#fda4af"/>' +
    '<circle cx="37" cy="-14" r="5.5" fill="' + tigerColor + '" stroke="#111827" stroke-width="1.4"/>' +
    '<circle cx="37" cy="-14" r="2.6" fill="#fda4af"/>' +
    '<circle cx="31" cy="-6" r="13.5" fill="' + tigerColor + '"/>' +
    '<ellipse cx="34" cy="0" rx="9" ry="7" fill="#fff7ed"/>' +
    '<path d="M 24 -18 Q 27 -12 25 -8 M 31 -19 Q 32 -13 31 -9 M 38 -18 Q 36 -12 38 -8" fill="none" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/>' +
    '<circle cx="28" cy="-9" r="2.5" fill="#14532d"/><circle cx="37" cy="-9" r="2.5" fill="#14532d"/>' +
    '<circle cx="28.8" cy="-9.8" r="0.9" fill="#ffffff"/><circle cx="37.8" cy="-9.8" r="0.9" fill="#ffffff"/>' +
    '<path d="M 36 -3 L 41 -3 L 38.5 0.5 Z" fill="#be123c"/>' +
    '<path d="M 38.5 0.5 Q 38.5 4 35 4.5 M 38.5 0.5 Q 39 4 42 4" fill="none" stroke="#111827" stroke-width="1.5" stroke-linecap="round"/>' +
    '<path d="M 41 -1 L 49 -3 M 41 1 L 49 1 M 40 3 L 47 6" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="1.1" stroke-linecap="round"/>' +
    "</g></g></g>";
}
function walkForestTiger(btn, direction, speed, tigerColor, radius) {
  try {
    var r = btn.getBoundingClientRect();
    var w = Math.max(120, r.width), h = Math.max(40, r.height);
    var padX = 60, padY = 34;
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", (-padX) + " " + (-padY) + " " + (w + padX * 2) + " " + (h + padY * 2));
    svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = "position:absolute;left:" + (-padX) + "px;top:" + (-padY) + "px;width:" + (w + padX * 2) + "px;height:" + (h + padY * 2) + "px;pointer-events:none;overflow:visible;z-index:2";
    var r0 = Math.max(2, Math.min(radius, h / 2, w / 2));
    var path = direction === "left"
      ? "M " + (w - r0) + " 0 H " + r0 + " A " + r0 + " " + r0 + " 0 0 0 0 " + r0 + " V " + (h - r0) + " A " + r0 + " " + r0 + " 0 0 0 " + r0 + " " + h + " H " + (w - r0) + " A " + r0 + " " + r0 + " 0 0 0 " + w + " " + (h - r0) + " V " + r0 + " A " + r0 + " " + r0 + " 0 0 0 " + (w - r0) + " 0 Z"
      : "M " + r0 + " 0 H " + (w - r0) + " A " + r0 + " " + r0 + " 0 0 1 " + w + " " + r0 + " V " + (h - r0) + " A " + r0 + " " + r0 + " 0 0 1 " + (w - r0) + " " + h + " H " + r0 + " A " + r0 + " " + r0 + " 0 0 1 0 " + (h - r0) + " V " + r0 + " A " + r0 + " " + r0 + " 0 0 1 " + r0 + " 0 Z";
    svg.innerHTML = forestTigerSvg(path, speed, tigerColor);
    btn.appendChild(svg);
    setTimeout(function () { if (svg.parentNode) svg.parentNode.removeChild(svg); }, Math.max(3, speed * 1.4) * 1000 + 80);
  } catch (e) {}
}


function createMeteorButton(options) {
  options = options || {};
  if (typeof document === "undefined") {
    throw new Error("createMeteorButton needs a browser document");
  }
  ensureStyle(document);

  var size = SIZES[options.size] || SIZES.md;
  var color = options.color || "#7c3aed";
  var colorTo = options.colorTo || "#db2777";
  var textColor = options.textColor || "#ffffff";
  var meteorColor = options.meteorColor || "#fde68a";
  var speed = options.speed || 3;
  var icon = options.model || options.icon || "meteor";
  var iconColor = options.carColor || options.iconColor || "#ef4444";
  var carSize = options.carSize || options.iconSize || 1;
  var windowColor = options.windowColor || "#bae6fd";
  var wheelColor = options.wheelColor || "#111827";
  var carModel = options.carModel || "sedan";
  var bulletColor = options.bulletColor || "#fbbf24";
  var crownColor = options.crownColor || "#f59e0b";
  var animal = options.animal || "";
  var webColor = options.webColor || "#ffffff"; // PrinceSpider web color
  var spiderClipId = "prince-spider-web-" + (++spiderWebSeq);
  var spiderColor = options.spiderColor || "#b91c1c"; // PrinceSpider body color
  var treeColor = options.treeColor || "#15803d"; // PrinceForest tree color
  var tigerColor = options.tigerColor || "#f59e0b"; // PrinceForest tiger color
  var forestClipId = "prince-forest-" + (++forestSeq);
  var design = options.design || "real";
  var direction = (options.direction === "left" || options.direction === "counterclockwise" || options.direction === "ccw" || options.direction === "reverse") ? "left" : "right"; // any button, any direction
  var gunColor = options.gunColor || "#111827";
  var gunSize = options.gunSize || 1;
  var showTarget = options.showTarget === true;
  var CAR_MODELS = {'sedan': ['M -14 3 L -13 -1 Q -12.5 -3.5 -9 -4 L -5 -8.5 Q -4 -10.5 -1 -10.5 L 4 -10.5 Q 6.5 -10.5 8.5 -7.5 L 11 -4 L 13.5 -3 Q 15 -2.5 15 0 L 15 3 Q 15 4.5 13.5 4.5 L 11.5 4.5 A 3.6 3.6 0 0 0 4.5 4.5 L -4.5 4.5 A 3.6 3.6 0 0 0 -11.5 4.5 L -13 4.5 Q -14.5 4.5 -14 3 Z', 'M -3.5 -9 L -0.5 -9 L -0.5 -4.5 L -6 -4.5 Z M 1 -9 L 3.8 -9 Q 5.5 -9 7 -6.5 L 8.5 -4.5 L 1 -4.5 Z'], 'sports': ['M -15 3 L -14.5 0 Q -14 -2 -9 -2.8 L -3 -6.8 Q -1.5 -8 2 -7.8 L 7 -6.5 Q 12 -4.5 14.5 -2 Q 15.8 -1 15.8 1.2 L 15.8 3 Q 15.8 4.5 14.3 4.5 L 12 4.5 A 3.6 3.6 0 0 0 5 4.5 L -4 4.5 A 3.6 3.6 0 0 0 -11 4.5 L -13.5 4.5 Q -15 4.5 -15 3 Z', 'M -1 -6.8 L 2.5 -6.6 Q 6 -5.8 9 -3.8 L 1 -3.6 Z M -5.5 -3.6 L -2 -6.6 L -2.5 -3.6 Z'], 'truck': ['M -15 4 L -15 -9 Q -15 -10.5 -13.5 -10.5 L 0 -10.5 Q 1.5 -10.5 1.5 -9 L 1.5 -2.5 L 5 -2.5 L 8 -7.5 Q 9 -9 11 -9 L 13 -9 Q 15 -9 15 -6.5 L 15 4 Q 15 5 13.8 5 L 12 5 A 3.6 3.6 0 0 0 5 5 L -5 5 A 3.6 3.6 0 0 0 -12 5 L -13.8 5 Q -15 5 -15 4 Z', 'M 6.5 -3.8 L 9 -7.8 L 13.5 -7.8 L 13.5 -3.8 Z']};
  CAR_MODELS.bmw = ['M -16 3 L -15.5 -0.5 Q -15 -3 -10 -3.8 L -5 -8 Q -3.5 -9.8 0 -9.8 L 4.5 -9.8 Q 7 -9.8 9.5 -6.8 L 12 -4.2 L 15.5 -3.2 Q 17 -2.6 17 0 L 17 3 Q 17 4.6 15.4 4.6 L 13.2 4.6 A 3.7 3.7 0 0 0 5.8 4.6 L -5.8 4.6 A 3.7 3.7 0 0 0 -13.2 4.6 L -14.6 4.6 Q -16.2 4.6 -16 3 Z', 'M -3.8 -8.8 L -0.4 -8.8 L -0.4 -4.6 L -6.4 -4.6 Z M 0.8 -8.8 L 4.2 -8.8 Q 6.2 -8.8 8.2 -6.2 L 9.8 -4.6 L 0.8 -4.6 Z', 'M 14.2 -2.2 L 16.4 -1.8 L 16.4 1.6 L 14.6 1.8 Q 13.8 0 14.2 -2.2 Z M 11.8 -3.4 L 14 -2.9 L 13.6 -1.4 L 11.6 -2 Z'];
  var carShape = CAR_MODELS[carModel] || CAR_MODELS.sedan;
  var radius = options.radius == null ? 999 : options.radius;

  var btn = document.createElement(options.href ? "a" : "button");
  if (options.href) btn.href = options.href;
  else btn.type = options.type || "button";
  if (options.disabled) btn.disabled = true;
  btn.setAttribute("data-developer", "Prince \u2014 Bangladesh");
  btn.className = "prince-meteor-btn" + (icon === "torn" ? " prince-torn-btn" : icon === "zigzag" ? " prince-zigzag-btn" : icon === "stone" && design !== "smooth" ? " prince-stone-btn" : icon === "king" ? (" prince-king-water" + (!options.color ? " prince-king-btn" : "")) : "") + (options.className ? " " + options.className : "");
  btn.style.padding = size.padding;
  btn.style.fontSize = (options.textSize || options.fontSize || (parseInt(size.fontSize, 10) + (icon === "forest" ? 1 : 0))) + "px";
  if (icon === "forest") { btn.style.fontWeight = "800"; btn.style.letterSpacing = "0.01em"; }
  btn.style.color = textColor;
  btn.style.borderRadius = radius + "px";
  btn.style.background = icon === "forest" ? "linear-gradient(180deg," + color + "," + colorTo + ")" : "linear-gradient(135deg," + color + "," + colorTo + ")";
  btn.style.boxShadow = icon === "forest" ? "0 10px 28px rgba(6,95,70,.5), inset 0 1px 0 rgba(255,255,255,.25)" : "0 10px 30px -8px " + color;
  if (icon === "forest") btn.style.border = "1px solid rgba(167,243,208,.5)";
  if (icon === "spider") btn.style.textShadow = "0 1px 6px rgba(8,4,32,.75), 0 0 2px rgba(8,4,32,.9)";
  if (icon === "forest") btn.style.textShadow = "0 1px 2px rgba(0,0,0,.95), 0 2px 6px rgba(0,0,0,.9), 0 0 14px rgba(1,26,18,.95), 0 0 3px rgba(236,253,245,.35)";
  if (options.onClick) btn.addEventListener("click", options.onClick);

  function orbitPath(w, h, inset) {
    inset = inset == null ? 0 : inset; // everything runs on top of the radius, meteor too
    var r = Math.max(2, Math.min(radius, h / 2 - inset, w / 2 - inset));
    var x0 = inset, y0 = inset, x1 = w - inset, y1 = h - inset;
    if (direction === "left") {
      return (
        "M " + (x1 - r) + " " + y0 + " H " + (x0 + r) +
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
      "M " + (x0 + r) + " " + y0 + " H " + (x1 - r) +
      " A " + r + " " + r + " 0 0 1 " + x1 + " " + (y0 + r) +
      " V " + (y1 - r) +
      " A " + r + " " + r + " 0 0 1 " + (x1 - r) + " " + y1 +
      " H " + (x0 + r) +
      " A " + r + " " + r + " 0 0 1 " + x0 + " " + (y1 - r) +
      " V " + (y0 + r) +
      " A " + r + " " + r + " 0 0 1 " + (x0 + r) + " " + y0 + " Z"
    );
  }
  function draw(w, h) {
    var path = orbitPath(w, h);
    btn.innerHTML =
      '<svg class="prince-meteor-btn__orbit" viewBox="0 0 ' + w + " " + h + '" aria-hidden="true">' +
      (icon === "car"
        ? '<g><g transform="scale(' + carSize + ')" style="filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))">' +
          '<path d="' + carShape[0] + '" fill="' + iconColor + '"/>' +
          '<path d="' + carShape[1] + '" fill="' + windowColor + '"/>' +
          (carShape[2] ? '<path d="' + carShape[2] + '" fill="#111827"/>' : '') +
          '<circle cx="-8" cy="4.5" r="3.2" fill="' + wheelColor + '"/><circle cx="8" cy="4.5" r="3.2" fill="' + wheelColor + '"/>' +
          (carShape[2] ? '<path d="' + carShape[2] + '" fill="#111827"/>' : '') +
          '<circle cx="-8" cy="4.5" r="1.3" fill="#e5e7eb"/><circle cx="8" cy="4.5" r="1.3" fill="#e5e7eb"/></g>' +
          '<animateMotion dur="' + speed + 's" repeatCount="indefinite" rotate="auto" path="' + path + '"/></g>'
        : icon === "gun"
        ? (showTarget ? '<text x="' + Math.min(radius, h / 2) + '" y="0" font-size="18" text-anchor="middle" dominant-baseline="central">\uD83C\uDFAF</text>' +
          '<text x="' + Math.min(radius, h / 2) + '" y="0" font-size="20" text-anchor="middle" dominant-baseline="central" opacity="0">\uD83D\uDCA5<animate attributeName="opacity" dur="' + speed + 's" repeatCount="indefinite" values="0;0;1;0;0" keyTimes="0;0.88;0.91;0.97;1"/></text>' : '') +
          '<g><g transform="scale(' + gunSize + ')"><path d="M -13 -6 H 12 Q 15 -6 15 -3.5 L 15 -2 Q 15 0 12.5 0 H -1 L 1 8.5 Q 1.4 10.6 -0.8 11 L -4.5 11.4 Q -6.6 11.6 -7.2 9.5 L -9 0 H -13 Q -14.5 0 -14.5 -2 L -14.5 -4 Q -14.5 -6 -13 -6 Z" fill="' + gunColor + '"/><path d="M -12 -4.2 H 13 M -6 2 L -4.8 9 M 3 0.8 Q 5 3 3.4 5.4" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2" stroke-linecap="round"/><text x="19" y="-3" font-size="13" text-anchor="middle" dominant-baseline="central">\uD83D\uDCA5<animate attributeName="opacity" dur="0.9s" repeatCount="indefinite" values="1;0.15;1"/></text></g><animateMotion dur="' + speed + 's" repeatCount="indefinite" rotate="auto" path="' + path + '"/></g>' +
          '<g><line x1="-11" y1="0" x2="-4" y2="0" stroke="' + bulletColor + '" stroke-width="2" stroke-linecap="round" opacity="0.7"/><ellipse rx="4" ry="2" fill="' + bulletColor + '"/><animateMotion dur="' + speed + 's" begin="-' + speed * 0.09 + 's" repeatCount="indefinite" rotate="auto" path="' + path + '"/></g>'
        : icon === "train"
        ? '<g><text font-size="17" text-anchor="middle" dominant-baseline="central">\uD83D\uDE82</text><animateMotion dur="' + speed + 's" repeatCount="indefinite" rotate="auto" path="' + path + '"/></g>' +
          '<text font-size="16" text-anchor="middle" dominant-baseline="central">\uD83D\uDE83<animateMotion dur="' + speed + 's" begin="-' + speed * 0.94 + 's" repeatCount="indefinite" rotate="auto" path="' + path + '"/></text>' +
          '<text font-size="16" text-anchor="middle" dominant-baseline="central">\uD83D\uDE83<animateMotion dur="' + speed + 's" begin="-' + speed * 0.88 + 's" repeatCount="indefinite" rotate="auto" path="' + path + '"/></text>'
        : (icon !== "meteor" && icon !== "king")
        ? '<g>' + (icon === "rocket" || icon === "plane" ? '<g transform="rotate(45)">' : '<g>') + '<text font-size="17" text-anchor="middle" dominant-baseline="central" style="filter:drop-shadow(0 0 6px ' + meteorColor + ')">' + (icon === "rocket" ? "\uD83D\uDE80" : icon === "plane" ? "\u2708\uFE0F" : icon === "star" ? "\u2B50" : icon === "ship" ? "\uD83D\uDEA2" : icon === "heart" ? "\u2764\uFE0F" : icon === "fire" ? "\uD83D\uDD25" : icon === "moon" ? "\uD83C\uDF19" : icon === "sun" ? "\u2600\uFE0F" : icon === "crown" ? "\uD83D\uDC51" : icon === "ball" ? "\u26BD" : icon === "butterfly" ? "\uD83E\uDD8B" : icon === "tomjerry" ? "\uD83D\uDC31" : icon === "saturn" ? "\uD83E\uDE90" : icon === "sparkle" ? "\u2728" : (icon === "king" || icon === "kingcrown" || icon === "planets" || icon === "dino" || icon === "moonlight" || icon === "moonstar" || icon === "earth" || icon === "jupiter" || icon === "galaxy" || icon === "stone" || icon === "zigzag" || icon === "torn" || icon === "dogwalk" || icon === "rain" || icon === "spider" || icon === "forest") ? "" : icon === "santa" ? "\uD83D\uDEF7" : "\uD83D\uDEF0\uFE0F") + '</text></g><animateMotion dur="' + speed + 's" repeatCount="indefinite" rotate="' + (icon === "rocket" || icon === "plane" ? "auto" : "0") + '" path="' + path + '"/></g>' + (icon === "tomjerry" ? '<text font-size="16" text-anchor="middle" dominant-baseline="central">\uD83D\uDC2D<animateMotion dur="' + speed + 's" begin="-' + speed * 0.07 + 's" repeatCount="indefinite" path="' + path + '"/></text>' : icon === "santa" ? '<g><g transform="translate(0 -10)"><text font-size="19" text-anchor="middle" dominant-baseline="central">\uD83C\uDF85</text></g><animateMotion dur="' + speed + 's" repeatCount="indefinite" path="' + path + '"/></g><text font-size="16" text-anchor="middle" dominant-baseline="central">\uD83C\uDF81<animateMotion dur="' + speed + 's" begin="-' + speed * 0.955 + 's" repeatCount="indefinite" path="' + path + '"/></text><g><g transform="scale(-1 1)"><text font-size="17" text-anchor="middle" dominant-baseline="central">\uD83E\uDD8C</text></g><animateMotion dur="' + speed + 's" begin="-' + speed * 0.07 + 's" repeatCount="indefinite" path="' + path + '"/></g><g><g transform="scale(-1 1)"><text font-size="17" text-anchor="middle" dominant-baseline="central">\uD83E\uDD8C</text></g><animateMotion dur="' + speed + 's" begin="-' + speed * 0.12 + 's" repeatCount="indefinite" path="' + path + '"/></g>' : icon === "sparkle" ? '<text font-size="12" text-anchor="middle" dominant-baseline="central">\u2728<animateMotion dur="' + speed + 's" begin="-' + speed * 0.965 + 's" repeatCount="indefinite" path="' + path + '"/></text><text font-size="10" text-anchor="middle" dominant-baseline="central">\u2728<animateMotion dur="' + speed + 's" begin="-' + speed * 0.5 + 's" repeatCount="indefinite" path="' + path + '"/></text>' : '')
        : '<circle r="4" fill="#ffffff" style="filter:drop-shadow(0 0 6px ' + meteorColor + ') drop-shadow(0 0 12px ' + meteorColor + ');animation:prince-meteor-pulse 1s ease-in-out infinite"><animateMotion dur="' + speed + 's" repeatCount="indefinite" path="' + path + '"/></circle>') +
      (icon === "kingcrown" ? '<g><path d="M -15 9 L -17 -7 L -6 1 L 0 -12 L 6 1 L 17 -7 L 15 9 Z" fill="' + crownColor + '" stroke="rgba(0,0,0,.25)" stroke-linejoin="round"/><rect x="-15" y="9" width="30" height="4.5" rx="2" fill="' + crownColor + '"/><circle cx="0" cy="3" r="2.6" fill="#ef4444"/><circle cx="-8" cy="5" r="2" fill="#3b82f6"/><circle cx="8" cy="5" r="2" fill="#22c55e"/><animateMotion dur="' + speed + 's" repeatCount="indefinite" path="' + path + '"/></g>' : '') +
      (icon === "planets" ? '<text font-size="20" text-anchor="middle" dominant-baseline="central">\u2600\uFE0F<animateMotion dur="' + speed + 's" begin="-' + speed * 0 + 's" repeatCount="indefinite" path="' + path + '"/></text><text font-size="19" text-anchor="middle" dominant-baseline="central">\uD83C\uDF0D<animateMotion dur="' + speed + 's" begin="-' + speed * 0.18 + 's" repeatCount="indefinite" path="' + path + '"/></text><text font-size="20" text-anchor="middle" dominant-baseline="central">\uD83E\uDE90<animateMotion dur="' + speed + 's" begin="-' + speed * 0.36 + 's" repeatCount="indefinite" path="' + path + '"/></text><text font-size="16" text-anchor="middle" dominant-baseline="central">\uD83D\uDD34<animateMotion dur="' + speed + 's" begin="-' + speed * 0.54 + 's" repeatCount="indefinite" path="' + path + '"/></text><text font-size="17" text-anchor="middle" dominant-baseline="central">\uD83C\uDF19<animateMotion dur="' + speed + 's" begin="-' + speed * 0.72 + 's" repeatCount="indefinite" path="' + path + '"/></text><text font-size="15" text-anchor="middle" dominant-baseline="central">\u2B50<animateMotion dur="' + speed + 's" begin="-' + speed * 0.88 + 's" repeatCount="indefinite" path="' + path + '"/></text>' : '') +
      (icon === "star" ? '<path d="' + path + '" fill="none" stroke="#facc15" stroke-width="2.5" stroke-linecap="round" pathLength="100" stroke-dasharray="16 84" opacity="0.75" style="filter:drop-shadow(0 0 5px #facc15);animation:prince-meteor-trail ' + speed + 's linear infinite' + (direction === "left" ? " reverse" : "") + '"/><text font-size="14" text-anchor="middle" dominant-baseline="central" opacity="0.65">\u2B50<animateMotion dur="' + speed + 's" begin="-' + speed * 0.95 + 's" repeatCount="indefinite" path="' + path + '"/></text><text font-size="13" text-anchor="middle" dominant-baseline="central" opacity="0.55">\u2B50<animateMotion dur="' + speed + 's" begin="-' + speed * 0.91 + 's" repeatCount="indefinite" path="' + path + '"/></text><text font-size="11" text-anchor="middle" dominant-baseline="central" opacity="0.45">\u2B50<animateMotion dur="' + speed + 's" begin="-' + speed * 0.87 + 's" repeatCount="indefinite" path="' + path + '"/></text>' : '') +
      (icon === "dino" ? '<ellipse cx="' + (w/2) + '" cy="' + (h/2) + '" rx="' + (w/2-14) + '" ry="' + (h/2-6) + '" fill="rgba(254,243,199,.28)"/><circle cx="' + (w*0.28) + '" cy="' + (h*0.35) + '" r="5" fill="rgba(180,83,9,.35)"/><circle cx="' + (w*0.72) + '" cy="' + (h*0.62) + '" r="6" fill="rgba(180,83,9,.3)"/><circle cx="' + (w*0.58) + '" cy="' + (h*0.28) + '" r="4" fill="rgba(180,83,9,.35)"/><text font-size="20" text-anchor="middle" dominant-baseline="central">\uD83E\uDD96<animateMotion dur="' + speed + 's" repeatCount="indefinite" path="' + path + '"/></text>' : '') +
      (icon === "moonlight" ? '<ellipse cx="' + (w/2) + '" cy="' + (h/2) + '" rx="' + (w/2-12) + '" ry="' + (h/2-5) + '" fill="rgba(226,232,240,.22)"/><circle cx="' + (w*0.3) + '" cy="' + (h*0.38) + '" r="7" fill="rgba(148,163,184,.45)"/><circle cx="' + (w*0.68) + '" cy="' + (h*0.6) + '" r="9" fill="rgba(148,163,184,.4)"/><circle cx="' + (w*0.55) + '" cy="' + (h*0.3) + '" r="5" fill="rgba(148,163,184,.45)"/><text font-size="20" text-anchor="middle" dominant-baseline="central">\uD83C\uDF19<animateMotion dur="' + speed + 's" repeatCount="indefinite" path="' + path + '"/></text><text font-size="13" text-anchor="middle" dominant-baseline="central">\u2B50<animateMotion dur="' + speed + 's" begin="-' + speed * 0.94 + 's" repeatCount="indefinite" path="' + path + '"/></text>' : '') +
      (icon === "moonstar" ? '<text x="26" y="' + (h/2) + '" font-size="22" text-anchor="middle" dominant-baseline="central">\uD83C\uDF19</text><text x="' + (w-26) + '" y="' + (h/2) + '" font-size="18" text-anchor="middle" dominant-baseline="central">\u2B50<animate attributeName="opacity" dur="1.6s" repeatCount="indefinite" values="1;.35;1"/></text><text x="' + (w-52) + '" y="14" font-size="12" text-anchor="middle" dominant-baseline="central">\u2728<animate attributeName="opacity" dur="2.2s" repeatCount="indefinite" values=".35;1;.35"/></text>' : '') +
      (icon === "earth" ? '<ellipse cx="' + (w*0.3) + '" cy="' + (h*0.42) + '" rx="26" ry="13" fill="' + (design === "classic" ? "rgba(34,197,94,.8)" : design === "night" ? "rgba(30,41,59,.9)" : "rgba(180,83,9,.8)") + '"/><ellipse cx="' + (w*0.66) + '" cy="' + (h*0.62) + '" rx="30" ry="14" fill="' + (design === "classic" ? "rgba(22,163,74,.8)" : design === "night" ? "rgba(15,23,42,.9)" : "rgba(21,128,61,.75)") + '"/><ellipse cx="' + (w*0.52) + '" cy="' + (h*0.3) + '" rx="18" ry="9" fill="rgba(255,255,255,.8)"/><path d="' + path + '" fill="none" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round" pathLength="100" stroke-dasharray="14 86" style="filter:drop-shadow(0 0 6px #38bdf8);animation:prince-meteor-trail ' + speed + 's linear infinite' + (direction === "left" ? " reverse" : "") + '"/><text font-size="20" text-anchor="middle" dominant-baseline="central">\uD83D\uDEF0\uFE0F<animateMotion dur="' + speed + 's" repeatCount="indefinite" path="' + path + '"/></text>' : '') +
      (icon === "jupiter" ? '<rect x="0" y="' + h*0.16 + '" width="' + w + '" height="' + h*0.14 + '" fill="rgba(217,164,120,.75)"/><rect x="0" y="' + h*0.34 + '" width="' + w + '" height="' + h*0.16 + '" fill="rgba(194,105,62,.8)"/><rect x="0" y="' + h*0.54 + '" width="' + w + '" height="' + h*0.13 + '" fill="rgba(245,230,205,.85)"/><rect x="0" y="' + h*0.72 + '" width="' + w + '" height="' + h*0.14 + '" fill="rgba(176,124,88,.75)"/><ellipse cx="' + w*0.78 + '" cy="' + h*0.62 + '" rx="24" ry="13" fill="#ea580c"/><ellipse cx="' + w*0.78 + '" cy="' + h*0.62 + '" rx="14" ry="8" fill="#c2410c"/><path d="' + path + '" fill="none" stroke="#fff7ed" stroke-width="4" stroke-linecap="round" pathLength="100" stroke-dasharray="14 86" style="filter:drop-shadow(0 0 6px #fb923c);animation:prince-meteor-trail ' + speed + 's linear infinite' + (direction === "left" ? " reverse" : "") + '"/><text font-size="19" text-anchor="middle" dominant-baseline="central">\uD83D\uDEF0\uFE0F<animateMotion dur="' + speed + 's" repeatCount="indefinite" path="' + path + '"/></text>' : '') +
      (icon === "galaxy" ? '<ellipse cx="' + w*0.5 + '" cy="' + h*0.5 + '" rx="' + w*0.34 + '" ry="' + h*0.34 + '" fill="rgba(168,85,247,.45)"/><ellipse cx="' + w*0.5 + '" cy="' + h*0.5 + '" rx="' + w*0.2 + '" ry="' + h*0.24 + '" fill="rgba(236,72,153,.4)"/><ellipse cx="' + w*0.5 + '" cy="' + h*0.5 + '" rx="' + w*0.09 + '" ry="' + h*0.15 + '" fill="rgba(255,255,255,.75)"/><circle cx="' + w*0.33799999999999997 + '" cy="' + h*0.207 + '" r="2.0" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.107 + '" cy="' + h*0.53 + '" r="1.6" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.09300000000000001 + '" cy="' + h*0.506 + '" r="1.1" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.439 + '" cy="' + h*0.139 + '" r="1.1" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.431 + '" cy="' + h*0.775 + '" r="1.2" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.245 + '" cy="' + h*0.607 + '" r="2.5" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.5710000000000001 + '" cy="' + h*0.413 + '" r="2.6" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.083 + '" cy="' + h*0.8009999999999999 + '" r="1.5" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.17300000000000001 + '" cy="' + h*0.179 + '" r="1.5" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.7909999999999999 + '" cy="' + h*0.23199999999999998 + '" r="1.9" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.628 + '" cy="' + h*0.39299999999999996 + '" r="1.9" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.098 + '" cy="' + h*0.13 + '" r="1.3" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.6659999999999999 + '" cy="' + h*0.439 + '" r="1.5" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.579 + '" cy="' + h*0.461 + '" r="1.5" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.7709999999999999 + '" cy="' + h*0.667 + '" r="1.4" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.568 + '" cy="' + h*0.521 + '" r="2.4" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.711 + '" cy="' + h*0.322 + '" r="2.6" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.149 + '" cy="' + h*0.431 + '" r="2.2" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.18 + '" cy="' + h*0.491 + '" r="1.1" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.655 + '" cy="' + h*0.722 + '" r="1.9" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.845 + '" cy="' + h*0.344 + '" r="2.1" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.5870000000000001 + '" cy="' + h*0.5670000000000001 + '" r="1.7" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.813 + '" cy="' + h*0.8740000000000001 + '" r="1.8" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.6509999999999999 + '" cy="' + h*0.131 + '" r="2.1" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.635 + '" cy="' + h*0.914 + '" r="2.3" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.302 + '" cy="' + h*0.40399999999999997 + '" r="2.1" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.061 + '" cy="' + h*0.46799999999999997 + '" r="1.3" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.14800000000000002 + '" cy="' + h*0.13 + '" r="2.2" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.159 + '" cy="' + h*0.28800000000000003 + '" r="1.6" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.8420000000000001 + '" cy="' + h*0.14800000000000002 + '" r="1.7" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.545 + '" cy="' + h*0.8220000000000001 + '" r="2.3" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.835 + '" cy="' + h*0.314 + '" r="1.7" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.37 + '" cy="' + h*0.823 + '" r="2.5" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.179 + '" cy="' + h*0.228 + '" r="1.4" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.255 + '" cy="' + h*0.48700000000000004 + '" r="1.9" fill="#ffffff" opacity="0.9"/><circle cx="' + w*0.282 + '" cy="' + h*0.083 + '" r="1.7" fill="#ffffff" opacity="0.9"/><text font-size="20" text-anchor="middle" dominant-baseline="central">\u2B50<animateMotion dur="' + speed + 's" repeatCount="indefinite" path="' + path + '"/></text>' : '') +
      (icon === "stone" && design !== "smooth" ? '<g stroke="rgba(0,0,0,.65)" stroke-width="2.6" fill="none"><path d="M ' + w*0.18 + ' ' + h*0.2 + ' L ' + w*0.3 + ' ' + h*0.45 + ' L ' + w*0.24 + ' ' + h*0.7 + '"/><path d="M ' + w*0.82 + ' ' + h*0.25 + ' L ' + w*0.72 + ' ' + h*0.5 + ' L ' + w*0.8 + ' ' + h*0.78 + '"/></g>' + (design === "plain" ? '' : design === "static" ? '<text x="' + (w-30) + '" y="' + h/2 + '" font-size="19" text-anchor="middle" dominant-baseline="central">\uD83E\uDEA8</text>' : '<text font-size="19" text-anchor="middle" dominant-baseline="central">\uD83E\uDEA8<animateMotion dur="' + speed + 's" repeatCount="indefinite" path="' + path + '"/></text>') + '' : '') +
      (icon === "zigzag" ? '<text font-size="20" text-anchor="middle" dominant-baseline="central">\u26A1<animateMotion dur="' + speed + 's" repeatCount="indefinite" path="' + path + '"/></text>' : '') +
      (icon === "torn" ? '<g transform="translate(' + w/2 + ' ' + h/2 + ') scale(0.93 0.8) translate(' + -w/2 + ' ' + -h/2 + ')"><animateMotion rotate="auto" dur="' + speed + 's" repeatCount="indefinite" path="' + path + '"/><g><animateTransform attributeName="transform" type="rotate" dur="0.45s" repeatCount="indefinite" values="-16;4;-16"/><path d="M -11 -7 L 13 2 L -9 3 Z" fill="#d1d5db" stroke="#374151"/><circle cx="-12" cy="-8" r="4.5" fill="none" stroke="#dc2626" stroke-width="2.4"/></g><g><animateTransform attributeName="transform" type="rotate" dur="0.45s" repeatCount="indefinite" values="16;-4;16"/><path d="M -11 7 L 13 -2 L -9 -3 Z" fill="#e5e7eb" stroke="#374151"/><circle cx="-12" cy="8" r="4.5" fill="none" stroke="#dc2626" stroke-width="2.4"/></g><circle cx="-4" cy="0" r="2" fill="#111827"/></g>' : '') +
      (icon === "torn" && design === "radius" ? '<path d="' + path + '" fill="none" stroke="rgba(220,38,38,.45)" stroke-width="1.6" stroke-dasharray="4 5" transform="translate(' + w/2 + ' ' + h/2 + ') scale(0.93 0.8) translate(' + -w/2 + ' ' + -h/2 + ')"/>' : '') +
      (icon === "dogwalk" ? '<g><animateMotion dur="' + speed + 's" repeatCount="indefinite" path="' + path + '"/><line x1="14" y1="-2" x2="-14" y2="-4" stroke="#92400e" stroke-width="2"/><circle cx="-14" cy="-4" r="3" fill="none" stroke="#dc2626" stroke-width="2"/><circle cx="22" cy="-14" r="5" fill="#fbbf24"/><line x1="22" y1="-9" x2="20" y2="4" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round"/><line x1="21" y1="-5" x2="14" y2="-2" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/><g><animateTransform attributeName="transform" type="rotate" dur="0.5s" repeatCount="indefinite" values="-22 20 4;22 20 4;-22 20 4"/><line x1="20" y1="4" x2="20" y2="16" stroke="#111827" stroke-width="3.4" stroke-linecap="round"/></g><g><animateTransform attributeName="transform" type="rotate" dur="0.5s" repeatCount="indefinite" values="22 20 4;-22 20 4;22 20 4"/><line x1="20" y1="4" x2="20" y2="16" stroke="#374151" stroke-width="3.4" stroke-linecap="round"/></g>' + (animal ? '<g><animateTransform attributeName="transform" type="translate" dur="0.4s" repeatCount="indefinite" values="0 0;0 -2.5;0 0"/><text x="-24" y="2" font-size="26" text-anchor="middle" dominant-baseline="central">' + animal + '</text><g><animateTransform attributeName="transform" type="rotate" dur="0.4s" repeatCount="indefinite" values="-26 -32 10;26 -32 10;-26 -32 10"/><line x1="-32" y1="10" x2="-32" y2="18" stroke="#374151" stroke-width="3" stroke-linecap="round"/></g><g><animateTransform attributeName="transform" type="rotate" dur="0.4s" repeatCount="indefinite" values="26 -17 10;-26 -17 10;26 -17 10"/><line x1="-17" y1="10" x2="-17" y2="18" stroke="#374151" stroke-width="3" stroke-linecap="round"/></g></g>' : '<ellipse cx="-22" cy="2" rx="13" ry="7" fill="#d97706"/>') + '<circle cx="-11" cy="-4" r="6" fill="#f59e0b"/><path d="M -15 -9 L -12 -15 L -8 -9 Z" fill="#92400e"/><path d="M -34 0 Q -42 -8 -38 -14" fill="none" stroke="#92400e" stroke-width="3" stroke-linecap="round"/><g><animateTransform attributeName="transform" type="rotate" dur="0.4s" repeatCount="indefinite" values="-24 -30 7;24 -30 7;-24 -30 7"/><line x1="-30" y1="7" x2="-30" y2="16" stroke="#92400e" stroke-width="3" stroke-linecap="round"/></g><g><animateTransform attributeName="transform" type="rotate" dur="0.4s" repeatCount="indefinite" values="24 -16 7;-24 -16 7;24 -16 7"/><line x1="-16" y1="7" x2="-16" y2="16" stroke="#92400e" stroke-width="3" stroke-linecap="round"/></g></g>' : '') +
      (icon === "dogwalk" ? '<ellipse cx="' + w*0.5 + '" cy="' + h*0.92 + '" rx="' + w*0.46 + '" ry="' + h*0.2 + '" fill="rgba(34,197,94,.55)"/><text x="' + w*0.14 + '" y="' + h*0.52 + '" font-size="22" text-anchor="middle" dominant-baseline="central">\uD83C\uDF33</text><text x="' + w*0.86 + '" y="' + h*0.52 + '" font-size="22" text-anchor="middle" dominant-baseline="central">\uD83C\uDF33</text>' : '') +
      (icon === "rain" ? '<text x="' + w*0.16 + '" y="' + h*0.3 + '" font-size="24" text-anchor="middle" dominant-baseline="central">\u2601\uFE0F<animate attributeName="x" dur="5s" repeatCount="indefinite" values="' + w*0.12 + ';' + w*0.3 + ';' + w*0.12 + '"/></text><text x="' + w*0.84 + '" y="' + h*0.3 + '" font-size="24" text-anchor="middle" dominant-baseline="central">\u2601\uFE0F<animate attributeName="x" dur="5s" repeatCount="indefinite" values="' + w*0.88 + ';' + w*0.7 + ';' + w*0.88 + '"/></text><line x1="' + w*0.465 + '" y1="' + h*0.22399999999999998 + '" x2="' + (w*0.465-3) + '" y2="' + (h*0.22399999999999998+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.22399999999999998 + ';' + (h*0.22399999999999998+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.22399999999999998+11) + ';' + (h*0.22399999999999998+h*0.55+11) + '"/></line><line x1="' + w*0.16 + '" y1="' + h*0.52 + '" x2="' + (w*0.16-3) + '" y2="' + (h*0.52+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.52 + ';' + (h*0.52+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.52+11) + ';' + (h*0.52+h*0.55+11) + '"/></line><line x1="' + w*0.036000000000000004 + '" y1="' + h*0.302 + '" x2="' + (w*0.036000000000000004-3) + '" y2="' + (h*0.302+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.302 + ';' + (h*0.302+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.302+11) + ';' + (h*0.302+h*0.55+11) + '"/></line><line x1="' + w*0.8740000000000001 + '" y1="' + h*0.048 + '" x2="' + (w*0.8740000000000001-3) + '" y2="' + (h*0.048+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.048 + ';' + (h*0.048+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.048+11) + ';' + (h*0.048+h*0.55+11) + '"/></line><line x1="' + w*0.551 + '" y1="' + h*0.37 + '" x2="' + (w*0.551-3) + '" y2="' + (h*0.37+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.37 + ';' + (h*0.37+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.37+11) + ';' + (h*0.37+h*0.55+11) + '"/></line><line x1="' + w*0.068 + '" y1="' + h*0.22699999999999998 + '" x2="' + (w*0.068-3) + '" y2="' + (h*0.22699999999999998+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.22699999999999998 + ';' + (h*0.22699999999999998+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.22699999999999998+11) + ';' + (h*0.22699999999999998+h*0.55+11) + '"/></line><line x1="' + w*0.691 + '" y1="' + h*0.271 + '" x2="' + (w*0.691-3) + '" y2="' + (h*0.271+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.271 + ';' + (h*0.271+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.271+11) + ';' + (h*0.271+h*0.55+11) + '"/></line><line x1="' + w*0.7120000000000001 + '" y1="' + h*0.094 + '" x2="' + (w*0.7120000000000001-3) + '" y2="' + (h*0.094+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.094 + ';' + (h*0.094+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.094+11) + ';' + (h*0.094+h*0.55+11) + '"/></line><line x1="' + w*0.254 + '" y1="' + h*0.067 + '" x2="' + (w*0.254-3) + '" y2="' + (h*0.067+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.067 + ';' + (h*0.067+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.067+11) + ';' + (h*0.067+h*0.55+11) + '"/></line><line x1="' + w*0.506 + '" y1="' + h*0.5539999999999999 + '" x2="' + (w*0.506-3) + '" y2="' + (h*0.5539999999999999+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.5539999999999999 + ';' + (h*0.5539999999999999+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.5539999999999999+11) + ';' + (h*0.5539999999999999+h*0.55+11) + '"/></line><line x1="' + w*0.585 + '" y1="' + h*0.465 + '" x2="' + (w*0.585-3) + '" y2="' + (h*0.465+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.465 + ';' + (h*0.465+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.465+11) + ';' + (h*0.465+h*0.55+11) + '"/></line><line x1="' + w*0.391 + '" y1="' + h*0.44799999999999995 + '" x2="' + (w*0.391-3) + '" y2="' + (h*0.44799999999999995+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.44799999999999995 + ';' + (h*0.44799999999999995+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.44799999999999995+11) + ';' + (h*0.44799999999999995+h*0.55+11) + '"/></line><line x1="' + w*0.126 + '" y1="' + h*0.175 + '" x2="' + (w*0.126-3) + '" y2="' + (h*0.175+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.175 + ';' + (h*0.175+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.175+11) + ';' + (h*0.175+h*0.55+11) + '"/></line><line x1="' + w*0.664 + '" y1="' + h*0.435 + '" x2="' + (w*0.664-3) + '" y2="' + (h*0.435+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.435 + ';' + (h*0.435+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.435+11) + ';' + (h*0.435+h*0.55+11) + '"/></line><line x1="' + w*0.426 + '" y1="' + h*0.053 + '" x2="' + (w*0.426-3) + '" y2="' + (h*0.053+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.053 + ';' + (h*0.053+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.053+11) + ';' + (h*0.053+h*0.55+11) + '"/></line><line x1="' + w*0.281 + '" y1="' + h*0.126 + '" x2="' + (w*0.281-3) + '" y2="' + (h*0.126+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.126 + ';' + (h*0.126+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.126+11) + ';' + (h*0.126+h*0.55+11) + '"/></line><line x1="' + w*0.294 + '" y1="' + h*0.486 + '" x2="' + (w*0.294-3) + '" y2="' + (h*0.486+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.486 + ';' + (h*0.486+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.486+11) + ';' + (h*0.486+h*0.55+11) + '"/></line><line x1="' + w*0.218 + '" y1="' + h*0.532 + '" x2="' + (w*0.218-3) + '" y2="' + (h*0.532+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.532 + ';' + (h*0.532+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.532+11) + ';' + (h*0.532+h*0.55+11) + '"/></line><line x1="' + w*0.857 + '" y1="' + h*0.033 + '" x2="' + (w*0.857-3) + '" y2="' + (h*0.033+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.033 + ';' + (h*0.033+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.033+11) + ';' + (h*0.033+h*0.55+11) + '"/></line><line x1="' + w*0.386 + '" y1="' + h*0.295 + '" x2="' + (w*0.386-3) + '" y2="' + (h*0.295+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.295 + ';' + (h*0.295+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.295+11) + ';' + (h*0.295+h*0.55+11) + '"/></line><line x1="' + w*0.052000000000000005 + '" y1="' + h*0.255 + '" x2="' + (w*0.052000000000000005-3) + '" y2="' + (h*0.255+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.255 + ';' + (h*0.255+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.255+11) + ';' + (h*0.255+h*0.55+11) + '"/></line><line x1="' + w*0.882 + '" y1="' + h*0.067 + '" x2="' + (w*0.882-3) + '" y2="' + (h*0.067+11) + '" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" opacity="0.85"><animate attributeName="y1" dur="0.7s" repeatCount="indefinite" values="' + h*0.067 + ';' + (h*0.067+h*0.55) + '"/><animate attributeName="y2" dur="0.7s" repeatCount="indefinite" values="' + (h*0.067+11) + ';' + (h*0.067+h*0.55+11) + '"/></line><text x="' + w*0.5 + '" y="' + h*0.42 + '" font-size="26" text-anchor="middle" dominant-baseline="central">\u26A1<animate attributeName="opacity" dur="2.4s" repeatCount="indefinite" values="0;0;1;0;1;0;0"/></text>' : '') +
      (icon === "spider" ? (function () {
        var out = innerSpiderWebSvg(w, h, radius, webColor, spiderClipId);
        out += '<g style="filter:drop-shadow(0 0 4px rgba(255,255,255,.8)) drop-shadow(0 0 6px rgba(239,68,68,.7))">' +
          '<path d="' + path + '" fill="none" stroke="' + webColor + '" stroke-width="1.7" opacity="0.9"/>' +
          '<path d="' + orbitPath(w, h, 8) + '" fill="none" stroke="#93c5fd" stroke-width="1.1" stroke-dasharray="5 6" opacity="0.75"/>' +
          '<path d="' + orbitPath(w, h, 15) + '" fill="none" stroke="#fca5a5" stroke-width="0.9" stroke-dasharray="3 7" opacity="0.55"/></g>';
        return out + walkingSpiderSvg(path, h, speed, spiderColor);
      })() : '') +
      (icon === "forest" ? innerForestSvg(w, h, radius, treeColor, forestClipId) : '') +
      '</svg>' +
      '<span class="prince-meteor-btn__label"></span>';
    btn.querySelector(".prince-meteor-btn__label").textContent = options.text || "Enroll Now";
  }
  draw(200, 48);
  if (typeof ResizeObserver !== "undefined") {
    var lastW = 0, lastH = 0;
    new ResizeObserver(function () {
      var r = btn.getBoundingClientRect();
      if (r.width > 0 && (Math.abs(r.width - lastW) > 0.5 || Math.abs(r.height - lastH) > 0.5)) {
        lastW = r.width; lastH = r.height;
        draw(r.width, r.height);
      }
    }).observe(btn);
  }
  var musicUrl = options.music || options.musicUrl || options.soundUrl || (typeof options.sound === "string" ? options.sound : null);
  var soundOn = options.sound != null ? !!options.sound : icon === "santa" || icon === "spider" || icon === "forest";
  if ((musicUrl || soundOn || icon === "spider" || icon === "forest") && btn.addEventListener) {
    btn.addEventListener("click", function () {
      if (icon === "spider") shootSpiderWeb(btn, webColor); // jal shoot!
      if (icon === "forest") walkForestTiger(btn, direction, speed, tigerColor, radius); // bagh radius e ashe!
      if (musicUrl) playMusicUrl(musicUrl, options.loopMusic);
      else if (soundOn) { if (icon === "spider") playThwip(); else if (icon === "forest") playForest(); else playJingle(); }
    });
  }
  if (options.autoMusic) {
    if (musicUrl) playMusicUrl(musicUrl, options.loopMusic !== false);
    else if (icon === "spider") playThwip(); else if (icon === "forest") playForest(); else playJingle();
  }
  return btn;
}

function createRocketButton(options) {
  return createMeteorButton(Object.assign({ icon: "rocket" }, options || {}));
}
function createSatelliteButton(options) {
  return createMeteorButton(Object.assign({ icon: "satellite" }, options || {}));
}
function createStarButton(options) {
  return createMeteorButton(Object.assign({ icon: "star" }, options || {}));
}
function createCarButton(options) {
  return createMeteorButton(Object.assign({ icon: "car" }, options || {}));
}
function createPlaneButton(options) {
  return createMeteorButton(Object.assign({ icon: "plane" }, options || {}));
}
function createGunButton(options) {
  return createMeteorButton(Object.assign({ icon: "gun" }, options || {}));
}
function createTrainButton(options) {
  return createMeteorButton(Object.assign({ icon: "train" }, options || {}));
}
function createShipButton(options) {
  return createMeteorButton(Object.assign({ icon: "ship" }, options || {}));
}
function createHeartButton(options) {
  return createMeteorButton(Object.assign({ icon: "heart" }, options || {}));
}
function createFireButton(options) {
  return createMeteorButton(Object.assign({ icon: "fire" }, options || {}));
}
function createMoonButton(options) {
  return createMeteorButton(Object.assign({ icon: "moon" }, options || {}));
}
function createSunButton(options) {
  return createMeteorButton(Object.assign({ icon: "sun" }, options || {}));
}
function createCrownButton(options) {
  return createMeteorButton(Object.assign({ icon: "crown" }, options || {}));
}
function createBallButton(options) {
  return createMeteorButton(Object.assign({ icon: "ball" }, options || {}));
}
function createButterflyButton(options) {
  return createMeteorButton(Object.assign({ icon: "butterfly" }, options || {}));
}
function createTomJerryButton(options) {
  return createMeteorButton(Object.assign({ icon: "tomjerry" }, options || {}));
}
function createSparkleButton(options) {
  return createMeteorButton(Object.assign({ icon: "sparkle" }, options || {}));
}
function createPrinceKingButton(options) {
  return createMeteorButton(Object.assign({ icon: "kingcrown", color: "#7c3aed", colorTo: "#db2777" }, options || {}));
}
function createPlanetsButton(options) {
  return createMeteorButton(Object.assign({ icon: "planets", color: "#0f172a", colorTo: "#1e3a8a", speed: 6 }, options || {}));
}
function createDinoButton(options) {
  return createMeteorButton(Object.assign({ icon: "dino", color: "#65a30d", colorTo: "#365314" }, options || {}));
}
function createMoonlightButton(options) {
  return createMeteorButton(Object.assign({ icon: "moonlight", color: "#334155", colorTo: "#0f172a" }, options || {}));
}
function createSaturnButton(options) {
  return createMeteorButton(Object.assign({ icon: "saturn", color: "#d97706", colorTo: "#92400e", textColor: "#fffbeb" }, options || {}));
}
function createMoonStarButton(options) {
  return createMeteorButton(Object.assign({ icon: "moonstar", color: "#312e81", colorTo: "#581c87" }, options || {}));
}
function createEarthButton(options) {
  return createMeteorButton(Object.assign({ icon: "earth", color: "#2563eb", colorTo: "#172554" }, options || {}));
}
function createJupiterButton(options) {
  return createMeteorButton(Object.assign({ icon: "jupiter", color: "#e7c9a9", colorTo: "#b07c58", textColor: "#ffffff" }, options || {}));
}
function createGalaxyButton(options) {
  return createMeteorButton(Object.assign({ icon: "galaxy", color: "#1e1b4b", colorTo: "#581c87" }, options || {}));
}
function createStoneButton(options) {
  return createMeteorButton(Object.assign({ icon: "stone", color: "#9ca3af", colorTo: "#4b5563" }, options || {}));
}
function createZigzagButton(options) {
  return createMeteorButton(Object.assign({ icon: "zigzag", color: "#f59e0b", colorTo: "#dc2626" }, options || {}));
}
function createTornButton(options) {
  return createMeteorButton(Object.assign({ icon: "torn", color: "#f5f0e1", colorTo: "#e7dcc3", textColor: "#44403c" }, options || {}));
}
function createDogWalkButton(options) {
  return createMeteorButton(Object.assign({ icon: "dogwalk", color: "#16a34a", colorTo: "#166534" }, options || {}));
}
function createRainButton(options) {
  return createMeteorButton(Object.assign({ icon: "rain", color: "#334155", colorTo: "#0f172a" }, options || {}));
}
function createWaveButton(options) {
  return createKingButton(options);
}
function createKingButton(options) {
  return createMeteorButton(Object.assign({ icon: "king", color: "#16a34a", colorTo: "#22c55e" }, options || {}));
}
function createSpiderButton(options) {
  return createMeteorButton(Object.assign({ icon: "spider", color: "#dc2626", colorTo: "#1d4ed8", meteorColor: "#fca5a5" }, options || {}));
}
function createForestButton(options) {
  return createMeteorButton(Object.assign({ icon: "forest", color: "#065f46", colorTo: "#022c22", textColor: "#ffffff", meteorColor: "#a7f3d0" }, options || {}));
}
function createSantaButton(options) {
  return createMeteorButton(Object.assign({ icon: "santa" }, options || {}));
}
var PrinceMeteorButtonExports = { createMeteorButton: createMeteorButton, createRocketButton: createRocketButton, createSatelliteButton: createSatelliteButton, createStarButton: createStarButton, createCarButton: createCarButton, createPlaneButton: createPlaneButton, createGunButton: createGunButton, createTrainButton: createTrainButton, createShipButton: createShipButton, createHeartButton: createHeartButton, createFireButton: createFireButton, createMoonButton: createMoonButton, createSunButton: createSunButton, createCrownButton: createCrownButton, createBallButton: createBallButton, createButterflyButton: createButterflyButton, createTomJerryButton: createTomJerryButton, createSparkleButton: createSparkleButton, createSantaButton: createSantaButton, createKingButton: createKingButton, createWaveButton: createWaveButton, createPrinceKingButton: createPrinceKingButton, createPlanetsButton: createPlanetsButton, createDinoButton: createDinoButton, createMoonlightButton: createMoonlightButton, createSaturnButton: createSaturnButton, createMoonStarButton: createMoonStarButton, createEarthButton: createEarthButton, createJupiterButton: createJupiterButton, createGalaxyButton: createGalaxyButton, createStoneButton: createStoneButton, createZigzagButton: createZigzagButton, createTornButton: createTornButton, createDogWalkButton: createDogWalkButton, createRainButton: createRainButton, createSpiderButton: createSpiderButton, createForestButton: createForestButton };
PrinceMeteorButtonExports.default = createMeteorButton;
if (typeof module !== "undefined" && module.exports) { module.exports = PrinceMeteorButtonExports; }
if (typeof window !== "undefined") { window.PrinceMeteorButton = PrinceMeteorButtonExports; }
