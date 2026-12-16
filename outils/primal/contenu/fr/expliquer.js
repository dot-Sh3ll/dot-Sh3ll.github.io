/* Primal: The Awakening, « Expliquer le jeu ». Seules sources : le livret de règles (Prologue, pages 5 à 35, version anglaise
   en cas d'écart avec la traduction française) et la FAQ v2.1. Termes imprimés sur le matériel gardés en anglais (choix de Paul, 16/12/2026). */
const EXPL={
ui:{ecran:'Écran {n} sur {t}',precedent:'Précédent',suivant:'Suivant',voirPlus:'Pour plus tard',voirAide:'Afficher l\'aide-mémoire',debut:'Revenir au début',
  aide:'Aide-mémoire',aideTitre:'Résumé de ce que vous pouvez faire en un tour',plus:'Pour plus tard',plusTitre:'Gardez-le pour plus tard',
  plusIntro:'Inutile d\'en parler avant le premier tour. Expliquez chaque point quand la partie le rencontre.',
  pleinEcran:'Plein écran',fleches:'Flèches du clavier pour avancer.',dire:'À dire',piege:'Piège à signaler'},
ecrans:[
{t:'Primal en une phrase',
 dire:"« Dans Primal, vous êtes des chasseurs, et vous jouez tous ensemble contre un seul adversaire : un monstre gigantesque. Pour gagner, il faut faire tomber sa santé à zéro. Mais le temps est compté ! La chasse dure dix rounds, pas un de plus : si le monstre est encore debout à la fin du dixième, vous avez perdu. Vous perdez aussi si, à un moment, plus aucun chasseur n'est debout. Et voici le plus étonnant : le monstre n'a pas de tour à lui. Alors comment fait-il pour vous attaquer ? Vous allez voir… c'est vous qui allez le provoquer ! »",
 html:`<div class="trio"><div><h3>Tous ensemble</h3><p>Une équipe de chasseurs contre un seul monstre.</p></div><div><h3>Gagner</h3><p>Faire tomber la santé du monstre à 0.</p></div><div><h3>Perdre</h3><p>Plus aucun chasseur debout, ou la fin du round 10.</p></div></div>`},
{t:'Le monstre',
 dire:"« Voici le plateau du monstre. Tout en haut, sa piste de santé : il commence à 10, et chaque blessure que vous lui infligez le fait descendre d'un cran. Sous le plateau, sa carte Stance, c'est-à-dire sa posture du moment. Elle vous dit trois choses : combien de dégâts il faut pour le blesser, combien il vous en inflige quand il frappe, et de quels côtés on peut l'attaquer. Il a trois Stances, et plus il est blessé, plus il devient dangereux ! Avec chaque Stance arrivent ses cartes Peril, des capacités du monstre qui restent actives, et une carte Objectif, un défi qui vous rapporte un bonus si vous le relevez. Et ces trois cartes face cachée, sur son plateau ? Ce sont ses cartes Behavior, ses coups. Gardez-les à l'œil, on y revient très vite. »",
 html:`<div class="quad"><div><h3>Sa santé</h3><p>Elle commence à 10. À 0, il est vaincu.</p></div><div><h3>Sa carte Stance</h3><p>Sa posture du moment : sa résistance, ses dégâts, ses côtés exposés.</p></div><div><h3>Peril et Objectif</h3><p>Des capacités toujours actives, et un défi à relever pour un bonus.</p></div><div><h3>Ses cartes Behavior</h3><p>Trois cartes face cachée : ses coups à venir.</p></div></div>`,
 pl:'Petit rappel',
 piege:'Quand le monstre change de Stance, ses cartes Peril et Objectif changent aussi. Prenez le temps de les relire !'},
{t:'Le plateau de combat',
 dire:"« Le monstre est au centre, et vous tournez autour de lui. Le plateau est découpé en quatre secteurs, nommés d'après le monstre : le front devant lui, le rear dans son dos, et un flank de chaque côté. Attention : quand le monstre se tourne vers l'un d'entre vous, les secteurs tournent avec lui ! Celui qu'il regarde devient le front, et tous les autres changent de nom. Pourquoi est-ce si important ? Parce qu'on ne peut pas l'attaquer de partout. Sa carte Stance porte un petit schéma : les côtés en rouge sont exposés, les côtés en noir sont protégés. Vos attaques ne passent que depuis un côté exposé. Il va donc falloir bouger ! »",
 html:`<div class="duo"><div><h3>Quatre secteurs</h3><p>Front, rear et deux flank, toujours nommés d'après l'orientation du monstre.</p></div><div><h3>Côtés exposés</h3><p>En rouge sur la carte Stance. On n'attaque que depuis l'un d'eux.</p></div></div>
 <p class="big1">Ce qu'il faut retenir : quand le monstre se tourne, les secteurs tournent avec lui.</p>`},
{t:'Votre chasseur',
 dire:"« Devant vous, votre plateau Chasseur. Votre arme donne les dégâts de vos attaques. Votre armure et votre heaume, eux, donnent votre santé : additionnez leurs points de vie, c'est ce que vous pouvez encaisser avant de tomber KO. Vous avez aussi une potion, à boire au début d'un round, une seule fois. Et cette carte posée à droite de votre plateau, c'est votre Mastery, la technique signature de votre chasseur. Pour l'instant, elle dort. À vous de la débloquer pendant le combat, je vous montrerai comment le moment venu. Enfin, votre deck de cartes Action : ce sont tous vos gestes, offensifs comme défensifs. Vous en avez 5 en main. »",
 html:`<div class="quad"><div><h3>Votre arme</h3><p>Les dégâts de vos cartes Attaque.</p></div><div><h3>Armure et heaume</h3><p>Leurs points de vie additionnés font votre santé.</p></div><div><h3>Votre potion</h3><p>Un coup de pouce, une seule fois.</p></div><div><h3>Votre Mastery</h3><p>Une technique signature, à débloquer pendant le combat.</p></div></div>`},
{t:'Vos cartes Action',
 dire:"« Vos cartes ont quatre couleurs. Les rouges sont des Attaques : elles infligent au monstre les dégâts de votre arme. Les bleues sont des Manœuvres : elles retirent un jeton Struggle au monstre, et vous verrez bientôt pourquoi c'est précieux. Les vertes sont des Esquives et les jaunes des Parades : ce sont vos cartes défensives. En plus de sa couleur, chaque carte a son propre texte, qui s'applique quand vous la jouez. Mais voici la petite chose coquine : jouer une carte, ça se paie… avec d'autres cartes ! Son coût en stamina est en haut à gauche. Pour le payer, vous défaussez des cartes de votre main, et chacune rapporte autant de stamina qu'elle a d'icônes en bas à gauche. Votre main, c'est donc à la fois vos coups et votre souffle. »",
 html:`<div class="trio"><div><h3>Attaque, en rouge</h3><p>Les dégâts de votre arme.</p></div><div><h3>Manœuvre, en bleu</h3><p>Retirer 1 jeton Struggle au monstre.</p></div><div><h3>Esquive en vert, Parade en jaune</h3><p>Vos cartes défensives.</p></div></div>
 <p class="big1">Ce qu'il faut retenir : vous payez vos cartes en défaussant d'autres cartes.</p>`,
 pl:'Petit rappel',
 piege:'Défaussez vos cartes une à une, et arrêtez-vous dès que le coût est payé. La stamina en trop est perdue.'},
{t:'Votre tour',
 dire:"« Un round, c'est un tour chacun, dans le sens horaire. Et votre tour suit toujours quatre phases. D'abord le Mouvement : vous pouvez payer 1 stamina pour passer dans un secteur voisin. Si vous restez sur place, vous devenez Threatened, c'est-à-dire menacé : une cible facile ! Vous prenez ce jeton, et je vous dirai dans un instant ce qu'il vous coûte. Ensuite l'Action : vous jouez vos cartes, jusqu'à cinq. Puis l'Attrition : c'est le moment où le monstre vous fait payer vos imprudences, je vous l'explique un peu plus loin. Et enfin la Fin du tour : vous défaussez les cartes jouées, et vous repiochez pour revenir à 5 cartes en main. »",
 html:`<ol class="steps etiq"><li data-l="Phase 1">Mouvement : payer 1 stamina pour changer de secteur, ou devenir Threatened.</li><li data-l="Phase 2">Action : jouer jusqu'à 5 cartes de sa main.</li><li data-l="Phase 3">Attrition : payer le prix du risque.</li><li data-l="Phase 4">Fin du tour : défausser les cartes jouées, puis revenir à 5 cartes en main.</li></ol>`,
 pl:'Attention',
 piege:'Rester sur place n\'est jamais gratuit : vous devenez Threatened, et vous le restez jusqu\'à votre prochain déplacement.'},
{t:'Votre séquence',
 dire:"« Les cartes que vous jouez se posent en ligne, de gauche à droite : c'est votre séquence. Et l'ordre compte énormément ! Regardez le texte de vos cartes : beaucoup portent une petite icône qui veut dire, par exemple, “si la carte suivante est une Attaque” ou “si cette carte suit une Parade”. Bien enchaînées, vos cartes vous font piocher ou frapper plus fort. C'est là que se cachent les combos ! Chaque carte se résout entièrement avant de jouer la suivante. Autre chose : certaines cartes portent une icône rouge en haut à droite. Ce sont les cartes aggro. Dès que vous en jouez une, vous prenez le jeton Aggro : vous venez d'attirer l'attention du monstre, et il se tournera vers vous à la fin de votre tour. Souvenez-vous des côtés exposés… »",
 html:`<div class="duo"><div><h3>L'ordre compte</h3><p>Les icônes de vos cartes récompensent les bons enchaînements.</p></div><div><h3>Carte aggro</h3><p>Icône rouge en haut à droite : prendre aussitôt le jeton Aggro.</p></div></div>
 <p class="big1">À la fin de chaque tour, le monstre se tourne vers le joueur qui a le jeton Aggro.</p>`},
{t:'Le monstre réagit',
 dire:"« C'est maintenant que je vous explique comment le monstre attaque. Vous vous souvenez de ses trois cartes Behavior, face cachée ? Regardez leur dos : chacune porte une icône, et cette icône montre ce qui la déclenche. Jouer une Attaque, jouer une Manœuvre, une Parade ou une Esquive, commencer son tour devant lui, sur son flanc ou dans son dos, devenir Threatened… Dès que l'un de vous fait ce que montre l'icône, on retourne la carte, on applique son effet, puis on la défausse et on la remplace par une nouvelle. Eh oui : vous savez toujours ce qui va le faire réagir, mais jamais ce qu'il va faire ! C'est là tout le sel du jeu : choisir quelle carte vous acceptez de déclencher, et laquelle vous contournez. »",
 html:`<ol class="steps etiq"><li data-l="1">Un joueur fait ce que montre le dos d'une carte Behavior.</li><li data-l="2">On retourne la carte et on applique son effet.</li><li data-l="3">On la défausse, puis on la remplace par la carte du dessus du deck.</li></ol>`,
 pl:'Petit rappel',
 piege:'Terminez toujours entièrement l\'effet de votre carte avant de retourner la carte Behavior qu\'elle déclenche.'},
{t:'L\'Attrition',
 dire:"« Revenons à la troisième phase de votre tour. Une fois vos cartes jouées, vous révélez la première carte du deck Attrition. Elle porte un chiffre : c'est le nombre de cartes défensives, Esquives ou Parades, qu'il vous faut dans votre séquence. Si vous en avez autant ou plus, tout va bien. Sinon, vous subissez les dégâts indiqués sur la carte Stance. Autrement dit : plus vous jouez agressif, plus vous risquez de prendre des coups ! Et c'est ici que le jeton Threatened se paie. Si vous êtes menacé, vous révélez deux cartes Attrition au lieu d'une, et vous gardez la pire pour vous. Vous comprenez maintenant pourquoi il vaut mieux bouger. »",
 html:`<div class="duo"><div><h3>Assez de cartes défensives</h3><p>Autant ou plus que la valeur révélée : aucun dégât.</p></div><div><h3>Pas assez</h3><p>Subir les dégâts de la carte Stance.</p></div></div>
 <div class="ex-cadre"><h4>Si vous êtes Threatened</h4><p>Révélez deux cartes Attrition, et gardez la pire.</p></div>`},
{t:'Struggle et Unleash',
 dire:"« Chose que je ne vous ai pas encore dite : le monstre se met en rage tout seul. Au début de chaque round, il gagne des jetons Struggle, un par joueur. Certaines de ses cartes Behavior en dépensent pour frapper plus fort. Et dès qu'il en a trois par joueur, il se déchaîne : c'est l'Unleash. Tout le monde subit les dégâts de sa carte Stance, d'un seul coup, puis il ne garde qu'un jeton par joueur. Comment l'en empêcher ? Vous vous souvenez des Manœuvres, les cartes bleues ? Chacune lui retire un jeton Struggle. Vous allez donc devoir trouver votre équilibre entre trois choses : attaquer, vous défendre, et calmer le monstre. »",
 html:`<div class="trio"><div><h3>Au début du round</h3><p>Le monstre gagne 1 Struggle par joueur.</p></div><div><h3>À 3 Struggle par joueur</h3><p>Unleash ! Tous les chasseurs subissent les dégâts de la carte Stance.</p></div><div><h3>Vos Manœuvres</h3><p>Chacune retire 1 Struggle.</p></div></div>`},
{t:'Les blessures, le KO et la fin de la chasse',
 dire:"« Quand vous attaquez, vos dégâts se posent sur la carte Stance du monstre. Dès qu'ils atteignent sa résistance, la valeur Toughness de la carte, vous en retirez autant et le monstre perd un point de santé : c'est une blessure. Et quand sa santé descend jusqu'au palier inscrit sur la carte, il change de Stance. Sa résistance, ses dégâts, ses côtés exposés : tout peut changer ! De votre côté, si vos dégâts atteignent votre santé, vous tombez KO. Rassurez-vous, ce n'est pas la fin. Vous passez deux tours à terre, puis vous vous relevez, avec une carte Blessure dans votre deck et une armure ou un heaume qui ne vous protège plus. Mais souvenez-vous : si plus personne n'est debout, ou si le dixième round se termine, la chasse est perdue. À l'inverse, à la seconde où la santé du monstre tombe à zéro, vous avez gagné ! »",
 html:`<div class="duo"><div><h3>Blesser le monstre</h3><p>Autant de dégâts que sa Toughness : sa santé baisse de 1.</p></div><div><h3>Changer de Stance</h3><p>À chaque palier de santé, une nouvelle carte Stance, plus dangereuse.</p></div></div>
 <div class="ex-cadre"><h4>Si vous tombez KO</h4><p>Deux tours à terre, une carte Blessure dans votre deck, et une armure ou un heaume qui ne protège plus.</p></div>
 <p class="big1">Santé du monstre à 0 : la chasse est gagnée sur-le-champ !</p>`}
],
plus:[
['Assist : défausser une carte pour faire piocher le joueur actif','Dès qu\'un joueur a une carte Assist en main.'],
['La potion et les capacités Consume','Au début d\'un round, quand quelqu\'un veut boire sa potion.'],
['Le jeton Stamina, gagné avec 2 cartes ou plus en main','À la fin de la première phase d\'Action.'],
['Activer sa carte Mastery','Quand un joueur pose son premier compteur dessus.'],
['Les terrains du plateau de combat','Quand un chasseur entre dans un secteur qui en porte un.'],
['L\'effet Boost d\'une carte Behavior','À la première carte Behavior qui en a un.'],
['Les cartes Rampage','À la première carte Rampage en jeu.'],
['Plusieurs cartes Behavior déclenchées en même temps','La première fois que cela arrive.'],
['Le remplacement d\'une carte Behavior au début du round','Au début du round 2.'],
['Le joueur Aggro devient premier joueur','Au début du round 2.'],
['Le deck Behavior qui se vide : 1 Struggle de plus','Quand la dernière carte du deck Behavior entre en jeu.'],
['Les dégâts de fatigue, quand votre deck se vide','Quand un deck Action est presque vide.'],
['Ranimer un chasseur KO','Au premier KO.'],
['Armure et heaume abîmés tous les deux : hors-jeu','Au deuxième KO d\'un même chasseur.'],
['L\'ordre des effets simultanés : Stance, Peril, Behavior, puis le reste','Quand deux effets se déclenchent en même temps.'],
['Les mots-clés des cartes','À chaque nouveau mot-clé, dans le glossaire du livret.']
],
aide:`<div><h3>Le round</h3><ul><li>Chacun peut résoudre une capacité Consume.</li><li>Le monstre gagne 1 Struggle par joueur.</li><li>Un tour chacun, en commençant par le joueur Aggro.</li><li>Effets « À la fin du round », puis round suivant.</li></ul></div>
<div><h3>Votre tour</h3><ul><li>Mouvement : 1 stamina pour un secteur adjacent, sinon Threatened.</li><li>Action : jusqu'à 5 cartes, de gauche à droite.</li><li>Attrition : une carte, deux si vous êtes Threatened.</li><li>Fin du tour : défausser, revenir à 5 cartes, tourner le monstre vers le joueur Aggro.</li></ul></div>
<div><h3>Vos cartes</h3><ul><li>Attaque : les dégâts de votre arme, depuis un côté exposé.</li><li>Manœuvre : retirer 1 Struggle.</li><li>Esquive et Parade : cartes défensives.</li><li>Carte aggro : prendre le jeton Aggro.</li></ul></div>
<div><h3>Payer la stamina</h3><ul><li>Défausser des cartes, une à une : 1 stamina par icône en bas à gauche.</li><li>S'arrêter dès que le coût est payé.</li></ul></div>
<div><h3>Le monstre réagit</h3><ul><li>Le dos d'une carte Behavior montre ce qui la déclenche.</li><li>La retourner, appliquer son effet, la remplacer.</li><li>À 3 Struggle par joueur : Unleash, tous subissent les dégâts de la Stance.</li></ul></div>
<div><h3>Attrition</h3><ul><li>Au moins autant de cartes défensives que la valeur révélée : aucun dégât.</li><li>Sinon, les dégâts de la carte Stance.</li></ul></div>
<div><h3>Blessures et KO</h3><ul><li>Dégâts égaux à la Toughness : le monstre perd 1 point de santé.</li><li>KO : deux tours à terre, une carte Blessure, une armure ou un heaume abîmé.</li><li>Victoire à 0 de santé. Défaite si plus personne n'est debout, ou à la fin du round 10.</li></ul></div>`
};
