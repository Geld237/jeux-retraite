"use strict";
/* ---------- Cœur à cœur et jeux en solo : moteurs ---------- */
const QUIZ_SOLO = [QUIZ, QUIADIT, CULTURE, INTRUS];
Object.assign(DECKS, {coeur: () => [ECOUTE], nousdeux: () => [COEUR], serie: () => [QUIZ, QUIADIT, CULTURE], paires: () => [DUOS], moment: () => [MOMENT],
  motcache: () => [NOMS_SIMPLES()], motsmeles: () => [NOMS_SIMPLES()], apprendre: () => VERSETS_PAR_NIVEAU(), puzzle: () => VERSETS_PAR_NIVEAU(), defi: () => [QUIZ]});
const VERSETS_PAR_NIVEAU = () => [VERSETS.map(l => l.map(v => "v" + TOUS_VERSETS.indexOf(v)))];
const NOMS_SIMPLES = () => PERSONNES.map(l => l.filter(x => x.split("|").every(y => /^[\p{L}]{3,9}$/u.test(y))));
const versetDe = k => { const v = TOUS_VERSETS[+k.slice(1)]; return {texte:v[3 + base()], ref:refs(v)[base()]}; };
const nu = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
const record = (id, v) => { S.solo[id] = Math.max(S.solo[id] || 0, v); return S.solo[id]; };
const finBas = `<div class="bas">`;

