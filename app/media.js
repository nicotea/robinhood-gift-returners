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
export function disposeMedia() {
  observer.disconnect();
  visible.forEach((node) => {
    if (node.tagName === "VIDEO") node.pause();
  });
  visible.clear();
  players.forEach((player) => player.destroy());
  players.clear();
}

export function makeMedia(post) {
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
