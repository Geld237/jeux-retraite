"use strict";
const CLE = "jeux-retraite-v1", app = document.getElementById("app");
const CATS = {tous:"Tous|All", groupe:"Grand groupe|Big group", equipe:"Équipes|Teams", petit:"Petit groupe|Small group", couple:"Couple|Couples", glace:"Brise-glace|Icebreakers", bouger:"Bouger|Active", calme:"Calme|Quiet"};
const NIV = ["Facile|Easy", "Moyen|Medium", "Difficile|Hard", "Mélangé|Mixed"];
const THEMES = {tout:"Tout|Everything", bible:"Bible|Bible", eglise:"Vie d’église|Church life", pays:"Au pays|Cameroon"};
const ROLES = {D:"Disciple|Disciple", E:"Brebis égarée|Lost Sheep", P:"Pharisien|Pharisee"}, POINTS = {D:2, E:5, P:6};

const DEFAUT = {epreuve:"tout", lang:/^fr/i.test(navigator.language || "fr") ? 0 : 1, n:25, niv:{}, theme:{}, eq:{}, noms:{}, vus:{}, perso:[], scores:{}, nP:1, nE:0, son:"appli", ange:null, parties:{}, tournoi:[], aide:{}, prog:{d:"deux", k:{}, f:{}}, dernier:null, ori:"tous", solo:{appris:[]}};
let S = structuredClone(DEFAUT);
// Relit la sauvegarde ; une valeur abîmée reprend sa valeur par défaut.
try {
  const lu = JSON.parse(localStorage.getItem(CLE)) || {}, sorte = x => x === null ? "nul" : Array.isArray(x) ? "liste" : typeof x;
  for (const k in DEFAUT) if (k in lu && (DEFAUT[k] === null || sorte(lu[k]) === sorte(DEFAUT[k]))) S[k] = lu[k];
  if (!Array.isArray(S.solo.appris)) S.solo.appris = [];
  if (lu.G && lu.G.id) S.parties[lu.G.id] = lu.G;
  for (const id in S.parties) if (!S.parties[id] || !JEUX.some(j => j.id === id)) delete S.parties[id];
  for (const k of ["noms", "vus"]) for (const id in S[k]) if (!Array.isArray(S[k][id])) delete S[k][id];
} catch (e) {}
let msg = "", montre = false, choix = null, delai = 350;

