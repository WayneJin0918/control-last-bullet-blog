/* Interactive 1920x1080 Blue SVG Posters (after wenhaochai.com/blogs/swe-pretrain.html)
   Pure white background, crisp #131215 strokes, Signature Blue #1A73E8 ramp, hoverable .nt-tip tooltips. */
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
     POSTER 1: Supervision Capacity Asymmetry (Implicit Visual Loss vs Code WM)
     ====================================================================== */
  function buildSupervisionPoster() {
    var fig = document.getElementById('fig-supervision');
    var svg = document.getElementById('svg-supervision');
    if (!fig || !svg) return;
    var tip = makeTip(fig);

    el('text', {
      x: 100, y: 102, 'font-family': SANS, 'font-size': 44, 'font-weight': 600, fill: INK,
      text: 'Why visual quality losses drown out low-capacity control'
    }, svg);
    el('text', {
      x: 100, y: 148, 'font-family': SANS, 'font-size': 22, fill: DIM,
      text: 'Implicit control supervision under pixel/latent reconstruction vs. explicit execution in code-controlled worlds'
    }, svg);
    el('line', { x1: 100, y1: 184, x2: 1820, y2: 184, stroke: GHOST, 'stroke-width': 1.5 }, svg);

    var rows = [
      {
        y: 224, title: '01 · STANDARD CONDITIONED VIDEO MODEL',
        desc: 'Trained purely with pixel / latent velocity loss — control is supervised only implicitly',
        badge: 'DROWNED BY VISUAL REDUNDANCY', col: RED, bg: RED_SOFT, vf: 0.88, code: false,
        tip: '<b>Implicit Visual Loss</b><div class="nt-sub">Static backgrounds, lighting, and textures dominate frame entropy. A compact action vector receives a tiny fraction of the gradient and is easily overridden by visual priors.</div>'
      },
      {
        y: 472, title: '02 · + AUXILIARY CONTROL SUPERVISION',
        desc: 'Spatial trajectory maps, weighted contact-region losses, motion-free captions',
        badge: 'STILL PATCHING A VISUAL OBJECTIVE', col: AMBER, bg: AMBER_SOFT, vf: 0.70, code: false,
        tip: '<b>Auxiliary Control Losses (Patch)</b><div class="nt-sub">Explicitly upweighting end-effector regions and stripping motion verbs improves responsiveness, but still operates inside a probabilistic pixel objective that degrades under distillation.</div>'
      },
      {
        y: 720, title: '03 · CODE VIDEO / CODE WORLD MODEL',
        desc: 'Executable code & unified physics step first — visual rendering sits strictly downstream',
        badge: 'DETERMINISTIC CONTROL · ROOT FIX', col: BLUE_DARK, bg: BLUE_TINT, vf: 0.0, code: true,
        tip: '<b>Code-Controlled World (Root Fix)</b><div class="nt-sub">Control never competes with pixel gradients. State, off-screen memory, and contact constraints execute deterministically; the visual sim-to-real gap is closed separately downstream.</div>'
      }
    ];

    rows.forEach(function (r) {
      var g = el('g', {}, svg);
      var bx0 = 100, bw = 1720, bh = 208;
      el('rect', {
        x: bx0, y: r.y, width: bw, height: bh, rx: 10,
        fill: r.code ? BLUE_TINT : SURFACE,
        stroke: r.code ? BLUE : GHOST, 'stroke-width': r.code ? 2.4 : 1.6
      }, g);

      mono({ x: bx0 + 32, y: r.y + 42, 'font-size': 19, 'font-weight': 600, fill: r.code ? BLUE_DARK : INK, text: r.title }, g);
      el('text', { x: bx0 + 32, y: r.y + 78, 'font-family': SANS, 'font-size': 21, fill: DIM, text: r.desc }, g);

      // Status pill right
      var pillW = r.badge.length * 11.4 + 34;
      el('rect', { x: bx0 + bw - 30 - pillW, y: r.y + 22, width: pillW, height: 38, rx: 19, fill: r.bg, stroke: r.col, 'stroke-width': 1.5 }, g);
      mono({ x: bx0 + bw - 30 - pillW / 2, y: r.y + 47, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 600, fill: r.col, text: r.badge }, g);

      // Capacity bar
      var barX = bx0 + 32, barY = r.y + 114, barW = bw - 64, barH = 64;
      if (!r.code) {
        var vw = Math.round(barW * r.vf);
        var cw = barW - vw;
        el('rect', { x: barX, y: barY, width: vw, height: barH, rx: 8, fill: '#E8EAED', stroke: GHOST, 'stroke-width': 1.5 }, g);
        mono({ x: barX + 24, y: barY + 39, 'font-size': 18, fill: INK2, text: 'VISUAL REDUNDANCY: backgrounds · shadows · lighting · textures' }, g);

        el('rect', { x: barX + vw, y: barY, width: cw, height: barH, rx: 8, fill: r.bg, stroke: r.col, 'stroke-width': 2.2 }, g);
        mono({
          x: barX + vw + cw / 2, y: barY + 39, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 600, fill: r.col,
          text: r.vf > 0.8 ? 'WEAK CTRL' : 'AUXILIARY CTRL (PATCH)'
        }, g);
      } else {
        var w1 = Math.round(barW * 0.56);
        var w2 = barW - w1 - 24;
        el('rect', { x: barX, y: barY, width: w1, height: barH, rx: 8, fill: BLUE, stroke: BLUE_DARK, 'stroke-width': 2.2 }, g);
        mono({ x: barX + 28, y: barY + 39, 'font-size': 18, 'font-weight': 600, fill: '#FFFFFF', text: 'EXPLICIT CONTROL: executable state + unified physics' }, g);

        el('rect', { x: barX + w1 + 24, y: barY, width: w2, height: barH, rx: 8, fill: '#FFFFFF', stroke: BLUE, 'stroke-width': 2.2 }, g);
        mono({ x: barX + w1 + 50, y: barY + 39, 'font-size': 17, 'font-weight': 600, fill: BLUE_DARK, text: 'DOWNSTREAM RENDERER (sim-to-real gap shrinking)' }, g);
      }

      bindHover(g, tip, r.tip);
    });
  }

  /* ======================================================================
     POSTER 2: Compact Empirical Boundary (Distillation Decay + SFT Dose Ceiling)
     ====================================================================== */
  function buildEmpiricalBrief() {
    var fig = document.getElementById('fig-empirical');
    var svg = document.getElementById('svg-empirical');
    if (!fig || !svg) return;
    var tip = makeTip(fig);

    el('text', {
      x: 100, y: 104, 'font-family': SANS, 'font-size': 44, 'font-weight': 600, fill: INK,
      text: 'Where conditioned video caps out in practice'
    }, svg);
    el('text', {
      x: 100, y: 150, 'font-family': SANS, 'font-size': 21, fill: DIM,
      text: 'Representative diagnostics (Echo-RoboWorld): distilled control collapses below gate; closed-loop SFT hits a dose ceiling'
    }, svg);

    // ---- LEFT PANEL: Few-Step Distillation Action Response ----
    var L1 = 150, R1 = 870, T1 = 260, B1 = 910;
    mono({ x: L1, y: T1 - 30, 'font-size': 19, fill: RED, 'font-weight': 600, text: 'A · DISTILLED COUNTERFACTUAL RESPONSE (Δ dB)' }, svg);
    el('rect', { x: L1, y: T1, width: R1 - L1, height: B1 - T1, fill: 'none', stroke: GHOST, 'stroke-width': 1.4 }, svg);

    var y1Min = -0.15, y1Max = 0.60;
    var Y1 = function (v) { return B1 - ((v - y1Min) / (y1Max - y1Min)) * (B1 - T1); };
    [-0.1, 0.0, 0.1, 0.2, 0.3, 0.4, 0.5].forEach(function (v) {
      var y = Y1(v);
      el('line', {
        x1: L1, y1: y, x2: R1, y2: y,
        stroke: v === 0 ? INK : (v === 0.5 ? RED : GRID),
        'stroke-width': v === 0 ? 2.2 : (v === 0.5 ? 2.4 : 1.3),
        'stroke-dasharray': v === 0.5 ? '10 7' : ''
      }, svg);
      mono({ x: L1 - 16, y: y + 7, 'text-anchor': 'end', 'font-size': 19, fill: v === 0.5 ? RED : (v === 0 ? INK : DIM), text: (v > 0 ? '+' : '') + v.toFixed(1) }, svg);
    });
    mono({ x: R1 - 12, y: Y1(0.5) - 14, 'text-anchor': 'end', 'font-size': 18, 'font-weight': 600, fill: RED, text: 'CONTROL GATE (+0.50 dB)' }, svg);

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
      var h = Math.max(5, Math.abs(Y1(s.val) - y1z));
      var r = el('rect', { x: cx - 44, y: top, width: 88, height: h, fill: s.val >= 0 ? BLUE_TINT : RED_SOFT, stroke: s.val >= 0 ? BLUE : RED, 'stroke-width': 2.2 }, svg);
      mono({ x: cx, y: B1 + 42, 'text-anchor': 'middle', 'font-size': 19, 'font-weight': 600, fill: INK, text: s.lbl }, svg);
      mono({ x: cx, y: s.val >= 0 ? top - 14 : top + h + 26, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 600, fill: s.val >= 0 ? BLUE_DARK : RED, text: (s.val >= 0 ? '+' : '') + s.val.toFixed(3) }, svg);
      bindHover(r, tip, '<b>' + s.lbl + ' Student</b>True vs. Stationary Δ: ' + (s.val >= 0 ? '+' : '') + s.val.toFixed(3) + ' dB<div class="nt-sub">' + s.note + '</div>');
    });

    // ---- RIGHT PANEL: Closed-Loop SFT Dose Ceiling ----
    var L2 = 1040, R2 = 1820, T2 = 260, B2 = 910;
    mono({ x: L2, y: T2 - 30, 'font-size': 19, fill: BLUE_DARK, 'font-weight': 600, text: 'B · CLOSED-LOOP SFT DOSE CEILING (ELO Δ)' }, svg);
    el('rect', { x: L2, y: T2, width: R2 - L2, height: B2 - T2, fill: 'none', stroke: GHOST, 'stroke-width': 1.4 }, svg);

    // Compact legend top-right of panel B
    el('rect', { x: R2 - 340, y: T2 - 44, width: 16, height: 16, fill: BLUE, stroke: INK, 'stroke-width': 1.5 }, svg);
    mono({ x: R2 - 316, y: T2 - 30, 'font-size': 16, fill: INK, text: 'CLEAN' }, svg);
    el('rect', { x: R2 - 220, y: T2 - 44, width: 16, height: 16, fill: BLUE_LIGHT, stroke: INK, 'stroke-width': 1.5 }, svg);
    mono({ x: R2 - 196, y: T2 - 30, 'font-size': 16, fill: INK, text: 'RANDOMIZED' }, svg);

    var y2Min = -160, y2Max = 260;
    var Y2 = function (v) { return B2 - ((v - y2Min) / (y2Max - y2Min)) * (B2 - T2); };
    [-150, -100, -50, 0, 50, 100, 150, 200, 250].forEach(function (v) {
      var y = Y2(v);
      el('line', { x1: L2, y1: y, x2: R2, y2: y, stroke: v === 0 ? INK : GRID, 'stroke-width': v === 0 ? 2.2 : 1.3 }, svg);
      mono({ x: L2 - 16, y: y + 7, 'text-anchor': 'end', 'font-size': 19, fill: v === 0 ? INK : DIM, text: (v > 0 ? '+' : '') + v }, svg);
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
      mono({ x: cx, y: B2 + 42, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 600, fill: INK, text: d.q }, svg);

      var cTop = d.clean >= 0 ? Y2(d.clean) : y2z;
      var cH = Math.abs(Y2(d.clean) - y2z);
      var cBar = el('rect', { x: cx - 58, y: cTop, width: 52, height: cH, fill: d.clean >= 0 ? BLUE : RED_SOFT, stroke: d.clean >= 0 ? INK : RED, 'stroke-width': 2 }, svg);
      mono({ x: cx - 32, y: d.clean >= 0 ? cTop - 12 : cTop + cH + 24, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 600, fill: d.clean >= 0 ? BLUE_DARK : RED, text: (d.clean > 0 ? '+' : '') + d.clean }, svg);
      bindHover(cBar, tip, '<b>' + d.q + ' Synthetic Quota · Clean</b>Elo Δ: ' + (d.clean > 0 ? '+' : '') + d.clean + '<div class="nt-sub">' + d.note + '</div>');

      var rTop = Y2(d.rand);
      var rBar = el('rect', { x: cx + 6, y: rTop, width: 52, height: y2z - rTop, fill: BLUE_LIGHT, stroke: INK, 'stroke-width': 2 }, svg);
      mono({ x: cx + 32, y: rTop - 12, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 600, fill: INK, text: '+' + d.rand }, svg);
      bindHover(rBar, tip, '<b>' + d.q + ' Synthetic Quota · Randomized</b>Elo Δ: +' + d.rand + '<div class="nt-sub">' + d.note + '</div>');
    });
    mono({ x: (L2 + R2) / 2, y: B2 + 88, 'text-anchor': 'middle', 'font-size': 18, text: 'SYNTHETIC VIEW SUBSTITUTION QUOTA' }, svg);
    mono({ x: (L1 + R1) / 2, y: B1 + 88, 'text-anchor': 'middle', 'font-size': 18, text: 'FEW-STEP DISTILLED GENERATORS' }, svg);
  }

  /* ======================================================================
     POSTER 3: Three-Layer Hybrid Architecture (Pure Field-Level Blue Poster)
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
        desc: 'Scene graphs · procedural task rules · counterfactual tests · executable assertions',
        refs: 'WorldCoder · Code WM 1/2 · Programmable WM',
        tip: '<b>Layer 01 · Code Authoring</b>Solves Instruction Following.<div class="nt-sub">Natural-language instructions compile into inspectable programs, persistent off-screen state, and verifiable assertions rather than soft text conditioning.</div>'
      },
      {
        y: 365, fill: '#FFFFFF', stroke: INK, k: 'LAYER 02 · DETERMINISTIC CONTROL & CAUSALITY',
        title: 'Explicit State & Real-to-Sim Physics Engine',
        desc: 'Unified rigid + deformable friction solvers · exact 3D contact · zero prior drift',
        refs: 'Narcissus · WorldMirror',
        tip: '<b>Layer 02 · Explicit Physics & Real-to-Sim</b>Solves Control.<div class="nt-sub">Decouples fast rigid/soft contact physics from optics so commands execute deterministically and contact failures are physically diagnosable.</div>'
      },
      {
        y: 575, fill: '#F8F9FA', stroke: '#8AB4F8', k: 'LAYER 03 · VISUAL REALISM (SIM-TO-REAL GAP SHRINKING ↓)',
        title: 'Path Tracing, 3DGS & State-Conditioned Video Priors',
        desc: 'Photorealistic lighting · open-world textures · camera optics conditioned strictly on ground-truth state',
        refs: 'Path Tracing · 3DGS · Video Renderers',
        tip: '<b>Layer 03 · Visual Skin</b>Captures Realism without Faking Physics.<div class="nt-sub">Today’s sim-to-real visual gap is closing rapidly every quarter via neural relighting, path tracing, and state-conditioned video renderers.</div>'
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

    el('path', {
      d: 'M 1500,441 L 1665,441 L 1665,231 L 1514,231',
      fill: 'none', stroke: BLUE, 'stroke-width': 2.8, 'stroke-dasharray': '10 7', 'marker-end': 'url(#arrBlue)'
    }, svg);
    var fb = el('g', {}, svg);
    el('rect', { x: 1545, y: 292, width: 245, height: 92, rx: 8, fill: '#FFFFFF', stroke: BLUE, 'stroke-width': 2 }, fb);
    mono({ x: 1668, y: 332, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 600, fill: BLUE_DARK, text: 'REAL-FEEDBACK' }, fb);
    mono({ x: 1668, y: 360, 'text-anchor': 'middle', 'font-size': 18, fill: DIM, text: 'CALIBRATION' }, fb);
    bindHover(fb, tip, '<b>Closed-Loop Real-Feedback Calibration</b><div class="nt-sub">Hardware discrepancies patch code rules, friction parameters, and scene state directly—closing the sim-to-real evolution loop.</div>');
  }

  document.addEventListener('DOMContentLoaded', function () {
    buildSupervisionPoster();
    buildEmpiricalBrief();
    buildArchPoster();
  });
})();
