// Brains. startCreator initializes session state. advanceMelt mutates mass and survival time in seconds.
import { temp } from "./weather.js";
export function startCreator(c) {
  return { ...c, mass: 86, age: 0, override: null, live: false };
}
export const mood = (c) =>
  c.mass === 0
    ? "memorial"
    : temp(c) < -1
      ? "flirty"
      : temp(c) <= 1
        ? "desperate"
        : "melting";

export function advanceMelt(c, elapsed) {
  if (!c.mass) return;
  const loss = Math.max(0, temp(c)) * 0.055;
  c.age += loss ? Math.min(elapsed, c.mass / loss) : elapsed;
  c.mass = Math.max(0, c.mass - loss * elapsed);
}
