// Deck. Entry point for the feed, creator profiles, media, subscriptions UI, and standings.
import { portrait } from "./draw.js";
import { generatePost } from "./copy.js";
import { fetchWeather, formatTemp, temp, weather } from "./weather.js";
import { advanceMelt, startCreator, mood } from "./melt.js";
import { loadAccount, canTip, tip, toggleSubscription } from "./store.js";
import { flash, startSnow, snowball } from "./anim.js";

const fallbackCreators = [
  {
    id: "geneva",
    name: "Coco Corniche",
    handle: "cococorniche",
    city: "Geneva",
    lat: 46.2,
    lon: 6.14,
    temp: 2,
    kind: "snowwoman",
    hat: "beret",
    scarf: "#a73f49",
    buttons: 3,
    persona: "Lakeside couturier",
    bio: "Coco tailors scarves on the lakeshore. Her winter collection has a very firm expiry date.",
    sky: "#b8d8d3",
    ridge: "#699a91",
    moods: {
      flirty: "The lake is frozen. My guest list is open.",
      desperate: "My beret is sliding. I call it couture.",
      melting: "The spring collection is mostly water.",
    },
    posts: [
      {
        type: "video",
        src: "assets/video/lakeshore.mp4",
        poster: "assets/img/lakeshore.jpg",
        text: "Snowfall on the lakeshore",
      },
      {
        type: "text",
        text: "Beret tilted at a daring angle.",
        subscribersOnly: true,
      },
    ],
    intro: {
      src: "assets/video/lakeshore.mp4",
      poster: "assets/img/lakeshore.jpg",
      text: "Snowfall on the lakeshore",
    },
  },
  {
    id: "zurich",
    name: "Otto Frost",
    handle: "ottobelowzero",
    city: "Zürich",
    lat: 47.38,
    lon: 8.54,
    temp: 0,
    kind: "snowman",
    hat: "top hat",
    scarf: "#ce8146",
    buttons: 3,
    persona: "Meticulous timekeeper",
    bio: "Otto keeps perfect time by counting the drips from his hat brim.",
    sky: "#cad9e8",
    ridge: "#859eb5",
    moods: {
      flirty: "I pencilled you in for a cold snap.",
      desperate: "My five-year plan just became five minutes.",
      melting: "My assets are officially liquid.",
    },
    posts: [
      {
        type: "video",
        src: "assets/video/drips.mp4",
        poster: "assets/img/drips.jpg",
        text: "Counting the drips from my hat brim.",
        subscribersOnly: true,
      },
      {
        type: "text",
        text: "Scarf off, schedule cleared.",
        subscribersOnly: true,
      },
    ],
  },
  {
    id: "oslo",
    name: "Liv Lykke",
    handle: "livonice",
    city: "Oslo",
    lat: 59.91,
    lon: 10.75,
    temp: -5,
    kind: "snowwoman",
    hat: "earmuffs",
    scarf: "#756695",
    buttons: 3,
    persona: "Fjord-side sound artist",
    bio: "Liv records the fjord cracking at dawn and insists it sounds better on ice.",
    sky: "#d4cce5",
    ridge: "#998dae",
    moods: {
      flirty: "Fresh powder. Perfect acoustics. Wish you were here.",
      desperate: "That drip is a percussion feature. Probably.",
      melting: "New single out now. So is most of my left side.",
    },
    posts: [
      {
        type: "animation",
        src: "assets/anim/snowball.json",
        text: "A snowball keeps time to the cracking fjord.",
      },
      {
        type: "text",
        text: "Earmuffs off for an acoustic set.",
        subscribersOnly: true,
      },
    ],
  },
  {
    id: "reykjavik",
    name: "Birki Drift",
    handle: "birkidrifts",
    city: "Reykjavik",
    lat: 64.15,
    lon: -21.94,
    temp: -1,
    kind: "snowman",
    hat: "beanie",
    scarf: "#25767b",
    buttons: 2,
    persona: "Volcanic poet",
    bio: "Birki writes tiny sagas from a very respectful distance from the hot springs.",
    sky: "#c8ddda",
    ridge: "#829fa2",
    moods: {
      flirty: "I saved the coldest stanza for you.",
      desperate: "My epic saga is looking like a haiku.",
      melting: "Last line of my poem just ran down the hill.",
    },
    posts: [
      {
        type: "image",
        src: "assets/img/lakeshore.jpg",
        text: "A quiet shore for my next stanza.",
      },
      {
        type: "text",
        text: "Carrot repositioned for dramatic effect.",
        subscribersOnly: true,
      },
    ],
  },
  {
    id: "tromso",
    name: "Nova North",
    handle: "novanorth",
    city: "Tromsø",
    lat: 69.65,
    lon: 18.96,
    temp: -7,
    kind: "snowwoman",
    hat: "tiara",
    scarf: "#a45371",
    buttons: 4,
    persona: "Aurora night owl",
    bio: "Nova models under the northern lights. Her favourite photographer is the polar night.",
    sky: "#bdd2dc",
    ridge: "#748ea0",
    moods: {
      flirty: "The sky dressed up for our date.",
      desperate: "Could someone turn those lights down a degree?",
      melting: "I have become a very reflective aurora pool.",
    },
    posts: [
      {
        type: "text",
        text: "New pinecone earrings under the aurora.",
        subscribersOnly: true,
      },
    ],
  },
  {
    id: "dubai",
    name: "Sol Mirage",
    handle: "solongfrost",
    city: "Dubai",
    lat: 25.2,
    lon: 55.27,
    temp: 31,
    kind: "snowman",
    hat: "bobble hat",
    scarf: "#cb5842",
    buttons: 3,
    persona: "Optimistic sun chaser",
    bio: "Sol booked a desert holiday with a non-refundable ticket and a heroic cooler.",
    sky: "#efd3ac",
    ridge: "#cc9f76",
    moods: {
      flirty: "My cooler has room for two.",
      desperate: "Ice cubes welcome. Bring cousins.",
      melting: "Booked a pool day. Turns out I am the pool.",
    },
    posts: [
      {
        type: "text",
        text: "Scarf off for a very brief holiday.",
        subscribersOnly: true,
      },
    ],
  },
  {
    id: "sydney",
    name: "Pearl Tide",
    handle: "pearltide",
    city: "Sydney",
    lat: -33.87,
    lon: 151.21,
    temp: 27,
    kind: "snowwoman",
    hat: "bow",
    scarf: "#d87854",
    buttons: 3,
    persona: "Summer surf reporter",
    bio: "Pearl covers the surf from the shade of a borrowed beach umbrella.",
    sky: "#c4e1dd",
    ridge: "#7faeb0",
    moods: {
      flirty: "Come catch a cold front with me.",
      desperate: "Looking for shade. Emotional shade also accepted.",
      melting: "Surf report says I am the next wave.",
    },
    posts: [
      {
        type: "text",
        text: "A bow tied in a seaworthy knot.",
        subscribersOnly: true,
      },
    ],
  },
];
async function loadCreators() {
  try {
    const response = await fetch("data/creators.json");
    if (!response.ok) throw new Error("Creator data unavailable");
    return await response.json();
  } catch {
    return fallbackCreators;
  }
}

