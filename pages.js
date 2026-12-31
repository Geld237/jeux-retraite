"use strict";
/* ---------- pioches et moteurs des nouveaux jeux ---------- */
Object.assign(DECKS, {
  interdits: () => [INTERDITS], emojis: () => [EMOJIS], patate: () => [PATATE], quiadit: () => [QUIADIT], bingo: () => [[BINGO, [], []]], preferes: () => [PREFERES],
  minute: () => [MINUTE], vraifaux: () => [VF], culture: () => [CULTURE], impro: () => [IMPRO], proche: () => [NOMBRES], actionverite: () => [AV.verite, AV.defi],
  oreille: () => [OREILLE], bac: () => [BAC], ordre: () => [ORDRES], intrus: () => [INTRUS], histoire: () => [PAYS, PERSONNES], adeux: () => [DEUX], binomes: () => [PRIERES]
});
PAPIER.push("preferes", "impro", "adeux", "bingo");
TITRES.dit = "Qui parle ?|Who is speaking?";
const niveauDe = (id, c) => Math.max(0, DECKS[id]()[0].findIndex(l => l.includes(c)));
const finSolo = titre => `<div class="bande ndop"></div><h1>${L(titre)}</h1><div class="bas">${suite()}</div>`;
const equipes = (a, G) => `<div class="votes">${G.sc.map((_, i) => `<button data-a="${a}" data-v="${i}">${esc(eqNom(i))}</button>`).join("")}</div>`;
const cote = j => S.niv[j] === 2 ? 16 : S.niv[j] === 1 ? 16 : 9;
const lignesBingo = x => { const k = Math.sqrt(x.length), r = [...Array(k).keys()]; return [...r.map(i => r.map(c => i * k + c)), ...r.map(c => r.map(i => i * k + c)), r.map(i => i * k + i), r.map(i => i * k + k - 1 - i)].filter(l => l.every(i => x[i])).length; };

