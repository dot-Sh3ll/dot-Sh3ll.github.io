const EXPL={
ui:{ecran:'Écran {n} sur {t}',precedent:'Précédent',suivant:'Suivant',voirPlus:'Pour plus tard',voirAide:'Afficher l\'aide-mémoire',debut:'Revenir au début',
  aide:'Aide-mémoire',aideTitre:'Résumé de ce que vous pouvez faire en un tour',plus:'Pour plus tard',plusTitre:'Gardez-le pour plus tard',
  plusIntro:'Inutile d\'en parler avant le premier tour. Expliquez chaque point quand la partie le rencontre.',
  pleinEcran:'Plein écran',fleches:'Flèches du clavier pour avancer.',dire:'À dire',piege:'Piège à signaler'},
ecrans:[
{t:'Speakeasy en une phrase',
 dire:"« New York, 1920. La Prohibition vient d'interdire l'alcool, et vous comptez bien en vivre ! Vous dirigez chacun une famille mafieuse : vous allez ouvrir des bars clandestins, les Speakeasies, les approvisionner, et prendre le contrôle de Manhattan. Pour gagner, c'est simple : il faut être le plus riche à la fin de la partie. Nous jouerons quatre ACTES de 4, 3, 3 et 1 manches, et à chaque manche, chacun joue un seul tour. Faites le compte : vous n'aurez que onze tours dans toute la partie ! Et sachez que les trois premiers ACTES se finiront avec leur lot d'éléments perturbateurs… mais ça, je vous le raconterai plus tard. »",
 html:`<div class="trio"><div><h3>Pour gagner</h3><p>Avoir le plus d'argent à la fin de la partie.</p></div><div><h3>Quatre ACTES</h3><p>De 4, 3, 3 et 1 manches.</p></div><div><h3>Onze tours</h3><p>Un seul tour par manche, alors chacun compte !</p></div></div>`},
{t:'Manhattan',
 dire:"« Voici la ville que nous allons nous partager. Elle a trois Zones, Downtown, Midtown et Uptown, découpées en Districts. Dans chaque District, vous voyez des emplacements : c'est là que vous ouvrirez vos Bâtiments, et vous prendrez au passage la tuile Ville qui vous y attend. Certains Districts sont déjà tenus par des Mafieux, avec leurs propres Speakeasies. D'autres ont un Flic, et vous verrez qu'il peut vous gâcher la soirée ! Tout autour, dans les Ports, des Bateaux remplis d'alcool. Et en haut du plateau, les huit Lieux où vous irez négocier avec des Personnes Véreuses à chaque tour. »",
 html:`<div class="quad"><div><h3>Les Districts</h3><p>Des emplacements pour vos Bâtiments, avec une tuile Ville à prendre.</p></div><div><h3>Mafieux et Flics</h3><p>Ils occupent déjà une partie de la ville.</p></div><div><h3>Les Ports</h3><p>Des Bateaux de contrebandiers y vendent leur alcool.</p></div><div><h3>Les huit Lieux</h3><p>En haut du plateau, c'est là que vous agissez.</p></div></div>`},
{t:'Votre famille',
 dire:"« Devant vous, votre plateau Activités montre de quoi votre famille est capable. Il y a quatre Activités. Le Salon VIP, c'est le nombre de Gangsters que vous gardez sous la main. La Soirée, le nombre de tonneaux que vous pourrez vendre. La Distillerie, le nombre de tonneaux que vous pourrez produire. Et la Flotte, la distance que parcourent vos Camions. À cela s'ajoute votre Force, pour attaquer et pour vous défendre. Tout commence au niveau 1. Chaque fois que vous gagnez un niveau, votre Notoriété avance aussi d'une case : on parle de vous en ville, et vos clients paient leurs verres plus cher ! »",
 html:`<div class="quad"><div><h3>Salon VIP</h3><p>Vos Gangsters prêts à partir.</p></div><div><h3>Soirée</h3><p>Le nombre de tonneaux que vous pourrez vendre.</p></div><div><h3>Distillerie</h3><p>Le nombre de tonneaux que vous pourrez produire.</p></div><div><h3>Flotte</h3><p>La portée de vos Camions.</p></div></div>
 <p class="big1">Et votre Force, pour attaquer comme pour vous défendre.</p>`,
 pl:'Petit rappel',
 piege:'Un niveau de plus, c\'est toujours une case de Notoriété en plus. Votre Notoriété est la somme de vos cinq niveaux !'},
{t:'Votre cash et votre coffre',
 dire:"« Parlons argent, puisque c'est lui qui vous fera gagner. Vous en avez à deux endroits. Devant vous, votre cash : 15 $ pour commencer, et c'est là qu'arrive l'argent de vos ventes. Derrière votre écran, votre coffre : 30 $ au départ, à l'abri des regards. Attention, l'argent du coffre est sale ! Il viendra principalement de votre grand patron, Lucky Luciano, quand il vous récompensera pour votre mainmise sur Manhattan, ou de vos comptables, quand ils falsifieront vos comptes. Cela étant dit, vous pouvez payer avec votre cash ou avec votre argent sale. Par contre, il faudra blanchir celui du coffre : payer 1 $ vous en coûtera 2 ! Rassurez-vous, à la fin de la partie, chaque dollar du coffre compte entièrement. »",
 html:`<div class="duo"><div><h3>Le cash, 15 $ au départ</h3><p>Devant vous. Il vient de vos ventes, et il sert à payer.</p></div><div><h3>Le coffre, 30 $ au départ</h3><p>Caché. Il vient de Lucky Luciano et de vos Livres Comptables.</p></div></div>`,
 pl:'Attention',
 piege:'Pour payer 1 $ avec votre coffre, il faut en sortir 2. Gardez-le plutôt pour la fin de la partie, où chaque dollar compte entièrement.'},
{t:'Votre tour',
 dire:"« Votre tour tient en trois temps. D'abord, si vous avez une carte Assistant, vous pouvez profiter de son bonus. Ne la jetez surtout pas : rangez-la derrière votre écran, elle vous resservira à la toute fin… Ensuite, vous envoyez un de vos Capos, vos lieutenants, discuter avec une Personne Véreuse dans l'un des huit Lieux. Vous faites alors les actions qu'elle propose, de haut en bas. Une personne ne parle qu'à un seul Capo par ACTE : si un adversaire est passé avant vous, c'est trop tard ! Enfin, vous piochez une carte Activité dans le paquet de votre choix. Et c'est au suivant. »",
 html:`<div class="flow ligne egal"><div>Une carte Assistant<small>si vous voulez</small></div><span aria-hidden="true">→</span><div>Un Capo<small>vos actions, de haut en bas</small></div><span aria-hidden="true">→</span><div>Piocher<small>une carte Activité</small></div></div>
 <p class="big1">Ce qu'il faut retenir : chaque personne ne discute qu'avec un seul Capo par ACTE.</p>`,
 pl:'Petit rappel',
 piege:'L\'action encadrée est celle du Lieu, vous la faites avec n\'importe laquelle de ses personnes. Les autres actions n\'appartiennent qu\'à la personne située juste au-dessus.'},
{t:'Jouer une carte Activité',
 dire:"« Les cartes que vous piochez restent dans votre main, jusqu'à ce qu'une action vous permette d'en jouer une. Il y a un type de carte par Activité. Vous posez la carte dans son cadre, sur votre plateau, et vous défaussez celle qui s'y trouvait. Vous prenez son bonus, puis vous faites son action : obtenir une Protection, vendre, produire ou livrer, selon le type. Et la carte continue à vous servir tant qu'elle reste posée, grâce à son Influence. Plus vous avez d'Influence, plus vous pourrez envoyer de Gangsters en ville. »",
 html:`<ol class="steps etiq"><li data-l="1">Posez la carte dans son cadre, à la place de l'ancienne.</li><li data-l="2">Prenez son bonus.</li><li data-l="3">Faites son action : Protection, vente, production ou livraison.</li></ol>
 <p class="big1">Son Influence compte tant que la carte reste posée.</p>`},
{t:'Ouvrir vos Bâtiments',
 dire:"« Au Bureau des Entreprises, vous ouvrez des Speakeasies et votre unique Distillerie. Au Bureau de l'Urbanisme, des Nightclubs et des Casinos : ils coûtent plus cher, mais l'alcool s'y vend mieux. À chaque fois, vous pouvez en ouvrir jusqu'à deux dans le tour. Vous payez, vous posez le Bâtiment sur un emplacement libre, où vous voulez, vous prenez la tuile Ville, puis le bonus imprimé sur votre plateau, sous la case que vous venez de vider. L'endroit qui vous plaît est occupé par un Speakeasy Mafieux ? Il y a une solution, et je vous expliquerai comment faire le moment venu, pendant la partie ! »",
 html:`<div class="duo"><div><h3>Bureau des Entreprises</h3><p>Les Speakeasies et la Distillerie.</p></div><div><h3>Bureau de l'Urbanisme</h3><p>Les Nightclubs et les Casinos, un seul de chaque par Zone.</p></div></div>
 <ol class="steps etiq"><li data-l="1">Payez et posez le Bâtiment.</li><li data-l="2">Prenez la tuile Ville, puis le bonus sous la case vidée.</li></ol>`},
{t:'Produire, livrer, vendre',
 dire:"« Un bar sans alcool, ça ne rapporte rien ! Pour avoir des tonneaux, vous pouvez en produire, si vous avez une Distillerie, ou en acheter aux Bateaux amarrés dans les Ports. Dans les deux cas, c'est un Camion qui les transporte. Il roule de District en District, il charge, et il dépose un tonneau à côté de chacun de vos bars. Un seul par bar, pas plus. Ensuite, une carte Soirée vous permettra de vendre. Votre niveau de Soirée dit combien de tonneaux, et votre Notoriété dit à quel prix. L'argent arrive en cash, et vos bars sont prêts à être livrés de nouveau. Il est aussi possible de voler la cargaison d'un Bateau, je vous expliquerai ça un peu plus tard ! »",
 html:`<div class="flow ligne egal"><div>Produire ou acheter<small>Distillerie ou Bateau</small></div><span aria-hidden="true">→</span><div>Livrer<small>1 tonneau par bar</small></div><span aria-hidden="true">→</span><div>Vendre<small>le cash arrive !</small></div></div>
 <div class="duo"><div><h3>Combien de tonneaux ?</h3><p>Votre niveau de Soirée.</p></div><div><h3>À quel prix ?</h3><p>Votre Notoriété. Nightclubs et Casinos vendent plus cher.</p></div></div>`,
 pl:'Petit rappel',
 piege:'Seuls les tonneaux posés à côté de vos bars se vendent. Ceux qui sont dans un Camion ou à la Distillerie attendent leur livraison.'},
{t:'Les Flics et vos Gangsters',
 dire:"« C'est maintenant que je vous explique pourquoi les Flics peuvent vous gâcher la soirée. Un Flic dans un District, et tous vos Bâtiments qui s'y trouvent deviennent inactifs : ils ne produisent plus, ne reçoivent plus rien, ne vendent plus. C'est comme s'ils n'existaient pas ! La solution, c'est un Gangster posé à côté du Bâtiment. Vous gardez vos Gangsters dans votre Zone VIP, et vous les envoyez quand vous obtenez une Protection, à l'Hôtel de ville ou avec une carte Salon VIP. Chacun demande de l'Influence, et plus vous jouez tôt dans la manche, plus le coût en Influence sera élevé. Bonne nouvelle : l'Influence de vos cartes ne se dépense pas, elle sera encore là la prochaine fois. »",
 html:`<div class="duo"><div><h3>Un Flic dans le District</h3><p>Vos Bâtiments sans Gangster y sont inactifs, comme s'ils n'existaient pas.</p></div><div><h3>Obtenir une Protection</h3><p>Envoyez des Gangsters de votre Zone VIP, grâce à votre Influence.</p></div></div>
 <p class="big1">Ce qu'il faut retenir : un Gangster protège un seul Bâtiment.</p>`},
{t:'Le Restaurant',
 dire:"« Parmi les huit Lieux, il y en a un à part : le Restaurant du patron. Tout le monde peut y aller, même à plusieurs, et même plusieurs fois. Il y a juste un prix d'entrée : une carte Activité de votre main. Vous y choisissez votre place dans l'Ordre du tour pour la prochaine manche, puis vous faites deux actions différentes. Vous pouvez jouer une carte Activité, utiliser les tuiles Ville que vous avez ramassées, ou falsifier vos Livres Comptables. Les Livres, c'est de l'argent pour votre coffre : vous en posez un sur un objectif que vous remplissez, et vous êtes payé. Mais les cases sont limitées, alors n'attendez pas trop ! »",
 html:`<ol class="steps etiq"><li data-l="1">Défaussez une carte Activité de votre main.</li><li data-l="2">Choisissez votre place pour la prochaine manche.</li><li data-l="3">Faites deux actions différentes.</li></ol>
 <div class="trio"><div><h3>Une carte</h3><p>Jouer une carte Activité.</p></div><div><h3>Des tuiles</h3><p>Jouer jusqu'à 2 tuiles Ville.</p></div><div><h3>Des Livres</h3><p>En placer jusqu'à 3, pour remplir votre coffre.</p></div></div>`},
{t:'La fin d\'un ACTE',
 dire:"« C'est maintenant que je vous explique ces éléments perturbateurs qui viennent conclure les trois premiers ACTES. D'abord, de nouveaux Mafieux débarquent, là où vous voyez les tuiles rouges. Ils ouvrent leurs Speakeasies, puis ils attaquent tous nos Bâtiments du District. Pour garder le vôtre, il faut égaler leur Force, sinon vous le perdez pour de bon. Ensuite, de nouveaux Flics arrivent. Et seulement après, Lucky Luciano regarde qui contrôle chaque District. Un Bâtiment avec un Gangster passe devant tous les autres. Sinon, c'est le plus gros qui l'emporte. Plus vous contrôlez de Districts dans une Zone, mieux il vous paie, directement dans votre coffre ! »",
 html:`<ol class="steps etiq"><li data-l="1">Les Mafieux arrivent et attaquent.</li><li data-l="2">De nouveaux Flics s'installent.</li><li data-l="3">On regarde qui contrôle chaque District.</li><li data-l="4">Lucky Luciano paie, Zone par Zone, dans votre coffre.</li></ol>
 <p class="big1">Qui contrôle ? Un Bâtiment avec un Gangster d'abord, puis Casino, Nightclub, Speakeasy, Distillerie.</p>`,
 pl:'Petit rappel',
 piege:'Pour attaquer, il faut strictement dépasser la Force adverse, alors qu\'en défense, égaler suffit ! Et les tuiles rouges sont visibles pendant tout l\'ACTE, alors préparez-vous.'},
{t:'La fin de la partie',
 dire:"« L'ACTE 4 ne dure qu'une seule manche : un dernier Capo chacun, et c'est fini. Plus d'attaque, mais plus de paiement non plus. On ouvre alors les coffres, et on additionne tout : votre cash, votre coffre, et vos Bâtiments, à condition qu'un Gangster les protège, même s'il n'y a pas de Flic. Et vous vous souvenez des cartes Assistant que vous avez rangées derrière votre écran ? Regardez bien, il y a une bouteille dessus. Chaque bouteille différente vous rapporte la somme imprimée sur sa carte ! Le plus riche remporte la partie. »",
 html:`<div class="quad"><div><h3>Votre cash</h3><p>Tout ce qui est devant vous.</p></div><div><h3>Votre coffre</h3><p>1 $ vaut bien 1 $.</p></div><div><h3>Vos Bâtiments</h3><p>Seulement ceux qui ont un Gangster.</p></div><div><h3>Vos bouteilles</h3><p>Une fois chaque bouteille différente.</p></div></div>`,
 pl:'Attention',
 piege:'Gardez de quoi obtenir une dernière Protection : à la fin, un Bâtiment sans Gangster ne rapporte rien.'}
],
plus:[
['Prendre la place d\'un Speakeasy Mafieux, en dépassant sa Force','Quand quelqu\'un vise un emplacement occupé par les Mafieux.'],
['Engager des Hommes de Main, et l\'Associé qui vous prête sa Force','À la première visite à la Commission ou à l\'Hôtel de ville.'],
['Placer un Gangster aux Docks, pour le bonus de sa rangée','Au premier Gangster obtenu.'],
['Tendre une embuscade à un Bateau','Quand quelqu\'un a un Gangster aux Docks.'],
['Acheter à un Bateau : 2 tonneaux au plus, puis il change de Port','Au premier Camion qui arrive devant un Port.'],
['Le deuxième Camion, au niveau 3 de Flotte','Quand quelqu\'un atteint ce niveau.'],
['Les derniers niveaux, qui demandent de défausser des cartes','Quand une piste arrive vers sa fin.'],
['Les bonus de la piste de Notoriété','Quand un marqueur atteint une case à bonus.'],
['Améliorer un Speakeasy en Nightclub ou en Casino, et la remise d\'un groupe vide','À la première visite au Bureau de l\'Urbanisme.'],
['Échanger un Capo au Parc','Quand la personne que vous vouliez est déjà prise.'],
['Les places du Restaurant qui demandent une carte de plus','À la première visite au Restaurant.'],
['Les Casinos qui rapportent du cash en fin de manche','Au premier Casino ouvert.'],
['Quatre tuiles Ville au plus, à la fin de votre tour','Quand quelqu\'un en a cinq.'],
['Les objectifs des Livres, famille par famille','Au premier Livre obtenu.'],
['La Force d\'un nouveau Mafieux : case marron plus case rouge, le jour de son arrivée','À la fin de l\'ACTE 1.'],
['Les égalités sur la piste de Contrôle','Au premier paiement de Lucky Luciano.'],
['L\'égalité en fin de partie','Au décompte final, si besoin.']
],
aide:`<div><h3>Votre tour</h3><ul><li>Une carte Assistant, si vous voulez.</li><li>Un Capo sur une personne libre, ses actions de haut en bas.</li><li>Une carte Activité piochée.</li></ul></div>
<div><h3>L'argent</h3><ul><li>Cash : il vient des ventes.</li><li>Coffre : sortez 2 $ pour en payer 1.</li></ul></div>
<div><h3>Ouvrir un Bâtiment</h3><ul><li>Payer, poser, prendre la tuile Ville, puis le bonus.</li><li>Un seul Nightclub et un seul Casino par Zone.</li></ul></div>
<div><h3>L'alcool</h3><ul><li>Produire ou acheter, livrer, vendre.</li><li>Un tonneau par bar actif.</li></ul></div>
<div><h3>Flics et Gangsters</h3><ul><li>Un Flic rend inactifs les Bâtiments sans Gangster.</li><li>Une Protection demande de l'Influence pour chaque Gangster.</li></ul></div>
<div><h3>Le Restaurant</h3><ul><li>Une carte défaussée, une place choisie, deux actions différentes.</li></ul></div>
<div><h3>Fin des ACTES 1 à 3</h3><ul><li>Mafieux, Flics, contrôle, paiement.</li><li>En défense, égaler suffit.</li></ul></div>
<div><h3>Fin de la partie</h3><ul><li>Cash, coffre, Bâtiments protégés, bouteilles différentes.</li></ul></div>`
};