const creators = (await loadCreators()).map(startCreator);
const account = loadAccount(creators);
const $ = (id) => document.getElementById(id);

const time = (s) => Math.floor(s / 60) + "m " + Math.floor(s % 60) + "s";

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const players = new Map();
const visible = new Set();
let library;
function loadAnimationLibrary() {
  if (!library)
    library = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src =
        "https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js";
      script.onload = () => (window.lottie ? resolve(window.lottie) : reject());
      script.onerror = reject;
      document.head.append(script);
    });
  return library;
}
function updatePlayback(node) {
  const active =
    visible.has(node) && !document.hidden && !reducedMotion.matches;
  if (node.tagName === "VIDEO") {
    if (active) node.play().catch(() => {});
    else node.pause();
  } else {
    const player = players.get(node);
    if (active) player?.play();
    else player?.pause();
  }
}
const observer = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting, intersectionRatio } of entries) {
      if (!target.isConnected) {
        visible.delete(target);
        continue;
      }
      if (isIntersecting && intersectionRatio >= 0.15) visible.add(target);
      else visible.delete(target);
      updatePlayback(target);
    }
  },
  { threshold: [0, 0.15] },
);
function syncPlayback() {
  visible.forEach(updatePlayback);
}
document.addEventListener("visibilitychange", syncPlayback);
reducedMotion.addEventListener("change", syncPlayback);
function disposeMedia() {
  observer.disconnect();
  visible.forEach((node) => {
    if (node.tagName === "VIDEO") node.pause();
  });
  visible.clear();
  players.forEach((player) => player.destroy());
  players.clear();
}

