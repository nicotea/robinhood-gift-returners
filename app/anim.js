// Effects. startSnow animates the feed hero. flash replays a CSS effect; snowball animates a successful tip.
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

export function flash(node, name) {
  node.classList.remove(name);
  void node.offsetWidth;
  node.classList.add(name);
}

export function startSnow() {
  const canvas = document.getElementById("snow"),
    ctx = canvas.getContext("2d");
  if (!ctx) return;
  const flakes = Array.from({ length: 55 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1 + Math.random() * 2,
  }));
  let raf;
  function draw(now) {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (w && h) {
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,.85)";
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(
          (f.x * w + Math.sin(now / 3500 + f.y * 11) * 12 + w) % w,
          (f.y * h + now * 0.012 * f.r) % h,
          f.r,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
    }
    raf = requestAnimationFrame(draw);
  }
  function restart() {
    cancelAnimationFrame(raf);
    if (
      !reducedMotion.matches &&
      !document.hidden &&
      !document.getElementById("hero").hidden
    )
      raf = requestAnimationFrame(draw);
  }
  new MutationObserver(restart).observe(document.getElementById("hero"), {
    attributes: true,
    attributeFilter: ["hidden"],
  });
  reducedMotion.addEventListener("change", restart);
  document.addEventListener("visibilitychange", restart);
  restart();
}

export function snowball(scene, gained) {
  const ball = document.createElement("span");
  ball.className = "snowtip";
  ball.textContent = "❄";
  const pop = document.createElement("b");
  pop.className = "mass-pop";
  pop.textContent = "+" + Number(gained.toFixed(1)) + "% mass";
  scene.append(ball, pop);
  setTimeout(() => {
    ball.remove();
    pop.remove();
  }, 1000);
}
