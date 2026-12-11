/* Encarts de soutien : don (Ko-fi) et achat du jeu (lien affilié Ludum, pages françaises seulement).
   Source unique des textes et des liens. Les pages appellent window.lrmpSoutien(type) et posent le HTML rendu :
     'epreuve' : sous le bilan d'une épreuve finale réussie (don + « Acheter le jeu » en français) ;
     'partie'  : à la fin d'une partie jouée avec un compagnon (don seul) ;
     'fin'     : encart compact dans le sommaire d'« Apprendre », entre la progression et la recherche, une fois tout le parcours terminé ;
     'fin-guide' : encart de fin d'un guide de stratégie (Twilight Struggle, Pax Pamir), dans le sommaire, sous la barre de progression, une fois le quiz final fini, quel que soit le score : don + achat en français seulement ;
     'boite'   : petit encart « Il vous manque la boîte ? » + achat du jeu, en français seulement (guides de stratégie) ;
     'ligne-don', 'ligne-gamme' : une ligne discrète (don ; gamme du jeu sur Ludum, en français seulement) ;
     'ligne-achat' : une ligne discrète en bas du sommaire d'« Apprendre » tant que le parcours n'est pas terminé (achat du jeu, en français seulement ;
                     parcours terminé, la page la masque : l'encart 'fin' prend le relais).
   Les pages posent <div data-lrmp-soutien="type"></div> : il est rempli au chargement et à chaque nouvel affichage (MutationObserver).
   Rien n'est enregistré dans le navigateur. Chaque clic est compté par GoatCounter (événement « clic-<quoi>-<jeu> »). */