function makeMedia(post) {
  const frame = document.createElement("div");
  frame.className = "media-frame";
  function fallback() {
    frame.classList.add("unavailable");
    frame.textContent = post.type === "video" ? "Video coming soon" : post.text;
  }
  if (post.type === "video") {
    const video = document.createElement("video");
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-label", post.text || "Creator video");
    if (post.poster) video.poster = post.poster;
    video.onerror = () => {
      observer.unobserve(video);
      visible.delete(video);
      fallback();
    };
    video.src = post.src;
    frame.append(video);
    observer.observe(video);
  } else if (post.type === "image") {
    const image = document.createElement("img");
    image.alt = post.alt || post.text;
    image.loading = "lazy";
    image.onerror = fallback;
    image.src = post.src;
    frame.append(image);
  } else if (post.type === "animation") {
    frame.setAttribute("role", "img");
    frame.setAttribute("aria-label", post.text);
    frame.textContent = post.text;
    loadAnimationLibrary()
      .then(async (lottie) => {
        if (!frame.isConnected) return;
        const response = await fetch(post.src);
        if (!response.ok) throw new Error("Animation unavailable");
        const animationData = await response.json();
        if (!frame.isConnected) return;
        frame.replaceChildren();
        const player = lottie.loadAnimation({
          container: frame,
          renderer: "svg",
          loop: true,
          autoplay: false,
          animationData,
        });
        players.set(frame, player);
        observer.observe(frame);
        player.addEventListener("data_failed", fallback);
      })
      .catch(fallback);
  }
  return frame;
}
function setLocked(post, locked, animate = false) {
  post.classList.toggle("locked", locked);
  post.firstElementChild.inert = locked;
  post.querySelector(".unlock").hidden = !locked;
  if (animate && !locked) flash(post, "revealed");
  else post.classList.remove("revealed");
}
function mountPosts(el, c, profile) {
  const list = el.querySelector(".posts");
  for (const post of c.posts) {
    const item = document.createElement("div");
    item.className = "post arriving";
    const body = document.createElement("div");
    body.className = "post-body";
    if (post.type !== "text") body.append(makeMedia(post));
    const caption = document.createElement("p");
    caption.textContent = post.text;
    body.append(caption);
    item.append(body);
    if (post.subscribersOnly) {
      item.classList.add("subscriber-post");
      const unlock = document.createElement("button");
      unlock.type = "button";
      unlock.className = "unlock";
      unlock.dataset.action = "unlock";
      unlock.textContent = "✧ Subscribe to unlock";
      item.append(unlock);
      setLocked(item, !account.subs.includes(c.id));
    }
    list.append(item);
  }
  if (profile && c.intro && c.mass > 0) {
    const intro = makeMedia({ ...c.intro, type: "video" });
    intro.classList.add("intro");
    el.querySelector(".scene").append(intro);
  }
}

let filter = "All",
  route = "feed",
  selected = null,
  noticeTimer;
