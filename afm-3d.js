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
  var TILT = '.ins,.loan,.adv,.vid,.step,.svc,.stat,.tok,.form,.crow';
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
})();
