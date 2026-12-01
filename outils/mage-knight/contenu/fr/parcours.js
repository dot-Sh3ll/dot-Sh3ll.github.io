/* ---------- parcours (lot 3, 30/11/2026) : chapitres, titres, position dans le tour, pièges, points de règle ajoutés et questions neuves.
   Les points de règle, questions et mini-jeux d'origine restent dans chapitres.js et ateliers.js ; STEPS (page.html) les redistribue par leur rang.
   e[id] = {t: titre, pos: position dans le tour, p: [[erreur tentante, réfutation]], r: [points de règle ajoutés]} ; q = questions neuves. ---------- */
const PARC={
chap:["Le cadre","Votre premier tour","Votre premier combat","Encaisser et récupérer","Le rythme de la partie","Des ennemis plus durs","Le monde","Les Cités et la fin de partie"],
hors:["Hors parcours · Mise en place et modes","Hors parcours · Extensions","Hors parcours · Glossaire"],
ui:{eye:"Chapitre {n} sur {N} · {c} · étape {k} sur {m}",pos:"Dans la partie",piege:"Piège",ref:"Pour référence",
 prog:(n,N)=>n+" chapitre"+(n>1?"s":"")+" terminé"+(n>1?"s":"")+" sur "+N,
 mini:"Mini-jeu",minis:"Mini-jeux",reussi:n=>"réussi"+(n>1?"s":""),plateau:"Ce cas se joue sur le plateau ci-dessous : consigne à gauche, cartes en bas.",
 verifier:"Vérifier",exact:"Exact.",non:"Pas tout à fait.",prec:"Étape précédente",suiv:"Étape suivante",libre:"Lancer une partie libre",fin:"Fin du parcours : place à l'entraînement."},
e:{
"but":{t:"Le but du jeu",pos:"Avant la partie"},
"devant-vous":{t:"Ce que vous avez devant vous",pos:"Avant votre premier tour"},
"jouer-cartes":{t:"Jouer ses cartes",pos:"Votre tour, à tout moment"},
"mana-source":{t:"Le mana de la Source",pos:"Votre tour, à tout moment",p:[
 ["Deux effets améliorés ce tour-ci : vous prenez deux dés de la Source.","Non. Un seul dé de la Source par tour ; l'autre mana doit venir d'un Cristal, d'un jeton ou d'un effet."]]},
"se-deplacer":{t:"Se déplacer et explorer",pos:"Votre tour : le Mouvement"},
"interagir":{t:"Interagir : recruter au Village",pos:"Votre tour : l'action"},
"le-tour":{t:"Le tour, du début à la fin",pos:"Votre tour : Mouvement, action, fin du tour",p:[
 ["Il vous reste 2 points de Mouvement après avoir recruté : autant avancer d'une case.","Non. Tout le Mouvement se fait avant l'action ; après elle, plus aucun déplacement."],
 ["Vous avez 7 cartes en main pour une Limite de 5 : il faudrait en défausser 2.","Non. La Limite de cartes en main ne force jamais à défausser : avec autant de cartes ou plus, vous ne piochez simplement pas."],
 ["Votre main est parfaite : vous passez votre tour sans rien jouer pour la garder.","Impossible. Chaque tour, vous devez jouer ou défausser au moins une carte."]]},
"ennemis-errants":{t:"Les ennemis errants : les défier, les provoquer",pos:"Votre tour : du Mouvement à l'action",r:[
 "Défier un ennemi errant : depuis une case voisine de la sienne, vous l'attaquez. C'est votre action du tour.",
 "Le provoquer : passer directement d'une case voisine de lui à une autre case voisine de lui le provoque. Il attaque et votre Mouvement s'arrête."],p:[
 ["Des Orques Maraudeurs bordent votre chemin : tant que vous n'entrez pas sur leur case, rien ne se passe.","Faux. Passer d'une case voisine d'eux à une autre case voisine d'eux les provoque. Explorer depuis une case voisine, en revanche, ne les provoque pas."]]},
"attaquer":{t:"Attaquer : phases 1 et 4",pos:"Combat : phase 1, Distance et Siège, et phase 4, Attaque",p:[
 ["Armure 5 : 3 points en phase 1, puis 3 en phase 4, cela fait 6.","Non. Il faut atteindre l'Armure en une seule attaque : rien ne se reporte d'une phase à l'autre, ni d'un tour à l'autre."],
 ["Il manque 1 point à votre Attaque à Distance : une carte inclinée fera l'appoint.","Non. Une carte inclinée donne toujours un point physique, jamais d'Attaque à Distance ni de Siège. Elle ne comptera qu'en phase 4."]]},
"parer":{t:"Parer : tout ou rien",pos:"Combat : phase 2, Parade",p:[
 ["Parade 3 contre Attaque 4 : vous ne prendriez plus que 1 Dégât.","Non. La Parade est tout ou rien : il faut égaler ou dépasser l'Attaque, sinon elle ne réduit rien et vous subissez les 4 Dégâts."]]},
"encaisser":{t:"Encaisser : des Dégâts aux Blessures",pos:"Combat : phase 3, Dégâts",p:[
 ["5 Dégâts contre une Armure de 2 : il en resterait 3.","Non. L'Armure ne se soustrait pas : chaque tranche d'Armure, même incomplète, donne une carte Blessure. 5 Dégâts contre Armure 2 font 3 Blessures."]]},
"apres-combat":{t:"Après le combat",pos:"Votre tour : après les quatre phases",p:[
 ["Les Orques sont vaincus : votre Héros prend leur case.","Non. Vaincre un ennemi errant ne vous fait pas entrer sur sa case : vous restez où vous êtes."]]},
"se-reposer":{t:"Se reposer",pos:"Votre tour : le Repos, à la place du Mouvement et de l'action",p:[
 ["Se reposer soigne : les Blessures défaussées ont disparu.","Non. Elles vont dans votre défausse et reviendront au prochain mélange. Seuls le Soin et la Clairière Magique retirent une Blessure pour de bon."]]},
"se-soigner":{t:"Se soigner",pos:"Votre tour, à tout moment sauf en combat",r:[
 "Commencer son tour sur une Clairière Magique donne aussi un jeton de mana or, noir la Nuit."]},
"unites-activer":{t:"Vos Unités : les activer",pos:"Votre tour, à tout moment",p:[
 ["Vos Villageois sont Épuisés : ils ne peuvent plus rien pour vous dans ce combat.","Si. Une Unité Épuisée peut encore encaisser des Dégâts. C'est une Unité Blessée qui ne peut ni agir ni encaisser."]]},
"unite-encaisse":{t:"Une Unité encaisse",pos:"Combat : phase 3, Dégâts"},
"unite-resistante":{t:"Une Unité Résistante",pos:"Combat : phase 3, Dégâts"},
"jetons-cristaux":{t:"Jetons et Cristaux",pos:"Votre tour, à tout moment"},
"niveaux":{t:"Monter de Niveau",pos:"Votre tour : la fin du tour",p:[
 ["La carte gagnée va dans votre défausse, comme dans d'autres jeux de construction de deck.","Non. Toute nouvelle carte gagnée va sur le dessus de votre Deck, pas dans votre défausse ni dans votre main."]]},
"fin-du-tour":{t:"La fin du tour, en entier",pos:"Votre tour : la fin du tour",p:[
 ["Fin du tour : vous défaussez, vous piochez, au suivant.","Il y a huit étapes, dans l'ordre, et rien sur la table ne les rappelle. Le dé à relancer, la Mine ou la Clairière, les récompenses de combat et le Niveau passent avant la pioche."]]},
"fin-de-manche":{t:"La fin de la Manche",pos:"Au début de votre tour, Deck vide",p:[
 ["Votre Deck est vide : vous mélangez votre défausse pour continuer à piocher.","Non. On ne remélange jamais sa défausse en cours de Manche : il faut attendre la Manche suivante."],
 ["Vous jouez votre tour, puis vous annoncez la fin de la Manche.","Non. L'annonce remplace tout votre tour, fin de tour comprise : ni Mine, ni Clairière Magique ce tour-là."]]},
"nouvelle-manche":{t:"Une nouvelle Manche",pos:"Entre deux Manches"},
"nuit":{t:"Ce que la Nuit change",pos:"Toute une Manche de Nuit",p:[
 ["La Nuit, le mana noir remplace n'importe quelle couleur, comme l'or le Jour.","Non. Le noir n'est pas un joker : il sert surtout à l'effet amélioré des Sorts. Et l'or est inutilisable la Nuit, d'où qu'il vienne."]]},
"vif-brutal":{t:"Vif et Brutal",pos:"Combat : phase 2, Parade, et phase 3, Dégâts",p:[
 ["Vif et Brutal doublent tous les deux l'Attaque : c'est la même chose.","Non. Vif la double seulement pour la Parade, Brutal seulement pour les Dégâts."]]},
"toxique":{t:"Toxique, Paralysant, Invocation",pos:"Combat : phase 2, Parade, et phase 3, Dégâts"},
"feu-glace":{t:"Feu et Glace : parer",pos:"Combat : phase 2, Parade"},
"resistances":{t:"Résistances : attaquer",pos:"Combat : phases 1 et 4",p:[
 ["« Attaque 4 » sur une carte rouge : c'est une Attaque de Feu.","Non. La couleur d'une carte ne fait pas l'élément : « Attaque 4 » sur une carte rouge reste physique."]]},
"groupe-attaquer":{t:"Plusieurs ennemis : attaquer",pos:"Combat : phases 1 et 4",p:[
 ["Vous ciblez deux ennemis d'un coup pour gagner du temps.","Regardez d'abord leurs capacités : une seule Résistance réduit toutes vos Attaques de ce type, et un seul Fortifié interdit les Attaques à Distance en première phase. Séparer vos attaques évite ces pénalités."]]},
"groupe-parer":{t:"Plusieurs ennemis : parer, encaisser",pos:"Combat : phase 2, Parade, et phase 3, Dégâts",p:[
 ["Deux ennemis d'Attaque 3 et 4 : une Parade de 7 les arrête tous les deux.","Non. On pare un ennemi à la fois, jamais de Parade groupée : il faut ici une Parade de 3 et une autre de 4."],
 ["Deux attaques non parées : vous additionnez les Dégâts, puis vous comptez les Blessures.","Non. Chaque attaque se convertit en Blessures séparément. Avec une Armure de 4, des attaques de 3 et de 5 font 1 + 2 = 3 Blessures, pas 8 ÷ 4 = 2."]]},
"assaut":{t:"Donner l'assaut à une Forteresse",pos:"Votre tour : du Mouvement à l'action",p:[
 ["Le jeton de la garnison ne porte pas la capacité Fortifié : votre Attaque à Distance passe.","Non. Les défenseurs d'un site fortifié sont toujours Fortifiés : en première phase, seul le Siège les touche. S'ils portent en plus la capacité Fortifié, ils sont intouchables dans cette phase."],
 ["La Forteresse est à vous : vous y recrutez dans la foulée.","Pas ce tour-ci. Votre action du tour était le combat : revenez interagir à un tour suivant."],
 ["Assaut raté : c'est une Retraite forcée, donc une Blessure.","Non. Vous revenez sur la case d'où vous êtes entré, sans Blessure. La Réputation perdue en entrant, elle, reste perdue."]]},
"tour-de-mage":{t:"La Tour de Mage",pos:"Votre tour : l'action"},
"lancer-sort":{t:"Lancer un Sort",pos:"Votre tour, à tout moment",p:[
 ["L'effet de base d'un Sort est gratuit, comme celui d'une carte Action.","Non. Même l'effet de base d'un Sort coûte un mana de sa couleur. L'effet amélioré demande en plus un mana noir."]]},
"village-monastere":{t:"Village et Monastère",pos:"Votre tour : l'action, et hors de votre tour"},
"site-aventures":{t:"Entrer dans un site d'aventures",pos:"Votre tour : l'action"},
"antre-donjon":{t:"Antre et Donjon",pos:"Votre tour : l'action",p:[
 ["Antre ou Donjon : un monstre marron dans les deux cas, donc les mêmes règles.","Non. Dans un Donjon, vos Unités restent dehors et les règles de Nuit s'appliquent ; après un échec, son jeton est défaussé. Dans un Antre, l'ennemi invaincu reste sur place, face visible."]]},
"ruines-artefacts":{t:"Ruines et Artefacts",pos:"Votre tour : l'action, puis la fin du tour"},
"cite-assaut":{t:"Assiéger une Cité",pos:"Votre tour : du Mouvement à l'action"},
"cite-conquise":{t:"Dans une Cité conquise",pos:"Votre tour : l'action, puis la fin du tour"},
"score":{t:"Fin de partie et score",pos:"Fin de partie"},
"preparer":{t:"Préparer une partie",pos:"Mise en place"},
"fantome":{t:"Jouer en solo : le joueur Fantôme",pos:"En solo et en coopération"},
"legion-ennemis":{p:[
 ["Dans un groupe, tout se partage : l'Insaisissable d'un ennemi vaut pour ses voisins.","Non. Seules les Résistances et la Fortification s'étendent au groupe. Insaisissable, Défense ou Immunité aux Arcanes restent propres à chaque ennemi."]]}
},
q:{
"passer":{q:"Vous avez 5 bonnes cartes et rien d'utile à faire ce tour-ci. Pouvez-vous passer en gardant toute votre main ?",o:["Oui, on n'est jamais obligé de jouer","Non : il faut jouer ou défausser au moins une carte","Oui, mais seulement en vous Reposant"],a:1,why:"Chaque tour, vous devez jouer ou défausser au moins une carte. Même un Repos demande d'en défausser une."},
"reste":{q:"Vous venez de recruter au Village : trois cartes de Mouvement jouées, puis Promesse en effet amélioré avec un dé de la Source. Il vous reste Rage en main. Que faites-vous en fin de tour ?",o:["Je défausse les quatre cartes jouées, je garde Rage et je pioche jusqu'à ma Limite ; le dé est relancé","Je défausse toute ma main et je pioche 5 cartes","Rien : le tour s'arrête avec l'action"],a:0,why:"Les cartes jouées partent en défausse, les autres restent en main, puis vous piochez jusqu'à votre Limite de cartes en main. Le dé pris à la Source est relancé."},
"parade-seuil":{q:"Vous jouez Parade 4 contre une Attaque de 4.",o:["L'attaque est parée","Il manque 1 point : il faut dépasser l'Attaque","Vous subissez la moitié des Dégâts"],a:0,why:"Il suffit d'égaler l'Attaque ennemie. Avec Parade 3, rien n'aurait été réduit."},
"tranches":{q:"Votre Héros, Armure 2, encaisse 5 Dégâts. Combien de cartes Blessure recevez-vous ?",o:["2","3","5"],a:1,why:"Une Blessure par tranche d'Armure, arrondi au supérieur : 2 + 2 + 1, soit 3 Blessures."},
"soin":{q:"Vous jouez une carte qui donne Soin 2, puis vous attaquez des Orques sans avoir utilisé ces points. Que deviennent-ils ?",o:["Ils servent pendant le combat","Ils sont perdus dès que le combat commence","Ils restent disponibles jusqu'à la fin du tour"],a:1,why:"Les points de Soin non utilisés sont perdus dès qu'un combat commence, et aucun Soin ne se joue pendant un combat."},
"epuisee":{q:"Vos Villageois sont Épuisés, mais pas Blessés. Un ennemi vous inflige des Dégâts.",o:["Ils peuvent encore encaisser","Ils ne peuvent plus rien faire jusqu'à la Manche suivante","Ils encaissent, mais sont détruits"],a:0,why:"Une Unité Épuisée peut encore encaisser des Dégâts. Blessée, elle ne pourrait ni agir ni encaisser."},
"carte-gagnee":{q:"Niveau 2 : vous choisissez une Action Avancée dans l'Offre. Où la placez-vous ?",o:["Dans ma défausse","Sur le dessus de mon Deck","Dans ma main"],a:1,why:"Toute nouvelle carte gagnée va sur le dessus de votre Deck."},
"fin-ordre":{q:"Vous finissez votre tour sur une Mine, après un combat qui vous fait changer de Niveau. Dans quel ordre ?",o:["La Mine, puis les récompenses de combat, puis le Niveau, puis la pioche","La pioche, puis le Niveau, puis la Mine","Le Niveau, puis la Mine, puis la pioche"],a:0,why:"Dans l'ordre : dés relancés, Retraite forcée éventuelle, jetons et cartes jouées rangés, Mine ou Clairière, récompenses de combat, Niveau, défausse libre, pioche."},
"noir-joker":{q:"Il fait Nuit. Un dé noir peut-il payer l'effet amélioré d'une carte Action verte ?",o:["Oui, le noir est le joker de la Nuit","Non : le noir n'est pas un joker","Oui, mais seulement avec un Cristal noir"],a:1,why:"Le noir n'est pas un joker : la Nuit, il sert surtout à l'effet amélioré des Sorts. Il n'existe d'ailleurs pas de Cristal noir."},
"couleur-element":{q:"Rage, carte rouge, donne « Attaque 4 » en effet amélioré. L'ennemi résiste au Feu. Votre Attaque est-elle réduite ?",o:["Oui, de moitié : la carte est rouge","Non : cette Attaque est physique","Oui, elle est annulée"],a:1,why:"La couleur d'une carte ne fait pas l'élément : « Attaque 4 » sur une carte rouge reste physique."},
"conquete-interaction":{q:"Vous venez de conquérir une Forteresse. Pouvez-vous y recruter ce tour-ci ?",o:["Oui, elle est à moi","Non : mon action du tour était le combat","Oui, en perdant 1 Réputation"],a:1,why:"Une seule action par tour, et c'était le combat. Vous pourrez y interagir à un tour suivant."},
"score":{q:"Fin de partie : vous avez 2 Sorts, 1 Artefact, 3 Actions Avancées et 4 Cristaux. Combien de points pour ces lignes de la carte de Score ?",o:["9","11","13"],a:1,why:"2 points par Sort ou Artefact (6), 1 par Action Avancée (3), 1 par paire de Cristaux (2)."}
}};
/* ---------- mise en ligne 2 (01/12/2026) : tour montré, combat montré, premier tour seul ---------- */
Object.assign(PARC.e,{
"tour-montre":{t:"Un tour complet, montré",pos:"Votre tour, du début à la fin"},
"premier-tour-seul":{t:"Votre premier tour, seul",pos:"Votre tour, du début à la fin"},
"combat-montre":{t:"Un combat complet, montré",pos:"Combat : les quatre phases"}});
PARC.q.ordre={q:"Dans quel ordre se joue un Tour Normal ?",o:["Le Mouvement, puis une seule action, puis la fin du tour","Une action, puis le Mouvement, puis la fin du tour","Mouvements et actions, dans l'ordre que vous voulez"],a:0,why:"Tout le Mouvement se fait avant l'action, et il n'y a qu'une action par tour."};
PARC.tm={ex:"Exemple",titre:"Un tour complet, montré",etape:"Moment {n} sur {m}",mvt:"Mouvement",inf:"Influence",source:"Source",dePris:"dé blanc pris",deRelance:"dé relancé",deLibre:"dé blanc",unite:"Unité",main:"En main",jouees:"Jouées",pioche:"4 nouvelles cartes",regle:"Règle :",prec:"Précédent",suiv:"Suivant",
 lieux:["Portail","Plaine","Village"],alt:"Une rangée de quatre cases : le Portail, deux Plaines, le Village.",
 pas:[{t:"Première Manche, de Jour. Vous êtes sur le Portail avec 5 cartes en main. Un Village est à trois cases de Plaine. Votre but ce tour-ci : y recruter des Villageois. Faites avancer l'exemple avec « Suivant »."},
 {t:"Vous jouez Marche, Endurance et Rapidité pour leur effet de base : Mouvement 2 chacune, soit 6 points.",r:"Les effets de même nature s'additionnent : jouez autant de cartes que vous voulez."},
 {t:"Vous entrez sur la première Plaine : 2 points. Il en reste 4.",r:"Entrer sur une case coûte des points de Mouvement selon son terrain. Une Plaine coûte 2."},
 {t:"Deuxième Plaine : 2 points. Il en reste 2.",r:"Vous pouvez jouer de nouvelles cartes en cours de route."},
 {t:"Le Village : 2 points. Votre Mouvement est terminé : la suite sera votre action.",r:"Tour Normal : un Mouvement facultatif, puis une seule action. Plus aucun Mouvement après l'action."},
 {t:"Votre action : interagir avec le Village. Vous jouez Promesse en effet amélioré, payé avec le dé blanc de la Source : Influence 4.",r:"L'effet amélioré coûte un mana de la couleur de la carte. Source : un seul dé par tour."},
 {t:"Les Villageois coûtent 4 Influence : vous les recrutez. Ils occupent votre seul jeton Commandement et sont Disponibles tout de suite.",r:"Recruter : l'icône du site doit figurer sur la carte de l'Unité, vous payez son coût et il vous faut un jeton Commandement libre."},
 {t:"Fin du tour. Le dé blanc est relancé. Les quatre cartes jouées partent en défausse, Rage reste en main, et vous piochez 4 cartes pour revenir à 5.",r:"À la fin du tour, les cartes jouées partent en défausse, les autres restent en main, puis vous piochez jusqu'à votre Limite de cartes en main."},
 {t:"C'est tout un tour : d'abord le Mouvement, puis une seule action, puis la fin du tour. Les étapes suivantes reprennent chaque moment en détail."}]};