Object.assign(E, {
  devine: {
    debut: j => ({sc:Array(j.solo ? 1 : S.eq[j.id] || nbEq(j)).fill(0), deck:tirer(j.id, 12), i:0, vu:false}),
    vue(G, j) {
      if (G.i >= G.deck.length) return j.solo ? finSolo("Bravo aux derniers debout !|Well done, last ones standing!") : finEq(G);
      const [q, a] = L(G.deck[G.i]).split("=");
      return `<p>${G.i + 1}/${G.deck.length}</p><div class="carte face"><div><strong class="${j.id === "emojis" ? "emo" : "long"}">${esc(q)}</strong>${G.vu ? `<p class="rep">${esc(a)}</p>` : ""}</div></div>
      <div class="bas">${!G.vu ? bt("devoile", "Voir la réponse|See the answer") : j.solo ? bt("devsuite", "Suivant|Next", "fort", -1) : `<h3>${L("Qui marque le point ?|Who scores?")}</h3>${equipes("devsuite", G)}${bt("devsuite", "Personne|Nobody", "doux", -1)}`}</div>`;
    }
  },
  patate: {
    debut: j => ({deck:paquet(j.id), i:0, phase:"pret"}),
    vue(G) {
      if (G.phase === "boum") return `<div class="carte face vide" data-dit><strong>${L("BRÛLÉ !|BURNED!")}</strong></div><p>${L("Celui qui tient le téléphone a perdu cette manche.|Whoever is holding the phone loses this round.")}</p><div class="bas">${bt("patsuite", "Thème suivant|Next topic")}${bt("fiche", "Terminer|Finish", "doux")}</div>`;
      return `<h3>${L("Le thème|The topic")}</h3><div class="carte face"><strong>${esc(L(G.deck[G.i]))}</strong></div>${G.phase === "joue" ? `<p>${L("Dis un mot et passe vite !|Say a word and pass it on!")}</p>` : `<div class="bas">${bt("patgo", "Allumer la mèche|Light the fuse")}${bt("patsuite", "Autre thème|Another topic", "doux")}</div>`}`;
    },
    temps(G) { G.phase = "boum"; delete G.finT; if (audio()) { note(180, ac.currentTime, .9, .8, "sawtooth", 40); note(90, ac.currentTime, .9, .8, "square", 30); } if (navigator.vibrate) navigator.vibrate([300, 80, 500]); }
  },
  bingo: {
    debut: () => ({c:mel(BINGO).slice(0, cote("bingo")), x:[], n:S.niv.bingo === 2 ? 2 : 1}),
    vue(G) {
      const x = G.c.map((_, i) => !!G.x[i]), f = lignesBingo(x), k = Math.sqrt(G.c.length);
      return `${f >= G.n ? `<h1>BINGO !</h1><p>${L("Crie-le fort, et présente les gens de ta ligne.|Shout it out, and introduce the people in your line.")}</p>` : `<h2>${L("Trouve quelqu’un qui…|Find someone who…")}</h2>`}<div class="grille" style="grid-template-columns:repeat(${k},1fr)">${G.c.map((t, i) => `<button data-a="bincoche" data-v="${i}" aria-pressed="${x[i]}">${esc(L(t))}</button>`).join("")}</div><div class="bas">${bt("commencer", "Nouvelle grille|New grid", "doux")}</div>`;
    }
  },
  minute: {
    debut(j) { const n = S.eq[j.id] || nbEq(j), d = tirer(j.id, n * 3); return {sc:Array(n).fill(0), i:0, deck:d.slice(0, d.length - d.length % n), phase:"pret"}; },
    vue(G) {
      if (G.i >= G.deck.length) return finEq(G);
      const p = niveauDe("minute", G.deck[G.i]) + 1;
      return `<div class="ligne"><span>${esc(eqNom(G.i % G.sc.length))}, ${p} pt${p > 1 ? "s" : ""}</span>${G.phase === "joue" ? `<b id="chrono" class="chrono" role="timer"></b>` : `<span>${G.i + 1}/${G.deck.length}</span>`}</div><div class="carte face"><strong class="long">${esc(L(G.deck[G.i]))}</strong></div>
      ${G.phase === "pret" ? `<div class="bas">${bt("mingo", "Lancer la minute|Start the minute")}</div>` : `${G.phase === "bilan" ? `<p data-dit>${L("Temps écoulé.|Time’s up.")}</p>` : ""}<div class="bas deux">${bt("minfin", "Raté|Missed", "doux", 0)}${bt("minfin", "Réussi|Done", "fort", p)}</div>`}`;
    },
    temps(G) { G.phase = "bilan"; delete G.finT; bip(); }
  },
  verite: {
    debut: () => ({phase:"choix", vus:[]}),
    vue: G => G.phase === "choix"
      ? `<h1>${L("Vérité ou défi ?|Truth or dare?")}</h1><div class="bas">${bt("avtire", "Vérité|Truth", "fort", "verite")}${bt("avtire", "Défi|Dare", "fort", "defi")}${bt("fiche", "Terminer|Finish", "doux")}</div>`
      : `<p>${G.quoi === "defi" ? L("Défi|Dare") : L("Vérité|Truth")}</p><div class="carte face"><strong class="long">${esc(L(G.carte))}</strong></div><div class="bas">${bt("avsuite", "Joueur suivant|Next player")}${bt("avtire", "Passer, autre carte|Skip, another card", "doux", G.quoi)}</div>`
  },
  statues: {
    debut: () => ({phase:"pret", m:1}),
    vue: G => Z.on ? `<div class="carte ndop"><span>${L("Dansez…|Dance…")}</span></div><div class="bas">${bt("chstop", "Annuler ce tour|Cancel this round", "doux")}</div>`
      : G.phase === "assis" ? `<div class="carte face vide" data-dit><strong>${L("STATUE !|FREEZE!")}</strong></div><p>${L("Ceux qui bougent sortent.|Those who move are out.")}</p><div class="bas">${bt("stsuite", "On redanse|Dance again")}${bt("fiche", "On a un gagnant|We have a winner", "doux")}</div>`
      : `<p>${L("Manche|Round")} ${G.m}</p><h1>${L("Tout le monde sur la piste|Everyone on the dance floor")}</h1><h3>${L("Musique|Music")}</h3>${puces("son", {appli:"Rythme de l’appli|App beat", perso:"Ma playlist|My playlist"}, S.son)}<div class="bas">${bt("chgo", "Lancer|Start")}</div>`
  },
  bac: {
    debut: () => ({phase:"pret", lettres:mel([..."ABCDEFGHIJLMNOPRST"]), i:0, cats:tirer("bac", 6)}),
    vue(G) {
      const l = `<ul class="liste">${G.cats.map(c => `<li><span>${esc(L(c))}</span></li>`).join("")}</ul>`;
      if (G.phase === "pret") return `<h2>${L("Recopiez les six catégories|Copy down the six categories")}</h2>${l}<div class="bas">${bt("bacgo", "Tirer une lettre|Draw a letter")}${bt("baccats", "Autres catégories|Other categories", "doux")}</div>`;
      return `<div class="ligne"><b class="lettre">${G.lettres[G.i]}</b>${G.phase === "joue" ? `<b id="chrono" class="chrono" role="timer"></b>` : ""}</div>${G.phase === "bilan" ? `<h2 data-dit>${L("Stylos posés !|Pens down!")}</h2><p>${L("Lisez à tour de rôle. Mot unique : 2 points, mot partagé : 1 point.|Read out in turn. Unique word: 2 points, shared word: 1 point.")}</p>` : ""}${l}<div class="bas">${G.phase === "joue" ? bt("bacstop", "Quelqu’un a fini|Someone is done") : bt("bacgo", "Lettre suivante|Next letter") + bt("fiche", "Terminer|Finish", "doux")}</div>`;
    },
    temps(G) { G.phase = "bilan"; delete G.finT; bip(); }
  },
  ordre: {
    debut(j) { const n = S.eq[j.id] || nbEq(j), d = tirer(j.id, n * 3); return {sc:Array(n).fill(0), i:0, deck:d.slice(0, d.length - d.length % n), mel:mel([0, 1, 2, 3]), sel:[], vu:false}; },
    vue(G) {
      if (G.i >= G.deck.length) return finEq(G);
      const t = L(G.deck[G.i]).split(">"), bons = G.sel.filter((x, i) => x === i).length;
      return `<div class="ligne"><span>${esc(eqNom(G.i % G.sc.length))}</span><span>${G.i + 1}/${G.deck.length}</span></div><h2>${L("Du premier au dernier|From first to last")}</h2><div class="reps">${G.mel.map(k => { const r = G.sel.indexOf(k); return `<button data-a="ordtape" data-v="${k}" class="${G.vu ? r === k ? "juste" : "faux" : r >= 0 ? "pris" : ""}" ${G.vu ? "disabled" : ""}>${r >= 0 ? `<b>${r + 1}.</b> ` : ""}${esc(t[k])}</button>`; }).join("")}</div>
      ${G.vu ? `<p role="status"><b>${bons === 4 ? L("Parfait, 3 points !|Perfect, 3 points!") : bons === 2 ? L("Deux bien placés, 1 point.|Two in place, 1 point.") : L("Pas cette fois.|Not this time.")}</b></p><ol class="regles">${t.map(x => `<li>${esc(x)}</li>`).join("")}</ol><div class="bas">${bt("ordsuite", "Continuer|Continue")}</div>` : `<div class="bas deux">${bt("ordzero", "Annuler|Undo", "doux", "", !G.sel.length)}${bt("ordok", "Valider|Confirm", "fort", "", G.sel.length < 4)}</div>`}`;
    }
  },
  binomes: {
    debut() { const l = mel(S.noms.binomes), g = []; while (l.length) g.push(l.splice(0, l.length === 3 ? 3 : 2)); const p = tirer("binomes", 99); return {g, p:g.map((_, i) => p[i % p.length])}; },
    vue: G => `<h2>${L("Les binômes|The pairs")}</h2><ul class="liste">${G.g.map((x, i) => `<li><span><b>${esc(x.join(", "))}</b><br>${esc(L(G.p[i]))}.</span></li>`).join("")}</ul><div class="bas">${bt("commencer", "Refaire le tirage|Draw again", "doux")}${bt("fiche", "Terminer|Finish", "doux")}</div>`
  }
});

