/* ============================================================
   SONAR REKHA WEDDING STUDIO — shared studio module
   Helpers, look-ups, the vendor shortlist (localStorage), theme,
   toasts, overlays, the vendor card and the site chrome (header,
   mobile menu, footer, WhatsApp bubble). Exposes window.Studio.
   Loaded after config.js and data.js on every page.
   ============================================================ */
(function () {
  'use strict';

  var CFG = window.CONFIG || {};
  var DATA = window.DATA || {};
  var KEYS = CFG.storageKeys || {};

  /* ---------------- tiny helpers ---------------- */
  function esc(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function read(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (raw === null || raw === undefined || raw === '') return fallback;
      var parsed = JSON.parse(raw);
      return parsed === null || parsed === undefined ? fallback : parsed;
    } catch (err) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  }

  function remove(key) {
    try { window.localStorage.removeItem(key); } catch (err) { /* private mode */ }
  }

  function pad(n) { return String(n).padStart(2, '0'); }

  function ref() {
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var s = '';
    for (var i = 0; i < 4; i++) s += chars.charAt(Math.floor(Math.random() * chars.length));
    var d = new Date();
    return (CFG.refPrefix || 'WP') + '-' + String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + s;
  }

  function money(n) {
    var value = Math.round(Number(n) || 0);
    var text;
    try { text = value.toLocaleString(CFG.numberLocale || 'en-IN'); } catch (err) { text = String(value); }
    return (CFG.currency || '৳') + text;
  }

  function photo(id, width) {
    if (!id) return '/assets/img/fallback.svg';
    if (/^https?:|^\//.test(id)) return id;
    return 'https://images.unsplash.com/' + id + '?w=' + (width || 900) + '&q=80&auto=format&fit=crop';
  }

  function param(name) {
    try { return new URLSearchParams(window.location.search).get(name); } catch (err) { return null; }
  }

  function parseDay(iso) {
    var p = String(iso || '').split('-');
    if (p.length !== 3) return null;
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    if (isNaN(d.getTime()) || d.getMonth() !== Number(p[1]) - 1) return null;
    return d;
  }

  function formatDate(iso) {
    var d = parseDay(iso);
    if (!d) return '';
    var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return days[d.getDay()] + ' ' + d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
  }

  function isoDay(date) {
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
  }

  function timeAgo(iso) {
    var t = new Date(iso).getTime();
    if (isNaN(t)) return '';
    var mins = Math.round((Date.now() - t) / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return mins + ' min ago';
    var hrs = Math.round(mins / 60);
    if (hrs < 24) return hrs + ' h ago';
    var days = Math.round(hrs / 24);
    return days + ' day' + (days > 1 ? 's' : '') + ' ago';
  }

  function waUrl(message) {
    var number = String(CFG.whatsappNumber || '').replace(/\D/g, '');
    return 'https://wa.me/' + number + (message ? '?text=' + encodeURIComponent(message) : '');
  }

  function icons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      try { window.lucide.createIcons(); } catch (err) { /* ignore */ }
    }
  }

  function reducedMotion() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (err) { return false; }
  }

  /* ---------------- look-ups ---------------- */
  function find(list, id) {
    list = Array.isArray(list) ? list : [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function vendors() { return Array.isArray(DATA.vendors) ? DATA.vendors : []; }
  function vendor(id) { return find(DATA.vendors, id); }
  function category(id) { return find(DATA.categories, id); }
  function categoryLabel(id) { var c = category(id); return c ? c.single : (id || ''); }
  function area(id) { return find(DATA.areas, id); }
  function areaLabel(id) { var a = area(id); return a ? a.label : (id || ''); }
  function style(id) { return find(DATA.styles, id); }
  function styleLabel(id) { var s = style(id); return s ? s.label : (id || ''); }
  function band(id) { return find(CFG.budgetBands, id); }
  function bandText(id) { var b = band(id); return b ? b.label + ' (' + b.range + ')' : ''; }
  function guestBand(id) { return find(CFG.guestBands, id); }
  function eventType(id) { return find(CFG.eventTypes, id); }
  function flexWindow(id) { return find(CFG.flexibleWindows, id); }

  /* ---------------- shortlist ---------------- */
  var SKEY = KEYS.shortlist || 'wp.shortlist.v1';
  var MAX = (CFG.inquiry && CFG.inquiry.maxShortlist) || 12;

  function shortlist() {
    var list = read(SKEY, []);
    if (!Array.isArray(list)) return [];
    var seen = {};
    return list.filter(function (id) {
      if (typeof id !== 'string' || seen[id] || !vendor(id)) return false;
      seen[id] = true;
      return true;
    }).slice(0, MAX);
  }
  function inShortlist(id) { return shortlist().indexOf(id) > -1; }
  function saveShortlist(list) {
    var ok = write(SKEY, list);
    syncShortlist();
    document.dispatchEvent(new CustomEvent('shortlist:change', { detail: { list: list.slice() } }));
    return ok;
  }
  function addToShortlist(id) {
    var v = vendor(id);
    if (!v) return false;
    var list = shortlist();
    if (list.indexOf(id) > -1) return true;
    if (list.length >= MAX) { toast('Your shortlist holds up to ' + MAX + ' vendors. Remove one first.', 'error'); return false; }
    list.push(id);
    if (!saveShortlist(list)) toast('This browser could not save your shortlist.', 'error');
    return true;
  }
  function removeFromShortlist(id) {
    var list = shortlist().filter(function (x) { return x !== id; });
    saveShortlist(list);
  }
  function toggleShortlist(id) {
    if (inShortlist(id)) { removeFromShortlist(id); return false; }
    return addToShortlist(id);
  }
  function clearShortlist() { saveShortlist([]); }

  function syncShortlist() {
    var list = shortlist();
    var n = list.length;
    document.querySelectorAll('[data-shortlist-count]').forEach(function (el) {
      el.textContent = String(n);
      el.classList.toggle('is-empty', n === 0);
    });
    document.querySelectorAll('[data-shortlist-link]').forEach(function (el) {
      el.setAttribute('aria-label', 'Shortlist, ' + n + ' vendor' + (n === 1 ? '' : 's'));
    });
    document.querySelectorAll('[data-shortlist]').forEach(function (btn) {
      var id = btn.getAttribute('data-shortlist');
      var on = list.indexOf(id) > -1;
      var v = vendor(id);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      var label = btn.querySelector('[data-shortlist-label]');
      if (label) label.textContent = on ? (btn.getAttribute('data-on') || 'Saved') : (btn.getAttribute('data-off') || 'Save');
      else if (v) btn.setAttribute('aria-label', (on ? 'Remove ' : 'Save ') + v.name + (on ? ' from' : ' to') + ' your shortlist');
    });
  }

  /* ---------------- theme ---------------- */
  var THEME_KEY = KEYS.theme || 'wp.theme.v1';
  var THEME_COLORS = { light: '#F7F2EA', dark: '#1B1719' };

  function currentTheme() { return document.documentElement.classList.contains('dark') ? 'dark' : 'light'; }

  function setMetaTheme() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLORS[currentTheme()]);
  }

  function syncThemeButtons() {
    var dark = currentTheme() === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      btn.setAttribute('title', dark ? 'Light theme' : 'Dark theme');
    });
    document.querySelectorAll('[data-logo]').forEach(function (img) {
      img.setAttribute('src', dark ? '/assets/img/logo-dark.svg' : '/assets/img/logo-light.svg');
    });
  }

  function applyTheme(mode, persist) {
    var root = document.documentElement;
    root.classList.add('theme-fading');
    root.classList.toggle('dark', mode === 'dark');
    if (persist) {
      try { window.localStorage.setItem(THEME_KEY, mode); } catch (err) { /* ignore */ }
    }
    setMetaTheme();
    syncThemeButtons();
    window.clearTimeout(applyTheme.t);
    applyTheme.t = window.setTimeout(function () { root.classList.remove('theme-fading'); }, 320);
  }

  function initTheme() {
    var saved = null;
    try { saved = window.localStorage.getItem(THEME_KEY); } catch (err) { /* ignore */ }
    var mq = null;
    try { mq = window.matchMedia('(prefers-color-scheme: dark)'); } catch (err) { mq = null; }
    var mode = saved === 'dark' || saved === 'light' ? saved : (mq && mq.matches ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', mode === 'dark');
    setMetaTheme();
    if (!saved && mq) {
      var onChange = function (e) {
        var still = null;
        try { still = window.localStorage.getItem(THEME_KEY); } catch (err) { /* ignore */ }
        if (!still) applyTheme(e.matches ? 'dark' : 'light', false);
      };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  /* ---------------- toast ---------------- */
  var toastTimer;
  function toast(message, kind) {
    var el = document.getElementById('toast');
    if (!el) return;
    var icon = kind === 'error' ? 'circle-alert' : (kind === 'info' ? 'info' : 'circle-check');
    el.innerHTML = '<i data-lucide="' + icon + '" class="h-4 w-4 shrink-0" aria-hidden="true"></i><span>' + esc(message) + '</span>';
    el.className = 'toast is-on' + (kind === 'error' ? ' is-error' : '');
    icons();
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.className = 'toast'; }, 3400);
  }

  /* ---------------- overlays (menu, lightbox) ---------------- */
  var stack = [];

  function focusables(container) {
    return Array.prototype.slice.call(container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(function (el) { return !el.closest('[hidden]'); });
  }

  function openOverlay(id, trigger) {
    var panel = document.getElementById(id);
    if (!panel) return;
    for (var i = 0; i < stack.length; i++) if (stack[i].id === id) return;
    stack.push({ id: id, panel: panel, trigger: trigger || document.activeElement });
    panel.hidden = false;
    panel.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    document.querySelectorAll('[data-open="' + id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    window.requestAnimationFrame(function () {
      panel.classList.add('is-open');
      var target = panel.querySelector('[data-autofocus]') || focusables(panel)[0] || panel;
      try { target.focus({ preventScroll: true }); } catch (err) { target.focus(); }
    });
  }

  function closeOverlay(id) {
    if (!stack.length) return;
    var index = stack.length - 1;
    if (id) {
      index = -1;
      for (var i = stack.length - 1; i >= 0; i--) if (stack[i].id === id) { index = i; break; }
      if (index < 0) return;
    }
    var entry = stack.splice(index, 1)[0];
    entry.panel.classList.remove('is-open');
    entry.panel.setAttribute('aria-hidden', 'true');
    document.querySelectorAll('[data-open="' + entry.id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    window.setTimeout(function () {
      if (!entry.panel.classList.contains('is-open')) entry.panel.hidden = true;
    }, 240);
    if (!stack.length) document.body.classList.remove('is-locked');
    var t = entry.trigger;
    if (t && typeof t.focus === 'function' && document.contains(t)) {
      try { t.focus({ preventScroll: true }); } catch (err) { t.focus(); }
    }
    document.dispatchEvent(new CustomEvent('overlay:closed', { detail: { id: entry.id } }));
  }

  function isOpen(id) {
    for (var i = 0; i < stack.length; i++) if (stack[i].id === id) return true;
    return false;
  }

  document.addEventListener('keydown', function (e) {
    if (!stack.length) return;
    var top = stack[stack.length - 1];
    if (e.key === 'Escape') { e.preventDefault(); closeOverlay(); return; }
    if (e.key !== 'Tab') return;
    var list = focusables(top.panel);
    if (!list.length) { e.preventDefault(); return; }
    var first = list[0];
    var last = list[list.length - 1];
    if (e.shiftKey && (document.activeElement === first || !top.panel.contains(document.activeElement))) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !top.panel.contains(document.activeElement))) {
      e.preventDefault(); first.focus();
    }
  });

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var saver = t.closest('[data-shortlist]');
    if (saver) {
      e.preventDefault();
      var id = saver.getAttribute('data-shortlist');
      var v = vendor(id);
      if (!v) return;
      var was = inShortlist(id);
      var now = toggleShortlist(id);
      if (!was && now) toast(v.name + ' saved to your shortlist', 'success');
      else if (was) toast(v.name + ' removed from your shortlist', 'info');
      return;
    }
    var opener = t.closest('[data-open]');
    if (opener) { e.preventDefault(); openOverlay(opener.getAttribute('data-open'), opener); return; }
    var closer = t.closest('[data-close]');
    if (closer) {
      if (closer.tagName === 'A' && closer.getAttribute('href') && closer.getAttribute('href').charAt(0) !== '#') {
        closeOverlay(closer.getAttribute('data-close') || undefined);
        return;
      }
      e.preventDefault();
      closeOverlay(closer.getAttribute('data-close') || undefined);
      return;
    }
    var toggler = t.closest('[data-theme-toggle]');
    if (toggler) { e.preventDefault(); applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true); }
  });

  /* Keep shortlist counts in step across tabs. */
  window.addEventListener('storage', function (e) {
    if (e.key === SKEY) {
      syncShortlist();
      document.dispatchEvent(new CustomEvent('shortlist:change', { detail: { list: shortlist() } }));
    }
  });

  /* ---------------- vendor card ---------------- */
  function areasText(list, max) {
    list = list || [];
    max = max || 2;
    var shown = list.slice(0, max).map(areaLabel).join(', ');
    return list.length > max ? shown + ' +' + (list.length - max) : shown;
  }

  function vendorCard(v, opts) {
    opts = opts || {};
    var b = band(v.budgetBand) || {};
    var img = (v.images || [])[0] || {};
    var href = '/vendor?id=' + encodeURIComponent(v.id);
    var on = inShortlist(v.id);
    var styles = (v.style || []).slice(0, 3).map(function (s) { return '<li class="tag">' + esc(styleLabel(s)) + '</li>'; }).join('');
    return '<article class="v-card' + (opts.large ? ' v-card-lg' : '') + '">' +
      '<div class="v-media">' +
        '<a href="' + href + '" tabindex="-1" aria-hidden="true"><img src="' + esc(photo(img.id, opts.large ? 1100 : 720)) + '" alt="' + esc(img.alt || v.name) + '" width="' + (opts.large ? 1100 : 720) + '" height="' + (opts.large ? 760 : 540) + '" loading="lazy" onerror="this.onerror=null;this.src=\'/assets/img/fallback.svg\'"></a>' +
        '<span class="sample-flag"><i data-lucide="info" class="h-3 w-3" aria-hidden="true"></i>Sample profile</span>' +
        '<button type="button" class="save-btn" data-shortlist="' + esc(v.id) + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + (on ? 'Remove ' : 'Save ') + esc(v.name) + (on ? ' from' : ' to') + ' your shortlist">' +
          '<i data-lucide="heart" class="h-[18px] w-[18px]" aria-hidden="true"></i></button>' +
      '</div>' +
      '<div class="v-body">' +
        '<p class="v-cat"><i data-lucide="' + esc((category(v.category) || {}).icon || 'circle') + '" class="h-3.5 w-3.5" aria-hidden="true"></i>' + esc(categoryLabel(v.category)) + '</p>' +
        '<h3 class="v-name"><a href="' + href + '">' + esc(v.name) + '</a></h3>' +
        '<p class="v-area"><i data-lucide="map-pin" class="h-3.5 w-3.5" aria-hidden="true"></i><span>' + esc(areasText(v.areas, 2)) + '</span></p>' +
        (opts.large ? '<p class="v-intro">' + esc(v.intro) + '</p>' : '') +
        '<ul class="tags" aria-label="Style">' + styles + '</ul>' +
        '<div class="v-foot">' +
          '<p class="v-price"><span class="v-price-label">From</span>' + esc(money(v.from)) + '<small>' + esc(v.unit) + '</small></p>' +
          '<p class="band-mark" title="' + esc(b.label ? b.label + ' budget band: ' + b.range : '') + '"><span class="band-glyph" aria-hidden="true">' + esc(b.glyph || '') + '</span><span class="sr-only">Budget band: </span>' + esc(b.label || '') + '</p>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  /* ---------------- chrome ---------------- */
  var NAV = [
    { key: 'vendors', label: 'Find vendors', href: '/vendors' },
    { key: 'planning', label: 'Planning', href: '/#planning' },
    { key: 'services', label: 'Services', href: '/#services' },
    { key: 'stories', label: 'Stories', href: '/#stories' },
    { key: 'contact', label: 'Contact', href: '/#contact' }
  ];

  function logo(dark) {
    return '<img ' + (dark ? '' : 'data-logo ') + 'src="/assets/img/logo-' + (dark ? 'dark' : 'light') + '.svg" alt="' + esc(CFG.brandName) + '" width="200" height="44" class="brand-logo" onerror="this.onerror=null;this.src=\'/assets/img/favicon.svg\'">';
  }

  function themeButton(extra) {
    return '<button type="button" class="icon-btn ' + (extra || '') + '" data-theme-toggle aria-pressed="false" aria-label="Switch theme">' +
      '<span class="theme-ico theme-ico-moon" aria-hidden="true"><i data-lucide="moon" class="h-[18px] w-[18px]"></i></span>' +
      '<span class="theme-ico theme-ico-sun" aria-hidden="true"><i data-lucide="sun" class="h-[18px] w-[18px]"></i></span>' +
      '</button>';
  }

  function shortlistButton(extra) {
    return '<a href="/inquiry#shortlist" class="icon-btn shortlist-link ' + (extra || '') + '" data-shortlist-link aria-label="Shortlist">' +
      '<i data-lucide="heart" class="h-[18px] w-[18px]" aria-hidden="true"></i><span class="count-badge is-empty" data-shortlist-count aria-hidden="true">0</span></a>';
  }

  function renderHeader(page) {
    var host = document.getElementById('site-header');
    if (!host) return;
    var activeKey = page === 'vendors' || page === 'vendor' ? 'vendors' : '';
    host.innerHTML =
      '<a href="#main" class="skip-link">Skip to content</a>' +
      '<header class="site-header" data-header>' +
        '<div class="wrap flex h-[76px] items-center justify-between gap-3">' +
          '<a href="/" class="brand-link" aria-label="' + esc(CFG.brandName) + ', home">' + logo(false) + '</a>' +
          '<nav class="hidden items-center gap-1 lg:flex" aria-label="Main">' +
            NAV.map(function (n) {
              var on = n.key === activeKey;
              return '<a href="' + n.href + '" class="nav-link' + (on ? ' is-active' : '') + '"' + (on ? ' aria-current="page"' : '') + '>' + esc(n.label) + '</a>';
            }).join('') +
          '</nav>' +
          '<div class="flex items-center gap-2">' +
            themeButton('hidden sm:inline-flex') +
            shortlistButton('') +
            '<a href="/inquiry" class="btn btn-primary btn-sm hidden md:inline-flex"' + (page === 'inquiry' ? ' aria-current="page"' : '') + '>Build your brief<i data-lucide="feather" class="h-4 w-4" aria-hidden="true"></i></a>' +
            '<button type="button" class="icon-btn lg:hidden" data-open="mobile-menu" aria-controls="mobile-menu" aria-expanded="false" aria-label="Open menu">' +
              '<i data-lucide="menu" class="h-5 w-5" aria-hidden="true"></i></button>' +
          '</div>' +
        '</div>' +
      '</header>' +
      renderDrawer();
  }

  function renderDrawer() {
    var links = NAV.concat([
      { key: 'inquiry', label: 'Your brief & shortlist', href: '/inquiry' },
      { key: 'policy', label: 'Policies', href: '/policy' }
    ]);
    return '<div class="overlay" id="mobile-menu" hidden aria-hidden="true" role="dialog" aria-modal="true" aria-label="Site menu">' +
      '<div class="overlay-scrim" data-close="mobile-menu"></div>' +
      '<div class="drawer">' +
        '<div class="flex items-center justify-between">' +
          '<span class="eyebrow">Menu</span>' +
          '<button type="button" class="icon-btn" data-close="mobile-menu" data-autofocus aria-label="Close menu"><i data-lucide="x" class="h-5 w-5" aria-hidden="true"></i></button>' +
        '</div>' +
        '<nav class="mt-6 flex flex-col" aria-label="Mobile">' +
          links.map(function (n, i) {
            return '<a href="' + n.href + '" class="drawer-link" data-close="mobile-menu"><span class="drawer-num">' + pad(i + 1) + '</span><span class="flex-1">' + esc(n.label) + '</span><i data-lucide="arrow-up-right" class="h-4 w-4" aria-hidden="true"></i></a>';
          }).join('') +
        '</nav>' +
        '<div class="mt-auto grid gap-3 pt-8">' +
          '<div class="drawer-theme"><div><p class="text-sm font-semibold">Appearance</p><p class="text-xs text-muted">Light or dark</p></div>' + themeButton('') + '</div>' +
          '<a href="/inquiry" class="btn btn-primary w-full" data-close="mobile-menu">Build your brief</a>' +
          '<a href="' + esc(waUrl(CFG.whatsappHello)) + '" target="_blank" rel="noopener" class="btn btn-ghost w-full"><i data-lucide="message-circle" class="h-4 w-4" aria-hidden="true"></i>WhatsApp a planner</a>' +
          '<p class="small-note">' + esc((CFG.hours || {}).studio || '') + '</p>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function social(href, icon, label) {
    return '<a href="' + esc(href || '#') + '" class="social-btn" aria-label="' + esc(label) + '" target="_blank" rel="noopener"><i data-lucide="' + icon + '" class="h-4 w-4" aria-hidden="true"></i></a>';
  }

  function renderFooter() {
    var host = document.getElementById('site-footer');
    if (!host) return;
    var s = CFG.social || {};
    var h = CFG.hours || {};
    host.innerHTML =
      '<footer class="site-footer">' +
        '<div class="wrap">' +
          '<div class="footer-cta">' +
            '<div class="min-w-0">' +
              '<p class="eyebrow eyebrow-on-dark">One brief, every vendor</p>' +
              '<p class="footer-cta-title">Tell us the shape of your week.<br class="hidden sm:block"> <em>We will find the people for it.</em></p>' +
            '</div>' +
            '<div class="flex flex-wrap gap-3">' +
              '<a href="/inquiry" class="btn btn-gold">Build your brief<i data-lucide="arrow-right" class="h-4 w-4" aria-hidden="true"></i></a>' +
              '<a href="' + esc(waUrl(CFG.whatsappHello)) + '" target="_blank" rel="noopener" class="btn btn-outline-light"><i data-lucide="message-circle" class="h-4 w-4" aria-hidden="true"></i>WhatsApp a planner</a>' +
            '</div>' +
          '</div>' +
          '<div class="footer-grid">' +
            '<div class="footer-brand">' +
              '<a href="/" class="inline-flex" aria-label="' + esc(CFG.brandName) + ', home">' + logo(true) + '</a>' +
              '<p class="footer-blurb">A small Dhaka planning studio for couples and their families. We match you with venues, photographers, decorators, caterers and more, then help you run the week calmly.</p>' +
              '<div class="mt-5 flex gap-2">' +
                social(s.facebook, 'facebook', 'Facebook') + social(s.instagram, 'instagram', 'Instagram') +
                social(s.pinterest, 'pin', 'Pinterest') + social(s.youtube, 'youtube', 'YouTube') +
              '</div>' +
            '</div>' +
            '<div><h2 class="footer-head">Vendors</h2><ul class="footer-list">' +
              (DATA.categories || []).map(function (c) {
                return '<li><a href="/vendors?category=' + encodeURIComponent(c.id) + '">' + esc(c.label) + '</a></li>';
              }).join('') +
            '</ul></div>' +
            '<div><h2 class="footer-head">Planning</h2><ul class="footer-list">' +
              '<li><a href="/#services">Planning services</a></li>' +
              '<li><a href="/#packages">Packages</a></li>' +
              '<li><a href="/#planning">Planning timeline</a></li>' +
              '<li><a href="/#stories">Stories</a></li>' +
              '<li><a href="/#faq">Questions</a></li>' +
              '<li><a href="/inquiry">Build your brief</a></li>' +
            '</ul></div>' +
            '<div><h2 class="footer-head">Policies</h2><ul class="footer-list">' +
              '<li><a href="/policy#privacy">Privacy</a></li>' +
              '<li><a href="/policy#inquiries">Inquiries &amp; referrals</a></li>' +
              '<li><a href="/policy#vendor-profiles">Vendor profiles</a></li>' +
              '<li><a href="/policy#cancellation">Cancellation &amp; contact</a></li>' +
            '</ul></div>' +
            '<div class="footer-visit"><h2 class="footer-head">Studio</h2>' +
              '<address class="not-italic">' +
                '<p class="footer-line"><i data-lucide="map-pin" class="h-4 w-4" aria-hidden="true"></i><span>' + esc(CFG.address) + '</span></p>' +
                '<p class="footer-line"><i data-lucide="phone" class="h-4 w-4" aria-hidden="true"></i><a href="tel:' + esc(CFG.phoneHref) + '">' + esc(CFG.phone) + '</a></p>' +
                '<p class="footer-line"><i data-lucide="mail" class="h-4 w-4" aria-hidden="true"></i><a href="mailto:' + esc(CFG.email) + '">' + esc(CFG.email) + '</a></p>' +
              '</address>' +
              '<div class="footer-hours">' +
                '<p><span>Studio</span>' + esc(String(h.studio || '')) + '</p>' +
                '<p><span>Friday</span>' + esc(String(h.friday || '').replace(/^Friday · /, '')) + '</p>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<p>© ' + new Date().getFullYear() + ' ' + esc(CFG.brandName) + '. Vendor profiles, prices and photos are sample content.</p>' +
            '<p class="flex flex-wrap items-center gap-4"><a href="/policy">Policies</a><a href="/vendors">Find vendors</a><a href="#main" class="inline-flex items-center gap-1">Back to top<i data-lucide="arrow-up" class="h-3.5 w-3.5" aria-hidden="true"></i></a></p>' +
          '</div>' +
        '</div>' +
      '</footer>' +
      '<a href="' + esc(waUrl(CFG.whatsappHello)) + '" target="_blank" rel="noopener" class="wa-bubble" aria-label="Chat with ' + esc(CFG.brandName) + ' on WhatsApp">' +
        '<i data-lucide="message-circle" class="h-6 w-6" aria-hidden="true"></i><span class="wa-bubble-label">WhatsApp</span></a>' +
      '<div id="toast" class="toast" role="status" aria-live="polite"></div>';
  }

  function initScroll() {
    var header = document.querySelector('[data-header]');
    if (!header) return;
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function reveal(root) {
    var els = (root || document).querySelectorAll('[data-reveal]:not(.is-in)');
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || reducedMotion()) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- public API ---------------- */
  window.Studio = {
    cfg: CFG,
    data: DATA,
    keys: KEYS,
    esc: esc,
    read: read,
    write: write,
    remove: remove,
    ref: ref,
    pad: pad,
    money: money,
    photo: photo,
    param: param,
    parseDay: parseDay,
    formatDate: formatDate,
    isoDay: isoDay,
    timeAgo: timeAgo,
    waUrl: waUrl,
    icons: icons,
    reducedMotion: reducedMotion,
    vendors: vendors,
    vendor: vendor,
    category: category,
    categoryLabel: categoryLabel,
    area: area,
    areaLabel: areaLabel,
    areasText: areasText,
    style: style,
    styleLabel: styleLabel,
    band: band,
    bandText: bandText,
    guestBand: guestBand,
    eventType: eventType,
    flexWindow: flexWindow,
    shortlist: shortlist,
    inShortlist: inShortlist,
    addToShortlist: addToShortlist,
    removeFromShortlist: removeFromShortlist,
    toggleShortlist: toggleShortlist,
    clearShortlist: clearShortlist,
    syncShortlist: syncShortlist,
    vendorCard: vendorCard,
    toast: toast,
    openOverlay: openOverlay,
    closeOverlay: closeOverlay,
    isOpen: isOpen,
    reveal: reveal,
    applyTheme: applyTheme
  };

  /* ---------------- boot ---------------- */
  initTheme();
  var page = (document.body && document.body.getAttribute('data-page')) || '';
  renderHeader(page);
  renderFooter();
  syncThemeButtons();
  syncShortlist();
  initScroll();

  /* Shared labels: <span data-count="vendors"> and <span data-count="categories"> */
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var k = el.getAttribute('data-count');
    if (k === 'vendors') el.textContent = String(vendors().length);
    if (k === 'categories') el.textContent = String((DATA.categories || []).length);
  });

  reveal();
  icons();
})();
