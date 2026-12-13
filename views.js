// Results, visit log, saved trips and history. app.js owns routing and modal lifecycle.
function escapeText(text) {
  const span = document.createElement('span');
  span.textContent = text;
  return span.innerHTML.replaceAll('"', '&quot;');
}
function photo(id) {
  const alt = (typeof photos !== 'undefined' && photos[id]?.alt?.[lang]) || nameOf(byId[id]);
  return `<div class="photo"><span hidden>${icon('picture')}${t('missing')}</span><img src="photos/${id}.webp" alt="${escapeText(alt)}" loading="lazy" decoding="async"></div>`;
}
document.addEventListener(
  'error',
  (e) => {
    if (e.target.matches?.('.photo img')) {
      e.target.hidden = true;
      e.target.previousElementSibling.hidden = false;
    }
  },
  true
);
function link(url, text, css = '') {
  return `<a href="${escapeText(url)}" target="_blank" rel="noopener noreferrer${css === 'ad' ? ' nofollow sponsored' : ''}" class="${css}">${text}</a>`;
}
function credits(id) {
  if (typeof photos === 'undefined') return '';
  const p = photos[id];
  return `<details class="credit"><summary>${t('credit')}${icon('down')}</summary>
 ${link(p.source, escapeText(p.title) + ' · ' + escapeText(p.author))} ${link(p.url, escapeText(p.license))} · ${t('webp')}
 <a class="allCredits" href="#credits/${id}">${icon('picture')}${t('allCredits')}</a></details>`;
}
function favorite(id, date) {
  synchronize();
  if (saved.has(id)) saved.delete(id);
  else saved.set(id, date);
  save(
    'favoriteTrips',
    Array.from(saved, ([id, date]) => ({ id, date }))
  );
}
let refreshResult;
function showResult(id) {
  const pref = byId[id],
    name = nameOf(pref),
    { spots, tags } = sights[id][lang];
  const query = (key) => 'https://www.google.com/search?q=' + encodeURIComponent(name + ' ' + t(key));
  result.innerHTML = `<article>
 <div class="cover">${photo(id)}
 <button id="close" aria-label="${t('close')}">${icon('close')}</button>
 <button id="favorite"></button>
 <div class="headline"><div class="landmark" aria-hidden="true">${escapeText(photos[id].alt[lang])}</div><span>${t('next')}</span><h2 tabindex="-1" id="destination">${name} ${lang === 'en' ? '' : '<small lang="en">' + pref.name.en + '</small>'}</h2></div>
 </div>
 <div class="story">
 <div class="tags">${tags.map((tag) => '<span>' + tag + '</span>').join('')}</div>
 <p>${prefectureMeta[id].blurb[lang]}</p>
 <h3>${t('spots')}</h3><ul>${spots.map((s) => '<li>' + icon('pin') + s + '</li>').join('')}</ul>
 <div class="pair mainPair">${link(query('searchKeyword'), t('detailsButton'), 'tour')}<button id="again">${icon('again')}${t('again')}</button></div>
 <div class="pair secondary">${link(query('hotelKeyword'), icon('bed') + t('hotelButton'))}${link(query('gourmetKeyword'), icon('food') + t('gourmetButton'))}</div>
 <div class="tools"><button id="visit"></button><button id="share" aria-label="${t('shareButton')}" title="${t('shareButton')}">${icon('share')}</button><button id="copy" aria-label="${t('copyButton')}" title="${t('copyButton')}">${icon('copy')}</button></div>
 <details><summary>${t('ads')}${icon('down')}</summary>
 ${link('https://px.a8.net/svt/ejp?a8mat=45C668+24SXTE+4ZCO+60OXE', t('yahooTravelButton').replace('🏨 ', '').replace('{pref}', name), 'ad')}
 ${link('https://px.a8.net/svt/ejp?a8mat=45C668+4OHOZ6+14CS+68EPE', t('jalanTravelButton').replace('🏨 ', '').replace('{pref}', name), 'ad')}</details>
 ${credits(id)}</div></article>`;
  function refresh() {
    const heart = $('#favorite'),
      flag = $('#visit');
    heart.setAttribute('aria-pressed', saved.has(id));
    heart.title = t(saved.has(id) ? 'remove' : 'save');
    heart.setAttribute('aria-label', heart.title);
    heart.innerHTML = icon('heart');
    flag.setAttribute('aria-pressed', visited.has(id));
    flag.innerHTML =
      icon(visited.has(id) ? 'check' : 'map') +
      t(visited.has(id) ? 'markUnvisitedButton' : 'markVisitedButton');
  }
  refreshResult = refresh;
  refresh();
  $('#favorite').onclick = () => {
    favorite(
      id,
      history.state?.date !== undefined
        ? history.state.date
        : (trips.find((row) => row.id === id)?.date ?? null)
    );
    refresh();
  };
  $('#visit').onclick = () => {
    visit(id);
    refresh();
  };
  $('#close').onclick = back;
  $('#again').onclick = () => {
    history.replaceState(null, '', '#home');
    render();
    scrollTo(0, 0);
    if (eligible().length) start();
    else $('#filters').focus();
  };
  const text = t('shareText').replace('{pref}', name);
  const url = location.href.split('#')[0] + '#home/' + id;
  async function copy() {
    const content = text + ' ' + url;
    try {
      await navigator.clipboard.writeText(content);
      notify(t('copySuccess'));
    } catch {
      const input = document.createElement('textarea');
      input.value = content;
      result.append(input);
      input.select();
      try {
        notify(t(document.execCommand('copy') ? 'copySuccess' : 'copyFailure'));
      } catch {
        notify(t('copyFailure'));
      }
      input.remove();
      $('#copy').focus();
    }
  }
  $('#copy').onclick = copy;
  $('#share').onclick = async () => {
    if (!navigator.share) return copy();
    try {
      await navigator.share({ title: t('heading'), text, url });
    } catch (e) {
      if (e.name !== 'AbortError') copy();
    }
  };
  if (mobile.matches) result.showModal();
  else result.show();
  result.scrollTop = 0;
  $('#destination').focus({ preventScroll: true });
}
function showVisits() {
  const scroll = controls.querySelector('.visitPanel')?.scrollTop || 0;
  const open = [...controls.querySelectorAll('details')].map((d) => d.open);
  const focus = document.activeElement?.dataset.pref;
  const percent = Math.round((visited.size / 47) * 100);
  controls.innerHTML = `<div class="visitPanel"><h1>${t('visited')}</h1>
 <div class="score"><strong>${visited.size}<small> / 47</small></strong>${percent}%</div>
 <progress value="${visited.size}" max="47" aria-label="${t('visited')}"></progress>
 <p class="${visited.size === 47 ? 'national' : ''}">${visited.size === 47 ? icon('medal') + t('done') : t('progress', 47 - visited.size)}</p>
 ${groups()}</div>`;
  updateChips(controls, visited);
  $$('#controls details').forEach((d, i) => (d.open = !!open[i]));
  $$('#controls [data-pref]').forEach((b) => {
    b.onclick = () => {
      visit(b.dataset.pref);
      drawMap();
      showVisits();
    };
    if (b.dataset.pref === focus) b.focus({ preventScroll: true });
  });
  $('.visitPanel').scrollTop = scroll;
}
function collection() {
  const log = mode === 'history';
  const rows = log ? trips : Array.from(saved, ([id, date]) => ({ id, date })).reverse();
  const root = $('#collection');
  const dateText = (date) =>
    date && Number.isFinite(new Date(date).valueOf())
      ? new Date(date).toLocaleString(lang, { dateStyle: 'medium', timeStyle: 'short' })
      : t('unknown');
  root.innerHTML = `<div class="sheetTop"><h1>${t(mode)}</h1>${log && rows.length ? '<button id="clearHistory">' + t('clear') + '</button>' : ''}</div>
 ${
   !rows.length
     ? `<div class="empty">${icon(navIcons[mode])}<p>${t(log ? 'noHistory' : 'empty')}</p><a href="#home" class="tour" id="returnHome">${icon('compass')}${t('home')}</a></div>`
     : rows
         .map(
           ({ id, date }, i) => `
 <div class="entry"><button data-open="${id}" id="row${i}">${photo(id)}<span>${nameOf(byId[id])}<small>${dateText(date)}</small></span></button>
 <button data-star="${id}" aria-label="${t(saved.has(id) ? 'remove' : 'save')} · ${nameOf(byId[id])}" aria-pressed="${saved.has(id)}">${icon('heart')}</button>
 ${log ? `<button id="delete${i}" data-delete="${i}" aria-label="${t('delete')} · ${nameOf(byId[id])}">${icon('trash')}</button>` : ''}</div>`
         )
         .join('')
 }`;
  $$('[data-open]').forEach((b, i) => (b.onclick = () => navigate(b.dataset.open, rows[i].date)));
  $$('[data-star]').forEach(
    (b, i) =>
      (b.onclick = () => {
        favorite(b.dataset.star, rows[i].date);
        collection();
        ($$('[data-star]')[i] || $$('[data-star]').at(-1) || $('.empty a'))?.focus({
          preventScroll: true,
        });
      })
  );
  $$('[data-delete]').forEach((b) => (b.onclick = () => navigate('delete-' + b.dataset.delete)));
  if ($('#clearHistory')) $('#clearHistory').onclick = () => navigate('delete-all');
}
function confirmDelete(index) {
  const all = index === 'all';
  if (!all && (!/^\d+$/.test(index) || !trips[index])) return;
  const snapshot = trips;
  sheet.setAttribute('aria-labelledby', 'question');
  sheet.innerHTML = `<div class="confirm"><h2 id="question">${t(all ? 'confirmAll' : 'confirmOne')}</h2><div class="pair"><button id="cancel">${t('cancel')}</button><button id="confirm">${t('delete')}</button></div></div>`;
  $('#cancel').onclick = back;
  $('#confirm').onclick = () => {
    synchronize();
    if (snapshot !== trips) {
      back();
      return;
    }
    if (all) trips.length = 0;
    else trips.splice(index, 1);
    storeTrips();
    history.replaceState(
      { ...history.state, origin: trips.length ? 'clearHistory' : 'returnHome', index: undefined },
      '',
      location.href
    );
    back();
  };
  sheet.showModal();
}