Object.assign(A, {
  devoile: () => S.G.vu = true,
  devsuite(v) { const G = S.G; if (+v >= 0) G.sc[+v]++; G.vu = false; G.i++; },
  patgo() { audio(); const [a, b] = [[30, 60], [20, 45], [12, 30], [15, 50]][nivDe("patate")]; S.G.phase = "joue"; S.G.finT = Date.now() + (a + Math.random() * (b - a)) * 1000; },
  patsuite() { const G = S.G; G.i = (G.i + 1) % G.deck.length; marquer(G.id, [G.deck[G.i]]); G.phase = "pret"; },
  bincoche(v) { const G = S.G; G.x[+v] = !G.x[+v]; if (lignesBingo(G.c.map((_, i) => !!G.x[i])) === G.n && G.x[+v] && navigator.vibrate) navigator.vibrate(300); },
  mingo() { audio(); S.G.phase = "joue"; S.G.finT = Date.now() + 60000; },
  minfin(v) { const G = S.G; G.sc[G.i % G.sc.length] += +v; G.i++; G.phase = "pret"; delete G.finT; },
  avtire(v) { const G = S.G, l = nivDe("actionverite"), p = l === 3 ? AV[v].flat() : AV[v][l]; let r = p.filter(c => !G.vus.includes(c)); if (!r.length) { G.vus = G.vus.filter(c => !p.includes(c)); r = p; } G.carte = r[has(r.length)]; G.vus.push(G.carte); G.quoi = v; G.phase = "carte"; },
  avsuite: () => S.G.phase = "choix",
  stsuite() { S.G.phase = "pret"; S.G.m++; },
  bacgo() { audio(); const G = S.G; if (G.phase !== "pret") G.i = (G.i + 1) % G.lettres.length; G.phase = "joue"; G.finT = Date.now() + [120, 90, 60, 90][nivDe("bac")] * 1000; },
  bacstop() { S.G.phase = "bilan"; delete S.G.finT; }, baccats: () => S.G.cats = tirer("bac", 6),
  ordtape(v) { const s = S.G.sel, i = s.indexOf(+v); i < 0 ? s.push(+v) : s.splice(i, 1); }, ordzero: () => S.G.sel = [],
  ordok() { const G = S.G, b = G.sel.filter((x, i) => x === i).length; G.vu = true; G.sc[G.i % G.sc.length] += b === 4 ? 3 : b === 2 ? 1 : 0; },
  ordsuite() { const G = S.G; G.i++; G.vu = false; G.sel = []; G.mel = mel([0, 1, 2, 3]); },
  // Tableau du séjour
  tournoi() { const G = S.G; if (G.verse) return; G.sc.forEach((p, i) => { S.tournoi[i] = S.tournoi[i] || {nom:"", pts:0}; S.tournoi[i].pts += p; }); G.verse = true; aller("scores"); },
  ptsplus: v => S.tournoi[+v].pts++, ptsmoins: v => S.tournoi[+v].pts--, ptscinq: v => S.tournoi[+v].pts += 5,
  eqretire(v) { if (confirm(L("Retirer cette équipe ?|Remove this team?"))) S.tournoi.splice(+v, 1); },
  ptszero() { if (confirm(L("Remettre tous les scores à zéro ?|Reset all scores?"))) S.tournoi.forEach(t => t.pts = 0); },
  // Aide au choix
  aide() { S.aide = {}; aller("aide/1"); }, aideback: () => remonter("#aide/" + (S.aide.e - 1)), aidenb: () => aller("aide/2"),
  aidqui(v) { const n = {amis:6, groupe:25}[v]; if (!n) return aller("r/" + v); if (S.aide.qui !== v && (v === "amis" ? S.n > 12 : S.n < 8)) { S.n = n; S.eq = {}; } S.aide.qui = v; },
  aidrep(v) { const Q = S.aide, k = ["", "", "envie", "temps", "mat"][Q.e]; Q[k] = k === "envie" ? v : +v; aller("aide/" + (Q.e + 1)); },
  hasard() { const l = JEUX.filter(j => ok(j) && j.id !== S.dernier); const j = l[has(l.length)]; S.dernier = j.id; aller(j.id); },
  // Programme
  duree: v => { S.prog.d = v; }, change: v => S.prog.k[v] = (S.prog.k[v] || 0) + 1, fait: v => S.prog.f[v] = !S.prog.f[v],
  progzero() { if (confirm(L("Tout décocher ?|Untick everything?"))) S.prog.f = {}; }
});

