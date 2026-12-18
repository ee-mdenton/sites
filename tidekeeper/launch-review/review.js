const storeName = 'Tidekeeper-LaunchReview-v3-web';
const alertBox = document.getElementById('asset-alert');
document.addEventListener(
  'error',
  (e) => {
    if (e.target instanceof HTMLImageElement) {
      alertBox.hidden = false;
      if (e.target.closest('#focus')) notify('This image could not load. Please try again.');
    }
  },
  true
);
document.getElementById('retry-images').onclick = () => {
  alertBox.hidden = true;
  for (const img of document.images) {
    if (img.complete && !img.naturalWidth) img.src = img.src;
  }
};
document.documentElement.style.setProperty('--cover-image', 'url("' + IM['30'].thumb + '")');
document.getElementById('wordmark').src = imageURL('name');

function cardButtons(a) {
  if (a.id === 'SteamSmall')
    return '<div class="controls"><button type="button" data-show="SteamSmall">Compare 4 versions</button></div>';
  return (
    '<div class="controls"><button type="button" data-show="' +
    a.id +
    '">' +
    (a.primary
      ? 'Compare headlines'
      : a.id === 'LibraryHero'
        ? 'Check logo & crop'
        : a.hasOriginal && !a.restored
          ? 'Compare original'
          : a.mock
            ? 'Compare layouts'
            : a.alpha
              ? 'Try backdrops'
              : 'Review') +
    '</button></div>'
  );
}

const $ = (x) => document.getElementById(x),
  find = (id) => DATA.items.find((a) => a.id === id),
  group = (n) => DATA.groups.find((g) => g.n === n),
  ordered = Object.keys(DATA.lines),
  compSet = DATA.items.filter((a) => a.primary);
let records = {},
  canStore = true,
  visible = [],
  current = null,
  alt = '',
  bgLight = false,
  showLayout = false,
  showGuides = false,
  timer = null,
  compareId = 'EventCover',
  compareKey = 'A';
let version = 'current',
  safe = false,
  cropped = false;

// Switches for the current artwork and original Steam exports.
function sourceChoices(a) {
  if (a.restored) return [['current', 'Original']];
  let views = [['current', 'Round 3']];
  if (a.hasOriginal) views.push(['original', 'Original']);

  return views;
}

function alternatives(a) {
  let hero = a.id === 'LibraryHero',
    views = sourceChoices(a);
  let controls =
    views.length > 1
      ? '<div class="sourceTabs" role="group" aria-label="Compare artwork">' +
        views
          .map(
            ([k, title]) =>
              '<button type="button" data-view="' +
              k +
              '" aria-pressed="' +
              (k === version) +
              '">' +
              title +
              '</button>'
          )
          .join('') +
        '</div>'
      : '';
  if (hero)
    controls +=
      '<div class="cropTools"><button id="narrow" aria-pressed="' +
      cropped +
      '">' +
      (cropped ? 'Full width' : '16:9 crop') +
      '</button><button id="safeZone" aria-pressed="' +
      safe +
      '">' +
      (safe ? 'Hide safe area' : 'Show safe area') +
      '</button></div><small class="explain">' +
      (safe ? 'The box marks the 860 × 380 center. ' : '') +
      (cropped ? '16:9 is an example center crop. ' : '') +
      (showLayout
        ? 'The logo is a separate layer at top center.'
        : 'The hero itself has no lettering.') +
      '</small>';
  if (views.length > 1 && version !== 'current')
    controls +=
      '<small class="refNotice">Viewing the original Steam export. Review the round 3 revision below.</small>';
  $('compareTools').innerHTML = controls;
  if (hero) {
    $('narrow').onclick = () => {
      cropped = !cropped;
      refreshImage();
      $('narrow').focus({ preventScroll: true });
    };
    $('safeZone').onclick = () => {
      safe = !safe;
      refreshImage();
      $('safeZone').focus({ preventScroll: true });
    };
  }
}

function comparison(a) {
  if (version === 'original') return IM[a.num + 'O'];

  return previewOf(a, alt, showLayout);
}

