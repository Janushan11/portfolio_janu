(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var GITHUB_SVG = '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------------- Theme ---------------- */
  var themeToggle = $('#themeToggle');
  function syncThemeIcon() {
    var dark = root.classList.contains('dark');
    if (!themeToggle) return;
    themeToggle.querySelector('span').textContent = dark ? 'light_mode' : 'dark_mode';
    themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  syncThemeIcon();
  if (themeToggle) themeToggle.addEventListener('click', function () {
    root.classList.toggle('dark');
    localStorage.setItem('darkMode', root.classList.contains('dark') ? 'enabled' : 'disabled');
    syncThemeIcon();
  });

  /* ---------------- Typing animation ---------------- */
  var typingEl = $('#typingText');
  var roles = ['Full-Stack Developer', 'MERN Stack Developer', 'Spring Boot + React Developer', 'QA Automation · Playwright'];
  if (typingEl && !reduceMotion) {
    var ri = 0, ci = roles[0].length, deleting = true;
    var tick = function () {
      var word = roles[ri];
      ci += deleting ? -1 : 1;
      typingEl.textContent = word.substring(0, ci);
      var delay = deleting ? 40 : 85;
      if (!deleting && ci === word.length) { deleting = true; delay = 2200; }
      else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; delay = 350; }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 2400);
  }

  /* ---------------- Mobile nav ---------------- */
  var menuToggle = $('#menuToggle'), mobileNav = $('#mobileNav'), overlay = $('#navOverlay');
  function setMenu(open) {
    if (!mobileNav) return;
    mobileNav.dataset.open = String(open);
    overlay.dataset.open = String(open);
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { var first = mobileNav.querySelector('a'); if (first) first.focus({ preventScroll: true }); }
    else { menuToggle.focus({ preventScroll: true }); }
  }
  if (menuToggle) menuToggle.addEventListener('click', function () { setMenu(true); });
  if ($('#menuClose')) $('#menuClose').addEventListener('click', function () { setMenu(false); });
  if (overlay) overlay.addEventListener('click', function () { setMenu(false); });
  $$('.mobile-link', mobileNav).forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      e.preventDefault();
      setMenu(false);
      if (target) requestAnimationFrame(function () {
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        history.replaceState(null, '', a.getAttribute('href'));
      });
    });
  });
  window.addEventListener('resize', function () { if (window.innerWidth >= 1024 && mobileNav && mobileNav.dataset.open === 'true') setMenu(false); });

  /* ---------------- Header state, progress, back-to-top ---------------- */
  var header = $('#siteHeader'), progress = $('#scrollProgress'), toTop = $('#backToTop');
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (progress) progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    if (toTop) toTop.classList.toggle('is-visible', y > 600);
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });

  /* ---------------- Active nav link ---------------- */
  var navLinks = $$('.nav-link');
  var sectionIds = navLinks.map(function (a) { return a.getAttribute('href').slice(1); });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + e.target.id;
          a.classList.toggle('is-active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sectionIds.forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
    var hero = document.getElementById('hero');
    if (hero) spy.observe(hero);
  }

  /* ---------------- Projects ---------------- */
  var projects = window.PROJECTS || [];
  var byId = {};
  projects.forEach(function (p) { byId[p.id] = p; });
  var grid = $('#projectGrid');

  function cardHTML(p, i) {
    var fit = p.fit === 'contain' ? 'object-contain p-6 bg-slate-100 dark:bg-ink-900' : 'object-cover';
    var chips = p.stack.slice(0, 4).map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('') +
      (p.stack.length > 4 ? '<span class="chip">+' + (p.stack.length - 4) + '</span>' : '');
    var badge = p.badge ? '<span class="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[0.6875rem] font-semibold text-navy shadow-sm backdrop-blur dark:bg-ink-900/85 dark:text-white">' + esc(p.badge) + '</span>' : '';
    var featured = p.featured ? '<span class="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-primary text-white shadow-glow" title="Featured project"><span class="material-symbols-outlined text-[1rem]" aria-hidden="true">star</span><span class="sr-only">Featured</span></span>' : '';
    var gh = p.github
      ? '<a href="' + esc(p.github) + '" target="_blank" rel="noopener noreferrer" class="btn-ghost btn-sm" aria-label="View ' + esc(p.short) + ' source on GitHub">' + GITHUB_SVG + ' Code</a>'
      : (p.pdf ? '<a href="' + esc(p.pdf) + '" target="_blank" rel="noopener" class="btn-ghost btn-sm" aria-label="Open ' + esc(p.short) + ' PDF"><span class="material-symbols-outlined text-[1.125rem]" aria-hidden="true">picture_as_pdf</span> PDF</a>' : '');
    return '' +
      '<article class="project-card card card-hover group flex flex-col overflow-hidden" data-categories="' + p.categories.join(' ') + '" style="--d:' + ((i % 3) * 70) + 'ms">' +
        '<button type="button" class="relative block aspect-[16/10] overflow-hidden text-left" data-open="' + p.id + '" aria-label="Open details for ' + esc(p.short) + '">' +
          '<img src="' + esc(p.image) + '" alt="' + esc(p.short) + ' preview" class="h-full w-full ' + fit + ' transition duration-500 group-hover:scale-[1.04]" loading="lazy" decoding="async" width="1200" height="750"/>' +
          '<span class="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 transition group-hover:opacity-100"></span>' +
          badge + featured +
        '</button>' +
        '<div class="flex flex-1 flex-col p-6">' +
          '<p class="font-mono text-xs text-slate-500">' + esc(p.period) + '</p>' +
          '<h3 class="mt-2 text-lg font-bold leading-snug">' + esc(p.title) + '</h3>' +
          '<p class="mt-2 line-clamp-3 text-sm leading-relaxed">' + esc(p.summary) + '</p>' +
          '<div class="mt-4 flex flex-wrap gap-1.5">' + chips + '</div>' +
          '<div class="mt-auto flex flex-wrap gap-2 pt-6">' +
            '<button type="button" class="btn-primary btn-sm" data-open="' + p.id + '">Details <span class="material-symbols-outlined text-[1.125rem]" aria-hidden="true">arrow_forward</span></button>' +
            gh +
          '</div>' +
        '</div>' +
      '</article>';
  }

  if (grid && projects.length) {
    grid.insertAdjacentHTML('beforeend', projects.map(cardHTML).join(''));
  }

  // Filtering + "show all"
  var INITIAL = 9, expanded = false, currentFilter = 'all';
  var filterBtns = $$('.filter-btn');
  var moreBtn = $('#showMoreProjects');
  function applyFilter(animate) {
    var cards = $$('.project-card', grid), shown = 0, hiddenByLimit = 0;
    cards.forEach(function (card) {
      var match = currentFilter === 'all' || card.dataset.categories.split(' ').indexOf(currentFilter) !== -1;
      var limited = match && currentFilter === 'all' && !expanded && shown >= INITIAL;
      if (match && !limited) shown++;
      if (limited) hiddenByLimit++;
      var show = match && !limited;
      var wasHidden = card.classList.contains('is-hidden');
      card.classList.toggle('is-hidden', !show);
      if (show && (animate || wasHidden)) {
        card.classList.add('is-visible');
        if (!reduceMotion) { card.classList.remove('is-entering'); void card.offsetWidth; card.classList.add('is-entering'); }
      }
    });
    if (moreBtn) {
      var showBtn = currentFilter === 'all' && (hiddenByLimit > 0 || expanded);
      moreBtn.classList.toggle('hidden', !showBtn);
      moreBtn.setAttribute('aria-expanded', String(expanded));
      moreBtn.querySelector('[data-label]').textContent = expanded ? 'Show fewer projects' : 'Show all projects (' + (hiddenByLimit + shown) + ')';
      moreBtn.querySelector('.material-symbols-outlined').textContent = expanded ? 'expand_less' : 'expand_more';
    }
  }
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentFilter = btn.dataset.filter;
      filterBtns.forEach(function (b) { var on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
      applyFilter(true);
    });
  });
  if (moreBtn) moreBtn.addEventListener('click', function () {
    expanded = !expanded;
    applyFilter(false);
    if (!expanded) document.getElementById('projects').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  });
  if (grid) applyFilter(false);

  // Modal
  var modal = $('#projectModal'), modalBody = $('#modalBody'), lastFocus = null;
  function openModal(id) {
    var p = byId[id]; if (!p || !modal) return;
    lastFocus = document.activeElement;
    var fit = p.fit === 'contain' ? 'object-contain bg-slate-100 p-6 dark:bg-ink-900' : 'object-cover';
    var links = '';
    if (p.github) links += '<a href="' + esc(p.github) + '" target="_blank" rel="noopener noreferrer" class="btn-primary">' + GITHUB_SVG + ' View on GitHub</a>';
    if (p.live) links += '<a href="' + esc(p.live) + '" target="_blank" rel="noopener noreferrer" class="btn-ghost"><span class="material-symbols-outlined" aria-hidden="true">open_in_new</span> Live demo</a>';
    if (p.pdf) links += '<a href="' + esc(p.pdf) + '" target="_blank" rel="noopener" class="btn-ghost"><span class="material-symbols-outlined" aria-hidden="true">picture_as_pdf</span> Open PDF</a>' +
      '<a href="' + esc(p.pdf) + '" download class="btn-ghost"><span class="material-symbols-outlined" aria-hidden="true">download</span> Download</a>';
    if (!links) links = '<p class="text-sm text-slate-500">The source code for this project isn\'t public.</p>';
    modalBody.innerHTML =
      '<img src="' + esc(p.image) + '" alt="' + esc(p.short) + ' preview" class="aspect-[16/9] w-full ' + fit + '"/>' +
      '<div class="p-6 sm:p-8">' +
        '<div class="flex flex-wrap items-center gap-2"><span class="chip-primary font-mono">' + esc(p.period) + '</span>' + (p.badge ? '<span class="chip">' + esc(p.badge) + '</span>' : '') + '</div>' +
        '<h2 id="modalTitle" class="mt-3 text-2xl font-extrabold sm:text-3xl">' + esc(p.title) + '</h2>' +
        '<p class="mt-3 leading-relaxed">' + esc(p.summary) + '</p>' +
        '<div class="mt-6 grid gap-6 sm:grid-cols-[1fr_auto]">' +
          '<div><h3 class="text-sm font-bold uppercase tracking-wider text-slate-500">What I did</h3><ul class="bullet-list mt-3 text-sm sm:text-[0.9375rem]">' +
            p.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></div>' +
          '<div class="sm:w-48"><h3 class="text-sm font-bold uppercase tracking-wider text-slate-500">Role</h3><p class="mt-2 text-sm font-medium text-navy dark:text-white">' + esc(p.role) + '</p></div>' +
        '</div>' +
        '<h3 class="mt-6 text-sm font-bold uppercase tracking-wider text-slate-500">Tech stack</h3>' +
        '<div class="mt-3 flex flex-wrap gap-2">' + p.stack.map(function (t) { return '<span class="chip-primary">' + esc(t) + '</span>'; }).join('') + '</div>' +
        '<div class="mt-8 flex flex-wrap gap-3">' + links + '</div>' +
      '</div>';
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalBody.scrollTop = 0;
    setTimeout(function () { $('#modalClose').focus(); }, 50);
  }
  function closeModal() {
    if (!modal || modal.getAttribute('aria-hidden') === 'true') return;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-open]');
    if (t) { e.preventDefault(); openModal(t.dataset.open); }
  });
  if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  if ($('#modalClose')) $('#modalClose').addEventListener('click', closeModal);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeModal(); if (mobileNav && mobileNav.dataset.open === 'true') setMenu(false); }
    if (e.key === 'Tab' && modal && modal.getAttribute('aria-hidden') === 'false') {
      var f = $$('a[href], button:not([disabled])', modal);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------------- Scroll reveal ---------------- */
  var reveals = $$('.reveal, .project-card');
  if ('IntersectionObserver' in window && !reduceMotion) {
    $$('.project-card').forEach(function (c) { c.classList.add('reveal'); });
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-visible'); ro.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------------- Copy to clipboard ---------------- */
  $$('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.dataset.copy;
      var done = function () { btn.dataset.copied = 'true'; setTimeout(function () { btn.dataset.copied = 'false'; }, 1800); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
      function fallback() {
        var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (err) { /* ignore */ }
        document.body.removeChild(ta);
      }
    });
  });

  /* ---------------- Contact form ---------------- */
  // Optional EmailJS: fill in publicKey + templateId to send directly instead of opening the mail app.
  var EMAILJS_CONFIG = { publicKey: 'YOUR_PUBLIC_KEY', serviceId: 'service_nwbiuow', templateId: 'YOUR_TEMPLATE_ID' };
  var emailjsConfigured = EMAILJS_CONFIG.publicKey !== 'YOUR_PUBLIC_KEY' && EMAILJS_CONFIG.templateId !== 'YOUR_TEMPLATE_ID';
  if (emailjsConfigured && $('#contactForm')) {
    var ejs = document.createElement('script');
    ejs.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js'; ejs.defer = true;
    document.head.appendChild(ejs);
  }
  var emailjsReady = function () { return emailjsConfigured && typeof window.emailjs !== 'undefined'; };
  var form = $('#contactForm'), statusEl = $('#formStatus'), submitBtn = $('#submitBtn');
  function showStatus(ok, msg) {
    statusEl.textContent = msg;
    statusEl.className = 'rounded-xl px-4 py-3 text-sm font-medium sm:col-span-2 ' + (ok ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' : 'bg-red-500/10 text-red-700 dark:text-red-400');
  }
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      var bad = form.querySelector(':invalid'); if (bad) bad.focus();
      showStatus(false, 'Please fill in every field with a valid email address.');
      return;
    }
    var d = new FormData(form);
    submitBtn.disabled = true;
    if (emailjsReady()) {
      window.emailjs.init(EMAILJS_CONFIG.publicKey);
      window.emailjs.sendForm(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, form)
        .then(function () { form.reset(); showStatus(true, 'Thanks! Your message has been sent.'); })
        .catch(function () { showStatus(false, 'Sorry, something went wrong. Please email me directly.'); })
        .finally(function () { submitBtn.disabled = false; });
    } else {
      var body = 'From: ' + d.get('from_name') + ' (' + d.get('from_email') + ')\n\n' + d.get('message');
      window.location.href = 'mailto:januzebra1972@gmail.com?subject=' + encodeURIComponent(d.get('subject')) + '&body=' + encodeURIComponent(body);
      showStatus(true, 'Your email app should open with the message ready. If it doesn\'t, email januzebra1972@gmail.com directly.');
      submitBtn.disabled = false;
    }
  });

  /* ---------------- Footer year ---------------- */
  var year = $('#year'); if (year) year.textContent = new Date().getFullYear();
})();
