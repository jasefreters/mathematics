/* Maths Lessons – explicit teaching (I do) and guided practice (We do) boards.
   Same look and teacher tools as The Daily Dash (jasefreters/mathswarmup).
   Content lives in units/*.js, which push onto window.UNITS. */
(function () {
  "use strict";
  const UNITS = window.UNITS || [];
  const $ = (s, r) => (r || document).querySelector(s);
  const NS = "http://www.w3.org/2000/svg";

  // ------------------------------------------------------------ small helpers
  function h(tag, attrs, kids) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      if (k === "class") e.className = attrs[k];
      else if (k === "html") e.innerHTML = attrs[k];
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== undefined && attrs[k] !== null && attrs[k] !== false) e.setAttribute(k, attrs[k]);
    }
    [].concat(kids || []).forEach(c => { if (c != null) e.append(c.nodeType ? c : document.createTextNode(c)); });
    return e;
  }
  function s(tag, attrs, kids) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs || {}) {
      if (k === "text") e.textContent = attrs[k];
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
    }
    [].concat(kids || []).forEach(c => c && e.append(c));
    return e;
  }
  function svgBox(w, hgt, cls) { return s("svg", { viewBox: "0 0 " + w + " " + hgt, class: cls || "", role: "img" }); }
  const rad = d => d * Math.PI / 180;
  const deg = r => r * 180 / Math.PI;
  const norm = d => ((d % 360) + 360) % 360;
  // Text helper: [3/4] becomes a stacked fraction.
  function rich(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/\[(\d+)\/(\d+)\]/g, '<span class="fr"><span>$1</span><span>$2</span></span>')
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/\*(.+?)\*/g, "<i>$1</i>");
  }
  function svgPoint(svg, e) {
    const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    return p.matrixTransform(svg.getScreenCTM().inverse());
  }
  function drag(svg, el, onMove) {
    el.addEventListener("pointerdown", e => {
      e.preventDefault(); el.setPointerCapture(e.pointerId);
      const mv = ev => onMove(svgPoint(svg, ev));
      const up = () => { el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); };
      el.addEventListener("pointermove", mv); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
      mv(e);
    });
  }
  function hm(mins) { // duration text
    mins = Math.round(mins);
    const hh = Math.floor(mins / 60), mm = mins % 60;
    if (!hh) return mm + " min";
    if (!mm) return hh + " h";
    return hh + " h " + mm + " min";
  }
  function clock(mins, fmt) {
    mins = ((Math.round(mins) % 1440) + 1440) % 1440;
    const hh = Math.floor(mins / 60), mm = String(mins % 60).padStart(2, "0");
    if (fmt === "24") return String(hh).padStart(2, "0") + ":" + mm;
    const h12 = hh % 12 === 0 ? 12 : hh % 12;
    if (mins === 0) return "12:00 midnight";
    if (mins === 720) return "12:00 noon";
    return h12 + ":" + mm + (hh < 12 ? " am" : " pm");
  }
  function same(a, b) {
    const na = String(a).trim().toLowerCase().replace(/\s+/g, " ").replace(/°/g, "");
    const nb = String(b).trim().toLowerCase().replace(/\s+/g, " ").replace(/°/g, "");
    if (na === nb) return true;
    const x = parseFloat(na), y = parseFloat(nb);
    return /^-?\d*\.?\d+$/.test(na) && /^-?\d*\.?\d+$/.test(nb) && Math.abs(x - y) < 1e-9;
  }

  // ------------------------------------------------------------ shape drawing
  function marks(g, P, sh) {
    (sh.ticks || []).forEach(([a, b, n]) => {
      const p = P[a], q = P[b], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
      const L = Math.hypot(q[0] - p[0], q[1] - p[1]), dx = (q[0] - p[0]) / L, dy = (q[1] - p[1]) / L;
      for (let k = 0; k < n; k++) {
        const o = (k - (n - 1) / 2) * 7, cx = mx + dx * o, cy = my + dy * o;
        g.append(s("line", { x1: cx - dy * 9, y1: cy + dx * 9, x2: cx + dy * 9, y2: cy - dx * 9, class: "mk" }));
      }
    });
    (sh.arrows || []).forEach(([a, b, n]) => {
      const p = P[a], q = P[b], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
      const L = Math.hypot(q[0] - p[0], q[1] - p[1]), dx = (q[0] - p[0]) / L, dy = (q[1] - p[1]) / L;
      for (let k = 0; k < n; k++) {
        const cx = mx + dx * k * 9, cy = my + dy * k * 9;
        g.append(s("polyline", { points: [cx - dx * 9 - dy * 7, cy - dy * 9 + dx * 7, cx, cy, cx - dx * 9 + dy * 7, cy - dy * 9 - dx * 7].join(" "), class: "mk" }));
      }
    });
    (sh.right || []).forEach(([v, a, b]) => {
      const V = P[v], A = P[a], B = P[b];
      const u = (X) => { const L = Math.hypot(X[0] - V[0], X[1] - V[1]); return [(X[0] - V[0]) / L * 14, (X[1] - V[1]) / L * 14]; };
      const ua = u(A), ub = u(B);
      g.append(s("polyline", { points: [V[0] + ua[0], V[1] + ua[1], V[0] + ua[0] + ub[0], V[1] + ua[1] + ub[1], V[0] + ub[0], V[1] + ub[1]].join(" "), class: "mk" }));
    });
  }
  // Lay shapes out in a grid of cells (each shape is drawn in a 0–100 box, y down).
  function shapeGrid(shapes, cols, onShape) {
    const cw = 150, chh = 150, rows = Math.ceil(shapes.length / cols);
    const svg = svgBox(cols * cw, rows * chh);
    shapes.forEach((sh, i) => {
      const ox = (i % cols) * cw + 25, oy = Math.floor(i / cols) * chh + 28;
      const P = sh.pts.map(p => [p[0] + ox, p[1] + oy]);
      const g = s("g", {});
      const poly = s("polygon", { points: P.map(p => p.join(",")).join(" "), class: "shp" });
      g.append(poly); marks(g, P, sh);
      if (sh.lab) g.append(s("text", { x: ox - 14, y: oy - 6, class: "lab", text: sh.lab }));
      const tag = s("text", { x: ox + 50, y: oy + 118, class: "tag", "text-anchor": "middle", text: "" });
      g.append(tag);
      svg.append(g);
      if (onShape) onShape(sh, i, g, poly, tag);
    });
    return svg;
  }
  function shapeSvg(sh, w, hgt, pad) {
    pad = pad || 30;
    const svg = svgBox(w || 300, hgt || 260);
    const P = sh.pts;
    const g = s("g", {});
    g.append(s("polygon", { points: P.map(p => p.join(",")).join(" "), class: "shp" }));
    marks(g, P, sh);
    (sh.texts || []).forEach(t => g.append(s("text", { x: t[0], y: t[1], class: "tag", "text-anchor": "middle", text: t[2] })));
    svg.append(g);
    return svg;
  }

  // ------------------------------------------------------------ tools
  const TOOLS = {};

  // Reveal steps one at a time (I do modelling).
  TOOLS.steps = function (t, ctx) {
    const box = h("div", { class: "tool" });
    if (t.fig) box.append(h("div", { class: "stage" }, figure(t.fig)));
    const list = h("ol", { class: "steps-list" });
    let n = 0;
    const next = h("button", { class: "btn primary", onclick: () => { if (n < t.items.length) { list.append(h("li", { html: rich(t.items[n]) })); n++; } upd(); } }, "Next step");
    const again = h("button", { class: "btn", onclick: () => { list.innerHTML = ""; n = 0; upd(); } }, "Start again");
    function upd() { next.disabled = n >= t.items.length; next.textContent = n === 0 ? "Show the first step" : n >= t.items.length ? "All steps shown" : "Next step"; }
    upd();
    box.append(list, h("div", { class: "ctrl" }, [next, again]));
    return { el: box, show() { list.innerHTML = ""; t.items.forEach(x => list.append(h("li", { html: rich(x) }))); n = t.items.length; upd(); } };
  };

  function figure(f) {
    if (f.shape) return shapeSvg(f.shape, f.w, f.h);
    if (f.shapes) return shapeGrid(f.shapes, f.cols || 3);
    if (f.svg) { const d = h("div", { html: f.svg }); return d.firstElementChild; }
    if (f.angle) { return TOOLS.angle(Object.assign({ fixed: true, readout: "none" }, f.angle)).el.querySelector("svg"); }
    return h("div");
  }

  // Tap each shape to reveal its name (I do).
  TOOLS.reveal = function (t) {
    const box = h("div", { class: "tool" });
    const tags = [];
    const svg = shapeGrid(t.shapes, t.cols || 3, (sh, i, g, poly, tag) => {
      tags.push([tag, sh.name]);
      g.classList.add("shp-hit");
      g.addEventListener("click", () => { tag.textContent = tag.textContent ? "" : sh.name; });
    });
    box.append(h("div", { class: "stage" }, svg));
    if (t.notes) {
      const list = h("ol", { class: "steps-list" });
      box.append(list);
      svg.querySelectorAll("g").forEach((g, i) => g.addEventListener("click", () => {
        if (t.notes[i] && !list.querySelector('[data-i="' + i + '"]')) list.append(h("li", { "data-i": i, html: rich(t.notes[i]) }));
      }));
    }
    box.append(h("p", { class: "ph" }, "Tap a shape to show or hide its name."));
    return { el: box, show() { tags.forEach(([tag, name]) => tag.textContent = name); if (t.notes) { const l = box.querySelector(".steps-list"); l.innerHTML = ""; t.notes.forEach((n, i) => l.append(h("li", { "data-i": i, html: rich(n) }))); } } };
  };

  // Tap a category, then tap each shape (sorting).
  TOOLS.classify = function (t) {
    const box = h("div", { class: "tool" });
    let cur = 0;
    const got = t.shapes.map(() => -1);
    const cols = ["var(--pas-peach)", "var(--pas-sky)", "var(--pas-mint)", "var(--pas-pink)"];
    const btns = t.cats.map((c, i) => h("button", { class: "catbtn", "aria-pressed": i === 0 ? "true" : "false", onclick: () => { cur = i; btns.forEach((b, j) => b.setAttribute("aria-pressed", j === i ? "true" : "false")); } }, [h("i", { style: "background:" + cols[i] }), c + " ", h("b", {}, "0")]));
    const polys = [], tags = [];
    const svg = shapeGrid(t.shapes, t.cols || 3, (sh, i, g, poly, tag) => {
      polys.push(poly); tags.push(tag); g.classList.add("shp-hit");
      g.addEventListener("click", () => { got[i] = got[i] === cur ? -1 : cur; paint(); });
    });
    function paint() {
      polys.forEach((p, i) => { p.setAttribute("class", "shp" + (got[i] >= 0 ? " cat" + got[i] : "")); tags[i].textContent = got[i] >= 0 ? t.cats[got[i]] : ""; });
      btns.forEach((b, j) => b.querySelector("b").textContent = got.filter(x => x === j).length);
    }
    box.append(h("div", { class: "ctrl" }, [h("span", { class: "lbl" }, "Sort into")].concat(btns)), h("div", { class: "stage" }, svg),
      h("p", { class: "ph" }, "Tap a group, then tap each shape that belongs in it. Tap a shape again to undo."));
    return {
      el: box,
      check() { let ok = true; polys.forEach((p, i) => { const r = got[i] === t.shapes[i].cat; ok = ok && r; p.classList.add(r ? "ok" : "no"); }); setTimeout(() => polys.forEach(p => p.classList.remove("ok", "no")), 2500); return ok; },
      show() { t.shapes.forEach((sh, i) => got[i] = sh.cat); paint(); }
    };
  };

  // Tap a dashed line to fold the shape over it.
  function reflect(p, l) {
    const [x1, y1, x2, y2] = l, dx = x2 - x1, dy = y2 - y1, L2 = dx * dx + dy * dy;
    const t = ((p[0] - x1) * dx + (p[1] - y1) * dy) / L2, fx = x1 + t * dx, fy = y1 + t * dy;
    return [2 * fx - p[0], 2 * fy - p[1]];
  }
  function sameSet(A, B) { return A.every(a => B.some(b => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1.5)); }
  TOOLS.mirror = function (t) {
    const box = h("div", { class: "tool" });
    const svg = svgBox(t.w || 400, t.h || 320);
    const sh = t.shape;
    const g = s("g", {}); g.append(s("polygon", { points: sh.pts.map(p => p.join(",")).join(" "), class: "shp" })); marks(g, sh.pts, sh); svg.append(g);
    const ghost = s("polygon", { class: "ghost", opacity: 0 }); svg.append(ghost);
    const msg = h("p", { class: "feedback" }, "");
    const lines = t.lines.map(l => {
      const ok = sameSet(sh.pts.map(p => reflect(p, l)), sh.pts);
      const vis = s("line", { x1: l[0], y1: l[1], x2: l[2], y2: l[3], class: "mline" });
      const hit = s("line", { x1: l[0], y1: l[1], x2: l[2], y2: l[3], class: "mline-hit" });
      const fold = () => {
        ghost.setAttribute("points", sh.pts.map(p => reflect(p, l).join(",")).join(" "));
        ghost.setAttribute("class", "ghost " + (ok ? "ok" : "no")); ghost.setAttribute("opacity", 1);
        vis.setAttribute("class", "mline " + (ok ? "ok" : "no"));
        msg.className = "feedback " + (ok ? "ok" : "no");
        msg.textContent = ok ? "The halves match. This is a line of symmetry." : "The halves do not match. This is not a line of symmetry.";
      };
      hit.addEventListener("click", fold);
      svg.append(vis, hit);
      return { ok, vis, fold };
    });
    box.append(h("div", { class: "stage" }, svg), msg, h("p", { class: "ph" }, "Tap a dashed line to fold the shape over it."));
    return { el: box, show() { lines.forEach(l => l.vis.setAttribute("class", "mline " + (l.ok ? "ok" : "no"))); msg.className = "feedback ok"; msg.textContent = "Green lines are lines of symmetry: " + lines.filter(l => l.ok).length + "."; ghost.setAttribute("opacity", 0); } };
  };

  // Turn a shape to find its order of rotational symmetry.
  TOOLS.rotate = function (t) {
    const box = h("div", { class: "tool" });
    const svg = svgBox(t.w || 400, t.h || 320);
    const sh = t.shape, c = t.center;
    svg.append(s("polygon", { points: sh.pts.map(p => p.join(",")).join(" "), fill: "none", style: "stroke:var(--muted)", "stroke-width": 3, "stroke-dasharray": "6 6" }));
    const g = s("g", { style: "transition: transform .7s ease; transform-origin: " + c[0] + "px " + c[1] + "px; transform-box: view-box" });
    g.append(s("polygon", { points: sh.pts.map(p => p.join(",")).join(" "), class: "shp" })); marks(g, sh.pts, sh);
    g.append(s("circle", { cx: sh.pts[0][0], cy: sh.pts[0][1], r: 9, style: "fill:var(--pin)" }));
    svg.append(g, s("circle", { cx: c[0], cy: c[1], r: 5, fill: "#17233F" }));
    let turned = 0, matches = 0;
    const out = h("p", { class: "readout" }, "Turned 0°. Matches so far: 0");
    const step = t.step || 90;
    function fits(a) { const r = rad(a); const P = sh.pts.map(p => { const x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * Math.cos(r) - y * Math.sin(r), c[1] + x * Math.sin(r) + y * Math.cos(r)]; }); return sameSet(P, sh.pts); }
    const btn = h("button", { class: "btn primary", onclick: () => {
      if (turned >= 360) return;
      turned += step; g.style.transform = "rotate(" + turned + "deg)";
      if (fits(turned)) matches++;
      out.textContent = "Turned " + turned + "°. " + (fits(turned) ? "It fits its outline! " : "It does not fit. ") + "Matches so far: " + matches + (turned >= 360 ? ". Order of rotational symmetry: " + matches + "." : "");
    } }, "Turn " + step + "°");
    const reset = h("button", { class: "btn", onclick: () => { turned = 0; matches = 0; g.style.transform = "rotate(0deg)"; out.textContent = "Turned 0°. Matches so far: 0"; } }, "Start again");
    box.append(h("div", { class: "stage" }, svg), h("div", { class: "ctrl" }, [btn, reset]), out,
      h("p", { class: "ph" }, "The red dot shows the starting corner. Count how many times the shape fits its outline in one full turn."));
    return { el: box, show() { let m = 0; for (let a = step; a <= 360; a += step) if (fits(a)) m++; out.textContent = "Order of rotational symmetry: " + m + "."; } };
  };

  // Angle maker with optional protractor.
  function angleName(d) {
    d = Math.round(d);
    if (d === 0) return "zero angle"; if (d < 90) return "acute"; if (d === 90) return "right angle"; if (d < 180) return "obtuse";
    if (d === 180) return "straight angle"; if (d < 360) return "reflex"; return "angle of revolution";
  }
  function protractor(g, cx, cy, R, side, hint) {
    g.append(s("path", { d: "M" + (cx - R) + " " + cy + " A" + R + " " + R + " 0 0 1 " + (cx + R) + " " + cy + " Z", class: "prot-body" }));
    for (let d = 0; d <= 180; d++) {
      const a = rad(d), l = d % 10 === 0 ? 16 : d % 5 === 0 ? 10 : 5;
      g.append(s("line", { x1: cx + R * Math.cos(a), y1: cy - R * Math.sin(a), x2: cx + (R - l) * Math.cos(a), y2: cy - (R - l) * Math.sin(a), class: "prot-tick" }));
      if (d % 10 === 0) {
        const rot = 90 - d;
        const ox = cx + (R - 28) * Math.cos(a), oy = cy - (R - 28) * Math.sin(a);
        const ix = cx + (R - 52) * Math.cos(a), iy = cy - (R - 52) * Math.sin(a);
        g.append(s("text", { x: ox, y: oy, class: "prot-out" + (hint && side === "right" ? " prot-dim" : ""), "text-anchor": "middle", "dominant-baseline": "middle", transform: "rotate(" + rot + " " + ox + " " + oy + ")", text: String(180 - d) }));
        g.append(s("text", { x: ix, y: iy, class: "prot-in" + (hint && side === "left" ? " prot-dim" : ""), "text-anchor": "middle", "dominant-baseline": "middle", transform: "rotate(" + rot + " " + ix + " " + iy + ")", text: String(d) }));
      }
    }
    g.append(s("line", { x1: cx - R, y1: cy, x2: cx + R, y2: cy, stroke: "#17233F", "stroke-width": 1.4 }));
  }
  TOOLS.angle = function (t) {
    const box = h("div", { class: "tool" });
    const full = !!t.reflex;
    const W = 640, H = full ? 560 : 360, cx = 320, cy = full ? 280 : 320, L = full ? 230 : 270;
    const svg = svgBox(W, H);
    const base = t.base === "left" ? 180 : 0, sense = t.base === "left" ? -1 : 1;
    let d = t.start != null ? t.start : 40;
    const gp = s("g", {});
    if (t.prot) protractor(gp, cx, cy, 260, t.base === "left" ? "left" : "right", !!t.scaleHint);
    const arc = s("path", { class: "arc" });
    const fixed = s("line", { x1: cx, y1: cy, x2: cx + L * Math.cos(rad(base)), y2: cy - L * Math.sin(rad(base)), class: "arm" });
    const arm = s("line", { class: "arm move" });
    const knob = s("circle", { r: 16, class: "knob" });
    svg.append(gp, arc, fixed, arm, s("circle", { cx, cy, r: 6, fill: "#17233F" }));
    if (!t.fixed) svg.append(knob);
    const big = h("div", { class: "readout big" });
    let shown = t.readout !== "hide";
    function draw() {
      const a = rad(base + sense * d);
      const ex = cx + L * Math.cos(a), ey = cy - L * Math.sin(a);
      arm.setAttribute("x1", cx); arm.setAttribute("y1", cy); arm.setAttribute("x2", ex); arm.setAttribute("y2", ey);
      knob.setAttribute("cx", cx + (L - 10) * Math.cos(a)); knob.setAttribute("cy", cy - (L - 10) * Math.sin(a));
      const r = d > 180 ? 70 : 62;
      if (d >= 359.5) arc.setAttribute("d", "M" + (cx + r) + " " + cy + " A" + r + " " + r + " 0 1 0 " + (cx - r) + " " + cy + " A" + r + " " + r + " 0 1 0 " + (cx + r) + " " + cy);
      else if (d < 0.5) arc.setAttribute("d", "");
      else {
        const a0 = rad(base), sx = cx + r * Math.cos(a0), sy = cy - r * Math.sin(a0), fx = cx + r * Math.cos(a), fy = cy - r * Math.sin(a);
        const large = d > 180 ? 1 : 0, sweep = sense > 0 ? 0 : 1;
        arc.setAttribute("d", "M" + cx + " " + cy + " L" + sx + " " + sy + " A" + r + " " + r + " 0 " + large + " " + sweep + " " + fx + " " + fy + " Z");
      }
      arc.setAttribute("class", "arc" + (d > 180 ? " reflex" : ""));
      if (t.readout === "none") big.textContent = "";
      else if (shown) big.innerHTML = Math.round(d) + "°" + (t.names !== false ? '<span class="sub">' + angleName(d) + "</span>" : "");
      else big.innerHTML = "?°" + (t.names !== false ? '<span class="sub">Estimate, then show the size</span>' : "");
    }
    if (!t.fixed) drag(svg, knob, p => {
      let th = norm(deg(Math.atan2(cy - p.y, p.x - cx)));
      let v = norm(sense * (th - base));
      if (!full && v > 180) v = v > 270 ? 0 : 180;
      const snap = t.snap || 1;
      d = Math.round(v / snap) * snap;
      draw();
    });
    let anim = null;
    function animateTo(v) {
      cancelAnimationFrame(anim);
      const from = d, t0 = performance.now();
      const stepf = now => { const k = Math.min(1, (now - t0) / 700); d = from + (v - from) * (1 - Math.pow(1 - k, 3)); draw(); if (k < 1) anim = requestAnimationFrame(stepf); else { d = v; draw(); } };
      anim = requestAnimationFrame(stepf);
    }
    box.append(h("div", { class: "stage" }, svg));
    const ctrl = h("div", { class: "ctrl" });
    if (t.presets) { ctrl.append(h("span", { class: "lbl" }, t.presetLabel || "Show")); t.presets.forEach(p => ctrl.append(h("button", { class: "btn", onclick: () => animateTo(p[0]) }, p[1]))); }
    if (t.readout === "hide") ctrl.append(h("button", { class: "btn", onclick: e => { shown = !shown; e.currentTarget.textContent = shown ? "Hide size" : "Show size"; draw(); } }, "Show size"));
    if (ctrl.childNodes.length) box.append(ctrl);
    if (t.readout !== "none") box.append(big);
    let inp = null;
    if (t.input) { inp = h("input", { class: "inp", inputmode: "decimal", "aria-label": "Size in degrees" }); box.append(h("div", { class: "fields" }, h("label", { class: "field" }, [h("span", {}, t.input), inp, h("span", { class: "unit" }, "°")]))); }
    if (!t.fixed) box.append(h("p", { class: "ph" }, "Drag the purple dot to move the arm."));
    draw();
    const api = { el: box };
    if (t.target != null || t.input) {
      api.check = () => {
        let ok = true;
        if (inp) { const v = parseFloat(inp.value); const r = Math.abs(v - (t.answer != null ? t.answer : t.start)) <= (t.tol || 1); inp.className = "inp " + (r ? "ok" : "no"); ok = ok && r; }
        if (t.target != null && !t.fixed) { const r = Math.abs(d - t.target) <= (t.tol || 1); ok = ok && r; if (r) { shown = true; draw(); } }
        return ok;
      };
    }
    api.show = () => { if (t.target != null && !t.fixed) animateTo(t.target); shown = true; if (inp) { inp.value = t.answer != null ? t.answer : t.start; inp.className = "inp ok"; } setTimeout(draw, 750); draw(); };
    return api;
  };

  // Angles on a straight line or at a point: drag the rays.
  TOOLS.split = function (t) {
    const box = h("div", { class: "tool" });
    const point = t.mode === "point";
    const W = 640, H = point ? 560 : 340, cx = 320, cy = point ? 280 : 290, L = point ? 230 : 270;
    const svg = svgBox(W, H);
    let rays = t.rays.slice();
    const g = s("g", {}); svg.append(g);
    const sum = h("p", { class: "readout big" });
    function bounds() { return point ? rays.slice().sort((a, b) => a - b) : [0].concat(rays).concat([180]); }
    function parts() {
      const b = bounds(); const out = [];
      if (point) for (let i = 0; i < b.length; i++) { const a0 = b[i], a1 = i + 1 < b.length ? b[i + 1] : b[0] + 360; out.push([a0, a1]); }
      else for (let i = 0; i < b.length - 1; i++) out.push([b[i], b[i + 1]]);
      return out;
    }
    let revealed = false;
    function draw() {
      g.innerHTML = "";
      if (!point) g.append(s("line", { x1: cx - L, y1: cy, x2: cx + L, y2: cy, class: "arm" }));
      parts().forEach((p, i) => {
        const r = 58 + (i % 2) * 14, a0 = rad(p[0]), a1 = rad(p[1]);
        g.append(s("path", { d: "M" + cx + " " + cy + " L" + (cx + r * Math.cos(a0)) + " " + (cy - r * Math.sin(a0)) + " A" + r + " " + r + " 0 " + (p[1] - p[0] > 180 ? 1 : 0) + " 0 " + (cx + r * Math.cos(a1)) + " " + (cy - r * Math.sin(a1)) + " Z", class: "arc", style: "fill-opacity:" + (0.15 + 0.12 * (i % 3)) }));
        const m = rad((p[0] + p[1]) / 2), lr = 118;
        const hidden = (t.hide || []).includes(i) && !revealed;
        g.append(s("text", { x: cx + lr * Math.cos(m), y: cy - lr * Math.sin(m), "text-anchor": "middle", "dominant-baseline": "middle", class: "tl-lab", style: "font-size:24px", text: hidden ? (t.names ? t.names[i] : "?") : Math.round(p[1] - p[0]) + "°" }));
      });
      rays.forEach((a, i) => {
        const x = cx + L * Math.cos(rad(a)), y = cy - L * Math.sin(rad(a));
        g.append(s("line", { x1: cx, y1: cy, x2: x, y2: y, class: "arm move" }));
        if (!t.fixed) { const k = s("circle", { cx: cx + (L - 10) * Math.cos(rad(a)), cy: cy - (L - 10) * Math.sin(rad(a)), r: 15, class: "knob" }); g.append(k); drag(svg, k, p => move(i, p)); }
      });
      g.append(s("circle", { cx, cy, r: 6, fill: "#17233F" }));
      const ps = parts().map(p => Math.round(p[1] - p[0]));
      const shownVals = ps.map((v, i) => (t.hide || []).includes(i) && !revealed ? (t.names ? t.names[i] : "?") : v + "°");
      sum.textContent = shownVals.join(" + ") + " = " + (point ? 360 : 180) + "°";
    }
    function move(i, p) {
      let a = norm(deg(Math.atan2(cy - p.y, p.x - cx)));
      if (!point) { a = Math.max(5, Math.min(175, a)); const lo = i > 0 ? rays[i - 1] + 5 : 5, hi = i < rays.length - 1 ? rays[i + 1] - 5 : 175; a = Math.max(lo, Math.min(hi, a)); }
      rays[i] = Math.round(a); draw();
    }
    box.append(h("div", { class: "stage" }, svg), sum);
    let inp = null;
    if (t.input) { inp = h("input", { class: "inp", inputmode: "decimal", "aria-label": "Missing angle" }); box.append(h("div", { class: "fields" }, h("label", { class: "field" }, [h("span", {}, t.input), inp, h("span", { class: "unit" }, "°")]))); }
    if (!t.fixed) box.append(h("p", { class: "ph" }, "Drag a purple dot to move a ray. The angles always add to " + (point ? "360°" : "180°") + "."));
    draw();
    const api = { el: box, show() { revealed = true; draw(); if (inp) { inp.value = t.answer; inp.className = "inp ok"; } } };
    if (inp) api.check = () => { const r = same(inp.value, t.answer); inp.className = "inp " + (r ? "ok" : "no"); if (r) { revealed = true; draw(); } return r; };
    return api;
  };

  // 12-hour and 24-hour time on one line.
  TOOLS.day24 = function (t) {
    const box = h("div", { class: "tool" });
    const svg = svgBox(820, 190), x0 = 30, x1 = 790, X = m => x0 + (x1 - x0) * m / 1440;
    svg.append(s("rect", { x: x0, y: 70, width: X(720) - x0, height: 40, style: "fill:var(--pas-lav)" }), s("rect", { x: X(720), y: 70, width: x1 - X(720), height: 40, style: "fill:var(--pas-peach)" }));
    svg.append(s("text", { x: X(360), y: 96, "text-anchor": "middle", class: "tl-lab", text: "am" }), s("text", { x: X(1080), y: 96, "text-anchor": "middle", class: "tl-lab", text: "pm" }));
    for (let hh = 0; hh <= 24; hh++) {
      const x = X(hh * 60);
      svg.append(s("line", { x1: x, y1: 66, x2: x, y2: 114, class: "tl-tick", "stroke-width": hh % 6 ? 1.5 : 3 }));
      svg.append(s("text", { x, y: 56, "text-anchor": "middle", style: "font-size:13px;font-weight:700", text: String(hh % 12 === 0 ? 12 : hh % 12) }));
      svg.append(s("text", { x, y: 134, "text-anchor": "middle", style: "font-size:13px;font-weight:700;fill:var(--scale-blue)", text: String(hh).padStart(2, "0") }));
    }
    svg.append(s("text", { x: x0, y: 30, style: "font-size:14px;font-weight:700", text: "midnight" }), s("text", { x: X(720), y: 30, "text-anchor": "middle", style: "font-size:14px;font-weight:700", text: "midday" }), s("text", { x: x1, y: 30, "text-anchor": "end", style: "font-size:14px;font-weight:700", text: "midnight" }));
    svg.append(s("text", { x: x0, y: 165, style: "font-size:13px;fill:#5A6885", text: "12-hour time above the line · 24-hour time below the line" }));
    const pin = s("path", { style: "fill:var(--pin)" }); svg.append(pin);
    let m = t.start || 940;
    const out = h("p", { class: "readout big" });
    const sl = h("input", { type: "range", min: 0, max: 1435, step: 5, value: m, class: "slider", "aria-label": "Time of day", oninput: e => { m = +e.target.value; draw(); } });
    function draw() { const x = X(m); pin.setAttribute("d", "M" + x + " 116 l-9 18 h18 z M" + (x - 2) + " 62 h4 v56 h-4 z"); out.innerHTML = clock(m, "12") + " &nbsp;=&nbsp; " + clock(m, "24"); }
    draw();
    box.append(h("div", { class: "stage" }, svg), sl, out, h("p", { class: "ph" }, "Slide to any time. After midday, add 12 to the hour for 24-hour time."));
    return { el: box, show() { } };
  };

  // Open number line for elapsed time with bridging jumps.
  TOOLS.jumps = function (t) {
    const box = h("div", { class: "tool" });
    const dir = t.dir || 1, fmt = t.fmt || "12";
    const lo = Math.min(t.start, t.end), hi = Math.max(t.start, t.end);
    const x0 = 50, x1 = 770, X = m => x0 + (x1 - x0) * (m - lo) / (hi - lo || 1);
    const svg = svgBox(820, 220);
    const g = s("g", {}); svg.append(g);
    let hops = [];
    const cur = () => t.start + dir * hops.reduce((a, b) => a + b, 0);
    const total = h("p", { class: "readout big" });
    function draw() {
      g.innerHTML = "";
      g.append(s("line", { x1: x0 - 20, y1: 150, x2: x1 + 20, y2: 150, class: "tl-line" }));
      const used = [];
      const ly = x => { const near = used.some(u => Math.abs(u - x) < 80); used.push(x); return near ? 206 : 184; };
      const tick = (m, txt, col) => { g.append(s("line", { x1: X(m), y1: 140, x2: X(m), y2: 160, class: "tl-tick" })); g.append(s("text", { x: X(m), y: ly(X(m)), "text-anchor": "middle", class: "tl-lab", style: col ? "fill:" + col : "", text: txt })); };
      tick(t.start, clock(t.start, fmt));
      const reached = hops.length && cur() === t.end;
      if (!t.hideEnd || reached) tick(t.end, clock(t.end, fmt), "var(--ok)"); else tick(t.end, "?", "var(--ok)");
      let at = t.start;
      hops.forEach((hp, i) => {
        const nx = at + dir * hp, a = X(at), b = X(nx), mid = (a + b) / 2, ht = Math.min(95, 24 + Math.abs(b - a) * 0.35);
        g.append(s("path", { d: "M" + a + " 146 Q" + mid + " " + (146 - ht * 2) + " " + b + " 146", class: "tl-jump" }));
        g.append(s("path", { d: "M" + b + " 146 l" + (dir > 0 ? -12 : 12) + " -6 l1 12 z", style: "fill:var(--accent)" }));
        g.append(s("text", { x: mid, y: 146 - ht - 8, "text-anchor": "middle", class: "tl-jlab", text: (dir > 0 ? "+" : "−") + hm(hp) }));
        if (nx !== t.end && nx !== t.start) { g.append(s("line", { x1: b, y1: 142, x2: b, y2: 158, class: "tl-tick" })); g.append(s("text", { x: b, y: ly(b), "text-anchor": "middle", class: "tl-lab", style: "font-size:14px", text: clock(nx, fmt) })); }
        at = nx;
      });
      const c = cur(), over = dir > 0 ? c > t.end : c < t.end;
      total.innerHTML = hops.length ? (over ? "Too far! Undo the last jump." : "Total: " + hm(hops.reduce((a, b) => a + b, 0)) + '<span class="sub">Now at ' + clock(c, fmt) + (c === t.end ? " – you have arrived" : "") + "</span>") : '<span class="sub">Make jumps along the line</span>';
    }
    const minInp = h("input", { class: "inp", inputmode: "numeric", style: "width:4.5em", "aria-label": "Minutes" });
    const add = v => { if (v > 0) { hops.push(v); draw(); } };
    const ctrl = h("div", { class: "ctrl" }, [
      h("button", { class: "btn", onclick: () => { const c = cur(); add(dir > 0 ? (60 - c % 60) % 60 : c % 60); } }, dir > 0 ? "To the next hour" : "Back to the hour"),
      h("button", { class: "btn", onclick: () => add(60) }, (dir > 0 ? "+" : "−") + "1 hour"),
      h("span", {}, (dir > 0 ? "+" : "−")), minInp, h("button", { class: "btn", onclick: () => { add(parseInt(minInp.value, 10) || 0); minInp.value = ""; } }, "min jump"),
      h("button", { class: "btn", onclick: () => { hops.pop(); draw(); } }, "Undo"),
      h("button", { class: "btn", onclick: () => { hops = []; draw(); } }, "Clear")]);
    box.append(h("div", { class: "stage" }, svg), ctrl, total);
    draw();
    return {
      el: box,
      show() {
        // The modelled strategy: jump to the hour, then whole hours in one jump, then the leftover minutes.
        hops = []; let c = t.start;
        const gap = Math.abs(t.end - t.start);
        const first = dir > 0 ? (60 - c % 60) % 60 : c % 60;
        if (first && first <= gap) { hops.push(first); c += dir * first; }
        const whole = Math.floor(Math.abs(t.end - c) / 60) * 60;
        if (whole) { hops.push(whole); c += dir * whole; }
        if (c !== t.end) hops.push(Math.abs(t.end - c));
        draw();
      }
    };
  };

  // Minutes as fractions and decimals of an hour.
  TOOLS.hourbar = function (t) {
    const box = h("div", { class: "tool" });
    const max = t.max || 60, step = t.step || 1;
    const svg = svgBox(820, 170), x0 = 30, x1 = 790, X = m => x0 + (x1 - x0) * m / max;
    const fill = s("rect", { x: x0, y: 40, height: 60, class: "hb-fill" });
    svg.append(fill);
    for (let m = 0; m <= max; m += 60) svg.append(s("rect", { x: X(m), y: 40, width: Math.min(X(m + 60), x1) - X(m), height: 60, class: "hb-box" }));
    for (let m = 0; m <= max; m += (t.tenths ? 6 : 5)) { const q = m % 15 === 0; svg.append(s("line", { x1: X(m), y1: q ? 30 : 92, x2: X(m), y2: q ? 110 : 100, style: "stroke:" + (q ? "var(--pin)" : "var(--ink)"), "stroke-width": q ? 3.5 : 1.5 })); }
    for (let m = 0; m <= max; m += t.tenths ? 6 : 15) svg.append(s("text", { x: X(m), y: 130, "text-anchor": "middle", style: "font-size:14px;font-weight:700", text: m % 60 === 0 && m ? (m / 60) + " h" : String(m % 60) }));
    if (t.tenths) for (let m = 0; m <= max; m += 6) svg.append(s("text", { x: X(m), y: 155, "text-anchor": "middle", style: "font-size:13px;font-weight:700;fill:var(--scale-blue)", text: String(+(m / 60).toFixed(1)) }));
    let m = t.start || 30;
    const out = h("div", { class: "readout big" });
    const frac = { 15: "[1/4]", 30: "[1/2]", 45: "[3/4]" };
    function draw() {
      fill.setAttribute("width", X(m) - x0);
      const hrs = Math.floor(m / 60), rest = m % 60, dec = m / 60;
      const fr = rest === 0 ? (hrs ? hrs + (hrs === 1 ? " hour" : " hours") : "0 hours") : (hrs ? hrs + " " : "") + (frac[rest] || "") + (frac[rest] ? " hour" : "");
      const exact = Math.abs(dec * 100 - Math.round(dec * 100)) < 1e-9;
      out.innerHTML = rich(hm(m) + (frac[rest] || rest === 0 ? " = " + fr : "") + " = " + (exact ? String(+dec.toFixed(2)) : "≈ " + dec.toFixed(2)) + " hours");
    }
    const sl = h("input", { type: "range", min: 0, max, step, value: m, class: "slider", "aria-label": "Minutes", oninput: e => { m = +e.target.value; draw(); } });
    draw();
    box.append(h("div", { class: "stage" }, svg), sl, out, h("p", { class: "ph" }, t.tenths ? "Every 6 minutes is one tenth of an hour (0.1)." : "Slide to change the number of minutes. Pink marks show the quarter hours."));
    return { el: box, show() { if (t.answerAt != null) { m = t.answerAt; sl.value = m; draw(); } } };
  };

  // Tap two stations in a timetable to find the time between them.
  TOOLS.timetable = function (t) {
    const box = h("div", { class: "tool" });
    let pick = [];
    const rows = t.rows.map((r, i) => h("tr", { class: "pick", onclick: () => { if (pick.length >= 2) pick = []; pick.push(i); paint(); } }, [h("td", {}, r[0]), h("td", {}, r[1])]));
    const tab = h("table", { class: "tt" }, [h("thead", {}, h("tr", {}, [h("th", {}, t.head ? t.head[0] : "Station"), h("th", {}, t.head ? t.head[1] : "Departure time")])), h("tbody", {}, rows)]);
    const work = h("div", { class: "work" });
    const toM = x => { const [a, b] = x.split(":").map(Number); return a * 60 + b; };
    function paint() {
      rows.forEach((r, i) => r.classList.toggle("on", pick.includes(i)));
      work.innerHTML = "";
      if (pick.length === 2 && t.reveal !== false) {
        const [a, b] = pick.slice().sort((x, y) => x - y), A = t.rows[a], B = t.rows[b], d = toM(B[1]) - toM(A[1]);
        work.innerHTML = rich(A[0] + " " + A[1] + " → " + B[0] + " " + B[1] + "<br>= " + hm(d) + " = " + String(+(d / 60).toFixed(2)) + " hours");
      } else if (pick.length === 1) work.textContent = "Now tap the second station.";
      else work.textContent = "Tap the first station.";
    }
    paint();
    box.append(h("div", { class: "tt-wrap" }, [tab, work]));
    return { el: box, show() { if (t.answerPick) { pick = t.answerPick.slice(); const keep = t.reveal; t.reveal = true; paint(); t.reveal = keep; } } };
  };

  // Typed answers.
  TOOLS.inputs = function (t) {
    const box = h("div", { class: "fields" + (t.col ? " col" : "") });
    const ins = t.fields.map(f => {
      const i = h("input", { class: "inp" + (f.wide ? " wide" : ""), inputmode: f.text ? "text" : "decimal", "aria-label": f.label || "Answer" });
      box.append(h("label", { class: "field" }, [f.label ? h("span", {}, f.label) : null, i, f.unit ? h("span", { class: "unit" }, f.unit) : null]));
      return [i, f];
    });
    return {
      el: box,
      check() { let ok = true; ins.forEach(([i, f]) => { const r = [].concat(f.ans).some(a => same(i.value, a)); i.className = "inp" + (f.wide ? " wide" : "") + " " + (r ? "ok" : "no"); ok = ok && r; }); return ok; },
      show() { ins.forEach(([i, f]) => { i.value = [].concat(f.ans)[0]; i.className = "inp" + (f.wide ? " wide" : "") + " ok"; }); }
    };
  };

  // Choose one, or select all that apply.
  TOOLS.choose = function (t) {
    const box = h("div", { class: "chk" });
    const sel = new Set();
    const pills = t.opts.map((o, i) => h("button", { class: "pill", "aria-pressed": "false", onclick: () => {
      if (t.multi) { sel.has(i) ? sel.delete(i) : sel.add(i); } else { sel.clear(); sel.add(i); }
      pills.forEach((p, j) => { p.setAttribute("aria-pressed", sel.has(j) ? "true" : "false"); p.classList.remove("ok", "no"); });
    }, html: rich(o) }));
    pills.forEach(p => box.append(p));
    const ans = [].concat(t.ans);
    return {
      el: box,
      check() { let ok = ans.length === sel.size && ans.every(a => sel.has(a)); pills.forEach((p, j) => { p.classList.remove("ok", "no"); if (sel.has(j)) p.classList.add(ans.includes(j) ? "ok" : "no"); }); return ok; },
      show() { sel.clear(); ans.forEach(a => sel.add(a)); pills.forEach((p, j) => { p.setAttribute("aria-pressed", sel.has(j) ? "true" : "false"); p.classList.toggle("ok", sel.has(j)); p.classList.remove("no"); }); }
    };
  };

  // Integer number line: tap a whole number. With `start`, a jump is drawn from the start to the tapped number.
  TOOLS.nline = function (t) {
    const box = h("div", { class: "tool" });
    const lo = t.lo, hi = t.hi, x0 = 40, x1 = 780, X = v => x0 + (x1 - x0) * (v - lo) / (hi - lo);
    const svg = svgBox(820, 170), g = s("g", {}); svg.append(g);
    const out = h("p", { class: "readout big" });
    let at = null;
    const fmtN = v => (v < 0 ? "−" + (-v) : String(v));
    function draw() {
      g.innerHTML = "";
      g.append(s("line", { x1: x0 - 25, y1: 120, x2: x1 + 25, y2: 120, class: "tl-line" }));
      for (let v = lo; v <= hi; v++) {
        const big = v === 0;
        g.append(s("line", { x1: X(v), y1: big ? 106 : 111, x2: X(v), y2: big ? 134 : 129, class: "tl-tick" }));
        if ((hi - lo) <= 20 || v % 5 === 0) g.append(s("text", { x: X(v), y: 156, "text-anchor": "middle", class: "tl-lab", style: big ? "font-weight:800" : "", text: fmtN(v) }));
        if (t.tap) g.append(s("rect", { x: X(v) - (x1 - x0) / (hi - lo) / 2, y: 60, width: (x1 - x0) / (hi - lo), height: 100, fill: "transparent", style: "cursor:pointer", onclick: () => { at = v; draw(); } }));
      }
      (t.jumps || []).forEach(j => arc(j[0], j[1], j[2]));
      if (t.start != null) g.append(s("circle", { cx: X(t.start), cy: 120, r: 9, style: "fill:var(--accent);stroke:var(--ink);stroke-width:2" }));
      if (at != null) {
        if (t.start != null && at !== t.start) {
          if (t.start > 0 && at < 0) { arc(t.start, 0, "−" + t.start); arc(0, at, "−" + (-at)); }
          else arc(t.start, at, (at > t.start ? "+" : "−") + Math.abs(at - t.start));
        }
        g.append(s("circle", { cx: X(at), cy: 120, r: 10, style: "fill:var(--pin);stroke:var(--ink);stroke-width:2" }));
      }
      out.innerHTML = at == null ? '<span class="sub">' + (t.tap ? "Tap a number on the line" : "") + "</span>" :
        (t.start != null ? fmtN(t.start) + (at >= t.start ? " + " : " − ") + Math.abs(at - t.start) + " = " + fmtN(at) : fmtN(at) + (Number.isInteger(at) ? '<span class="sub">' + (at < 0 ? "a negative integer" : at === 0 ? "zero – neither positive nor negative" : "a positive integer") + "</span>" : ""));
    }
    function arc(a, b, lab) {
      const xa = X(a), xb = X(b), mid = (xa + xb) / 2, ht = Math.min(48, 14 + Math.abs(xb - xa) * 0.18);
      g.append(s("path", { d: "M" + xa + " 114 Q" + mid + " " + (114 - ht * 2) + " " + xb + " 114", class: "tl-jump" }));
      g.append(s("path", { d: "M" + xb + " 114 l" + (xb < xa ? 12 : -12) + " -6 l-1 12 z", style: "fill:var(--accent)" }));
      if (lab) g.append(s("text", { x: mid, y: 114 - ht - 8, "text-anchor": "middle", class: "tl-jlab", text: lab }));
    }
    draw();
    box.append(h("div", { class: "stage" }, svg), out);
    const r = { el: box };
    if (t.target != null) {
      r.check = () => { const ok = at === t.target; box.classList.toggle("bad", !ok); return ok; };
      r.show = () => { at = t.target; draw(); };
    }
    return r;
  };

  // Coordinate plane: the lines are numbered. Tap an intersection to plot a point.
  TOOLS.plane = function (t) {
    const box = h("div", { class: "tool" });
    const lo = t.lo, hi = t.hi, ylo = t.ylo != null ? t.ylo : lo, yhi = t.yhi != null ? t.yhi : hi;
    const W = 440, pad = 40, c = (W - 2 * pad) / (hi - lo), H = 2 * pad + c * (yhi - ylo);
    const X = v => pad + (v - lo) * c, Y = v => pad + (yhi - v) * c;
    const svg = svgBox(W, H, "plane"), g = s("g", {}); svg.append(g);
    const out = h("p", { class: "readout big" });
    const fmtN = v => (v < 0 ? "−" + (-v) : String(v));
    let at = null;
    function draw() {
      g.innerHTML = "";
      for (let v = lo; v <= hi; v++) g.append(s("line", { x1: X(v), y1: Y(ylo), x2: X(v), y2: Y(yhi), class: "pl-grid" }));
      for (let v = ylo; v <= yhi; v++) g.append(s("line", { x1: X(lo), y1: Y(v), x2: X(hi), y2: Y(v), class: "pl-grid" }));
      const ox = lo <= 0 ? X(0) : X(lo), oy = ylo <= 0 ? Y(0) : Y(ylo);
      g.append(s("line", { x1: X(lo) - 8, y1: oy, x2: X(hi) + 12, y2: oy, class: "pl-axis" }));
      g.append(s("line", { x1: ox, y1: Y(ylo) + 8, x2: ox, y2: Y(yhi) - 12, class: "pl-axis" }));
      g.append(s("text", { x: X(hi) + 16, y: oy + 6, class: "pl-name", text: "x" }));
      g.append(s("text", { x: ox - 5, y: Y(yhi) - 16, class: "pl-name", text: "y" }));
      for (let v = lo; v <= hi; v++) if (!(v === 0 && lo < 0)) g.append(s("text", { x: X(v), y: oy + 20, "text-anchor": "middle", class: "pl-num", text: fmtN(v) }));
      for (let v = ylo; v <= yhi; v++) if (v !== 0) g.append(s("text", { x: ox - 8, y: Y(v) + 5, "text-anchor": "end", class: "pl-num", text: fmtN(v) }));
      g.append(s("text", { x: ox - 8, y: oy + 20, "text-anchor": "end", class: "pl-num", text: "0" }));
      (t.points || []).forEach(p => {
        g.append(s("circle", { cx: X(p[0]), cy: Y(p[1]), r: 8, class: "pl-pt" }));
        if (p[2]) g.append(s("text", { x: X(p[0]) + 10, y: Y(p[1]) - 10, class: "pl-lab", text: p[2] }));
      });
      if (at) {
        g.append(s("circle", { cx: X(at[0]), cy: Y(at[1]), r: 9, class: "pl-pick" }));
        g.append(s("text", { x: X(at[0]) + 11, y: Y(at[1]) - 11, class: "pl-lab", text: "(" + fmtN(at[0]) + ", " + fmtN(at[1]) + ")" }));
      }
      out.innerHTML = at ? "(" + fmtN(at[0]) + ", " + fmtN(at[1]) + ')<span class="sub">' + (at[0] < 0 ? "left " + (-at[0]) : "across " + at[0]) + ", then " + (at[1] < 0 ? "down " + (-at[1]) : "up " + at[1]) + "</span>" : (t.tap ? '<span class="sub">Tap where two lines cross</span>' : "");
    }
    if (t.tap) svg.addEventListener("click", e => {
      const p = svgPoint(svg, e);
      const x = Math.round((p.x - pad) / c) + lo, y = yhi - Math.round((p.y - pad) / c);
      if (x < lo || x > hi || y < ylo || y > yhi) return;
      at = [x, y]; draw();
    });
    draw();
    box.append(h("div", { class: "stage" }, svg));
    if (t.tap) box.append(out);
    const r = { el: box };
    if (t.target) {
      r.check = () => { const ok = !!at && at[0] === t.target[0] && at[1] === t.target[1]; box.classList.toggle("bad", !ok); return ok; };
      r.show = () => { at = t.target.slice(); draw(); };
    }
    return r;
  };

  // 100 grid: tap squares to shade them and see the fraction, decimal and percentage.
  TOOLS.grid100 = function (t) {
    const box = h("div", { class: "tool" });
    const svg = svgBox(320, 320), on = new Set();
    for (let i = 0; i < (t.start || 0); i++) on.add(i);
    const cells = [];
    for (let i = 0; i < 100; i++) {
      const col = Math.floor(i / 10), row = i % 10;
      const r = s("rect", { x: 10 + col * 30, y: 10 + row * 30, width: 30, height: 30, class: "g100", style: t.tap ? "cursor:pointer" : "" });
      if (t.tap) r.addEventListener("click", () => { on.has(i) ? on.delete(i) : on.add(i); paint(); });
      svg.append(r); cells.push(r);
    }
    svg.append(s("rect", { x: 10, y: 10, width: 300, height: 300, class: "g100-edge" }));
    const out = h("p", { class: "readout big" });
    function paint() {
      cells.forEach((r, i) => r.classList.toggle("on", on.has(i)));
      const n = on.size;
      out.innerHTML = t.tap ? rich("[" + n + "/100] = " + (n / 100).toString() + " = " + n + "%") : "";
    }
    const ctrl = t.tap ? h("div", { class: "ctrl" }, [h("button", { class: "btn", onclick: () => { on.clear(); for (let i = 0; i < 10; i++) on.add(i); paint(); } }, "10%"),
      h("button", { class: "btn", onclick: () => { on.clear(); for (let i = 0; i < 25; i++) on.add(i); paint(); } }, "25%"),
      h("button", { class: "btn", onclick: () => { on.clear(); for (let i = 0; i < 50; i++) on.add(i); paint(); } }, "50%"),
      h("button", { class: "btn", onclick: () => { on.clear(); paint(); } }, "Clear")]) : null;
    paint();
    box.append(h("div", { class: "stage g100-stage" }, svg), ctrl, out);
    return { el: box };
  };

  // Shared four-quadrant grid drawing for the whole-class games.
  function quadGrid(g, lo, hi, X, Y) {
    const fmtN = v => (v < 0 ? "−" + (-v) : String(v));
    for (let v = lo; v <= hi; v++) {
      g.append(s("line", { x1: X(v), y1: Y(lo), x2: X(v), y2: Y(hi), class: "pl-grid" }));
      g.append(s("line", { x1: X(lo), y1: Y(v), x2: X(hi), y2: Y(v), class: "pl-grid" }));
    }
    g.append(s("line", { x1: X(lo) - 8, y1: Y(0), x2: X(hi) + 12, y2: Y(0), class: "pl-axis" }));
    g.append(s("line", { x1: X(0), y1: Y(lo) + 8, x2: X(0), y2: Y(hi) - 12, class: "pl-axis" }));
    g.append(s("text", { x: X(hi) + 16, y: Y(0) + 6, class: "pl-name", text: "x" }));
    g.append(s("text", { x: X(0) - 5, y: Y(hi) - 16, class: "pl-name", text: "y" }));
    for (let v = lo; v <= hi; v++) {
      if (v !== 0) g.append(s("text", { x: X(v), y: Y(0) + 20, "text-anchor": "middle", class: "pl-num", text: fmtN(v) }));
      if (v !== 0) g.append(s("text", { x: X(0) - 8, y: Y(v) + 5, "text-anchor": "end", class: "pl-num", text: fmtN(v) }));
    }
    g.append(s("text", { x: X(0) - 8, y: Y(0) + 20, "text-anchor": "end", class: "pl-num", text: "0" }));
  }

  // Crater Hunt: two teams call coordinates to find hidden supply drops.
  TOOLS.hunt = function (t) {
    const box = h("div", { class: "tool hunt" });
    const lo = t.lo != null ? t.lo : -5, hi = t.hi != null ? t.hi : 5, n = t.drops || 6;
    const W = 480, pad = 40, c = (W - 2 * pad) / (hi - lo);
    const X = v => pad + (v - lo) * c, Y = v => pad + (hi - v) * c;
    const svg = svgBox(W, W, "plane"), g = s("g", {}); svg.append(g);
    const teams = t.teams || ["Team A", "Team B"];
    const fmtN = v => (v < 0 ? "−" + (-v) : String(v));
    let drops, shots, score, turn, msg;
    function newRound() {
      drops = new Set(); shots = new Map(); score = [0, 0]; turn = 0; msg = "Team A: call a coordinate.";
      msg = teams[0] + ": call a coordinate.";
      while (drops.size < n) {
        const x = lo + Math.floor(Math.random() * (hi - lo + 1)), y = lo + Math.floor(Math.random() * (hi - lo + 1));
        if (x === 0 || y === 0) continue; // keep drops inside the quadrants
        drops.add(x + "," + y);
      }
      draw();
    }
    function fire(x, y) {
      if (x < lo || x > hi || y < lo || y > hi) { msg = "That point is off the map."; draw(); return; }
      const k = x + "," + y;
      if (shots.has(k)) { msg = "(" + fmtN(x) + ", " + fmtN(y) + ") has already been searched. Call again."; draw(); return; }
      const hit = drops.has(k);
      shots.set(k, { hit, team: turn });
      if (hit) score[turn]++;
      msg = teams[turn] + " called (" + fmtN(x) + ", " + fmtN(y) + "): " + (hit ? "SUPPLY DROP FOUND! +1" : "nothing there.");
      const found = [...shots.values()].filter(v => v.hit).length;
      if (found === drops.size) msg += "  All drops found! " + (score[0] === score[1] ? "It's a draw." : teams[score[0] > score[1] ? 0 : 1] + " wins.");
      else { turn = 1 - turn; msg += "  " + teams[turn] + "'s turn."; }
      draw();
    }
    const out = h("p", { class: "readout big hunt-msg" });
    const sb = h("div", { class: "hunt-score" });
    function draw() {
      g.innerHTML = "";
      quadGrid(g, lo, hi, X, Y);
      shots.forEach((v, k) => {
        const [x, y] = k.split(",").map(Number);
        if (v.hit) {
          g.append(s("circle", { cx: X(x), cy: Y(y), r: 13, class: "hunt-hit" }));
          g.append(s("text", { x: X(x), y: Y(y) + 5, "text-anchor": "middle", class: "hunt-hit-t", text: v.team === 0 ? "A" : "B" }));
        } else {
          g.append(s("path", { d: "M" + (X(x) - 7) + " " + (Y(y) - 7) + " l14 14 m0 -14 l-14 14", class: "hunt-miss" }));
        }
      });
      out.textContent = msg;
      sb.innerHTML = "";
      teams.forEach((tm, i) => sb.append(h("div", { class: "hunt-team" + (i === turn ? " on" : "") }, [h("span", {}, tm), h("b", {}, String(score[i]))])));
      sb.append(h("div", { class: "hunt-left" }, "Drops left: " + (drops.size - [...shots.values()].filter(v => v.hit).length)));
    }
    svg.addEventListener("click", e => {
      const p = svgPoint(svg, e);
      fire(Math.round((p.x - pad) / c) + lo, hi - Math.round((p.y - pad) / c));
    });
    const xi = h("input", { class: "inp", type: "text", placeholder: "x", style: "width:4.5em" });
    const yi = h("input", { class: "inp", type: "text", placeholder: "y", style: "width:4.5em" });
    const num = v => parseInt(String(v).replace("−", "-").trim(), 10);
    const go = () => { const x = num(xi.value), y = num(yi.value); if (isNaN(x) || isNaN(y)) return; fire(x, y); xi.value = ""; yi.value = ""; xi.focus(); };
    [xi, yi].forEach(el => el.addEventListener("keydown", e => { if (e.key === "Enter") go(); }));
    const ctrl = h("div", { class: "ctrl" }, [h("span", { class: "sub" }, "Type the call:"), h("span", {}, "("), xi, h("span", {}, ","), yi, h("span", {}, ")"),
      h("button", { class: "btn primary", onclick: go }, "Search"), h("button", { class: "btn", onclick: () => { turn = 1 - turn; msg = teams[turn] + "'s turn."; draw(); } }, "Skip turn"),
      h("button", { class: "btn", onclick: () => { shots.forEach(() => {}); drops.forEach(k => { if (!shots.has(k)) shots.set(k, { hit: true, team: 2 }); }); msg = "Drops revealed."; draw(); } }, "Reveal"),
      h("button", { class: "btn", onclick: newRound }, "New round")]);
    newRound();
    box.append(sb, h("div", { class: "stage" }, svg), ctrl, out);
    return { el: box };
  };

  // Mystery Shape: reveal coordinates one at a time, students plot on whiteboards, then reveal the picture.
  TOOLS.mystery = function (t) {
    const box = h("div", { class: "tool" });
    const lo = t.lo != null ? t.lo : -6, hi = t.hi != null ? t.hi : 6, pts = t.points;
    const W = 460, pad = 40, c = (W - 2 * pad) / (hi - lo);
    const X = v => pad + (v - lo) * c, Y = v => pad + (hi - v) * c;
    const svg = svgBox(W, W, "plane"), g = s("g", {}); svg.append(g);
    const fmtN = v => (v < 0 ? "−" + (-v) : String(v));
    const call = h("div", { class: "myst-call" });
    let k = 0, shown = false;
    function draw() {
      g.innerHTML = "";
      quadGrid(g, lo, hi, X, Y);
      if (shown) {
        g.append(s("polygon", { points: pts.map(p => X(p[0]) + "," + Y(p[1])).join(" "), class: "myst-shape" }));
        pts.forEach((p, i) => { g.append(s("circle", { cx: X(p[0]), cy: Y(p[1]), r: 6, class: "pl-pt" })); g.append(s("text", { x: X(p[0]) + 8, y: Y(p[1]) - 8, class: "pl-lab", text: String.fromCharCode(65 + i) })); });
      }
      call.innerHTML = "";
      pts.slice(0, k).forEach((p, i) => call.append(h("span", { class: "myst-pt" + (i === k - 1 ? " new" : "") }, String.fromCharCode(65 + i) + " (" + fmtN(p[0]) + ", " + fmtN(p[1]) + ")")));
      if (!k) call.append(h("span", { class: "sub" }, "Press Next point. Plot each point on your whiteboard and join them in order."));
    }
    const ctrl = h("div", { class: "ctrl" }, [
      h("button", { class: "btn primary", onclick: () => { if (k < pts.length) k++; draw(); } }, "Next point"),
      h("button", { class: "btn", onclick: () => { shown = true; draw(); } }, "Reveal the shape"),
      h("button", { class: "btn", onclick: () => { k = 0; shown = false; draw(); } }, "Start again")]);
    draw();
    box.append(call, ctrl, h("div", { class: "stage" }, svg));
    if (t.name) box.append(h("p", { class: "sub" }, ""));
    return { el: box };
  };

  // A still picture.
  TOOLS.figure = function (t) { return { el: h("div", { class: "tool" }, h("div", { class: "stage" }, figure(t))) }; };

  // ------------------------------------------------------------ state
  const KEY = "mathslessons-done";
  const done = new Set(JSON.parse(sessionStorage.getItem(KEY) || "[]"));
  const save = () => sessionStorage.setItem(KEY, JSON.stringify([...done]));
  const st = { u: 0, l: 0, part: "ido" };
  let justDone = null;
  function parseHash() {
    const m = location.hash.match(/^#(\w+)-l(\d+)-(ido|wedo)(?:-s(\d+))?$/);
    if (!m) return null;
    const ui = UNITS.findIndex(u => u.id === m[1]);
    if (ui < 0) return null;
    return { u: ui, l: Math.min(+m[2] - 1, UNITS[ui].lessons.length - 1), part: m[3], s: m[4] ? +m[4] - 1 : null };
  }
  function setHash(si) { history.replaceState(null, "", "#" + UNITS[st.u].id + "-l" + (st.l + 1) + "-" + st.part + (si != null ? "-s" + (si + 1) : "")); }
  const unit = () => UNITS[st.u], lesson = () => unit().lessons[st.l], steps = () => lesson()[st.part] || [];
  const stepKey = i => unit().id + "-l" + (st.l + 1) + "-" + st.part + "-" + i;

  // ------------------------------------------------------------ rendering
  const HINTS = { Watch: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', Drag: '<path d="M12 2v20M2 12h20M12 2l-3 3M12 2l3 3M12 22l-3-3M12 22l3-3M2 12l3-3M2 12l3 3M22 12l-3-3M22 12l-3 3"/>', Tap: '<path d="M9 11V5a2 2 0 0 1 4 0v6M13 11V9a2 2 0 0 1 4 0v4c0 4-2 8-6 8s-6-3-6-6v-2a2 2 0 0 1 4 0"/>', Type: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>', Discuss: '<path d="M21 12a8 8 0 0 1-11.5 7.2L3 21l1.8-6.5A8 8 0 1 1 21 12z"/>' };
  const ROUTE = { dome: "● Dome route", surface: "■ Surface route", orbit: "◆ Orbit route", all: "All routes" };
  function tile(step, i, big) {
    const isWe = st.part === "wedo";
    const t = h("article", { class: "tile " + (isWe ? "t-wedo" : "t-ido"), tabindex: big ? null : 0 });
    if (!big && done.has(stepKey(i))) t.classList.add("done");
    t.append(h("div", { class: "tile-head" }, [h("span", { class: "num" }, String(i + 1)), h("span", { class: "chip" }, isWe ? "We do" : "I do"), step.route ? h("span", { class: "route r-" + step.route }, ROUTE[step.route]) : null,
      h("span", { class: "hint", html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' + (HINTS[step.hint] || HINTS.Watch) + "</svg>" + (step.hint || "Watch") })]));
    const q = h("div", { class: "q" });
    q.append(h("h3", {}, step.title));
    if (step.say) q.append(h("p", { class: "prompt", html: rich(step.say) }));
    t.append(q);
    const parts = [].concat(step.tool || []).map(tl => TOOLS[tl.kind](tl));
    const act = h("div", { class: big ? "act" : "" });
    parts.forEach(p => act.append(p.el));
    if (parts.length) q.append(act);
    const checks = parts.filter(p => p.check);
    let fb = null;
    if (big && checks.length) {
      fb = h("p", { class: "feedback" });
      q.append(h("div", { class: "checkrow" }, [h("button", { class: "btn primary", onclick: () => {
        const ok = checks.map(p => p.check()).every(Boolean);
        fb.className = "feedback " + (ok ? "ok" : "no");
        fb.textContent = ok ? "Correct! Well done." : "Not yet. Look at the red parts and try again.";
        if (ok) markDone(i);
      } }, "Check"), fb]));
    }
    if (step.answer) q.append(h("div", { class: "ans" }, [h("span", { class: "lbl" }, isWe ? "Answer" : "Teacher note"), h("p", { html: rich(step.answer) })]));
    if (!big && done.has(stepKey(i))) t.append(h("span", { class: "done-badge", html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12l5 5L20 7"/></svg>Done' }));
    t._parts = parts;
    return t;
  }
  function markDone(i) { if (st.part !== "wedo") return; const k = stepKey(i); if (!done.has(k)) { done.add(k); save(); justDone = k; } }
  function confetti(t) {
    const c = h("div", { class: "confetti" });
    const cols = ["#B7A8FF", "#FFC9DE", "#9EE0C9", "#FFD3B5", "#A9CFF5", "#FFE89A"];
    for (let k = 0; k < 36; k++) { const a = Math.random() * Math.PI * 2, r = 80 + Math.random() * 160; c.append(h("i", { style: "--x:" + Math.cos(a) * r + "px;--y:" + Math.sin(a) * r + "px;--r:" + (Math.random() * 720 - 360) + "deg;--d:" + Math.random() * 0.2 + "s;background:" + cols[k % cols.length] })); }
    t.append(c); t.classList.add("pop"); setTimeout(() => c.remove(), 1800);
  }

  function renderNav() {
    const un = $("#units"); un.innerHTML = "";
    UNITS.forEach((u, i) => un.append(h("button", { "aria-pressed": i === st.u ? "true" : "false", onclick: () => { st.u = i; st.l = 0; render(); } }, u.label)));
    const ls = $("#lessons"); ls.innerHTML = "";
    unit().lessons.forEach((l, i) => ls.append(h("button", { "aria-pressed": i === st.l ? "true" : "false", title: l.title, onclick: () => { st.l = i; render(); } }, String(i + 1))));
    const ps = $("#parts"); ps.innerHTML = "";
    [["ido", "I do"], ["wedo", "We do"]].forEach(([k, lab]) => ps.append(h("button", { "aria-pressed": st.part === k ? "true" : "false", onclick: () => { st.part = k; render(); } }, lab)));
  }
  function render() {
    renderNav();
    const u = unit(), L = lesson();
    $("#eyebrow").textContent = u.eyebrow + " · Lesson " + (st.l + 1) + " · " + (st.part === "ido" ? "I do – explicit teaching" : "We do – guided practice");
    $("#title").textContent = L.title;
    const li = $("#liBox"); li.innerHTML = "";
    li.append(h("div", {}, [h("span", { class: "lbl" }, "Learning intention"), h("p", {}, u.li)]), h("div", {}, [h("span", { class: "lbl" }, "Success criteria"), h("ul", {}, L.sc.map(x => h("li", {}, x)))]));
    const b = $("#board"); b.innerHTML = "";
    const list = steps();
    b.className = "board n" + list.length;
    list.forEach((stp, i) => {
      const t = tile(stp, i, false);
      t.addEventListener("click", () => openSpot(i));
      t.addEventListener("keydown", e => { if (e.key === "Enter") openSpot(i); });
      b.append(t);
      if (justDone === stepKey(i)) { confetti(t); }
    });
    justDone = null;
    $("#source").textContent = u.source || "";
    setHash();
  }

  // ------------------------------------------------------------ spotlight
  let si = 0, spotTile = null;
  function openSpot(i) {
    si = i;
    $("#spot").hidden = false; document.body.style.overflow = "hidden";
    $("#spotTimer").append($("#timer"));
    drawSpot();
  }
  function drawSpot() {
    const list = steps();
    $("#sCount").textContent = (st.part === "ido" ? "I do" : "We do") + " · step " + (si + 1) + " of " + list.length;
    $("#sPrev").disabled = si === 0; $("#sNext").disabled = si === list.length - 1;
    const body = $("#spotBody"); body.innerHTML = "";
    spotTile = tile(list[si], si, true);
    body.append(spotTile);
    $("#sAns").setAttribute("aria-pressed", "false"); $("#sAns").textContent = "Show answer";
    setHash(si); clearInk();
  }
  function closeSpot() {
    $("#spot").hidden = true; document.body.style.overflow = "";
    $(".bar .tools").prepend($("#timer"));
    setDraw(false); render();
  }
  $("#sPrev").onclick = () => { if (si > 0) { si--; drawSpot(); } };
  $("#sNext").onclick = () => { if (si < steps().length - 1) { si++; drawSpot(); } };
  $("#sClose").onclick = closeSpot;
  $("#sAns").onclick = () => {
    const on = $("#sAns").getAttribute("aria-pressed") !== "true";
    $("#sAns").setAttribute("aria-pressed", on ? "true" : "false"); $("#sAns").textContent = on ? "Hide answer" : "Show answer";
    const a = spotTile.querySelector(".ans"); if (a) a.classList.toggle("show", on);
    if (on) { spotTile._parts.forEach(p => p.show && p.show()); markDone(si); }
  };

  // ------------------------------------------------------------ top bar tools
  $("#bAns").onclick = () => { const on = document.body.classList.toggle("answers"); $("#bAns").setAttribute("aria-pressed", on ? "true" : "false"); };
  $("#bLI").onclick = () => { const box = $("#liBox"); box.hidden = !box.hidden; $("#bLI").setAttribute("aria-pressed", box.hidden ? "false" : "true"); };
  $("#bFull").onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); };

  // timer
  let tLen = 600, tLeft = 600, tRun = null;
  const playIcon = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7z"/></svg>', pauseIcon = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
  function tShow() { const m = Math.floor(tLeft / 60), sec = String(tLeft % 60).padStart(2, "0"); $("#tRead").textContent = m + ":" + sec; $("#timer").classList.toggle("warn", tLeft <= 30 && tLeft > 0); $("#timer").classList.toggle("done", tLeft === 0); $("#tGo").innerHTML = tRun ? pauseIcon : playIcon; }
  $("#tGo").onclick = () => { if (tRun) { clearInterval(tRun); tRun = null; } else { if (tLeft === 0) tLeft = tLen; tRun = setInterval(() => { tLeft = Math.max(0, tLeft - 1); if (!tLeft) { clearInterval(tRun); tRun = null; } tShow(); }, 1000); } tShow(); };
  document.querySelectorAll(".timer .mins").forEach(b => b.onclick = () => { document.querySelectorAll(".timer .mins").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false")); tLen = tLeft = +b.dataset.m * 60; clearInterval(tRun); tRun = null; tShow(); });
  tShow();

  // drawing
  const cv = $("#ink"), ctx = cv.getContext("2d");
  let strokes = [], ink = "#E5484D", size = 6, drawing = false;
  function sizeInk() { const m = $("#spotMain"); cv.width = m.scrollWidth; cv.height = m.scrollHeight; cv.style.width = m.scrollWidth + "px"; cv.style.height = m.scrollHeight + "px"; redraw(); }
  function redraw() { ctx.clearRect(0, 0, cv.width, cv.height); strokes.forEach(sk => { ctx.globalAlpha = sk.hl ? .35 : 1; ctx.strokeStyle = sk.c; ctx.lineWidth = sk.w; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); sk.p.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }); ctx.globalAlpha = 1; }
  function clearInk() { strokes = []; setTimeout(sizeInk, 50); }
  function setDraw(on) { drawing = on; $("#spot").classList.toggle("drawing", on); $("#sDraw").setAttribute("aria-pressed", on ? "true" : "false"); $("#inkBar").hidden = !on; if (on) sizeInk(); }
  $("#sDraw").onclick = () => setDraw(!drawing);
  document.querySelectorAll(".ink-c").forEach(b => b.onclick = () => { ink = b.dataset.ink; document.querySelectorAll(".ink-c").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false")); });
  document.querySelectorAll(".ink-s").forEach(b => b.onclick = () => { size = +b.dataset.size; document.querySelectorAll(".ink-s").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false")); });
  $("[data-inkundo]").onclick = () => { strokes.pop(); redraw(); };
  $("[data-inkclear]").onclick = () => { strokes = []; redraw(); };
  cv.addEventListener("pointerdown", e => {
    if (!drawing) return; cv.setPointerCapture(e.pointerId);
    const r = cv.getBoundingClientRect(), hl = ink === "hl";
    const sk = { c: hl ? "#FFD93D" : ink, w: hl ? size * 3 : size, hl, p: [[e.clientX - r.left, e.clientY - r.top]] }; strokes.push(sk);
    const mv = ev => { sk.p.push([ev.clientX - r.left, ev.clientY - r.top]); redraw(); };
    const up = () => { cv.removeEventListener("pointermove", mv); cv.removeEventListener("pointerup", up); };
    cv.addEventListener("pointermove", mv); cv.addEventListener("pointerup", up);
  });
  window.addEventListener("resize", () => { if (!$("#spot").hidden) sizeInk(); });

  // keys
  document.addEventListener("keydown", e => {
    if (e.target.matches("input, textarea")) return;
    const open = !$("#spot").hidden;
    if (e.key === "a" || e.key === "A") { if (open) $("#sAns").click(); else $("#bAns").click(); }
    else if (open && e.key === "ArrowRight") $("#sNext").click();
    else if (open && e.key === "ArrowLeft") $("#sPrev").click();
    else if (open && e.key === "Escape") closeSpot();
    else if (open && (e.key === "d" || e.key === "D")) setDraw(!drawing);
  });

  // ------------------------------------------------------------ start
  if (!UNITS.length) { $("#board").append(h("div", { class: "empty" }, [h("h3", {}, "No units loaded yet")])); return; }
  const hs = parseHash();
  if (hs) { st.u = hs.u; st.l = hs.l; st.part = hs.part; }
  render();
  if (hs && hs.s != null && hs.s < steps().length) openSpot(hs.s);
  window.MathsLessons = { TOOLS, state: st, open: openSpot, render };
})();
