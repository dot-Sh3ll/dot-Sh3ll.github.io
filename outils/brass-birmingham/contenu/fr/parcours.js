/* Brass Birmingham, contenu français. Sources des règles : le livret VF (Funforge, v2018.11) et, pour les précisions, le « Teaching Guide and FAQ » (FAQ officielle de BGG).
   Plan validé par Paul le 04/12/2026 (Claude Doc « Brass Birmingham · plan du tutoriel »). Termes : ceux du livret VF, un seul mot par notion.
   Mise en scène (de ma part) : partie à 2 joueurs ; quatre lieux du plateau dessinés, cases et canaux lus sur la photo du plateau, à confirmer.
   Chaque question donne la bonne réponse en premier ; le moteur change l'ordre. p = [[erreur, jamais affichée], bon réflexe affiché]. */
const PARC={
blocs:["Le cadre","Votre premier tour","Charbon, fer et bière","Vendre","Les autres actions","La Manche et la fin des canaux","Les chemins de fer et la fin"],
venir:[],
pos:["Avant la partie","Deux Manches","À votre tour · chaque action","Action Construction","Action Réseau","Quand vous construisez ou vendez","Action Construction · payer le coût","Action Vente","Quand une tuile est retournée","Action Développement","Action Emprunt","Action Prospection","Fin de la Manche","Fin d'une Période","Fin de la Période des canaux","Fin de la partie"],
ui:{
 sch:"Schéma {n}",retT:"Vous revenez : trois questions avant de reprendre",retP:"Elles portent sur des étapes que vous avez terminées. Une erreur vous propose de revoir l'étape.",hpT:"Vous avez déjà joué à ce jeu ?",hpP:"Deux raccourcis, sans refaire tout le parcours.",rapT:"Avant de continuer : vous vous souvenez ?",rapP:"Une question sur une étape déjà lue. Retrouver une règle de tête la fixe mieux que la relire, et à la table personne ne vous montrera le texte.",rapRev:"Revoir « {t} »",
 pos:"Où dans la partie",regles:"Les points de règle",quiz:"Quiz",br:"Bon réflexe",brs:"Bons réflexes",ref:"Pour référence",nonRegle:"Pas tout à fait. La règle :",fait:"Étape terminée ✓",termine:"terminée",
 etapeSur:"Chapitre {c} sur {nc} · {p} · étape {n} sur {t}",chSur:"{n} chapitre{s} terminé{s} sur {t}",bientot:"bientôt",
 chantier:"La suite arrive : le chapitre 7 est en cours d'écriture. En attendant, l'aide-mémoire reprend ce que vous venez d'apprendre.",versAide:"Ouvrir l'aide-mémoire",
 sommaireOn:"Afficher le sommaire",sommaireOff:"Masquer le sommaire",
 pas:"Décision {n} sur {t}",suite:"Décision suivante",voir:"Voir le bilan",re:"Recommencer",non:"Non.",revoir:"Revoir « {t} »",
 assez:"Bilan : {n} sur {t} sans erreur. C'est suffisant : étape terminée. Chaque ligne marquée ✗ ouvre l'étape à revoir.",
 court:"Bilan : {n} sur {t} sans erreur. Il en faut {m} pour terminer l'étape : revoyez les lignes marquées ✗, puis recommencez.",
 defiT:"Vous connaissez déjà ?",defiP:"Essayez « {t} ». Réussi du premier coup, tout le chapitre est tenu pour terminé.",defiB:"Essayer",
 connuT:"Chapitre tenu pour connu. Ses bons réflexes, tout de même :",
 pause:"Fin du chapitre « {b} » : un bon endroit pour s'arrêter. Une nuit de repos permet de mieux retenir ce qui a été appris aujourd'hui.",
 theme:{dark:"Thème : sombre",light:"Thème : clair"}},
tb:{dev:{"titre": "Votre plateau de joueur : les Manufactures", "tu": [["I", "Retirée · 1 fer"], ["II", "Retirée · 1 fer"], ["III", ""]], "cle": "Barrées : les deux tuiles retirées par un même Développement, la I puis la II. Elles retournent dans la boîte."},moins3:"−3 Niveaux",carteJ:"Carte Joker",
 ind:{co:"Filature de coton",ch:"Mine de charbon",fe:"Usine sidérurgique",ma:"Manufacture",ce:"Usine de céramique",br:"Brasserie"},
 ab:{co:"Filature",ch:"Mine",fe:"Usine sid.",ma:"Manuf.",ce:"Céramique",br:"Brasserie"},
 lieux:{wo:"Wolverhampton",wa:"Walsall",du:"Dudley",bi:"Birmingham",ox:"Oxford"},merVide:"vide",caseRev:"Case de revenu",bonusOx:"Bonus : +2 cases de revenu",
 tm2:{recto:"Recto",biere:"Demande 1 Tonneau de bière pour être vendue",verso:"Verso",pv:"3 PV",rev:"Revenu",n:"+5 cases",leg:"La Manufacture I, recto et verso. Le recto dit combien de Tonneaux demande sa vente. Le verso, ses PV et le revenu qu'elle rapporte."},
 planAlt:"Quatre lieux du plateau, leurs cases et les canaux qui les relient",
 mainT:"Votre main",pis:{alt:"Une portion de la piste Progression.",cases:"+{n} cases",base:"Chaque case porte son numéro. La pièce sous un groupe de cases donne le Niveau de revenu de ces cases.",rv:"Disque cuivre : votre marqueur de Revenu.",pv:"Disque violet : votre marqueur de PV.",fl:"Cercle en pointillé : sa case de départ."},planLeg:{ret:"Bande noire en haut : tuile retournée.",hex:"⬡ : icône de Liaison.",hl:"Cadre violet : le lieu dont on parle.",mar:"Oxford : lieu de Marchand. Ses tuiles Marchand montrent ce qu'elles achètent. Rond brun : Tonneau de bière du Marchand.",base:"Quatre lieux du plateau, dessinés simplement.",can:"Pointillés bleus : canal libre.",lia:"Bande pleine : tuile Liaison posée.",v:"Tuile cuivre : à vous.",a:"Tuile grise : à votre adversaire.",niv:"Chiffre romain : niveau.",cub:"Petits carrés : cubes sur la tuile.",res:"Bannière cuivre : lieu de votre Réseau."},
 tl:{empT:"Sur votre plateau",cout:"Coût imprimé à gauche : 5 £",recto:"Recto",recoit:"Reçoit 2 cubes de charbon à sa construction",verso:"Verso",lia:"⬡⬡",pv:"1 PV",rev:"Revenu",n:"+4 cases",
  leg:"La Mine de charbon I, sur votre plateau, puis la tuile de ses deux côtés. Au verso : 1 PV, +4 cases de revenu, et, en haut à droite, deux icônes qui comptent pour les Liaisons voisines."},
 carteL:"Carte Lieu",carteI:"Carte Industrie",
 cartes:{jl:["j", "", "Joker Lieu"],ji:["j", "", "Joker Industrie"],du:["l","or","Dudley"],cov:["l","pu","Coventry"],wal:["l","ro","Walsall"],sta:["l","ro","Stafford"],coa:["l","or","Coalbrookdale"],bir:["l","pu","Birmingham"],
  fe:["i","","Usine sidérurgique"],br:["i","","Brasserie"],ma:["i","","Manufacture"]},
 jouee:"Jouée",piochee:"Piochée",defaussee:"Défaussée",
 argent:"Argent",revenu:"Niveau de revenu",depense:"Dépensé (sur votre tuile Personnage)",manche:"Manche",vous:"Vous",adv:"Votre adversaire",depenses:"dépensées dans la Manche",marFer:"Marché du fer",marCh:"Marché du charbon",vide:"vide : {p} £ le cube"},
hp:[{id:"reprise",t:"Oui, et j'ai besoin de me rafraîchir la mémoire",l:"Quatorze situations tirées de tout le tutoriel, avec leurs dessins. Une erreur ? La ligne du bilan vous renvoie à l'étape à relire.",lab:"rp"},
 {id:"avant-de-jouer",t:"Mini-quiz avant d'y rejouer",l:"Six questions pour vérifier que les règles qu'on oublie le plus sont bien là. Rien n'est enregistré.",lab:"av"}],
rp:{t:"Parcours de reprise",h:"Rien n'est enregistré : refaites-le quand vous voulez.",bravo:"Tout est revenu, sans faute. Bonne partie !",revoir:"Reprise terminée. Chaque ligne marquée ✗ ouvre l'étape à relire avant de jouer.",
 bq:{charbon:"Le charbon vient de la Mine reliée la plus proche",biere:"La bière d'un adversaire doit être reliée",vente:"Un Marchand qui montre votre industrie",bonus:"Seul le Tonneau du Marchand à qui vous vendez",rail:"Double pose : la bière vient d'une Brasserie","construire-rail":"Aux chemins de fer, plusieurs tuiles par lieu"}},
av:{t:"Six questions avant la partie",h:"Les règles les plus souvent oubliées. Rien n'est enregistré.",bravo:"Six sur six : vous êtes prêt. Bonne partie !",revoir:"Quiz terminé. Chaque ligne marquée ✗ ouvre l'étape à relire avant de jouer.",
 bq:{cartes:"Passer coûte une carte",reseau:"Votre Réseau : vos tuiles et vos Liaisons seulement",fer:"Le fer n'a besoin d'aucune liaison",retourner:"Le revenu avance de cases, pas de Niveaux",emprunt:"Emprunt : 3 Niveaux, pas 3 cases","apres-canaux":"Les tuiles de niveau 1 quittent le plateau central"}},
e:[
{id:"but",b:0,pos:0,t:"Le but et les deux Périodes",l:"Vous êtes un entrepreneur des Midlands, en Angleterre, entre 1770 et 1870. Vous construisez des industries et vous les reliez, d'abord par des canaux, puis par des chemins de fer. Le but : marquer le plus de points de victoire (PV).",
 r:["<b>La partie se joue en deux Périodes</b> : d'abord la Période des canaux, puis la Période des chemins de fer. Le joueur qui a le plus de PV à la fin de la Période des chemins de fer gagne.",
    "<b>Les PV se comptent à la fin de chaque Période</b>. Chacun marque pour ses Liaisons, les canaux et chemins de fer qu'il a posés, et pour ses tuiles Industrie retournées. On verra cette histoire de tuiles retournées au chapitre 4. Quelques PV arrivent aussi en cours de partie, grâce à la bière des Marchands.",
    "<b>Vos cartes décident de ce que vous construisez, et où.</b> Une carte Lieu vous laisse construire dans ce lieu-là. Une carte Industrie vous laisse construire cette industrie, dans un lieu de votre Réseau (ce qu'est votre Réseau, vous le verrez au chapitre 2). À chaque action, vous jouez une carte de votre main.",
    "<b>Chaque Période se joue en Manches</b> : 10 Manches à 2 joueurs, 9 à 3 joueurs, 8 à 4 joueurs. À chaque Manche, chaque joueur joue son tour.",
    "<b>Un jeu de concurrence, mais pas chacun dans son coin.</b> Les canaux, le charbon et la bière des autres joueurs vous serviront souvent, et les vôtres leur serviront aussi. Vous verrez comment au chapitre 3."],
 q:[{q:"Fin de la Période des canaux. Votre adversaire a 40 PV, vous en avez 32. Que se passe-t-il ?",
  o:["La partie continue avec la Période des chemins de fer : le vainqueur se décide à la fin de celle-ci.","Votre adversaire gagne : il a le plus de PV.","Les PV repartent de zéro pour la Période des chemins de fer."],
  w:"Les PV de la Période des canaux restent acquis, et la partie continue : on désigne le vainqueur à la fin de la Période des chemins de fer."}]},
{id:"plateau",b:0,pos:0,t:"Le plateau central",l:"Le plateau central est la carte des Midlands. Voyons ensemble les choses qui doivent retenir votre attention.",
 r:["<b>Les lieux</b> portent leur nom sur une bannière de couleur : Birmingham, Dudley, Walsall… Chaque lieu a des <b>cases</b>, et chaque case montre une industrie, parfois deux (voir schéma 1). Une tuile Industrie se pose sur une case de même type.",
    "<b>Les lignes</b> qui relient les lieux sont des canaux et des chemins de fer (voir schéma 1). On y pose des tuiles Liaison : des canaux pendant la Période des canaux, des chemins de fer pendant la Période des chemins de fer. <b>Attention à bien suivre ces lignes</b> : on ne peut pas poser un canal ou un chemin de fer partout, seulement sur une ligne imprimée qui relie deux lieux.",
    "<b>Les Marchands</b> se trouvent au bord du plateau : Warrington, Nottingham, Shrewsbury, Oxford et Gloucester. On n'y construit rien : leurs tuiles Marchand achètent vos marchandises. Ce sera le sujet du chapitre 4.",
    "<b>Le Marché du charbon et le Marché du fer</b> vendent et achètent des cubes. On en parlera plus en détail au chapitre 3.",
    "<b>Tout autour du plateau</b>, la piste Progression porte votre marqueur de PV et votre marqueur de Revenu (voir schéma 2). Dans un coin, la piste Ordre de la manche porte les tuiles Personnage : elle dit qui joue en premier. <b>Attention à ne pas confondre vos deux marqueurs</b> sur la piste Progression : quand vous avancez votre revenu ou vos PV, vérifiez que vous déplacez le bon. L'erreur arrive vite."],
 fig:"carte",figL:"Dans ce tutoriel, nous regarderons surtout ces quatre lieux, au centre du plateau.",fig2:"pisteDep",fig2L:"La piste Progression en début de partie : votre marqueur de PV sur la case 0, votre marqueur de Revenu sur la case 10.",
 q:[{q:"Regardez le dessin. Pouvez-vous construire une Mine de charbon à Wolverhampton ?",
  o:["Oui, sur la case qui montre une Manufacture et une Mine.","Non : cette case montre aussi une Manufacture, elle lui est réservée.","Oui, sur n'importe quelle case libre de Wolverhampton."],
  w:"Une tuile se pose sur une case qui montre son industrie, même si elle en montre une autre aussi. La case qui ne montre que la Manufacture ne peut pas recevoir de Mine."}]},
{id:"vos-tuiles",b:0,pos:0,t:"Votre plateau de joueur et vos tuiles",l:"Devant vous, votre plateau de joueur range vos tuiles Industrie, par industrie et par niveau. Il dit aussi ce que chacune coûte.",
 r:["<b>Six industries</b> : Filature de coton, Mine de charbon, Usine sidérurgique, Manufacture, Usine de céramique et Brasserie. Chacune a plusieurs tuiles, empilées par niveau (I, II, III…) sur votre plateau.",
    "<b>Vous prenez toujours la tuile de plus bas niveau</b> de l'industrie choisie. Pour atteindre un niveau supérieur, il faut d'abord sortir les tuiles d'en dessous : en les construisant, ou avec l'action Développement, que vous verrez au chapitre 5.",
    "<b>Le coût</b> est imprimé à gauche de chaque emplacement : de l'argent (en livres, £), et parfois du charbon ou du fer (voir schéma 1).",
    "<b>Une tuile a deux faces.</b> Le recto montre son niveau et ce qu'elle reçoit ou demande. Le verso se reconnaît à sa moitié supérieure noire (voir schéma 1) : il montre ses PV (en bas à gauche), le revenu qu'elle rapporte (la flèche, en bas à droite) et des icônes qui comptent pour les Liaisons (en haut à droite). Comment retourner une tuile sur son verso ? Vous le verrez au chapitre 4.",
    "<b>Au départ</b>, chacun a 17 £, son marqueur de Revenu sur la case 10 de la piste Progression, 8 cartes en main, et une carte face cachée qui commence sa pile de défausse."],
 fig:"tuiles",
 ref:["Une petite demi-lune à côté d'un emplacement dit pendant quelle Période cette tuile peut être construite. Vous la retrouverez au chapitre 7.","Sur la piste Progression, la pièce à côté de votre marqueur de Revenu donne votre Niveau de revenu : la case 10 correspond au Niveau 0."],
 q:[{q:"Vous construisez une Manufacture. Sur votre plateau, il reste les Manufactures II, III et IV. Laquelle posez-vous ?",
  o:["La II : on prend toujours la tuile de plus bas niveau.","La IV : celle qui rapporte le plus.","Celle de votre choix, du moment que vous payez son coût."],
  w:"On prend toujours la tuile de plus bas niveau de l'industrie choisie. Les niveaux suivants se débloquent une tuile après l'autre."}]},
{id:"tour-montre",b:1,pos:1,t:"Deux Manches montrées",l:"Avant d'entrer dans le détail, regardez vos deux premières Manches se dérouler, dans une partie à 2 joueurs. Ne cherchez pas à tout retenir : chaque moment aura ensuite son étape.",lab:"tm"},
{id:"cartes",b:1,pos:2,t:"Une carte par action",l:"À votre tour, vous faites deux actions. Et chaque action vous coûte une carte de votre main.",
 r:["<b>Deux actions par tour</b>, à choisir parmi six : Construction, Réseau, Développement, Vente, Emprunt et Prospection. Vous pouvez faire deux fois la même. Ce chapitre vous montre les deux premières. Les autres viendront plus tard. <b>Une exception</b> : à la toute première Manche de la Période des canaux, chacun ne fait qu'une action.",
    "<b>Chaque action défausse une carte</b>, face visible, sur votre pile de défausse. Seule la Construction demande une carte précise. Pour toutes les autres actions, n'importe quelle carte convient.",
    "<b>Vous pouvez passer</b> au lieu de faire une action. Vous défaussez quand même une carte.",
    "<b>L'argent que vous dépensez</b> se pose sur votre tuile Personnage, sur la piste Ordre de la manche. Il détermine qui commencera la Manche suivante : celui qui a le moins dépensé pendant la Manche jouera en premier.",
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
{id:"reseau",b:1,pos:3,t:"Votre Réseau",l:"Votre Réseau détermine où vous pourrez construire vos industries et créer des Liaisons.",
 r:["<b>Un lieu fait partie de votre Réseau</b> s'il contient au moins une de vos tuiles Industrie, ou s'il touche une de vos tuiles Liaison.",
    "Une tuile Liaison touche deux lieux : <b>les deux</b> entrent dans votre Réseau, même si vous n'y avez rien construit.",
    "Les tuiles des autres joueurs ne mettent rien dans votre Réseau. Elles vous serviront autrement, pour le charbon et la bière : ce sera au chapitre suivant."],
 p:[["Compter dans son Réseau un lieu atteint par le canal d'un adversaire","Un lieu est dans votre Réseau s'il porte une de vos tuiles Industrie, ou s'il touche une de vos tuiles Liaison."]],
 ref:["Un lieu de Marchand prolonge le Réseau comme les autres. Une Liaison vers Gloucester le met dans votre Réseau, et vous pouvez poser la suivante depuis Gloucester."],
 q:[{q:"Quels lieux font partie de votre Réseau ?",
  plan:{T:{du:[['ch',1,'v',0,2],0],wa:[['fe',1,'a',0,4],0]},Li:[['du','bi','v'],['bi','wa','a']]},
  o:["Dudley et Birmingham.","Dudley, Birmingham et Walsall : un canal relie Birmingham à Walsall.","Dudley seulement : vous n'avez rien construit à Birmingham."],
  w:"Dudley porte votre Mine, et votre canal touche Dudley et Birmingham. Le canal de votre adversaire n'ajoute rien à votre Réseau."}]},
{id:"canal",b:1,pos:4,t:"Poser un canal",l:"L'action Réseau pose une tuile Liaison sur le plateau. Pendant la Période des canaux, ce sont… des canaux.",
 r:["<b>Défaussez n'importe quelle carte</b>, puis posez une tuile Liaison sur un canal libre : un canal sans aucune tuile Liaison, qui touche un lieu de votre Réseau.",
    "<b>Un canal coûte 3 £.</b> Pendant la Période des canaux, une action Réseau pose un seul canal. Pour en poser deux, faites l'action deux fois.",
    "<b>Seulement sur un canal</b> : les lignes qui ne sont que des chemins de fer attendent la Période des chemins de fer.",
    "Tant que vous n'avez aucune tuile sur le plateau, ni Industrie ni Liaison, vous pouvez poser votre premier canal où vous voulez."],
 q:[{q:"Ce tour-ci, vous voulez poser un canal entre Dudley et Birmingham, puis un autre entre Birmingham et Walsall. Combien de cartes et d'argent cela vous coûte-t-il ?",
  o:["2 cartes et 6 £ : deux actions Réseau, une par canal.","1 carte et 6 £ : une seule action Réseau pose les deux canaux.","1 carte et 3 £ : le second canal est gratuit."],
  w:"Pendant la Période des canaux, une action Réseau pose un seul canal, à 3 £. Deux canaux, ce sont deux actions, donc deux cartes."}]},
{id:"premier-tour",b:1,pos:1,t:"À vous de jouer : votre premier tour",l:"Cinq situations, saurez-vous prendre les bonnes décisions ? Le bilan vous dit quoi revoir.",lab:"ps"},
{id:"relies",b:2,pos:5,t:"Des lieux reliés",l:"Votre Réseau vous dit où construire. Pour le charbon et la bière, une autre question compte : les lieux sont-ils reliés ?",
 r:["<b>Deux lieux sont reliés</b> s'il existe une suite continue de tuiles Liaison entre eux (voir schéma 1).",
    "<b>Peu importe à qui sont ces tuiles</b> : les canaux de vos adversaires vous relient aussi bien que les vôtres (voir schéma 1).",
    "<b>Relié n'est pas la même chose que Réseau.</b> Votre Réseau sert à construire et à poser des Liaisons. « Relié » sert pour le charbon, la bière d'un adversaire et la Vente. Deux lieux de votre Réseau peuvent très bien ne pas être reliés entre eux."],
 fig:"relies",figL:"Dudley et Walsall sont reliés : votre canal mène à Birmingham, celui de votre adversaire continue jusqu'à Walsall.",
 p:[["Croire qu'on ne peut passer que par ses propres canaux","Deux lieux sont reliés par une suite continue de tuiles Liaison, à qui qu'elles soient."]],
 q:[{q:"Wolverhampton et Birmingham sont-ils reliés ?",plan:{T:{du:[['ch',1,'v',0,2],0]},Li:[['wo','du','a'],['du','bi','v']],hl:['wo','bi']},
  o:["Oui : le canal de votre adversaire et le vôtre forment une suite continue.","Non : le canal Wolverhampton-Dudley n'est pas à vous.","Non : il faudrait un canal direct entre les deux."],
  w:"Une suite continue de tuiles Liaison suffit, quel que soit leur propriétaire."}]},
{id:"charbon",b:2,pos:6,t:"Acheminer du charbon",l:"Certaines industries, et plus tard les chemins de fer, demandent du charbon. Le charbon voyage par vos canaux… et par ceux des autres.",
 r:["<b>Le coût sur votre plateau dit combien de charbon il faut.</b> Le lieu où vous construisez doit être relié à une source de charbon, une fois votre tuile posée.",
    "<b>Première source : la Mine de charbon non retournée la plus proche</b> parmi celles qui sont reliées, à vous ou à un adversaire. La distance se compte en tuiles Liaison. Ce charbon est <b>gratuit</b>.",
    "Si deux Mines sont à distance égale, vous choisissez. Si la Mine se vide et qu'il vous faut encore du charbon, passez à la plus proche des suivantes.",
    "<b>Le Marché du charbon, seulement s'il n'y a aucune Mine reliée</b> : à condition que le lieu soit relié à un Marchand, vous achetez les cubes un par un, au prix le plus bas affiché.",
    "Sans Mine reliée et sans lien vers un Marchand, vous ne pouvez pas construire la tuile."],
 p:[["Payer le charbon d'une Mine, ou passer par le Marché alors qu'une Mine est reliée","Le charbon vient de la Mine reliée la plus proche, à vous ou non, et ne coûte rien. Le Marché ne sert que s'il n'y en a pas, et si vous êtes relié à un Marchand."]],
 ref:["Deux Mines à distance égale : vous prenez tout le charbon de celle que vous avez choisie avant de passer à l'autre.","Le charbon utilisé retourne dans la réserve.","Marché du charbon vide : vous pouvez quand même acheter, à 8 £ le cube (si le lieu est relié à un Marchand)."],
 q:[{q:"Vous construisez à Birmingham une tuile qui demande 1 charbon. D'où vient-il ?",plan:{T:{du:[['ch',1,'v',0,2],0],wo:[0,['ch',1,'a',0,2]]},Li:[['wo','du','a'],['du','bi','v']],hl:['bi']},
  o:["De votre Mine de Dudley, gratuitement : c'est la Mine reliée la plus proche (1 canal).","De la Mine de Wolverhampton : on prend d'abord chez l'adversaire.","Du Marché du charbon, au prix le plus bas."],
  w:"Dudley est à 1 canal de Birmingham, Wolverhampton à 2. La plus proche des Mines reliées fournit le charbon, gratuitement."}]},
{id:"fer",b:2,pos:6,t:"Acheminer du fer",l:"Le fer, lui, n'a pas besoin de canal. À cette époque, on le transportait en charrette : sa logistique était plus simple que celle du charbon.",
 r:["<b>Le fer sert</b> à construire certaines industries (le coût le dit) et à l'action Développement, que vous verrez au chapitre 5.",
    "<b>Aucune liaison n'est nécessaire</b> : prenez le fer sur n'importe quelle Usine sidérurgique non retournée du plateau, à vous ou à un adversaire. Il est <b>gratuit</b>, et chaque cube peut venir d'une Usine différente.",
    "<b>S'il n'y a plus aucune Usine sidérurgique non retournée</b>, achetez le fer au Marché du fer, un cube après l'autre, au prix le plus bas affiché. Là non plus, aucune liaison n'est nécessaire."],
 p:[["Chercher une liaison vers une Usine sidérurgique","Le fer vient de n'importe quelle Usine sidérurgique du plateau, sans aucun lien."]],
 ref:["Le fer utilisé retourne dans la réserve.","Marché du fer vide : vous pouvez quand même acheter, à 6 £ le cube."],
 q:[{q:"Vous construisez à Dudley une tuile qui demande 1 fer. L'Usine sidérurgique de votre adversaire, à Walsall, en a 4. Pouvez-vous le prendre ?",plan:{T:{du:[['ch',1,'v',0,2],0],wa:[['fe',1,'a',0,4],0]},hl:['du','wa']},
  o:["Oui, gratuitement : le fer n'a besoin d'aucune liaison.","Non : Walsall n'est pas relié à Dudley.","Oui, mais vous le payez à votre adversaire."],
  w:"Le fer se prend sur n'importe quelle Usine sidérurgique non retournée, sans lien et sans payer."}]},
{id:"vendre-cubes",b:2,pos:3,t:"Mines et Usines : le Marché, puis le verso",l:"Une Mine de charbon ou une Usine sidérurgique peut vendre une partie de ses cubes au Marché. Mais seulement au moment où vous la construisez.",
 r:["<b>Une Mine de charbon reliée à un Marchand</b> (icône des deux flèches ⇄) : dès sa construction, déplacez autant de cubes que possible vers les cases vides du Marché du charbon, en remplissant d'abord les plus chères (voir schéma 1). Chaque cube vous rapporte le prix imprimé à côté de sa case.",
    "<b>Une Usine sidérurgique</b> fait de même avec le Marché du fer (voir schéma 1), qu'elle soit reliée ou non.",
    "<b>Plus tard, c'est trop tard</b> : une Mine reliée à un Marchand après sa construction garde son charbon.",
    "<b>Une Mine, une Usine sidérurgique ou une Brasserie se retourne</b> dès que son dernier cube ou son dernier Tonneau la quitte, même si c'est un adversaire qui l'a pris. Son propriétaire avance alors son marqueur de Revenu. Le verso des tuiles et l'augmentation du revenu seront vus au chapitre suivant."],
 fig:"marches",figL:"Les deux Marchés au début de la partie : seules les cases à 1 £ ont de la place.",
 p:[["Vendre au Marché les cubes d'une Mine construite plus tôt","Les cubes ne se vendent au Marché qu'au moment où vous construisez la Mine ou l'Usine."]],
 q:[{q:"Vous construisez une Mine de charbon II, reliée à Oxford : elle reçoit 3 cubes. Le Marché du charbon est dessiné ci-dessous. Combien de cubes partent au Marché, et combien gagnez-vous ?",mch:[[1,1],[2,1],[3,2],[4,2],[5,2],[6,2],[7,2]],
  o:["2 cubes, pour 3 £ : il n'y a que 2 cases vides, à 2 £ et à 1 £.","3 cubes, pour 3 £ : la Mine se vide d'un coup.","Aucun : il faut une action pour vendre au Marché."],
  w:"La Mine remplit les cases vides, de la plus chère à la moins chère : 2 £ puis 1 £. Le troisième cube reste sur la tuile."}]},
{id:"biere",b:2,pos:5,t:"Les Brasseries et la bière",l:"Dernière ressource : la bière. Elle se boit sur place ou voyage… selon à qui elle appartient.",
 r:["<b>Une Brasserie</b> reçoit 1 Tonneau de bière quand vous la construisez pendant la Période des canaux, 2 pendant la Période des chemins de fer.",
    "<b>La bière sert à vendre</b> (le chapitre suivant). Et pendant la Période des chemins de fer, la bière sert à poser 2 chemins de fer d'un coup. Le coin en haut à droite d'une tuile dit combien de Tonneaux elle demande pour être vendue.",
    "<b>Trois sources, toutes gratuites</b>, et chaque Tonneau peut venir d'une source différente : vos Brasseries non retournées, où qu'elles soient, sans lien. La Brasserie non retournée d'un adversaire, si elle est reliée au lieu qui demande la bière. Le Tonneau posé près du Marchand à qui vous vendez (vous le verrez au chapitre suivant).",
    "<b>La bière ne s'achète jamais.</b> Sans Tonneau disponible, l'action qui en demande est impossible."],
 p:[["Prendre la bière d'un adversaire sans être relié, ou chercher une liaison vers sa propre Brasserie","Votre bière voyage sans lien. Celle d'un adversaire doit être reliée au lieu qui la demande."]],
 ref:["Les Tonneaux utilisés retournent dans la réserve."],
 q:[{q:"La Brasserie de votre adversaire, à Walsall, a 1 Tonneau. Vous avez besoin d'une bière à Birmingham. Pouvez-vous la prendre ?",plan:{T:{wa:[0,['br',1,'a',0,1]],du:[['ch',1,'v',0,2],0]},Li:[['du','bi','v']],hl:['wa','bi']},
  o:["Non : Walsall n'est pas relié à Birmingham. Si c'était votre Brasserie, vous auriez pu.","Oui : la bière n'a jamais besoin de lien.","Oui, en payant 1 £ à votre adversaire."],
  w:"La bière d'un adversaire doit être reliée au lieu qui la demande. La vôtre, elle, voyage sans lien."}]},
{id:"charbon-seul",b:2,pos:3,t:"À vous de jouer : acheminer du charbon",l:"Un vrai mini-jeu : posez ce qu'il faut, dans le bon ordre, et trouvez le bon charbon.",lab:"c3"},
{id:"retourner",b:3,pos:8,t:"Retourner une tuile et avancer son revenu",l:"Je vous l'avais promis au chapitre 1 : voici les tuiles retournées ! Une tuile retournée, c'est une tuile qui commence à rapporter.",
 r:["<b>Deux façons de retourner une tuile.</b> Une Mine de charbon, une Usine sidérurgique ou une Brasserie se retourne quand son dernier cube ou Tonneau la quitte : vous l'avez vu au chapitre 3. Une Filature de coton, une Manufacture ou une Usine de céramique se retourne grâce à l'action Vente : c'est le sujet de ce chapitre.",
    "<b>Une tuile retournée montre son verso</b>, à la moitié supérieure noire (voir schéma 1). Elle reste à vous, et elle reste sur le plateau.",
    "<b>Dès que vous la retournez, avancez votre marqueur de Revenu</b> sur la piste Progression, du nombre de cases indiqué par la flèche en bas à droite du verso (voir schéma 2).",
    "<b>Votre Niveau de revenu</b>, c'est la pièce imprimée à côté de la case où se trouve votre marqueur (voir schéma 2). Plus il est haut, plus vous recevrez d'argent à la fin de chaque Manche : vous le verrez au chapitre 6.",
    "<b>Les PV du verso</b>, en bas à gauche (voir schéma 1), ne se comptent qu'à la fin de la Période. Une tuile non retournée ne rapporte aucun PV."],
 fig:"tuileMa",fig2:"pisteRet",
 p:[["Avancer de Niveaux de revenu au lieu de cases","Un revenu gagné fait avancer votre marqueur de cases, sur la piste Progression."]],
 ref:["Votre Niveau de revenu ne peut pas dépasser 30."],
 q:[{q:"Vous retournez une Manufacture dont le verso indique +5. Votre marqueur de Revenu est sur la case 10. Où va-t-il ?",
  o:["Sur la case 15.","5 Niveaux de revenu plus loin.","Nulle part pour l'instant : il n'avance qu'à la fin de la Manche."],
  w:"Le marqueur avance aussitôt, du nombre de cases indiqué : 10 + 5 = 15."}]},
{id:"vente",b:3,pos:7,t:"L'action Vente",l:"La Vente retourne vos Filatures de coton, vos Manufactures et vos Usines de céramique. Il vous faut un Marchand qui achète, et souvent de la bière.",
 r:["<b>Défaussez n'importe quelle carte.</b>",
    "<b>Choisissez une de vos tuiles non retournées</b> (Filature de coton, Manufacture ou Usine de céramique) <b>reliée à une tuile Marchand</b> qui montre l'icône de cette industrie (voir schéma 1). Les tuiles Marchand sont tirées au hasard au début de la partie et posées dans les lieux de Marchand, au bord du plateau.",
    "<b>Fournissez les Tonneaux de bière</b> indiqués en haut à droite du recto de la tuile.",
    "<b>Retournez la tuile</b> et avancez votre marqueur de Revenu, comme à l'étape précédente."],
 fig:"oxford",figL:"Oxford a deux tuiles Marchand. Celle de gauche achète les Manufactures. Celle de droite, les Filatures de coton, les Manufactures et les Usines de céramique.",
 p:[["Vendre à un Marchand qui n'achète pas cette industrie, ou sans être relié","Le Marchand doit montrer l'icône de votre industrie, et votre tuile doit lui être reliée."]],
 ref:["Une tuile Marchand vide n'achète rien.","Dans une partie à 2 ou 3 joueurs, les tuiles Marchand prévues pour plus de joueurs restent dans la boîte."],
 q:[{q:"Votre Manufacture de Birmingham est reliée à Oxford. Les deux Marchands d'Oxford n'achètent que des Filatures de coton. Pouvez-vous la vendre ?",plan:{T:{bi:[0,['ma',1,'v',0,0],0,0]},Li:[['du','bi','v'],['bi','ox','v']],ox:{t:[['co'],['co']],b:[1,1]},hl:['ox']},
  o:["Non : aucun Marchand d'Oxford ne montre la Manufacture.","Oui : elle est reliée à un Marchand, cela suffit.","Oui, en fournissant un Tonneau de plus."],
  w:"Le Marchand doit montrer l'icône de votre industrie."}]},
{id:"bonus",b:3,pos:7,t:"La bière des Marchands",l:"À côté de chaque tuile Marchand, un Tonneau de bière attend souvent. C'est la récompense de celui qui vend à ce Marchand ce qu'il veut.",
 r:["<b>Le Tonneau posé près d'une tuile Marchand</b> peut servir à une Vente conclue avec ce Marchand, et seulement avec lui.",
    "<b>En le prenant, vous gagnez aussi le Bonus imprimé près de ce lieu</b> : selon le lieu, un Développement gratuit (Gloucester), +2 cases de revenu (Oxford), des PV (Nottingham, Shrewsbury) ou 5 £ (Warrington).",
    "<b>C'est facultatif</b> : vous pouvez fournir la bière d'une Brasserie à la place.",
    "Ces Tonneaux ne servent qu'à l'action Vente. Une fois pris, ils ne reviennent qu'à la fin de la Période des canaux."],
 p:[["Prendre le Tonneau d'un autre Marchand que celui à qui l'on vend","Le Tonneau d'un Marchand ne sert qu'à une Vente conclue avec ce Marchand, et vous pouvez vous en passer."]],
 ref:["Bonus de Gloucester : retirez de votre plateau de joueur la tuile de plus bas niveau d'une industrie, sans payer de fer. Jamais une Usine de céramique qui porte l'icône d'ampoule.","Deux Marchands du même lieu montrent votre industrie : vous choisissez librement à qui vendre."],
 q:[{q:"Vous vendez votre Manufacture au Marchand de gauche, qui n'achète que les Manufactures. Pouvez-vous prendre le Tonneau du Marchand de droite, encadré ?",plan:{T:{bi:[0,['ma',1,'v',0,0],0,0]},Li:[['du','bi','v'],['bi','ox','v']],ox:{t:[['ma'],['co','ma','ce']],b:[1,1],bonus:"Bonus : +2 cases de revenu",hc:[1]},hl:['ox']},
  o:["Non : seulement le Tonneau du Marchand à qui vous vendez.","Oui : les deux Tonneaux sont à Oxford.","Oui, mais sans le Bonus."],
  w:"Une vente se conclut avec un seul Marchand, et seul son Tonneau peut servir."}]},
{id:"plusieurs",b:3,pos:7,t:"Plusieurs ventes en une action",l:"Une seule action Vente peut retourner plusieurs tuiles.",
 r:["<b>Après une vente, recommencez</b> avec une autre de vos tuiles non retournées, même d'une autre industrie, autant de fois que vous le voulez et le pouvez.",
    "<b>Chaque vente se conclut avec un seul Marchand</b>, et demande ses propres Tonneaux.",
    "Si vous ne pouvez pas fournir la bière d'une tuile, elle n'est pas vendue."],
 q:[{q:"Vos deux Manufactures, qui demandent chacune 1 Tonneau, sont reliées à Oxford. Un seul Tonneau est disponible pour vous sur tout le plateau. Combien en vendez-vous avec cette action ?",
  o:["Une seule : chaque vente demande sa bière.","Les deux : une action Vente partage sa bière.","Aucune : il faut la bière des deux d'un coup."],
  w:"Chaque tuile vendue demande ses propres Tonneaux. La seconde attendra une autre bière."}]},
{id:"vendre-seul",b:3,pos:7,t:"À vous de jouer : vendre",l:"Un vrai mini-jeu : choisissez la tuile, le Marchand et la bière, puis avancez votre revenu.",lab:"c4"},
{"id": "developper", "b": 4, "pos": 9, "t": "Développement : sauter des niveaux", "l": "Vos tuiles s'empilent par niveau sur votre plateau de joueur, et vous prenez toujours celle du dessus. Le Développement vous débarrasse des petites sans les construire, pour atteindre plus vite les niveaux qui rapportent davantage.", "r": ["<b>Défaussez n'importe quelle carte.</b> Un Joker, lui, retourne sur sa pile : vous verrez les Jokers à l'étape « Prospection et cartes Joker ».", "<b>Retirez 1 ou 2 tuiles Industrie de votre plateau de joueur</b> et remettez-les dans la boîte. Avec deux tuiles, vous les retirez l'une après l'autre. Elles peuvent venir de deux industries différentes.", "<b>Chaque tuile retirée est la tuile de plus bas niveau de son industrie</b>, celle du dessus de la pile (voir schéma 1).", "<b>Chaque tuile retirée coûte 1 cube de fer</b> (voir schéma 1), pris comme au chapitre 3 : sur n'importe quelle Usine sidérurgique, sinon au Marché du fer.", "<b>Les Usines de céramique qui portent une ampoule</b> ne se retirent pas par Développement : seule une Construction les fait quitter votre plateau."], "fig": "dev", "p": [["Retirer directement une tuile de niveau supérieur, ou oublier le fer", "Chaque tuile retirée par Développement coûte 1 fer, et c'est toujours la tuile de plus bas niveau de son industrie."]], "ref": ["Certaines tuiles ne se construisent que pendant la Période des canaux : le Développement est aussi le moyen de les retirer ensuite. Vous le verrez au chapitre 7."], "q": [{"q": "Vous voulez atteindre votre Manufacture III. Sur votre plateau de joueur, il reste encore les Manufactures I et II. Que pouvez-vous faire en une seule action Développement ?", "o": ["Retirer la I, puis la II : 2 cubes de fer.", "Retirer la II seulement, pour 1 cube de fer : la I reste pour plus tard.", "Rien : il faut d'abord construire la I et la II."], "w": "On retire toujours la tuile de plus bas niveau : la I d'abord, puis la II, pour 1 fer chacune."}]},
{"id": "emprunt", "b": 4, "pos": 10, "t": "Emprunt : 30 £ tout de suite", "l": "À court d'argent ? La banque vous prête 30 £, et vous ne les rembourserez jamais. Le prix à payer : un revenu plus faible pour le reste de la partie.", "r": ["<b>Défaussez n'importe quelle carte</b>, puis prenez 30 £ à la banque.", "<b>Reculez votre marqueur de Revenu de 3 Niveaux de revenu</b>, et non de 3 cases sur la piste Progression (voir schéma 1).", "<b>Posez-le sur la case la plus avancée</b> du Niveau de revenu atteint (voir schéma 1).", "<b>L'Emprunt est interdit</b> s'il faisait passer votre Niveau de revenu sous −10.", "Votre Niveau de revenu vous rapporte de l'argent, ou vous en coûte, à la fin de chaque Manche : vous le verrez au chapitre 6."], "fig": "pisteEmp", "figL": "L'exemple du livret : le marqueur est sur la case 19, au Niveau 5. Après l'Emprunt, il recule au Niveau 2 et se pose sur la case 14, la plus avancée de ce Niveau.", "p": [["Reculer de 3 cases", "Un Emprunt recule le marqueur de 3 Niveaux de revenu, pas de 3 cases."]], "q": [{"q": "Votre marqueur de Revenu est sur la case 18. Vous faites un Emprunt. Où va-t-il ?", "pis": {"de": 8, "a": 20, "rv": 18}, "o": ["Sur la case 12 : la plus avancée du Niveau 1.", "Sur la case 15 : 3 cases en arrière.", "Sur la case 11 : la première case du Niveau 1."], "w": "La case 18 est au Niveau 4. Trois Niveaux plus bas, c'est le Niveau 1, et le marqueur se pose sur sa case la plus avancée, la 12."}]},
{"id": "prospection", "b": 4, "pos": 11, "t": "Prospection et cartes Joker", "l": "Il vous manque la bonne carte pour construire là où vous voulez ? La Prospection échange trois cartes de votre main contre deux cartes Joker, qui remplacent n'importe quelle carte.", "r": ["<b>Défaussez 3 cartes de votre main</b>, quelles qu'elles soient : une pour l'action, les deux autres sont échangées.", "<b>Prenez une carte Joker Lieu et une carte Joker Industrie</b>, sur leurs piles du plateau central.", "<b>Un Joker Lieu</b> sert de n'importe quelle carte Lieu. <b>Un Joker Industrie</b>, de n'importe quelle carte Industrie.", "<b>Un Joker joué retourne face visible sur sa pile</b>, au plateau central, et non dans votre défausse. Je vous l'avais annoncé au chapitre 2.", "<b>La Prospection est interdite</b> si vous avez déjà une carte Joker en main."], "q": [{"q": "Il vous reste en main un Joker Industrie, reçu lors d'une Prospection précédente. Pouvez-vous refaire une Prospection ?", "o": ["Non : elle est interdite tant qu'un Joker est dans votre main.", "Oui, en défaussant ce Joker parmi les 3 cartes.", "Oui, mais vous ne recevez alors qu'un Joker Lieu."], "w": "La Prospection est interdite si vous avez déjà une carte Joker en main. Jouez-la d'abord."}]},
{"id": "remplacer", "b": 4, "pos": 3, "t": "Remplacer une tuile", "l": "Une case occupée n'est pas toujours perdue : pendant une Construction, vous pouvez parfois poser votre tuile par-dessus une tuile déjà en place.", "r": ["<b>Pendant une Construction</b>, vous pouvez poser votre tuile sur une case occupée par une tuile de la même industrie d'un niveau inférieur. Vous payez les coûts habituels.", "<b>Votre propre tuile</b> : n'importe quelle industrie. Les cubes ou Tonneaux encore posés dessus retournent dans la réserve.", "<b>La tuile d'un adversaire</b> : seulement une Mine de charbon ou une Usine sidérurgique, et seulement quand cette ressource a disparu : plus aucun cube sur aucune tuile de ce type, à qui que ce soit, ni au Marché.", "<b>La tuile remplacée retourne dans la boîte</b> et ne rapportera aucun PV. Le revenu et les PV déjà gagnés par son propriétaire restent."], "p": [["Remplacer la tuile d'un adversaire alors qu'il reste de cette ressource quelque part", "Chez un adversaire, vous ne remplacez qu'une Mine ou une Usine sidérurgique, et seulement quand cette ressource manque sur tout le plateau et au Marché."]], "q": [{"q": "Plus aucune tuile du plateau ne porte de cube de charbon. Le Marché du charbon est dessiné ci-dessous. Pouvez-vous remplacer la Mine de charbon I retournée de votre adversaire, à Dudley, par votre Mine de charbon II ?", "plan": {"T": {"du": [["ch", 1, "a", 1, 0], 0]}, "hl": ["du"]}, "mch": [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 1], [7, 2]], "o": ["Non : il reste du charbon au Marché.", "Oui : sa Mine est retournée, elle ne produit plus rien.", "Oui : une Mine de niveau II peut toujours remplacer une Mine de niveau I."], "w": "Chez un adversaire, le charbon doit avoir disparu partout, Marché compris. Ici, le Marché en a encore 3 cubes."}]},
{"id": "autres-seul", "b": 4, "pos": 2, "t": "À vous de jouer : les autres actions", "l": "Quatre situations, saurez-vous prendre les bonnes décisions ?", "lab": "c5"},
{"id": "ordre", "b": 5, "pos": 12, "t": "L'ordre du tour", "l": "L'argent que vous dépensez ne disparaît pas tout de suite. Il reste posé sur votre tuile Personnage jusqu'à la fin de la Manche, et c'est lui qui décide qui jouera en premier ensuite.", "r": ["<b>Tout l'argent dépensé pendant votre tour</b> va sur votre tuile Personnage, sur la piste Ordre de la manche.", "<b>À la fin de la Manche</b>, le joueur qui a dépensé le moins jouera en premier à la Manche suivante, et ainsi de suite : celui qui a dépensé le plus jouera en dernier.", "<b>Deux joueurs ont dépensé la même somme ?</b> Ils gardent le même ordre l'un par rapport à l'autre.", "<b>Puis tout l'argent posé sur les tuiles Personnage retourne à la banque</b> : chacun repart de zéro pour la Manche suivante."], "fig": "ordreEx", "figL": "Vous avez dépensé 6 £, votre adversaire 20 £ : vous jouerez en premier à la Manche suivante.", "p": [["Croire que l'argent dépensé est simplement payé à la banque", "L'argent dépensé reste sur votre tuile Personnage jusqu'à la fin de la Manche : moins vous dépensez, plus tôt vous jouez."]], "q": [{"q": "Fin de la Manche. Vous avez dépensé 12 £, votre adversaire aussi. Vous jouiez en premier dans cette Manche. Qui jouera en premier à la suivante ?", "o": ["Vous : à égalité, l'ordre entre vous ne change pas.", "Votre adversaire : à égalité, l'ordre s'inverse.", "Celui qui a le plus d'argent devant lui."], "w": "À égalité, les joueurs gardent leur ordre l'un par rapport à l'autre."}]},
{"id": "revenu", "b": 5, "pos": 12, "t": "Le revenu, même négatif", "l": "Je vous l'avais promis au chapitre 5 : voici à quoi sert votre Niveau de revenu. À la fin de chaque Manche, il vous rapporte de l'argent… ou vous en coûte.", "r": ["<b>Une fois l'ordre du tour fixé</b>, chaque joueur prend à la banque une somme égale à son Niveau de revenu : le nombre inscrit sur la pièce, sous la case de son marqueur de Revenu (voir schéma 1).", "<b>Niveau de revenu négatif</b> : vous payez cette somme à la banque.", "<b>Pas assez d'argent pour payer ?</b> Retirez du plateau central une ou plusieurs de vos tuiles Industrie, jamais une Liaison. Chacune vous rapporte la moitié de son coût, arrondie à l'inférieur. Arrêtez dès que vous pouvez payer, et gardez ce qui reste.", "<b>Toujours pas assez ?</b> Vous perdez 1 PV pour chaque £ que vous ne pouvez pas payer.", "<b>Pas de revenu à la fin de la dernière Manche de la partie.</b>"], "fig": "revenuEx", "figL": "Votre marqueur est sur la case 15 : Niveau de revenu 3. À la fin de la Manche, vous prenez 3 £ à la banque.", "ref": ["Payer un revenu négatif est le seul moment où l'on peut vendre ses tuiles Industrie à la banque."], "q": [{"q": "Fin de la Manche. Votre marqueur de Revenu est sur la case 7, et vous n'avez qu'1 £. Que faites-vous ?", "pis": {"de": 3, "a": 12, "rv": 7}, "o": ["Vous retirez une de vos tuiles Industrie du plateau pour la moitié de son coût, puis vous payez.", "Vous payez 1 £, et le reste de la dette est oublié.", "Vous retirez une de vos Liaisons pour payer."], "w": "La case 7 est au Niveau −3 : vous devez 3 £. On vend d'abord des tuiles Industrie, jamais des Liaisons, pour la moitié de leur coût. Seulement si cela ne suffit pas, vous perdez 1 PV par £ manquante."}]},
{"id": "decompte", "b": 5, "pos": 13, "t": "Fin d'une Période : les PV", "l": "Une Période se termine quand les cartes sont épuisées. C'est le moment de compter les points, d'abord pour vos Liaisons, puis pour vos tuiles.", "r": ["<b>La Période se termine à la fin de la Manche</b> où tous les joueurs ont joué leurs dernières cartes : 10 Manches à 2 joueurs, 9 à 3, 8 à 4.", "<b>D'abord les Liaisons.</b> Pour chacune de vos Liaisons, marquez 1 PV par icône ⬡ dans les deux lieux qu'elle relie : sur les tuiles retournées, à qui qu'elles soient, et sur les bannières des lieux de Marchand. Avancez aussitôt votre marqueur de PV, puis retirez la Liaison.", "<b>Ensuite les tuiles.</b> Marquez les PV inscrits en bas à gauche de chacune de vos tuiles Industrie retournées. Une tuile non retournée ne rapporte rien.", "<b>Au-delà de 100 PV</b>, continuez de compter en faisant un deuxième tour de la piste Progression."], "p": [["Compter une tuile non retournée, ou seulement ses propres icônes pour une Liaison", "Seules les tuiles retournées rapportent des PV. Une Liaison compte les icônes des deux lieux qu'elle touche, à qui que soient les tuiles."]], "q": [{"q": "Fin de la Période des canaux. Votre Manufacture II n'a jamais été vendue. Combien de PV vous rapporte-t-elle ?", "o": ["Aucun : seules les tuiles retournées rapportent des PV.", "Les PV inscrits sur son verso.", "La moitié de ses PV."], "w": "Une tuile non retournée ne rapporte rien au décompte."}]},
{"id": "apres-canaux", "b": 5, "pos": 14, "t": "Ce qui change après les canaux", "l": "Les PV comptés, le plateau se transforme pour la Période des chemins de fer. Ces gestes ne se font qu'une fois, à la fin de la Période des canaux.", "r": ["<b>Toutes les tuiles Industrie de niveau 1 quittent le plateau central</b> et retournent dans la boîte, retournées ou non. Celles de votre plateau de joueur restent.", "<b>Les tuiles de niveau 2 et plus restent</b> sur le plateau central.", "<b>Reposez un Tonneau de bière</b> sur chaque case qui en montre l'icône, à côté d'une tuile Marchand.", "<b>Mélangez toutes les défausses</b> pour refaire la pioche (retournez d'abord la carte face cachée du dessous de chaque défausse), et chacun reprend 8 cartes.", "La Période des chemins de fer commence : vous la découvrirez au chapitre 7."], "p": [["Retirer toutes les tuiles du plateau, ou oublier que les grandes resteront", "Les tuiles de niveau 1 quittent le plateau central à la fin des canaux. Celles de niveau 2 et plus restent, et compteront une seconde fois."]], "ref": ["Pour une toute première partie, le livret propose une partie d'introduction qui s'arrête ici, à la fin de la Période des canaux, avec un décompte en plus (page 12)."], "q": [{"q": "Fin de la Période des canaux. Votre Mine de charbon I retournée est à Dudley. Que devient-elle ?", "o": ["Elle retourne dans la boîte : toutes les tuiles de niveau 1 quittent le plateau central.", "Elle reste : elle est retournée.", "Elle revient sur votre plateau de joueur."], "w": "Toutes les tuiles de niveau 1 quittent le plateau central. Elle a déjà rapporté ses PV au décompte, juste avant."}]},
{"id": "manche-seule", "b": 5, "pos": 12, "t": "À vous de jouer : la Manche et la fin des canaux", "l": "Cinq situations, saurez-vous prendre les bonnes décisions ?", "lab": "c6"},
{"id": "rail", "b": 6, "pos": 4, "t": "Les Liaisons ferroviaires", "l": "À la Période des chemins de fer, les trains remplacent les bateaux, et chaque Liaison demande maintenant du charbon pour être construite.", "r": ["<b>Plus de canaux</b> : l'action Réseau pose désormais une Liaison ferroviaire, sur un chemin de fer imprimé qui n'a pas encore de tuile Liaison.", "<b>Une Liaison ferroviaire coûte 5 £ et un cube de charbon.</b> Le charbon s'achemine comme pour une industrie (chapitre 3) : la Liaison doit être reliée à sa source, une fois posée.", "<b>Deux Liaisons en une seule action</b> : 15 £, un charbon pour chacune, et un Tonneau de bière. Ce Tonneau vient d'une Brasserie, jamais d'un Marchand. Celui d'une Brasserie adverse doit être relié à la deuxième Liaison, une fois posée.", "<b>Les Liaisons se posent une à une</b> : chacune doit être reliée à une source de charbon juste après avoir été posée."], "p": [["Prendre la bière d'un Marchand pour la double pose, ou oublier le charbon", "Chaque Liaison ferroviaire demande un charbon. Pour en poser deux d'un coup, la bière vient d'une Brasserie, jamais d'un Marchand."]], "ref": ["Avec une seule Liaison ferroviaire en réserve, impossible de faire la double pose, même pour consommer une bière."], "q": [{"q": "Vous posez deux Liaisons ferroviaires en une seule action. D'où peut venir le Tonneau de bière ?", "o": ["D'une de vos Brasseries, ou d'une Brasserie adverse reliée à la deuxième Liaison.", "Du Tonneau d'un Marchand relié à votre Réseau.", "De n'importe quelle Brasserie, reliée ou non."], "w": "Pour la double pose, la bière vient toujours d'une Brasserie. La vôtre n'a pas besoin d'être reliée. Celle d'un adversaire doit l'être à la deuxième Liaison."}]},
{"id": "construire-rail", "b": 6, "pos": 3, "t": "Construire aux chemins de fer", "l": "Avant, vous étiez limité à une seule tuile par lieu. Bonne nouvelle : à la Période des chemins de fer, cette restriction saute !", "r": ["<b>Plusieurs de vos tuiles Industrie peuvent occuper un même lieu</b>, chacune sur sa propre case, jamais deux sur une même case.", "<b>Les tuiles qui portent l'icône « Période des canaux uniquement »</b> sur votre plateau de joueur ne se construisent plus. Pour atteindre les tuiles suivantes de cette industrie, retirez-les par l'action Développement (chapitre 5)."], "p": [["Croire qu'une tuile des canaux restée sur le plateau de joueur se construit encore", "Une tuile marquée « Période des canaux uniquement » ne se construit plus aux chemins de fer : un Développement la retire de votre plateau de joueur."]], "ref": ["L'Usine de céramique de niveau 1 n'a pas cette icône : elle se construit aussi aux chemins de fer."], "q": [{"q": "Période des chemins de fer. Votre Mine de charbon est à Dudley. Avec la carte Lieu Dudley, pouvez-vous construire votre Usine sidérurgique sur l'autre case de Dudley ?", "o": ["Oui : aux chemins de fer, plusieurs de vos tuiles peuvent partager un lieu.", "Non : une seule de vos tuiles par lieu.", "Oui, mais seulement si votre Mine est retournée."], "w": "La limite d'une tuile par lieu ne vaut que pour la Période des canaux."}]},
{"id": "fermes", "b": 6, "pos": 3, "t": "Les Fermes-Brasseries", "l": "Sur le plateau, deux petits lieux n'ont pas de nom. Ce sont des fermes, et on n'y fait qu'une chose : brasser de la bière ! 🍺", "r": ["<b>Deux lieux sans bannière</b>, chacun avec une seule case qui montre une Brasserie : ce sont les Fermes-Brasseries. Elles servent aux deux Périodes.", "<b>Seule une Brasserie s'y construit</b>, avec une carte Industrie Brasserie ou un Joker Industrie. Le Joker Lieu ne vaut pas pour elles."], "q": [{"q": "Vous voulez construire une Brasserie sur la Ferme-Brasserie près de Cannock. Quelle carte jouez-vous ?", "o": ["La carte Industrie Brasserie, ou un Joker Industrie.", "Un Joker Lieu.", "La carte Lieu Cannock."], "w": "Une Ferme-Brasserie n'a pas de carte Lieu, et le Joker Lieu ne vaut pas pour elle : il faut une carte Industrie Brasserie ou un Joker Industrie."}]},
{"id": "fin", "b": 6, "pos": 15, "t": "La fin de la partie", "l": "Les dernières cartes sont jouées. On compte une dernière fois… et on découvre qui a le mieux industrialisé les Midlands !", "r": ["<b>La Période des chemins de fer dure autant de Manches que celle des canaux.</b> À la dernière Manche, il n'y a pas de revenu.", "<b>Les PV se comptent comme à la fin des canaux</b> (chapitre 6) : vos Liaisons, puis vos tuiles retournées, y compris celles de niveau 2+. Vous l'aurez compris : ces tuiles posées pendant la Période des canaux comptent ainsi une seconde fois !", "<b>Le joueur qui a le plus de PV gagne.</b>", "<b>Égalité ?</b> Le marqueur de Revenu le plus avancé l'emporte : on regarde la case, pas seulement le Niveau. Puis celui qui a le plus d'argent. Si l'égalité persiste, la victoire est partagée."], "p": [["Départager une égalité au Niveau de revenu seul", "En cas d'égalité, comparez d'abord la case du marqueur de Revenu, puis l'argent."]], "q": [{"q": "Fin de partie : 112 PV chacun. Votre marqueur de Revenu est sur la case 34, celui de votre adversaire sur la case 35 : tous les deux au Niveau 12. Vous avez plus d'argent. Qui gagne ?", "pis": {"de": 30, "a": 38, "rv": 34}, "o": ["Votre adversaire : la case la plus avancée l'emporte avant l'argent.", "Vous : vous avez plus d'argent.", "Personne : même Niveau de revenu, victoire partagée."], "w": "Après les PV, on compare la case du marqueur de Revenu, puis seulement l'argent."}]},
{"id": "epreuve", "b": 6, "pos": 15, "t": "Dernière épreuve du tutoriel", "l": "Dix situations, tirées de tout le tutoriel : saurez-vous prendre les bonnes décisions ? L'aide-mémoire est permis. Allez jusqu'au bout : chaque ligne du bilan vous renvoie à l'étape à revoir.", "lab": "ep"}],
mj:{c3:{t:"À vous de jouer : acheminer du charbon",
 sit:"Vous voulez construire votre Usine sidérurgique I à Birmingham, avec la carte Industrie Usine sidérurgique. Elle coûte 5 £ et 1 charbon. Votre Mine de Dudley est retournée : elle n'a plus de charbon. La Mine de votre adversaire, à Wolverhampton, en a 2.",
 ph:["Préparer le terrain","Construire et prendre le charbon"],
 qA:"Que faites-vous d'abord ?",bBat:"Construire l'Usine sidérurgique à Birmingham",bCan:"Poser un canal (action Réseau, 3 £)",
 errRel:"Pas encore : Birmingham n'est pas dans votre Réseau, et il n'est relié à aucune Mine. Sans charbon relié, la tuile ne peut pas être construite.",
 qC:"Quel canal posez-vous ?",canal:{"bi-du":"Dudley – Birmingham","bi-wa":"Birmingham – Walsall","wa-wo":"Wolverhampton – Walsall"},
 errRes:"Ce canal ne touche aucun lieu de votre Réseau : votre Réseau, c'est Dudley, où se trouve votre Mine.",
 okCanal:"Canal posé pour 3 £ : Birmingham entre dans votre Réseau, et il est relié à Dudley, puis à Wolverhampton par le canal de votre adversaire.",
 qS:"Vous construisez l'Usine à Birmingham. D'où vient le charbon ?",src:{du:"De votre Mine de Dudley",wo:"De la Mine de Wolverhampton (adversaire)",m:"Du Marché du charbon"},
 errDu:"Votre Mine de Dudley est retournée : il n'y a plus de charbon dessus.",
 errM:"Une Mine reliée a encore du charbon : le Marché ne sert que s'il n'y en a aucune. Et ici, Birmingham n'est relié à aucun Marchand.",
 okSrc:"Bien : la Mine de Wolverhampton est la seule Mine reliée qui a encore du charbon, à 2 canaux. Peu importe qu'elle soit à votre adversaire.",
 qP:"Combien payez-vous ce cube de charbon ?",pay:{"0":"Rien","1":"1 £ à votre adversaire","m":"Le prix du Marché"},
 errGra:"Le charbon pris sur une Mine est gratuit, à qui qu'elle soit.",okGra:"Rien : le charbon d'une Mine ne coûte rien. Votre adversaire est même content, sa Mine se vide.",
 ok:"Usine construite.",bravo:"Tout juste : le bon canal, dans le bon ordre, et le bon charbon.",reussi:"Réussi",aRefaire:"À refaire",
 b:{res:["Un canal qui touche votre Réseau","canal"],rel:["Relier avant de construire","charbon"],src:["La Mine reliée non retournée, à qui qu'elle soit","charbon"],gra:["Le charbon d'une Mine est gratuit","charbon"]}},c4:{t:"À vous de jouer : vendre",
 sit:"Vos deux Manufactures I demandent chacune 1 Tonneau de bière (en haut à droite du recto). Leur verso indique +5 cases de revenu. Celle de Birmingham est reliée à Oxford par vos canaux. La Brasserie de votre adversaire, à Walsall, a 1 Tonneau. Votre marqueur de Revenu est sur la case 10.",
 ph:["Choisir la vente","Fournir la bière","Avancer le revenu"],bonus:"Bonus : +2 cases de revenu",
 qT:"Quelle Manufacture vendez-vous ?",tuv:{bi:"Celle de Birmingham",wo:"Celle de Wolverhampton"},
 errRel:"La Manufacture de Wolverhampton n'est reliée à aucun Marchand : elle ne peut pas être vendue.",okT:"Bien : Birmingham est relié à Oxford.",
 qM:"À quel Marchand d'Oxford vendez-vous ?",mer:["Celui qui montre la Manufacture","La tuile Marchand vide"],
 errIco:"Une tuile Marchand vide n'achète rien : il faut l'icône de votre industrie.",okM:"Ce Marchand achète les Manufactures.",
 qB:"D'où vient le Tonneau de bière ?",bie:{v:"De la Brasserie de votre adversaire, à Walsall",m:"Du Tonneau de ce Marchand d'Oxford",achat:"Vous l'achetez à la banque"},
 errAchat:"La bière ne s'achète jamais.",okBm:"Vous prenez le Tonneau du Marchand, et son Bonus : +2 cases de revenu.",
 okBv:"Vous prenez la bière de votre adversaire : sa Brasserie est reliée à Birmingham. Elle se vide : c'est lui qui la retourne et avance son revenu.",
 rapR:"Verso de la Manufacture I : +5 cases de revenu.",rapB:"Bonus d'Oxford : +2 cases.",qR:"La Manufacture est retournée. Où va votre marqueur de Revenu ?",caseN:"Case {n}",niv:"5 Niveaux de revenu plus loin",
 errNiv:"Le marqueur avance de cases, pas de Niveaux de revenu.",errBonus:"N'oubliez pas le Bonus d'Oxford : +2 cases en plus des 5 de la tuile.",errCase:"La tuile donne +5 cases : 10 + 5 = 15.",okR:"Votre marqueur arrive sur la case {n}.",
 ok:"Manufacture vendue.",bravo:"Tout juste : la bonne tuile, le bon Marchand, la bonne bière et le bon revenu.",reussi:"Réussi",aRefaire:"À refaire",
 b:{rel:["Une tuile reliée à un Marchand","vente"],ico:["Un Marchand qui montre votre industrie","vente"],bie:["La bière ne s'achète jamais","biere"],rev:["Des cases de revenu, Bonus compris","retourner"]}}},
tm:{t:"Deux Manches, moment par moment",h:"Partie à 2 joueurs, Période des canaux. L'appli joue pour vous. Avancez quand vous êtes prêt.",n:"Moment {n} sur {t}",prec:"← Retour",suiv:"Suite →",
 fini:"Voilà vos deux premières Manches. Si tout n'est pas encore clair, c'est normal : les étapes qui suivent reprennent chaque moment.",
 pas:[["Le départ","Vous avez 17 £, 8 cartes en main, et votre marqueur de Revenu sur la case 10 de la piste Progression, celle du Niveau de revenu 0. Le plateau est vide."],
  ["Manche 1 · une seule action","À la toute première Manche, chacun ne fait qu'une action. Vous choisissez la Construction. Vous défaussez la carte Lieu Dudley, qui permet de construire à Dudley. Dudley a une case Mine de charbon : vous y posez votre Mine de charbon I, la tuile de plus bas niveau. Elle coûte 5 £, imprimés sur votre plateau, et reçoit 2 cubes de charbon."],
  ["Fin de votre tour","Les 5 £ dépensés vont sur votre tuile Personnage. Vous piochez une carte pour revenir à 8. Chaque action se paie en défaussant une carte de votre main : comme vous n'avez fait qu'une action, vous n'en avez défaussé qu'une. L'étape « Une carte par action » y revient."],
  ["Fin de la Manche","Votre adversaire a dépensé 8 £, vous 5 £ : comme vous avez dépensé le moins, vous jouerez en premier à la Manche 2. Chacun reçoit ensuite l'argent de son Niveau de revenu : 0 £ pour vous."],
  ["Manche 2 · action 1, Réseau","Vous faites l'action Réseau, qui pose une tuile Liaison. Pour la faire, vous défaussez une carte de votre main, ici Stafford : pour cette action, n'importe quelle carte convient. Pour 3 £, vous posez un canal entre Dudley et Birmingham. Ce canal touche Dudley, déjà dans votre Réseau grâce à votre Mine. Maintenant, Birmingham fait partie de votre Réseau aussi."],
  ["Action 2, Construction","Vous défaussez la carte Industrie Usine sidérurgique : elle permet de construire une Usine sidérurgique dans votre Réseau, donc à Birmingham. Coût : 5 £ et 1 charbon. Ce charbon, vous le prenez gratuitement sur votre Mine de Dudley, reliée à Birmingham par votre canal. La logistique du charbon vous sera expliquée au chapitre 3. L'Usine commence avec 4 cubes de fer stockés sur la tuile. Tout comme le charbon, ils serviront de ressources pour construire."],
  ["Le fer part au Marché","Juste après sa construction, une Usine sidérurgique remplit les cases vides du Marché du fer. Au départ, seules les deux cases à 1 £ sont vides : 2 cubes y partent, et vous rapportent 2 £. Il en reste 2 sur votre Usine. Nous verrons tout ce qui touche au Marché du charbon et du fer au chapitre 3."]]},
cs:{c5:{"t": "À vous de jouer : les autres actions", "h": "", "bravo": "Quatre décisions sans erreur : chaque règle appliquée.", "b": {"dev": ["Une Usine de céramique à ampoule ne se retire pas par Développement", "developper"], "emp": ["Un Emprunt ne fait jamais passer sous le Niveau −10", "emprunt"], "jok": ["Un Joker joué retourne sur sa pile", "prospection"], "rem": ["La tuile remplacée part sans PV", "remplacer"]}, "pas": [{"k": "dev", "q": "Action Développement. La tuile du dessus de vos Usines de céramique porte une ampoule. Pouvez-vous la retirer ?", "o": ["Non : une Usine de céramique à ampoule ne quitte votre plateau que par une Construction.", "Oui, pour 1 cube de fer, comme toute tuile.", "Oui, mais pour 2 cubes de fer."], "w": "Les Usines de céramique à ampoule ne se retirent pas par Développement : il faut les construire pour atteindre le niveau suivant."}, {"k": "emp", "q": "Votre marqueur de Revenu est sur la case 3, et vous manquez d'argent. Pouvez-vous faire un Emprunt ?", "o": ["Oui : vous descendez au Niveau −10, la limite permise.", "Non : un Emprunt est interdit quand votre Niveau de revenu est négatif.", "Non : il vous ferait passer sous le Niveau −10."], "w": "De la case 3, au Niveau −7, trois Niveaux plus bas, c'est −10 : c'est permis. Seul un Emprunt qui vous ferait passer sous −10 est interdit."}, {"k": "jok", "q": "Vous jouez votre Joker Lieu pour construire à Walsall. Où va cette carte ?", "o": ["Face visible sur la pile des Jokers Lieu, au plateau central.", "Dans votre pile de défausse, comme les autres cartes.", "Hors du jeu, dans la boîte."], "w": "Un Joker joué retourne sur sa pile du plateau central : un autre joueur pourra le reprendre par une Prospection."}, {"k": "rem", "q": "Période des canaux. Vous construisez votre Manufacture II à Birmingham, par-dessus votre Manufacture I, qui n'a pas encore été vendue. Que devient la Manufacture I ?", "o": ["Elle retourne dans la boîte, sans rapporter de PV.", "Elle rapporte ses PV, puis part dans la boîte.", "Elle revient sur votre plateau de joueur."], "w": "La tuile remplacée retourne dans la boîte et ne rapportera aucun PV. La Manufacture II, elle, se paie normalement."}]},
ps:{t:"À vous de jouer : votre premier tour",h:"",bravo:"Cinq décisions sans faute : chaque règle appliquée.",
 b:{act:["Une seule action à la première Manche","cartes"],carte:["Carte Industrie : dans votre Réseau","construire"],cas:["La case qui ne montre que votre industrie","construire"],lieu:["Une seule de vos tuiles par lieu, aux canaux","construire"],can:["Un canal par action Réseau, 3 £","canal"]},
 pas:[{k:"act",q:"Première Manche de la partie. Combien d'actions faites-vous, et combien de cartes défaussez-vous ?",
   o:["Une action, et une carte défaussée.","Deux actions, et deux cartes défaussées.","Deux actions, et une seule carte défaussée."],
   w:"À la toute première Manche de la Période des canaux, chacun ne fait qu'une action, contre une carte."},
  {k:"carte",q:"Votre Mine est à Dudley. Vous n'avez rien posé d'autre. Avec la carte Industrie Manufacture, pouvez-vous construire une Manufacture à Birmingham ?",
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
   w:"Pendant la Période des canaux, une action Réseau pose un canal pour 3 £. Ici, il touche Birmingham, dans votre Réseau."}]},"c6":{"t": "À vous de jouer : la Manche et la fin des canaux", "h": "", "bravo": "Cinq décisions sans erreur : la fin de Manche et la fin des canaux n'ont plus de secret.", "b": {"ord": ["Moins vous dépensez, plus tôt vous jouez", "ordre"], "rev": ["Le revenu suit le Niveau de revenu, pas la case", "revenu"], "neg": ["Revenu négatif : vos tuiles, puis vos PV", "revenu"], "lia": ["Une Liaison compte toutes les icônes des deux lieux", "decompte"], "niv": ["Les tuiles de niveau 2 et plus restent", "apres-canaux"]}, "pas": [{"k": "ord", "q": "Fin de la Manche. Qui jouera en premier à la Manche suivante, et que devient l'argent posé sur les tuiles Personnage ?", "o": ["Vous, puis l'argent des deux tuiles Personnage retourne à la banque.", "Votre adversaire : il a investi davantage.", "Vous, et vous récupérez vos 9 £."], "w": "Celui qui a dépensé le moins joue en premier. Ensuite, tout l'argent des tuiles Personnage retourne à la banque."}, {"k": "rev", "q": "Fin de la Manche. Combien d'argent recevez-vous ?", "o": ["3 £ : votre Niveau de revenu, inscrit sur la pièce.", "16 £ : le numéro de la case.", "Rien : le revenu ne se touche qu'à la fin d'une Période."], "w": "Vous recevez votre Niveau de revenu, le nombre de la pièce sous votre case : ici 3 £."}, {"k": "neg", "q": "Fin de la Manche. Vous n'avez plus d'argent, et aucune tuile Industrie sur le plateau central. Que se passe-t-il ?", "o": ["Vous perdez 2 PV, 1 par £ que vous ne pouvez pas payer.", "Vous retirez une de vos Liaisons pour payer.", "Rien : sans argent, on ne paie pas."], "w": "La case 8 est au Niveau −2. Sans argent ni tuile à vendre, vous perdez 1 PV par £ manquante."}, {"k": "lia", "q": "Fin d'une Période. Votre canal relie deux lieux. Dans l'un, la tuile retournée de votre adversaire montre 1 icône ⬡. L'autre est un lieu de Marchand dont la bannière en montre 2. Combien de PV marque ce canal ?", "o": ["3 PV : toutes les icônes des deux lieux comptent, à qui que soit la tuile.", "2 PV : seulement la bannière du Marchand.", "Aucun : il ne touche aucune de vos tuiles."], "w": "Une Liaison compte toutes les icônes ⬡ des deux lieux qu'elle relie : 1 + 2 = 3 PV."}, {"k": "niv", "q": "Fin de la Période des canaux. Que devient votre Manufacture II retournée, à Birmingham ?", "o": ["Elle reste sur le plateau central, et rapportera de nouveau ses PV à la fin des chemins de fer.", "Elle retourne dans la boîte, comme les tuiles de niveau 1.", "Elle revient sur votre plateau de joueur."], "w": "Seules les tuiles de niveau 1 quittent le plateau central. Une tuile de niveau 2 retournée reste, et comptera une seconde fois."}]}},
ep:{"t": "Dernière épreuve du tutoriel", "h": "", "bravo": "Dix décisions sans erreur : vous êtes prêt pour votre première partie. Bonne industrie !", "revoir": "Épreuve terminée, et le tutoriel aussi : vous pouvez jouer. Chaque ligne marquée ✗ ouvre l'étape à revoir. Vous pouvez refaire l'épreuve quand vous le voulez.", "b": {"carte": ["Carte Lieu : construire hors de votre Réseau", "construire"], "ch": ["Le charbon vient de la Mine reliée la plus proche", "charbon"], "fe": ["Le fer n'a besoin d'aucune liaison", "fer"], "bi": ["Votre bière n'a pas besoin d'être reliée", "biere"], "re": ["Une tuile vidée se retourne aussitôt", "vendre-cubes"], "em": ["Emprunt : 3 Niveaux, pas 3 cases", "emprunt"], "rv": ["Pas de revenu à la dernière Manche", "fin"], "ra": ["Double pose : la bière vient d'une Brasserie", "rail"], "cr": ["Tuiles des canaux : retirées par Développement", "construire-rail"], "li": ["Une Liaison compte les icônes des tuiles retournées", "decompte"]}, "pas": [{"k": "carte", "q": "Période des canaux. Birmingham n'est pas dans votre Réseau, et vous voulez y construire votre Manufacture. Dans votre main : la carte Industrie Manufacture et la carte Lieu Birmingham. Laquelle jouez-vous ?", "o": ["La carte Lieu Birmingham : elle permet de construire là, même hors de votre Réseau.", "La carte Industrie Manufacture : c'est l'industrie que vous construisez.", "N'importe laquelle des deux."], "w": "Une carte Industrie ne construit que dans un lieu de votre Réseau. La carte Lieu, elle, vaut pour ce lieu, dans ou hors de votre Réseau."}, {"k": "ch", "q": "Votre nouvelle tuile demande 1 charbon. Deux Mines sont reliées : la vôtre, à 2 Liaisons, et celle d'un adversaire, à 1 Liaison. Où prenez-vous le charbon ?", "o": ["Sur la Mine adverse : c'est la plus proche, et c'est gratuit.", "Sur votre Mine : votre charbon passe en premier.", "Au Marché du charbon."], "w": "Le charbon vient de la Mine reliée la plus proche, à qui qu'elle soit, et ne coûte rien."}, {"k": "fe", "q": "Il vous faut 1 fer. L'Usine sidérurgique d'un adversaire, que rien ne relie à votre lieu, porte encore 2 cubes. Que faites-vous ?", "o": ["Vous prenez un cube sur cette Usine, gratuitement.", "Vous achetez le fer au Marché du fer.", "Rien : elle n'est pas reliée, impossible de construire."], "w": "Le fer n'a besoin d'aucune liaison : il vient de n'importe quelle Usine sidérurgique non retournée, gratuitement."}, {"k": "bi", "q": "Vous vendez une Manufacture qui demande 1 Tonneau. Votre Brasserie n'est pas reliée à ce lieu, celle d'un adversaire l'est. Lesquelles pouvez-vous utiliser ?", "o": ["Les deux : votre bière n'a pas besoin d'être reliée, celle d'un adversaire oui.", "Seulement celle de votre adversaire, puisqu'elle est reliée.", "Seulement la vôtre."], "w": "Votre bière voyage sans lien. Celle d'un adversaire doit être reliée au lieu qui la demande."}, {"k": "re", "q": "Un adversaire prend le dernier cube de charbon de votre Mine. Que se passe-t-il ?", "o": ["Vous retournez votre Mine et avancez votre marqueur de Revenu du nombre de cases indiqué sur la tuile.", "Votre adversaire retourne votre Mine et avance son revenu.", "Rien jusqu'à la fin de la Période."], "w": "Une Mine, une Usine sidérurgique ou une Brasserie vidée se retourne aussitôt, même si c'est un adversaire qui l'a vidée : c'est son propriétaire qui avance son revenu."}, {"k": "em", "q": "Votre marqueur de Revenu est sur la case 31, au Niveau 11. Vous faites un Emprunt. Que se passe-t-il ?", "pis": {"de": 22, "a": 33, "rv": 31}, "o": ["Vous prenez 30 £, et le marqueur recule sur la case 26, la plus avancée du Niveau 8.", "Vous prenez 30 £, et le marqueur recule de 3 cases, sur la case 28.", "Vous prenez 30 £, et le marqueur recule sur la case 25."], "w": "Un Emprunt fait reculer de 3 Niveaux, pas de 3 cases : du Niveau 11 au Niveau 8, sur la case la plus avancée de ce Niveau."}, {"k": "rv", "q": "Fin de la dernière Manche de la partie. Votre Niveau de revenu est 7. Que recevez-vous ?", "o": ["Rien : pas de revenu à la dernière Manche.", "7 £.", "7 PV."], "w": "La dernière Manche de la partie ne rapporte pas de revenu : on passe directement au décompte."}, {"k": "ra", "q": "Période des chemins de fer. Vous posez deux Liaisons ferroviaires en une action. Les seuls Tonneaux disponibles sont celui d'un Marchand d'Oxford et celui d'une Brasserie adverse, reliée à votre deuxième Liaison. Lequel prenez-vous ?", "o": ["Celui de la Brasserie adverse.", "Celui du Marchand d'Oxford.", "L'un ou l'autre."], "w": "Pour la double pose, la bière vient d'une Brasserie, jamais d'un Marchand. Celle d'un adversaire doit être reliée à la deuxième Liaison : c'est le cas."}, {"k": "cr", "q": "Période des chemins de fer. Votre tuile la plus basse dans les Mines porte l'icône « Période des canaux uniquement ». Vous voulez construire une Mine. Que faites-vous ?", "o": ["D'abord un Développement pour la retirer : elle ne se construit plus.", "Vous la construisez normalement.", "Vous prenez directement la Mine suivante, sans rien retirer."], "w": "Une tuile des canaux ne se construit plus aux chemins de fer. Vous prenez toujours la tuile la plus basse : il faut donc la retirer par un Développement."}, {"k": "li", "q": "Fin de la Période des canaux. Votre canal relie Dudley à Birmingham. À Birmingham, votre Manufacture et l'Usine sidérurgique adverse sont retournées et montrent chacune 1 icône ⬡. À Dudley, la Mine adverse n'est pas retournée. Combien de PV marque votre canal ?", "o": ["2 PV : les icônes des deux tuiles retournées.", "3 PV : toutes les tuiles des deux lieux.", "1 PV : seulement votre tuile."], "w": "Une Liaison compte les icônes ⬡ des tuiles retournées des deux lieux qu'elle relie, à qui qu'elles soient. Une tuile non retournée ne compte pas."}]},
aide:`<h1>Aide-mémoire</h1>
<h2>Votre tour</h2>
<ol class="phases"><li><b>Deux actions</b>, chacune contre une carte défaussée face visible. Une seule action à la toute première Manche de la Période des canaux.</li>
<li><b>L'argent dépensé</b> va sur votre tuile Personnage.</li>
<li><b>Piochez</b> pour revenir à 8 cartes, tant que la pioche n'est pas vide.</li></ol>
<h2>À ne pas oublier</h2>
<ul class="quand"><li><b>Quand vous passez :</b> défaussez quand même une carte.</li>
<li><b>Quand vous construisez avec une carte Industrie :</b> seulement dans un lieu de votre Réseau. Avec une carte Lieu : dans ce lieu, même hors de votre Réseau.</li>
<li><b>Quand vous construisez pendant la Période des canaux :</b> une seule de vos tuiles Industrie par lieu.</li>
<li><b>Quand vous prenez une tuile :</b> toujours la tuile de plus bas niveau de l'industrie choisie.</li>
<li><b>Quand vous choisissez une case :</b> d'abord une case qui ne montre que votre industrie, sinon une case partagée.</li>
<li><b>Quand vous jouez un Joker :</b> il retourne face visible sur sa pile, pas dans votre défausse.</li>
<li><b>Quand vous construisez par-dessus une tuile :</b> même industrie, niveau supérieur. Chez un adversaire, seulement une Mine ou une Usine sidérurgique dont la ressource a disparu du plateau et du Marché. La tuile remplacée part dans la boîte, sans PV.</li></ul>
<h2>Votre Réseau</h2>
<p>Les lieux qui portent une de vos tuiles Industrie, et ceux que touche une de vos tuiles Liaison. À ne pas confondre avec « reliés » : une suite continue de tuiles Liaison, à n'importe quel joueur.</p>
<h2>Les ressources</h2>
<ul class="quand"><li><b>Quand il vous faut du charbon :</b> la Mine non retournée la plus proche parmi celles qui sont reliées, à vous ou non, gratuitement. Aucune Mine reliée : le Marché du charbon, si le lieu est relié à un Marchand (vide : 8 £ le cube).</li>
<li><b>Quand il vous faut du fer :</b> n'importe quelle Usine sidérurgique non retournée, sans lien, gratuitement. Aucune : le Marché du fer, sans lien (vide : 6 £ le cube).</li>
<li><b>Quand il vous faut de la bière :</b> vos Brasseries, sans lien. Celle d'un adversaire, si elle est reliée. Le Tonneau du Marchand à qui vous vendez. Elle ne s'achète jamais.</li>
<li><b>Quand vous construisez une Mine ou une Usine sidérurgique :</b> remplissez aussitôt les cases vides du Marché, les plus chères d'abord (Mine : seulement si elle est reliée à un Marchand). Plus jamais ensuite.</li>
<li><b>Quand le dernier cube ou Tonneau quitte une tuile :</b> son propriétaire la retourne et avance son marqueur de Revenu.</li>
<li><b>Quand vous retournez une tuile :</b> avancez votre marqueur de Revenu du nombre de cases indiqué, aussitôt.</li>
<li><b>Quand vous prenez le Tonneau d'un Marchand :</b> seulement celui du Marchand à qui vous vendez, et vous gagnez son Bonus.</li></ul>
<h2>Les actions vues jusqu'ici</h2>
<ul class="quand"><li><b>Construction :</b> la carte qui convient · la tuile de plus bas niveau · la case · le coût imprimé sur votre plateau.</li>
<li><b>Réseau, Période des canaux :</b> n'importe quelle carte · 3 £ · un canal libre qui touche votre Réseau · un seul canal par action.</li>
<li><b>Vente :</b> n'importe quelle carte · une de vos Filatures de coton, Manufactures ou Usines de céramique, reliée à un Marchand qui montre son icône · les Tonneaux indiqués sur la tuile · retournez-la, avancez votre revenu · recommencez avec une autre tuile si vous voulez.</li>
<li><b>Développement :</b> n'importe quelle carte · retirez 1 ou 2 tuiles de votre plateau de joueur, chaque fois la tuile de plus bas niveau de son industrie · 1 cube de fer par tuile · jamais une Usine de céramique à ampoule.</li>
<li><b>Emprunt :</b> n'importe quelle carte · 30 £ · reculez votre marqueur de Revenu de 3 Niveaux de revenu, sur la case la plus avancée du Niveau atteint · jamais sous le Niveau −10.</li>
<li><b>Prospection :</b> 3 cartes défaussées · prenez un Joker Lieu et un Joker Industrie · interdite si vous avez déjà un Joker en main.</li>
<li><b>Passer :</b> une carte défaussée.</li></ul>
<h2>Fin de la Manche</h2>
<ol class="phases"><li><b>L'ordre du tour</b> : celui qui a dépensé le moins joue en premier. À égalité, l'ordre entre les joueurs ne change pas. Puis l'argent des tuiles Personnage retourne à la banque.</li>
<li><b>Le revenu</b> : prenez à la banque votre Niveau de revenu, ou payez-le s'il est négatif. Pas assez d'argent : vendez vos tuiles Industrie pour la moitié de leur coût (arrondie à l'inférieur), puis 1 PV par £ manquante. Pas de revenu à la dernière Manche de la partie.</li></ol>
<h2>Fin d'une Période</h2>
<ol class="phases"><li><b>Les Liaisons</b> : 1 PV par icône ⬡ dans les deux lieux reliés (tuiles retournées de tous les joueurs, bannières de Marchand), puis retirez la Liaison.</li>
<li><b>Les tuiles</b> : les PV de vos tuiles Industrie retournées. Une tuile non retournée ne rapporte rien.</li>
<li><b>Fin des canaux seulement</b> : les tuiles de niveau 1 quittent le plateau central. Reposez la bière des Marchands. Mélangez les défausses en une pioche, 8 cartes chacun.</li></ol>
<h2>Période des chemins de fer</h2>
<ul><li><b>Réseau</b> : une Liaison ferroviaire, 5 £ et 1 charbon. Deux d'un coup, 15 £, 1 charbon chacune et 1 Tonneau d'une Brasserie (jamais d'un Marchand). Chaque Liaison doit être reliée à sa source de charbon une fois posée.</li>
<li><b>Construction</b> : plusieurs de vos tuiles par lieu, une par case. Les tuiles « Période des canaux uniquement » ne se construisent plus : retirez-les par Développement.</li>
<li><b>Fermes-Brasseries</b> : une Brasserie seulement, avec une carte Industrie Brasserie ou un Joker Industrie.</li>
<li><b>Fin de la partie</b> : pas de revenu à la dernière Manche. Décompte comme à la fin des canaux. Égalité : case du marqueur de Revenu, puis argent.</li></ul>
<h2>Mise en place d'un joueur</h2>
<ol><li>Un plateau de joueur, 17 £, une tuile Personnage, et les tuiles Liaison et Industrie de votre couleur, empilées côté recto sur votre plateau.</li>
<li>Votre marqueur de PV sur la case 0 de la piste Progression, votre marqueur de Revenu sur la case 10.</li>
<li>8 cartes en main, et 1 carte face cachée pour commencer votre pile de défausse.</li>
<li>Les tuiles Personnage sont placées au hasard sur la piste Ordre de la manche.</li></ol>`
};
/*rap*/
/* questions du rappel « Avant de continuer » : générées par outils/site/rappels.py depuis outils/site/rappels/brass-birmingham.txt, ne pas modifier ici */
PARC.rap={
"cartes": {
"de": "but",
"q": "Pendant la Période des canaux, vous posez un canal. Quand vous rapportera-t-il des PV ?",
"o": [
"À la fin de la Période, au moment où l'on compte les PV",
"Tout de suite, dès qu'il est posé",
"À la fin de chaque Manche"
],
"a": 0,
"w": "Les PV des Liaisons et des tuiles retournées se comptent à la fin de chaque Période."
},
"construire": {
"de": "plateau",
"q": "Deux lieux sont voisins sur le plateau, mais aucune ligne imprimée ne va de l'un à l'autre. Pouvez-vous poser un canal entre les deux ?",
"o": [
"Non : une Liaison se pose seulement sur une ligne imprimée",
"Oui, du moment que les deux lieux sont voisins",
"Oui, si l'un des deux porte une de vos tuiles"
],
"a": 0,
"w": "Une tuile Liaison se pose seulement sur une ligne imprimée qui relie deux lieux."
},
"reseau": {
"de": "plateau",
"q": "Oxford est un lieu de Marchand, au bord du plateau. Pouvez-vous y construire une de vos tuiles Industrie ?",
"o": [
"Non : on ne construit rien chez un Marchand, il achète vos marchandises",
"Oui, s'il fait partie de votre Réseau",
"Oui, mais seulement une Brasserie"
],
"a": 0,
"w": "On ne construit rien dans un lieu de Marchand : ses tuiles Marchand achètent vos marchandises."
},
"canal": {
"de": "cartes",
"q": "Fin de votre tour : il vous reste 6 cartes en main, et la pioche est vide. Que faites-vous ?",
"o": [
"Rien : vous ne piochez plus, et votre main diminue jusqu'à la fin de la Période",
"Vous mélangez les défausses pour refaire une pioche",
"La Période se termine aussitôt"
],
"a": 0,
"w": "Quand la pioche est vide, vous ne piochez plus : votre main diminue jusqu'à la fin de la Période."
},
"relies": {
"de": "construire",
"q": "Votre adversaire a déjà une tuile à Birmingham, où il reste des cases libres. Avec la carte Lieu Birmingham, pouvez-vous y construire aussi ?",
"o": [
"Oui : plusieurs joueurs peuvent construire dans le même lieu",
"Non : un lieu occupé par un adversaire vous est fermé",
"Oui, mais seulement par-dessus sa tuile"
],
"a": 0,
"w": "D'autres joueurs peuvent construire dans le même lieu que vous. La limite d'une tuile par lieu, pendant la Période des canaux, vaut pour chaque joueur."
},
"charbon": {
"de": "canal",
"q": "Un adversaire a posé un canal entre Dudley et Birmingham. Pouvez-vous poser le vôtre sur cette même ligne ?",
"o": [
"Non : une ligne ne reçoit qu'une seule tuile Liaison",
"Oui, chaque joueur peut y poser la sienne",
"Oui, en payant le double"
],
"a": 0,
"w": "Un canal libre est un canal sans aucune tuile Liaison : une fois pris, il n'est plus disponible."
},
"fer": {
"de": "canal",
"q": "Début de partie : vous n'avez encore aucune tuile sur le plateau. Où pouvez-vous poser votre premier canal ?",
"o": [
"Où vous voulez, sur un canal libre",
"Nulle part : il faut d'abord construire une industrie",
"Seulement à côté de la tuile d'un adversaire"
],
"a": 0,
"w": "Tant que vous n'avez aucune tuile sur le plateau, ni Industrie ni Liaison, vous posez votre premier canal où vous voulez."
},
"vendre-cubes": {
"de": "relies",
"q": "Vous avez une tuile à Dudley et une autre à Walsall, sans aucune Liaison entre les deux. Ces deux lieux sont-ils reliés ?",
"o": [
"Non : ils sont tous les deux dans votre Réseau, mais aucune suite de Liaisons ne va de l'un à l'autre",
"Oui : deux lieux de votre Réseau sont toujours reliés",
"Oui, puisque vos tuiles s'y trouvent"
],
"a": 0,
"w": "Relié n'est pas la même chose que Réseau : deux lieux de votre Réseau peuvent très bien ne pas être reliés entre eux."
},
"biere": {
"de": "charbon",
"q": "Il vous faut 2 charbons. La Mine reliée la plus proche n'en porte plus qu'un. D'où vient le second ?",
"o": [
"De la Mine reliée la plus proche parmi les suivantes",
"Du Marché du charbon, forcément",
"De nulle part : la Construction est impossible"
],
"a": 0,
"w": "Si la Mine se vide et qu'il vous faut encore du charbon, vous passez à la plus proche des Mines reliées suivantes."
},
"retourner": {
"de": "fer",
"q": "Il vous faut 1 fer, et plus aucune Usine sidérurgique non retournée n'est sur le plateau. Que faites-vous ?",
"o": [
"Vous l'achetez au Marché du fer, sans aucune liaison",
"Vous l'achetez au Marché du fer, à condition d'être relié à un Marchand",
"Rien : sans Usine sidérurgique, pas de fer"
],
"a": 0,
"w": "Sans Usine sidérurgique non retournée, le fer s'achète au Marché du fer, au prix le plus bas affiché. Là non plus, aucune liaison n'est nécessaire."
},
"vente": {
"de": "vendre-cubes",
"q": "Votre Mine de charbon, construite il y a deux Manches, vient d'être reliée à un Marchand par un nouveau canal. Ses cubes partent-ils au Marché ?",
"o": [
"Non : une Mine ne vend au Marché qu'au moment où elle est construite",
"Oui, dès qu'elle est reliée à un Marchand",
"Oui, avec une action Vente"
],
"a": 0,
"w": "Plus tard, c'est trop tard : une Mine reliée à un Marchand après sa construction garde son charbon."
},
"bonus": {
"de": "biere",
"q": "Il vous faut 2 Tonneaux. Votre Brasserie en porte 1, et la Brasserie d'un adversaire, reliée au lieu qui demande la bière, en porte 1 aussi. Avez-vous ce qu'il faut ?",
"o": [
"Oui : chaque Tonneau peut venir d'une source différente",
"Non : les deux Tonneaux doivent venir de la même Brasserie",
"Non : la bière d'un adversaire ne se prend jamais"
],
"a": 0,
"w": "Les sources de bière sont toutes gratuites, et chaque Tonneau peut venir d'une source différente."
},
"plusieurs": {
"de": "retourner",
"q": "Votre Brasserie est reliée à un Marchand. Pouvez-vous la retourner avec une action Vente ?",
"o": [
"Non : une Brasserie se retourne quand son dernier Tonneau la quitte",
"Oui, si vous fournissez un Tonneau",
"Oui, comme n'importe quelle tuile Industrie"
],
"a": 0,
"w": "La Vente retourne les Filatures de coton, les Manufactures et les Usines de céramique. Une Mine, une Usine sidérurgique ou une Brasserie se retourne quand son dernier cube ou Tonneau la quitte."
},
"developper": {
"de": "bonus",
"q": "Vous vendez à un Marchand dont le Tonneau est encore là, et votre Brasserie porte aussi un Tonneau. Êtes-vous obligé de prendre celui du Marchand ?",
"o": [
"Non : c'est facultatif, la bière de votre Brasserie convient aussi",
"Oui : le Tonneau du Marchand se prend toujours en premier",
"Oui, sinon la vente est annulée"
],
"a": 0,
"w": "Prendre le Tonneau du Marchand est facultatif : vous pouvez fournir la bière d'une Brasserie à la place."
},
"emprunt": {
"de": "plusieurs",
"q": "En une seule action Vente, pouvez-vous vendre une Filature de coton, puis une Manufacture ?",
"o": [
"Oui : autant de tuiles que vous voulez et pouvez, même d'industries différentes",
"Non : une seule industrie par action Vente",
"Non : une seule tuile par action Vente"
],
"a": 0,
"w": "Après une vente, vous pouvez recommencer avec une autre de vos tuiles non retournées, même d'une autre industrie."
},
"prospection": {
"de": "bonus",
"q": "Le Tonneau d'un Marchand a été pris pendant la Période des canaux. Quand un nouveau Tonneau y revient-il ?",
"o": [
"À la fin de la Période des canaux, pas avant",
"À la fin de la Manche",
"Dès qu'une Brasserie est construite"
],
"a": 0,
"w": "Une fois pris, les Tonneaux des Marchands ne reviennent qu'à la fin de la Période des canaux."
},
"remplacer": {
"de": "developper",
"q": "En une seule action Développement, pouvez-vous retirer une Manufacture et une Filature de coton ?",
"o": [
"Oui : jusqu'à 2 tuiles, même de deux industries différentes, pour 1 fer chacune",
"Non : les deux tuiles doivent être de la même industrie",
"Oui, et un seul cube de fer suffit pour les deux"
],
"a": 0,
"w": "Un Développement retire 1 ou 2 tuiles, qui peuvent venir de deux industries différentes. Chaque tuile retirée coûte 1 cube de fer."
},
"ordre": {
"de": "emprunt",
"q": "Vous avez emprunté 30 £ à la banque. Quand les remboursez-vous ?",
"o": [
"Jamais : le prix de l'Emprunt, c'est votre revenu qui a reculé",
"À la fin de la Période",
"À la fin de la partie, en PV"
],
"a": 0,
"w": "Les 30 £ d'un Emprunt ne se remboursent jamais. Vous les payez par un revenu plus faible pour le reste de la partie."
},
"revenu": {
"de": "remplacer",
"q": "La Filature de coton I d'un adversaire occupe la case que vous visez. Pouvez-vous construire votre Filature de coton II par-dessus ?",
"o": [
"Non : chez un adversaire, seules une Mine de charbon ou une Usine sidérurgique se remplacent",
"Oui : un niveau supérieur remplace toujours un niveau inférieur",
"Oui, si sa Filature est déjà retournée"
],
"a": 0,
"w": "Vous remplacez vos propres tuiles de n'importe quelle industrie. Chez un adversaire, seulement une Mine de charbon ou une Usine sidérurgique, et seulement quand cette ressource a disparu."
},
"decompte": {
"de": "prospection",
"q": "Vous jouez votre Joker Industrie pour une Construction. Où pouvez-vous construire ?",
"o": [
"Dans un lieu de votre Réseau, l'industrie de votre choix",
"Dans n'importe quel lieu du plateau",
"Dans votre Réseau, mais seulement une Mine ou une Usine sidérurgique"
],
"a": 0,
"w": "Un Joker Industrie sert de n'importe quelle carte Industrie : il construit l'industrie de votre choix, dans votre Réseau."
},
"apres-canaux": {
"de": "remplacer",
"q": "Vous construisez votre Mine de charbon II par-dessus votre propre Mine de charbon I, qui porte encore 1 cube. Que devient ce cube ?",
"o": [
"Il retourne dans la réserve",
"Il passe sur la nouvelle Mine",
"Il part au Marché du charbon, et vous touchez son prix"
],
"a": 0,
"w": "Quand vous remplacez votre propre tuile, les cubes ou les Tonneaux encore posés dessus retournent dans la réserve."
},
"rail": {
"de": "decompte",
"q": "Fin de la Période des canaux : vos canaux viennent de rapporter leurs PV. Que deviennent-ils ?",
"o": [
"Ils sont retirés du plateau",
"Ils restent en place et servent encore à la Période suivante",
"Ils sont remplacés par des chemins de fer, gratuitement"
],
"a": 0,
"w": "Au décompte, chaque Liaison marque ses PV, puis elle est retirée du plateau."
},
"construire-rail": {
"de": "apres-canaux",
"q": "Fin de la Période des canaux. Votre Usine sidérurgique I n'a jamais été construite : elle est encore sur votre plateau de joueur. Que devient-elle ?",
"o": [
"Elle y reste : seules les tuiles de niveau 1 du plateau central partent",
"Elle retourne dans la boîte, comme toutes les tuiles de niveau 1",
"Elle se pose gratuitement sur le plateau central"
],
"a": 0,
"w": "Les tuiles de niveau 1 quittent le plateau central. Celles de votre plateau de joueur restent."
},
"fermes": {
"de": "decompte",
"q": "Quand une Période se termine-t-elle ?",
"o": [
"À la fin de la Manche où tous les joueurs ont joué leurs dernières cartes",
"Dès que la pioche est vide",
"Quand un joueur n'a plus de tuiles Industrie sur son plateau de joueur"
],
"a": 0,
"w": "Une Période se termine à la fin de la Manche où tous les joueurs ont joué leurs dernières cartes."
},
"fin": {
"de": "rail",
"q": "Vous voulez poser une Liaison ferroviaire. Une fois posée, elle ne serait reliée à aucune Mine de charbon ni à aucun Marchand. Pouvez-vous la poser ?",
"o": [
"Non : son charbon doit pouvoir lui parvenir, comme pour une industrie",
"Oui : seules les industries ont besoin d'être reliées à leur charbon",
"Oui, en achetant le charbon au Marché"
],
"a": 0,
"w": "Chaque Liaison ferroviaire demande un cube de charbon, et elle doit être reliée à sa source une fois posée."
}
};
/*/rap*/
