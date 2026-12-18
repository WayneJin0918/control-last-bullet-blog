(function () {
  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }
  ready(function () {
    setupCites();
    setupParadigm();
    setupStack();
    setupBib();
    setupToc();
  });
})();

function setupCites() {
  var tip = document.createElement("div");
  tip.className = "cite-tip";
  document.body.appendChild(tip);

  function hide() {
    tip.classList.remove("on");
  }

  document.querySelectorAll("a.cite").forEach(function (a) {
    var href = a.getAttribute("href") || "";
    var id = href.startsWith("#ref-")
      ? href
      : a.textContent.trim()
        ? "#ref-" + a.textContent.trim()
        : "";
    var li = id ? document.querySelector(id) : null;
    var text = li ? li.textContent.replace(/\s+/g, " ").trim() : "";

    a.addEventListener("mouseenter", function (ev) {
      if (!text) return;
      tip.textContent = text;
      tip.classList.add("on");
      var r = ev.target.getBoundingClientRect();
      var left = Math.min(r.left, window.innerWidth - 380);
      tip.style.left = Math.max(12, left) + "px";
      tip.style.top = r.bottom + 8 + "px";
    });
    a.addEventListener("mouseleave", hide);

    a.addEventListener("click", function (ev) {
      if (!li) return;
      ev.preventDefault();
      document.querySelectorAll(".refs li.flash").forEach(function (n) {
        n.classList.remove("flash");
      });
      li.classList.add("flash");
      li.scrollIntoView({ behavior: "smooth", block: "center" });
      history.replaceState(null, "", id);
      setTimeout(function () {
        li.classList.remove("flash");
      }, 1600);
    });
  });
}

function setupParadigm() {
  document.querySelectorAll(".fig-paradigm").forEach(function (fig) {
    var buttons = fig.querySelectorAll(".see-toggle button");
    var note = fig.querySelector(".see-note");
    var panels = fig.querySelectorAll("[data-panel]");
    var notes = {
      video: fig.dataset.noteVideo || "",
      code: fig.dataset.noteCode || "",
    };

    function setMode(mode) {
      fig.dataset.mode = mode;
      buttons.forEach(function (b) {
        b.classList.toggle("on", b.dataset.mode === mode);
      });
      panels.forEach(function (p) {
        p.hidden = p.dataset.panel !== mode;
      });
      if (note) note.textContent = notes[mode];
    }

    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        setMode(b.dataset.mode);
      });
    });
    setMode(fig.dataset.mode || "video");
  });
}

function setupStack() {
  document.querySelectorAll(".fig-stack").forEach(function (fig) {
    var items = fig.querySelectorAll(".stack li");
    items.forEach(function (li) {
      li.addEventListener("click", function () {
        items.forEach(function (n) {
          n.classList.toggle("on", n === li);
        });
      });
    });
  });
}

function setupBib() {
  document.querySelectorAll(".bib-copy").forEach(function (btn) {
    var box = btn.closest(".bib");
    var code = box ? box.querySelector("code") : null;
    if (!code) return;
    var label = btn.textContent;
    btn.addEventListener("click", function () {
      navigator.clipboard.writeText(code.textContent).then(function () {
        btn.textContent = "Copied";
        setTimeout(function () {
          btn.textContent = label;
        }, 1200);
      });
    });
  });
}

function setupToc() {
  var links = Array.prototype.slice.call(document.querySelectorAll(".toc a"));
  if (!links.length) return;
  var secs = links
    .map(function (a) {
      return { a: a, el: document.querySelector(a.getAttribute("href")) };
    })
    .filter(function (s) {
      return s.el;
    });

  function sync() {
    var cur = secs[0];
    secs.forEach(function (s) {
      if (s.el.getBoundingClientRect().top <= 140) cur = s;
    });
    links.forEach(function (a) {
      a.classList.toggle("on", cur && a === cur.a);
    });
  }
  document.addEventListener("scroll", sync, { passive: true });
  sync();
}
