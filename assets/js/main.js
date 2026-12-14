/* Dr. Hatem El Nady Center: small vanilla JS (no libraries)
   - WhatsApp links with a prefilled message (per service)
   - mobile menu, sticky header shadow, active nav link while scrolling
   - reveal on scroll, today's row in the hours table, reviews slider
   - colour version switch (?theme=navy / ?theme=plum), preview only
*/
(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  root.classList.remove('no-js');

  /* ---- Site config: edit here (later: WordPress Customizer / ACF options) ---- */
  var SITE = {
    whatsapp: '201015897227',
    messages: {
      ar: { base: 'السلام عليكم، أريد حجز موعد في مركز د. حاتم النادي', service: ' بخصوص: ' },
      en: { base: 'Hello, I would like to book an appointment at Dr. Hatem El Nady Center', service: ' for: ' }
    },
    themeColor: { blue: '#0F2A4A', navy: '#0B2545', plum: '#22163A' }
  };

  var lang = root.lang === 'en' ? 'en' : 'ar';
  var msg = SITE.messages[lang];

  /* ---- WhatsApp links: <a data-wa> (generic) or <a data-wa="Service name"> ---- */
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    var service = a.getAttribute('data-wa');
    var text = msg.base + (service ? msg.service + service : '') + (lang === 'en' ? '.' : '');
    a.href = 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(text);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* ---- Mobile menu (off-canvas drawer) ---- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var navClose = document.querySelector('.nav__close');
  var header = document.querySelector('.site-header');
  function isOpen() { return body.classList.contains('nav-open'); }
  function openNav() {
    body.classList.add('nav-open');
    toggle.setAttribute('aria-expanded', 'true');
    if (navClose) setTimeout(function () { navClose.focus(); }, 50);
  }
  function closeNav(returnFocus) {
    if (!isOpen()) return;
    body.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) toggle.focus();
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () { if (isOpen()) closeNav(true); else openNav(); });
    if (navClose) navClose.addEventListener('click', function () { closeNav(true); });
    // The dimmed backdrop is the header's ::before, so a click on it targets the header itself
    if (header) header.addEventListener('click', function (e) { if (e.target === header) closeNav(true); });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { closeNav(false); }); });
    document.addEventListener('keydown', function (e) {
      if (!isOpen()) return;
      if (e.key === 'Escape') { closeNav(true); return; }
      if (e.key !== 'Tab') return;
      // Keep keyboard focus inside the open drawer
      var items = nav.querySelectorAll('a[href], button');
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 1180) closeNav(false); });
  }

  /* ---- Shadow on the sticky bar once the page scrolls ---- */
  function onScroll() { body.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Active nav link for the section in view ---- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__link[href^="#"]'));
  if ('IntersectionObserver' in window && links.length) {
    var byId = {};
    links.forEach(function (l) { byId[l.getAttribute('href').slice(1)] = l; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) { l.classList.remove('is-active'); l.removeAttribute('aria-current'); });
        var l = byId[en.target.id];
        if (l) { l.classList.add('is-active'); l.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---- Reveal on scroll ---- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---- Highlight today in hours table (data-day = 0 Sunday … 6 Saturday) ---- */
  var row = document.querySelector('.hours tr[data-day="' + new Date().getDay() + '"]');
  if (row) {
    row.classList.add('is-today');
    var th = row.querySelector('th');
    if (th) th.setAttribute('data-today', lang === 'en' ? 'Today' : 'اليوم');
  }

  /* ---- Reviews slider buttons (direction-aware for RTL) ---- */
  var track = document.querySelector('.reviews__track');
  if (track) {
    var rtl = (root.dir || '').toLowerCase() === 'rtl';
    document.querySelectorAll('.slider-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var card = track.querySelector('.review-card');
        var step = card ? card.getBoundingClientRect().width + 22 : track.clientWidth;
        var forward = b.getAttribute('data-dir') === 'next' ? 1 : -1;
        track.scrollBy({ left: step * forward * (rtl ? -1 : 1), behavior: 'smooth' });
      });
    });
  }

  /* ---- Colour version (blue default, ?theme=navy or ?theme=plum). Preview helper: remove for launch ---- */
  function currentTheme() { var t = root.getAttribute('data-theme'); return SITE.themeColor[t] ? t : 'blue'; }
  function syncTheme() {
    var t = currentTheme();
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', SITE.themeColor[t]);
    // keep the colour when switching language
    document.querySelectorAll('a[hreflang]').forEach(function (a) {
      var base = a.getAttribute('href').split('?')[0];
      a.setAttribute('href', t === 'blue' ? base : base + '?theme=' + t);
    });
    document.querySelectorAll('[data-set-theme]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-set-theme') === t ? 'true' : 'false');
    });
  }
  document.querySelectorAll('[data-set-theme]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-set-theme');
      if (t === 'blue') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', t);
      try {
        var url = new URL(window.location.href);
        if (t === 'blue') url.searchParams.delete('theme'); else url.searchParams.set('theme', t);
        history.replaceState(null, '', url.toString());
      } catch (e) {}
      syncTheme();
    });
  });
  syncTheme();

  /* ---- Year in footer ---- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
