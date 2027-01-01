/* ============================================================
   Armaan FinMitra — 3D depth layer  (afm-3d.js)
   Adds: pointer tilt + glare on cards, scroll reveal in 3D,
   hero parallax + orbit rings, stat count-up, header lift.
   Vanilla JS, ~4 KB, no dependencies. Safe if it fails to load
   (nothing is hidden or broken without it).
   ============================================================ */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  var header = d.querySelector('header');

  /* 1 — hero floor + orbit rings (home page only) */
  var hero = d.querySelector('.hero');
  if (hero && !hero.querySelector('.afm-floor')) {
    var fl = d.createElement('div');
    fl.className = 'afm-floor';
    fl.setAttribute('aria-hidden', 'true');
    hero.insertBefore(fl, hero.firstChild);
  }
  var portrait = d.querySelector('.portrait');
  if (portrait && !portrait.querySelector('.afm-orbit')) {
    var ob = d.createElement('div');
    ob.className = 'afm-orbit';
    ob.setAttribute('aria-hidden', 'true');
    ob.innerHTML = '<i></i><i></i><i></i>';
    portrait.appendChild(ob);
  }

  /* 2 — pointer tilt on cards */
  var TILT = '.ins,.loan,.adv,.step,.svc,.stat,.tok,.form,.crow';
  var tilt = [].slice.call(d.querySelectorAll(TILT));
  tilt.forEach(function (el) {
    el.classList.add('tilt-on');
    if (!el.querySelector('.glare')) {
      var g = d.createElement('span');
      g.className = 'glare';
      g.setAttribute('aria-hidden', 'true');
      el.appendChild(g);
    }
    if (reduce || !fine) return;
    var raf = null, px = 0, py = 0;
    function draw() {
      raf = null;
      var r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var cx = (px - r.left) / r.width, cy = (py - r.top) / r.height;
      el.style.setProperty('--ry', ((cx - 0.5) * 14).toFixed(2) + 'deg');
      el.style.setProperty('--rx', ((0.5 - cy) * 12).toFixed(2) + 'deg');
      el.style.setProperty('--mx', (cx * 100).toFixed(1) + '%');
      el.style.setProperty('--my', (cy * 100).toFixed(1) + '%');
    }
    el.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      px = e.clientX; py = e.clientY;
      el.classList.add('is-tilting');
      if (!raf) raf = requestAnimationFrame(draw);
    });
    function reset() {
      el.classList.remove('is-tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    }
    el.addEventListener('pointerleave', reset);
    el.addEventListener('pointercancel', reset);
  });

  /* 3 — scroll reveal in 3D */
  var REVEAL = '.sec-head,.hero h1,.hero .lede,.hero__cta,.about__img,.vidgroup,' +
               '.blk,.pg h1,.pg .lede,.contact__grid>*,.faq__list,.note';
  var seen = [];
  function add(el) { if (el && seen.indexOf(el) < 0) seen.push(el); }
  [].slice.call(d.querySelectorAll(REVEAL)).forEach(add);
  tilt.forEach(add);

  if (reduce || !('IntersectionObserver' in window)) {
    seen.forEach(function (el) { el.classList.add('rv', 'in'); });
  } else {
    seen.forEach(function (el) { el.classList.add('rv'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        var i = 0, s = el.previousElementSibling;
        while (s) { if (s.classList.contains('rv')) i++; s = s.previousElementSibling; }
        if (i) {
          el.style.transitionDelay = Math.min(i, 6) * 65 + 'ms';
          setTimeout(function () { el.style.transitionDelay = ''; }, 1300);
        }
        el.classList.add('in');
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    seen.forEach(function (el) { io.observe(el); });
  }

  /* 4 — stat numbers count up once when seen */
  var statNums = [].slice.call(d.querySelectorAll('.stat b'));
  if (statNums.length && !reduce && 'IntersectionObserver' in window) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io2.unobserve(el);
        var m = /(\d[\d,]*)(.*)/.exec(el.textContent);
        if (!m) return;
        var target = parseInt(m[1].replace(/,/g, ''), 10), tail = m[2] || '', t0 = null;
        el.textContent = '0' + tail;
        function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / 900, 1);
          var e = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * e) + tail;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    statNums.forEach(function (el) { io2.observe(el); });
  }

  /* 5 — pointer parallax + scroll depth + header lift */
  if (!reduce) {
    var ptx = 0, pty = 0, prun = false;
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      ptx = (e.clientX / window.innerWidth - 0.5) * 2;
      pty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (prun) return;
      prun = true;
      requestAnimationFrame(function () {
        prun = false;
        root.style.setProperty('--px', ptx.toFixed(3));
        root.style.setProperty('--py', pty.toFixed(3));
      });
    }, { passive: true });
  }
  var srun = false;
  window.addEventListener('scroll', function () {
    if (srun) return;
    srun = true;
    requestAnimationFrame(function () {
      srun = false;
      var y = window.pageYOffset || root.scrollTop || 0;
      root.style.setProperty('--sy', Math.min(y / 700, 1).toFixed(3));
      if (header) header.classList.toggle('is-stuck', y > 10);
    });
  }, { passive: true });
  /* 6 — touch: tap a flip card to turn it over */
  if (!fine) {
    [].slice.call(d.querySelectorAll('.ins.flip')).forEach(function (el) {
      el.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('a')) return;
        el.classList.toggle('is-flipped');
      });
    });
  }

  /* 7 — EMI calculator */
  var cAmt = d.getElementById('cAmt');
  if (cAmt) {
    var cRate = d.getElementById('cRate'), cYrs = d.getElementById('cYrs');
    var oAmt = d.getElementById('cAmtOut'), oRate = d.getElementById('cRateOut'), oYrs = d.getElementById('cYrsOut');
    var eEmi = d.getElementById('cEmi'), eInt = d.getElementById('cInt'), eTot = d.getElementById('cTot');
    function inr(x) {
      x = Math.round(x);
      var s = String(x), last3 = s.slice(-3), rest = s.slice(0, -3), parts = [];
      while (rest.length > 2) { parts.unshift(rest.slice(-2)); rest = rest.slice(0, -2); }
      if (rest) parts.unshift(rest);
      return '\u20b9' + parts.join(',') + (parts.length ? ',' : '') + last3;
    }
    function fill(el) {
      var p = (el.value - el.min) / (el.max - el.min) * 100;
      el.style.setProperty('--p', p.toFixed(1) + '%');
    }
    function run() {
      var P = +cAmt.value, annual = +cRate.value, yrs = +cYrs.value;
      var r = annual / 1200, n = yrs * 12;
      var emi = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
      var total = emi * n;
      oAmt.textContent = inr(P);
      oRate.textContent = annual + '%';
      oYrs.textContent = yrs + (yrs === 1 ? ' year' : ' years');
      eEmi.textContent = inr(emi);
      eInt.textContent = inr(total - P);
      eTot.textContent = inr(total);
      fill(cAmt); fill(cRate); fill(cYrs);
    }
    [cAmt, cRate, cYrs].forEach(function (el) { el.addEventListener('input', run); });
    run();
  }

  /* 8 — video coverflow rail */
  [].slice.call(d.querySelectorAll('#videos .vids')).forEach(function (rail) {
    var cards = [].slice.call(rail.children).filter(function (c) { return c.classList.contains('vid'); });
    if (!cards.length) return;
    var nav = d.createElement('div');
    nav.className = 'rail-nav';
    var prev = d.createElement('button'), next = d.createElement('button');
    prev.type = next.type = 'button';
    prev.setAttribute('aria-label', 'Previous video');
    next.setAttribute('aria-label', 'Next video');
    prev.textContent = '\u2039'; next.textContent = '\u203a';
    nav.appendChild(prev); nav.appendChild(next);
    rail.parentNode.insertBefore(nav, rail);
    function go(dir) {
      rail.scrollBy({ left: dir * (cards[0].offsetWidth + 18), behavior: reduce ? 'auto' : 'smooth' });
    }
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    if (reduce) return;
    var raf2 = null;
    function paint() {
      raf2 = null;
      var mid = rail.scrollLeft + rail.clientWidth / 2;
      var half = rail.clientWidth / 2 || 1;
      cards.forEach(function (c) {
        var dc = (c.offsetLeft + c.offsetWidth / 2 - mid) / half;
        dc = Math.max(-1.6, Math.min(1.6, dc));
        var a = Math.min(Math.abs(dc), 1);
        c.style.setProperty('--crot', (dc * -26).toFixed(2) + 'deg');
        c.style.setProperty('--csc', (1 - a * 0.14).toFixed(3));
      });
    }
    rail.addEventListener('scroll', function () { if (!raf2) raf2 = requestAnimationFrame(paint); }, { passive: true });
    window.addEventListener('resize', paint);
    paint();
  });

  /* 9 — page-to-page transition fallback (browsers without View Transitions) */
  if (!('startViewTransition' in d) && !reduce) {
    d.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.target || a.hasAttribute('download')) return;
      var url;
      try { url = new URL(a.href, location.href); } catch (err) { return; }
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return;
      e.preventDefault();
      d.body.classList.add('afm-leave');
      setTimeout(function () { location.href = url.href; }, 200);
    });
  }
})();