(function(){
  var EN=(document.documentElement.lang||'fr').slice(0,2)==='en';
  var KOFI='https://ko-fi.com/paulmoussard', AFF='?aff=72';
  var JEUX={
    'mage-knight':['Mage Knight Ultimate Edition','https://www.ludum.fr/narratif-immersif/mage-knight-ultimate-edition-1673'],
    'puerto-rico':['Puerto Rico 1897','https://www.ludum.fr/gestion-optimisation/puerto-rico-1897-3455'],
    'nemesis':['Nemesis : Retaliation','https://www.ludum.fr/conquete-affrontement/nemesis-retaliation-12169'],
    'imperium':['Imperium Antique','https://www.ludum.fr/gestion-optimisation/imperium-antique-1741'],
    'aeons-end':['Aeon’s End','https://www.ludum.fr/jeux-de-strategie-inities/aeon-s-end-486'],
    'spirit-island':['Spirit Island','https://www.ludum.fr/8496-gamme-spirit-island'],
    'brass-birmingham':['Brass Birmingham','https://www.ludum.fr/gestion-optimisation/brass-birmingham-642'],
    'twilight-struggle':['Twilight Struggle','https://www.ludum.fr/gestion-optimisation/twilight-struggle-edition-694'],
    'pax-pamir':['Pax Pamir','https://www.ludum.fr/gestion-optimisation/pax-pamir-seconde-edition-1156'],
    'ark-nova':['Ark Nova','https://www.ludum.fr/jeux-de-societe-expert/ark-nova-2414']
  };
  var GAMMES={'aeons-end':['Aeon\u2019s End','https://www.ludum.fr/8384-gamme-aeon-s-end']};
  var T=EN?{
    epreuve:['Did this tutorial help?','It is free. If you would like to thank me, a coffee helps me prepare the next game.'],
    fin:'Well done! Tutorial finished \uD83D\uDD25<br>Was it useful?',
    finGuide:'Well done! Strategy studied \uD83D\uDD25<br>Was it useful?',
    partie:['Did this companion help?','It is free. If you would like to thank me, a coffee helps me prepare the next game.'],
    don:'Buy me a coffee', gratuit:'This tool is free.'
  }:{
    epreuve:['Ce tutoriel vous a servi ?','Il est gratuit. Si vous voulez me remercier, un café m’aide à préparer le prochain jeu.'],
    fin:'Bravo ! Tutoriel terminé \uD83D\uDD25<br>Il vous a été utile ?',
    finGuide:'Bravo ! Stratégie étudiée \uD83D\uDD25<br>Elle vous a été utile ?',
    partie:['Ce compagnon vous a servi ?','Il est gratuit. Si vous voulez me remercier, un café m’aide à préparer le prochain jeu.'],
    don:'Offrir un café', gratuit:'Cet outil est gratuit.', manque:'Il vous manque une boîte ?', gamme:'Voir la gamme {j} sur Ludum', aff:'(lien affilié pour soutenir mon travail)', boite:'Il vous manque la boîte ?', achat:'Acheter {j} sur Ludum',
    affilie:'Lien affilié : en achetant par ce lien, vous soutenez mon travail. Ludum me reverse une commission sur votre achat.'
  };
  var jeu=location.pathname.split('/').filter(Boolean)[0]||'';
  window.lrmpSoutien=function(type){
    if(type==='fin'){ var f=JEUX[jeu]; return '<aside class="lrmp-soutien lrmp-soutien-c"><p class="lrmp-soutien-t">'+T.fin+'</p>'
      +'<p class="lrmp-soutien-b"><a class="lrmp-soutien-don" href="'+KOFI+'" target="_blank" rel="noopener" data-lrmp-clic="don-fin">'+T.don+' \u2764\uFE0F</a></p>'
      +(!EN&&f?'<p class="lrmp-soutien-n">'+T.boite+' <a href="'+f[1]+AFF+'" target="_blank" rel="sponsored noopener" data-lrmp-clic="achat-fin">'+T.achat.replace('{j}',f[0])+'</a> '+T.aff+'</p>':'')+'</aside>'; }
    if(type==='fin-guide'){ var g2=JEUX[jeu]; return '<aside class="lrmp-soutien lrmp-soutien-c lrmp-soutien-g"><p class="lrmp-soutien-t">'+T.finGuide+'</p>'
      +'<p class="lrmp-soutien-b"><a class="lrmp-soutien-don" href="'+KOFI+'" target="_blank" rel="noopener" data-lrmp-clic="don-fin-guide">'+T.don+' \u2764\uFE0F</a></p>'
      +(!EN&&g2?'<p class="lrmp-soutien-n">'+T.boite+' <a href="'+g2[1]+AFF+'" target="_blank" rel="sponsored noopener" data-lrmp-clic="achat-fin-guide">'+T.achat.replace('{j}',g2[0])+'</a> '+T.aff+'</p>':'')+'</aside>'; }
    if(type==='boite'){ var x=JEUX[jeu]; return EN||!x?'':'<aside class="lrmp-soutien lrmp-soutien-c"><p class="lrmp-soutien-t">'+T.boite+'</p>'
      +'<p class="lrmp-soutien-n"><a href="'+x[1]+AFF+'" target="_blank" rel="sponsored noopener" data-lrmp-clic="achat-guide">'+T.achat.replace('{j}',x[0])+'</a> '+T.aff+'</p></aside>'; }
    if(type==='ligne-don') return '<p class="lrmp-soutien-l">'+T.gratuit+' <a href="'+KOFI+'" target="_blank" rel="noopener" data-lrmp-clic="don-ligne">'+T.don+'</a></p>';
    if(type==='ligne-achat'){ var b=JEUX[jeu]; return EN||!b?'':'<p class="lrmp-soutien-l">'+T.boite+' <a href="'+b[1]+AFF+'" target="_blank" rel="sponsored noopener" data-lrmp-clic="achat-sommaire">'+T.achat.replace('{j}',b[0])+'</a> '+T.aff+'</p>'; }
    if(type==='ligne-gamme'){ var g=GAMMES[jeu]; return EN||!g?'':'<p class="lrmp-soutien-l">'+T.manque+' <a href="'+g[1]+AFF+'" target="_blank" rel="sponsored noopener" data-lrmp-clic="achat-gamme">'+T.gamme.replace('{j}',g[0])+'</a> '+T.aff+'</p>'; }
    var t=T[type]; if(!t) return '';
    var j=JEUX[jeu], achat=!EN&&type==='epreuve'&&j;
    return '<aside class="lrmp-soutien"><p class="lrmp-soutien-t">'+t[0]+'</p><p>'+t[1]+'</p>'
      +'<p class="lrmp-soutien-b"><a class="lrmp-soutien-don" href="'+KOFI+'" target="_blank" rel="noopener" data-lrmp-clic="don-'+type+'">'+T.don+(type==='epreuve'?' \u2764\uFE0F':'')+'</a></p>'
      +(achat?'<p class="lrmp-soutien-b"><span>'+T.boite+'</span> <a class="lrmp-soutien-achat" href="'+j[1]+AFF+'" target="_blank" rel="sponsored noopener" data-lrmp-clic="achat-'+type+'">'+T.achat.replace('{j}',j[0])+'</a></p>'
        +'<p class="lrmp-soutien-n">'+T.affilie+'</p>':'')
      +'</aside>';
  };
  /* les pages posent des <div data-lrmp-soutien="type"> (ce script est chargé après leur premier affichage) : on les remplit au chargement, puis à chaque nouvel affichage */
  var poser=function(){ [].forEach.call(document.querySelectorAll('[data-lrmp-soutien]:not([data-lrmp-ok])'),function(e){ e.setAttribute('data-lrmp-ok','1'); e.innerHTML=window.lrmpSoutien(e.getAttribute('data-lrmp-soutien')); }); };
  var lancer=function(){ poser(); try{ new MutationObserver(poser).observe(document.body,{childList:true,subtree:true}); }catch(_){} };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',lancer); else lancer();
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest&&e.target.closest('[data-lrmp-clic]'); if(!a) return;
    try{ if(window.goatcounter&&window.goatcounter.count) window.goatcounter.count({path:'clic-'+a.getAttribute('data-lrmp-clic')+'-'+jeu,title:'Clic '+a.getAttribute('data-lrmp-clic'),event:true}); }catch(_){}
  });
})();