function heroCheck(a) {
  const w = cropped ? (1240 * 16) / 9 : 3840,
    left = (w - 860) / 2;
  let photo = version === 'current' ? IM[a.num] : comparison(a),
    logo = IM['08'];
  return (
    '<div class="gwrap heroCheck ' +
    (cropped ? 'narrow' : '') +
    '"><img class="scene" src="' +
    (photo.full || photo.thumb) +
    '" alt="Lighthouse at sunset' +
    (cropped ? ', illustrative 16:9 crop' : '') +
    '">' +
    (showLayout
      ? '<img class="position" style="width:' +
        (892 / w) * 100 +
        '%" src="' +
        (logo.full || logo.thumb) +
        '" alt="Tidekeeper logo, top center">'
      : '') +
    (safe
      ? '<div class="heroSafe" aria-label="Steam central safe area" style="left:' +
        (left / w) * 100 +
        '%;width:' +
        (860 / w) * 100 +
        '%"></div>'
      : '') +
    '</div>'
  );
}

// Feedback stays on this device. Save notes exports a plain text copy.
function savedRound() {
  try {
    const own = localStorage.getItem(storeName);
    if (!own) return;
    const stored = JSON.parse(own);
    for (const item of DATA.items) {
      const entry = stored?.[item.id];
      if (!entry || typeof entry !== 'object') continue;
      const states = ['new', 'keep', 'change'];
      if (item.hasOriginal) states.push('original');
      records[item.id] = {
        state: states.includes(entry.state) ? entry.state : 'new',
        ...(item.id === 'SteamSmall'
          ? { capsule: entry.state === 'original' ? 'original'
              : capsuleByKey(entry.capsule) && ['keep', 'change'].includes(entry.state) ? entry.capsule : '' }
          : {}),
        note: typeof entry.note === 'string' ? entry.note : '',
        favorite: item.primary && ordered.includes(entry.favorite) ? entry.favorite : '',
      };
    }
  } catch {
    canStore = false;
  }
}
const capsuleByKey = (key) => smallCapsules.find((option) => option.key === key);
savedRound();
const feedback = (id) => records[id] || {},
  state = (id) => feedback(id).state || 'new',
  notes = (id) => feedback(id).note || '';

function markLabel(id) {
  let e = feedback(id);
  if (id === 'SteamSmall' && capsulePick()) {
    if (state(id) === 'change') return 'Revise · ' + capsuleLabel(capsulePick());
    return state(id) === 'original' ? 'Use original' : capsuleLabel(capsulePick());
  }
  let v =
    state(id) === 'original'
      ? 'Use original'
      : state(id) === 'change'
        ? 'Revise'
        : state(id) === 'keep'
          ? 'Keep'
          : notes(id)
            ? 'Notes'
            : '';
  return [v, e.favorite ? 'Headline ' + e.favorite : ''].filter(Boolean).join(' · ');
}

function statusText() {
  $('progress').textContent =
    DATA.items.filter((a) => state(a.id) !== 'new').length + ' of ' + DATA.items.length + ' reviewed';
  if (current) {
    let t = $('status' + current.id);
    if (t) {
      t.className = state(current.id) === 'change' ? 'change' : 'mark';
      t.textContent = markLabel(current.id);
    }
  }
}

function save() {
  records[current.id] = { ...feedback(current.id), note: $('comment').value, state: $('state').value };
  if (current.id === 'SteamSmall') {
    const entry = records.SteamSmall;
    if (entry.state === 'original') entry.capsule = 'original';
    else if (entry.state === 'new') entry.capsule = '';
  }
  storeFeedback();
  if (current.id === 'SteamSmall') syncCapsules();
}

function storeFeedback() {
  try {
    localStorage.setItem(storeName, JSON.stringify(records));
    canStore = true;
  } catch {
    canStore = false;
  }
  storageNote();
  statusText();
}

function storageNote() {
  $('saved').textContent = canStore
    ? 'Saved in this browser. Use Save notes for a separate copy.'
    : 'Browser storage is unavailable. Use Save notes before closing.';
}

