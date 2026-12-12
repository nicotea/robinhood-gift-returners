import { creators, mediaPosts } from './creators.js';
import { temp, weather as weatherSource, formatTemp, fetchWeather } from './weather.js';
import { advanceMelt } from './melt.js';
import { makeMedia, disposeMedia } from './media.js';
import { startSnow, flash } from './anim.js';

let heatPreview = false;
const app = document.querySelector('#app');
const notice = document.querySelector('#notice');
const storageKey = 'only-flakes-app-design-v1';
const initial = { balance: 30, passes: [], tips: {} };
const state = loadState();
let filter = 'All';
let noticeTimer;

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
  const sample = { ...creator, mass: Math.min(100, creator.mass + (state.tips[creator.id] ?? 0)), age: 0 };
  if (heatPreview) advanceMelt(sample, 10);
  return Math.round(sample.mass);
}

function weather(creator) {
  const mood = creator.mass === 0 ? 'Melted' : temp(creator) >= 0 ? 'Thawing' : 'Frozen';
  const degrees = formatTemp(temp(creator));
  return `<span data-weather="${creator.id}" class="weather ${mood.toLowerCase()}">${icon('temp')} ${degrees} · ${mood} <small>(${weatherSource(creator)})</small></span>`;
}

function meter(creator, scope) {
  const value = mass(creator);
  const id = `${scope}-${creator.id}-meter`;
  return `<div class="meter"><label for="${id}"><span>Snow remaining</span><strong>${value}%</strong></label><meter id="${id}" min="0" max="100" value="${value}"></meter></div>`;
}

function portrait(creator, style) {
  if (creator.mass === 0) return `<div class="portrait melted-art ${style}" role="img" aria-label="Melted snowperson, a puddle with a carrot"><span aria-hidden="true">🥕</span></div>`;
  return `<div class="portrait ${creator.id} ${style}" role="img" aria-label="${creator.art}"></div>`;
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
        <h2>${melted ? 'Gone but not forgotten.' : creator.teaser}</h2>
        <p>${melted ? 'Coco Flurry is officially a puddle.' : creator.caption}</p>
        ${melted ? '' : `<p class="post-type">${icon(subscribed ? 'ticket' : 'lock')} ${subscribed ? 'Members-only post unlocked' : 'Members-only post available'}</p>`}
        <div class="actions">
          <a class="button ${melted ? 'secondary' : ''}" href="#creator/${creator.id}">View profile ${icon('arrow')}</a>
          ${melted ? '' : tipButton(creator)}
        </div>
      </div>
    </div>
  </article>`;
}

function mediaCards(creator) {
  return mediaPosts.map((item, index) => item.creator === creator.id ? `<article class="post">
    <header class="post-top"><a href="#creator/${creator.id}">${mini(creator)}</a></header>
    <div data-media="${index}"></div><p class="media-caption">${item.text}</p></article>` : '').join('');
}

function tipButton(creator) {
  const full = creator.mass + (state.tips[creator.id] ?? 0) >= 100;
  const disabled = state.balance === 0 || full ? 'disabled' : '';
  return `<button type="button" class="button secondary" data-action="tip" data-creator="${creator.id}" ${disabled}>${icon('snowball')} ${full ? 'Full of snow' : 'Tip 1 snowball'}</button>`;
}

function meltPanel() {
  return `<aside class="sidebar" aria-labelledby="melt-title"><section class="panel">
    <h2 id="melt-title">Melt-o-Meter</h2>
    <p>City temperatures from Open-Meteo. Snowballs slow melting.</p>
    <button class="button secondary" data-action="heat" aria-pressed="${heatPreview}">${heatPreview ? 'End heat preview' : 'Preview +35°C for 10 seconds'}</button>
    ${heatPreview ? '<p>Showing snow remaining after 10 seconds of heat.</p>' : ''}
    <div class="meter-list">${creators.map(creator => `<div class="weather-row">
      <a href="#creator/${creator.id}">${mini(creator)}</a>${weather(creator)}${meter(creator, 'sidebar')}
    </div>`).join('')}</div>
    <a class="sidebar-link" href="#rank">See leaderboard ${icon('arrow')}</a>
  </section></aside>`;
}

function feed() {
  const visible = creators.filter(creator => filter === 'All' || creator.kind === filter);
  return `<div class="layout">
    <section class="main-column" aria-labelledby="feed-title">
      <div class="page-top"><h1 id="feed-title">Feed</h1>
        <div class="filters" role="group" aria-label="Filter creators">${['All', 'Snowmen', 'Snowwomen'].map(kind => `<button type="button" data-action="filter" data-kind="${kind}" aria-pressed="${kind === filter}">${kind}</button>`).join('')}</div>
      </div>
      <div class="posts">${visible.map(c => post(c) + mediaCards(c)).join('')}</div>
    </section>
    ${meltPanel()}
  </div>`;
}

function profile(creator) {
  const melted = creator.mass === 0;
  const subscribed = state.passes.includes(creator.id);
  return `<div class="layout"><div class="main-column">
    <a class="back" href="#feed">← Back to feed</a>
    <section class="profile">
      ${portrait(creator, 'profile-art')}
      <div class="profile-copy">
        ${weather(creator)}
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
    ${mediaCards(creator)}
    ${melted ? '' : `<section class="panel premium ${subscribed ? 'unlocked' : ''}">
      <div class="premium-icon">${icon(subscribed ? 'ticket' : 'lock')}</div>
      <div><h2>${creator.locked}</h2><p>${subscribed ? creator.reveal : 'Subscribe to unlock this post.'}</p></div>
    </section>`}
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

function render() {
  const [page, handle] = location.hash.slice(1).split('/');
  const creator = page === 'creator' && creators.find(item => item.id === handle);
  for (const link of document.querySelectorAll('[data-nav]')) {
    const active = page === 'passes' || page === 'rank' ? page : 'feed';
    if (link.dataset.nav === active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  document.querySelector('#balance').textContent = state.balance;
  const balance = document.querySelector('.balance');
  balance.setAttribute('aria-label', `${state.balance} snowballs available`);
  disposeMedia();
  app.innerHTML = creator ? profile(creator) : page === 'passes' ? passes() : page === 'rank' ? rank() : feed();
  app.querySelectorAll('[data-media]').forEach(slot => {
    slot.append(makeMedia(mediaPosts[Number(slot.dataset.media)]));
  });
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
  if (action === 'heat') {
    heatPreview = !heatPreview;
    creators.forEach(c => { c.override = heatPreview ? 35 : null; });
    render();
    if (heatPreview) flash(app.querySelector('.meter-list'), 'effect');
    app.querySelector('[data-action="heat"]').focus({ preventScroll: true });
    return;
  }
  if (action === 'filter') {
    filter = kind;
    render();
    app.querySelector('button[aria-pressed="true"]').focus({ preventScroll: true });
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
  flash(action === 'tip' ? document.querySelector('.balance') : app.querySelector('.premium'), 'effect');
  const next = app.querySelector(`button[data-action="${action}"][data-creator="${id}"]:not(:disabled)`);
  (next || app).focus({ preventScroll: true });
});

addEventListener('hashchange', () => {
  render();
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
});
render();
startSnow();
Promise.all(creators.map(async creator => {
  const reading = await fetchWeather(creator);
  if (reading !== null) {
    creator.temp = reading;
    creator.live = true;
  }
})).then(() => {
  // Refresh only the readings so a slow response preserves focus and playback.
  app.querySelectorAll('[data-weather]').forEach(node => {
    node.outerHTML = weather(creators.find(c => c.id === node.dataset.weather));
  });
  drawIcons();
});
