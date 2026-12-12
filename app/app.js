const app = document.querySelector('#app');
const notice = document.querySelector('#notice');
const photoViewer = document.querySelector('#photo-viewer');
const storageKey = 'only-flakes-app-design-v1';
const initial = { balance: 30, passes: [], tips: {} };
const state = loadState();
let filter = 'All';
let activeList = 'feed';
let noticeTimer;
const listLabels = { creators: 'Creators', feed: 'Feed', passes: 'My passes', rank: 'Leaderboard' };
const albumPhotos = [
  { title: 'Over the shoulder', pose: 'looking back over her shoulder on a chalet bed' },
  { title: 'Pillow talk', pose: 'resting on her elbows with her snow boots in the air' },
  { title: 'By the wall', pose: 'glancing sideways with both branch hands against the wall' },
  { title: 'One more look', pose: 'reclining with a knee raised and her arms overhead' }
];

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return saved ?? initial;
  } catch {
    return initial;
  }
}

function icon(name) {
  return `<i data-icon="${name}" aria-hidden="true"></i>`;
}

function drawIcons() {
  document.querySelectorAll('i[data-icon]:empty').forEach(element => {
    const template = document.getElementById(`icon-${element.dataset.icon}`);
    element.setAttribute('aria-hidden', 'true');
    element.append(template.content.cloneNode(true));
  });
}

function mass(creator) {
  return creator.mass === 0 ? 0 : Math.min(100, creator.mass + (state.tips[creator.id] ?? 0));
}

function weather(creator) {
  const mood = creator.mass === 0 ? 'Melted' : creator.temp >= 0 ? 'Thawing' : 'Frozen';
  const degrees = (creator.temp > 0 ? '+' : '') + creator.temp + '°C';
  return `<span class="weather ${mood.toLowerCase()}">${icon('temp')} ${degrees} · ${mood}</span>`;
}

function meter(creator, scope) {
  const value = mass(creator);
  const id = `${scope}-${creator.id}-meter`;
  return `<div class="meter"><label for="${id}"><span>Snow remaining</span><strong>${value}%</strong></label><meter id="${id}" min="0" max="100" value="${value}"></meter></div>`;
}

function portrait(creator, style, { reveal = false, archive = false } = {}) {
  if (creator.mass === 0 && !archive) return `<div class="portrait melted-art ${style}" role="img" aria-label="Melted snowperson, a puddle with a carrot"><span aria-hidden="true">🥕</span></div>`;
  // Each sheet has equal-width portraits, with public looks above the reveals.
  const columns = creator.sheet.endsWith('-a') ? 4 : 3;
  const x = (creator.column * 100) / (columns - 1);
  const y = reveal ? 100 : 0;
  const label = reveal ? `${creator.name} in the members-only accessory reveal` : creator.art;
  return `<div class="portrait ${style}" role="img" aria-label="${label}" style="--ratio:${3 / columns};--columns:${columns};--x:${x}%;--y:${y}%;--sheet:url(portraits/${creator.sheet}.webp)"><span class="portrait-tile" aria-hidden="true"></span></div>`;
}

function mini(creator) {
  return `<span class="creator-mini">${portrait(creator, 'avatar')}<span><strong>${creator.name}</strong><small>${creator.city}</small></span></span>`;
}

function post(creator) {
  const melted = creator.mass === 0;
  const subscribed = state.passes.includes(creator.id);
  return `<article class="post ${melted ? 'post-archive' : ''}">
    <header class="post-top"><a href="#creator/${creator.id}">${mini(creator)}</a>${weather(creator)}</header>
    <div class="post-body">
      ${portrait(creator, 'post-art')}
      <div class="post-copy">
        ${creator.afterDark ? '<p class="after-dark">After Dark</p>' : ''}
        <h2>${melted ? 'Gone but not forgotten.' : creator.teaser}</h2>
        <p>${melted ? `${creator.name} is officially a puddle. Her photos are still in the archive.` : creator.caption}</p>
        ${melted ? '' : `<p class="post-type">${icon(subscribed ? 'ticket' : 'lock')} ${subscribed ? 'Members-only post unlocked' : 'Members-only post available'}</p>`}
        <div class="actions">
          <a class="button ${melted ? 'secondary' : ''}" href="#creator/${creator.id}">${melted ? 'View archive' : 'View profile'} ${icon('arrow')}</a>
          ${melted ? '' : tipButton(creator)}
        </div>
      </div>
    </div>
  </article>`;
}

function tipButton(creator) {
  const full = mass(creator) === 100;
  const disabled = state.balance === 0 || full ? 'disabled' : '';
  return `<button type="button" class="button secondary" data-action="tip" data-creator="${creator.id}" ${disabled}>${icon('snowball')} ${full ? 'Full of snow' : 'Tip 1 snowball'}</button>`;
}

