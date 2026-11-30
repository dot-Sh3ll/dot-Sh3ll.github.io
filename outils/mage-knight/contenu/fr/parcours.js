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
