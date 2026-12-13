// Entry point. Load data and view helpers first. Only render() changes the active route.
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const sheet = $('#sheet'),
  result = $('#result'),
  controls = $('#controls'),
  intro = $('#controls .intro');
const navIcons = { home: 'compass', visited: 'map', favorites: 'heart', history: 'history' };
const mobile = matchMedia('(max-width:899px)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let mode, spin, draft, only, origin, toastTimer;
function notify(message) {
  const box = $('#notice');
  (document.querySelector('dialog[open]') || document.body).append(box);
  box.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (box.textContent = ''), 2300);
}
function visit(id) {
  synchronize();
  toggle(visited, id);
  save('visitedPrefectures', [...visited]);
}
function setLanguage() {
  document.documentElement.lang = lang;
  document.title = t('pageTitle');
  $('meta[name=description]').content = t('description');
  $('.brand span').textContent = t('heading');
  $('#creditsLink').innerHTML = icon('picture') + t('allCredits');
  $('#language-select').value = lang;
  $('#language-select').setAttribute('aria-label', t('languageLabel'));
  $('#map-title').textContent = t('mapTitle');
  $('#map-desc').textContent = t('mapDescription');
  $('nav').innerHTML = Object.keys(navIcons)
    .map((key) => `<a href="#${key}">${icon(navIcons[key])}${t(key)}</a>`)
    .join('');
}
$('.language').insertAdjacentHTML('afterbegin', icon('globe'));
$('.language').insertAdjacentHTML('beforeend', icon('down'));
$('#language-select').onchange = (e) => {
  lang = e.target.value;
  save('preferredLanguage', lang);
  setLanguage();
  render();
};