function notify(s) {
  let node = $('toast');
  ($('detail').open ? $('detail') : document.body).append(node);
  node.textContent = s;
  node.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => (node.hidden = true), 2400);
}
async function copyText(s, ok) {
  try {
    if (!navigator.clipboard) throw 0;
    await navigator.clipboard.writeText(s);
    notify(ok);
  } catch {
    let t = document.createElement('textarea');
    t.value = s;
    t.style.cssText = 'position:fixed;top:0;left:0;width:2px;height:2px';
    ($('detail').open ? $('detail') : document.body).append(t);
    t.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {}
    t.remove();
    if (copied) notify(ok);
    else prompt('Copy this text', s);
  }
}

function record(a) {
  const f = feedback(a.id),
    parts = [
      a.num + '   ' + a.title + '  /  ' + a.sub,
      group(a.n).title + '   ·   ' + a.w + ' × ' + a.h,
    ];
  if (state(a.id) !== 'new' && !(a.id === 'SteamSmall' && state(a.id) === 'original'))
    parts.push(
      state(a.id) === 'original'
        ? 'Use original Steam artwork'
        : state(a.id) === 'keep'
          ? 'Keep'
          : 'Revise'
    );
  if (a.id === 'SteamSmall' && capsulePick()) {
    const pick = capsulePick();
    parts.push('Preferred Small Capsule — ' + (pick.key === 'original' ? 'Original · Island' : capsuleLabel(pick)));
  }
  if (f.favorite) parts.push('Preferred headline ' + f.favorite + ' — ' + DATA.lines[f.favorite]);
  if (f.note) parts.push(f.note);
  return parts.join('\n');
}