PARC.cm={titre:"Un combat complet, montré",phases:["Distance et Siège","Parade","Dégâts","Attaque"],armure:"Armure",attaque:"Attaque",vaincus:"Vaincus",pares:"Attaque parée",gloire:"Gloire",rep:"Réputation",
 pas:[{t:"Des Rôdeurs, des Orques Maraudeurs, campent sur la case voisine : Armure 3, Attaque 4. Vous les défiez : c'est votre action du tour. En main : Rage, Rage, Détermination, Rapidité, Marche. La Source montre un dé rouge, un vert et un bleu.",r:"Défier un ennemi errant : depuis une case voisine de la sienne, vous l'attaquez. C'est votre action du tour."},
 {t:"Phase 1, Distance et Siège. Rapidité en effet amélioré donnerait une Attaque à Distance 3, mais il faut un mana blanc et la Source n'en montre pas. Rien à jouer : vous passez à la phase suivante.",r:"Phase 1 : seules les Attaques à Distance et de Siège comptent. Vaincre l'ennemi ici vous évite sa riposte."},
 {t:"Phase 2, Parade. Les Rôdeurs attaquent à 4. Détermination et une Rage, jouées en Parade 2 chacune, font 4 : l'attaque est parée.",r:"Il faut égaler ou dépasser l'Attaque ennemie. C'est tout ou rien : une Parade trop faible ne réduit rien."},
 {t:"Phase 3, Dégâts. L'attaque est parée : il n'y a rien à encaisser.",r:"Un ennemi ni vaincu ni paré inflige des Dégâts égaux à son Attaque."},
 {t:"Phase 4, Attaque. Vous jouez l'autre Rage en effet amélioré, payé avec le dé rouge : Attaque 4, contre une Armure de 3. Les Rôdeurs sont vaincus.",r:"Dans cette phase, toutes vos Attaques comptent. Il faut atteindre l'Armure ennemie en une seule attaque."},
 {t:"Vous marquez aussitôt 2 points de Gloire, et 1 point de Réputation pour des Orques Maraudeurs vaincus. Vous restez sur votre case. Si la Gloire vous fait changer de Niveau, ce sera à la fin du tour.",r:"La Gloire d'un ennemi vaincu se marque aussitôt. Le Niveau, lui, ne change qu'en fin de tour."},
 {t:"Un combat, ce sont toujours ces quatre phases, dans cet ordre, une seule fois chacune. Les étapes suivantes les reprennent une à une."}]};
