/* ---------- parcours (lot 3, 30/11/2026) : chapitres, titres, position dans le tour, pièges, points de règle ajoutés et questions neuves.
   Les points de règle, questions et mini-jeux d'origine restent dans chapitres.js et ateliers.js ; STEPS (page.html) les redistribue par leur rang.
   e[id] = {t: titre, pos: position dans le tour, p: [[erreur tentante, réfutation]], r: [points de règle ajoutés]} ; q = questions neuves. ---------- */
const PARC={
chap:["Le cadre","Votre premier tour","Votre premier combat","Encaisser et récupérer","Le rythme de la partie","Des ennemis plus durs","Le monde","Les Cités et la fin de partie"],
hors:["Hors parcours · Mise en place et modes","Hors parcours · Extensions","Hors parcours · Glossaire"],
ui:{facult:"facultatif",assez:"Bilan : {n} sur {t} sans erreur. L’étape est terminée. Les lignes marquées ✗ sont à revoir ; vous pouvez recommencer quand vous le voulez.",court:"Bilan : {n} sur {t} sans erreur. Regardez les lignes marquées ✗, puis recommencez : il en faut au moins {m} sur {t} pour terminer cette étape.",quiz:"Quiz",simRes:"Simulateur d'attaque contre un ennemi Résistant",br:"Bon réflexe",brs:"Bons réflexes",eye:"Chapitre {n} sur {N} · {c} · étape {k} sur {m}",pos:"Dans la partie",piege:"Piège",ref:"Pour référence",
 prog:(n,N)=>n+" chapitre"+(n>1?"s":"")+" terminé"+(n>1?"s":"")+" sur "+N,
 mini:"Mini-jeu",minis:"Mini-jeux",reussi:n=>"réussi"+(n>1?"s":""),plateau:"Ce cas se joue sur le plateau ci-dessous : consigne à gauche, cartes en bas.",
 verifier:"Vérifier",exact:"Exact.",non:"Pas tout à fait.",prec:"Étape précédente",suiv:"Étape suivante",libre:"Lancer une partie libre",fin:"Fin du parcours : place à l'entraînement."},
e:{
"but":{t:"Le but du jeu",pos:"Avant la partie"},
"devant-vous":{t:"Ce que vous avez devant vous",pos:"Avant votre premier tour"},
"jouer-cartes":{t:"Jouer ses cartes",pos:"Votre tour, à tout moment"},
"mana-source":{t:"Le mana de la Source",pos:"Votre tour, à tout moment",p:[
 ["Deux effets améliorés ce tour-ci : vous prenez deux dés de la Source.","Un seul dé de la Source par tour ; un autre mana doit venir d'un Cristal, d'un jeton ou d'un effet."]]},
"se-deplacer":{t:"Se déplacer et explorer",pos:"Votre tour : le Mouvement"},
"interagir":{t:"Interagir : recruter au Village",pos:"Votre tour : l'action"},
"le-tour":{t:"Le tour, du début à la fin",pos:"Votre tour : Mouvement, action, fin du tour",p:[
 ["Il vous reste 2 points de Mouvement après avoir recruté : autant avancer d'une case.","Tout le Mouvement se fait avant l'action ; après elle, plus aucun déplacement."],
 ["Vous avez 7 cartes en main pour une Limite de 5 : il faudrait en défausser 2.","La Limite de cartes en main ne force jamais à défausser : avec autant de cartes ou plus, vous ne piochez simplement pas."],
 ["Votre main est parfaite : vous passez votre tour sans rien jouer pour la garder.","Chaque tour, vous devez jouer ou défausser au moins une carte."]]},
"ennemis-errants":{t:"Les ennemis errants : les défier, les provoquer",pos:"Votre tour : du Mouvement à l'action",r:[
 "Défier un ennemi errant : depuis une case voisine de la sienne, vous l'attaquez. C'est votre action du tour.",
 "Le provoquer : passer directement d'une case voisine de lui à une autre case voisine de lui le provoque. Il attaque et votre Mouvement s'arrête."],p:[
 ["Des Orques Maraudeurs bordent votre chemin : tant que vous n'entrez pas sur leur case, rien ne se passe.","Passer d'une case voisine d'un ennemi errant à une autre case voisine de lui le provoque. Explorer depuis une case voisine, en revanche, ne le provoque pas."]]},
"attaquer":{t:"Attaquer : phases 1 et 4",pos:"Combat : phase 1, Distance et Siège, et phase 4, Attaque",p:[
 ["Il manque 1 point à votre Attaque à Distance : une carte inclinée fera l'appoint.","Une carte inclinée donne toujours un point physique, jamais d'Attaque à Distance ni de Siège. Elle ne compte qu'en phase 4."]]},
"parer":{t:"Parer : tout ou rien",pos:"Combat : phase 2, Parade",p:[
 ["Parade 3 contre Attaque 4 : vous ne prendriez plus que 1 Dégât.","La Parade est tout ou rien : il faut égaler ou dépasser l'Attaque. Parade 3 contre Attaque 4 ne réduit rien : vous subissez les 4 Dégâts."]]},
"encaisser":{t:"Encaisser : des Dégâts aux Blessures",pos:"Combat : phase 3, Dégâts",p:[
 ["5 Dégâts contre une Armure de 2 : il en resterait 3.","Chaque tranche d'Armure, même incomplète, donne une carte Blessure : 5 Dégâts contre Armure 2 font 3 Blessures."]]},
"apres-combat":{t:"Après le combat",pos:"Votre tour : après les quatre phases",p:[]},
"se-reposer":{t:"Se reposer",pos:"Votre tour : le Repos, à la place du Mouvement et de l'action",p:[
 ["Se reposer soigne : les Blessures défaussées ont disparu.","Les Blessures défaussées pendant un Repos vont dans votre défausse et reviendront au prochain mélange. Seuls le Soin et la Clairière Magique retirent une Blessure pour de bon."]]},
"se-soigner":{t:"Se soigner",pos:"Votre tour, à tout moment sauf en combat",r:[
 "Commencer son tour sur une Clairière Magique donne aussi un jeton de mana or, noir la Nuit."]},
"unites-activer":{t:"Vos Unités : les activer",pos:"Votre tour, à tout moment",p:[
 ["Vos Villageois sont Épuisés : ils ne peuvent plus rien pour vous dans ce combat.","Une Unité Épuisée peut encore encaisser des Dégâts. C'est une Unité Blessée qui ne peut ni agir ni encaisser."]]},
"unite-encaisse":{t:"Une Unité encaisse",pos:"Combat : phase 3, Dégâts"},
"unite-resistante":{t:"Une Unité Résistante",pos:"Combat : phase 3, Dégâts"},
"jetons-cristaux":{t:"Jetons et Cristaux",pos:"Votre tour, à tout moment"},
"niveaux":{t:"Monter de Niveau",pos:"Votre tour : la fin du tour",p:[
 ["La carte gagnée va dans votre défausse, comme dans d'autres jeux de construction de deck.","Toute nouvelle carte gagnée va sur le dessus de votre Deck, pas dans votre défausse ni dans votre main."]]},
"fin-du-tour":{t:"La fin du tour, en entier",pos:"Votre tour : la fin du tour",p:[
 ["Fin du tour : vous défaussez, vous piochez, au suivant.","La fin du tour compte huit étapes, dans l'ordre, et rien sur la table ne les rappelle. Le dé à relancer, la Mine ou la Clairière, les récompenses de combat et le Niveau passent avant la pioche."]]},
"fin-de-manche":{t:"La fin de la Manche",pos:"Au début de votre tour, Deck vide",p:[
 ["Votre Deck est vide : vous mélangez votre défausse pour continuer à piocher.","On ne remélange jamais sa défausse en cours de Manche : Deck vide, il faut attendre la Manche suivante."],
 ["Vous jouez votre tour, puis vous annoncez la fin de la Manche.","Annoncer la fin de la Manche remplace tout votre tour, fin de tour comprise : ni Mine, ni Clairière Magique ce tour-là."]]},
"nouvelle-manche":{t:"Une nouvelle Manche",pos:"Entre deux Manches"},
"nuit":{t:"Ce que la Nuit change",pos:"Toute une Manche de Nuit",p:[
 ["La Nuit, le mana noir remplace n'importe quelle couleur, comme l'or le Jour.","La Nuit, le mana noir sert surtout à l'effet amélioré des Sorts : il ne remplace aucune couleur. Et l'or est inutilisable la Nuit, d'où qu'il vienne."]]},
"vif-brutal":{t:"Vif et Brutal",pos:"Combat : phase 2, Parade, et phase 3, Dégâts",p:[
 ["Vif et Brutal doublent tous les deux l'Attaque : c'est la même chose.","Vif double l'Attaque seulement pour la Parade, Brutal seulement pour les Dégâts."]]},
"toxique":{t:"Toxique, Paralysant, Invocation",pos:"Combat : phase 2, Parade, et phase 3, Dégâts"},
"feu-glace":{t:"Feu et Glace : parer",pos:"Combat : phase 2, Parade"},
"resistances":{t:"Résistances : attaquer",pos:"Combat : phases 1 et 4",p:[
 ["« Attaque 4 » sur une carte rouge : c'est une Attaque de Feu.","Une « Attaque 4 » sans élément nommé est physique, quelle que soit la couleur de la carte : sur une carte rouge, elle reste physique."]]},
"groupe-attaquer":{t:"Plusieurs ennemis : attaquer",pos:"Combat : phases 1 et 4",
 r:["<b>Pourquoi grouper :</b> vos Attaques s'additionnent contre la somme des Armures, et une carte ne sert qu'une fois. Avec Attaque 5 et Attaque 2 contre des Armures 4 et 3, deux attaques séparées échouent (2 ne bat aucune des deux Armures), mais une attaque groupée de 7 égale 4 + 3 : les deux ennemis tombent. <b>Pourquoi séparer :</b> un groupe est vaincu en entier ou pas du tout ; seul, un ennemi peut tomber même si vous ne pouvez pas battre les deux."],
 p:[
 ["Vous ciblez toujours tout le groupe d'un coup, par habitude.","Avant de cibler un groupe, regardez les capacités de chaque ennemi : une seule Résistance réduit toutes vos Attaques de ce type, et un seul Fortifié interdit les Attaques à Distance en première phase. Séparer vos attaques évite ces pénalités."]]},
"groupe-parer":{t:"Plusieurs ennemis : parer, encaisser",pos:"Combat : phase 2, Parade, et phase 3, Dégâts",p:[
 ["Deux ennemis d'Attaque 3 et 4 : une Parade de 7 les arrête tous les deux.","On pare un ennemi à la fois, jamais de Parade groupée : contre deux ennemis d'Attaque 3 et 4, il faut une Parade de 3 et une autre de 4."],
 ["Deux attaques non parées : vous additionnez les Dégâts, puis vous comptez les Blessures.","Chaque attaque non parée se convertit en Blessures séparément. Avec une Armure de 4, des attaques de 3 et de 5 font 1 + 2 = 3 Blessures."]]},
"assaut":{t:"Donner l'assaut à une Forteresse",pos:"Votre tour : du Mouvement à l'action",p:[
 ["Le jeton de la garnison ne porte pas la capacité Fortifié : votre Attaque à Distance passe.","Les défenseurs d'un site fortifié sont toujours Fortifiés, même sans la capacité sur leur jeton : en première phase, seul le Siège les touche. S'ils portent en plus la capacité Fortifié, ils sont intouchables dans cette phase."],
 ["La Forteresse est à vous : vous y recrutez dans la foulée.","Forteresse conquise : votre action du tour était le combat. Revenez y recruter à un tour suivant."],
 ["Assaut raté : c'est une Retraite forcée, donc une Blessure.","Assaut raté : vous revenez sur la case d'où vous êtes entré, sans Blessure. La Réputation perdue en entrant reste perdue."]]},
"tour-de-mage":{t:"La Tour de Mage",pos:"Votre tour : l'action"},
"lancer-sort":{t:"Lancer un Sort",pos:"Votre tour, à tout moment",p:[
 ["L'effet de base d'un Sort est gratuit, comme celui d'une carte Action.","Même l'effet de base d'un Sort coûte un mana de sa couleur. L'effet amélioré demande en plus un mana noir."]]},
"village-monastere":{t:"Village et Monastère",pos:"Votre tour : l'action, et hors de votre tour"},
"site-aventures":{t:"Entrer dans un site d'aventures",pos:"Votre tour : l'action"},
"antre-donjon":{t:"Antre et Donjon",pos:"Votre tour : l'action",p:[
 ["Antre ou Donjon : un monstre marron dans les deux cas, donc les mêmes règles.","Dans un Donjon, vos Unités restent dehors et les règles de Nuit s'appliquent ; après un échec, son jeton est défaussé. Dans un Antre, l'ennemi invaincu reste sur place, face visible."]]},
"ruines-artefacts":{t:"Ruines et Artefacts",pos:"Votre tour : l'action, puis la fin du tour"},
"cite-assaut":{t:"Assiéger une Cité",pos:"Votre tour : du Mouvement à l'action"},
"cite-conquise":{t:"Dans une Cité conquise",pos:"Votre tour : l'action, puis la fin du tour"},
"score":{t:"Fin de partie et score",pos:"Fin de partie"},
"preparer":{t:"Préparer une partie",pos:"Mise en place"},
"fantome":{t:"Jouer en solo : le joueur Fantôme",pos:"En solo et en coopération"},
"legion-ennemis":{p:[
 ["Dans un groupe, tout se partage : l'Insaisissable d'un ennemi vaut pour ses voisins.","Dans un groupe, seules les Résistances et la Fortification s'étendent à tous. Insaisissable, Défense ou Immunité aux Arcanes restent propres à chaque ennemi."]]}
},
q:{
"passer":{q:"Vous avez 5 bonnes cartes et rien d'utile à faire ce tour-ci. Pouvez-vous passer en gardant toute votre main ?",o:["Oui, on n'est jamais obligé de jouer","Non : il faut jouer ou défausser au moins une carte","Oui, mais seulement en vous Reposant"],a:1,why:"Chaque tour, vous devez jouer ou défausser au moins une carte. Même un Repos demande d'en défausser une."},
"reste":{q:"Vous venez de recruter au Village : trois cartes de Mouvement jouées, puis Promesse en effet amélioré avec un dé de la Source. Il vous reste Rage en main. Que faites-vous en fin de tour ?",o:["Je défausse les quatre cartes jouées, je garde Rage et je pioche jusqu'à ma Limite ; le dé est relancé","Je défausse toute ma main et je pioche 5 cartes","Rien : le tour s'arrête avec l'action"],a:0,why:"Les cartes jouées partent en défausse, les autres restent en main, puis vous piochez jusqu'à votre Limite de cartes en main. Le dé pris à la Source est relancé."},
"parade-seuil":{q:"Vous jouez Parade 4 contre une Attaque de 4.",o:["L'attaque est parée","Il manque 1 point : il faut dépasser l'Attaque","Vous subissez la moitié des Dégâts"],a:0,why:"Il suffit d'égaler l'Attaque ennemie. Avec Parade 3, rien n'aurait été réduit."},
"tranches":{q:"Votre Héros, Armure 2, encaisse 5 Dégâts. Combien de cartes Blessure recevez-vous ?",o:["2","3","5"],a:1,why:"Une Blessure par tranche d'Armure, arrondi au supérieur : 2 + 2 + 1, soit 3 Blessures."},
"soin":{q:"Vous jouez une carte qui donne Soin 2, puis vous attaquez des Orques sans avoir utilisé ces points. Que deviennent-ils ?",o:["Ils servent pendant le combat","Ils sont perdus dès que le combat commence","Ils restent disponibles jusqu'à la fin du tour"],a:1,why:"Les points de Soin non utilisés sont perdus dès qu'un combat commence, et aucun Soin ne se joue pendant un combat."},
"resist-7":{q:"Une de vos Unités, Disponible et pas Blessée, a une Armure de 4 et la Résistance physique. Un ennemi non paré inflige 7 Dégâts physiques, et vous les assignez à cette Unité. Que se passe-t-il ?",o:["Elle absorbe 4 Dégâts sans être Blessée ; les 3 restants vont à votre Héros","Elle absorbe 4 Dégâts sans être Blessée, puis elle est Blessée et absorbe les 3 restants : votre Héros ne prend rien","Elle est Blessée et absorbe 4 Dégâts ; les 3 restants vont à votre Héros"],a:1,why:"Résistante à l'attaque, elle absorbe d'abord son Armure, 4, sans être Blessée. Il reste 3 Dégâts : elle est alors Blessée et absorbe son Armure une seconde fois, ce qui couvre les 3."},
"resist-4":{q:"Dans un autre combat, cette même Unité, Disponible et pas Blessée, se voit assigner une attaque physique de 4 Dégâts. Que se passe-t-il ?",o:["Elle est Blessée et absorbe les 4 Dégâts","Elle n'absorbe que 2 Dégâts : la Résistance divise par deux","Elle absorbe les 4 Dégâts sans être Blessée"],a:2,why:"Son Armure de 4 suffit : Résistante à l'attaque, elle l'absorbe sans être Blessée, et il ne reste rien. Elle ne pourra plus encaisser pendant ce combat. La division par deux, c'est la Résistance des ennemis à vos Attaques."},
"cite-bonus":{q:"Une Cité est conquise. Vous y avez posé 2 Boucliers, un autre joueur 3 : c'est lui le Seigneur. Ce tour-ci, vous interagissez dans la Cité et vous y finissez votre tour. Que vous rapporte-t-elle ?",o:["+1 Influence pour cette interaction, et rien d'autre : les autres bonus sont pour le Seigneur","+2 Influence pour cette interaction (1 par Bouclier), et une Limite de cartes en main de +1 pour votre pioche de fin de tour","+2 Influence pour cette interaction, et une Limite de cartes en main de +2, comme le Seigneur"],a:1,why:"Chaque Bouclier que vous avez posé sur la Cité vous donne +1 Influence quand vous y interagissez : 2 ici. Finir votre tour dans ou à côté d'une Cité où vous avez un Bouclier monte votre Limite de cartes en main de 1 ; seul le Seigneur a +2."},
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
"tour-montre":{t:"Un tour complet montré",pos:"Votre tour, du début à la fin"},
"premier-tour-seul":{t:"À vous de jouer : votre premier tour",pos:"Votre tour, du début à la fin"},
"combat-montre":{t:"Un combat complet montré",pos:"Combat : les quatre phases"}});
PARC.q.ordre={q:"Dans quel ordre se joue un Tour Normal ?",o:["Le Mouvement, puis une seule action, puis la fin du tour","Une action, puis le Mouvement, puis la fin du tour","Mouvements et actions, dans l'ordre que vous voulez"],a:0,why:"Tout le Mouvement se fait avant l'action, et il n'y a qu'une action par tour."};
PARC.tm={leg:"H : votre Héros.",bless:"Blessure",blessT:"Injouable. Elle prend une place dans votre main.",ex:"Exemple",titre:"Un tour complet montré",etape:"Moment {n} sur {m}",etapeR:"Étape {n} sur {m}",dec:"Décision {n} sur {m}",mvt:"Mouvement",inf:"Influence",source:"Source",dePris:"dé blanc pris",deRelance:"dé relancé",deLibre:"dé blanc",unite:"Unité",main:"En main",jouees:"Jouées",pioche:"4 nouvelles cartes",regle:"Règle :",prec:"Précédent",suiv:"Suivant",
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
PARC.cm={titre:"Un combat complet montré",phases:["Distance et Siège","Parade","Dégâts","Attaque"],armure:"Armure",attaque:"Attaque",vaincus:"Vaincus",pares:"Attaque parée",gloire:"Gloire",rep:"Réputation",
 pas:[{t:"Des Rôdeurs, des Orques Maraudeurs, campent sur la case voisine : Armure 3, Attaque 4. Vous les défiez : c'est votre action du tour. En main : Rage, Rage, Détermination, Rapidité, Marche. La Source montre un dé rouge, un vert et un bleu.",r:"Défier un ennemi errant : depuis une case voisine de la sienne, vous l'attaquez. C'est votre action du tour."},
 {t:"Phase 1, Distance et Siège. Rapidité en effet amélioré donnerait une Attaque à Distance 3, mais il faut un mana blanc et la Source n'en montre pas. Rien à jouer : vous passez à la phase suivante.",r:"Phase 1 : seules les Attaques à Distance et de Siège comptent. Vaincre l'ennemi ici vous évite sa riposte."},
 {t:"Phase 2, Parade. Les Rôdeurs attaquent à 4. Détermination et une Rage, jouées en Parade 2 chacune, font 4 : l'attaque est parée.",r:"Il faut égaler ou dépasser l'Attaque ennemie. C'est tout ou rien : une Parade trop faible ne réduit rien."},
 {t:"Phase 3, Dégâts. L'attaque est parée : il n'y a rien à encaisser.",r:"Un ennemi ni vaincu ni paré inflige des Dégâts égaux à son Attaque."},
 {t:"Phase 4, Attaque. Vous jouez l'autre Rage en effet amélioré, payé avec le dé rouge : Attaque 4, contre une Armure de 3. Les Rôdeurs sont vaincus.",r:"Dans cette phase, toutes vos Attaques comptent. Il faut atteindre l'Armure ennemie en une seule attaque."},
 {t:"Vous marquez aussitôt 2 points de Gloire, et 1 point de Réputation pour des Orques Maraudeurs vaincus. Vous restez sur votre case. Si la Gloire vous fait changer de Niveau, ce sera à la fin du tour.",r:"La Gloire d'un ennemi vaincu se marque aussitôt. Le Niveau, lui, ne change qu'en fin de tour."},
 {t:"Un combat, ce sont toujours ces quatre phases, dans cet ordre, une seule fois chacune. Les étapes suivantes les reprennent une à une."}]};
PARC.ps={titre:"À vous de jouer : votre premier tour",
 situation:"Vous êtes sur une Plaine, au bord d'une zone inconnue. Juste derrière se trouve un Village. Ce tour-ci, recrutez-y des Villageois (4 Influence). Jouez vos cartes, déplacez-vous, agissez, puis terminez votre tour : saurez-vous prendre les bonnes décisions ?",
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
"combat-seul":{t:"À vous de jouer : votre premier combat",pos:"Combat : les quatre phases"},
"recuperer-seul":{t:"À vous de jouer : encaisser et récupérer",pos:"Combat, puis les tours suivants"},
"manche-seule":{t:"À vous de jouer : une Manche entière",pos:"De la fin d'un tour à la Manche suivante"},
"ennemi-seul":{t:"À vous de jouer : lire un ennemi",pos:"Combat : les quatre phases"},
"carte-seule":{t:"À vous de jouer : sur la carte",pos:"Votre tour : du Mouvement à l'action"},
"cite-seule":{t:"À vous de jouer : prendre une Cité",pos:"De l'assaut à la fin de partie"}});
PARC.mj={lieux:{plaine:"Plaine",foret:"Forêt",village:"Village",portail:"Portail",colline:"Collines"},orques:"Orques",aller:"Entrer dans la case {l} ({n} points)",
 revele:"Tuile révélée : une Plaine et le Village.",orJour:"Dé or pris : de Jour, il remplace n'importe quelle couleur.",orNuit:"La Source ne montre pas de dé {c}, et le mana or est inutilisable la Nuit.",
 rep:"Réputation",repV:"+2, soit +1 Influence à l'interaction",nuit:"Nuit",pasInf:"Les Villageois coûtent 4 Influence. Vos cartes en donnent {n}, votre Réputation en ajoute 1.",
 "m-cartes":{titre:"Entrer dans la Forêt",sit:"Vous êtes sur une Plaine. La Forêt voisine coûte 3 points de Mouvement. Sans mana ce tour-ci, entrez dans la Forêt avec ces trois cartes.",alt:"Deux cases : votre Plaine, puis une Forêt qui coûte 3.",ok:"Vous êtes dans la Forêt. Une carte inclinée vaut 1 point, quel que soit son texte."},
 "m-mana":{titre:"Un effet amélioré",sit:"De Jour. Vous êtes sur le Portail. La Forêt est derrière une Plaine : 2 points, puis 3. La Source montre un dé or, un rouge et un bleu. Rejoignez la Forêt.",alt:"Trois cases : le Portail, une Plaine qui coûte 2, une Forêt qui coûte 3.",ok:"Vous êtes dans la Forêt. L'effet amélioré de Marche demandait un mana vert : le dé or l'a remplacé. Un seul dé de la Source par tour."},
 "m-explorer":{titre:"Révéler une tuile",sit:"Vous êtes sur une Plaine, au bord d'une zone inconnue. Sans mana ce tour-ci, révélez la tuile voisine, puis entrez dans le Village.",alt:"Votre Plaine, puis deux cases inconnues ; une fois révélées : une Plaine et le Village, à 2 points chacune.",ok:"Vous êtes au Village : 2 points pour révéler la tuile, puis le coût de chaque case."},
 "m-reput":{titre:"La Réputation paie",sit:"Vous êtes au Village, sans mana, avec une mauvaise main. Votre Réputation est à +2 : elle ajoute 1 point d'Influence à l'interaction. Recrutez les Villageois (4 Influence).",ok:"Villageois recrutés : 3 Influence de vos cartes, plus 1 de votre Réputation. Ce bonus ne compte qu'une fois par tour."},
 "m-orques":{titre:"Contourner les Orques",sit:"Des Orques Maraudeurs campent sur les Collines voisines. Passer directement d'une case voisine d'eux à une autre case voisine d'eux les provoque. Sans mana ce tour-ci, rejoignez le Village sans combat.",alt:"Quatre cases : votre Plaine, les Collines des Orques à côté, une Forêt (3) et le Village (2) en dessous. Le Village touche la case des Orques, la Forêt non.",ok:"Vous êtes au Village sans combat : la Forêt ne touche pas la case des Orques.",ko:"Les Orques vous attaquent et votre Mouvement s'arrête : votre Plaine et le Village sont tous deux voisins de leur case. Recommencez."},
 "m-nuit":{titre:"La Forêt, de Nuit",sit:"C'est la Nuit : la Forêt coûte 5 au lieu de 3. La Source montre un dé or, un rouge et un bleu. Entrez dans la Forêt.",alt:"Deux cases : votre Plaine, puis une Forêt qui coûte 5 la Nuit.",ok:"Vous êtes dans la Forêt : Marche pour 2 points et trois cartes inclinées. De Nuit, le dé or ne vous servait à rien."}};