function meltPanel() {
  return `<aside class="sidebar" aria-labelledby="melt-title"><section class="panel">
    <h2 id="melt-title">Melt-o-Meter</h2>
    <p>Demo weather · Snowballs slow melting</p>
    <div class="meter-list">${creators.filter((creator, index) => index < 4 || creator.mass === 0).map(creator => `<div class="weather-row">
      <a href="#creator/${creator.id}">${mini(creator)}</a>${weather(creator)}${meter(creator, 'sidebar')}
    </div>`).join('')}</div>
    <a class="sidebar-link" href="#rank">See leaderboard ${icon('arrow')}</a>
  </section></aside>`;
}

function feed() {
  const visible = creators.filter(creator => filter === 'All' || creator.kind === filter || (filter === 'After Dark' && creator.afterDark));
  return `<div class="layout">
    <section class="main-column" aria-labelledby="feed-title">
      <div class="page-top"><h1 id="feed-title">Feed</h1>
        <div class="filters" role="group" aria-label="Filter creators">${['All', 'Snowmen', 'Snowwomen', 'After Dark'].map(kind => `<button type="button" data-action="filter" data-kind="${kind}" aria-pressed="${kind === filter}">${kind}</button>`).join('')}</div>
      </div>
      <div class="posts">${visible.map(post).join('')}</div>
    </section>
    ${meltPanel()}
  </div>`;
}

function gallery() {
  const groups = ['Snowmen', 'Snowwomen'];
  return `<article class="gallery" aria-labelledby="gallery-title">
    <div class="page-top"><h1 id="gallery-title">Creators</h1><p class="gallery-count">${creators.length} snowpeople</p></div>
    ${groups.map(kind => `<section class="gallery-group" aria-labelledby="gallery-${kind.toLowerCase()}">
      <h2 id="gallery-${kind.toLowerCase()}">${kind}</h2>
      <ul class="creator-grid">${creators.filter(creator => creator.kind === kind).map(creator => `
        <li><a class="creator-card" href="#creator/${creator.id}">
          ${portrait(creator, 'card-portrait', { archive: true })}
          <div class="card-label">
            <h3>${creator.name}</h3>
            ${creator.mass === 0 ? '<span class="weather melted">Melted</span>' : creator.afterDark ? '<span class="after-dark">After Dark</span>' : `<p>${creator.city}</p>`}
          </div>
        </a></li>`).join('')}</ul>
    </section>`).join('')}
  </article>`;
}

function albumPhoto(creator, index) {
  const x = (index % 2) * 100;
  const y = Math.floor(index / 2) * 100;
  const label = `${creator.name} ${albumPhotos[index].pose}`;
  return `<div class="portrait album-portrait" role="img" aria-label="${label}" style="--ratio:1.5;--columns:2;--x:${x}%;--y:${y}%;--sheet:url(portraits/albums/${creator.id}.webp)"><span class="portrait-tile" aria-hidden="true"></span></div>`;
}

function photoAlbum(creator) {
  return `<section class="panel photo-album" aria-labelledby="album-title">
    <div class="album-header"><h2 id="album-title">${creator.mass === 0 ? 'Before the melt' : 'Chalet photo set'}</h2><p>4 photos</p></div>
    <div class="album-grid">${albumPhotos.map(({ title }, index) => `<button type="button" class="album-photo" data-action="photo" data-creator="${creator.id}" data-index="${index}" aria-label="Enlarge ${title}">
      ${albumPhoto(creator, index)}
      <span>${title}</span>
    </button>`).join('')}</div>
  </section>`;
}

function profile(creator) {
  const melted = creator.mass === 0;
  const subscribed = state.passes.includes(creator.id);
  const hasAlbum = creator.kind === 'Snowwomen';
  return `<div class="layout"><div class="main-column">
    <a class="back" href="#${activeList}">← ${listLabels[activeList]}</a>
    <section class="profile">
      ${snowGlobe(creator)}
      <div class="profile-copy">
        <div class="profile-labels">${weather(creator)}${creator.afterDark ? '<span class="after-dark">After Dark</span>' : ''}</div>
        <h1>${creator.name}</h1>
        <p class="handle">@${creator.handle} · ${creator.city}</p>
        <p>${melted ? 'Melted. Gone but not forgotten.' : creator.caption}</p>
        ${meter(creator, 'profile')}
        ${melted ? '' : `<div class="actions">
          <button type="button" class="button" data-action="subscribe" data-creator="${creator.id}" ${subscribed ? 'disabled' : ''}>${icon('ticket')} ${subscribed ? 'Subscribed' : 'Subscribe (demo)'}</button>
          ${tipButton(creator)}
        </div>`}
      </div>
    </section>
    ${melted ? '' : `<section class="panel premium ${subscribed ? 'unlocked' : ''}" aria-labelledby="premium-title">
      <div class="premium-copy">
        <div class="premium-icon">${icon(subscribed ? 'ticket' : 'lock')}</div>
        <div><h2 id="premium-title" tabindex="-1">${creator.locked}</h2><p>${subscribed ? creator.reveal : hasAlbum ? 'Subscribe to see the reveal and four more photos.' : 'Subscribe to see the second portrait.'}</p></div>
      </div>
      ${subscribed ? portrait(creator, 'reveal-art', { reveal: true }) : ''}
    </section>`}
    ${hasAlbum && (melted || subscribed) ? photoAlbum(creator) : ''}
  </div>${meltPanel()}</div>`;
}

