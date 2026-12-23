/* ============================================================
   SONAR REKHA WEDDING STUDIO — home page (/)
   "Start your brief" control, planning services, categories,
   featured vendors with the shortlist, packages, timeline,
   stories, FAQs and contact details.
   ============================================================ */
(function () {
  'use strict';
  var S = window.Studio;
  if (!S) return;
  var C = S.cfg, D = S.data, esc = S.esc;
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- start your brief ---------- */
  var form = $('brief-start');
  if (form) {
    $('bs-area').innerHTML = '<option value="">Anywhere in Bangladesh</option>' + (D.areas || []).map(function (a) {
      return '<option value="' + esc(a.id) + '">' + esc(a.label) + '</option>';
    }).join('');
    $('bs-guests').innerHTML = '<option value="">Not sure yet</option>' + (C.guestBands || []).map(function (g) {
      return '<option value="' + esc(g.id) + '">' + esc(g.label) + '</option>';
    }).join('');
    var min = new Date();
    min.setDate(min.getDate() + ((C.inquiry || {}).minDaysAhead || 14));
    $('bs-date').setAttribute('min', S.isoDay(min));
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = [];
      var d = $('bs-date').value, a = $('bs-area').value, g = $('bs-guests').value;
      if (d) q.push('date=' + encodeURIComponent(d));
      if (a) q.push('area=' + encodeURIComponent(a));
      if (g) q.push('guests=' + encodeURIComponent(g));
      window.location.href = '/inquiry' + (q.length ? '?' + q.join('&') : '');
    });
  }

  /* ---------- planning services ---------- */
  var sl = $('services-list');
  if (sl) {
    sl.innerHTML = (D.services || []).map(function (s, i) {
      return '<article class="service-card" data-reveal>' +
        '<div class="service-top"><span class="service-ico"><i data-lucide="' + esc(s.icon) + '" class="h-5 w-5" aria-hidden="true"></i></span><span class="service-num">0' + (i + 1) + '</span></div>' +
        '<h3 class="h-card">' + esc(s.name) + '</h3>' +
        '<p class="service-price">' + esc(s.price) + '</p>' +
        '<p class="text-soft">' + esc(s.description) + '</p>' +
        '<ul class="stage-list">' + (s.stages || []).map(function (st) { return '<li><i data-lucide="check" class="h-4 w-4" aria-hidden="true"></i><span>' + esc(st) + '</span></li>'; }).join('') + '</ul>' +
      '</article>';
    }).join('');
  }

  /* ---------- categories ---------- */
  var cl = $('category-list');
  if (cl) {
    var counts = {};
    S.vendors().forEach(function (v) { counts[v.category] = (counts[v.category] || 0) + 1; });
    cl.innerHTML = (D.categories || []).map(function (c, i) {
      var n = counts[c.id] || 0;
      return '<a class="cat-card' + (i === 0 ? ' cat-card-lg' : '') + '" href="/vendors?category=' + encodeURIComponent(c.id) + '">' +
        '<span class="cat-media"><img src="' + esc(S.photo(c.image.id, i === 0 ? 1000 : 640)) + '" alt="' + esc(c.image.alt) + '" width="' + (i === 0 ? 1000 : 640) + '" height="' + (i === 0 ? 1000 : 480) + '" loading="lazy" onerror="this.onerror=null;this.src=\'/assets/img/fallback.svg\'"></span>' +
        '<span class="cat-body">' +
          '<span class="cat-top"><span class="cat-ico"><i data-lucide="' + esc(c.icon) + '" class="h-4 w-4" aria-hidden="true"></i></span><span class="cat-count">' + n + ' sample profile' + (n === 1 ? '' : 's') + '</span></span>' +
          '<span class="cat-name">' + esc(c.label) + '</span>' +
          '<span class="cat-blurb">' + esc(c.blurb) + '</span>' +
          '<span class="link-arrow">Browse ' + esc(c.label.toLowerCase()) + ' <i data-lucide="arrow-right" class="h-4 w-4" aria-hidden="true"></i></span>' +
        '</span></a>';
    }).join('');
  }

  /* ---------- featured vendors ---------- */
  var fl = $('featured-list');
  function renderFeatured() {
    if (!fl) return;
    var list = S.vendors().filter(function (v) { return v.featured; });
    fl.innerHTML = list.map(function (v, i) { return S.vendorCard(v, { large: i === 0 }); }).join('') +
      '<a class="more-card" href="/vendors"><span class="more-num">' + S.vendors().length + '</span><span class="more-label">sample vendors in the directory</span><span class="link-arrow">See every vendor <i data-lucide="arrow-right" class="h-4 w-4" aria-hidden="true"></i></span></a>';
    S.icons();
  }
  renderFeatured();

  /* ---------- packages ---------- */
  var pl = $('package-list');
  if (pl) {
    pl.innerHTML = (D.packages || []).map(function (p) {
      return '<article class="package' + (p.highlight ? ' is-highlight' : '') + '" data-reveal>' +
        (p.highlight ? '<span class="package-flag">' + esc(p.note) + '</span>' : '<p class="package-note-top">' + esc(p.note) + '</p>') +
        '<h3 class="h-card">' + esc(p.name) + '</h3>' +
        '<p class="package-price"><span class="package-from">From</span>' + esc(S.money(p.price)) + '<small>' + esc(p.unit) + '</small></p>' +
        '<div class="gold-rule gold-rule-sm" aria-hidden="true"><span></span></div>' +
        '<p class="package-label">Included</p>' +
        '<ul class="inc-list">' + (p.includes || []).map(function (x) { return '<li><i data-lucide="check" class="h-4 w-4" aria-hidden="true"></i><span>' + esc(x) + '</span></li>'; }).join('') + '</ul>' +
        '<p class="package-label mt-5">Not included</p>' +
        '<ul class="inc-list inc-list-no">' + (p.excludes || []).map(function (x) { return '<li><i data-lucide="minus" class="h-4 w-4" aria-hidden="true"></i><span>' + esc(x) + '</span></li>'; }).join('') + '</ul>' +
        '<a class="btn ' + (p.highlight ? 'btn-gold' : 'btn-outline-light') + ' mt-6 w-full" href="/inquiry?package=' + encodeURIComponent(p.id) + '">Ask about ' + esc(p.name.toLowerCase()) + '</a>' +
      '</article>';
    }).join('');
    $('package-note').textContent = D.packageNote || '';
  }

  /* ---------- timeline ---------- */
  var tl = $('timeline-list');
  if (tl) {
    tl.innerHTML = (D.timeline || []).map(function (t) {
      return '<li class="tl-item" data-reveal><p class="tl-when">' + esc(t.when) + '</p><div class="tl-body"><h3>' + esc(t.title) + '</h3><p>' + esc(t.text) + '</p></div></li>';
    }).join('');
  }

  /* ---------- stories ---------- */
  var stl = $('story-list');
  if (stl) {
    stl.innerHTML = (D.stories || []).map(function (s, i) {
      return '<article class="story' + (i === 0 ? ' story-lg' : '') + '" data-reveal>' +
        '<div class="story-media"><img src="' + esc(S.photo(s.image.id, i === 0 ? 1200 : 700)) + '" alt="' + esc(s.image.alt) + '" width="' + (i === 0 ? 1200 : 700) + '" height="' + (i === 0 ? 900 : 520) + '" loading="lazy" onerror="this.onerror=null;this.src=\'/assets/img/fallback.svg\'"></div>' +
        '<div class="story-body"><p class="story-meta"><span>' + esc(s.tag) + '</span><span aria-hidden="true">·</span><span>' + esc(s.read) + '</span><span class="sample-chip">Sample story</span></p>' +
        '<h3 class="story-title">' + esc(s.title) + '</h3><p class="text-soft">' + esc(s.text) + '</p>' +
        '<a class="link-arrow mt-4" href="/inquiry">Plan a day like this <i data-lucide="arrow-right" class="h-4 w-4" aria-hidden="true"></i></a></div>' +
      '</article>';
    }).join('');
  }

  /* ---------- FAQ (accordion) ---------- */
  var fq = $('faq-list');
  if (fq) {
    fq.innerHTML = (D.faqs || []).map(function (f, i) {
      return '<div class="faq-item">' +
        '<h3><button type="button" class="faq-q" id="faq-b' + i + '" aria-expanded="' + (i === 0 ? 'true' : 'false') + '" aria-controls="faq-p' + i + '"><span>' + esc(f.q) + '</span><i data-lucide="plus" class="faq-ico h-4 w-4" aria-hidden="true"></i></button></h3>' +
        '<div class="faq-a" id="faq-p' + i + '" role="region" aria-labelledby="faq-b' + i + '"' + (i === 0 ? '' : ' hidden') + '><p>' + esc(f.a) + '</p></div></div>';
    }).join('');
    fq.addEventListener('click', function (e) {
      var b = e.target.closest('.faq-q');
      if (!b) return;
      var open = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', open ? 'false' : 'true');
      var panel = document.getElementById(b.getAttribute('aria-controls'));
      if (panel) panel.hidden = open;
    });
  }

  /* ---------- contact ---------- */
  if ($('c-address')) {
    $('c-address').textContent = C.address;
    $('c-hours').innerHTML = esc((C.hours || {}).studio) + '<br>' + esc((C.hours || {}).friday);
    $('c-phone').textContent = C.phone;
    $('c-phone').setAttribute('href', 'tel:' + C.phoneHref);
    $('c-email').textContent = C.email;
    $('c-email').setAttribute('href', 'mailto:' + C.email);
    $('c-wa').setAttribute('href', S.waUrl(C.whatsappHello));
    $('c-map').setAttribute('href', C.mapUrl);
  }

  S.reveal();
  S.icons();
})();