const kinds = { All: null, Snowmen: "snowman", Snowwomen: "snowwoman" };
function card(c, profile = false) {
  const sub = account.subs.includes(c.id);
  const scene = profile ? "div" : "a";
  return (
    '<article class="card" data-creator="' +
    c.id +
    '"><' +
    scene +
    ' class="scene" ' +
    (profile
      ? ""
      : 'href="#creator/' +
        c.id +
        '" aria-label="View ' +
        c.name +
        ' profile"') +
    ' style="--sky:' +
    c.sky +
    '"><div class="drawing">' +
    portrait(c) +
    '</div><span class="kind">' +
    c.kind +
    '</span><span class="city">⌖ ' +
    c.city +
    "</span></" +
    scene +
    '><div class="body"><div class="meta"><h2><a href="#creator/' +
    c.id +
    '">' +
    c.name +
    '</a></h2></div><span class="handle">@' +
    c.handle +
    " · " +
    c.persona +
    "</span>" +
    (profile ? "<p>" + c.bio + "</p>" : "") +
    '<p class="quote"></p><div class="meterline"><strong>Melt-o-Meter</strong><span class="mass"></span></div><div class="track"><div class="fill"></div></div><div class="source"></div><div class="actions"><button class="primary" data-action="tip">❄ Tip 1 snowball</button><button class="secondary" data-action="subscribe" aria-pressed="' +
    sub +
    '">' +
    (sub ? "Subscribed ✓" : "Subscribe") +
    '</button></div><div class="posts"></div></div></article>'
  );
}
function refreshCard(el, c) {
  const previousState = el.dataset.mood;
  el.dataset.mood = mood(c);
  el.classList.toggle("dripping", c.mass > 0 && c.mass < 75 && temp(c) > 0);
  if (previousState && previousState !== mood(c)) {
    flash(el.querySelector(".quote"), "arriving");
    if (!c.mass) flash(el.querySelector(".scene"), "splash");
  }
  const intro = el.querySelector(".intro");
  if (intro && !c.mass) {
    const video = intro.querySelector("video");
    if (video) {
      observer.unobserve(video);
      visible.delete(video);
      video.pause();
    }
    intro.remove();
  }
  const state = mood(c),
    pct = Math.ceil(c.mass),
    reading = temp(c);
  const drawing = el.querySelector(".drawing"),
    frame = Math.round(c.mass * 2);
  if (drawing.dataset.frame != frame) {
    drawing.innerHTML = portrait(c);
    drawing.dataset.frame = frame;
  }
  el.querySelector(".quote").textContent = c.mass
    ? "“" + generatePost(c, reading, state) + "”"
    : generatePost(c, reading, state);
  el.querySelector(".mass").textContent = pct + "% mass";
  const fill = el.querySelector(".fill");
  fill.style.width = c.mass + "%";
  fill.classList.toggle("warm", reading > 1);
  el.querySelector(".source").textContent =
    formatTemp(reading) + " · " + weather(c) + " · " + state;
  el.querySelector("[data-action=tip]").disabled = !canTip(account, c);
}
function rankings() {
  return ["snowman", "snowwoman"]
    .map((kind) => {
      const group = creators
        .filter((c) => c.kind === kind)
        .sort((a, b) => b.age - a.age || a.name.localeCompare(b.name));
      return (
        '<section class="card board"><h2>' +
        (kind === "snowman" ? "Snowmen" : "Snowwomen") +
        "</h2>" +
        group
          .map(
            (c) =>
              '<a class="boardrow" href="#creator/' +
              c.id +
              '"><b>' +
              (1 +
                group.filter(
                  (other) => Math.floor(other.age) > Math.floor(c.age),
                ).length) +
              "</b><strong>" +
              c.name +
              "</strong><span>" +
              time(c.age) +
              (c.mass ? " · surviving" : " · melted") +
              "</span></a>",
          )
          .join("") +
        "</section>"
      );
    })
    .join("");
}
function refresh() {
  $("balance").textContent = account.balance;
  if (route === "leaderboard") {
    const boards = document.querySelector(".boards"),
      html = rankings();
    if (boards.innerHTML !== html) boards.innerHTML = html;
  } else
    document.querySelectorAll("[data-creator]").forEach((el) =>
      refreshCard(
        el,
        creators.find((c) => c.id === el.dataset.creator),
      ),
    );
}
function render() {
  disposeMedia();
  selected = creators.find((c) => location.hash === "#creator/" + c.id);
  route = selected
    ? "profile"
    : location.hash === "#leaderboard"
      ? "leaderboard"
      : "feed";
  $("hero").hidden = route !== "feed";
  $("filters").hidden = route !== "feed";
  $("feednav").setAttribute(
    "aria-current",
    route === "leaderboard" ? "false" : "page",
  );
  $("ranknav").setAttribute(
    "aria-current",
    route === "leaderboard" ? "page" : "false",
  );
  $("filters").innerHTML = Object.keys(kinds)
    .map(
      (k) =>
        '<button class="filter" aria-pressed="' +
        (filter === k) +
        '" data-kind="' +
        k +
        '">' +
        k +
        "</button>",
    )
    .join("");
  if (route === "feed")
    $("content").innerHTML =
      '<section class="grid" aria-label="Creator feed">' +
      creators
        .filter((c) => !kinds[filter] || c.kind === kinds[filter])
        .map((c) => card(c))
        .join("") +
      "</section>";
  else if (selected) {
    $("content").innerHTML =
      '<a class="back" href="#feed">← Creator feed</a><section class="profile">' +
      card(selected, true) +
      "</section>";
    $("choice").value = selected.id;
    syncControls();
  } else
    $("content").innerHTML =
      '<div class="eyebrow">Winter standings</div><h1 class="page-title">Top Creators This Winter</h1><p>Time survived this session. Creators who started together share a rank until one melts.</p><div class="boards"></div>';
  document.querySelectorAll("[data-creator]").forEach((el) => {
    const c = creators.find((item) => item.id === el.dataset.creator);
    mountPosts(el, c, route === "profile");
  });
  document.title =
    "OnlyFlakes · " +
    (selected
      ? selected.name
      : route === "feed"
        ? "Creator feed"
        : "Leaderboard");
  refresh();
}
function toast(message) {
  $("notice").textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => ($("notice").textContent = ""), 1700);
}
$("filters").onclick = (e) => {
  if (e.target.dataset.kind) {
    filter = e.target.dataset.kind;
    render();
  }
};
$("content").onclick = (e) => {
  const button = e.target.closest("[data-action]");
  if (!button) return;
  const el = button.closest("[data-creator]"),
    c = creators.find((c) => c.id === el.dataset.creator);
  if (button.dataset.action === "tip") {
    const gained = tip(account, c);
    if (!gained) return;
    refresh();
    snowball(el.querySelector(".scene"), gained);
    toast("Snowball delivered to " + c.name);
  } else {
    const sub = toggleSubscription(account, c.id);
    const toggle = el.querySelector("[data-action=subscribe]");
    toggle.textContent = sub ? "Subscribed ✓" : "Subscribe";
    toggle.setAttribute("aria-pressed", sub);
    el.querySelectorAll(".subscriber-post").forEach((post) =>
      setLocked(post, !sub, true),
    );
    if (button.dataset.action === "unlock")
      toggle.focus({ preventScroll: true });
    toast(sub ? "Subscriber posts unlocked" : "Subscription removed");
  }
};
const controlCreator = () => creators.find((c) => c.id === $("choice").value);
function syncControls() {
  const c = controlCreator();
  $("override").value = Math.round(temp(c));
  $("degrees").textContent = formatTemp(temp(c)) + " · " + weather(c);
}
$("choice").innerHTML = creators
  .map(
    (c) =>
      '<option value="' + c.id + '">' + c.city + " · " + c.name + "</option>",
  )
  .join("");
$("choice").value = "dubai";
$("toggle").onclick = () => {
  $("controls").hidden = !$("controls").hidden;
  $("toggle").setAttribute("aria-expanded", !$("controls").hidden);
  syncControls();
};
$("choice").onchange = syncControls;
$("override").oninput = () => {
  controlCreator().override = Number($("override").value);
  syncControls();
  refresh();
};
$("restore").onclick = () => {
  controlCreator().override = null;
  syncControls();
  refresh();
};
window.addEventListener("hashchange", () => {
  render();
  window.scrollTo(0, 0);
});
let previous = performance.now();
function advance() {
  const now = performance.now(),
    elapsed = (now - previous) / 1000;
  previous = now;
  creators.forEach((c) => advanceMelt(c, elapsed));
  refresh();
}

startSnow();
render();
syncControls();
setInterval(advance, 500);
creators.forEach(async (c) => {
  const reading = await fetchWeather(c);
  if (reading === null) return;
  advance();
  c.temp = reading;
  c.live = true;
  syncControls();
  refresh();
});