function mapStatus(id) {
  if (mode === 'visited') return t(visited.has(id) ? 'visitedShort' : 'unvisitedShort');
  if (unvisited && visited.has(id)) return t('filtered');
  return t(selected.has(id) ? 'included' : 'excluded');
}
const parts = {};
for (const p of prefectures) {
  const g = (parts[p.id] = $('.prefecture.' + p.id));
  g.setAttribute('role', 'button');
  const showName = () => {
    if (!spin && !result.open) $('#mapHint').textContent = nameOf(p) + ' · ' + mapStatus(p.id);
  };
  const hideName = () => {
    if (!spin && !result.open)
      $('#mapHint').innerHTML = icon('touch') + t(mode === 'visited' ? 'visitHint' : 'mapHint');
  };
  g.onfocus = () => {
    showName();
    $('#mapHint').append(' · ' + t('arrows'));
  };
  g.onblur = hideName;
  g.onpointerenter = (e) => {
    if (e.pointerType === 'mouse') showName();
  };
  g.onpointerleave = hideName;
  g.setAttribute('tabindex', p.id === 'hokkaido' ? '0' : '-1');
  g.onkeydown = (e) => {
    if (['Enter', ' '].includes(e.key)) {
      e.preventDefault();
      g.onclick();
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const offset = ['ArrowUp', 'ArrowLeft'].includes(e.key) ? -1 : 1;
    const next = parts[ids[(ids.indexOf(p.id) + offset + 47) % 47]];
    g.setAttribute('tabindex', '-1');
    next.setAttribute('tabindex', '0');
    next.focus();
  };
  g.onclick = () => {
    if (spin || result.open) return;
    if (mode === 'visited') visit(p.id);
    else {
      synchronize();
      toggle(selected, p.id);
      save('selectedPrefectures', [...selected]);
    }
    drawMap();
    panel();
    notify(nameOf(p) + ' · ' + mapStatus(p.id));
  };
}
$('#okinawaLabel').onclick = () => parts.okinawa.onclick();
function drawMap(winner) {
  const log = mode === 'visited' && !winner;
  const pool = log ? visited : new Set(eligible());
  const island = $('#okinawaLabel');
  island.textContent = nameOf(byId.okinawa);
  island.disabled = !!winner || !!spin;
  island.setAttribute('aria-pressed', (log ? visited : selected).has('okinawa'));
  island.classList.toggle('selected', winner === 'okinawa');
  $('#japan-map').inert = !!winner || !!spin;
  for (const p of prefectures) {
    const g = parts[p.id];
    g.classList.toggle('active', pool.has(p.id));
    g.classList.toggle('winner', winner === p.id);
    g.classList.remove('flash');
    g.querySelector('title').textContent = nameOf(p);
    g.setAttribute('aria-label', nameOf(p));
    g.setAttribute('aria-pressed', (log ? visited : selected).has(p.id));
  }
  $('#mapHint').innerHTML = winner
    ? icon('pin') + nameOf(byId[winner])
    : icon('touch') + t(log ? 'visitHint' : 'mapHint');
  $('#pin').hidden = !winner;
  if (winner) {
    const [x, y] = points[winner];
    $('#pin').style.left = x / 10 + '%';
    $('#pin').style.top = y / 10 + '%';
  }
}
function errorFor(set, only) {
  return eligible(set, only).length ? '' : t(set.size ? 'noEligibleSelection' : 'noSelection');
}
function switcher(id, checked) {
  return `<label class="switch">${t('unvisitedOnly')}<input id="${id}" type="checkbox" role="switch" ${checked ? 'checked' : ''}></label>`;
}
function panel() {
  if (mode === 'visited') {
    showVisits();
    return;
  }
  const count = eligible().length;
  intro.querySelector('h1').textContent = t('title');
  intro.querySelector('p').textContent = t('intro');
  controls.innerHTML = `<div class="ticket">
 <div class="actions">
 <button id="start-button" class="primary" ${count ? '' : 'disabled'}>${icon('plane')}${t('start')}</button>
 <p role="alert" class="error">${errorFor(selected, unvisited)}</p>
 <button id="filters">${icon('filters')}${t('filters')} <strong>${t('count', count)}</strong></button>
 ${switcher('unvisited', unvisited)}
 </div></div>`;
  controls.firstElementChild.prepend(intro);
  $('#filters').onclick = () => navigate('filters');
  $('#unvisited').onchange = (e) => {
    unvisited = e.target.checked;
    save('unvisitedOnly', String(unvisited));
    drawMap();
    panel();
    $('#unvisited').focus();
  };
  $('#start-button').onclick = start;
}
function groups() {
  return districts
    .map(
      (region, i) => `<details>
 <summary>${nameOf(region)}<small data-counter="${i}"></small>${icon('down')}</summary>
 <div class="chips">${region.prefectures.map((p) => `<button data-pref="${p.id}">${nameOf(p)}${visited.has(p.id) ? icon('check') : ''}</button>`).join('')}</div></details>`
    )
    .join('');
}
function updateChips(root, set) {
  root
    .querySelectorAll('[data-pref]')
    .forEach((b) => b.setAttribute('aria-pressed', set.has(b.dataset.pref)));
  districts.forEach((region, i) => {
    const n = region.prefectures.filter((p) => set.has(p.id)).length;
    const all = n === region.prefectures.length;
    root.querySelector('[data-counter="' + i + '"]').innerHTML =
      (all && mode === 'visited' ? icon('medal') + t('badge') + ' ' : '') +
      n +
      ' / ' +
      region.prefectures.length;
    root
      .querySelector('[data-region="' + i + '"]')
      ?.setAttribute('aria-pressed', all ? 'true' : n ? 'mixed' : 'false');
  });
}
function updateFilters() {
  for (const b of $$('#sheet [data-pref]')) {
    const seen = visited.has(b.dataset.pref);
    b.classList.toggle('filtered', seen && only);
    b.innerHTML =
      nameOf(byId[b.dataset.pref]) +
      (seen ? '<small>' + t(only ? 'filtered' : 'seen') + '</small>' : '');
  }
  updateChips(sheet, draft);
  const count = eligible(draft, only).length;
  $('#apply').textContent = t('apply', count);
  $('#apply').disabled = !count;
  $('#filterError').textContent = errorFor(draft, only);
}
function filters() {
  draft = new Set(selected);
  only = unvisited;
  sheet.setAttribute('aria-labelledby', 'filterTitle');
  sheet.innerHTML = `<div class="sheetTop"><h2 id="filterTitle">${t('filters')}</h2><button id="cancel">${t('cancel')}</button></div>
 <div class="scroll">
 <div class="pair"><button id="all">${t('selectAll')}</button><button id="none">${t('clearAll')}</button></div>
 ${switcher('filterOnly', only)}
 <h3>${t('region')}</h3><div class="chips">${districts.map((r, i) => `<button data-region="${i}">${nameOf(r)}</button>`).join('')}</div>
 <h3>${t('individual')}</h3>${groups()}</div>
 <footer><p class="error" role="alert" id="filterError"></p><button aria-live="polite" id="apply" class="primary"></button></footer>`;
  $('#cancel').onclick = back;
  $('#all').onclick = () => {
    draft = new Set(ids);
    updateFilters();
  };
  $('#none').onclick = () => {
    draft.clear();
    updateFilters();
  };
  $('#filterOnly').onchange = (e) => {
    only = e.target.checked;
    updateFilters();
  };
  $$('[data-region]').forEach(
    (b) =>
      (b.onclick = () => {
        const add = b.getAttribute('aria-pressed') !== 'true';
        for (const p of districts[b.dataset.region].prefectures)
          add ? draft.add(p.id) : draft.delete(p.id);
        updateFilters();
      })
  );
  $$('#sheet [data-pref]').forEach(
    (b) =>
      (b.onclick = () => {
        toggle(draft, b.dataset.pref);
        updateFilters();
      })
  );
  $('#apply').onclick = () => {
    if (!eligible(draft, only).length) return;
    selected = draft;
    unvisited = only;
    save('selectedPrefectures', [...selected]);
    save('unvisitedOnly', String(only));
    back();
  };
  updateFilters();
  sheet.showModal();
}
function start() {
  synchronize();
  const pool = eligible();
  if (spin || !pool.length) return;
  const id = choose(pool);
  const job = (spin = { id });
  const begin = performance.now();
  $('header').inert = $('#japan-map').inert = $('#creditsLink').inert = true;
  $('#ticker').hidden = false;
  $('#okinawaLabel').disabled = true;
  $('#mapHint').textContent = t('spinning');
  controls.innerHTML = `<div class="ticket drawing"><h1>${t('spinning')}</h1><button class="primary" id="skip">${t('skip')}</button></div>`;
  $('#skip').onclick = () => finish(job);
  $('#skip').focus({ preventScroll: true });
  if (reduced.matches) {
    finish(job);
    return;
  }
  let previous,
    next = 0;
  function tick(now) {
    if (job !== spin) return;
    const elapsed = now - begin;
    if (elapsed >= 2120) {
      job.photo = new Image();
      job.photo.src = 'photos/' + id + '.webp';
      drawMap(id);
      $('#ticker').textContent = nameOf(byId[id]);
      setTimeout(() => finish(job), 360);
      return;
    }
    if (elapsed >= next) {
      const current = choose(pool.length > 1 ? pool.filter((item) => item !== previous) : pool);
      parts[previous]?.classList.remove('flash');
      parts[current].classList.add('flash');
      previous = current;
      $('#ticker').textContent = nameOf(byId[current]);
      next = elapsed + 46 + 265 * (elapsed / 2120) ** 3;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
function finish(job) {
  if (job !== spin) return;
  synchronize();
  const now = Date.now();
  trips.unshift({ id: job.id, date: now });
  storeTrips();
  navigate(job.id, now);
  if (!reduced.matches) {
    for (let i = 0; i < 18; i++) {
      const bit = document.createElement('i');
      bit.className = 'confetti';
      bit.style.cssText =
        'left:' + Math.random() * 98 + '%;animation-delay:' + Math.random() * 0.22 + 's';
      result.append(bit);
      setTimeout(() => bit.remove(), 1450);
    }
  }
}
function navigate(path, date) {
  origin = spin ? 'start-button' : document.activeElement?.id;
  const removing = path.startsWith('delete-');
  history.pushState(
    { sheet: true, date, origin, index: removing ? path.slice(7) : undefined },
    '',
    '#' + mode + '/' + (removing ? 'delete' : path)
  );
  render();
}
function back() {
  // Closing synchronously prevents consecutive storage events from navigating back twice.
  sheet.close();
  result.close();
  if (history.state?.sheet) {
    origin = history.state.origin;
    history.back();
  } else {
    history.replaceState(null, '', '#' + mode);
    render();
  }
}
for (const popup of [result, sheet]) {
  popup.oncancel = (e) => {
    e.preventDefault();
    back();
  };
  popup.onclick = (e) => {
    if (e.target === popup && e.clientY < popup.getBoundingClientRect().top) back();
  };
}
function render() {
  synchronize();
  const [view, path] = location.hash.slice(1).split('/');
  mode = view === 'credits' || Object.hasOwn(navIcons, view) ? view : 'home';
  spin = null;
  $('header').inert = $('#japan-map').inert = $('#creditsLink').inert = false;
  $('#ticker').hidden = true;
  document.body.append($('#notice'));
  $('#notice').textContent = '';
  sheet.close();
  result.close();
  document.body.dataset.view = mode;
  $$('nav a').forEach((a) => a.setAttribute('aria-current', a.hash === '#' + mode ? 'page' : 'false'));
  const inCredits = mode === 'credits';
  document.title = inCredits ? t('allCredits') + ' | ' + t('heading') : t('pageTitle');
  $('#creditsLink').hidden = inCredits || known(path);
  $('#photoCredits').hidden = !inCredits;
  if (inCredits) {
    $('#stage').hidden = $('#collection').hidden = true;
    showCreditsPage(path);
    return;
  }
  $('#photoCredits').replaceChildren();
  const list = ['history', 'favorites'].includes(mode);
  $('#stage').hidden = list && !known(path);
  $('#collection').hidden = !list || known(path);
  if (!list) $('#collection').replaceChildren();
  drawMap(known(path) ? path : null);
  if (!known(path)) {
    if (list) collection();
    else panel();
  } else $('#collection').replaceChildren();
  if (path === 'delete' && mode === 'history' && history.state?.sheet)
    return confirmDelete(history.state.index);
  if (path === 'filters' && mode === 'home') filters();
  else if (known(path)) {
    scrollTo(0, 0);
    showResult(path);
  } else if (origin) {
    document.getElementById(origin)?.focus();
    origin = null;
  }
}
window.addEventListener('hashchange', render);
$('header').addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    origin = null;
    scrollTo(0, 0);
  }
});
window.addEventListener('storage', (e) => {
  if (e.key && !versions.has(e.key)) return;
  synchronize();
  if (spin || mode === 'credits') return;
  if (result.open) {
    refreshResult?.();
    return;
  }
  if (sheet.open) {
    if ($('#apply')) updateFilters();
    else back();
    return;
  }
  if (mode === 'history' || mode === 'favorites') collection();
  else {
    drawMap();
    panel();
  }
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && result.open && !result.matches(':modal')) back();
});
mobile.onchange = () => {
  if (result.open) render();
};
setLanguage();
render();