/* ---------- rubriques ---------- */
const RUB = {
  glace: {img:"bingo", nom:"Faire connaissance|Get to know each other", mot:"Pour les premières heures|For the first hours", txt:"Les gens arrivent, certains ne se sont jamais vus. Ces jeux font parler tout le monde sans mettre personne mal à l’aise.|People arrive, and some have never met. These games get everyone talking without putting anyone on the spot.", quand:"À l’arrivée, au petit déjeuner, au début d’un groupe.|On arrival, at breakfast, when a group starts."},
  rire: {img:"nioui", nom:"Rire et se lâcher|Laugh and let go", mot:"Mentir un peu, rire beaucoup|Bluff a little, laugh a lot", txt:"Du bluff et des téléphones qui sonnent au mauvais moment. Les règles tiennent en une minute.|Bluffing and phones that ring at the wrong time. The rules take one minute.", quand:"Après le repas du soir, ou dès que l’ambiance retombe.|After dinner, or whenever the mood drops."},
  equipe: {img:"manches", nom:"Deviner en équipes|Team guessing", mot:"De la compétition, sans dispute|Competition without quarrels", txt:"Chaque équipe a son tour, ses points et sa mauvaise foi. L’appli compte et tient le chrono.|Each team gets its turn, its points and its excuses. The site keeps score and time.", quand:"Pour la grande soirée, ou un après-midi entier.|For the big evening, or a whole afternoon."},
  savoir: {img:"versets", nom:"Quiz Bible et Cameroun|Bible and Cameroon quizzes", mot:"Versets, récits et Cameroun|Verses, stories and Cameroon", txt:"Des centaines de questions, avec la référence à chaque réponse. On apprend en jouant, même quand on perd.|Hundreds of questions, with the reference for each answer. You learn while playing, even when you lose.", quand:"Juste après un enseignement, ou avant le dîner.|Right after a teaching, or before dinner."},
  bouger: {img:"relais", nom:"Bouger|Get moving", mot:"Pour réveiller tout le monde|To wake everyone up", txt:"Courir, danser, se figer, chercher. De quoi secouer un groupe assis depuis deux heures.|Run, dance, freeze, search. Just what a group needs after two hours of sitting.", quand:"Après le déjeuner, ou entre deux enseignements.|After lunch, or between two teachings."},
  creer: {img:"karaoke", nom:"Chanter, jouer, créer|Sing, act, create", mot:"Pour les artistes, et les autres|For artists, and everyone else", txt:"Fredonner, dessiner, improviser, modeler. Le talent n’est pas demandé, c’est même plus drôle sans.|Hum, draw, improvise, sculpt. No talent needed, and it is funnier without.", quand:"En soirée, avec un public assis en demi-cercle.|In the evening, with the audience in a half circle."},
  calme: {img:"temoignages", nom:"Se poser|Slow down", mot:"Des moments plus vrais|More honest moments", txt:"Écouter quelqu’un qui traverse une épreuve, témoigner, prier. Rien à gagner ici.|Listen to someone going through a trial, share, pray. Nothing to win here.", quand:"Le soir, la dernière nuit, ou au bord de l’eau.|In the evening, on the last night, or by the water."},
  couple: {img:"nousdeux", nom:"En couple|As a couple", mot:"Du temps rien qu’à deux|Time for just the two of you", txt:"Pour rire l’un de l’autre, se redécouvrir et se dire ce qu’on oublie de dire.|To laugh at each other, rediscover each other and say what goes unsaid.", quand:"Pendant un temps libre, une promenade, un dîner.|During free time, a walk, a dinner."},
  solo: {img:"defi", nom:"Seul|On your own", mot:"", txt:"Un quiz, un verset à apprendre ou un moment de silence. Pas besoin des autres.|A quiz, a verse to learn or a moment of silence. No one else needed.", quand:"Pendant un temps libre, un trajet, ou avant de dormir.|During free time, a trip, or before bed."},
  petit: {img:"pharisien", nom:"Petit groupe|Small group", mot:"De 3 à 12 autour d’une table|3 to 12 around a table", txt:"Tout le monde parle, tout le monde joue, personne ne regarde. À plus nombreux, faites plusieurs tables.|Everyone talks, everyone plays, nobody just watches. With more people, set up several tables.", quand:"À table, en voiture, à la fin d’un repas.|At the table, in the car, after a meal."},
  groupe: {img:"chaise", nom:"Grand groupe|Big group", mot:"De 12 à 40, tous ensemble|12 to 40, all together", txt:"Des jeux qui tiennent avec beaucoup de monde, en équipes ou tous à la fois.|Games that work with a crowd, in teams or all at once.", quand:"Quand tout le monde est réuni dans la même salle.|When everyone is in the same room."}
};
// Une seule rubrique par jeu. Les trois premiers sont montrés, les autres sont repliés.
const PRINCIPALES = {
  glace: "bingo ange verites preferes actionverite", rire: "pharisien patate nioui impro oreille histoire karaoke",
  equipe: "manches interdits blindtest quisuisje dessin mime pate", savoir: "versets quiz culture emojis quiadit proche bac ordre intrus",
  bouger: "chaise minute chasse vraifaux statues relais", calme: "coeur temoignages binomes",
  couple: "nousdeux connais quideux adeux", solo: "defi serie apprendre motcache moment paires puzzle motsmeles"
};
const dans = c => JEUX.filter(j => j.cats.includes(c));
const va = (j, c) => ok(j) || (["couple", "solo"].includes(c) && j.pour.includes(c));
const enTete = (retour = true, h = "") => `<div class="ligne haut nonimp">${retour ? `<a href="#${h}" class="retour">${h ? L("Retour|Back") : L("Accueil|Home")}</a>` : "<span></span>"}${langue()}</div>`;
const combien = () => pas("Vous êtes combien ?|How many are you?", "n", S.n, 2, 40);
const ul = l => `<ul class="jeux">${l.map(j => rang(j, null)).join("")}</ul>`;
const apart = j => ["solo", "couple"].includes(j.mode);
// Montre les premiers jeux qui vont avec le nombre, replie le reste.
function liste(l, montres, c) {
  const bons = l.filter(j => va(j, c)), autres = l.filter(j => !va(j, c)), haut = bons.slice(0, montres), reste = bons.slice(montres);
  return `${haut.length ? ul(haut) : `<p>${L("Aucun jeu de cette rubrique ne va avec ce nombre.|No game in this section fits that number.")}</p>`}
  ${reste.length ? `<details><summary>${LN(reste.length > 1 ? "Voir {n} autres jeux|See {n} more games" : "Voir un autre jeu|See one more game", {n:reste.length})}</summary>${ul(reste)}</details>` : ""}
  ${autres.some(apart) ? `<details><summary>${L("Seul ou en couple|Solo or as a couple")}</summary>${ul(autres.filter(apart))}</details>` : ""}
  ${autres.some(j => !apart(j)) ? `<details><summary>${L("Pour un autre nombre de joueurs|For a different number of players")}</summary>${ul(autres.filter(j => !apart(j)))}</details>` : ""}`;
}
function accueil() {
  const k = S.dernier && enCours(S.dernier) && S.dernier;
  return `${enTete(false)}<div class="scene">${image("temoignages", "slice")}</div><div class="choisir"><h1>${L("On joue à quoi ?|What shall we play?")}</h1>
  ${k ? `<a class="lien fort" href="#${k}/jeu">${dp(L("Reprendre|Resume"))}${esc(L(jeu(k).nom))}</a>` : ""}${bt("aide", "Aidez-moi à choisir|Help me choose", k ? "doux" : "fort")}
  <a class="lien" href="#r">${L("Choisir par envie|Browse by mood")}</a></div>
  <nav class="sejour"><a href="#tous">${L("Tous les jeux|All games")}</a><a href="#programme">${L("Programme|Program")}</a><a href="#scores">${L("Scores|Scores")}</a></nav>`;
}
const tuiles = l => `<div class="tuiles">${l.map(k => `<a href="#r/${k}">${image(RUB[k].img)}<strong>${esc(L(RUB[k].nom))}</strong></a>`).join("")}</div>`;
const envies = () => `${enTete()}<h1>${L("Vous avez envie de quoi ?|What are you in the mood for?")}</h1><h2 class="sec">${L("Entre amis ou en groupe|With friends or a group")}</h2>${tuiles(["glace", "rire", "equipe", "savoir", "bouger", "calme"])}<h2 class="sec">${L("Seul ou à deux|Alone or as a couple")}</h2>${tuiles(["solo", "couple"])}`;
function rubrique(k) {
  const r = RUB[k], p = PRINCIPALES[k] ? PRINCIPALES[k].split(" ").map(jeu) : dans(k), seul = ["solo", "couple"].includes(k);
  const l = seul ? [...p, ...JEUX.filter(j => j.pour.includes(k) && !p.includes(j))] : p;
  return `${enTete(true, "r")}${image(r.img)}<h1>${esc(L(r.nom))}</h1><p>${esc(L(r.txt))}</p><p class="note">${esc(L(r.quand))}</p>${seul ? "" : combien()}
  ${liste(l, seul ? 99 : 3, k)}`;
}

