import { creators } from './creators.js';
import { temp, weather as weatherSource, formatTemp, fetchWeather } from './weather.js';
import { advanceMelt } from './melt.js';
import { flash } from './anim.js';

const icons = {
  creators: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  home: '<path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1v-8.5Z"/>',
  ticket: '<path d="M4 6h16a1 1 0 0 1 1 1v3a2 2 0 1 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 1 0 0-4V7a1 1 0 0 1 1-1ZM9 6v2m0 3v2m0 3v2"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4ZM8 6H4v2a3 3 0 0 0 4 3m8-5h4v2a3 3 0 0 1-4 3m-4 2v6m-4 0h8"/>',
  snowball: '<circle cx="12" cy="12" r="8"/><path d="M9 10h.01M15 14h.01M11 15h.01M14 9h.01"/>',
  temp: '<path d="M10 14.5V6a2 2 0 0 1 4 0v8.5a4 4 0 1 1-4 0Z"/><path d="M12 10v7"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  unlock: '<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 7.7-1.5M12 14v3"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  back: '<path d="M19 12H5m6-6-6 6 6 6"/>',
  heart: '<path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  play: '<path d="M8 5.5v13l10.5-6.5L8 5.5Z"/>',
  image: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="m4 16 5-5 4 4 2.5-2.5L20 17M15.5 9.5h.01"/>'
};

const verified = '<svg class="verified" viewBox="0 0 24 24" role="img" aria-label="Verified snowperson"><path d="M12 1.8 14.6 4l3.4-.3.8 3.3 3 1.7-1.3 3.2 1.3 3.2-3 1.7-.8 3.3-3.4-.3L12 22.2 9.4 20l-3.4.3-.8-3.3-3-1.7 1.3-3.2-1.3-3.2 3-1.7.8-3.3 3.4.3L12 1.8Z"/><path class="tick" d="m8 12.2 2.8 2.8L16.2 9.6"/></svg>';

const app = document.querySelector('#app');
const aside = document.querySelector('#aside');
const notice = document.querySelector('#notice');
const storageKey = 'only-flakes-app-design-v1';
const state = loadState();
let filter = 'All';
let activeList = 'feed';
const listLabels = { feed: 'Home', creators: 'Creators', passes: 'My passes', rank: 'Leaderboard' };
const snowwomenPhotos = [
  { title: 'Over the shoulder', pose: 'looking back over her shoulder on a chalet bed' },
  { title: 'Pillow talk', pose: 'resting on her elbows with her snow boots in the air' },
  { title: 'By the wall', pose: 'glancing sideways with both branch hands against the wall' },
  { title: 'One more look', pose: 'reclining with a knee raised and her arms overhead' }
];
const snowmenPhotos = [
  { title: 'Over the shoulder', pose: 'looking back from a shirtless pose with his snow shoulders lit from the side' },
  { title: 'Low rise', pose: 'facing the camera in low-rise jeans with a branch hand at the front' },
  { title: 'In the doorway', pose: 'leaning shirtless in a doorway with a branch arm raised' },
  { title: 'Edge of the bed', pose: 'sitting in trousers with elbows on his knees, looking straight ahead' }
];
const mirrorPhoto = { title: 'Mirror check', pose: 'standing by a mirror holding a towel at his waist' };
const snowmenMirrorPhotos = [snowmenPhotos[0], snowmenPhotos[1], mirrorPhoto, snowmenPhotos[3]];

function photosFor(creator) {
  if (creator.kind === 'Snowwomen') return snowwomenPhotos;
  return creator.mirrorPortrait ? snowmenMirrorPhotos : snowmenPhotos;
}

let heatPreview = false;
let noticeTimer;

function loadState() {
  const fresh = { balance: 30, passes: [], tips: {}, likes: {} };
  try {
    return { ...fresh, ...JSON.parse(localStorage.getItem(storageKey)) };
  } catch {
    return fresh;
  }
}

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // The page keeps working with in-memory demo state.
  }
}

function icon(name) {
  return `<i data-icon="${name}" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[name]}</svg></i>`;
}

