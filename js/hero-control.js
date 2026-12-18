/* Original Hero Canvas: Counterfactual Control Split-Panel (Blue Swiss Editorial Style)
   Live 1920x1080 retina canvas contrasting Conditioned Video World Models (left) vs Code-Controlled Worlds (right)
   across three synchronized commands: 01 REACH -> 02 COUNTERFACTUAL HALT -> 03 REVERSE.
   Click or press Space/Enter to pause/resume. Zero external dependencies. */
(function () {
  'use strict';

  var W = 1920, H = 1080;
  var INK = '#131215';
  var INK_2 = '#3C4043';
  var DIM = '#5F6368';
  var GRID = '#ECEEF1';
  var RULE = '#DADCE0';
  var BLUE = '#1A73E8';
  var BLUE_DARK = '#0B57D0';
  var BLUE_TINT = '#E8F0FE';
  var BLUE_MID = '#8AB4F8';
  var RED = '#D93025';
  var RED_SOFT = '#FCE8E6';
  var SANS = '"Hanken Grotesk", "Instrument Sans", "Inter", sans-serif';
  var MONO = '"JetBrains Mono", ui-monospace, monospace';

  var T = 12.0;      // 12s seamless loop: [0-4 REACH] [4-8 HALT] [8-12 REVERSE]
  var STILL = 6.2;   // Reduced-motion snapshot right in the middle of HALT divergence

  var clamp = function (x, a, b) { return Math.min(b == null ? 1 : b, Math.max(a == null ? 0 : a, x)); };
  var lerp = function (a, b, u) { return a + (b - a) * u; };
  var ease = function (u) { u = clamp(u); return u * u * (3 - 2 * u); };

  // Smooth 2-link analytical inverse kinematics (elbow-up) in local panel coords
  function solveIK(bx, by, tx, ty, L1, L2) {
    var dx = tx - bx, dy = ty - by;
    var d = Math.hypot(dx, dy);
    var maxD = L1 + L2 - 4;
    if (d > maxD) { dx *= maxD / d; dy *= maxD / d; d = maxD; }
    if (d < 40) d = 40;
    var cosA = clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1);
    var baseAng = Math.atan2(dy, dx);
    var elbowAng = baseAng - Math.acos(cosA); // elbow arches cleanly above
    var ex = bx + Math.cos(elbowAng) * L1;
    var ey = by + Math.sin(elbowAng) * L1;
    return { ex: ex, ey: ey, wx: bx + dx, wy: by + dy, ang: Math.atan2(by + dy - ey, bx + dx - ex) };
  }

  // Commanded end-effector path parameter s in [0, 1] -> local panel coordinates (panel is 800x610)
  function pathPoint(s) {
    // Graceful arc from left staging area toward target object on the right
    var x = lerp(195, 595, s);
    var y = lerp(420, 345, s) - Math.sin(s * Math.PI) * 115;
    return [x, y];
  }

  // Compute commanded parameter s_cmd(t) and prior-drifted parameter s_prior(t)
  function evalState(t) {
    var phase, p, sCmd, sPrior, driftMag, gripCmd;
    if (t < 4.0) {
      // Phase 0: REACH — both follow smoothly (looks almost identical!)
      phase = 0;
      p = t / 4.0;
      sCmd = ease(clamp(p / 0.85)) * 0.62;
      sPrior = sCmd + Math.sin(p * Math.PI) * 0.012;
      driftMag = Math.abs(sPrior - sCmd);
      gripCmd = 1.0; // open
    } else if (t < 8.0) {
      // Phase 1: COUNTERFACTUAL HALT — command freezes at s=0.62, video prior keeps drifting forward toward grasp!
      phase = 1;
      p = (t - 4.0) / 4.0;
      sCmd = 0.62;
      var driftEase = ease(clamp(p / 0.82));
      sPrior = 0.62 + 0.34 * driftEase; // stubbornly finishes reaching the cup!
      driftMag = sPrior - sCmd;
      gripCmd = 1.0;
    } else {
      // Phase 2: REVERSE — command pulls cleanly back from 0.62 -> 0.0; video prior lags & drifts forward/uncertain!
      phase = 2;
      p = (t - 8.0) / 4.0;
      var rev = ease(clamp(p / 0.82));
      sCmd = lerp(0.62, 0.0, rev);
      // Prior initially resists reversal, slowly snaps back only near end for clean loop
      var snapBack = ease(clamp((p - 0.55) / 0.42));
      var stubborn = lerp(0.96, 0.56, ease(clamp(p / 0.65)));
      sPrior = lerp(stubborn, 0.0, snapBack);
      driftMag = Math.abs(sPrior - sCmd);
      gripCmd = 1.0;
    }
    return { phase: phase, p: p, sCmd: sCmd, sPrior: sPrior, driftMag: driftMag, gripCmd: gripCmd };
  }

  function txt(g, s, x, y, font, color, align) {
    g.font = font;
    g.fillStyle = color;
    g.textAlign = align || 'left';
    g.fillText(s, x, y);
  }

  function roundRect(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.lineTo(x + w - r, y);
    g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r);
    g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    g.lineTo(x + r, y + h);
    g.quadraticCurveTo(x, y + h, x, y + h - r);
    g.lineTo(x, y + r);
    g.quadraticCurveTo(x, y, x + r, y);
    g.closePath();
  }

  function drawArm(g, ox, oy, bx, by, tx, ty, strokeCol, jointFill, alpha, openGrip) {
    var ik = solveIK(bx, by, tx, ty, 245, 225);
    g.save();
    g.globalAlpha = alpha;
    g.lineCap = 'round';
    g.lineJoin = 'round';

    // Base pedestal
    g.fillStyle = '#FFFFFF';
    g.strokeStyle = strokeCol;
    g.lineWidth = 3;
    roundRect(g, ox + bx - 30, oy + by - 12, 60, 44, 6);
    g.fill();
    g.stroke();

    // Link 1 & Link 2 (architectural double-line arm)
    g.strokeStyle = strokeCol;
    g.lineWidth = 14;
    g.beginPath();
    g.moveTo(ox + bx, oy + by);
    g.lineTo(ox + ik.ex, oy + ik.ey);
    g.lineTo(ox + ik.wx, oy + ik.wy);
    g.stroke();

    g.strokeStyle = '#FFFFFF';
    g.lineWidth = 7.5;
    g.beginPath();
    g.moveTo(ox + bx, oy + by);
    g.lineTo(ox + ik.ex, oy + ik.ey);
    g.lineTo(ox + ik.wx, oy + ik.wy);
    g.stroke();

    // Parallel jaw gripper at wrist
    var a = ik.ang;
    var nx = -Math.sin(a), ny = Math.cos(a);
    var fx = Math.cos(a), fy = Math.sin(a);
    var spread = openGrip ? 18 : 11;
    var wx = ox + ik.wx, wy = oy + ik.wy;
    g.strokeStyle = strokeCol;
    g.lineWidth = 4.2;
    g.beginPath();
    g.moveTo(wx + nx * spread, wy + ny * spread);
    g.lineTo(wx + nx * spread + fx * 26, wy + ny * spread + fy * 26);
    g.moveTo(wx - nx * spread, wy - ny * spread);
    g.lineTo(wx - nx * spread + fx * 26, wy - ny * spread + fy * 26);
    g.moveTo(wx + nx * spread, wy + ny * spread);
    g.lineTo(wx - nx * spread, wy - ny * spread);
    g.stroke();

    // Joints
    [[bx, by, 10], [ik.ex, ik.ey, 9], [ik.wx, ik.wy, 7]].forEach(function (j) {
      g.fillStyle = jointFill;
      g.strokeStyle = strokeCol;
      g.lineWidth = 3;
      g.beginPath();
      g.arc(ox + j[0], oy + j[1], j[2], 0, Math.PI * 2);
      g.fill();
      g.stroke();
    });

    g.restore();
    return ik;
  }

  function drawPanel(g, ox, oy, pw, ph, mode, st) {
    // Panel frame
    g.fillStyle = '#FFFFFF';
    g.strokeStyle = mode === 'code' ? BLUE : RULE;
    g.lineWidth = mode === 'code' ? 2.4 : 2;
    roundRect(g, ox, oy, pw, ph, 10);
    g.fill();
    g.stroke();

    // Subtle millimeter grid inside panel
    g.save();
    roundRect(g, ox, oy, pw, ph, 10);
    g.clip();
    g.strokeStyle = GRID;
    g.lineWidth = 1.2;
    for (var gx = ox + 48; gx < ox + pw; gx += 48) {
      g.beginPath(); g.moveTo(gx, oy); g.lineTo(gx, oy + ph); g.stroke();
    }
    for (var gy = oy + 48; gy < oy + ph; gy += 48) {
      g.beginPath(); g.moveTo(ox, gy); g.lineTo(ox + pw, gy); g.stroke();
    }

    // Tabletop surface line
    var tableY = oy + 498;
    g.strokeStyle = INK;
    g.lineWidth = 2.4;
    g.beginPath(); g.moveTo(ox + 36, tableY); g.lineTo(ox + pw - 36, tableY); g.stroke();

    // Target object (minimalist cylinder / mug at x=625 on table)
    var objX = ox + 625, objW = 72, objH = 112, objY = tableY - objH;
    g.fillStyle = mode === 'code' ? BLUE_TINT : '#F8F9FA';
    g.strokeStyle = INK;
    g.lineWidth = 2.5;
    roundRect(g, objX - objW / 2, objY, objW, objH, 6);
    g.fill();
    g.stroke();

    // On Code-Controlled side: crisp 3D-style OBB dashed cage + explicit state tag!
    if (mode === 'code') {
      g.save();
      g.strokeStyle = BLUE;
      g.lineWidth = 1.8;
      g.setLineDash([6, 5]);
      g.strokeRect(objX - objW / 2 - 12, objY - 12, objW + 24, objH + 24);
      g.restore();
      txt(g, 'OBB · μ=0.62', objX, objY - 22, '600 15px ' + MONO, BLUE_DARK, 'center');
    }

    // Full reference path (faint dotted guide)
    g.save();
    g.strokeStyle = '#DADCE0';
    g.lineWidth = 2.4;
    g.setLineDash([6, 7]);
    g.beginPath();
    for (var k = 0; k <= 40; k++) {
      var pt = pathPoint(k / 40);
      if (k === 0) g.moveTo(ox + pt[0], oy + pt[1]);
      else g.lineTo(ox + pt[0], oy + pt[1]);
    }
    g.stroke();
    g.restore();

    // Commanded target point & active commanded trail (Blue)
    var cmdPt = pathPoint(st.sCmd);
    var actPt = mode === 'video' ? pathPoint(st.sPrior) : cmdPt;

    // Draw commanded segment in Blue dashed
    g.save();
    g.strokeStyle = BLUE;
    g.lineWidth = 3.2;
    g.setLineDash([8, 6]);
    g.beginPath();
    for (var j = 0; j <= 30; j++) {
      var u = (j / 30) * st.sCmd;
      var q = pathPoint(u);
      if (j === 0) g.moveTo(ox + q[0], oy + q[1]);
      else g.lineTo(ox + q[0], oy + q[1]);
    }
    g.stroke();
    g.restore();

    // Target reticle ring at commanded end-effector coordinate
    g.strokeStyle = BLUE;
    g.lineWidth = 2.6;
    g.beginPath();
    g.arc(ox + cmdPt[0], oy + cmdPt[1], 16, 0, Math.PI * 2);
    g.stroke();

    // On Video side: show diverging probabilistic ghost fan & red drift error when drifting!
    var isDrifting = mode === 'video' && st.driftMag > 0.03;
    if (isDrifting) {
      // Soft multi-modal uncertainty ghost arms
      drawArm(g, ox, oy, 118, 466, pathPoint(clamp(st.sPrior - 0.08))[0], pathPoint(clamp(st.sPrior - 0.08))[1] - 18, RED, '#FFFFFF', 0.16, true);
      drawArm(g, ox, oy, 118, 466, pathPoint(clamp(st.sPrior + 0.05))[0], pathPoint(clamp(st.sPrior + 0.05))[1] + 14, RED, '#FFFFFF', 0.16, true);

      // Red error tether between commanded point and drifted actual point
      g.save();
      g.strokeStyle = RED;
      g.lineWidth = 3.2;
      g.beginPath();
      g.moveTo(ox + cmdPt[0], oy + cmdPt[1]);
      g.lineTo(ox + actPt[0], oy + actPt[1]);
      g.stroke();
      g.restore();

      // Drift badge floating cleanly above error vector
      var mx = ox + (cmdPt[0] + actPt[0]) / 2;
      var my = oy + Math.min(cmdPt[1], actPt[1]) - 54;
      var driftMm = Math.round(st.driftMag * 340);
      roundRect(g, mx - 96, my - 22, 192, 34, 17);
      g.fillStyle = RED_SOFT;
      g.strokeStyle = RED;
      g.lineWidth = 1.8;
      g.fill();
      g.stroke();
      txt(g, 'DRIFT +' + driftMm + ' mm', mx, my + 1, '600 16px ' + MONO, RED, 'center');
    }

    // Main articulated arm
    var armCol = mode === 'code' ? BLUE_DARK : (isDrifting ? RED : INK);
    var jFill = mode === 'code' ? BLUE_TINT : '#FFFFFF';
    drawArm(g, ox, oy, 118, 466, actPt[0], actPt[1], armCol, jFill, 1.0, true);

    // Code-Controlled lock badge
    if (mode === 'code') {
      var lx = ox + cmdPt[0], ly = oy + cmdPt[1] - 54;
      roundRect(g, lx - 96, ly - 22, 192, 34, 17);
      g.fillStyle = BLUE_TINT;
      g.strokeStyle = BLUE;
      g.lineWidth = 1.8;
      g.fill();
      g.stroke();
      txt(g, 'ERR 0.0 mm · LOCK', lx, ly + 1, '600 15.5px ' + MONO, BLUE_DARK, 'center');
    }

    // Panel top title strip
    g.fillStyle = mode === 'code' ? BLUE_TINT : '#F8F9FA';
    g.fillRect(ox, oy, pw, 56);
    g.strokeStyle = mode === 'code' ? BLUE_MID : RULE;
    g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(ox, oy + 56); g.lineTo(ox + pw, oy + 56); g.stroke();

    txt(g, mode === 'code' ? 'CODE-CONTROLLED WORLD' : 'CONDITIONED VIDEO WORLD MODEL', ox + 26, oy + 36, '600 20px ' + MONO, mode === 'code' ? BLUE_DARK : INK);
    txt(g, mode === 'code' ? 'physics.step(state, a_t)' : 'p_θ(v_t | v_<t, a_t)', ox + pw - 26, oy + 36, '500 17px ' + MONO, DIM, 'right');

    // Panel bottom live telemetry bar
    var botY = oy + ph - 54;
    g.fillStyle = '#FAFBFD';
    g.fillRect(ox, botY, pw, 54);
    g.strokeStyle = GRID;
    g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(ox, botY); g.lineTo(ox + pw, botY); g.stroke();

    if (mode === 'video') {
      txt(g, 'REALISM: HIGH', ox + 26, botY + 34, '600 16px ' + MONO, INK_2);
      txt(g, isDrifting ? 'CONTROL: OVERRIDDEN' : 'CONTROL: ALIGNED', ox + 240, botY + 34, '600 16px ' + MONO, isDrifting ? RED : DIM);
      txt(g, 'SUCCESS: UNKNOWN', ox + pw - 26, botY + 34, '600 16px ' + MONO, RED, 'right');
    } else {
      txt(g, 'STATE: EXPLICIT', ox + 26, botY + 34, '600 16px ' + MONO, INK_2);
      txt(g, 'CONTROL: DETERMINISTIC', ox + 240, botY + 34, '600 16px ' + MONO, BLUE_DARK);
      txt(g, 'ASSERT: PASS', ox + pw - 26, botY + 34, '600 16px ' + MONO, BLUE, 'right');
    }

    g.restore();
  }

  function draw(g, t) {
    t = ((t % T) + T) % T;
    var st = evalState(t);

    g.fillStyle = '#FFFFFF';
    g.fillRect(0, 0, W, H);
    g.textBaseline = 'alphabetic';

    // Top Header Band
    txt(g, 'Counterfactual Control Test', 96, 102, '600 40px ' + SANS, INK);
    txt(g, 'SAME INITIAL FRAME · SAME COMMAND STREAM', 1824, 98, '500 20px ' + MONO, DIM, 'right');

    // Three synchronized command pills along top timeline
    var cmds = [
      { id: 0, label: '01 · REACH', sub: 'Prior agrees — both look fine' },
      { id: 1, label: '02 · HALT (COUNTERFACTUAL)', sub: 'Video prior drifts; code freezes' },
      { id: 2, label: '03 · REVERSE', sub: 'Video prior resists; code obeys' }
    ];
    cmds.forEach(function (c, i) {
      var x = 96 + i * 586;
      var active = st.phase === i;
      roundRect(g, x, 134, 556, 78, 8);
      g.fillStyle = active ? (i === 0 ? '#F8F9FA' : BLUE_TINT) : '#FFFFFF';
      g.strokeStyle = active ? (i === 0 ? INK : BLUE) : RULE;
      g.lineWidth = active ? 2.2 : 1.5;
      g.fill();
      g.stroke();

      txt(g, c.label, x + 22, 166, '600 19px ' + MONO, active ? (i === 0 ? INK : BLUE_DARK) : DIM);
      txt(g, c.sub, x + 22, 196, '500 17px ' + SANS, active ? INK_2 : '#80868B');

      // Active progress hairline inside pill
      if (active) {
        g.fillStyle = i === 0 ? INK : BLUE;
        g.fillRect(x + 2, 207, Math.round(552 * st.p), 4);
      }
    });

    // Two clean side-by-side panels (840 x 610 each)
    drawPanel(g, 96, 250, 840, 610, 'video', st);
    drawPanel(g, 984, 250, 840, 610, 'code', st);

    // Bottom quiet progress & legend bar
    var py = 932;
    g.strokeStyle = '#E8EAED';
    g.lineWidth = 2;
    g.beginPath(); g.moveTo(96, py); g.lineTo(1824, py); g.stroke();
    g.strokeStyle = BLUE;
    g.lineWidth = 3;
    g.beginPath(); g.moveTo(96, py); g.lineTo(96 + (1728 * t) / T, py); g.stroke();

    // Legend dots below bar
    g.strokeStyle = BLUE; g.lineWidth = 3; g.setLineDash([7, 5]);
    g.beginPath(); g.moveTo(96, 982); g.lineTo(146, 982); g.stroke(); g.setLineDash([]);
    txt(g, 'COMMANDED TRAJECTORY', 160, 988, '500 17px ' + MONO, DIM);

    g.fillStyle = RED; g.beginPath(); g.arc(480, 982, 7, 0, Math.PI * 2); g.fill();
    txt(g, 'PROBABILISTIC PRIOR DRIFT', 498, 988, '500 17px ' + MONO, DIM);

    g.fillStyle = BLUE; g.beginPath(); g.arc(870, 982, 7, 0, Math.PI * 2); g.fill();
    txt(g, 'DETERMINISTIC EXECUTION', 888, 988, '500 17px ' + MONO, DIM);

    txt(g, (t).toFixed(1) + 's / ' + T.toFixed(1) + 's', 1824, 988, '500 17px ' + MONO, DIM, 'right');
  }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  Array.prototype.forEach.call(document.querySelectorAll('canvas[data-director="control-sim"]'), function (cv) {
    var t = 0, last = null, ok = false, paused = false, seen = true, raf = 0;
    var still = function () { return reduce && reduce.matches; };

    function paint() {
      var g = cv.getContext('2d');
      g.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
      draw(g, still() ? STILL : t);
    }
    function size() {
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(cv.clientWidth * dpr);
      if (w && w !== cv.width) {
        cv.width = w;
        cv.height = Math.round(w * H / W);
      }
      if (ok) paint();
    }
    function tick(now) {
      raf = 0;
      if (!ok || paused || !seen || still()) { last = null; return; }
      if (last != null) t = (t + (now - last) / 1000) % T;
      last = now;
      paint();
      raf = requestAnimationFrame(tick);
    }
    function go() { if (!raf) raf = requestAnimationFrame(tick); }
    function toggle() {
      paused = !paused;
      cv.setAttribute('aria-pressed', paused ? 'true' : 'false');
      if (!paused) go();
    }

    cv.tabIndex = 0;
    cv.setAttribute('aria-pressed', 'false');
    cv.addEventListener('click', toggle);
    cv.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); }
    });
    if (reduce && reduce.addEventListener) reduce.addEventListener('change', function () { paint(); go(); });
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (es) {
        seen = es[0].isIntersecting;
        if (seen) go();
      }).observe(cv);
    }
    if (window.ResizeObserver) new ResizeObserver(size).observe(cv);
    else window.addEventListener('resize', size);

    var ready = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    ready.then(function () { ok = true; size(); paint(); go(); });
  });
})();
