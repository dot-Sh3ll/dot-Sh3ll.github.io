const EXPL={
ui:{ecran:'Écran {n} sur {t}',precedent:'Précédent',suivant:'Suivant',voirPlus:'Pour plus tard',voirAide:'Afficher l\'aide-mémoire',debut:'Revenir au début',
  aide:'Aide-mémoire',aideTitre:'Résumé de ce que vous pouvez faire en un tour',plus:'Pour plus tard',plusTitre:'Gardez-le pour plus tard',
  plusIntro:'Inutile d\'en parler avant le premier tour. Expliquez chaque point quand la partie le rencontre.',
  pleinEcran:'Plein écran',fleches:'Flèches du clavier pour avancer.',dire:'À dire',piege:'Piège à signaler'},
ecrans:[
{t:'Brass Birmingham en une phrase',
 dire:"« Nous sommes dans les Midlands, en Angleterre, entre 1770 et 1870. Vous êtes chacun un entrepreneur : vous allez construire des industries et les relier entre elles, d'abord par des canaux, puis par des chemins de fer. Le but, c'est de marquer le plus de points de victoire. La partie se joue en deux Périodes, la Période des canaux puis la Période des chemins de fer, et on compte les points à la fin de chacune. C'est un jeu de concurrence, mais personne ne joue dans son coin : vos canaux, votre charbon et votre bière vont servir aux autres, et les leurs vont vous servir à vous. Et gardez ceci en tête : certaines de vos industries peuvent rapporter des points deux fois… je vous dirai comment tout à la fin ! »",
 html:`<div class="trio"><div><h3>Deux Périodes</h3><p>Les canaux, puis les chemins de fer. Les points se comptent à la fin de chacune.</p></div><div><h3>Gagner</h3><p>Avoir le plus de points de victoire à la fin des chemins de fer.</p></div><div><h3>Ensemble, mais en concurrence</h3><p>Les canaux, le charbon et la bière des autres vous servent aussi.</p></div></div>`},
{t:'Le plateau',
 dire:"« Voici la carte des Midlands. Chaque lieu porte son nom sur une bannière de couleur et possède des cases, et chaque case montre l'industrie qu'on peut y construire. Entre les lieux, vous voyez des lignes : ce sont les canaux et les chemins de fer, et c'est seulement sur ces lignes imprimées qu'on pose des Liaisons. Au bord du plateau, voici les Marchands. On n'y construit rien, ce sont eux qui achètent vos marchandises. Ici, le Marché du charbon et le Marché du fer. Et tout autour du plateau, la piste Progression, où chacun a deux marqueurs : un pour ses points de victoire, un pour son Revenu. »",
 html:`<div class="quad"><div><h3>Les lieux</h3><p>Des cases, chacune pour une industrie.</p></div><div><h3>Les lignes</h3><p>Canaux et chemins de fer, où se posent les Liaisons.</p></div><div><h3>Les Marchands</h3><p>Au bord du plateau, ils achètent vos marchandises.</p></div><div><h3>La piste Progression</h3><p>Vos points de victoire et votre Revenu.</p></div></div>`,
 pl:'Attention',
 piege:'Vous avez deux marqueurs sur la piste Progression. Quand vous avancez votre Revenu ou vos points de victoire, vérifiez bien que vous déplacez le bon !'},
{t:'Votre plateau de joueur',
 dire:"« Devant vous, votre plateau de joueur range vos tuiles Industrie : six industries, empilées par niveau. Filatures de coton, Mines de charbon, Usines sidérurgiques, Manufactures, Usines de céramique et Brasseries. Vous prenez toujours la tuile de plus bas niveau, celle du dessus de la pile, et son coût est imprimé juste à côté : de l'argent, et parfois du charbon ou du fer. Chaque tuile a deux faces. Au recto, ce qu'elle demande. Au verso, celui avec la moitié noire, ce qu'elle rapporte : des points de victoire et du Revenu. Et voici le point important : une tuile posée sur le plateau ne rapporte rien tant qu'elle n'a pas été retournée. Comment on la retourne ? Je vous le dis un peu plus loin ! »",
 html:`<div class="duo"><div><h3>Recto</h3><p>Ce que la tuile demande pour être construite ou vendue.</p></div><div><h3>Verso</h3><p>Moitié noire : ses points de victoire et le Revenu qu'elle rapporte.</p></div></div>
 <p class="big1">Ce qu'il faut retenir : une tuile ne rapporte rien tant qu'elle n'est pas retournée.</p>`},
{t:'Votre tour',
 dire:"« À votre tour, vous faites deux actions, à choisir parmi six, et vous pouvez faire deux fois la même. Chaque action vous coûte une carte de votre main, même si vous passez. Seule la Construction demande une carte précise : pour tout le reste, n'importe quelle carte fait l'affaire. À la fin de votre tour, vous piochez pour revenir à 8 cartes. Sur les six actions, je vous en présente trois tout de suite : la Construction, le Réseau et la Vente. Les trois autres, je vous les expliquerai quand vous en aurez besoin. Et l'argent que vous dépensez, posez-le sur votre tuile Personnage. Il ne disparaît pas tout de suite… vous comprendrez pourquoi à la fin de la Manche ! »",
 html:`<div class="flow ligne"><div>Action 1<small>une carte</small></div><span aria-hidden="true">→</span><div>Action 2<small>une carte</small></div><span aria-hidden="true">→</span><div>Piocher<small>jusqu'à 8 cartes</small></div></div>
 <div class="duo"><div><h3>Expliquées maintenant</h3><p>Construction, Réseau et Vente.</p></div><div><h3>Expliquées le moment venu</h3><p>Développement, Emprunt et Prospection.</p></div></div>`,
 pl:'Petit rappel',
 piege:'Chaque action coûte une carte, même quand vous passez : vous défaussez toujours deux cartes par tour.'},
{t:'Construire',
 dire:"« Pour construire, c'est la carte qui compte. Avec une carte Lieu, vous construisez dans ce lieu-là. Avec une carte Industrie, vous construisez cette industrie, mais seulement dans un lieu de votre Réseau. Votre Réseau, ce sont les lieux où vous avez déjà une tuile Industrie, et ceux que touchent vos Liaisons. Vous posez la tuile sur une case libre qui montre son industrie, vous payez le coût imprimé sur votre plateau, et c'est fait ! Une Mine de charbon ou une Usine sidérurgique reçoit aussitôt ses cubes. Sachez aussi que, pendant la Période des canaux, vous n'avez droit qu'à une seule tuile par lieu. Les autres joueurs, eux, peuvent construire dans le même lieu que vous. »",
 html:`<div class="duo"><div><h3>Carte Lieu</h3><p>Construire dans ce lieu, même hors de votre Réseau.</p></div><div><h3>Carte Industrie</h3><p>Construire cette industrie dans un lieu de votre Réseau.</p></div></div>
 <div class="ex-cadre"><h4>Votre Réseau</h4><p>Les lieux où vous avez une tuile Industrie, et ceux que touchent vos Liaisons.</p></div>`,
 pl:'Petit rappel',
 piege:'Pendant la Période des canaux, vous gardez une seule de vos tuiles Industrie par lieu, toute la Période.'},
{t:'Les canaux',
 dire:"« L'action Réseau pose une Liaison. Pendant la Période des canaux, ce sont des canaux : 3 £ pièce, un seul par action, sur une ligne de canal libre qui touche votre Réseau. Et tant que vous n'avez rien sur le plateau, votre premier canal se pose où vous voulez. À quoi servent les Liaisons ? D'abord à agrandir votre Réseau, puisque les deux lieux touchés y entrent. Ensuite à relier les lieux entre eux. Et là, peu importe à qui sont les canaux : ceux de vos adversaires vous relient aussi bien que les vôtres ! Vous allez voir tout de suite pourquoi c'est si important d'être relié. »",
 html:`<div class="duo"><div><h3>Agrandir votre Réseau</h3><p>Les deux lieux touchés y entrent.</p></div><div><h3>Relier les lieux</h3><p>Par une suite continue de Liaisons, à qui qu'elles soient.</p></div></div>
 <p class="big1">Le Réseau sert à construire, et « relié » sert pour le charbon, la bière et la Vente. Ce n'est pas la même chose !</p>`},
{t:'Le charbon, le fer et la bière',
 dire:"« Certaines constructions demandent du charbon ou du fer, et les ventes demandent souvent de la bière. Le charbon voyage par les canaux : vous le prenez sur la Mine reliée la plus proche, la vôtre ou celle d'un adversaire, et il est gratuit ! S'il n'y a aucune Mine reliée, vous l'achetez au Marché du charbon, à condition d'être relié à un Marchand. Le fer, lui, voyageait en charrette : vous le prenez sur n'importe quelle Usine sidérurgique du plateau, sans aucun lien, gratuitement aussi, et sinon au Marché du fer. Et la bière ? Vos Brasseries vous servent où qu'elles soient, alors que celle d'un adversaire doit être reliée. Et la bière, elle, ne s'achète jamais ! »",
 html:`<div class="trio"><div><h3>Charbon</h3><p>Sur la Mine reliée la plus proche, à qui qu'elle soit. Sinon au Marché, si vous êtes relié à un Marchand.</p></div><div><h3>Fer</h3><p>Sur n'importe quelle Usine sidérurgique, sans lien. Sinon au Marché.</p></div><div><h3>Bière</h3><p>Vos Brasseries sans lien, celles des autres si elles sont reliées. Elle ne s'achète jamais.</p></div></div>`,
 pl:'Attention',
 piege:'Le Marché du charbon ne sert que s\'il n\'y a aucune Mine reliée. Le charbon d\'une Mine reliée, même adverse, passe toujours avant.'},
{t:'Vendre et retourner vos tuiles',
 dire:"« Je vous l'avais promis : voici comment on retourne une tuile ! Il y a deux façons. Une Mine de charbon, une Usine sidérurgique ou une Brasserie se retourne quand son dernier cube ou son dernier Tonneau la quitte, même si c'est un adversaire qui l'a pris. Bonne nouvelle pour son propriétaire ! Les Filatures de coton, les Manufactures et les Usines de céramique, elles, se retournent avec l'action Vente : votre tuile doit être reliée à un Marchand qui montre l'icône de cette industrie, et vous fournissez la bière indiquée en haut à droite de la tuile. Dès qu'une tuile est retournée, vous avancez votre marqueur de Revenu du nombre de cases indiqué par sa flèche. Ses points de victoire, eux, attendront la fin de la Période. »",
 html:`<div class="duo"><div><h3>Mines, Usines sidérurgiques, Brasseries</h3><p>Retournées quand leur dernier cube ou Tonneau part.</p></div><div><h3>Filatures, Manufactures, Usines de céramique</h3><p>Retournées par la Vente : un Marchand relié qui montre l'icône, et la bière demandée.</p></div></div>
 <p class="big1">Une tuile retournée fait avancer votre Revenu tout de suite. Ses points se comptent à la fin de la Période.</p>`},
{t:'La fin de la Manche',
 dire:"« Quand tout le monde a joué, la Manche se termine. Vous vous souvenez de l'argent posé sur votre tuile Personnage ? Eh bien, c'est lui qui décide de l'ordre du tour : celui qui a dépensé le moins jouera en premier à la Manche suivante, et celui qui a dépensé le plus jouera en dernier. À égalité, l'ordre ne change pas. Puis cet argent retourne à la banque. Ensuite, chacun touche son revenu. Regardez la pièce imprimée à côté de votre marqueur de Revenu : c'est votre Niveau de revenu, et la banque vous verse cette somme. Au départ, il est à zéro, et sachez qu'il peut même devenir négatif. Dans ce cas, c'est vous qui payez la banque ! »",
 html:`<ol class="steps etiq"><li data-l="1">L'ordre du tour : moins vous avez dépensé, plus tôt vous jouerez.</li><li data-l="2">L'argent dépensé retourne à la banque.</li><li data-l="3">Le revenu : la banque vous verse votre Niveau de revenu, ou vous la payez s'il est négatif.</li></ol>`},
{t:'La fin de la Période des canaux',
 dire:"« La Période se termine quand toutes les cartes ont été jouées : 10 Manches à deux joueurs, 9 à trois, 8 à quatre. On compte alors les points. D'abord vos Liaisons : chacune rapporte 1 point par icône de Liaison dans les deux lieux qu'elle relie, sur les tuiles retournées, à qui qu'elles soient, et sur les bannières des Marchands. Puis on retire les canaux. Ensuite, vos tuiles retournées rapportent les points inscrits en bas à gauche. Et le plateau se transforme : toutes les tuiles de niveau 1 quittent le plateau, mais celles de niveau 2 et plus restent ! On mélange les cartes, chacun en reprend 8, et c'est parti pour les chemins de fer. »",
 html:`<ol class="steps etiq"><li data-l="1">Les Liaisons : 1 point par icône ⬡ des deux lieux reliés, puis on les retire.</li><li data-l="2">Les tuiles retournées : les points inscrits en bas à gauche.</li><li data-l="3">Les tuiles de niveau 1 quittent le plateau, celles de niveau 2 et plus restent.</li></ol>`,
 pl:'Attention',
 piege:'Une tuile qui n\'a pas été retournée ne rapporte aucun point.'},
{t:'Les chemins de fer et la fin de la partie',
 dire:"« Place aux trains ! L'action Réseau pose maintenant une Liaison ferroviaire, sur une ligne de chemin de fer, pour 5 £ et un cube de charbon. Vous pouvez même en poser deux d'un coup, pour 15 £, un charbon chacune et un Tonneau de bière. Et bonne nouvelle : vous pouvez désormais construire plusieurs tuiles dans un même lieu. Cette Période dure autant de Manches que la première, et il n'y a pas de revenu à la toute dernière Manche. Puis on compte les points exactement comme à la fin des canaux. Vous vous souvenez, je vous avais dit que certaines industries pouvaient rapporter deux fois ? Eh bien, vos tuiles de niveau 2 et plus, retournées pendant les canaux, sont toujours là… et elles comptent une seconde fois ! Le joueur qui a le plus de points gagne. »",
 html:`<div class="duo"><div><h3>Liaison ferroviaire</h3><p>5 £ et 1 charbon. Deux d'un coup : 15 £, 1 charbon chacune et 1 Tonneau de bière.</p></div><div><h3>Construire</h3><p>Plusieurs de vos tuiles dans un même lieu.</p></div></div>
 <p class="big1">Les tuiles de niveau 2 et plus restées sur le plateau comptent une seconde fois !</p>`,
 pl:'Petit rappel',
 piege:'Chaque Liaison ferroviaire doit être reliée à sa source de charbon, une fois posée.'}
],
plus:[
['Développement : sauter des niveaux, 1 fer par tuile retirée','Quand quelqu\'un veut sauter des niveaux.'],
['Emprunt : 30 £, et le marqueur de Revenu recule de 3 Niveaux de revenu','Au premier joueur à court d\'argent.'],
['Prospection et cartes Joker','Quand quelqu\'un n\'a pas la carte qu\'il lui faut.'],
['La bière des Marchands et leur Bonus','À la première Vente.'],
['Plusieurs ventes en une seule action','À la première Vente.'],
['Une Mine ou une Usine sidérurgique qui vend ses cubes au Marché','À la première Mine ou Usine sidérurgique construite.'],
['Quelle case choisir quand une case montre deux industries','Au premier doute.'],
['Construire par-dessus une tuile de niveau inférieur','Quand une case vient à manquer.'],
['Les Usines de céramique à ampoule','Au premier Développement d\'une Usine de céramique.'],
['Un revenu négatif qu\'on ne peut pas payer','Au premier joueur qui ne peut pas payer.'],
['Les Fermes-Brasseries','À la première Brasserie construite.'],
['Les tuiles « Période des canaux uniquement »','Au début de la Période des chemins de fer.'],
['L\'égalité en fin de partie','Au décompte final, si besoin.'],
['Plus de 100 points : un deuxième tour de piste','Quand un marqueur dépasse 100.']
],
aide:`<div><h3>Le tour</h3><ul><li>Deux actions, une carte chacune, même pour passer.</li><li>Une seule action à la toute première Manche.</li><li>Piocher pour revenir à 8 cartes.</li><li>L'argent dépensé va sur votre tuile Personnage.</li></ul></div>
<div><h3>Construire</h3><ul><li>Carte Lieu : dans ce lieu. Carte Industrie : dans votre Réseau.</li><li>Tuile de plus bas niveau, coût imprimé sur votre plateau.</li><li>Canaux : une seule de vos tuiles par lieu.</li></ul></div>
<div><h3>Réseau</h3><ul><li>Canal : 3 £, un par action.</li><li>Chemin de fer : 5 £ et 1 charbon. Deux d'un coup : 15 £, 1 charbon chacun et 1 bière.</li></ul></div>
<div><h3>Ressources</h3><ul><li>Charbon : Mine reliée la plus proche, sinon Marché si relié à un Marchand.</li><li>Fer : n'importe quelle Usine sidérurgique, sinon Marché.</li><li>Bière : vos Brasseries, ou celles des autres si elles sont reliées.</li></ul></div>
<div><h3>Vente</h3><ul><li>Tuile reliée à un Marchand qui montre son icône.</li><li>Fournir la bière demandée, retourner la tuile, avancer le Revenu.</li></ul></div>
<div><h3>Fin de la Manche</h3><ul><li>Moins on a dépensé, plus tôt on joue.</li><li>Chacun touche son Niveau de revenu, ou le paie s'il est négatif.</li></ul></div>
<div><h3>Fin d'une Période</h3><ul><li>Liaisons : 1 point par icône ⬡ des deux lieux.</li><li>Puis les tuiles retournées.</li><li>Après les canaux, le niveau 1 quitte le plateau.</li></ul></div>`
};
