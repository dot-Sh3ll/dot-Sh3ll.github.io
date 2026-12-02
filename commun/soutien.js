/* Encarts de soutien : don (Ko-fi) et achat du jeu (lien affilié Ludum, pages françaises seulement).
   Source unique des textes et des liens. Les pages appellent window.lrmpSoutien(type) et posent le HTML rendu :
     'epreuve' : sous le bilan d'une épreuve finale réussie (don + « Acheter le jeu » en français) ;
     'partie'  : à la fin d'une partie jouée avec un compagnon (don seul).
   Rien n'est enregistré dans le navigateur. Chaque clic est compté par GoatCounter (événement « clic-<quoi>-<jeu> »). */
(function(){
  var EN=(document.documentElement.lang||'fr').slice(0,2)==='en';
  var KOFI='https://ko-fi.com/paulmoussard', AFF='?aff=72';
  var JEUX={
    'mage-knight':['Mage Knight Ultimate Edition','https://www.ludum.fr/narratif-immersif/mage-knight-ultimate-edition-1673'],
    'puerto-rico':['Puerto Rico 1897','https://www.ludum.fr/gestion-optimisation/puerto-rico-1897-3455'],
    'nemesis':['Nemesis : Retaliation','https://www.ludum.fr/conquete-affrontement/nemesis-retaliation-12169'],
    'imperium':['Imperium Antique','https://www.ludum.fr/gestion-optimisation/imperium-antique-1741'],
    'aeons-end':['Aeon’s End','https://www.ludum.fr/jeux-de-strategie-inities/aeon-s-end-486']
  };
  var T=EN?{
    epreuve:['Did this tutorial help?','It is free. If you would like to thank me, a coffee helps me prepare the next game.'],
    partie:['Did this companion help?','It is free. If you would like to thank me, a coffee helps me prepare the next game.'],
    don:'Buy me a coffee'
  }:{
    epreuve:['Ce tutoriel vous a servi ?','Il est gratuit. Si vous voulez me remercier, un café m’aide à préparer le prochain jeu.'],
    partie:['Ce compagnon vous a servi ?','Il est gratuit. Si vous voulez me remercier, un café m’aide à préparer le prochain jeu.'],
    don:'Offrir un café', boite:'Il vous manque la boîte ?', achat:'Acheter {j} chez Ludum',
    affilie:'Lien affilié : Ludum me reverse une commission sur votre achat.'
  };
  var jeu=location.pathname.split('/').filter(Boolean)[0]||'';
  window.lrmpSoutien=function(type){
    var t=T[type]; if(!t) return '';
    var j=JEUX[jeu], achat=!EN&&type==='epreuve'&&j;
    return '<aside class="lrmp-soutien"><p class="lrmp-soutien-t">'+t[0]+'</p><p>'+t[1]+'</p>'
      +'<p class="lrmp-soutien-b"><a class="lrmp-soutien-don" href="'+KOFI+'" target="_blank" rel="noopener" data-lrmp-clic="don-'+type+'">'+T.don+'</a></p>'
      +(achat?'<p class="lrmp-soutien-b"><span>'+T.boite+'</span> <a class="lrmp-soutien-achat" href="'+j[1]+AFF+'" target="_blank" rel="sponsored noopener" data-lrmp-clic="achat-'+type+'">'+T.achat.replace('{j}',j[0])+'</a></p>'
        +'<p class="lrmp-soutien-n">'+T.affilie+'</p>':'')
      +'</aside>';
  };
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest&&e.target.closest('[data-lrmp-clic]'); if(!a) return;
    try{ if(window.goatcounter&&window.goatcounter.count) window.goatcounter.count({path:'clic-'+a.getAttribute('data-lrmp-clic')+'-'+jeu,title:'Clic '+a.getAttribute('data-lrmp-clic'),event:true}); }catch(_){}
  });
})();