// 0 = français, 1 = anglais, 2 = camfranglais (repli sur le français)
const base = () => S.lang === 1 ? 1 : 0;
const L = s => { const p = s.split("|"); return S.lang === 1 ? p[1] ?? p[0] : (S.lang === 2 && typeof CFG !== "undefined" && CFG[p[0].trim()] || p[0]).replace(/ ([?!:»])/g, "\u00a0$1"); };
// Texte avec des nombres : « Il faut au moins {n} joueurs. »
const LN = (t, o) => Object.entries(o).reduce((x, [k, v]) => x.replaceAll(`{${k}}`, v), L(t));
const dp = t => t + (S.lang === 1 ? ": " : "\u00a0: ");
const eqNom = i => S.tournoi[i]?.nom || `${L("Équipe|Team")} ${i + 1}`;
const duree = j => j.duree.replace(" ", "\u00a0").replace("–", "\u2060–\u2060") + (/h/.test(j.duree) ? "" : "\u00a0min");
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify({...S, G:undefined})); } catch (e) {} };
const esc = t => String(t).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const has = n => Math.floor(Math.random() * n);
const mel = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = has(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const jeu = id => JEUX.find(j => j.id === id);
const bt = (a, txt, cl = "fort", v = "", off) => `<button class="${cl}" data-a="${a}" data-v="${esc(v)}" ${off ? "disabled" : ""}>${esc(L(txt))}</button>`;
const puces = (a, obj, cur) => `<div class="puces">${Object.entries(obj).map(([k, v]) => `<button data-a="${a}" data-v="${k}" aria-pressed="${String(cur) === k}">${esc(L(v))}</button>`).join("")}</div>`;
const pas = (nom, cle, val, min, max) => `<div class="ligne"><span class="resume">${esc(L(nom))}</span><div class="pas"><button data-a="moins" data-v="${cle}" aria-label="${L("Moins|Less")}, ${esc(L(nom))}" ${val <= min ? "disabled" : ""}>−</button><b>${val}</b><button data-a="plus" data-v="${cle}" aria-label="${L("Plus|More")}, ${esc(L(nom))}" ${val >= max ? "disabled" : ""}>+</button></div></div>`;
const nivDe = id => S.niv[id] ?? (id === "interdits" ? 3 : 0);

/* ---------- configuration selon le nombre ---------- */
const parts = (n, k) => n % k ? `${Math.floor(n / k)} ${L("ou|or")} ${Math.floor(n / k) + 1}` : String(n / k);
const nbEq = j => Math.max(1, Math.min(6, Math.floor(S.n / 2), Math.max(2, Math.round(S.n / (j.ideal || 6)))));
const ok = j => S.n >= j.min && j.mode !== "solo" && (j.mode !== "couple" || S.n === 2);
const pourQui = j => { const t = j.pour.map(k => L(PUBLICS[k])); return [t[0], ...t.slice(1).map(x => x.toLowerCase())].join(", "); };
function config(j, n = S.n) {
  if (j.mode === "solo") return L("À votre rythme.|At your own pace.");
  if (j.mode === "duo") { const t = n % 2, b = (n - (t ? 3 : 0)) / 2; return n < 4 ? L("À deux.|In pairs.") : LN(t ? "Par deux : {b} binômes et un trio.|In pairs: {b} pairs and one trio." : "Par deux : {b} binômes.|In pairs: {b} pairs.", {b}); }
  if (j.mode === "couple") return n > 3 ? L("À deux. Plusieurs couples peuvent jouer en même temps, un téléphone chacun.|For two. Several couples can play at once, one phone each.") : L("À deux.|For two.");
  if (n < j.min) return LN("Il faut au moins {n} joueurs.|You need at least {n} players.", {n:j.min});
  if (j.mode === "tous") return LN("Tous ensemble, à {n}.|All {n} together.", {n});
  if (j.mode === "groupes") {
    if (n <= j.ideal + 1) return LN("Un seul groupe de {n}.|One group of {n}.", {n});
    const k = Math.round(n / j.ideal) || 1;
    return k < 2 ? LN("Un seul groupe de {n}.|One group of {n}.", {n}) : `${k} ${L("groupes de|groups of")} ${parts(n, k)}.`;
  }
  const k = S.eq[j.id] || nbEq(j);
  return k < 2 ? L("Tous dans la même équipe.|Everyone on one team.") : `${k} ${L("équipes de|teams of")} ${parts(n, k)}.`;
}

/* ---------- pioche ---------- */
const DECKS = {
  manches: t => t === "bible" ? [PERSONNES, SCENES] : t === "pays" ? [PAYS, CELEBRES] : [PERSONNES, SCENES, PAYS, CELEBRES],
  quisuisje: t => t === "bible" ? [PERSONNES] : t === "pays" ? [CELEBRES] : [PERSONNES, CELEBRES],
  dessin: t => t === "bible" ? [SCENES] : t === "pays" ? [PAYS] : [SCENES, PAYS],
  blindtest: () => [CHANTS], karaoke: () => [CHANTS], quiz: () => [QUIZ], verites: () => [VERITES], coeur: () => [COEUR], connais: () => [CONNAIS],
  quideux: () => [QUIDEUX], temoignages: () => [TEMOIGNAGES], relais: () => [RELAIS], chasse: () => [CHASSE], ange: () => [MISSIONS], nioui: () => [[NIOUI, [], []]],
  pharisien: t => t === "tout" ? Object.values(PAIRES) : [PAIRES[t]]
};
DECKS.mime = DECKS.pate = DECKS.dessin;
const THEMABLES = {manches:["tout", "bible", "pays"], quisuisje:["tout", "bible", "pays"], dessin:["tout", "bible", "pays"], mime:["tout", "bible", "pays"], pate:["tout", "bible", "pays"], pharisien:["tout", "bible", "eglise", "pays"]};
function pioche(id) {
  const l = ["nioui", "bingo"].includes(id) ? 0 : nivDe(id), ds = DECKS[id](S.theme[id] || "tout");
  const r = ds.flatMap(d => l === 3 ? d.flat() : d[l]);
  return id === "pharisien" ? [...r, ...S.perso] : r;
}
// Les jeux qui partagent les mêmes cartes partagent aussi leur mémoire.
const MEMOIRE = {mime:"dessin", pate:"dessin", karaoke:"blindtest"};
const vusDe = id => S.vus[MEMOIRE[id] || id] || [];
function marquer(id, l) { const k = MEMOIRE[id] || id; S.vus[k] = [...new Set([...vusDe(id), ...l])]; }
function oublierVus(id, p) { const k = MEMOIRE[id] || id; S.vus[k] = vusDe(id).filter(c => !p.includes(c)); }
// Tire n cartes jamais vues ; quand tout est vu, on remélange.
function tirer(id, n) {
  const p = pioche(id); n = Math.min(n, p.length);
  let libres = mel(p.filter(c => !vusDe(id).includes(c)));
  if (libres.length < n) { libres = [...libres, ...mel(p.filter(c => !libres.includes(c)))]; oublierVus(id, p); }
  const r = libres.slice(0, n);
  marquer(id, r);
  return r;
}
// Tout le paquet, les cartes jamais vues d'abord. Une carte est notée vue quand elle s'affiche.
function paquet(id) {
  const p = pioche(id);
  if (p.every(c => vusDe(id).includes(c))) oublierVus(id, p);
  const v = vusDe(id), d = [...mel(p.filter(c => !v.includes(c))), ...mel(p.filter(c => v.includes(c)))];
  marquer(id, [d[0]]); return d;
}

/* ---------- versets : trois épreuves par verset ---------- */
const EPREUVES = {tout:"Tout|Everything", mot:"Le mot qui manque|Missing word", ref:"Trouver la référence|Find the reference", bout:"Compléter la référence|Complete the reference"};
const TITRES = {mot:"Quel mot manque ?|Which word is missing?", ref:"D’où vient ce verset ?|Where is this verse from?", bout:"Complétez la référence|Complete the reference"};
const TOUS_VERSETS = VERSETS.flat();
const refs = ([b, c, v]) => b.split("|").map(x => `${x} ${c}:${v}`);
DECKS.versets = () => VERSETS.map(l => l.flatMap(v => ["mot", "ref", "bout"].filter(e => ["tout", e].includes(S.epreuve)).map(e => TOUS_VERSETS.indexOf(v) + "~" + e)));
DECKS.versets = (f => () => [f()])(DECKS.versets);
// Jamais deux fois le même verset dans une partie : une question donnerait la réponse de l'autre.
function tirerVersets(n) {
  const p = pioche("versets"), pris = new Set(), r = [];
  let vus = S.vus.versets || [];
  const prendre = l => mel(l).forEach(k => { const i = k.split("~")[0]; if (r.length < n && !pris.has(i)) { pris.add(i); r.push(k); } });
  prendre(p.filter(k => !vus.includes(k)));
  if (r.length < n) { vus = vus.filter(k => !p.includes(k)); prendre(p); }
  S.vus.versets = [...new Set([...vus, ...r])];
  return r;
}
function questionVerset(k) {
  const [i, e] = k.split("~"), v = TOUS_VERSETS[i], [b, c, n, fr, en, mf, me] = v, R = refs(v);
  let q = [fr, en], o;
  if (e === "mot") {
    const trou = (t, m) => t.replace(new RegExp(`(^|[^\\p{L}])${m}(?![\\p{L}])`, "gu"), "$1_____");
    q = [trou(fr, mf[0]), trou(en, me[0])]; o = [mf, me];
  } else if (e === "ref") {
    const autres = mel(TOUS_VERSETS.filter(x => x !== v)).slice(0, 3).map(refs);
    o = [0, 1].map(l => [R[l], ...autres.map(x => x[l])]);
  } else {
    const quoi = ["livre", "chapitre", "verset"][has(3)];
    if (quoi === "livre") {
      const l = mel([...new Set(TOUS_VERSETS.map(x => x[0]))].filter(x => x !== b)).slice(0, 3);
      o = [0, 1].map(x => [b, ...l].map(y => y.split("|")[x]));
      q = q.map(t => `${t} (_____ ${c}:${n})`);
    } else {
      const bon = quoi === "chapitre" ? c : n, l = [bon, ...mel(Array.from({length:12}, (_, x) => bon - 7 + x).filter(x => x > 0 && x !== bon)).slice(0, 3)].map(String);
      o = [l, l];
      q = q.map((t, x) => `${t} (${b.split("|")[x]} ${quoi === "chapitre" ? "_____:" + n : c + ":_____"})`);
    }
  }
  return {t:e, q:[...q, o[0].join("/"), o[1].join("/"), ...R].join("|"), pts:VERSETS.findIndex(l => l.includes(v)) + 1};
}

/* ---------- son ---------- */
let ac = null, veille = null;
const audio = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (e) {} return ac; };
function note(f, t, d, v, type = "sine", fin = f, sortie) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(fin, t + d);
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
  o.connect(g).connect(sortie || ac.destination); o.start(t); o.stop(t + d);
}
const bip = () => { if (audio()) [0, .18, .36].forEach(x => note(880, ac.currentTime + x, .15, .4, "square")); if (navigator.vibrate) navigator.vibrate(400); };
async function eveil() { try { if (!veille || veille.released) veille = await navigator.wakeLock.request("screen"); } catch (e) {} }

// Rythme à 12 temps généré par l'appli : grosse caisse, shaker et balafon.
const Z = {on:false, id:0, stop:0, creux:[], pas:0, t:0, bus:null, motif:[]};
function musique() {
  audio(); if (!ac) return;
  Z.bus = ac.createGain(); Z.bus.gain.value = .8; Z.bus.connect(ac.destination);
  Z.pas = 0; Z.t = ac.currentTime + .05;
  const G5 = [262, 294, 330, 392, 440, 523, 587];
  Z.motif = Array.from({length:24}, () => Math.random() < .62 ? G5[has(G5.length)] : 0);
  Z.id = setInterval(() => {
    while (Z.t < ac.currentTime + .2) {
      const p = Z.pas % 12, m = Z.motif[Z.pas % 24];
      if (p % 3 === 0) note(130, Z.t, .16, .8, "sine", 45, Z.bus);
      if (p === 4 || p === 10) note(330, Z.t, .08, .3, "triangle", 180, Z.bus);
      note(6000 + has(900), Z.t, .025, p % 3 ? .03 : .06, "square", 5000, Z.bus);
      if (m) { note(m, Z.t, .22, .3, "triangle", m, Z.bus); note(m * 4, Z.t, .05, .06, "sine", m * 4, Z.bus); }
      Z.t += .115; Z.pas++;
    }
  }, 50);
}
function couper() { clearInterval(Z.id); if (Z.bus) Z.bus.disconnect(); Z.bus = null; Z.on = false; }

