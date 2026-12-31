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
const finSolo = titre => `<div class="bande ndop"></div><h1>${L(titre)}</h1><div class="bas">${bt("commencer", "Rejouer|Play again")}${bt("fiche", "Retour aux règles|Back to the rules", "doux")}</div>`;
const equipes = (a, G) => `<div class="votes">${G.sc.map((_, i) => `<button data-a="${a}" data-v="${i}">${L("Équipe|Team")} ${i + 1}</button>`).join("")}</div>`;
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
    debut: j => ({deck:tirer(j.id, 99), i:0, phase:"pret"}),
    vue(G) {
      if (G.phase === "boum") return `<div class="carte face vide"><strong>${L("BRÛLÉ !|BURNED!")}</strong></div><p>${L("Celui qui tient le téléphone a perdu cette manche.|Whoever is holding the phone loses this round.")}</p><div class="bas">${bt("patsuite", "Thème suivant|Next topic")}${bt("fiche", "Terminer|Finish", "doux")}</div>`;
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
      return `<div class="ligne"><span>${L("Équipe|Team")} ${G.i % G.sc.length + 1}, ${p} pt${p > 1 ? "s" : ""}</span>${G.phase === "joue" ? `<b id="chrono" class="chrono" role="timer"></b>` : `<span>${G.i + 1}/${G.deck.length}</span>`}</div><div class="carte face"><strong class="long">${esc(L(G.deck[G.i]))}</strong></div>
      ${G.phase === "pret" ? `<div class="bas">${bt("mingo", "Lancer la minute|Start the minute")}</div>` : `${G.phase === "bilan" ? `<p>${L("Temps écoulé.|Time’s up.")}</p>` : ""}<div class="bas deux">${bt("minfin", "Raté|Missed", "doux", 0)}${bt("minfin", "Réussi|Done", "fort", p)}</div>`}`;
    },
    temps(G) { G.phase = "bilan"; delete G.finT; bip(); }
  },
  verite: {
    debut: () => ({phase:"choix", vus:[]}),
    vue: G => G.phase === "choix"
      ? `<h1>${L("Vérité ou défi ?|Truth or dare?")}</h1><div class="bas">${bt("avtire", "Vérité|Truth", "fort", "verite")}${bt("avtire", "Défi|Dare", "danger", "defi")}${bt("fiche", "Terminer|Finish", "doux")}</div>`
      : `<p>${G.quoi === "defi" ? L("Défi|Dare") : L("Vérité|Truth")}</p><div class="carte face"><strong class="long">${esc(L(G.carte))}</strong></div><div class="bas">${bt("avsuite", "Joueur suivant|Next player")}${bt("avtire", "Passer, autre carte|Skip, another card", "doux", G.quoi)}</div>`
  },
  statues: {
    debut: () => ({phase:"pret", m:1}),
    vue: G => Z.on ? `<div class="carte ndop"><span>${L("Dansez…|Dance…")}</span></div><div class="bas">${bt("chstop", "Annuler ce tour|Cancel this round", "doux")}</div>`
      : G.phase === "assis" ? `<div class="carte face vide"><strong>${L("STATUE !|FREEZE!")}</strong></div><p>${L("Ceux qui bougent sortent.|Those who move are out.")}</p><div class="bas">${bt("stsuite", "On redanse|Dance again")}${bt("fiche", "On a un gagnant|We have a winner", "doux")}</div>`
      : `<p>${L("Manche|Round")} ${G.m}</p><h1>${L("Tout le monde sur la piste|Everyone on the dance floor")}</h1><h3>${L("Musique|Music")}</h3>${puces("son", {appli:"Rythme de l’appli|App beat", perso:"Ma playlist|My playlist"}, S.son)}<div class="bas">${bt("chgo", "Lancer|Start")}</div>`
  },
  bac: {
    debut: () => ({phase:"pret", lettres:mel([..."ABCDEFGHIJLMNOPRST"]), i:0, cats:tirer("bac", 6)}),
    vue(G) {
      const l = `<ul class="liste">${G.cats.map(c => `<li><span>${esc(L(c))}</span></li>`).join("")}</ul>`;
      if (G.phase === "pret") return `<h2>${L("Recopiez les six catégories|Copy down the six categories")}</h2>${l}<div class="bas">${bt("bacgo", "Tirer une lettre|Draw a letter")}${bt("baccats", "Autres catégories|Other categories", "doux")}</div>`;
      return `<div class="ligne"><b class="lettre">${G.lettres[G.i]}</b>${G.phase === "joue" ? `<b id="chrono" class="chrono" role="timer"></b>` : ""}</div>${G.phase === "bilan" ? `<h2>${L("Stylos posés !|Pens down!")}</h2><p>${L("Lisez à tour de rôle. Mot unique : 2 points, mot partagé : 1 point.|Read out in turn. Unique word: 2 points, shared word: 1 point.")}</p>` : ""}${l}<div class="bas">${G.phase === "joue" ? bt("bacstop", "Quelqu’un a fini|Someone is done", "danger") : bt("bacgo", "Lettre suivante|Next letter") + bt("fiche", "Terminer|Finish", "doux")}</div>`;
    },
    temps(G) { G.phase = "bilan"; delete G.finT; bip(); }
  },
  ordre: {
    debut(j) { const n = S.eq[j.id] || nbEq(j), d = tirer(j.id, n * 3); return {sc:Array(n).fill(0), i:0, deck:d.slice(0, d.length - d.length % n), mel:mel([0, 1, 2, 3]), sel:[], vu:false}; },
    vue(G) {
      if (G.i >= G.deck.length) return finEq(G);
      const t = L(G.deck[G.i]).split(">"), bons = G.sel.filter((x, i) => x === i).length;
      return `<div class="ligne"><span>${L("Équipe|Team")} ${G.i % G.sc.length + 1}</span><span>${G.i + 1}/${G.deck.length}</span></div><h2>${L("Du premier au dernier|From first to last")}</h2><div class="reps">${G.mel.map(k => { const r = G.sel.indexOf(k); return `<button data-a="ordtape" data-v="${k}" class="${G.vu ? r === k ? "juste" : "faux" : r >= 0 ? "pris" : ""}" ${G.vu ? "disabled" : ""}>${r >= 0 ? `<b>${r + 1}.</b> ` : ""}${esc(t[k])}</button>`; }).join("")}</div>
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
  patsuite() { const G = S.G; G.i = (G.i + 1) % G.deck.length; G.phase = "pret"; },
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
  tournoi() { const G = S.G; if (G.verse) return; G.sc.forEach((p, i) => { S.tournoi[i] = S.tournoi[i] || {nom:`${L("Équipe|Team")} ${i + 1}`, pts:0}; S.tournoi[i].pts += p; }); G.verse = true; aller("scores"); },
  ptsplus: v => S.tournoi[+v].pts++, ptsmoins: v => S.tournoi[+v].pts--, ptscinq: v => S.tournoi[+v].pts += 5,
  eqretire(v) { if (confirm(L("Retirer cette équipe ?|Remove this team?"))) S.tournoi.splice(+v, 1); },
  ptszero() { if (confirm(L("Remettre tous les scores à zéro ?|Reset all scores?"))) S.tournoi.forEach(t => t.pts = 0); },
  // Aide au choix
  aide() { S.aide = {e:0}; aller("aide"); },
  aidenb() { S.aide.e = 1; }, aideback() { if (S.aide.e > 0) S.aide.e--; else aller(""); },
  aidrep(v) { const Q = S.aide, k = ["", "envie", "temps", "mat", "niv"][Q.e]; Q[k] = k === "envie" ? v : +v; Q.e++; if (k === "niv") conseils().forEach(j => S.niv[j.id] = Math.min(Q.niv, ["nioui", "chaise", "statues", "bingo"].includes(j.id) ? 2 : 3)); },
  hasard() { const l = JEUX.filter(j => ok(j) && j.id !== S.dernier); const j = l[has(l.length)]; S.dernier = j.id; aller(j.id); },
  // Programme
  duree: v => { S.prog.d = v; }, change: v => S.prog.k[v] = (S.prog.k[v] || 0) + 1, fait: v => S.prog.f[v] = !S.prog.f[v],
  progzero() { if (confirm(L("Tout décocher ?|Untick everything?"))) S.prog.f = {}; }
});
S.tournoi = S.tournoi || []; S.aide = S.aide || {e:0}; S.prog = S.prog || {d:"deux", k:{}, f:{}};

/* ---------- rubriques ---------- */
const RUB = {
  glace: {img:"bingo", nom:"Faire connaissance|Get to know each other", mot:"Pour les premières heures|For the first hours", txt:"Les gens arrivent, certains ne se sont jamais vus. Ces jeux font parler tout le monde sans mettre personne mal à l’aise.|People arrive, and some have never met. These games get everyone talking without putting anyone on the spot.", quand:"À l’arrivée, au petit déjeuner, au début d’un groupe.|On arrival, at breakfast, when a group starts.", conseil:"Jouez vous-même en premier : ça détend les timides.|Go first yourself: it helps shy people relax."},
  rire: {img:"nioui", nom:"Rire et bluffer|Laugh and bluff", mot:"Mentir un peu, rire beaucoup|Bluff a little, laugh a lot", txt:"Du bluff, des mots interdits et des téléphones qui sonnent au mauvais moment. Les règles tiennent en une minute.|Bluffing, forbidden words and phones that ring at the wrong time. The rules take one minute.", quand:"Après le repas du soir, ou dès que l’ambiance retombe.|After dinner, or whenever the mood drops.", conseil:"Arrêtez pendant que c’est encore drôle, vous y reviendrez.|Stop while it is still funny. You will come back to it."},
  equipe: {img:"manches", nom:"Jouer en équipes|Team games", mot:"De la compétition, sans dispute|Competition without quarrels", txt:"Chaque équipe a son tour, ses points et sa mauvaise foi. Le site compte et tient le chrono.|Each team gets its turn, its points and its excuses. The site keeps score and time.", quand:"Pour la grande soirée, ou un après-midi entier.|For the big evening, or a whole afternoon.", conseil:"Gardez les mêmes équipes tout le séjour et utilisez le tableau des scores.|Keep the same teams all stay and use the scoreboard."},
  savoir: {img:"versets", nom:"Tester sa Bible et sa culture|Test your knowledge", mot:"Versets, récits et Cameroun|Verses, stories and Cameroon", txt:"Des centaines de questions, avec la référence à chaque réponse. On apprend en jouant, même quand on perd.|Hundreds of questions, with the reference for each answer. You learn while playing, even when you lose.", quand:"Juste après un enseignement, ou avant le dîner.|Right after a teaching, or before dinner.", conseil:"Mélangez les anciens et les nouveaux dans chaque équipe.|Mix long-time believers and newcomers in each team."},
  bouger: {img:"relais", nom:"Bouger|Get moving", mot:"Pour réveiller tout le monde|To wake everyone up", txt:"Courir, danser, se figer, chercher. De quoi secouer un groupe assis depuis deux heures.|Run, dance, freeze, search. Just what a group needs after two hours of sitting.", quand:"Après le déjeuner, ou entre deux enseignements.|After lunch, or between two teachings.", conseil:"Dégagez le sol et prévoyez un rôle d’arbitre pour ceux qui ne courent pas.|Clear the floor and offer a referee role to those who do not run."},
  creer: {img:"karaoke", nom:"Chanter, jouer, créer|Sing, act, create", mot:"Pour les artistes, et les autres|For artists, and everyone else", txt:"Fredonner, dessiner, improviser, modeler. Le talent n’est pas demandé, c’est même plus drôle sans.|Hum, draw, improvise, sculpt. No talent needed, and it is funnier without.", quand:"En soirée, avec un public assis en demi-cercle.|In the evening, with the audience in a half circle.", conseil:"Faites passer d’abord quelqu’un qui n’a peur de rien.|Start with someone who fears nothing."},
  calme: {img:"temoignages", nom:"Se poser|Slow down", mot:"Des moments plus vrais|More honest moments", txt:"Écouter, prier, prendre soin de quelqu’un en secret. Rien à gagner ici.|Listen, pray, quietly look after someone. Nothing to win here.", quand:"Le soir, la dernière nuit, ou au bord de l’eau.|In the evening, on the last night, or by the water.", conseil:"Baissez la lumière, rangez les téléphones, laissez des silences.|Dim the lights, put phones away, allow silence."},
  couple: {img:"coeur", nom:"Jeux de couple|Games for couples", mot:"Du temps rien qu’à deux|Time for just the two of you", txt:"Pour rire l’un de l’autre, se redécouvrir et se dire ce qu’on oublie de dire.|To laugh at each other, rediscover each other and say what goes unsaid.", quand:"Pendant un temps libre, une promenade, un dîner.|During free time, a walk, a dinner.", conseil:"Un téléphone par couple, et personne ne partage les réponses avec le groupe.|One phone per couple, and nobody shares answers with the group."},
  petit: {img:"pharisien", nom:"Petit groupe|Small group", mot:"De 3 à 12 autour d’une table|3 to 12 around a table", txt:"Tout le monde parle, tout le monde joue, personne ne regarde. À plus nombreux, faites plusieurs tables.|Everyone talks, everyone plays, nobody just watches. With more people, set up several tables.", quand:"À table, en voiture, à la fin d’un repas.|At the table, in the car, after a meal.", conseil:"Asseyez-vous en cercle serré : on entend mieux et on rit plus.|Sit in a tight circle: you hear better and laugh more."},
  groupe: {img:"chaise", nom:"Grand groupe|Big group", mot:"De 12 à 40, tous ensemble|12 to 40, all together", txt:"Des jeux qui tiennent avec beaucoup de monde, en équipes ou tous à la fois.|Games that work with a crowd, in teams or all at once.", quand:"Quand tout le monde est réuni dans la même salle.|When everyone is in the same room.", conseil:"Un animateur debout, une voix qui porte, et des règles dites une seule fois.|One host standing, a clear voice, and rules explained once."}
};
CATS.savoir = RUB.savoir.nom; CATS.creer = RUB.creer.nom; CATS.rire = RUB.rire.nom;
const dans = c => JEUX.filter(j => j.cats.includes(c));
const va = (j, c) => ok(j) || (c === "couple" && j.mode === "couple");
const enTete = (retour = true) => `<div class="ligne haut nonimp">${retour ? `<a href="#" class="retour">${L("Accueil|Home")}</a>` : "<span></span>"}${langue()}</div>`;
const listeJeux = (l, c) => {
  const bons = l.filter(j => va(j, c)), autres = l.filter(j => !va(j, c));
  return `<h3>${L("Du meilleur au moins bon|From best to least good")}</h3>${bons.length ? `<ol class="jeux">${bons.map(rang).join("")}</ol>` : `<p>${L("Aucun jeu de cette rubrique ne va avec ce nombre.|No game in this section fits that number.")}</p>`}${autres.length ? `<h3>${L("Avec un autre nombre de joueurs|With a different number of players")}</h3><ul class="jeux pale">${autres.map(j => rang(j, null)).join("")}</ul>` : ""}`;
};
const combien = () => pas("Vous êtes combien ?|How many are you?", "n", S.n, 2, 40);

function accueil() {
  return `${enTete(false)}<div class="bande ndop"></div><h1>${L("On joue à quoi ?|What shall we play?")}</h1>${combien()}
  ${bt("aide", "Aidez-moi à choisir|Help me choose")}
  <h2>${L("Vous avez envie de quoi ?|What are you in the mood for?")}</h2>
  <div class="tuiles">${Object.entries(RUB).map(([k, r]) => `<a href="#r/${k}">${image(r.img)}<strong>${esc(L(r.nom))}</strong><span>${esc(L(r.mot))}</span></a>`).join("")}</div>
  <h2>${L("Pour tout le séjour|For the whole stay")}</h2>
  <ul class="liens"><li><a href="#programme"><strong>${L("Le programme|The program")}</strong><span>${L("Quoi jouer au début, au milieu et à la fin|What to play at the start, middle and end")}</span></a></li>
  <li><a href="#scores"><strong>${L("Le tableau des scores|The scoreboard")}</strong><span>${L("Les points de vos équipes, d’un jeu à l’autre|Your teams’ points, from game to game")}</span></a></li>
  <li><a href="#tous"><strong>${L("Tous les jeux|All games")}</strong><span>${JEUX.length} ${L("jeux classés|ranked games")}</span></a></li></ul>
  ${bt("hasard", "Un jeu au hasard|A random game", "doux")}`;
}
function rubrique(k) {
  const r = RUB[k];
  return `${enTete()}${image(r.img)}<h1>${esc(L(r.nom))}</h1><p>${esc(L(r.txt))}</p><dl><div><dt>${L("Quand|When")}</dt><dd>${esc(L(r.quand))}</dd></div><div><dt>${L("Conseil|Tip")}</dt><dd>${esc(L(r.conseil))}</dd></div></dl>${k === "couple" ? "" : combien()}${listeJeux(dans(k), k)}`;
}

/* ---------- aide au choix ---------- */
const MATN = {dessin:1, bac:1, proche:1, connais:1, bingo:1, minute:2, chasse:2, relais:2, pate:2, chaise:2, karaoke:2};
const TEMPS = {10:"10 à 15 minutes|10 to 15 minutes", 25:"Une demi-heure|Half an hour", 60:"Une heure ou plus|An hour or more"};
const MATS = {0:"Juste un téléphone|Just a phone", 1:"Du papier et des stylos|Paper and pens", 2:"Tout ce qu’il faut|Whatever is needed"};
const debutMin = j => /h/.test(j.duree) ? 60 : parseInt(j.duree);
function conseils() {
  const q = S.aide, c = q.envie, l = JEUX.filter(j => va(j, c) && (c === "tout" || j.cats.includes(c)));
  const note = j => (debutMin(j) <= q.temps ? 0 : 40) + ((MATN[j.id] || 0) <= q.mat ? 0 : 60) + (q.temps === 60 && debutMin(j) < 15 ? 3 : 0) + JEUX.indexOf(j) / 10;
  return l.sort((a, b) => note(a) - note(b)).slice(0, 4);
}
function pageAide() {
  const q = S.aide, r = (o, a) => `<div class="reps">${Object.entries(o).map(([k, v]) => `<button data-a="aidrep" data-v="${k}">${esc(L(v))}</button>`).join("")}</div>`;
  const entete = `${enTete()}${q.e < 5 ? `<p>${L("Question|Question")} ${q.e + 1}/5</p><div class="jauge"><i style="width:${(q.e + 1) * 20}%"></i></div>` : ""}`, retour = `<div class="bas">${bt("aideback", "Retour|Back", "doux")}</div>`;
  if (q.e === 0) return `${entete}<h1>${L("Vous êtes combien ?|How many are you?")}</h1><div class="pas grand"><button data-a="moins" data-v="n" aria-label="${L("Moins|Less")}" ${S.n <= 2 ? "disabled" : ""}>−</button><b>${S.n}</b><button data-a="plus" data-v="n" aria-label="${L("Plus|More")}" ${S.n >= 40 ? "disabled" : ""}>+</button></div><div class="puces">${[2, 4, 8, 12, 25, 40].map(n => `<button data-a="nb" data-v="${n}" aria-pressed="${S.n === n}">${n}</button>`).join("")}</div><div class="bas">${bt("aidenb", "Continuer|Continue")}</div>`;
  if (q.e === 1) {
    const cles = (S.n === 2 ? ["couple"] : []).concat(["glace", "rire", "equipe", "savoir", "bouger", "creer", "calme"]).filter(k => dans(k).some(j => va(j, k)));
    return `${entete}<h1>${L("Vous avez envie de quoi ?|What are you in the mood for?")}</h1>${r({...Object.fromEntries(cles.map(k => [k, RUB[k].nom])), tout:"Peu importe, surprenez-nous|Anything, surprise us"})}${retour}`;
  }
  if (q.e === 2) return `${entete}<h1>${L("Vous avez combien de temps ?|How much time do you have?")}</h1>${r(TEMPS)}${retour}`;
  if (q.e === 3) return `${entete}<h1>${L("Vous avez quoi sous la main ?|What do you have on hand?")}</h1>${r(MATS)}${retour}`;
  if (q.e === 4) return `${entete}<h1>${L("Quel niveau ?|What level?")}</h1>${r(NIV)}${retour}`;
  const l = conseils();
  if (!l.length) return `${entete}<h1>${L("Rien ne colle parfaitement|Nothing fits perfectly")}</h1><p>${L("Changez d’envie ou de nombre, et ça ira.|Change your mood or number and it will work.")}</p><div class="bas">${bt("aide", "Recommencer|Start again")}</div>`;
  const [p, ...s] = l, parfait = debutMin(p) <= q.temps && (MATN[p.id] || 0) <= q.mat;
  return `${entete}<h3>${parfait ? L("Je vous conseille|My pick for you") : L("Le plus proche de ce que vous cherchez|The closest match")}</h3><a class="choix" href="#${p.id}">${image(p.id)}<h1>${esc(L(p.nom))}</h1><p>${esc(L(p.pitch))}</p><small>${esc(config(p))} ${p.duree}${/h/.test(p.duree) ? "" : " min"}. ${esc(L(p.mat))}.</small><span class="fort faux-bt">${L("Voir ce jeu|See this game")}</span></a>
  ${s.length ? `<h3>${L("Sinon|Otherwise")}</h3><ul class="jeux">${s.map(j => rang(j, null)).join("")}</ul>` : ""}<div class="bas">${bt("aide", "Recommencer|Start again", "doux")}</div>`;
}
A.nb = v => { S.n = +v; S.eq = {}; };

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
  ["veillee", "La dernière veillée|Last night", "On baisse la lumière et la voix.|Lower the lights and the voices.", "soir jour deux trois", [["temoignages", "binomes"]]],
  ["depart", "Le départ|Departure", "Chacun devine son ange, puis on révèle tout.|Everyone guesses their angel, then all is revealed.", "jour deux trois", [["ange", "binomes"]]]
];
function pageProgramme() {
  const m = MOMENTS.filter(x => x[3].split(" ").includes(S.prog.d));
  const vus = [];
  return `${enTete()}<h1>${L("Le programme|The program")}</h1><p class="nonimp">${L("Une proposition pour votre nombre. Changez un jeu d’un geste, cochez quand c’est fait.|A suggestion for your group size. Swap any game with one tap, tick it off when done.")}</p><div class="nonimp" style="display:grid;gap:18px">${combien()}${puces("duree", DUREES, S.prog.d)}</div>
  ${m.map(([id, nom, txt, , l]) => `<section><h2>${esc(L(nom))}</h2><p>${esc(L(txt))}</p><ul class="jeux">${l.map((c, i) => {
    const cle = id + i, p = c.map(jeu).filter(j => ok(j)); if (!p.length) return "";
    const libres = S.prog.k[cle] || id === "depart" ? p : p.filter(j => !vus.includes(j.id)), liste = libres.length ? libres : p, j = liste[(S.prog.k[cle] || 0) % liste.length]; vus.push(j.id);
    return `<li class="${S.prog.f[cle] ? "fini" : ""}"><a href="#${j.id}">${image(j.id)}<span><strong>${esc(L(j.nom))}</strong><small>${esc(config(j))} ${j.duree}${/h/.test(j.duree) ? "" : "\u00a0min"}.</small></span></a><div class="puces nonimp"><button data-a="fait" data-v="${cle}" aria-pressed="${!!S.prog.f[cle]}">${L("Fait|Done")}</button>${p.length > 1 ? `<button data-a="change" data-v="${cle}">${L("Changer|Swap")}</button>` : ""}</div></li>`;
  }).join("")}</ul></section>`).join("")}
  <p>${L("Gardez toujours Ni oui ni non en réserve pour un trou de dix minutes.|Always keep Neither Yes nor No in reserve for a ten-minute gap.")}</p><div class="bas nonimp">${bt("print", "Imprimer|Print")}${bt("progzero", "Tout décocher|Untick everything", "doux")}</div>`;
}
function pageScores() {
  const t = S.tournoi.map((x, i) => ({...x, i})).sort((a, b) => b.pts - a.pts);
  return `${enTete()}<h1>${L("Le tableau des scores|The scoreboard")}</h1><p>${L("À la fin d’un jeu en équipes, un bouton ajoute les points ici. Vous pouvez aussi les compter à la main.|At the end of a team game, a button adds the points here. You can also count by hand.")}</p>
  <form class="ligne" id="equipe"><input id="eqnom" maxlength="24" autocomplete="off" placeholder="${L("Nom d’une équipe|Team name")}" aria-label="${L("Nom d’une équipe|Team name")}"><button class="fort court">${L("Ajouter|Add")}</button></form>
  ${t.length ? `<ol class="tableau">${t.map(x => `<li><div class="ligne"><strong>${esc(x.nom)}</strong><b class="pts">${x.pts}</b></div><div class="puces"><button data-a="ptsplus" data-v="${x.i}">+1</button><button data-a="ptscinq" data-v="${x.i}">+5</button><button data-a="ptsmoins" data-v="${x.i}">−1</button><button data-a="eqretire" data-v="${x.i}">${L("Retirer|Remove")}</button></div></li>`).join("")}</ol><div class="bas">${bt("ptszero", "Remettre à zéro|Reset", "doux")}</div>` : `<p>${L("Pas encore d’équipe. L’équipe 1 d’un jeu correspond à la première que vous ajoutez.|No team yet. Team 1 in a game matches the first one you add.")}</p>`}`;
}
function pages(a, b) {
  if (a === "r" && RUB[b]) return rubrique(b);
  if (a === "aide") return pageAide();
  if (a === "programme") return pageProgramme();
  if (a === "scores") return pageScores();
  if (a === "tous") return `${enTete()}<h1>${L("Tous les jeux|All games")}</h1>${combien()}${listeJeux(JEUX, "")}`;
  return accueil();
}
app.addEventListener("submit", e => {
  if (e.target.id !== "equipe") return;
  const n = document.getElementById("eqnom").value.trim();
  if (n) S.tournoi.push({nom:n, pts:0});
  dessiner(); document.getElementById("eqnom").focus();
});
// Tic-tac de la patate chaude
setInterval(() => { const G = S.G; if (G && G.id === "patate" && G.phase === "joue" && ac && route()[1] === "jeu") note(1100, ac.currentTime, .04, .25, "square"); }, 600);

dessiner();
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
