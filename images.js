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
    coeur: () => sol(B) + buste(44, 62, 18, P1, V, {b:"-", dx:2}) + buste(112, 56, 18, P2, O, {dx:-4, nattes:true}) + tr("M96 92Q80 84 66 88", O, 10) + cer(64, 88, 6.500, P2) + bulle(26, 10, 46, 26, C) + tr("M38 23h2M48 23h2M58 23h2", N, 5),
    nousdeux: () => sol(B) + buste(38, 58, 17, P1, V, {dx:4}) + buste(122, 58, 17, P2, O, {dx:-4, nattes:true}) + coeur(80, 34, 1.5, R),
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
      rec(112, 58, 34, 38, V, 4) + rec(109, 52, 40, 10, C, 4) + cer(94, 98, 8, R) + cer(74, 103, 6, V) + pl("M124 72h10v10h-10z", C),
    interdits: () => rec(38, 8, 84, 104, C, 8) + rec(48, 18, 64, 20, B, 5) + tr("M60 28h40", C, 4) + [50, 66, 82, 98].map(y => tr(`M66 ${y}h40`, "#a9a594", 4) + tr(`M50 ${y - 4}l8 8M58 ${y - 4}l-8 8`, R, 3.5)).join("") + g("rotate(14 128 30)", cer(130, 32, 17, R) + rec(119, 28, 22, 8, C, 2)),
    emojis: () => cer(42, 60, 27, O) + cer(33, 53, 3.5, N) + cer(51, 53, 3.5, N) + tr("M29 66q13 14 26 0", N, 4) + tr("M78 60h10M83 55v10", C, 4) + pl("M96 76h52q-5 18-16 18h-20q-11 0-16-18z", R) + rec(108, 58, 28, 18, C, 2) + pl("M104 58l18-14 18 14z", V) + tr("M92 98q7-6 14 0t14 0 14 0 14 0", B, 4),
    patate: () => sol(B) + pl("M50 58C48 40 66 32 82 34C102 34 114 46 111 62C109 78 94 84 78 82C62 82 52 74 50 58z", "#b9773f") + cer(68, 52, 2.5, P3) + cer(92, 66, 2.5, P3) + cer(84, 48, 2, P3) + cer(74, 70, 2, P3) + tr("M40 112Q42 90 58 86M120 112Q118 90 102 86", P1, 13) + tr("M58 86L68 80M102 86L92 80", P1, 9) + tr("M62 26q-6-7 0-14M81 24q-6-7 0-14M100 26q-6-7 0-14", O, 4) + tr("M34 44l-10-5M32 60H20M126 44l10-5M128 60h12", R, 4),
    quiadit: () => sol(B) + cer(44, 58, 19, "#8fa0e6") + pl("M14 122V100Q14 80 44 80T74 100V122z", "#8fa0e6") + txt(44, 69, "?", 28, N) + bulle(72, 12, 78, 46, C) + tr("M84 27h54M84 39h36", R, 5),
    bingo: () => rec(28, 8, 104, 104, C, 7) + [0, 1, 2].map(i => [0, 1, 2].map(k => rec(35 + k * 31, 15 + i * 31, 28, 28, i === k ? O : "#dcd6c4", 4) + (i === k ? tete(49 + k * 31, 30 + i * 31, 8, [P1, P2, P3][i], {nattes:i === 1}) : tr(`M${41 + k * 31} ${25 + i * 31}h16M${41 + k * 31} ${33 + i * 31}h10`, "#a9a594", 2.5))).join("")).join(""),
    preferes: () => pl("M0 0H86L74 120H0z", V) + buste(80, 58, 18, P1, C, {b:"-"}) + tr("M38 40H18M26 32l-8 8 8 8", C, 5) + tr("M122 40h20M134 32l8 8-8 8", O, 5) + txt(80, 26, "?", 24, O),
    minute: () => cer(80, 62, 44, C) + cer(80, 62, 36, N) + pl("M80 62V26A36 36 0 1 1 44 62z", R) + rec(73, 6, 14, 10, O, 3) + tr("M114 26l7-7", O, 6) + txt(80, 74, "60", 32, C),
    vraifaux: () => sol(B) + tr("M42 70V92M42 72L24 44M42 72L60 44M42 92l-9 20M42 92l9 20", V, 8) + tete(42, 52, 13, P1) + tr("M118 70V92M118 92l-9 20M118 92l9 20", R, 8) + tr("M100 68L134 84M136 68L102 84", R, 7) + tete(118, 52, 13, P2, {b:"-", nattes:true}) + tr("M34 20l6 6 11-12", C, 5) + tr("M112 12l12 12M124 12l-12 12", C, 5),
    culture: () => rec(20, 18, 40, 66, "#1f7a4d") + rec(60, 18, 40, 66, R) + rec(100, 18, 40, 66, O) + pl("M80 36l4.700 10.500 11.300 1-8.600 7.500 2.600 11.200-10-6-10 6 2.600-11.200-8.600-7.500 11.300-1z", O) + tr("M20 10V114", C, 5) + txt(120, 66, "?", 38, N),
    impro: () => rec(0, 98, 160, 22, P2) + pl("M0 0H160V14Q140 26 120 14T80 14 40 14 0 14z", R) + pl("M0 0H26Q26 60 8 98H0zM160 0H134Q134 60 152 98H160z", R) + g("rotate(-10 60 58)", pl("M40 38Q60 46 80 38V60Q78 82 60 84Q42 82 40 60z", O) + cer(52, 56, 3.5, N) + cer(68, 56, 3.5, N) + tr("M50 67q10 10 20 0", N, 4)) + g("rotate(12 104 66)", pl("M86 46Q104 54 122 46V68Q120 88 104 90Q88 88 86 68z", C) + cer(97, 63, 3.5, N) + cer(112, 63, 3.5, N) + tr("M95 79q9-9 18 0", N, 4)),
    proche: () => cer(80, 58, 46, C) + cer(80, 58, 34, R) + cer(80, 58, 22, C) + cer(80, 58, 10, R) + tr("M92 50L138 18", O, 5) + pl("M130 14l16-6-4 16z", O) + rec(12, 84, 40, 26, B, 5) + txt(32, 104, "153", 17, C),
    actionverite: () => sol(B) + buste(80, 58, 18, P2, V, {b:"o"}) + rec(12, 16, 38, 52, C, 6) + txt(31, 52, "?", 32, B) + rec(110, 16, 38, 52, R, 6) + pl("M133 24l-14 20h9l-4 18 15-22h-9z", O),
    oreille: () => sol(B) + buste(42, 56, 18, P1, O, {dx:5, b:"o"}) + buste(118, 56, 18, P3, R, {dx:-3, nattes:true}) + tr("M72 58h3M80 54q5 5 0 10M88 50q9 9 0 18", C, 3.5) + tr("M56 88Q72 82 66 66", O, 8) + cer(66, 66, 5.500, P1),
    statues: () => rec(26, 96, 108, 24, "#c9cbd8", 4) + tr("M80 60V80M80 62L58 72M58 72L46 54M80 62L102 48M102 48L112 30M80 80L100 88M80 80V96", "#e4e5ee", 9) + cer(80, 42, 13, "#e4e5ee") + cer(76, 41, 2, N) + cer(85, 41, 2, N) + tr("M77 48h7", N, 2.5) + noteM(18, 30, O, 1.2) + noteM(130, 56, O, 1) + tr("M14 56L40 24M126 82L150 52", R, 5),
    bac: () => rec(22, 10, 80, 102, C, 5) + rec(30, 18, 26, 26, R, 4) + txt(43, 38, "M", 20, C) + lignes(32, 56, 60, 6, "#a9a594") + tr("M32 56h26M32 74h34", B, 4) + g("rotate(24 124 62)", rec(118, 22, 12, 62, O) + pl("M118 84h12l-6 16z", C) + rec(118, 16, 12, 9, R, 2)),
    ordre: () => [[22, 88, "3"], [58, 66, "1"], [94, 44, "2"]].map(([x, y, t], i) => rec(x, y - 28 + i * 0, 32, 120, [B, V, R][i], 4) + txt(x + 16, y - 4, String(i + 1), 24, C)).join("") + tr("M22 42Q50 12 88 10M78 4l11 6-9 9", O, 5) + tr("M134 100V20", C, 4) + pl("M134 12l22 9-22 9z", O),
    intrus: () => [[46, 38], [114, 38], [46, 86]].map(([x, y]) => cer(x, y, 19, B) + cer(x - 6, y - 3, 2.5, C) + cer(x + 6, y - 3, 2.5, C) + tr(`M${x - 7} ${y + 6}q7 6 14 0`, C, 3)).join("") + g("rotate(8 114 86)", rec(95, 67, 38, 38, O, 5) + cer(108, 83, 2.5, N) + cer(120, 83, 2.5, N) + tr("M107 94q7-6 14 0", N, 3)),
    histoire: () => livre(80, 62, 1, lignes(-39, 9, 30, 4), lignes(9, 9, 30, 4)) + tr("M80 54Q60 40 76 28T92 6", O, 4, 'stroke-dasharray="1 8"') + pl("M40 40l14-12 14 12zM44 40h20v12H44z", V) + cer(110, 34, 9, O) + pl("M22 26l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z", R),
    adeux: () => sol(V) + cer(126, 24, 11, O) + tr("M58 66V88M58 88l-9 20M58 88l10 20M58 70L44 84", R, 8) + tr("M102 66V88M102 88l-10 20M102 88l9 20M102 70l14 14", O, 8) + tr("M58 70L80 84", R, 7) + tr("M102 70L80 84", O, 7) + tete(58, 48, 13, P1, {dx:3}) + tete(102, 48, 13, P2, {dx:-3, nattes:true}) + coeur(80, 18, 1, R),
    binomes: () => sol(B) + buste(36, 54, 16, P3, V, {b:"-"}) + buste(124, 54, 16, P2, R, {b:"-", nattes:true}) + pl("M80 14C86 24 91 28 89 36C87 43 73 43 71 36C69 28 74 24 80 14z", O) + rec(72, 46, 16, 44, C, 3) + rec(62, 88, 36, 8, O, 3),
    defi: () => rec(26, 14, 80, 92, C, 8) + rec(26, 14, 80, 24, R, 8) + rec(26, 28, 80, 10, R) + tr("M44 8v14M88 8v14", N, 5) + txt(66, 86, "10", 42, N) + cer(120, 82, 22, V) + tr("M109 82l8 8 14-16", C, 6),
    serie: () => [0, 1, 2, 3].map(i => cer(24 + i * 30, 84 - i * 14, 13, V) + tr(`M${18 + i * 30} ${84 - i * 14}l5 5 8-10`, C, 4)).join("") + pl("M138 6l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z", O) + tr("M12 108H148", B, 5),
    apprendre: () => rec(18, 14, 124, 92, C, 8) + tr("M34 36h40M84 36h40M34 58h22M100 58h24M34 80h34", N, 5) + rec(64, 50, 28, 16, O, 4) + rec(76, 72, 48, 16, O, 4),
    puzzle: () => rec(14, 22, 62, 26, B, 6) + tr("M26 35h38", C, 4) + rec(84, 22, 62, 26, V, 6) + tr("M96 35h38", C, 4) + g("rotate(-6 60 78)", rec(22, 64, 72, 28, O, 6) + tr("M34 78h48", N, 4)) + tr("M112 96V66M102 76l10-11 10 11", C, 5),
    motcache: () => [0, 1, 2, 3, 4].map(i => rec(14 + i * 27, 72, 23, 32, C, 4) + (i === 0 || i === 3 ? txt(25.500 + i * 27, 96, "MOÏSE"[i], 20, N) : "")).join("") + [0, 1, 2].map(i => rec(48 + i * 26, 34, 10, 26, C, 2) + (i < 2 ? pl(`M${53 + i * 26} 12c5 8 6 10 5 14c-1 4-9 4-10 0c-1-4 1-8 5-14z`, O) : tr(`M${53 + i * 26} 30q-5-6 0-10`, "#8790b8", 2.5))).join(""),
    paires: () => [0, 1, 2].map(i => rec(14 + i * 46, 10, 40, 46, i === 1 ? C : B, 6) + rec(14 + i * 46, 64, 40, 46, i === 2 ? C : B, 6)).join("") + [[34, 33], [126, 33], [34, 87], [80, 87]].map(([x, y]) => cer(x, y, 10, "none", `stroke="${C}" stroke-width="3" stroke-dasharray="4 3"`)).join("") + coeur(80, 24, 1, R) + coeur(126, 78, 1, R),
    motsmeles: () => rec(28, 8, 104, 104, C, 6) + rec(34, 36, 92, 20, O, 10) + ["LUCAN", "DAVID", "EROSI", "NMARC"].map((m, y) => [...m].map((c, x) => txt(44 + x * 18, 28 + y * 24 - (y ? 1 : 0), c, 16, N)).join("")).join(""),
    moment: () => rec(0, 96, 160, 24, V) + cer(124, 28, 13, C) + cer(130, 24, 12, N) + [[20, 20], [50, 12], [78, 26], [96, 10]].map(([x, y]) => cer(x, y, 1.8, C)).join("") + tr("M62 100Q80 84 98 100", R, 12) + pl("M62 98V84Q62 66 80 66T98 84V98z", R) + tete(80, 52, 14, P1, {b:"s"}) + tr("M34 96V60M34 76l-10-8M34 70l10-8", P2, 5) + cer(34, 52, 16, V)
  };
})();
const image = (id, cadre) => IMG[id] ? `<svg class="image" viewBox="0 0 160 120" ${cadre ? 'preserveAspectRatio="xMidYMax slice"' : ""} aria-hidden="true" focusable="false">${IMG[id]()}</svg>` : "";
