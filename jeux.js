"use strict";
const CLE = "jeux-retraite-v1", app = document.getElementById("app");
const CATS = {tous:"Tous|All", groupe:"Grand groupe|Big group", equipe:"Équipes|Teams", petit:"Petit groupe|Small group", couple:"Couple|Couples", glace:"Brise-glace|Icebreakers", bouger:"Bouger|Active", calme:"Calme|Quiet"};
const NIV = ["Facile|Easy", "Moyen|Medium", "Difficile|Hard", "Mélangé|Mixed"];
const THEMES = {tout:"Tout|Everything", bible:"Bible|Bible", eglise:"Vie d’église|Church life", pays:"Au pays|Cameroon"};
const ROLES = {D:"Disciple|Disciple", E:"Brebis égarée|Lost Sheep", P:"Pharisien|Pharisee"}, POINTS = {D:2, E:5, P:6};

let S = {epreuve:"tout", lang:/^fr/i.test(navigator.language || "fr") ? 0 : 1, n:25, cat:"tous", niv:{}, theme:{}, eq:{}, noms:{}, vus:{}, perso:[], scores:{}, nP:1, nE:0, son:"appli", ange:null, G:null};
try { S = Object.assign(S, JSON.parse(localStorage.getItem(CLE)) || {}); } catch (e) {}
let msg = "", montre = false, choix = null;