/* ---------- aide au choix ---------- */
const MATN = {dessin:1, bac:1, proche:1, connais:1, bingo:1, minute:2, chasse:2, relais:2, pate:2, chaise:2, karaoke:2};
const TEMPS = {10:"10 à 15 minutes|10 to 15 minutes", 25:"Une demi-heure|Half an hour", 60:"Une heure ou plus|An hour or more"};
const MATS = {0:"Juste un téléphone|Just a phone", 1:"Du papier et des stylos|Paper and pens", 2:"Tout ce qu’il faut|Whatever is needed"};
const debutMin = j => /h/.test(j.duree) ? 60 : parseInt(j.duree);
const convient = j => debutMin(j) <= S.aide.temps && (MATN[j.id] || 0) <= S.aide.mat;
function conseils() {
  const q = S.aide, c = q.envie, p = (PRINCIPALES[c] || "").split(" "), l = JEUX.filter(j => ok(j) && j.pour.includes(q.qui || "groupe") && (c === "tout" || j.cats.includes(c) || p.includes(j.id)));
  const note = j => (convient(j) ? 0 : 100) + (q.temps === 60 && debutMin(j) < 15 ? 3 : 0) + (p.includes(j.id) ? 0 : 1.5) + JEUX.indexOf(j) / 10;
  l.sort((a, b) => note(a) - note(b));
  return l.filter((j, i) => i === 0 || convient(j)).slice(0, 4);
}
function pageAide(n) {
  const q = S.aide; q.e = Math.min(Math.max(1, +n || 1), !q.qui ? 1 : !q.envie ? 2 : q.temps === undefined ? 3 : q.mat === undefined ? 4 : 5);
  const rep = o => `<div class="reps">${Object.entries(o).map(([k, v]) => `<button data-a="aidrep" data-v="${k}" aria-pressed="${String(q[["", "", "envie", "temps", "mat"][q.e]]) === k}">${esc(L(v))}</button>`).join("")}</div>`;
  const tete = `${enTete()}${q.e < 5 ? `<p class="note">${L("Question|Question")} ${q.e}/4</p><div class="jauge"><i style="width:${q.e * 25}%"></i></div>` : ""}`, retour = `<div class="bas">${bt("aideback", "Question précédente|Previous question", "doux")}</div>`;
  if (q.e === 1) {
    const g = ["amis", "groupe"].includes(q.qui);
    return `${tete}<h1>${L("C’est pour qui ?|Who is it for?")}</h1><div class="reps">${Object.entries(PUBLICS).map(([k, v]) => `<button data-a="aidqui" data-v="${k}" aria-pressed="${q.qui === k}">${esc(L(v))}</button>`).join("")}</div>
    ${g ? `<h2>${L("Vous êtes combien ?|How many are you?")}</h2><div class="pas grand"><button data-a="moins" data-v="n" aria-label="${L("Moins|Less")}" ${S.n <= 2 ? "disabled" : ""}>−</button><b>${S.n}</b><button data-a="plus" data-v="n" aria-label="${L("Plus|More")}" ${S.n >= 40 ? "disabled" : ""}>+</button></div><div class="bas">${bt("aidenb", "Continuer|Continue")}</div>` : ""}`;
  }
  if (q.e === 2) {
    const cles = Object.keys(PRINCIPALES).filter(k => !["solo", "couple"].includes(k) && JEUX.some(j => ok(j) && j.pour.includes(q.qui || "groupe") && (j.cats.includes(k) || (PRINCIPALES[k] || "").split(" ").includes(j.id))));
    return `${tete}<h1>${L("Vous avez envie de quoi ?|What are you in the mood for?")}</h1>${rep({...Object.fromEntries(cles.map(k => [k, RUB[k].nom])), tout:"Peu importe, surprenez-nous|Anything, surprise us"})}${retour}`;
  }
  if (q.e === 3) return `${tete}<h1>${L("Vous avez combien de temps ?|How much time do you have?")}</h1>${rep(TEMPS)}${retour}`;
  if (q.e === 4) return `${tete}<h1>${L("Vous avez quoi sous la main ?|What do you have on hand?")}</h1>${rep(MATS)}${retour}`;
  const [p, ...x] = conseils();
  if (!p) return `${tete}<h1>${L("Rien ne colle parfaitement|Nothing fits perfectly")}</h1><p>${L("Changez d’envie ou de nombre, et ça ira.|Change your mood or number and it will work.")}</p><div class="bas">${bt("aide", "Recommencer|Start again")}</div>`;
  return `${tete}<p class="note">${convient(p) ? L("Je vous conseille|My pick for you") : L("Le plus proche de ce que vous cherchez|The closest match")}</p><a class="choix" href="#${p.id}">${image(p.id)}<h1>${esc(L(p.nom))}</h1><p>${esc(L(p.pitch))}</p><small><b>${esc(pourQui(p))}.</b> ${esc(config(p))} ${duree(p)}. ${esc(L(p.mat))}.</small><span class="fort faux-bt">${L("Voir ce jeu|See this game")}</span></a>
  ${x.length ? `<h2 class="sec">${L("Sinon|Otherwise")}</h2>${ul(x)}` : ""}<div class="bas">${bt("aide", "Recommencer|Start again", "doux")}</div>`;
}