PARC.cs={ui:{revoir:"Regardez les lignes marquées ✗, puis recommencez : un passage sans faute termine cette étape.",suite:"Continuer",bilan:"Voir le bilan"},
c3:{t:"À vous de jouer : votre premier combat",e:"Garde du pont",i:"Un Garde du pont (Armure 4, Attaque 4) vous barre la route. Vous le défiez. Aucune solution n'est proposée : jouez les quatre phases et sortez vainqueur, sans Blessure.",k:"Vous avez pris {n} Blessure(s). Recommencez : il existe une façon de parer exactement."},
c6:{t:"À vous de jouer : lire un ennemi",e:["Loups enragés","Golems de pierre"],i:"Deux ennemis à la fois. Lisez leurs capacités avant de jouer : rien ne vous sera soufflé. Battez-les tous les deux, sans Blessure.",k:"Vous avez pris {n} Blessure(s). Relisez les capacités de chaque ennemi, puis recommencez."},
c4:{t:"À vous de jouer : encaisser et récupérer",i:"Un combat qui tourne mal, puis les tours qui suivent : cinq situations, saurez-vous prendre les bonnes décisions ?",bravo:"Cinq décisions, aucune erreur : vous savez encaisser et récupérer.",
 b:{blessures:["Convertir les Dégâts en Blessures","encaisser"],unite:["Ce qu'une Unité Blessée peut encore faire","unites-activer"],repos:["Le Repos Standard","se-reposer"],clairiere:["La Clairière Magique","se-soigner"],soin:["Le Soin d'une Unité","se-soigner"]},
 pas:[{k:"blessures",q:"Des Brutes vous infligent 8 Dégâts non parés. Vos Villageois (Armure 3) encaissent d'abord ; votre Héros a une Armure de 2. Combien de Blessures pour votre Héros ?",o:[["3",1,"8 − 3 = 5 Dégâts restants : trois tranches d'Armure 2, la dernière incomplète."],["5",0,"L'Armure ne se soustrait pas : chaque tranche de 2 Dégâts, même incomplète, donne une Blessure. 5 restants font 3 Blessures."],["2",0,"Il reste 5 Dégâts après les Villageois : trois tranches d'Armure 2."]]},
  {k:"unite",q:"Au tour suivant, un autre ennemi vous attaque. Vos Villageois, Blessés au combat d'avant, peuvent-ils encaisser ?",o:[["Non : une Unité Blessée ne peut ni agir ni encaisser",1,"Il faudra d'abord les soigner."],["Oui : ils sont encore Disponibles",0,"Disponible ou Épuisée ne change rien : Blessée, une Unité ne peut ni agir ni encaisser."],["Oui, une fois par Manche",0,"Une Unité Blessée ne peut ni agir ni encaisser."]]},
  {k:"repos",q:"Votre main : Marche, Rage et 3 Blessures. Vous vous Reposez. Que défaussez-vous ?",o:[["Une carte autre que Blessure et les 3 Blessures",1,"C'est un Repos Standard : une carte normale et autant de Blessures que vous voulez."],["Une seule Blessure",0,"Ça, c'est le Repos Prolongé, quand votre main ne contient que des Blessures."],["Les 3 Blessures seulement",0,"Le Repos Standard demande de défausser aussi une carte autre que Blessure."]]},
  {k:"clairiere",q:"Vous finissez ce tour de Repos sur une Clairière Magique. Une Blessure est dans votre défausse.",o:[["La Clairière retire une Blessure de votre main ou de votre défausse",1,"C'est une étape de la fin du tour, pas un Soin : elle marche même un tour de Repos."],["Rien : on ne se soigne pas pendant un Repos",0,"La Clairière n'est pas un Soin : elle agit à la fin du tour, Repos ou non."],["Elle soigne aussi vos Villageois",0,"La Clairière n'aide jamais les Unités."]]},
  {k:"soin",q:"Vous jouez Soin 2. Vos Villageois (niveau 1) portent une Blessure, et vous avez une Blessure en main. Que pouvez-vous soigner ?",o:[["Les deux : 1 point pour votre main, 1 point pour les Villageois",1,"Soigner une Unité coûte autant de points que son niveau : 1 pour des Villageois."],["Seulement votre main",0,"Un point suffit pour des Villageois de niveau 1."],["Seulement les Villageois, pour 2 points",0,"Une Unité coûte autant de points que son niveau, ici 1."]]}]},
c5:{t:"À vous de jouer : une Manche entière",i:"De la fin d'un tour jusqu'à la Nuit qui tombe : cinq moments, dans l'ordre de la partie.",bravo:"Manche déroulée sans erreur.",
 b:{cristaux:["Les Cristaux : trois par couleur au plus","jetons-cristaux"],niveau:["Monter de Niveau","niveaux"],manche:["Deck vide et fin de la Manche","fin-de-manche"],nuit:["Ce que la Nuit change","nuit"]},
 pas:[{k:"cristaux",q:"Vous finissez votre tour sur une Mine de Cristal verte. Vous avez déjà 3 Cristaux verts.",o:[["Vous ne recevez rien",1,"Trois par couleur au plus ; le Cristal d'une Mine en trop est perdu."],["Vous recevez un jeton de mana vert",0,"C'est le cas d'un Cristal gagné en trop par un effet. Celui d'une Mine est perdu."],["Vous recevez un quatrième Cristal",0,"Trois Cristaux par couleur au plus."]]},
  {k:"niveau",q:"Ce même tour, votre Gloire a franchi la ligne du Niveau 2. Quand, et que recevez-vous ?",o:[["À la fin du tour : une Compétence et une Action Avancée, qui va sur le dessus de votre Deck",1,"Le Niveau change en fin de tour ; toute carte gagnée va sur le dessus du Deck."],["Tout de suite : une Action Avancée dans votre main",0,"Le Niveau ne change qu'à la fin du tour, et la carte va sur le dessus du Deck."],["À la Manche suivante : un jeton Commandement",0,"Le jeton Commandement, c'est aux Niveaux impairs ; et le Niveau change en fin de tour."]]},
  {k:"manche",q:"Au début de votre tour suivant, votre Deck est vide ; il vous reste 2 cartes en main.",o:[["Vous choisissez : jouer un tour, ou annoncer la fin de la Manche",1,"L'annonce n'est obligatoire que si votre main est vide aussi."],["Vous mélangez votre défausse pour piocher",0,"On ne remélange jamais sa défausse en cours de Manche."],["Vous devez annoncer la fin de la Manche",0,"Seulement si votre main est vide aussi."]]},
  {k:"manche",q:"Vous annoncez la fin de la Manche.",o:[["Vous ne jouez pas ; chaque autre joueur joue un dernier tour",1,"L'annonce remplace tout votre tour, fin de tour comprise."],["Vous jouez votre tour, puis chacun joue un dernier tour",0,"L'annonce remplace votre tour."],["La Manche s'arrête aussitôt pour tous",0,"Chaque autre joueur joue encore un dernier tour."]]},
  {k:"nuit",q:"La Nuit commence. Vous voulez entrer dans une Forêt, puis payer l'effet amélioré d'une carte verte avec le dé or de la Source. Coûts de terrain : la Forêt coûte 3 le Jour, 5 la Nuit.",o:[["La Forêt coûte 5, et le dé or ne sert à rien",1,"La Nuit, la Forêt coûte 5 au lieu de 3, et l'or est inutilisable."],["La Forêt coûte 3, et l'or remplace le vert",0,"La Nuit, la Forêt coûte 5, et l'or ne sert plus."],["La Forêt coûte 5, et l'or remplace le vert",0,"La Nuit, l'or est inutilisable, d'où qu'il vienne."]]}]},
c7:{t:"À vous de jouer : sur la carte",i:"Une Forteresse, une Tour de Mage, un Donjon, un Antre : cinq moments sur la carte.",bravo:"Cinq lieux, aucune erreur.",
 b:{assaut:["Donner l'assaut à une Forteresse","assaut"],sort:["Payer un Sort amélioré","lancer-sort"],aventure:["Donjon et Antre","antre-donjon"]},
 pas:[{k:"assaut",q:"Vous entrez dans une Forteresse non conquise. Le jeton de la garnison ne porte pas la capacité Fortifié. En phase 1, votre Attaque à Distance 4 atteint-elle son Armure de 3 ?",o:[["Non : les défenseurs d'un site fortifié sont toujours Fortifiés, seul le Siège compte",1,"Gardez cette Attaque pour la phase 4."],["Oui : 4 contre 3",0,"Les défenseurs d'un site fortifié sont toujours Fortifiés : en phase 1, seul le Siège les touche."],["Oui, mais divisée par deux",0,"Elle ne compte pas du tout en phase 1 : seul le Siège touche un ennemi Fortifié."]]},
  {k:"assaut",q:"Vous conquérez la Forteresse. Pouvez-vous y recruter ce tour-ci ?",o:[["Non : votre action du tour était le combat",1,"Revenez y interagir à un tour suivant."],["Oui, elle est à vous",0,"Une seule action par tour, et c'était le combat."],["Oui, en perdant 1 Réputation de plus",0,"Une seule action par tour, et c'était le combat."]]},
  {k:"sort",q:"Il fait Nuit. Vous voulez l'effet amélioré d'un Sort rouge. Vous avez un Cristal rouge ; la Source montre un dé noir.",o:[["C'est possible : le Cristal paie le rouge, le dé paie le noir",1,"Un seul dé de la Source, et le reste vient d'un Cristal."],["C'est impossible : il faudrait deux dés",0,"Le Cristal fournit le rouge ; le dé de la Source, le noir."],["C'est impossible la Nuit",0,"Au contraire : l'effet amélioré d'un Sort n'est possible que la Nuit, ou dans un Donjon."]]},
  {k:"aventure",q:"En plein Jour, vous entrez dans un Donjon avec vos Villageois Disponibles.",o:[["Vos Villageois restent dehors, et les règles de Nuit s'appliquent",1,"Dans un Donjon, ni Unités ni mana or."],["Vos Villageois peuvent encaisser, mais pas agir",0,"Ils restent dehors : ni capacité, ni Dégâts."],["Rien de particulier : il fait Jour",0,"Dans un Donjon, les règles de Nuit s'appliquent même en plein Jour, et vos Unités restent dehors."]]},
  {k:"aventure",q:"Un autre jour, vous échouez face au monstre d'un Antre.",o:[["Il reste sur place, face visible",1,"Le prochain Héros qui entrera affrontera le même monstre."],["Son jeton est défaussé",0,"Ça, c'est le Donjon."],["Il devient un ennemi errant",0,"Il reste dans l'Antre, face visible."]]}]},
c8:{t:"À vous de jouer : prendre une Cité",i:"D'un assaut sur la Cité Blanche jusqu'à ses bonus : quatre moments.",bravo:"Cité prise sans erreur.",
 b:{assaut:["L'assaut d'une Cité","cite-assaut"],boucliers:["Boucliers et Seigneur","cite-assaut"],cite:["Les bonus d'une Cité conquise","cite-conquise"]},
 pas:[{k:"assaut",q:"Vous entrez dans une Cité Blanche non conquise. Un défenseur a une Armure de 4. Quelle Attaque faut-il, et peut-il être touché à Distance en phase 1 ?",o:[["5, et pas à Distance : il est Fortifié",1,"La Cité Blanche ajoute 1 à l'Armure, et les défenseurs d'une Cité sont Fortifiés."],["4, et à Distance si vous voulez",0,"La Cité Blanche ajoute 1 Armure, et ses défenseurs sont Fortifiés."],["5, et à Distance si vous voulez",0,"Les défenseurs d'une Cité sont Fortifiés : en phase 1, seul le Siège les touche."]]},
  {k:"boucliers",q:"Vous battez 2 défenseurs sur 3.",o:[["Vous posez 2 Boucliers sur la carte Cité ; elle n'est pas conquise",1,"Il faut vaincre tous les défenseurs, et ceux que vous avez battus ne reviennent pas."],["La Cité est à vous",0,"Il faut vaincre tous ses défenseurs."],["Rien n'est gagné : les défenseurs vaincus reviendront",0,"Ils ne reviennent pas, et vos 2 Boucliers restent sur la carte Cité."]]},
  {k:"boucliers",q:"Un autre joueur bat le dernier défenseur et pose 1 Bouclier.",o:[["Vous êtes Seigneur : 2 Boucliers contre 1",1,"Le Seigneur est celui qui a le plus de Boucliers ; à égalité, celui qui a posé le premier."],["Il est Seigneur : il a conquis la Cité",0,"Seul le nombre de Boucliers compte."],["Personne n'est Seigneur",0,"Le joueur qui a le plus de Boucliers est Seigneur."]]},
  {k:"cite",q:"Vous finissez votre tour à côté de cette Cité. Votre Limite de cartes en main est de 5, et une Forteresse à vous est voisine elle aussi. Jusqu'à combien piochez-vous ?",o:[["7 : +2 pour le Seigneur, sans s'ajouter au bonus de la Forteresse",1,"On garde le meilleur des deux bonus."],["8 : +2 et +1",0,"Les deux bonus ne s'additionnent pas : on garde le meilleur."],["6",0,"Le Seigneur d'une Cité où il a posé un Bouclier a +2."]]}]}};