function drawIcons(root = document) {
  root.querySelectorAll('i[data-icon]:empty').forEach(element => {
    element.setAttribute('aria-hidden', 'true');
    element.innerHTML = `<svg viewBox="0 0 24 24">${icons[element.dataset.icon]}</svg>`;
  });
}

const tipped = creator => Math.min(100, creator.mass + (state.tips[creator.id] ?? 0));
function mass(creator) {
  const sample = { ...creator, mass: tipped(creator), age: 0 };
  if (heatPreview) advanceMelt(sample, 10);
  return Math.round(sample.mass);
}
const isMelted = creator => creator.mass === 0;
const isSubscribed = creator => state.passes.includes(creator.id);
const mood = creator => (isMelted(creator) ? 'melted' : temp(creator) >= 0 ? 'thawing' : 'frozen');
const degrees = creator => formatTemp(temp(creator)).replace('-', '−');

function weather(creator) {
  const label = { frozen: 'Frozen', thawing: 'Thawing', melted: 'Melted' }[mood(creator)];
  return `<span class="chip ${mood(creator)}" data-weather="${creator.id}" title="${weatherSource(creator)}">${icon('temp')}${degrees(creator)} · ${label}</span>`;
}

function meter(creator, compact = false) {
  const value = mass(creator);
  return `<div class="meter ${compact ? 'compact' : ''} ${mood(creator)}" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}" aria-label="${creator.name}: snow remaining">
    ${compact ? '' : `<span class="meter-label"><span>Snow remaining</span><strong>${value}%</strong></span>`}
    <span class="meter-track"><span class="meter-fill" style="--value:${value / 100}"></span></span>
  </div>`;
}

// One tile from a two-row sheet. --ratio is the tile's width / height.
function sheetTile(sheet, columns, column, row, ratio, variant, a11y) {
  const x = columns > 1 ? (column * 100) / (columns - 1) : 0;
  return `<div class="art ${variant}" ${a11y} style="--sheet:url(portraits/${sheet}.webp);--columns:${columns};--ratio:${ratio};--x:${x}%;--y:${row * 100}%"><span class="art-tile"></span></div>`;
}

function art(creator, variant, label = true, { reveal = false } = {}) {
  const text = isMelted(creator) ? 'A puddle with a carrot in it' : reveal ? `${creator.name} in the members-only accessory reveal` : creator.art;
  const a11y = label ? `role="img" aria-label="${text}"` : 'aria-hidden="true"';
  if (isMelted(creator)) {
    return `<div class="art puddle ${variant}" ${a11y}><span class="puddle-pool"><span class="puddle-coal"></span><span class="puddle-carrot">🥕</span><span class="puddle-coal"></span></span></div>`;
  }
  // The "-a" sheets hold four portrait tiles per row; the others hold three square tiles.
  const columns = creator.sheet.endsWith('-a') ? 4 : 3;
  return sheetTile(creator.sheet, columns, creator.column, reveal ? 1 : 0, 3 / columns, variant, a11y);
}

const afterDarkChip = creator => (creator.afterDark ? '<span class="chip after-dark">After Dark</span>' : '');

function avatar(creator, size = '') {
  return `<span class="avatar-ring ${mood(creator)} ${size}">${art(creator, 'avatar', false)}</span>`;
}

function byline(creator) {
  return `<a class="byline" href="#creator/${creator.id}">
    ${avatar(creator)}
    <span class="byline-text"><span class="name">${creator.name}${verified}</span><span class="handle">@${creator.handle} · ${creator.city}</span></span>
  </a>`;
}

function likeButton(creator) {
  const liked = Boolean(state.likes[creator.id]);
  const count = (creator.likes + (liked ? 1 : 0)).toLocaleString('en');
  const label = isMelted(creator) ? 'Pay respects' : 'Like';
  return `<button type="button" class="act like" data-action="like" data-creator="${creator.id}" aria-pressed="${liked}" aria-label="${label}, ${count} likes">${icon('heart')}<span>${count}</span></button>`;
}

function tipButton(creator, variant = 'act') {
  const full = tipped(creator) >= 100;
  const broke = state.balance === 0;
  const label = full ? 'Full of snow' : broke ? 'Out of snowballs' : variant === 'act' ? 'Tip' : 'Tip 1 snowball';
  return `<button type="button" class="${variant} tip" data-action="tip" data-creator="${creator.id}" ${full || broke ? 'disabled' : ''}>${icon('snowball')}<span>${label}</span></button>`;
}