/* ---------- programme du séjour ---------- */
const DUREES = {soir:"Une soirée|One evening", jour:"Une journée|One day", deux:"48 heures|48 hours", trois:"3 jours|3 days"};
const MOMENTS = [
  ["arrivee", "L’arrivée|Arrival", "Briser la glace, lancer les anges.|Break the ice, launch the angels.", "soir jour deux trois", [["ange", "bingo"], ["verites", "bingo", "preferes", "patate"]]],
  ["soir1", "Le premier soir|First evening", "Rire ensemble avant d’être sérieux.|Laugh together before getting serious.", "soir deux trois", [["pharisien", "interdits", "nioui"], ["patate", "oreille", "quisuisje"]]],
  ["matin", "Après l’enseignement du matin|After the morning teaching", "Rester dans la Bible, autrement.|Stay in the Bible, differently.", "jour deux trois", [["versets", "quiadit", "emojis", "ordre"]]],
  ["midi", "Après le déjeuner|After lunch", "Réveiller tout le monde en dix minutes.|Wake everyone up in ten minutes.", "jour deux trois", [["chaise", "statues", "vraifaux", "mime"]]],
  ["aprem", "L’après-midi|Afternoon", "Dehors si le temps le permet.|Outdoors if the weather allows.", "jour deux trois", [["chasse", "relais", "minute"], ["dessin", "culture", "proche"]]],
  ["soiree", "La grande soirée|The big evening", "Les équipes, les points, la mauvaise foi.|Teams, points and excuses.", "deux trois", [["manches", "interdits", "emojis"], ["blindtest", "impro", "karaoke"]]],
  ["matin2", "Le matin du troisième jour|Third morning", "On connaît mieux son voisin, on va plus loin.|You know each other better, so go deeper.", "trois", [["quiz", "ordre", "intrus", "bac"], ["binomes", "preferes"]]],
  ["aprem2", "Le dernier après-midi|Last afternoon", "La revanche des équipes.|The teams’ rematch.", "trois", [["minute", "relais", "culture"], ["impro", "histoire", "pate"]]],
  ["veillee", "La dernière veillée|Last night", "On baisse la lumière et la voix.|Lower the lights and the voices.", "soir jour deux trois", [["temoignages", "binomes"], ["coeur"]]],
  ["depart", "Le départ|Departure", "Chacun devine son ange, puis on révèle tout.|Everyone guesses their angel, then all is revealed.", "jour deux trois", [["ange", "binomes"]]]
];
function pageProgramme() {
  const m = MOMENTS.filter(x => x[3].split(" ").includes(S.prog.d));
  const vus = [];
  return `${enTete()}<h1>${L("Le programme|The program")}</h1><p class="nonimp">${L("Une proposition pour votre nombre. Changez un jeu d’un geste, cochez quand c’est fait.|A suggestion for your group size. Swap any game with one tap, tick it off when done.")}</p><div class="nonimp">${combien()}</div><div class="nonimp">${puces("duree", DUREES, S.prog.d)}</div>
  ${m.filter(x => x[4].some(c => c.some(i => ok(jeu(i))))).map(([id, nom, txt, , l]) => `<section><h2>${esc(L(nom))}</h2><p>${esc(L(txt))}</p><ul class="jeux">${l.map((c, i) => {
    const cle = id + i, p = c.map(jeu).filter(j => ok(j)); if (!p.length) return "";
    const libres = S.prog.k[cle] || id === "depart" ? p : p.filter(j => !vus.includes(j.id)), liste = libres.length ? libres : p, j = liste[(S.prog.k[cle] || 0) % liste.length]; vus.push(j.id);
    return `<li class="${S.prog.f[cle] ? "fini" : ""}"><a href="#${j.id}">${image(j.id)}<span><strong>${esc(L(j.nom))}</strong><small>${esc(config(j))} ${duree(j)}.</small></span></a><div class="puces nonimp"><button data-a="fait" data-v="${cle}" aria-pressed="${!!S.prog.f[cle]}">${L("Fait|Done")}</button>${p.length > 1 ? `<button data-a="change" data-v="${cle}">${L("Changer|Swap")}</button>` : ""}</div></li>`;
  }).join("")}</ul></section>`).join("")}
  <section class="nonimp"><h2>${L("Les temps libres|Free time")}</h2><p>${L("Chacun son rythme.|Everyone at their own pace.")}</p><div class="puces"><a class="lien" href="#r/solo">${L("Jeux en solo|Solo games")}</a><a class="lien" href="#r/couple">${L("Jeux de couple|Games for couples")}</a></div></section>
  <p>${L("Gardez toujours Ni oui ni non en réserve pour un trou de dix minutes.|Always keep Neither Yes nor No in reserve for a ten-minute gap.")}</p><div class="bas nonimp">${bt("print", "Imprimer|Print")}${bt("progzero", "Tout décocher|Untick everything", "doux")}</div>`;
}
function pageScores() {
  const t = S.tournoi.map((x, i) => ({...x, i, n:eqNom(i)})).sort((a, b) => b.pts - a.pts), b = (a, i, n, x) => `<button data-a="${a}" data-v="${i}" aria-label="${esc(n)} : ${x}">${x}</button>`;
  return `${enTete()}<h1>${L("Le tableau des scores|The scoreboard")}</h1><p class="note">${L("À la fin d’un jeu en équipes, un bouton ajoute les points ici. Les noms donnés ici s’affichent aussi dans les jeux.|At the end of a team game, a button adds the points here. Names given here also show in the games.")}</p>
  <form class="ligne" id="equipe"><input id="eqnom" maxlength="24" autocomplete="off" placeholder="${L("Nom d’une équipe|Team name")}" aria-label="${L("Nom d’une équipe|Team name")}"><button class="doux court">${L("Ajouter|Add")}</button></form>
  ${t.length ? `<ol class="tableau">${t.map(x => `<li><div class="ligne"><strong>${esc(x.n)}</strong><b class="pts">${x.pts}</b></div><div class="puces">${b("ptsplus", x.i, x.n, "+1")}${b("ptscinq", x.i, x.n, "+5")}${b("ptsmoins", x.i, x.n, "−1")}${b("eqretire", x.i, x.n, L("Retirer|Remove"))}</div></li>`).join("")}</ol>` : `<p>${L("Pas encore d’équipe. L’équipe 1 d’un jeu correspond à la première que vous ajoutez.|No team yet. Team 1 in a game matches the first one you add.")}</p>`}
  <div class="bas">${bt("autre", "Choisir un jeu|Choose a game")}${t.length ? bt("ptszero", "Remettre à zéro|Reset", "doux") : ""}</div>`;
}
function pages(a, b) {
  if (a === "r" && RUB[b]) return rubrique(b);
  if (a === "r") return envies();
  if (a === "aide") return pageAide(b);
  if (a === "programme") return pageProgramme();
  if (a === "scores") return pageScores();
  if (a === "tous") return `${enTete()}<h1>${L("Tous les jeux|All games")}</h1><p class="note">${L("Du meilleur au moins bon|From best to least good")}</p>${combien()}${bt("hasard", "Un jeu au hasard|A random game", "doux")}${liste(JEUX, 10, "")}`;
  return accueil();
}
app.addEventListener("submit", e => {
  if (e.target.id !== "equipe") return;
  const n = document.getElementById("eqnom").value.trim();
  if (n) S.tournoi.push({nom:n, pts:0});
  document.getElementById("eqnom").value = ""; dessiner(); document.getElementById("eqnom").focus();
});
// Tic-tac de la patate chaude
setInterval(() => { const G = S.G; if (G && G.id === "patate" && G.phase === "joue" && ac && route()[1] === "jeu") note(1100, ac.currentTime, .04, .25, "square"); }, 600);

dessiner();
if ("serviceWorker" in navigator && location.protocol === "https:") {
  // Une nouvelle version est prête : on recharge, sauf en pleine partie.
  if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener("controllerchange", () => { if (route()[1] !== "jeu") location.reload(); }, {once:true});
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