/* ---------- lot 4 (01/12/2026) : épreuve finale, défis d'entrée, « Vous avez déjà joué à ce jeu ? », retour, points d'arrêt ---------- */
PARC.hors.push("Vous avez déjà joué à ce jeu ?");
Object.assign(PARC.e,{
"epreuve":{t:"Dernière épreuve : une Manche, sans aide",pos:"Une Manche entière"},
"reprise":{t:"Oui, et j'ai besoin de me rafraîchir la mémoire",pos:""},
"avant-de-jouer":{t:"Mini-quiz avant d'y rejouer",pos:""}});
PARC.l4={
 entreeT:"Vous avez déjà joué à ce jeu ?",entreeP:"Deux raccourcis, sans refaire tout le parcours.",
 rep:{t:"Oui, et j'ai besoin de me rafraîchir la mémoire",i:"Treize situations qui couvrent le cœur du jeu et ses pièges. Chaque erreur vous montre la seule étape à revoir.",lt:"Parcours de reprise",h:"Répondez de tête, sans relire. Rien n'est enregistré dans votre progression.",bravo:"Aucune erreur : vous pouvez jouer."},
 av:{t:"Mini-quiz avant d'y rejouer",i:"Le déroulé du tour et les pièges qui coûtent le plus cher, en six questions. À faire juste avant d'ouvrir la boîte.",lt:"Six questions avant la partie",h:"Deux minutes, de tête. Rien n'est enregistré dans votre progression.",bravo:"Tout est en place : bonne partie."},
 defiT:"Vous connaissez déjà ?",defiP:"Essayez « {t} ». Réussi du premier coup, ce chapitre est tenu pour connu : il ne vous restera que ses bons réflexes à lire.",defiB:"Essayer",
 connuT:"Chapitre tenu pour connu. Ses bons réflexes, à lire quand même :",
 pause:"Fin du chapitre « {c} ». C'est un bon endroit pour s'arrêter : une nuit de repos permet de mieux retenir ce qui a été appris aujourd'hui.",
 jouer:"Vous savez jouer. Lancez une première partie de la Mission de Reconnaissance dans les jours qui viennent : c'est à la table que tout se met en place.",
 rv:{t:"Bon retour. Trois questions sur ce que vous avez déjà vu, avant de reprendre.",passer:"Passer"},
 ep:{t:"Dernière épreuve : une Manche, sans aide",i:"Dix situations d'une Manche de la Mission de Reconnaissance, du premier pas au premier soir : saurez-vous prendre les bonnes décisions ? L'aide-mémoire est autorisé, comme à la table.",bravo:"Manche complète sans erreur. Vous savez jouer : il ne manque que la boîte.",finiT:"Épreuve terminée",fini:"Le parcours est terminé : vous pouvez jouer. Chaque ligne marquée ✗ ouvre l'étape à revoir ; vous pouvez refaire l'épreuve quand vous le voulez.",
  b:{errants:["Les ennemis errants","ennemis-errants"],mvt:["Se déplacer et explorer","se-deplacer"],parer:["Parer : tout ou rien","parer"],unite:["Une Unité encaisse","unite-encaisse"],attaquer:["Attaquer en phase 4","attaquer"],apres:["Après le combat","apres-combat"],fin:["La fin du tour","fin-du-tour"],repos:["Se reposer","se-reposer"],manche:["La fin de la Manche","fin-de-manche"],nuit:["Ce que la Nuit change","nuit"]},
  pas:[{k:"errants",q:"Vous partez du Portail. Le chemin le plus court passe d'une case voisine d'Orques Maraudeurs à une autre case voisine d'eux.",o:[["Ils attaquent, et votre Mouvement s'arrête",1,"Passer d'une case voisine d'eux à une autre case voisine d'eux les provoque."],["Rien, tant que vous n'entrez pas sur leur case",0,"Longer leur case suffit à les provoquer."],["Ils attaquent, mais vous finissez votre Mouvement d'abord",0,"Le combat commence aussitôt : votre Mouvement s'arrête."]]},
   {k:"mvt",q:"Vous faites le détour. Vous voilà au bord d'une zone inconnue, avec 2 points de Mouvement.",o:[["Vous révélez la tuile depuis votre case : explorer coûte 2 points",1,"Révéler une tuile coûte 2 depuis une case voisine ; vous alternez librement déplacements et explorations."],["Impossible : il faut 3 points pour révéler une tuile",0,"Révéler une tuile coûte 2 points."],["Impossible : il faut d'abord entrer sur la zone inconnue",0,"On révèle la tuile depuis une case voisine de son emplacement."]]},
   {k:"parer",q:"Un tour plus tard, vous défiez des Orques : Armure 4, Attaque 5. Vous réunissez Parade 4.",o:[["La Parade échoue : vous subissez 5 Dégâts",1,"Tout ou rien : il fallait au moins 5."],["Vous ne subissez que 1 Dégât",0,"Une Parade trop faible ne réduit rien."],["L'attaque est parée : il suffit d'en approcher",0,"Il faut égaler ou dépasser l'Attaque."]]},
   {k:"unite",q:"Ces 5 Dégâts : vos Gardes (Armure 5) sont Disponibles, votre Héros a une Armure de 2.",o:[["Vos Gardes encaissent tout et deviennent Blessés",1,"Une Unité désignée devient Blessée et absorbe autant de Dégâts que son Armure : 5."],["Vos Gardes encaissent tout sans être Blessés",0,"Sans Résistance, une Unité qui encaisse devient Blessée."],["Votre Héros prend 3 Blessures, les Gardes ne peuvent rien",0,"Une Unité Disponible peut encaisser à la place du Héros."]]},
   {k:"attaquer",q:"Phase 4. Il vous reste une Attaque à Distance 2, que vous n'avez pas jouée en phase 1, et Rage pour Attaque 2. Les Orques ont une Armure de 4.",o:[["Vaincus : en phase 4, toutes vos Attaques comptent, 2 + 2 = 4",1,"Les Attaques à Distance encore disponibles comptent en phase 4."],["Non : une Attaque à Distance ne compte qu'en phase 1",0,"En phase 4, toutes vos Attaques comptent, y compris celles à Distance."],["Non : il faut 4 sur une seule carte",0,"Une seule attaque, mais faite d'autant de cartes que vous voulez."]]},
   {k:"apres",q:"Les Orques sont vaincus. Leur Gloire vous fait franchir une ligne de l'Échelle.",o:[["La Gloire se marque tout de suite, vous restez sur votre case, et le Niveau change en fin de tour",1,"Vaincre un ennemi errant ne vous fait pas entrer sur sa case."],["Vous prenez leur case et montez de Niveau tout de suite",0,"Vous restez où vous êtes, et le Niveau ne change qu'en fin de tour."],["La Gloire se marque en fin de Manche",0,"La Gloire d'un ennemi vaincu se marque aussitôt."]]},
   {k:"fin",q:"Autre tour : vous le finissez sur une Mine bleue. Vous avez joué des cartes et il vous en reste en main, moins que votre Limite de cartes en main.",o:[["Un Cristal bleu, les cartes jouées en défausse, puis vous piochez jusqu'à votre Limite",1,"La Mine passe avant la pioche ; vous piochez jusqu'à votre Limite."],["Vous piochez jusqu'à votre Limite, puis le Cristal",0,"On pioche jusqu'à la Limite, après l'effet de la Mine."],["Vous défaussez toute votre main et piochez une main neuve",0,"Seules les cartes jouées partent en défausse."]]},
   {k:"repos",q:"Tour suivant, aucun ennemi en vue. Votre main : 2 Blessures et 3 autres cartes. Vous vous Reposez.",o:[["Vous défaussez une carte autre que Blessure, et les 2 Blessures si vous voulez",1,"C'est un Repos Standard."],["Vous défaussez une seule Blessure",0,"Ça, c'est le Repos Prolongé, avec une main de Blessures seulement."],["Vous retirez les 2 Blessures du jeu",0,"Elles vont dans votre défausse et reviendront."]]},
   {k:"manche",q:"Plus tard, au début de votre tour : Deck vide, et plus aucune carte en main.",o:[["Vous devez annoncer la fin de la Manche",1,"Deck vide et main vide : l'annonce est obligatoire."],["Vous choisissez : jouer ou annoncer",0,"Le choix n'existe que s'il vous reste des cartes en main."],["Vous mélangez votre défausse",0,"Jamais avant la fin de la Manche."]]},
   {k:"nuit",q:"La Nuit tombe. Un Désert vous sépare d'une Tour de Mage non conquise. Coûts de terrain : le Désert coûte 5 le Jour, 3 la Nuit.",o:[["Le Désert coûte 3, et la garnison de la Tour reste cachée jusqu'à l'assaut",1,"La Nuit, le Désert coûte 3 au lieu de 5, et les garnisons ne se révèlent plus par simple voisinage."],["Le Désert coûte 5, et la garnison se révèle quand vous arrivez à côté",0,"La Nuit, c'est l'inverse : 3 pour le Désert, garnison cachée."],["Le Désert coûte 3, et la garnison se révèle quand vous arrivez à côté",0,"La Nuit, la garnison reste cachée jusqu'à l'assaut."]]}]}};