function post(creator, index = 0) {
  const melted = isMelted(creator);
  return `<article class="post" style="--i:${index}">
    <header class="post-head">${byline(creator)}<span class="post-meta">${afterDarkChip(creator)}${weather(creator)}<time>${creator.ago}</time></span></header>
    <p class="post-text">${melted ? `<strong>Gone but not forgotten.</strong> ${creator.name} is officially a puddle. Her photos are still in the archive.` : `<strong>${creator.teaser}.</strong> ${creator.caption}`}</p>
    <a class="media" href="#creator/${creator.id}" aria-label="Open ${creator.name}’s profile">${art(creator, 'post-art')}</a>
    <footer class="post-foot">
      ${likeButton(creator)}
      ${melted ? '<span class="act static">Melted. No tips accepted.</span>' : tipButton(creator)}
      ${melted ? '' : `<a class="act locked-link" href="#creator/${creator.id}">${icon(isSubscribed(creator) ? 'unlock' : 'lock')}<span>${isSubscribed(creator) ? 'Unlocked' : '1 locked post'}</span></a>`}
      <span class="foot-meter">${meter(creator, true)}<small>${mass(creator)}%</small></span>
    </footer>
  </article>`;
}

function lockedPost(creator) {
  const open = isSubscribed(creator);
  return `<article class="post locked-post ${open ? 'is-open' : ''}" style="--i:0">
    <header class="post-head">${byline(creator)}<span class="post-meta"><span class="chip members">${icon(open ? 'unlock' : 'lock')}Members only</span></span></header>
    ${open
      ? `<p class="post-text"><strong>${creator.locked}.</strong> ${creator.reveal}</p><div class="media">${art(creator, 'post-art reveal-art', true, { reveal: true })}</div>`
      : `<div class="post-text redacted" aria-hidden="true"><span></span><span></span></div>
        <div class="media vault">
          ${art(creator, 'post-art blurred', false)}
          <div class="vault-overlay">
            <span class="vault-lock">${icon('lock')}</span>
            <p class="vault-title">${creator.locked}</p>
            <p class="vault-meta">${icon('image')} 5 photos · Subscribe to see this set</p>
            <button type="button" class="pill" data-action="subscribe" data-creator="${creator.id}">Unlock with a free pass</button>
          </div>
        </div>`}
    <footer class="post-foot">${likeButton(creator)}</footer>
  </article>`;
}

function columnHeader(title, extra = '') {
  return `<div class="col-head"><h1 id="page-title">${title}</h1>${extra}</div>`;
}

// Chalet set: one post per photo, cut from a 2×2 album sheet.
function albumPosts(creator, photos) {
  const label = isMelted(creator) ? 'Before the melt' : 'Members only';
  return photos.map(({ title, pose }, index) => `<article class="post album-post" style="--i:${index + 1}">
    <header class="post-head">${byline(creator)}<span class="post-meta"><span class="chip members">${icon(isMelted(creator) ? 'image' : 'unlock')}${label}</span></span></header>
    <p class="post-text"><strong>${title}.</strong> Chalet set, photo ${index + 1} of ${photos.length}.</p>
    <div class="media">${sheetTile(`albums/${creator.id}`, 2, index % 2, Math.floor(index / 2), 1.5, 'post-art album-art', `role="img" aria-label="${creator.name} ${pose}"`)}</div>
  </article>`).join('');
}

// A few chalet photos go public on Home, each right after its creator's post. Keep this list short.
const feedPhotos = [
  { creator: 'drift', photo: 1, text: 'Leg day is a myth. Jeans day is real.' },
  { creator: 'rime', photo: 0, text: 'House rules say no peeking. I make the house rules.' },
  { creator: 'aspen', photo: 2, text: 'The lift closes at four. The door doesn’t.' }
];