// Tirage du jour : le même pour tous les téléphones à la même date.
const jourJ = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
function hasardDuJour(t) { let a = 2166136261; for (const c of t) a = Math.imul(a ^ c.charCodeAt(0), 16777619); return () => { a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }
function questionsDuJour(jour) {
  const h = hasardDuJour(jour), pool = QUIZ_SOLO.flatMap(d => d.flat()), r = [];
  while (r.length < 10) { const q = pool[Math.floor(h() * pool.length)]; if (!r.some(x => x.q === q)) { const o = [0, 1, 2, 3]; for (let i = 3; i > 0; i--) { const j = Math.floor(h() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } r.push({q, o}); } }
  return r;
}
const questionHtml = (x, rep, a) => {
  const c = x.q.split("|"), reps = c[2 + base()].split("/");
  return `<h2>${esc(c[base()]).replace(/ ([:;!?»])/g, "\u00a0$1")}</h2><div class="reps">${x.o.map(k => `<button data-a="${a}" data-v="${k}" class="${rep === null ? "" : k === 0 ? "juste" : k === rep ? "faux" : ""}" ${rep === null ? "" : "disabled"}>${esc(reps[k])}</button>`).join("")}</div>${rep === null ? "" : `<p data-dit><b>${rep === 0 ? L("Bonne réponse !|Correct!") : `${dp(L("Raté. C’était|Wrong. It was"))}${esc(reps[0])}.`}</b> ${esc(c[4 + base()])}</p>`}`;
};

Object.assign(E, {
  ecoute: {
    debut: j => ({deck:paquet(j.id), i:0}),
    vue: G => `<div class="carte face"><div><strong class="long">${esc(L(G.deck[G.i]))}</strong></div></div><p><b>${dp(L("Pour celui qui écoute|For the listener"))}</b>${esc(L(ECOUTER[G.i % ECOUTER.length]))}</p><details><summary>${L("Si c’est trop lourd|If it gets too heavy")}</summary><p>${esc(L(jeu("coeur").alerte))}</p></details><div class="bas">${bt("carte", "Autre question|Another question")}${bt("fiche", "Terminer|Finish", "doux")}</div>`
  },
  defi: {
    debut: () => ({jour:jourJ(), q:questionsDuJour(jourJ()), i:0, rep:null, ok:[]}),
    vue(G) {
      if (G.phase === "fin") return `<p>${L("Le défi du jour|Daily Challenge")}, ${G.jour.split("-").reverse().join("/")}</p><h1>${G.ok.filter(Boolean).length}/10</h1><p class="bilan" aria-label="${G.ok.filter(Boolean).length}/10">${G.ok.map(x => x ? "✓" : "✗").join(" ")}</p><p>${L("Dix nouvelles questions arrivent demain.|Ten new questions arrive tomorrow.")}</p><p role="status">${esc(msg)}</p><div class="bas">${bt("partage", "Partager mon score|Share my score")}${bt("autre", "Un autre jeu|Another game", "doux")}</div>`;
      return `<p>${G.i + 1}/10</p>${questionHtml(G.q[G.i], G.rep, "defrep")}${G.rep === null ? "" : `<div class="bas">${bt("defsuite", G.i < 9 ? "Question suivante|Next question" : "Voir mon score|See my score")}</div>`}`;
    }
  },
  serie: {
    debut: () => ({q:nouvelleQ(), n:0, i:0, rep:null}),
    vue(G) {
      return `<div class="ligne"><span>${dp(L("Série|Streak"))}<b>${G.n}</b></span><span>${dp(L("Record|Best"))}${S.solo.serie || 0}</span></div>${questionHtml(G.q, G.rep, "serrep")}${G.rep === null ? "" : G.phase === "fin" ? `<h2>${G.n ? LN(G.n > 1 ? "Série terminée : {n} bonnes réponses|Streak over: {n} right answers" : "Série terminée : une bonne réponse|Streak over: one right answer", {n:G.n}) : L("Série terminée|Streak over")}</h2><div class="bas">${bt("commencer", "Recommencer|Start again")}${bt("autre", "Un autre jeu|Another game", "doux")}</div>` : `<div class="bas">${bt("sersuite", "Question suivante|Next question")}</div>`}`;
    }
  },
  apprendre: {
    debut: j => ({k:tirer(j.id, 1)[0], e:0, ordre:null, vus:[]}),
    vue(G) {
      const {texte, ref} = versetDe(G.k), m = texte.split(" ");
      if (!G.ordre || G.ordre.length !== m.length) G.ordre = mel(m.map((_, i) => i));
      const cache = new Set(G.ordre.slice(0, Math.ceil(m.length * G.e / 4)));
      return `<div class="ligne"><b>${esc(ref)}</b><span>${dp(L("Versets appris|Verses learned"))}${S.solo.appris.length}</span></div><p class="verset appris">${m.map((x, i) => cache.has(i) && !G.vus.includes(i) ? `<button data-a="apvoir" data-v="${i}" aria-label="${L("Voir le mot caché|Show the hidden word")}">${"_".repeat(Math.max(2, Math.min(8, x.length)))}</button>` : `<span>${esc(x)}</span>`).join(" ")}</p>
      <div class="bas">${G.e < 4 ? bt("apcache", G.e ? "Cacher encore des mots|Hide more words" : "Cacher des mots|Hide words") : bt("apsu", "Je le sais par cœur|I know it by heart")}${G.e ? bt("aptout", "Tout remontrer|Show it all", "doux") : bt("apautre", "Un autre verset|Another verse", "doux")}</div>`;
    }
  },
  puzzle: {
    debut: j => ({liste:tirer(j.id, 5), i:0, p:0, err:0, faux:null, m:null}),
    vue(G) {
      if (G.i >= G.liste.length) return `<div class="bande ndop"></div><h1>${G.err === 0 ? L("Sans faute !|Flawless!") : LN(G.err > 1 ? "{n} erreurs|{n} mistakes" : "{n} erreur|{n} mistake", {n:G.err})}</h1><div class="bas">${suite()}</div>`;
      const {texte, ref} = versetDe(G.liste[G.i]), parts = morceaux(texte);
      if (!G.m || G.m.length !== parts.length) { G.m = mel(parts.map((_, i) => i)); G.p = 0; }
      const fini = G.p >= parts.length;
      return `<div class="ligne"><b>${esc(ref)}</b><span>${G.i + 1}/${G.liste.length}, ${LN(G.err > 1 ? "{n} erreurs|{n} mistakes" : "{n} erreur|{n} mistake", {n:G.err})}</span></div><p class="verset">${esc(parts.slice(0, G.p).join(" "))}${fini ? "" : " …"}</p>${fini ? `<div class="bas">${bt("pzsuite", "Continuer|Continue")}</div>` : `<div class="reps">${G.m.filter(k => k >= G.p).map(k => `<button data-a="pztape" data-v="${k}" class="${G.faux === k ? "rate" : ""}">${esc(parts[k])}</button>`).join("")}</div>`}`;
    }
  },
  motcache: {
    debut: j => ({mot:tirer(j.id, 1)[0], l:[]}),
    vue(G) {
      const m = L(G.mot), let_ = [...nu(m)], rates = G.l.filter(x => !let_.includes(x)).length, gagne = let_.every(x => G.l.includes(x)), perdu = rates >= 7;
      return `<p class="bougies" aria-label="${LN("{n} bougies allumées sur 7|{n} of 7 candles lit", {n:7 - rates})}">${[...Array(7)].map((_, i) => `<i class="${i < 7 - rates ? "" : "eteinte"}"></i>`).join("")}</p><p class="mot">${[...m].map((x, i) => `<span>${G.l.includes(let_[i]) || perdu ? esc(x) : "\u00a0"}</span>`).join("")}</p>
      ${gagne || perdu ? `<h2 data-dit>${gagne ? L("Trouvé !|Got it!") : `${dp(L("C’était|It was"))}${esc(m)}`}</h2><div class="bas">${bt("commencer", "Un autre mot|Another word")}${bt("autre", "Un autre jeu|Another game", "doux")}</div>` : `<div class="clavier">${[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(x => `<button data-a="mclettre" data-v="${x}" ${G.l.includes(x) ? "disabled" : ""}>${x}</button>`).join("")}</div>`}`;
    }
  },
  paires: {
    debut: j => { const d = tirer(j.id, [6, 8, 10][nivDe(j.id)]); return {c:mel(d.flatMap((_, i) => [[i, 0], [i, 1]])), d, o:[], t:[], n:0}; },
    vue(G) {
      const fini = G.t.length === G.d.length;
      return `<div class="ligne"><span>${G.t.length}/${G.d.length} ${L("paires|pairs")}</span><span>${LN(G.n > 1 ? "{n} coups|{n} moves" : "{n} coup|{n} move", {n:G.n})}</span></div>${fini ? `<h2 data-dit>${LN("Toutes les paires en {n} coups !|Every pair in {n} moves!", {n:G.n})}</h2>` : ""}<div class="grille memo">${G.c.map(([p, f], i) => { const vu = G.t.includes(p) || G.o.includes(i); return `<button data-a="patape" data-v="${i}" class="${vu ? G.t.includes(p) ? "gagne" : "ouvert" : "ndop"}" aria-label="${vu ? "" : L("Carte cachée|Hidden card")}">${vu ? esc(L(G.d[p]).split("=")[f]) : ""}</button>`; }).join("")}</div>${fini ? `<div class="bas">${suite()}</div>` : ""}`;
    }
  },
  motsmeles: {
    debut: j => grilleDe(j.id),
    vue(G) {
      if (G.langue !== base()) Object.assign(G, grilleDe("motsmeles", G.noms));
      const pris = new Set(G.mots.filter(m => m.ok).flatMap(m => m.c)), fini = G.mots.every(m => m.ok);
      return `<p>${G.mots.map(m => `<span class="${m.ok ? "sorti" : ""}">${esc(m.nom)}</span>`).join(", ")}</p>${fini ? `<h2 data-dit>${L("Tous les mots sont trouvés !|You found every word!")}</h2>` : ""}<div class="lettres">${G.g.map((x, i) => `<button data-a="mmtape" data-v="${i}" class="${pris.has(i) ? "gagne" : ""}" aria-pressed="${G.dep === i}">${x}</button>`).join("")}</div>${fini ? `<div class="bas">${suite()}</div>` : `<p class="note">${L("Première lettre, puis dernière lettre.|First letter, then last letter.")}</p>`}`;
    }
  },
  moment: {
    debut: j => ({k:"v" + has(TOUS_VERSETS.length), q:tirer(j.id, 2), phase:"lire"}),
    vue(G) {
      const {texte, ref} = versetDe(G.k), v = `<p class="verset">${esc(texte)}</p><p><b>${esc(ref)}</b></p>`;
      if (G.phase === "lire") return `<h2>${L("Lis lentement, deux fois|Read slowly, twice")}</h2>${v}<div class="bas">${bt("mosilence", "Commencer le silence|Begin the silence")}${bt("commencer", "Un autre verset|Another verse", "doux")}</div>`;
      if (G.phase === "silence") return `<div class="ligne"><span>${L("Silence|Silence")}</span><b id="chrono" class="chrono calme" role="timer"></b></div>${v}<div class="bas">${bt("moquestions", "Passer aux questions|Go to the questions", "doux")}</div>`;
      return `<h2>${L("Pour toi seul|Just for you")}</h2><ol class="regles">${G.q.map(x => `<li>${esc(L(x))}</li>`).join("")}</ol>${v}<div class="bas">${bt("autre", "J’ai terminé|I am done")}${bt("commencer", "Un autre verset|Another verse", "doux")}</div>`;
    },
    temps(G) { G.phase = "questions"; delete G.finT; if (audio()) { note(528, ac.currentTime, 2.5, .25); note(792, ac.currentTime + .1, 2.5, .12); } }
  }
});
function nouvelleQ() { return {q:tirer("serie", 1)[0], o:mel([0, 1, 2, 3])}; }
// Coupe un verset en 4 à 7 morceaux de longueur proche.
function morceaux(t) { const m = t.split(" "), n = Math.min(m.length, Math.max(3, Math.min(7, Math.round(m.length / 3)))), r = []; for (let i = 0; i < n; i++) r.push(m.slice(Math.round(i * m.length / n), Math.round((i + 1) * m.length / n)).join(" ")); return r; }
function grilleDe(id, noms) {
  const N = 9, l = nivDe(id), dirs = [[0, 1], [1, 0], ...(l > 0 ? [[1, 1], [1, -1]] : []), ...(l > 1 ? [[0, -1], [-1, 0], [-1, -1], [-1, 1]] : [])], tir = noms || tirer(id, 6);
  for (;;) {
    const g = Array(N * N).fill(""), mots = [];
    for (const x of tir) {
      const nom = L(x), m = nu(nom);
      for (let e = 0; e < 200; e++) {
        const [dy, dx] = dirs[has(dirs.length)], y = has(N), z = has(N), fy = y + dy * (m.length - 1), fx = z + dx * (m.length - 1);
        if (fy < 0 || fx < 0 || fy >= N || fx >= N) continue;
        const c = [...m].map((_, i) => (y + dy * i) * N + z + dx * i);
        if (c.some((p, i) => g[p] && g[p] !== m[i])) continue;
        c.forEach((p, i) => g[p] = m[i]); mots.push({nom, c, ok:false}); break;
      }
    }
    if (mots.length === tir.length) return {g:g.map(x => x || "ABCDEFGHIJLMNOPRSTUV"[has(20)]), mots, noms:tir, dep:null, langue:base()};
  }
}
Object.assign(A, {
  defrep(v) { const G = S.G; G.rep = +v; G.ok[G.i] = G.rep === 0; },
  defsuite() { const G = S.G; G.rep = null; if (++G.i > 9) { G.i = 9; G.phase = "fin"; record("defi", G.ok.filter(Boolean).length); } },
  async partage() {
    const G = S.G, n = G.ok.filter(Boolean).length, t = `${LN("Mon défi du jour : {n}/10. Et toi ?|My daily challenge: {n}/10. And you?", {n})} ${location.origin + location.pathname}#defi`;
    try { if (navigator.share) await navigator.share({text:t}); else { await navigator.clipboard.writeText(t); msg = L("Score copié. Collez-le dans un message.|Score copied. Paste it in a message."); dessiner(); } } catch (e) {}
  },
  serrep(v) { const G = S.G; G.rep = +v; if (G.rep === 0) record("serie", ++G.n); else G.phase = "fin"; },
  sersuite() { const G = S.G; G.q = nouvelleQ(); G.rep = null; G.i++; },
  apcache() { S.G.e++; S.G.vus = []; }, aptout() { S.G.e = 0; S.G.vus = []; }, apvoir(v) { S.G.vus.push(+v); },
  apautre() { S.G = Object.assign(S.G, E.apprendre.debut(jeu("apprendre"))); }, apsu() { if (!S.solo.appris.includes(S.G.k)) S.solo.appris.push(S.G.k); A.apautre(); },
  pztape(v) { const G = S.G, p = morceaux(versetDe(G.liste[G.i]).texte); if (+v === G.p || p[+v] === p[G.p]) { if (+v !== G.p) { const a = G.m.indexOf(+v), b = G.m.indexOf(G.p); [G.m[a], G.m[b]] = [G.m[b], G.m[a]]; } G.p++; G.faux = null; } else { G.err++; G.faux = +v; } },
  pzsuite() { const G = S.G; G.i++; G.p = 0; G.m = null; G.faux = null; },
  mclettre(v) { S.G.l.push(v); },
  patape(v) { const G = S.G, i = +v; if (G.o.length === 2) G.o = []; if (G.o.includes(i) || G.t.includes(G.c[i][0])) return; G.o.push(i); if (G.o.length === 2) { G.n++; if (G.c[G.o[0]][0] === G.c[i][0]) { G.t.push(G.c[i][0]); G.o = []; } } },
  mmtape(v) { const G = S.G, i = +v; if (G.dep === null) { G.dep = i; return; } const m = G.mots.find(x => !x.ok && ((x.c[0] === G.dep && x.c.at(-1) === i) || (x.c[0] === i && x.c.at(-1) === G.dep))); if (m) m.ok = true; G.dep = m || G.dep === i ? null : i; },
  mosilence() { audio(); S.G.phase = "silence"; S.G.finT = Date.now() + [1, 3, 5][nivDe("moment")] * 60000; }, moquestions() { S.G.phase = "questions"; delete S.G.finT; }
});
