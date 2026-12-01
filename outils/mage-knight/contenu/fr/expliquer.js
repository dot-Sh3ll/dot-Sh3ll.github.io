const EXPL={
ui:{ecran:'Écran {n} sur {t}',precedent:'Précédent',suivant:'Suivant',voirPlus:'Pour plus tard',voirAide:'Afficher l\'aide-mémoire',debut:'Revenir au début',
  aide:'Aide-mémoire',aideTitre:'Résumé de ce que vous pouvez faire en un tour',plus:'Pour plus tard',plusTitre:'Gardez-le pour plus tard',
  plusIntro:'Inutile d\'en parler avant le premier tour. Expliquez chaque point quand la partie le rencontre.',
  pleinEcran:'Plein écran',fleches:'Flèches du clavier pour avancer.',dire:'À dire',piege:'Piège à signaler'},
ecrans:[
{t:'Mage Knight en une phrase',
 dire:'« Vous incarnez un Mage Knight : vous explorez un monde inconnu, vous battez des ennemis et vous devenez de plus en plus puissant. Ce soir, on joue la Mission de Reconnaissance, en 3 Manches. Le plus Glorieux l\'emporte, et la Gloire, c\'est aussi ce qui vous fait monter de Niveau. Et la partie peut s\'arrêter plus tôt que prévu… je vous dirai pourquoi tout à la fin. »',
 html:`<h3>Comment gagner ?</h3><div class="trio"><div><h3>Explorer</h3><p>Chaque tuile révélée : +1 Gloire.</p></div><div><h3>Combattre</h3><p>Chaque ennemi vaincu rapporte de la Gloire.</p></div><div><h3>Le plus Glorieux</h3><p>l'emporte à la fin de la partie.</p></div></div>`},
{t:'Vos cartes font tout',
 dire:'« Dans Mage Knight, tout passe par vos cartes : avancer, convaincre, attaquer, vous défendre. Vous commencez avec un Deck de 16 cartes et une main de 5. Chaque carte a deux effets : celui du haut, gratuit, et celui du bas, plus fort, mais qui coûte du mana. Et une carte dont vous n\'avez pas l\'usage n\'est jamais perdue : inclinée, posée à l\'horizontale, elle vaut quand même 1 point : de Mouvement, d\'Influence, d\'Attaque ou de Parade, au choix. »',
 html:`<p class="big1">Les effets de même nature s'additionnent : jouez autant de cartes que vous voulez.</p>
 <div class="trio"><div><h3>Effet de base</h3><p>En haut de la carte. Gratuit.</p></div><div><h3>Effet amélioré</h3><p>En bas. Un mana de la couleur de la carte.</p></div><div><h3>Inclinée</h3><p>1 Mouvement, 1 Influence, 1 Attaque ou 1 Parade.</p></div></div>`,
 pl:'Attention',
 piege:'Une carte ne sert qu\'une fois par tour, pour un seul de ses effets : la base, l\'amélioré, ou inclinée.'},
{t:'Le mana',
 dire:'« Le mana paie vos effets améliorés, et il doit être de la couleur de la carte : rouge, bleu, blanc ou vert. Sur la table, la Source : des dés Mana. Et là, petite frustration : vous n\'y prenez qu\'un seul dé par tour. Alors chaque Cristal que vous gagnez, gardez-le précieusement : c\'est votre réserve à vous. »',
 html:`<div class="trio"><div><h3>Source</h3><p>Un seul dé par tour, relancé à la fin de votre tour.</p></div><div><h3>Jeton</h3><p>Perdu à la fin du tour s'il n'a pas servi.</p></div><div><h3>Cristal</h3><p>Il se garde. Trois par couleur au plus.</p></div></div>
 <p>Le mana or remplace n'importe quelle couleur fondamentale, le Jour seulement.</p>`,
 pl:'Petit piège à signaler',
 piege:'Deux effets améliorés dans le même tour ? Vous ne prenez pas deux dés de la Source : l\'autre mana doit venir d\'un Cristal, d\'un jeton ou d\'un effet.'},
{t:'Votre tour',
 dire:'« Votre tour tient en trois temps. D\'abord vous vous déplacez, si vous voulez. Ensuite, une seule action : combattre, interagir avec un lieu, ou entrer dans un site d\'aventures. Et une fois votre action faite, vous ne bougez plus d\'un pas. Enfin, vous rangez : les cartes jouées partent dans votre défausse, et vous piochez jusqu\'à votre Limite de cartes en main, 5 au départ. Si vous êtes mal en point, vous pouvez aussi vous Reposer à la place : je vous en parle quand on arrivera aux Blessures. »',
 html:`<div class="flow"><div>Se déplacer<small>facultatif</small></div><span aria-hidden="true">→</span><div>Une seule action<small>combattre, interagir, site d'aventures</small></div><span aria-hidden="true">→</span><div>Fin du tour<small>défausser les cartes jouées, piocher jusqu'à la Limite</small></div></div>
 <div class="duo"><div><h3>Au moins une carte</h3><p>Chaque tour, vous jouez ou défaussez au moins une carte.</p></div><div><h3>Ou bien : se Reposer</h3><p>Ni déplacement ni action.</p></div></div>`,
 pl:'Petit piège à signaler',
 piege:'7 cartes en main pour une Limite de 5 ? Vous ne défaussez rien : vous ne piochez pas, c\'est tout.'},
{t:'Se déplacer et explorer',
 dire:'« Chaque terrain a son prix en points de Mouvement : la Plaine est bon marché, le Marais vous engloutit, et le lac et la montagne sont infranchissables. Au bord de la carte, il y a l\'inconnu : pour 2 points, depuis une case voisine, vous révélez une nouvelle tuile. Et vous vous souvenez de la Gloire ? Ici, chaque tuile révélée vous en rapporte 1. Alors, explorez ! »',
 html:`<ul class="tags"><li>Plaine <b>2</b></li><li>Collines <b>3</b></li><li>Forêt <b>3</b></li><li>Terres désolées <b>4</b></li><li>Désert <b>5</b></li><li>Marais <b>5</b></li><li>Lac, montagne : infranchissables</li></ul>
 <p class="big1">Révéler une tuile : 2 points, depuis une case voisine de son emplacement. +1 Gloire.</p>
 <p>Vous alternez librement déplacements et explorations.</p>`,
 pl:'Petit rappel',
 piege:'Il vous reste 2 points de Mouvement après votre action ? Trop tard : tout le Mouvement se fait avant l\'action, et les points non dépensés sont perdus en fin de tour.'},
{t:'Interagir et recruter',
 dire:'« Dans un Village ou un Monastère, votre action, c\'est d\'interagir. Vous jouez des cartes pour leur Influence, et vous achetez : des Unités, qui se battent avec vous et encaissent les coups à votre place, ou du Soin. Votre Réputation entre alors en jeu : elle modifie votre Influence. Et pour l\'instant, vous n\'avez de place que pour une seule Unité. »',
 html:`<div class="trio"><div><h3>Recruter</h3><p>L'icône du site sur la carte de l'Unité, son coût en Influence, un jeton Commandement libre.</p></div><div><h3>Se soigner</h3><p>3 Influence le point de Soin au Village, 2 au Monastère.</p></div><div><h3>Activer une Unité</h3><p>Elle est Épuisée jusqu'à la fin de la Manche.</p></div></div>
 <p>Réputation : appliquée une seule fois par tour. Dans ce scénario, pas d'Unités d'Élite.</p>`,
 pl:'Attention',
 piege:'Vos Villageois sont Épuisés ? Ils peuvent encore encaisser des Dégâts. C\'est une Unité Blessée qui ne peut plus ni agir ni encaisser.'},
{t:'Les ennemis sur la carte',
 dire:'« Le monde n\'est pas vide. Des Orques Maraudeurs campent sur la carte : depuis une case voisine, vous pouvez les défier, et c\'est votre action. Mais vous pouvez aussi les provoquer sans le vouloir. Et puis il y a les lieux : une Forteresse ou une Tour de Mage se défend dès que vous y entrez, alors qu\'un Antre, un Donjon ou des Ruines, vous pouvez toujours les traverser sans combattre. Les jetons Ennemi rouges et blancs sont les plus dangereux. »',
 html:`<div class="duo"><div><h3>Ennemis errants</h3><p>Défiez-les depuis une case voisine : c'est votre action. Leur case est interdite tant qu'ils ne sont pas vaincus.</p></div><div><h3>Sites</h3><p>Forteresse, Tour de Mage : y entrer lance l'assaut, −1 Réputation. Antre, Donjon, Ruines : vous pouvez toujours les ignorer.</p></div></div>`,
 pl:'Attention',
 piege:'Passer d\'une case voisine des Orques Maraudeurs à une autre case voisine d\'eux les provoque : ils attaquent, et votre Mouvement s\'arrête. Explorer depuis une case voisine, en revanche, ne les provoque pas.'},
{t:'Le combat en quatre phases',
 dire:'« Un combat, c\'est toujours quatre phases, dans cet ordre. D\'abord, vous pouvez frapper de loin : un ennemi vaincu là ne riposte pas. Ensuite, il attaque : soit vous parez, soit vous encaissez. Et enfin, vous frappez avec tout ce qui vous reste. Le Feu, la Glace et les capacités des ennemis, je vous les expliquerai au premier ennemi qui en a. »',
 html:`<ol class="steps etiq"><li data-l="Phase 1"><b>Distance et Siège</b> : seules ces Attaques comptent.</li><li data-l="Phase 2"><b>Parade</b> : égalez ou dépassez son Attaque.</li><li data-l="Phase 3"><b>Dégâts</b> : un ennemi ni vaincu ni paré vous frappe.</li><li data-l="Phase 4"><b>Attaque</b> : toutes vos Attaques comptent. Atteignez son Armure en une seule attaque.</li></ol>
 <p class="big1">Ce qu'il faut retenir : c'est tout ou rien, et rien ne se reporte d'une phase à l'autre.</p>
 <p>Ennemi errant vaincu : sa Gloire se marque aussitôt, et vous restez où vous êtes.</p>`,
 pl:'Petit piège à signaler',
 piege:'Parade 3 contre Attaque 4, ce n\'est pas 1 Dégât : la Parade ne réduit rien, vous en prenez 4. Et 3 points en phase 1 plus 3 en phase 4 ne font pas 6 contre une Armure de 5 : rien ne se reporte.'},
{t:'Blessures, Repos et Soin',
 dire:'« Et si vous n\'avez pas paré ? Les Dégâts deviennent des cartes Blessure, qui arrivent dans votre main. Une Blessure ne se joue pas, ne s\'incline pas et ne se défausse pas en fin de tour : c\'est une place perdue dans votre main. Vous vous souvenez, je vous avais parlé du Repos ? Le voilà : au lieu de vous déplacer et d\'agir, vous défaussez une carte normale et autant de Blessures que vous voulez. Mais attention, elles reviendront. Pour vous en débarrasser pour de bon, il faut du Soin. »',
 html:`<p class="big1">Une Blessure par tranche d'Armure, arrondi au supérieur.</p>
 <div class="trio"><div><h3>Une Unité encaisse</h3><p>Elle absorbe autant de Dégâts que son Armure, et devient Blessée.</p></div><div><h3>Repos</h3><p>Une carte normale et autant de Blessures que vous voulez, dans votre défausse.</p></div><div><h3>Soin</h3><p>Il retire une Blessure pour de bon. Jamais pendant un combat.</p></div></div>`,
 pl:'Attention',
 piege:'L\'Armure ne se soustrait pas : 5 Dégâts contre une Armure de 2, ce n\'est pas 3 Dégâts, ce sont 3 Blessures.'},
{t:'La Manche : votre Deck ne se remélange pas',
 dire:'« Chose que je ne vous ai pas encore dite : quand votre Deck est vide, vous ne remélangez pas votre défausse. Les cartes jouées ne reviendront qu\'à la Manche suivante. Quand votre Deck est vide au début de votre tour, vous pouvez annoncer la fin de la Manche : chacun des autres joue alors un dernier tour. Ensuite, tout le monde remélange toutes ses cartes, Blessures comprises… et le Jour devient Nuit. »',
 html:`<div class="trio"><div><h3>Deck vide</h3><p>Au début de votre tour : vous pouvez annoncer la fin de la Manche. Main vide aussi : vous devez.</p></div><div><h3>Nouvelle Manche</h3><p>Toutes vos cartes sont remélangées, Blessures comprises. Le Jour devient Nuit.</p></div><div><h3>Cartes Tactique</h3><p>Chaque Manche, le moins Glorieux choisit en premier ; le plus petit numéro joue d'abord.</p></div></div>`,
 pl:'Petit piège à signaler',
 piege:'Vous ne jouez pas votre tour avant d\'annoncer la fin de la Manche : l\'annonce le remplace entièrement.'},
{t:'La fin de la partie',
 dire:'« Je vous avais dit que la partie pouvait s\'arrêter plus tôt que prévu. Eh bien voilà : quelque part dans les tuiles à explorer se cache une Cité. Dans ce scénario, on n\'y entre pas… mais dès que sa tuile est révélée, chacun joue un dernier tour, et c\'est fini. Sinon, la partie s\'arrête au bout des 3 Manches. »',
 html:`<div class="trio"><div><h3>La tuile Cité</h3><p>Révélée : chacun joue un dernier tour. On n'entre pas dans la Cité.</p></div><div><h3>3 Manches</h3><p>Jour et Nuit en alternance.</p></div><div><h3>Le score</h3><p>Votre Gloire, plus les Hauts Faits de la carte de Score.</p></div></div>`}],
plus:[
['Les cartes Tactique, une par une','Au moment de les choisir, au début de chaque Manche.'],
['Monter de Niveau','Au premier Niveau franchi, à 3 de Gloire.'],
['Ce que la Nuit change','Quand le Jour devient Nuit, à la deuxième Manche.'],
['Capacités des ennemis, Feu, Glace et Résistances','Au premier ennemi qui en a : on lit son jeton ensemble.'],
['L\'assaut d\'une Forteresse ou d\'une Tour de Mage','Avant le premier assaut.'],
['Combattre plusieurs ennemis','Quand un combat en réunit plusieurs.'],
['Assommé','Quand quelqu\'un risque autant de Blessures que sa Limite de cartes en main.'],
['La Retraite forcée','Quand quelqu\'un va finir son tour sur une case non sécurisée.'],
['Mine de Cristal, Clairière Magique, Antre, Donjon, Ruines','À leur découverte.'],
['Sorts et Artefacts','À la première récompense ou au premier achat.'],
['Revenir sur un choix','Au premier « attendez, je reprends ».'],
['En solo : 4 Manches et le joueur Fantôme','Seulement si vous jouez seul.']],
aide:`<div><h3>Votre tour</h3><ul><li>Se déplacer (facultatif), puis une seule action, puis la fin du tour.</li><li>Ou se Reposer.</li><li>Au moins une carte jouée ou défaussée.</li></ul></div>
<div><h3>Cartes</h3><ul><li>Effet de base gratuit, amélioré contre un mana de sa couleur.</li><li>Inclinée = 1 Mouvement, Influence, Attaque ou Parade.</li></ul></div>
<div><h3>Mana</h3><ul><li>1 dé de la Source par tour.</li><li>Jetons perdus en fin de tour ; Cristaux gardés (3 par couleur).</li><li>Or = toute couleur fondamentale, le Jour.</li></ul></div>
<div><h3>Terrains (Jour)</h3><ul><li>Plaine 2 · Collines 3 · Forêt 3</li><li>Terres désolées 4 · Désert 5 · Marais 5</li><li>Révéler une tuile : 2 (+1 Gloire).</li></ul></div>
<div><h3>Combat</h3><ul><li>Distance et Siège → Parade → Dégâts → Attaque.</li><li>Tout ou rien : l'Armure en une seule attaque.</li></ul></div>
<div><h3>Blessures</h3><ul><li>1 par tranche d'Armure, arrondi au supérieur.</li><li>Repos : dans la défausse, elles reviennent. Soin : retirées.</li></ul></div>
<div><h3>Fin de Manche</h3><ul><li>Deck vide au début de votre tour : vous pouvez l'annoncer.</li><li>Les autres jouent un dernier tour.</li></ul></div>
<div><h3>Fin de partie</h3><ul><li>3 Manches, ou tuile Cité révélée : un dernier tour pour chacun.</li><li>Gloire + Hauts Faits.</li></ul></div>`
};

EXPL.chantier={k:'En cours de rédaction',t:'Section en chantier',p:'Ce mode est en cours de rédaction. Revenez bientôt !'};