PARC.ps={titre:"Votre premier tour, seul",
 situation:"Vous êtes sur une Plaine, au bord d'une zone inconnue. Juste derrière se trouve un Village. Ce tour-ci, recrutez-y des Villageois (4 Influence). Personne ne vous dit quoi faire : jouez vos cartes, déplacez-vous, agissez, puis terminez votre tour.",
 limites:"Ce que l'exercice simplifie : la tuile révélée est connue d'avance, votre Réputation est à 0, et la Source montre un dé blanc, un vert et un rouge.",
 lieux:["Plaine","Village"],alt:"Votre case, puis deux cases inconnues ; une fois révélées : une Plaine et le Village.",
 base:"Base",am:"Amélioré",incM:"Inclinée : +1 Mouvement",incI:"Inclinée : +1 Influence",jouee:"Jouée",
 explorer:"Révéler la tuile (2 points)",allerPlaine:"Entrer dans la Plaine",allerVillage:"Entrer dans le Village",
 recruter:"Recruter les {u} (4 Influence)",finir:"Terminer mon tour",re:"Recommencer",
 deja:"Déjà fait.",unDe:"Vous avez déjà pris un dé de la Source ce tour-ci : un seul dé par tour.",pasCouleur:"Il faut un mana {c}, et la Source n'en montre pas.",inutile:"{c} ne vous apporte rien pour ce que vous faites ce tour-ci.",joue:"{c} jouée.",
 apres:"Votre action est faite : plus aucun Mouvement ce tour-ci.",manque:"Il vous faut {n} points de Mouvement. Jouez d'abord des cartes.",revele:"Tuile révélée : une Plaine et le Village. +1 Gloire (Mission de Reconnaissance).",voisine:"Cette case n'est pas voisine de la vôtre.",avance:"Vous entrez dans la Plaine.",auVillage:"Vous êtes au Village.",
 pasVillage:"Il faut être au Village pour y recruter.",pasInf:"Les Villageois coûtent 4 Influence ; vous en avez {n}.",recrute:"Villageois recrutés : c'était votre action du tour.",uneCarte:"Chaque tour, vous devez jouer ou défausser au moins une carte.",
 finQ:"Fin du tour : que faites-vous ? Choisissez tout ce qui s'applique.",finO:["Relancer le dé pris à la Source","Défausser les cartes jouées","Garder en main les cartes non jouées","Piocher jusqu'à 5 cartes","Défausser aussi les cartes non jouées","Mélanger la défausse dans le Deck"],valider:"Valider",
 b:{mvt:"Payer chaque déplacement et l'exploration en points de Mouvement",mana:"Effet amélioré : un mana de la couleur de la carte, un seul dé par tour",inter:"Recruter au Village avec assez d'Influence",apres:"Aucun Mouvement après l'action",fin:"Fin du tour dans les règles"},
 reussi:"Réussi",aRefaire:"À refaire",bravo:"Tour joué sans faute. C'est exactement ce que vous ferez à la table.",revoir:"Regardez les lignes marquées ✗, puis recommencez : un tour sans faute termine cette étape.",voir:"Revoir l'étape"};
