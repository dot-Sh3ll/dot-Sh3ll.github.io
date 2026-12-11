/* Mode « Expliquer le jeu », commun à toutes les applis (inséré par assembler.py à la place de <!--PARTAGE:expliquer.js-->).
   lrmpExpliquer(boite, D) : D = {ecrans:[{t, html, dire?, piege?, pl?}], aide:html, plus?:[[quoi, quand]], ui:{…}}
   dire : la phrase à dire, en italique sous le titre ; piege : encadré, titré pl (sinon ui.piege).
   chantier : {k, t, p} = écran d'attente « Section en chantier » à la place des écrans (mode pas encore validé).
   Ordre : les écrans, puis l'aide-mémoire, puis « Pour plus tard » (si D.plus). Boutons : Précédent, Suivant (jusqu'au dernier écran), Plein écran ; flèches du clavier quand la boîte est visible.
   Astuce « ← → pour passer d'un écran à l'autre » à droite des boutons (texte : ui.clavier, sinon selon la langue de la page), masquée sur écran tactile ou étroit. */
window.lrmpExpliquer=function(boite,D){
  if(D.chantier){const c=D.chantier;boite.innerHTML=`<div class="ex-stage ex-chantier"><div class="ex-num">${c.k}</div><h2>${c.t}</h2><div class="ex-corps"><p class="big1">${c.p}</p></div></div>`;return}
  const u=D.ui,N=D.ecrans.length,P=D.plus&&D.plus.length?1:0,T=N+1+P;
  let i=0;
  const CL={fr:'pour passer d\'un écran à l\'autre',en:'to move between screens',de:'zum Blättern'},
    LB={fr:'Flèches gauche et droite du clavier',en:'Left and right arrow keys',de:'Pfeiltasten links und rechts'},
    lg=(document.documentElement.lang||'fr').slice(0,2),clavier=u.clavier||CL[lg]||CL.en,
    astuce=`<p class="ex-clavier"><span class="ex-touches" role="img" aria-label="${u.clavierTouches||LB[lg]||LB.en}"><kbd>←</kbd><kbd>→</kbd></span>${clavier}</p>`;
  function contenu(){
    if(i<N){const e=D.ecrans[i];
      return {num:u.ecran.replace('{n}',i+1).replace('{t}',N),titre:e.t,cite:e.dire||'',
        corps:e.html+(e.piege?`<div class="ex-piege"><b>${e.pl||u.piege}</b><p>${e.piege}</p></div>`:'')}}
    if(i===N)return {num:u.aide,titre:u.aideTitre,cite:'',corps:`<div class="ex-ref">${D.aide}</div>`};
    return {num:u.plus,titre:u.plusTitre,cite:'',
      corps:`<p class="big1">${u.plusIntro}</p><ul class="ex-plus">${D.plus.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul>`}}
  /* Direction « L'étagère » (body.livre, 11/12/2026) : on raconte à la table. La phrase à dire sur une fiche bristol,
     ce que la table voit en cartes sur le tapis, le rappel en post-it collé sous la fiche, la progression en cartes distribuées. */
  const LIVRE=document.body.classList.contains('livre'),
    LL={fr:{dire:'À dire à la table',voit:'Ce que la table voit',suiv:'Suivant : '},en:{dire:'Say it at the table',voit:'What the table sees',suiv:'Next: '}}[lg==='fr'?'fr':'en'];
  function titreDe(k){return k<N?D.ecrans[k].t:k===N?u.aideTitre:u.plusTitre}
  function dessinerLivre(){
    const fin=i===T-1,e=i<N?D.ecrans[i]:null,c=contenu();
    const main=`<div class="ex-main" aria-hidden="true">${Array.from({length:T},(_,k)=>`<i class="${k===i?'on':k<i?'vu':''}${k>=N?' fin':''}"></i>`).join('')}</div><div class="ex-num">${c.num}</div>`;
    const piege=e&&e.piege?`<aside class="ex-postit"><b>${e.pl||u.piege}</b><p>${e.piege}</p></aside>`:'';
    const corps=e?e.html:c.corps;
    const milieu=e&&e.dire?`<div class="ex-grille"><div class="ex-gauche"><div class="ex-dire"><p class="ex-dl">${u.direLab||LL.dire}</p><p class="ex-cite">${e.dire}</p></div>${piege}</div>
      <div class="ex-voit"><p class="ex-lab">${u.voitLab||LL.voit}</p><div class="ex-corps">${corps}</div></div></div>`:`<div class="ex-corps">${corps}</div>${piege}`;
    boite.innerHTML=`<div class="ex-stage ex-livre${i===N+1?' ex-p':''}${i===N?' ex-a':''}">${main}<h2>${c.titre}</h2>${milieu}</div>
      <div class="ex-nav"><button type="button" data-x="prec" aria-keyshortcuts="ArrowLeft" ${i?'':'disabled'}>← ${u.precedent}</button>${fin?'':`<button type="button" class="pri" data-x="suiv" aria-keyshortcuts="ArrowRight">${LL.suiv}${titreDe(i+1)} →</button>`}
      ${document.fullscreenEnabled?`<button type="button" data-x="fs">${u.pleinEcran}</button>`:''}${astuce}</div>`;
    const b=k=>boite.querySelector(`[data-x="${k}"]`);
    b('prec').onclick=()=>aller(i-1);if(b('suiv'))b('suiv').onclick=()=>aller(i+1);
    ajuster();
    if(b('fs'))b('fs').onclick=()=>{try{const r=document.fullscreenElement?document.exitFullscreen():boite.requestFullscreen();if(r&&r.catch)r.catch(()=>{})}catch(e){}}}
  function dessiner(){
    if(LIVRE)return dessinerLivre();
    const c=contenu(),fin=i===T-1;
    boite.innerHTML=`<div class="ex-stage">
      <div class="ex-num">${c.num}</div><h2>${c.titre}</h2>${c.cite?`<p class="ex-cite">${c.cite}</p>`:''}<div class="ex-corps">${c.corps}</div>
      <div class="ex-points" aria-hidden="true">${Array.from({length:T},(_,k)=>`<i class="${k===i?'on':''}${k>=N?' fin':''}"></i>`).join('')}</div></div>
      <div class="ex-nav"><button type="button" data-x="prec" aria-keyshortcuts="ArrowLeft" ${i?'':'disabled'}>${u.precedent}</button><button type="button" class="pri" data-x="suiv" aria-keyshortcuts="ArrowRight" ${fin?'disabled':''}>${u.suivant}</button>
      ${document.fullscreenEnabled?`<button type="button" data-x="fs">${u.pleinEcran}</button>`:''}${astuce}</div>`;
    const b=k=>boite.querySelector(`[data-x="${k}"]`);
    b('prec').onclick=()=>aller(i-1);b('suiv').onclick=()=>aller(i+1);
    ajuster();
    if(b('fs'))b('fs').onclick=()=>{try{const r=document.fullscreenElement?document.exitFullscreen():boite.requestFullscreen();if(r&&r.catch)r.catch(()=>{})}catch(e){}}}
  /* Plein écran : resserrer le contenu par pas de 4 % (jusqu'à 76 %) tant que la boîte dépasse l'écran. */
  function ajuster(){const s=boite.querySelector('.ex-stage');if(!s)return;s.style.removeProperty('--ex-z');
    if(document.fullscreenElement!==boite)return;
    for(let z=.96;z>=.76&&boite.scrollHeight>boite.clientHeight+1;z-=.04)s.style.setProperty('--ex-z',z.toFixed(2))}
  function aller(k){i=Math.max(0,Math.min(T-1,k));dessiner();const s=boite.querySelector('.ex-stage');if(s&&!document.fullscreenElement&&s.getBoundingClientRect().top<0)s.scrollIntoView({block:'start'})}
  document.addEventListener('keydown',e=>{if(!boite.offsetParent&&document.fullscreenElement!==boite)return;if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName||''))return;
    if(e.key==='ArrowRight'||e.key===' '){aller(i+1);e.preventDefault()}else if(e.key==='ArrowLeft')aller(i-1)});
  document.addEventListener('fullscreenchange',ajuster);addEventListener('resize',ajuster);
  dessiner();
};
