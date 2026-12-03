const EXPL={
ui:{ecran:'Écran {n} sur {t}',precedent:'Précédent',suivant:'Suivant',voirPlus:'Pour plus tard',voirAide:'Afficher l\'aide-mémoire',debut:'Revenir au début',
  aide:'Aide-mémoire',aideTitre:'Résumé de ce que vous pouvez faire en un tour',plus:'Pour plus tard',plusTitre:'Gardez-le pour plus tard',
  plusIntro:'Inutile d\'en parler avant le premier tour. Expliquez chaque point quand la partie le rencontre.',
  pleinEcran:'Plein écran',fleches:'Flèches du clavier pour avancer.',dire:'À dire',piege:'Piège à signaler'},
ecrans:[
{t:'Spirit Island en une phrase',
 dire:'« Vous incarnez chacun un Esprit de l\'île. Des Envahisseurs essaient de la coloniser : en s\'installant, ils abîment la terre et s\'attaquent aux habitants de l\'île, les Dahan. C\'est un jeu coopératif : on gagne tous ensemble, et on perd tous ensemble. Pour gagner, il va falloir chasser les Envahisseurs de l\'île. Rassurez-vous : au début, cela paraît impossible, mais en cours de partie la victoire va devenir de plus en plus facile… je vous dirai comment tout à la fin. Et il y a trois façons de perdre : je vous les donnerai au fur et à mesure. »',
 html:`<div class="trio"><div><h3>Coopératif</h3><p>Tout le monde gagne ou perd ensemble.</p></div><div><h3>Gagner</h3><p>Chasser les Envahisseurs. Pour commencer, il ne doit en rester aucun… mais la Peur va changer la donne.</p></div><div><h3>Perdre</h3><p>Trois façons, présentées au fil de l'explication.</p></div></div>`},
{t:'L\'île',
 dire:'« Chaque plateau d\'île compte huit terres, deux de chaque terrain : Jungle, Montagne, Désert et Marais. Retenez bien les terrains : ce sont eux qui disent où les Envahisseurs vont agir. Une terre qui touche l\'Océan est côtière : c\'est par ici que les Envahisseurs débarquent. Sur l\'île, il y a déjà des Envahisseurs, des Dahan, et parfois une Désolation : la Désolation, c\'est la terre abîmée, je vous en parle un peu plus loin. »',
 html:`<div class="quad"><div><h3>Jungle</h3></div><div><h3>Montagne</h3></div><div><h3>Désert</h3></div><div><h3>Marais</h3></div></div>
 <div class="duo"><div><h3>Adjacentes</h3><p>Deux terres qui se touchent, même par un coin.</p></div><div><h3>Côtière</h3><p>Une terre qui touche l'Océan. L'Océan n'est pas une terre.</p></div></div>`},
{t:'Votre Esprit',
 dire:'« Devant vous, le plateau de votre Esprit. En haut, vos trois options de Croissance : on y revient dans un instant. Dessous, deux pistes couvertes de jetons Présence : l\'Énergie que vous gagnez à chaque tour, et le nombre de cartes que vous pouvez jouer. À chaque fois que vous ajouterez une Présence sur l\'île, vous allez découvrir un chiffre plus élevé. Autrement dit, plus vous êtes présent sur l\'île, plus vous devenez puissant. Et vous commencez la partie avec quatre cartes Pouvoir uniques, propres à votre Esprit. »',
 html:`<p class="big1">Ce qu'il faut retenir : chaque Présence posée sur l'île vous permettra de devenir plus fort, soit en ayant plus d'Énergie à dépenser pour jouer des Pouvoirs, soit en étant capable de jouer plus de cartes par tour.</p>
 <div class="trio"><div><h3>Croissance</h3><p>Trois options, en haut du plateau.</p></div><div><h3>Deux pistes</h3><p>Énergie gagnée par tour, cartes jouées par tour.</p></div><div><h3>Présence</h3><p>Les terres que vous occupez.</p></div></div>`},
{t:'Le tour',
 dire:'« Dans chaque phase, tout le monde joue en même temps, et vous pouvez vous parler librement : n\'hésitez pas à vous mettre d\'accord sur un plan. D\'abord, la phase des Esprits : vous grandissez, vous gagnez de l\'Énergie et vous choisissez vos cartes. Puis vos Pouvoirs Rapides agissent. Puis les Envahisseurs. Puis vos Pouvoirs Lents. Et enfin, le Temps passe : on range, et on recommence. »',
 html:`<div class="flow ligne"><div>Esprits<small>Croissance, Énergie, cartes</small></div><span aria-hidden="true">→</span><div>Pouvoirs Rapides</div><span aria-hidden="true">→</span><div>Envahis<div>Envahisseurs</div><span aria-hidden="true">→</span><div>Pouvoirs Lentsshy;seurs</div><span aria-hidden="true">→</span><div>Pouvoirs Lents</div><span aria-hidden="true">→</span><div>Le Temps passe</div></div>
 <p class="big1">Tout le monde joue en même temps.</p>`},
{t:'La phase des Esprits',
 dire:'« Vous commencez par la Croissance. Votre plateau dit combien d\'options choisir, une seule pour la Rivière, et chaque option se fait en entier : poser une Présence sur l\'île, reprendre en main vos cartes défaussées, gagner une nouvelle carte Pouvoir… Ensuite, vous gagnez le chiffre découvert le plus élevé de votre piste Énergie. Sachez que l\'Énergie que vous ne dépensez pas reste à vous, d\'un tour à l\'autre. Enfin, vous jouez vos cartes, au plus autant que le chiffre découvert de votre piste Cartes jouées, et vous les payez tout de suite, même celles qui n\'agiront qu\'à la fin du tour. »',
 html:`<ol class="steps etiq"><li data-l="1">Croissance : le nombre d'options indiqué par votre plateau, chacune réalisée en entier.</li><li data-l="2">Gagner de l'Énergie : le chiffre découvert le plus élevé.</li><li data-l="3">Jouer des cartes : autant que la piste Cartes jouées, et les payer.</li></ol>`,
 pl:'Petit rappel',
 piege:'Toutes les cartes se paient maintenant, avant tout effet : l\'Énergie qu\'un Pouvoir rapporte ce tour paiera les cartes du tour suivant.'},
{t:'Vos cartes Pouvoir',
 dire:'« Sur chaque carte, vous lisez son coût en Énergie, sa vitesse, sa portée et sa cible. Une carte Rapide agit avant les Envahisseurs ; une carte Lente, après. Par contre, vous ne choisissez pas la cible en jouant la carte, mais au moment où elle agit. Une carte Lente peut donc attendre de voir ce que les Envahisseurs ont fait. Et sur chaque carte, il y a de petites icônes de couleur qui correspondent à des éléments. Ils ne se dépensent pas, ils se comptent : avec assez d\'éléments, le pouvoir inné de votre Esprit se déclenche, gratuitement. »',
 html:`<div class="duo"><div><h3>Rapide</h3><p>Agit avant les Envahisseurs.</p></div><div><h3>Lent</h3><p>Agit après les Envahisseurs.</p></div></div>
 <div class="duo"><div><h3>La cible</h3><p>Choisie quand la carte agit, à portée de l'une de vos Présences.</p></div><div><h3>Les éléments</h3><p>Ils se comptent pour votre pouvoir inné.</p></div></div>`,
 pl:'Attention',
 piege:'Un Pouvoir Rapide que vous n\'utilisez pas pendant la phase des Pouvoirs Rapides est perdu pour ce tour : il n\'attend pas les Pouvoirs Lents.'},
{t:'Les Envahisseurs',
 dire:'« Les Envahisseurs peuvent faire trois choses : explorer, ce qui les fait se répandre sur l\'île ; construire des Villages et des Cités ; et ravager ce qu\'il y a autour d\'eux. Sur leur plateau, trois emplacements, avec chacun une carte qui montre un terrain : ils n\'agissent que dans les terres de ce terrain. À chaque phase des Envahisseurs, on fait le Ravage, puis la Construction, puis on retourne une nouvelle carte pour l\'Exploration. Et ensuite, les cartes glissent vers la gauche. Autrement dit : ce qui est exploré aujourd\'hui sera construit demain, et ravagé après-demain. Vous voyez venir le danger, profitez-en ! Et voici la première façon de perdre : s\'il faut retourner une carte pour explorer et que la pioche est vide, c\'est perdu. »',
 html:`<div class="flow ligne"><div>Ravage</div><span aria-hidden="true">←</span><div>Construction</div><span aria-hidden="true">←</span><div>Exploration<small>nouvelle carte</small></div></div>
 <p class="big1">Ce qui est exploré aujourd'hui est construit demain, puis ravagé après-demain.</p>`,
 pl:'Première défaite',
 piege:'Il faut retourner une carte Envahisseurs pour l\'Exploration, et la pioche est vide : vous avez perdu.'},
{t:'Le Ravage et les Dahan',
 dire:'« Le Ravage, c\'est le moment où ça fait mal. Dans chaque terre ravagée, vous additionnez les Dégâts des Envahisseurs : 1 par Explorateur, 2 par Village, 3 par Cité. Le total de ces Dégâts blesse la terre : à partir de 2 Dégâts subis, elle reçoit une Désolation, pour indiquer que la terre a été abîmée. Puis ce même total de Dégâts frappe les Dahan : chaque tranche de 2 Dégâts en détruit un. Et si un Dahan reçoit juste 1 Dégât, il est blessé, et on met son jeton la tête en bas. Mais les Dahan ne se laissent pas faire, et ils ripostent : chaque Dahan encore debout inflige 2 Dégâts aux Envahisseurs de sa terre. »',
 html:`<div class="trio"><div><h3>Les Dégâts</h3><p>Explorateur 1 Dégât, Village 2 Dégâts, Cité 3 Dégâts.<br>Le tout s'additionne.</p></div><div><h3>La terre</h3><p>2 Dégâts ou plus : 1 Désolation.</p></div><div><h3>Les Dahan</h3><p>1 Dégât blesse un Dahan, 2 Dégâts en détruisent un. Les Dahan survivants ripostent en infligeant 2 Dégâts chacun aux Envahisseurs.</p></div></div>`,
 pl:'Petit piège à signaler',
 piege:'Le total des Dégâts ne se partage pas : il s\'applique en entier à la terre, puis en entier aux Dahan.'},
{t:'La Désolation',
 dire:'« Je vous avais dit qu\'on reparlerait des Désolations. Quand une Désolation arrive dans une terre, chaque Esprit qui y a une Présence en perd une, et elle est perdue pour de bon. Pire encore : si la terre avait déjà une Désolation, la nouvelle fait cascade, et une Désolation de plus part dans une terre voisine. Chaque Désolation posée sur l\'île est prise sur le plateau Envahisseurs, et si cet emplacement devient vide, vous perdez la partie. Un autre moyen de perdre la partie : un Esprit qui n\'a plus aucune Présence sur l\'île. »',
 html:`<div class="trio"><div><h3>Une Présence perdue</h3><p>Chaque Esprit présent dans la terre en perd une.</p></div><div><h3>La cascade</h3><p>Une Désolation est déjà sur la terre ? Une de plus dans une terre adjacente.</p></div><div><h3>Deux moyens de perdre</h3><p>Plus de Désolation sur le plateau Envahisseurs, ou un Esprit sans Présence sur l'île.</p></div></div>`,
 pl:'Petit rappel',
 piege:'Avant un Ravage, repérez les terres qui contiennent déjà une Désolation : c\'est là que la prochaine fera cascade.'},
{t:'Agir sur l\'île',
 dire:'« Alors, comment on se défend ? Eh bien, grâce à vos Pouvoirs. Certains infligent des Dégâts aux Envahisseurs : un Explorateur a 1 point de vie, un Village 2 points de vie, une Cité 3 points de vie. D\'autres Pouvoirs donnent ce qui s\'appelle de la Défense : elle réduit les Dégâts du prochain Ravage. D\'autres Pouvoirs encore pourront déplacer des Envahisseurs vers des terres voisines, ou encore rassembler des Dahan là où ils seront utiles. Un Pouvoir agit sur une seule terre, et sa cible doit être à portée d\'un de vos jetons Présence. Bonne nouvelle : chaque Village ou Cité détruits font peur aux Envahisseurs. Et c\'est ce que je vais vous expliquer dans l\'écran suivant, qui sera aussi le dernier. »',
 html:`<div class="trio"><div><h3>Dégâts</h3><p>Explorateur 1 point de vie, Village 2 points de vie, Cité 3 points de vie.</p></div><div><h3>Défense</h3><p>Protège la terre et les Dahan durant tout le tour en cours.</p></div><div><h3>Repousser, Rassembler</h3><p>Vers ou depuis une terre adjacente.</p></div></div>
 <p class="big1">Un Pouvoir, une terre : sa cible, à portée de l'une de vos Présences.</p>`},
{t:'La Peur et la victoire',
 dire:'« Vous vous souvenez, je vous avais dit que la victoire deviendrait plus facile ? Eh bien, c\'est grâce à la Peur. Chaque Village détruit rapporte 1 Peur, chaque Cité 2, et certains Pouvoirs en génèrent aussi. Quand vous avez accumulé assez de Peur, vous gagnez une carte Peur, souvent assez forte, qui affaiblira les Envahisseurs de plusieurs manières différentes au tour suivant. Et plus vous gagnez de cartes Peur, plus le niveau de Terreur monte. Au niveau 1, il faut chasser tous les Envahisseurs : Explorateurs, Villages et Cités. Au niveau 2, il suffit qu\'il ne reste ni Village ni Cité. Et au niveau 3, il suffit qu\'il ne reste aucune Cité. Et encore une bonne nouvelle : si vous gagnez la toute dernière carte Peur, c\'est tout simplement une victoire immédiate, quel que soit l\'état de l\'île. »',
 html:`<ol class="steps etiq"><li data-l="Terreur 1">Plus aucun Envahisseur sur l'île (Explorateur, Village et Cité).</li><li data-l="Terreur 2">Plus aucun Village ni Cité.</li><li data-l="Terreur 3">Plus aucune Cité.</li></ol>`}
],
plus:[
['Où les Envahisseurs explorent','À la première Exploration.'],
['Village ou Cité : ce qui se construit','À la première Construction.'],
['Un Dahan endommagé, qui se rétablit','Au premier Ravage qui fait 1 seul Dégât aux Dahan.'],
['La portée, la case Cible et les Sites Sacrés','Au premier Pouvoir qui part d\'un Site Sacré ou limite sa cible.'],
['River\'s Domain, la règle spéciale de la Rivière','Si quelqu\'un joue cet Esprit, avant sa première carte.'],
['Les seuils du pouvoir inné','Quand quelqu\'un approche de son premier seuil.'],
['Renoncer à un Pouvoir et garder ses éléments','Au premier Pouvoir qui ne sert à rien.'],
['Détruire, Retirer, Remplacer','Au premier Pouvoir qui en parle.'],
['La Réserve de Peur et les cartes Peur','À la première Peur générée.'],
['Les séparateurs de Terreur','À la première carte Peur qui en découvre un.'],
['Gagner une carte Pouvoir, Mineure ou Majeure','À la première Croissance qui en fait gagner une.'],
['Oublier une carte après un Pouvoir Majeur','Au premier Pouvoir Majeur gagné.'],
['Récupérer ses cartes','Quand quelqu\'un n\'a presque plus de cartes en main.'],
['Une terre, un tour, une fois ; faire le maximum','Au premier doute sur un Pouvoir.'],
['La carte Désolation et l\'Île désolée','Quand vous serez à l\'aise, pas pour la première partie.']],
aide:`<div><h3>Le tour</h3><ul><li>Phase des Esprits : Croissance, Énergie, jouer et payer ses cartes.</li><li>Pouvoirs Rapides, Envahisseurs, Pouvoirs Lents.</li><li>Le Temps passe.</li></ul></div>
<div><h3>Vos cartes</h3><ul><li>Payées en les jouant ; cible choisie quand elles agissent.</li><li>Rapide non utilisé : perdu pour le tour.</li><li>Énergie non dépensée : gardée.</li></ul></div>
<div><h3>Envahisseurs</h3><ul><li>Ravage, puis Construction, puis Exploration.</li><li>Puis les cartes glissent vers la gauche.</li></ul></div>
<div><h3>Ravage</h3><ul><li>Dégâts : Explorateur 1, Village 2, Cité 3.</li><li>Terre : 2 ou plus, 1 Désolation. Dahan : 2 en détruisent un.</li><li>Chaque Dahan survivant : 2 Dégâts.</li></ul></div>
<div><h3>Désolation</h3><ul><li>Une Présence de chaque Esprit détruite dans la terre.</li><li>Déjà une Désolation : cascade dans une terre adjacente.</li></ul></div>
<div><h3>Peur</h3><ul><li>Village détruit 1, Cité 2.</li><li>Cartes Peur gagnées : résolues au début de la phase des Envahisseurs suivante.</li></ul></div>
<div><h3>Victoire</h3><ul><li>Terreur 1 : plus d'Envahisseurs. 2 : ni Village ni Cité. 3 : plus de Cité.</li><li>Dernière carte Peur gagnée.</li></ul></div>
<div><h3>Défaites</h3><ul><li>Plus de Désolation sur le plateau Envahisseurs.</li><li>Un Esprit sans Présence sur l'île.</li><li>Pioche Envahisseurs vide au moment d'explorer.</li></ul></div>`
};