function feedPhoto({ creator: id, photo, text }) {
  const creator = creators.find(item => item.id === id);
  const { title, pose } = photosFor(creator)[photo];
  return `<article class="post album-post feed-photo">
    <header class="post-head">${byline(creator)}<span class="post-meta">${afterDarkChip(creator)}<span class="chip members">${icon('image')}Chalet set</span></span></header>
    <p class="post-text"><strong>${title}.</strong> ${text}</p>
    <a class="media" href="#creator/${creator.id}" aria-label="Open ${creator.name}’s profile">${sheetTile(`albums/${creator.id}`, 2, photo % 2, Math.floor(photo / 2), 1.5, 'post-art album-art', `role="img" aria-label="${creator.name} ${pose}"`)}</a>
    <footer class="post-foot">${likeButton(creator)}${tipButton(creator)}<a class="act locked-link" href="#creator/${creator.id}">${icon('lock')}<span>3 more in the set</span></a></footer>
  </article>`;
}

function snowGlobe(creator) {
  return `<div class="globe-stage">
    <div class="snow-globe">${art(creator, 'globe-art')}<span class="globe-flurry" aria-hidden="true"></span></div>
    <div class="globe-base"><button type="button" data-action="shake" data-creator="${creator.id}">${icon('snowball')}<span>Shake globe</span></button></div>
  </div>`;
}

