/* Recherche dans les tutoriels, commune aux applis. Chargé par <!--COMMUN:recherche.js--> (assembler.py), styles dans commun/composants.css.
   La page décrit son tutoriel dans window.LRMP_RECH, avant le chargement de ce fichier :
     champ      élément de la colonne du sommaire : reçoit le champ et la liste des chapitres trouvés
     zone       élément posé au-dessus du chapitre : reçoit les résultats, puis la barre de navigation entre les occurrences
     lecture    élément stable qui contient le chapitre affiché (surveillé : s'il change, on a changé de chapitre)
     chapitres  () => [{id, n, partie, titre, court?, html}] : le texte de chaque chapitre, tel qu'il est affiché
     ouvrir     id => affiche ce chapitre ;  racine () => élément du chapitre affiché ;  courant () => id du chapitre affiché
     ignorer?   sélecteur des zones où ne rien chercher ni surligner, en plus de SAUTE (mini-jeux, quiz, boutons)
     entier?    sélecteur des blocs à garder d'un seul tenant dans les résultats (une fiche, un encadré)
     ui?        {fr:{…}, en:{…}} : textes à remplacer (ex. « étape » à la place de « chapitre »)
   Classes posées sur <html> : lrmp-rech-q = une recherche est en cours (la page masque son sommaire) ;
   lrmp-rech-r = les résultats sont affichés (la page masque le chapitre). LRMP_RECH.effacer() annule la recherche.
   Rien n'est enregistré dans le navigateur.

   Aide-mémoire (02/12/2026) : LRMP_RECH.aide décrit l'onglet Aide-mémoire, filtré sur place (pas de liste de résultats) :
     racine     () => élément qui contient l'aide-mémoire ;  apres? sélecteur de l'élément après lequel poser le champ (défaut : 'h1')
     onglet     nom => affiche l'onglet 'tuto' ou 'aide' (pour le pont entre les deux recherches)
     entier?    sélecteur des fiches gardées ou masquées d'un seul tenant ;  ignorer? zones jamais cherchées
   Pendant la frappe : seules restent les rubriques (un titre h2 à h4 et ce qui le suit, ou le panneau dont il est le premier élément) qui
   contiennent un passage trouvé ; dans une rubrique, les passages sans le mot (ligne de liste ou de tableau, paragraphe, fiche) sont masqués (classe
   lrmp-rech-h) ; si le titre lui-même correspond, la rubrique reste entière. Sous le champ, un pont vers la recherche du tutoriel
   (« Aussi dans le tutoriel »), et dans les résultats du tutoriel un pont vers l'aide-mémoire. */
