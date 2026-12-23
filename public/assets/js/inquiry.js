/* ============================================================
   SONAR REKHA WEDDING STUDIO — couple brief (/inquiry)
   Names and contact, date or flexible window, city/area, events,
   guest band, budget band, style, planning help, shortlist (with
   remove), notes; inline validation with an error summary; local
   draft; reference number; WhatsApp hand-off after the visitor
   presses send. Clearly an inquiry only: no reservation or payment.
   ============================================================ */
(function () {
  'use strict';
  var S = window.Studio;
  if (!S) return;
  var C = S.cfg, D = S.data, esc = S.esc;
  var $ = function (id) { return document.getElementById(id); };
  var form = $('inquiry-form');
  if (!form) return;
  var KEYS = C.storageKeys || {};
  var RULES = C.inquiry || {};
  var MIN_DAYS = RULES.minDaysAhead || 14;
  var MAX_YEARS = RULES.maxYearsAhead || 3;
  var NOTES_MAX = RULES.notesMax || 500;
  var NOTES_MSG = RULES.notesInMessage || 220;
  var PHONE = /^01[3-9]\d{8}$/;
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var blank = function () {
    return { name1: '', name2: '', phone: '', email: '', dateMode: 'exact', date: '', window: '', area: '', areaDetail: '', events: [], guests: '', budget: '', styles: [], pkg: '', notes: '', consent: false };
  };
  var st = blank();
  var lastSend = null;

  /* ---------- helpers ---------- */
  function today() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function minDay() { var d = today(); d.setDate(d.getDate() + MIN_DAYS); return d; }
  function maxDay() { var d = today(); d.setFullYear(d.getFullYear() + MAX_YEARS); return d; }
  function phoneNorm(v) {
    var d = String(v || '').replace(/\D/g, '');
    if (d.indexOf('880') === 0) d = d.slice(2);
    else if (d.indexOf('88') === 0 && d.length === 13) d = d.slice(2);
    return d;
  }
  function clip(s, n) { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).trim() + '…' : s; }
  function oneLine(s) { return String(s || '').replace(/[\r\n]+/g, ' ').replace(/\s{2,}/g, ' ').trim(); }
  var PACKAGES = [{ id: '', label: 'Not sure yet' }, { id: 'match', label: 'Vendor suggestions only (free)' }].concat((D.packages || []).map(function (p) {
    return { id: p.id, label: p.name + ' (from ' + S.money(p.price) + ')' };
  }));
  function pkgName(id) {
    if (id === 'match') return 'Vendor suggestions only';
    var p = (D.packages || []).filter(function (x) { return x.id === id; })[0];
    return p ? p.name : '';
  }

  /* ---------- render controls ---------- */
  function renderControls() {
    $('f-window').innerHTML = '<option value="">Choose a window</option>' + (C.flexibleWindows || []).map(function (w) {
      return '<option value="' + esc(w.id) + '">' + esc(w.label) + '</option>';
    }).join('');
    $('f-area').innerHTML = '<option value="">Choose a city or area</option>' + (D.areas || []).map(function (a) {
      return '<option value="' + esc(a.id) + '">' + esc(a.label) + ' — ' + esc(a.detail) + '</option>';
    }).join('') + '<option value="other">Somewhere else in Bangladesh</option>';
    $('f-guests').innerHTML = '<option value="">Choose a guest count</option>' + (C.guestBands || []).map(function (g) {
      return '<option value="' + esc(g.id) + '">' + esc(g.label) + ' guests</option>';
    }).join('');
    $('f-package').innerHTML = PACKAGES.map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(p.label) + '</option>'; }).join('');
    $('f-events').innerHTML = (C.eventTypes || []).map(function (ev) {
      return '<label class="check-card"><input type="checkbox" name="events" value="' + esc(ev.id) + '"><span class="check-box" aria-hidden="true"><i data-lucide="check" class="h-3.5 w-3.5"></i></span><span>' + esc(ev.label) + '</span></label>';
    }).join('');
    $('f-budget').innerHTML = (C.budgetBands || []).map(function (b) {
      return '<label class="band-card"><input type="radio" name="budget" value="' + esc(b.id) + '"><span class="band-card-glyph" aria-hidden="true">' + esc(b.glyph) + '</span><span class="band-card-name">' + esc(b.label) + '</span><span class="band-card-range">' + esc(b.range) + '</span></label>';
    }).join('');
    $('f-styles').innerHTML = (D.styles || []).map(function (s) {
      return '<label class="chip-check"><input type="checkbox" name="styles" value="' + esc(s.id) + '"><span>' + esc(s.label) + '</span></label>';
    }).join('');
    $('f-date').setAttribute('min', S.isoDay(minDay()));
    $('f-date').setAttribute('max', S.isoDay(maxDay()));
    $('h-date').textContent = 'At least ' + MIN_DAYS + ' days from today. No date yet? Choose "We are flexible".';
    $('f-notes').setAttribute('maxlength', String(NOTES_MAX));
  }

  /* ---------- state <-> form ---------- */
  function checkedValues(name) {
    return Array.prototype.slice.call(form.querySelectorAll('input[name="' + name + '"]:checked')).map(function (i) { return i.value; });
  }
  function readForm() {
    st.name1 = $('f-name1').value.trim();
    st.name2 = $('f-name2').value.trim();
    st.phone = $('f-phone').value.trim();
    st.email = $('f-email').value.trim();
    var dm = form.querySelector('input[name="dateMode"]:checked');
    st.dateMode = dm ? dm.value : 'exact';
    st.date = $('f-date').value;
    st.window = $('f-window').value;
    st.area = $('f-area').value;
    st.areaDetail = $('f-area-detail').value.trim();
    st.events = checkedValues('events');
    st.guests = $('f-guests').value;
    var b = form.querySelector('input[name="budget"]:checked');
    st.budget = b ? b.value : '';
    st.styles = checkedValues('styles');
    st.pkg = $('f-package').value;
    st.notes = $('f-notes').value.slice(0, NOTES_MAX);
    st.consent = $('f-consent').checked;
  }
  function setChecks(name, values) {
    form.querySelectorAll('input[name="' + name + '"]').forEach(function (i) { i.checked = values.indexOf(i.value) > -1; });
  }
  function fillForm() {
    $('f-name1').value = st.name1; $('f-name2').value = st.name2; $('f-phone').value = st.phone; $('f-email').value = st.email;
    form.querySelectorAll('input[name="dateMode"]').forEach(function (i) { i.checked = i.value === st.dateMode; });
    $('f-date').value = st.date; $('f-window').value = st.window; $('f-area').value = st.area; $('f-area-detail').value = st.areaDetail;
    setChecks('events', st.events);
    $('f-guests').value = st.guests;
    form.querySelectorAll('input[name="budget"]').forEach(function (i) { i.checked = i.value === st.budget; });
    setChecks('styles', st.styles);
    $('f-package').value = st.pkg;
    $('f-notes').value = st.notes;
    $('f-consent').checked = !!st.consent;
  }
  function renderMode() {
    var flex = st.dateMode === 'flexible';
    $('wrap-date').hidden = flex;
    $('wrap-window').hidden = !flex;
    $('area-detail-tag').textContent = st.area === 'other' ? 'required' : 'optional';
    $('area-detail-tag').className = st.area === 'other' ? 'req' : 'opt';
    $('notes-count').textContent = st.notes.length + ' / ' + NOTES_MAX;
  }

  /* ---------- shortlist ---------- */
  function renderShortlist() {
    var list = S.shortlist();
    $('short-empty').hidden = !!list.length;
    $('short-foot').hidden = !list.length;
    $('short-list').hidden = !list.length;
    $('short-list').innerHTML = list.map(function (id) {
      var v = S.vendor(id);
      var img = (v.images || [])[0] || {};
      return '<li class="short-item">' +
        '<img src="' + esc(S.photo(img.id, 160)) + '" alt="" width="64" height="64" loading="lazy" onerror="this.onerror=null;this.src=\'/assets/img/fallback.svg\'">' +
        '<div class="min-w-0 flex-1"><p class="short-cat">' + esc(S.categoryLabel(v.category)) + ' · sample</p><a class="short-name" href="/vendor?id=' + encodeURIComponent(v.id) + '">' + esc(v.name) + '</a>' +
        '<p class="short-meta">From ' + esc(S.money(v.from)) + ' · ' + esc((S.band(v.budgetBand) || {}).label || '') + ' band</p></div>' +
        '<button type="button" class="icon-btn" data-unlist="' + esc(v.id) + '" aria-label="Remove ' + esc(v.name) + ' from your shortlist"><i data-lucide="x" class="h-4 w-4" aria-hidden="true"></i></button>' +
      '</li>';
    }).join('');
    $('short-count').textContent = list.length + ' of ' + (RULES.maxShortlist || 12) + ' saved';
    S.icons();
  }
  $('short-list').addEventListener('click', function (e) {
    var b = e.target.closest('[data-unlist]');
    if (!b) return;
    var id = b.getAttribute('data-unlist');
    var v = S.vendor(id);
    var items = Array.prototype.slice.call($('short-list').querySelectorAll('[data-unlist]'));
    var idx = items.indexOf(b);
    S.removeFromShortlist(id);
    if (v) S.toast(v.name + ' removed from your shortlist', 'info');
    var next = $('short-list').querySelectorAll('[data-unlist]');
    var target = next[Math.min(idx, next.length - 1)];
    if (target) target.focus(); else { var link = $('short-empty').querySelector('a'); if (link) link.focus(); }
  });
  $('short-clear').addEventListener('click', function () {
    S.clearShortlist();
    S.toast('Shortlist cleared', 'info');
    var link = $('short-empty').querySelector('a'); if (link) link.focus();
  });
  document.addEventListener('shortlist:change', function () { renderShortlist(); renderPreview(); });

  /* ---------- message ---------- */
  function areaText() {
    var base = st.area === 'other' ? '' : S.areaLabel(st.area);
    var detail = clip(oneLine(st.areaDetail), 60);
    if (base && detail) return base + ' — ' + detail;
    return base || detail;
  }
  function dateText() {
    if (st.dateMode === 'flexible') { var w = S.flexWindow(st.window); return w ? 'Flexible, ' + w.label : ''; }
    return S.formatDate(st.date);
  }
  function joinParts(parts) { return parts.filter(Boolean).join(' · '); }
  /* Keeps the encoded wa.me link under MAX_URL by shortening notes, then the shortlist list. */
  var MAX_URL = 1800;
  function buildMessage(ref) {
    var steps = [[NOTES_MSG, 99], [140, 99], [80, 99], [80, 8], [80, 5], [0, 5], [0, 3]];
    var msg = '';
    for (var i = 0; i < steps.length; i++) {
      msg = composeMessage(ref, steps[i][0], steps[i][1]);
      if (S.waUrl(msg).length <= MAX_URL) return msg;
    }
    return msg;
  }
  function composeMessage(ref, notesMax, shortMax) {
    var lines = ['💍 WEDDING PLANNING INQUIRY — Ref: ' + ref];
    var couple = [clip(oneLine(st.name1), 60), clip(oneLine(st.name2), 60)].filter(Boolean).join(' & ');
    var phone = phoneNorm(st.phone);
    lines.push(joinParts([couple ? '👫 Couple: ' + couple : '', phone ? '📞 ' + phone : '', st.email ? '✉️ ' + clip(st.email, 80) : '']));
    var where = areaText(), when = dateText();
    lines.push(joinParts([where ? '📍 City/area: ' + where : '', when ? '🗓️ Date: ' + when : '']));
    var evs = st.events.map(function (e) { var t = S.eventType(e); return t ? t.label : ''; }).filter(Boolean);
    var g = S.guestBand(st.guests);
    lines.push(joinParts([evs.length ? '🎉 Events: ' + evs.join(', ') : '', g ? '👥 Guests: ' + g.label : '']));
    var b = S.band(st.budget);
    var sty = st.styles.map(S.styleLabel).filter(Boolean);
    lines.push(joinParts([b ? '💰 Budget band: ' + b.label + ' (' + b.range + ')' : '', sty.length ? '✨ Style: ' + sty.join(', ') : '']));
    var sl = S.shortlist().map(function (id) { var v = S.vendor(id); return v ? v.name + ' (' + S.categoryLabel(v.category) + ')' : ''; }).filter(Boolean);
    if (sl.length) lines.push('🤝 Shortlist: ' + (sl.length > shortMax ? sl.slice(0, shortMax).join(', ') + ' +' + (sl.length - shortMax) + ' more' : sl.join(', ')));
    var notes = [];
    if (pkgName(st.pkg)) notes.push('Planning help: ' + pkgName(st.pkg) + '.');
    if (st.notes.trim() && notesMax > 0) notes.push(clip(oneLine(st.notes), notesMax));
    else if (st.notes.trim()) notes.push('More details to follow in this chat.');
    if (notes.length) lines.push('📝 Notes: ' + notes.join(' '));
    return lines.filter(Boolean).join('\n');
  }
  function renderPreview() {
    var msg = buildMessage((C.refPrefix || 'WP') + '-······');
    $('preview').textContent = msg;
    $('preview-len').textContent = msg.length + ' characters';
  }

  /* ---------- validation ---------- */
  var LABELS = { name1: 'Your name', phone: 'Mobile number', email: 'Email', date: 'Wedding date', window: 'Preferred window', area: 'City / area', areaDetail: 'Neighbourhood or venue', events: 'Events', guests: 'Guests', budget: 'Budget band', consent: 'Inquiry only' };
  var ORDER = ['name1', 'phone', 'email', 'date', 'window', 'area', 'areaDetail', 'events', 'guests', 'budget', 'consent'];
  function setErr(name, msg) {
    var f = form.querySelector('[data-field="' + name + '"]');
    if (!f) return;
    f.classList.toggle('is-invalid', !!msg);
    var p = f.querySelector('.field-error');
    if (p) p.innerHTML = msg ? '<i data-lucide="circle-alert" class="h-3.5 w-3.5" aria-hidden="true"></i>' + esc(msg) : '';
    f.querySelectorAll('input, select, textarea').forEach(function (el) {
      if (el.type === 'checkbox' && name !== 'consent') return;
      if (el.type === 'radio') return;
      if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    });
    var group = f.querySelector('[role="group"], [role="radiogroup"]');
    if (group) { if (msg) group.setAttribute('aria-invalid', 'true'); else group.removeAttribute('aria-invalid'); }
  }
  function errors() {
    var e = {};
    if (st.name1.replace(/[^\p{L}]/gu, '').length < 2) e.name1 = 'Enter your name (at least 2 letters).';
    var ph = phoneNorm(st.phone);
    if (!ph) e.phone = 'Enter a mobile number so a planner can reply.';
    else if (!PHONE.test(ph)) e.phone = 'Enter an 11-digit Bangladeshi mobile number starting with 01, e.g. 01712345678.';
    if (st.email && !EMAIL.test(st.email)) e.email = 'Check the email address, or leave it blank.';
    if (st.dateMode === 'flexible') {
      if (!S.flexWindow(st.window)) e.window = 'Choose a window, or "Not decided yet".';
    } else {
      var d = S.parseDay(st.date);
      if (!st.date) e.date = 'Choose your main event date, or switch to "We are flexible".';
      else if (!d) e.date = 'Enter a valid date.';
      else if (d < today()) e.date = 'That date has passed. Choose a future date.';
      else if (d < minDay()) e.date = 'We need at least ' + MIN_DAYS + ' days to plan. Choose a later date or talk to us on WhatsApp.';
      else if (d > maxDay()) e.date = 'We plan up to ' + MAX_YEARS + ' years ahead. Choose a nearer date or a flexible window.';
    }
    if (!st.area) e.area = 'Choose where the wedding will be.';
    else if (st.area === 'other' && st.areaDetail.length < 2) e.areaDetail = 'Tell us the city or area.';
    if (!st.events.length) e.events = 'Choose at least one event.';
    if (!S.guestBand(st.guests)) e.guests = 'Choose a guest count band.';
    if (!S.band(st.budget)) e.budget = 'Choose a budget band. It helps us suggest vendors who fit.';
    if (!st.consent) e.consent = 'Please confirm you understand this is an inquiry, not a booking.';
    return e;
  }
  function validate() {
    var e = errors();
    ORDER.forEach(function (k) { setErr(k, e[k]); });
    var keys = ORDER.filter(function (k) { return e[k]; });
    var box = $('form-errors');
    if (keys.length) {
      $('form-error-list').innerHTML = keys.map(function (k) { return '<li><a href="#" data-jump="' + k + '">' + esc(LABELS[k] || k) + ': ' + esc(e[k]) + '</a></li>'; }).join('');
      box.hidden = false;
      try { box.focus({ preventScroll: false }); } catch (err) { box.focus(); }
    } else {
      box.hidden = true;
    }
    S.icons();
    return !keys.length;
  }
  $('form-errors').addEventListener('click', function (e) {
    var a = e.target.closest('[data-jump]');
    if (!a) return;
    e.preventDefault();
    var f = form.querySelector('[data-field="' + a.getAttribute('data-jump') + '"]');
    var el = f && f.querySelector('input:not([type="hidden"]), select, textarea');
    if (el) el.focus();
  });

  /* ---------- draft ---------- */
  var DKEY = KEYS.draft || 'wp.draft.v1';
  var t0;
  function saveDraft() {
    clearTimeout(t0);
    t0 = setTimeout(function () {
      var copy = {};
      Object.keys(st).forEach(function (k) { if (k !== 'consent') copy[k] = st[k]; });
      S.write(DKEY, { savedAt: new Date().toISOString(), data: copy });
    }, 250);
  }
  function restoreDraft() {
    var d = S.read(DKEY, null);
    if (!d || typeof d !== 'object' || !d.data || typeof d.data !== 'object') return false;
    var base = blank();
    Object.keys(base).forEach(function (k) {
      if (!(k in d.data)) return;
      var val = d.data[k];
      if (Array.isArray(base[k])) { if (Array.isArray(val)) st[k] = val.filter(function (x) { return typeof x === 'string'; }); }
      else if (typeof val === typeof base[k]) st[k] = val;
    });
    if (st.dateMode !== 'flexible') st.dateMode = 'exact';
    st.events = st.events.filter(function (x) { return S.eventType(x); });
    st.styles = st.styles.filter(function (x) { return S.style(x); });
    if (st.guests && !S.guestBand(st.guests)) st.guests = '';
    if (st.budget && !S.band(st.budget)) st.budget = '';
    if (st.area && st.area !== 'other' && !S.area(st.area)) st.area = '';
    if (st.window && !S.flexWindow(st.window)) st.window = '';
    if (st.pkg && !pkgName(st.pkg)) st.pkg = '';
    var day = S.parseDay(st.date);
    if (!day || day < today()) st.date = '';
    st.consent = false;
    $('draft-text').textContent = 'Your draft from ' + (S.timeAgo(d.savedAt) || 'earlier') + ' is restored.';
    $('draft-bar').hidden = false;
    return true;
  }
  $('draft-clear').addEventListener('click', function () {
    S.remove(DKEY);
    st = blank();
    fillForm();
    ORDER.forEach(function (k) { setErr(k, ''); });
    $('form-errors').hidden = true;
    $('draft-bar').hidden = true;
    renderMode();
    renderPreview();
    S.toast('Brief cleared. Your shortlist is kept.', 'info');
    $('f-name1').focus();
  });

  /* ---------- recent inquiries ---------- */
  var IKEY = KEYS.inquiries || 'wp.inquiries.v1';
  function inquiries() {
    var l = S.read(IKEY, []);
    return Array.isArray(l) ? l.filter(function (x) { return x && typeof x.ref === 'string'; }).slice(0, 10) : [];
  }
  function renderRecent() {
    var list = inquiries();
    $('recent-panel').hidden = !list.length;
    $('recent-list').innerHTML = list.map(function (x) {
      return '<div class="recent-item"><span class="min-w-0"><b>' + esc(x.ref) + '</b><span class="block text-xs text-muted">' + esc(x.summary || '') + '</span></span><span class="shrink-0 text-xs text-muted">' + esc(S.timeAgo(x.at)) + '</span></div>';
    }).join('');
  }

  /* ---------- update cycle ---------- */
  function onEdit(ev) {
    readForm();
    var t = ev.target;
    var f = t.closest && t.closest('[data-field]');
    if (f && f.classList.contains('is-invalid')) {
      var name = f.getAttribute('data-field');
      var now = errors();
      if (!now[name]) setErr(name, '');
    }
    if (t.name === 'dateMode') { setErr('date', ''); setErr('window', ''); }
    if (t.id === 'f-area' && st.area !== 'other') setErr('areaDetail', '');
    renderMode();
    renderPreview();
    saveDraft();
  }
  form.addEventListener('input', onEdit);
  form.addEventListener('change', onEdit);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    readForm();
    if (!validate()) return;
    var ref = S.ref();
    var msg = buildMessage(ref);
    var url = S.waUrl(msg);
    lastSend = { ref: ref, msg: msg, url: url };
    var list = inquiries().filter(function (x) { return x.ref !== ref; });
    var b = S.band(st.budget);
    list.unshift({ ref: ref, at: new Date().toISOString(), summary: [dateText(), areaText(), b ? b.label : '', S.shortlist().length + ' shortlisted'].filter(Boolean).join(' · ') });
    S.write(IKEY, list.slice(0, 10));
    window.open(url, '_blank', 'noopener');
    $('inquiry-layout').hidden = true;
    $('draft-bar').hidden = true;
    $('handoff').hidden = false;
    $('ho-ref').textContent = ref;
    $('ho-msg').textContent = msg;
    $('ho-wa').setAttribute('href', url);
    window.scrollTo({ top: 0, behavior: S.reducedMotion() ? 'auto' : 'smooth' });
    try { $('ho-title').focus({ preventScroll: true }); } catch (err) { $('ho-title').focus(); }
    S.icons();
  });
  $('ho-copy').addEventListener('click', function () {
    if (!lastSend) return;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(lastSend.msg).then(function () { S.toast('Message copied', 'success'); }, function () { S.toast('Copy failed — select the text instead', 'error'); });
    else S.toast('Copy is not available in this browser', 'error');
  });
  $('ho-edit').addEventListener('click', function () {
    $('handoff').hidden = true;
    $('inquiry-layout').hidden = false;
    renderRecent();
    $('f-name1').focus();
  });

  /* ---------- boot ---------- */
  renderControls();
  restoreDraft();
  var p = function (k) { return S.param(k); };
  var pd = p('date');
  if (pd && S.parseDay(pd) && S.parseDay(pd) >= today()) { st.date = pd; st.dateMode = 'exact'; }
  if (p('area') && S.area(p('area'))) st.area = p('area');
  if (p('guests') && S.guestBand(p('guests'))) st.guests = p('guests');
  if (p('package') && pkgName(p('package'))) st.pkg = p('package');
  if (p('style') && S.style(p('style')) && st.styles.indexOf(p('style')) === -1) st.styles.push(p('style'));
  var pv = p('vendor');
  var askVendor = pv ? S.vendor(pv) : null;
  fillForm();
  renderMode();
  renderShortlist();
  if (askVendor) {
    var had = S.inShortlist(askVendor.id);
    if (S.addToShortlist(askVendor.id) && !had) S.toast(askVendor.name + ' added to your shortlist', 'success');
  } else if (pv) {
    S.toast('That vendor link is not recognised, so nothing was added.', 'error');
  }
  /* Drop ?vendor= once handled, so a reload does not re-add a vendor the couple removed. */
  if (pv && window.history && window.history.replaceState) {
    try {
      var qs = new URLSearchParams(window.location.search);
      qs.delete('vendor');
      var rest = qs.toString();
      window.history.replaceState(null, '', window.location.pathname + (rest ? '?' + rest : '') + window.location.hash);
    } catch (err) { /* ignore */ }
  }
  readForm();
  renderMode();
  renderPreview();
  renderRecent();
  if (window.location.hash === '#shortlist') {
    var sh = $('shortlist');
    if (sh && sh.scrollIntoView) sh.scrollIntoView();
  }
})();