/*rap*/
/* questions du rappel « Avant de continuer » : générées par outils/site/rappels.py depuis outils/site/rappels/mage-knight.txt, ne pas modifier ici */
PARC.rap={
"jouer-cartes": {
"de": "but",
"q": "Vous explorez. Sur quelles tuiles trouverez-vous les Cités ?",
"o": [
"Sur les tuiles Royaume (dos marron), qui viennent après les tuiles Campagne",
"Sur les tuiles Campagne (dos vert)",
"Sur la tuile de départ, dès la mise en place"
],
"a": 0,
"w": "Le plateau se construit en explorant : d'abord les tuiles Campagne, puis les tuiles Royaume, où se trouvent les Cités."
},
"mana-source": {
"de": "devant-vous",
"q": "Vous voulez l'effet du bas d'une carte Action verte. Que devez-vous payer ?",
"o": [
"Un mana vert",
"Rien : les deux effets sont gratuits",
"Un mana de n'importe quelle couleur"
],
"a": 0,
"w": "L'effet du haut est gratuit ; celui du bas, amélioré, coûte un mana de la couleur de la carte."
},
"se-deplacer": {
"de": "devant-vous",
"q": "L'or et le noir font-ils partie des quatre couleurs fondamentales du mana ?",
"o": [
"Non : ce sont les deux couleurs spéciales ; les fondamentales sont rouge, bleu, blanc et vert",
"Oui, toutes les deux",
"L'or oui, le noir non"
],
"a": 0,
"w": "Quatre couleurs fondamentales, deux spéciales. La différence compte pour la Source et pour le Jour et la Nuit."
},
"interagir": {
"de": "jouer-cartes",
"q": "Vous avez joué deux cartes de Mouvement, puis vous changez d'avis. Rien n'a encore été révélé. Pouvez-vous les reprendre ?",
"o": [
"Oui : on peut revenir sur ses choix tant que rien de nouveau n'a été révélé",
"Non : une carte jouée est jouée",
"Oui, mais vous perdez 1 point de Mouvement"
],
"a": 0,
"w": "Une tuile, un jeton Ennemi, une carte piochée ou un dé lancé ferment la porte au retour en arrière."
},
"le-tour": {
"de": "mana-source",
"q": "Que devient le dé de la Source que vous avez utilisé ce tour-ci ?",
"o": [
"Il est relancé à la fin de votre tour",
"Il reste sur sa face jusqu'à la fin de la Manche",
"Vous le gardez comme Cristal"
],
"a": 0,
"w": "Un seul dé par tour, pris au moment de l'utiliser, relancé à la fin de votre tour."
},
"premier-tour-seul": {
"de": "se-deplacer",
"q": "À la fin de votre tour, il vous reste 1 point de Mouvement non dépensé. Que devient-il ?",
"o": [
"Il est perdu",
"Il s'ajoute au Mouvement de votre prochain tour",
"Il compte comme 1 Influence"
],
"a": 0,
"w": "Les points de Mouvement non dépensés sont perdus en fin de tour."
},
"ennemis-errants": {
"de": "interagir",
"q": "Vous recrutez une Unité au Village. Il vous faut l'Influence de son coût et l'icône du Village sur sa carte. Quoi d'autre ?",
"o": [
"Un jeton Commandement libre",
"Un mana de la couleur de l'Unité",
"Rien d'autre"
],
"a": 0,
"w": "Sans jeton Commandement libre, il faut renvoyer une Unité pour en recruter une autre."
},
"combat-montre": null,
"attaquer": {
"de": "le-tour",
"q": "Vous venez de recruter au Village. Un ennemi errant est sur une case voisine. Pouvez-vous l'attaquer ce tour-ci ?",
"o": [
"Non : un Tour Normal ne compte qu'une seule action",
"Oui, si vous n'avez pas bougé",
"Oui, le combat n'est pas une action"
],
"a": 0,
"w": "Un Mouvement facultatif, puis une seule action : combat, interaction ou entrée dans un site d'aventures."
},
"parer": {
"de": "ennemis-errants",
"q": "Un ennemi errant bloque le chemin le plus court. Pouvez-vous traverser sa case sans le combattre ?",
"o": [
"Non : sa case est interdite tant qu'il n'est pas vaincu",
"Oui, comme un site d'aventures",
"Oui, en payant 2 points de Mouvement de plus"
],
"a": 0,
"w": "Un site d'aventures peut s'ignorer ; la case d'un ennemi errant, non."
},
"encaisser": {
"de": "ennemis-errants",
"q": "Quelles couleurs de jetons Ennemi annoncent les adversaires les plus dangereux ?",
"o": [
"Les rouges et les blancs",
"Les verts et les marron",
"Les gris"
],
"a": 0,
"w": "Les jetons sont triés par couleur de dos : chaque couleur correspond à un type de lieu ou d'adversaire, et les rouges et les blancs sont les plus dangereux."
},
"apres-combat": {
"de": "attaquer",
"q": "En phase 1, votre Attaque à Distance vient à bout de l'ennemi. Que se passe-t-il ensuite ?",
"o": [
"Il ne riposte pas : pas de Parade à jouer, pas de Dégâts",
"Il attaque quand même en phase 2",
"Vous devez encore l'attaquer en phase 4"
],
"a": 0,
"w": "Vaincre l'ennemi en phase 1 vous évite sa riposte."
},
"combat-seul": {
"de": "parer",
"q": "Vous jouez Parade 6 contre une Attaque de 4. Les 2 points en trop servent-ils en phase d'Attaque ?",
"o": [
"Non : rien ne se reporte d'une phase à l'autre",
"Oui, comme 2 points d'Attaque",
"Oui, contre un autre ennemi"
],
"a": 0,
"w": "Une Parade sert à parer, rien d'autre. Ce qui dépasse est perdu."
},
"se-reposer": {
"de": "encaisser",
"q": "Vous avez une carte Blessure en main. Pouvez-vous l'incliner pour 1 point de Mouvement ?",
"o": [
"Non : une Blessure ne se joue pas et ne s'incline pas",
"Oui, comme toute carte",
"Oui, mais seulement pour 1 Parade"
],
"a": 0,
"w": "Une Blessure reste en main : elle ne se joue pas, ne s'incline pas et ne se défausse pas en fin de tour."
},
"se-soigner": {
"de": "apres-combat",
"q": "Vous battez des Orques Maraudeurs errants. Que gagnez-vous en Réputation ?",
"o": [
"+1",
"+2",
"Rien"
],
"a": 0,
"w": "+1 Réputation par Orques Maraudeurs, +2 par Draconien. Rencontrés dans des Ruines, ils n'en rapportent pas."
},
"unites-activer": {
"de": "apres-combat",
"q": "Vous échouez contre un ennemi errant. Que devient-il ?",
"o": [
"Il reste sur sa case",
"Il est défaussé",
"Il vous suit sur votre case"
],
"a": 0,
"w": "En cas d'échec, un ennemi errant reste sur sa case. Après un assaut raté, c'est vous qui reculez."
},
"unite-encaisse": {
"de": "se-reposer",
"q": "Vous choisissez de vous Reposer. Pouvez-vous vous déplacer ce tour-ci ?",
"o": [
"Non : ni Mouvement ni action",
"Oui, avant le Repos",
"Oui, d'une case"
],
"a": 0,
"w": "Le Repos remplace le Tour Normal : ni Mouvement ni action. Les effets spéciaux et le Soin restent possibles."
},
"unite-resistante": {
"de": "se-soigner",
"q": "Vous jouez Soin 1 avec une Blessure en main. Où va cette Blessure ?",
"o": [
"Elle est retirée définitivement",
"Dans votre défausse",
"Sous votre Deck"
],
"a": 0,
"w": "Chaque point de Soin retire définitivement une Blessure de votre main. Un Repos, lui, l'envoie dans la défausse."
},
"recuperer-seul": {
"de": "unites-activer",
"q": "Vous recrutez des Villageois. Peuvent-ils fournir de l'Influence pour payer leur propre recrutement ?",
"o": [
"Non : ils arrivent Disponibles, mais pas pour payer leur propre recrutement",
"Oui, ils arrivent Disponibles",
"Non : ils arrivent Épuisés"
],
"a": 0,
"w": "La recrue peut servir tout de suite, sauf pour payer son propre recrutement."
},
"jetons-cristaux": {
"de": "unite-encaisse",
"q": "Vos Villageois (Armure 3) encaissent une attaque de 2 Dégâts. Que se passe-t-il ?",
"o": [
"Ils sont Blessés, et les 2 Dégâts sont absorbés",
"Rien : 2 est sous leur Armure",
"Ils sont détruits"
],
"a": 0,
"w": "Une Unité désignée devient Blessée et absorbe jusqu'à son Armure. Seule une Unité Résistante au type de l'attaque peut absorber sans être Blessée."
},
"niveaux": {
"de": "unite-resistante",
"q": "Vos Golems Résistants ont encaissé une première attaque sans être Blessés. Un second ennemi frappe. Peuvent-ils encaisser de nouveau ?",
"o": [
"Non : une Unité n'encaisse qu'une fois par combat",
"Oui, tant qu'ils ne sont pas Blessés",
"Oui, mais ils sont Blessés d'office"
],
"a": 0,
"w": "Résistante ou non, une Unité n'encaisse qu'une fois par combat."
},
"fin-du-tour": {
"de": "unites-activer",
"q": "Vous activez vos Villageois. Jusqu'à quand restent-ils Épuisés ?",
"o": [
"Jusqu'à la fin de la Manche",
"Jusqu'à la fin de votre tour",
"Jusqu'à ce que vous les soigniez"
],
"a": 0,
"w": "Activer une Unité l'Épuise jusqu'à la fin de la Manche."
},
"fin-de-manche": {
"de": "jetons-cristaux",
"q": "Vous avez un Cristal rouge dans votre Inventaire. Quand pouvez-vous le dépenser comme mana ?",
"o": [
"Quand vous voulez",
"Seulement à la fin de la Manche",
"Seulement à la place du dé de la Source"
],
"a": 0,
"w": "Un Cristal redevient du mana pur quand vous le décidez ; l'inverse demande un effet."
},
"nouvelle-manche": {
"de": "niveaux",
"q": "Vous êtes Niveau 10, et votre Gloire franchit encore une ligne de l'Échelle. Que se passe-t-il ?",
"o": [
"Rien de plus : le Niveau 10 est le maximum",
"Vous passez Niveau 11",
"Vous recevez une Compétence supplémentaire"
],
"a": 0,
"w": "Un Niveau par ligne franchie, à la fin du tour, jusqu'au Niveau 10."
},
"nuit": {
"de": "fin-du-tour",
"q": "Fin du tour, étape de la défausse libre. Pouvez-vous défausser une Blessure pour piocher une carte de plus ?",
"o": [
"Non : la défausse libre ne prend jamais de Blessure",
"Oui, une seule",
"Oui, autant que vous voulez"
],
"a": 0,
"w": "La défausse libre ne prend jamais de Blessure ; ensuite, vous piochez jusqu'à votre Limite de cartes en main."
},
"manche-seule": {
"de": "fin-de-manche",
"q": "En plein tour, un effet vous fait piocher, mais votre Deck est vide. Remélangez-vous votre défausse ?",
"o": [
"Non : on attend la fin de la Manche",
"Oui, comme dans d'autres jeux",
"Oui, si vous n'avez plus de carte en main"
],
"a": 0,
"w": "Quand le Deck est vide, on ne remélange pas la défausse : il faut attendre la fin de la Manche."
},
"vif-brutal": {
"de": "nouvelle-manche",
"q": "Nouvelle Manche. Que devient la carte du bas de l'Offre de Sorts ?",
"o": [
"Elle repart sous sa pioche, et une nouvelle carte arrive en haut",
"Elle reste : l'Offre ne change qu'une fois vide",
"Elle va au joueur le moins Glorieux"
],
"a": 0,
"w": "Les Offres de Sorts et d'Actions Avancées glissent à chaque nouvelle Manche."
},
"toxique": {
"de": "nuit",
"q": "Il fait Jour. Un jeton de mana noir peut-il payer quelque chose ?",
"o": [
"Non : le noir est inutilisable le Jour",
"Oui, comme joker",
"Oui, pour l'effet de base d'un Sort"
],
"a": 0,
"w": "Le mana noir est inutilisable le Jour, le mana or la Nuit, d'où qu'ils viennent."
},
"feu-glace": {
"de": "nouvelle-manche",
"q": "Vous avez utilisé une Compétence « une fois par Manche » : sa tuile est retournée. Quand redevient-elle utilisable ?",
"o": [
"Au début de la Manche suivante",
"Au début de votre prochain tour",
"Jamais : elle est épuisée pour la partie"
],
"a": 0,
"w": "À chaque nouvelle Manche, les Compétences retournées reviennent, comme les Unités Épuisées."
},
"resistances": {
"de": "vif-brutal",
"q": "Un ennemi Brutal a une Attaque de 4. Quelle Parade suffit à le parer ?",
"o": [
"Parade 4 : Brutal ne double que les Dégâts",
"Parade 8",
"Il ne peut pas être paré"
],
"a": 0,
"w": "Vif double l'Attaque pour la Parade ; Brutal la double pour les Dégâts."
},
"groupe-attaquer": {
"de": "toxique",
"q": "Un ennemi Paralysant n'est pas paré, et votre Héros prend ses Dégâts. Que se passe-t-il ?",
"o": [
"Vous défaussez toutes vos cartes autres que Blessure",
"Vous recevez une Blessure de plus dans votre défausse",
"Vous passez votre prochain tour"
],
"a": 0,
"w": "Paralysant : le Héros qui prend ses Dégâts défausse toutes ses autres cartes ; une Unité qui devrait être Blessée est détruite."
},
"groupe-parer": {
"de": "feu-glace",
"q": "Une Attaque de Feu Glacé vous vise. Quelle Parade est pleinement efficace ?",
"o": [
"Seul le Feu Glacé",
"Le Feu ou la Glace",
"Toute Parade"
],
"a": 0,
"w": "Contre le Feu Glacé, seul le Feu Glacé est efficace ; les autres Parades sont additionnées puis divisées par deux."
},
"ennemi-seul": {
"de": "resistances",
"q": "Un ennemi résiste au Feu, mais pas à la Glace. Votre Attaque de Feu Glacé est-elle réduite ?",
"o": [
"Non : seul un ennemi qui résiste au Feu et à la Glace la réduit",
"Oui, de moitié",
"Oui, la partie Feu seulement"
],
"a": 0,
"w": "Le Feu Glacé n'est réduit que par un ennemi qui résiste à la fois au Feu et à la Glace."
},
"assaut": {
"de": "groupe-attaquer",
"q": "Deux ennemis face à vous. En phase d'Attaque, pouvez-vous attaquer l'un, puis l'autre, avec deux attaques séparées ?",
"o": [
"Oui : plusieurs attaques séparées sont permises dans la même phase",
"Non : une seule attaque par phase",
"Non : il faut les cibler ensemble"
],
"a": 0,
"w": "Ciblez un ou plusieurs ennemis par attaque, et lancez autant d'attaques séparées que vous voulez."
},
"tour-de-mage": {
"de": "groupe-parer",
"q": "Deux ennemis ne sont ni vaincus ni parés. Qui décide de l'ordre dans lequel ils frappent ?",
"o": [
"Vous",
"Le plus fort frappe d'abord",
"L'ordre des jetons sur la case"
],
"a": 0,
"w": "En phase de Dégâts, chaque ennemi ni vaincu ni paré frappe, dans l'ordre que vous choisissez."
},
"lancer-sort": {
"de": "groupe-attaquer",
"q": "Vous ciblez deux ennemis ensemble ; l'un est Fortifié. En première phase, votre Attaque à Distance vaut-elle contre le groupe ?",
"o": [
"Non : un seul Fortifié l'interdit ; séparez vos attaques",
"Oui, contre les deux",
"Oui, mais divisée par deux"
],
"a": 0,
"w": "Dans un groupe ciblé, un seul Fortifié interdit les Attaques à Distance en première phase. Séparer ses attaques évite la pénalité."
},
"village-monastere": {
"de": "assaut",
"q": "En cours de Mouvement, vous entrez sur une Forteresse non conquise. Pouvez-vous continuer à vous déplacer ?",
"o": [
"Non : votre Mouvement s'arrête et l'assaut commence",
"Oui, si vous ne combattez pas",
"Oui, jusqu'à la fin de vos points"
],
"a": 0,
"w": "Entrer sur un site fortifié non conquis arrête votre Mouvement et déclenche l'assaut (−1 Réputation)."
},
"site-aventures": {
"de": "tour-de-mage",
"q": "Vous achetez un Sort dans une Tour de Mage conquise. Où va-t-il ?",
"o": [
"Sur le dessus de votre Deck",
"Dans votre main",
"Dans votre défausse"
],
"a": 0,
"w": "Le Sort rejoint le dessus de votre Deck, et l'Offre est complétée par le haut."
},
"antre-donjon": {
"de": "lancer-sort",
"q": "Il fait Jour, hors de tout Donjon. Pouvez-vous lancer l'effet amélioré d'un Sort ?",
"o": [
"Non : il demande un mana noir, inutilisable le Jour",
"Oui, avec un mana or à la place du noir",
"Oui, en payant deux manas de sa couleur"
],
"a": 0,
"w": "Effet amélioré : un mana de sa couleur et un mana noir. Il n'est possible que la Nuit, ou dans un Donjon."
},
"ruines-artefacts": {
"de": "village-monastere",
"q": "Combien de fois pouvez-vous piller un Village entre deux de vos tours ?",
"o": [
"Une seule",
"Une fois par Village",
"Autant que vous voulez"
],
"a": 0,
"w": "Un seul pillage entre deux de vos tours, et ce n'est pas une action."
},
"carte-seule": {
"de": "site-aventures",
"q": "Vous battez l'ennemi d'un site d'aventures. Gagnez-vous de la Réputation ?",
"o": [
"Non : aucune Réputation à gagner ni à perdre",
"Oui, +1",
"Non, et vous en perdez 1"
],
"a": 0,
"w": "Un site d'aventures ne touche pas à la Réputation. Conquis, il reçoit votre jeton Bouclier, et la récompense arrive en fin de tour."
},
"cite-assaut": {
"de": "antre-donjon",
"q": "Vous avez déjà conquis ce Donjon. Pouvez-vous y retourner ?",
"o": [
"Oui, mais pour la Gloire seulement",
"Non : un site conquis est fermé",
"Oui, avec la même récompense au dé"
],
"a": 0,
"w": "Un Donjon conquis peut être refait, pour la Gloire seulement."
},
"cite-conquise": null,
"score": {
"de": "ruines-artefacts",
"q": "Vous jouez l'effet de base d'un Artefact. Où va-t-il ensuite ?",
"o": [
"Dans votre défausse, comme une carte normale",
"Il est retiré du jeu",
"Sous la pioche Artefacts"
],
"a": 0,
"w": "Effet de base : une carte normale. Seul l'effet amélioré le détruit."
},
"cite-seule": null,
"epreuve": null
};
/*/rap*/
