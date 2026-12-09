/* Spirit Island, contenu français. Source des règles : le livret du jeu de base (version anglaise 23.08).
   EN ATTENDANT L'ÉDITION FRANÇAISE (accord de Paul, 03/12/2026) : noms d'Esprit, de cartes et de pouvoir inné relevés sur TricTrac (2019) et un résumé de joueurs, à confirmer sur les cartes ;
   noms traduits par moi le 03/12/2026 à la demande de Paul, sans source française, à confirmer sur les cartes : Domaine de la rivière (River's Domain), Résilience de la nature (Nature's Resilience), Fonte surnaturelle (Uncanny Melting), Entraîné sous la terre affamée (Pull Beneath the Hungry Earth), Protection enveloppante (Encompassing Ward), Démoralisés (Demoralized), Dahan sur leurs gardes (Dahan on Their Guard) ; le texte des cartes est une traduction maison ; éléments en pastilles de couleur (choix de Paul) ;
   les termes de jeu sont ceux relevés dans des sources de joueurs (TricTrac, résumés) : Repousser, Rassembler, Récupérer, Site Sacré, Désolation, Village, Cité, Ravage, Construction, Exploration.
   À confirmer sur le matériel français : les quatre terrains (surtout « Marais »), « le Temps passe », « Cartes jouées », « Santé », « Dégât ».
   Chaque question donne la bonne réponse en premier ; le moteur change l'ordre. p = [[erreur, jamais affichée], bon réflexe affiché]. */
