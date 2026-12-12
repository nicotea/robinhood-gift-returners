// Brains. temp() resolves the demo override; fetchWeather() returns live °C or null.
export const temp = (c) => c.override ?? c.temp;
export const weather = (c) =>
  c.override !== null
    ? "Demo override"
    : c.live
      ? "Live weather"
      : "City estimate";
export const formatTemp = (t) =>
  (t > 0 ? "+" : "") + Number(t.toFixed(1)) + "°C";

export async function fetchWeather(c) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    const params = new URLSearchParams({
      latitude: c.lat,
      longitude: c.lon,
      current: "temperature_2m",
    });
    const response = await fetch(
      "https://api.open-meteo.com/v1/forecast?" + params,
      { signal: controller.signal },
    );
    if (!response.ok) return null;
    const data = await response.json();
    const reading = data.current?.temperature_2m;
    return Number.isFinite(reading) ? reading : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
