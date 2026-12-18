/* Interactive 1920x1080 Blue SVG Posters (after wenhaochai.com/blogs/swe-pretrain.html)
   Pure white background, crisp #131215 strokes, Signature Blue #1A73E8 ramp, hoverable .nt-tip tooltips. */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var INK = '#131215';
  var DIM = '#5F6368';
  var GRID = '#E8EAED';
  var GHOST = '#DADCE0';
  var BLUE = '#1A73E8';
  var BLUE_DARK = '#0B57D0';
  var BLUE_LIGHT = '#8AB4F8';
  var BLUE_TINT = '#E8F0FE';
  var RED = '#D93025';
  var RED_SOFT = '#FCE8E6';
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
      hide: function () {
        tip.classList.remove('on');
      }
    };
  }

  function bindHover(node, tip, html) {
    node.style.cursor = 'pointer';
    node.addEventListener('mousemove', function (ev) { tip.show(ev, html); });
    node.addEventListener('mouseleave', function () { tip.hide(); });
  }

  /* ======================================================================
     POSTER 1: Closed-Loop RoboTwin SFT Dose Curve (Real Paper Data)
     ====================================================================== */
  function buildSftPoster() {
    var fig = document.getElementById('fig-sft-dose');
    var svg = document.getElementById('svg-sft-dose');
    if (!fig || !svg) return;
    var tip = makeTip(fig);

    var L = 160, R = 1810, TOP = 260, BOT = 920;
    var yMin = -160, yMax = 260;
    var Y = function (v) { return BOT - ((v - yMin) / (yMax - yMin)) * (BOT - TOP); };

    // Title
    el('text', {
      x: L, y: 112, 'font-family': SANS, 'font-size': 44, 'font-weight': 600, fill: INK,
      text: 'Closed-loop SFT hits a dose-dependent ceiling'
    }, svg);

    // Legend
    var legY = 180;
    el('rect', { x: L, y: legY - 17, width: 22, height: 22, fill: BLUE, stroke: INK, 'stroke-width': 2 }, svg);
    mono({ x: L + 34, y: legY, 'font-size': 21, fill: INK, text: 'CLEAN ELO Δ (VS 0% H)' }, svg);

    el('rect', { x: L + 380, y: legY - 17, width: 22, height: 22, fill: BLUE_LIGHT, stroke: INK, 'stroke-width': 2 }, svg);
    mono({ x: L + 414, y: legY, 'font-size': 21, fill: INK, text: 'RANDOMIZED ELO Δ' }, svg);

    el('rect', { x: L + 710, y: legY - 17, width: 22, height: 22, fill: RED_SOFT, stroke: RED, 'stroke-width': 2 }, svg);
    mono({ x: L + 744, y: legY, 'font-size': 21, fill: RED, text: 'CLEAN DEGRADATION' }, svg);

    mono({ x: L, y: TOP - 28, 'font-size': 20, text: 'ELO DELTA VS SIMULATOR-ONLY BASELINE (0% SYNTHETIC HEAD VIEWS)' }, svg);

    // Gridlines
    [-150, -100, -50, 0, 50, 100, 150, 200, 250].forEach(function (v) {
      var y = Y(v);
      el('line', {
        x1: L, y1: y, x2: R, y2: y,
        stroke: v === 0 ? INK : GRID,
        'stroke-width': v === 0 ? 2.4 : 1.4
      }, svg);
      mono({
        x: L - 22, y: y + 7, 'text-anchor': 'end', 'font-size': 22,
        fill: v === 0 ? INK : DIM,
        text: (v > 0 ? '+' : '') + v
      }, svg);
    });
    el('rect', { x: L, y: TOP, width: R - L, height: BOT - TOP, fill: 'none', stroke: GHOST, 'stroke-width': 1.4 }, svg);

    var data = [
      { quota: '20% H', clean: 52, rand: 123, note: 'Sweet spot for clean precision (+52 Elo) while already lifting randomized robustness (+123 Elo).' },
      { quota: '40% H', clean: -26, rand: 195, note: 'Randomized generalization keeps climbing (+195), but unverified synthetic views begin eroding clean execution (-26).' },
      { quota: '60% H', clean: -101, rand: 223, note: 'Peak randomized robustness (+223 Elo), at the cost of a steep drop in clean execution (-101).' },
      { quota: '80% H', clean: -128, rand: 195, note: 'Over-substitution hurts both regimes: clean drops to -128 and randomized gains recede (+195).' }
    ];

    var slot = (R - L) / data.length;
    var barW = 112, gap = 26;
    var y0 = Y(0);

    data.forEach(function (d, i) {
      var cx = L + slot * (i + 0.5);
      var xC = cx - barW - gap / 2;
      var xR = cx + gap / 2;

      mono({ x: cx, y: BOT + 52, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 600, fill: INK, text: d.quota }, svg);

      // Clean bar
      var cTop = d.clean >= 0 ? Y(d.clean) : y0;
      var cH = Math.abs(Y(d.clean) - y0);
      var cBar = el('rect', {
        x: xC, y: cTop, width: barW, height: cH,
        fill: d.clean >= 0 ? BLUE : RED_SOFT,
        stroke: d.clean >= 0 ? INK : RED,
        'stroke-width': 2.2
      }, svg);
      mono({
        x: xC + barW / 2,
        y: d.clean >= 0 ? cTop - 16 : cTop + cH + 30,
        'text-anchor': 'middle', 'font-size': 23, 'font-weight': 600,
        fill: d.clean >= 0 ? BLUE_DARK : RED,
        text: (d.clean > 0 ? '+' : '') + d.clean
      }, svg);
      bindHover(cBar, tip, '<b>' + d.quota + ' · Clean Evaluation</b>Elo Δ: ' + (d.clean > 0 ? '+' : '') + d.clean + '<div class="nt-sub">' + d.note + '</div>');

      // Randomized bar
      var rTop = Y(d.rand);
      var rH = y0 - rTop;
      var rBar = el('rect', {
        x: xR, y: rTop, width: barW, height: rH,
        fill: BLUE_LIGHT, stroke: INK, 'stroke-width': 2.2
      }, svg);
      mono({
        x: xR + barW / 2, y: rTop - 16, 'text-anchor': 'middle', 'font-size': 23, 'font-weight': 600,
        fill: INK, text: '+' + d.rand
      }, svg);
      bindHover(rBar, tip, '<b>' + d.quota + ' · Randomized Evaluation</b>Elo Δ: +' + d.rand + '<div class="nt-sub">' + d.note + '</div>');
    });
  }

  /* ======================================================================
     POSTER 2: Dual Panel — Pretraining Diversity Scales vs. Distilled Control Decays
     ====================================================================== */
  function buildDualPoster() {
    var fig = document.getElementById('fig-scale-control');
    var svg = document.getElementById('svg-scale-control');
    if (!fig || !svg) return;
    var tip = makeTip(fig);

    el('text', {
      x: 110, y: 108, 'font-family': SANS, 'font-size': 44, 'font-weight': 600, fill: INK,
      text: 'Pretraining diversity scales — distilled control decays'
    }, svg);

    // ---- LEFT PANEL: Mixture-H Fixed-Budget Pretraining Scaling ----
    var L1 = 150, R1 = 910, T1 = 250, B1 = 890;
    mono({ x: L1, y: T1 - 30, 'font-size': 20, fill: BLUE_DARK, 'font-weight': 600, text: 'A · PRETRAINING DIVERSITY (HELD-OUT ACTION LOSS ↓)' }, svg);
    el('rect', { x: L1, y: T1, width: R1 - L1, height: B1 - T1, fill: 'none', stroke: GHOST, 'stroke-width': 1.4 }, svg);

    var y1Min = 0.005, y1Max = 0.028;
    var Y1 = function (v) { return B1 - ((v - y1Min) / (y1Max - y1Min)) * (B1 - T1); };
    [0.010, 0.015, 0.020, 0.025].forEach(function (v) {
      var y = Y1(v);
      el('line', { x1: L1, y1: y, x2: R1, y2: y, stroke: GRID, 'stroke-width': 1.3 }, svg);
      mono({ x: L1 - 16, y: y + 7, 'text-anchor': 'end', 'font-size': 20, text: v.toFixed(3) }, svg);
    });

    var pts = [
      { lbl: '10k', logx: 0, val: 0.02561 },
      { lbl: '30k', logx: 0.24, val: 0.01770 },
      { lbl: '100k', logx: 0.50, val: 0.01038 },
      { lbl: '300k', logx: 0.74, val: 0.00812 },
      { lbl: '982k', logx: 1.0, val: 0.00781 }
    ];
    var X1 = function (u) { return L1 + 65 + u * (R1 - L1 - 130); };
    var pathD = pts.map(function (p, i) { return (i === 0 ? 'M' : 'L') + X1(p.logx).toFixed(1) + ',' + Y1(p.val).toFixed(1); }).join(' ');
    el('path', { d: pathD, fill: 'none', stroke: BLUE, 'stroke-width': 4.5, 'stroke-linejoin': 'round' }, svg);

    pts.forEach(function (p) {
      var cx = X1(p.logx), cy = Y1(p.val);
      mono({ x: cx, y: B1 + 42, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 600, fill: INK, text: p.lbl }, svg);
      var dot = el('circle', { cx: cx, cy: cy, r: 11, fill: '#FFFFFF', stroke: BLUE, 'stroke-width': 4 }, svg);
      if (p.lbl === '10k' || p.lbl === '982k') {
        mono({ x: cx, y: cy - 22, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 600, fill: BLUE_DARK, text: p.val.toFixed(5) }, svg);
      }
      bindHover(dot, tip, '<b>Mixture-H Pool: ' + p.lbl + ' windows</b>Held-out action loss: ' + p.val.toFixed(5) + '<div class="nt-sub">Fixed update budget (32,768 steps). Visual diversity monotonically improves cross-episode action prediction (−70% total).</div>');
    });
    mono({ x: (L1 + R1) / 2, y: B1 + 88, 'text-anchor': 'middle', 'font-size': 19, text: 'DISTINCT TRAINING WINDOWS (LOG SCALE)' }, svg);

    // ---- RIGHT PANEL: D243 Counterfactual Action Response under Distillation ----
    var L2 = 1070, R2 = 1810, T2 = 250, B2 = 890;
    mono({ x: L2, y: T2 - 30, 'font-size': 20, fill: RED, 'font-weight': 600, text: 'B · DISTILLED ACTION RESPONSE (TRUE VS STATIONARY Δ dB)' }, svg);
    el('rect', { x: L2, y: T2, width: R2 - L2, height: B2 - T2, fill: 'none', stroke: GHOST, 'stroke-width': 1.4 }, svg);

    var y2Min = -0.15, y2Max = 0.60;
    var Y2 = function (v) { return B2 - ((v - y2Min) / (y2Max - y2Min)) * (B2 - T2); };
    [-0.1, 0.0, 0.1, 0.2, 0.3, 0.4, 0.5].forEach(function (v) {
      var y = Y2(v);
      el('line', {
        x1: L2, y1: y, x2: R2, y2: y,
        stroke: v === 0 ? INK : (v === 0.5 ? RED : GRID),
        'stroke-width': v === 0 ? 2.2 : (v === 0.5 ? 2.4 : 1.3),
        'stroke-dasharray': v === 0.5 ? '10 7' : ''
      }, svg);
      mono({
        x: L2 - 16, y: y + 7, 'text-anchor': 'end', 'font-size': 20,
        fill: v === 0.5 ? RED : (v === 0 ? INK : DIM),
        text: (v > 0 ? '+' : '') + v.toFixed(1)
      }, svg);
    });
    mono({ x: R2 - 14, y: Y2(0.5) - 14, 'text-anchor': 'end', 'font-size': 19, 'font-weight': 600, fill: RED, text: 'PASSING CONTROL GATE (+0.50 dB)' }, svg);

    var students = [
      { lbl: 'VSA · 16s', val: 0.056, note: 'Best 16-step VSA student still reaches only +0.056 dB—an order of magnitude below the +0.50 dB action-response threshold.' },
      { lbl: 'VSA · 8s', val: 0.054, note: 'Best 8-step VSA student (+0.054 dB, 95% CI [-0.143, +0.249]) maintains visual sharpness while quietly losing fine-grained control.' },
      { lbl: 'Turbo 8s', val: 0.007, note: 'Stacking fast Turbo adapters flattens counterfactual responsiveness nearly to zero (+0.007 dB).' },
      { lbl: 'Dense 8s', val: -0.070, note: 'Dense 8-step student drops below zero (-0.070 dB) on true-vs-stationary contrast.' }
    ];

    var slot2 = (R2 - L2) / students.length;
    var bw2 = 96;
    var y2Zero = Y2(0);

    students.forEach(function (s, i) {
      var cx = L2 + slot2 * (i + 0.5);
      var top = s.val >= 0 ? Y2(s.val) : y2Zero;
      var h = Math.max(4, Math.abs(Y2(s.val) - y2Zero));
      var rect = el('rect', {
        x: cx - bw2 / 2, y: top, width: bw2, height: h,
        fill: s.val >= 0 ? BLUE_TINT : RED_SOFT,
        stroke: s.val >= 0 ? BLUE : RED,
        'stroke-width': 2.2
      }, svg);
      mono({ x: cx, y: B2 + 42, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 600, fill: INK, text: s.lbl }, svg);
      mono({
        x: cx, y: s.val >= 0 ? top - 14 : top + h + 26,
        'text-anchor': 'middle', 'font-size': 19, 'font-weight': 600,
        fill: s.val >= 0 ? BLUE_DARK : RED,
        text: (s.val >= 0 ? '+' : '') + s.val.toFixed(3)
      }, svg);
      bindHover(rect, tip, '<b>' + s.lbl + ' Student</b>True vs. Stationary Δ: ' + (s.val >= 0 ? '+' : '') + s.val.toFixed(3) + ' dB<div class="nt-sub">' + s.note + '</div>');
    });
    mono({ x: (L2 + R2) / 2, y: B2 + 88, 'text-anchor': 'middle', 'font-size': 19, text: 'FEW-STEP DISTILLED STUDENTS (16 GROUPS × 2 SEEDS)' }, svg);
  }

  /* ======================================================================
     POSTER 3: Three-Layer Hybrid Architecture (Interactive Blue Swiss Poster)
     ====================================================================== */
  function buildArchPoster() {
    var fig = document.getElementById('fig-hybrid-arch');
    var svg = document.getElementById('svg-hybrid-arch');
    if (!fig || !svg) return;
    var tip = makeTip(fig);

    var defs = el('defs', {}, svg);
    var mk = el('marker', { id: 'arrBlue', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: BLUE }, mk);
    var mk2 = el('marker', { id: 'arrInk', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: INK }, mk2);

    el('text', {
      x: 90, y: 92, 'font-family': SANS, 'font-size': 42, 'font-weight': 600, fill: INK,
      text: 'The hybrid stack: code for control, rendering for appearance'
    }, svg);

    var layers = [
      {
        y: 155, fill: BLUE_TINT, stroke: BLUE, k: 'LAYER 01 · INSTRUCTION FOLLOWING & AUTHORING',
        title: 'LLM / VLM Coding Agent',
        desc: 'Scene graphs · procedural task logic · counterfactual stress suites · executable assertions',
        refs: 'WorldCoder · Code World Model 1/2 · Programmable WM',
        tip: '<b>Layer 01 · Code Authoring</b>Solves Instruction Following.<div class="nt-sub">Natural-language instructions compile into inspectable programs, explicit off-screen dictionaries, and verifiable success assertions rather than soft text conditioning.</div>'
      },
      {
        y: 365, fill: '#FFFFFF', stroke: INK, k: 'LAYER 02 · DETERMINISTIC CONTROL & CAUSALITY',
        title: 'Explicit State & Real-to-Sim Physics Engine',
        desc: 'Unified rigid + deformable friction solvers · exact 3D contact · zero prior drift',
        refs: 'Narcissus · WorldMirror · Verified Contact Outcomes',
        tip: '<b>Layer 02 · Explicit Physics & Real-to-Sim</b>Solves Control.<div class="nt-sub">Decouples fast rigid/soft contact physics from optics so commands execute deterministically and failures (slip, collision) are physically diagnosable.</div>'
      },
      {
        y: 575, fill: '#F8F9FA', stroke: '#8AB4F8', k: 'LAYER 03 · VISUAL REALISM & LONG-TAIL OPTICS',
        title: 'Path Tracing & State-Conditioned Video Priors',
        desc: 'Photorealistic lighting · open-world textures · camera noise conditioned strictly on ground-truth state',
        refs: 'Echo-RoboWorld · Cosmos · Path-Traced Renderers',
        tip: '<b>Layer 03 · Visual Skin</b>Captures Visual Diversity without Faking Physics.<div class="nt-sub">Generative video priors supply lighting, sensor, and texture generalization strictly downstream of authoritative 3D state.</div>'
      }
    ];

    layers.forEach(function (L, i) {
      var g = el('g', {}, svg);
      el('rect', { x: 90, y: L.y, width: 1410, height: 152, rx: 10, fill: L.fill, stroke: L.stroke, 'stroke-width': 2.4 }, g);
      mono({ x: 132, y: L.y + 42, 'font-size': 18, 'font-weight': 600, fill: i === 2 ? DIM : BLUE_DARK, text: L.k }, g);
      el('text', { x: 132, y: L.y + 92, 'font-family': SANS, 'font-size': 32, 'font-weight': 600, fill: INK, text: L.title }, g);
      el('text', { x: 132, y: L.y + 128, 'font-family': SANS, 'font-size': 21, fill: DIM, text: L.desc }, g);
      mono({ x: 1460, y: L.y + 84, 'text-anchor': 'end', 'font-size': 18, fill: BLUE_DARK, 'font-weight': 600, text: L.refs }, g);
      bindHover(g, tip, L.tip);

      if (i < 2) {
        el('line', { x1: 795, y1: L.y + 152, x2: 795, y2: L.y + 206, stroke: INK, 'stroke-width': 2.5, 'marker-end': 'url(#arrInk)' }, svg);
      }
    });

    // Right-side Real-Feedback Calibration dashed loop (Narcissus / WorldCoder loop)
    el('path', {
      d: 'M 1500,441 L 1665,441 L 1665,231 L 1514,231',
      fill: 'none', stroke: BLUE, 'stroke-width': 2.8, 'stroke-dasharray': '10 7', 'marker-end': 'url(#arrBlue)'
    }, svg);
    var fb = el('g', {}, svg);
    el('rect', { x: 1545, y: 292, width: 245, height: 92, rx: 8, fill: '#FFFFFF', stroke: BLUE, 'stroke-width': 2 }, fb);
    mono({ x: 1668, y: 332, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 600, fill: BLUE_DARK, text: 'REAL-FEEDBACK' }, fb);
    mono({ x: 1668, y: 360, 'text-anchor': 'middle', 'font-size': 18, fill: DIM, text: 'CALIBRATION' }, fb);
    bindHover(fb, tip, '<b>Closed-Loop Real-Feedback Calibration</b><div class="nt-sub">Hardware discrepancies and failure traces patch code rules, friction parameters, and scene state directly—closing the sim-to-real evolution loop.</div>');
  }

  document.addEventListener('DOMContentLoaded', function () {
    buildSftPoster();
    buildDualPoster();
    buildArchPoster();
  });
})();
