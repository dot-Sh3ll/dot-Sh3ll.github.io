/* Schémas interactifs des tutoriels, communs aux applis. Chargé par <!--COMMUN:schemas.js--> (assembler.py), styles dans commun/composants.css.
   Le schéma reste le dessin d'origine tant qu'on n'y touche pas ; l'interaction s'ajoute dessus. Rien n'est enregistré dans le navigateur.
   Un schéma devient interactif quand sa <figure> porte data-inter :
     data-inter="pas"      pas à pas : les parties du dessin portent data-k="1", "2"… (plusieurs clés possibles : data-k="4 5") ;
                           les textes sont les <li> d'une liste <ol class="lrmp-inter-t" hidden> placée dans la figure, dans l'ordre des pas.
     data-inter="zones"    toucher pour voir : les zones portent data-k="nom" et data-z (cliquables), les flèches data-k="nom1 nom2" ;
                           les textes sont des <li data-k="nom"> de la même liste.
     data-inter="tranches" valeurs à régler (Mage Knight, des Dégâts aux Blessures) : data-l = textes en JSON (voir schemas.py).
   Aucun texte de règle n'est écrit ici : ils viennent de la page (points de règle, légende). Ici, seulement les mots des boutons. */
(function () {
'use strict';
var TXT = {
  fr: {pas: 'Pas à pas', debut: 'Parcourir le schéma pas à pas', prec: 'Précédent', suiv: 'Suivant', tout: 'Tout voir', sur: '{i} sur {n}',
    zones: 'Touchez une zone du schéma pour voir ce qui y entre et ce qui en sort.', zone: 'Voir : {t}', moins: 'Moins', plus: 'Plus', autre: 'Autre exemple'},
  en: {pas: 'Step by step', debut: 'Go through the diagram step by step', prec: 'Previous', suiv: 'Next', tout: 'Show all', sur: '{i} of {n}',
    zones: 'Tap an area of the diagram to see what goes in and what comes out.', zone: 'Show: {t}', moins: 'Less', plus: 'More', autre: 'Another example'}
};
var LG = (document.documentElement.lang || 'fr').slice(0, 2) === 'fr' ? 'fr' : 'en', U = TXT[LG];
function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function bouton(cls, html, label) { var b = el('button', cls, html); b.type = 'button'; if (label) b.setAttribute('aria-label', label); return b; }
function cles(e) { return (e.getAttribute('data-k') || '').split(/\s+/).filter(Boolean); }
function txt(k, v) { return U[k].replace(/\{(\w+)\}/g, function (_, x) { return v[x]; }); }

/* ---------- pas à pas et zones : une partie du dessin mise en avant, son texte dessous ---------- */
function parties(fig, mode) {
  var svg = fig.querySelector('svg'), liste = fig.querySelector('.lrmp-inter-t');
  if (!svg || !liste) return;
  var items = [].slice.call(liste.children), parts = [].slice.call(svg.querySelectorAll('[data-k]'));
  var ordre = mode === 'pas' ? items.map(function (_, i) { return String(i + 1); }) : items.map(function (li) { return li.getAttribute('data-k'); });
  var cur = -1;
  var boite = el('div', 'lrmp-inter lrmp-inter-' + mode), barre = el('div', 'lrmp-inter-b'), texte = el('div', 'lrmp-inter-x');
  texte.setAttribute('aria-live', 'polite');
  var bDebut = bouton('lrmp-inter-go', '<span aria-hidden="true">▶</span> ' + U.pas, U.debut);
  var bPrec = bouton('lrmp-inter-f', '<span aria-hidden="true">←</span>', U.prec), bSuiv = bouton('lrmp-inter-f lrmp-inter-s', U.suiv + ' <span aria-hidden="true">→</span>');
  var cpt = el('span', 'lrmp-inter-c'), bTout = bouton('lrmp-inter-t0', U.tout);
  if (mode === 'pas') { barre.appendChild(bDebut); barre.appendChild(bPrec); barre.appendChild(cpt); barre.appendChild(bSuiv); }
  barre.appendChild(bTout);
  boite.appendChild(barre); boite.appendChild(texte);
  svg.insertAdjacentElement('afterend', boite);

  function voir(i) {
    cur = i;
    var k = i < 0 ? null : ordre[i];
    fig.classList.toggle('lrmp-inter-on', i >= 0);
    parts.forEach(function (p) { var on = k != null && cles(p).indexOf(k) >= 0; p.classList.toggle('on', on); if (p.hasAttribute('data-z')) p.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    texte.innerHTML = i < 0 ? (mode === 'zones' ? '<p class="lrmp-inter-h">' + U.zones + '</p>' : '') : '<p>' + items[i].innerHTML + '</p>';
    bTout.hidden = i < 0;
    if (mode === 'pas') {
      bDebut.hidden = i >= 0; bPrec.hidden = bSuiv.hidden = cpt.hidden = i < 0;
      bPrec.disabled = i <= 0; bSuiv.disabled = i >= items.length - 1;
      cpt.textContent = i < 0 ? '' : txt('sur', {i: i + 1, n: items.length});
    }
  }
  bDebut.addEventListener('click', function () { voir(0); bSuiv.focus(); });
  bPrec.addEventListener('click', function () { voir(Math.max(0, cur - 1)); });
  bSuiv.addEventListener('click', function () { voir(Math.min(items.length - 1, cur + 1)); });
  bTout.addEventListener('click', function () { voir(-1); if (mode === 'pas') bDebut.focus(); });
  parts.forEach(function (p) {
    if (!p.hasAttribute('data-z')) return;
    var i = ordre.indexOf(cles(p)[0]); if (i < 0) return;
    var t = p.querySelector('text');
    p.setAttribute('tabindex', '0'); p.setAttribute('role', 'button'); p.setAttribute('aria-pressed', 'false');
    p.setAttribute('aria-label', txt('zone', {t: t ? t.textContent : ''}));
    var agir = function () { voir(cur === i ? -1 : i); };
    p.addEventListener('click', agir);
    p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); agir(); } });
  });
  voir(-1);
}

