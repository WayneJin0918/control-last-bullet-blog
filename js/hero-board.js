/* Hero Isometric 8x8 Board Animation (Blue Edition, after wenhaochai.com/blogs/swe-pretrain.html)
   Live 1920x1080 retina canvas illustrating the 4 capability strata of embodied world models on an 8x8 board
   (16 isometric blocks per stratum: Appearance -> Coarse Motion -> Off-Screen State -> Contact Physics).
   Click or press Space/Enter to pause/resume. */
(function () {
  'use strict';

  var W = 1920, H = 1080;
  var INK = '#131215';
  var DIM = 'rgba(19, 18, 21, 0.58)';
  var GREY = 'rgba(19, 18, 21, 0.42)';
  var LW = 2.6;
  var SANS = '"Hanken Grotesk", "Instrument Sans", "Inter", sans-serif';
  var MONO = '"JetBrains Mono", ui-monospace, monospace';

  var clamp = function (u) { return Math.min(1, Math.max(0, u)); };
  var lerp = function (a, b, u) { return a + (b - a) * u; };
  var ease = function (u) { u = clamp(u); return u * u * (3 - 2 * u); };
  var bump = function (u) { return u <= 0 || u >= 1 ? 0 : Math.pow(Math.sin(Math.PI * u), 2); };
  var back = function (u) { u = clamp(u) - 1; return 1 + u * u * (2.7 * u + 1.7); };

  // Isometric projection centered cleanly below y=392 header band (top-most y=433, bottom-most y=976)
  var EX = [1.0, 0.21];
  var EY = [0.58, -0.30];
  var O = [380, 805];
  var P = function (x, y, z) {
    return [O[0] + x * EX[0] + y * EY[0], O[1] + x * EX[1] + y * EY[1] - (z || 0)];
  };

  function rangeList(a, b) {
    var out = [];
    for (var i = a; i < b; i++) out.push(i);
    return out;
  }

  // Four clean capability strata (16 blocks each -> 1/4, 2/4, 3/4, 4/4)
  var STAGES = [
    { label: 'VIDEO PRIOR', sub: 'I2V · Soft text', count: 1, color: '#8AB4F8', tiles: rangeList(0, 16) },
    { label: 'ACTION VIDEO', sub: 'EEF / Pose cond', count: 2, color: '#4285F4', tiles: rangeList(0, 32) },
    { label: 'CODE + RENDER', sub: 'State dict + OBB', count: 3, color: '#1A73E8', tiles: rangeList(0, 48) },
    { label: 'CODE + PHYSICS', sub: 'Real-to-Sim twins', count: 4, color: '#0B57D0', tiles: rangeList(0, 64) }
  ];

  // 120 BPM beat-aligned timeline (15.6s seamless loop)
  var E = [1.8, 5.0, 8.6, 12.2];
  var WIN = [0.85, 1.15, 1.45, 1.75];
  var RISE = 0.42, SINK = 0.40;
  var PITCH = 104, TILE = 86, ZS = 10, ZB = 122;
  var TE = 14.7, T = 15.6, STILL = 13.0;

  function order(ids) {
    return ids.slice().sort(function (a, b) {
      return Math.floor(a / 8) - Math.floor(b / 8) || (a % 8) - (b % 8);
    });
  }

  var UP = STAGES.map(function (st) { return order(st.tiles); });
  var DT = UP.map(function (u, k) { return u.length > 1 ? WIN[k] / (u.length - 1) : 0; });
  var tUp = function (k, j) { return E[k] - (UP[k].length - 1 - j) * DT[k]; };
  var S = STAGES.map(function (_, k) { return tUp(k, 0) - SINK - 0.12; });

  var SW = [];
  for (var i = 0; i < 64; i++) SW.push([]);
  STAGES.forEach(function (st, k) {
    if (k > 0) {
      STAGES[k - 1].tiles.forEach(function (id) { SW[id].push([S[k], 0, k - 1]); });
    }
    UP[k].forEach(function (id, j) { SW[id].push([tUp(k, j), 1, k]); });
  });
  STAGES[3].tiles.forEach(function (id) { SW[id].push([TE, 0, 3]); });

  function tileState(id, t) {
    var last = null, on = 0, stIdx = 0;
    SW[id].forEach(function (ev) {
      if (t >= ev[0]) { last = ev; on = ev[1]; stIdx = ev[2]; }
    });
    if (!last) return [ZS, 0, 0, 0];
    var u = t - last[0];
    if (last[1]) return [lerp(ZS, ZB, back(u / RISE)), 1, on, stIdx];
    return [lerp(ZB, ZS, ease(u / SINK)), u < SINK ? 1 : 0, on, stIdx];
  }

  function stageAt(t) {
    var k = 0;
    STAGES.forEach(function (_, j) { if (j && t >= S[j]) k = j; });
    return t >= TE ? 0 : k;
  }

  function poly(g, pts, fill, op) {
    g.beginPath();
    g.moveTo(pts[0][0], pts[0][1]);
    for (var q = 1; q < pts.length; q++) g.lineTo(pts[q][0], pts[q][1]);
    g.closePath();
    g.globalAlpha = op;
    g.fillStyle = fill;
    g.fill();
    g.globalAlpha = 1;
    g.stroke();
  }

  function drawBox(g, x0, x1, y0, y1, z1, fill, op) {
    poly(g, [P(x0, y0, 0), P(x1, y0, 0), P(x1, y0, z1), P(x0, y0, z1)], fill, op);
    poly(g, [P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)], fill, op);
    poly(g, [P(x1, y0, 0), P(x1, y1, 0), P(x1, y1, z1), P(x1, y0, z1)], fill, op);
  }

  function txt(g, s, x, y, font, color, align, track) {
    g.font = font;
    g.fillStyle = color;
    g.textAlign = align || 'left';
    if ('letterSpacing' in g) g.letterSpacing = (track || 0) + 'px';
    g.fillText(s, x, y);
    if ('letterSpacing' in g) g.letterSpacing = '0px';
  }

  function draw(g, t) {
    t = Math.min(Math.max(t, 0), T - 1e-6);
    g.fillStyle = '#FFFFFF';
    g.fillRect(0, 0, W, H);

    // Subtle hairline separator under header band
    g.strokeStyle = '#E8EAED';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(110, 392);
    g.lineTo(1810, 392);
    g.stroke();

    // Draw isometric 8x8 board (back row r=7 -> front row r=0)
    g.strokeStyle = INK;
    g.lineWidth = LW;
    g.lineJoin = 'round';
    var lit = 0;
    for (var r = 7; r >= 0; r--) {
      for (var c = 0; c < 8; c++) {
        var id = r * 8 + c;
        var x = c * PITCH;
        var y = r * PITCH;
        var s = tileState(id, t);
        lit += s[2];
        var fill = s[1] ? STAGES[s[3]].color : '#FFFFFF';
        drawBox(g, x, x + TILE, y, y + TILE, s[0], fill, s[1] ? 0.86 : 1.0);
      }
    }

    // Left-edge capability stratum labels
    var k = stageAt(t);
    var bands = [
      { row: 0.5, label: '01 · APPEARANCE', idx: 0 },
      { row: 2.5, label: '02 · COARSE MOTION', idx: 1 },
      { row: 4.5, label: '03 · OFF-SCREEN STATE', idx: 2 },
      { row: 6.5, label: '04 · CONTACT PHYSICS', idx: 3 }
    ];
    bands.forEach(function (b) {
      var pt = P(-26, b.row * PITCH + TILE * 0.5, 0);
      var active = b.idx <= k && t < TE;
      txt(g, b.label, pt[0] - 16, pt[1] + 6, '600 18px ' + MONO, active ? INK : GREY, 'right', 0.6);
    });

    // Top title & counter band
    g.textBaseline = 'alphabetic';
    txt(g, 'From Pixel Priors to Code-Controlled Worlds', 110, 118, '600 40px ' + SANS, INK);
    txt(g, 'FOUR CAPABILITY STRATA · 8×8 BOARD', 1810, 114, '500 22px ' + MONO, DIM, 'right', 1.2);

    var out = t >= TE ? 1 - ease((t - TE) / 0.45) : 1;
    var back0 = t >= TE ? ease((t - TE - 0.45) / 0.3) : 0;

    STAGES.forEach(function (st, j) {
      var x = 110 + j * 435;
      var cur = j === k && (t < TE || back0 > 0);
      var done = !cur && (j < k || t >= TE);

      txt(g, st.label, x + 2, 204, '600 26px ' + MONO, cur && (t < TE || back0 > 0.5) ? INK : GREY, 'left', 0.8);
      txt(g, st.sub, x + 2, 236, '500 20px ' + SANS, cur ? DIM : 'rgba(19,18,21,0.34)', 'left', 0);

      if (!cur && !done) return;
      var val = cur ? String(lit) : String(st.tiles.length);
      var pop = cur ? 1 + 0.08 * bump((t - E[j]) / 0.52) : 1;

      g.save();
      g.globalAlpha = t >= TE ? (cur ? back0 : out) : 1;
      g.translate(x, 344);
      g.scale(pop, pop);
      txt(g, val, 0, 0, '600 96px ' + MONO, cur ? st.color : INK, 'left', -2.0);
      g.font = '600 96px ' + MONO;
      var vw = g.measureText(val).width;
      txt(g, '/64', vw + 10, 0, '500 40px ' + MONO, DIM, 'left', 0);
      g.restore();
    });
  }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  Array.prototype.forEach.call(document.querySelectorAll('canvas[data-director="control-board"]'), function (cv) {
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

    var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    fontsReady.then(function () {
      ok = true;
      size();
      paint();
      go();
    });
  });
})();
