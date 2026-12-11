/* Pax Pamir (seconde édition) : résumé stratégique de Paul Moussard, en français.
   chap = chapitres du sommaire, chacun fait d'étapes {id, t, html} ; le dernier chapitre est le quiz final (quiz : {q, o, x, e}, bonne réponse en premier, e = étape à revoir).
   Vouvoiement, pas de point-virgule. */
const GUIDE = {
 "intro": "Ce guide ne reprend pas les règles. Il rassemble les questions à vous poser à chaque tour, les cartes et les actions à surveiller, et ce qu'il faut savoir des coalitions et des régions.",
 "chap": [
  {
   "id": "tour",
   "t": "Votre tour",
   "etapes": [
    {
     "id": "questions",
     "t": "Les questions fondamentales à vous poser au début de votre tour",
     "html": "<ol>\n  <li><b>Si aucune coalition n'est dominante, suis-je celui qui a posé le plus de cylindres ?</b><br>Sinon, trouvez un moyen d'en poser.</li>\n  <li><b>Ma coalition est-elle dominante ?</b><br>Sinon, trouvez un moyen d'ajouter des blocs d'armées ou de routes.</li>\n  <li><b>Si ma coalition est dominante, suis-je le plus influent ?</b><br>Sinon, jouez des patriotes, trahissez des cartes qui donnent une récompense ou achetez des cadeaux.</li>\n  <li><b>Si je ne peux rien faire pour améliorer ma situation, comment gêner le joueur le mieux placé pour gagner ?</b></li>\n</ol>"
    },
    {
     "id": "actions",
     "t": "Quelles actions doivent attirer votre attention ?",
     "html": "<div class=\"fiche\">\n<h3>Taxer</h3><p>N'oubliez jamais de vérifier si vous ne pouvez pas taxer directement un autre joueur plutôt que le marché. Petit rappel de règle : pour cela, vous devez dominer une région où un autre joueur a, dans sa cour, une carte de cette région.</p>\n<h3>Bataille</h3><p>Elle permet de retirer des blocs, ce qui est pratique pour la domination de coalition, ou de faire combattre des espions pour mettre fin à des prises d'otages.</p>\n<h3>Mouvement</h3><p>Une action stratégiquement importante, car c'est elle qui vous permet d'aller chercher vos cibles.</p>\n<h3>Trahir</h3><p>Pratique pour retirer des politiques gênants ou des cartes fortes de la cour de vos adversaires.</p>\n<h3>Construire</h3><p>Un moyen sûr et rapide de creuser l'écart dans la domination de coalition.</p>\n<h3>Cadeau</h3><p>Un moyen sûr et rapide de creuser l'écart d'influence.</p>\n</div>\n<div class=\"encadre\"><b>En règle générale</b><p>Plus une carte vous permet de répéter la même action, plus elle est intéressante. Une carte avec un déplacement de 3 est forte, par exemple, car elle vous fait faire 3 mouvements pour une seule action principale, quand d'autres cartes ne proposent qu'un seul déplacement.</p></div>"
    }
   ]
  },
  {
   "id": "cartes",
   "t": "Les cartes et la rivière",
   "etapes": [
    {
     "id": "reach-momentum",
     "t": "Reach et Momentum, qu'est-ce que c'est ?",
     "html": "<p><b>Le Reach</b>, c'est votre capacité à étendre vos moyens : augmenter le nombre de cartes que vous pouvez garder en main, le nombre de cartes de votre cour, l'argent dont vous disposez (gardez toujours quelques roupies)…</p>\n<p><b>Le Momentum</b>, c'est votre capacité à changer le cours du jeu de manière marquante. Pour cela, gardez des mains à forte valeur stratégique, donc à fort Momentum. Par exemple, une carte patriote d'une autre coalition pour changer soudainement de camp, une carte qui pose beaucoup de blocs d'un coup (la Compagnie des Indes, qui pose 3 routes) ou une carte qui change le secteur favorisé.</p>"
    },
    {
     "id": "cartes-a-surveiller",
     "t": "Quelles cartes doivent attirer votre attention ?",
     "html": "<p>Les cartes à fort Momentum, mais aussi les cartes Évènement ! Il y en a forcément 6 dans chaque partie, et toutes peuvent changer le Momentum de la partie de manière significative si le contexte s'y prête. Si vous oubliez qu'une carte Évènement sera défaussée à la fin de votre tour, vous risquez d'être lourdement sanctionné, vous ou votre coalition, jusqu'au prochain contrôle de domination.</p>\n<p>Bien évidemment, les cartes de contrôle de domination sont les plus importantes. Gardez en permanence une idée de qui pourra les déclencher, quand et comment, pour ne pas être pris par surprise.</p>\n<div class=\"encadre rouge\"><b>N'oubliez pas !</b><p>Elles peuvent arriver dès le deuxième tiers de la partie, et à partir du milieu de la partie, deux d'entre elles peuvent tout à fait apparaître en même temps, ce qui déclenche aussitôt un contrôle de domination.</p></div>"
    },
    {
     "id": "riviere",
     "t": "Quels réflexes avoir quand vous lisez la rivière ?",
     "html": "<p>Quand vous regardez la rivière, surveillez plusieurs points :</p>\n<ol>\n  <li><b>Combien y a-t-il de patriotes de chaque coalition ?</b> Cela vous montre la coalition favorisée, et vous pouvez décider de la rejoindre si vous êtes en début de partie.</li>\n  <li><b>Combien de cartes sont ciblées par des récompenses de coalition ?</b> À défaut de patriotes, choisir le camp qui propose le plus de cibles de récompense peut être un argument indirect pour choisir sa coalition en début de partie, ou pour anticiper un changement de coalition en cours de jeu.</li>\n  <li><b>Combien de cartes changent le secteur favorisé ?</b> S'il y en a peu, le secteur en place va durer, et vous pouvez choisir les cartes de votre cour en conséquence pour maximiser les actions bonus.</li>\n</ol>"
    }
   ]
  },
  {
   "id": "coalitions",
   "t": "Les coalitions",
   "etapes": [
    {
     "id": "afghans",
     "t": "Les Afghans",
     "html": "<p>Ils ont 7 cartes patriotes, c'est la coalition la moins représentée. Ce sont pourtant souvent les patriotes les plus intéressants. Ils sont surtout tournés vers le secteur politique, ce qui leur permet de dominer assez facilement les régions.</p>\n<p>Le prix à payer, c'est qu'ils sont sensibles à la règle de Renversement : si toutes les tribus d'une région sont éliminées par des armées ennemies, les patriotes politiques de cette région sont aussi défaussés de la cour des joueurs.</p>\n<p>C'est une coalition dans laquelle les joueurs investissent souvent, avec des cadeaux entre autres, pour être les plus influents quand elle compte plus d'un joueur. Elle est donc difficile à quitter, même quand il le faudrait. À l'inverse, elle est difficile à rejoindre, car les nouveaux venus doivent lutter contre des joueurs souvent déjà bien influents.</p>\n<p>Géographiquement, les Afghans préfèrent la région de Kabul.</p>"
    },
    {
     "id": "russes",
     "t": "Les Russes",
     "html": "<p>Ils ont 10 cartes patriotes. Tournés vers l'espionnage, ils n'ont pas forcément beaucoup d'armées pour dominer sur le terrain. Ce manque de poids militaire est compensé par le nombre de cylindres joués : les loyalistes russes posent beaucoup d'espions et tirent ainsi leur épingle du jeu.</p>\n<p>Géographiquement, les Russes préfèrent la Transcaspie et la Perse.</p>"
    },
    {
     "id": "anglais",
     "t": "Les Anglais",
     "html": "<p>Ils ont 13 cartes patriotes, ce qui fait d'eux la coalition la plus représentée. Bien qu'ils aient le plus de patriotes, ce sont aussi souvent les moins intéressants.</p>\n<p>Tournés vers le militaire, beaucoup de leurs patriotes posent des armées anglaises (ce que les Afghans ne font presque pas, et les Russes peu). Les Anglais sont donc la coalition la plus prompte à l'emporter lors des contrôles de domination ! Il est rare de voir une partie sans eux dans l'équation, tant ils sont facilement présents sur le terrain.</p>\n<p>Il y a pourtant un petit revers à la médaille. Comme il y a beaucoup de patriotes anglais, il est facile de rejoindre cette coalition et d'y devenir rapidement influent !</p>\n<p>Géographiquement, les Anglais sont à l'aise au Punjab et à Kandahar.</p>"
    }
   ]
  },
  {
   "id": "regions",
   "t": "Les régions",
   "etapes": [
    {
     "id": "regions",
     "t": "Les régions et leurs cartes",
     "html": "<p>Les autres cartes sont dites de région. Voici ce que chaque région vous propose.</p>\n<div class=\"fiche\">\n<h3>La Transcaspie</h3><p>Elle donne souvent accès à l'action Bataille et à la pose de tribus politiques, dans un contexte où dominent les espions et les patriotes russes. Elle propose quelques cartes militaires fortes. C'est donc une région active, que les guerres sur le terrain peuvent rendre assez mouvementée.</p>\n<h3>La Perse</h3><p>Elle change régulièrement le secteur favorisé. C'est aussi un vrai nid d'espions, et la région qui propose le plus d'effets de levier économiques. Elle donne assez souvent accès aux actions Construire et Bataille. Bien qu'elle soit le second fief des Russes, c'est une région avec un bon mélange de patriotes de tous bords.</p>\n<h3>Hérat</h3><p>C'est la région qui compte le moins de cartes (14). Elle sert de plaque tournante aux déplacements des troupes, grâce à ses nombreuses cartes qui posent des routes et à sa position très centrale, avec 4 frontières communes. Comme elle a beaucoup de cartes économiques, elle offre un bel éventail d'actions bonus quand ce secteur est favorisé. Une région somme toute assez tranquille, que les armées traversent de temps en temps.</p>\n<h3>Kabul</h3><p>C'est la région préférée des Afghans, avec beaucoup de patriotes qui en sont originaires. Le secteur économique la favorise, et elle profite de cartes qui posent des routes et des espions, ainsi que d'actions Construire. Autrement dit, elle a ce qu'il faut pour bâtir une armée, la déployer et, en même temps, poser des espions pour protéger ses politiques. Elle a en revanche peu de réactivité militaire, et des politiques un peu vulnérables au départ.</p>\n<h3>Kandahar</h3><p>Elle propose souvent les actions Construire et des effets de levier économiques. C'est aussi l'un des deux terrains de jeu favoris des Anglais, avec leurs nombreux patriotes dans la région. Les roupies des effets de levier et la construction d'armées ou de routes s'y complètent donc bien.</p>\n<div class=\"encadre\"><b>Petit rappel</b><p>Si une carte avec un effet de levier est défaussée de la cour d'un joueur, il doit rendre 2 roupies à la banque.</p></div>\n<h3>Le Punjab</h3><p>C'est LA région la plus riche en occasions (21 cartes). C'est le deuxième fief des patriotes anglais, et elle propose régulièrement des batailles, des trahisons, des déplacements, des changements de secteur favorisé, des cadeaux, des poses d'armées… C'est une région qui peut très vite bouillonner dans plusieurs secteurs. S'installer au Punjab est toujours un peu risqué quand on n'est pas anglais, mais loin d'être impossible ! Préparez-vous à en découdre sur le terrain.</p>\n</div>"
    }
   ]
  },
  {
   "id": "quiz",
   "t": "Le quiz final",
   "etapes": [
    {
     "id": "quiz",
     "t": "Le quiz final",
     "html": "<p>Huit questions pour vérifier ce que vous avez retenu du guide. Quel que soit votre score, le guide sera terminé, et chaque erreur vous renverra vers l'étape à relire !</p><div class=\"quizbox\" id=\"quiz\"></div>"
    }
   ]
  }
 ],
 "quiz": [
  {
   "q": "Aucune coalition n'est dominante. Quelle est la première question à vous poser au début de votre tour ?",
   "o": [
    "Suis-je celui qui a posé le plus de cylindres ?",
    "Suis-je celui qui a le plus de roupies ?",
    "Suis-je celui qui a le plus de cartes en main ?"
   ],
   "x": "Sans coalition dominante, c'est celui qui a posé le plus de cylindres qui marque le plus. Si ce n'est pas vous, trouvez un moyen d'en poser.",
   "e": "questions"
  },
  {
   "q": "Votre coalition est dominante, mais vous n'êtes pas le plus influent. Que faire ?",
   "o": [
    "Jouer des patriotes, trahir des cartes qui donnent une récompense ou acheter des cadeaux.",
    "Poser des routes partout.",
    "Taxer le marché à chaque tour."
   ],
   "x": "Ce sont les moyens de gagner de l'influence dans votre coalition.",
   "e": "questions"
  },
  {
   "q": "À quelle condition pouvez-vous taxer directement un autre joueur ?",
   "o": [
    "Vous dominez une région et ce joueur a dans sa cour une carte de cette région.",
    "Vous avez plus de roupies que lui.",
    "Vous êtes dans la même coalition que lui."
   ],
   "x": "C'est le petit rappel de règle du guide : pensez-y avant de taxer le marché !",
   "e": "actions"
  },
  {
   "q": "Laquelle de ces cartes vous donne du Momentum ?",
   "o": [
    "Une carte patriote d'une autre coalition, pour changer soudainement de camp.",
    "Une carte qui augmente le nombre de cartes que vous pouvez garder en main.",
    "Une carte qui vous rapporte quelques roupies."
   ],
   "x": "Le Momentum, c'est votre capacité à changer le cours du jeu. Garder plus de cartes ou d'argent relève du Reach.",
   "e": "reach-momentum"
  },
  {
   "q": "Pourquoi surveiller les cartes de contrôle de domination dès le deuxième tiers de la partie ?",
   "o": [
    "Elles peuvent arriver dès ce moment, et deux en même temps déclenchent aussitôt un contrôle.",
    "Elles font perdre des roupies à tous les joueurs.",
    "Elles changent toujours le secteur favorisé."
   ],
   "x": "À partir du milieu de la partie, deux de ces cartes peuvent apparaître en même temps, ce qui déclenche aussitôt un contrôle de domination.",
   "e": "cartes-a-surveiller"
  },
  {
   "q": "Quelle règle rend les patriotes afghans vulnérables ?",
   "o": [
    "Le Renversement : si toutes les tribus d'une région sont éliminées, les patriotes politiques de cette région sont défaussés.",
    "Ils ne peuvent pas recevoir de cadeaux.",
    "Ils sont défaussés à chaque contrôle de domination."
   ],
   "x": "C'est le prix à payer d'une coalition tournée vers le secteur politique.",
   "e": "afghans"
  },
  {
   "q": "Pourquoi les Anglais sont-ils la coalition la plus prompte à l'emporter lors des contrôles de domination ?",
   "o": [
    "Beaucoup de leurs patriotes posent des armées anglaises.",
    "Ils ont le moins de patriotes, donc moins de concurrence.",
    "Ils posent beaucoup d'espions."
   ],
   "x": "Leurs patriotes, tournés vers le militaire, les rendent très présents sur le terrain.",
   "e": "anglais"
  },
  {
   "q": "Une carte avec un effet de levier est défaussée de votre cour. Que devez-vous faire ?",
   "o": [
    "Rendre 2 roupies à la banque.",
    "Rien du tout.",
    "Défausser une autre carte de votre cour."
   ],
   "x": "C'est le petit rappel de la région de Kandahar, riche en effets de levier.",
   "e": "regions"
  }
 ]
};
