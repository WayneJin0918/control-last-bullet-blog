/* Interactive 1920x1080 Blue SVG Posters (High-Legibility Swiss Editorial Edition)
   Large display typography tuned for crisp readability at 760px column width (~0.4x SVG scale). */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var INK = '#131215';
  var INK2 = '#3C4043';
  var DIM = '#5F6368';
  var GRID = '#E8EAED';
  var GHOST = '#DADCE0';
  var SURFACE = '#FAFBFD';
  var BLUE = '#1A73E8';
  var BLUE_DARK = '#0B57D0';
  var BLUE_LIGHT = '#8AB4F8';
  var BLUE_TINT = '#E8F0FE';
  var RED = '#D93025';
  var RED_SOFT = '#FCE8E6';
  var AMBER = '#B45F14';
  var AMBER_SOFT = '#FEF5E7';
  var SANS = '"Hanken Grotesk", "Instrument Sans", "Inter", sans-serif';
  var MONO = '"JetBrains Mono", ui-monospace, monospace';

  function el(tag, attrs, parent) {
    var node = document.createElementNS(NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'text') node.textContent = attrs[k];
        else node.setAttribute(k, String(attrs[k]));
      });
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function mono(attrs, parent) {
    var a = Object.assign({ 'font-family': MONO, fill: DIM, 'font-weight': 500 }, attrs);
    return el('text', a, parent);
  }

  function makeTip(fig) {
    var tip = document.createElement('div');
    tip.className = 'nt-tip';
    fig.appendChild(tip);
    return {
      show: function (ev, html) {
        tip.innerHTML = html;
        tip.classList.add('on');
        var fr = fig.getBoundingClientRect();
        var x = ev.clientX - fr.left + 14;
        var y = ev.clientY - fr.top - 12;
        if (x + 310 > fr.width) x = Math.max(8, ev.clientX - fr.left - 310);
        if (y < 8) y = ev.clientY - fr.top + 18;
        tip.style.left = x + 'px';
        tip.style.top = y + 'px';
      },
      hide: function () { tip.classList.remove('on'); }
    };
  }

  function bindHover(node, tip, html) {
    node.style.cursor = 'pointer';
    node.addEventListener('mousemove', function (ev) { tip.show(ev, html); });
    node.addEventListener('mouseleave', function () { tip.hide(); });
  }

  /* ======================================================================
     POSTER 1: Bold 3-Column Supervision Asymmetry Diagram (Big, Crisp Type!)
     ====================================================================== */
  function buildSupervisionPoster() {
    var fig = document.getElementById('fig-supervision');
    var svg = document.getElementById('svg-supervision');
    if (!fig || !svg) return;
    var tip = makeTip(fig);

    var defs = el('defs', {}, svg);
    var mkB = el('marker', { id: 'arrSupB', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: BLUE }, mkB);

    // Big bold header
    el('text', {
      x: 84, y: 100, 'font-family': SANS, 'font-size': 52, 'font-weight': 700, fill: INK,
      text: 'Why visual losses drown out control'
    }, svg);
    el('text', {
      x: 84, y: 156, 'font-family': SANS, 'font-size': 30, fill: DIM,
      text: 'Gradient budget under implicit pixel objectives vs. decoupled code execution'
    }, svg);
    el('line', { x1: 84, y1: 192, x2: 1836, y2: 192, stroke: GHOST, 'stroke-width': 2 }, svg);

    // Three clean spacious vertical cards (width=548 each, gap=46)
    var cw = 548, gap = 46, yTop = 232, ch = 786;

    // --- COLUMN 1: IMPLICIT VISUAL LOSS ---
    (function () {
      var x = 84, g = el('g', {}, svg);
      el('rect', { x: x, y: yTop, width: cw, height: ch, rx: 14, fill: SURFACE, stroke: GHOST, 'stroke-width': 2.2 }, g);
      mono({ x: x + 36, y: yTop + 56, 'font-size': 25, 'font-weight': 600, fill: RED, text: '01 · VISUAL LOSS ONLY' }, g);
      el('text', { x: x + 36, y: yTop + 106, 'font-family': SANS, 'font-size': 34, 'font-weight': 700, fill: INK, text: 'Implicit Control' }, g);

      // Visual stack bar (tall grey redundancy + tiny red control sliver)
      var bx = x + 36, bw = cw - 72, by = yTop + 146, bh = 468;
      var visH = 400, ctrlH = bh - visH - 12;
      el('rect', { x: bx, y: by, width: bw, height: visH, rx: 10, fill: '#E8EAED', stroke: '#BDC1C6', 'stroke-width': 2 }, g);
      el('text', { x: bx + bw / 2, y: by + 178, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 34, 'font-weight': 700, fill: INK2, text: 'Visual Redundancy' }, g);
      mono({ x: bx + bw / 2, y: by + 226, 'text-anchor': 'middle', 'font-size': 24, fill: DIM, text: 'backgrounds · lighting · texture' }, g);

      el('rect', { x: bx, y: by + visH + 12, width: bw, height: ctrlH, rx: 10, fill: RED_SOFT, stroke: RED, 'stroke-width': 2.8 }, g);
      mono({ x: bx + bw / 2, y: by + visH + 12 + 37, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 700, fill: RED, text: 'WEAK CONTROL SIGNAL' }, g);

      // Verdict pill at bottom
      el('rect', { x: bx, y: yTop + ch - 118, width: bw, height: 76, rx: 10, fill: RED_SOFT }, g);
      el('text', { x: bx + bw / 2, y: yTop + ch - 70, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 28, 'font-weight': 600, fill: RED, text: 'Drowned by pixel gradient' }, g);

      bindHover(g, tip, '<b>01 · Standard Conditioned Video</b><div class="nt-sub">A single visual velocity/reconstruction loss allocates almost all capacity to high-entropy pixel variance, starving low-dimensional action channels.</div>');
    })();

    // --- COLUMN 2: AUXILIARY CONTROL PATCH ---
    (function () {
      var x = 84 + cw + gap, g = el('g', {}, svg);
      el('rect', { x: x, y: yTop, width: cw, height: ch, rx: 14, fill: SURFACE, stroke: GHOST, 'stroke-width': 2.2 }, g);
      mono({ x: x + 36, y: yTop + 56, 'font-size': 25, 'font-weight': 600, fill: AMBER, text: '02 · + EXTRA CONTROL LOSS' }, g);
      el('text', { x: x + 36, y: yTop + 106, 'font-family': SANS, 'font-size': 34, 'font-weight': 700, fill: INK, text: 'Patched Objective' }, g);

      var bx = x + 36, bw = cw - 72, by = yTop + 146, bh = 468;
      var visH = 318, ctrlH = bh - visH - 12;
      el('rect', { x: bx, y: by, width: bw, height: visH, rx: 10, fill: '#E8EAED', stroke: '#BDC1C6', 'stroke-width': 2 }, g);
      el('text', { x: bx + bw / 2, y: by + 148, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 34, 'font-weight': 700, fill: INK2, text: 'Visual Redundancy' }, g);
      mono({ x: bx + bw / 2, y: by + 194, 'text-anchor': 'middle', 'font-size': 24, fill: DIM, text: 'still dominates backbone prior' }, g);

      el('rect', { x: bx, y: by + visH + 12, width: bw, height: ctrlH, rx: 10, fill: AMBER_SOFT, stroke: AMBER, 'stroke-width': 2.8 }, g);
      el('text', { x: bx + bw / 2, y: by + visH + 12 + 64, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 30, 'font-weight': 700, fill: AMBER, text: 'Auxiliary Control' }, g);
      mono({ x: bx + bw / 2, y: by + visH + 12 + 104, 'text-anchor': 'middle', 'font-size': 22, fill: AMBER, text: 'spatial maps · region weights' }, g);

      el('rect', { x: bx, y: yTop + ch - 118, width: bw, height: 76, rx: 10, fill: AMBER_SOFT }, g);
      el('text', { x: bx + bw / 2, y: yTop + ch - 70, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 28, 'font-weight': 600, fill: AMBER, text: 'Helps, yet decays on distill' }, g);

      bindHover(g, tip, '<b>02 · Auxiliary Supervision (Patch)</b><div class="nt-sub">Spatial projections and region-weighted losses improve alignment, but still fight the probabilistic video prior and fade quickly under few-step distillation.</div>');
    })();

    // --- COLUMN 3: CODE VIDEO / CODE WORLD MODEL ---
    (function () {
      var x = 84 + 2 * (cw + gap), g = el('g', {}, svg);
      el('rect', { x: x, y: yTop, width: cw, height: ch, rx: 14, fill: BLUE_TINT, stroke: BLUE, 'stroke-width': 3 }, g);
      mono({ x: x + 36, y: yTop + 56, 'font-size': 25, 'font-weight': 600, fill: BLUE_DARK, text: '03 · CODE VIDEO / CODE WM' }, g);
      el('text', { x: x + 36, y: yTop + 106, 'font-family': SANS, 'font-size': 34, 'font-weight': 700, fill: INK, text: 'Decoupled Root Fix' }, g);

      var bx = x + 36, bw = cw - 72, by = yTop + 146;
      // Top decoupled block: Code + Physics (Blue)
      el('rect', { x: bx, y: by, width: bw, height: 224, rx: 10, fill: BLUE, stroke: BLUE_DARK, 'stroke-width': 2.6 }, g);
      mono({ x: bx + bw / 2, y: by + 56, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 600, fill: '#D3E3FD', text: 'AUTHORITATIVE ENGINE' }, g);
      el('text', { x: bx + bw / 2, y: by + 114, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 36, 'font-weight': 700, fill: '#FFFFFF', text: 'Code + Physics' }, g);
      mono({ x: bx + bw / 2, y: by + 164, 'text-anchor': 'middle', 'font-size': 23, fill: '#E8F0FE', text: 'exact control · memory · asserts' }, g);

      // Crisp downward connector
      el('line', { x1: bx + bw / 2, y1: by + 224, x2: bx + bw / 2, y2: by + 276, stroke: BLUE, 'stroke-width': 3.5, 'marker-end': 'url(#arrSupB)' }, g);

      // Bottom decoupled block: Downstream Renderer (White + Blue border)
      el('rect', { x: bx, y: by + 286, width: bw, height: 182, rx: 10, fill: '#FFFFFF', stroke: BLUE, 'stroke-width': 2.6 }, g);
      mono({ x: bx + bw / 2, y: by + 334, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 600, fill: DIM, text: 'STRICTLY DOWNSTREAM' }, g);
      el('text', { x: bx + bw / 2, y: by + 388, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 34, 'font-weight': 700, fill: INK, text: 'Visual Renderer' }, g);
      mono({ x: bx + bw / 2, y: by + 432, 'text-anchor': 'middle', 'font-size': 22, fill: BLUE_DARK, text: 'sim-to-real gap shrinking ↓' }, g);

      // Verdict pill at bottom
      el('rect', { x: bx, y: yTop + ch - 118, width: bw, height: 76, rx: 10, fill: '#FFFFFF', stroke: BLUE_LIGHT, 'stroke-width': 2 }, g);
      el('text', { x: bx + bw / 2, y: yTop + ch - 70, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 28, 'font-weight': 700, fill: BLUE_DARK, text: 'Deterministic · Verifiable' }, g);

      bindHover(g, tip, '<b>03 · Code Video &amp; Code World Model</b><div class="nt-sub">Control never competes with pixel gradients. Executable state and physics guarantee obedience; rendering improves independently downstream.</div>');
    })();
  }

  /* ======================================================================
     POSTER 2: Empirical Boundary (Enlarged High-Legibility Fonts!)
     ====================================================================== */
  function buildEmpiricalBrief() {
    var fig = document.getElementById('fig-empirical');
    var svg = document.getElementById('svg-empirical');
    if (!fig || !svg) return;
    var tip = makeTip(fig);

    el('text', {
      x: 90, y: 100, 'font-family': SANS, 'font-size': 50, 'font-weight': 700, fill: INK,
      text: 'Where conditioned video caps out in practice'
    }, svg);
    el('text', {
      x: 90, y: 152, 'font-family': SANS, 'font-size': 27, fill: DIM,
      text: 'Distilled control collapses below gate (left); closed-loop SFT hits a dose ceiling (right)'
    }, svg);

    // ---- LEFT PANEL: Few-Step Distillation Action Response ----
    var L1 = 156, R1 = 876, T1 = 270, B1 = 895;
    mono({ x: L1, y: T1 - 32, 'font-size': 24, fill: RED, 'font-weight': 600, text: 'A · DISTILLED CONTROL (Δ dB)' }, svg);
    el('rect', { x: L1, y: T1, width: R1 - L1, height: B1 - T1, fill: 'none', stroke: GHOST, 'stroke-width': 1.8 }, svg);

    var y1Min = -0.15, y1Max = 0.60;
    var Y1 = function (v) { return B1 - ((v - y1Min) / (y1Max - y1Min)) * (B1 - T1); };
    [-0.1, 0.0, 0.2, 0.4, 0.5].forEach(function (v) {
      var y = Y1(v);
      el('line', {
        x1: L1, y1: y, x2: R1, y2: y,
        stroke: v === 0 ? INK : (v === 0.5 ? RED : GRID),
        'stroke-width': v === 0 ? 2.6 : (v === 0.5 ? 2.8 : 1.5),
        'stroke-dasharray': v === 0.5 ? '11 7' : ''
      }, svg);
      mono({ x: L1 - 18, y: y + 8, 'text-anchor': 'end', 'font-size': 24, fill: v === 0.5 ? RED : (v === 0 ? INK : DIM), text: (v > 0 ? '+' : '') + v.toFixed(1) }, svg);
    });
    mono({ x: R1 - 14, y: Y1(0.5) - 16, 'text-anchor': 'end', 'font-size': 23, 'font-weight': 700, fill: RED, text: 'GATE +0.50 dB' }, svg);

    var students = [
      { lbl: 'VSA 16s', val: 0.056, note: '16-step distilled student reaches only +0.056 dB—far below the +0.50 dB counterfactual control gate.' },
      { lbl: 'VSA 8s', val: 0.054, note: '8-step student maintains visual sharpness while action responsiveness decays to +0.054 dB.' },
      { lbl: 'Turbo 8s', val: 0.007, note: 'Adding fast acceleration adapters flattens counterfactual contrast nearly to zero (+0.007 dB).' },
      { lbl: 'Dense 8s', val: -0.070, note: 'Dense 8-step student drops below zero (-0.070 dB) on true-vs-stationary contrast.' }
    ];
    var s1 = (R1 - L1) / students.length;
    var y1z = Y1(0);
    students.forEach(function (s, i) {
      var cx = L1 + s1 * (i + 0.5);
      var top = s.val >= 0 ? Y1(s.val) : y1z;
      var h = Math.max(6, Math.abs(Y1(s.val) - y1z));
      var r = el('rect', { x: cx - 48, y: top, width: 96, height: h, fill: s.val >= 0 ? BLUE_TINT : RED_SOFT, stroke: s.val >= 0 ? BLUE : RED, 'stroke-width': 2.6 }, svg);
      mono({ x: cx, y: B1 + 48, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 600, fill: INK, text: s.lbl }, svg);
      mono({ x: cx, y: s.val >= 0 ? top - 16 : top + h + 30, 'text-anchor': 'middle', 'font-size': 23, 'font-weight': 700, fill: s.val >= 0 ? BLUE_DARK : RED, text: (s.val >= 0 ? '+' : '') + s.val.toFixed(3) }, svg);
      bindHover(r, tip, '<b>' + s.lbl + ' Student</b>True vs. Stationary Δ: ' + (s.val >= 0 ? '+' : '') + s.val.toFixed(3) + ' dB<div class="nt-sub">' + s.note + '</div>');
    });

    // ---- RIGHT PANEL: Closed-Loop SFT Dose Ceiling ----
    var L2 = 1046, R2 = 1830, T2 = 270, B2 = 895;
    mono({ x: L2, y: T2 - 32, 'font-size': 24, fill: BLUE_DARK, 'font-weight': 600, text: 'B · CLOSED-LOOP SFT (ELO Δ)' }, svg);
    el('rect', { x: L2, y: T2, width: R2 - L2, height: B2 - T2, fill: 'none', stroke: GHOST, 'stroke-width': 1.8 }, svg);

    el('rect', { x: R2 - 375, y: T2 - 50, width: 20, height: 20, fill: BLUE, stroke: INK, 'stroke-width': 1.8 }, svg);
    mono({ x: R2 - 346, y: T2 - 32, 'font-size': 21, fill: INK, text: 'CLEAN' }, svg);
    el('rect', { x: R2 - 220, y: T2 - 50, width: 20, height: 20, fill: BLUE_LIGHT, stroke: INK, 'stroke-width': 1.8 }, svg);
    mono({ x: R2 - 191, y: T2 - 32, 'font-size': 21, fill: INK, text: 'RANDOMIZED' }, svg);

    var y2Min = -160, y2Max = 260;
    var Y2 = function (v) { return B2 - ((v - y2Min) / (y2Max - y2Min)) * (B2 - T2); };
    [-100, 0, 100, 200].forEach(function (v) {
      var y = Y2(v);
      el('line', { x1: L2, y1: y, x2: R2, y2: y, stroke: v === 0 ? INK : GRID, 'stroke-width': v === 0 ? 2.6 : 1.5 }, svg);
      mono({ x: L2 - 18, y: y + 8, 'text-anchor': 'end', 'font-size': 24, fill: v === 0 ? INK : DIM, text: (v > 0 ? '+' : '') + v }, svg);
    });

    var doses = [
      { q: '20%', clean: 52, rand: 123, note: 'Low synthetic dose adds helpful visual diversity (+52 Clean, +123 Randomized).' },
      { q: '40%', clean: -26, rand: 195, note: 'Randomized keeps climbing (+195), but unverified views start eroding clean precision (-26).' },
      { q: '60%', clean: -101, rand: 223, note: 'Peak randomized generalization (+223), at steep cost to clean precision (-101).' },
      { q: '80%', clean: -128, rand: 195, note: 'Over-substitution degrades clean (-128) and reduces randomized gains (+195).' }
    ];
    var s2 = (R2 - L2) / doses.length;
    var y2z = Y2(0);
    doses.forEach(function (d, i) {
      var cx = L2 + s2 * (i + 0.5);
      mono({ x: cx, y: B2 + 48, 'text-anchor': 'middle', 'font-size': 25, 'font-weight': 700, fill: INK, text: d.q }, svg);

      var cTop = d.clean >= 0 ? Y2(d.clean) : y2z;
      var cH = Math.abs(Y2(d.clean) - y2z);
      var cBar = el('rect', { x: cx - 64, y: cTop, width: 58, height: cH, fill: d.clean >= 0 ? BLUE : RED_SOFT, stroke: d.clean >= 0 ? INK : RED, 'stroke-width': 2.4 }, svg);
      mono({ x: cx - 35, y: d.clean >= 0 ? cTop - 16 : cTop + cH + 30, 'text-anchor': 'middle', 'font-size': 23, 'font-weight': 700, fill: d.clean >= 0 ? BLUE_DARK : RED, text: (d.clean > 0 ? '+' : '') + d.clean }, svg);
      bindHover(cBar, tip, '<b>' + d.q + ' Synthetic Quota · Clean</b>Elo Δ: ' + (d.clean > 0 ? '+' : '') + d.clean + '<div class="nt-sub">' + d.note + '</div>');

      var rTop = Y2(d.rand);
      var rBar = el('rect', { x: cx + 6, y: rTop, width: 58, height: y2z - rTop, fill: BLUE_LIGHT, stroke: INK, 'stroke-width': 2.4 }, svg);
      mono({ x: cx + 35, y: rTop - 16, 'text-anchor': 'middle', 'font-size': 23, 'font-weight': 700, fill: INK, text: '+' + d.rand }, svg);
      bindHover(rBar, tip, '<b>' + d.q + ' Synthetic Quota · Randomized</b>Elo Δ: +' + d.rand + '<div class="nt-sub">' + d.note + '</div>');
    });
    mono({ x: (L1 + R1) / 2, y: B1 + 104, 'text-anchor': 'middle', 'font-size': 22, text: 'FEW-STEP DISTILLED GENERATORS' }, svg);
    mono({ x: (L2 + R2) / 2, y: B2 + 104, 'text-anchor': 'middle', 'font-size': 22, text: 'SYNTHETIC VIEW SUBSTITUTION QUOTA' }, svg);
  }

  /* ======================================================================
     POSTER 3: Three-Layer Hybrid Architecture (Enlarged Crisp Typography!)
     ====================================================================== */
  function buildArchPoster() {
    var fig = document.getElementById('fig-hybrid-arch');
    var svg = document.getElementById('svg-hybrid-arch');
    if (!fig || !svg) return;
    var tip = makeTip(fig);

    var defs = el('defs', {}, svg);
    var mk = el('marker', { id: 'arrBlue', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 8, markerHeight: 8, orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: BLUE }, mk);
    var mk2 = el('marker', { id: 'arrInk', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 8, markerHeight: 8, orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: INK }, mk2);

    el('text', {
      x: 84, y: 98, 'font-family': SANS, 'font-size': 50, 'font-weight': 700, fill: INK,
      text: 'Hybrid stack: code for control, rendering for pixels'
    }, svg);

    var layers = [
      {
        y: 162, fill: BLUE_TINT, stroke: BLUE, k: '01 · INSTRUCTION FOLLOWING',
        title: 'LLM / VLM Coding Agent',
        desc: 'Scene graphs · task rules · assertions',
        refs: 'WorldCoder · Code WM · PWM',
        tip: '<b>Layer 01 · Code Authoring</b>Solves Instruction Following.<div class="nt-sub">Natural-language instructions compile into inspectable programs, persistent off-screen state, and verifiable assertions rather than soft text conditioning.</div>'
      },
      {
        y: 392, fill: '#FFFFFF', stroke: INK, k: '02 · DETERMINISTIC CONTROL',
        title: 'Explicit State & Real-to-Sim Physics',
        desc: 'Rigid + deformable contact · zero drift',
        refs: 'Narcissus · WorldMirror',
        tip: '<b>Layer 02 · Explicit Physics & Real-to-Sim</b>Solves Control.<div class="nt-sub">Decouples fast rigid/soft contact physics from optics so commands execute deterministically and contact failures are physically diagnosable.</div>'
      },
      {
        y: 622, fill: '#F8F9FA', stroke: '#8AB4F8', k: '03 · VISUAL REALISM (GAP SHRINKING ↓)',
        title: 'Path Tracing, 3DGS & Video Renderers',
        desc: 'Optics & textures conditioned on exact 3D state',
        refs: 'Path Tracing · 3DGS · Video',
        tip: '<b>Layer 03 · Visual Skin</b>Captures Realism without Faking Physics.<div class="nt-sub">Today’s sim-to-real visual gap is closing rapidly every quarter via neural relighting, path tracing, and state-conditioned video renderers.</div>'
      }
    ];

    layers.forEach(function (L, i) {
      var g = el('g', {}, svg);
      el('rect', { x: 84, y: L.y, width: 1380, height: 170, rx: 12, fill: L.fill, stroke: L.stroke, 'stroke-width': 2.8 }, g);
      mono({ x: 126, y: L.y + 46, 'font-size': 23, 'font-weight': 700, fill: i === 2 ? DIM : BLUE_DARK, text: L.k }, g);
      el('text', { x: 126, y: L.y + 102, 'font-family': SANS, 'font-size': 38, 'font-weight': 700, fill: INK, text: L.title }, g);
      el('text', { x: 126, y: L.y + 144, 'font-family': SANS, 'font-size': 26, fill: DIM, text: L.desc }, g);
      mono({ x: 1424, y: L.y + 96, 'text-anchor': 'end', 'font-size': 23, fill: BLUE_DARK, 'font-weight': 600, text: L.refs }, g);
      bindHover(g, tip, L.tip);

      if (i < 2) {
        el('line', { x1: 774, y1: L.y + 170, x2: 774, y2: L.y + 220, stroke: INK, 'stroke-width': 3, 'marker-end': 'url(#arrInk)' }, svg);
      }
    });

    el('path', {
      d: 'M 1464,477 L 1665,477 L 1665,247 L 1480,247',
      fill: 'none', stroke: BLUE, 'stroke-width': 3.2, 'stroke-dasharray': '12 8', 'marker-end': 'url(#arrBlue)'
    }, svg);
    var fb = el('g', {}, svg);
    el('rect', { x: 1518, y: 310, width: 298, height: 108, rx: 10, fill: '#FFFFFF', stroke: BLUE, 'stroke-width': 2.4 }, fb);
    mono({ x: 1667, y: 356, 'text-anchor': 'middle', 'font-size': 23, 'font-weight': 700, fill: BLUE_DARK, text: 'REAL-FEEDBACK' }, fb);
    mono({ x: 1667, y: 392, 'text-anchor': 'middle', 'font-size': 23, fill: DIM, text: 'CALIBRATION' }, fb);
    bindHover(fb, tip, '<b>Closed-Loop Real-Feedback Calibration</b><div class="nt-sub">Hardware discrepancies patch code rules, friction parameters, and scene state directly—closing the sim-to-real evolution loop.</div>');
  }

  document.addEventListener('DOMContentLoaded', function () {
    buildSupervisionPoster();
    buildEmpiricalBrief();
    buildArchPoster();
  });
})();