(function () {
'use strict';
var TXT = {
  fr: {label: 'Rechercher dans le tutoriel', ph: 'Rechercher une règle…', x: 'Effacer la recherche',
    un: 'chapitre', pl: 'chapitres', ici: 'dans ce chapitre', ouvrir: 'Ouvrir le chapitre', voir: 'Voir ce passage dans son chapitre',
    p1: 'passage', pn: 'passages', o1: 'occurrence', on: 'occurrences', dans: 'dans', titre: 'Résultats pour « {q} »',
    aucun: 'Aucun passage ne contient « {q} ».', conseil: 'Essayez un mot plus court, ou seulement le début du mot.',
    approx: 'Aucun mot ne commence ainsi : voici ceux qui contiennent « {q} ».',
    tous: 'Résultats', suite: 'Afficher les {n} passages suivants', prec: 'Occurrence précédente', suiv: 'Occurrence suivante',
    seulTitre: 'Le titre correspond à votre recherche.', touche: 'Touche / pour rechercher',
    aLabel: "Rechercher dans l'aide-mémoire", aAucun: 'Rien dans l’aide-mémoire pour « {q} ».', aTuto: 'Aussi dans le tutoriel : {n}', aAide: 'Aussi dans l’aide-mémoire : {n}'},
  en: {label: 'Search the tutorial', ph: 'Search for a rule…', x: 'Clear search',
    un: 'chapter', pl: 'chapters', ici: 'in this chapter', ouvrir: 'Open the chapter', voir: 'See this passage in its chapter',
    p1: 'passage', pn: 'passages', o1: 'match', on: 'matches', dans: 'in', titre: 'Results for “{q}”',
    aucun: 'No passage contains “{q}”.', conseil: 'Try a shorter word, or just the beginning of the word.',
    approx: 'No word starts that way: here are the ones that contain “{q}”.',
    tous: 'Results', suite: 'Show the next {n} passages', prec: 'Previous match', suiv: 'Next match',
    seulTitre: 'The title matches your search.', touche: 'Press / to search',
    aLabel: 'Search the cheat sheet', aAucun: 'Nothing in the cheat sheet for “{q}”.', aTuto: 'Also in the tutorial: {n}', aAide: 'Also in the cheat sheet: {n}'}
};
var VIDES = ('le la les un une des de du et ou au aux en dans sur pour par que qui est ce se sa son ses il elle on ne pas plus avec ' +
  'the an of to and or in on for is are it its with by at as be').split(' ');
/* zones jamais cherchées ni surlignées : mini-jeux, quiz, navigation, commandes */
var SAUTE = '.lab,.quiz,.qs,.endnav,.pager,.eyebrow,.lrmp-fiches,h1,script,style,svg,input,select,textarea,label,button:not(.kw),[hidden]';
var BLOCS = 'p,li,tr,h2,h3,h4,figcaption,blockquote,pre';
var CONT = 'div,section,article,aside,ul,ol,dl,table,thead,tbody,tfoot,figure,details,main';
var LIMITE = 40;

function simple(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[’ʼ]/g, "'"); }
function plat(s) { return simple(s).replace(/\s+/g, ' ').trim(); }
/* texte simplifié + position de chaque caractère dans le texte d'origine (pour surligner au bon endroit) */
function carte(s) {
  var t = '', m = [], i, c, k;
  for (i = 0; i < s.length; i++) { c = simple(s[i]); for (k = 0; k < c.length; k++) { t += c[k]; m.push(i); } }
  m.push(s.length);
  return {t: t, m: m};
}
/* « (voir schéma n) » / « (see diagram n) » : un renvoi au dessin de l'étape, ni cherché ni montré dans les résultats */
function sansRenvoi(s) { return s.replace(/[ \u00a0]?<span class="vs-l">\(<button[^>]*>[^<]*<\/button>\)([^<]*)<\/span>/g, '$1').replace(/[ \u00a0]?\((?:voir sch[eé]ma|see diagram) \d+\)|, (?:voir sch[eé]ma|see diagram) \d+(?=\))/gi, ''); }
function esc(s) { return s.replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
function mots(q) {
  var w = simple(q).split(/[^a-z0-9]+/).filter(function (x) { return x.length > 1; });
  var u = w.filter(function (x) { return VIDES.indexOf(x) < 0; });
  if (u.length) w = u;
  w = w.map(function (x) { return x.length > 4 ? x.replace(/(ies|[sxy])$/, '') : x.length > 3 ? x.replace(/[sx]$/, '') : x; });   // pluriels : « blessures » trouve « Blessure », « quarry » trouve « Quarries »
  return w.filter(function (x, i) { return w.indexOf(x) === i; });
}

function demarrer() {
  var C = window.LRMP_RECH;
  if (!C || C.pret || !C.champ || !C.zone || !C.lecture) return;
  C.pret = true;
  var H = document.documentElement, LG = (H.lang || 'fr').slice(0, 2) === 'fr' ? 'fr' : 'en';
  var U = Object.assign({}, TXT[LG], C.ui && C.ui[LG]);
  var saute = SAUTE + (C.ignorer ? ',' + C.ignorer : '');
  var IDX = null, W = [], R = null, partout = false, vue = '', yRes = 0, occ = false, actif = 0, tempo = 0, tempoObs = 0, but = null, quand = 0;
  var nb = function (n, un, pl) { return n + ' ' + (n > 1 ? pl : un); };
  var txt = function (k, v) { return U[k].replace(/\{(\w+)\}/g, function (_, x) { return v[x]; }); };

  /* ---------- le champ, dans la colonne du sommaire ---------- */
  C.champ.id = 'lrmp-rech'; C.champ.classList.add('lrmp-rech');
  C.champ.setAttribute('role', 'search');
  C.champ.innerHTML = '<div class="lrmp-rech-champ"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
    '<input type="search" aria-label="' + esc(U.label) + '" placeholder="' + esc(U.ph) + '" title="' + esc(U.touche) + '" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">' +
    '<button type="button" class="lrmp-rech-x" aria-label="' + esc(U.x) + '" title="' + esc(U.x) + '" hidden><span aria-hidden="true">×</span></button></div>' +
    '<p class="lrmp-rech-bilan" aria-live="polite"></p><ol class="lrmp-rech-chaps"></ol>';
  C.zone.id = 'lrmp-rech-zone'; C.zone.classList.add('lrmp-rech-zone');
  var champ = C.champ.querySelector('input'), croix = C.champ.querySelector('.lrmp-rech-x'),
    bilan = C.champ.querySelector('.lrmp-rech-bilan'), liste = C.champ.querySelector('.lrmp-rech-chaps');

  /* ---------- l'index : chaque chapitre découpé en passages (un point de règle, une ligne de tableau, une définition) ---------- */
  function decouper(el, out, st) {
    var buf = [], dt = null;
    function vider() {
      var t = plat(buf.map(function (n) { return n.textContent; }).join(''));
      if (t) out.push({t: t, loc: t, ctx: st.ctx, h: '<p>' + buf.map(function (n) { return n.nodeType === 3 ? esc(n.data) : n.outerHTML; }).join('') + '</p>'});
      buf = [];
    }
    function pose(n, h, loc) { var t = plat(n.textContent); if (t) out.push({t: t, loc: loc || t, ctx: st.ctx, h: h}); }
    [].forEach.call(el.childNodes, function (n) {
      if (n.nodeType === 3) { buf.push(n); return; }
      if (n.nodeType !== 1 || n.matches(saute)) return;
      var tag = n.tagName.toLowerCase();
      if (C.entier && n.matches(C.entier)) { vider(); pose(n, n.outerHTML); return; }
      if (/^h[2-4]$/.test(tag) || tag === 'summary') { vider(); st.ctx = n.textContent.replace(/\s+/g, ' ').trim(); if (tag !== 'summary') pose(n, '<p class="lrmp-rech-st">' + n.innerHTML + '</p>'); return; }
      if (tag === 'table') { vider(); st.th = ''; decouper(n, out, st); return; }
      if (tag === 'tr') {
        if (!n.querySelector('td')) { st.th = n.outerHTML; return; }
        pose(n, '<div class="lrmp-rech-tw"><table>' + (st.th || '') + n.outerHTML + '</table></div>'); return;
      }
      if (tag === 'dt') { vider(); dt = n; return; }
      if (tag === 'dd') {
        var d = dt; dt = null;
        out.push({t: plat((d ? d.textContent + ' ' : '') + n.textContent), loc: plat((d || n).textContent), ctx: st.ctx, h: '<p>' + (d ? '<b>' + d.innerHTML + '</b> : ' : '') + n.innerHTML + '</p>'});
        return;
      }
      if (n.matches(CONT) && n.querySelector(BLOCS + ',dt,table,ul,ol')) { vider(); decouper(n, out, st); return; }
      if (n.matches(BLOCS + ',' + CONT)) { vider(); pose(n, tag === 'li' ? '<div>' + n.innerHTML + '</div>' : n.outerHTML); return; }
      buf.push(n);
    });
    vider();
  }
  function indexer() {
    if (IDX) return;
    var doc = document.implementation.createHTMLDocument('');   // document inerte : aucune image chargée, aucun script lancé
    IDX = C.chapitres().map(function (ch) {
      doc.body.innerHTML = ch.html;
      var ps = [];
      decouper(doc.body, ps, {ctx: '', th: ''});
      ps.forEach(function (p) { p.t = sansRenvoi(p.t); p.loc = sansRenvoi(p.loc); p.h = sansRenvoi(p.h); });
      return {id: String(ch.id), n: ch.n, partie: ch.partie || '', titre: ch.titre, court: ch.court || ch.titre, tn: plat(ch.titre + ' ' + (ch.court || '')), ps: ps};
    });
  }
  function chercher(w, large) {
    var tests = w.map(function (x) { return new RegExp((large ? '' : '\\b') + x); }), ch = [], np = 0;
    var ok = function (t) { return tests.every(function (r) { return r.test(t); }); };
    IDX.forEach(function (c, i) {
      var ps = [];
      c.ps.forEach(function (p, j) { if (ok(p.t)) ps.push(j); });
      var tit = ok(c.tn);
      if (ps.length || tit) { ch.push({i: i, ps: ps, tit: tit}); np += ps.length; }
    });
    return {ch: ch, np: np};
  }

  /* ---------- surlignage : chaque mot trouvé est entouré d'un <mark>, sans toucher au reste du chapitre ---------- */
  function motif() { return new RegExp((partout ? '[a-z0-9]*' : '\\b') + '(?:' + W.join('|') + ')[a-z0-9]*', 'g'); }
  function marquer(racine, hors) {
    var re = motif(), n = 0, noeuds = [], x;
    var tw = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
    while ((x = tw.nextNode())) if (x.data.trim() && !(hors && x.parentElement.closest(hors))) noeuds.push(x);
    noeuds.forEach(function (nd) {
      var c = carte(nd.data), k, hits = [];
      re.lastIndex = 0;
      while ((k = re.exec(c.t))) { if (!k[0]) { re.lastIndex++; continue; } hits.push([c.m[k.index], Math.max(c.m[k.index + k[0].length], c.m[k.index] + 1)]); }
      for (var i = hits.length - 1; i >= 0; i--) {
        var r = nd.splitText(hits[i][0]); r.splitText(hits[i][1] - hits[i][0]);
        var m = document.createElement('mark'); m.className = 'lrmp-rech-m'; r.parentNode.replaceChild(m, r); m.appendChild(r); n++;
      }
    });
    return n;
  }
  function demarquer(racine, tout) {
    [].forEach.call(racine.querySelectorAll('mark.lrmp-rech-m'), function (m) {
      var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize();
    });
    if (tout) [].forEach.call(racine.querySelectorAll('.lrmp-rech-cible'), function (e) { e.classList.remove('lrmp-rech-cible'); });
  }
  /* nos propres retouches du chapitre ne doivent pas être prises pour un changement de chapitre */
  function sansObs(f) { occ = true; try { f(); } finally { obs.takeRecords(); occ = false; } }
  function marques() { var r = C.racine(); return r ? [].filter.call(r.querySelectorAll('mark.lrmp-rech-m'), function (m) { return m.offsetParent !== null; }) : []; }
  function surligner() {
    var r = C.racine(); if (!r) return 0;
    var n = 0;
    sansObs(function () {
      demarquer(r);
      n = marquer(r, saute + ',mark.lrmp-rech-m');
      [].forEach.call(r.querySelectorAll('details:not([open])'), function (d) { if (d.querySelector('mark.lrmp-rech-m')) d.open = true; });
    });
    return n;
  }
  function trouver(p) {   // l'élément du chapitre affiché qui porte ce passage : même texte, sinon le plus petit qui le contient
    var r = C.racine(), exact = null, pres = null, lg = 1e9;
    if (!r) return null;
    [].some.call(r.querySelectorAll('p,li,tr,h2,h3,h4,dt,dd,figcaption,blockquote,td,div'), function (e) {
      if (e.closest(saute)) return false;
      var t = sansRenvoi(plat(e.textContent));
      if (t === p.loc) { exact = e; return true; }
      if (t.length < lg && t.indexOf(p.loc) >= 0) { pres = e; lg = t.length; }
      return false;
    });
    return exact || pres;
  }
  function viser(i, doux) {
    var ms = marques(); if (!ms.length) return;
    actif = (i + ms.length) % ms.length;
    sansObs(function () { ms.forEach(function (m, k) { m.classList.toggle('lrmp-rech-ma', k === actif); }); });
    if (!doux) ms[actif].scrollIntoView({block: 'center'});
    barre();
  }

  /* ---------- affichage ---------- */
  function carteChap(c, x, cur) {
    return '<li><button type="button" data-rech-ch="' + x.i + '"' + (cur ? ' class="on" aria-current="true"' : '') + '><span class="lrmp-rech-num">' + c.n + '</span><span class="lrmp-rech-nom">' + esc(c.court) + '</span>' +
      (x.ps.length ? '<span class="lrmp-rech-nb">' + x.ps.length + '</span>' : '') + '</button></li>';
  }
  function cote() {
    var cur = vue === 'chap' && C.courant ? String(C.courant()) : null;
    croix.hidden = !champ.value;
    if (!R) { bilan.textContent = ''; liste.innerHTML = ''; return; }
    bilan.textContent = R.ch.length ? nb(R.np, U.p1, U.pn) + ' · ' + nb(R.ch.length, U.un, U.pl) : '';
    liste.innerHTML = R.ch.map(function (x) { return carteChap(IDX[x.i], x, IDX[x.i].id === cur); }).join('');
    [].forEach.call(liste.querySelectorAll('.lrmp-rech-nom'), function (e) { marquer(e); });
  }
  function passages(x, de, a) {
    var c = IDX[x.i], h = '', ctx = null;
    x.ps.slice(de, a).forEach(function (j) {
      var p = c.ps[j];
      if (p.ctx && p.ctx !== ctx && p.loc !== plat(p.ctx)) h += '<li class="lrmp-rech-ctx">' + esc(p.ctx) + '</li>';
      ctx = p.ctx;
      h += '<li class="lrmp-rech-p" data-rech-p="' + x.i + ':' + j + '"><div class="lrmp-rech-c">' + p.h + '</div><button type="button" class="lrmp-rech-v" aria-label="' + esc(U.voir) + '" title="' + esc(U.voir) + '"><span aria-hidden="true">→</span></button></li>';
    });
    return h;
  }
  function groupes(max) {
    var reste = max, h = '';
    R.ch.forEach(function (x) {
      if (reste <= 0) return;
      var c = IDX[x.i], n = Math.min(x.ps.length, reste);
      h += '<section class="lrmp-rech-g"><button type="button" class="lrmp-rech-gt" data-rech-ch="' + x.i + '"><span class="lrmp-rech-k">' + esc((c.partie ? c.partie + ' · ' : '') + U.un + ' ' + c.n) + '</span>' +
        '<span class="lrmp-rech-nom">' + esc(c.titre) + '</span><span class="lrmp-rech-o">' + esc(U.ouvrir) + ' <span aria-hidden="true">→</span></span></button>' +
        (x.ps.length ? '<ul class="lrmp-rech-ps">' + passages(x, 0, n) + '</ul>' : '<p class="lrmp-rech-seul">' + esc(U.seulTitre) + '</p>') + '</section>';
      reste -= Math.max(n, 1);
    });
    return h;
  }
  function resultats(tout) {
    var q = champ.value.trim(), h, na = C.aide && C.aide.compter ? C.aide.compter(q) : 0;
    var pont = na ? '<button type="button" class="lrmp-rech-pont" data-rech-aide>' + esc(txt('aAide', {n: nb(na, U.p1, U.pn)})) + ' <span aria-hidden="true">→</span></button>' : '';
    if (!R.ch.length) {
      h = '<div class="lrmp-rech-res"><p class="lrmp-rech-t" role="heading" aria-level="2">' + esc(txt('aucun', {q: q})) + '</p><p class="lrmp-rech-n">' + esc(U.conseil) + '</p>' + pont + '</div>';
    } else {
      var cache = tout ? 0 : R.np - LIMITE;
      h = '<div class="lrmp-rech-res"><p class="lrmp-rech-t" role="heading" aria-level="2">' + esc(txt('titre', {q: q})) + '</p>' +
        '<p class="lrmp-rech-n">' + esc(nb(R.np, U.p1, U.pn) + ' ' + U.dans + ' ' + nb(R.ch.length, U.un, U.pl)) + (partout ? '. ' + esc(txt('approx', {q: q})) : '') + '</p>' + pont +
        groupes(tout ? 1e9 : LIMITE) +
        (cache > 0 ? '<button type="button" class="lrmp-rech-suite" data-rech-suite>' + esc(txt('suite', {n: cache})) + '</button>' : '') + '</div>';
    }
    C.zone.innerHTML = h;
    [].forEach.call(C.zone.querySelectorAll('.lrmp-rech-c [id]'), function (e) { e.removeAttribute('id'); });
    [].forEach.call(C.zone.querySelectorAll('.lrmp-rech-c,.lrmp-rech-gt .lrmp-rech-nom'), function (e) { marquer(e); });
  }
  function barre() {
    var ms = marques(), q = champ.value.trim(), n = ms.length, b = C.zone.querySelector('.lrmp-rech-barre');
    if (!b) {
      C.zone.innerHTML = '<div class="lrmp-rech-barre" role="group" aria-label="' + esc(U.label) + '">' +
        '<button type="button" class="lrmp-rech-b" data-rech-retour><span aria-hidden="true">←</span> <span class="lrmp-rech-l"></span></button>' +
        '<p aria-live="polite"><b></b><span class="lrmp-rech-cpt"></span><span class="lrmp-rech-lib"></span></p>' +
        '<button type="button" class="lrmp-rech-f" data-rech-pas="-1" aria-label="' + esc(U.prec) + '" title="' + esc(U.prec) + '"><span aria-hidden="true">↑</span></button>' +
        '<button type="button" class="lrmp-rech-f" data-rech-pas="1" aria-label="' + esc(U.suiv) + '" title="' + esc(U.suiv) + '"><span aria-hidden="true">↓</span></button>' +
        '<button type="button" class="lrmp-rech-f" data-rech-x aria-label="' + esc(U.x) + '" title="' + esc(U.x) + '"><span aria-hidden="true">×</span></button></div>';
      b = C.zone.firstChild;
    }
    b.querySelector('.lrmp-rech-l').textContent = U.tous + (R && R.np ? ' (' + R.np + ')' : '');
    b.querySelector('p b').textContent = q;
    b.querySelector('.lrmp-rech-cpt').textContent = n > 1 ? (actif + 1) + ' / ' + n : String(n);
    b.querySelector('.lrmp-rech-lib').textContent = ' ' + (n === 1 || (!n && LG === 'fr') ? U.o1 : U.on) + ' ' + U.ici;
    [].forEach.call(b.querySelectorAll('[data-rech-pas]'), function (f) { f.hidden = n < 2; });
    b.classList.toggle('lrmp-rech-seule', n < 2);
  }
  function versResultats(tout) {
    var r = C.racine();
    vue = 'res';
    if (r) sansObs(function () { demarquer(r, true); });
    H.classList.add('lrmp-rech-q', 'lrmp-rech-r');
    resultats(tout); cote();
  }
  function versChapitre() {   // le chapitre est affiché : on surligne et on pose la barre
    vue = 'chap'; actif = 0;
    H.classList.add('lrmp-rech-q'); H.classList.remove('lrmp-rech-r');
    C.zone.innerHTML = ''; surligner(); cote(); barre();
  }
  function ouvrir(i, j) {
    var c = IDX[i], x = R.ch.filter(function (y) { return y.i === i; })[0];
    if (vue === 'res') yRes = window.scrollY;
    sansObs(function () { C.ouvrir(c.id); });
    versChapitre();
    var p = j != null ? c.ps[j] : (x && x.ps.length ? c.ps[x.ps[0]] : null), e = p && trouver(p), ms = marques(), k = 0;
    if (e) {
      var d = e.closest('details'); if (d && !d.open) sansObs(function () { d.open = true; });
      ms = marques();
      ms.some(function (m, n) { if (e.contains(m)) { k = n; return true; } return false; });
      sansObs(function () { e.classList.add('lrmp-rech-cible'); });
      setTimeout(function () { sansObs(function () { e.classList.remove('lrmp-rech-cible'); }); }, 2600);
    }
    if (ms.length) viser(k, true);
    but = e || ms[k] || C.racine(); quand = Date.now();
    if (but) but.scrollIntoView({block: e || ms[k] ? 'center' : 'start'});
  }
  function effacer(focus) {
    var r = C.racine();
    clearTimeout(tempo);
    champ.value = ''; W = []; R = null; vue = '';
    if (r) sansObs(function () { demarquer(r, true); });
    H.classList.remove('lrmp-rech-q', 'lrmp-rech-r');
    C.zone.innerHTML = ''; cote();
    if (focus) champ.focus();
  }
  function maj() {
    var w = mots(champ.value);
    if (!w.length) { var v = champ.value; effacer(); champ.value = v; croix.hidden = !v; return; }
    indexer();
    W = w; partout = false; R = chercher(w, false);
    if (!R.ch.length) { var l = chercher(w, true); if (l.ch.length) { R = l; partout = true; } }
    if (vue !== 'res') yRes = 0;
    versResultats(false);
  }
  C.effacer = function () { if (W.length || champ.value) effacer(); };
  C.compter = function (q) { var w = mots(q); if (!w.length) return 0; indexer(); return chercher(w, false).np; };
  C.lancer = function (q) { champ.value = q; croix.hidden = !q; clearTimeout(tempo); maj(); window.scrollTo(0, 0); };

  /* ---------- événements ---------- */
  champ.addEventListener('input', function () { clearTimeout(tempo); tempo = setTimeout(maj, 110); });
  champ.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { e.preventDefault(); effacer(true); }
    else if (e.key === 'Enter' || e.key === 'ArrowDown') {
      e.preventDefault(); clearTimeout(tempo); if (vue !== 'res' && mots(champ.value).length) maj();
      var b = C.zone.querySelector('.lrmp-rech-v,.lrmp-rech-gt'); if (b) b.focus();
    }
  });
  croix.addEventListener('click', function () { effacer(true); });
  liste.addEventListener('click', function (e) { var b = e.target.closest('[data-rech-ch]'); if (b) ouvrir(+b.dataset.rechCh, null); });
  C.zone.addEventListener('click', function (e) {
    var b = e.target.closest('button'), p;
    if (b && b.hasAttribute('data-rech-ch')) return ouvrir(+b.dataset.rechCh, null);
    if (b && b.hasAttribute('data-rech-aide')) { var qa = champ.value; effacer(); C.aide.onglet('aide'); C.aide.lancer(qa); return; }
    if (b && b.hasAttribute('data-rech-suite')) { var y = window.scrollY; versResultats(true); window.scrollTo(0, y); return; }
    if (b && b.hasAttribute('data-rech-retour')) { versResultats(false); window.scrollTo(0, yRes); return; }
    if (b && b.hasAttribute('data-rech-pas')) return viser(actif + (+b.dataset.rechPas));
    if (b && b.hasAttribute('data-rech-x')) return effacer();
    p = e.target.closest('.lrmp-rech-p');
    if (p && !(String(window.getSelection && window.getSelection()) && !b)) { var a = p.dataset.rechP.split(':'); ouvrir(+a[0], +a[1]); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    var a = document.activeElement, c = champ.offsetParent !== null ? champ : document.querySelector('#lrmp-rech-aide input');
    if (!c || c.offsetParent === null) return;
    if (a && (/^(input|textarea|select)$/i.test(a.tagName) || a.isContentEditable)) return;
    e.preventDefault(); c.focus(); c.select();
  });
  /* le chapitre affiché a changé (sommaire, boutons, adresse, mini-jeu qui redessine) : on y remet le surlignage */
  var obs = new MutationObserver(function (l) {
    if (occ || !W.length) return;
    if (!l.some(function (m) { return !C.zone.contains(m.target) && !C.champ.contains(m.target); })) return;
    clearTimeout(tempoObs);
    tempoObs = setTimeout(function () {
      if (!W.length) return;
      var k = actif;
      if (vue === 'res') versChapitre(); else { surligner(); cote(); }
      if (marques().length) viser(Math.min(k, marques().length - 1), true); else barre();
      if (but && but.isConnected && Date.now() - quand < 1500 && but !== C.racine()) but.scrollIntoView({block: 'center'});   // un schéma vient de s'insérer au-dessus
    }, 60);
  });
  obs.observe(C.lecture, {childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden']});
}
/* ---------- l'aide-mémoire : filtre sur place ---------- */
function aide() {
  var C = window.LRMP_RECH, A = C && C.aide;
  if (!A || A.pret || !A.racine || !A.racine()) return;
  A.pret = true;
  var H = document.documentElement, LG = (H.lang || 'fr').slice(0, 2) === 'fr' ? 'fr' : 'en', U = TXT[LG];
  var saute = SAUTE + ',.lrmp-rech,.toolbar' + (A.ignorer ? ',' + A.ignorer : '');
  var UNITE = 'li,tr,p,dt,dd,h2,h3,h4,figcaption,blockquote' + (A.entier ? ',' + A.entier : '');
  var tempo = 0, boite, champ, croix, bilan, pontB;
  var nb = function (n, un, pl) { return n + ' ' + (n > 1 ? pl : un); };
  var txt = function (k, v) { return U[k].replace(/\{(\w+)\}/g, function (_, x) { return v[x]; }); };

  /* zone jamais cherchée, à l'intérieur de l'aide-mémoire (l'onglet lui-même peut être masqué : il se cherche quand même, pour le pont) */
  function hors(e) { var x = e.closest(saute), r = A.racine(); return !!x && x !== r && r.contains(x); }
  function poser() {   // le champ, juste après le titre de l'aide-mémoire (reposé si la page redessine son aide-mémoire)
    var r = A.racine(), ou = r && r.querySelector(A.apres || 'h1');
    if (!r || (boite && boite.isConnected)) return;
    if (!boite) {
      boite = document.createElement('div');
      boite.id = 'lrmp-rech-aide'; boite.className = 'lrmp-rech'; boite.setAttribute('role', 'search');
      boite.innerHTML = '<div class="lrmp-rech-champ"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
        '<input type="search" aria-label="' + esc(U.aLabel) + '" placeholder="' + esc(U.ph) + '" title="' + esc(U.touche) + '" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">' +
        '<button type="button" class="lrmp-rech-x" aria-label="' + esc(U.x) + '" title="' + esc(U.x) + '" hidden><span aria-hidden="true">×</span></button></div>' +
        '<p class="lrmp-rech-bilan" aria-live="polite"></p><button type="button" class="lrmp-rech-pont" hidden></button>';
      champ = boite.querySelector('input'); croix = boite.querySelector('.lrmp-rech-x'); bilan = boite.querySelector('.lrmp-rech-bilan'); pontB = boite.querySelector('.lrmp-rech-pont');
      champ.addEventListener('input', function () { clearTimeout(tempo); tempo = setTimeout(maj, 110); });
      champ.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); effacer(true); } });
      croix.addEventListener('click', function () { effacer(true); });
      pontB.addEventListener('click', function () { var q = champ.value; effacer(); A.onglet('tuto'); C.lancer(q); });
    }
    if (ou) ou.insertAdjacentElement('afterend', boite); else r.insertBefore(boite, r.firstChild);
  }
  /* les passages : une ligne de liste ou de tableau, un paragraphe, une définition (terme + texte), un titre, une fiche entière */
  function unites(r) {
    var out = [], dt = null;
    [].forEach.call(r.querySelectorAll(UNITE), function (e) {
      if (hors(e) || (e.parentElement.closest(UNITE) && r.contains(e.parentElement.closest(UNITE)))) return;
      var tag = e.tagName.toLowerCase();
      if (tag === 'tr' && !e.querySelector('td')) return;
      if (tag === 'dt') { dt = e; return; }
      if (tag === 'dd' && dt) { out.push({els: [dt, e], t: plat(dt.textContent + ' ' + e.textContent), titre: false}); dt = null; return; }
      var t = plat(e.textContent);
      if (t) out.push({els: [e], t: t, titre: /^h[2-4]$/.test(tag)});
    });
    return out;
  }
  /* les rubriques : le panneau dont le titre est le premier élément, sinon le titre et ce qui le suit jusqu'au titre suivant de même rang */
  function rubriques(r) {
    var out = [];
    [].forEach.call(r.querySelectorAll('h2,h3,h4'), function (h) {
      if (hors(h) || (A.entier && h.closest(A.entier))) return;
      var p = h.parentElement, m = [], n, rang = +h.tagName[1];
      if (p !== r && h === p.firstElementChild) m = [p];
      else for (m = [h], n = h.nextElementSibling; n && !(/^H[1-6]$/.test(n.tagName) && +n.tagName[1] <= rang); n = n.nextElementSibling) m.push(n);
      out.push({h: h, m: m});
    });
    return out;
  }
  function nettoyer() {
    var r = A.racine(); if (!r) return;
    [].forEach.call(r.querySelectorAll('mark.lrmp-rech-m'), function (m) { var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize(); });
    [].forEach.call(r.querySelectorAll('.lrmp-rech-h,.lrmp-rech-ok,.lrmp-rech-garde'), function (e) { e.classList.remove('lrmp-rech-h', 'lrmp-rech-ok', 'lrmp-rech-garde'); });
  }
  function trouves(w, large) {
    var r = A.racine(), tests = w.map(function (x) { return new RegExp((large ? '' : '\\b') + x); });
    return r ? unites(r).filter(function (u) { return tests.every(function (t) { return t.test(u.t); }); }) : [];
  }
  function marquer(el, w, large) {
    var re = new RegExp((large ? '[a-z0-9]*' : '\\b') + '(?:' + w.join('|') + ')[a-z0-9]*', 'g'), noeuds = [], x;
    var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while ((x = tw.nextNode())) if (x.data.trim() && !x.parentElement.closest('script,style,svg,mark.lrmp-rech-m')) noeuds.push(x);
    noeuds.forEach(function (nd) {
      var c = carte(nd.data), k, hits = [];
      re.lastIndex = 0;
      while ((k = re.exec(c.t))) { if (!k[0]) { re.lastIndex++; continue; } hits.push([c.m[k.index], Math.max(c.m[k.index + k[0].length], c.m[k.index] + 1)]); }
      for (var i = hits.length - 1; i >= 0; i--) {
        var m2 = nd.splitText(hits[i][0]); m2.splitText(hits[i][1] - hits[i][0]);
        var m = document.createElement('mark'); m.className = 'lrmp-rech-m'; m2.parentNode.replaceChild(m, m2); m.appendChild(m2);
      }
    });
  }
  function pont(q) {
    var n = C.compter ? C.compter(q) : 0;
    pontB.hidden = !n;
    if (n) pontB.innerHTML = esc(txt('aTuto', {n: nb(n, U.p1, U.pn)})) + ' <span aria-hidden="true">→</span>';
  }
  function maj() {
    var q = champ.value.trim(), w = mots(q), r = A.racine(), large = false, T, vu = function (e) { return e.matches('.lrmp-rech-ok,.lrmp-rech-garde') || !!e.querySelector('.lrmp-rech-ok,.lrmp-rech-garde'); };
    nettoyer(); croix.hidden = !champ.value;
    if (!w.length || !r) { bilan.textContent = ''; pontB.hidden = true; H.classList.remove('lrmp-rech-a'); return; }
    T = trouves(w, false);
    if (!T.length) { T = trouves(w, true); large = T.length > 0; }
    T.forEach(function (u) { u.els.forEach(function (e) { e.classList.add('lrmp-rech-ok'); marquer(e, w, large); }); });
    var G = rubriques(r);
    G.forEach(function (g) { if (g.h.classList.contains('lrmp-rech-ok')) g.m.forEach(function (e) { e.classList.add('lrmp-rech-garde'); }); });
    G.forEach(function (g) { g.vu = g.m.some(vu); });
    var tetes = G.filter(function (g) { return g.vu; }).map(function (g) { return g.h; });
    G.forEach(function (g) {
      g.m.forEach(function (e) {
        if (!g.vu) { e.classList.add('lrmp-rech-h'); return; }
        if (e !== g.h && tetes.indexOf(e) < 0 && !vu(e)) e.classList.add('lrmp-rech-h');
      });
    });
    unites(r).forEach(function (u) {   // dans une rubrique gardée, tout passage sans le mot est masqué (sauf si le titre de la rubrique correspond)
      if (u.titre || u.els[0].classList.contains('lrmp-rech-ok')) return;
      u.els.forEach(function (e) { if (!e.closest('.lrmp-rech-garde')) e.classList.add('lrmp-rech-h'); });
    });
    /* ce qui précède la première rubrique (liens d'accès rapide, encart des fiches) ne sert à rien pendant une recherche */
    [].forEach.call(r.children, function (e) { if (e !== boite && !/^H1$/.test(e.tagName) && !e.querySelector('h1') && !e.matches('.eyebrow') && !G.some(function (g) { return g.m.indexOf(e) >= 0; }) && !vu(e)) e.classList.add('lrmp-rech-h'); });
    H.classList.add('lrmp-rech-a');
    bilan.textContent = T.length ? nb(T.length, U.p1, U.pn) + (large ? '. ' + txt('approx', {q: q}) : '') : txt('aAucun', {q: q}) + ' ' + U.conseil;
    pont(q);
  }
  function effacer(focus) { clearTimeout(tempo); champ.value = ''; maj(); if (focus) champ.focus(); }
  A.compter = function (q) { var w = mots(q); return w.length ? trouves(w, false).length : 0; };
  A.lancer = function (q) { poser(); champ.value = q; clearTimeout(tempo); maj(); window.scrollTo(0, 0); };
  A.effacer = function () { if (champ && champ.value) effacer(); };
  poser();
  new MutationObserver(function () { if (!boite.isConnected) { poser(); if (champ.value) maj(); } }).observe(A.racine(), {childList: true});
}
function tout() { demarrer(); aide(); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tout); else tout();
})();
