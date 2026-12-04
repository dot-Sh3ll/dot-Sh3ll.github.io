/* Phrase d'encouragement sous la barre de progression d'« Apprendre » (textes de Paul, 02/12/2026).
   lrmpElan(chapitres terminés, nombre de chapitres) ; '' une fois tout terminé (l'encart de soutien prend la place). */
function lrmpElan(ch,nb){
  var en=(document.documentElement.lang||'fr').slice(0,2)==='en',r=nb-ch;
  var T=en?{z:'Off you go with the first chapter!',c1:'Well done, that is a good start!',c2:'You are finding your rhythm!',c3:'Three chapters already! You are making good progress!',
    m:'Halfway there!',pm:'More than halfway there!',x:'Nothing can stop you!',r2:'Only two chapters left!',r1:'Almost there: one last chapter!'}
   :{z:'C’est parti pour le premier chapitre !',c1:'Bravo, c’est un bon début !',c2:'Vous prenez le rythme !',c3:'Trois chapitres déjà ! Vous avancez bien !',
    m:'La moitié est faite !',pm:'Plus de la moitié est faite !',x:'Rien ne vous arrête !',r2:'Plus que deux chapitres !',r1:'Vous y êtes presque : un dernier chapitre !'};
  if(r<=0)return '';
  if(ch<=0)return T.z;
  if(r===1)return T.r1;
  if(r===2)return T.r2;
  if(ch===1)return T.c1;
  if(ch===2)return T.c2;
  if(ch===3)return T.c3;
  if(ch*2===nb)return T.m;
  if(ch===Math.ceil(nb/2))return T.pm;
  return T.x;
}