const PARC={
blocs:["Le cadre","Votre premier tour","Les Envahisseurs","Désolation et Présence","Agir sur l'île","Peur et Terreur","Grandir"],
venir:[],
pos:["Avant la partie","Phase des Esprits · Croissance","Phase des Esprits · Énergie et cartes","Phase des Esprits · Jouer des cartes","Phases des Pouvoirs Rapides et Lents","Un tour entier","Phase des Envahisseurs","Phase des Envahisseurs · Exploration","Phase des Envahisseurs · Construction","Phase des Envahisseurs · Ravage","Chaque fois qu'une Désolation est ajoutée","Phases des Pouvoirs · Résoudre un Pouvoir","Chaque fois que vous générez de la Peur","Phase des Envahisseurs · Peur","Phase des Esprits","Le Temps passe"],
ui:{
 hpT:"Vous avez déjà joué à ce jeu ?",hpP:"Deux raccourcis, sans refaire tout le parcours.",rapT:"Avant de continuer : vous vous souvenez ?",rapP:"Une question sur une étape déjà lue. Retrouver une règle de tête la fixe mieux que la relire, et à la table personne ne vous montrera le texte.",rapRev:"Revoir « {t} »",
pos:"Où dans le tour",regles:"Les points de règle",quiz:"Quiz",br:"Bon réflexe",brs:"Bons réflexes",ref:"Pour référence",nonRegle:"Pas tout à fait. La règle :",fait:"Étape terminée ✓",termine:"terminée",
 etapeSur:"Chapitre {c} sur {nc} · {p} · étape {n} sur {t}",chSur:"{n} chapitre{s} terminé{s} sur {t}",bientot:"bientôt",
 chantier:"",versAide:"Ouvrir l'aide-mémoire",
 sommaireOn:"Afficher le sommaire",sommaireOff:"Masquer le sommaire",
 pas:"Décision {n} sur {t}",suite:"Décision suivante",voir:"Voir le bilan",re:"Recommencer",non:"Non.",revoir:"Revoir « {t} »",
 assez:"Bilan : {n} sur {t} sans erreur. C'est suffisant : étape terminée. Chaque ligne marquée ✗ ouvre l'étape à revoir.",
 court:"Bilan : {n} sur {t} sans erreur. Il en faut {m} pour terminer l'étape : revoyez les lignes marquées ✗, puis recommencez.",
 defiT:"Vous connaissez déjà ?",defiP:"Essayez « {t} ». Réussi du premier coup, tout le chapitre est tenu pour terminé.",defiB:"Essayer",
 connuT:"Chapitre tenu pour connu. Ses bons réflexes, tout de même :",
 pause:"Fin du chapitre « {b} » : un bon endroit pour s'arrêter. Une nuit de repos permet de mieux retenir ce qui a été appris aujourd'hui.",
 theme:{auto:"Thème : automatique",dark:"Thème : sombre",light:"Thème : clair"}},
tb:{ocean:"OCÉAN",terr:{j:"Jungle",m:"Montagne",s:"Désert",w:"Marais"},terrN:{j:"Jungle",m:"Montagne",s:"Désert",w:"Marais"},
 pc:{p:"P",x:"E",t:"V",c:"C",d:"Da",dd:"Da",b:"Dé"},
 ileAlt:"Plateau A : huit terres numérotées et leurs pièces",
 ileLeg:"P : votre Présence · E : Explorateur · V : Village · C : Cité · Da : Dahan (contour rouge : endommagé) · Dé : Désolation. Dessin simplifié du plateau A : mêmes terres, mêmes voisinages.",
 crT:"Croissance de la Rivière : une option par tour",option:"Option",
 plT:"Voici à quoi ressemble votre plateau d'Esprit",plIn:"Pouvoir inné",plSp:"Règle spéciale",spN:"Domaine de la rivière",spX:"Votre Présence dans un Marais compte comme un Site Sacré. Ce qu'est un Site Sacré ? Vous le verrez au chapitre « Agir sur l'île ».",
 elLeg:"Éléments : 🔴 Animal (la griffe) · 🟠 Feu · 🟡 Soleil · 🟢 Plante (la nature) · 🔵 Eau · 🟣 Air (la plume) · ⚫ Terre (la montagne) · ⚪ Lune",
 cr:["Récupérer vos cartes · Gagner une carte Pouvoir · Gagner 1 Énergie","Ajouter une Présence (portée 1) · Ajouter une Présence (portée 1)","Gagner une carte Pouvoir · Ajouter une Présence (portée 2)"],
 pistesT:"Pistes de Présence",pEn:"Énergie par tour",pCp:"Cartes jouées",recl:"Récup. 1 carte",
 pistesLeg:"Cercle plein : case découverte. Cercle en pointillés : encore couverte par une Présence. Case colorée : le chiffre qui compte.",
 cout:"Coût",innee:"Inné",rapide:"Rapide",lent:"Lent",portee:"Portée",elem:"Éléments",effet:"Effet",energie:"Énergie",
 jouee:"Jouée",resolue:"En cours",seuil:"Seuil atteint",defaussee:"Défaussée",vide:"pas de carte",
 inv:{rav:"Ravage",con:"Construction",exp:"Exploration"},invLeg:"← Plateau Envahisseurs : à la fin de chaque phase des Envahisseurs, les cartes glissent d'un emplacement vers la gauche.",el1:"🟡🟡 🔵🔵 🔴",
 peurT:{niv:"Niveau de Terreur",res:"Réserve de Peur",gen:"Peur générée",gag:"Cartes Peur gagnées",leg:"La Réserve de Peur compte 4 marqueurs par joueur : le plateau Envahisseurs l'indique."},
 carteP:"Carte Peur",niveau:"Niveau",
 peurs:{dem:{n:"Démoralisés",l:["Défense 1 dans toutes les terres.","Défense 2 dans toutes les terres.","Défense 3 dans toutes les terres."]},
  gua:{n:"Dahan sur leurs gardes",l:["Les terres avec des Dahan ont Défense 1 par Dahan.","Les terres avec des Dahan ont Défense 1, plus Défense 1 par Dahan.","Les terres avec des Dahan ont Défense 2 par Dahan."]}},
 cartes:{
  boon:{n:"Bénédiction de vigueur",c:0,v:"rapide",r:"n'importe quel Esprit",e:"🟡 🔵 🟢",x:"Si vous vous ciblez, gagnez 1 Énergie. Si vous ciblez un autre Esprit, il gagne 1 Énergie par carte Pouvoir qu'il a jouée ce tour."},
  flash:{n:"Crues subites",c:2,v:"rapide",r:"1 · n'importe quelle terre",e:"🟡 🔵",x:"1 Dégât. Si la terre ciblée est côtière, +1 Dégât."},
  bounty:{n:"Don de la rivière",c:0,v:"lent",r:"0 · n'importe quelle terre",e:"🟡 🔵 🔴",x:"Rassemblez jusqu'à 2 Dahan. S'il y a maintenant au moins 2 Dahan, ajoutez 1 Dahan et gagnez 1 Énergie."},
  wash:{n:"Emporté par les eaux",c:1,v:"lent",r:"1 · n'importe quelle terre",e:"🔵 ⚫",x:"Repoussez jusqu'à 3 Explorateurs / Villages."},
  resil:{n:"Résilience de la nature",c:1,v:"rapide",r:"1 depuis un Site Sacré · n'importe quelle terre",e:"⚫ 🟢 🔴",x:"Défense 6.<br><b>Si vous avez 🔵🔵 :</b> à la place, vous pouvez Retirer 1 Désolation."},
  melt:{n:"Fonte surnaturelle",c:1,v:"lent",r:"1 depuis un Site Sacré · n'importe quelle terre",e:"🟡 ⚪ 🔵",x:"S'il y a des Envahisseurs, 1 Peur. Si la terre ciblée est un Désert ou un Marais, Retirez 1 Désolation."},
  pull:{n:"Entraîné sous la terre affamée",c:1,v:"lent",r:"1 · n'importe quelle terre",e:"⚪ 🔵 ⚫",x:"Si votre Présence est là, 1 Peur et 1 Dégât. Si la terre ciblée est un Désert ou un Marais, 1 Dégât."},
  ward:{n:"Protection enveloppante",c:1,v:"rapide",r:"aucune · n'importe quel Esprit",e:"🟡 🔵 ⚫",x:"L'Esprit ciblé fournit Défense 2 dans chacune de ses terres."},
  inne:{n:"Inondation de masse",v:"innee",r:"1 depuis un Site Sacré · n'importe quelle terre",e:"Des seuils, pas un gain",x:"<b>🟡 🔵🔵 :</b> Repoussez 1 Explorateur / Village. <b>🟡🟡 🔵🔵🔵 :</b> à la place, 2 Dégâts, Repoussez jusqu'à 3 Explorateurs / Villages. <b>🟡🟡🟡 🔵🔵🔵🔵 ⚫ :</b> à la place, 2 Dégâts à chaque Envahisseur.<br><i>Domaine de la rivière : votre Présence dans un Marais compte comme un Site Sacré.</i>"}}},
hp:[{id:"reprise",t:"Oui, et j'ai besoin de me rafraîchir la mémoire",l:"Quatorze situations tirées de tout le tutoriel, avec leurs dessins. Une erreur ? La ligne du bilan vous renvoie à l'étape à relire.",lab:"rp"},
 {id:"avant-de-jouer",t:"Mini-quiz avant d'y rejouer",l:"Six questions pour vérifier que les règles qu'on oublie le plus sont bien là. Rien n'est enregistré.",lab:"av"}],
rp:{t:"Parcours de reprise",h:"Rien n'est enregistré : refaites-le quand vous voulez.",bravo:"Tout est revenu, sans faute. Bonne partie !",revoir:"Reprise terminée. Chaque ligne marquée ✗ ouvre l'étape à relire avant de jouer."},
av:{t:"Six questions avant la partie",h:"Les règles les plus souvent oubliées. Rien n'est enregistré.",bravo:"Six sur six : vous êtes prêt. Bonne partie !",revoir:"Quiz terminé. Chaque ligne marquée ✗ ouvre l'étape à relire avant de jouer."},
mep:{"t": "Mettre le jeu en place", "horsT": "Hors parcours · Mise en place", "aideT": "Mise en place", "l": "Voici tout ce qu'il faut poser sur la table avant le premier tour, dans l'ordre. Les numéros des deux schémas renvoient aux listes qui les suivent.", "tT": "La table", "jT": "Devant chaque joueur", "tL": ["<b>Le plateau Envahisseurs</b> se pose sur un côté de la table.", "<b>La Réserve de Peur</b> reçoit 4 marqueurs de Peur par joueur.", "<b>La pioche Peur</b> : mélangez les cartes Peur et gardez-en 9. Glissez le séparateur du niveau de Terreur 3 au-dessus des 3 cartes du bas, puis celui du niveau 2 trois cartes plus haut. Vous obtenez trois paquets de 3 cartes.", "<b>La pioche Envahisseurs</b> va sur la case Exploration. De haut en bas, elle compte 3 cartes de niveau I, 4 de niveau II et 5 de niveau III. Mélangez chaque niveau à part, et rangez les cartes en trop sans les regarder.", "<b>Les Désolations</b> : pour vos premières parties, l'emplacement Désolation reçoit 5 Désolations par joueur, et 1 de plus. Avec une carte Désolation, c'est le nombre indiqué sur la carte, et 1 de plus.", "<b>L'île</b> : placez un plateau d'île par joueur au centre de la table. Sur chaque terre, posez les pièces qui y sont dessinées : Villages, Cités, Dahan et Désolations. Ces Désolations-là viennent de la boîte, pas de l'emplacement Désolation.", "<b>Les Pouvoirs Mineurs et les Pouvoirs Majeurs</b> forment deux pioches, mélangées séparément. Gardez de la place pour leurs défausses.", "<b>La réserve</b> : Énergie, Explorateurs, Villages, Cités et Dahan restent à portée de tous."], "jL": ["Prenez les <b>jetons Présence</b> et les marqueurs d'une couleur.", "Choisissez un Esprit : prenez <b>son plateau et ses quatre cartes Pouvoir uniques</b>, qui forment votre main de départ. Pour une première partie, prenez aussi sa carte de progression.", "Chacun commence sur un plateau d'île différent. <b>Le dos de votre plateau d'Esprit</b> vous dit où poser vos premières Présences sur ce plateau d'île.", "Retournez votre plateau d'Esprit, puis <b>couvrez ses deux pistes</b> avec le reste de vos Présences : une par case, sauf la case la plus à gauche de chaque piste."], "fin": "<b>Pour finir, les Envahisseurs explorent une première fois !</b> Retournez la première carte de la pioche Envahisseurs et faites l'Exploration dans ce terrain. Glissez ensuite la carte sur la case Construction : la partie peut commencer.", "s": {"env": "Plateau Envahisseurs", "peur": "Réserve de Peur", "peurN": "4 marqueurs par joueur", "pp": "Pioche Peur", "c3": "3 cartes", "sep2": "séparateur Terreur 2", "sep3": "séparateur Terreur 3", "des": "Emplacement Désolation", "desN": "5 par joueur, et 1 de plus", "vide": "vide", "pe": "Pioche Envahisseurs", "n1": "3 cartes · niveau I", "n2": "4 cartes · niveau II", "n3": "5 cartes · niveau III", "ile": "L'île · 1 plateau d'île par joueur", "pm": "Pouvoirs Mineurs", "pM": "Pouvoirs Majeurs", "def": "+ défausse", "res": "Réserve", "resN": "Énergie · Explorateurs · Villages · Cités · Dahan", "jo": "Les joueurs s'installent autour de l'île.", "ileLeg": "C : Cité · V : Village · Da : Dahan · Dé : Désolation.", "leg": "La table pour une partie à un joueur, avec le plateau d'île A et ses pièces de départ.", "col": "Jetons Présence et marqueurs de votre couleur", "pl": "Plateau d'Esprit", "main": "Votre main de départ", "prog": "Carte de progression (première partie)", "ileJ": "Votre plateau d'île", "ileJLeg": "P : votre Présence.", "pisLeg": "Chiffre : case découverte. P : case couverte par une Présence.", "legJ": "L'exemple de Jaillissement de la rivière étincelante : sa première Présence va dans le Marais qui porte le plus grand numéro, ici la terre 5."}},
e:[
{id:"role",b:0,pos:0,t:"Votre rôle, la victoire et les trois défaites",l:"Vous incarnez les Esprits d'une île. Des colons, les Envahisseurs, débarquent et la ravagent : ensemble, vous allez les chasser.",
 r:["<b>Un jeu coopératif.</b> Chaque joueur incarne un Esprit. Vous gagnez ou vous perdez tous ensemble. Dans chaque phase du tour, tout le monde joue en même temps, et vous pouvez vous parler librement : discutez de vos plans !",
    "<b>Vous gagnez</b> à l'instant où la condition du niveau de Terreur en cours est remplie. Au niveau de Terreur 1, il faut qu'il n'y ait plus aucune trace d'Envahisseur sur l'île : ni Explorateur, ni Village, ni Cité.",
    "<b>Apeurer les Envahisseurs avec des cartes Peur facilite la victoire.</b> Les cartes Peur que vous gagnez font monter le niveau de Terreur. Au niveau 2, il suffit qu'il ne reste ni Village ni Cité. Au niveau 3, il suffit qu'il ne reste aucune Cité : quelques Explorateurs et Villages peuvent rester. Un chapitre entier vous expliquera comment gagner ces cartes.",
    "<b>Vous perdez</b> de trois façons : la dernière Désolation quitte son emplacement sur le plateau Envahisseurs ; un Esprit n'a plus aucune Présence sur l'île ; ou il faut retourner une carte Envahisseurs pour l'Exploration et la pioche est vide. Vous comprendrez mieux ces trois conditions de défaite plus tard."],
 q:[{q:"Niveau de Terreur 2. Aucune Cité sur l'île ; votre Pouvoir détruit le dernier Village. Il reste 3 Explorateurs. Que se passe-t-il ?",
  o:["Vous gagnez aussitôt : au niveau 2, il suffit qu'il ne reste ni Village ni Cité.","La partie continue : tous les Envahisseurs doivent quitter l'île.","Vous gagnez à la fin du tour, si aucun Village n'est construit d'ici là."],
  w:"Vous gagnez à l'instant où la condition du niveau de Terreur en cours est remplie. Au niveau 2, les Explorateurs ne comptent plus."}]},
{id:"ile",b:0,pos:0,t:"L'île : terres, terrains, côte",l:"Chaque joueur apporte un morceau de l'île : un plateau. Voici le plateau A, celui que vous retrouverez dans tout ce tutoriel.",
 r:["Chaque plateau compte <b>huit terres numérotées</b>, deux de chaque terrain : Jungle, Montagne, Désert, Marais. Le terrain compte beaucoup : c'est lui qui dit où les Envahisseurs vont agir.",
    "Deux terres sont <b>adjacentes</b> quand elles se touchent, même par un coin, même d'un plateau à l'autre quand vous jouez à plusieurs.",
    "Une terre qui touche l'Océan est <b>côtière</b> ; les autres sont intérieures. L'Océan, lui, n'est pas une terre : on n'y pose rien.",
    "Chaque terre affiche les pièces qu'elle reçoit au départ. Cela peut être des Envahisseurs (Explorateur, Village, Cité), des Dahan, les habitants de l'île, et des Désolations. On verra ce que sont les Désolations un peu plus tard."],fig:"ile"},
{id:"esprit",b:0,pos:0,t:"Votre Esprit : son plateau et ses quatre cartes",l:"Chaque Esprit a son plateau, en carton, et quatre cartes Pouvoir. Dans ce tutoriel, vous jouez Jaillissement de la rivière étincelante.",
 r:["Le <b>plateau de votre Esprit</b> vous montre, sur sa partie supérieure, les trois options que vous aurez lors de votre phase de Croissance. Dessous viennent deux pistes de Présence (Énergie par tour, Cartes jouées), votre pouvoir inné et votre règle spéciale. Pas d'inquiétude : chacune de ces parties a son étape au chapitre suivant.",
    "Vos <b>quatre cartes Pouvoir uniques</b> forment votre main de départ. Vous apprendrez à les lire au chapitre suivant.",
    "Un <b>jeton Présence</b> marque les terres que vous occupez. Le dos du plateau de votre Esprit dit où vous en posez au début de la partie : pour cet Esprit, une Présence dans le Marais qui porte le plus grand numéro de son plateau d'île.",
    "Le reste de vos jetons Présence se pose sur les deux pistes, un par case, sauf sur la case la plus à gauche de chacune. Vous verrez bientôt pourquoi : chaque Présence qui quitte une piste découvre un chiffre plus élevé."],fig:"plateau"},
{id:"tour-montre",b:1,pos:5,t:"Un tour complet montré",l:"Un tour se joue en cinq phases, toujours dans cet ordre : phase des Esprits, Pouvoirs Rapides, phase des Envahisseurs, Pouvoirs Lents, et enfin le Temps passe (la dernière phase). Avant d'entrer dans les détails, regardez un tour entier se dérouler. Ne cherchez pas à tout retenir : chaque moment aura ensuite son étape.",lab:"tm"},
{id:"croissance",b:1,pos:1,t:"La Croissance",l:"Chaque tour commence par la Croissance : votre Esprit s'étend sur l'île, ou reprend des forces.",
 r:["Votre plateau dit combien d'options de Croissance choisir : la Rivière en choisit <b>une</b> parmi trois (certains Esprits en choisissent davantage). Faites <b>tout</b> ce que montre l'option choisie, dans l'ordre que vous voulez.",
    "<b>Ajouter une Présence</b> : prenez un jeton sur la piste de votre choix, toujours le plus à gauche de cette piste, et posez-le sur l'île, à la portée indiquée. La portée se compte depuis une terre où vous avez déjà une Présence.",
    "<b>Récupérer vos cartes</b> : reprenez en main toutes les cartes de votre défausse.",
    "<b>Gagner une carte Pouvoir</b> : une nouvelle carte rejoint votre main. Comment la choisir ? Ce sera pour un chapitre suivant."],fig:"plateau",
 p:[["Lire le chiffre au-dessus de la flèche comme un nombre de Présences à ajouter","Le chiffre au-dessus de la flèche d'« Ajouter une Présence » est une portée : il dit jusqu'où, depuis votre Présence, la nouvelle peut aller."]],
 q:[{q:"Vous choisissez l'option 2 : Ajouter une Présence (portée 1), deux fois. Vous avez pris la première sur la piste Énergie. D'où peut venir la seconde ?",
  o:["De l'une ou l'autre piste : vous choisissez la piste pour chaque Présence.","De la piste Énergie seulement : une option, une piste.","De la piste Cartes jouées seulement : une sur chaque piste."],
  w:"À chaque Présence ajoutée, vous choisissez sa piste. Sur cette piste, vous prenez la plus à gauche encore couverte."}]},
{id:"energie",b:1,pos:2,t:"Énergie et cartes jouées",l:"Vous vous souvenez des deux pistes de votre plateau ? Ce sont elles qui fixent ce que vous pouvez faire ce tour.",
 r:["<b>Gagner de l'Énergie</b> : vous gagnez le chiffre découvert le plus élevé de votre piste Énergie. L'Énergie que vous ne dépensez pas se garde d'un tour à l'autre.",
    "<b>Jouer des cartes</b> : vous jouez au plus autant de cartes que le chiffre découvert le plus élevé de votre piste Cartes jouées, même s'il vous reste de l'Énergie.",
    "<b>Payez aussitôt</b> le coût de chaque carte jouée, même celles qui n'agiront que plus tard dans le tour."],
 p:[["Payer une carte avec l'Énergie qu'un Pouvoir va rapporter","Toutes les cartes se paient en phase des Esprits, avant tout effet : l'Énergie qu'un Pouvoir rapporte ce tour paiera les cartes du tour suivant."]],
 ref:["Sauf mention sur votre plateau, vous commencez la partie sans Énergie : au tour 1, elle vient toute de la Croissance et de la piste."],
 q:[{q:"Votre piste Énergie montre 1, 2, 2 découverts, et il vous reste 1 Énergie du tour précédent. Vous voulez jouer deux cartes qui coûtent 2 chacune. Le pouvez-vous ?",
  o:["Non : vous gagnez 2, le chiffre le plus élevé, ce qui fait 3 Énergies.","Oui : vous gagnez 1 + 2 + 2 = 5, ce qui fait 6 Énergies.","Oui : les cartes Lentes se paient plus tard, dans leur phase."],
  w:"Vous ne gagnez que le chiffre découvert le plus élevé, 2. Avec l'Énergie gardée, cela fait 3 : une carte à 2, pas les deux."}]},
{id:"carte",b:1,pos:3,t:"Lire une carte Pouvoir",l:"Tout ce que fait un Pouvoir est écrit sur sa carte. Voici vos quatre cartes, et votre pouvoir inné : prenez le temps de les regarder.",
 r:["Chaque carte donne son <b>coût</b> en Énergie, sa <b>vitesse</b> (Rapide ou Lent, l'étape suivante en parle), sa <b>portée</b> et sa <b>cible</b>.",
    "Chaque carte porte aussi des <b>éléments</b>, les petites icônes de couleur. Ils sont à vous dès que vous jouez la carte, et jusqu'à la fin du tour, quand le Temps passe.",
    "Les éléments ne se dépensent jamais : ils se comptent. Assez d'éléments, et votre <b>pouvoir inné</b> se déclenche, sans coûter d'Énergie ni compter comme une carte jouée."],fig:"main",
 q:[{q:"Phase des Pouvoirs Lents. Plus tôt ce tour, vous avez joué et résolu Crues subites (🟡 🔵), et vous avez joué Don de la rivière (🟡 🔵 🔴). Inondation de masse demande 🟡 🔵🔵. Pouvez-vous l'utiliser ?",
  o:["Oui : les éléments des deux cartes durent jusqu'à ce que le Temps passe.","Non : Crues subites est résolue, ses éléments ont disparu.","Non : le premier Pouvoir qui se sert d'un élément le dépense."],
  w:"Les éléments durent du moment où la carte est jouée jusqu'à ce que le Temps passe, et ils se comptent sans se dépenser : 2 Soleil et 2 Eau ici."}]},
{id:"rapide-lent",b:1,pos:4,t:"Rapide ou Lent",l:"Les Envahisseurs agissent au milieu du tour. La vitesse d'un Pouvoir dit s'il agit avant eux, ou après.",
 r:["Les Pouvoirs <b>Rapides</b> se résolvent avant la phase des Envahisseurs, les <b>Lents</b> après. C'est vrai aussi pour les pouvoirs innés.",
    "Un Pouvoir Rapide que vous n'utilisez pas pendant la phase des Pouvoirs Rapides est perdu pour ce tour : il n'attend pas la phase des Pouvoirs Lents.",
    "Vous pouvez toujours renoncer à l'effet d'un Pouvoir. Vous gardez quand même ses éléments ; en revanche, l'Énergie payée n'est pas rendue."],
 p:[["Choisir la cible en jouant la carte","La cible se choisit quand le Pouvoir se résout : un Pouvoir Lent choisit sa terre une fois que les Envahisseurs ont agi."]],
 q:[{q:"Partie à deux. Vous avez joué Crues subites, une carte Rapide, en voulant détruire un Explorateur de la terre 4. Mais l'autre Esprit vient de le retirer. Phase des Pouvoirs Rapides : que pouvez-vous faire de votre carte ?",
  o:["Viser une autre terre à portée : la cible ne se choisit que maintenant.","Rien : sa cible a été fixée quand vous l'avez jouée.","La garder pour la phase des Pouvoirs Lents, après l'Exploration."],
  w:"La cible se choisit quand le Pouvoir se résout : toute terre à portée convient. Mais un Pouvoir Rapide s'utilise pendant la phase des Pouvoirs Rapides, ou pas du tout."}]},
{id:"premier-tour",b:1,pos:5,t:"À vous de jouer : votre premier tour",l:"Rien de nouveau ici : c'est le tour qui suit celui que vous avez regardé, et cette fois, c'est vous qui décidez. Cinq situations, saurez-vous prendre les bonnes décisions ?",lab:"ps"},
{id:"trois-cartes",b:2,pos:6,t:"Trois cartes qui glissent",l:"Bonne nouvelle : les Envahisseurs ne décident rien. Trois cartes disent où ils vont agir, et vous pouvez les lire à l'avance pour préparer votre riposte.",
 r:["Le plateau Envahisseurs a trois emplacements : <b>Ravage, Construction, Exploration</b>. Chacun n'agit que dans les terres du terrain montré par sa carte. En début de partie, certains emplacements sont encore vides : pas de carte, pas d'action.",
    "À chaque phase des Envahisseurs, on les résout dans cet ordre. Pour l'Exploration, on retourne une nouvelle carte de la pioche Envahisseurs.",
    "Puis les cartes <b>glissent vers la gauche</b> : la carte Exploration passe en Construction, la carte Construction en Ravage, et la carte Ravage part à la défausse. Ce qui vient d'être exploré sera donc construit au tour suivant, puis ravagé au tour d'après."],
 ref:["Avant ces trois actions, la phase des Envahisseurs a deux temps, l'Île désolée et la Peur : ne vous en souciez pas pour l'instant, des chapitres plus loin les expliquent.","Plus loin dans la pioche, certaines cartes montrent deux terrains (l'action touche les terres des deux) ou les terres côtières."],
 q:[{inv:{rav:'j',con:'w',exp:'s'},q:"Voici le plateau Envahisseurs pendant ce tour : Ravage dans les Jungles, Construction dans les Marais, et la carte retournée pour l'Exploration est le Désert. Où les Envahisseurs ravageront-ils au tour suivant ?",
  o:["Dans les Marais : la carte Construction glisse sur l'emplacement Ravage.","Dans les Jungles encore : la carte Ravage reste en place.","Dans les Déserts : la carte la plus récente agit en premier."],
  w:"Les cartes glissent vers la gauche à la fin de la phase : ce qui a reçu la Construction ce tour est ravagé au tour suivant, ce qui a été exploré reçoit la Construction."}]},
{id:"explorer",b:2,pos:7,t:"L'Exploration",l:"Et c'est ainsi que les Envahisseurs se répandent sur l'île, à partir de la côte et de leurs villes.",
 r:["Retournez la première carte de la pioche Envahisseurs. Dans chaque terre de ce terrain qui remplit la condition (point de règle suivant), ajoutez <b>1 Explorateur</b>, pris dans la réserve.",
    "La condition : la terre <b>contient</b> un Village ou une Cité, ou bien elle est <b>adjacente</b> à une terre qui en contient, ou encore à l'Océan. Une seule raison suffit.",
    "Jamais plus de 1 Explorateur par terre, même si plusieurs raisons s'additionnent. Et un Explorateur n'en attire pas un autre."],fig:"depart",figL:"Le plateau A au début de la partie.",
 q:[{ile:{L:{2:{c:1,d:1},3:{d:2},4:{b:1,x:1},5:{p:1},6:{d:1},7:{d:2,x:1},8:{t:1}},hl:[3,8]},q:"Le plateau A au début de la partie. La carte Exploration est la Jungle : terres 3 et 8. Où arrive un Explorateur ?",
  o:["Dans les deux : la terre 3 est côtière, la terre 8 contient un Village.","Dans la terre 8 seulement : les Explorateurs partent d'un Village ou d'une Cité.","Dans la terre 3 seulement : une terre qui contient déjà un Village n'est pas explorée."],
  w:"La condition : contenir un Village ou une Cité, ou toucher un Village, une Cité ou l'Océan. Une seule raison suffit."}]},
{id:"construire",b:2,pos:8,t:"La Construction",l:"Là où les Envahisseurs ont posé le pied, ils s'installent.",
 r:["Dans chaque terre du terrain de la carte Construction qui <b>contient des Envahisseurs</b>, même un seul Explorateur, ajoutez 1 Village ou 1 Cité.",
    "S'il y a plus de Villages que de Cités dans cette terre, ajoutez une <b>Cité</b>. Dans tous les autres cas, ajoutez un <b>Village</b>.",
    "La nouvelle pièce vient de la réserve : rien n'est remplacé, l'Explorateur reste là."],
 p:[["Construire dans toutes les terres du terrain","Le Ravage et la Construction ne touchent que les terres qui contiennent déjà des Envahisseurs : une terre vide est laissée tranquille."]],
 q:[{q:"Construction dans les Jungles. La terre 8 contient 2 Villages et 1 Explorateur, aucune Cité. Qu'est-ce qui est ajouté ?",
  o:["Une Cité : la terre contient plus de Villages que de Cités.","Un Village : les Cités n'arrivent qu'après un Ravage.","Rien : une terre contient 2 Villages au plus."],
  w:"Plus de Villages que de Cités, ici 2 contre 0 : une Cité est ajoutée, et les deux Villages restent."}]},
{id:"ravager",b:2,pos:9,t:"Le Ravage : la terre et les Dahan",l:"Le moment que vous voulez éviter. Un Ravage frappe deux choses à la fois : la terre elle-même, et les Dahan qui y vivent.",
 r:["Dans chaque terre du terrain de la carte Ravage qui contient des Envahisseurs, additionnez leurs Dégâts : <b>1 par Explorateur, 2 par Village, 3 par Cité</b>.",
    "<b>La terre</b> : avec 2 Dégâts ou plus, elle reçoit 1 Désolation, une seule, quel que soit le total. Avec moins de 2, rien. Ce que fait une Désolation, et pourquoi il faut la craindre, c'est tout le chapitre suivant.",
    "<b>Les Dahan</b> : chaque tranche de 2 Dégâts détruit un Dahan. Vous ne pouvez pas répartir les Dégâts pour les épargner. Un Dégât qui reste endommage seulement un Dahan, qui se rétablit quand le Temps passe."],
 p:[["Partager les Dégâts entre la terre et les Dahan","Le total des Dégâts ne se partage pas : il s'applique en entier à la terre, et en entier aux Dahan."]],
 q:[{q:"Ravage dans une terre avec 1 Village, 1 Explorateur et 2 Dahan : 2 + 1 = 3 Dégâts. Que se passe-t-il, avant toute riposte ?",
  o:["1 Désolation est ajoutée, 1 Dahan est détruit, l'autre est endommagé.","1 Désolation est ajoutée et les Dahan sont épargnés : il ne restait que 1 Dégât pour eux.","1 Désolation est ajoutée et les deux Dahan sont endommagés : les Dégâts se répartissent."],
  w:"Les 3 Dégâts s'appliquent en entier à la terre (2 ou plus : 1 Désolation) et en entier aux Dahan (2 en détruisent un, le dernier endommage l'autre)."}]},
{id:"riposte",b:2,pos:9,t:"La riposte des Dahan",l:"Les Dahan n'attaquent jamais les premiers. Mais quand on les ravage, ils rendent les coups : ce sont vos meilleurs alliés.",
 r:["Une fois les Dégâts des Envahisseurs résolus dans une terre, chaque Dahan <b>survivant</b> de cette terre, endommagé ou non, inflige <b>2 Dégâts</b> aux Envahisseurs de la terre. Vous les répartissez comme vous voulez.",
    "Un Envahisseur est détruit quand il reçoit autant de Dégâts que sa Santé : <b>Explorateur 1, Village 2, Cité 3</b>. Détruire un Village rapporte 1 Peur, une Cité 2 Peurs : ce que vous en ferez, un chapitre à venir vous le dira.",
    "Les Dahan ripostent même si le Ravage ne leur a infligé aucun Dégât. Mais ils ne ripostent que lorsqu'il y a un Ravage."],
 ref:["Votre Présence ne riposte pas : les Envahisseurs n'attaquent pas les Esprits."],
 q:[{q:"Ravage dans une terre avec 1 Cité, 1 Explorateur et 3 Dahan : 3 + 1 = 4 Dégâts. Comment les Dahan ripostent-ils ?",
  o:["1 Dahan, 2 Dégâts : les 4 Dégâts ont d'abord détruit les 2 autres Dahan.","3 Dahan, 6 Dégâts : les deux camps frappent en même temps.","Personne : un Ravage avec une Cité ne laisse aucun survivant."],
  w:"Les Dégâts des Envahisseurs passent d'abord : 4 Dégâts détruisent 2 Dahan. Seul le survivant riposte, avec 2 Dégâts."}]},
{id:"envahisseurs-seul",b:2,pos:6,t:"À vous de jouer : une phase des Envahisseurs",l:"Rien de nouveau : trois cartes, le plateau A après quelques tours, et c'est vous qui résolvez la phase. Cinq situations, saurez-vous prendre les bonnes décisions ?",lab:"c3"},
{id:"desolation",b:3,pos:10,t:"Ajouter une Désolation",l:"Je vous l'avais promis : voici la Désolation. Elle blesse la terre, et elle vous blesse aussi.",
 r:["Chaque Désolation ajoutée à l'île est prise sur l'<b>emplacement Désolation</b> du plateau Envahisseurs. Gardez un œil dessus : c'est l'une des trois défaites.",
    "Chaque fois qu'une Désolation est ajoutée à une terre, chaque Esprit qui y a une Présence en perd <b>une</b> : elle est détruite.",
    "Une Présence détruite est posée à côté de l'île. Elle ne retourne <b>pas</b> sur vos pistes : elle est perdue pour de bon."],
 ref:["Les Désolations posées sur l'île à la mise en place n'ont rien détruit : ces effets valent une fois la partie commencée."],
 q:[{q:"Un Ravage ajoute une Désolation à la terre 7, où vous avez 2 Présences. Que deviennent-elles ?",
  o:["L'une est détruite et posée à côté de l'île ; l'autre reste.","Les deux sont détruites : une terre désolée ne garde aucune Présence.","L'une retourne couvrir la case libre la plus à gauche d'une piste."],
  w:"Une Désolation ajoutée détruit une Présence par Esprit dans cette terre. Détruite, elle sort du jeu : elle ne retourne pas sur vos pistes."}]},
{id:"cascade",b:3,pos:10,t:"La cascade",l:"Une Désolation dans une terre, c'est une blessure. La deuxième, elle, se propage.",
 r:["Si la terre <b>contenait déjà une Désolation</b>, la nouvelle fait cascade : vous devez ajouter une Désolation de plus dans <b>une terre adjacente</b>, de votre choix.",
    "Si cette terre-là contenait elle aussi une Désolation, la cascade repart de là, et ainsi de suite.",
    "Chaque Désolation ajoutée par une cascade détruit de la Présence, comme les autres."],
 p:[["Oublier la cascade","Avant un Ravage, repérez les terres qui contiennent déjà une Désolation : c'est là que la prochaine fera cascade."]],
 q:[{ile:{L:{2:{c:1,d:1},3:{d:2},4:{b:1,x:1,t:1},5:{p:1},6:{d:1},7:{d:2},8:{t:1}},hl:[4]},q:"Un Ravage ajoute une Désolation à la terre 4, qui en contient déjà une. Aucune terre adjacente n'en contient. Que se passe-t-il ensuite ?",
  o:["Vous ajoutez une Désolation de plus dans une terre adjacente, que vous choisissez.","Rien : une terre peut contenir plusieurs Désolations sans conséquence.","Vous ajoutez une Désolation de plus dans chaque terre adjacente."],
  w:"Une Désolation ajoutée à une terre qui en contenait déjà une fait cascade : une de plus, dans une seule terre adjacente de votre choix."}]},
{id:"ile-desolee",b:3,pos:10,t:"Trop de Désolation : la défaite",l:"Vous vous souvenez de la première condition de défaite, dont on a parlé au tout début de ce tutoriel ? L'emplacement Désolation du plateau Envahisseurs est un compte à rebours.",
 r:["Pour vos premières parties, utilisez l'emplacement Désolation imprimé sur le plateau Envahisseurs : <b>s'il est vide à un moment, vous perdez</b>.",
    "Bonne nouvelle : une Désolation que vous retirez de l'île retourne sur cet emplacement, et vous redonne un peu de marge.",
    "Plus tard, quand vous serez à l'aise, une <b>carte Désolation</b> couvrira l'emplacement. Quand sa dernière Désolation est prise, vous suivez la carte : soit vous perdez, soit vous la retournez sur sa face Île désolée et vous faites ce qu'elle dit."],
 ref:["Une fois la carte sur sa face Île désolée, sa consigne s'applique au début de chaque phase des Envahisseurs."],
 q:[{q:"Première partie, sans carte Désolation. L'emplacement Désolation contient 1 Désolation. Un Ravage ajoute une Désolation à une terre. Que se passe-t-il ?",
  o:["Vous perdez aussitôt : l'emplacement est vide.","Rien encore : vous ne perdez que s'il faut une autre Désolation.","Vous regarnissez l'emplacement avec la boîte."],
  w:"Avec l'emplacement imprimé, la partie est perdue dès qu'il ne reste plus aucune Désolation dessus."}]},
{id:"desolation-seule",b:3,pos:10,t:"À vous de jouer : une terre désolée",l:"Rien de nouveau : un Ravage sur le plateau A, et toutes ses conséquences. Quatre situations, saurez-vous prendre les bonnes décisions ?",lab:"c4"},
{id:"degats",b:4,pos:11,t:"Dégâts, Détruire, Retirer, Remplacer",l:"Vous savez maintenant ce que font les Envahisseurs. À votre tour d'agir sur l'île ! C'est là que vos Pouvoirs entrent en jeu.",
 r:["<b>Dégâts</b> : sauf mention contraire, ce sont toujours des Dégâts aux Envahisseurs de la terre ciblée, et vous les répartissez entre eux comme vous voulez. Vos Pouvoirs ne blessent ni la terre ni les Dahan.",
    "Un Envahisseur est détruit dès que ses Dégâts atteignent sa Santé : Explorateur 1, Village 2, Cité 3. Les Dégâts de plusieurs Pouvoirs s'additionnent dans le même tour ; ceux qui restent sur un survivant s'effacent quand le Temps passe.",
    "<b>Détruire</b> : la pièce retourne dans la réserve. Un Village détruit génère 1 Peur, une Cité 2 Peurs, que la destruction vienne de Dégâts ou d'un effet. Ce que fait la Peur, c'est le chapitre suivant.",
    "<b>Retirer</b> : la pièce retourne dans la réserve, comme si elle prenait la fuite. <b>Remplacer</b> : vous échangez la pièce contre une autre, qui garde les Dégâts déjà reçus. <strong>Attention : ni l'un ni l'autre ne génère de Peur.</strong>"],fig:"flash",
 p:[["Gagner de la Peur en Retirant ou en Remplaçant un Village","Retirer et Remplacer ne génèrent aucune Peur : seuls un Village ou une Cité détruits en rapportent."]],
 q:[{q:"Un Pouvoir Retire un Village et une Cité de la terre 2. Combien de Peur générez-vous ?",
  o:["Aucune : Retirer ne génère pas de Peur.","3 : 1 pour le Village, 2 pour la Cité.","1 : ils ne sont pas détruits, la Peur est réduite."],
  w:"Seuls un Village ou une Cité détruits génèrent de la Peur. Retirée, la pièce part sans effrayer personne."}]},
{id:"defense",b:4,pos:11,t:"La Défense",l:"Parfois, vous ne pouvez pas chasser les Envahisseurs à temps. Alors, vous protégez la terre.",
 r:["<b>Défense 2</b> veut dire : chaque fois que les Envahisseurs infligent des Dégâts dans la terre ciblée ce tour, réduisez de 2 les Dégâts faits à la terre et aux Dahan.",
    "Plusieurs Défenses dans la même terre s'additionnent, et elles durent tout le tour.",
    "La Défense ne blesse personne : les Envahisseurs restent, ils ravagent seulement moins fort."],fig:"ward",
 q:[{q:"Ravage dans une terre avec 1 Cité, 1 Explorateur et 2 Dahan : 4 Dégâts. La terre a Défense 3. Que se passe-t-il, avant la riposte ?",
  o:["1 seul Dégât passe : pas de Désolation, un Dahan est seulement blessé.","La Défense ne protège que la terre : 4 Dégâts tuent les deux Dahan.","Il reste 1 Dégât : une Désolation est ajoutée."],
  w:"La Défense réduit les Dégâts faits à la terre et aux Dahan : 4 − 3 = 1. Il en faut 2 pour une Désolation, 2 pour détruire un Dahan."}]},
{id:"deplacer",b:4,pos:11,t:"Rassembler et Repousser",l:"Les Dahan sont vos meilleurs alliés, et les Envahisseurs ne sont pas toujours au bon endroit. Ces deux verbes déplacent les pièces.",
 r:["<b>Rassembler</b> : faites venir des pièces dans la terre ciblée, depuis des terres qui lui sont adjacentes.",
    "<b>Repousser</b> : l'inverse. Faites sortir des pièces de la terre ciblée vers des terres adjacentes. Chaque pièce va où vous voulez, pas forcément au même endroit ; jamais dans l'Océan.",
    "On ne déplace jamais à plus d'une terre de distance : la portée du Pouvoir sert à choisir la cible, pas à aller plus loin."],fig:"deplacer",
 p:[["Faire agir un Pouvoir sur les terres voisines","Un Pouvoir agit sur une seule terre, sa cible. Seuls Rassembler et Repousser font passer des pièces depuis ou vers une terre voisine."]],
 q:[{ile:{L:{2:{c:1,d:1},3:{d:2},4:{b:1},5:{p:1},6:{d:1},7:{d:2,p:1},8:{t:1,x:1}},hl:[8]},q:"Vous jouez Emporté par les eaux sur la terre 8, qui contient 1 Village et 1 Explorateur. Où peuvent-ils aller ?",
  o:["Chacun dans une terre adjacente à la 8, au choix, pas forcément la même.","Tous les deux dans la même terre adjacente.","Jusqu'à 1 terre de votre Présence, comme la portée de la carte."],
  w:"Repousser envoie chaque pièce dans une terre adjacente à la cible, celle que vous voulez. La portée ne compte que pour choisir la cible."}]},
{id:"portee",b:4,pos:11,t:"Portée et Sites Sacrés",l:"Vous vous souvenez de la règle spéciale de votre Esprit, au tout début ? Je vous avais promis d'expliquer ce qu'est un Site Sacré. C'est le moment.",
 r:["La <b>portée</b> d'un Pouvoir dit jusqu'à combien de terres de l'une de vos Présences il peut viser. Portée 0 : une terre où vous avez une Présence. Vous pouvez toujours viser plus près.",
    "Un <b>Site Sacré</b> est une terre où vous avez au moins deux Présences. Certains Pouvoirs ne partent que d'un Site Sacré : l'icône est à gauche de la portée.",
    "Pour votre Esprit, la règle spéciale Domaine de la rivière change tout : une Présence dans un Marais compte comme un Site Sacré, même seule.",
    "La case <b>Cible</b> peut limiter la terre visée : un terrain, une terre côtière, ou une terre qui contient certaines pièces."],fig:"resil",
 p:[["Oublier la restriction de cible","La case Cible d'une carte peut limiter le terrain ou le contenu de la terre visée : lisez-la avant de choisir."]],
 q:[{ile:{L:{2:{c:1,d:1},3:{d:2},4:{b:1,x:1},5:{p:1},6:{d:1},7:{d:2,p:1},8:{t:1}},hl:[4,5,7]},q:"Vous jouez Résilience de la nature : portée 1 depuis un Site Sacré. Vous avez une seule Présence dans le Marais 5 et une seule dans le Désert 7. Rappel de la règle spéciale de votre Esprit, Domaine de la rivière : une Présence dans un Marais compte comme un Site Sacré. Pouvez-vous viser la terre 4 ?",
  o:["Oui : la terre 4 est à 1 terre du Marais 5.","Non : un Site Sacré demande deux Présences dans la même terre.","Oui, mais depuis le Désert 7, à 1 terre lui aussi."],
  w:"Grâce à la règle Domaine de la rivière, votre Présence dans un Marais compte comme un Site Sacré. Le Désert 7, lui, n'en est pas un : une seule Présence."}]},
{id:"principes",b:4,pos:11,t:"Une terre, un tour, une fois",l:"Trois principes valent pour tous les Pouvoirs. Ils règlent presque tous les doutes.",
 r:["<b>Faites le maximum</b> : si une partie d'un Pouvoir ne s'applique pas, sautez-la et faites le reste. Les seules limites de cible sont celles de la case Cible.",
    "<b>Une terre</b> : tous les effets d'un Pouvoir ont lieu dans la même terre, sa cible. « Détruisez jusqu'à 3 Explorateurs » veut dire 3 Explorateurs de cette terre.",
    "<b>Un tour</b> : un effet qui ne change rien sur le plateau, comme « les Envahisseurs ne construisent pas ici », ne dure que ce tour.",
    "<b>Une fois</b> : chaque Pouvoir ne sert qu'une fois par tour. Un pouvoir inné ne se déclenche qu'une fois, même avec deux fois les éléments demandés."],fig:"pull",
 q:[{q:"Vous jouez Entraîné sous la terre affamée sur un Désert, à 1 terre de votre Présence, où vous n'avez pas de Présence. Que fait la carte ?",
  o:["1 Dégât : la première ligne ne s'applique pas, vous faites le reste.","Rien : la première ligne ne s'applique pas, la carte est perdue.","1 Peur et 2 Dégâts : vous êtes à portée."],
  w:"Faites le maximum : la ligne « si votre Présence est là » est sautée, mais la terre est un Désert, donc 1 Dégât."}]},
{id:"agir-seul",b:4,pos:11,t:"À vous de jouer : sauver une terre",l:"Le Désert 7 va être ravagé ce tour, et vous avez trois cartes en main pour le sauver : saurez-vous prendre les bonnes décisions ?",lab:"c5"},
{id:"peur",b:5,pos:12,t:"Générer la Peur",l:"Depuis le début, vous gagnez de la Peur sans savoir à quoi elle sert. Voici enfin la réponse : la Peur rapproche la victoire.",
 r:["La Peur vient des Pouvoirs qui portent son symbole, et de chaque Village ou Cité détruits.",
    "Pour chaque Peur générée, avancez un marqueur Peur de la <b>Réserve de Peur</b> vers la zone <b>Peur générée</b> du plateau Envahisseurs.",
    "Quand le dernier marqueur de la Réserve avance, la première carte de la pioche Peur va, face cachée, dans la zone <b>Cartes Peur gagnées</b>. Puis tous les marqueurs retournent dans la Réserve, et la Peur en trop avance aussitôt."],lab:"tmp",
 p:[["Oublier la Peur d'un Village ou d'une Cité détruits","1 Peur par Village, 2 par Cité, à chaque destruction : le plateau Envahisseurs le rappelle."]],
 q:[{q:"Partie solo : la Réserve de Peur compte 4 marqueurs. 3 ont déjà avancé. La riposte des Dahan détruit une Cité. Que se passe-t-il ?",
  o:["Vous gagnez une carte Peur, et 1 marqueur avance aussitôt dans la Réserve remise à 4.","Vous gagnez une carte Peur, et la Peur en trop est perdue.","Le dernier marqueur avance ; la seconde Peur attend le tour suivant."],
  w:"La Cité génère 2 Peurs : la première vide la Réserve, vous gagnez une carte, les marqueurs reviennent, et la seconde Peur avance aussitôt."}]},
{id:"cartes-peur",b:5,pos:13,t:"Résoudre les cartes Peur",l:"Une carte Peur gagnée, c'est un mauvais moment pour les Envahisseurs… mais pas tout de suite.",
 r:["Les cartes Peur gagnées attendent, face cachée. Elles se résolvent au début de la phase des Envahisseurs suivante, juste après l'Île désolée, une à une, dans l'ordre où vous les avez gagnées.",
    "Chaque carte a trois effets, un par niveau de Terreur. Vous n'appliquez que celui du niveau en cours au moment de la résoudre, qui peut être plus haut qu'au moment où vous l'avez gagnée.",
    "Comme ceux des Pouvoirs, ses effets ne durent que ce tour, sauf s'ils changent quelque chose sur le plateau. Puis la carte va dans la défausse Peur."],fig:"peurC",
 p:[["Résoudre une carte Peur dès qu'elle est gagnée","Une carte Peur gagnée attend, face cachée, la phase des Envahisseurs suivante."]],
 q:[{q:"Vous gagnez une carte Peur pendant la phase des Pouvoirs Lents. Quand la résolvez-vous ?",
  o:["Au début de la phase des Envahisseurs du tour suivant.","Tout de suite, avant les autres Pouvoirs Lents.","À la phase des Envahisseurs de ce tour-ci, qui est déjà passée : elle est perdue."],
  w:"Les cartes gagnées sont face cachée et attendent la prochaine phase des Envahisseurs : celle de ce tour est passée, elles attendront donc le tour suivant."}]},
{id:"terreur",b:5,pos:12,t:"Les niveaux de Terreur et la victoire",l:"Je vous l'avais dit au tout début : plus les Envahisseurs ont peur, plus la victoire est facile. Voici comment le niveau monte.",
 r:["Des séparateurs de Terreur sont glissés dans la pioche Peur. Quand une carte gagnée découvre un séparateur, posez-le sur le niveau de Terreur en cours, imprimé sur le plateau au début.",
    "Le nouveau niveau et sa condition de victoire s'appliquent aussitôt : si elle est déjà remplie, vous gagnez sur-le-champ.",
    "Si vous gagnez la dernière carte de la pioche Peur, vous découvrez « Victoire » : c'est gagné, quel que soit l'état de l'île."],
 q:[{q:"Niveau de Terreur 1. Il ne reste sur l'île ni Village ni Cité, seulement deux Explorateurs. Une carte Peur gagnée découvre le séparateur du niveau 2. Rappel des niveaux : au niveau 1, il ne doit rester aucun Envahisseur ; au niveau 2, ni Village ni Cité ; au niveau 3, aucune Cité. Que se passe-t-il ?",
  o:["Vous gagnez aussitôt : au niveau 2, il suffit qu'il ne reste ni Village ni Cité.","Rien avant la phase des Envahisseurs, quand la carte sera résolue.","Vous devez encore chasser les deux Explorateurs."],
  w:"Le nouveau niveau s'applique dès que le séparateur est découvert, avec sa condition de victoire."}]},
{id:"peur-seule",b:5,pos:13,t:"À vous de jouer : la Peur",l:"Une partie solo, la Réserve de Peur et une carte Peur : suivez la Peur du début à la fin. Cinq situations, saurez-vous prendre les bonnes décisions ?",lab:"c6"},
{id:"inne",b:6,pos:11,t:"Éléments et pouvoir inné",l:"Vous vous souvenez des éléments, « un peu comme du mana » ? Voici à quoi ils servent vraiment : déclencher votre pouvoir inné.",
 r:["Votre pouvoir inné se déclenche gratuitement si vous avez tous les éléments d'un de ses seuils : il ne coûte ni Énergie, ni carte jouée.",
    "Appliquez tous les seuils atteints, de haut en bas : ils s'additionnent. Sauf quand un seuil dit « à la place » : il remplace les précédents.",
    "Un seuil vérifie vos éléments, il ne les consomme pas. Chaque Esprit ne compte que les siens.",
    "Vous pouvez faire comme si vous aviez moins d'éléments, pour éviter un seuil."],fig:"inne",
 p:[["Croire qu'une ligne d'un Pouvoir remplace la précédente","Les seuils d'un Pouvoir s'ajoutent les uns aux autres, sauf quand un seuil dit « à la place »."],["Dépenser ses éléments, ou les partager entre Esprits","Un seuil vérifie vos éléments sans les consommer, et chaque Esprit ne compte que les siens."]],
 q:[{q:"Vous avez joué des cartes qui vous donnent 🟡🟡 🔵🔵🔵. Que fait Inondation de masse ?",
  o:["2 Dégâts et Repoussez jusqu'à 3 Explorateurs / Villages, à la place du premier seuil.","Repoussez 1 Explorateur / Village, puis 2 Dégâts et Repoussez jusqu'à 3.","Rien : le premier seuil a déjà consommé vos éléments."],
  w:"Le deuxième seuil dit « à la place » : il remplace le premier au lieu de s'y ajouter."}]},
{id:"gagner-carte",b:6,pos:14,t:"Gagner une carte Pouvoir",l:"Votre Esprit grandit aussi en apprenant de nouveaux Pouvoirs. Je vous l'avais promis au chapitre 2 : voici comment.",
 r:["Quand vous gagnez une carte Pouvoir, choisissez la pioche des Pouvoirs Mineurs ou celle des Pouvoirs Majeurs. Piochez 4 cartes, gardez-en une en main, défaussez les autres dans la défausse de cette pioche.",
    "Après un Pouvoir Majeur, vous devez oublier une de vos cartes Pouvoir : elle quitte la partie. Une carte unique oubliée se range sous votre plateau d'Esprit.",
    "Pour vos premières parties, prenez la carte de progression de votre Esprit : au lieu de piocher 4 cartes, vous prenez la suivante de sa liste."],
 q:[{q:"Première partie, avec la carte de progression. Vous gagnez une carte Pouvoir, et la suivante de la liste est un Pouvoir Majeur. Que faites-vous ?",
  o:["Vous la prenez en main, puis vous oubliez une de vos cartes Pouvoir.","Vous la prenez en main, et c'est tout : la progression remplace toute la règle.","Vous piochez 4 Pouvoirs Majeurs et vous en gardez un."],
  w:"La progression remplace seulement « piocher 4, en garder 1 ». Un Pouvoir Majeur gagné fait toujours oublier une carte."}]},
{id:"recuperer",b:6,pos:14,t:"Récupérer ses cartes",l:"Vos cartes jouées s'empilent dans votre défausse. Pour les rejouer, il faut les récupérer.",
 r:["La Croissance <b>Récupérer vos cartes</b> rend en main toutes les cartes de votre défausse.",
    "Sur votre piste Cartes jouées, la case <b>Récupérer 1 carte</b>, une fois découverte, vous laisse reprendre une carte à chaque phase des Esprits, dès le tour où vous la découvrez."],
 p:[["Ne reprendre qu'une carte avec la Croissance « Récupérer »","La Croissance « Récupérer vos cartes » rend toute la défausse."]],
 q:[{q:"Pendant votre Croissance, vous prenez la Présence qui couvrait la case « Récupérer 1 carte ». Quand pouvez-vous vous en servir ?",
  o:["Dès cette phase des Esprits, puis à chaque phase des Esprits.","À partir du tour suivant.","Une seule fois dans la partie."],
  w:"La case sert à chaque phase des Esprits tant qu'elle est découverte, y compris le tour où vous la découvrez."}]},
{id:"temps",b:6,pos:15,t:"Le Temps passe",l:"Dernière phase du tour, et dernière étape avant l'épreuve finale. On fait un petit nettoyage.",
 r:["Les cartes jouées ce tour vont dans votre défausse.",
    "Les Dégâts qui restent sur les pièces s'effacent : redressez les pièces blessées. Les éléments disparaissent.",
    "Les effets d'un seul tour prennent fin : une Défense, « les Envahisseurs ne construisent pas ici »…"]},
{id:"epreuve",b:6,pos:5,t:"Dernière épreuve : un tour, sans aide",l:"Dix situations, tirées de tout le tutoriel : saurez-vous prendre les bonnes décisions ? L'aide-mémoire est permis. Allez jusqu'au bout : chaque ligne du bilan vous renvoie à l'étape à revoir.",lab:"ep"}],
tmp:{t:"Un exemple montré : la Peur",h:"Partie solo. Suivez seulement les marqueurs Peur ; vous avancez quand vous êtes prêt.",
 fini:"Vos cartes Peur gagnées attendent, face cachée : l'étape suivante dit quand les résoudre.",
 pas:[["Au départ","En solo, la Réserve de Peur compte 4 marqueurs. Ici, 2 ont déjà avancé dans la zone Peur générée."],
  ["1 Peur","Un Village est détruit : 1 Peur. Un marqueur avance de la Réserve vers Peur générée."],
  ["Encore 1 Peur","Un Pouvoir génère 1 Peur. Le dernier marqueur avance : la Réserve est vide."],
  ["Une carte Peur gagnée","Réserve vide : piochez la première carte Peur et posez-la, face cachée, dans Cartes Peur gagnées. Les 4 marqueurs retournent dans la Réserve."],
  ["Plus tard","3 marqueurs ont avancé. Une Cité est détruite : 2 Peurs. La première vide la Réserve."],
  ["La Peur en trop","Une deuxième carte Peur est gagnée, les 4 marqueurs reviennent, et la seconde Peur avance aussitôt."]]},
tm:{t:"Un tour, moment par moment",h:"Partie solo, plateau A, Jaillissement de la rivière étincelante. L'appli joue ; vous avancez quand vous êtes prêt.",n:"Moment {n} sur {t}",prec:"← Retour",suiv:"Suite →",
 fini:"Voilà un tour entier, et le début du suivant. Si tout n'est pas encore clair, c'est normal : les étapes qui viennent reprennent ses parties une à une.",
 pas:[["Mise en place","Le dos de votre plateau d'Esprit le dit : 1 Présence dans le Marais de plus grand numéro de son plateau d'île, ici la terre 5. Puis les Envahisseurs font leur action de départ : une carte Désert est retournée, et un Explorateur arrive dans chaque Désert voisin d'un Village, d'une Cité ou de l'Océan. La terre 4 touche la Cité de la terre 2, la terre 7 touche le Village de la terre 8. La carte va sur l'emplacement Construction."],
  ["Phase des Esprits · Croissance","La Rivière choisit une option de Croissance et la fait en entier. Ici, l'option 2 : deux Présences, chacune à 1 terre au plus de votre Présence. L'une quitte la piste Énergie pour la terre 7, l'autre quitte la piste Cartes jouées pour la terre 4. Chaque piste montre maintenant un 2."],
  ["Phase des Esprits · Gagner de l'Énergie", "Vous gagnez le chiffre découvert le plus élevé de la piste Énergie : 2."],
  ["Phase des Esprits · Jouer des cartes", "La piste Cartes jouées montre 2 : vous jouez deux cartes et vous les payez maintenant. Crues subites coûte 2. Don de la rivière coûte 0, et elle se paie maintenant. Les éléments présents sur les cartes ainsi jouées, 🟡🟡 🔵🔵 🔴, vous serviront plus tard dans votre tour, un peu comme du mana."],
  ["Pouvoirs Rapides", "Crues subites est une carte Rapide : elle se résout avant les Envahisseurs. Choisissez une cible à portée. Ici, on choisit la terre 4, car elle est à une terre au plus de votre Présence. Le Dégât détruit l'Explorateur, qui a 1 de Santé. La terre 4 n'étant pas côtière, il n'y a pas de Dégât en plus."],
  ["Phase des Envahisseurs", "Les Envahisseurs peuvent faire trois choses différentes : ravager ce qu'il y a autour d'eux, construire des Villages ou des Cités, ou encore explorer, ce qui les amène à se répandre sur l'île. <b>Ravage</b> : pas encore de carte sur cet emplacement, il ne se passe rien. <b>Construction</b> : la carte Désert. La terre 7 contient un Explorateur, un Village y est ajouté. La terre 4 n'a plus d'Envahisseur, rien n'y est construit. <b>Exploration</b> : une nouvelle carte, Montagne. Un Explorateur arrive dans la terre 1, côtière, et dans la terre 6, voisine du Village de la terre 8. Puis les cartes glissent vers la gauche : le Désert sera ravagé au tour suivant, et la Montagne accueillera les constructions des Envahisseurs."],
  ["Pouvoirs Lents", "Don de la rivière est un Pouvoir Lent : il se résout maintenant, une fois la phase des Envahisseurs terminée. Ici, on choisit pour cible la terre 7, puisque vous y avez une Présence : ce Pouvoir a une portée de 0, il agit sur place. La terre contient déjà 2 Dahan : vous ajoutez 1 Dahan et vous gagnez 1 Énergie. Votre pouvoir inné, Inondation de masse, est Lent lui aussi. Il fonctionne par seuils : son effet dépend du nombre d'éléments accumulés grâce aux cartes jouées. Avec 🟡🟡 🔵🔵, son premier seuil, 🟡 🔵🔵, est atteint : depuis le Marais 5, qui compte comme un Site Sacré pour cet Esprit (vous verrez plus tard ce que c'est), il Repousse le Village de la terre 7 vers la terre 8."],
  ["Le Temps passe", "Les deux cartes jouées vont dans votre défausse. Tous les Dégâts résiduels sont effacés. Vous gardez votre 1 Énergie."],
  ["Tour suivant · Ravage","La carte Désert est maintenant sur l'emplacement Ravage. Dans la terre 7, l'Explorateur resté seul inflige 1 Dégât. Il en faut 2 pour ajouter une Désolation à la terre, et 2 pour détruire un Dahan : la terre tient, un Dahan est seulement endommagé. Puis les 3 Dahan ripostent, 2 Dégâts chacun : l'Explorateur est détruit. La terre 4 n'a pas d'Envahisseur : pas de Ravage là-bas."]]},
mj:{terre:"Terre",jouer:"Jouer",util:"Utiliser",utilisee:"Utilisée",nonJ:"Non jouée",annuler:"Annuler",reussi:"Réussi",aRefaire:"À refaire",
 c5:{t:"À vous de jouer : sauver une terre",ph:["Jouer des cartes","Pouvoirs Rapides","Envahisseurs : Ravage"],
  sit:"La carte Ravage montre le Désert : la terre 7 va être ravagée ce tour. Vous avez une Présence dans le Marais 5 et une dans le Désert 7, 2 Énergies, et votre piste Cartes jouées montre 2. <b>Votre but : aucune Désolation dans la terre 7, et plus aucun Envahisseur à la fin du Ravage.</b>",
  sante:"Rappel du livret : un Explorateur inflige 1 Dégât, un Village 2. Santé : Explorateur 1, Village 2, Dahan 2. Votre règle spéciale, Domaine de la rivière : une Présence dans un Marais compte comme un Site Sacré.",
  cj:"Cartes jouées : {n} sur 2",defE:"Terre 7 : Défense {n}",
  qJ:"Jouez vos cartes, puis passez aux Pouvoirs Rapides.",qR:"Utilisez vos Pouvoirs Rapides, puis passez à la phase des Envahisseurs.",qCible:"{c} : choisissez une cible à portée.",
  qRip:"Riposte des Dahan : il reste {n} Dégât(s) à répartir. Cliquez une pièce pour lui donner 1 Dégât.",
  bRap:"Passer aux Pouvoirs Rapides",bInv:"Passer à la phase des Envahisseurs",bT:"1 Dégât au Village (reçus : {n})",bX:"1 Dégât à l'Explorateur (reçus : {n})",
  lim:"Votre piste Cartes jouées montre 2 : vous ne jouez pas plus de cartes ce tour.",
  pasE:"{c} coûte {k} en Énergie, et il vous en reste {e}. Chaque carte se paie au moment où elle est jouée.",joue:"{c} est jouée, et payée aussitôt.",
  lentTot:"{c} est un Pouvoir Lent : il se résout après la phase des Envahisseurs, trop tard pour ce Ravage.",
  horsS:"La terre {n} est hors de portée de Résilience de la nature : portée 1 depuis un Site Sacré. Votre seul Site Sacré est le Marais 5 (Domaine de la rivière) ; le Désert 7, avec une seule Présence, n'en est pas un.",
  horsP:"La terre {n} est hors de portée de {c} : portée 1 depuis une terre où vous avez une Présence.",
  resil:"Résilience de la nature donne Défense 6 à la terre {n} pour tout le tour.",flashX:"Crues subites inflige 1 Dégât dans la terre {n} : l'Explorateur est détruit.",flashT:"Crues subites inflige 1 Dégât au Village de la terre {n} : il lui en faut 2, il tient.",flash0:"Crues subites n'a rien à toucher dans la terre {n}.",
  ravD:"Ravage dans la terre 7 : les Envahisseurs infligent {d} Dégâts{v}, soit {r} à la terre et autant aux Dahan.",ravDef:", moins la Défense {n}",
  ravB:"2 Dégâts ou plus : une Désolation est ajoutée, et elle détruit votre Présence de la terre 7.",ravDa:"Un Dahan est détruit.",ravDa2:"Les deux Dahan sont détruits.",ravDd:"Un Dahan est endommagé.",rav0:"Ni Désolation, ni Dahan touché.",
  rip:"Les Dahan survivants ripostent : {n} Dégâts, à répartir entre les Envahisseurs.",rip0:"Plus aucun Dahan pour riposter.",
  ripR:"Riposte : {q} est détruit.",ripR2:"Riposte : {q} sont détruits.",ripRien:"La riposte ne détruit rien.",vil:"le Village",exp:"l'Explorateur",et:" et ",peur:"Le Village détruit génère 1 Peur.",
  koB:"Une Désolation est arrivée dans la terre 7. Seule la Défense 6 de Résilience de la nature, posée avant le Ravage, ramenait les Dégâts à 0.",
  koI:"Il reste un Envahisseur dans la terre 7. Un Envahisseur est détruit dès que ses Dégâts atteignent sa Santé : au-delà, les Dégâts sont perdus.",
  ok:"La terre 7 est sauvée : la Défense 6 a annulé les Dégâts, et les deux Dahan, intacts, ont riposté.",bravo:"Une terre sauvée sans faute : chaque règle appliquée.",
  b:{por:["Portée et Site Sacré","portee"],en:["Énergie : chaque carte payée en la jouant","energie"],vit:["Rapide avant les Envahisseurs, Lent après","rapide-lent"],def:["La Défense réduit les Dégâts faits à la terre et aux Dahan","defense"],deg:["Répartir les Dégâts : juste ce qu'il faut à chaque pièce","degats"]}}},
cs:{ps:{t:"À vous de jouer : votre premier tour",h:"Le tour 2 de la même partie.",bravo:"Un tour sans faute : chaque règle appliquée.",
 b:{cr:["Croissance : tout ce que montre l'option","croissance"],en:["Énergie : le chiffre découvert le plus élevé","energie"],pay:["Cartes : payées quand elles sont jouées","energie"],el:["Éléments : à vous dès que la carte est jouée","carte"],vit:["Rapide avant les Envahisseurs, Lent après","rapide-lent"]},
 pas:[{k:"cr",q:"Croissance. Vous choisissez l'option 2 et vous posez une première Présence, prise sur la piste Énergie. Et la seconde ?",o:["Vous devez la poser aussi : vous faites tout ce que l'option montre.","Elle est facultative : une Présence suffit.","Vous pouvez l'échanger contre l'Énergie de l'option 1."],w:"Une option, et tout ce qu'elle montre. La seconde Présence vient de la piste de votre choix."},
  {k:"en",q:"Vous avez pris les deux Présences sur la piste Énergie : elle montre maintenant 1, 2, 2, 3. Il vous restait 1 Énergie. Combien d'Énergie avez-vous après le gain d'Énergie ?",o:["4 : vous gagnez 3, le chiffre le plus élevé, plus 1 de l'Énergie qu'il vous restait.","9 : vous gagnez 1 + 2 + 2 + 3.","3 : l'Énergie gardée du tour précédent est perdue."],w:"Vous gagnez le chiffre découvert le plus élevé, 3, en plus de l'Énergie gardée."},
  {k:"pay",q:"La piste Cartes jouées montre 2. Vous jouez Bénédiction de vigueur (0) et Emporté par les eaux (1, Lente). Quand payez-vous Emporté par les eaux ?",o:["Maintenant, en phase des Esprits, comme toute carte jouée.","En phase des Pouvoirs Lents, quand elle se résout.","Jamais, si vous renoncez finalement à son effet."],w:"Chaque carte se paie au moment où elle est jouée, quelle que soit sa vitesse."},
  {k:"el",q:"Les deux cartes sont jouées. Quand recevez-vous l'Eau et la Terre de Emporté par les eaux, une carte Lente ?",o:["Aussitôt : les éléments viennent avec la carte jouée.","En phase des Pouvoirs Lents, quand elle se résout.","Au tour suivant : les éléments d'une carte Lente arrivent en retard."],w:"Les éléments sont à vous dès que la carte est jouée, et jusqu'à ce que le Temps passe."},
  {k:"vit",q:"Phase des Pouvoirs Rapides : Bénédiction de vigueur, sur vous-même, vous donne 1 Énergie. Les Envahisseurs vont construire dans une terre à portée de Emporté par les eaux. Emporté par les eaux peut-elle les Repousser avant la Construction ?",o:["Non : Emporté par les eaux est Lente, elle se résout après la phase des Envahisseurs.","Oui : vous choisissez quand chacun de vos Pouvoirs se résout.","Oui, en payant 1 Énergie de plus."],w:"Les Pouvoirs Lents se résolvent après les Envahisseurs. Emporté par les eaux agira sur ce que la Construction aura laissé."}]},
c3:{t:"À vous de jouer : une phase des Envahisseurs",h:"Ravage dans les Montagnes, Construction dans les Jungles, puis Exploration. Dégâts : Explorateur 1, Village 2, Cité 3. Santé : Explorateur 1, Village 2, Cité 3, Dahan 2.",bravo:"Une phase sans faute : chaque règle appliquée.",
 b:{rav:["Ravage : les mêmes Dégâts à la terre et aux Dahan","ravager"],rip:["Les Dahan survivants ripostent, 2 Dégâts chacun","riposte"],con:["Construction : Village ou Cité, seulement là où il y a des Envahisseurs","construire"],exp:["Exploration : une source dans la terre ou à côté","explorer"],gli:["Les cartes glissent vers la gauche","trois-cartes"]},
 pas:[{k:"rav",q:"Ravage dans les Montagnes. Terre 6 : 1 Village, 1 Explorateur, 2 Dahan, donc 3 Dégâts. Que se passe-t-il d'abord ?",o:["1 Désolation est ajoutée, 1 Dahan est détruit, l'autre est endommagé.","1 Désolation est ajoutée ; les Dahan sont épargnés, les Dégâts sont allés à la terre.","1 Dahan est détruit ; pas de Désolation, les Dégâts sont allés aux Dahan."],w:"Les 3 Dégâts s'appliquent en entier à la terre (1 Désolation) et en entier aux Dahan (un détruit, un endommagé)."},
  {k:"rip",q:"Un Dahan survit dans la terre 6, endommagé. Que fait-il ?",o:["Il inflige 2 Dégâts : de quoi détruire le Village, pour 1 Peur.","Rien : un Dahan endommagé ne riposte pas.","Il inflige 1 Dégât : il est endommagé."],w:"Chaque Dahan survivant, endommagé ou non, inflige 2 Dégâts. Un Village a 2 de Santé ; le détruire rapporte 1 Peur."},
  {k:"con",q:"Construction dans les Jungles. La terre 3 contient 1 Explorateur ; la terre 8 contient 2 Villages et 1 Explorateur. Qu'est-ce qui est ajouté ?",o:["Un Village dans la terre 3, une Cité dans la terre 8.","Un Village dans chacune.","Rien dans la terre 3 : un Explorateur seul ne construit pas."],w:"N'importe quel Envahisseur suffit pour construire. Plus de Villages que de Cités, comme dans la terre 8 : une Cité. Sinon : un Village."},
  {k:"exp",q:"Exploration : la carte retournée est le Marais. La terre 5 ne contient que votre Présence. Un Explorateur y arrive-t-il ?",o:["Oui : elle touche la terre 8, qui contient des Villages et une Cité.","Non : votre Présence tient les Explorateurs à distance.","Non : la terre 5 n'est pas côtière."],w:"Une terre est explorée si elle contient un Village ou une Cité, ou si elle en touche un, ou l'Océan. Votre Présence n'arrête rien."},
  {k:"gli",q:"La phase se termine et les cartes glissent. Où les Envahisseurs ravageront-ils au tour suivant ?",o:["Dans les Jungles : la carte Construction glisse en Ravage.","Dans les Montagnes encore.","Dans les Marais : la carte qui vient d'être retournée."],w:"La Construction glisse en Ravage, l'Exploration en Construction : les Jungles sont ravagées au tour suivant, les Marais reçoivent la Construction."}]},
c4:{t:"À vous de jouer : une terre désolée",h:"Ravage dans les Déserts. Premières parties : pas de carte Désolation, l'emplacement imprimé.",bravo:"Rien d'oublié : chaque conséquence de cette Désolation.",
 b:{aj:["Une Désolation ajoutée détruit 1 Présence par Esprit, et fait cascade si la terre en contenait déjà une","desolation"],cas:["Une deuxième Désolation fait cascade vers une terre adjacente","cascade"],ch:["Choisir où va la cascade","cascade"],pr:["Une Présence détruite sort du jeu","desolation"],df:["Emplacement Désolation vide : la défaite","ile-desolee"]},
 pas:[{k:"aj",q:"Ravage dans la terre 4 : 1 Village et 1 Explorateur, 3 Dégâts. La terre contient déjà 1 Désolation et 1 de vos Présences. Que se passe-t-il dans la terre 4 ?",o:["Une Désolation est ajoutée et votre Présence y est détruite. Et comme la terre contenait déjà une Désolation, une autre est ajoutée dans une terre adjacente.","Une Désolation est ajoutée ; votre Présence ne risque rien, les Envahisseurs n'attaquent pas les Esprits.","Pas de Désolation : la terre en contient déjà une."],w:"2 Dégâts ou plus : une Désolation est ajoutée, et elle détruit une Présence de chaque Esprit dans la terre. La terre en contenait déjà une : la nouvelle fait cascade vers une terre adjacente, que vous choisissez."},
    {k:"ch",q:"Les terres adjacentes : 1 (vide), 2 (1 Désolation, une Cité), 3 (2 Dahan), 5 (2 de vos Présences). Lequel de ces choix vous coûte le moins ?",o:["La terre 1 : aucune Présence perdue, pas de nouvelle cascade.","La terre 2 : elle contient déjà une Désolation, une de plus ne change rien.","La terre 5 : deux Présences ensemble tiennent bon."],w:"Dans la terre 2, la Désolation ferait cascade à nouveau ; dans la terre 5, elle détruirait une de vos Présences. La terre 1 ne perd rien."},
  {k:"pr",q:"La Présence détruite dans la terre 4 : où va-t-elle ?",o:["À côté de l'île : elle est hors du jeu.","Sur une piste, sur la case libre la plus à gauche.","Dans la terre 5, avec vos autres Présences."],w:"Une Présence détruite est posée à côté de l'île. Elle ne retourne pas sur vos pistes."},
  {k:"df",q:"Avant ce Ravage, l'emplacement Désolation du plateau contenait 2 Désolations. Vous venez d'en prendre deux. Et maintenant ?",o:["Vous perdez : l'emplacement est vide.","Vous prenez les suivantes dans la boîte.","Vous perdez à la fin du tour, si aucune Désolation n'est revenue."],w:"Avec l'emplacement imprimé, la partie est perdue dès qu'il ne reste plus aucune Désolation dessus."}]},
c5:{t:"À vous de jouer : sauver une terre",h:"La carte Ravage montre le Désert : la terre 7 va être ravagée ce tour. Dégâts et Santé : Explorateur 1, Village 2, Cité 3, Dahan 2.",bravo:"Une terre sauvée sans faute : chaque règle appliquée.",
 b:{por:["Portée et Site Sacré","portee"],def:["La Défense réduit les Dégâts faits à la terre et aux Dahan","defense"],deg:["Un Village détruit génère 1 Peur, d'où que viennent les Dégâts","degats"],pou:["Repousser : chaque pièce vers une terre adjacente, au choix","deplacer"],ret:["Retirer ne génère pas de Peur","degats"]},
 pas:[{k:"por",q:"Résilience de la nature est Rapide : portée 1 depuis un Site Sacré. Vous avez une seule Présence dans le Marais 5 et une seule dans le Désert 7. Rappel de la règle spéciale de votre Esprit, Domaine de la rivière : une Présence dans un Marais compte comme un Site Sacré. Pouvez-vous viser la terre 7 ?",o:["Oui : votre Présence du Marais 5 compte comme un Site Sacré, et la terre 7 est à 1 terre.","Non : il vous faudrait deux Présences dans la même terre.","Oui, mais seulement parce que vous avez une Présence dans la terre 7."],w:"Domaine de la rivière : votre Présence dans un Marais compte comme un Site Sacré. Depuis le Marais 5, la terre 7 est à portée 1."},
  {k:"def",q:"La terre 7 a Défense 6. Au Ravage, le Village et l'Explorateur infligent 3 Dégâts. Que se passe-t-il ?",o:["Les Dégâts tombent à 0 : ni Désolation ni Dahan blessé ; puis les 2 Dahan ripostent.","La Défense ne protège que la terre : un Dahan est détruit.","Défense 6 empêche le Ravage : les Dahan ne ripostent pas."],w:"La Défense réduit les Dégâts faits à la terre et aux Dahan. Le Ravage a bien lieu : les Dahan ripostent, même sans avoir reçu de Dégât."},
  {k:"deg",q:"Les 2 Dahan ripostent avec 4 Dégâts : vous en mettez 2 sur le Village et 2 sur l'Explorateur. Résultat ?",o:["Les deux sont détruits, et le Village génère 1 Peur.","Les deux sont détruits, sans Peur : ce sont les Dahan qui frappent, pas un Esprit.","Le Village est seulement blessé : il lui faut 3 Dégâts."],w:"Un Village détruit génère 1 Peur, que les Dégâts viennent d'un Pouvoir ou des Dahan."},
  {k:"pou",q:"Phase des Pouvoirs Lents. La terre 8 contient 1 Village et 1 Explorateur. Vous jouez Emporté par les eaux sur elle : Repoussez jusqu'à 3 Explorateurs / Villages. Où vont-ils ?",o:["Chacun dans une terre adjacente à la 8, au choix, pas forcément la même.","Tous les deux dans la même terre adjacente.","N'importe où à 1 terre de votre Présence."],w:"Repousser envoie chaque pièce dans une terre adjacente à la cible, celle que vous voulez."},
  {k:"ret",q:"Un autre Esprit Retire la Cité de la terre 2. Combien de Peur ?",o:["Aucune : Retirer ne génère pas de Peur.","2 : une Cité de moins sur l'île.","1 : elle n'est pas détruite, la Peur est réduite."],w:"Seuls un Village ou une Cité détruits génèrent de la Peur. Retirée, la Cité part sans effrayer personne."}]},
c6:{t:"À vous de jouer : la Peur",h:"Partie solo : la Réserve de Peur compte 4 marqueurs. Peur : 1 par Village détruit, 2 par Cité détruite.",bravo:"Toute la Peur suivie sans faute.",
 b:{gen:["Chaque Peur fait avancer un marqueur","peur"],car:["Réserve vide : une carte Peur gagnée, les marqueurs reviennent","peur"],qua:["Une carte gagnée attend la phase des Envahisseurs suivante","cartes-peur"],niv:["On applique l'effet du niveau de Terreur en cours","cartes-peur"],vic:["Un nouveau niveau s'applique aussitôt, avec sa victoire","terreur"]},
 pas:[{k:"gen",q:"Un Pouvoir détruit une Cité. Combien de marqueurs reste-t-il dans la Réserve ?",o:["1 : la Cité génère 2 Peurs, deux marqueurs avancent.","2 : un marqueur par pièce détruite.","3 : la Peur ne bouge qu'à la phase des Envahisseurs."],w:"Chaque Peur générée fait avancer un marqueur, tout de suite. Une Cité détruite, c'est 2 Peurs."},
  {k:"car",q:"La riposte des Dahan détruit ensuite un Village. Que se passe-t-il ?",o:["Le dernier marqueur avance : vous gagnez une carte Peur, et les 4 marqueurs reviennent dans la Réserve.","Le dernier marqueur avance ; la carte Peur arrive à la fin du tour.","Rien de plus : la Réserve est vide, la Peur suivante est perdue."],w:"Quand la Réserve se vide, la première carte de la pioche Peur va dans les Cartes Peur gagnées, et les marqueurs retournent dans la Réserve."},
  {k:"qua",q:"Vous avez gagné cette carte pendant la phase des Envahisseurs, au Ravage. Quand la résolvez-vous ?",o:["Au début de la phase des Envahisseurs du tour suivant.","Tout de suite, avant la Construction.","À la phase Temps de ce tour."],w:"Les cartes Peur se résolvent au début de la phase des Envahisseurs, avant le Ravage : celle de ce tour est déjà passée."},
  {k:"niv",q:"Au moment de la résoudre, c'est Démoralisés, et le niveau de Terreur est passé à 2 entre-temps. Quel effet appliquez-vous ?",o:["Défense 2 dans toutes les terres.","Défense 1 dans toutes les terres : le niveau du moment où elle a été gagnée.","Défense 1, puis Défense 2 : les effets s'ajoutent."],w:"Seul l'effet du niveau de Terreur en cours s'applique, au moment de résoudre la carte."},
  {k:"vic",q:"Plus tard, une carte Peur gagnée découvre le séparateur du niveau 3. Il reste deux Villages et un Explorateur, aucune Cité. Que se passe-t-il ?",o:["Vous gagnez aussitôt : au niveau 3, il suffit qu'il ne reste aucune Cité.","Vous gagnerez quand la carte sera résolue.","Il faut encore détruire les deux Villages."],w:"Le nouveau niveau et sa condition de victoire s'appliquent dès que le séparateur est découvert."}]},
ep:{t:"Dernière épreuve : un tour, sans aide",h:"",bravo:"Sans faute ! Vous êtes prêt à jouer.",revoir:"Épreuve terminée, et le parcours aussi : vous pouvez jouer. Chaque ligne marquée ✗ ouvre l'étape à revoir ; vous pouvez refaire l'épreuve quand vous le voulez.",
 b:{cr:["Croissance : tout ce que montre l'option","croissance"],en:["Énergie : le chiffre découvert le plus élevé","energie"],rl:["Rapide avant les Envahisseurs","rapide-lent"],ex:["Un Explorateur n'est pas une source d'Exploration","explorer"],rv:["Ravage et Défense","defense"],ca:["La cascade : une seule terre adjacente","cascade"],pe:["Une carte Peur attend la phase des Envahisseurs suivante","cartes-peur"],in:["Un seuil « à la place » remplace les précédents","inne"],ga:["Après un Pouvoir Majeur, on oublie une carte","gagner-carte"],re:["La Croissance Récupérer rend toute la défausse","recuperer"]},
 pas:[{k:"cr",q:"Croissance : vous choisissez l'option 1, « Récupérer vos cartes · Gagner une carte Pouvoir · Gagner 1 Énergie ». Vous n'avez besoin que de vos cartes. Que faites-vous ?",o:["Les trois : une option se fait en entier.","Seulement Récupérer : le reste est facultatif.","Récupérer, puis une autre option pour l'Énergie."],w:"La Rivière choisit une seule option, et fait tout ce qu'elle montre."},
  {k:"en",q:"Début de tour. Il vous reste 2 Énergies du tour précédent, et votre Croissance vient de vous en donner 1 de plus. Combien d'Énergies avez-vous après le gain d'Énergie ?",o:["6 Énergies : les 3 que vous aviez, plus 3 pour le chiffre le plus élevé de la piste.","11 Énergies : vous gagnez la somme de tous les chiffres découverts de la piste.","4 Énergies : l'Énergie du tour précédent est perdue."],w:"Le gain d'Énergie donne seulement le chiffre découvert le plus élevé, 3. Il s'ajoute à l'Énergie que vous aviez déjà, qui se garde d'un tour à l'autre."},
  {k:"rl",q:"La terre 7 va être ravagée ce tour. Pour la protéger, laquelle de ces cartes peut agir avant le Ravage ?",o:["Résilience de la nature : elle est Rapide.","Emporté par les eaux : elle est Lente.","N'importe laquelle, si vous la payez assez tôt."],w:"Les Pouvoirs Rapides se résolvent avant la phase des Envahisseurs, les Lents après."},
  {k:"ex",q:"Exploration dans les Montagnes. Une Montagne intérieure ne contient qu'un Explorateur ; aucune terre voisine ne contient de Village ni de Cité. Un Explorateur y arrive-t-il ?",o:["Non : un Explorateur n'est pas une source d'Exploration.","Oui : la terre contient déjà un Envahisseur.","Oui, et il remplace le premier par un Village."],w:"Une terre est explorée si elle contient ou touche un Village ou une Cité, ou si elle touche l'Océan. Un Explorateur ne compte pas."},
  {k:"rv",q:"Ravage dans une terre avec 1 Cité, 1 Explorateur et 2 Dahan, sous Défense 2. Que se passe-t-il, avant la riposte ?",o:["2 Dégâts passent : 1 Désolation, et 1 Dahan détruit.","La Défense protège les Dahan, pas la terre : 1 Désolation, aucun Dahan touché.","4 Dégâts : 1 Désolation et les 2 Dahan détruits."],w:"4 − 2 = 2 Dégâts, en entier sur la terre et en entier sur les Dahan."},
  {k:"ca",q:"Ce Ravage ajoute une Désolation dans une terre qui en contenait déjà une. Que faites-vous ?",o:["Vous ajoutez une Désolation dans une seule terre adjacente, de votre choix.","Une Désolation dans chaque terre adjacente.","Rien de plus."],w:"La cascade va dans une seule terre adjacente, celle que vous choisissez."},
  {k:"pe",q:"La riposte des Dahan vous fait gagner une carte Peur. Quand la résolvez-vous ?",o:["Au début de la phase des Envahisseurs du tour suivant.","Tout de suite, pendant ce Ravage.","À la phase des Pouvoirs Lents de ce tour."],w:"Une carte Peur gagnée attend la prochaine phase des Envahisseurs."},
  {k:"in",q:"Pouvoirs Lents : vous avez 🟡🟡🟡 🔵🔵🔵🔵 ⚫. Que fait Inondation de masse ?",o:["Seulement 2 Dégâts à chaque Envahisseur : le troisième seuil remplace les autres.","Les trois seuils, l'un après l'autre.","Les deux premiers seuils, le troisième étant trop cher."],w:"Le troisième seuil dit « à la place » : il remplace les deux premiers."},
  {k:"ga",q:"Vous gagnez une carte Pouvoir Majeur. Que se passe-t-il ensuite ?",o:["Vous oubliez une de vos cartes Pouvoir.","Rien : vous l'ajoutez à votre main.","Vous défaussez votre main."],w:"Après un Pouvoir Majeur, vous devez oublier une de vos cartes Pouvoir."},
  {k:"re",q:"Votre main est presque vide et votre défausse contient 4 cartes. Vous choisissez la Croissance « Récupérer vos cartes ». Combien en reprenez-vous ?",o:["Les 4 : toute la défausse revient en main.","Une seule, celle de votre choix.","Autant que votre piste Cartes jouées le permet."],w:"La Croissance « Récupérer vos cartes » rend toute votre défausse."}]}
},
aide:`<h1>Aide-mémoire</h1>
<h2>Le tour</h2>
<ol class="phases"><li><b>Phase des Esprits.</b> Croissance (le nombre d'options indiqué par votre plateau, chacune en entier) · Gagner de l'Énergie · Jouer des cartes et les payer.</li>
<li><b>Pouvoirs Rapides.</b> Cartes et pouvoirs innés ; les cibles se choisissent maintenant.</li>
<li><b>Phase des Envahisseurs.</b> Île désolée · Peur · Ravage · Construction · Exploration · les cartes Envahisseurs glissent vers la gauche.</li>
<li><b>Pouvoirs Lents.</b> Cartes et pouvoirs innés ; les cibles se choisissent maintenant.</li>
<li><b>Le Temps passe.</b> Les cartes jouées vont dans votre défausse ; éléments et Dégâts sont effacés.</li></ol>
<h2>À ne pas oublier</h2>
<ul class="quand"><li><b>Quand vous jouez une carte :</b> payez-la maintenant, prenez ses éléments maintenant, ne choisissez pas encore de cible.</li>
<li><b>Quand la phase des Pouvoirs Rapides se termine :</b> un Pouvoir Rapide non utilisé est perdu pour le tour.</li>
<li><b>Quand le Temps passe :</b> votre Énergie non dépensée reste à vous.</li>
<li><b>Quand une terre est ravagée :</b> les mêmes Dégâts frappent la terre (2 ou plus : 1 Désolation) et les Dahan (2 en détruisent un) ; puis chaque Dahan survivant inflige 2 Dégâts.</li>
<li><b>Quand une Désolation est ajoutée à une terre :</b> une Présence de chaque Esprit y est détruite ; si la terre contenait déjà une Désolation, une de plus va dans une terre adjacente.</li>
<li><b>Quand un Village ou une Cité est détruit :</b> 1 Peur pour un Village, 2 pour une Cité. Retirer ou Remplacer : aucune Peur.</li>
<li><b>Quand la Réserve de Peur se vide :</b> une carte Peur gagnée, face cachée ; les marqueurs reviennent, la Peur en trop avance aussitôt.</li>
<li><b>Quand une carte découvre un séparateur de Terreur :</b> le nouveau niveau et sa victoire s'appliquent aussitôt.</li>
<li><b>Au début de la phase des Envahisseurs :</b> résolvez les cartes Peur gagnées, dans l'ordre, au niveau de Terreur en cours.</li>
<li><b>Après un Pouvoir Majeur gagné :</b> oubliez une de vos cartes Pouvoir.</li></ul>
<h2>Agir sur l'île</h2>
<p><b>Dégâts</b> : aux Envahisseurs de la terre ciblée, répartis comme vous voulez ; ils s'additionnent dans le tour. <b>Détruire</b> : Peur pour un Village ou une Cité. <b>Retirer</b>, <b>Remplacer</b> : pas de Peur ; une pièce remplacée garde ses Dégâts.</p>
<p><b>Défense N</b> : les Dégâts des Envahisseurs à la terre et aux Dahan baissent de N, tout le tour. <b>Rassembler</b> : des terres adjacentes vers la cible. <b>Repousser</b> : de la cible vers des terres adjacentes, chaque pièce où vous voulez.</p>
<p><b>Portée</b> : depuis l'une de vos Présences. <b>Site Sacré</b> : une terre avec au moins deux de vos Présences (pour la Rivière, toute Présence dans un Marais). Une terre, un tour, une fois ; faites le maximum.</p>
<p><b>Pouvoir inné</b> : les seuils atteints s'additionnent, sauf « à la place ». <b>Gagner une carte</b> : piochez 4, gardez-en 1 (première partie : la suivante de la progression).</p>
<h2>Les pièces</h2>
<p><b>Explorateur</b> : 1 de Santé, 1 Dégât. <b>Village</b> : 2 de Santé, 2 Dégâts. <b>Cité</b> : 3 de Santé, 3 Dégâts. <b>Dahan</b> : 2 de Santé, 2 Dégâts en riposte.</p>
<p><b>Exploration</b> : les terres qui contiennent un Village ou une Cité, ou adjacentes à un Village, à une Cité ou à l'Océan. <b>Construction</b> : les terres qui contiennent des Envahisseurs ; une Cité s'il y a plus de Villages que de Cités, sinon un Village.</p>
`
};
/*rap*/
/* questions du rappel « Avant de continuer » : générées par outils/site/rappels.py depuis outils/site/rappels/spirit-island.txt, ne pas modifier ici */
PARC.rap={
"croissance": {
"de": "ile",
"q": "Deux terres de deux plateaux différents se touchent seulement par un coin. Sont-elles adjacentes ?",
"o": [
"Oui : un coin suffit, même d'un plateau à l'autre",
"Non : il faut un bord commun",
"Seulement si elles sont sur le même plateau"
],
"a": 0,
"w": "Deux terres sont adjacentes dès qu'elles se touchent, même par un coin, même d'un plateau à l'autre."
},
"energie": {
"de": "esprit",
"q": "Au début de la partie, où se trouvent vos jetons Présence qui ne sont pas sur l'île ?",
"o": [
"Sur vos deux pistes, un par case, sauf la case la plus à gauche de chacune",
"Dans la réserve, à côté de votre plateau d'Esprit",
"Sur la piste Énergie seulement"
],
"a": 0,
"w": "Le reste de votre Présence couvre les deux pistes, sauf la case la plus à gauche de chacune."
},
"carte": {
"de": "ile",
"q": "Un Pouvoir vous propose de pousser une pièce vers l'Océan. Est-ce possible ?",
"o": [
"Non : l'Océan n'est pas une terre, on n'y pose rien",
"Oui, si la terre de départ est côtière",
"Oui, mais la pièce est alors retirée du jeu"
],
"a": 0,
"w": "L'Océan n'est pas une terre : rien n'y va jamais."
},
"rapide-lent": {
"de": "croissance",
"q": "Vous ajoutez une Présence à portée 1. Depuis où compte-t-on cette portée ?",
"o": [
"Depuis une terre où vous avez déjà une Présence",
"Depuis le Marais de départ de votre Esprit",
"Depuis la piste d'où vous prenez le jeton"
],
"a": 0,
"w": "La portée se compte depuis une terre où vous avez déjà une Présence."
},
"trois-cartes": {
"de": "energie",
"q": "À la fin du tour, il vous reste 2 Énergies que vous n'avez pas dépensées. Que deviennent-elles ?",
"o": [
"Vous les gardez pour le tour suivant",
"Elles sont perdues quand le Temps passe",
"Elles retournent sur votre piste Énergie"
],
"a": 0,
"w": "L'Énergie non dépensée se garde d'un tour à l'autre."
},
"explorer": {
"de": "rapide-lent",
"q": "Vous renoncez à l'effet d'une carte que vous avez jouée et payée. Que gardez-vous ?",
"o": [
"Ses éléments, mais pas l'Énergie payée",
"L'Énergie payée, qui vous est rendue",
"Rien : la carte n'est pas jouée"
],
"a": 0,
"w": "Vous pouvez toujours renoncer à l'effet d'un Pouvoir : vous gardez ses éléments, l'Énergie n'est pas rendue."
},
"construire": {
"de": "rapide-lent",
"q": "Vous n'avez pas utilisé un Pouvoir Rapide pendant la phase des Pouvoirs Rapides. Pouvez-vous l'utiliser en phase des Pouvoirs Lents ?",
"o": [
"Non : il est perdu pour ce tour",
"Oui : il attend la phase suivante",
"Oui, en payant 1 Énergie de plus"
],
"a": 0,
"w": "Un Pouvoir Rapide s'utilise pendant la phase des Pouvoirs Rapides, ou pas du tout."
},
"ravager": {
"de": "trois-cartes",
"q": "Dans quel ordre les Envahisseurs agissent-ils pendant leur phase ?",
"o": [
"Ravage, puis Construction, puis Exploration",
"Exploration, puis Construction, puis Ravage",
"Dans l'ordre que les joueurs choisissent"
],
"a": 0,
"w": "La phase des Envahisseurs résout Ravage, Construction, Exploration, puis les cartes glissent vers la gauche."
},
"riposte": {
"de": "explorer",
"q": "Exploration : une terre contient une Cité et touche aussi l'Océan. Combien d'Explorateurs y arrivent ?",
"o": [
"Un seul",
"Deux : un par raison",
"Trois : la Cité compte pour 2"
],
"a": 0,
"w": "Jamais plus de 1 Explorateur par terre, même si plusieurs raisons s'additionnent."
},
"desolation": {
"de": "construire",
"q": "Construction dans une terre qui contient un Explorateur. Qu'advient-il de l'Explorateur ?",
"o": [
"Il reste : le Village vient de la réserve, en plus",
"Il est remplacé par le Village",
"Il part explorer une terre voisine"
],
"a": 0,
"w": "La nouvelle pièce vient de la réserve : rien n'est remplacé."
},
"cascade": {
"de": "riposte",
"q": "Les Envahisseurs ravagent une terre où vous avez 2 Présences, sans aucun Dahan. Que font vos Présences ?",
"o": [
"Rien : la Présence ne riposte pas",
"Elles infligent 2 Dégâts chacune",
"Elles infligent 1 Dégât chacune"
],
"a": 0,
"w": "Votre Présence ne riposte pas : les Envahisseurs n'attaquent pas les Esprits."
},
"ile-desolee": {
"de": "ravager",
"q": "Ravage dans une terre avec un seul Explorateur et un Dahan. Que se passe-t-il, avant la riposte ?",
"o": [
"1 Dégât : pas de Désolation, le Dahan est seulement blessé",
"1 Désolation, et le Dahan est détruit",
"Rien : un Explorateur seul ne ravage pas"
],
"a": 0,
"w": "Il faut 2 Dégâts pour une Désolation et 2 pour détruire un Dahan ; 1 Dégât blesse seulement le Dahan."
},
"degats": {
"de": "desolation",
"q": "Les Désolations posées sur l'île à la mise en place détruisent-elles de la Présence ?",
"o": [
"Non : ces effets ne valent qu'une fois la partie commencée",
"Oui, une Présence par Esprit dans la terre",
"Oui, et elles font cascade"
],
"a": 0,
"w": "Les Désolations de la mise en place n'ont rien détruit : les effets valent une fois la partie commencée."
},
"defense": {
"de": "ile-desolee",
"q": "Un Pouvoir vous fait Retirer une Désolation de l'île. Où va-t-elle ?",
"o": [
"Sur l'emplacement Désolation du plateau Envahisseurs",
"Dans la boîte",
"Dans une terre adjacente"
],
"a": 0,
"w": "Une Désolation retirée de l'île retourne sur l'emplacement Désolation."
},
"deplacer": {
"de": "ile-desolee",
"q": "Partie avec une carte Désolation. Sa dernière Désolation est prise. Que faites-vous ?",
"o": [
"Vous suivez la carte : soit vous perdez, soit vous la retournez sur sa face Île désolée",
"Vous perdez toujours",
"Vous regarnissez la carte avec la boîte"
],
"a": 0,
"w": "Quand la carte Désolation est vide, on suit ce qu'elle dit : la défaite, ou la retourner sur sa face Île désolée."
},
"portee": {
"de": "degats",
"q": "Deux Pouvoirs infligent chacun 1 Dégât au même Village, dans le même tour. Que devient-il ?",
"o": [
"Il est détruit : les Dégâts s'additionnent dans le tour",
"Il reste blessé : chaque Pouvoir compte à part",
"Il est détruit au tour suivant"
],
"a": 0,
"w": "Les Dégâts de plusieurs Pouvoirs s'additionnent dans le même tour ; un Village a 2 de Santé."
},
"principes": {
"de": "defense",
"q": "Une terre reçoit Défense 2, puis Défense 3 d'un autre Pouvoir. Quelle Défense a-t-elle ?",
"o": [
"Défense 5 : elles s'additionnent",
"Défense 3 : la plus forte seulement",
"Défense 2 : la première posée"
],
"a": 0,
"w": "Plusieurs Défenses dans la même terre s'additionnent."
},
"peur": {
"de": "deplacer",
"q": "Un Pouvoir vous fait Rassembler 2 Dahan dans la terre ciblée. D'où peuvent-ils venir ?",
"o": [
"Des terres adjacentes à la cible",
"De n'importe quelle terre à portée de votre Présence",
"De la réserve"
],
"a": 0,
"w": "Rassembler fait venir des pièces dans la terre ciblée depuis des terres qui lui sont adjacentes."
},
"cartes-peur": {
"de": "principes",
"q": "Un Pouvoir dit : « Les Envahisseurs ne construisent pas dans la terre ciblée. » Jusqu'à quand ?",
"o": [
"Ce tour seulement",
"Jusqu'à la fin de la partie",
"Jusqu'à la prochaine Construction dans cette terre, quel que soit le tour"
],
"a": 0,
"w": "Un effet qui ne change rien sur le plateau ne dure que ce tour."
},
"terreur": {
"de": "portee",
"q": "Vous avez 2 Présences dans le Désert 7. Est-ce un Site Sacré ?",
"o": [
"Oui : un Site Sacré est une terre avec au moins deux de vos Présences",
"Non : seuls les Marais peuvent être des Sites Sacrés",
"Non : il en faut trois"
],
"a": 0,
"w": "Un Site Sacré est une terre où vous avez au moins deux Présences ; pour la Rivière, une seule suffit dans un Marais."
},
"inne": {
"de": "cartes-peur",
"q": "Vous avez gagné deux cartes Peur ce tour. Dans quel ordre les résolvez-vous ?",
"o": [
"Dans l'ordre où vous les avez gagnées",
"Dans l'ordre que vous préférez",
"La plus récente d'abord"
],
"a": 0,
"w": "Les cartes Peur gagnées se résolvent une à une, dans l'ordre où elles ont été gagnées."
},
"gagner-carte": {
"de": "terreur",
"q": "Vous gagnez la dernière carte de la pioche Peur. Que se passe-t-il ?",
"o": [
"Vous gagnez la partie, quel que soit l'état de l'île",
"Vous remélangez la défausse Peur",
"Le niveau de Terreur repasse à 1"
],
"a": 0,
"w": "La dernière carte Peur gagnée découvre « Victoire » : c'est gagné."
},
"recuperer": {
"de": "terreur",
"q": "Une carte Peur gagnée découvre un séparateur de Terreur. Où le posez-vous ?",
"o": [
"Sur le niveau de Terreur en cours",
"Sous la pioche Peur",
"Dans la défausse Peur"
],
"a": 0,
"w": "Le séparateur découvert se pose sur le niveau de Terreur en cours : le nouveau niveau s'applique aussitôt."
},
"temps": {
"de": "inne",
"q": "Vos éléments atteignent un seuil de votre pouvoir inné que vous préférez éviter. Que pouvez-vous faire ?",
"o": [
"Faire comme si vous aviez moins d'éléments",
"Rien : un seuil atteint s'applique toujours",
"Défausser une carte pour perdre ses éléments"
],
"a": 0,
"w": "Vous pouvez toujours faire comme si vous aviez moins d'éléments, pour éviter un seuil."
}
};
/*/rap*/