// Use the same metadata as the result card so updates apply to both views.
function showCreditsPage(current) {
  const page = $('#photoCredits');
  page.innerHTML = `<h1 id="creditsTitle" tabindex="-1">${t('allCredits')}</h1>
    <p>${t('creditNote')}</p>
    <label class="jump">
      ${icon('pin')}
      <select id="findPhoto" aria-label="${t('photoIndex')}">
        <option value="">${t('photoIndex')}</option>
        ${prefectures.map((p) => `<option value="${p.id}">${nameOf(p)}</option>`).join('')}
      </select>${icon('down')}
    </label>
    <div class="catalog">
      ${prefectures
        .map((pref) => {
          const p = photos[pref.id];
          return `<article id="credit-${pref.id}" tabindex="-1">
          ${photo(pref.id)}
          <div>
           <h2>${nameOf(pref)}</h2>
           <p aria-hidden="true">${escapeText(p.alt[lang])}</p>
           <p>${escapeText(p.author)}</p>
           ${link(p.url, escapeText(p.license), 'license')}
          </div>
          ${link(p.source, escapeText(p.title), 'original')}
        </article>`;
        })
        .join('')}
    </div>`;
  const picker = $('#findPhoto');
  function jump(id) {
    const item = known(id) ? $('#credit-' + id) : $('#creditsTitle');
    picker.value = known(id) ? id : '';
    item.focus({ preventScroll: true });
    if (known(id)) item.scrollIntoView({ block: 'center' });
    else scrollTo(0, 0);
  }
  picker.onchange = () => {
    const id = picker.value;
    history.replaceState(null, '', id ? '#credits/' + id : '#credits');
    jump(id);
  };
  jump(current);
}
