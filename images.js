"use strict";
// Une illustration originale par jeu, dessinée en SVG (cadre 160 × 120). Aucune image à télécharger.
const IMG = (() => {
  const N = "#101842", C = "#f4f1e8", R = "#c9432b", O = "#f0b43c", B = "#3d4fa8", V = "#2f8f7a";
  const P1 = "#6b3f26", P2 = "#8d5534", P3 = "#4e2c1b", H = "#1b0f0a";
  const cer = (x, y, r, f, p = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${p}/>`;
  const rec = (x, y, w, h, f, r = 0, p = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${p}/>`;
  const tr = (d, c, w = 3, p = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${p}/>`;
  const pl = (d, f, p = "") => `<path d="${d}" fill="${f}" ${p}/>`;
  const txt = (x, y, t, s, f, p = "") => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" font-weight="900" font-family="system-ui,sans-serif" ${p}>${t}</text>`;
  const g = (t, s) => `<g transform="${t}">${s}</g>`;
  // Visage : yeux (dx = direction du regard), bouche "s" sourire, "o" ouverte, "-" fermée
  const tete = (x, y, r, peau, {dx = 0, b = "s", nattes = false} = {}) =>
    (nattes ? cer(x - r * .95, y - r * .1, r * .42, H) + cer(x + r * .95, y - r * .1, r * .42, H) : "") +
    cer(x, y - r * .18, r * 1.06, H) + cer(x, y + r * .1, r * .94, peau) +
    cer(x - r * .36 + dx, y, r * .13, C) + cer(x + r * .36 + dx, y, r * .13, C) +
    (b === "s" ? tr(`M${x - r * .35 + dx} ${y + r * .42}q${r * .35} ${r * .4} ${r * .7} 0`, C, r * .15) : b === "o" ? `<ellipse cx="${x + dx}" cy="${y + r * .53}" rx="${r * .22}" ry="${r * .27}" fill="${H}"/>` : tr(`M${x - r * .25 + dx} ${y + r * .5}h${r * .5}`, C, r * .15));
  const buste = (x, y, r, peau, habit, o) => pl(`M${x - r * 1.6} 122V${y + r * 2.5}q0-${r * 1.3} ${r * 1.6}-${r * 1.3}t${r * 1.6} ${r * 1.3}V122z`, habit) + rec(x - r * .3, y + r * .7, r * .6, r * .7, peau, r * .2) + tete(x, y, r, peau, o);
  const noteM = (x, y, c, s = 1) => g(`translate(${x} ${y}) scale(${s})`, cer(0, 12, 4, c) + cer(12, 9, 4, c) + tr("M3 12V-3L15 -6V9", c, 2.6));
  const bulle = (x, y, w, h, f, q = 1) => rec(x, y, w, h, f, 7) + pl(q > 0 ? `M${x + 10} ${y + h - 1}l-3 10 13-10z` : `M${x + w - 10} ${y + h - 1}l3 10-13-10z`, f);
  const coeur = (x, y, s, f) => pl("M0 6C-3 -4 -16 -3 -14 7C-13 14 -4 18 0 23C4 18 13 14 14 7C16 -3 3 -4 0 6z", f, `transform="translate(${x} ${y}) scale(${s})"`);
  const livre = (x, y, s, gauche, droite) => g(`translate(${x} ${y}) scale(${s})`, pl("M-52 4Q-26 -8 0 4Q26 -8 52 4V58Q26 46 0 58Q-26 46 -52 58z", R) + pl("M-47 0Q-24 -11 0 0V51Q-24 40 -47 51z", C) + pl("M47 0Q24 -11 0 0V51Q24 40 47 51z", "#e4dfd0") + gauche + droite);
  const lignes = (x, y, w, n, c = "#a9a594") => Array.from({length:n}, (_, i) => tr(`M${x} ${y + i * 9}h${w}`, c, 2.6)).join("");
  const chaise = (x, y, c, s = 1) => g(`translate(${x} ${y}) scale(${s})`, tr("M-11 -30V26M-11 4H12M12 4V26", c, 5) + rec(-14, -32, 7, 22, c, 3) + rec(-13, -1, 28, 7, c, 3));
  const sol = c => rec(0, 100, 160, 20, c);

  return {
    pharisien: () => sol(B) +
      buste(30, 48, 14, P2, V, {dx:3}) + buste(130, 48, 14, P1, O, {dx:-3, nattes:true}) + buste(80, 42, 17, P3, R, {dx:-4, b:"-"}) +
      g("rotate(-6 30 92)", rec(17, 76, 26, 34, C, 4) + tr("M23 89h14M23 97h9", N, 3)) + g("rotate(6 130 92)", rec(117, 76, 26, 34, C, 4) + tr("M123 89h14M123 97h9", N, 3)) +
      rec(65, 74, 30, 39, N, 4, `stroke="${C}" stroke-width="3"`) + txt(80, 102, "?", 26, O),
    manches: () => [0, 1, 2].map(i => rec(8 + i * 50, 22, 44, 76, [C, O, C][i], 7)).join("") +
      bulle(14, 36, 32, 28, B) + tr("M20 45h20M20 54h14", C, 3) + txt(30, 91, "1", 17, N) +
      bulle(64, 36, 32, 28, N) + tr("M73 50h14", C, 4) + txt(80, 91, "2", 17, N) +
      cer(130, 41, 6, P1) + tr("M130 50v11M130 52l-13-8M130 52l13-8M130 61l-7 12M130 61l7 12", R, 4.5) + txt(130, 91, "3", 17, N),
    blindtest: () => sol(B) + buste(52, 56, 21, P1, O, {b:"o", nattes:true}) +
      tr("M82 66q8-7 16 0t16 0", C, 3.5) + noteM(100, 28, O, 1.5) + noteM(130, 50, C, 1.1) + noteM(88, 20, R, .9) + noteM(132, 16, R, .8),
    quiz: () => rec(16, 12, 128, 40, C, 8) + txt(80, 43, "?", 32, R) +
      [[16, 60, B], [84, 60, O], [16, 88, B], [84, 88, B]].map(([x, y, c]) => rec(x, y, 60, 22, c, 7)).join("") +
      [[28, 71], [28, 99], [96, 99]].map(([x, y]) => tr(`M${x} ${y}h28`, C, 3.5)).join("") + tr("M104 71l7 7 13-14", N, 4.5),
    versets: () => livre(80, 32, 1.35, lignes(-39, 9, 30, 4), tr("M9 9h30M9 27h12M9 36h26", "#a9a594", 2.6) + rec(8, 13.5, 31, 9, O, 2.5)) + tr("M133 14L118 42", C, 6) + pl("M119 38l-5 13 11-8z", O),
    ange: () => sol(B) +
      pl("M50 74C22 44 8 58 14 78C18 92 36 92 50 86z", C) + pl("M50 74C78 44 92 58 86 78C82 92 64 92 50 86z", C) +
      buste(50, 54, 15, P2, V, {dx:3}) + `<ellipse cx="50" cy="28" rx="16" ry="5" fill="none" stroke="${O}" stroke-width="4"/>` +
      buste(126, 62, 13, P3, R, {dx:3, nattes:true}) + rec(84, 76, 22, 20, O, 3) + tr("M95 76v20M84 85h22", R, 3.5) + tr("M95 75c-9-11-13 0 0 0c13 0 9-11 0 0", R, 3),
    quisuisje: () => sol(B) + buste(80, 62, 25, P1, V, {b:"o"}) + rec(49, 24, 62, 30, N, 6, `stroke="${C}" stroke-width="4"`) + txt(80, 48, "???", 23, O) +
      tr("M46 104L45 44M114 104L115 44", V, 9) + cer(47, 42, 7, P1) + cer(113, 42, 7, P1),
    dessin: () => tr("M52 96L40 116M108 96L120 116", O, 5) + rec(28, 12, 104, 86, C, 5) +
      tr("M46 64h60q-6 20-18 20H64q-12 0-18-20zM60 64V48h30v16M56 48l19-13 19 13", B, 3.6) + tr("M36 90q8-6 16 0t16 0 16 0 16 0 16 0", V, 3.4) + g("rotate(38 122 58)", rec(117, 28, 11, 38, R, 3) + pl("M117 66h11l-5.500 11z", N)),
    verites: () => bulle(10, 16, 58, 32, V) + tr("M29 32l7 7 14-14", C, 5) + bulle(92, 16, 58, 32, V, -1) + tr("M111 32l7 7 14-14", C, 5) +
      buste(80, 74, 15, P2, O, {dx:3}) + bulle(104, 66, 46, 30, R) + tr("M120 74l14 14M134 74l-14 14", C, 5),
    chaise: () => sol(B) + chaise(34, 76, O) + g("translate(160 0) scale(-1 1)", chaise(34, 76, O)) +
      tr("M80 58L80 78M80 62L62 50M80 62L98 50M80 78L66 92M80 78L95 91", R, 7) + tete(80, 42, 12, P1, {b:"o"}) + noteM(26, 12, C, 1) + noteM(118, 14, C, 1),
    nioui: () => sol(B) + buste(80, 62, 21, P3, O, {b:"-"}) +
      [[8, 1, "OUI|YES"], [102, -1, "NON|NO"]].map(([x, q, t]) => bulle(x, 14, 50, 28, C, -q) + txt(x + 25, 34, L(t), 17, N) + tr(`M${x + 5} 39L${x + 45} 17`, R, 5)).join(""),
    coeur: () => sol(B) + buste(38, 58, 17, P1, V, {dx:4}) + buste(122, 58, 17, P2, O, {dx:-4, nattes:true}) + coeur(80, 34, 1.5, R),
    mime: () => sol(B) + tr("M80 58V84M80 62L50 44M80 62L110 44M80 84L64 108M80 84L98 108", C, 8) + tete(80, 42, 14, P2, {b:"-"}) +
      cer(48, 42, 6, P2) + cer(112, 42, 6, P2) + tr("M32 34q-6 8 0 18M22 28q-10 14 0 30M128 34q6 8 0 18M138 28q10 14 0 30", O, 3.5),
    connais: () => sol(B) + buste(36, 46, 15, P3, R, {dx:4, nattes:true}) + buste(124, 46, 15, P1, V, {dx:-4}) +
      g("rotate(-5 46 90)", rec(28, 74, 38, 32, C, 3) + coeur(47, 80, .85, R)) + g("rotate(5 114 90)", rec(94, 74, 38, 32, C, 3) + coeur(113, 80, .85, R)) + tr("M73 48h14M73 57h14", O, 5),
    chasse: () => pl("M14 24l44-10 44 10 44-10v82l-44 10-44-10-44 10z", C) + pl("M58 14l44 10v82l-44-10z", "#e4dfd0") +
      tr("M30 86q8-28 30-24t28-10q8-14 22-10", N, 4, 'stroke-dasharray="1 9"') + tr("M116 36l16 16M132 36l-16 16", R, 6) + cer(30, 88, 6, V) + tr("M36 40l7-12 7 12zM82 88l8-13 8 13z", V, 3.5),
    temoignages: () => [[24, 18], [52, 10], [108, 12], [138, 22], [80, 20]].map(([x, y]) => cer(x, y, 1.8, C)).join("") + sol(B) +
      buste(26, 64, 13, P1, V, {dx:3}) + buste(134, 64, 13, P2, R, {dx:-3, nattes:true}) + tr("M62 106L98 94M62 94L98 106", P2, 7) +
      pl("M80 36C86 54 102 62 99 80C97 94 88 98 80 98C72 98 62 94 61 80C60 66 74 60 80 36z", R) + pl("M80 60C84 70 92 75 90 85C88 93 84 96 80 96C75 96 70 92 70 85C70 76 78 72 80 60z", O),
    quideux: () => sol(B) + buste(34, 48, 17, P2, O, {dx:4}) + buste(126, 48, 17, P1, R, {dx:-4, nattes:true}) +
      tr("M46 92L68 78", O, 10) + cer(69, 77, 6, P2) + tr("M69 77l10-5", P2, 5) + tr("M114 92L92 90", R, 10) + cer(91, 89, 6, P1) + tr("M91 89H79", P1, 5) + txt(80, 40, "?", 30, C),
    relais: () => sol(V) + tr("M134 100V16", C, 4) + [0, 1, 2, 3, 4, 5].map(i => rec(98 + (i % 3) * 12, 16 + Math.floor(i / 3) * 12, 12, 12, i % 2 ? N : C)).join("") +
      tr("M52 52L46 76M50 58L72 62M50 58L32 68M46 76L64 88L58 106M46 76L32 92L16 90", R, 7.5) + tete(56, 36, 12, P1, {dx:2, b:"-"}) + tr("M72 62H88", "#c9cbd8", 3.5) + `<ellipse cx="94" cy="63" rx="8" ry="4" fill="#c9cbd8"/><ellipse cx="94" cy="55" rx="6" ry="8" fill="${C}"/>`,
    karaoke: () => pl("M30 0L4 120H72z", O, 'opacity=".22"') + pl("M130 0L88 120H156z", O, 'opacity=".22"') + sol(B) +
      buste(80, 50, 18, P3, R, {b:"o", nattes:true}) + tr("M60 106L70 76", R, 9) + tr("M70 82L75 71", "#c9cbd8", 6) + cer(76, 67, 6, N, `stroke="${C}" stroke-width="2.5"`) + noteM(24, 34, C, 1.2) + noteM(122, 30, C, 1.2),
    pate: () => rec(0, 90, 160, 30, B) + pl("M22 72Q48 38 84 62L100 48Q98 66 102 84L84 74Q52 98 22 72z", O) + cer(42, 68, 3.5, N) + tr("M58 60q6 10 0 20M70 60q5 9 0 16", R, 3) +
      rec(112, 58, 34, 38, V, 4) + rec(109, 52, 40, 10, C, 4) + cer(94, 98, 8, R) + cer(74, 103, 6, V) + pl("M124 72h10v10h-10z", C)
  };
})();
const image = id => IMG[id] ? `<svg class="image" viewBox="0 0 160 120" aria-hidden="true" focusable="false">${IMG[id]()}</svg>` : "";