function exportNotes() {
  let list = DATA.items.filter((a) => markLabel(a.id));
  if (!list.length) {
    notify('Open an image to add your first note');
    return;
  }
  let body = [
    'Tidekeeper 1.0  /  Launch review 03',
    new Date().toLocaleString(),
    ...list.map(record),
  ].join('\n\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([body], { type: 'text/plain;charset=utf-8' }));
  link.download = 'Tidekeeper review notes.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 3000);
}

// Gallery thumbnails and headline variants.
function previewOf(a, choice, layout) {
  return IM[a.num + (layout && a.mock ? 'L' : a.primary ? choice || a.primary : '')];
}

function stamp(a) {
  return a.num + '   ·   ' + a.w + ' × ' + a.h;
}

function title(a) {
  return a.title + ' • ' + a.sub;
}

function choices(k, flag) {
  return ordered
    .map(
      (l) =>
        '<button class="choice" type="button" ' +
        flag +
        '="' +
        l +
        '" aria-pressed="' +
        (l === k) +
        '"><span>' +
        l +
        '</span>' +
        DATA.lines[l] +
        '</button>'
    )
    .join('');
}

function comp() {
  let a = find(compareId);
  return (
    '<div class="compare" id="headlines"><button class="compArt" type="button" data-inspectcopy="true" aria-label="Inspect the headline at full size"><img id="copyPic" alt="' +
    title(a) +
    ' • ' +
    DATA.lines[compareKey] +
    '" src="' +
    previewOf(a, compareKey, false).thumb +
    '"></button><div class="compControls"><h3>Compare headlines</h3><p>Pick a format, then switch the wording. Open the image to mark a favorite.</p><label for="format">Preview on</label><select id="format">' +
    compSet
      .map(
        (t) =>
          '<option value="' +
          t.id +
          '" ' +
          (t.id === compareId ? 'selected' : '') +
          '>' +
          t.title +
          (t.family ? ' · ' + t.sub : '') +
          '</option>'
      )
      .join('') +
    '</select><div class="choices" id="copyChoices">' +
    choices(compareKey, 'data-compare') +
    '</div></div></div>'
  );
}

function updateCompare() {
  let a = find(compareId);
  $('copyPic').src = previewOf(a, compareKey, false).thumb;
  $('copyPic').alt = title(a) + ' • ' + DATA.lines[compareKey];
  for (let el of document.querySelectorAll('[data-compare]'))
    el.setAttribute('aria-pressed', String(el.dataset.compare === compareKey));
}

function tile(a) {
  const small =
      a.n === 4 ||
      (a.n === 1 && !a.id.includes('AwardsRow')) ||
      a.id.startsWith('Logo') ||
      a.id.startsWith('Quote'),
    full =
      a.n === 5 ||
      a.n === 6 ||
      ['LibraryHero', 'Announcement', 'PressCapsules', 'PressAwards'].includes(a.id) ||
      a.id.includes('AwardsRow');
  let cl =
    'tile ' +
    (full ? 'full' : small ? 'small' : '') +
    (a.n === 1 ? ' aw' : '') +
    (a.h > a.w ? ' portrait' : '') +
    (a.n === 9 && a.id.startsWith('Quote') ? ' quoteTile' : '');
  return (
    '<article class="' +
    cl +
    '" id="tile' +
    a.id +
    '"><button type="button" aria-label="Inspect ' +
    title(a) +
    '" class="art ' +
    (a.alpha ? (a.light ? 'light' : 'dark') + ' ' + (a.n === 1 ? 'transparent' : 'lettering') : '') +
    '" data-show="' +
    a.id +
    '"><img loading="lazy" decoding="async" src="' +
    previewOf(a, feedback(a.id).favorite || a.primary, !!a.mock && !a.restored).thumb +
    '" alt="' +
    title(a) +
    '" width="' +
    a.w +
    '" height="' +
    a.h +
    '"></button><div class="desc"><div class="num"><span>' +
    stamp(a) +
    (a.revised ? ' <span class="revision"> · Revised</span>' : '') +
    '</span><span id="status' +
    a.id +
    '" class="' +
    (state(a.id) === 'change' ? 'change' : 'mark') +
    '">' +
    markLabel(a.id) +
    '</span></div><h3>' +
    a.title +
    '</h3><p>' +
    a.sub +
    '</p>' +
    cardButtons(a) +
    '</div></article>'
  );
}

// One Small Capsule preference per reviewer, shared by the gallery and design 02.

function capsulePick() {
  const entry = feedback('SteamSmall');
  return capsuleByKey(entry.state === 'original' ? 'original' : entry.capsule);
}

function capsuleLabel(option) {
  return option.key === 'original' ? 'Original' : option.key + ' · ' + option.title;
}

function capsulePicker(detail) {
  const scope = detail ? 'detail' : 'gallery';
  const size = window.innerWidth < 520 ? 120 : detail ? 462 : 184;
  const sizes = detail ? [462, 184, 120] : [184, 120];
  const pick = capsulePick();
  const buttons = sizes.map((w) =>
    `<button type="button" data-capsule-size="${w}" aria-pressed="${size === w}">${w} × ${capsuleHeights[w]}</button>`
  ).join('');
  const cards = smallCapsules.map((option) => {
    const selected = option === pick;
    const label = capsuleLabel(option);
    return `<label class="capsuleOption">
      <input type="radio" name="${scope}-capsule" value="${option.key}" ${selected ? 'checked' : ''}>
      <span class="capsuleImage"><img src="${option.images[size]}" width="${size}" height="${capsuleHeights[size]}" alt=""></span>
      <span class="capsuleName">${label}</span>
    </label>`;
  }).join('');
  return `<div class="capsulePicker" data-size="${size}">
    <div class="capsuleToolbar">
      <b>${detail ? 'Choose a small capsule' : 'Small capsule · Steam size check'}</b>
      ${detail ? '<button type="button" class="capsuleClose">Close</button>' : ''}
      <div class="capsuleSizes" role="group" aria-label="Preview size in pixels">${buttons}</div>
    </div>
    <div class="capsuleOptions" role="radiogroup" aria-label="Preferred Small Capsule">${cards}</div>
    <div class="capsuleResult"><span aria-live="polite" class="capsuleMessage"></span>
      <button type="button" data-clear-capsule>Clear choice</button>
    </div>
  </div>`;
}

function syncCapsules() {
  const pick = capsulePick(), shown = pick || smallCapsules[0];
  for (const picker of document.querySelectorAll('.capsulePicker')) {
    for (const radio of picker.querySelectorAll('input')) radio.checked = radio.value === pick?.key;
    picker.querySelector('[data-clear-capsule]').hidden = !pick;
    picker.querySelector('.capsuleMessage').textContent = pick
      ? 'Your choice · ' + capsuleLabel(pick) + (canStore ? '' : ' · Use Save notes before closing.')
      : 'Select one image to save your choice.';
  }
  const img = document.querySelector('#tileSteamSmall .art img');
  if (img) {
    if (img.getAttribute('src') !== shown.images[462]) img.src = shown.images[462];
    img.alt = 'Small capsule · ' + capsuleLabel(shown);
  }
  const tag = $('statusSteamSmall');
  if (tag) {
    tag.className = state('SteamSmall') === 'change' ? 'change' : 'mark';
    tag.textContent = markLabel('SteamSmall');
  }
  if (current?.id === 'SteamSmall') {
    $('state').value = state('SteamSmall');
    const keep = $('state').querySelector('[value="keep"]');
    keep.hidden = (!pick || pick.key === 'original') && state('SteamSmall') !== 'keep';
    keep.textContent = pick ? 'Keep ' + capsuleLabel(pick) : 'Keep current capsule';
  }
}

function setCapsule(key) {
  const pick = capsuleByKey(key);
  const entry = feedback('SteamSmall');
  records.SteamSmall = {
    ...entry,
    capsule: pick?.key || '',
    state: !pick ? 'new' : pick.key === 'original' ? 'original' : 'keep',
  };
  storeFeedback();
  syncCapsules();
}

document.addEventListener('change', (event) => {
  if (event.target.matches('.capsuleOption input')) setCapsule(event.target.value);
});

document.addEventListener('click', (event) => {
  const button = event.target.closest('.capsulePicker button');
  if (!button) return;
  const picker = button.closest('.capsulePicker');
  if (button.classList.contains('capsuleClose')) {
    $('detail').close();
    return;
  }
  if (button.hasAttribute('data-clear-capsule')) {
    setCapsule('');
    picker.querySelector('input').focus({ preventScroll: true });
    return;
  }
  const w = button.dataset.capsuleSize;
  if (!w) return;
  picker.dataset.size = w;
  for (const tab of picker.querySelectorAll('[data-capsule-size]'))
    tab.setAttribute('aria-pressed', String(tab === button));
  for (const radio of picker.querySelectorAll('input')) {
    const img = radio.closest('label').querySelector('img');
    img.width = w;
    img.height = capsuleHeights[w];
    img.src = capsuleByKey(radio.value).images[w];
  }
});

function render() {
  const filter = $('sort').value,
    q = $('search')
      .value.trim()
      .toLowerCase()
      .replace(/(\d)\s*[×x]\s*(\d)/g, '$1x$2')
      .split(/\s+/);
  visible = DATA.items.filter((a) => {
    const term = [
      a.title,
      a.sub,
      a.id,
      a.id === 'SteamSmall' ? 'original island lighthouse balloon house fin chumby 184x69 120x45' : '',
      group(a.n).title,
      a.num,
      a.w + 'x' + a.h,
      a.primary ? Object.values(DATA.lines).join(' ') : '',
    ]
      .join(' ')
      .toLowerCase();
    return (
      q.every((w) => term.includes(w)) &&
      (filter === 'all' ||
        (filter === 'screenshots' && (updatedShots.has(a.num) || a.id === 'SteamSmall')) ||
        (filter === 'revised' && a.revised) ||
        (filter === 'note' && (notes(a.id).trim() || feedback(a.id).favorite || (a.id === 'SteamSmall' && capsulePick()))) ||
        state(a.id) === filter)
    );
  });
  const showingUpdates = filter === 'revised' || filter === 'screenshots';
  $('changed').setAttribute('aria-pressed', String(showingUpdates));
  $('changed').textContent = showingUpdates
    ? 'Show all designs'
    : DATA.items.filter((a) => a.revised).length + ' revised designs';
  let html = '',
    menu = '',
    opts = '<option value="top">Jump to…</option>';
  for (let g of DATA.groups) {
    let arr = visible.filter((a) => a.n === g.n);
    if (!arr.length) continue;
    const key = 'section' + g.n;
    menu += '<a href="#' + key + '">' + g.title + '<i>' + arr.length + '</i></a>';
    opts += '<option value="' + key + '">' + g.title + '</option>';
    html +=
      '<section class="sec" id="' +
      key +
      '"><div class="num">' +
      (g.n === 9 ? 'After launch' : 'Launch review') +
      '  /  ' +
      arr.length +
      (arr.length === 1 ? ' design' : ' designs') +
      '</div><h2>' +
      g.title +
      '</h2><p>' +
      g.desc +
      '</p>';
    if (g.n === 3) {
      if (!arr.some((a) => a.id === compareId) && !visible.some((a) => a.id === compareId))
        compareId = arr[0].id;
      html += comp();
    }
    html += '<div class="grid">';
    let last = '';
    for (let a of arr) {
      if (a.tone && last !== a.tone) {
        last = a.tone;
        html += '<h3 class="awline">' + a.sub + '</h3>';
      }
      html += tile(a);
      if (a.id === 'SteamSmall') html += capsulePicker(false);
    }
    html += '</div></section>';
  }
  $('gallery').innerHTML = html;
  syncCapsules();
  $('none').hidden = !!visible.length;
  $('menu').innerHTML = menu;
  $('mobileNav').innerHTML = opts + '<option value="headlines">Compare headlines</option>';
  statusText();
  track();
  if ($('format'))
    $('format').onchange = (e) => {
      compareId = e.target.value;
      updateCompare();
    };
}

function track() {
  let key = null;
  for (let sec of document.querySelectorAll('.sec')) {
    if (sec.getBoundingClientRect().top <= 138 || !key) key = sec.id;
  }
  for (let link of document.querySelectorAll('nav a'))
    link.classList.toggle('active', link.hash === '#' + key);
}

// Full-size review dialog.
function refreshImage() {
  let a = current,
    asset = comparison(a);
  alternatives(a);
  let box = $('focus');
  box.className = 'focus ' + (bgLight ? 'light' : 'dark');
  if (a.id === 'SteamSmall') {
    box.className = 'focus capsuleFocus';
    box.innerHTML = capsulePicker(true);
    syncCapsules();
    return;
  }
  let graphic =
    '<img tabindex="0" role="button" aria-label="Zoom ' +
    title(a) +
    '" aria-pressed="false" alt="' +
    title(a) +
    (alt ? ' • ' + DATA.lines[alt] : '') +
    '" src="' +
    (asset.full || asset.thumb) +
    '">';
  if (a.id === 'LibraryHero' && (safe || cropped || (version !== 'current' && showLayout)))
    graphic = heroCheck(a);
  if (showGuides)
    graphic =
      '<div class="gwrap">' +
      graphic.replace('tabindex="0" role="button"', 'tabindex="-1"') +
      '<div class="guides"><div class="overlay" style="left:4.375%;top:7.315%;width:31.094%;height:31.111%">Video</div><div class="overlay circle" style="left:41.458%;top:12.5%;width:11.667%;height:20.741%">Subscribe</div></div></div>';
  box.innerHTML = graphic;
  box.scrollLeft = box.scrollTop = 0;
  if (a.primary) {
    for (let el of document.querySelectorAll('[data-headline]'))
      el.setAttribute('aria-pressed', String(el.dataset.headline === alt));
    let f = feedback(a.id).favorite;
    $('favorite').textContent = f === alt ? 'Clear favorite ' + alt : 'Prefer headline ' + alt;
    $('favorite').setAttribute('aria-pressed', String(f === alt));
    $('preferred').textContent = f
      ? 'Saved choice • ' + f + '   ' + DATA.lines[f]
      : 'Select your preferred wording for this design.';
  }
}

function syncTile() {
  if (current?.primary) {
    const a = current;
    const img = document.querySelector('#tile' + a.id + ' .art img');
    if (img) {
      img.src = previewOf(a, feedback(a.id).favorite || a.primary, false).thumb;
    }
  }
}

function show(id, which) {
  let a = (current = find(id));
  if (!a) return;
  alt = which || feedback(a.id).favorite || a.primary || '';
  bgLight = !!a.light;
  showLayout = !!a.mock && !a.restored;
  showGuides = false;
  safe = false;
  cropped = false;
  version = 'current';
  const isCapsule = a.id === 'SteamSmall';
  $('detail').classList.toggle('capsuleReview', isCapsule);
  $('reviewHint').hidden = isCapsule;
  const stateMenu = $('state');
  stateMenu.querySelector('[value="keep"]').hidden = false;
  stateMenu.querySelector('[value="keep"]').textContent = 'Keep';
  stateMenu.querySelector('[value="original"]')?.remove();
  if (a.hasOriginal) stateMenu.add(new Option('Use original', 'original'));
  $('meta').innerHTML =
    '<div class="num">' +
    a.num +
    ' / ' +
    group(a.n).title +
    '</div><h2 id="dtitle">' +
    a.title +
    '</h2><p>' +
    a.w +
    ' × ' +
    a.h +
    ' px<br>' +
    a.sub +
    '</p>';
  $('switches').innerHTML = '';
  if (a.mock) {
    $('switches').innerHTML = a.restored
      ? '<button id="swap">Show logo</button>'
      : '<button id="swap">Show clean artwork</button>';
    $('swap').onclick = function () {
      showLayout = !showLayout;
      this.textContent = showLayout
        ? 'Show clean artwork'
        : a.id === 'LibraryHero'
          ? 'Show logo'
          : 'Show layout';
      refreshImage();
    };
  }
  if (a.alpha) {
    $('switches').innerHTML = '<button id="swap">Switch backdrop</button>';
    $('swap').onclick = () => {
      bgLight = !bgLight;
      $('focus').className = 'focus ' + (bgLight ? 'light' : 'dark');
    };
  }
  if (a.id === 'YouTubeEndCard') {
    $('switches').innerHTML = '<button id="swap">Show placement guides</button>';
    $('swap').onclick = function () {
      showGuides = !showGuides;
      this.textContent = showGuides ? 'Hide placement guides' : 'Show placement guides';
      refreshImage();
    };
  }
  $('switchCopy').innerHTML = a.primary
    ? '<div class="choices">' +
      choices(alt, 'data-headline') +
      '</div><div class="controls"><button id="favorite">Prefer this headline</button></div><small id="preferred"></small>'
    : '';
  if (a.primary)
    $('favorite').onclick = () => {
      let f = feedback(a.id);
      records[a.id] = { ...f, favorite: f.favorite === alt ? '' : alt };
      save();
      syncTile();
      refreshImage();
    };
  $('state').value = state(id);
  $('comment').value = notes(id);
  $('prev').disabled = $('next').disabled = visible.length <= 1;
  refreshImage();
  storageNote();
  if (!$('detail').open) $('detail').showModal();
  $('detail').scrollTop = 0;
  document.querySelector('.info').scrollTop = 0;
}

function step(k) {
  let n = visible.findIndex((a) => a.id === current.id);
  show(visible[(n + k + visible.length) % visible.length].id);
}

function resetFilters() {
  clearReviewFilterLink();
  $('search').value = '';
  $('sort').value = 'all';
  render();
}

function jumpCopy() {
  if (!$('headlines')) resetFilters();
  $('gallery').classList.remove('compact');
  $('compact').textContent = 'List view';
  $('headlines').scrollIntoView({ block: 'start' });
}
document.addEventListener('click', (e) => {
  let b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.view) {
    version = b.dataset.view;
    refreshImage();
    document.querySelector('[data-view="' + version + '"]')?.focus({ preventScroll: true });
  } else if (b.dataset.show) show(b.dataset.show);
  else if (b.dataset.compare) {
    compareKey = b.dataset.compare;
    updateCompare();
  } else if (b.dataset.inspectcopy) {
    if (!visible.find((a) => a.id === compareId)) resetFilters();
    show(compareId, compareKey);
  } else if (b.dataset.headline) {
    alt = b.dataset.headline;
    refreshImage();
  } else if (b.id === 'copyLink')
    copyText(
      location.href.split('#')[0] + '#art-' + current.num + (alt ? '-' + alt : ''),
      'Link copied'
    );
});

