/* ============================================================
   SONAR REKHA WEDDING STUDIO — vendor profile (/vendor?id=...)
   Sample profile, gallery with a keyboard lightbox, package and
   budget band, inclusions, questions to ask, shortlist buttons,
   "Ask about this vendor" (carries the ID into /inquiry) and
   similar vendors. Invalid IDs show a designed not-found state.
   ============================================================ */
(function () {
  'use strict';
  var S = window.Studio;
  if (!S) return;
  var C = S.cfg, D = S.data, esc = S.esc;
  var $ = function (id) { return document.getElementById(id); };
  if (!$('vendor-page')) return;
  var id = S.param('id') || '';
  var v = S.vendor(id);

  if (!v) {
    $('vendor-page').hidden = true;
    $('vendor-notfound').hidden = false;
    $('notfound-list').innerHTML = (D.categories || []).map(function (c) {
      return '<li><a class="notfound-link" href="/vendors?category=' + encodeURIComponent(c.id) + '"><i data-lucide="' + esc(c.icon) + '" class="h-4 w-4" aria-hidden="true"></i><span>' + esc(c.label) + '</span></a></li>';
    }).join('');
    document.title = 'Vendor not found — ' + C.brandName;
    S.icons();
    return;
  }

  var cat = S.category(v.category) || { label: v.category, single: v.category, icon: 'circle' };
  var b = S.band(v.budgetBand) || {};
  document.body.classList.add('has-mobile-cta');
  document.title = v.name + ' — ' + cat.single + ' (sample profile) | ' + C.brandName;
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', v.intro);

  /* ---------- header ---------- */
  $('crumb-name').textContent = v.name;
  $('crumb-cat').textContent = cat.label;
  $('crumb-cat').setAttribute('href', '/vendors?category=' + encodeURIComponent(v.category));
  $('v-name').textContent = v.name;
  $('v-intro').textContent = v.intro;
  $('v-areas').textContent = 'Serves ' + (v.areas || []).map(S.areaLabel).join(', ');
  $('v-tags').innerHTML = '<span class="tag tag-solid"><i data-lucide="' + esc(cat.icon) + '" class="h-3.5 w-3.5" aria-hidden="true"></i>' + esc(cat.single) + '</span>' +
    (v.style || []).map(function (s) { return '<span class="tag">' + esc(S.styleLabel(s)) + '</span>'; }).join('') +
    (v.sample ? '<span class="tag tag-sample">Sample data</span>' : '');
  var askHref = '/inquiry?vendor=' + encodeURIComponent(v.id);
  ['ask-top', 'ask-side', 'ask-mobile'].forEach(function (k) { $(k).setAttribute('href', askHref); });
  ['v-save', 'v-save-side', 'v-save-mobile'].forEach(function (k) { $(k).setAttribute('data-shortlist', v.id); });
  S.syncShortlist();
  $('copy-link').addEventListener('click', function () {
    var url = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { S.toast('Profile link copied', 'success'); }, function () { S.toast('Copy failed — copy the address bar instead', 'error'); });
    else S.toast('Copy is not available in this browser', 'error');
  });

  /* ---------- gallery + lightbox ---------- */
  var imgs = (v.images || []).filter(function (im) { return im && im.id; });
  if (!imgs.length) imgs = [{ id: '/assets/img/fallback.svg', alt: v.name }];
  var cur = 0;
  $('gallery').innerHTML = imgs.map(function (im, i) {
    var w = i === 0 ? 1400 : 700, h = i === 0 ? 1000 : 500;
    return '<button type="button" class="gallery-btn" data-img="' + i + '" aria-label="Open sample photo ' + (i + 1) + ' of ' + imgs.length + ': ' + esc(im.alt) + '">' +
      '<img src="' + esc(S.photo(im.id, w)) + '" alt="' + esc(im.alt) + '" width="' + w + '" height="' + h + '"' + (i === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + ' onerror="this.onerror=null;this.src=\'/assets/img/fallback.svg\'">' +
      (i === 0 ? '<span class="gallery-count"><i data-lucide="images" class="h-4 w-4" aria-hidden="true"></i>' + imgs.length + ' sample photos</span>' : '') + '</button>';
  }).join('');
  $('lb-thumbs').innerHTML = imgs.map(function (im, i) {
    return '<button type="button" class="lightbox-thumb" data-thumb="' + i + '" aria-label="Show photo ' + (i + 1) + '"><img src="' + esc(S.photo(im.id, 160)) + '" alt="" width="64" height="46" loading="lazy" onerror="this.onerror=null;this.src=\'/assets/img/fallback.svg\'"></button>';
  }).join('');
  function showImg(i) {
    cur = (i + imgs.length) % imgs.length;
    var im = imgs[cur];
    var el = $('lb-img');
    el.onerror = function () { el.onerror = null; el.src = '/assets/img/fallback.svg'; };
    el.src = S.photo(im.id, 1600);
    el.alt = im.alt;
    $('lb-caption').textContent = im.alt + ' · sample work';
    $('lb-count').textContent = (cur + 1) + ' / ' + imgs.length;
    $('lb-thumbs').querySelectorAll('[data-thumb]').forEach(function (t) {
      t.setAttribute('aria-current', Number(t.getAttribute('data-thumb')) === cur ? 'true' : 'false');
    });
  }
  $('gallery').addEventListener('click', function (e) {
    var btn = e.target.closest('[data-img]');
    if (!btn) return;
    showImg(Number(btn.getAttribute('data-img')));
    S.openOverlay('lightbox', btn);
  });
  $('lb-prev').addEventListener('click', function () { showImg(cur - 1); });
  $('lb-next').addEventListener('click', function () { showImg(cur + 1); });
  $('lb-thumbs').addEventListener('click', function (e) {
    var t = e.target.closest('[data-thumb]');
    if (t) showImg(Number(t.getAttribute('data-thumb')));
  });
  document.addEventListener('keydown', function (e) {
    if (!S.isOpen('lightbox')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); showImg(cur - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); showImg(cur + 1); }
  });
  var touchX = null;
  $('lightbox').addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  $('lightbox').addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) showImg(cur + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ---------- details ---------- */
  var row = function (icon, label, value) {
    return '<div class="glance-row"><dt><i data-lucide="' + icon + '" class="h-4 w-4" aria-hidden="true"></i>' + esc(label) + '</dt><dd>' + value + '</dd></div>';
  };
  $('v-glance').innerHTML =
    row(cat.icon, 'Category', esc(cat.single)) +
    row('map-pin', 'Areas served', esc((v.areas || []).map(S.areaLabel).join(', '))) +
    row('palette', 'Style', esc((v.style || []).map(S.styleLabel).join(', '))) +
    (v.capacity ? row('users', 'Scale', esc(v.capacity)) : '') +
    (v.leadTime ? row('calendar-clock', 'Typical lead time', esc(v.leadTime) + ' <span class="text-muted">(guidance, not availability)</span>') : '') +
    row('wallet', 'Budget band', esc(b.label || '') + ' · ' + esc(b.range || ''));

  $('v-package').textContent = v.packageSummary;
  $('v-price').innerHTML = '<span class="v-price-label">Sample starting price</span>' + esc(S.money(v.from)) + '<small>' + esc(v.unit) + '</small>';
  $('v-band').innerHTML = '<p class="band-meter-label">Usually fits a total budget from</p><div class="band-steps" role="img" aria-label="Fits ' + esc(b.label) + ' budgets and above">' +
    (C.budgetBands || []).map(function (x) {
      return '<span class="band-step' + (x.rank >= (b.rank || 1) ? ' is-on' : '') + (x.id === b.id ? ' is-start' : '') + '"><b>' + esc(x.glyph) + '</b><small>' + esc(x.label) + '</small></span>';
    }).join('') + '</div><p class="small-note mt-2">' + esc(C.priceNote) + '</p>';
  $('v-includes').innerHTML = (v.includes || []).map(function (x) { return '<li><i data-lucide="check" class="h-4 w-4" aria-hidden="true"></i><span>' + esc(x) + '</span></li>'; }).join('');
  $('v-excludes').innerHTML = (v.excludes || []).map(function (x) { return '<li><i data-lucide="minus" class="h-4 w-4" aria-hidden="true"></i><span>' + esc(x) + '</span></li>'; }).join('') ||
    '<li><i data-lucide="minus" class="h-4 w-4" aria-hidden="true"></i><span>Ask the vendor for a written list.</span></li>';
  $('v-questions').innerHTML = (v.questions || []).map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('');
  $('copy-questions').addEventListener('click', function () {
    var text = 'Questions for ' + v.name + ':\n' + (v.questions || []).map(function (q, i) { return (i + 1) + '. ' + q; }).join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { S.toast('Questions copied', 'success'); }, function () { S.toast('Copy failed — select the list instead', 'error'); });
    else S.toast('Copy is not available in this browser', 'error');
  });

  /* ---------- similar vendors ---------- */
  var others = S.vendors().filter(function (x) { return x.id !== v.id; }).map(function (x) {
    var score = (x.category === v.category ? 3 : 0) +
      (x.style || []).filter(function (s) { return (v.style || []).indexOf(s) > -1; }).length +
      (x.areas || []).filter(function (a) { return (v.areas || []).indexOf(a) > -1; }).length * 0.5;
    return { v: x, score: score };
  }).sort(function (a, b2) { return b2.score - a.score; }).slice(0, 3).map(function (x) { return x.v; });
  $('similar-list').innerHTML = others.map(function (x) { return S.vendorCard(x); }).join('');
  $('similar-all').setAttribute('href', '/vendors?category=' + encodeURIComponent(v.category));
  $('similar-all').innerHTML = 'All ' + esc(cat.label.toLowerCase()) + ' <i data-lucide="arrow-right" class="h-4 w-4" aria-hidden="true"></i>';

  S.syncShortlist();
  S.reveal();
  S.icons();
})();