/* ---------- des Dégâts aux Blessures : on règle les deux valeurs, on prédit, puis on voit les tranches ---------- */
function tranches(fig) {
  var L; try { L = JSON.parse(fig.getAttribute('data-l')); } catch (e) { return; }
  var D = 5, A = 2, choisi = null;
  var boite = el('div', 'lrmp-inter lrmp-inter-tr');
  boite.innerHTML = '<p class="lrmp-inter-q"><b>' + L.titre + '</b></p><div class="lrmp-inter-r"></div><p class="lrmp-inter-q lrmp-inter-qq"></p><div class="lrmp-inter-o"></div><div class="lrmp-inter-x" aria-live="polite"></div>';
  var regl = boite.querySelector('.lrmp-inter-r'), q = boite.querySelector('.lrmp-inter-qq'), opts = boite.querySelector('.lrmp-inter-o'), res = boite.querySelector('.lrmp-inter-x');
  function compteur(nom, get, set, min, max) {
    var w = el('div', 'lrmp-inter-n'), m = bouton('lrmp-inter-f', '<span aria-hidden="true">−</span>', nom + ' : ' + U.moins), p = bouton('lrmp-inter-f', '<span aria-hidden="true">+</span>', nom + ' : ' + U.plus), v = el('span', 'lrmp-inter-v');
    w.appendChild(el('span', 'lrmp-inter-nl', nom)); w.appendChild(m); w.appendChild(v); w.appendChild(p);
    m.addEventListener('click', function () { set(Math.max(min, get() - 1)); dessiner(); });
    p.addEventListener('click', function () { set(Math.min(max, get() + 1)); dessiner(); });
    w.maj = function () { v.textContent = get(); m.disabled = get() <= min; p.disabled = get() >= max; };
    regl.appendChild(w); return w;
  }
  var cD = compteur(L.degats, function () { return D; }, function (x) { D = x; choisi = null; }, 1, 12);
  var cA = compteur(L.armure, function () { return A; }, function (x) { A = x; choisi = null; }, 2, 5);
  function dessiner() {
    var bon = Math.ceil(D / A), c = [bon, D - A, Math.floor(D / A), bon + 1, bon - 1].filter(function (x, i, a) { return x > 0 && a.indexOf(x) === i; }).slice(0, 4).sort(function (a, b) { return a - b; });
    cD.maj(); cA.maj();
    q.textContent = L.question.replace('{d}', D).replace('{a}', A);
    opts.innerHTML = '';
    c.forEach(function (n) {
      var b = bouton('lrmp-inter-ch' + (choisi === n ? (n === bon ? ' ok' : ' ko') : ''), String(n));
      b.addEventListener('click', function () { choisi = n; dessiner(); });
      opts.appendChild(b);
    });
    if (choisi == null) { res.innerHTML = ''; return; }
    var h = '<div class="lrmp-inter-tg" role="img" aria-label="' + L.dessin.replace('{d}', D).replace('{a}', A).replace('{n}', bon) + '">';
    for (var i = 0; i < bon; i++) {
      h += '<span class="lrmp-inter-tt">';
      for (var j = 0; j < Math.min(A, D - i * A); j++) h += '<i></i>';
      h += '<b aria-hidden="true">✕</b></span>';
    }
    h += '</div>';
    var msg = choisi === bon ? L.oui : (choisi === D - A ? L.soustrait : L.non);
    res.innerHTML = '<p class="' + (choisi === bon ? 'ok' : 'ko') + '">' + msg.replace('{d}', D).replace('{a}', A).replace('{n}', bon) + '</p>' + h;
  }
  var svg = fig.querySelector('svg');
  (fig.querySelector('figcaption') || svg).insertAdjacentElement('afterend', boite);
  dessiner();
}

function equiper(fig) {
  if (fig.hasAttribute('data-inter-pret')) return;
  fig.setAttribute('data-inter-pret', '');
  var m = fig.getAttribute('data-inter');
  try { if (m === 'tranches') tranches(fig); else if (m === 'pas' || m === 'zones') parties(fig, m); } catch (e) { /* le schéma fixe reste affiché */ }
}
var attente = 0;
function passer() { attente = 0; [].forEach.call(document.querySelectorAll('figure[data-inter]:not([data-inter-pret])'), equiper); }
function lancer() {
  passer();
  /* les schémas arrivent dans la page à l'ouverture de chaque étape */
  new MutationObserver(function () { if (!attente) attente = requestAnimationFrame(passer); }).observe(document.body, {childList: true, subtree: true});
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lancer); else lancer();
})();
