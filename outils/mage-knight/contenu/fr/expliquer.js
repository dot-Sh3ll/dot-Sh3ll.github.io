const EXPL={
ui:{ecran:'Écran {n} sur {t}',precedent:'Précédent',suivant:'Suivant',voirPlus:'Pour plus tard',voirAide:'Afficher l\'aide-mémoire',debut:'Revenir au début',
  aide:'Aide-mémoire',aideTitre:'Résumé de ce que vous pouvez faire en un tour',plus:'Pour plus tard',plusTitre:'Gardez-le pour plus tard',
  plusIntro:'Inutile d\'en parler avant le premier tour. Expliquez chaque point quand la partie le rencontre.',
  pleinEcran:'Plein écran',fleches:'Flèches du clavier pour avancer.',dire:'À dire',piege:'Piège à signaler'},
ecrans:[
{t:'Mage Knight en une phrase',
 dire:'« Vous incarnez un Mage Knight : vous explorez un monde inconnu, vous battez des ennemis et vous devenez de plus en plus puissant. Ce qui va vous permettre de monter de Niveau, ce sont les points de Gloire. Et il faut savoir que le plus Glorieux l\'emporte. Et la partie peut s\'arrêter plus tôt que prévu… je vous dirai pourquoi tout à la fin. »',
 html:`<h3>Comment gagner ?</h3><div class="trio"><div><h3>Explorer</h3><p>Chaque tuile révélée : +1 Gloire.</p></div><div><h3>Combattre</h3><p>Chaque ennemi vaincu rapporte de la Gloire.</p></div><div><h3>Le plus Glorieux</h3><p>l'emporte à la fin de la partie.</p></div></div>`},
{t:'Vos cartes font tout',
 dire:'« Dans Mage Knight, tout passe par vos cartes : avancer, recruter, attaquer, vous défendre. Vous commencez avec un Deck de 16 cartes et une main de 5. Chaque carte a deux effets : celui du haut, gratuit, et celui du bas, plus fort, mais qui coûte du mana. Et une carte dont vous n\'avez pas l\'usage n\'est jamais perdue : elle peut être jouée inclinée, c\'est-à-dire posée à l\'horizontale sur la table, pour vous rapporter 1 point de Mouvement, d\'Influence, d\'Attaque ou de Parade, au choix. »',
 html:`<p class="big1">Les effets de même nature s'additionnent : jouez autant de cartes que vous voulez.</p>
 <div class="trio"><div><h3>Effet de base</h3><p>En haut de la carte. Gratuit.</p></div><div><h3>Effet amélioré</h3><p>En bas. Un mana de la couleur de la carte.</p></div><div><h3>Inclinée</h3><p>1 Mouvement, 1 Influence, 1 Attaque ou 1 Parade.</p></div></div>`,
 pl:'Attention',
 piege:'Une carte ne sert qu\'une fois par tour, pour un seul de ses effets : la base, l\'amélioré, ou inclinée.'},
{t:'Le mana',
 dire:'« Le mana paie vos effets améliorés, et il doit être de la couleur demandée par la carte. Il y a trois moyens d\'avoir du mana : utiliser un dé Mana de la Source ; ou bien utiliser des Cristaux, que vous gagnerez et pourrez conserver pour plus tard ; ou bien encore des jetons de mana, à utiliser pendant votre tour. Pour les dés de la Source, vous ne pourrez en prendre qu\'un seul par tour. »',
 html:`<div class="trio"><div><h3>Dé de la Source</h3><p>Un seul par tour, relancé à la fin de votre tour.</p></div><div><h3>Cristal</h3><p>Il se garde. Trois par couleur au plus.</p></div><div><h3>Jeton</h3><p>Perdu à la fin du tour s'il n'a pas servi.</p></div></div>
 <p>Le mana or remplace n'importe quelle couleur fondamentale, le Jour seulement.</p>`,
 pl:'Petit piège à signaler',
 piege:'Deux effets améliorés dans le même tour ? Vous ne prenez pas deux dés de la Source : l\'autre mana doit venir d\'un Cristal, d\'un jeton ou d\'un effet.'},
{t:'Votre tour',
 dire:'« Pendant votre tour, vous pourrez faire deux choses : vous déplacer, si vous le voulez, puis faire une seule action. Les actions possibles : combattre un ennemi, interagir avec un lieu, ou entrer dans un site d\'aventures. Par contre, une fois votre action faite, vous ne pourrez plus bouger d\'un pas. Votre tour terminé, toutes les cartes jouées partent dans votre défausse, puis vous piochez jusqu\'à atteindre votre Limite de cartes en main, soit 5 cartes au départ. Si vous êtes blessé, au lieu de vous déplacer et de faire une action, vous pourrez aussi vous Reposer : je vous en parle quand on arrivera aux Blessures. »',
 html:`<div class="flow ligne"><div>Se déplacer<small>facultatif</small></div><span aria-hidden="true">→</span><div>Une seule action<small>combattre, interagir, site d'aventures</small></div><span aria-hidden="true">→</span><div>Fin du tour<small>défausser les cartes jouées, piocher jusqu'à la Limite</small></div></div>
 <div class="duo"><div><h3>Au moins une carte</h3><p>Chaque tour, vous jouez ou défaussez au moins une carte.</p></div><div><h3>Ou bien : se Reposer</h3><p>Ni déplacement ni action.</p></div></div>`,
 pl:'Petit piège à signaler',
 piege:'7 cartes en main pour une Limite de 5 ? Vous ne défaussez rien : vous ne piochez pas, c\'est tout.'},
{t:'Se déplacer et explorer',
 dire:'« Selon le terrain sur lequel vous vous déplacez, il vous en coûtera plus ou moins de points de Mouvement. Traverser une Plaine est relativement facile ; traverser un Désert, c\'est plus compliqué. Certains terrains sont plus ou moins faciles à traverser selon qu\'il fait Jour ou Nuit. Eh oui, dans Mage Knight, il y a un cycle Jour-Nuit. Mais rassurez-vous, ça ne change pas grand-chose : je vous en parlerai pendant la partie. Si votre Héros est au bord d\'une tuile, il est considéré comme au bord de la carte du monde : pour 2 points, il pourra révéler une nouvelle tuile, qui se placera à côté de la sienne. »',
 html:`<ul class="tags"><li>Plaine <b>2</b></li><li>Collines <b>3</b></li><li>Forêt <b>3</b></li><li>Terres désolées <b>4</b></li><li>Désert <b>5</b></li><li>Marais <b>5</b></li><li>Lac, montagne : infranchissables</li></ul>
 <p class="big1">Révéler une tuile : 2 points, depuis une case voisine de son emplacement. +1 Gloire.</p>`,
 pl:'Petit rappel',
 piege:'Il vous reste 2 points de Mouvement après votre action ? Trop tard : tout le Mouvement se fait avant l\'action, et les points non dépensés sont perdus en fin de tour.'},
{t:'Interagir et recruter',
 dire:'« Dans un Village ou un Monastère, votre action, c\'est d\'interagir. Vous jouerez des cartes pour gagner de l\'Influence, afin de recruter des Unités qui se battront pour vous, entre autres, ou d\'acheter des soins. Sachez que selon votre Réputation, vous aurez un petit bonus d\'Influence lors de vos interactions… ou un malus, si elle est mauvaise. Au Niveau 1, vous ne pouvez recruter qu\'une seule Unité. »',
 html:`<div class="duo"><div><h3>Recruter</h3><p>L'icône du site sur la carte de l'Unité, son coût en Influence, un jeton Commandement libre.</p></div><div><h3>Se soigner</h3><p>3 Influence le point de Soin au Village, 2 au Monastère.</p></div></div>`},
{t:'Les ennemis sur la carte',
 dire:'« Comme vous vous en doutez, le monde de Mage Knight regorge d\'ennemis. Vous pourrez par exemple rencontrer des Orques Maraudeurs, des ennemis errants : si vous vous en approchez de trop près, ils vous attaqueront, mais vous pouvez aussi choisir de les attaquer. Débarrasser une région de ses ennemis errants augmente votre Réputation : les Villages sont toujours heureux de se sentir un peu plus en sécurité. Il y a des lieux que vous pouvez traverser sans interagir avec eux, comme les Antres, les Donjons ou les Ruines. Par contre, vous ne pourrez pas entrer dans une Forteresse ou une Tour de Mage sans qu\'elle se défende. Et si vaincre des ennemis errants vous fait gagner de la Réputation, vous imaginez bien qu\'attaquer une Forteresse ou une Tour de Mage vous en fait perdre. »',
 html:`<div class="trio"><div><h3>Ennemis errants</h3><p>Attaquez-les depuis une case voisine : c'est votre action. Vaincus : gain de Réputation.</p></div><div><h3>Antre, Donjon, Ruines</h3><p>Vous pouvez les traverser sans combattre.</p></div><div><h3>Forteresse, Tour de Mage</h3><p>Y entrer lance l'assaut : −1 Réputation.</p></div></div>`,
 pl:'Attention',
 piege:'Passer d\'une case voisine des Orques Maraudeurs à une autre case voisine d\'eux les provoque : ils attaquent, et votre Mouvement s\'arrête. Explorer depuis une case voisine, en revanche, ne les provoque pas.'},
{t:'Le combat en quatre phases',
 dire:'« Un combat se déroule toujours en quatre phases, et dans cet ordre. D\'abord, vous pouvez attaquer à distance. Si l\'ennemi n\'est pas vaincu lors de cette phase, il riposte : vous devrez alors soit parer, soit encaisser les Dégâts. Et enfin, ce sera à vous d\'attaquer avec tout ce qui vous reste : toutes vos Attaques comptent, y compris celles à Distance et de Siège. Il y a quelques subtilités, comme les attaques de Feu et de Glace, et quelques capacités que peuvent avoir les ennemis, mais ça, je vous l\'expliquerai quand on en rencontrera un. »',
 html:`<ol class="steps etiq"><li data-l="Phase 1"><b>Distance et Siège</b> : seules ces Attaques comptent.</li><li data-l="Phase 2"><b>Parade</b> : égaler ou dépasser l'Attaque de l'ennemi.</li><li data-l="Phase 3"><b>Dégâts</b> : un ennemi ni vaincu ni paré vous frappe.</li><li data-l="Phase 4"><b>Attaque</b> : toutes vos Attaques comptent. Atteignez son Armure en une seule attaque.</li></ol>
 <p>Pour chaque ennemi vaincu, le gain de Gloire se marque aussitôt.</p>`,
 pl:'Petit piège à signaler',
 piege:'Si vous ne parez pas totalement une attaque, vous prenez l\'intégralité de ses Dégâts. C\'est tout ou rien.'},
{t:'Blessures, Repos et Soin',
 dire:'« Vous n\'avez pas réussi à parer une attaque ? Alors, selon votre Armure, les Dégâts reçus vous infligeront plus ou moins de cartes Blessure, qui arrivent dans votre main. Une Blessure ne se joue pas, ne s\'incline pas et ne se défausse pas en fin de tour : c\'est une place perdue dans votre main. Vous vous souvenez, je vous avais parlé du Repos, qui remplace votre tour ? Eh bien, au lieu de vous déplacer et d\'agir, vous pouvez défausser une carte normale pour défausser autant de Blessures que vous voulez. Mais attention, elles ne sont que défaussées, pas détruites : elles reviendront. Pour vous en débarrasser une bonne fois pour toutes, il va vous falloir vous soigner. Le Soin d\'une Unité et celui de votre Héros se gèrent un peu différemment, mais je vous l\'expliquerai le moment venu, pendant la partie. »',
 html:`<div class="trio"><div><h3>Une Unité encaisse</h3><p>Elle absorbe autant de Dégâts que son Armure, et devient Blessée.</p></div><div><h3>Repos</h3><p>Une carte normale et autant de Blessures que vous voulez, dans votre défausse.</p></div><div><h3>Soin</h3><p>Il retire une Blessure pour de bon. Jamais pendant un combat.</p></div></div>`,
 pl:'Attention',
 piege:'Dégâts et Blessures sont deux choses différentes. Le petit calcul du nombre de Blessures après des Dégâts, je vous l\'expliquerai le moment venu.'},
{t:'La fin d\'une Manche',
 dire:'« Quand votre Deck est vide, vous ne remélangez pas votre défausse pour vous refaire une pioche. Dans Mage Knight, quand votre Deck est vide au début de votre tour, vous pouvez annoncer la fin de la Manche : chacun des autres joueurs fait alors un dernier tour. Ensuite, et seulement à ce moment-là, tout le monde remélange toutes ses cartes, Blessures comprises… et le Jour devient Nuit. »',
 html:`<div class="trio"><div><h3>Deck vide</h3><p>Au début de votre tour, vous pouvez décider de le passer pour mettre fin à la Manche. Si votre main est vide aussi, vous devez annoncer la fin de la Manche.</p></div><div><h3>Nouvelle Manche</h3><p>Toutes vos cartes sont remélangées, Blessures comprises. Le Jour devient Nuit.</p></div><div><h3>Cartes Tactique</h3><p>Chaque Manche, le moins Glorieux choisit en premier ; le plus petit numéro joue d'abord.</p></div></div>`,
 pl:'Petit piège à signaler',
 piege:'Vous ne jouez pas votre tour avant d\'annoncer la fin de la Manche : l\'annonce le remplace entièrement.'},
{t:'La fin de la partie',
 dire:'« Je vous avais dit que la partie pouvait s\'arrêter plus tôt que prévu. Eh bien voilà : c\'est le scénario qui fixe le nombre de Manches, mais aussi ce qui met fin à la partie. Dans la Mission de Reconnaissance, par exemple, c\'est quand la tuile de la Cité est révélée : chacun joue alors un dernier tour, et c\'est fini. Dans un scénario de conquête, c\'est quand la Cité a été conquise. Et si l\'objectif du scénario n\'est pas atteint dans le nombre de Manches prévu ? La partie s\'arrête quand même à la fin de la dernière Manche. En compétitif, on compte les points, et le plus Glorieux l\'emporte. En coopération, l\'équipe gagne ou perd ensemble : objectif manqué, tout le monde perd. »',
 html:`<div class="trio"><div><h3>Le scénario décide</h3><p>Le nombre de Manches et ce qui met fin à la partie.</p></div><div><h3>Mission de Reconnaissance</h3><p>Tuile Cité révélée : chacun joue un dernier tour.</p></div><div><h3>Scénario de conquête</h3><p>Quand la Cité a été conquise.</p></div></div>
 <p>Votre score est égal à votre Gloire, plus les différents Hauts Faits que vous aurez accomplis.</p>`}],
plus:[
['Activer une Unité (Épuisée jusqu\'à la fin de la Manche, elle peut encore encaisser des Dégâts)','À la première Unité recrutée.'],
['Soigner une Unité','Au premier Soin d\'une Unité Blessée.'],
['Le calcul des Blessures (une par tranche d\'Armure, arrondi au supérieur)','Aux premiers Dégâts encaissés.'],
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
<div><h3>Fin de partie</h3><ul><li>Fixée par le scénario (Reconnaissance : tuile Cité révélée, puis un dernier tour), sinon fin de la dernière Manche.</li><li>Gloire + Hauts Faits.</li></ul></div>`
};
