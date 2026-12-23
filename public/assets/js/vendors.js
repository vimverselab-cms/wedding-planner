/* ============================================================
   SONAR REKHA WEDDING STUDIO — vendor directory (/vendors)
   Search and filters (category, area served, style, budget band),
   removable filter chips, result count, sort, reset, empty state
   and the shortlist bar. Filters are kept in the address bar
   (/vendors?category=decor&style=garden) so a view can be shared.
   ============================================================ */
(function () {
  'use strict';
  var S = window.Studio;
  if (!S) return;
  var C = S.cfg, D = S.data, esc = S.esc;
  var $ = function (id) { return document.getElementById(id); };
  if (!$('vendor-list')) return;

  var SORTS = [
    { id: 'recommended', label: 'Sort: Recommended' },
    { id: 'name', label: 'Sort: Name A–Z' },
    { id: 'band', label: 'Sort: Budget band, low to high' }
  ];
  var st = { q: '', category: '', area: '', styles: [], band: '', sort: 'recommended' };

  function rank(bandId) { var b = S.band(bandId); return b ? b.rank : 99; }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, ''); }

  function haystack(v) {
    return norm([v.name, S.categoryLabel(v.category), v.intro, v.packageSummary, (v.includes || []).join(' '),
      (v.areas || []).map(S.areaLabel).join(' '), (v.style || []).map(S.styleLabel).join(' ')].join(' '));
  }

  /* Each filter can be skipped, so chip counts reflect the other active filters. */
  function matches(v, skip) {
    skip = skip || '';
    if (skip !== 'q' && st.q) {
      var words = norm(st.q).split(/\s+/).filter(Boolean);
      var h = haystack(v);
      for (var i = 0; i < words.length; i++) if (h.indexOf(words[i]) === -1) return false;
    }
    if (skip !== 'category' && st.category && v.category !== st.category) return false;
    if (skip !== 'area' && st.area && (v.areas || []).indexOf(st.area) === -1) return false;
    if (skip !== 'styles' && st.styles.length) {
      var any = st.styles.some(function (s) { return (v.style || []).indexOf(s) > -1; });
      if (!any) return false;
    }
    if (skip !== 'band' && st.band && rank(v.budgetBand) > rank(st.band)) return false;
    return true;
  }

  function sorted(list) {
    var out = list.slice();
    if (st.sort === 'name') out.sort(function (a, b) { return a.name.localeCompare(b.name); });
    else if (st.sort === 'band') out.sort(function (a, b) { return rank(a.budgetBand) - rank(b.budgetBand) || a.name.localeCompare(b.name); });
    else out.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
    return out;
  }

  function count(skip, test) {
    return S.vendors().filter(function (v) { return matches(v, skip) && test(v); }).length;
  }

  /* ---------- controls ---------- */
  function renderControls() {
    $('f-cats').innerHTML =
      '<button type="button" class="chip" data-cat="" aria-pressed="' + (!st.category) + '">All<span class="chip-count">' + count('category', function () { return true; }) + '</span></button>' +
      (D.categories || []).map(function (c) {
        var n = count('category', function (v) { return v.category === c.id; });
        return '<button type="button" class="chip" data-cat="' + esc(c.id) + '" aria-pressed="' + (st.category === c.id) + '"><i data-lucide="' + esc(c.icon) + '" class="h-3.5 w-3.5" aria-hidden="true"></i>' + esc(c.label) + '<span class="chip-count">' + n + '</span></button>';
      }).join('');
    $('f-styles').innerHTML = (D.styles || []).map(function (s) {
      var on = st.styles.indexOf(s.id) > -1;
      var n = count('styles', function (v) { return (v.style || []).indexOf(s.id) > -1; });
      return '<button type="button" class="chip chip-soft" data-style="' + esc(s.id) + '" aria-pressed="' + on + '">' + esc(s.label) + '<span class="chip-count">' + n + '</span></button>';
    }).join('');
    $('f-bands').innerHTML =
      '<label class="band-opt"><input type="radio" name="band" value=""' + (!st.band ? ' checked' : '') + '><span class="band-dot" aria-hidden="true"></span><span class="band-text"><b>Any budget</b></span></label>' +
      (C.budgetBands || []).map(function (b) {
        var n = count('band', function (v) { return rank(v.budgetBand) <= b.rank; });
        return '<label class="band-opt"><input type="radio" name="band" value="' + esc(b.id) + '"' + (st.band === b.id ? ' checked' : '') + '><span class="band-dot" aria-hidden="true"></span>' +
          '<span class="band-text"><b>' + esc(b.label) + ' <span class="band-glyph" aria-hidden="true">' + esc(b.glyph) + '</span></b><small>' + esc(b.range) + '</small></span><span class="chip-count">' + n + '</span></label>';
      }).join('');
    var areaSel = $('f-area');
    areaSel.innerHTML = '<option value="">Any area</option>' + (D.areas || []).map(function (a) {
      var n = count('area', function (v) { return (v.areas || []).indexOf(a.id) > -1; });
      return '<option value="' + esc(a.id) + '">' + esc(a.label) + ' (' + n + ')</option>';
    }).join('');
    areaSel.value = st.area;
    if (!$('f-sort').options.length) {
      $('f-sort').innerHTML = SORTS.map(function (s) { return '<option value="' + s.id + '">' + esc(s.label) + '</option>'; }).join('');
    }
    $('f-sort').value = st.sort;
    if (document.activeElement !== $('f-q')) $('f-q').value = st.q;
  }

  function activeFilters() {
    var out = [];
    if (st.q) out.push({ key: 'q', label: 'Search: “' + st.q + '”' });
    if (st.category) out.push({ key: 'category', label: 'Category: ' + ((S.category(st.category) || {}).label || st.category) });
    if (st.area) out.push({ key: 'area', label: 'Area: ' + S.areaLabel(st.area) });
    st.styles.forEach(function (s) { out.push({ key: 'style', value: s, label: 'Style: ' + S.styleLabel(s) }); });
    if (st.band) { var b = S.band(st.band); out.push({ key: 'band', label: 'Budget: ' + (b ? b.label + ' (' + b.range + ')' : st.band) }); }
    return out;
  }

  function renderChips(active) {
    var box = $('active-chips');
    box.hidden = !active.length;
    box.innerHTML = active.map(function (a) {
      return '<button type="button" class="active-chip" data-remove="' + esc(a.key) + '"' + (a.value ? ' data-value="' + esc(a.value) + '"' : '') + ' aria-label="Remove filter ' + esc(a.label) + '"><span>' + esc(a.label) + '</span><i data-lucide="x" class="h-3.5 w-3.5" aria-hidden="true"></i></button>';
    }).join('') + (active.length > 1 ? '<button type="button" class="text-btn" id="f-reset-chips">Clear all</button>' : '');
    var fc = $('filter-count');
    fc.hidden = !active.length;
    fc.textContent = String(active.length);
  }

  function render() {
    var list = sorted(S.vendors().filter(function (v) { return matches(v); }));
    var total = S.vendors().length;
    var active = activeFilters();
    $('vendor-list').innerHTML = list.map(function (v) { return S.vendorCard(v); }).join('');
    $('vendor-list').hidden = !list.length;
    $('empty-state').hidden = !!list.length;
    $('result-count').textContent = list.length === total && !active.length ? 'Showing all ' + total + ' sample vendors' :
      list.length + ' of ' + total + ' vendor' + (total === 1 ? '' : 's') + ' match';
    if (!list.length) {
      var hint = 'Try removing a filter.';
      if (st.q) hint = 'Nothing mentions “' + st.q + '” with these filters. Check the spelling or remove the search.';
      else if (st.band && st.band !== 'grand') hint = 'Few vendors in this mix start within the ' + S.band(st.band).label + ' band. Try a wider budget or another area.';
      else if (st.area) hint = 'No vendor in this mix lists ' + S.areaLabel(st.area) + '. Many travel on request, so ask a planner.';
      $('empty-hint').textContent = hint;
    }
    renderControls();
    renderChips(active);
    syncUrl();
    S.syncShortlist();
    S.icons();
  }

  /* ---------- URL state ---------- */
  function syncUrl() {
    var q = [];
    if (st.category) q.push('category=' + encodeURIComponent(st.category));
    if (st.area) q.push('area=' + encodeURIComponent(st.area));
    if (st.styles.length) q.push('style=' + encodeURIComponent(st.styles.join(',')));
    if (st.band) q.push('band=' + encodeURIComponent(st.band));
    if (st.q) q.push('q=' + encodeURIComponent(st.q));
    if (st.sort !== 'recommended') q.push('sort=' + encodeURIComponent(st.sort));
    if (window.history && window.history.replaceState) {
      try { window.history.replaceState(null, '', window.location.pathname + (q.length ? '?' + q.join('&') : '')); } catch (err) { /* ignore */ }
    }
  }

  function readUrl() {
    var cat = S.param('category');
    if (cat && S.category(cat)) st.category = cat;
    var a = S.param('area');
    if (a && S.area(a)) st.area = a;
    var sty = S.param('style');
    if (sty) st.styles = sty.split(',').filter(function (x, i, arr) { return S.style(x) && arr.indexOf(x) === i; });
    var b = S.param('band');
    if (b && S.band(b)) st.band = b;
    var q = S.param('q');
    if (q) st.q = String(q).slice(0, 60).trim();
    var so = S.param('sort');
    if (so && SORTS.some(function (x) { return x.id === so; })) st.sort = so;
  }

  function reset() {
    st = { q: '', category: '', area: '', styles: [], band: '', sort: st.sort };
    render();
  }

  /* ---------- events ---------- */
  var filters = $('filters');
  filters.addEventListener('submit', function (e) { e.preventDefault(); });
  filters.addEventListener('click', function (e) {
    var c = e.target.closest('[data-cat]');
    if (c) { st.category = c.getAttribute('data-cat'); render(); focusSame('[data-cat="' + st.category + '"]'); return; }
    var s = e.target.closest('[data-style]');
    if (s) {
      var id = s.getAttribute('data-style');
      var i = st.styles.indexOf(id);
      if (i > -1) st.styles.splice(i, 1); else st.styles.push(id);
      render();
      focusSame('[data-style="' + id + '"]');
    }
  });
  function focusSame(sel) {
    var el = filters.querySelector(sel);
    if (el) { try { el.focus({ preventScroll: true }); } catch (err) { el.focus(); } }
  }
  filters.addEventListener('change', function (e) {
    var t = e.target;
    if (t.name === 'band') { st.band = t.value; render(); focusSame('input[name="band"][value="' + st.band + '"]'); }
    else if (t.id === 'f-area') { st.area = t.value; render(); focusSame('#f-area'); }
  });
  var qTimer;
  $('f-q').addEventListener('input', function () {
    clearTimeout(qTimer);
    var el = this;
    qTimer = setTimeout(function () { st.q = el.value.trim().slice(0, 60); render(); }, 160);
  });
  $('f-sort').addEventListener('change', function () { st.sort = this.value; render(); });
  $('active-chips').addEventListener('click', function (e) {
    if (e.target.closest('#f-reset-chips')) { reset(); $('f-q').focus(); return; }
    var b = e.target.closest('[data-remove]');
    if (!b) return;
    var k = b.getAttribute('data-remove');
    if (k === 'style') st.styles = st.styles.filter(function (x) { return x !== b.getAttribute('data-value'); });
    else if (k === 'q') st.q = '';
    else st[k] = '';
    render();
    var next = $('active-chips').querySelector('[data-remove]');
    if (next) next.focus(); else $('f-q').focus();
  });
  $('f-reset-side').addEventListener('click', reset);
  $('f-reset-empty').addEventListener('click', function () { reset(); $('f-q').focus(); });

  var toggle = $('filter-toggle');
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
    filters.classList.toggle('is-open', !open);
  });

  /* ---------- shortlist bar ---------- */
  function renderBar() {
    var n = S.shortlist().length;
    $('shortlist-bar').hidden = !n;
    document.body.classList.toggle('has-bar', n > 0);
    $('sb-count').textContent = String(n);
    $('sb-label').textContent = n === 1 ? 'vendor saved' : 'vendors saved';
  }
  document.addEventListener('shortlist:change', renderBar);

  readUrl();
  render();
  renderBar();
})();
