/* ===== LUMIVISTA – main.js ===== */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* sticky header shadow */
  var header = document.querySelector('.site-header');
  function onScroll() { header && header.classList.toggle('scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* mobile menu */
  var btn = document.querySelector('.menu-btn'), links = document.querySelector('.nav-links');
  if (btn && links) {
    btn.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { links.classList.remove('open'); btn.setAttribute('aria-expanded', false); }
    });
  }

  /* reveal on scroll */
  var rev = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12 });
    rev.forEach(function (el) { io.observe(el); });
  } else { rev.forEach(function (el) { el.classList.add('in'); }); }

  /* number counters: <b data-count="120" data-prefix="+" data-suffix="%"> */
  var counters = document.querySelectorAll('[data-count]');
  function run(el) {
    var to = parseFloat(el.dataset.count), p = el.dataset.prefix || '', s = el.dataset.suffix || '';
    if (reduce) { el.textContent = p + to + s; return; }
    var t0 = null, dur = 1400;
    (function step(t) {
      if (!t0) t0 = t;
      var k = Math.min((t - t0) / dur, 1);
      el.textContent = p + Math.round(to * (1 - Math.pow(1 - k, 3))) + s;
      if (k < 1) requestAnimationFrame(step);
    })(performance.now());
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { run(e.target); co.unobserve(e.target); } });
    }, { threshold: .5 });
    counters.forEach(function (c) { co.observe(c); });
  } else { counters.forEach(run); }

  /* portfolio filter – instant, no reload; supports #hash e.g. work.html#Packaging */
  var fbar = document.querySelector('.filters');
  if (fbar) {
    var items = document.querySelectorAll('.work[data-cat]');
    function apply(cat) {
      fbar.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b.dataset.filter === cat); });
      items.forEach(function (it) {
        var cats = it.dataset.cat.split('|');
        it.classList.toggle('hide', cat !== 'All' && cats.indexOf(cat) === -1);
      });
    }
    fbar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      apply(b.dataset.filter);
    });
    var h = decodeURIComponent(location.hash.slice(1));
    if (h && fbar.querySelector('[data-filter="' + h + '"]')) apply(h);
  }

  /* lazy video facade: click thumbnail -> load privacy-friendly embed */
  document.querySelectorAll('.video[data-yt]').forEach(function (v) {
    v.addEventListener('click', function () {
      var id = v.dataset.yt;
      if (!id || id.indexOf('TO_BE') === 0) { alert('Video link: [TO BE PROVIDED]'); return; }
      v.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id +
        '?autoplay=1&rel=0" title="Lumivista video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
    });
  });

  /* contact form validation + success message */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.website && form.website.value) return;           // honeypot spam trap
      var ok = true;
      form.querySelectorAll('[required]').forEach(function (f) {
        var bad = !f.value.trim() ||
          (f.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value)) ||
          (f.name === 'phone' && f.value.replace(/\D/g, '').length < 10);
        f.classList.toggle('err', bad); if (bad) ok = false;
      });
      if (!ok) { var first = form.querySelector('.err'); first && first.focus(); return; }

      /* TODO: connect a backend. Example (Formspree / your API):
         fetch('https://formspree.io/f/YOUR_ID', {method:'POST', body:new FormData(form), headers:{Accept:'application/json'}}) */
      form.reset();
      var s = document.getElementById('form-success'); s.classList.add('show'); s.focus();
    });
    form.addEventListener('input', function (e) { e.target.classList.remove('err'); });
  }

  /* cookie notice */
  var ck = document.querySelector('.cookie');
  if (ck) {
    var saved; try { saved = localStorage.getItem('lv-cookie'); } catch (x) {}
    if (!saved) ck.classList.add('show');
    ck.addEventListener('click', function (e) {
      var c = e.target.dataset.choice; if (!c) return;
      try { localStorage.setItem('lv-cookie', c); } catch (x) {}
      ck.classList.remove('show');
    });
  }
})();
