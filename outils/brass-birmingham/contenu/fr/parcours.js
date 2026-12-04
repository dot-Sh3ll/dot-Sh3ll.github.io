/* Brass Birmingham, contenu français. Sources des règles : le livret VF (Funforge, v2018.11) et, pour les précisions, le « Teaching Guide and FAQ » (FAQ officielle de BGG).
   Plan validé par Paul le 04/12/2026 (Claude Doc « Brass Birmingham · plan du tutoriel »). Termes : ceux du livret VF, un seul mot par notion.
   Mise en scène (de ma part) : partie à 2 joueurs ; quatre lieux du plateau dessinés, cases et canaux lus sur la photo du plateau, à confirmer.
   Chaque question donne la bonne réponse en premier ; le moteur change l'ordre. p = [[erreur, jamais affichée], bon réflexe affiché]. */
const PARC={
blocs:["Le cadre","Votre premier tour"],
venir:["Charbon, fer et bière","Vendre","Les autres actions","La Manche et la fin des canaux","Les chemins de fer et la fin"],
pos:["Avant la partie","Deux Manches","À votre tour · chaque action","Action Construction","Action Réseau"],
ui:{
 hpT:"Vous avez déjà joué à ce jeu ?",hpP:"Deux raccourcis, sans refaire tout le parcours.",rapT:"Avant de continuer : vous vous souvenez ?",rapP:"Une question sur une étape déjà lue. Retrouver une règle de tête la fixe mieux que la relire, et à la table personne ne vous montrera le texte.",rapRev:"Revoir « {t} »",
 pos:"Où dans la partie",regles:"Les points de règle",quiz:"Quiz",br:"Bon réflexe",brs:"Bons réflexes",ref:"Pour référence",nonRegle:"Pas tout à fait. La règle :",fait:"Étape terminée ✓",termine:"terminée",
 etapeSur:"Chapitre {c} sur {nc} · {p} · étape {n} sur {t}",chSur:"{n} chapitre{s} terminé{s} sur {t}",bientot:"bientôt",
 chantier:"La suite arrive : les chapitres 3 à 7 sont en cours d'écriture. En attendant, l'aide-mémoire reprend ce que vous venez d'apprendre.",versAide:"Ouvrir l'aide-mémoire",
 sommaireOn:"Afficher le sommaire",sommaireOff:"Masquer le sommaire",
 pas:"Décision {n} sur {t}",suite:"Décision suivante",voir:"Voir le bilan",re:"Recommencer",non:"Non.",revoir:"Revoir « {t} »",
 assez:"Bilan : {n} sur {t} sans erreur. C'est suffisant : étape terminée. Chaque ligne marquée ✗ ouvre l'étape à revoir.",
 court:"Bilan : {n} sur {t} sans erreur. Il en faut {m} pour terminer l'étape : revoyez les lignes marquées ✗, puis recommencez.",
 defiT:"Vous connaissez déjà ?",defiP:"Essayez « {t} ». Réussi du premier coup, tout le chapitre est tenu pour terminé.",defiB:"Essayer",
 connuT:"Chapitre tenu pour connu. Ses bons réflexes, tout de même :",
 pause:"Fin du chapitre « {b} » : un bon endroit pour s'arrêter. Reprendre demain fixe mieux.",
 theme:{dark:"Thème : sombre",light:"Thème : clair"}},
tb:{ind:{co:"Filature de coton",ch:"Mine de charbon",fe:"Usine sidérurgique",ma:"Manufacture",ce:"Usine de céramique",br:"Brasserie"},
 ab:{co:"Filature",ch:"Mine",fe:"Usine sid.",ma:"Manuf.",ce:"Céramique",br:"Brasserie"},
 lieux:{wo:"Wolverhampton",wa:"Walsall",du:"Dudley",bi:"Birmingham"},
 planAlt:"Quatre lieux du plateau, leurs cases et les canaux qui les relient",
 planLeg:{base:"Quatre lieux du plateau, dessinés simplement.",can:"Pointillés bleus : canal libre.",lia:"Bande pleine : tuile Liaison posée.",v:"Tuile cuivre : à vous.",a:"Tuile grise : à votre adversaire.",niv:"Chiffre romain : niveau ; petits carrés : cubes sur la tuile.",res:"Bannière cuivre : lieu de votre Réseau."},
 tl:{empT:"Sur votre plateau",cout:"Coût imprimé à gauche : 5 £",recto:"Recto",recoit:"Reçoit 2 cubes de charbon à sa construction",verso:"Verso",lia:"⬡⬡",pv:"1 PV",rev:"Revenu : +4 cases",
  leg:"La Mine de charbon I, sur votre plateau, puis la tuile de ses deux côtés. Au verso : 1 PV, +4 cases de revenu, et, en haut à droite, deux icônes qui comptent pour les Liaisons voisines."},
 carteL:"Carte Lieu",carteI:"Carte Industrie",
 cartes:{du:["l","or","Dudley"],cov:["l","pu","Coventry"],wal:["l","ro","Walsall"],sta:["l","ro","Stafford"],coa:["l","or","Coalbrookdale"],bir:["l","pu","Birmingham"],
  fe:["i","","Usine sidérurgique"],br:["i","","Brasserie"],ma:["i","","Manufacture"]},
 jouee:"Jouée",piochee:"Piochée",defaussee:"Défaussée",
 argent:"Argent",revenu:"Niveau de revenu",depense:"Dépensé (sur votre tuile Personnage)",manche:"Manche",vous:"Vous",adv:"Votre adversaire",depenses:"dépensées dans la Manche",marFer:"Marché du fer"},
e:[
{id:"but",b:0,pos:0,t:"Le but et les deux Périodes",l:"Vous êtes un entrepreneur des Midlands, en Angleterre, entre 1770 et 1870. Vous construisez des industries et vous les reliez, d'abord par des canaux, puis par des chemins de fer. Le but : marquer le plus de points de victoire (PV).",
 r:["<b>La partie se joue en deux Périodes</b> : d'abord la Période des canaux, puis la Période des chemins de fer. Le joueur qui a le plus de PV à la fin de la Période des chemins de fer gagne.",
    "<b>Les PV se comptent à la fin de chaque Période</b>. Chacun marque pour ses Liaisons, les canaux et chemins de fer qu'il a posés, et pour ses tuiles Industrie retournées. On verra cette histoire de tuiles retournées au chapitre 4. Quelques PV arrivent aussi en cours de partie, grâce à la bière des Marchands.",
    "<b>Chaque Période se joue en Manches</b> : 10 Manches à 2 joueurs, 9 à 3 joueurs, 8 à 4 joueurs. À chaque Manche, chaque joueur joue son tour.",
    "<b>Un jeu de concurrence, mais pas chacun dans son coin.</b> Les canaux, le charbon et la bière des autres joueurs vous serviront souvent, et les vôtres leur serviront aussi. Vous verrez comment au chapitre 3."],
 q:[{q:"Fin de la Période des canaux. Votre adversaire a 40 PV, vous en avez 32. Que se passe-t-il ?",
  o:["La partie continue avec la Période des chemins de fer : le vainqueur se décide à la fin de celle-ci.","Votre adversaire gagne : il a le plus de PV.","Les PV repartent de zéro pour la Période des chemins de fer."],
  w:"Les PV de la Période des canaux restent acquis, et la partie continue : on désigne le vainqueur à la fin de la Période des chemins de fer."}]},
{id:"plateau",b:0,pos:0,t:"Le plateau central",l:"Le plateau central est la carte des Midlands. Voyons ensemble les choses qui doivent retenir votre attention.",
 r:["<b>Les lieux</b> portent leur nom sur une bannière de couleur : Birmingham, Dudley, Walsall… Chaque lieu a des <b>cases</b>, et chaque case montre une industrie, parfois deux. Une tuile Industrie se pose sur une case de même type.",
    "<b>Les lignes</b> qui relient les lieux sont des canaux et des chemins de fer. On y pose des tuiles Liaison : des canaux pendant la Période des canaux, des chemins de fer pendant la Période des chemins de fer. <b>Attention à bien suivre ces lignes</b> : on ne peut pas poser un canal ou un chemin de fer partout, seulement sur une ligne imprimée qui relie deux lieux.",
    "<b>Les Marchands</b> se trouvent au bord du plateau : Warrington, Nottingham, Shrewsbury, Oxford et Gloucester. On n'y construit rien : leurs tuiles Marchand achètent vos marchandises. Ce sera le sujet du chapitre 4.",
    "<b>Le Marché du charbon et le Marché du fer</b> vendent et achètent des cubes. On en parlera plus en détail au chapitre 3.",
    "<b>Tout autour du plateau</b>, la piste Progression porte votre marqueur de PV et votre marqueur de Revenu. Dans un coin, la piste Ordre de la manche porte les tuiles Personnage : elle dit qui joue en premier. <b>Attention à ne pas confondre vos deux marqueurs</b> sur la piste Progression : quand vous avancez votre revenu ou vos PV, vérifiez que vous déplacez le bon. L'erreur arrive vite."],
 fig:"carte",figL:"Dans ce tutoriel, nous regarderons surtout ces quatre lieux, au centre du plateau.",
 q:[{q:"Regardez le dessin. Pouvez-vous construire une Mine de charbon à Wolverhampton ?",
  o:["Oui, sur la case qui montre une Manufacture et une Mine.","Non : cette case montre aussi une Manufacture, elle lui est réservée.","Oui, sur n'importe quelle case libre de Wolverhampton."],
  w:"Une tuile se pose sur une case qui montre son industrie, même si elle en montre une autre aussi. La case qui ne montre que la Manufacture ne peut pas recevoir de Mine."}]},
{id:"vos-tuiles",b:0,pos:0,t:"Votre plateau de joueur et vos tuiles",l:"Devant vous, votre plateau de joueur range vos tuiles Industrie, par industrie et par niveau. Il dit aussi ce que chacune coûte.",
 r:["<b>Six industries</b> : Filature de coton, Mine de charbon, Usine sidérurgique, Manufacture, Usine de céramique et Brasserie. Chacune a plusieurs tuiles, empilées par niveau (I, II, III…) sur votre plateau.",
    "<b>Vous prenez toujours la tuile de plus bas niveau</b> de l'industrie choisie. Pour atteindre un niveau supérieur, il faut d'abord sortir les tuiles d'en dessous : en les construisant, ou avec l'action Développement, que vous verrez au chapitre 5.",
    "<b>Le coût</b> est imprimé à gauche de chaque emplacement : de l'argent (en livres, £), et parfois du charbon ou du fer.",
    "<b>Une tuile a deux faces.</b> Le recto montre son niveau et ce qu'elle reçoit ou demande. Le verso se reconnaît à sa moitié supérieure noire : il montre ses PV (en bas à gauche), le revenu qu'elle rapporte (la flèche, en bas à droite) et des icônes qui comptent pour les Liaisons (en haut à droite). Comment retourner une tuile sur son verso ? Vous le verrez au chapitre 4.",
    "<b>Au départ</b>, chacun a 17 £, son marqueur de Revenu sur la case 10 de la piste Progression, 8 cartes en main, et une carte face cachée qui commence sa pile de défausse."],
 fig:"tuiles",
 ref:["Une petite demi-lune à côté d'un emplacement dit pendant quelle Période cette tuile peut être construite. Vous la retrouverez au chapitre 7.","Sur la piste Progression, la pièce à côté de votre marqueur de Revenu donne votre Niveau de revenu : la case 10 correspond au Niveau 0."],
 q:[{q:"Vous construisez une Manufacture. Sur votre plateau, il reste les Manufactures II, III et IV. Laquelle posez-vous ?",
  o:["La II : on prend toujours la tuile de plus bas niveau.","La IV : celle qui rapporte le plus.","Celle de votre choix, du moment que vous payez son coût."],
  w:"On prend toujours la tuile de plus bas niveau de l'industrie choisie. Les niveaux suivants se débloquent une tuile après l'autre."}]},
{id:"tour-montre",b:1,pos:1,t:"Deux Manches montrées",l:"Avant d'entrer dans le détail, regardez vos deux premières Manches se dérouler, dans une partie à 2 joueurs. Ne cherchez pas à tout retenir : chaque moment aura ensuite son étape.",lab:"tm"},
{id:"cartes",b:1,pos:2,t:"Une carte par action",l:"À votre tour, vous faites deux actions. Et chaque action vous coûte une carte de votre main.",
 r:["<b>Deux actions par tour</b>, à choisir parmi six : Construction, Réseau, Développement, Vente, Emprunt et Prospection. Vous pouvez faire deux fois la même. Ce chapitre vous montre les deux premières ; les autres viendront plus tard. <b>Une exception</b> : à la toute première Manche de la Période des canaux, chacun ne fait qu'une action.",
    "<b>Chaque action défausse une carte</b>, face visible, sur votre pile de défausse. Seule la Construction demande une carte précise ; pour toutes les autres actions, n'importe quelle carte convient.",
    "<b>Vous pouvez passer</b> au lieu de faire une action. Vous défaussez quand même une carte.",
    "<b>L'argent que vous dépensez</b> se pose sur votre tuile Personnage, sur la piste Ordre de la manche. Vous verrez au chapitre 6 pourquoi il compte.",
    "<b>À la fin de votre tour</b>, piochez pour revenir à 8 cartes. Quand la pioche est vide, vous ne piochez plus : votre main diminue jusqu'à la fin de la Période."],
 p:[["Passer sans défausser","Chaque action coûte une carte, même quand vous passez : vous défaussez toujours deux cartes par tour, une seule à la toute première Manche."]],
 ref:["Les cartes Joker ne vont pas dans votre défausse : elles retournent sur leur pile, au milieu du plateau. Vous les verrez au chapitre 5."],
 q:[{q:"Deuxième Manche. Vous avez fait votre première action, et rien d'utile ne s'offre à vous pour la seconde. Que faites-vous ?",
  o:["Vous passez, en défaussant une carte de votre main.","Vous passez sans défausser : vous gardez la carte pour plus tard.","Vous devez faire une action, même inutile."],
  w:"Passer est permis, mais coûte une carte, comme toute action."}]},
{id:"construire",b:1,pos:3,t:"Construire",l:"La Construction pose une de vos tuiles Industrie sur le plateau. C'est la seule action qui demande une carte précise.",
 r:["<b>Avec une carte Lieu</b>, vous construisez dans ce lieu-là, même s'il ne fait pas partie de votre Réseau (c'est l'étape suivante).",
    "<b>Avec une carte Industrie</b>, vous construisez l'industrie qu'elle montre (ou l'une d'elles, si elle en montre plusieurs), dans un lieu de votre Réseau.",
    "<b>Sur quelle case ?</b> Si possible, une case libre qui ne montre que votre industrie. Sinon, une case libre qui la montre avec une autre. Si aucune case libre ne la montre, vous ne pouvez pas construire dans ce lieu.",
    "<b>Payez</b> le coût imprimé sur votre plateau de joueur. S'il demande du charbon ou du fer, vous verrez au chapitre 3 d'où ils viennent. Une Mine de charbon ou une Usine sidérurgique reçoit aussitôt ses cubes, indiqués sur la tuile.",
    "<b>Pendant la Période des canaux</b>, chaque joueur a au plus une tuile Industrie par lieu. D'autres joueurs peuvent construire dans le même lieu que vous."],
 p:[["Construire avec une carte Industrie hors de son Réseau","Une carte Lieu construit dans ce lieu, même hors de votre Réseau. Une carte Industrie construit cette industrie, dans votre Réseau."],
    ["Poser une seconde tuile dans un lieu une fois la première retournée","Pendant la Période des canaux, vous gardez une seule tuile Industrie par lieu, toute la Période."]],
 ref:["Tant que vous n'avez aucune tuile sur le plateau, ni Industrie ni Liaison, une carte Industrie vous laisse construire dans n'importe quel lieu qui a une case libre pour cette industrie.",
      "Une Brasserie reçoit 1 Tonneau de bière si elle est construite pendant la Période des canaux, 2 pendant la Période des chemins de fer.",
      "Joker Lieu : n'importe quel lieu nommé, sauf les deux Fermes-Brasseries. Joker Industrie : n'importe quelle industrie, dans votre Réseau. Vous les verrez au chapitre 5."],
 q:[{q:"Avec la carte Lieu Birmingham, vous construisez une Manufacture à Birmingham. Deux cases sont libres, encadrées sur le dessin. Sur laquelle posez-vous la tuile ?",
  plan:{T:{bi:[0,0,['fe',1,'a',0,4],0]},hc:[['bi',0],['bi',1]]},
  o:["Sur la case qui ne montre que la Manufacture.","Sur la case Filature / Manufacture.","Sur celle de votre choix."],
  w:"Une case qui ne montre que votre industrie passe avant une case qui la partage avec une autre."}]},
{id:"reseau",b:1,pos:3,t:"Votre Réseau",l:"Votre Réseau dit où une carte Industrie vous laisse construire, et où vous pouvez poser une Liaison.",
 r:["<b>Un lieu fait partie de votre Réseau</b> s'il contient au moins une de vos tuiles Industrie, ou s'il touche une de vos tuiles Liaison.",
    "Une tuile Liaison touche deux lieux : <b>les deux</b> entrent dans votre Réseau, même si vous n'y avez rien construit.",
    "Les tuiles des autres joueurs ne mettent rien dans votre Réseau. Elles vous serviront autrement, pour le charbon et la bière : ce sera au chapitre 3."],
 p:[["Compter dans son Réseau un lieu atteint par le canal d'un adversaire","Un lieu est dans votre Réseau s'il porte une de vos tuiles Industrie, ou s'il touche une de vos tuiles Liaison."]],
 ref:["Un lieu de Marchand prolonge le Réseau comme les autres. Une Liaison vers Gloucester le met dans votre Réseau, et vous pouvez poser la suivante depuis Gloucester."],
 q:[{q:"Quels lieux font partie de votre Réseau ?",
  plan:{T:{du:[['ch',1,'v',0,2],0],wa:[['fe',1,'a',0,4],0]},Li:[['du','bi','v'],['bi','wa','a']]},
  o:["Dudley et Birmingham.","Dudley, Birmingham et Walsall : un canal relie Birmingham à Walsall.","Dudley seulement : vous n'avez rien construit à Birmingham."],
  w:"Dudley porte votre Mine, et votre canal touche Dudley et Birmingham. Le canal de votre adversaire n'ajoute rien à votre Réseau."}]},
{id:"canal",b:1,pos:4,t:"Poser un canal",l:"L'action Réseau pose une tuile Liaison sur le plateau. Pendant la Période des canaux, ce sont des canaux.",
 r:["<b>Défaussez n'importe quelle carte</b>, puis posez une tuile Liaison sur un canal libre : un canal sans aucune tuile Liaison, à qui que ce soit, qui touche un lieu de votre Réseau.",
    "<b>Un canal coûte 3 £.</b> Pendant la Période des canaux, une action Réseau pose un seul canal. Pour en poser deux, faites l'action deux fois.",
    "<b>Seulement sur un canal</b> : les lignes qui ne sont que des chemins de fer attendent la Période des chemins de fer.",
    "Tant que vous n'avez aucune tuile sur le plateau, ni Industrie ni Liaison, vous pouvez poser votre premier canal où vous voulez."],
 q:[{q:"Ce tour-ci, vous voulez poser un canal entre Dudley et Birmingham, puis un autre entre Birmingham et Walsall. Combien de cartes et d'argent cela vous coûte-t-il ?",
  o:["2 cartes et 6 £ : deux actions Réseau, une par canal.","1 carte et 6 £ : une seule action Réseau pose les deux canaux.","1 carte et 3 £ : le second canal est gratuit."],
  w:"Pendant la Période des canaux, une action Réseau pose un seul canal, à 3 £. Deux canaux, ce sont deux actions, donc deux cartes."}]},
{id:"premier-tour",b:1,pos:1,t:"À vous de jouer : votre premier tour",l:"Cinq décisions, sans aide. Chaque réponse est vérifiée contre la règle, et le bilan vous dit quoi revoir.",lab:"ps"}],
tm:{t:"Deux Manches, moment par moment",h:"Partie à 2 joueurs, Période des canaux. L'appli joue pour vous ; avancez quand vous êtes prêt.",n:"Moment {n} sur {t}",prec:"← Retour",suiv:"Suite →",
 fini:"Voilà vos deux premières Manches. Si tout n'est pas encore clair, c'est normal : les étapes qui suivent reprennent chaque moment.",
 pas:[["Le départ","Vous avez 17 £, 8 cartes en main, et votre marqueur de Revenu sur la case 10 de la piste Progression, celle du Niveau de revenu 0. Le plateau est vide."],
  ["Manche 1 · une seule action","À la toute première Manche, chacun ne fait qu'une action. Vous choisissez la Construction. Vous défaussez la carte Lieu Dudley, qui permet de construire à Dudley. Dudley a une case Mine de charbon : vous y posez votre Mine de charbon I, la tuile de plus bas niveau. Elle coûte 5 £, imprimés sur votre plateau, et reçoit 2 cubes de charbon."],
  ["Fin de votre tour","Les 5 £ dépensés vont sur votre tuile Personnage. Vous piochez une carte pour revenir à 8. Vous n'avez fait qu'une action, donc défaussé une seule carte."],
  ["Fin de la Manche","Votre adversaire a dépensé 8 £, vous 5 £ : comme vous avez dépensé le moins, vous jouerez en premier à la Manche 2. Chacun reçoit ensuite l'argent de son Niveau de revenu : 0 £ pour vous. Le détail viendra au chapitre 6."],
  ["Manche 2 · action 1, Réseau","Vous défaussez une carte, ici Stafford : pour cette action, n'importe laquelle convient. Pour 3 £, vous posez un canal entre Dudley et Birmingham. Ce canal touche Dudley, déjà dans votre Réseau grâce à votre Mine. Maintenant, Birmingham en fait partie aussi."],
  ["Action 2, Construction","Vous défaussez la carte Industrie Usine sidérurgique : elle permet de construire une Usine sidérurgique dans votre Réseau, donc à Birmingham. Coût : 5 £ et 1 charbon. Ce charbon, vous le prenez gratuitement sur votre Mine de Dudley, reliée à Birmingham par votre canal. Pourquoi c'est possible, vous le verrez au chapitre 3. L'Usine reçoit 4 cubes de fer."],
  ["Le fer part au Marché","Juste après sa construction, une Usine sidérurgique remplit les cases vides du Marché du fer. Au départ, seules les deux cases à 1 £ sont vides : 2 cubes y partent, et vous rapportent 2 £. Il en reste 2 sur votre Usine. Le Marché aussi a son chapitre, le chapitre 3."]]},
cs:{ps:{t:"À vous de jouer : votre premier tour",h:"Cinq décisions, sans aide ; chaque réponse est vérifiée contre la règle.",bravo:"Cinq décisions sans faute : chaque règle appliquée.",
 b:{act:["Une seule action à la première Manche","cartes"],carte:["Carte Industrie : dans votre Réseau","construire"],cas:["La case qui ne montre que votre industrie","construire"],lieu:["Une seule de vos tuiles par lieu, aux canaux","construire"],can:["Un canal par action Réseau, 3 £","canal"]},
 pas:[{k:"act",q:"Première Manche de la partie. Combien d'actions faites-vous, et combien de cartes défaussez-vous ?",
   o:["Une action, et une carte défaussée.","Deux actions, et deux cartes défaussées.","Deux actions, et une seule carte défaussée."],
   w:"À la toute première Manche de la Période des canaux, chacun ne fait qu'une action, contre une carte."},
  {k:"carte",q:"Votre Mine est à Dudley ; vous n'avez rien posé d'autre. Avec la carte Industrie Manufacture, pouvez-vous construire une Manufacture à Birmingham ?",
   o:["Non : une carte Industrie construit dans votre Réseau, et Birmingham n'en fait pas partie.","Oui : Birmingham a une case Manufacture libre.","Oui, en payant 3 £ de plus."],
   w:"Une carte Industrie construit dans un lieu de votre Réseau. La carte Lieu Birmingham, elle, l'aurait permis."},
  {k:"cas",q:"Votre canal met Birmingham dans votre Réseau. Avec la carte Industrie Manufacture, vous construisez à Birmingham. Les deux cases encadrées sont libres. Laquelle prenez-vous ?",
   o:["La case Manufacture seule.","La case Filature / Manufacture.","Celle de votre choix."],
   w:"Une case qui ne montre que votre industrie passe avant une case partagée."},
  {k:"lieu",q:"Période des canaux. Vous avez déjà votre Mine à Dudley. Avec la carte Lieu Dudley, pouvez-vous construire votre Usine sidérurgique sur la seconde case de Dudley ?",
   o:["Non : pendant la Période des canaux, une seule de vos tuiles Industrie par lieu.","Oui : la case Usine sidérurgique est libre.","Oui, parce que vous jouez la carte de ce lieu."],
   w:"Pendant la Période des canaux, chaque joueur a au plus une tuile Industrie par lieu, quelle que soit la carte jouée."},
  {k:"can",q:"Il vous reste 9 £. Vous voulez relier Birmingham à Walsall pendant ce tour. Que faites-vous ?",
   o:["Une action Réseau : une carte défaussée, 3 £, et le canal est posé.","Deux actions Réseau : un canal en demande deux.","Une action Réseau à 5 £."],
   w:"Pendant la Période des canaux, une action Réseau pose un canal pour 3 £. Ici, il touche Birmingham, dans votre Réseau."}]}},
aide:`<h1>Aide-mémoire</h1>
<p class="chantier">Bêta : cet aide-mémoire couvre les deux premiers chapitres. Il grandira avec le tutoriel.</p>
<h2>Votre tour</h2>
<ol class="phases"><li><b>Deux actions</b>, chacune contre une carte défaussée face visible. Une seule action à la toute première Manche de la Période des canaux.</li>
<li><b>L'argent dépensé</b> va sur votre tuile Personnage.</li>
<li><b>Piochez</b> pour revenir à 8 cartes, tant que la pioche n'est pas vide.</li></ol>
<h2>À ne pas oublier</h2>
<ul class="quand"><li><b>Quand vous passez :</b> défaussez quand même une carte.</li>
<li><b>Quand vous construisez avec une carte Industrie :</b> seulement dans un lieu de votre Réseau. Avec une carte Lieu : dans ce lieu, même hors de votre Réseau.</li>
<li><b>Quand vous construisez pendant la Période des canaux :</b> une seule de vos tuiles Industrie par lieu.</li>
<li><b>Quand vous prenez une tuile :</b> toujours la tuile de plus bas niveau de l'industrie choisie.</li>
<li><b>Quand vous choisissez une case :</b> d'abord une case qui ne montre que votre industrie, sinon une case partagée.</li></ul>
<h2>Votre Réseau</h2>
<p>Les lieux qui portent une de vos tuiles Industrie, et ceux que touche une de vos tuiles Liaison.</p>
<h2>Les actions vues jusqu'ici</h2>
<ul class="quand"><li><b>Construction :</b> la carte qui convient · la tuile de plus bas niveau · la case · le coût imprimé sur votre plateau.</li>
<li><b>Réseau, Période des canaux :</b> n'importe quelle carte · 3 £ · un canal libre qui touche votre Réseau · un seul canal par action.</li>
<li><b>Passer :</b> une carte défaussée.</li></ul>
<h2>Mise en place d'un joueur</h2>
<ol><li>Un plateau de joueur, 17 £, une tuile Personnage, et les tuiles Liaison et Industrie de votre couleur, empilées côté recto sur votre plateau.</li>
<li>Votre marqueur de PV sur la case 0 de la piste Progression, votre marqueur de Revenu sur la case 10.</li>
<li>8 cartes en main, et 1 carte face cachée pour commencer votre pile de défausse.</li>
<li>Les tuiles Personnage sont placées au hasard sur la piste Ordre de la manche.</li></ol>`
};