/* ---------- mise en ligne 3 (01/12/2026) : consolidations des chapitres 3 à 8 ---------- */
Object.assign(PARC.e,{
"combat-seul":{t:"Votre premier combat, seul",pos:"Combat : les quatre phases"},
"recuperer-seul":{t:"Encaisser et récupérer, sans aide",pos:"Combat, puis les tours suivants"},
"manche-seule":{t:"Une Manche entière, sans aide",pos:"De la fin d'un tour à la Manche suivante"},
"ennemi-seul":{t:"Lire un ennemi, seul",pos:"Combat : les quatre phases"},
"carte-seule":{t:"Sur la carte, sans aide",pos:"Votre tour : du Mouvement à l'action"},
"cite-seule":{t:"Prendre une Cité, sans aide",pos:"De l'assaut à la fin de partie"}});
PARC.cs={ui:{revoir:"Regardez les lignes marquées ✗, puis recommencez : un passage sans faute termine cette étape.",suite:"Continuer",bilan:"Voir le bilan"},
c3:{t:"Votre premier combat, seul",e:"Garde du pont",i:"Un Garde du pont (Armure 4, Attaque 4) vous barre la route. Vous le défiez. Aucune solution n'est proposée : jouez les quatre phases et sortez vainqueur, sans Blessure.",k:"Vous avez pris {n} Blessure(s). Recommencez : il existe une façon de parer exactement."},
c6:{t:"Lire un ennemi, seul",e:["Loups enragés","Golems de pierre"],i:"Deux ennemis à la fois. Lisez leurs capacités avant de jouer : rien ne vous sera soufflé. Battez-les tous les deux, sans Blessure.",k:"Vous avez pris {n} Blessure(s). Relisez les capacités de chaque ennemi, puis recommencez."},
c4:{t:"Encaisser et récupérer, sans aide",i:"Un combat qui tourne mal, puis les tours qui suivent : cinq moments, sans aide.",bravo:"Cinq décisions, aucune erreur : vous savez encaisser et récupérer.",
 b:{blessures:["Convertir les Dégâts en Blessures","encaisser"],unite:["Ce qu'une Unité Blessée peut encore faire","unites-activer"],repos:["Le Repos Standard","se-reposer"],clairiere:["La Clairière Magique","se-soigner"],soin:["Le Soin d'une Unité","se-soigner"]},
 pas:[{k:"blessures",q:"Des Brutes vous infligent 8 Dégâts non parés. Vos Villageois (Armure 3) encaissent d'abord ; votre Héros a une Armure de 2. Combien de Blessures pour votre Héros ?",o:[["3",1,"8 − 3 = 5 Dégâts restants : trois tranches d'Armure 2, la dernière incomplète."],["5",0,"L'Armure ne se soustrait pas : chaque tranche de 2 Dégâts, même incomplète, donne une Blessure. 5 restants font 3 Blessures."],["2",0,"Il reste 5 Dégâts après les Villageois : trois tranches d'Armure 2."]]},
  {k:"unite",q:"Au tour suivant, un autre ennemi vous attaque. Vos Villageois, Blessés au combat d'avant, peuvent-ils encaisser ?",o:[["Non : une Unité Blessée ne peut ni agir ni encaisser",1,"Il faudra d'abord les soigner."],["Oui : ils sont encore Disponibles",0,"Disponible ou Épuisée ne change rien : Blessée, une Unité ne peut ni agir ni encaisser."],["Oui, une fois par Manche",0,"Une Unité Blessée ne peut ni agir ni encaisser."]]},
  {k:"repos",q:"Votre main : Marche, Rage et 3 Blessures. Vous vous Reposez. Que défaussez-vous ?",o:[["Une carte autre que Blessure et les 3 Blessures",1,"C'est un Repos Standard : une carte normale et autant de Blessures que vous voulez."],["Une seule Blessure",0,"Ça, c'est le Repos Prolongé, quand votre main ne contient que des Blessures."],["Les 3 Blessures seulement",0,"Le Repos Standard demande de défausser aussi une carte autre que Blessure."]]},
  {k:"clairiere",q:"Vous finissez ce tour de Repos sur une Clairière Magique. Une Blessure est dans votre défausse.",o:[["La Clairière retire une Blessure de votre main ou de votre défausse",1,"C'est une étape de la fin du tour, pas un Soin : elle marche même un tour de Repos."],["Rien : on ne se soigne pas pendant un Repos",0,"La Clairière n'est pas un Soin : elle agit à la fin du tour, Repos ou non."],["Elle soigne aussi vos Villageois",0,"La Clairière n'aide jamais les Unités."]]},
  {k:"soin",q:"Vous jouez Soin 2. Vos Villageois (niveau 1) portent une Blessure, et vous avez une Blessure en main. Que pouvez-vous soigner ?",o:[["Les deux : 1 point pour votre main, 1 point pour les Villageois",1,"Soigner une Unité coûte autant de points que son niveau : 1 pour des Villageois."],["Seulement votre main",0,"Un point suffit pour des Villageois de niveau 1."],["Seulement les Villageois, pour 2 points",0,"Une Unité coûte autant de points que son niveau, ici 1."]]}]},
c5:{t:"Une Manche entière, sans aide",i:"De la fin d'un tour jusqu'à la Nuit qui tombe : cinq moments, dans l'ordre de la partie.",bravo:"Manche déroulée sans erreur.",
 b:{cristaux:["Les Cristaux : trois par couleur au plus","jetons-cristaux"],niveau:["Monter de Niveau","niveaux"],manche:["Deck vide et fin de la Manche","fin-de-manche"],nuit:["Ce que la Nuit change","nuit"]},
 pas:[{k:"cristaux",q:"Vous finissez votre tour sur une Mine de Cristal verte. Vous avez déjà 3 Cristaux verts.",o:[["Vous ne recevez rien",1,"Trois par couleur au plus ; le Cristal d'une Mine en trop est perdu."],["Vous recevez un jeton de mana vert",0,"C'est le cas d'un Cristal gagné en trop par un effet. Celui d'une Mine est perdu."],["Vous recevez un quatrième Cristal",0,"Trois Cristaux par couleur au plus."]]},
  {k:"niveau",q:"Ce même tour, votre Gloire a franchi la ligne du Niveau 2. Quand, et que recevez-vous ?",o:[["À la fin du tour : une Compétence et une Action Avancée, qui va sur le dessus de votre Deck",1,"Le Niveau change en fin de tour ; toute carte gagnée va sur le dessus du Deck."],["Tout de suite : une Action Avancée dans votre main",0,"Le Niveau ne change qu'à la fin du tour, et la carte va sur le dessus du Deck."],["À la Manche suivante : un jeton Commandement",0,"Le jeton Commandement, c'est aux Niveaux impairs ; et le Niveau change en fin de tour."]]},
  {k:"manche",q:"Au début de votre tour suivant, votre Deck est vide ; il vous reste 2 cartes en main.",o:[["Vous choisissez : jouer un tour, ou annoncer la fin de la Manche",1,"L'annonce n'est obligatoire que si votre main est vide aussi."],["Vous mélangez votre défausse pour piocher",0,"On ne remélange jamais sa défausse en cours de Manche."],["Vous devez annoncer la fin de la Manche",0,"Seulement si votre main est vide aussi."]]},
  {k:"manche",q:"Vous annoncez la fin de la Manche.",o:[["Vous ne jouez pas ; chaque autre joueur joue un dernier tour",1,"L'annonce remplace tout votre tour, fin de tour comprise."],["Vous jouez votre tour, puis chacun joue un dernier tour",0,"L'annonce remplace votre tour."],["La Manche s'arrête aussitôt pour tous",0,"Chaque autre joueur joue encore un dernier tour."]]},
  {k:"nuit",q:"La Nuit commence. Vous voulez entrer dans une Forêt, puis payer l'effet amélioré d'une carte verte avec le dé or de la Source.",o:[["La Forêt coûte 5, et le dé or ne sert à rien",1,"La Nuit, la Forêt coûte 5 au lieu de 3, et l'or est inutilisable."],["La Forêt coûte 3, et l'or remplace le vert",0,"La Nuit, la Forêt coûte 5, et l'or ne sert plus."],["La Forêt coûte 5, et l'or remplace le vert",0,"La Nuit, l'or est inutilisable, d'où qu'il vienne."]]}]},
c7:{t:"Sur la carte, sans aide",i:"Une Forteresse, une Tour de Mage, un Donjon, un Antre : cinq moments sur la carte.",bravo:"Cinq lieux, aucune erreur.",
 b:{assaut:["Donner l'assaut à une Forteresse","assaut"],sort:["Payer un Sort amélioré","lancer-sort"],aventure:["Donjon et Antre","antre-donjon"]},
 pas:[{k:"assaut",q:"Vous entrez dans une Forteresse non conquise. Le jeton de la garnison ne porte pas la capacité Fortifié. En phase 1, votre Attaque à Distance 4 atteint-elle son Armure de 3 ?",o:[["Non : les défenseurs d'un site fortifié sont toujours Fortifiés, seul le Siège compte",1,"Gardez cette Attaque pour la phase 4."],["Oui : 4 contre 3",0,"Les défenseurs d'un site fortifié sont toujours Fortifiés : en phase 1, seul le Siège les touche."],["Oui, mais divisée par deux",0,"Elle ne compte pas du tout en phase 1 : seul le Siège touche un ennemi Fortifié."]]},
  {k:"assaut",q:"Vous conquérez la Forteresse. Pouvez-vous y recruter ce tour-ci ?",o:[["Non : votre action du tour était le combat",1,"Revenez y interagir à un tour suivant."],["Oui, elle est à vous",0,"Une seule action par tour, et c'était le combat."],["Oui, en perdant 1 Réputation de plus",0,"Une seule action par tour, et c'était le combat."]]},
  {k:"sort",q:"Il fait Nuit. Vous voulez l'effet amélioré d'un Sort rouge. Vous avez un Cristal rouge ; la Source montre un dé noir.",o:[["C'est possible : le Cristal paie le rouge, le dé paie le noir",1,"Un seul dé de la Source, et le reste vient d'un Cristal."],["C'est impossible : il faudrait deux dés",0,"Le Cristal fournit le rouge ; le dé de la Source, le noir."],["C'est impossible la Nuit",0,"Au contraire : l'effet amélioré d'un Sort n'est possible que la Nuit, ou dans un Donjon."]]},
  {k:"aventure",q:"En plein Jour, vous entrez dans un Donjon avec vos Villageois Disponibles.",o:[["Vos Villageois restent dehors, et les règles de Nuit s'appliquent",1,"Dans un Donjon, ni Unités ni mana or."],["Vos Villageois peuvent encaisser, mais pas agir",0,"Ils restent dehors : ni capacité, ni Dégâts."],["Rien de particulier : il fait Jour",0,"Dans un Donjon, les règles de Nuit s'appliquent même en plein Jour, et vos Unités restent dehors."]]},
  {k:"aventure",q:"Un autre jour, vous échouez face au monstre d'un Antre.",o:[["Il reste sur place, face visible",1,"Le prochain Héros qui entrera affrontera le même monstre."],["Son jeton est défaussé",0,"Ça, c'est le Donjon."],["Il devient un ennemi errant",0,"Il reste dans l'Antre, face visible."]]}]},
c8:{t:"Prendre une Cité, sans aide",i:"D'un assaut sur la Cité Blanche jusqu'au score : cinq moments.",bravo:"Cité prise et partie comptée sans erreur.",
 b:{assaut:["L'assaut d'une Cité","cite-assaut"],boucliers:["Boucliers et Seigneur","cite-assaut"],cite:["Les bonus d'une Cité conquise","cite-conquise"],score:["Le score","score"]},
 pas:[{k:"assaut",q:"Vous entrez dans une Cité Blanche non conquise. Un défenseur a une Armure de 4. Quelle Attaque faut-il, et peut-il être touché à Distance en phase 1 ?",o:[["5, et pas à Distance : il est Fortifié",1,"La Cité Blanche ajoute 1 à l'Armure, et les défenseurs d'une Cité sont Fortifiés."],["4, et à Distance si vous voulez",0,"La Cité Blanche ajoute 1 Armure, et ses défenseurs sont Fortifiés."],["5, et à Distance si vous voulez",0,"Les défenseurs d'une Cité sont Fortifiés : en phase 1, seul le Siège les touche."]]},
  {k:"boucliers",q:"Vous battez 2 défenseurs sur 3.",o:[["Vous posez 2 Boucliers sur la carte Cité ; elle n'est pas conquise",1,"Il faut vaincre tous les défenseurs, et ceux que vous avez battus ne reviennent pas."],["La Cité est à vous",0,"Il faut vaincre tous ses défenseurs."],["Rien n'est gagné : les défenseurs vaincus reviendront",0,"Ils ne reviennent pas, et vos 2 Boucliers restent sur la carte Cité."]]},
  {k:"boucliers",q:"Un autre joueur bat le dernier défenseur et pose 1 Bouclier.",o:[["Vous êtes Seigneur : 2 Boucliers contre 1",1,"Le Seigneur est celui qui a le plus de Boucliers ; à égalité, celui qui a posé le premier."],["Il est Seigneur : il a conquis la Cité",0,"Seul le nombre de Boucliers compte."],["Personne n'est Seigneur",0,"Le joueur qui a le plus de Boucliers est Seigneur."]]},
  {k:"cite",q:"Vous finissez votre tour à côté de cette Cité. Votre Limite de cartes en main est de 5, et une Forteresse à vous est voisine elle aussi. Jusqu'à combien piochez-vous ?",o:[["7 : +2 pour le Seigneur, sans s'ajouter au bonus de la Forteresse",1,"On garde le meilleur des deux bonus."],["8 : +2 et +1",0,"Les deux bonus ne s'additionnent pas : on garde le meilleur."],["6",0,"Le Seigneur d'une Cité où il a posé un Bouclier a +2."]]},
  {k:"score",q:"Fin de partie : vous avez 3 Sorts, 2 Actions Avancées, 5 Cristaux et une Unité de niveau 2 Blessée. Combien de points pour ces lignes de la carte de Score ?",o:[["11",1,"3 Sorts × 2 = 6, 2 Actions Avancées = 2, 2 paires de Cristaux = 2, l'Unité Blessée compte la moitié de son niveau = 1."],["12",0,"L'Unité Blessée compte pour la moitié de son niveau : 1, pas 2."],["13",0,"5 Cristaux ne font que 2 paires, et l'Unité Blessée compte la moitié de son niveau."]]}]}};
