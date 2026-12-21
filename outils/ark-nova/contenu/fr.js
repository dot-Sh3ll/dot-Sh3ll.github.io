/* Version française. Même structure que en.js : chap (chapitres d'étapes), quiz (bonne réponse en premier, e = étape à revoir).
   Synthèse de six textes de joueurs (crédits dans GUIDE.intro), recoupés : consensus dit directement, désaccords en encadré « Deux écoles ».
   Noms des cartes, plateaux et capacités : fichier de cartes VF fourni par Paul (11/12/2026). */
const GUIDE = {
 "intro": "Ce guide ne redit pas les règles. Il rassemble ce que des joueurs expérimentés ont appris sur des centaines de parties, recoupé et mis en ordre : ce qui fait consensus est dit directement, et quand ils ne sont pas d'accord, les deux écoles sont présentées. Une règle d'or pour tout le reste : dans Ark Nova, presque tout dépend de la situation. Prenez ces repères comme des points de départ, pas comme des lois. Les auteurs de ces analyses sont remerciés en bas de page.",
 "chap": [
  {
   "id": "course",
   "t": "Une course, pas un moteur",
   "etapes": [
    {
     "id": "temps",
     "t": "Le temps est votre vraie monnaie",
     "html": "<p>Tous les joueurs expérimentés le répètent : Ark Nova est une <b>course</b>. Une partie se termine presque toujours avant votre 34<sup>e</sup> tour, et souvent avant le 32<sup>e</sup> chez les bons joueurs. Vous n'aurez donc pas le temps de tout faire !</p>\n<p>L'argent, les cartes et les bénévoles finissent souvent par s'accumuler en fin de partie. Ce qui manque toujours, ce sont les actions. Avant chaque tour, posez-vous une seule question : <b>cette action me rapproche-t-elle de la ligne d'arrivée ?</b></p>\n<div class=\"fiche\">\n<h3>Ce qui fait gagner du temps</h3><p>Jouer deux animaux en une action, relâcher un animal plutôt que construire un nouvel enclos, les cartes qui donnent une action en plus (aigles, Ours malais, serpents hypnotiques).</p>\n</div>"
    },
    {
     "id": "points",
     "t": "Ce que valent vos points",
     "html": "<p>Pour bien choisir entre deux actions, il faut savoir ce que vaut chaque piste.</p>\n<ul>\n  <li><b>1 point de Conservation vaut 3 d'Attrait</b> au décompte final, puisque les deux pistes avancent l'une vers l'autre. Seuls vos 10 premiers points de Conservation en valent 2 chacun.</li>\n  <li>Vos <b>2 premiers points de Conservation</b> et votre <b>premier Attrait</b> valent plus que les suivants, car ils lancent votre développement : amélioration d'une action, revenu, bonus de la piste.</li>\n  <li>La <b>Réputation</b> ne compte pas au décompte, mais elle vaut quelque chose entre l'Attrait et la Conservation : elle améliore une action, élargit les cartes à portée de réputation et donne des bonus au-delà de 9.</li>\n</ul>\n<div class=\"encadre\"><b>C'est l'écart qui compte !</b><p>Seule compte la différence avec vos adversaires. Soutenir un projet au niveau 4 quand l'adversaire ne peut pas le soutenir du tout vaut bien plus que le soutenir au niveau 5 quand il le soutient au niveau 4. De même, laisser à l'adversaire un animal qui lui rapporte gros peut coûter plus cher que le point que vous gagnez ailleurs.</p></div>"
    },
    {
     "id": "plan",
     "t": "Un plan, et peu d'objectifs",
     "html": "<p>Au fil de la partie, vous avez des objectifs à long terme (vos cartes Décompte final, les projets de conservation à gros niveau) et à court terme (l'icône qui manque à un projet, l'enclos qui accueillera votre prochain animal). L'erreur la plus courante est d'en poursuivre trop à la fois.</p>\n<ul>\n  <li>Visez <b>un ou deux projets</b> à la fois, idéalement un projet d'animaux et un projet de continent que les mêmes cartes font avancer.</li>\n  <li>Évitez les objectifs qui se contredisent, comme les grands et les petits animaux en même temps.</li>\n  <li>Gardez seulement les cartes que vous vous voyez <b>vraiment jouer</b>.</li>\n</ul>\n<div class=\"encadre rouge\"><b>Le piège de l'éléphant</b><p>Construire tout son début de partie autour d'un gros animal de sa main de départ est tentant… et coûteux. Deux éléphants, un rhinocéros et un aigle dans la même main ? Vous n'aurez pas le temps de tous les jouer avant que la partie se termine ! Ne tombez pas amoureux de vos cartes : jouez celles qui vous font avancer maintenant.</p></div>\n<p>Gardez quand même la tête froide : quand une meilleure occasion se présente, changer de plan est souvent la bonne décision.</p>"
    }
   ]
  },
  {
   "id": "depart",
   "t": "Bien démarrer",
   "etapes": [
    {
     "id": "economie",
     "t": "Lancer votre économie",
     "html": "<p>L'argent du début de partie vaut bien plus que celui de la fin, car il fait boule de neige. Au début, dépensez tout votre argent à chaque tour : un Attrait gagné tôt se rembourse en revenus à chaque pause.</p>\n<div class=\"fiche\">\n<h3>Deux repères</h3><p><b>5 d'Attrait avant la première pause</b>, c'est-à-dire 10 de revenu, puis <b>15 d'Attrait au plus vite</b>.</p>\n<h3>Ce qui peut attendre</h3><p>Économiser pour un animal cher avant le milieu de partie, ou construire des enclos dont vous n'avez pas besoin tout de suite.</p>\n</div>\n<p>Il n'y a pas qu'une façon de bien démarrer. Vous pouvez aussi lancer votre revenu sans jouer d'animal à fort Attrait, grâce aux bonus de votre plateau ou aux mécènes qui rapportent de l'argent. Certains joueurs ont fini la première manche plus riches que leur adversaire sans avoir joué un seul animal !</p>"
    },
    {
     "id": "premier-projet",
     "t": "Votre premier projet de conservation",
     "html": "<p>Soutenir un projet de conservation est ce qui rapporte le plus de points, et toutes les sources s'accordent : <b>soutenez-en un tôt</b>, dès la manche 1 ou 2.</p>\n<p>Pour ce premier projet, prenez le plus souvent une récompense de la partie violette, à gauche de votre plateau. Vous la recevez tout de suite, puis à chaque pause, jusqu'à la fin de la partie. Ce sont des actions gratuites, et c'est ce qui fait gagner : moins d'actions qui ne marquent pas de points !</p>\n<div class=\"fiche\">\n<h3>L'enclos de taille 2</h3><p>Il vous fait économiser de l'argent et des actions Construction, que vous gardez pour les grands enclos qui préparent les gros points.</p>\n<h3>Saisir une carte</h3><p>Vous jouez moins souvent Cartes, et quand vous la jouez, vous pouvez piocher dans le paquet sans regret.</p>\n<h3>Les 5 crédits</h3><p>Un peu moins forts, mais ils vous font jouer plus d'actions qui marquent entre deux pauses, et vous aident à payer les animaux chers.</p>\n</div>\n<div class=\"encadre\"><b>Et le bénévole ?</b><p>Il ne vaut le coup que si vous l'utilisez avant la prochaine pause. Or votre Association repart en position 1, et l'adversaire déclenchera la pause s'il le peut, justement pour vous en priver ! Ce bénévole sert surtout aux zoos partenaires et aux universités, qui rapportent moins de points que les projets. Et vous pouvez l'obtenir autrement : à 2 points de Conservation, vous choisissez entre une amélioration et un bénévole. Prenez-le pour votre premier projet seulement si vous êtes sûr de l'utiliser avant la pause, que ce zoo partenaire ou cette université compte vraiment pour votre début de partie, et que vous tenez à l'amélioration de la piste de Conservation.</p></div>\n<h3>Relâcher pour aller vite</h3><p>Les projets <b>Relâcher</b> (Parc national du Serengeti, Savane, Jungle…) peuvent décider d'une partie dès la première manche. Relâcher un animal vous fait gagner de la Conservation et libère son enclos pour un autre animal. Huit animaux se jouent et se relâchent facilement avant la première pause :</p>\n<ul>\n  <li>Guépard, Loup, Alligator d'Amérique, Caïman à museau large, Messager sagittaire, Vautour moine, Cigogne blanche et Pélican à lunettes.</li>\n  <li>Le Messager sagittaire donne en plus 1 point de Conservation à lui seul.</li>\n</ul>\n<p>Les animaux qui ont peu d'Attrait pour leur taille sont les meilleurs à relâcher, comme les animaux Emblématiques. Avant de jouer un projet Relâcher de votre main, vérifiez que vous en profitez plus que vos adversaires.</p>\n<div class=\"encadre\"><b>Les points de Conservation faciles</b><p>Recherches de base et Diffusion de brevets mènent assez facilement à 2 points de Conservation, ou à 5 avec un projet. Le Tapir des montagnes, le Tamarin pinché, le Messager sagittaire, le Bec-en-sabot du Nil, L'école du zoo et Sorties scolaires en donnent un et se jouent tôt.</p></div>"
    },
    {
     "id": "partenaires",
     "t": "Les zoos partenaires d'abord",
     "html": "<p>Les zoos partenaires sont au cœur de votre moteur : ils réduisent le coût des animaux de leur continent, en rendent certains jouables, améliorent une action, et fournissent les icônes de continent des projets.</p>\n<p>L'enchaînement le plus courant pour vos premières actions Association : <b>partenaire, projet, partenaire</b>. Le deuxième partenaire donne une amélioration d'action, le troisième vient une fois Association améliorée.</p>\n<div class=\"fiche\">\n<h3>Et les universités ?</h3><p>Elles comptent, mais plus tard. Augmenter tôt sa limite de cartes en main est rarement le meilleur choix : apprenez plutôt à arriver à chaque pause avec 3 cartes utiles. Si vous en prenez une tôt, prenez celle qui donne 2 de Réputation.</p>\n<h3>L'exception : la recherche</h3><p>Les icônes Recherche débloquent des mécènes très forts, qui peuvent valoir 3 points de Conservation ou plus chacun. Si votre carte Décompte final ou votre main va dans ce sens, allez-y franchement : prenez les universités tôt et les mécènes qui vont avec.</p>\n</div>\n<p>L'Asie est souvent citée comme le meilleur continent, notamment pour l'Ours malais. Avoir son zoo partenaire, c'est être prêt le jour où vous le piochez !</p>"
    }
   ]
  },
  {
   "id": "actions",
   "t": "Les actions et leurs améliorations",
   "etapes": [
    {
     "id": "ameliorer",
     "t": "Quelle action améliorer, et à quelle force jouer ?",
     "html": "<p>C'est la question la plus débattue du jeu. Un point met tout le monde d'accord : <b>Association s'améliore en dernier</b>. L'améliorer tout de suite pour les dons à 2 ou 5 crédits vous prive de cartes ou de constructions plus utiles. Elle sert surtout en milieu et fin de partie, quand vos bénévoles et vos jetons X permettent de soutenir un projet et de faire autre chose dans la même action.</p>\n<div class=\"encadre\"><b>Deux écoles pour la première amélioration</b><p><b>Mécènes d'abord, puis Cartes.</b> Mécènes améliorée est toujours jouable, rapporte des points gratuitement et donne la main sur le moment de la pause. Dans les statistiques, c'est l'amélioration la plus liée à la victoire, sans doute aussi parce qu'on la fait quand on a déjà un bon mécène en main.</p><p><b>Animaux d'abord, ou Construction tôt.</b> Animaux améliorée donne 1 point de Réputation gratuit à chaque fois que vous la jouez en force 5. Construction améliorée permet plusieurs bâtiments différents dans la même action, par exemple un enclos et un kiosque, et d'atteindre plus vite les bonus du plateau.</p><p><b>Et la troisième ?</b> Souvent Cartes : sans elle, votre Réputation reste bloquée à 9, et elle permet de Saisir plus souvent. Gardez aussi en tête que Mécènes améliorée double l'argent quand vous la jouez pour de l'argent, et que certains des meilleurs animaux et mécènes exigent l'action améliorée pour être joués.</p><p>Le terrain commun : améliorez l'action que vous jouerez le plus souvent à pleine force. Vous n'êtes pas obligé de tout améliorer pour gagner !</p></div>\n<h3>La force de vos actions</h3><p>Visez la pleine force pour Animaux, Cartes et Construction. Mais une action en force 2 ou 3 qui suffit à jouer l'animal dont vous avez besoin vaut mieux qu'une force 5 inutile. Si vous ne pourrez jouer Animaux ou Construction qu'une fois avant la pause, laissez-les à droite et jouez d'abord vos autres actions.</p>\n<h3>L'action X n'est pas une passe</h3><p>Prendre un jeton X et ramener une action en position 1 fait monter toutes les autres. Si votre Association est en position 5 sans bénévole libre, la ramener renforce vos prochains tours et vous garde un X. Et ces X, dépensez-les : ils renforcent vos actions, et les joueurs qui en utilisent beaucoup gagnent plus souvent.</p>"
    },
    {
     "id": "cartes",
     "t": "Les cartes, sans gaspiller d'action",
     "html": "<p>Dans Ark Nova, chaque action Cartes est une action qui ne marque aucun point. Le but est donc d'en jouer le moins possible, et de tirer le plus de cartes de chacune.</p>\n<ul>\n  <li><b>Piocher dans le paquet</b> vous donne plus de cartes par action. C'est souvent le meilleur choix, car moins vous jouez Cartes, plus vous jouez d'actions qui rapportent des points !</li>\n  <li><b>Saisir dans la rivière</b> ne vous donne qu'une carte. Tant que Cartes n'est pas améliorée, cela passe par la force 5. Réservez-le à une carte précise qui vaut ce sacrifice, ou à une carte dont l'adversaire a besoin.</li>\n  <li>Avec Animaux ou Mécènes améliorée, une carte de la rivière à portée de votre Réputation se joue directement, pour quelques crédits de plus. Si vous pouvez la payer, faites-le plutôt que de dépenser une action pour la prendre : le temps vaut plus que l'argent.</li>\n  <li>Jouez Cartes en force 4 si besoin, rarement en dessous.</li>\n  <li>Ne négligez pas les animaux qui font piocher, même l'Hermine qui ne vous donne qu'une partie de carte.</li>\n</ul>\n<div class=\"encadre\"><b>Deux écoles sur l'action Cartes</b><p><b>L'améliorer tôt</b>Souvent juste après la première amélioration : piocher plus, choisir à découvert dans la rivière et monter en Réputation.</p><p><b>L'utiliser le moins possible</b>Car elle ne rapporte aucun point par elle-même.</p><p>Le terrain commun : chaque action Cartes doit vous apporter une carte que vous jouerez.</p></div>\n<p>Pensez aussi à l'adversaire : prendre une carte dont il a besoin peut valoir plus que celle que vous auriez prise pour vous.</p>"
    },
    {
     "id": "mecenes",
     "t": "Les mécènes : moteur ou piège ?",
     "html": "<p>Un mécène peut rapporter de l'argent, des cartes, des bâtiments qui ouvrent votre plateau, de l'Attrait et de la Conservation tout de suite ou en fin de partie. Mais un mécène mal choisi peut ne rien rapporter du tout.</p>\n<div class=\"encadre\"><b>Deux écoles</b><p><b>Les mécènes sont la meilleure action</b>Jamais bloquée, contrairement aux autres (il faut de l'argent pour construire, des enclos pour les animaux, des bénévoles pour l'Association). Améliorée, elle permet souvent de jouer deux mécènes pas chers d'un coup, presque un tour en plus !</p><p><b>On les surestime</b>Deux ou trois par partie suffisent souvent, et l'on peut gagner presque sans eux.</p></div>\n<p>Le terrain commun est simple : jouez un mécène qui rapporte des points ou qui fait tourner votre moteur <b>maintenant</b>. S'il ne fait ni l'un ni l'autre, jouez Mécènes pour de l'argent, sans hésiter. Jouer un mécène inutile pour ne pas défausser une carte à la pause, c'est un tour perdu.</p>\n<p>Les mécènes deviennent indispensables si vous visez une carte Décompte final liée aux mécènes ou à la recherche, ou si vous voulez remplir votre plateau grâce à leurs bâtiments.</p>"
    },
    {
     "id": "quiz-mi",
     "t": "Quiz de mi-parcours",
     "quiz": "mi",
     "html": "<p>Cinq situations pour vérifier ce que vous avez retenu des trois premiers chapitres. Quel que soit votre score, vous pourrez continuer, et chaque erreur vous renverra vers l'étape à relire !</p><div class=\"quizbox\"></div>"
    }
   ]
  },
  {
   "id": "animaux",
   "t": "Choisir ses animaux",
   "etapes": [
    {
     "id": "garder",
     "t": "Quels animaux garder ?",
     "html": "<p>Les animaux donnent l'essentiel de votre Attrait et la plupart des icônes qui font avancer projets et mécènes. Pour décider lesquels garder, regardez dans cet ordre :</p>\n<ol>\n  <li><b>Pourrez-vous le jouer bientôt ?</b> Un animal aux conditions hors d'atteinte n'a rien à faire dans votre main.</li>\n  <li><b>Sert-il vos objectifs ?</b> Projets de conservation, cartes Décompte final.</li>\n  <li><b>Pourrez-vous utiliser sa capacité ?</b> Les animaux aux capacités fortes ont souvent peu d'Attrait pour compenser.</li>\n  <li>Sinon, jouez-le pour son <b>Attrait</b>.</li>\n</ol>\n<p>En début de partie, avec une main faible, jouer n'importe quel animal pour quitter le 0 d'Attrait est parfois le bon choix.</p>\n<div class=\"fiche\">\n<h3>Les grosses capacités</h3><p>Elles viennent des gros animaux chers. Les cartes en plus (Décompte final, projets) sont un pari : elles rapportent parfois 4 ou 5 points, parfois 1 ou 2. Les actions en plus sont la seule exception à la règle « tout le monde joue le même nombre de tours », mais il faut préparer leur usage.</p>\n<h3>Gardez de la place</h3><p>Un plateau rempli d'enclos de taille 2 ne laisse plus de place aux enclos de taille 4 ou 5. Si vous comptez jouer de gros animaux plus tard, réservez-leur l'espace.</p>\n</div>"
    },
    {
     "id": "familles",
     "t": "Les familles qui gagnent",
     "html": "<p>Toutes les cartes dépendent de la situation, mais certaines familles reviennent dans les parties gagnées.</p>\n<div class=\"fiche\">\n<h3>Les ours, en tête</h3><p>Avec plus de 3 icônes Ours, c'est la famille la plus liée à la victoire dans les statistiques. La Fosse des ours polaires ouvre votre plateau et donne deux icônes d'animal. Ours lippu, Ours malais et Raton laveur jouent sur l'action Association, le goulot de la fin de partie : l'Ours malais vous offre même une action en plus, décisive à votre dernier tour. Le Coati roux et le Panda roux sont deux autres valeurs sûres.</p>\n<h3>Les rhinocéros, pour un projet tôt</h3><p>Ils vous font prendre en main un des projets de conservation de base qui ne sont pas en jeu, celui qui vous arrange. Le Rhinocéros blanc se joue même sans Animaux améliorée. Tôt dans la partie, c'est un bon moyen de préparer un projet à soutenir, surtout un projet de diversité, dont le premier palier est souvent plus facile à atteindre.</p>\n<h3>Les oiseaux, généreux en cartes</h3><p>Beaucoup de leurs capacités font piocher ou aident l'économie du début. L'Abri des chouettes est un moteur de pioche à lui seul, et quatre des huit animaux faciles à relâcher tôt sont des oiseaux.</p>\n<h3>L'Asie et l'Afrique</h3><p>Les deux continents les plus liés à la victoire dans les statistiques. Chez les joueurs, l'ordre souvent cité est un peu différent : l'Asie, puis les Amériques, puis l'Europe et l'Afrique, et l'Australie en dernier.</p>\n</div>\n<div class=\"encadre\"><b>Deux écoles sur le reste</b><p><b>Les herbivores</b> sont, selon un joueur, un mélange de mécaniques sans fil conducteur. Selon les statistiques, c'est la meilleure famille d'animaux classique.</p><p><b>Les primates</b> sont jugés faibles par l'un (peu de bons singes, aucun en Europe ni en Australie, aucun facile à relâcher tôt). Les statistiques les placent au milieu.</p><p><b>L'Australie</b> est jugée lourde à jouer (peu de petits animaux bon marché, des conditions étranges, comme pour l'Émeu d'Australie). Les statistiques la placent 4<sup>e</sup> sur 5.</p><p>Le terrain commun : laissez les projets de conservation en jeu décider pour vous.</p></div>"
    }
   ]
  },
  {
   "id": "pause",
   "t": "La pause et l'adversaire",
   "etapes": [
    {
     "id": "pause",
     "t": "Maîtriser la pause",
     "html": "<p>La pause est le grand rythme de la partie. Avant de la déclencher, ou de la laisser venir, <b>comparez votre situation à celle de votre adversaire</b>. Si vous avez tous deux trois icônes de continent pour le même projet, que son Association est en position 5 mais qu'il n'a plus de bénévole libre, déclencher la pause lui rend ses bénévoles. C'est un cadeau !</p>\n<div class=\"encadre\"><b>Deux écoles</b><p><b>Déclencher la pause plus souvent</b>Elle oblige l'adversaire à défausser les cartes qu'il a en trop. Elle verse aussi le revenu et rend les bénévoles à tout le monde : si vous êtes à court d'argent et de bénévoles et pas lui, c'est clairement à votre avantage.</p><p><b>La déclencher le moins possible</b>Chaque tour productif compte. Dans les statistiques, les joueurs qui déclenchent beaucoup de pauses perdent plus souvent.</p><p>Le terrain commun : la pause est une arme quand elle gêne plus l'adversaire que vous, jamais une fin en soi.</p></div>\n<h3>Ne pas être gourmand</h3><p>Le jeu punit presque toujours la gourmandise. Vous pouvez soutenir un projet au niveau 2 et c'est le seul que vous pouvez soutenir ? Faites-le ! En attendant le niveau 5, vous risquez de rester bloqué à 4 icônes pendant que l'adversaire prend la place. Même chose avec vos cartes : à force de les garder pour plus tard, la pause arrive et vous les défaussez. La seule chose dont il faut être gourmand, c'est le tempo.</p>\n<h3>Levez la tête de votre zoo</h3><p>Regardez au moins la rivière, et autant que possible ce que prépare l'adversaire : ses icônes, ses projets, la position de ses actions. Quand il joue un projet Relâcher, voyez si vous pouvez en profiter vous aussi. Quand vous piochez, réévaluez toute la situation plutôt que de juger les cartes à l'aune de votre seul plan.</p>"
    }
   ]
  },
  {
   "id": "plateaux",
   "t": "Les plateaux",
   "etapes": [
    {
     "id": "ouvertures",
     "t": "Choisir son plateau et l'ouvrir",
     "html": "<p>Les meilleurs plateaux ont trois points communs : ils sont <b>souples</b> (ils marchent avec la plupart des mains de départ), ils donnent de l'<b>argent ou de la Réputation tôt</b>, et ils aident à <b>fermer la partie</b>. Un seul est mal classé par tout le monde : les Hauteurs de Hollywood.</p>\n<div class=\"encadre\"><b>Le cas du Lac d'argent</b><p>Classé meilleur plateau par un testeur expérimenté, et premier en points par tour dans les statistiques : de l'argent autour du lac, deux bonus de Réputation faciles à atteindre, et surtout son bonus Détermination : une action en plus, à prendre une seule fois, en récompense d'un projet soutenu. Gardé pour la fin, il permet de fermer la partie par deux actions Association de suite. Mais ce plateau n'est que dans la moyenne en nombre de tours pour gagner.</p></div>\n<p>Pour le reste, avis et statistiques divergent (le Restaurant du zoo, par exemple, est très bien classé par un joueur et dernier dans les chiffres). Voici les ouvertures conseillées par un joueur de 100 parties :</p>\n<table class=\"ouv\">\n<tr><th>Plateau</th><th>Ouverture conseillée</th></tr>\n<tr><td>Aires extérieures</td><td>Association pour un zoo partenaire. Partez du haut, deuxième case depuis la gauche, pour obtenir le zoo partenaire gratuit dès la manche 1 et améliorer une action.</td></tr>\n<tr><td>Le lac d'argent</td><td>Partez de la gauche et construisez autour du lac. Ce joueur prend le bonus Détermination plutôt tôt, pour mettre l'adversaire sous pression. C'est l'autre école : le testeur cité plus haut le garde pour fermer la partie.</td></tr>\n<tr><td>Port commercial</td><td>Partez du port, puis longez le lac du haut pour la Réputation et les X. Améliorez Cartes en premier pour vendre aussi souvent que possible.</td></tr>\n<tr><td>Restaurant du zoo</td><td>Partez du haut et entourez le restaurant au plus vite, parfois avec un Parc animalier. Le bonus Intelligent du haut est facile à prendre.</td></tr>\n<tr><td>Institut de recherche</td><td>Association pour une université. Partez du bonus de 5 crédits à droite, puis allez chercher l'université gratuite. Son bonus de projet, qui vous laisse déplacer deux cartes Action à chaque pause, est très fort.</td></tr>\n<tr><td>Stands de glaces</td><td>Partez du haut pour le premier stand et la Réputation, puis allez vers la droite et le bas pour les deux autres. Le plateau le plus dépendant du tirage.</td></tr>\n</table>\n<p>Pour la Tour d'observation, partez plutôt en haut à gauche, et pour les Hauteurs de Hollywood, du bonus de Réputation de droite, puis improvisez.</p>"
    }
   ]
  },
  {
   "id": "fin",
   "t": "Fermer la partie",
   "etapes": [
    {
     "id": "preparer-fin",
     "t": "Préparer la fin dès le milieu de partie",
     "html": "<p>La plupart des parties suivent la même courbe : en début de partie, deux zoos partenaires (ou deux universités si vous jouez la recherche) et un premier projet. En milieu de partie, on choisit les projets qui rapporteront 4 ou 5 points. En fin de partie, une rafale de 30 à 40 points sur une dernière manche, souvent grâce à deux gros projets et quelques animaux.</p>\n<p>La partie accélère beaucoup à la fin, et vous êtes souvent plus près de 100 que vous ne le pensez. <b>Vers 50 points, pensez déjà à la façon de fermer.</b> De 70 à 100, il ne faut parfois que quelques tours !</p>\n<ul>\n  <li>Préparez vos enclos et gardez en main les cartes de la fin.</li>\n  <li>Gardez assez de X pour jouer Association en force 5 au bon moment.</li>\n  <li>Comptez : additionnez ce que vous rapporteront vos animaux et vos projets.</li>\n  <li>En fin de partie, piochez et construisez le moins possible : c'est le moment d'encaisser.</li>\n</ul>\n<div class=\"encadre rouge\"><b>Fermez quand vous menez</b><p>Soutenir un projet au niveau 5 plutôt qu'au niveau 2 vous rapporte 3 points de Conservation, soit 9 points. Si l'adversaire en marque 10 pendant que vous attendez, vous avez perdu au change. Et il n'est pas nécessaire de compléter votre carte Décompte final avant de fermer !</p></div>\n<p>Seule exception : si vous avez une carte qui vous donne une action en plus à votre dernier tour (un aigle, l'Ours malais), vous pouvez vous permettre d'attendre un peu.</p>"
    },
    {
     "id": "raccourcir",
     "t": "Les cartes qui raccourcissent la partie",
     "html": "<p>Certaines cartes cassent la courbe habituelle et permettent de fermer bien plus tôt que prévu. Gardez-les à l'œil, pour les jouer ou pour vous préparer si l'adversaire les a.</p>\n<div class=\"fiche\">\n<h3>Représentante et Archéologue</h3><p>Deux des mécènes les plus forts du début de partie. La Représentante fait monter la Réputation bien plus vite que d'habitude. L'Archéologue dépend du plateau, mais peut déclencher tôt un bonus puissant (zoo partenaire, université, Réputation).</p>\n<h3>Les animaux Emblématiques et la Meute</h3><p>Un animal Emblématique rapporte 1 d'Attrait par icône de son continent dans tous les zoos, jusqu'à 8. Avec deux projets de continent en jeu, ils atteignent souvent ce maximum. Le Lion, grâce à Meute, peut aussi rapporter énormément d'Attrait pour son prix.</p>\n<h3>La recherche en masse</h3><p>Beaucoup de mécènes de recherche rapportent des points. La Bibliothèque, le projet Recherche et les mécènes qui donnent des points en fin de partie peuvent prendre l'adversaire par surprise.</p>\n<h3>Télésiège et Aquarium</h3><p>Deux grands bâtiments qui ouvrent le plateau et donnent 2 d'Attrait pour chaque icône Rocher ou Eau jouée ensuite, tout en préparant les projets Géologique ou Aquatique.</p>\n<h3>Grande migration</h3><p>Elle permet de garder un petit zoo en jouant et relâchant des animaux dans les mêmes enclos, et peut raccourcir la partie d'une manche.</p>\n</div>"
    }
   ]
  },
  {
   "id": "quiz-final",
   "t": "Le quiz final",
   "etapes": [
    {
     "id": "quiz",
     "t": "Le quiz final",
     "html": "<p>Huit situations de jeu pour vérifier ce que vous avez retenu du guide. Quel que soit votre score, le guide sera terminé, et chaque erreur vous renverra vers l'étape à relire !</p>\n<div class=\"quizbox\" id=\"quiz\"></div>"
    }
   ]
  }
 ],
 "quiz": [
  {
   "q": "Vous pouvez soutenir un projet au niveau 2 tout de suite, ou attendre de pouvoir le soutenir au niveau 5. Votre adversaire a les mêmes icônes que vous. Que faites-vous ?",
   "o": [
    "Je le soutiens au niveau 2 maintenant.",
    "J'attends le niveau 5, qui rapporte 3 points de Conservation de plus.",
    "Je pioche des cartes pour trouver les icônes qui me manquent."
   ],
   "x": "En attendant, vous risquez de rester bloqué pendant que l'adversaire prend la place. Le jeu punit la gourmandise.",
   "e": "pause"
  },
  {
   "q": "Vous soutenez votre premier projet de conservation en manche 1. Quelle récompense prenez-vous le plus souvent ?",
   "o": [
    "Une récompense qui revient à chaque pause, comme l'enclos de taille 2 gratuit.",
    "Un bénévole de plus.",
    "12 crédits."
   ],
   "x": "Le bénévole risque de ne pas servir avant la pause, que l'adversaire déclenchera pour vous en priver. Une récompense qui revient à chaque pause vous offre des actions gratuites jusqu'à la fin.",
   "e": "premier-projet"
  },
  {
   "q": "Le seul mécène de votre main ne vous rapporte rien dans votre situation, et votre carte Mécènes est en position 5. Que faites-vous ?",
   "o": [
    "Je joue Mécènes pour de l'argent.",
    "Je joue le mécène pour ne pas le défausser à la pause.",
    "Je garde la carte pour plus tard et je joue Cartes en force 1."
   ],
   "x": "Un mécène qui ne rapporte rien maintenant, c'est un tour perdu. L'argent, lui, vous fait avancer.",
   "e": "mecenes"
  },
  {
   "q": "Votre carte Association est en position 5, vous n'avez aucun bénévole libre et la pause est encore loin. Que vaut l'action X ?",
   "o": [
    "Elle ramène Association en position 1, fait monter vos autres actions et vous donne un jeton X.",
    "Rien : c'est une passe, à garder pour quand on n'a plus rien à faire.",
    "Elle déclenche la pause."
   ],
   "x": "Bien utilisée, l'action X renforce vos prochains tours et vous garde un X pour plus tard.",
   "e": "ameliorer"
  },
  {
   "q": "Au décompte final, que vaut chaque point de Conservation au-delà des 10 premiers ?",
   "o": [
    "Trois d'Attrait.",
    "Un d'Attrait.",
    "Deux d'Attrait, comme les 10 premiers."
   ],
   "x": "Les 10 premiers points de Conservation valent 2 d'Attrait chacun, les suivants 3. C'est pourquoi soutenir un projet est souvent ce qui rapporte le plus.",
   "e": "points"
  },
  {
   "q": "Votre main de départ contient un éléphant que vous ne pourrez pas jouer avant deux manches. Qu'en faites-vous ?",
   "o": [
    "Je ne bâtis pas mon début de partie autour de lui, et je le défausse s'il ne sert pas.",
    "Je garde l'argent et la place pour lui dès le premier tour.",
    "Je pioche pour trouver d'autres gros animaux qui vont avec."
   ],
   "x": "C'est le piège de l'éléphant : jouez ce qui vous fait avancer maintenant.",
   "e": "plan"
  },
  {
   "q": "Vous avez tous deux trois icônes de continent pour le même projet. L'Association de votre adversaire est en position 5, mais il n'a plus de bénévole libre. Déclenchez-vous la pause ?",
   "o": [
    "Plutôt non : elle lui rendrait ses bénévoles, et le projet avec.",
    "Oui, une pause est toujours bonne à prendre.",
    "Oui, pour récupérer mes bénévoles."
   ],
   "x": "Avant une pause, comparez toujours votre situation à celle de l'adversaire.",
   "e": "pause"
  },
  {
   "q": "Vous menez et pouvez fermer la partie en deux tours en soutenant un projet au niveau 2. Que faites-vous ?",
   "o": [
    "Je ferme la partie.",
    "J'attends de compléter ma carte Décompte final.",
    "J'attends de pouvoir soutenir le projet au niveau 5."
   ],
   "x": "Quand vous menez, chaque tour de plus laisse l'adversaire revenir. Fermez !",
   "e": "preparer-fin"
  }
 ],
 "quizzes": {
  "mi": [
   {
    "q": "Début de partie, vous avez 12 crédits et rien de cher en vue. Que faites-vous ?",
    "o": [
     "Je les dépense pour gagner de l'Attrait tout de suite.",
     "J'économise pour un gros animal.",
     "Je construis des enclos pour plus tard."
    ],
    "x": "L'Attrait gagné tôt se rembourse en revenus à chaque pause.",
    "e": "economie"
   },
   {
    "q": "Quel repère viser avant la première pause ?",
    "o": [
     "5 d'Attrait, soit 10 de revenu.",
     "15 d'Attrait.",
     "10 crédits gardés de côté."
    ],
    "x": "Puis 15 d'Attrait au plus vite.",
    "e": "economie"
   },
   {
    "q": "Pour vos premières actions Association, quel enchaînement est le plus courant ?",
    "o": [
     "Partenaire, projet, partenaire.",
     "Université, université, projet.",
     "Réputation, partenaire, projet."
    ],
    "x": "Le deuxième partenaire donne une amélioration d'action, le troisième vient une fois Association améliorée.",
    "e": "partenaires"
   },
   {
    "q": "Sur quelle action tout le monde est-il d'accord ?",
    "o": [
     "Association s'améliore en dernier.",
     "Mécènes s'améliore en premier.",
     "Il faut améliorer toutes les actions."
    ],
    "x": "Elle sert surtout en milieu et fin de partie, quand bénévoles et jetons X permettent de soutenir un projet et de faire autre chose dans la même action.",
    "e": "ameliorer"
   },
   {
    "q": "Votre action Animaux est améliorée. Un animal de la rivière, à portée de votre Réputation, vous intéresse et vous pouvez le payer. Que faites-vous ?",
    "o": [
     "Je le joue directement depuis la rivière.",
     "Je prends l'action Cartes pour l'avoir en main.",
     "Je pioche plutôt dans le paquet."
    ],
    "x": "Le temps vaut plus que l'argent : vous économisez une action.",
    "e": "cartes"
   }
  ]
 }
};