function shakeGlobe() {
  const globe = app.querySelector('.snow-globe');
  if (!globe || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const flurry = globe.querySelector('.globe-flurry');
  for (const element of [globe, flurry]) element.getAnimations().forEach(animation => animation.cancel());
  globe.animate(
    [{ transform: 'rotate(0)' }, { transform: 'rotate(-4deg)' }, { transform: 'rotate(4deg)' }, { transform: 'rotate(-2deg)' }, { transform: 'rotate(0)' }],
    { duration: 480, easing: 'ease-in-out' }
  );
  flurry.animate(
    [{ opacity: 0, transform: 'translateY(-32px)' }, { opacity: 1, offset: 0.2 }, { opacity: 0, transform: 'translateY(60px)' }],
    { duration: 1300, easing: 'ease-out' }
  );
}

function feed() {
  const visible = creators.filter(creator => filter === 'All' || creator.kind === filter || (filter === 'After Dark' && creator.afterDark));
  const tabs = `<div class="tabs" role="group" aria-label="Filter creators">${['All', 'Snowmen', 'Snowwomen', 'After Dark'].map(kind => `<button type="button" data-action="filter" data-kind="${kind}" aria-pressed="${kind === filter}">${kind}</button>`).join('')}</div>`;
  return `${columnHeader('Home', tabs)}
    <div class="stream">${visible.map((creator, index) => post(creator, index) + feedPhotos.filter(item => item.creator === creator.id).map(feedPhoto).join('')).join('')}</div>`;
}

function profile(creator) {
  const melted = isMelted(creator);
  const subscribed = isSubscribed(creator);
  const photos = melted || subscribed ? photosFor(creator) : [];
  const postCount = (melted ? 1 : 2) + photos.length;
  return `<section class="profile" aria-labelledby="page-title">
    <div class="cover">
      ${art(creator, 'cover-art', false)}
      <div class="cover-bar">
        <a class="round-back" href="#${activeList}" aria-label="Back to ${listLabels[activeList]}">${icon('back')}</a>
        <span class="cover-title"><strong>${creator.name}${verified}</strong><small>${postCount} ${postCount === 1 ? 'post' : 'posts'} · ${(creator.likes + (state.likes[creator.id] ? 1 : 0)).toLocaleString('en')} likes</small></span>
      </div>
    </div>
    <div class="profile-body">
      <div class="profile-avatar">${avatar(creator, 'xl')}<span class="profile-chips">${afterDarkChip(creator)}${weather(creator)}</span></div>
      <h1 id="page-title" class="profile-name">${creator.name}${verified}</h1>
      <p class="handle">@${creator.handle} · ${melted ? 'Last seen in' : 'Freezing in'} ${creator.city}</p>
      <p class="bio">${melted ? 'Melted. Gone but not forgotten.' : creator.bio}</p>
      ${meter(creator)}
      ${snowGlobe(creator)}
      ${melted ? '' : `<div class="sub-card">
        <p class="eyebrow">Subscription</p>
        ${subscribed
          ? `<button type="button" class="pill subscribed" disabled>${icon('check')}<span>Subscribed</span></button>`
          : `<button type="button" class="pill" data-action="subscribe" data-creator="${creator.id}"><span>Subscribe</span><span class="pill-price">Free in this demo</span></button>`}
        ${tipButton(creator, 'pill ghost')}
      </div>`}
    </div>
    <div class="profile-tabs" role="presentation"><span aria-current="true">${postCount} ${postCount === 1 ? 'post' : 'posts'}</span></div>
    <div class="stream">${melted ? post(creator) : lockedPost(creator)}${albumPosts(creator, photos)}${melted ? '' : post(creator, 1)}</div>
  </section>`;
}

function creatorCard(creator, index = 0) {
  return `<a class="card" href="#creator/${creator.id}" style="--i:${index}">
    ${art(creator, 'cover-art', false)}
    <span class="card-shade"></span>
    <span class="card-id">${avatar(creator)}<span><strong>${creator.name}${verified}</strong><small>@${creator.handle}</small></span></span>
    <span class="card-chip">${isSubscribed(creator) ? 'Pass active' : isMelted(creator) ? 'Melted' : creator.afterDark ? 'After Dark' : 'Free'}</span>
  </a>`;
}

function gallery() {
  return `${columnHeader('Creators', `<span class="col-count">${creators.length} snowpeople</span>`)}
    ${['Snowmen', 'Snowwomen'].map(kind => `<section class="gallery-group" aria-labelledby="gallery-${kind.toLowerCase()}">
      <h2 class="panel-title" id="gallery-${kind.toLowerCase()}">${kind}</h2>
      <div class="card-grid">${creators.filter(creator => creator.kind === kind).map(creatorCard).join('')}</div>
    </section>`).join('')}`;
}

function passes() {
  const mine = creators.filter(isSubscribed);
  const body = mine.length
    ? `<div class="card-grid">${mine.map(creatorCard).join('')}</div>`
    : `<div class="empty">
        <span class="empty-mark">${icon('ticket')}</span>
        <h2>No passes yet</h2>
        <p>Subscribe to a creator to unlock their members-only post. Passes are free while the snow lasts.</p>
        <a class="pill" href="#feed">Find creators</a>
      </div>`;
  return `${columnHeader('My passes', mine.length ? `<span class="col-count">${mine.length} active</span>` : '')}${body}`;
}

function rank() {
  const ranked = [...creators].sort((a, b) => mass(b) - mass(a));
  return `${columnHeader('Leaderboard', '<span class="col-count">Most snow remaining</span>')}
    <ol class="ranks">${ranked.map((creator, index) => `<li style="--i:${index}"><a href="#creator/${creator.id}">
      <span class="place">${index + 1}</span>
      ${avatar(creator)}
      <span class="rank-id"><strong>${creator.name}${verified}</strong><small>${creator.city} · ${degrees(creator)}</small>${meter(creator, true)}</span>
      <strong class="rank-value">${mass(creator)}%</strong>
    </a></li>`).join('')}</ol>`;
}

function sidebar(current) {
  const suggestions = creators.filter(creator => creator !== current && !isSubscribed(creator) && !isMelted(creator)).slice(0, 3);
  const meltWatch = creators.filter((creator, index) => index < 4 || isMelted(creator) || creator === current);
  return `${suggestions.length ? `<section class="panel">
      <h2 class="panel-title">Suggestions</h2>
      <div class="card-stack">${suggestions.map(creatorCard).join('')}</div>
    </section>` : ''}
    <section class="panel" aria-labelledby="melt-title">
      <h2 class="panel-title" id="melt-title">Melt-o-Meter</h2>
      <p class="panel-note">City temperatures from Open-Meteo. Every snowball tip adds 5% snow.</p>
      <button type="button" class="heat ${heatPreview ? 'on' : ''}" data-action="heat" aria-pressed="${heatPreview}">${icon('temp')}<span>${heatPreview ? 'End heat preview' : 'Preview +35°C for 10 seconds'}</span></button>
      ${heatPreview ? '<p class="panel-note heat-note">Showing snow remaining after 10 seconds of heat.</p>' : ''}
      <ul class="melt-list">${meltWatch.map(creator => `<li>
        <a href="#creator/${creator.id}" class="melt-row">
          ${avatar(creator)}
          <span class="melt-id"><strong>${creator.name}</strong>${weather(creator)}</span>
          <strong class="melt-value">${mass(creator)}%</strong>
        </a>${meter(creator, true)}
      </li>`).join('')}</ul>
      <a class="text-link" href="#rank">See leaderboard ${icon('arrow')}</a>
    </section>`;
}

function render({ enter = false } = {}) {
  const [page, handle] = location.hash.slice(1).split('/');
  const creator = page === 'creator' && creators.find(item => item.id === handle);
  if (!creator) activeList = Object.hasOwn(listLabels, page) ? page : 'feed';
  for (const link of document.querySelectorAll('[data-nav]')) {
    if (link.dataset.nav === activeList) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  document.querySelector('#balance').textContent = state.balance;
  document.querySelector('.wallet').setAttribute('aria-label', `${state.balance} snowballs available`);
  const count = document.querySelector('#pass-count');
  count.hidden = state.passes.length === 0;
  count.textContent = state.passes.length;

  app.classList.toggle('is-entering', enter);
  app.innerHTML = creator ? profile(creator) : ({ feed, creators: gallery, passes, rank })[activeList]();
  aside.innerHTML = sidebar(creator);
  document.title = creator ? `${creator.name} (@${creator.handle}) · OnlyFlakes` : 'OnlyFlakes';
}

function announce(message) {
  notice.hidden = false;
  notice.textContent = message;
  notice.classList.remove('pop');
  void notice.offsetWidth;
  notice.classList.add('pop');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.hidden = true; }, 3000);
}