function passes() {
  const visible = creators.filter(creator => state.passes.includes(creator.id));
  return `<div class="layout"><section class="main-column">
    <div class="page-top"><h1>My passes</h1></div>
    ${visible.length ? `<div class="posts">${visible.map(post).join('')}</div>` : '<div class="panel empty"><h2>No passes yet</h2><p>Subscribe to a creator to unlock their members-only posts.</p><a class="button" href="#feed">Explore the feed</a></div>'}
  </section>${meltPanel()}</div>`;
}

function rank() {
  const ranked = [...creators].sort((a, b) => mass(b) - mass(a));
  return `<div class="layout"><section class="main-column">
    <div class="page-top"><h1>Leaderboard</h1></div>
    <div class="panel"><h2>Most snow remaining</h2>
      <ol class="rank-list">${ranked.map((creator, index) => `<li><a href="#creator/${creator.id}"><span class="standing">${index + 1}</span>${mini(creator)}<strong>${mass(creator)}%</strong></a></li>`).join('')}</ol>
    </div>
  </section>${meltPanel()}</div>`;
}

function snowGlobe(creator) {
  return `<div class="globe-stage">
    <div class="snow-globe">
      ${portrait(creator, 'globe-portrait')}
      <span class="globe-flurry" aria-hidden="true"></span>
    </div>
    <div class="globe-base"><button type="button" data-action="shake" data-creator="${creator.id}">${icon('snowball')} Shake globe</button></div>
  </div>`;
}

function shakeGlobe() {
  const globe = app.querySelector('.snow-globe');
  if (!globe || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const flurry = globe.querySelector('.globe-flurry');
  for (const element of [globe, flurry]) {
    for (const animation of element.getAnimations()) animation.cancel();
  }
  globe.animate(
    [{ transform: 'rotate(0)' }, { transform: 'rotate(-4deg)' }, { transform: 'rotate(4deg)' }, { transform: 'rotate(-2deg)' }, { transform: 'rotate(0)' }],
    { duration: 480, easing: 'ease-in-out' }
  );
  flurry.animate(
    [{ opacity: 0, transform: 'translateY(-32px)' }, { opacity: 1, offset: 0.2 }, { opacity: 0, transform: 'translateY(60px)' }],
    { duration: 1300, easing: 'ease-out' }
  );
}

function render() {
  const [page, handle] = location.hash.slice(1).split('/');
  const creator = page === 'creator' && creators.find(item => item.id === handle);
  if (!creator) activeList = Object.hasOwn(listLabels, page) ? page : 'feed';
  for (const link of document.querySelectorAll('[data-nav]')) {
    if (link.dataset.nav === activeList) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  document.querySelector('#balance').textContent = state.balance;
  const balance = document.querySelector('.balance');
  balance.setAttribute('aria-label', `${state.balance} snowballs available`);
  app.innerHTML = creator ? profile(creator) : ({ creators: gallery, feed, passes, rank })[activeList]();
  drawIcons();
}

function announce(message) {
  notice.hidden = false;
  notice.textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.hidden = true; }, 3000);
}

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // The current page can still use in-memory demo state.
  }
}

app.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button || button.disabled) return;
  const { action, kind, creator: id } = button.dataset;
  const creator = creators.find(item => item.id === id);
  if (action === 'filter') {
    filter = kind;
    render();
    app.querySelector('button[aria-pressed="true"]').focus({ preventScroll: true });
    return;
  }
  if (action === 'shake' && creator) {
    shakeGlobe();
    announce(`You shook ${creator.name}’s globe.`);
    return;
  }
  if (action === 'photo' && creator) {
    const index = Number(button.dataset.index);
    document.querySelector('#photo-title').textContent = `${creator.name} · ${albumPhotos[index].title}`;
    document.querySelector('#photo-viewer-image').innerHTML = albumPhoto(creator, index);
    photoViewer.showModal();
    return;
  }
  if (!creator || creator.mass === 0) return;
  if (action === 'tip' && state.balance > 0 && mass(creator) < 100) {
    state.balance -= 1;
    state.tips[id] = (state.tips[id] ?? 0) + 5;
    announce(`You sent ${creator.name} a snowball.`);
  }
  if (action === 'subscribe' && !state.passes.includes(id)) {
    state.passes.push(id);
    announce(`You unlocked ${creator.name}’s post.`);
  }
  saveState();
  render();
  if (action === 'tip') shakeGlobe();
  if (action === 'subscribe') {
    const heading = app.querySelector('#premium-title');
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'start' });
    return;
  }
  const next = app.querySelector(`button[data-action="${action}"][data-creator="${id}"]:not(:disabled)`);
  (next || app).focus({ preventScroll: true });
});

addEventListener('hashchange', () => {
  if (photoViewer.open) photoViewer.close();
  render();
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
});
render();
