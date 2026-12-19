/* Interactive 1920x1080 Blue SVG Posters (High-Legibility Swiss Editorial Edition)
   Five bespoke interactive posters with large typography tuned for crisp readability at 760px width. */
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
        if (x + 320 > fr.width) x = Math.max(8, ev.clientX - fr.left - 320);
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
     POSTER 0 (FIG 1): 2D Landscape Map (2018–2026) — Realism vs. Control
     ====================================================================== */
  function buildLandscapePoster() {
    var fig = document.getElementById('fig-landscape');
    var svg = document.getElementById('svg-landscape');
    if (!fig || !svg) return;
    var tip = makeTip(fig);

    var defs = el('defs', {}, svg);
    var mk = el('marker', { id: 'arrLandB', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 8, markerHeight: 8, orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: BLUE }, mk);

    el('text', {
      x: 96, y: 96, 'font-family': SANS, 'font-size': 50, 'font-weight': 700, fill: INK,
      text: 'World model landscape (2018–2026)'
    }, svg);
    el('text', {
      x: 96, y: 146, 'font-family': SANS, 'font-size': 27, fill: DIM,
      text: 'Visual realism vs. deterministic control & verifiability across three waves (hover any paper)'
    }, svg);

    var L = 160, R = 1820, T = 210, B = 930;
    var MX = (L + R) / 2, MY = (T + B) / 2;

    // Subtle shaded zones
    // Wave 2 trap (Bottom-Right: High Realism, Soft Control)
    el('rect', { x: MX + 8, y: MY + 8, width: R - MX - 8, height: B - MY - 8, rx: 10, fill: RED_SOFT, opacity: 0.45 }, svg);
    // Wave 3 frontier (Top-Right: High Control + Rising Realism)
    el('rect', { x: MX + 8, y: T, width: R - MX - 8, height: MY - T - 8, rx: 10, fill: BLUE_TINT, opacity: 0.65 }, svg);

    // Grid & quadrant dividers
    el('rect', { x: L, y: T, width: R - L, height: B - T, fill: 'none', stroke: INK, 'stroke-width': 2.2 }, svg);
    el('line', { x1: MX, y1: T, x2: MX, y2: B, stroke: GHOST, 'stroke-width': 2, 'stroke-dasharray': '10 8' }, svg);
    el('line', { x1: L, y1: MY, x2: R, y2: MY, stroke: GHOST, 'stroke-width': 2, 'stroke-dasharray': '10 8' }, svg);

    // Quadrant captions
    mono({ x: L + 26, y: T + 38, 'font-size': 21, 'font-weight': 600, fill: DIM, text: 'HIGH CONTROL · LOW REALISM' }, svg);
    mono({ x: R - 26, y: T + 38, 'text-anchor': 'end', 'font-size': 21, 'font-weight': 700, fill: BLUE_DARK, text: 'WAVE 3 · CODE-CONTROLLED FRONTIER' }, svg);
    mono({ x: L + 26, y: B - 22, 'font-size': 21, 'font-weight': 600, fill: DIM, text: 'WAVE 1 · EARLY PIXEL PREDICTORS' }, svg);
    mono({ x: R - 26, y: B - 22, 'text-anchor': 'end', 'font-size': 21, 'font-weight': 700, fill: RED, text: 'WAVE 2 · CONDITIONED VIDEO CEILING' }, svg);

    // Axis labels
    mono({ x: (L + R) / 2, y: B + 62, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 700, fill: INK, text: 'VISUAL REALISM & OPEN-WORLD APPEARANCE  →' }, svg);
    el('text', {
      x: 68, y: (T + B) / 2, transform: 'rotate(-90 68 ' + ((T + B) / 2) + ')',
      'text-anchor': 'middle', 'font-family': MONO, 'font-size': 23, 'font-weight': 700, fill: INK,
      text: 'DETERMINISTIC CONTROL & VERIFIABILITY  →'
    }, svg);

    var X = function (u) { return L + u * (R - L); };
    var Y = function (v) { return B - v * (B - T); };

    // Clean Paradigm Shift arrow in open right-side corridor (zero text collisions!)
    el('path', {
      d: 'M ' + X(0.960) + ',' + Y(0.41) + ' C ' + X(0.982) + ',' + Y(0.49) + ' ' + X(0.982) + ',' + Y(0.57) + ' ' + X(0.960) + ',' + Y(0.65),
      fill: 'none', stroke: BLUE, 'stroke-width': 3.2, 'stroke-dasharray': '9 6', 'marker-end': 'url(#arrLandB)'
    }, svg);
    mono({ x: X(0.946), y: Y(0.515), 'text-anchor': 'end', 'font-size': 18, 'font-weight': 700, fill: BLUE_DARK, text: 'PARADIGM SHIFT' }, svg);

    // Trajectory arrow showing sim-to-real optics closing rightward in Wave 3
    el('line', {
      x1: X(0.53), y1: Y(0.86), x2: X(0.92), y2: Y(0.86),
      stroke: BLUE_LIGHT, 'stroke-width': 2.8, 'marker-end': 'url(#arrLandB)'
    }, svg);
    mono({ x: X(0.725), y: Y(0.885), 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 600, fill: BLUE, text: 'OPTICS & RENDERING GAP SHRINKING →' }, svg);

    // Carefully spaced zero-collision paper coordinates
    var papers = [
      // Wave 1 (Grey)
      { name: 'Visual Foresight (2018)', u: 0.14, v: 0.23, w: 1, dx: 20, dy: 8, note: 'Early pixel-space action-conditioned robot video prediction; blurs over multi-second horizons.' },
      { name: 'DIAMOND / iVideoGPT', u: 0.30, v: 0.40, w: 1, dx: 20, dy: 8, note: 'Action-first diffusion (DIAMOND, GameNGen) and causal interleaved autoregressive transformers (iVideoGPT); crisp local control inside narrow domains.' },
      { name: 'PlaNet / DreamerV3', u: 0.16, v: 0.64, w: 1, dx: 20, dy: 8, note: 'Action-first recurrent latent dynamics (RSSM) with explicit reward heads; strong control inside compact latents, low visual fidelity.' },
      // Wave 2 (Red — Conditioned Video)
      { name: 'DreamGen / Grounded-Dreamer', u: 0.53, v: 0.13, w: 2, dx: 20, dy: 8, note: 'Text-to-video rollouts with post-hoc IDMs or sim-verified synthetic trajectories; strong visual diversity, indirect physical alignment.' },
      { name: 'UniSim / Genie 1–3', u: 0.53, v: 0.25, w: 2, dx: 20, dy: 8, note: 'Interactive video priors (UniSim, Genie 1–3, Matrix-Game 2.0) scaling to real-time 24–25 FPS streaming; high visual plausibility, soft physical precision.' },
      { name: 'IRASim / Vid2World / Cosmos', u: 0.55, v: 0.37, w: 2, dx: 20, dy: 8, note: 'Causalized diffusion (Vid2World), 4D geometry (Aether), ray-map/pose action conditioning (IRASim, Cosmos, EnerVerse-AC); sharper motor alignment under visual loss.' },
      { name: 'Ctrl-World / DreamDojo', u: 0.85, v: 0.25, w: 2, dx: 0, dy: 34, anc: 'middle', note: 'Multi-view pose (Ctrl-World), policy-in-loop eval/RL (WorldGym, World-Gymnast), and human-video latent actions (DreamDojo); contact physics still implicit.' },
      { name: 'Echo-RoboWorld', u: 0.89, v: 0.43, w: 2, dx: -20, dy: 8, anc: 'end', note: 'Spatial EEF projections + verb-stripped captions; pushes pixel conditioning near its ceiling while still exposing distillation & SFT limits.' },
      // Wave 3 (Blue — Code Video & Code World Models)
      { name: 'WorldCoder / CWM', u: 0.14, v: 0.84, w: 3, dx: 20, dy: 8, note: 'WorldCoder (NeurIPS 2024) & FAIR CWM (2025): LLMs synthesize, execute, and debug transition code directly from interaction traces.' },
      { name: 'WorldMirror / Code2Worlds', u: 0.525, v: 0.76, w: 3, dx: 18, dy: 8, note: 'Agentic real-to-sim (WorldMirror) & dual-stream 4D code generation with VLM-Motion Critic (Code2Worlds): executable 3D/4D world programs.' },
      { name: 'Narcissus (2026)', u: 0.76, v: 0.76, w: 3, dx: 18, dy: 8, note: 'Any-video, any-robot real-to-sim twins decoupling unified rigid+deformable physics from path-traced optics with real-feedback calibration.' },
      { name: 'PWM / Code2World', u: 0.525, v: 0.62, w: 3, dx: 18, dy: 8, note: 'Programmable WM compiles instructions into state-augmented 3D OBBs with off-screen memory; Code2World predicts renderable GUI code via render-aware RL.' },
      { name: 'Code World Model 1/2', u: 0.76, v: 0.62, w: 3, dx: 18, dy: 8, note: 'Coding agent maintains authoritative world state & rules, compiling proxy videos to steer generative video renderers up to 30-min rollouts.' }
    ];

    papers.forEach(function (p) {
      var cx = X(p.u), cy = Y(p.v);
      var fill = p.w === 3 ? BLUE : (p.w === 2 ? RED : '#80868B');
      var stroke = p.w === 3 ? BLUE_DARK : (p.w === 2 ? '#A50E0E' : INK);
      var g = el('g', {}, svg);
      el('circle', { cx: cx, cy: cy, r: p.w === 3 ? 13 : 11, fill: fill, stroke: '#FFFFFF', 'stroke-width': 3 }, g);
      el('circle', { cx: cx, cy: cy, r: p.w === 3 ? 13 : 11, fill: 'none', stroke: stroke, 'stroke-width': 2 }, g);
      el('text', {
        x: cx + (p.dx || 0), y: cy + (p.dy || 0),
        'text-anchor': p.anc || 'start',
        'font-family': SANS, 'font-size': p.w === 3 ? 25 : 23,
        'font-weight': p.w === 3 ? 700 : 600,
        fill: p.w === 3 ? BLUE_DARK : (p.w === 2 ? '#8C1D18' : INK2),
        text: p.name
      }, g);
      bindHover(g, tip, '<b>' + p.name + '</b><div class="nt-sub">' + p.note + '</div>');
    });
  }

  /* ======================================================================
     POSTER 1 (FIG 2): Bold 3-Column Supervision Asymmetry Diagram
     ====================================================================== */
  function buildSupervisionPoster() {
    var fig = document.getElementById('fig-supervision');
    var svg = document.getElementById('svg-supervision');
    if (!fig || !svg) return;
    var tip = makeTip(fig);

    var defs = el('defs', {}, svg);
    var mkB = el('marker', { id: 'arrSupB', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: BLUE }, mkB);

    el('text', {
      x: 84, y: 100, 'font-family': SANS, 'font-size': 52, 'font-weight': 700, fill: INK,
      text: 'Why visual losses drown out control'
    }, svg);
    el('text', {
      x: 84, y: 156, 'font-family': SANS, 'font-size': 30, fill: DIM,
      text: 'Gradient budget under implicit pixel objectives vs. decoupled code execution'
    }, svg);
    el('line', { x1: 84, y1: 192, x2: 1836, y2: 192, stroke: GHOST, 'stroke-width': 2 }, svg);

    var cw = 548, gap = 46, yTop = 232, ch = 786;

    // Col 1
    (function () {
      var x = 84, g = el('g', {}, svg);
      el('rect', { x: x, y: yTop, width: cw, height: ch, rx: 14, fill: SURFACE, stroke: GHOST, 'stroke-width': 2.2 }, g);
      mono({ x: x + 36, y: yTop + 56, 'font-size': 25, 'font-weight': 600, fill: RED, text: '01 · VISUAL LOSS ONLY' }, g);
      el('text', { x: x + 36, y: yTop + 106, 'font-family': SANS, 'font-size': 34, 'font-weight': 700, fill: INK, text: 'Implicit Control' }, g);

      var bx = x + 36, bw = cw - 72, by = yTop + 146, bh = 468, visH = 400, ctrlH = bh - visH - 12;
      el('rect', { x: bx, y: by, width: bw, height: visH, rx: 10, fill: '#E8EAED', stroke: '#BDC1C6', 'stroke-width': 2 }, g);
      el('text', { x: bx + bw / 2, y: by + 178, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 34, 'font-weight': 700, fill: INK2, text: 'Visual Redundancy' }, g);
      mono({ x: bx + bw / 2, y: by + 226, 'text-anchor': 'middle', 'font-size': 24, fill: DIM, text: 'backgrounds · lighting · texture' }, g);

      el('rect', { x: bx, y: by + visH + 12, width: bw, height: ctrlH, rx: 10, fill: RED_SOFT, stroke: RED, 'stroke-width': 2.8 }, g);
      mono({ x: bx + bw / 2, y: by + visH + 49, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 700, fill: RED, text: 'WEAK CONTROL SIGNAL' }, g);

      el('rect', { x: bx, y: yTop + ch - 118, width: bw, height: 76, rx: 10, fill: RED_SOFT }, g);
      el('text', { x: bx + bw / 2, y: yTop + ch - 70, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 28, 'font-weight': 600, fill: RED, text: 'Drowned by pixel gradient' }, g);
      bindHover(g, tip, '<b>01 · Standard Conditioned Video</b><div class="nt-sub">A single visual velocity/reconstruction loss allocates almost all capacity to high-entropy pixel variance, starving low-dimensional action channels.</div>');
    })();

    // Col 2
    (function () {
      var x = 84 + cw + gap, g = el('g', {}, svg);
      el('rect', { x: x, y: yTop, width: cw, height: ch, rx: 14, fill: SURFACE, stroke: GHOST, 'stroke-width': 2.2 }, g);
      mono({ x: x + 36, y: yTop + 56, 'font-size': 25, 'font-weight': 600, fill: AMBER, text: '02 · + EXTRA CONTROL LOSS' }, g);
      el('text', { x: x + 36, y: yTop + 106, 'font-family': SANS, 'font-size': 34, 'font-weight': 700, fill: INK, text: 'Patched Objective' }, g);

      var bx = x + 36, bw = cw - 72, by = yTop + 146, bh = 468, visH = 318, ctrlH = bh - visH - 12;
      el('rect', { x: bx, y: by, width: bw, height: visH, rx: 10, fill: '#E8EAED', stroke: '#BDC1C6', 'stroke-width': 2 }, g);
      el('text', { x: bx + bw / 2, y: by + 148, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 34, 'font-weight': 700, fill: INK2, text: 'Visual Redundancy' }, g);
      mono({ x: bx + bw / 2, y: by + 194, 'text-anchor': 'middle', 'font-size': 24, fill: DIM, text: 'still dominates backbone prior' }, g);

      el('rect', { x: bx, y: by + visH + 12, width: bw, height: ctrlH, rx: 10, fill: AMBER_SOFT, stroke: AMBER, 'stroke-width': 2.8 }, g);
      el('text', { x: bx + bw / 2, y: by + visH + 76, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 30, 'font-weight': 700, fill: AMBER, text: 'Auxiliary Control' }, g);
      mono({ x: bx + bw / 2, y: by + visH + 116, 'text-anchor': 'middle', 'font-size': 22, fill: AMBER, text: 'spatial maps · region weights' }, g);

      el('rect', { x: bx, y: yTop + ch - 118, width: bw, height: 76, rx: 10, fill: AMBER_SOFT }, g);
      el('text', { x: bx + bw / 2, y: yTop + ch - 70, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 28, 'font-weight': 600, fill: AMBER, text: 'Helps, yet decays on distill' }, g);
      bindHover(g, tip, '<b>02 · Auxiliary Supervision (Patch)</b><div class="nt-sub">Spatial projections and region-weighted losses improve alignment, but still fight the probabilistic video prior and fade quickly under few-step distillation.</div>');
    })();

    // Col 3
    (function () {
      var x = 84 + 2 * (cw + gap), g = el('g', {}, svg);
      el('rect', { x: x, y: yTop, width: cw, height: ch, rx: 14, fill: BLUE_TINT, stroke: BLUE, 'stroke-width': 3 }, g);
      mono({ x: x + 36, y: yTop + 56, 'font-size': 25, 'font-weight': 600, fill: BLUE_DARK, text: '03 · CODE VIDEO / CODE WM' }, g);
      el('text', { x: x + 36, y: yTop + 106, 'font-family': SANS, 'font-size': 34, 'font-weight': 700, fill: INK, text: 'Decoupled Root Fix' }, g);

      var bx = x + 36, bw = cw - 72, by = yTop + 146;
      el('rect', { x: bx, y: by, width: bw, height: 224, rx: 10, fill: BLUE, stroke: BLUE_DARK, 'stroke-width': 2.6 }, g);
      mono({ x: bx + bw / 2, y: by + 56, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 600, fill: '#D3E3FD', text: 'AUTHORITATIVE ENGINE' }, g);
      el('text', { x: bx + bw / 2, y: by + 114, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 36, 'font-weight': 700, fill: '#FFFFFF', text: 'Code + Physics' }, g);
      mono({ x: bx + bw / 2, y: by + 164, 'text-anchor': 'middle', 'font-size': 23, fill: '#E8F0FE', text: 'exact control · memory · asserts' }, g);

      el('line', { x1: bx + bw / 2, y1: by + 224, x2: bx + bw / 2, y2: by + 276, stroke: BLUE, 'stroke-width': 3.5, 'marker-end': 'url(#arrSupB)' }, g);

      el('rect', { x: bx, y: by + 286, width: bw, height: 182, rx: 10, fill: '#FFFFFF', stroke: BLUE, 'stroke-width': 2.6 }, g);
      mono({ x: bx + bw / 2, y: by + 334, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 600, fill: DIM, text: 'STRICTLY DOWNSTREAM' }, g);
      el('text', { x: bx + bw / 2, y: by + 388, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 34, 'font-weight': 700, fill: INK, text: 'Visual Renderer' }, g);
      mono({ x: bx + bw / 2, y: by + 432, 'text-anchor': 'middle', 'font-size': 22, fill: BLUE_DARK, text: 'sim-to-real gap shrinking ↓' }, g);

      el('rect', { x: bx, y: yTop + ch - 118, width: bw, height: 76, rx: 10, fill: '#FFFFFF', stroke: BLUE_LIGHT, 'stroke-width': 2 }, g);
      el('text', { x: bx + bw / 2, y: yTop + ch - 70, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 28, 'font-weight': 700, fill: BLUE_DARK, text: 'Deterministic · Verifiable' }, g);
      bindHover(g, tip, '<b>03 · Code Video &amp; Code World Model</b><div class="nt-sub">Control never competes with pixel gradients. Executable state and physics guarantee obedience; rendering improves independently downstream.</div>');
    })();
  }

  /* ======================================================================
     POSTER 2 (FIG 3): Empirical Boundary (Distillation + SFT Dose Ceiling)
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

    var L1 = 156, R1 = 876, T1 = 270, B1 = 895;
    mono({ x: L1, y: T1 - 32, 'font-size': 24, fill: RED, 'font-weight': 600, text: 'A · DISTILLED CONTROL (Δ dB)' }, svg);
    el('rect', { x: L1, y: T1, width: R1 - L1, height: B1 - T1, fill: 'none', stroke: GHOST, 'stroke-width': 1.8 }, svg);

    var Y1 = function (v) { return B1 - ((v - (-0.15)) / 0.75) * (B1 - T1); };
    [-0.1, 0.0, 0.2, 0.4, 0.5].forEach(function (v) {
      var y = Y1(v);
      el('line', { x1: L1, y1: y, x2: R1, y2: y, stroke: v === 0 ? INK : (v === 0.5 ? RED : GRID), 'stroke-width': v === 0 ? 2.6 : (v === 0.5 ? 2.8 : 1.5), 'stroke-dasharray': v === 0.5 ? '11 7' : '' }, svg);
      mono({ x: L1 - 18, y: y + 8, 'text-anchor': 'end', 'font-size': 24, fill: v === 0.5 ? RED : (v === 0 ? INK : DIM), text: (v > 0 ? '+' : '') + v.toFixed(1) }, svg);
    });
    mono({ x: R1 - 14, y: Y1(0.5) - 16, 'text-anchor': 'end', 'font-size': 23, 'font-weight': 700, fill: RED, text: 'GATE +0.50 dB' }, svg);

    var students = [
      { lbl: 'VSA 16s', val: 0.056, note: '16-step distilled student reaches only +0.056 dB—far below the +0.50 dB gate.' },
      { lbl: 'VSA 8s', val: 0.054, note: '8-step student stays visually sharp while action contrast decays to +0.054 dB.' },
      { lbl: 'Turbo 8s', val: 0.007, note: 'Fast acceleration adapters flatten counterfactual contrast nearly to zero (+0.007 dB).' },
      { lbl: 'Dense 8s', val: -0.070, note: 'Dense 8-step student drops below zero (-0.070 dB) on true-vs-stationary contrast.' }
    ];
    var s1 = (R1 - L1) / students.length, y1z = Y1(0);
    students.forEach(function (s, i) {
      var cx = L1 + s1 * (i + 0.5), top = s.val >= 0 ? Y1(s.val) : y1z, h = Math.max(6, Math.abs(Y1(s.val) - y1z));
      var r = el('rect', { x: cx - 48, y: top, width: 96, height: h, fill: s.val >= 0 ? BLUE_TINT : RED_SOFT, stroke: s.val >= 0 ? BLUE : RED, 'stroke-width': 2.6 }, svg);
      mono({ x: cx, y: B1 + 48, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 600, fill: INK, text: s.lbl }, svg);
      mono({ x: cx, y: s.val >= 0 ? top - 16 : top + h + 30, 'text-anchor': 'middle', 'font-size': 23, 'font-weight': 700, fill: s.val >= 0 ? BLUE_DARK : RED, text: (s.val >= 0 ? '+' : '') + s.val.toFixed(3) }, svg);
      bindHover(r, tip, '<b>' + s.lbl + ' Student</b>True vs. Stationary Δ: ' + (s.val >= 0 ? '+' : '') + s.val.toFixed(3) + ' dB<div class="nt-sub">' + s.note + '</div>');
    });

    var L2 = 1046, R2 = 1830, T2 = 270, B2 = 895;
    mono({ x: L2, y: T2 - 32, 'font-size': 24, fill: BLUE_DARK, 'font-weight': 600, text: 'B · CLOSED-LOOP SFT (ELO Δ)' }, svg);
    el('rect', { x: L2, y: T2, width: R2 - L2, height: B2 - T2, fill: 'none', stroke: GHOST, 'stroke-width': 1.8 }, svg);

    el('rect', { x: R2 - 332, y: T2 - 50, width: 18, height: 18, fill: BLUE, stroke: INK, 'stroke-width': 1.8 }, svg);
    mono({ x: R2 - 306, y: T2 - 33, 'font-size': 20, fill: INK, text: 'CLEAN' }, svg);
    el('rect', { x: R2 - 196, y: T2 - 50, width: 18, height: 18, fill: BLUE_LIGHT, stroke: INK, 'stroke-width': 1.8 }, svg);
    mono({ x: R2 - 170, y: T2 - 33, 'font-size': 20, fill: INK, text: 'RANDOMIZED' }, svg);

    var Y2 = function (v) { return B2 - ((v - (-160)) / 420) * (B2 - T2); };
    [-100, 0, 100, 200].forEach(function (v) {
      var y = Y2(v);
      el('line', { x1: L2, y1: y, x2: R2, y2: y, stroke: v === 0 ? INK : GRID, 'stroke-width': v === 0 ? 2.6 : 1.5 }, svg);
      mono({ x: L2 - 18, y: y + 8, 'text-anchor': 'end', 'font-size': 24, fill: v === 0 ? INK : DIM, text: (v > 0 ? '+' : '') + v }, svg);
    });

    var doses = [
      { q: '20%', clean: 52, rand: 123, note: 'Low synthetic dose adds helpful visual diversity (+52 Clean, +123 Randomized).' },
      { q: '40%', clean: -26, rand: 195, note: 'Randomized climbs (+195), but unverified views start eroding clean precision (-26).' },
      { q: '60%', clean: -101, rand: 223, note: 'Peak randomized generalization (+223), at steep cost to clean precision (-101).' },
      { q: '80%', clean: -128, rand: 195, note: 'Over-substitution degrades clean (-128) and reduces randomized gains (+195).' }
    ];
    var s2 = (R2 - L2) / doses.length, y2z = Y2(0);
    doses.forEach(function (d, i) {
      var cx = L2 + s2 * (i + 0.5);
      mono({ x: cx, y: B2 + 48, 'text-anchor': 'middle', 'font-size': 25, 'font-weight': 700, fill: INK, text: d.q }, svg);
      var cTop = d.clean >= 0 ? Y2(d.clean) : y2z, cH = Math.abs(Y2(d.clean) - y2z);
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
     POSTER 3 (FIG 4): Four Code-to-Pixel Interface Bridges Compared
     ====================================================================== */
  function buildBridgesPoster() {
    var fig = document.getElementById('fig-bridges');
    var svg = document.getElementById('svg-bridges');
    if (!fig || !svg) return;
    var tip = makeTip(fig);

    var defs = el('defs', {}, svg);
    var mk = el('marker', { id: 'arrBrB', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: BLUE }, mk);

    el('text', {
      x: 84, y: 96, 'font-family': SANS, 'font-size': 50, 'font-weight': 700, fill: INK,
      text: 'How code bridges to pixels across 2024–2026 systems'
    }, svg);
    el('text', {
      x: 84, y: 148, 'font-family': SANS, 'font-size': 27, fill: DIM,
      text: 'Comparing the state engine, intermediate representation, and visual renderer (hover any row)'
    }, svg);

    // Column Headers
    var c1 = 84, w1 = 360;
    var c2 = 486, w2 = 420;
    var c3 = 964, w3 = 420;
    var c4 = 1442, w4 = 394;

    mono({ x: c1 + 10, y: 214, 'font-size': 22, 'font-weight': 700, fill: DIM, text: 'SYSTEM' }, svg);
    mono({ x: c2 + 10, y: 214, 'font-size': 22, 'font-weight': 700, fill: BLUE_DARK, text: 'STATE & CODE ENGINE' }, svg);
    mono({ x: c3 + 10, y: 214, 'font-size': 22, 'font-weight': 700, fill: BLUE_DARK, text: 'BRIDGE INTERFACE' }, svg);
    mono({ x: c4 + 10, y: 214, 'font-size': 22, 'font-weight': 700, fill: INK, text: 'OUTPUT / RENDERER' }, svg);
    el('line', { x1: 84, y1: 234, x2: 1836, y2: 234, stroke: INK, 'stroke-width': 2.2 }, svg);

    var rows = [
      {
        y: 264, name: 'WorldCoder · CWM', yr: '2024–2025',
        eng: 'Python Transition Code', engSub: 'LLM writes & runs traces',
        br: 'Symbolic State Dict', brSub: 'No pixel bottleneck',
        out: 'MCTS / Execution', outSub: 'Exact symbolic rollouts',
        hl: false,
        tip: '<b>WorldCoder (2024) &amp; FAIR CWM (2025)</b><div class="nt-sub">Pioneered code-execution world models: writing &amp; debugging Python transition code from interaction (WorldCoder) and mid-training 32B LLMs on interpreter/Docker traces (CWM).</div>'
      },
      {
        y: 454, name: 'Code World Model 1/2', yr: 'Aug–Nov 2026',
        eng: 'Coding Agent World Brain', engSub: 'Executable rules & events',
        br: 'Structural Proxy Video', brSub: 'Invoker-Render + Prog. Forcing',
        out: 'Generative Renderer', outSub: '30-min coherent rollouts',
        hl: false,
        tip: '<b>Code World Model 1.0 &amp; 2.0 (2026)</b><div class="nt-sub">Separates persistent rule evolution from visual synthesis by compiling executable world state into lightweight structural proxy streams that drive a Tier 3b video renderer.</div>'
      },
      {
        y: 644, name: 'PWM · Code2World', yr: 'Feb–Sep 2026',
        eng: 'Compiled State & UI Code', engSub: 'Global & off-screen vars',
        br: '3D OBBs / Renderable HTML', brSub: 'Spatiotemporal constraints',
        out: 'Video / Browser Render', outSub: 'CombatStateBench & GUI RL',
        hl: false,
        tip: '<b>Programmable WM &amp; Code2World (2026)</b><div class="nt-sub">Programmable WM compiles instructions into state-augmented 3D OBBs with off-screen memory; Code2World predicts renderable GUI code via render-aware RL.</div>'
      },
      {
        y: 834, name: 'WorldMirror · Narcissus', yr: 'ICML–Dec 2026',
        eng: 'Real-to-Sim 3D/4D Code', engSub: 'Reconstructed (+ Code2Worlds)',
        br: 'Unified Rigid+Soft Solver', brSub: 'Friction · cables · cloth',
        out: 'Path Tracing / 3DGS', outSub: 'Real-feedback calibrated',
        hl: true,
        tip: '<b>WorldMirror, Code2Worlds &amp; Narcissus (2026)</b><div class="nt-sub">Reconstruct or synthesize interactive 3D/4D world programs; Narcissus unifies rigid and deformable friction physics decoupled from path-traced optics for sim-to-real VLA evolution.</div>'
      }
    ];

    rows.forEach(function (r) {
      var g = el('g', {}, svg);
      var rh = 152;
      if (r.hl) {
        el('rect', { x: 74, y: r.y - 10, width: 1772, height: rh + 20, rx: 14, fill: BLUE_TINT, opacity: 0.55 }, g);
      }

      // System box
      el('text', { x: c1 + 10, y: r.y + 66, 'font-family': SANS, 'font-size': 31, 'font-weight': 700, fill: r.hl ? BLUE_DARK : INK, text: r.name }, g);
      mono({ x: c1 + 10, y: r.y + 106, 'font-size': 22, fill: DIM, text: r.yr }, g);

      // Engine card
      el('rect', { x: c2, y: r.y + 8, width: w2, height: rh - 16, rx: 10, fill: r.hl ? BLUE : '#FFFFFF', stroke: BLUE, 'stroke-width': 2.4 }, g);
      el('text', { x: c2 + 24, y: r.y + 66, 'font-family': SANS, 'font-size': 27, 'font-weight': 700, fill: r.hl ? '#FFFFFF' : INK, text: r.eng }, g);
      mono({ x: c2 + 24, y: r.y + 106, 'font-size': 20, fill: r.hl ? '#E8F0FE' : DIM, text: r.engSub }, g);

      // Arrow 2->3
      el('line', { x1: c2 + w2 + 4, y1: r.y + rh / 2, x2: c3 - 12, y2: r.y + rh / 2, stroke: BLUE, 'stroke-width': 3, 'marker-end': 'url(#arrBrB)' }, g);

      // Bridge card
      el('rect', { x: c3, y: r.y + 8, width: w3, height: rh - 16, rx: 10, fill: BLUE_TINT, stroke: BLUE, 'stroke-width': 2.4 }, g);
      el('text', { x: c3 + 24, y: r.y + 66, 'font-family': SANS, 'font-size': 27, 'font-weight': 700, fill: BLUE_DARK, text: r.br }, g);
      mono({ x: c3 + 24, y: r.y + 106, 'font-size': 20, fill: INK2, text: r.brSub }, g);

      // Arrow 3->4
      el('line', { x1: c3 + w3 + 4, y1: r.y + rh / 2, x2: c4 - 12, y2: r.y + rh / 2, stroke: BLUE, 'stroke-width': 3, 'marker-end': 'url(#arrBrB)' }, g);

      // Output card
      el('rect', { x: c4, y: r.y + 8, width: w4, height: rh - 16, rx: 10, fill: SURFACE, stroke: GHOST, 'stroke-width': 2.2 }, g);
      el('text', { x: c4 + 24, y: r.y + 66, 'font-family': SANS, 'font-size': 27, 'font-weight': 700, fill: INK, text: r.out }, g);
      mono({ x: c4 + 24, y: r.y + 106, 'font-size': 20, fill: DIM, text: r.outSub }, g);

      bindHover(g, tip, r.tip);
    });
  }

  /* ======================================================================
     POSTER 4 (FIG 5): Three-Layer Hybrid Architecture (Enlarged Crisp Type)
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
        tip: '<b>Layer 01 · Code Authoring</b>Solves Instruction Following.<div class="nt-sub">Natural-language instructions compile into inspectable programs, persistent off-screen state, and verifiable assertions (WorldCoder, CWM, Code WM, Programmable WM, Code2World).</div>'
      },
      {
        y: 392, fill: '#FFFFFF', stroke: INK, k: '02 · DETERMINISTIC CONTROL',
        title: 'Explicit State & Real-to-Sim Physics',
        desc: 'Rigid + deformable contact · zero drift',
        refs: 'Narcissus · WorldMirror · Code2Worlds',
        tip: '<b>Layer 02 · Explicit Physics &amp; Real-to-Sim</b>Solves Control.<div class="nt-sub">Decouples fast rigid/soft contact physics from optics so commands execute deterministically and contact failures are physically diagnosable.</div>'
      },
      {
        y: 622, fill: '#F8F9FA', stroke: '#8AB4F8', k: '03 · VISUAL REALISM · TIER 3B RENDERERS (GAP ↓)',
        title: 'Path Tracing, 3DGS & Generative Renderers',
        desc: 'Optics & textures conditioned on streamed 3D state',
        refs: 'Path Tracing · 3DGS · GenRender',
        tip: '<b>Layer 03 · Conditional Generative Renderer (Tier 3b)</b>Captures Realism without Faking Physics.<div class="nt-sub">Following Xinye Li et al.’s Generative Renderer ladder, video &amp; 3DGS renderers consume streamed external state—closing the sim-to-real visual gap every quarter.</div>'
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
    buildLandscapePoster();
    buildSupervisionPoster();
    buildEmpiricalBrief();
    buildBridgesPoster();
    buildArchPoster();
  });
})();