function bump(selector) {
  const element = document.querySelector(selector);
  element?.classList.remove('bump');
  void element?.offsetWidth;
  element?.classList.add('bump');
}

document.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button || button.disabled) return;
  const { action, kind, creator: id } = button.dataset;
  const creator = creators.find(item => item.id === id);

  if (action === 'heat') {
    heatPreview = !heatPreview;
    creators.forEach(item => { item.override = heatPreview ? 35 : null; });
    render();
    if (heatPreview) flash(aside.querySelector('.melt-list'), 'effect');
    aside.querySelector('[data-action="heat"]').focus({ preventScroll: true });
    return;
  }
  if (action === 'filter') {
    filter = kind;
    render({ enter: true });
    app.querySelector('.tabs button[aria-pressed="true"]').focus({ preventScroll: true });
    return;
  }
  if (!creator) return;

  if (action === 'shake') {
    shakeGlobe();
    announce(`You shook ${creator.name}’s globe.`);
    return;
  }
  if (action === 'like') {
    state.likes[id] = !state.likes[id];
  } else if (isMelted(creator)) {
    return;
  } else if (action === 'tip' && state.balance > 0 && mass(creator) < 100) {
    state.balance -= 1;
    state.tips[id] = (state.tips[id] ?? 0) + 5;
    announce(`❄ You sent ${creator.name} a snowball. +5% snow`);
    bump('.wallet');
  } else if (action === 'subscribe' && !isSubscribed(creator)) {
    state.passes.push(id);
    announce(`Pass unlocked. Welcome to ${creator.name}’s inner circle.`);
    bump('#pass-count');
  }

  saveState();
  render();
  const next = app.querySelector(`button[data-action="${action}"][data-creator="${id}"]:not(:disabled)`);
  (next || app).focus({ preventScroll: true });
  if (action === 'like' && state.likes[id]) next?.classList.add('just-liked');
  if (action === 'tip') shakeGlobe();
});

addEventListener('hashchange', () => {
  render({ enter: true });
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
});

drawIcons();
render({ enter: true });

Promise.all(creators.map(async creator => {
  const reading = await fetchWeather(creator);
  if (reading !== null) {
    creator.temp = reading;
    creator.live = true;
  }
})).then(() => {
  // Swap only the readings so a slow response keeps focus and video playback.
  document.querySelectorAll('[data-weather]').forEach(node => {
    node.outerHTML = weather(creators.find(item => item.id === node.dataset.weather));
  });
  aside.innerHTML = sidebar(creators.find(item => location.hash === `#creator/${item.id}`));
});