function zoomPreview(e) {
  const pic = e.target;
  if (!pic.matches('.focus>img')) return;
  const t = pic.getBoundingClientRect(),
    x = e.detail ? (e.clientX - t.left) / t.width : 0.5,
    y = e.detail ? (e.clientY - t.top) / t.height : 0.5,
    v = $('focus');
  const big = v.classList.toggle('big');
  pic.setAttribute('aria-pressed', String(big));
  if (big) {
    pic.style.width = Math.round(Math.max(pic.naturalWidth, t.width * 1.55)) + 'px';
    v.scrollLeft = x * v.scrollWidth - v.clientWidth / 2;
    v.scrollTop = y * v.scrollHeight - v.clientHeight / 2;
  } else {
    pic.style.width = '';
    v.scrollLeft = v.scrollTop = 0;
  }
}
$('focus').onclick = zoomPreview;
$('focus').onkeydown = (e) => {
  if (e.target.matches('.focus>img') && (e.code === 'Enter' || e.code === 'Space')) {
    e.preventDefault();
    zoomPreview(e);
  }
};
$('state').onchange = $('comment').oninput = save;
$('prev').onclick = () => step(-1);
$('next').onclick = () => step(1);
$('close').onclick = () => $('detail').close();
$('detail').onclose = () => {
  if ($('detail').open) return;
  current = null;
  if ($('sort').value !== 'all') render();
  if (/^#art-/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
};
$('detail').addEventListener('click', (e) => {
  if (e.target === $('detail')) $('detail').close();
});
document.addEventListener('keydown', (e) => {
  if (!$('detail').open || ['TEXTAREA', 'INPUT', 'SELECT'].includes(e.target.tagName)) return;
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});
function clearReviewFilterLink() {
  if (location.hash === '#revised' || location.hash === '#screenshots')
    history.replaceState(null, '', location.pathname + location.search);
}
$('search').oninput = $('sort').onchange = () => {
  clearReviewFilterLink();
  render();
  window.scrollTo(0, Math.min(window.scrollY, document.querySelector('header').offsetHeight));
};
$('compact').onclick = () => {
  $('gallery').classList.toggle('compact');
  $('compact').textContent = $('gallery').classList.contains('compact') ? 'Grid view' : 'List view';
};
$('mobileNav').onchange = (e) => {
  let key = e.target.value;
  if (key === 'headlines') jumpCopy();
  else if ($(key)) $(key).scrollIntoView();
  e.target.value = 'top';
};
$('changed').onclick = () => {
  let v = $('sort').value;
  clearReviewFilterLink();
  $('sort').value = v === 'revised' || v === 'screenshots' ? 'all' : 'revised';
  $('search').value = '';
  render();
  $('gallery').scrollIntoView({ block: 'start' });
};
$('headlineJump').onclick = (e) => {
  e.preventDefault();
  jumpCopy();
};
$('export').onclick = exportNotes;
$('copyFeedback').onclick = () => copyText(record(current), 'Feedback copied');

// A link can open an individual design and its headline, such as #art-10-C.
function deepLink() {
  let m = location.hash.match(/^#art-(\d{2})(?:-([A-D]))?$/);
  if (m) {
    let a = DATA.items.find((a) => a.num === m[1]);
    if (a) {
      if (!visible.some((b) => b.id === a.id)) resetFilters();
      show(a.id, a.primary && m[2]);
    }
  } else if (location.hash === '#revised' || location.hash === '#screenshots') {
    $('sort').value = location.hash.slice(1);
    $('search').value = '';
    render();
    $('gallery').scrollIntoView({ block: 'start' });
  } else if (location.hash === '#headlines') jumpCopy();
  else if (location.hash && $(location.hash.slice(1))) $(location.hash.slice(1)).scrollIntoView();
}
render();
$('jump').onclick = jumpCopy;
window.addEventListener('scroll', track, { passive: true });
window.addEventListener('hashchange', deepLink);
if (location.hash) deepLink();
