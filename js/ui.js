(function () {
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  ready(function () {
    setupCites();
    setupFailures();
    setupBib();
    setupToc();
    setupViews();
  });
})();

function setupCites() {
  var tip = document.createElement('div');
  tip.className = 'cite-tip';
  document.body.appendChild(tip);

  function hide() { tip.classList.remove('on'); }

  document.querySelectorAll('a.cite').forEach(function (a) {
    var href = a.getAttribute('href') || '';
    var id = href.startsWith('#ref-') ? href : '';
    var li = id ? document.querySelector(id) : null;
    var text = li ? li.textContent.replace(/\s+/g, ' ').trim() : '';

    a.addEventListener('mouseenter', function (ev) {
      if (!text) return;
      tip.textContent = text;
      tip.classList.add('on');
      var r = ev.target.getBoundingClientRect();
      var left = Math.min(r.left, window.innerWidth - 380);
      tip.style.left = Math.max(12, left) + 'px';
      tip.style.top = r.bottom + 8 + 'px';
    });
    a.addEventListener('mouseleave', hide);

    a.addEventListener('click', function (ev) {
      if (!li) return;
      ev.preventDefault();
      document.querySelectorAll('.refs li.flash').forEach(function (n) { n.classList.remove('flash'); });
      li.classList.add('flash');
      li.scrollIntoView({ behavior: 'smooth', block: 'center' });
      history.replaceState(null, '', id);
      setTimeout(function () { li.classList.remove('flash'); }, 1600);
    });
  });
}

function setupFailures() {
  document.querySelectorAll('.failure-list').forEach(function (list) {
    var items = list.querySelectorAll('li');
    items.forEach(function (li) {
      li.addEventListener('click', function () {
        items.forEach(function (n) { n.classList.toggle('on', n === li); });
      });
    });
  });
}

function setupBib() {
  document.querySelectorAll('.bib-copy').forEach(function (btn) {
    var box = btn.closest('.bib');
    var code = box ? box.querySelector('code') : null;
    if (!code) return;
    var label = btn.textContent;
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(code.textContent).then(function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = label; }, 1200);
      });
    });
  });
}

function setupToc() {
  var links = Array.prototype.slice.call(document.querySelectorAll('.ar-toc a'));
  if (!links.length) return;
  var secs = links
    .map(function (a) { return { a: a, el: document.querySelector(a.getAttribute('href')) }; })
    .filter(function (s) { return s.el; });

  function sync() {
    var cur = secs[0];
    secs.forEach(function (s) {
      if (s.el.getBoundingClientRect().top <= 140) cur = s;
    });
    links.forEach(function (a) { a.classList.toggle('on', cur && a === cur.a); });
  }
  document.addEventListener('scroll', sync, { passive: true });
  sync();
}

function setupViews() {
  var nodes = document.querySelectorAll('[data-views]');
  if (!nodes.length) return;
  var byKey = {};
  nodes.forEach(function (el) {
    var key = el.getAttribute('data-views-key') || 'control-last-bullet';
    if (!byKey[key]) byKey[key] = { nodes: [], hit: false };
    byKey[key].nodes.push(el);
    if (el.getAttribute('data-views') === 'hit') byKey[key].hit = true;
  });
  Object.keys(byKey).forEach(function (key) {
    var group = byKey[key];
    var sessionKey = 'blog-views-' + key + '-viewed';
    var endpoint = group.hit && !sessionStorage.getItem(sessionKey) ? 'hit' : 'get';
    fetch('https://abacus.jasoncameron.dev/' + endpoint + '/waynejin0918/' + encodeURIComponent(key))
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (typeof data.value !== 'number') return;
        if (endpoint === 'hit') sessionStorage.setItem(sessionKey, '1');
        var text = String(data.value).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        group.nodes.forEach(function (el) {
          var label = el.getAttribute('data-views-label');
          el.textContent = label ? text + ' ' + label : text;
        });
      })
      .catch(function () {});
  });
}
