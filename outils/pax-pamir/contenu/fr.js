/* Pax Pamir (seconde édition) : résumé stratégique de Paul Moussard (« Shell »), en français.
   Une partie = un onglet. Vouvoiement, pas de point-virgule. « Rivière » = le marché de cartes. */
const GUIDE = {
intro: "Ce guide ne reprend pas les règles. Il rassemble les questions à vous poser à chaque tour, les cartes et les actions à surveiller, et ce qu'il faut savoir des coalitions et des régions.",
parties: [
{id: "tour", onglet: "Votre tour", titre: "Les bonnes questions à chaque tour", html: `
<h2>Les questions fondamentales à vous poser au début de votre tour</h2>
<ol>
  <li><b>Si aucune coalition n'est dominante, suis-je celui qui a posé le plus de cylindres ?</b><br>Sinon, trouvez un moyen d'en poser.</li>
  <li><b>Ma coalition est-elle dominante ?</b><br>Sinon, trouvez un moyen d'ajouter des blocs d'armées ou de routes.</li>
  <li><b>Si ma coalition est dominante, suis-je le plus influent ?</b><br>Sinon, jouez des patriotes, trahissez des cartes qui donnent une récompense ou achetez des cadeaux.</li>
  <li><b>Si je ne peux rien faire pour améliorer ma situation, comment gêner le joueur le mieux placé pour gagner ?</b></li>
</ol>
<h2>Quelles actions doivent attirer votre attention ?</h2>
<div class="fiche">
<h3>Taxer</h3><p>N'oubliez jamais de vérifier si vous ne pouvez pas taxer directement un autre joueur plutôt que le marché. Petit rappel de règle : pour cela, vous devez dominer une région où un autre joueur a, dans sa cour, une carte de cette région.</p>
<h3>Bataille</h3><p>Elle permet de retirer des blocs, ce qui est pratique pour la domination de coalition, ou de faire combattre des espions pour mettre fin à des prises d'otages.</p>
<h3>Mouvement</h3><p>Une action stratégiquement importante, car c'est elle qui vous permet d'aller chercher vos cibles.</p>
<h3>Trahir</h3><p>Pratique pour retirer des politiques gênants ou des cartes fortes de la cour de vos adversaires.</p>
<h3>Construire</h3><p>Un moyen sûr et rapide de creuser l'écart dans la domination de coalition.</p>
<h3>Cadeau</h3><p>Un moyen sûr et rapide de creuser l'écart d'influence.</p>
</div>
<div class="encadre"><b>En règle générale</b><p>Plus une carte vous permet de répéter la même action, plus elle est intéressante. Une carte avec un déplacement de 3 est forte, par exemple, car elle vous fait faire 3 mouvements pour une seule action principale, quand d'autres cartes ne proposent qu'un seul déplacement.</p></div>`},

{id: "cartes", onglet: "Cartes et rivière", titre: "Les cartes et la rivière", html: `
<h2>Reach et Momentum, qu'est-ce que c'est ?</h2>
<p><b>Le Reach</b>, c'est votre capacité à étendre vos moyens : augmenter le nombre de cartes que vous pouvez garder en main, le nombre de cartes de votre cour, l'argent dont vous disposez (gardez toujours quelques roupies)…</p>
<p><b>Le Momentum</b>, c'est votre capacité à changer le cours du jeu de manière marquante. Pour cela, gardez des mains à forte valeur stratégique, donc à fort Momentum. Par exemple, une carte patriote d'une autre coalition pour changer soudainement de camp, une carte qui pose beaucoup de blocs d'un coup (la Compagnie des Indes, qui pose 3 routes) ou une carte qui change le secteur favorisé.</p>

<h2>Quelles cartes doivent attirer votre attention ?</h2>
<p>Les cartes à fort Momentum, mais aussi les cartes Évènement ! Il y en a forcément 6 dans chaque partie, et toutes peuvent changer le Momentum de la partie de manière significative si le contexte s'y prête. Si vous oubliez qu'une carte Évènement sera défaussée à la fin de votre tour, vous risquez d'être lourdement sanctionné, vous ou votre coalition, jusqu'au prochain contrôle de domination.</p>
<p>Bien évidemment, les cartes de contrôle de domination sont les plus importantes. Gardez en permanence une idée de qui pourra les déclencher, quand et comment, pour ne pas être pris par surprise.</p>
<div class="encadre rouge"><b>N'oubliez pas !</b><p>Elles peuvent arriver dès le deuxième tiers de la partie, et à partir du milieu de la partie, deux d'entre elles peuvent tout à fait apparaître en même temps, ce qui déclenche aussitôt un contrôle de domination.</p></div>

<h2>Quels réflexes avoir quand vous lisez la rivière ?</h2>
<p>Quand vous regardez la rivière, surveillez plusieurs points :</p>
<ol>
  <li><b>Combien y a-t-il de patriotes de chaque coalition ?</b> Cela vous montre la coalition favorisée, et vous pouvez décider de la rejoindre si vous êtes en début de partie.</li>
  <li><b>Combien de cartes sont ciblées par des récompenses de coalition ?</b> À défaut de patriotes, choisir le camp qui propose le plus de cibles de récompense peut être un argument indirect pour choisir sa coalition en début de partie, ou pour anticiper un changement de coalition en cours de jeu.</li>
  <li><b>Combien de cartes changent le secteur favorisé ?</b> S'il y en a peu, le secteur en place va durer, et vous pouvez choisir les cartes de votre cour en conséquence pour maximiser les actions bonus.</li>
</ol>`},

{id: "coalitions", onglet: "Les coalitions", titre: "Les trois coalitions", html: `
<p>Les grandes lignes à retenir sur les trois coalitions.</p>
<div class="fiche">
<h3>Les Afghans</h3>
<p>Ils ont 7 cartes patriotes, c'est la coalition la moins représentée. Ce sont pourtant souvent les patriotes les plus intéressants. Ils sont surtout tournés vers le secteur politique, ce qui leur permet de dominer assez facilement les régions.</p>
<p>Le prix à payer, c'est qu'ils sont sensibles à la règle de Renversement : si toutes les tribus d'une région sont éliminées par des armées ennemies, les patriotes politiques de cette région sont aussi défaussés de la cour des joueurs.</p>
<p>C'est une coalition dans laquelle les joueurs investissent souvent, avec des cadeaux entre autres, pour être les plus influents quand elle compte plus d'un joueur. Elle est donc difficile à quitter, même quand il le faudrait. À l'inverse, elle est difficile à rejoindre, car les nouveaux venus doivent lutter contre des joueurs souvent déjà bien influents.</p>
<p>Géographiquement, les Afghans préfèrent la région de Kabul.</p>
<h3>Les Russes</h3>
<p>Ils ont 10 cartes patriotes. Tournés vers l'espionnage, ils n'ont pas forcément beaucoup d'armées pour dominer sur le terrain. Ce manque de poids militaire est compensé par le nombre de cylindres joués : les loyalistes russes posent beaucoup d'espions et tirent ainsi leur épingle du jeu.</p>
<p>Géographiquement, les Russes préfèrent la Transcaspie et la Perse.</p>
<h3>Les Anglais</h3>
<p>Ils ont 13 cartes patriotes, ce qui fait d'eux la coalition la plus représentée. Bien qu'ils aient le plus de patriotes, ce sont aussi souvent les moins intéressants.</p>
<p>Tournés vers le militaire, beaucoup de leurs patriotes posent des armées anglaises (ce que les Afghans ne font presque pas, et les Russes peu). Les Anglais sont donc la coalition la plus prompte à l'emporter lors des contrôles de domination ! Il est rare de voir une partie sans eux dans l'équation, tant ils sont facilement présents sur le terrain.</p>
<p>Il y a pourtant un petit revers à la médaille. Comme il y a beaucoup de patriotes anglais, il est facile de rejoindre cette coalition et d'y devenir rapidement influent !</p>
<p>Géographiquement, les Anglais sont à l'aise au Punjab et à Kandahar.</p>
</div>`},

{id: "regions", onglet: "Les régions", titre: "Les régions et leurs cartes", html: `
<p>Les autres cartes sont dites de région. Voici ce que chaque région vous propose.</p>
<div class="fiche">
<h3>La Transcaspie</h3><p>Elle donne souvent accès à l'action Bataille et à la pose de tribus politiques, dans un contexte où dominent les espions et les patriotes russes. Elle propose quelques cartes militaires fortes. C'est donc une région active, que les guerres sur le terrain peuvent rendre assez mouvementée.</p>
<h3>La Perse</h3><p>Elle change régulièrement le secteur favorisé. C'est aussi un vrai nid d'espions, et la région qui propose le plus d'effets de levier économiques. Elle donne assez souvent accès aux actions Construire et Bataille. Bien qu'elle soit le second fief des Russes, c'est une région avec un bon mélange de patriotes de tous bords.</p>
<h3>Hérat</h3><p>C'est la région qui compte le moins de cartes (14). Elle sert de plaque tournante aux déplacements des troupes, grâce à ses nombreuses cartes qui posent des routes et à sa position très centrale, avec 4 frontières communes. Comme elle a beaucoup de cartes économiques, elle offre un bel éventail d'actions bonus quand ce secteur est favorisé. Une région somme toute assez tranquille, que les armées traversent de temps en temps.</p>
<h3>Kabul</h3><p>C'est la région préférée des Afghans, avec beaucoup de patriotes qui en sont originaires. Le secteur économique la favorise, et elle profite de cartes qui posent des routes et des espions, ainsi que d'actions Construire. Autrement dit, elle a ce qu'il faut pour bâtir une armée, la déployer et, en même temps, poser des espions pour protéger ses politiques. Elle a en revanche peu de réactivité militaire, et des politiques un peu vulnérables au départ.</p>
<h3>Kandahar</h3><p>Elle propose souvent les actions Construire et des effets de levier économiques. C'est aussi l'un des deux terrains de jeu favoris des Anglais, avec leurs nombreux patriotes dans la région. Les roupies des effets de levier et la construction d'armées ou de routes s'y complètent donc bien.</p>
<div class="encadre"><b>Petit rappel</b><p>Si une carte avec un effet de levier est défaussée de la cour d'un joueur, il doit rendre 2 roupies à la banque.</p></div>
<h3>Le Punjab</h3><p>C'est LA région la plus riche en occasions (21 cartes). C'est le deuxième fief des patriotes anglais, et elle propose régulièrement des batailles, des trahisons, des déplacements, des changements de secteur favorisé, des cadeaux, des poses d'armées… C'est une région qui peut très vite bouillonner dans plusieurs secteurs. S'installer au Punjab est toujours un peu risqué quand on n'est pas anglais, mais loin d'être impossible ! Préparez-vous à en découdre sur le terrain.</p>
</div>`}
]
};
