// Coco Corniche, the Geneva snowwoman from demo/data/creators.json, drawn at phone-screen size (448 x 928).
// cocoSVG(prefix, opts) returns an SVG string. Every animatable part gets an id starting with the prefix:
//   <p>-coco (whole body, melt squash), <p>-head, <p>-eyes, <p>-mouth, <p>-carrot, <p>-puddle, <p>-drip1/2
(function () {
  const COAL = "#293e44", SCARF = "#a73f49", BERET = "#ae4452", CARROT = "#e9853f";
  window.cocoSVG = function (p, o) {
    o = o || {};
    const scene = o.scene !== false;
    const carrotOnBeret = !!o.carrotOnBeret;
    const bg = scene
      ? `<rect width="448" height="928" fill="#b8d8d3"/>
         <circle cx="350" cy="170" r="46" fill="#fff1cf" opacity=".85"/>
         <path d="M0 420 L70 330 L120 380 L200 270 L280 370 L330 320 L448 410 V470 H0Z" fill="#699a91"/>
         <path d="M150 312 L200 270 L236 318 L214 306 L200 316 L186 304Z M300 345 L330 320 L362 352 L340 342 L330 350Z" fill="#eff6f2"/>
         <rect y="440" width="448" height="70" fill="#8fbfc2"/>
         <path d="M372 470 C368 380 366 300 374 230 C380 300 382 390 378 470Z" fill="#f4f9f8" opacity=".9"/>
         <path d="M0 520 Q120 480 230 505 T448 500 V928 H0Z" fill="#e6eee8"/>
         <path d="M0 640 Q140 600 260 630 T448 620 V928 H0Z" fill="#f4f7ee"/>`
      : "";
    const carrot = carrotOnBeret
      ? `<g id="${p}-carrot"><path d="M40 238 L120 196 L52 252Z" fill="${CARROT}"/><path d="M118 196 l14 -10 m-12 14 l16 -2" stroke="#4f7a3a" stroke-width="5" stroke-linecap="round"/></g>`
      : `<path id="${p}-carrot" d="M2 372 L92 392 L0 398Z" fill="${CARROT}"/>`;
    return `<svg viewBox="0 0 448 928" width="448" height="928" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="${p}-snow" cx="35%" cy="25%" r="80%"><stop stop-color="#fffefa"/><stop offset=".55" stop-color="#eff5ef"/><stop offset="1" stop-color="#b6cfd0"/></radialGradient></defs>
      ${bg}
      <ellipse id="${p}-puddle" cx="224" cy="838" rx="150" ry="22" fill="#8dbdc1" opacity=".7"/>
      <g id="${p}-coco">
        <g transform="translate(224 0)">
          <g stroke="#725844" stroke-width="9" fill="none" stroke-linecap="round">
            <path d="M-100 560 L-190 480 L-205 440 M-170 500 L-215 492"/>
            <path d="M100 560 L185 470 L190 430 M165 490 L205 470"/>
          </g>
          <g fill="url(#${p}-snow)" stroke="#9ab7b7" stroke-width="3">
            <path d="M-92 610 Q-112 735 -170 830 Q0 868 170 830 Q112 735 92 610Z"/>
            <ellipse cx="0" cy="565" rx="108" ry="88"/>
          </g>
          <g fill="${COAL}"><circle cx="-30" cy="540" r="8"/><circle cx="0" cy="552" r="8"/><circle cx="30" cy="540" r="8"/></g>
          <g id="${p}-head">
            <circle cx="0" cy="360" r="112" fill="url(#${p}-snow)" stroke="#9ab7b7" stroke-width="3"/>
            <g fill="#785740" stroke="#ad875f" stroke-width="3"><ellipse cx="-114" cy="392" rx="12" ry="22"/><ellipse cx="112" cy="386" rx="12" ry="22"/></g>
            <g fill="#f2b6b0" opacity=".55"><circle cx="-62" cy="392" r="18"/><circle cx="56" cy="388" r="18"/></g>
            <g id="${p}-eyes">
              <circle cx="-40" cy="342" r="12" fill="${COAL}"/><circle cx="32" cy="338" r="12" fill="${COAL}"/>
              <circle cx="-36" cy="338" r="3.5" fill="#fff"/><circle cx="36" cy="334" r="3.5" fill="#fff"/>
              <path d="M-54 330 l-12 -10 M-46 326 l-6 -14 M-36 325 l0 -15 M20 324 l-2 -15 M30 322 l4 -14 M42 326 l12 -10" stroke="${COAL}" stroke-width="4" stroke-linecap="round"/>
            </g>
            <ellipse id="${p}-mouth" cx="-4" cy="428" rx="24" ry="4" fill="#6e2430" stroke="#a9474d" stroke-width="6"/>
            ${carrotOnBeret ? "" : carrot}
            <g transform="translate(-4 300) scale(3.7)">
              <path d="M-31-17q-6-16 17-23t44 8q1 10-14 13z" fill="${BERET}"/><path d="m-4-40 5-7" stroke="#78323c" stroke-width="4"/>
            </g>
            ${carrotOnBeret ? carrot : ""}
          </g>
          <path d="M-100 450 Q0 490 100 448 L112 478 Q0 530 -112 482Z" fill="${SCARF}"/>
          <path d="M44 476 L90 466 L118 590 L76 606Z" fill="${SCARF}"/>
        </g>
      </g>
      <g fill="#9ac9d0"><ellipse id="${p}-drip1" cx="92" cy="760" rx="6" ry="13"/><ellipse id="${p}-drip2" cx="356" cy="790" rx="5" ry="11"/></g>
    </svg>`;
  };
})();
