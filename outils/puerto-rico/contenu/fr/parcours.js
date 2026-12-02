/* ---------- parcours (lot 3, 01/12/2026) : titres, introductions, positions dans le tour, pièges et questions neuves des étapes.
   Les points de règle, questions, mini-jeux et schémas viennent des chapitres d'origine (CH, dans chapitres.js), choisis par STEPS dans page.html. ---------- */
const PARC={
blocs:['Le cadre','Votre premier tour','Construire','Vendre','Expédier','Les bâtiments beiges','Les grands bâtiments et la fin'],
pos:['Toute la partie','Quand vous choisissez un personnage','Phase du Paysan','Phase du Recruteur','Phase du Recruteur, à la fin','Phase du Producteur','Fin du tour','Phase du Bâtisseur','Phase du Marchand','Phase du Marchand, à la fin','Phase du Capitaine, à chaque fois que vous chargez','Phase du Capitaine, à la fin','Fin de partie','Tout le tour','Phases du Paysan et du Bâtisseur','Phases du Producteur et du Capitaine'],
ui:{defiT:'Vous connaissez déjà ?',defiP:'Essayez « {t} ». Réussi du premier coup, ce chapitre est tenu pour connu : il ne vous restera que ses pièges à lire.',defiB:'Essayer',connuT:'Chapitre tenu pour connu. Ses pièges, à lire quand même :',pause:'Fin du chapitre « {b} ». C\'est un bon endroit pour s\'arrêter : reprendre demain fixe mieux que tout enchaîner.',jouer:'Vous êtes au bout du parcours. Jouez une première partie dans les jours qui viennent : c\'est elle qui fixera le reste.',retT:'Vous revenez : trois questions avant de reprendre',retP:'Elles portent sur des étapes que vous avez terminées. Une erreur vous propose de revoir l\'étape.',retPasser:'Passer',entreeT:'Vous avez déjà joué à ce jeu ?',entreeP:'Deux raccourcis, sans refaire tout le parcours.',pos:'Dans le tour',piege:'Piège',ref:'Pour référence',nonRegle:'Pas tout à fait.'},
tb:{vous:'Votre domaine',jetons:'Jetons PV',ouvTot:'Ouvriers',domAlt:'Votre domaine : Pesos, Parcelles et Ville, chaque bâtiment avec ses PV imprimés',domLeg:'Chaque bâtiment montre ses PV imprimés à droite ; pastille brune : il est occupé. Le bâtiment concerné est encadré.',
 cales:'{n} cales',plein:'plein',vide:'vide',gm:{c:'Maïs',f:'Fruits',s:'Sucre',t:'Tabac',k:'Café'},pv:'PV',flotteAlt:'Les trois navires et leur cargaison, puis les barils et les PV de chaque joueur',flotteLeg:'En haut, les navires et leurs cales ; en bas, les barils de chaque joueur et ses PV. Le joueur qui charge est encadré.',
 maison:'Maison de Commerce',maisonAlt:'La Maison de Commerce et ses 4 places, puis les barils, bâtiments et Pesos de chaque joueur',maisonLeg:'En haut, les 4 places de la Maison ; en bas, les barils, les bâtiments utiles et les Pesos de chaque joueur. Le joueur qui vend est encadré.',
 bat:{smk:'Petit Marché',lmk:'Grand Marché',har:'Port',tob:'Séchoir',res:'Résidence',frt:'Forteresse',cth:'Palais',hac:'Hacienda',byd:'Dépôt',sch:'École',off:'Comptoir',fac:'Usine',wha:'Chantier',lsm:'G. Raffinerie',ssm:'P. Raffinerie',swh:'P. Entrepôt',lwh:'G. Entrepôt',sfw:'P. Exploit.',lfw:'G. Exploit.',cof:'Brûlerie',hos:'Hôpital'},roles:{pla:'Paysan',bat:'Bâtisseur',rec:'Recruteur',art:'Producteur',neg:'Marchand',cap:'Capitaine'},rdef:{pla:['Chacun prend 1 plantation face visible.','Carrière au lieu d\'une plantation.'],bat:['Chacun peut acheter 1 bâtiment.','−1 Peso.'],rec:['Le Registre se distribue 1 par 1 depuis le Recruteur ; on pose et réorganise les ouvriers.','+1 ouvrier de la réserve.'],art:['Chacun produit.','+1 baril d\'une marchandise produite.'],neg:['Chacun peut vendre 1 baril.','+1 Peso.'],cap:['Chargement obligatoire, en rotation, 1 type par tour.','+1 PV une fois dans la phase.']},rAct:'Action pour tous',rPriv:'Privilège',rPris:'Pris par',rPeso:'Peso dessus',rPesos:'Pesos dessus',reg:'Registre',vis:'Plantations visibles',gov:'Gouverneur',parc:'Parcelles',ville:'Ville',portrait:'Portrait',
 abr:{c:'Ma',f:'Fr',s:'Su',t:'Tb',k:'Cf',q:'Cr'},leg:'Ma Maïs · Fr Fruits · Su Sucre · Tb Tabac · Cf Café · Cr Carrière · pastille brune : un ouvrier · pièce jaune : un Peso · petit tonneau : un baril. Le personnage en cours et le joueur qui agit sont encadrés.',
 alt:'La table : les six cartes Personnage et leurs Pesos, le Registre, les plantations visibles, puis les domaines d\'Ana, Bruno et Carla avec leurs Pesos, leurs barils, leurs Parcelles et leur Ville'},
tm:{t:'Un tour complet, pas à pas',h:'Vous ne décidez rien : faites avancer le tour et regardez ce que déclenche chaque personnage. Les choix d\'Ana, Bruno et Carla sont permis, pas forcément les meilleurs.',n:'Pas {n} sur {t}',prec:'Précédent',suiv:'Suivant',fini:'Tour montré en entier. Les étapes suivantes reprennent chaque personnage.',
 pas:[['Le début du tour','Partie à 3. Ana est Gouverneur, Bruno est à sa gauche, puis Carla. Chacun a 2 Pesos et sa plantation de départ, sans ouvrier. Quatre plantations sont face visible, le Registre porte 3 ouvriers. Ana choisit la première.'],
  ['Ana choisit le Paysan','Elle prend la carte et agit en premier, avec le privilège : au lieu d\'une plantation, elle prend une Carrière. Elle la pose sur une case Parcelle vide, sans ouvrier.'],
  ['Chacun prend une plantation','Dans le sens horaire, sans privilège : Bruno prend un Maïs, Carla un Sucre, parmi les plantations visibles. Puis Ana, qui a choisi le Paysan, défausse les plantations restantes et en révèle quatre : une de plus que le nombre de joueurs.'],
  ['Bruno choisit le Recruteur','Privilège : il prend d\'abord 1 ouvrier de la réserve. Puis le Registre se distribue un ouvrier à la fois, en commençant par lui : Bruno, Carla, Ana.'],
  ['Chacun pose ses ouvriers','Bruno occupe ses Fruits et son Maïs, Carla son Maïs, Ana ses Fruits. Le Sucre de Carla et la Carrière d\'Ana restent vides : il n\'y avait plus d\'ouvrier pour eux.'],
  ['Le Registre se remplit','Le Recruteur compte les demi-cercles vides sur les bâtiments de tous les joueurs : aucun, puisque personne n\'a de bâtiment. Il remet donc le minimum, autant d\'ouvriers que de joueurs : 3.'],
  ['Carla choisit le Producteur','Elle produit en premier : son Maïs occupé donne 1 baril, sans bâtiment. Ana : ses Fruits sont occupés, mais sans Exploitation de Fruits, rien. Bruno : 1 Maïs, et rien pour ses Fruits.'],
  ['Le privilège du Producteur','Une fois que tout le monde a produit, Carla prend 1 baril de plus d\'une marchandise qu\'elle a produite : un deuxième Maïs.'],
  ['La fin du tour','Chacun a choisi son personnage. Le Bâtisseur, le Marchand et le Capitaine n\'ont pas été pris : Ana pose 1 Peso de la Banque sur chacun. Les cartes reviennent et la carte Gouverneur passe à Bruno, qui choisira le premier au tour suivant.']]},
cs:{
 c3:{t:'À vous : cinq achats, sans guidage',h:'Votre domaine a 3 Carrières occupées. Pour chaque achat, donnez le prix payé, ou dites pourquoi il est impossible.',bravo:'Cinq achats sans erreur : vous savez ce que coûte un bâtiment.',
  n:['Vous n\'êtes pas le Bâtisseur. Bâtiment visé : le Grand Entrepôt, coût 6, 2e rangée.','Vous êtes le Bâtisseur. Bâtiment visé : le Dépôt de Matériaux, coût 2, 1re rangée.','Bâtiment visé : un second Petit Marché, coût 1, 1re rangée.','Plus tard dans la partie : il vous reste une seule case Ville libre. Bâtiment visé : la Résidence, coût 10.','Vous êtes le Bâtisseur, mais aucun bâtiment ne vous intéresse.'],
  b:{plafond:['Les Carrières, plafonnées selon la rangée','carrieres'],plancher:['Privilège et Carrières se cumulent, jamais sous 0','carrieres'],doublon:['Jamais deux fois le même bâtiment','batisseur'],grand:['Un grand bâtiment demande 2 cases libres','ville'],sans:['Pas de construction, pas de privilège','ville']},
  pas:[{k:'plafond',q:'Combien payez-vous le Grand Entrepôt ?',o:['4 Pesos','3 Pesos','6 Pesos'],a:0,w:'En 2e rangée, 2 Carrières comptent au plus, même si vous en avez 3 : 6 − 2 = 4.'},
   {k:'plancher',q:'Combien payez-vous le Dépôt de Matériaux ?',o:['0 Peso','Rien, et la Banque vous rend 2 Pesos','1 Peso'],a:0,w:'En 1re rangée, 1 Carrière compte : 2 − 1 − 1 (privilège) = 0. Jamais moins de 0.'},
   {k:'doublon',q:'Pouvez-vous acheter ce second Petit Marché ?',o:['Non : jamais deux fois le même bâtiment','Oui, pour 0 Peso avec vos Carrières','Oui, et ses effets se cumulent'],a:0,w:'Chaque bâtiment ne se construit qu\'une fois par joueur.'},
   {k:'grand',q:'Pouvez-vous acheter la Résidence ?',o:['Non : un grand bâtiment occupe 2 cases adjacentes','Oui, pour 7 Pesos','Oui, pour 6 Pesos'],a:0,w:'Il faut 2 cases adjacentes libres. Vous pouvez déplacer vos bâtiments, jamais en retirer : avec une seule case libre, c\'est impossible.'},
   {k:'sans',q:'Que recevez-vous pour votre privilège ?',o:['Rien','1 Peso','Vous devez acheter le bâtiment le moins cher'],a:0,w:'Le privilège est une réduction : sans construction, le Bâtisseur ne reçoit rien. Construire reste facultatif.'}]},
 c4:{t:'À vous : une phase du Marchand, sans guidage',h:'Quatre joueurs. La Maison de Commerce contient déjà un Sucre. Ana a choisi le Marchand.',bravo:'Phase jouée sans erreur : vous savez ce que la Maison accepte, et quand elle se vide.',
  b:{prix:['Prix de vente, et +1 Peso pour le Marchand','marchand'],doublon:['Pas deux barils du même type dans la Maison','maison'],comptoir:['Le Comptoir autorise un doublon, pas une cinquième place','marches'],pleine:['Maison pleine : plus personne ne vend','maison'],vider:['Fin de phase : on ne vide la Maison que pleine','maison']},
  pas:[{k:'prix',q:'Ana vend un Tabac. Combien reçoit-elle ?',o:['4 Pesos','3 Pesos','5 Pesos'],a:0,w:'Tabac : 3 Pesos, plus 1 Peso de privilège pour le Marchand.'},
   {k:'doublon',q:'Bruno, sans bâtiment, veut vendre un Sucre. Est-ce possible ?',o:['Non : il y a déjà du Sucre dans la Maison','Oui, pour 2 Pesos','Oui, pour 3 Pesos avec le privilège'],a:0,w:'La Maison n\'accepte pas deux barils du même type, sauf pour un joueur qui a un Comptoir occupé.'},
   {k:'prix',q:'Bruno vend alors son Maïs. Combien reçoit-il ?',o:['0 Peso','1 Peso','Rien : le Maïs ne se vend pas'],a:0,w:'Le Maïs se vend 0 Peso, et le privilège n\'est qu\'au Marchand. Vendre pour 0 est permis.'},
   {k:'comptoir',q:'Carla a un Comptoir occupé et veut vendre un Tabac. Que se passe-t-il ?',o:['Elle le vend 3 Pesos, et la Maison est pleine','Impossible : il y a déjà du Tabac','Elle le vend 4 Pesos'],a:0,w:'Le Comptoir lève l\'interdiction des doublons. Elle reçoit le prix du Tabac, 3 Pesos. La Maison a maintenant ses 4 barils.'},
   {k:'pleine',q:'Diego veut vendre son Café. Que se passe-t-il ?',o:['Impossible : la Maison est pleine','Il le vend 4 Pesos','Il remplace le Maïs, qui ne vaut rien'],a:0,w:'La Maison n\'a que 4 places. Pleine, plus personne ne peut y vendre.'},
   {k:'vider',q:'Tout le monde a joué. Que devient la Maison ?',o:['Ana la vide : elle est pleine','Les barils restent pour la prochaine phase','On retire seulement le Tabac en double'],a:0,w:'En fin de phase, le Marchand vide la Maison si elle est pleine. Avec 3 barils, ils seraient restés.'}]},
 c5:{t:'À vous : une phase du Capitaine, sans guidage',h:'Trois joueurs. Le navire de 5 cales porte déjà 2 Maïs. Ana a choisi le Capitaine. Le chargement tourne jusqu\'à ce que plus personne ne puisse charger.',bravo:'Phase jouée sans erreur : vous savez charger, et ce qui reste à la fin.',
  b:{plusgros:['Un navire vide : celui qui charge le plus','navires'],oblig:['Charger est obligatoire, et le maximum','capitaine'],deux:['Jamais deux navires du même type','navires'],priv:['Le privilège du Capitaine, une seule fois','capitaine'],garder:['Fin de phase : un seul baril gardé','stocker'],vider:['Seuls les navires pleins sont vidés','stocker']},
  pas:[{k:'plusgros',q:'Ana charge ses 5 Café. Les navires de 4 et de 6 cales sont vides. Où vont-ils ?',o:['Sur le navire de 6 : 5 Café','Sur le navire de 4 : 4 Café','Sur l\'un ou l\'autre, au choix'],a:0,w:'Le navire de 6 permet de charger 5 barils, celui de 4 seulement 4 : elle doit prendre le 6. Elle gagne 5 PV, plus 1 PV de privilège.'},
   {k:'oblig',q:'Bruno a 4 Sucre. Il préférerait les vendre plus tard. Que doit-il faire ?',o:['Charger ses 4 Sucre sur le navire de 4','Passer et garder ses Sucres','Charger 1 Sucre seulement'],a:0,w:'S\'il peut charger, il doit charger, et le maximum : 4 Sucre, qui remplissent le navire. 4 PV.'},
   {k:'deux',q:'Carla a 3 Sucre et 2 Café. Le navire de Sucre est plein, celui de Café a 1 place. Que fait-elle ?',o:['Elle charge 1 Café','Elle charge ses Sucres sur le navire de 5 cales','Rien : son Sucre n\'a plus de place'],a:0,w:'Le Sucre a déjà son navire, plein : aucun autre navire ne peut en prendre. Elle peut charger du Café, donc elle le doit : 1 Café, qui remplit le navire.'},
   {k:'priv',q:'Ana charge ses 2 Maïs sur le navire de Maïs. Combien de PV ?',o:['2 PV','3 PV','1 PV'],a:0,w:'1 PV par baril. Le privilège du Capitaine ne compte qu\'une fois dans la phase : Ana l\'a déjà reçu.'},
   {k:'garder',q:'Plus personne ne peut charger. Carla a encore 3 Sucre et 1 Café, sans Entrepôt. Que garde-t-elle ?',o:['1 seul baril, par exemple le Café','Ses 3 Sucre','1 Sucre et 1 Café'],a:0,w:'Sans Entrepôt, chacun garde 1 seul baril en tout. Le reste retourne à la réserve.'},
   {k:'vider',q:'Quels navires Ana vide-t-elle ?',o:['Ceux de Sucre et de Café, pleins ; le navire de Maïs garde ses 4 barils','Les trois navires','Aucun : on les vide au début de la phase suivante'],a:0,w:'Seuls les navires pleins sont vidés. Le navire de Maïs garde ses 4 barils, et son type, pour la prochaine phase.'}]},
 c6:{t:'À vous : un domaine, une décision par phase',h:'Votre domaine compte six bâtiments beiges occupés. À chaque phase, le bâtiment concerné est encadré.',bravo:'Cinq décisions sans erreur : vous savez lire ce que vos bâtiments changent.',
  n:['Un adversaire a choisi le Paysan. Il reste des Carrières.','Vous construisez une Grande Raffinerie de Sucre (3 demi-cercles).','Phase du Producteur : vous produisez 2 Maïs, 1 Sucre et 1 Tabac.','Phase du Marchand : la Maison contient Sucre, Tabac et Café.','Phase du Capitaine : vous avez 4 Maïs, et le navire de Maïs est plein.'],
  b:{hacienda:['Hacienda : une plantation face cachée, avant l\'action normale','hacienda'],ecole:['École : un seul ouvrier, de la réserve','ouvrier-offert'],usine:['Usine : le nombre de types produits','port'],comptoir:['Comptoir : un doublon permis, toujours 1 baril','marches'],chantier:['Chantier Naval : un navire privé, une fois par phase','port']},
  pas:[{k:'hacienda',q:'Que pouvez-vous faire pendant cette phase ?',o:['Poser la plantation du dessus d\'une pile face cachée, puis prendre une Carrière','Prendre deux Carrières','Prendre une Carrière à la place de la plantation face cachée'],a:0,w:'L\'Hacienda donne d\'abord une plantation face cachée, posée aussitôt. Puis votre action normale : grâce au Dépôt de Matériaux, une Carrière au lieu d\'une plantation.'},
   {k:'ecole',q:'Que vous apporte l\'École ?',o:['1 ouvrier de la réserve, posé sur la Grande Raffinerie de Sucre','3 ouvriers, un par demi-cercle','1 ouvrier du Registre, à poser où vous voulez'],a:0,w:'L\'École pose un seul ouvrier, de la réserve (du Registre seulement si la réserve est vide), et seulement sur le bâtiment construit. L\'Hôpital fait de même pour une plantation ou une Carrière.'},
   {k:'usine',q:'Combien de Pesos vous rapporte l\'Usine ?',o:['2 Pesos','4 Pesos','3 Pesos'],a:0,w:'L\'Usine compte les types produits, pas les barils : 3 types, 2 Pesos.'},
   {k:'comptoir',q:'Vous vendez un Tabac. Que se passe-t-il ?',o:['Vous le vendez 3 Pesos, grâce au Comptoir','Impossible : il y a déjà du Tabac','Vous vendez vos deux types pour 6 Pesos'],a:0,w:'Le Comptoir permet de vendre un type déjà présent, s\'il reste de la place. Toujours 1 seul baril.'},
   {k:'chantier',q:'Que pouvez-vous faire de vos 4 Maïs ?',o:['Les embarquer sur un navire privé avec le Chantier Naval : 4 PV','Rien : le Maïs a déjà son navire','En embarquer 2 sur le navire privé'],a:0,w:'Une fois par phase, le Chantier Naval embarque tous vos barils d\'un type sur un navire privé, sans limite, à 1 PV le baril. Son utilisation est facultative.'}]},
 c7:{t:'À vous : le décompte, sans guidage',h:'Fin de partie. Vous avez 25 PV en jetons et 15 ouvriers. Votre Forteresse n\'a pas d\'ouvrier.',bravo:'Décompte juste : vous savez compter une partie.',
  n:['Les PV imprimés sur vos bâtiments : le petit nombre à droite de chaque tuile.','Votre Forteresse, sans ouvrier.','Votre Résidence, occupée : 11 cases Parcelle sont remplies.','Votre Palais du Gouverneur, occupé.','Le total.'],
  b:{imprimes:['Les PV imprimés comptent, occupé ou non','tuile'],bonus:['Le bonus d\'un grand bâtiment demande un ouvrier','grands'],residence:['Résidence : selon les cases Parcelle remplies','grands'],palais:['Palais du Gouverneur : les bâtiments beiges seulement','bonus'],total:['Jetons + PV imprimés + bonus des grands bâtiments occupés','decompte']},
  pas:[{k:'imprimes',q:'Combien de PV imprimés en tout ?',o:['21','17','13'],a:0,w:'1 + 2 + 3 + 3 + 4 + 4 + 4 = 21. La Forteresse sans ouvrier garde ses 4 PV imprimés.'},
   {k:'bonus',q:'Quel bonus rapporte la Forteresse ?',o:['Aucun : elle n\'a pas d\'ouvrier','5 PV : 15 ouvriers divisés par 3','Aucun, et elle perd aussi ses 4 PV'],a:0,w:'Le bonus d\'un grand bâtiment demande un ouvrier dessus en fin de partie. Ses 4 PV imprimés, eux, sont déjà comptés.'},
   {k:'residence',q:'Quel bonus rapporte la Résidence ?',o:['6 PV','4 PV','11 PV'],a:0,w:'11 cases Parcelle remplies : 6 PV (1 à 9 : 4 ; 10 : 5 ; 11 : 6 ; 12 : 7).'},
   {k:'palais',q:'Quel bonus rapporte le Palais du Gouverneur ?',o:['6 PV','7 PV','4 PV'],a:0,w:'1 PV par bâtiment beige, occupé ou non, lui compris : Petit Marché, Grand Marché, Port, Résidence, Forteresse, Palais du Gouverneur. Le Séchoir à Tabac est un bâtiment industriel.'},
   {k:'total',q:'Quel est votre score ?',o:['58','63','52'],a:0,w:'25 (jetons) + 21 (PV imprimés) + 6 (Résidence) + 6 (Palais du Gouverneur) = 58.'}]}},
rp:{part:'Vous avez déjà joué à ce jeu ?',rep:{t:'Oui, et j\'ai besoin de me rafraîchir la mémoire',l:'Quatorze situations qui couvrent le cœur du jeu et ses pièges. Chaque erreur vous montre la seule étape à revoir.',lt:'Parcours de reprise',h:'Répondez de tête, sans relire. Rien n\'est enregistré dans votre progression.',bravo:'Aucune erreur : vous pouvez jouer.',revoir:'Voici ce qui a glissé. Chaque ligne marquée ✗ ouvre l\'étape à revoir.'},
 av:{t:'Mini-quiz avant d\'y rejouer',l:'Le squelette du tour et cinq pièges, en six questions. À faire juste avant d\'ouvrir la boîte.',lt:'Six questions avant la partie',h:'Deux minutes, de tête. Rien n\'est enregistré dans votre progression.',bravo:'Aucune erreur : bonne partie.',revoir:'Chaque ligne marquée ✗ ouvre l\'étape à revoir avant de jouer.'}},
ep:{t:'Dernière épreuve : deux tours, sans aide',h:'Partie à 4 : Ana est Gouverneur, puis Bruno, Carla et Diego. Aucun guidage ; l\'aide-mémoire est autorisé.',bravo:'Deux tours sans erreur. Vous savez jouer : il ne manque que la boîte.',revoir:'Épreuve terminée. Chaque ligne marquée ✗ ouvre l\'étape à revoir ; refaites ensuite l\'épreuve : un passage sans erreur termine le parcours.',
 b:{m1:['Choisir un personnage : ses Pesos, l\'ordre, le privilège','tour'],m2:['Les Carrières, plafonnées selon la rangée','carrieres'],m3:['Seul le Paysan prend une Carrière','paysan'],m4:['Le Recruteur : réserve, puis Registre un par un','recruteur'],m5:['Le Registre : au minimum le nombre de joueurs','registre'],m6:['Produire : le plus petit des deux nombres ; le baril bonus','producteur'],m7:['Fin du tour : 1 Peso par personnage non choisi','fin-du-tour'],m8:['La Maison refuse les doublons','maison'],m9:['Le navire vide qui charge le plus ; à égalité, au choix','navires'],m10:['Une condition de fin : on termine le tour','fin']},
 pas:[{k:'m1',q:'Ana, Gouverneur, choisit le Bâtisseur, qui porte 2 Pesos. Que reçoit-elle, et qui achète en premier ?',o:['Les 2 Pesos ; elle achète en premier, avec 1 Peso de réduction','Les 2 Pesos ; Bruno achète en premier, à gauche du Gouverneur','Rien : ces Pesos retournent à la Banque ; elle achète en premier'],a:0,w:'Celui qui choisit un personnage empoche ses Pesos et agit toujours en premier, seul avec le privilège.'},
  {k:'m2',q:'Bruno a 2 Carrières occupées et n\'est pas le Bâtisseur. Il achète le Port (coût 8, 3e rangée). Combien paie-t-il ?',o:['6 Pesos','5 Pesos','8 Pesos'],a:0,w:'En 3e rangée, jusqu\'à 3 Carrières comptent : ses 2 Carrières servent. 8 − 2 = 6.'},
  {k:'m3',q:'Bruno choisit le Paysan. Carla, sans Dépôt de Matériaux, voudrait une Carrière. Que peut-elle faire ?',o:['Prendre une plantation visible, ou rien','Prendre une Carrière, posée sans ouvrier','Prendre une Carrière, mais après tout le monde'],a:0,w:'Seul le Paysan peut prendre une Carrière, grâce à son privilège ; les autres ont besoin d\'un Dépôt de Matériaux occupé.'},
  {k:'m4',q:'Carla choisit le Recruteur. Le Registre porte 6 ouvriers. Combien d\'ouvriers reçoit-elle en tout ?',o:['3','2','4'],a:0,w:'1 de la réserve (privilège), puis le Registre se distribue un par un depuis elle : Carla, Diego, Ana, Bruno, Carla, Diego. Total : 3.'},
  {k:'m5',q:'Fin de la phase : 3 demi-cercles sont vides sur les bâtiments de tous les joueurs, la réserve a 10 ouvriers. Combien d\'ouvriers sur le Registre ?',o:['4','3','10'],a:0,w:'Autant que de demi-cercles vides sur les bâtiments, mais au minimum le nombre de joueurs : 4.'},
  {k:'m6',q:'Diego choisit le Producteur. Il a 3 plantations de Sucre occupées, une Petite Raffinerie de Sucre occupée et 1 Maïs occupé. Que reçoit-il ?',o:['1 Sucre et 1 Maïs, puis 1 baril de plus, Sucre ou Maïs','3 Sucre et 1 Maïs, puis 1 baril de plus','1 Sucre et 1 Maïs, puis 1 Café de plus'],a:0,w:'La Petite Raffinerie n\'a qu\'un demi-cercle : 1 Sucre. Le Maïs n\'a pas besoin de bâtiment. Le baril bonus est d\'une marchandise produite dans la phase.'},
  {k:'m7',q:'Les quatre joueurs ont choisi. Le Marchand, le Capitaine et l\'Aventurier restent. Que se passe-t-il ?',o:['1 Peso de la Banque sur chacun ; la carte Gouverneur passe à Bruno','Rien : ils reviennent au milieu','1 Peso sur chacun ; Ana reste Gouverneur'],a:0,w:'Le Gouverneur pose 1 Peso sur chaque personnage non choisi, puis la carte Gouverneur passe à gauche.'},
  {k:'m8',q:'Tour suivant. Bruno choisit le Marchand. La Maison contient Tabac et Maïs. Il a 1 Tabac et 1 Café, sans bâtiment. Que vend-il ?',o:['Le Café : 4 + 1 = 5 Pesos','Le Tabac : 3 + 1 = 4 Pesos','Le Tabac et le Café : 9 Pesos'],a:0,w:'Le Tabac est déjà dans la Maison : sans Comptoir, pas de doublon. Il vend 1 seul baril, son Café, plus 1 Peso de privilège.'},
  {k:'m9',q:'Carla choisit le Capitaine. Les navires de 6 et de 7 cales sont vides, celui de 5 porte 4 Sucre. Elle charge ses 6 Tabac. Où ?',o:['Sur le 6 ou le 7, au choix : 6 barils dans les deux cas','Obligatoirement sur le 7, le plus grand','Sur le navire de Sucre, qui a encore une place'],a:0,w:'Parmi les navires vides, celui qui permet de charger le plus de barils. Ici, les deux en prennent 6 : elle choisit. Un navire ne porte qu\'un type.'},
  {k:'m10',q:'Pendant cette phase, Carla prend le dernier jeton PV. Que se passe-t-il ?',o:['On note la suite sur papier, on finit le tour, puis on compte','La partie s\'arrête aussitôt','On joue encore un tour complet, puis on compte'],a:0,w:'Le dernier jeton PV pris déclenche la fin : on note les PV suivants sur papier et l\'on termine le tour en cours, puis on compte.'}]},
sc:{pas:'Moment {n} sur {t}',non:'Non.',suite:'Continuer',voir:'Voir le bilan',re:'Recommencer',revoir:'Revoir « {t} »',revoir2:'Regardez les lignes marquées ✗, puis recommencez : un passage sans erreur termine cette étape.'},
ps:{t:'À vous : le tour suivant, sans guidage',h:'Tour 2 : Bruno est Gouverneur. Six moments du tour ; à chaque fois, dites ce qui se passe. Personne ne vous souffle la règle.',
 bravo:'Tour joué sans erreur. Vous savez faire tourner une partie : la suite ajoute ce que l\'on construit, vend et expédie.',
 b:{recrut:['Le privilège du Recruteur vient de la réserve ; le Registre se distribue en commençant par lui','recruteur'],portrait:['Un ouvrier ne va sur le Portrait que si aucun demi-cercle n\'est libre','recruteur'],registre:['Le Registre : demi-cercles vides des bâtiments, au minimum le nombre de joueurs','registre'],carriere:['Seul le Paysan prend une Carrière ; la tuile arrive sans ouvrier','paysan'],prod:['Produire : plantation et bâtiment occupés, sauf pour le Maïs','producteur'],fin:['Fin du tour : 1 Peso par personnage non choisi, la carte Gouverneur passe à gauche','fin-du-tour']},
 pas:[{k:'recrut',q:'Bruno, Gouverneur, choisit le Recruteur. Comment les ouvriers arrivent-ils ?',o:['Bruno prend 1 ouvrier de la réserve, puis le Registre se distribue : Bruno, Carla, Ana','Le Registre se distribue en commençant par Bruno, et il prend 1 ouvrier de plus sur le Registre','Chacun prend 1 ouvrier de la réserve, Bruno en prend 2'],a:0,w:'Le privilège vient de la réserve. Puis les 3 ouvriers du Registre partent un par un depuis le Recruteur : Bruno en a 2, Carla 1, Ana 1.'},
  {k:'portrait',q:'Carla a 1 ouvrier à poser. Son Maïs est occupé, son Sucre est vide. Où va l\'ouvrier ?',o:['Sur le Sucre','Sur le Portrait, en attendant une Raffinerie de Sucre','Sur le Maïs, à côté du premier'],a:0,w:'Un demi-cercle est libre : l\'ouvrier va dessus. Le Portrait ne sert que si plus rien n\'est libre, ce qui est le cas de Bruno : ses 2 ouvriers y attendent. Ana occupe sa Carrière.'},
  {k:'registre',q:'Fin de la phase. Personne n\'a de bâtiment. Combien d\'ouvriers Bruno remet-il sur le Registre ?',o:['3','0','4'],a:0,w:'On compte les demi-cercles vides des bâtiments : aucun. Le minimum s\'applique : autant d\'ouvriers que de joueurs, 3.'},
  {k:'carriere',q:'Carla choisit le Paysan et prend une Carrière. C\'est à Ana, qui n\'a pas de Dépôt de Matériaux. Que peut-elle prendre ?',o:['Une plantation visible, posée sans ouvrier','Une Carrière, posée sans ouvrier','Une plantation visible, avec un ouvrier de la réserve'],a:0,w:'Sans Dépôt de Matériaux, seul le Paysan prend une Carrière. Ana prend un Café, Bruno un Sucre ; les deux tuiles arrivent sans ouvrier. Carla renouvelle ensuite les plantations visibles.'},
  {k:'prod',q:'Ana choisit le Producteur. Carla a son Maïs et son Sucre occupés, sans Raffinerie de Sucre. Que produit-elle ?',o:['1 Maïs','1 Maïs et 1 Sucre','Rien : c\'est Ana qui a choisi le Producteur'],a:0,w:'Le Maïs se produit sans bâtiment, le Sucre demande une Raffinerie occupée. Carla : 1 Maïs, Bruno : 1 Maïs. Ana n\'a rien produit : elle ne reçoit pas de baril bonus.'},
  {k:'fin',q:'Les trois personnages ont été choisis. Que se passe-t-il à la fin du tour ?',o:['1 Peso de plus sur le Bâtisseur, le Marchand et le Capitaine, qui en portent alors 2 ; la carte Gouverneur passe à Carla','1 Peso seulement sur les personnages qui n\'en portent pas encore ; la carte Gouverneur passe à Carla','1 Peso sur le Bâtisseur, le Marchand et le Capitaine ; Bruno reste Gouverneur'],a:0,w:'Le Gouverneur pose 1 Peso sur chaque personnage non choisi, même s\'il en porte déjà : ils s\'accumulent. Puis la carte Gouverneur passe à gauche, à Carla.'}]},
e:{
'epreuve':{t:'Dernière épreuve : deux tours, sans aide',l:'Dix moments d\'une partie à quatre, avec des cas que vous n\'avez pas encore vus. L\'aide-mémoire est autorisé, comme à la table.'},
'construire-seul':{t:'Construire, seul',l:'Cinq achats sur votre domaine, sans guidage. Pour chacun, dites ce qu\'il coûte, ou s\'il est impossible.'},
'marchand-seul':{t:'Une phase du Marchand, seule',l:'Quatre joueurs devant la Maison de Commerce, l\'un après l\'autre, puis la fin de la phase. À chaque fois, dites ce qui se passe.'},
'capitaine-seul':{t:'Une phase du Capitaine, seule',l:'Trois joueurs, trois navires, une phase entière jusqu\'à la fin. À chaque fois, dites ce que la règle impose.'},
'domaine-seul':{t:'Lire un domaine',l:'Un domaine rempli de bâtiments beiges, et une décision par phase. Ce que chaque bâtiment change, sans relire sa fiche.'},
'decompte-seul':{t:'Le décompte, seul',l:'Un domaine en fin de partie. Comptez-le ligne par ligne, comme à la table.'},
'tour-montre':{t:'Un tour complet, montré',l:'Avant le détail des personnages, voici un premier tour à trois joueurs, du premier choix à la fin du tour. Chaque geste reviendra dans les étapes suivantes.'},
'premier-tour':{t:'Votre premier tour, seul',l:'Le tour suivant, sans guidage : à chaque moment, dites ce qui se passe. Aucune règle nouvelle, seulement celles de ce chapitre.'},
but:{t:'Le but du jeu',l:'Vous êtes à la tête d\'une exploitation agricole : vous plantez, vous recrutez, vous produisez, puis vous vendez et vous expédiez. Celui qui a le plus de points de victoire (PV) à la fin l\'emporte. La partie s\'arrête à la fin d\'un tour, quand le Registre ne peut plus être rempli, quand un joueur a rempli ses 12 cases Ville, ou quand le dernier jeton PV est pris.'},
domaine:{t:'Votre domaine',l:'Votre plateau Domaine a deux zones : les Parcelles en haut, la Ville en bas. Ce qui compte, ce sont les demi-cercles : une tuile ne travaille que si un ouvrier y est posé.'},
tour:{t:'Choisir un personnage',l:'À chaque phase, un joueur choisit un personnage. Tout le monde fait l\'action de ce personnage, mais celui qui l\'a choisi agit en premier, et lui seul profite du privilège.',
 p:[['On croit souvent que tout le monde profite du privilège.','C\'est faux : tout le monde fait l\'action, mais seul celui qui a choisi le personnage reçoit le privilège.'],
    ['On fait commencer chaque phase par le Gouverneur.','C\'est faux : chaque phase commence par celui qui a choisi le personnage, puis tourne dans le sens horaire. Le Gouverneur choisit seulement le premier.']]},
paysan:{t:'Le Paysan',l:'Le Paysan développe les Parcelles : une plantation pour chacun, et une Carrière pour celui qui l\'a choisi, s\'il le veut.',
 p:[['On pose sa nouvelle plantation avec un ouvrier, ou on la croit productive tout de suite.','C\'est faux : la tuile arrive sans ouvrier et ne produit qu\'une fois occupée, après une phase du Recruteur.'],
    ['Tout le monde se sert dans la pile des Carrières.','C\'est faux : seul le Paysan peut prendre une Carrière, grâce à son privilège. Les autres ont besoin d\'un Dépôt de Matériaux occupé.']]},
recruteur:{t:'Le Recruteur : recevoir et poser ses ouvriers',l:'C\'est le seul moment où vos ouvriers arrivent et bougent. Le Registre se distribue un ouvrier à la fois, puis chacun installe les siens.',
 p:[['On prend l\'ouvrier du privilège sur le Registre.','C\'est faux : il vient de la réserve, avant la distribution. Le Registre est ensuite partagé entre tous, en commençant par le Recruteur.'],
    ['Dans beaucoup de jeux de pose d\'ouvriers, on déplace ses ouvriers quand on veut.','Pas ici : on ne pose et on ne déplace ses ouvriers qu\'en phase du Recruteur. Le reste du tour, ils ne bougent pas.'],
    ['On laisse un ouvrier sur le Portrait « pour plus tard ».','C\'est faux : un ouvrier ne va sur le Portrait que si plus aucun demi-cercle n\'est libre sur votre domaine.']]},
registre:{t:'Remplir le Registre',l:'Quand tout le monde a posé ses ouvriers, le Recruteur remplit le Registre pour la prochaine fois. Rien sur la table ne le rappelle.',
 p:[['On oublie de remplir le Registre, ou on y compte les demi-cercles vides des plantations.','On ne compte que les demi-cercles vides des bâtiments, chez tous les joueurs, avec au minimum autant d\'ouvriers que de joueurs.']]},
producteur:{t:'Le Producteur',l:'Tout le monde produit. Pour presque toutes les marchandises, il faut à la fois la plantation et le bâtiment qui la transforme, tous deux occupés.',
 p:[['On compte un baril par plantation occupée, bâtiment ou pas.','C\'est faux, sauf pour le Maïs : Fruits, Sucre, Tabac et Café demandent aussi une place occupée dans le bâtiment industriel du même type. Un bâtiment construit mais vide ne produit rien.'],
    ['On produit autant que de plantations occupées.','Chaque ouvrier d\'un bâtiment industriel traite 1 baril : on produit le plus petit des deux nombres, plantations occupées ou places occupées.'],
    ['Le Producteur choisit son baril bonus parmi toutes les marchandises.','C\'est faux : il prend 1 baril d\'une marchandise qu\'il a produite pendant cette phase, une fois que tout le monde a produit.']]},
'fin-du-tour':{t:'La fin du tour',l:'Quand chacun a choisi son personnage, le tour se termine. Deux gestes que rien ne rappelle préparent le suivant.',
 p:[['On oublie les Pesos des personnages que personne n\'a pris.','Le Gouverneur pose 1 Peso de la Banque sur chaque personnage non choisi. Ces Pesos s\'accumulent d\'un tour à l\'autre.'],
    ['On ne prend un personnage que si l\'on peut faire son action.','C\'est faux : l\'action est facultative, sauf celle du Capitaine. On peut prendre un personnage pour ses Pesos, ou pour ne pas laisser sa phase aux autres.']]},
batisseur:{t:'Le Bâtisseur',l:'Chacun peut acheter un bâtiment et le poser dans sa Ville. Celui qui a choisi le Bâtisseur paie 1 Peso de moins.',
 p:[['On rachète un bâtiment qu\'on a déjà, pour cumuler ses effets.','C\'est faux : on ne possède jamais deux fois le même bâtiment.']]},
carrieres:{t:'Les Carrières font baisser le prix',l:'Chaque Carrière occupée retire 1 Peso au prix d\'un bâtiment, sans dépasser un plafond qui dépend de la rangée du bâtiment sur le plateau.',
 p:[['On retire du prix toutes ses Carrières occupées.','C\'est faux : le plafond dépend de la rangée du bâtiment : 1 Carrière en 1re rangée, 2 en 2e, 3 en 3e, 4 pour les grands bâtiments.'],
    ['Avec assez de réductions, on se fait payer par la Banque.','C\'est faux : un bâtiment ne coûte jamais moins de 0.']]},
ville:{t:'Ville pleine et grands bâtiments',l:'Votre Ville a 12 cases. Un grand bâtiment en prend deux, et une Ville pleine met fin à vos achats… et à la partie.',
 p:[['Le Bâtisseur compte toucher son privilège même sans construire.','C\'est faux : s\'il n\'achète rien, il ne reçoit rien.'],
    ['On pose un grand bâtiment sur la dernière case libre.','C\'est faux : il lui faut 2 cases adjacentes libres. Vous pouvez déplacer vos bâtiments pour les libérer, jamais en retirer.']]},
tuile:{t:'Ce que dit une tuile bâtiment',l:'Chaque tuile porte son coût, ses PV et ses demi-cercles. Les bâtiments beiges changent une règle ; les bâtiments industriels transforment une récolte.',
 p:[['On ne compte pas les PV d\'un bâtiment resté sans ouvrier.','C\'est faux : les PV imprimés comptent toujours, occupé ou non. Seul le bonus des grands bâtiments demande un ouvrier.']]},
marchand:{t:'Le Marchand',l:'Chacun peut vendre un baril à la Maison de Commerce, pour des Pesos. Le Marchand touche 1 Peso de plus.'},
maison:{t:'La Maison de Commerce',l:'La Maison n\'a que 4 places et refuse les doublons. Elle ne se vide que pleine.',
 p:[['On vend un baril d\'un type déjà présent dans la Maison.','C\'est interdit, sauf pour un joueur qui a un Comptoir occupé.'],
    ['On vide la Maison à la fin de chaque phase du Marchand.','C\'est faux : le Marchand ne la vide que si elle est pleine. Sinon, ses barils restent et bloquent leur type pour la prochaine fois.']]},
aventurier:{t:'L\'Aventurier',l:'Le seul personnage sans action : il rapporte un Peso à celui qui le prend, et rien aux autres.'},
capitaine:{t:'Le Capitaine : charger',l:'On charge ses barils sur les navires pour des PV, et ça tourne autour de la table tant que quelqu\'un peut charger. Ici, rien n\'est facultatif.',
 p:[['On garde ses barils pour les vendre plus tard plutôt que de charger.','C\'est faux : si vous pouvez charger, vous devez charger. Vous choisissez seulement le type, parmi ceux qui peuvent l\'être.'],
    ['On charge une partie de ses barils, ou deux types à la fois.','C\'est faux : à chaque fois que vous chargez, un seul type, et le maximum possible de ce type.'],
    ['Le Capitaine prend son PV bonus à chaque chargement.','C\'est faux : 1 PV de plus une seule fois dans la phase, s\'il a chargé au moins 1 baril.']]},
navires:{t:'Quel navire ?',l:'Chaque navire ne transporte qu\'un type, et chaque type n\'a qu\'un navire. Le choix du navire suit une règle précise.',
 p:[['Le navire de Tabac est plein : on ouvre un autre navire pour le Tabac.','C\'est faux : deux navires ne transportent jamais le même type, même quand le premier est plein.'],
    ['On prend le navire vide qu\'on veut, ou toujours le plus grand.','C\'est faux : on prend le navire vide qui permet de charger le plus de barils. S\'ils en permettent autant, vous choisissez.']]},
stocker:{t:'Fin de la phase : garder un baril',l:'Quand plus personne ne peut charger, chacun ne garde presque rien, et seuls les navires pleins sont vidés.',
 p:[['On garde un baril de chaque type, ou on vide tous les navires.','Chacun garde 1 seul baril en tout, le reste retourne à la réserve. Seuls les navires pleins sont vidés : les autres gardent leur cargaison et leur type.']]},
entrepots:{t:'Les Entrepôts',l:'Le Petit et le Grand Entrepôt permettent de garder des types entiers, en plus du baril habituel.',
 p:[['Avec un Entrepôt, on garde ses barils au lieu de les charger.','C\'est faux : on charge d\'abord, comme tout le monde ; l\'Entrepôt ne sert qu\'à la fin de la phase.']]},
hacienda:{t:'L\'Hacienda et le Dépôt de Matériaux',l:'Deux bâtiments de la phase du Paysan : une plantation de plus pour l\'un, une Carrière pour tous pour l\'autre.',
 p:[['Avec l\'Hacienda et le Dépôt de Matériaux, on prend deux Carrières.','C\'est faux : l\'Hacienda donne toujours une plantation face cachée. Le Dépôt ne vaut que pour votre action normale.']]},
'ouvrier-offert':{t:'Un ouvrier offert : l\'Hôpital et l\'École',l:'Ces deux bâtiments fonctionnent pareil : un ouvrier arrive avec la tuile, l\'un dans vos Parcelles, l\'autre dans votre Ville.',
 p:[['L\'École remplit tout le bâtiment construit, avec des ouvriers du Registre.','C\'est faux : un seul ouvrier, pris dans la réserve, et dans le Registre seulement si la réserve est vide. Même règle pour l\'Hôpital.']]},
marches:{t:'Vendre mieux : les Marchés et le Comptoir',l:'Trois bâtiments pour la phase du Marchand : deux rapportent plus, le troisième accepte les doublons.',
 p:[['Avec un Comptoir, on vend dans une Maison pleine, ou plusieurs barils.','C\'est faux : le Comptoir lève seulement l\'interdiction des doublons. Toujours 1 baril, et rien si la Maison est pleine.']]},
port:{t:'L\'Usine, le Port et le Chantier Naval',l:'L\'Usine paie la variété de votre production ; le Port et le Chantier Naval rapportent des PV quand vous chargez.',
 p:[['L\'Usine paie chaque baril produit.','C\'est faux : elle compte les types de marchandises produits, pas les barils.']]},
fin:{t:'Les trois conditions de fin',l:'Trois événements annoncent la fin. Aucun n\'arrête la partie sur-le-champ.',
 p:[['Dans beaucoup de jeux, la partie s\'arrête dès que la condition est remplie.','Pas ici : on termine toujours le tour en cours, jusqu\'au dernier personnage, puis on compte.']]},
grands:{t:'Les grands bâtiments',l:'Cinq bâtiments à 10 Pesos, sur 2 cases. Chacun vaut 4 PV, et un bonus s\'il est occupé à la fin de la partie.',
 p:[['On compte le bonus d\'un grand bâtiment resté vide, ou on lui retire aussi ses 4 PV.','Ses 4 PV imprimés comptent toujours. Le bonus, lui, demande un ouvrier dessus à la fin de la partie.']]},
bonus:{t:'Forteresse, Douane, Palais du Gouverneur',l:'Trois bonus de plus, qui comptent trois choses différentes : vos ouvriers, vos jetons PV, vos bâtiments beiges.',
 p:[['Le Palais du Gouverneur compte tous les bâtiments, la Douane tous les PV.','C\'est faux : le Palais ne compte que les bâtiments beiges, lui compris ; la Douane, que les jetons PV gagnés pendant la partie.']]},
decompte:{t:'Le décompte',l:'Trois sources de PV, additionnées une fois le dernier tour terminé.'}
},
/* questions neuves, désignées dans STEPS par ['n', clé] */
q:{
but:{q:`D'où viennent les PV, en fin de partie ?`,o:[`Des jetons PV gagnés en expédiant, des PV imprimés sur les bâtiments et des bonus des grands bâtiments occupés`,`Des jetons PV, des Pesos et des barils qui restent`,`Des PV imprimés sur les bâtiments et sur les plantations`],a:0,w:`Trois sources : les jetons PV gagnés en expédiant, les PV imprimés sur vos bâtiments, les bonus de vos grands bâtiments occupés. Pesos et barils ne servent qu'à départager une égalité.`},
portrait:{q:`Phase du Recruteur. Vous recevez 2 ouvriers. Il reste un demi-cercle libre sur votre Brûlerie de Café et un sur une plantation de Maïs. Où vont-ils ?`,o:[`Un sur chaque demi-cercle libre`,`Un sur la Brûlerie de Café, l'autre sur le Portrait pour plus tard`,`Les deux sur le Portrait, en attendant de construire`],a:0,w:`Un ouvrier ne va sur le Portrait que si plus aucun demi-cercle n'est libre. Ici, deux demi-cercles attendent : chaque ouvrier en prend un.`},
reste:{q:`Le dernier joueur vient de jouer son personnage. Que reste-t-il à faire avant le tour suivant ?`,o:[`Rien : le joueur à gauche du Gouverneur choisit un personnage`,`Le Gouverneur pose 1 Peso sur chaque personnage non choisi, les cartes reviennent, la carte Gouverneur passe à gauche`,`Chacun prend 1 Peso de la Banque, puis la carte Gouverneur passe à gauche`],a:1,w:`Fin du tour : 1 Peso de la Banque sur chaque personnage non choisi, tout le monde rend sa carte, et la carte Gouverneur passe au joueur de gauche.`},
plafond:{q:`Vous avez 2 Carrières occupées et vous achetez le Comptoir (coût 5, 2e rangée), sans être le Bâtisseur. Combien payez-vous ?`,o:[`3`,`4`,`5`],a:0,w:`Plafond de 2 Carrières en 2e rangée : vos 2 Carrières comptent, pile sur le plafond. 5 − 2 = 3.`},
sans:{q:`Vous avez choisi le Bâtisseur, mais aucun bâtiment ne vous intéresse. Que recevez-vous ?`,o:[`1 Peso, pour le privilège`,`Rien`,`Rien, et vous devez quand même construire`],a:1,w:`Le privilège est une réduction : s'il ne construit rien, le Bâtisseur ne reçoit rien. Construire reste facultatif.`},
rien:{q:`Vous êtes le Marchand. La Maison de Commerce est vide et vous n'avez qu'un baril de Maïs. Que pouvez-vous faire ?`,o:[`Le vendre : 0 Peso, plus 1 Peso de privilège`,`Rien : le Maïs ne se vend pas`,`Le vendre pour 0 Peso : le privilège ne joue pas sur le Maïs`],a:0,w:`Vendre du Maïs pour 0 Peso est permis, et le Marchand reçoit le prix plus 1 Peso de privilège : 1 Peso. S'il ne vendait rien, il ne recevrait rien.`},
maximum:{q:`Le navire de Sucre a 3 places libres ; les autres navires portent d'autres marchandises. Vous avez 5 Sucre et rien d'autre. Que chargez-vous ?`,o:[`3 Sucre`,`1 Sucre, pour garder les autres`,`Rien : vous attendez qu'un navire se vide`],a:0,w:`Vous devez charger, et le maximum possible : 3 Sucre, qui remplissent le navire. Les 2 autres attendront la fin de la phase.`},
entrepot:{q:`Vous avez un Petit Entrepôt occupé et 4 Café. Le navire de Café a 2 places libres. Que faites-vous ?`,o:[`Je charge 2 Café ; à la fin de la phase, l'Entrepôt garde les 2 autres`,`Je garde mes 4 Café dans l'Entrepôt, sans charger`,`Je charge 2 Café et je perds les 2 autres`],a:0,w:`L'Entrepôt ne dispense jamais de charger : vous chargez d'abord le maximum. À la fin de la phase, le Petit Entrepôt garde tous les barils d'un type : vos 2 Café restants.`},
score:{q:`Fin de partie. Vous avez 23 PV en jetons, vos bâtiments portent 14 PV imprimés en tout, et votre Résidence est occupée avec 10 cases Parcelle remplies. Votre score ?`,o:[`42`,`37`,`46`],a:0,w:`Jetons (23) + PV imprimés de tous vos bâtiments, Résidence comprise (14) + bonus de la Résidence occupée, 10 cases remplies (5) = 42.`}
}
};
/*rap*/
/* questions du rappel « Avant de continuer » : générées par outils/site/rappels.py depuis outils/site/rappels/puerto-rico.txt, ne pas modifier ici */
PARC.rap={
"tour-montre": {
"de": "but",
"q": "Vous choisissez le Producteur. Les autres joueurs produisent-ils aussi ?",
"o": [
"Oui : tout le monde fait l'action, vous seul avez le privilège",
"Non : seul celui qui choisit agit",
"Seulement ceux qui ont un bâtiment industriel"
],
"a": 0,
"w": "Tout le monde fait l'action du personnage choisi ; seul celui qui l'a choisi profite de son privilège."
},
"paysan": {
"de": "domaine",
"q": "Sur votre plateau Domaine, où vont vos plantations, et où vont vos bâtiments ?",
"o": [
"Plantations et Carrières sur les 12 cases Parcelles en haut, bâtiments sur les 12 cases Ville en bas",
"Tout sur les mêmes cases, dans l'ordre d'arrivée",
"Les plantations sur le Portrait"
],
"a": 0,
"w": "12 Parcelles en haut, 12 cases Ville en bas. Le Portrait garde vos Pesos, vos barils et les ouvriers sans place."
},
"recruteur": {
"de": "tour",
"q": "À votre tour de choisir, aucun personnage ne vous intéresse. Pouvez-vous ne rien choisir ?",
"o": [
"Non : choisir est obligatoire ; c'est faire l'action qui est facultatif (sauf pour le Capitaine)",
"Oui, vous passez",
"Oui, et vous prenez 1 Peso"
],
"a": 0,
"w": "Choisir un personnage est obligatoire. Qui ne peut pas ou ne veut pas agir est simplement sauté, sauf au Capitaine."
},
"registre": {
"de": "tour",
"q": "À 4 joueurs, combien de personnages chaque joueur choisit-il par tour ?",
"o": [
"Un",
"Deux",
"Trois"
],
"a": 0,
"w": "Un personnage par joueur et par tour. À deux joueurs seulement, chacun en choisit trois."
},
"producteur": {
"de": "paysan",
"q": "Il n'y a plus de Carrière. Que vous apporte le privilège du Paysan ?",
"o": [
"Rien : le Paysan perd son privilège",
"Une deuxième plantation",
"1 Peso à la place"
],
"a": 0,
"w": "Le privilège du Paysan, c'est la Carrière. Plus de Carrière, plus de privilège."
},
"fin-du-tour": {
"de": "recruteur",
"q": "Phase du Recruteur. Pouvez-vous déplacer un ouvrier déjà posé sur une autre tuile de votre domaine ?",
"o": [
"Oui, librement, pendant cette phase",
"Non : un ouvrier posé ne bouge plus",
"Seulement vers un bâtiment"
],
"a": 0,
"w": "Pendant la phase du Recruteur, chacun pose ses nouveaux ouvriers et peut déplacer librement les anciens."
},
"premier-tour": {
"de": "registre",
"q": "La réserve d'ouvriers est vide. Que reçoit le Recruteur pour son privilège ?",
"o": [
"Rien : il perd son privilège",
"Un ouvrier pris sur le Registre",
"1 Peso à la place"
],
"a": 0,
"w": "L'ouvrier du privilège vient de la réserve. Réserve vide, plus de privilège."
},
"batisseur": {
"de": "producteur",
"q": "Vous êtes le Producteur, mais vous n'avez rien produit. Recevez-vous un baril de plus ?",
"o": [
"Non : pas de production, pas de privilège",
"Oui, un Maïs",
"Oui, de la marchandise de votre choix"
],
"a": 0,
"w": "Le baril du privilège est d'une marchandise que le Producteur a produite pendant cette phase."
},
"carrieres": {
"de": "fin-du-tour",
"q": "Fin du tour. D'où viennent les Pesos que le Gouverneur pose sur les personnages non choisis ?",
"o": [
"De la Banque",
"De sa propre réserve",
"De celui qui a choisi l'Aventurier"
],
"a": 0,
"w": "Le Gouverneur pose 1 Peso de la Banque sur chaque personnage non choisi."
},
"ville": {
"de": "producteur",
"q": "C'est à vous de produire, mais il n'y a plus de barils de Café dans la réserve. Que se passe-t-il ?",
"o": [
"Vous n'en recevez pas : l'ordre de production compte",
"Vous recevez du Tabac à la place",
"On prend des barils de Café sur les navires"
],
"a": 0,
"w": "Si la réserve d'une marchandise est épuisée, les joueurs suivants n'en reçoivent plus."
},
"tuile": {
"de": "batisseur",
"q": "Vous construisez un bâtiment, sans École. Arrive-t-il avec un ouvrier ?",
"o": [
"Non : il arrive vide",
"Oui, un ouvrier de la réserve",
"Oui, si vous êtes le Bâtisseur"
],
"a": 0,
"w": "Le nouveau bâtiment arrive sans ouvrier, sauf avec une École occupée. Il ne fonctionnera qu'une fois occupé."
},
"construire-seul": {
"de": "carrieres",
"q": "Vous avez 4 Carrières occupées et vous achetez un bâtiment de la 1re rangée, sans être Bâtisseur. Combien de Carrières font baisser le prix ?",
"o": [
"Une seule",
"Les quatre",
"Deux"
],
"a": 0,
"w": "Plafond selon la rangée : 1 Carrière en 1re rangée, 2 en 2e, 3 en 3e, 4 pour les grands bâtiments."
},
"marchand": {
"de": "ville",
"q": "Vous voulez un grand bâtiment, mais vos cases Ville libres ne sont pas adjacentes. Pouvez-vous déplacer vos bâtiments pour faire de la place ?",
"o": [
"Oui : on peut les réarranger, jamais en retirer",
"Non : un bâtiment posé ne bouge plus",
"Oui, en défaussant un petit bâtiment"
],
"a": 0,
"w": "Réarranger ses bâtiments pour un grand est permis ; en retirer, jamais."
},
"maison": {
"de": "tuile",
"q": "Une fois le bâtiment construit, à quoi sert le nombre inscrit dans son premier demi-cercle ?",
"o": [
"À rien : c'était son coût",
"Ce sont ses PV de fin de partie",
"C'est le nombre d'ouvriers qu'il accueille"
],
"a": 0,
"w": "Le premier demi-cercle porte le coût ; les PV sont en haut à droite."
},
"aventurier": {
"de": "tuile",
"q": "Que vous indique l'icône d'un bâtiment beige ?",
"o": [
"La phase où sa fonction sert",
"Son nombre de PV",
"Le personnage qu'il faut choisir pour l'utiliser"
],
"a": 0,
"w": "Les fonctions des bâtiments beiges sont facultatives ; leur icône dit à quelle phase elles servent."
},
"marchand-seul": {
"de": "marchand",
"q": "Vous n'êtes pas le Marchand et n'avez aucun bâtiment de vente. Vous vendez un baril de Sucre. Combien recevez-vous ?",
"o": [
"2 Pesos",
"3 Pesos",
"1 Peso"
],
"a": 0,
"w": "Prix : Maïs 0, Fruits 1, Sucre 2, Tabac 3, Café 4. Le privilège du Marchand ajoute 1."
},
"capitaine": {
"de": "marchand",
"q": "Vous avez choisi le Marchand, mais vous ne vendez rien. Recevez-vous le Peso du privilège ?",
"o": [
"Non : pas de vente, pas de Peso",
"Oui, il est acquis en choisissant",
"Oui, si la Maison est pleine"
],
"a": 0,
"w": "Le Peso du privilège s'ajoute au prix d'une vente. Si le Marchand ne vend rien, il ne le reçoit pas."
},
"navires": {
"de": "aventurier",
"q": "Vous choisissez l'Aventurier, sur lequel personne n'a posé de Peso. Que recevez-vous ?",
"o": [
"1 Peso de la Banque",
"Rien : l'Aventurier n'a pas d'action",
"Un ouvrier"
],
"a": 0,
"w": "L'Aventurier rapporte 1 Peso, plus ceux posés sur la carte. Les autres joueurs ne font rien."
},
"stocker": {
"de": "maison",
"q": "Fin de la phase du Marchand : la Maison de Commerce est pleine. Que devient-elle ?",
"o": [
"Le Marchand la vide : les barils retournent à la réserve",
"Elle reste pleine jusqu'à la prochaine phase du Marchand",
"On retire seulement le baril le moins cher"
],
"a": 0,
"w": "Pleine en fin de phase, la Maison est vidée. Sinon, ses barils restent pour la prochaine phase du Marchand."
},
"entrepots": {
"de": "capitaine",
"q": "Chaque joueur a chargé une fois, mais Ana a encore des barils qui peuvent partir. La phase du Capitaine est-elle finie ?",
"o": [
"Non : on tourne jusqu'à ce que plus personne ne puisse charger",
"Oui : un chargement par joueur",
"Oui, sauf pour le Capitaine"
],
"a": 0,
"w": "Le Capitaine charge en premier, puis chacun dans le sens horaire, plusieurs tours de table si besoin."
},
"capitaine-seul": {
"de": "navires",
"q": "Le navire de 5 cales porte déjà 2 Maïs. Pouvez-vous y charger du Sucre ?",
"o": [
"Non : un navire ne transporte qu'un type de marchandise",
"Oui, s'il reste de la place",
"Oui, si vous êtes le Capitaine"
],
"a": 0,
"w": "Un navire, un seul type. Et deux navires ne transportent jamais le même type."
},
"hacienda": {
"de": "stocker",
"q": "Pendant la phase du Producteur, vous avez 7 barils sur votre Portrait, sans Entrepôt. Devez-vous en rendre ?",
"o": [
"Non : le stockage ne se vérifie qu'à la fin de la phase du Capitaine",
"Oui, tous sauf un",
"Oui, au-delà de 5"
],
"a": 0,
"w": "En dehors de la fin de la phase du Capitaine, vous pouvez avoir autant de barils que vous voulez."
},
"ouvrier-offert": {
"de": "entrepots",
"q": "Vous avez seulement un Grand Entrepôt occupé. Que gardez-vous en fin de phase du Capitaine ?",
"o": [
"Tous les barils de 2 types, plus le baril habituel",
"Tous les barils de 2 types, sans le baril habituel",
"Tous les barils de 3 types"
],
"a": 0,
"w": "Petit Entrepôt : 1 type. Grand : 2 types. Les deux : 3 types. Toujours en plus du baril habituel."
},
"marches": {
"de": "navires",
"q": "Vous chargez un type absent des navires. Deux navires vides vous permettent de charger autant de barils l'un que l'autre. Qui choisit ?",
"o": [
"Vous",
"Le Capitaine",
"On prend le plus grand"
],
"a": 0,
"w": "Plusieurs navires vides : celui qui permet de charger le plus. À chargement égal, vous choisissez."
},
"port": {
"de": "hacienda",
"q": "Avec l'Hacienda, vous tirez une plantation qui ne vous plaît pas. Pouvez-vous la défausser ?",
"o": [
"Non : vous la posez aussitôt",
"Oui, et vous en tirez une autre",
"Oui, et vous prenez 1 Peso à la place"
],
"a": 0,
"w": "Hacienda : la plantation du dessus d'une pile face cachée, posée aussitôt, sans défausse possible. Puis votre action normale."
},
"domaine-seul": {
"de": "ouvrier-offert",
"q": "Hacienda et Hôpital occupés : en phase du Paysan, vous posez deux tuiles. Combien d'ouvriers l'Hôpital vous donne-t-il ?",
"o": [
"Un seul, sur l'une ou l'autre tuile",
"Deux, un par tuile",
"Aucun : l'Hacienda l'annule"
],
"a": 0,
"w": "Avec l'Hacienda, l'ouvrier de l'Hôpital va sur l'une ou l'autre des deux tuiles, mais il n'y en a qu'un."
},
"fin": {
"de": "marches",
"q": "Grand Marché occupé, sans Petit Marché. Vous vendez un baril de Fruits, sans être le Marchand. Combien recevez-vous ?",
"o": [
"3 Pesos",
"2 Pesos",
"4 Pesos"
],
"a": 0,
"w": "Fruits 1 Peso, +2 avec le Grand Marché (+3 s'il y avait aussi un Petit Marché occupé)."
},
"grands": {
"de": "port",
"q": "Port occupé : vous chargez deux fois pendant la phase du Capitaine. Combien de PV le Port vous ajoute-t-il ?",
"o": [
"2 : +1 à chaque chargement",
"1, une fois par phase",
"Aucun si vous n'êtes pas le Capitaine"
],
"a": 0,
"w": "Le Port donne +1 PV à chaque chargement, y compris avec le Chantier Naval."
},
"bonus": {
"de": "port",
"q": "Usine occupée : en phase du Producteur, vous produisez 4 types de marchandise différents. Combien de Pesos ?",
"o": [
"3",
"4",
"5"
],
"a": 0,
"w": "2 types : 1 Peso ; 3 : 2 ; 4 : 3 ; 5 : 5. Le nombre de barils par type ne compte pas."
},
"decompte": {
"de": "fin",
"q": "Fin de la phase du Recruteur : la réserve n'a pas assez d'ouvriers pour remplir le Registre. Que se passe-t-il ?",
"o": [
"La partie s'achèvera à la fin du tour",
"La partie s'arrête tout de suite",
"Rien : on remplit avec ce qui reste"
],
"a": 0,
"w": "C'est l'une des trois conditions de fin. Le tour en cours se termine toujours."
},
"decompte-seul": {
"de": "grands",
"q": "Caserne de Pompiers occupée. Vous avez une Petite Raffinerie de Sucre et un Séchoir, occupés ou non. Quel bonus ?",
"o": [
"3 PV : 1 pour le petit bâtiment industriel, 2 pour le grand",
"2 PV",
"4 PV"
],
"a": 0,
"w": "+1 PV par petit bâtiment industriel, +2 par grand, occupés ou non."
}
};
/*/rap*/