/* ---------- moteurs de jeu ---------- */
const suite = () => bt("autre", "Un autre jeu|Another game") + bt("commencer", "Rejouer|Play again", "doux");
const scoresHtml = G => `<ol class="liste">${G.sc.map((s, i) => [s, i]).sort((a, b) => b[0] - a[0]).map(([s, i]) => `<li><span>${esc(eqNom(i))}</span><b>${s}</b></li>`).join("")}</ol>`;
const finEq = G => {
  const m = Math.max(...G.sc), g = G.sc.flatMap((s, i) => s === m ? [i + 1] : []);
  return `<div class="bande ndop"></div><h2>${G.sc.length < 2 ? L("Partie terminée|Game over") : g.length > 1 ? L("Égalité !|It’s a tie!") : esc(LN("{e} gagne|{e} wins", {e:eqNom(g[0] - 1)}))}</h2>${scoresHtml(G)}<div class="bas">${G.sc.length > 1 && !G.verse ? bt("tournoi", "Ajouter au tableau des scores|Add to the scoreboard", "doux") : ""}${suite()}</div>`;
};
const REGLE3 = ["Décrivez librement|Describe freely", "Un seul mot|One word only", "Mimez|Mime"];

const E = {
  tour: {
    debut(j) {
      const n = S.eq[j.id] || nbEq(j);
      const G = {sc:Array(n).fill(0), cur:0, phase:"pret", tour:0, got:0};
      if (j.id === "manches") { G.tout = tirer(j.id, 30); G.deck = mel(G.tout); G.manche = 0; } else { G.total = n * 3; G.deck = []; }
      return G;
    },
    vue(G, j) {
      if (G.phase === "fin") return finEq(G);
      const eq = esc(eqNom(G.cur));
      const ou = j.id === "manches" ? `${L("Manche|Round")} ${G.manche + 1}/3. ${L(REGLE3[G.manche])}. ${G.deck.length} ${L("cartes restantes|cards left")}.` : `${L("Tour|Turn")} ${G.tour + 1}/${G.total}`;
      if (G.phase === "pret") return `<p>${ou}</p><h1>${eq}</h1><p>${j.id === "quisuisje" ? L("Un coéquipier lance le chrono, puis pose le téléphone sur le front du joueur sans lui montrer l’écran. Vous avez|A teammate starts the clock, then holds the phone to the player’s forehead without showing them the screen. You have") : L("Un nouveau joueur prend le téléphone. Vous avez|A new player takes the phone. You have")} ${j.secs} ${L("secondes|seconds")}.</p><div class="bas">${bt("go", "Lancer le chrono|Start the clock")}</div>`;
      if (G.phase === "bilan") return `<p>${eq}</p><h1>+${G.got}</h1><p data-dit>${G.vide ? L("Toutes les cartes de la manche sont trouvées !|All the cards in this round are done!") : L("Temps écoulé.|Time’s up.")} ${G.derniere && !G.vide ? `${L("La dernière carte était|The last card was")} <b>${j.id === "manches" ? L("remise dans la pioche|put back in the deck") : esc(L(G.derniere).split("=")[0])}</b>.` : ""}</p>${scoresHtml(G)}<div class="bas">${bt("suivante", "Continuer|Continue")}</div>`;
      return `<div class="ligne"><span>${eq}</span><b id="chrono" class="chrono" role="timer"></b></div><div class="carte face"><div><strong>${esc(L(G.deck[0]).split("=")[0])}</strong>${L(G.deck[0]).includes("=") ? `<ul class="interdits">${L(G.deck[0]).split("=")[1].split(", ").map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div></div><div class="bas deux">${bt("passe", "Passer|Skip", "doux")}${bt("trouve", "Trouvé|Got it")}</div>`;
    },
    temps(G) { G.phase = "bilan"; G.derniere = G.deck[0]; G.vide = false; delete G.finT; bip(); }
  },
  quiz: {
    debut(j) {
      const n = S.eq[j.id] || nbEq(j), par = Math.min(5, Math.max(1, Math.floor((j.id === "versets" ? new Set(pioche(j.id).map(k => k.split("~")[0])).size : pioche(j.id).length) / n)));
      return {sc:Array(n).fill(0), i:0, q:(j.id === "versets" ? tirerVersets(n * par).map(questionVerset) : tirer(j.id, n * par).map(q => ({q, pts:niveauDe(j.id, q) + 1, ...(j.id === "quiadit" ? {t:"dit"} : {})}))).map(q => ({...q, o:mel([0, 1, 2, 3])})), rep:null, phase:"q"};
    },
    vue(G) {
      if (G.phase === "fin") return finEq(G);
      const {q, o, pts, t} = G.q[G.i], c = q.split("|"), reps = c[2 + base()].split("/"), r = G.rep;
      return `<div class="ligne"><span>${esc(eqNom(G.i % G.sc.length))}</span><span>${G.i + 1}/${G.q.length}, ${pts} pt${pts > 1 ? "s" : ""}</span></div>${t ? `<h3>${L(TITRES[t])}</h3><p class="verset">${esc(c[base()]).replace(/ ([:;!?])/g, "\u00a0$1")}</p>` : `<h2>${esc(c[base()]).replace(/ ([:;!?])/g, "\u00a0$1")}</h2>`}<div class="reps">${o.map(k => `<button data-a="repondre" data-v="${k}" class="${r === null ? "" : k === 0 ? "juste" : k === r ? "faux" : ""}" ${r === null ? "" : "disabled"}>${esc(reps[k])}</button>`).join("")}</div>${r === null ? "" : `<p data-dit><b>${r === 0 ? L("Bonne réponse !|Correct!") : `${dp(L("Raté. C’était|Wrong. It was"))}${esc(reps[0])}.`}</b> ${esc(c[4 + base()])}</p><div class="bas">${bt("question", G.i + 1 < G.q.length ? "Question suivante|Next question" : "Voir les scores|See the scores")}</div>`}`;
    }
  },
  cartes: {
    debut: j => ({deck:paquet(j.id), i:0}),
    vue: (G, j) => `<p>${L("Carte|Card")} ${G.i + 1}/${G.deck.length}</p>${j.secret && !montre ? `<button class="carte ndop" data-a="montrer"><span>${L("Toucher pour lire en secret|Tap to read in secret")}</span></button>` : `<div class="carte face"><strong class="long">${esc(L(G.deck[G.i]))}</strong></div>`}<div class="bas">${j.secret && montre ? bt("cache", "J’ai lu, je cache|Read it, hide") : ""}${bt("carte", "Carte suivante|Next card")}${bt("fiche", "Terminer|Finish", "doux")}</div>`
  },
  accord: {
    debut: j => ({deck:tirer(j.id, 10), i:0, pts:0}),
    vue: G => G.i >= G.deck.length
      ? `<div class="bande ndop"></div><h1>${G.pts}/${G.deck.length}</h1><p>${G.pts > 7 ? L("Vous vous connaissez par cœur.|You know each other by heart.") : G.pts > 4 ? L("Pas mal. Il reste de quoi parler ce soir.|Not bad. Plenty left to talk about tonight.") : L("Tant mieux : vous avez encore plein de choses à découvrir.|Good news: you still have a lot to discover.")}</p><div class="bas">${suite()}</div>`
      : `<p>${G.i + 1}/${G.deck.length}</p><div class="carte face"><strong class="long">${esc(L(G.deck[G.i]))}</strong></div><div class="bas deux">${bt("accord", "Pas d’accord|No match", "doux", 0)}${bt("accord", "D’accord|Match", "fort", 1)}</div>`
  },
  nioui: {
    debut: () => ({phase:"pret", rec:0}),
    vue(G) {
      const d = [45, 60, 90, 60][nivDe("nioui")];
      if (G.phase === "pret") return `<h2>${L("Qui passe sur la chaise ?|Who takes the hot seat?")}</h2><p>${L("Objectif : tenir|Goal: last")} ${d} ${L("secondes|seconds")}.${G.rec ? ` ${dp(L("Record|Best"))}${G.rec} s.` : ""}</p><div class="bas">${bt("nngo", "Commencer|Start")}</div>`;
      if (G.phase === "bilan") return `<h1>${G.tenu} s</h1><p>${G.gagne ? L("Il a tenu jusqu’au bout. Respect !|Made it to the end. Respect!") : L("Le mot interdit est sorti.|The forbidden word slipped out.")} ${dp(L("Record|Best"))}${G.rec} s.</p><div class="bas">${bt("nngo", "Joueur suivant|Next player")}${bt("fiche", "Terminer|Finish", "doux")}</div>`;
      return `<div class="ligne"><span>${L("À lire vite|Read it fast")}</span><b id="chrono" class="chrono" role="timer"></b></div><div class="carte face"><strong class="long">${esc(L(G.deck[G.i % G.deck.length]))}</strong></div><div class="bas">${bt("nnq", "Question suivante|Next question")}${bt("perdu", "Il a dit oui ou non !|They said yes or no!", "danger")}</div>`;
    },
    temps(G) { G.phase = "bilan"; G.tenu = G.duree; G.gagne = true; G.rec = Math.max(G.rec, G.tenu); delete G.finT; bip(); }
  },
  chaise: {
    debut: () => ({reste:Math.max(2, S.n), phase:"pret"}),
    vue(G) {
      const r = Math.min(G.reste - 1, G.reste > 15 ? 3 : G.reste > 8 ? 2 : 1);
      if (G.reste < 2) return `<div class="bande ndop"></div><h1>${L("On a un gagnant !|We have a winner!")}</h1><div class="bas">${suite()}</div>`;
      if (Z.on) return `<div class="carte ndop"><span>${L("Marchez autour des chaises…|Walk around the chairs…")}</span></div><div class="bas">${bt("chstop", "Annuler ce tour|Cancel this round", "doux")}</div>`;
      if (G.phase === "assis") return `<div class="carte face vide" data-dit><strong>${L("ASSIS !|SIT!")}</strong></div><div class="bas">${`<button class="fort" data-a="chsuite">${LN(r > 1 ? "{n} joueurs sortent, continuer|{n} out, continue" : "{n} joueur sort, continuer|{n} out, continue", {n:r})}</button>`}</div>`;
      return `<p>${G.reste} ${L("joueurs|players")}</p><h1>${G.reste - r} ${L("chaises|chairs").replace(/s$/, G.reste - r > 1 ? "s" : "")}</h1><p>${LN(r > 1 ? "Il manque {n} places. Montez le volume.|{n} seats short. Turn up the volume." : "Il manque {n} place. Montez le volume.|{n} seat short. Turn up the volume.", {n:r})}</p><h3>${L("Musique|Music")}</h3>${puces("son", {appli:"Rythme de l’appli|App beat", perso:"Ma playlist|My playlist"}, S.son)}${S.son === "perso" ? `<p>${L("Lancez votre playlist sur un autre appareil. L’appli sifflera pour dire stop.|Play your playlist on another device. The app will whistle for stop.")}</p>` : ""}<div class="bas">${bt("chgo", "Lancer|Start")}</div>`;
    }
  },
  ange: {
    debut: () => {
      const l = mel(S.noms.ange), m = tirer("ange", 99);
      orga = false; S.ange = l.map((a, i) => ({a, b:l[(i + 1) % l.length], m:m[i % m.length], vu:0})).sort((x, y) => x.a.localeCompare(y.a));
      return {qui:null};
    },
    vue(G) {
      const t = S.ange;
      if (G.revele) return `<h2>${L("Qui veillait sur qui|Who looked after whom")}</h2><ul class="liste">${t.map(x => `<li><span>${esc(x.a)}</span><span class="role">${esc(x.b)}</span></li>`).join("")}</ul><div class="bas">${bt("accueil", "Accueil|Home", "doux")}</div>`;
      if (G.qui === null) return `<h2>${L("Touche ton prénom|Tap your name")}</h2><p>${L("Seulement le tien. Tu peux revenir le lire plus tard.|Only yours. You can come back and read it later.")} ${t.filter(x => x.vu).length}/${t.length} ${L("ont lu leur carte|have read their card")}.</p><div class="votes">${t.map((x, i) => `<button data-a="anqui" data-v="${i}" class="${x.vu ? "lu" : ""}">${esc(x.a)}</button>`).join("")}</div><div class="bas">${bt("anfin", "Révéler à la fin du séjour|Reveal at the end of the stay", "doux")}</div>`;
      const x = t[G.qui];
      return `<h2>${esc(x.a)}</h2>${montre ? `<div class="carte face"><div>${L("Tu veilles sur|You look after")}<strong>${esc(x.b)}</strong><p>${dp(L("Ta mission|Your mission"))}${esc(L(x.m))}.</p></div></div><div class="bas">${bt("ancache", "J’ai lu, je cache|Read it, hide")}</div>` : `${+x.vu ? `<p>${dp(L("Carte déjà lue|Card already read"))}${+x.vu} ×. ${L("Si ce n’est pas toi, préviens l’organisateur.|If that wasn’t you, tell the organizer.")}</p>` : ""}<button class="carte ndop" data-a="anvoir"><span>${L("Toucher pour lire en secret|Tap to read in secret")}</span></button><div class="bas">${bt("ancache", "Ce n’est pas moi|That’s not me", "doux")}</div>`}`;
    }
  },
  chasse: { debut: () => ({}), vue: () => "" },
  pharisien: {
    debut(j) {
      const noms = S.noms.pharisien, n = noms.length, [fr, en] = tirer(j.id, 1)[0].split("|"), inv = has(2);
      const mots = [0, 1].map(k => { const i = inv ? 1 - k : k; return fr.split("/")[i] + "|" + (en || fr).split("/")[i]; });
      const roles = mel([...Array(S.nP).fill("P"), ...Array(S.nE).fill("E"), ...Array(n - S.nP - S.nE).fill("D")]);
      const G = {mots, tour:0, manche:1, phase:"carte", js:noms.map((nom, i) => ({nom, role:roles[i], out:false}))};
      premier(G); return G;
    },
    vue(G) {
      if (G.phase === "carte") {
        const j = G.js[G.tour], mot = j.role === "P" ? null : G.mots[j.role === "D" ? 0 : 1];
        return `<p>${L("Carte|Card")} ${G.tour + 1}/${G.js.length}</p><h2>${montre ? esc(j.nom) : `${L("Passe le téléphone à|Pass the phone to")} ${esc(j.nom)}`}</h2>${montre ? `<div class="carte face ${mot ? "" : "vide"}"><div>${mot ? `${L("Ton mot|Your word")}<strong>${esc(L(mot))}</strong>` : `<strong>${L("Tu es le Pharisien|You are the Pharisee")}</strong>${L("Tu n’as pas de mot. Écoute bien et fais semblant.|You have no word. Listen closely and bluff.")}`}</div></div><div class="bas">${bt("phcache", "J’ai vu, je cache|Seen it, hide")}</div>` : `<button class="carte ndop" data-a="montrer"><span>${L("Toucher pour voir ma carte|Tap to see my card")}</span></button><p>${L("Vérifie que personne ne regarde.|Make sure nobody is looking.")}</p>`}`;
      }
      if (G.phase === "indices") return `<p>${L("Tour|Round")} ${G.manche}</p><h2>${esc(G.premier)} ${L("commence|starts")}</h2><p>${L("Chacun donne un seul mot d’indice, dans le sens des aiguilles d’une montre. Ensuite, discutez !|Each player gives a one-word clue, clockwise. Then discuss!")}</p><ul class="liste">${G.js.map(j => `<li><span class="${j.out ? "sorti" : ""}">${esc(j.nom)}</span>${j.out ? `<span class="role">${L(ROLES[j.role])}</span>` : ""}</li>`).join("")}</ul><div class="bas">${bt("phvote", "Passer au vote|Go to the vote")}</div>`;
      if (G.phase === "vote") return `<h2>${L("Qui sort ?|Who is out?")}</h2><p>${L("À trois, pointez tous quelqu’un du doigt. Touchez le nom le plus désigné.|On three, everyone points at someone. Tap the most-voted name.")}</p><div class="votes">${G.js.map((j, i) => j.out ? "" : `<button data-a="choisir" data-v="${i}" aria-pressed="${choix === i}">${esc(j.nom)}</button>`).join("")}</div><div class="bas"><button class="danger" data-a="phsortir" ${choix === null ? "disabled" : ""}>${choix === null ? L("Choisissez un nom|Choose a name") : `${L("Faire sortir|Vote out")} ${esc(G.js[choix].nom)}`}</button>${bt("phegal", "Égalité, personne ne sort|Tie, nobody leaves", "doux")}</div>`;
      if (G.phase === "verdict") {
        const j = G.js[G.dernier], ph = j.role === "P", autres = G.js.some(x => !x.out && x.role !== "D");
        return `<div class="bande ndop"></div><p>${esc(j.nom)}</p><h1>${L(ROLES[j.role])}</h1><p>${ph && autres ? L("Dernière chance : dis le mot des Disciples à voix haute. Ils répondent juste ou raté, sans donner le mot : la partie continue.|Last chance: say the Disciples’ word aloud. They answer right or wrong without giving the word: the game goes on.") : ph ? L("Dernière chance : dis le mot des Disciples à voix haute avant de toucher l’écran.|Last chance: say the Disciples’ word aloud before tapping.") : j.role === "D" ? L("Aïe. Vous avez fait sortir un innocent.|Ouch. You voted out an innocent.") : L("Bien vu ! Cette personne n’avait pas le même mot.|Well spotted! They had a different word.")}</p>${ph && montre ? `<div class="carte face basse"><div>${L("Le mot était|The word was")}<strong>${esc(L(G.mots[0]))}</strong></div></div>` : ""}<div class="bas">${!ph ? bt("phsuite", "Continuer|Continue") : !montre && !autres ? bt("montrer", "Vérifier le mot|Check the word") : bt("phtrouve", "Trouvé|Got it") + bt("phsuite", "Raté|Missed", "doux")}</div>`;
      }
      const sc = S.noms.pharisien.map(n => [n, S.scores[n] || 0]).sort((a, b) => b[1] - a[1]);
      return `<div class="bande ndop"></div><h2>${G.camp === "D" ? L("Les Disciples gagnent|The Disciples win") : G.camp === "P" ? `${esc(G.gg[0])} ${L("a deviné le mot|guessed the word")}` : L("Ils vous ont bien eus|They fooled you all")}</h2><p>${dp(L("Mot des Disciples|Disciples’ word"))}<b>${esc(L(G.mots[0]))}</b>${G.js.some(j => j.role === "E") ? `<br>${dp(L("Mot de la Brebis égarée|Lost Sheep’s word"))}<b>${esc(L(G.mots[1]))}</b>` : ""}</p><ul class="liste">${G.js.map(j => `<li><span>${esc(j.nom)}</span><span class="role">${L(ROLES[j.role])}${G.gg.includes(j.nom) ? ", +" + POINTS[j.role] : ""}</span></li>`).join("")}</ul><h3>${L("Classement|Ranking")}</h3><ol class="liste">${sc.map(([n, s]) => `<li><span>${esc(n)}</span><b>${s}</b></li>`).join("")}</ol><div class="bas">${bt("commencer", "Rejouer|Play again")}${bt("fiche", "Changer les joueurs|Change players", "doux")}${bt("zero", "Remettre les scores à zéro|Reset scores", "doux")}</div>`;
    }
  }
};
function premier(G) { const v = G.js.filter(j => !j.out && j.role !== "P"); G.premier = v[has(v.length)].nom; }
function phFin(G, camp, g) { G.camp = camp; G.gg = g.map(j => j.nom); g.forEach(j => S.scores[j.nom] = (S.scores[j.nom] || 0) + POINTS[j.role]); G.phase = "fin"; }
function phSuite(G) {
  const v = G.js.filter(j => !j.out), imp = v.filter(j => j.role !== "D");
  if (!imp.length) phFin(G, "D", G.js.filter(j => j.role === "D"));
  else if (v.length - imp.length <= 1) phFin(G, "I", imp);
  else { G.manche++; premier(G); G.phase = "indices"; }
}
function regleRoles() { const n = S.noms.pharisien.length; [S.nP, S.nE] = n < 5 ? [1, 0] : n < 7 ? [1, 1] : n < 10 ? [1, 2] : [2, 2]; }

/* ---------- version papier ---------- */
// Pas de papier quand la liste dévoilerait les mots, les réponses ou les missions.
const PAPIER = ["quisuisje", "chasse", "verites", "coeur", "nousdeux", "connais", "quideux", "temoignages", "relais", "karaoke"];
const SECRET = ["quisuisje", "chasse"];
let orga = false;

/* ---------- pages ---------- */
const langue = () => `<div class="langue" role="group" aria-label="Langue / Language">${["Français", "English", "Camfranglais"].map((l, i) => `<button data-a="lang" data-v="${i}" aria-pressed="${S.lang === i}">${l}</button>`).join("")}</div>`;
const rang = (j, i) => `<li><a href="#${j.id}">${image(j.id)}<span><strong>${i === null ? "" : `<b class="rang">${i + 1}</b> `}${esc(L(j.nom))}</strong><span>${esc(L(j.pitch))}</span><small><b>${esc(pourQui(j))}.</b> ${esc(config(j))} ${duree(j)}.</small></span></a></li>`;
const TROIS_NIV = ["nioui", "chaise", "statues", "bingo"];
const finie = (G, j) => G.phase === "fin" || (j.id === "defi" && G.jour !== jourJ()) || (j.id === "puzzle" && G.i >= G.liste.length) || (j.id === "paires" && G.t.length === G.d.length) || (j.id === "motsmeles" && G.mots.every(m => m.ok)) || G.revele || (["devine", "minute", "ordre", "accord"].includes(j.moteur) && G.i >= G.deck.length) || (j.moteur === "chaise" && G.reste < 2);
const enCours = id => { const G = S.parties[id], j = jeu(id); return !!(G && j && id !== "ange" && !finie(G, j)); };
function fiche(j) {
  const m = j.moteur, noms = S.noms[j.id] || [], parNoms = ["pharisien", "ange", "binomes"].includes(m), n = noms.length;
  const maxImp = Math.max(1, Math.floor((n - 1) / 2)), assez = !parNoms || n >= 3, enc = enCours(j.id), rien = x => /^(Rien|Un téléphone|Former les équipes|Entrer les prénoms)\|/.test(x);
  const prevoir = [j.mat, j.prep].filter(x => !rien(x)).map(x => L(x)), equipe = ["tour", "quiz", "minute", "ordre"].includes(m) || (m === "devine" && !j.solo);
  const joueurs = parNoms ? `<h2 class="sec">${L("Qui joue ?|Who is playing?")}</h2><form class="ligne" id="ajout"><input id="nom" autocomplete="off" placeholder="Paul, Aïcha, Eric" aria-label="${L("Prénoms, séparés par des virgules|Names, separated by commas")}"><button class="doux court">${L("Ajouter|Add")}</button></form><p role="status" class="note">${esc(msg) || (n < 3 ? L("Il faut au moins 3 prénoms.|You need at least 3 names.") : m === "pharisien" && n > 12 ? `${dp(String(n))}${L("ce sera long. Faites plusieurs groupes, un téléphone chacun.|this will be long. Make several groups, one phone each.")}` : `${n} ${L("joueurs|players")}`)}</p>${n ? `<div class="puces">${noms.map((x, i) => `<button data-a="retirer" data-v="${i}" aria-label="${L("Retirer|Remove")} ${esc(x)}">${esc(x)} ×</button>`).join("")}</div>` : ""}` : "";
  const mots = m !== "pharisien" ? "" : `<h3>${L("Vos propres mots|Your own words")}</h3><form id="paire"><input id="m1" maxlength="30" placeholder="${L("Premier mot|First word")}" aria-label="${L("Premier mot|First word")}"><input id="m2" maxlength="30" placeholder="${L("Mot proche|Similar word")}" aria-label="${L("Mot proche|Similar word")}"><button class="doux">${L("Ajouter la paire|Add the pair")}</button></form><p class="note">${S.perso.length ? LN(S.perso.length > 1 ? "{n} paires ajoutées, gardées cachées.|{n} pairs added, kept hidden." : "{n} paire ajoutée, gardée cachée.|{n} pair added, kept hidden.", {n:S.perso.length}) + " " : ""}${L("Celui qui écrit les mots devrait animer, pas jouer.|Whoever writes the words should host, not play.")}</p>${S.perso.length ? bt("oublier", "Effacer ces mots|Delete these words", "doux") : ""}`;
  return `<div class="ligne haut"><a href="#${S.ori}" class="retour">${L("Retour|Back")}</a>${langue()}</div>${image(j.id)}<h1>${esc(L(j.nom))}</h1><p>${esc(L(j.pitch))}</p>
  <p class="resume"><span class="pour">${dp(L("Pour|For"))}${esc(pourQui(j).toLowerCase())}</span><br>${esc(config(j))} ${duree(j)}.</p>${prevoir.length ? `<p class="note">${dp(L("À prévoir|You need"))}${esc(prevoir.join(". "))}.</p>` : ""}${joueurs}
  <h2 class="sec">${L("Les règles|Rules")}</h2><ol class="regles">${j.regles.map(x => `<li>${esc(L(x))}</li>`).join("")}</ol>${j.alerte ? `<p class="alerte">${esc(L(j.alerte))}</p>` : ""}
  ${j.fixe ? "" : `<details class="reglages"><summary>${L("Réglages|Settings")}<span>${L(NIV[nivDe(j.id)])}</span></summary>
  <h3>${L("Niveau de difficulté|Difficulty")}</h3>${puces("niv", TROIS_NIV.includes(m) || j.trois ? NIV.slice(0, 3) : NIV, nivDe(j.id))}<p class="note">${esc(L(j.niv[nivDe(j.id)] || "Un peu de tout|A bit of everything"))}</p>
  ${j.id === "versets" ? `<h3>${L("Épreuve|Challenge")}</h3>${puces("epreuve", EPREUVES, S.epreuve)}<p class="note">${L("Textes : Louis Segond 1910 en français, World English Bible en anglais.|Texts: World English Bible in English, Louis Segond 1910 in French.")}</p>` : ""}
  ${THEMABLES[j.id] ? `<h3>${L("Thème|Theme")}</h3>${puces("theme", Object.fromEntries(THEMABLES[j.id].map(t => [t, THEMES[t]])), S.theme[j.id] || "tout")}` : ""}
  ${equipe ? pas("Équipes|Teams", "eq", S.eq[j.id] || nbEq(j), 1, 6) : ""}${["couple", "solo", "duo"].includes(j.mode) || parNoms ? "" : pas("Joueurs|Players", "n", S.n, 2, 40)}
  ${m === "pharisien" && assez ? `${pas("Pharisiens|Pharisees", "nP", S.nP, S.nE ? 0 : 1, S.nP + S.nE >= maxImp ? S.nP : 9)}${pas("Brebis égarées|Lost Sheep", "nE", S.nE, S.nP ? 0 : 1, S.nP + S.nE >= maxImp ? S.nE : 9)}` : ""}${mots}
  ${PAPIER.includes(j.id) && m !== "chasse" ? bt("imprimer", "Version papier|Paper version", "doux") : ""}</details>`}
  <div class="bas">${m === "chasse" ? bt("imprimer", "Voir et imprimer les indices|View and print the clues")
    : m === "ange" && S.ange ? bt("commencer", "Refaire le tirage|Draw again", "doux", "", !assez) + bt("anouvre", "Ouvrir le tirage|Open the draw")
    : !assez ? bt("commencer", "Ajoutez au moins 3 prénoms|Add at least 3 names", "fort", "", true)
    : enc ? bt("commencer", "Nouvelle partie|New game", "doux") + bt("reprendre", "Reprendre|Resume")
    : bt("commencer", m === "ange" || m === "binomes" ? "Faire le tirage|Draw names" : "Jouer|Play")}</div>`;
}
function papier(j) {
  if (SECRET.includes(j.id) && !orga) return `<h1>${L("Page réservée à l’organisateur|Organizer only")}</h1><p>${L("Les réponses sont ici. Si tu joues, ne regarde pas.|The answers are here. If you are playing, do not look.")}</p><div class="bas">${bt("orga", "Je suis l’organisateur|I am the organizer")}${bt("fichecur", "Je joue, retour|I am playing, go back", "doux")}</div>`;
  const p = pioche(j.id), m = j.moteur;
  let h;
  if (m === "bingo") h = Array.from({length:S.n}, () => `<div class="grille pbingo" style="grid-template-columns:repeat(${Math.sqrt(cote("bingo"))},1fr)">${mel(BINGO).slice(0, cote("bingo")).map(x => `<div>${esc(L(x))}</div>`).join("")}</div>`).join("");
  else if (m === "chasse") { const c = p.map(x => L(x).split("=")); h = `<div class="pg">${c.map((x, i) => `<div>${i + 1}. ${esc(x[0])}</div>`).join("")}</div><h3 class="saut">${L("Réponses, pour l’organisateur seulement|Answers, for the organizer only")}</h3><ol class="pq">${c.map((x, i) => `<li>${esc(x[1])}${i + 1 < c.length ? `. ${L("Y cacher l’indice|Hide clue")} ${i + 2}${L("| there")}.` : `. ${L("Y cacher le trésor.|Hide the treasure there.")}`}</li>`).join("")}</ol>`; }
  else h = `<div class="pg">${p.map(x => `<div>${esc(L(x).replace("/", " / "))}</div>`).join("")}</div>`;
  return `<div class="nonimp ligne haut"><a href="#${j.id}" class="retour">${L("Retour|Back")}</a></div><h2>${esc(L(j.nom))} <small>(${L(NIV[nivDe(j.id)])})</small></h2><div class="nonimp">${bt("print", "Imprimer|Print")}</div>${h}`;
}

/* ---------- actions ---------- */
const route = () => location.hash.slice(1).toLowerCase().split("/");
const cur = () => jeu(route()[0]);
const aller = h => { location.hash = h; };
// Chaque page retient d'où l'on vient : « Retour » et le bouton du téléphone font le même chemin.
let ici = location.hash || "#";
const lier = () => { if (!history.state) history.replaceState({p:ici}, ""); ici = location.hash || "#"; };
const remonter = h => { if (history.state && history.state.p === h) history.back(); else location.hash = h; };
const bornes = {n:[2, 40], eq:[1, 6], nP:[0, 9], nE:[0, 9]};
function bouge(k, d) {
  const j = cur(), [a, b] = bornes[k], lim = x => Math.min(b, Math.max(a, x));
  if (k === "eq") S.eq[j.id] = lim((S.eq[j.id] || nbEq(j)) + d); else S[k] = lim(S[k] + d);
  if (k === "n") S.eq = {};
}
const A = {
  lang: v => S.lang = +v, moins: k => bouge(k, -1), plus: k => bouge(k, 1),
  niv: v => S.niv[cur().id] = +v, theme: v => S.theme[cur().id] = v, son: v => S.son = v, epreuve: v => S.epreuve = v,
  fiche: () => remonter("#" + S.G.id), autre: () => aller(S.ori), accueil: () => aller(""), imprimer: () => aller(cur().id + "/papier"), print: () => window.print(), cache() {}, orga: () => orga = true, fichecur: () => aller(cur().id),
  retirer: v => { S.noms[cur().id].splice(+v, 1); if (cur().id === "pharisien") regleRoles(); }, oublier() { if (confirm(L("Effacer vos mots ajoutés ?|Delete your added words?"))) S.perso = []; },
  commencer() {
    const j = cur();
    if (j.id === "ange" && S.ange && !confirm(L("Effacer le tirage en cours ?|Erase the current draw?"))) return;
    couper(); S.G = S.parties[j.id] = {id:j.id, ...E[j.moteur].debut(j)}; S.dernier = j.id; audio(); eveil(); aller(j.id + "/jeu");
  },
  reprendre: () => { audio(); eveil(); aller(cur().id + "/jeu"); },
  montrer: () => montre = true,
  go() { const G = S.G, j = cur(); audio(); if (!G.deck.length) G.deck = tirer(j.id, 1); G.got = 0; G.phase = "joue"; G.finT = Date.now() + j.secs * 1000; },
  trouve() {
    const G = S.G; G.got++; G.sc[G.cur]++; G.deck.shift();
    if (G.deck.length) return;
    if (G.tout) { G.phase = "bilan"; G.vide = true; delete G.finT; } else G.deck = tirer(G.id, 1);
  },
  passe() { const G = S.G; if (G.tout) G.deck.push(G.deck.shift()); else G.deck = tirer(G.id, 1); },
  suivante() {
    const G = S.G;
    if (G.tout) { if (G.vide) { G.manche++; G.deck = mel(G.tout); G.vide = false; } else G.deck = mel(G.deck); if (G.manche > 2) { G.phase = "fin"; return; } }
    else { G.deck = []; if (++G.tour >= G.total) { G.phase = "fin"; return; } }
    G.cur = (G.cur + 1) % G.sc.length; G.phase = "pret";
  },
  repondre(v) { const G = S.G; G.rep = +v; if (G.rep === 0) G.sc[G.i % G.sc.length] += G.q[G.i].pts; },
  question() { const G = S.G; G.rep = null; if (++G.i >= G.q.length) G.phase = "fin"; },
  carte() { const G = S.G; if (++G.i >= G.deck.length) { G.i = 0; G.deck = mel(G.deck); } marquer(G.id, [G.deck[G.i]]); },
  accord(v) { S.G.pts += +v; S.G.i++; },
  nngo() { const G = S.G; audio(); G.duree = [45, 60, 90, 60][nivDe("nioui")]; G.deck = mel(NIOUI); G.i = 0; G.phase = "joue"; G.finT = Date.now() + G.duree * 1000; },
  nnq: () => S.G.i++,
  perdu() { const G = S.G; G.tenu = Math.max(0, Math.round(G.duree - (G.finT - Date.now()) / 1000)); G.gagne = false; G.rec = Math.max(G.rec, G.tenu); G.phase = "bilan"; delete G.finT; },
  chgo() {
    const l = nivDe(cur().id), [a, b] = [[12, 28], [6, 22], [5, 25]][l] || [6, 22], d = (a + Math.random() * (b - a)) * 1000;
    audio(); Z.on = true; Z.stop = Date.now() + d;
    Z.creux = l === 2 && d > 7000 ? [Date.now() + 2500 + Math.random() * (d - 5500)] : [];
    if (S.son === "appli") musique();
  },
  chstop: couper,
  chsuite() { const G = S.G; G.reste -= Math.min(G.reste - 1, G.reste > 15 ? 3 : G.reste > 8 ? 2 : 1); G.phase = "pret"; },
  anouvre() { S.parties.ange = {id:"ange", qui:null}; aller("ange/jeu"); },
  anqui: v => S.G.qui = +v,
  ancache() { S.G.qui = null; }, anvoir() { const x = S.ange[S.G.qui]; x.vu = Number(x.vu) + 1; montre = true; },
  anfin() { if (confirm(L("Révéler tous les anges maintenant ?|Reveal all the angels now?"))) S.G.revele = true; },
  phcache() { const G = S.G; if (++G.tour >= G.js.length) G.phase = "indices"; },
  phvote: () => S.G.phase = "vote", choisir: v => choix = +v,
  phsortir() { const G = S.G; G.js[choix].out = true; G.dernier = choix; G.phase = "verdict"; },
  phegal() { const G = S.G; G.manche++; premier(G); G.phase = "indices"; },
  phtrouve: () => phFin(S.G, "P", [S.G.js[S.G.dernier]]), phsuite: () => phSuite(S.G),
  zero() { if (confirm(L("Remettre tous les scores à zéro ?|Reset all scores?"))) S.scores = {}; }
};

let derniereVue = null, signature = "", change = 0;
const PAGES = {r:"rub", tous:"rub liste2", programme:"prog", scores:"score", aide:"aid"};
function dessiner() {
  const [id, page] = route(), j = jeu(id), enJeu = !!j && page === "jeu" && !!S.parties[id] && (id !== "ange" || !!S.ange);
  if (j && page === "jeu" && !enJeu) return location.replace("#" + id);
  S.G = enJeu ? S.parties[id] : null;
  // Le chrono se met en pause dès qu'on quitte la partie, et reprend au retour.
  for (const k in S.parties) { const G = S.parties[k]; if (G !== S.G && G.finT) { G.pause = Math.max(1500, G.finT - Date.now()); delete G.finT; } }
  if (S.G && S.G.pause) { S.G.finT = Date.now() + S.G.pause; delete S.G.pause; }
  if (enJeu) eveil(); else if (veille) { veille.release().catch(() => {}); veille = null; }
  let h, cle = location.hash;
  if (!j) { if (["r", "tous", "programme", "aide"].includes(id)) S.ori = location.hash.slice(1); h = pages(id, page); }
  else if (enJeu) {
    h = E[j.moteur].vue(S.G, j); cle += [S.G.phase, S.G.tour, S.G.i, S.G.qui, montre].join();
    h = `<div class="ligne haut"><a href="#${id}" class="retour">${L("Quitter|Leave")}</a>${langue()}</div>${h.includes("<h1") ? "" : `<h1 class="cache">${esc(L(j.nom))}</h1>`}` + h;
    const s = cle + [S.G.vu, S.G.got, S.G.rep, S.G.reste, Z.on].join(); if (s !== signature) { signature = s; change = Date.now(); }
  }
  else if (page === "papier" && PAPIER.includes(id)) h = papier(j);
  else h = fiche(j);
  // On garde le focus, les volets ouverts et ce qui est en train d'être tapé.
  const f = document.activeElement, dedans = f && app.contains(f), k = dedans ? [f.dataset.a, f.dataset.v] : null, neuf = cle !== derniereVue;
  const tape = neuf ? [] : [...app.querySelectorAll("input")].map(x => [x.id, x.value]), volets = neuf ? [] : [...app.querySelectorAll("details")].map(x => x.open);
  app.innerHTML = h;
  app.className = !j ? id === "r" && !RUB[page] ? "envies" : PAGES[id] || "acc" : enJeu ? "partie" : page === "papier" && PAPIER.includes(id) ? "papier" : "fiche";
  tape.forEach(([i, v]) => { const x = document.getElementById(i); if (x) x.value = v; });
  app.querySelectorAll("details").forEach((x, i) => { if (volets[i]) x.open = true; });
  document.documentElement.lang = S.lang === 1 ? "en" : "fr";
  document.title = j ? L(j.nom) : id === "r" && RUB[page] ? L(RUB[page].nom) : L("On joue à quoi ?|What shall we play?");
  if (neuf) scrollTo(0, 0);
  if (derniereVue !== null && (dedans || neuf)) {
    const m = k && k[0] && [...app.querySelectorAll("[data-a]")].find(b => b.dataset.a === k[0] && b.dataset.v === k[1] && !b.disabled), c = m || app.querySelector("h1,h2");
    if (c) { if (!m) c.tabIndex = -1; c.focus({preventScroll:true}); }
  }
  derniereVue = cle;
  const dit = app.querySelector("[data-dit]"), an = document.getElementById("annonce"); an.textContent = dit ? dit.textContent : "";
  chrono(); garder();
}
function chrono() { const e = document.getElementById("chrono"); if (e && S.G && S.G.finT) { const s = Math.max(0, Math.ceil((S.G.finT - Date.now()) / 1000)); e.textContent = s > 99 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : s; e.classList.toggle("vite", s <= 10); } }
setInterval(() => {
  const j = cur(), G = S.G;
  if (G && G.finT && Date.now() >= G.finT && route()[1] === "jeu") { E[jeu(G.id).moteur].temps(G); dessiner(); } else chrono();
  if (Z.on) {
    if (!j || !["chaise", "statues"].includes(j.id) || route()[1] !== "jeu") return couper();
    if (Z.creux.length && Date.now() > Z.creux[0]) { Z.creux.shift(); if (Z.bus) { const g = Z.bus.gain, t = ac.currentTime; g.setValueAtTime(.05, t); g.setValueAtTime(.8, t + .7); } }
    if (Date.now() >= Z.stop) { couper(); if (S.son === "perso") bip(); G.phase = "assis"; dessiner(); }
  }
}, 100);
app.addEventListener("click", e => {
  const l = e.target.closest("a.retour"); if (l) { e.preventDefault(); return remonter(l.getAttribute("href")); }
  const b = e.target.closest("[data-a]"); if (!b || b.disabled) return;
  if (route()[1] === "jeu" && Date.now() - change < delai) return; // double appui
  const a = b.dataset.a; msg = "";
  if (a !== "montrer" && a !== "anvoir" && a !== "lang") montre = false;
  A[a](b.dataset.v);
  if (a !== "choisir" && a !== "lang") choix = null;
  dessiner();
});
app.addEventListener("submit", e => {
  e.preventDefault(); msg = "";
  const j = cur(), val = i => document.getElementById(i).value.trim();
  if (e.target.id === "ajout") {
    const l = S.noms[j.id] = S.noms[j.id] || [], doubles = [];
    val("nom").split(/[,;\n]+/).map(x => x.trim().slice(0, 20)).filter(Boolean).forEach(n => l.some(x => x.toLowerCase() === n.toLowerCase()) ? doubles.push(n) : l.push(n));
    if (doubles.length) msg = `${doubles.join(", ")} : ${L("déjà dans la liste. Ajoutez une initiale.|already in the list. Add an initial.")}`;
    if (j.id === "pharisien") regleRoles();
    document.getElementById("nom").value = ""; dessiner(); document.getElementById("nom").focus();
  } else if (e.target.id === "paire") {
    const a = val("m1").replace(/[|/]/g, " "), b = val("m2").replace(/[|/]/g, " ");
    if (a && b && a.toLowerCase() !== b.toLowerCase() && !S.perso.includes(a + "/" + b)) S.perso.push(a + "/" + b);
    ["m1", "m2"].forEach(i => document.getElementById(i).value = ""); dessiner();
  }
});
addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && S.G) eveil(); });
addEventListener("hashchange", () => { lier(); montre = false; orga = false; choix = null; msg = ""; dessiner(); });