// 0 = français, 1 = anglais, 2 = camfranglais (repli sur le français)
const base = () => S.lang === 1 ? 1 : 0;
const L = s => { const p = s.split("|"); return S.lang === 1 ? p[1] ?? p[0] : (S.lang === 2 && typeof CFG !== "undefined" && CFG[p[0].trim()] || p[0]).replace(/ ([?!:»])/g, "\u00a0$1"); };
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) {} };
const esc = t => String(t).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const has = n => Math.floor(Math.random() * n);
const mel = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = has(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const jeu = id => JEUX.find(j => j.id === id);
const bt = (a, txt, cl = "fort", v = "", off) => `<button class="${cl}" data-a="${a}" data-v="${esc(v)}" ${off ? "disabled" : ""}>${esc(L(txt))}</button>`;
const puces = (a, obj, cur) => `<div class="puces">${Object.entries(obj).map(([k, v]) => `<button data-a="${a}" data-v="${k}" aria-pressed="${String(cur) === k}">${esc(L(v))}</button>`).join("")}</div>`;
const pas = (nom, cle, val, min, max) => `<div class="ligne"><h3>${esc(L(nom))}</h3><div class="pas"><button data-a="moins" data-v="${cle}" aria-label="${L("Moins|Less")}" ${val <= min ? "disabled" : ""}>−</button><b>${val}</b><button data-a="plus" data-v="${cle}" aria-label="${L("Plus|More")}" ${val >= max ? "disabled" : ""}>+</button></div></div>`;
const nivDe = id => S.niv[id] ?? 0;

/* ---------- configuration selon le nombre ---------- */
const parts = (n, k) => n % k ? `${Math.floor(n / k)} ${L("ou|or")} ${Math.floor(n / k) + 1}` : String(n / k);
const nbEq = j => Math.max(1, Math.min(6, Math.floor(S.n / 2), Math.max(2, Math.round(S.n / (j.ideal || 6)))));
const ok = j => S.n >= j.min && (j.mode !== "couple" || S.n === 2);
function config(j, n = S.n) {
  if (j.mode === "couple") return n > 3 ? L("À deux. Plusieurs couples peuvent jouer en même temps, un téléphone chacun.|For two. Several couples can play at once, one phone each.") : L("À deux.|For two.");
  if (n < j.min) return L(`Il faut au moins ${j.min} joueurs.|You need at least ${j.min} players.`);
  if (j.mode === "tous") return L(`Tous ensemble, à ${n}.|All ${n} together.`);
  if (j.mode === "groupes") {
    if (n <= j.ideal + 1) return L(`Un seul groupe de ${n}.|One group of ${n}.`);
    const k = Math.round(n / j.ideal) || 1;
    return k < 2 ? L(`Un seul groupe de ${n}.|One group of ${n}.`) : `${k} ${L("groupes de|groups of")} ${parts(n, k)}.`;
  }
  const k = nbEq(j);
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
// Tire n cartes jamais vues ; quand tout est vu, on remélange.
function tirer(id, n) {
  const p = pioche(id); n = Math.min(n, p.length);
  let vus = S.vus[id] || [], libres = mel(p.filter(c => !vus.includes(c)));
  if (libres.length < n) { libres = [...libres, ...mel(p.filter(c => !libres.includes(c)))]; vus = []; }
  const r = libres.slice(0, n);
  S.vus[id] = [...new Set([...vus, ...r])];
  return r;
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
async function eveil() { try { veille = await navigator.wakeLock.request("screen"); } catch (e) {} }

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
const scoresHtml = G => `<ol class="liste">${G.sc.map((s, i) => [s, i]).sort((a, b) => b[0] - a[0]).map(([s, i]) => `<li><span>${L("Équipe|Team")} ${i + 1}</span><b>${s}</b></li>`).join("")}</ol>`;
const finEq = G => {
  const m = Math.max(...G.sc), g = G.sc.flatMap((s, i) => s === m ? [i + 1] : []);
  return `<div class="bande ndop"></div><h2>${G.sc.length < 2 ? L("Partie terminée|Game over") : g.length > 1 ? L("Égalité !|It’s a tie!") : L(`L’équipe ${g[0]} gagne|Team ${g[0]} wins`)}</h2>${scoresHtml(G)}<div class="bas">${G.sc.length > 1 && !G.verse ? bt("tournoi", "Ajouter au tableau des scores|Add to the scoreboard") : ""}${bt("commencer", "Rejouer|Play again")}${bt("fiche", "Retour aux règles|Back to the rules", "doux")}</div>`;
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
      const eq = `${L("Équipe|Team")} ${G.cur + 1}`;
      const ou = j.id === "manches" ? `${L("Manche|Round")} ${G.manche + 1}/3. ${L(REGLE3[G.manche])}. ${G.deck.length} ${L("cartes restantes|cards left")}.` : `${L("Tour|Turn")} ${G.tour + 1}/${G.total}`;
      if (G.phase === "pret") return `<p>${ou}</p><h1>${eq}</h1><p>${L("Un nouveau joueur prend le téléphone. Vous avez|A new player takes the phone. You have")} ${j.secs} ${L("secondes|seconds")}.</p><div class="bas">${bt("go", "Lancer le chrono|Start the clock")}</div>`;
      if (G.phase === "bilan") return `<p>${eq}</p><h1>+${G.got}</h1><p>${G.vide ? L("Toutes les cartes de la manche sont trouvées !|All the cards in this round are done!") : L("Temps écoulé.|Time’s up.")} ${G.derniere && !G.vide ? `${L("La dernière carte était|The last card was")} <b>${j.id === "manches" ? L("remise dans la pioche|put back in the deck") : esc(L(G.derniere).split("=")[0])}</b>.` : ""}</p>${scoresHtml(G)}<div class="bas">${bt("suivante", "Continuer|Continue")}</div>`;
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
      return `<div class="ligne"><span>${L("Équipe|Team")} ${G.i % G.sc.length + 1}</span><span>${G.i + 1}/${G.q.length}, ${pts} pt${pts > 1 ? "s" : ""}</span></div>${t ? `<h3>${L(TITRES[t])}</h3><p class="verset">${esc(c[base()]).replace(/ ([:;!?])/g, "\u00a0$1")}</p>` : `<h2>${esc(c[base()])}</h2>`}<div class="reps">${o.map(k => `<button data-a="repondre" data-v="${k}" class="${r === null ? "" : k === 0 ? "juste" : k === r ? "faux" : "eteint"}" ${r === null ? "" : "disabled"}>${esc(reps[k])}</button>`).join("")}</div>${r === null ? "" : `<p role="status"><b>${r === 0 ? L("Bonne réponse !|Correct!") : L("Raté. La bonne réponse est en jaune.|Wrong. The right answer is in yellow.")}</b> ${esc(c[4 + base()])}</p><div class="bas">${bt("question", G.i + 1 < G.q.length ? "Question suivante|Next question" : "Voir les scores|See the scores")}</div>`}`;
    }
  },
  cartes: {
    debut: j => ({deck:tirer(j.id, 99), i:0}),
    vue: (G, j) => `<p>${L("Carte|Card")} ${G.i + 1}/${G.deck.length}</p>${j.secret && !montre ? `<button class="carte ndop" data-a="montrer"><span>${L("Toucher pour lire en secret|Tap to read in secret")}</span></button>` : `<div class="carte face"><strong class="long">${esc(L(G.deck[G.i]))}</strong></div>`}<div class="bas">${j.secret && montre ? bt("cache", "J’ai lu, je cache|Read it, hide") : ""}${bt("carte", "Carte suivante|Next card")}${bt("fiche", "Terminer|Finish", "doux")}</div>`
  },
  accord: {
    debut: j => ({deck:tirer(j.id, 10), i:0, pts:0}),
    vue: G => G.i >= G.deck.length
      ? `<div class="bande ndop"></div><h1>${G.pts}/${G.deck.length}</h1><p>${G.pts > 7 ? L("Vous vous connaissez par cœur.|You know each other by heart.") : G.pts > 4 ? L("Pas mal. Il reste de quoi parler ce soir.|Not bad. Plenty left to talk about tonight.") : L("Tant mieux : vous avez encore plein de choses à découvrir.|Good news: you still have a lot to discover.")}</p><div class="bas">${bt("commencer", "Rejouer|Play again")}${bt("fiche", "Retour aux règles|Back to the rules", "doux")}</div>`
      : `<p>${G.i + 1}/${G.deck.length}</p><div class="carte face"><strong class="long">${esc(L(G.deck[G.i]))}</strong></div><div class="bas deux">${bt("accord", "Pas d’accord|No match", "doux", 0)}${bt("accord", "D’accord|Match", "fort", 1)}</div>`
  },
  nioui: {
    debut: () => ({phase:"pret", rec:0}),
    vue(G) {
      const d = [45, 60, 90, 60][nivDe("nioui")];
      if (G.phase === "pret") return `<h2>${L("Qui passe sur la chaise ?|Who takes the hot seat?")}</h2><p>${L("Objectif : tenir|Goal: last")} ${d} ${L("secondes|seconds")}.${G.rec ? ` ${L("Record|Best")} : ${G.rec} s.` : ""}</p><div class="bas">${bt("nngo", "Commencer|Start")}</div>`;
      if (G.phase === "bilan") return `<h1>${G.tenu} s</h1><p>${G.gagne ? L("Il a tenu jusqu’au bout. Respect !|Made it to the end. Respect!") : L("Le mot interdit est sorti.|The forbidden word slipped out.")} ${L("Record|Best")} : ${G.rec} s.</p><div class="bas">${bt("nngo", "Joueur suivant|Next player")}${bt("fiche", "Terminer|Finish", "doux")}</div>`;
      return `<div class="ligne"><span>${L("À lire vite|Read it fast")}</span><b id="chrono" class="chrono" role="timer"></b></div><div class="carte face"><strong class="long">${esc(L(G.deck[G.i % G.deck.length]))}</strong></div><div class="bas">${bt("nnq", "Question suivante|Next question")}${bt("perdu", "Il a dit oui ou non !|They said yes or no!", "danger")}</div>`;
    },
    temps(G) { G.phase = "bilan"; G.tenu = G.duree; G.gagne = true; G.rec = Math.max(G.rec, G.tenu); delete G.finT; bip(); }
  },
  chaise: {
    debut: () => ({reste:Math.max(2, S.n), phase:"pret"}),
    vue(G) {
      const r = Math.min(G.reste - 1, G.reste > 15 ? 3 : G.reste > 8 ? 2 : 1);
      if (G.reste < 2) return `<div class="bande ndop"></div><h1>${L("On a un gagnant !|We have a winner!")}</h1><div class="bas">${bt("commencer", "Rejouer|Play again")}${bt("fiche", "Retour aux règles|Back to the rules", "doux")}</div>`;
      if (Z.on) return `<div class="carte ndop"><span>${L("Marchez autour des chaises…|Walk around the chairs…")}</span></div><div class="bas">${bt("chstop", "Annuler ce tour|Cancel this round", "doux")}</div>`;
      if (G.phase === "assis") return `<div class="carte face vide"><strong>${L("ASSIS !|SIT!")}</strong></div><div class="bas">${bt("chsuite", `${r} ${r > 1 ? "joueurs sortent" : "joueur sort"}, continuer|${r} out, continue`)}</div>`;
      return `<p>${G.reste} ${L("joueurs|players")}</p><h1>${G.reste - r} ${L("chaises|chairs").replace(/s$/, G.reste - r > 1 ? "s" : "")}</h1><p>${L(`Il manque ${r} place${r > 1 ? "s" : ""}. Montez le volume.|${r} seat${r > 1 ? "s" : ""} short. Turn up the volume.`)}</p><h3>${L("Musique|Music")}</h3>${puces("son", {appli:"Rythme de l’appli|App beat", perso:"Ma playlist|My playlist"}, S.son)}${S.son === "perso" ? `<p>${L("Lancez votre playlist sur un autre appareil. L’appli sifflera pour dire stop.|Play your playlist on another device. The app will whistle for stop.")}</p>` : ""}<div class="bas">${bt("chgo", "Lancer|Start")}</div>`;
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
      if (G.qui === null) return `<h2>${L("Touche ton prénom|Tap your name")}</h2><p>${L("Seulement le tien. Tu peux revenir le lire plus tard.|Only yours. You can come back and read it later.")} ${t.filter(x => x.vu).length}/${t.length} ${L("ont lu leur carte|have read their card")}.</p><div class="votes">${t.map((x, i) => `<button data-a="anqui" data-v="${i}" class="${x.vu ? "eteint" : ""}">${esc(x.a)}</button>`).join("")}</div><div class="bas">${bt("anfin", "Révéler à la fin du séjour|Reveal at the end of the stay", "doux")}</div>`;
      const x = t[G.qui];
      return `<h2>${esc(x.a)}</h2>${montre ? `<div class="carte face"><div>${L("Tu veilles sur|You look after")}<strong>${esc(x.b)}</strong><p>${L("Ta mission|Your mission")} : ${esc(L(x.m))}.</p></div></div><div class="bas">${bt("ancache", "J’ai lu, je cache|Read it, hide")}</div>` : `${+x.vu ? `<p>${L("Carte déjà lue|Card already read")} : ${+x.vu} ×. ${L("Si ce n’est pas toi, préviens l’organisateur.|If that wasn’t you, tell the organizer.")}</p>` : ""}<button class="carte ndop" data-a="anvoir"><span>${L("Toucher pour lire en secret|Tap to read in secret")}</span></button><div class="bas">${bt("ancache", "Ce n’est pas moi|That’s not me", "doux")}</div>`}`;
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
        const j = G.js[G.dernier], ph = j.role === "P";
        return `<div class="bande ndop"></div><p>${esc(j.nom)}</p><h1>${L(ROLES[j.role])}</h1><p>${ph ? L("Dernière chance : dis le mot des Disciples à voix haute avant de toucher l’écran.|Last chance: say the Disciples’ word aloud before tapping.") : j.role === "D" ? L("Aïe. Vous avez fait sortir un innocent.|Ouch. You voted out an innocent.") : L("Bien vu ! Cette personne n’avait pas le même mot.|Well spotted! They had a different word.")}</p>${ph && montre ? `<div class="carte face basse"><div>${L("Le mot était|The word was")}<strong>${esc(L(G.mots[0]))}</strong></div></div>` : ""}<div class="bas">${!ph ? bt("phsuite", "Continuer|Continue") : !montre ? bt("montrer", "Vérifier le mot|Check the word") : bt("phtrouve", "Trouvé|Got it") + bt("phsuite", "Raté|Missed", "doux")}</div>`;
      }
      const sc = S.noms.pharisien.map(n => [n, S.scores[n] || 0]).sort((a, b) => b[1] - a[1]);
      return `<div class="bande ndop"></div><h2>${G.camp === "D" ? L("Les Disciples gagnent|The Disciples win") : G.camp === "P" ? `${esc(G.gg[0])} ${L("a deviné le mot|guessed the word")}` : L("Ils vous ont bien eus|They fooled you all")}</h2><p>${L("Mot des Disciples|Disciples’ word")} : <b>${esc(L(G.mots[0]))}</b>${G.js.some(j => j.role === "E") ? `<br>${L("Mot de la Brebis égarée|Lost Sheep’s word")} : <b>${esc(L(G.mots[1]))}</b>` : ""}</p><ul class="liste">${G.js.map(j => `<li><span>${esc(j.nom)}</span><span class="role">${L(ROLES[j.role])}${G.gg.includes(j.nom) ? ", +" + POINTS[j.role] : ""}</span></li>`).join("")}</ul><h3>${L("Classement|Ranking")}</h3><ol class="liste">${sc.map(([n, s]) => `<li><span>${esc(n)}</span><b>${s}</b></li>`).join("")}</ol><div class="bas">${bt("commencer", "Rejouer|Play again")}${bt("fiche", "Changer les joueurs|Change players", "doux")}${bt("zero", "Remettre les scores à zéro|Reset scores", "doux")}</div>`;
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
const PAPIER = ["quisuisje", "chasse", "verites", "coeur", "connais", "quideux", "temoignages", "relais", "karaoke"];
const SECRET = ["quisuisje", "chasse"];
let orga = false;

/* ---------- pages ---------- */
const langue = () => `<div class="langue" role="group" aria-label="Langue / Language">${["Français", "English", "Camfranglais"].map((l, i) => `<button data-a="lang" data-v="${i}" aria-pressed="${S.lang === i}">${l}</button>`).join("")}</div>`;
const rang = (j, i) => `<li><a href="#${j.id}">${image(j.id)}<span><strong>${i === null ? "" : `<b class="rang">${i + 1}</b> `}${esc(L(j.nom))}</strong><span>${esc(L(j.pitch))}</span><small>${esc(config(j))} ${j.duree.replace(" ", "\u00a0")}${/h/.test(j.duree) ? "" : "\u00a0min"}.</small></span></a></li>`;
function fiche(j) {
  const m = j.moteur, noms = S.noms[j.id] || [], parNoms = ["pharisien", "ange", "binomes"].includes(m);
  const maxImp = Math.max(1, Math.floor((noms.length - 1) / 2)), assez = !parNoms || noms.length >= 3;
  const cfg = [["Joueurs|Players", config(j)], ["Durée|Time", j.duree + (/h/.test(j.duree) ? "" : " min")], ["Matériel|You need", L(j.mat)], ["À préparer|To prepare", L(j.prep)]];
  return `<div class="ligne haut"><a href="#" class="retour">${L("Accueil|Home")}</a>${langue()}</div>${image(j.id)}<h1>${esc(L(j.nom))}</h1><p>${esc(L(j.pitch))}</p>
  <h3>${L("Configuration pour|Setup for")} ${j.mode === "couple" ? 2 : S.n}</h3><dl>${cfg.map(([a, b]) => `<div><dt>${L(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
  <h3>${L("Les règles|Rules")}</h3><ol class="regles">${j.regles.map(r => `<li>${esc(L(r))}</li>`).join("")}</ol>
  <h3>${L("Niveau de difficulté|Difficulty")}</h3>${puces("niv", ["nioui", "chaise", "statues", "bingo"].includes(m) ? NIV.slice(0, 3) : NIV, nivDe(j.id))}<p class="note">${esc(L(j.niv[nivDe(j.id)] || "Un peu de tout|A bit of everything"))}</p>
  ${j.id === "versets" ? `<h3>${L("Épreuve|Challenge")}</h3>${puces("epreuve", EPREUVES, S.epreuve)}` : ""}
  ${THEMABLES[j.id] ? `<h3>${L("Thème|Theme")}</h3>${puces("theme", Object.fromEntries(THEMABLES[j.id].map(t => [t, THEMES[t]])), S.theme[j.id] || "tout")}` : ""}
  ${["tour", "quiz", "minute", "ordre"].includes(m) || (m === "devine" && !j.solo) ? pas("Équipes|Teams", "eq", S.eq[j.id] || nbEq(j), 1, 6) : ""}
  ${parNoms ? `<h3>${L("Qui joue ?|Who is playing?")}</h3><form class="ligne" id="ajout"><input id="nom" autocomplete="off" placeholder="${L("Prénoms, séparés par des virgules|Names, separated by commas")}" aria-label="${L("Prénoms|Names")}"><button class="fort court">${L("Ajouter|Add")}</button></form><p role="status" class="note">${esc(msg) || (noms.length < 3 ? L("Il faut au moins 3 prénoms.|You need at least 3 names.") : m === "pharisien" && noms.length > 12 ? `${noms.length} : ${L("ce sera long. Faites plusieurs groupes, un téléphone chacun.|this will be long. Make several groups, one phone each.")}` : `${noms.length} ${L("joueurs|players")}`)}</p><div class="puces">${noms.map((n, i) => `<button data-a="retirer" data-v="${i}" aria-label="${L("Retirer|Remove")} ${esc(n)}">${esc(n)} ×</button>`).join("")}</div>` : ""}
  ${m === "pharisien" && assez ? `${pas("Pharisiens|Pharisees", "nP", S.nP, S.nE ? 0 : 1, S.nP + S.nE >= maxImp ? S.nP : 9)}${pas("Brebis égarées|Lost Sheep", "nE", S.nE, S.nP ? 0 : 1, S.nP + S.nE >= maxImp ? S.nE : 9)}` : ""}
  ${m === "pharisien" ? `<details><summary>${L("Ajouter vos propres mots|Add your own words")}</summary><form id="paire"><input id="m1" maxlength="30" placeholder="${L("Premier mot|First word")}" aria-label="${L("Premier mot|First word")}"><input id="m2" maxlength="30" placeholder="${L("Mot proche|Similar word")}" aria-label="${L("Mot proche|Similar word")}"><button class="doux">${L("Ajouter la paire|Add the pair")}</button></form><p class="note">${S.perso.length ? `${S.perso.length} ${L("paires ajoutées. Elles restent cachées : celui qui les a écrites devrait animer, pas jouer.|pairs added. They stay hidden: whoever wrote them should host, not play.")}` : L("Celui qui écrit les mots devrait animer, pas jouer.|Whoever writes the words should host, not play.")}</p>${S.perso.length ? bt("oublier", "Effacer ces mots|Delete these words", "doux") : ""}</details>` : ""}
  <div class="bas">${m === "chasse" ? bt("imprimer", "Voir et imprimer les indices|View and print the clues") : `${S.G && S.G.id === j.id && S.G.phase !== "fin" && m !== "ange" ? bt("reprendre", "Reprendre la partie|Resume game", "doux") : ""}${m === "ange" && S.ange ? bt("anouvre", "Ouvrir le tirage en cours|Open the current draw") + bt("commencer", "Refaire le tirage|Draw again", "doux", "", !assez) : bt("commencer", m === "ange" || m === "binomes" ? "Faire le tirage|Draw names" : "Jouer|Play", "fort", "", !assez)}${!PAPIER.includes(j.id) ? "" : bt("imprimer", "Version papier|Paper version", "doux")}`}</div>`;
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
const route = () => location.hash.slice(1).split("/");
const cur = () => jeu(route()[0]);
const aller = h => { location.hash = h; };
const bornes = {n:[2, 40], eq:[1, 6], nP:[0, 9], nE:[0, 9]};
function bouge(k, d) {
  const j = cur(), [a, b] = bornes[k], lim = x => Math.min(b, Math.max(a, x));
  if (k === "eq") S.eq[j.id] = lim((S.eq[j.id] || nbEq(j)) + d); else S[k] = lim(S[k] + d);
  if (k === "n") S.eq = {};
}
const A = {
  lang: v => S.lang = +v, cat: v => S.cat = v, moins: k => bouge(k, -1), plus: k => bouge(k, 1),
  niv: v => S.niv[cur().id] = +v, theme: v => S.theme[cur().id] = v, son: v => S.son = v, epreuve: v => S.epreuve = v,
  fiche: () => aller(S.G.id), accueil: () => aller(""), imprimer: () => aller(cur().id + "/papier"), print: () => window.print(), cache() {}, orga: () => orga = true, fichecur: () => aller(cur().id),
  retirer: v => { S.noms[cur().id].splice(+v, 1); if (cur().id === "pharisien") regleRoles(); }, oublier() { if (confirm(L("Effacer vos mots ajoutés ?|Delete your added words?"))) S.perso = []; },
  commencer() {
    const j = cur();
    if (j.id === "ange" && S.ange && !confirm(L("Effacer le tirage en cours ?|Erase the current draw?"))) return;
    couper(); S.G = {id:j.id, ...E[j.moteur].debut(j)}; audio(); eveil(); aller(j.id + "/jeu");
  },
  reprendre: () => { eveil(); aller(cur().id + "/jeu"); },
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
  carte() { const G = S.G; if (++G.i >= G.deck.length) { G.i = 0; G.deck = mel(G.deck); } },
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
  anouvre() { S.G = {id:"ange", qui:null}; aller("ange/jeu"); },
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

let derniereVue = "";
function dessiner() {
  const [id, page] = route(), j = jeu(id);
  let h, cle = location.hash;
  if (!j) { h = pages(id, page); if (id === "aide") cle += S.aide.e; }
  else if (page === "papier" && PAPIER.includes(id)) h = papier(j);
  else if (page === "jeu" && S.G && S.G.id === id && (id !== "ange" || S.ange)) { h = `<div class="ligne haut"><a href="#${id}" class="retour">${L("Quitter|Leave")}</a>${langue()}</div>` + E[j.moteur].vue(S.G, j); cle += [S.G.phase, S.G.tour, S.G.i, S.G.qui, montre].join(); }
  else h = fiche(j);
  app.innerHTML = h;
  document.documentElement.lang = S.lang === 1 ? "en" : "fr";
  document.title = j ? L(j.nom) : id === "r" && RUB[page] ? L(RUB[page].nom) : L("On joue à quoi ?|What shall we play?");
  if (cle !== derniereVue) scrollTo(0, 0);
  derniereVue = cle;
  chrono(); garder();
}
function chrono() { const e = document.getElementById("chrono"); if (e && S.G && S.G.finT) { const s = Math.max(0, Math.ceil((S.G.finT - Date.now()) / 1000)); e.textContent = s; e.classList.toggle("vite", s <= 10); } }
setInterval(() => {
  const j = cur(), G = S.G;
  if (G && G.finT && Date.now() >= G.finT) { E[jeu(G.id).moteur].temps(G); dessiner(); } else chrono();
  if (Z.on) {
    if (!j || !["chaise", "statues"].includes(j.id) || route()[1] !== "jeu") return couper();
    if (Z.creux.length && Date.now() > Z.creux[0]) { Z.creux.shift(); if (Z.bus) { const g = Z.bus.gain, t = ac.currentTime; g.setValueAtTime(.05, t); g.setValueAtTime(.8, t + .7); } }
    if (Date.now() >= Z.stop) { couper(); if (S.son === "perso") bip(); G.phase = "assis"; dessiner(); }
  }
}, 100);
app.addEventListener("click", e => {
  const b = e.target.closest("[data-a]"); if (!b || b.disabled) return;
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
    dessiner(); document.getElementById("nom").focus();
  } else if (e.target.id === "paire") {
    const a = val("m1").replace(/[|/]/g, " "), b = val("m2").replace(/[|/]/g, " ");
    if (a && b && a.toLowerCase() !== b.toLowerCase() && !S.perso.includes(a + "/" + b)) S.perso.push(a + "/" + b);
    dessiner();
  }
});
addEventListener("hashchange", () => { montre = false; orga = false; choix = null; msg = ""; dessiner(); });
