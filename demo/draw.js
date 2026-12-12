// Art. portrait(creator) returns the SVG scene for its current mass and look.
const hats = {
  beret:
    '<path d="M-31-17q-6-16 17-23t44 8q1 10-14 13z" fill="#ae4452"/><path d="m-4-40 5-7" stroke="#78323c" stroke-width="4"/>',
  "top hat":
    '<path d="m-22-17-4-35 39-4 7 35z" fill="#263c48"/><path d="m-24-29 42-5 2 9-43 5z" fill="#ac7852"/><path d="m-34-17 64-7" stroke="#263c48" stroke-width="8" stroke-linecap="round"/>',
  earmuffs:
    '<path d="M-27-4q-8-55 49-29 11 6 10 28" fill="none" stroke="#604c74" stroke-width="6"/><g fill="#897a99"><ellipse cx="-29" cy="-1" rx="11" ry="14"/><ellipse cx="30" cy="-3" rx="9" ry="13"/></g>',
  tiara:
    '<path d="m-25-20-4-22 15 10 8-17 10 17 17-12-4 24z" fill="#e0b454" stroke="#916e39" stroke-width="2"/>',
  bow: '<path d="M9-25q-29-32-32-11t31 15q30 12 26-7t-25 3" fill="#bf6658"/><circle cx="7" cy="-24" r="6" fill="#e59577"/>',
  beanie:
    '<path d="M-31-13q0-49 45-31 13 7 15 23z" fill="#398080"/><path d="m-32-17 61-6 1 9-61 5z" fill="#205d63"/>',
  "bobble hat":
    '<circle cx="-7" cy="-44" r="9" fill="#eaa45e"/><path d="M-30-15q0-46 39-27 16 5 20 25z" fill="#b85b4d"/><path d="m-31-18 60-5 1 10-61 4z" fill="#e8a46a"/>',
};
export function portrait(c) {
  const melt = 1 - c.mass / 100,
    f = c.kind === "snowwoman",
    coal = "#293e44",
    snow = "url(#snow-" + c.id + ")";
  const buttons = Array.from({ length: c.buttons }, (_, i) =>
    f
      ? '<circle cx="' +
        (-16 + (i * 32) / (c.buttons - 1)) +
        '" cy="' +
        (127 + 5 * Math.sin((i * Math.PI) / (c.buttons - 1))) +
        '" r="2.8"/>'
      : '<circle cx="2" cy="' + (129 + i * 10) + '" r="3.3"/>',
  ).join("");
  const background =
    c.id === "dubai"
      ? '<path d="M0 130q47-35 91-8t86-6 103 3 80-15v83H0z"/>'
      : c.id === "sydney"
        ? '<path d="M0 121q70 13 120-1t120 2 120-7v65H0z"/><path d="m20 125 19-20 4 20 25-30-4 31 19-13-4 15z" fill="#fff3d9"/>'
        : '<path d="m0 126 62-52 35 32 65-63 66 67 48-39 84 57v52H0z"/><path d="m37 95 25-21 20 19-13-5-8 4-6-6zm91-20 34-32 39 39-25-12-8 4-9-12-13 14-5-6z" fill="#eff6f2"/>';
  const p = c.mass <= 0;
  return (
    '<svg viewBox="0 0 360 216" role="img" aria-label="' +
    c.name +
    " in " +
    c.city +
    (p ? ", melted into a puddle" : "") +
    '"><defs><radialGradient id="snow-' +
    c.id +
    '" cx="35%" cy="25%" r="80%"><stop stop-color="#fffefa"/><stop offset=".55" stop-color="#eff5ef"/><stop offset="1" stop-color="#b6cfd0"/></radialGradient></defs><rect width="360" height="216" fill="' +
    c.sky +
    '"/><circle cx="274" cy="51" r="21" fill="#fff1cf" opacity=".85"/><g fill="' +
    c.ridge +
    '">' +
    background +
    '</g><path d="M0 146q80-27 168-6t192-7v83H0z" fill="#e6eee8"/><path d="M0 181q96-31 194-5t166-13v53H0z" fill="#f4f7ee"/><g fill="white" opacity=".8">' +
    Array.from(
      { length: 25 },
      (_, i) =>
        '<circle cx="' +
        ((i * 47) % 357) +
        '" cy="' +
        ((i * 31) % 132) +
        '" r="' +
        (1 + (i % 3) * 0.35) +
        '"/>',
    ).join("") +
    '</g><ellipse cx="182" cy="192" rx="' +
    (36 + melt * 45) +
    '" ry="' +
    (5 + melt * 6) +
    '" fill="#8dbdc1" opacity=".65"/>' +
    (p
      ? '<path d="m149 188 32 5 21-6 18 7" fill="none" stroke="' +
        c.scarf +
        '" stroke-width="6"/><path d="m175 188 24-9-17 13z" fill="#e48a42"/>'
      : '<g transform="translate(180 192) scale(' +
        (1 + melt * 0.13) +
        " " +
        (1 - melt * 0.87) +
        ') translate(0 -192)"><g stroke="#725844" stroke-width="4" fill="none" stroke-linecap="round"><path d="m-30 138-31-26-7-15m9 18-14-3m103 27 26-24 8-18m-11 22 17-7"/></g><g fill="' +
        snow +
        '" stroke="#9ab7b7" stroke-width="1.3">' +
        (f
          ? '<path d="M-31 143q-8 29-23 41 5 16 55 14 40 0 51-13-17-22-24-42z"/>'
          : '<ellipse cx="0" cy="171" rx="47" ry="27"/>') +
        '<ellipse cx="0" cy="134" rx="35" ry="29"/><circle cx="-2" cy="87" r="30"/></g><g fill="' +
        coal +
        '">' +
        buttons +
        '<circle cx="-12" cy="85" r="3"/><circle cx="8" cy="84" r="3"/></g><path d="m-2 88 24 4-25 3z" fill="#e9853f"/>' +
        (f
          ? '<path d="m-14 84-4-4m7 3-1-5m17 5 2-5m2 6 4-4" stroke="#253d43" stroke-width="1.8"/><g fill="#a9474d"><circle cx="-8" cy="99" r="1.9"/><circle cx="-2" cy="101" r="2"/><circle cx="4" cy="100" r="1.8"/></g><g fill="#785740" stroke="#ad875f"><ellipse cx="-28" cy="99" rx="4" ry="7"/><ellipse cx="25" cy="98" rx="4" ry="7"/></g>'
          : '<path d="m4 101 23-1" stroke="#674c3e" stroke-width="3"/><path d="m24 93 11-1-2 10-7 1z" fill="#79563e"/>') +
        '<g transform="translate(-2 87)">' +
        hats[c.hat] +
        '</g><path d="M-27 108q23 10 50-1l5 9q-29 14-57 1z" fill="' +
        c.scarf +
        '"/><path d="m13 116 12-3 9 28-12 7z" fill="' +
        c.scarf +
        '"/></g>' +
        (melt > 0.2
          ? '<g fill="#9ac9d0"><ellipse cx="144" cy="' +
            (158 + melt * 26) +
            '" rx="2" ry="5"/><ellipse cx="220" cy="180" rx="2" ry="4"/></g>'
          : "")) +
    "</svg>"
  );
}
