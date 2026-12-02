/* ---------- parcours (lots 3 et 4, 01/12/2026) : titres, introductions, positions, pièges, questions neuves et exercices des étapes.
   La prose vient des chapitres d'origine (CH, dans chapitres.js), découpée par les marqueurs <!--f:nom--> et assemblée par STEPS dans page.html. ---------- */
const PARC={
blocs:['Le cadre','Votre premier tour','Lire et résoudre une carte','Le Marché','Instabilités et Régions','La manche et la Gloire','La fin de partie'],
pos:['Toute la partie','Au début de votre tour : l\'ordre','Ordre Activation, à tout moment','Fin de votre tour : le Nettoyage','Quand vous devez piocher','Quand vous jouez une carte','Ordre Activation ou Recherche','Fin de la manche : le Solstice','Fin de partie','Tout le tour','Toute la manche'],
ui:{assez:"Bilan : {n} sur {t} sans erreur. L’étape est terminée. Les lignes marquées ✗ sont à revoir ; vous pouvez recommencer quand vous le voulez.",court:"Bilan : {n} sur {t} sans erreur. Regardez les lignes marquées ✗, puis recommencez : il en faut au moins {m} sur {t} pour terminer cette étape.",br:"Bon réflexe",brs:"Bons réflexes",pos:'Dans le tour',piege:'Piège',ref:'Pour référence',non:'Pas tout à fait.',oui:'Exact.',revoir:'Revoir « {t} »',sit:'Que faites-vous ?',verif:'Vérifiez que vous avez compris',rappelT:'Avant de continuer : vous vous souvenez ?',rappelP:'Une question sur une étape déjà lue. Retrouver une règle de tête la fixe mieux que la relire, et à la table personne ne vous montrera le texte.',
 fait:'✓ Étape terminée.',etape:'Chapitre {c} sur {nc} · {p} · étape {e} sur {ne}',hp:'Hors parcours',hpNote:'Hors parcours : cette étape se lit le moment venu, boîte ouverte. Elle ne compte pas dans la progression.',
 prog:'{n} chapitre{s} terminé{s} sur {t}',prec:'Étape précédente',suiv:'Étape suivante',finP:'Hors parcours : installer une partie',aideB:'Ouvrir l\'aide-mémoire',menuO:'Afficher le sommaire',menuF:'Masquer le sommaire',
 defiT:'Vous connaissez déjà ?',defiP:'Essayez « {t} ». Réussi du premier coup, ce chapitre est tenu pour connu : il ne vous restera que ses bons réflexes à lire.',defiB:'Essayer',connuT:'Chapitre tenu pour connu. Ses bons réflexes, à lire quand même :',pause:'Fin du chapitre « {b} ». C\'est un bon endroit pour s\'arrêter : reprendre demain fixe mieux que tout enchaîner.',jouer:'Vous êtes au bout du parcours. Jouez une première partie dans les jours qui viennent : c\'est elle qui fixera le reste.',retT:'Vous revenez : trois questions avant de reprendre',retP:'Elles portent sur des étapes que vous avez terminées. Une erreur vous propose de revoir l\'étape.',retPasser:'Passer',entreeT:'Vous avez déjà joué à ce jeu ?',entreeP:'Deux raccourcis, sans refaire tout le parcours.',
 hpIt:'Installer une partie',hpI:'La mise en place, à suivre boîte ouverte, et ce qu\'il faut savoir du livret.',hpPt:'Variantes et solo',hpP:'Les variantes et la partie solo contre la C.I.V., à lire le moment venu.'},
e:{
but:{t:'Le but du jeu et les deux fins',l:'Vous dirigez une nation : un paquet de cartes qui grossit et se transforme. Deux fins possibles, à garder en tête dès maintenant ; leur détail viendra au dernier chapitre.'},
ressources:{t:'Vos ressources et vos jetons',l:'Deux choses à connaître avant votre premier tour : vos trois ressources, et les jetons posés sur votre carte État.',
 p:[['On paie des Matériaux avec de la Population.','Seul le Progrès remplace une autre ressource, 1 Progrès pour 1 Population ou pour 2 Matériaux, sans rendu de monnaie.'],
    ['On dépense les ressources posées sur une carte.','Posée sur une carte, une ressource ne se dépense pas, ne se déplace pas et ne compte pas au score, sauf si une carte dit le contraire.']]},
ordres:{t:'Trois ordres',l:'Chaque tour commence par un choix : un seul ordre parmi trois. Presque toujours, ce sera Activation.',
 p:[['On fait des Actions pendant une Recherche ou une Pacification.','Les ordres Recherche et Pacification prennent tout le tour, sans Action ni capacité Épuiser. Seules les capacités Passif restent actives.']]},
'tour-montre':{t:'Un tour complet, montré',l:'Avant le détail des règles, voici un tour entier des Scythes, de l\'ordre au Nettoyage. Chaque geste reviendra dans les étapes suivantes.'},
jouer:{t:'Faire une Action, jouer une carte',l:'Une Action, c\'est le plus souvent jouer une carte de votre main. Certaines cartes restent ensuite devant vous.'},
epuiser:{t:'Épuiser',l:'Vos cartes restées en jeu ont souvent une capacité Épuiser. Un jeton par carte et par tour.',
 p:[['On garde pour plus tard une capacité « lorsque… ».','Une capacité « lorsque… » répond à un événement et se résout juste après la phrase qui l\'a déclenchée, pas plus tard.'],
    ['On Épuise deux fois la même carte dans le tour.','Un seul jeton Épuisé par carte, et seulement si un jeton vous reste sur votre carte État.']]},
gagner:{t:'Gagner des cartes',l:'Votre nation grandit par les cartes que vous gagnez. Deux verbes reviennent sans cesse : Acquérir et Innover.'},
nettoyage:{t:'Le Nettoyage',l:'Chaque tour finit par un Nettoyage en quatre étapes. Rien sur la table ne vous le rappelle.',
 p:[['On prend le Progrès du Nettoyage dans sa réserve, ou on l\'oublie.','Le Progrès du Nettoyage vient du stock, et vous le posez sur une carte du Marché à chaque Nettoyage.'],
    ['Comme dans d\'autres jeux, on redescend à 5 cartes.','Au Nettoyage, si vous avez 5 cartes ou plus, vous ne piochez pas, et rien ne vous oblige à défausser.']]},
melanger:{t:'Mélanger et faire évoluer sa nation',l:'Quand votre deck est vide et que vous devez piocher, vous mélangez votre défausse. C\'est à ce moment que votre nation évolue.',
 p:[['On mélange sa défausse sans rien y ajouter, ou on ajoute deux cartes.','Avant de mélanger, vous pouvez ajouter une seule carte par tour, et il faut un jeton Épuisé disponible, posé comme témoin.'],
    ['Un effet « Piochez, si possible » déclenche un mélange.','« Piochez, si possible » ne déclenche jamais de mélange : deck vide, vous ne piochez pas, tout simplement.'],
    ['On oublie de retourner sa carte État quand l\'Avènement arrive.','L\'Avènement dans votre défausse : retournez votre carte État, vous voilà Empire.']]},
'premier-tour':{t:'Votre premier tour, seul',l:'Le tour des Scythes, à vous de le jouer, sans guidage : aucun message ne vous dit si un geste est juste avant le bilan.'},
lire:{t:'Lire une carte',l:'Tout ce qu\'une carte fait est écrit dessus. Encore faut-il savoir où regarder.',
 p:[['On joue une carte Empire en étant encore Barbare.','L\'icône d\'État limite seulement le jeu depuis votre main : Barbare, vous pouvez quand même Acquérir ou Innover une carte Empire.'],
    ['Devenu Empire, on n\'utilise plus ses cartes Barbares en jeu.','Déjà en jeu, une carte Barbare garde sa capacité Épuiser, même une fois que vous êtes Empire.']]},
phrases:{t:'Phrase par phrase, autant que possible',l:'Les cartes se lisent au pied de la lettre. Quatre principes pour savoir ce que vous devez faire.',
 p:[['On traite tout le texte comme facultatif, ou tout comme obligatoire.','Seul ce qui suit le verbe « pouvoir » est facultatif ; tout le reste est obligatoire, autant que possible.']]},
couts:{t:'Les coûts',l:'Ce qui précède « pour » est un coût, et un coût ne se paie jamais à moitié.',
 p:[['On joue une carte en ne payant qu\'une partie de son coût.','Un coût obligatoire se règle en entier, sinon vous ne jouez pas la carte.']]},
choisir:{t:'Choisir, tous les joueurs, Attaques',l:'Trois mentions à savoir lire sur une carte : « Choisir » (vous résolvez une seule option), « tous les joueurs » (vous compris) et l\'icône d\'Attaque (tous les autres joueurs).',
 p:[['On se croit exclu de « tous les joueurs ».','« Tous les joueurs » vous inclut ; seul « tous les autres joueurs » vous exclut.'],
    ['On résout deux options d\'un Choisir.','Dans un Choisir, vous résolvez une seule option ; si elle demande un paiement impossible, vous devez en choisir une autre.']]},
gratuite:{t:'Action gratuite, gagner une Action',l:'Deux exceptions au compte de vos 3 jetons Action.',
 p:[['Une Action gratuite ne coûte rien.','Une Action gratuite ne coûte pas de jeton Action, mais les coûts écrits sur la carte restent dus.']]},
'resoudre-seul':{t:'Résoudre, seul',l:'Six textes de carte, sans guidage. Pour chacun, dites ce que la règle impose.'},
acquerir:{t:'Acquérir',l:'Acquérir, c\'est prendre une carte visible du Marché, avec tout ce qui va avec.',
 p:[['On Acquiert une carte sans prendre l\'Instabilité glissée dessous.','Acquérir donne la carte, ses ressources et son Instabilité. Pour éviter l\'Instabilité, il faut Innover.']]},
innover:{t:'Innover',l:'Innover évite l\'Instabilité, et permet de piocher une carte face cachée.',
 p:[['On Innove une Renommée avec l\'ordre Recherche.','La Recherche Innove une carte Région, une carte Tradition, une carte Civilisé ou une carte Vassal, jamais une Renommée.']]},
'pioche-vide':{t:'Quand la pioche est vide',l:'Les cartes Vassal n\'ont pas de pioche, et une pioche peut s\'épuiser. La règle de la fouille.',
 p:[['On fouille la pioche Principale dès qu\'aucune carte visible ne convient.','On ne fouille la pioche Principale que si la pioche de la catégorie est vide, ou pour une carte Vassal.']]},
remplacer:{t:'Le Marché se complète',l:'Le Marché compte toujours cinq cartes. Tout emplacement vidé est rempli aussitôt.'},
'marche-seul':{t:'Le Marché, seul',l:'Six décisions sur un Marché dessiné, sans guidage.'},
instabilites:{t:'Se défaire des Instabilités',l:'Les Instabilités encombrent votre deck. Trois façons de vous en débarrasser.',
 p:[['On joue une Instabilité gratuitement.','Jouer une Instabilité demande une Action, puis 3 Matériaux, ou 1 Population, ou 2 cartes défaussées.'],
    ['On prend la dernière Instabilité de la pile sans y penser.','Prendre la dernière Instabilité de la pile déclenche l\'Effondrement : la partie s\'arrête aussitôt.']]},
abandonner:{t:'Abandonner et Rappeler',l:'Vos cartes Région restent en jeu. Deux verbes les en font sortir.',
 p:[['On perd les ressources et la carte Réservée d\'une carte Région Abandonnée.','Carte Région Abandonnée : ses ressources reviennent dans votre réserve, et la carte Réservée suit la carte Région.']]},
reserver:{t:'Réserver',l:'Une façon d\'alléger votre deck : glisser une carte sous une autre.',
 p:[['On oublie de compter une carte Réservée, ou on la joue.','Une carte Réservée n\'est plus en jeu : on ne la joue pas. Mais elle compte au score.']]},
histoire:{t:'L\'Histoire',l:'Certaines cartes quittent le jeu pour de bon, sans perdre leurs points.'},
'zone-seul':{t:'Instabilités et Régions, seul',l:'Six décisions sur votre zone de jeu, sans guidage.'},
solstice:{t:'Le Solstice',l:'Le Solstice ferme chaque manche, quand le dernier joueur a fini son tour.',
 p:[['On Épuise pendant le Solstice.','Pendant le Solstice, ni Action ni capacité Épuiser. Seules les capacités Passif restent actives.'],
    ['On résout ses effets Solstice dans l\'ordre où ils sont posés.','Quand vous avez plusieurs effets Solstice, vous décidez de leur ordre.']]},
familles:{t:'Épuiser, Passif, Solstice',l:'Trois sortes d\'effets durables, qui se distinguent par le moment où ils agissent.'},
gloire:{t:'Gloire et Renommée',l:'Les cartes Renommée sont celles qui valent le plus de points de victoire. La carte Gloire vous permet d\'Abandonner trois cartes Région pour obtenir une carte Renommée.'},
roi:{t:'Le Roi des rois',l:'La carte tout en bas de la pioche Renommée. On ne la gagne pas : on la résout, une seule fois par joueur.'},
'manche-seule':{t:'Une manche, seul',l:'Du dernier tour de la manche au Solstice, puis la Gloire : six décisions sans guidage.'},
decompte:{t:'Le Décompte',l:'La fin normale : quatre déclencheurs, puis encore un peu de jeu.',
 p:[['On arrête la partie dès que le Décompte est déclenché.','Décompte déclenché : on termine la manche en cours, Solstice compris, puis on joue une manche complète, Solstice compris.']]},
effondrement:{t:'L\'Effondrement',l:'La fin brutale : quand la pile Instabilités est vide.',
 p:[['On finit la manche après un Effondrement.','Après un Effondrement, la partie s\'arrête à l\'instant, même si un Décompte était déjà lancé.']]},
compter:{t:'Compter ses points',l:'Quatre sortes de points, et quelques règles de compte.',
 p:[['Une carte à étoile rapporte tout ce que dit son texte.','Une valeur variable est plafonnée à 10 points par carte, Puissance comprise.'],
    ['On oublie le Progrès de sa réserve, ou on compte celui posé sur des cartes.','Chaque Progrès de votre réserve vaut 1 point. Posé sur une carte, il ne compte pas.']]},
'decompte-seul':{t:'La fin de partie, seul',l:'Six moments de fin de partie, sans guidage.'},
epreuve:{t:'Dernière épreuve : une manche, sans aide',l:'Dix moments d\'une manche à deux joueurs, avec des cas que vous n\'avez pas encore vus. L\'aide-mémoire est autorisé, comme à la table.'}
},
/* questions neuves, désignées dans STEPS par ['n', clé] */
/* contexte ajouté à une question des chapitres d'origine qui renvoyait à la question précédente (« la même carte ») */
qsit:{'marche:1':'Une carte Tradition visible au Marché porte 2 Progrès et une Instabilité dessous.'},
q:{
jouee:{q:'Vous jouez une Instabilité comme une Action et vous réglez son coût. Où va-t-elle ensuite ?',o:['Elle retourne dans la pile commune','Dans votre défausse','Elle reste en jeu devant vous'],a:0,w:'Jouée comme une Action, une Instabilité retourne dans la pile.'},
jouer:{q:'Vous jouez Carpates, une carte Région, avec une Action. Où va la carte une fois son texte résolu ?',o:['Elle reste en jeu devant vous','Dans votre défausse','Sous votre carte Puissance'],a:0,w:'Une carte permanente, comme une carte Région, reste dans votre zone de jeu. Une carte qui ne dit pas où aller part en défausse.'},
deuxfois:{q:'Si vous avez déjà Épuisé une carte, pouvez-vous l\'Épuiser une deuxième fois dans le même tour ?',o:['Non : une fois par tour et par carte','Oui, chaque fois que sa capacité se déclenche','Oui, en payant 1 Population'],a:0,w:'Un jeton Épuisé par carte : elle le porte jusqu\'à votre Nettoyage.'},
cinq:{q:'Nettoyage. Vous avez 6 cartes en main et rien à défausser. Que faites-vous à l\'étape 4 ?',o:['Rien : vous ne piochez pas, et vous gardez vos 6 cartes','Je défausse 1 carte pour revenir à 5','Je pioche quand même 1 carte'],a:0,w:'Vous piochez jusqu\'à votre limite de main. Si vous l\'avez déjà, vous ne piochez pas, et vous n\'êtes pas obligé de redescendre à 5.'},
sipossible:{q:'Un effet dit « Piochez 2 cartes, si possible ». Votre deck est vide. Que se passe-t-il ?',o:['Vous ne piochez rien','Vous mélangez votre défausse et vous piochez 2 cartes','Vous ajoutez une carte Nation, puis vous piochez'],a:0,w:'« Si possible » ne provoque jamais de mélange : deck vide, vous ne piochez pas.'},
choisir:{q:'« Choisissez : gagnez 2 Matériaux OU payez 1 Progrès pour gagner 2 Population. » Vous n\'avez pas de Progrès. Que faites-vous ?',o:['Je gagne 2 Matériaux','Je choisis la Population et je ne gagne rien','Je résous les deux options'],a:0,w:'Une seule option. Si celle que vous visez exige un paiement impossible, vous devez en choisir une autre.'},
renommee:{q:'Vous annoncez l\'ordre Recherche. Une Renommée vous fait envie au Marché. Pouvez-vous l\'Innover ?',o:['Non : la Recherche Innove une carte Région, une carte Tradition, une carte Civilisé ou une carte Vassal','Oui, sans l\'Instabilité','Oui, si vous défaussez toute votre main'],a:0,w:'Avec la Recherche, jamais de Renommée.'},
reservee:{q:'Une carte Tradition est Réservée sous une de vos cartes Région. Que pouvez-vous en faire ?',o:['Rien pendant la partie, mais elle compte au score','La jouer avec une Action','La défausser au Nettoyage'],a:0,w:'Une carte Réservée n\'est plus en jeu : ni jouée, ni défaussée, ni utilisée. Elle compte pourtant au score.'},
familles:{q:'Une carte en jeu porte un effet Passif. Pendant une Pacification, agit-il ?',o:['Oui : un Passif est toujours actif tant que la carte est en jeu','Non : la Pacification interdit tout effet','Seulement si vous l\'Épuisez'],a:0,w:'Passif : toujours actif tant que la carte est en jeu, y compris pendant une Recherche, une Pacification, le Solstice et le Décompte.'},
roi:{q:'Il ne reste que Roi des rois dans la pioche Renommée, et un effet vous fait gagner une Renommée. Que se passe-t-il ?',o:['Vous résolvez Roi des rois','Vous ne gagnez rien','Vous prenez une Renommée de la pile Exil'],a:0,w:'Quand Roi des rois est la seule carte restante, tout effet qui vous fait gagner ou piocher une Renommée vous la fait résoudre, une fois par joueur et par partie.'},
progres:{q:'Fin de partie : 3 Progrès dans votre réserve, 2 posés sur une de vos cartes. Combien de points ces Progrès rapportent-ils ?',o:['3','5','0'],a:0,w:'Chaque Progrès de votre réserve vaut 1 point. Ceux posés sur une carte ne comptent pas, sauf si la carte dit le contraire.'}
},
/* le tour montré : [titre, texte] par pas ; le dessin de chaque pas est dans page.html (TM) */
tm:{t:'Un tour complet, pas à pas',h:'Vous ne décidez rien : faites avancer le tour et regardez ce que coûte chaque geste. Les choix sont permis, pas forcément les meilleurs.',n:'Pas {n} sur {t}',prec:'Précédent',suiv:'Suivant',fini:'Tour montré en entier. Les étapes suivantes reprennent chaque geste.',
 pas:[['Le début du tour','Vous jouez les Scythes, encore Barbares. Les Tentes sont en jeu. Réserve : 3 Matériaux, 2 Population, 1 Progrès. Main : Carpates, Conquête, Progrès et deux Instabilités. 3 jetons Action et 5 jetons Épuisé sur votre carte État.'],
  ['L\'ordre','Vous annoncez Activation : vous avez des cartes à jouer et une capacité Épuiser en jeu.'],
  ['Action 1 : Carpates','Vous retirez un jeton Action et jouez Carpates. C\'est une carte Région : elle reste en jeu et vous donne 1 Population. Son texte vous permet de Réserver une carte : vous glissez une Instabilité dessous.'],
  ['Épuiser les Tentes','Les Tentes répondent à la carte Région que vous venez de jouer. Vous déplacez un jeton Épuisé sur elles : 1 Population de plus.'],
  ['Action 2 : Conquête','Vous payez 2 Population pour Acquérir la carte Région du Marché. Elle arrive dans votre main, sans Instabilité : il n\'y en a jamais sous une carte Région. Conquête part dans votre défausse et le Marché se complète.'],
  ['Action 3 : l\'Instabilité','Vous jouez l\'autre Instabilité en payant 3 Matériaux. Elle retourne dans la pile commune. Plus de jeton Action.'],
  ['Nettoyage, étape 1','Vous posez 1 Progrès du stock sur une carte du Marché : ici, la carte Civilisé.'],
  ['Nettoyage, étapes 2 et 3','Vos 3 jetons Action et vos 5 jetons Épuisé reviennent sur votre carte État. Vous gardez les 2 cartes qu\'il vous reste en main.'],
  ['Nettoyage, étape 4, et le mélange','Vous piochez les 2 cartes de votre deck ; il en faut 3. Deck vide : la première carte de votre pioche Nation va dans votre défausse, un jeton Épuisé sur la pioche Nation en témoin. Vous mélangez votre défausse et piochez la dernière carte. Au joueur suivant.']]},
tb:{effet:'Effet',quelc:'Carte quelconque : son texte ne compte pas ici.',epuisee:'Épuisée ce tour',type:{carpates:'Région'},jouer:'Jouer',epuiser:'Épuiser',aucune:'aucune carte',txtT:'Ce que font ces cartes',txtG:'Les cartes nommées seulement par leur catégorie (Région, Vassal, Tradition, Civilisé) et les « ? » sont des cartes quelconques : leur texte ne compte pas ici.',txt:{tentes:'Épuiser : quand vous jouez une Région, épuisez cette carte pour gagner 1 Population.',carpates:'Gagnez 1 Population. Vous POUVEZ réserver 1 carte.',conquete:'Choisir : payez 2 Population pour acquérir une Région ou un Vassal, OU payez 3 Population pour innover en Région ou Vassal.',progres:'Choisir : payez 3 Matériaux pour acquérir une Tradition ou un Civilisé, OU payez 5 Matériaux pour innover en Tradition ou Civilisé.',ins:'Choisir : payez 1 Population OU défaussez 2 cartes OU payez 3 Matériaux. Si vous le faites, renvoyez cette carte dans la pile Instabilités.'},etat:'Carte État',barbare:'Barbare',action:'Actions',epuise:'Épuisé',res:['Mat.','Pop.','Prog.'],jeu:'En jeu',main:'Main',deck:'Deck',def:'Défausse',nat:'Pioche Nation',marche:'Marché',ins:'Instab.',vide:'—',
 alt:'Votre nation : la carte État et ses jetons, votre réserve, vos cartes en jeu et en main, vos piles, puis le Marché',leg:'Jeton doré : un jeton Action ; jeton bleu : un jeton Épuisé ; une carte en jeu marquée d\'un jeton bleu est Épuisée. Au Marché, « Instab. » : une Instabilité dessous ; les pastilles : les Progrès posés.',
 cat:{reg:'Région',tra:'Tradition',civ:'Civilisé',vas:'Vassal',ren:'Renommée'},sous:'Dessous :',unMat:'1 Matériau posé',slots:'Deux emplacements de la pioche Principale, puis Civilisé, Tradition, Région.',
 n:{tentes:'Tentes',carpates:'Carpates',conquete:'Conquête',progres:'Progrès',ins:'Instabilités',region:'Région',vassal:'Vassal',tradition:'Tradition',civilise:'Civilisé',carte:'?'},
 cc:{tentes:'reg',conquete:'tra',progres:'tra',ins:'ins',region:'reg',carpates:'reg',vassal:'vas',tradition:'tra',civilise:'civ',carte:'x'}},
sc:{pas:'Moment {n} sur {t}',non:'Non.',suite:'Continuer',voir:'Voir le bilan',re:'Recommencer',revoir:'Revoir « {t} »',revoir2:'Regardez les lignes marquées ✗, puis recommencez : un passage sans erreur termine cette étape.'},
cs:{
 c3:{t:'À vous : six textes de carte, sans guidage',h:'Pour chaque carte, dites ce que la règle impose. Votre réserve est indiquée sous la carte.',bravo:'Six cartes lues sans erreur : vous savez résoudre un texte.',
  b:{payer:['Le Progrès remplace : 1 pour 1 Population ou 2 Matériaux','ressources'],pouvoir:['Seul « pouvoir » rend facultatif','phrases'],cout:['Un coût se paie en entier, ou la carte ne se joue pas','couts'],choisir:['Choisir : une seule option, payable','choisir'],tous:['« Tous les autres joueurs » ne vous inclut pas','choisir'],gratuite:['Action gratuite : sans jeton, pas sans coût','gratuite']},
  pas:[{k:'payer',c:'Payez 2 Matériaux pour gagner 3 Population.',r:'Réserve : 1 Matériau, 0 Population, 1 Progrès.',q:'Pouvez-vous jouer cette carte ?',o:['Oui : 1 Matériau et 1 Progrès suffisent','Non : il manque 1 Matériau','Oui : 1 Matériau et 1 Population'],a:0,w:'1 Progrès vaut 2 Matériaux, sans rendu de monnaie : avec votre Matériau, le compte y est.'},
   {k:'pouvoir',c:'Gagnez 1 Progrès. Vous pouvez Payer 3 Matériaux pour Acquérir une carte Région.',r:'Réserve : 0 Matériau, 0 Population, 0 Progrès.',q:'Pouvez-vous jouer cette carte ?',o:['Oui : vous gagnez 1 Progrès, le reste est facultatif','Non : vous ne pouvez pas payer les 3 Matériaux','Oui, et vous Acquérez la carte Région sans payer'],a:0,w:'Ce qui suit « pouvez » est facultatif. La première phrase se résout : 1 Progrès.'},
   {k:'cout',c:'Payez 2 Population pour Piocher 2 cartes.',r:'Réserve : 0 Matériau, 1 Population, 0 Progrès.',q:'Pouvez-vous jouer cette carte ?',o:['Non : le coût ne peut pas être réglé en entier','Oui : vous payez 1 Population et piochez 1 carte','Oui : vous payez 1 Population et piochez 2 cartes'],a:0,w:'Un coût obligatoire qui ne peut pas être réglé en entier empêche de jouer la carte.'},
   {k:'choisir',c:'Choisissez : gagnez 2 Matériaux OU payez 1 Progrès pour gagner 3 Population.',r:'Réserve : 2 Matériaux, 0 Population, 0 Progrès.',q:'Que pouvez-vous faire ?',o:['Gagner 2 Matériaux','Choisir la Population et ne rien gagner','Résoudre les deux options'],a:0,w:'Une seule option. Celle qui demande un Progrès que vous n\'avez pas ne peut pas être choisie : vous prenez l\'autre.'},
   {k:'tous',c:'Attaque. Tous les autres joueurs Récupèrent une carte Instabilités.',r:'Partie à trois joueurs.',q:'Qui est touché ?',o:['Vos deux adversaires, pas vous','Les trois joueurs, vous compris','Un adversaire de votre choix'],a:0,w:'Une Attaque touche tous les autres joueurs, autant que possible. « Tous les autres » ne vous inclut pas.'},
   {k:'gratuite',c:'Payez 1 Population pour gagner 2 Matériaux.',r:'Plus de jeton Action. Une autre carte vous laisse jouer celle-ci en tant qu\'Action gratuite. Réserve : 0 Population, 1 Progrès.',q:'Pouvez-vous la jouer ?',o:['Oui : sans jeton Action, en payant 1 Progrès à la place de la Population','Oui, sans rien payer : c\'est gratuit','Non : il ne vous reste aucun jeton Action'],a:0,w:'Gratuit veut dire sans jeton Action. Le coût écrit reste dû, et 1 Progrès vaut 1 Population.'}]},
 c4:{t:'À vous : le Marché, sans guidage',h:'Répondez sans relire. Le dessin montre le Marché à chaque moment.',bravo:'Six décisions sans erreur : le Marché n\'a plus de secret.',
  b:{acq:['Acquérir : la carte, ses ressources et son Instabilité','acquerir'],complete:['Le Marché se complète, avec une Instabilité sauf sous une carte Région','remplacer'],inn:['Innover : l\'Instabilité retourne dans la pile','innover'],fouille:['On ne fouille que si la pioche de la catégorie est vide','pioche-vide'],renommee:['La Recherche n\'Innove jamais une Renommée','innover'],remplacer:['Deux premiers emplacements : remplacés par la pioche Principale','remplacer']},
  pas:[{k:'acq',q:'Vous Acquérez la carte Civilisé, qui porte 2 Progrès et une Instabilité dessous. Que recevez-vous ?',o:['La carte, les 2 Progrès et l\'Instabilité','La carte et les 2 Progrès','La carte seulement'],a:0,w:'Acquérir : vous gagnez les ressources posées et la carte, avec l\'Instabilité glissée dessous.'},
   {k:'complete',q:'L\'emplacement Civilisé se remplit avec un nouveau Civilisé. Que fait-on ensuite ?',o:['On glisse une Instabilité de la pile dessous','Rien','On pose 1 Progrès dessus'],a:0,w:'Une Instabilité se glisse sous la nouvelle carte, sauf si c\'est une carte Région.'},
   {k:'inn',q:'Avec une carte, vous Innovez la carte Tradition visible, qui porte 1 Progrès et une Instabilité. Que devient l\'Instabilité ?',o:['Elle retourne dans la pile ; vous gagnez la carte et le Progrès','Elle vient avec la carte','Elle reste sur l\'emplacement'],a:0,w:'Innover une carte visible : vous gagnez ses ressources, et l\'Instabilité dessous retourne dans la pile.'},
   {k:'fouille',q:'Tour suivant, ordre Recherche. Vous voulez une carte Civilisé, mais pas celle du Marché. La pioche Civilisé a encore des cartes. Que faites-vous ?',o:['Je prends la première carte de la pioche Civilisé','Je fouille la pioche Principale','Rien : il faut qu\'il soit visible'],a:0,w:'Innover permet de prendre la première carte face cachée de la pioche Civilisé. Tant qu\'elle contient des cartes, pas de fouille dans la pioche Principale.'},
   {k:'renommee',q:'Toujours en Recherche : et si vous preniez plutôt une Renommée ?',o:['Impossible avec la Recherche','Possible, sans Instabilité','Possible, en payant 2 Progrès'],a:0,w:'La Recherche Innove une carte Région, une carte Tradition, une carte Civilisé ou une carte Vassal, jamais une Renommée.'},
   {k:'remplacer',q:'Un adversaire prend la carte du premier emplacement. D\'où vient la remplaçante ?',o:['De la pioche Principale','De la pioche de sa catégorie','De la pile Exil'],a:0,w:'Les deux premiers emplacements sont remplis depuis la pioche Principale ; les autres, depuis la pioche de leur emplacement.'}]},
 c5:{t:'À vous : votre zone de jeu, sans guidage',h:'Six moments avec vos cartes Région et vos Instabilités.',bravo:'Six décisions sans erreur : vos cartes Région et vos Instabilités n\'ont plus de piège.',
  b:{ins:['Jouer une Instabilité : une Action, puis un paiement','instabilites'],pacif:['La Pacification renvoie toutes les Instabilités de la main, sans payer','instabilites'],aband:['Abandonner : ressources dans la réserve, la carte Réservée suit','abandonner'],rappel:['Rappeler : la carte Région revient en main','abandonner'],reserve:['Une carte Réservée compte au score','reserver'],hist:['L\'Histoire sort du jeu, ses points comptent','histoire']},
  pas:[{k:'ins',q:'Il vous reste 1 Action, 2 Matériaux, 0 Population, 0 Progrès et 3 autres cartes en main. Vous jouez une Instabilité pour vous en défaire. Comment payez-vous ?',o:['Une Action, et 2 cartes défaussées','Une Action et 2 Matériaux','L\'Action suffit'],a:0,w:'Il faut 3 Matériaux, ou 1 Population, ou 2 cartes défaussées. Ici, seules les 2 cartes sont possibles.'},
   {k:'pacif',q:'Tour suivant : votre main compte 4 Instabilités. Quel ordre les renvoie toutes sans rien payer ?',o:['Pacification','Recherche','Activation'],a:0,w:'La Pacification renvoie dans la pile autant d\'Instabilités de votre main que vous voulez, sans rien payer ; elle prend tout le tour.'},
   {k:'aband',q:'Vous Abandonnez Carpates, qui porte 1 Matériau et abrite une Instabilité Réservée. Que deviennent-ils ?',o:['Le Matériau va dans votre réserve, l\'Instabilité suit Carpates dans votre défausse','Ils restent en jeu','Ils retournent dans le stock et la pile'],a:0,w:'Les ressources posées reviennent dans votre réserve ; la carte Réservée suit la carte Région.'},
   {k:'rappel',q:'Une carte vous fait Rappeler une carte Région. Où va-t-elle ?',o:['Dans votre main','Dans votre défausse','Dans votre Histoire'],a:0,w:'Rappeler : la carte Région revient dans votre main. Abandonner : elle va dans votre défausse.'},
   {k:'reserve',q:'Fin de partie : une carte Tradition de 2 points est Réservée sous une carte Région. Compte-t-elle ?',o:['Oui, ses 2 points comptent','Non : elle n\'est plus en jeu','Seulement si la carte Région est occupée'],a:0,w:'Une carte Réservée n\'est plus en jeu, mais elle compte au score.'},
   {k:'hist',q:'Une carte vous fait archiver une carte Tradition dans votre Histoire. La reverrez-vous ?',o:['Non, mais ses points comptent','Oui, au prochain mélange','Oui, en la Rappelant'],a:0,w:'Archivée sous votre carte Puissance, elle sort du jeu pour de bon. Ses points comptent toujours.'}]},
 c6:{t:'À vous : une manche, sans guidage',h:'Du dernier tour de la manche au Solstice, puis la Gloire à la manche suivante.',bravo:'Six décisions sans erreur : vous savez finir une manche.',
  b:{solstice:['Après le dernier tour : le Solstice','solstice'],epuiser:['Ni Action ni Épuiser pendant le Solstice','solstice'],ordre:['Vous décidez de l\'ordre de vos effets Solstice','solstice'],passif:['Passif : toujours actif','familles'],gloire:['Gloire : trois cartes Région à Abandonner','gloire'],roi:['Roi des rois, dernière Renommée','roi']},
  pas:[{k:'solstice',q:'Vous êtes le dernier joueur de la manche et vous finissez votre Nettoyage. Que se passe-t-il ?',o:['Le Solstice : chacun résout ses effets Solstice','Une nouvelle manche commence','Le premier joueur rejoue aussitôt'],a:0,w:'Quand le dernier joueur a fini son tour, tout le monde résout ses effets Solstice. Puis une nouvelle manche commence.'},
   {k:'epuiser',q:'Pendant le Solstice, une de vos cartes Région porte « Épuiser : gagnez 2 Matériaux ». Pouvez-vous l\'utiliser ?',o:['Non','Oui, si elle ne porte pas de jeton','Oui, en payant une Action'],a:0,w:'Pendant le Solstice, ni Action ni capacité Épuiser.'},
   {k:'ordre',q:'Deux effets Solstice : l\'un vous fait payer 1 Population, l\'autre vous en donne 1. Vous n\'en avez aucune. Que faites-vous ?',o:['Je résous d\'abord celui qui donne, puis je paie','Je dois résoudre d\'abord le premier posé','Je ne résous aucun des deux'],a:0,w:'Quand vous avez plusieurs effets, c\'est vous qui décidez de leur ordre.'},
   {k:'passif',q:'Une de vos cartes porte un effet Passif. Agit-il pendant le Solstice ?',o:['Oui','Non','Seulement si vous l\'Épuisez'],a:0,w:'Les capacités Passif restent actives, y compris pendant le Solstice.'},
   {k:'gloire',q:'Manche suivante. Vous avez deux cartes Région en jeu et la carte Gloire en main. Pouvez-vous la jouer pour une Renommée ?',o:['Non : il faut Abandonner trois cartes Région','Oui, en Abandonnant les deux','Oui, en payant la troisième en Matériaux'],a:0,w:'La carte Gloire fait Abandonner trois cartes Région en jeu : il vous en faut trois devant vous.'},
   {k:'roi',q:'Plus tard, il ne reste que Roi des rois dans la pioche Renommée, et vous gagnez une Renommée. Que se passe-t-il ?',o:['Vous résolvez Roi des rois','Vous ne gagnez rien','Vous mélangez la pile Exil pour en piocher une'],a:0,w:'Quand Roi des rois est la seule carte restante, tout effet qui vous fait gagner une Renommée vous la fait résoudre. Une fois par joueur et par partie.'}]},
 c7:{t:'À vous : la fin de partie, sans guidage',h:'Six moments de fin de partie, dans deux parties différentes.',bravo:'Six décisions sans erreur : vous savez finir et compter une partie.',
  b:{dec:['Décompte : finir la manche, puis une manche complète','decompte'],eff:['Effondrement : arrêt immédiat, le moins d\'Instabilités gagne','effondrement'],plafond:['Une carte variable est plafonnée à 10','compter'],progres:['Le Progrès de la réserve compte, pas celui des cartes','compter'],hist:['L\'Histoire compte au score','histoire'],egal:['Effondrement à égalité : on départage aux points','effondrement']},
  pas:[{k:'dec',q:'Première partie. Un joueur Développe la dernière carte de sa zone de Développement, en plein milieu de la manche. Que se passe-t-il ?',o:['On finit la manche, Solstice compris, puis on joue une manche complète, puis on compte','On compte aussitôt','On finit la manche, puis on compte'],a:0,w:'Le Décompte se déclenche : fin de la manche en cours, Solstice compris, puis une dernière manche complète, Solstice compris. Ensuite on compte.'},
   {k:'plafond',q:'On compte. Votre carte à étoile dit « 1 point par Région » ; vous avez 12 Régions. Combien vaut-elle ?',o:['10','12','0'],a:0,w:'Une valeur variable est plafonnée à 10 points par carte.'},
   {k:'progres',q:'Vous avez 4 Progrès dans votre réserve et 2 posés sur une carte. Combien de points ?',o:['4','6','0'],a:0,w:'Chaque Progrès de votre réserve vaut 1 point ; ceux posés sur une carte ne comptent pas.'},
   {k:'hist',q:'Une Renommée de 12 points est archivée dans votre Histoire. Compte-t-elle ?',o:['Oui, 12 points','Non : elle est hors jeu','Seulement 10 points'],a:0,w:'Une carte archivée sort du jeu, mais ses points comptent. La valeur fixe n\'a pas de plafond.'},
   {k:'eff',q:'Seconde partie. Un Décompte est en cours ; une Acquisition prend la dernière Instabilité de la pile. Que se passe-t-il ?',o:['Effondrement : la partie s\'arrête tout de suite','On finit la manche, puis on compte','On finit le Décompte normalement'],a:0,w:'L\'Effondrement se déclenche à l\'instant où la pile est vide, même si un Décompte était lancé. L\'Action en cours est interrompue.'},
   {k:'egal',q:'Après cet Effondrement, vous et votre adversaire avez chacun 3 Instabilités. Qui gagne ?',o:['Celui qui a le plus de points au Décompte','Celui qui a pris la dernière Instabilité perd','Égalité, sans départage'],a:0,w:'Le plus petit total d\'Instabilités gagne ; à égalité, on départage aux points du Décompte.'}]}},
ps:{t:'À vous : un tour des Scythes, sans guidage',h:'Faites votre ordre, vos Actions, vos capacités, puis votre Nettoyage. Aucun message ne vous dit si un geste est juste avant le bilan.',neutre:'C\'est noté.',refus:'Ce geste n\'est pas retenu.',bilanT:'Tour terminé. Ce qui a glissé :',bravo:'Tour joué sans erreur. Vous savez jouer un tour d\'Imperium.',revoir:'Recommencez le tour : un tour sans erreur termine cette étape.',re:'Recommencer'},
rp:{part:'Vous avez déjà joué à ce jeu ?',rep:{t:'Oui, et j\'ai besoin de me rafraîchir la mémoire',l:'Treize situations qui couvrent le cœur du jeu et ses pièges. Chaque erreur vous montre la seule étape à revoir.',lt:'Parcours de reprise',h:'Répondez de tête, sans relire. Rien n\'est enregistré dans votre progression.',bravo:'Aucune erreur : vous pouvez jouer.',revoir:'Voici ce qui a glissé. Chaque ligne marquée ✗ ouvre l\'étape à revoir.'},
 av:{t:'Mini-quiz avant d\'y rejouer',l:'Le Nettoyage et cinq pièges, en six questions. À faire juste avant d\'ouvrir la boîte.',lt:'Six questions avant la partie',h:'Deux minutes, de tête. Rien n\'est enregistré dans votre progression.',bravo:'Aucune erreur : bonne partie.',revoir:'Chaque ligne marquée ✗ ouvre l\'étape à revoir avant de jouer.'}},
ep:{t:'Dernière épreuve : une manche, sans aide',h:'Partie à deux : vous jouez les Romains, encore Barbares, contre les Grecs. Aucun guidage ; l\'aide-mémoire est autorisé.',bravo:'Manche jouée sans erreur. Vous savez jouer : il ne manque que la boîte.',revoir:'Épreuve terminée, et le parcours aussi : vous pouvez jouer. Chaque ligne marquée ✗ ouvre l\'étape à revoir ; vous pouvez refaire l\'épreuve quand vous le voulez.',
 b:{m1:['L\'ordre selon votre main','ordres'],m2:['Une carte Empire ne se joue pas en Barbare','lire'],m3:['Payer : le Progrès remplace','ressources'],m4:['Épuiser : un jeton par carte et par tour','epuiser'],m5:['Acquérir : l\'Instabilité suit','acquerir'],m6:['Innover visible : l\'Instabilité retourne dans la pile','innover'],m7:['Nettoyage : Progrès du stock sur le Marché','nettoyage'],m8:['Deck vide : une carte Nation, un témoin, puis mélanger','melanger'],m9:['Solstice : ni Action ni Épuiser','solstice'],m10:['Décompte : la manche, puis une manche complète','decompte']},
 pas:[{k:'m1',q:'Votre main : trois Instabilités, une carte Région, une carte Gloire injouable. Quel ordre annoncez-vous si vous voulez vider votre main d\'Instabilités sans rien payer ?',o:['Pacification','Activation','Recherche'],a:0,w:'La Pacification renvoie toutes les Instabilités de votre main, sans rien payer ; elle prend tout le tour.'},
  {k:'m2',q:'Tour suivant, Activation. Vous avez en main une carte marquée Empire. Pouvez-vous la jouer ?',o:['Non : votre carte État montre Barbare','Oui, avec une Action','Oui, en payant 1 Progrès de plus'],a:0,w:'Une carte Empire ne se joue de votre main que si votre carte État montre Empire.'},
  {k:'m3',q:'Une carte dit « Payez 3 Matériaux pour Acquérir une Tradition ». Réserve : 1 Matériau, 2 Population, 1 Progrès. Pouvez-vous payer ?',o:['Oui : 1 Matériau et 1 Progrès','Oui : 1 Matériau et 2 Population','Non'],a:0,w:'1 Progrès vaut 2 Matériaux : 1 + 2 = 3. La Population ne remplace jamais des Matériaux.'},
  {k:'m4',q:'Une carte Région en jeu porte « Épuiser : gagnez 1 Matériau » et déjà un jeton Épuisé ce tour-ci. Pouvez-vous l\'Épuiser de nouveau ?',o:['Non : une fois par tour et par carte','Oui, avec un autre jeton','Oui, en dépensant une Action'],a:0,w:'Un seul jeton Épuisé par carte et par tour.'},
  {k:'m5',q:'Vous Acquérez la carte Tradition, qui porte 1 Progrès et une Instabilité dessous. Que recevez-vous ?',o:['La carte, le Progrès et l\'Instabilité','La carte et le Progrès','La carte seulement'],a:0,w:'Acquérir donne la carte, les ressources posées et l\'Instabilité glissée dessous.'},
  {k:'m6',q:'Votre adversaire, lui, Innove la carte Civilisé visible. Que devient l\'Instabilité dessous ?',o:['Elle retourne dans la pile','Il la prend avec la carte','Elle reste sur l\'emplacement'],a:0,w:'Innover une carte visible : l\'Instabilité retourne dans la pile.'},
  {k:'m7',q:'Votre Nettoyage commence. Que faites-vous d\'abord ?',o:['Je pose 1 Progrès du stock sur une carte du Marché','Je pose 1 Progrès de ma réserve sur une carte du Marché','Je récupère mes jetons'],a:0,w:'Étape 1 : 1 Progrès du stock, pas de votre réserve, sur une carte du Marché. Puis les jetons, la défausse, la pioche.'},
  {k:'m8',q:'Étape 4 : il vous faut 3 cartes, votre deck en contient 1. Votre pioche Nation n\'est pas vide. Que se passe-t-il ?',o:['Je pioche 1 carte ; la carte Nation va dans ma défausse avec un jeton témoin ; je mélange et je finis de piocher','Je mélange ma défausse telle quelle et je finis de piocher','Je pioche 1 carte et je m\'arrête'],a:0,w:'Deck vide en devant piocher : la première carte de la pioche Nation rejoint votre défausse, un jeton Épuisé en témoin, puis vous mélangez et continuez.'},
  {k:'m9',q:'Votre adversaire finit la manche. Solstice : une de vos cartes Région a une capacité Épuiser. L\'utilisez-vous ?',o:['Non : ni Action ni Épuiser pendant le Solstice','Oui, une dernière fois','Oui, si l\'adversaire est d\'accord'],a:0,w:'Pendant le Solstice, ni Action ni capacité Épuiser ; seuls les effets Solstice se résolvent.'},
  {k:'m10',q:'Pendant ce Solstice, un effet déclenche le Décompte. Combien de manches reste-t-il ?',o:['Une manche complète, Solstice compris','Aucune : on compte','Deux manches'],a:0,w:'On termine la manche en cours, ici son Solstice, puis on joue une dernière manche complète, Solstice compris. Ensuite on compte.'}]}
};
/*rap*/
/* questions du rappel « Avant de continuer » : générées par outils/site/rappels.py depuis outils/site/rappels/imperium.txt, ne pas modifier ici */
PARC.rap={
"tour-montre": {
"de": "but",
"q": "Qu'est-ce qui déclenche un Effondrement ?",
"o": [
"La pile Instabilités est vide",
"Un joueur n'a plus de cartes dans son deck",
"Un joueur a plus de cartes Instabilités que de cartes Région"
],
"a": 0,
"w": "Pile Instabilités vide : la partie s'arrête net, et le joueur qui possède le moins de cartes Instabilités gagne."
},
"jouer": {
"de": "ressources",
"q": "Vous devez Payer 2 Population. Votre réserve : 1 Population, 4 Matériaux, 1 Progrès. Pouvez-vous payer ?",
"o": [
"Oui : 1 Population et 1 Progrès",
"Oui : 1 Population et 2 Matériaux",
"Non : il manque 1 Population"
],
"a": 0,
"w": "1 Progrès vaut 1 Population. Les Matériaux ne remplacent rien : seul le Progrès remplace une autre ressource."
},
"epuiser": {
"de": "ordres",
"q": "Vous annoncez l'ordre Recherche avec deux bonnes cartes en main. Pouvez-vous les garder ?",
"o": [
"Non : toute votre main va dans votre défausse",
"Oui : vous ne défaussez que les cartes dont vous ne voulez pas",
"Oui, si vous n'Innovez pas de carte"
],
"a": 0,
"w": "Recherche : vous mettez toute votre main dans votre défausse, puis vous Innovez une carte."
},
"gagner": {
"de": "ressources",
"q": "Vous devez gagner 2 Matériaux, mais il ne reste plus de jetons Matériaux dans le stock. Que se passe-t-il ?",
"o": [
"Vous les gagnez quand même : les jetons ne sont pas limités",
"Vous ne gagnez rien",
"Vous gagnez 1 Progrès à la place"
],
"a": 0,
"w": "Les jetons ne sont pas limités : le stock ne vous prive jamais d'une ressource."
},
"nettoyage": {
"de": "jouer",
"q": "Vous jouez une carte dont le texte commence par « Passif ». Que se passe-t-il au moment où vous la posez ?",
"o": [
"Rien : elle reste en jeu, son effet servira plus tard",
"Vous résolvez son texte une fois, puis elle va dans votre défausse",
"Vous posez un jeton Épuisé dessus"
],
"a": 0,
"w": "Une carte dont le texte commence par Épuiser, Passif ou Solstice ne fait rien quand vous la posez : c'est une carte permanente."
},
"melanger": {
"de": "epuiser",
"q": "Une carte en jeu dit « Épuiser : Payez 1 Population pour gagner 2 Matériaux ». Vous n'avez ni Population ni Progrès. Pouvez-vous utiliser cette capacité ?",
"o": [
"Non : sans pouvoir payer son coût, vous ne pouvez pas l'utiliser",
"Oui : vous posez le jeton Épuisé et vous ne gagnez rien",
"Oui, en payant 2 Matériaux à la place"
],
"a": 0,
"w": "Si une capacité Épuiser a un coût que vous ne pouvez pas payer, vous ne pouvez pas l'utiliser."
},
"premier-tour": {
"de": "gagner",
"q": "Vous gagnez une carte du Marché. Où arrive-t-elle, presque toujours ?",
"o": [
"Dans votre main",
"Dans votre défausse",
"Sur le dessus de votre deck"
],
"a": 0,
"w": "Les nouvelles cartes arrivent presque toujours dans votre main : vous pouvez les jouer dès que vous avez une Action."
},
"lire": {
"de": "nettoyage",
"q": "Nettoyage. Il vous reste en main 3 cartes dont vous ne voulez pas. Combien pouvez-vous en défausser ?",
"o": [
"Autant que vous voulez",
"Une seule",
"Aucune : on ne défausse que si l'on a plus de 5 cartes"
],
"a": 0,
"w": "À l'étape 3 du Nettoyage, vous pouvez Défausser autant de cartes de votre main que vous voulez, avant de piocher jusqu'à 5."
},
"phrases": {
"de": "melanger",
"q": "Vous allez mélanger votre défausse. Votre pioche Nation est vide et un jeton Épuisé est disponible. Que pouvez-vous ajouter à votre défausse ?",
"o": [
"Une carte de votre zone de Développement, en la payant",
"Rien : la pioche Nation est vide",
"Une carte du Marché"
],
"a": 0,
"w": "Pioche Nation vide : vous pouvez Payer une carte de votre zone de Développement pour la mettre dans votre défausse, un jeton Épuisé posé sur la zone."
},
"couts": {
"de": "nettoyage",
"q": "À votre Nettoyage, sur quelle carte du Marché posez-vous le Progrès ?",
"o": [
"Sur la carte de votre choix",
"Sur la carte la plus à gauche",
"Sur la carte qui porte le moins de Progrès"
],
"a": 0,
"w": "1 Progrès du stock sur une carte du Marché de votre choix, à chaque Nettoyage."
},
"choisir": {
"de": "lire",
"q": "Vous avez une carte Région en main. Produit-elle des ressources ?",
"o": [
"Non : une carte Région ne produit que lorsqu'elle est en jeu devant vous",
"Oui, une fois par tour",
"Oui, si vous la montrez aux autres joueurs"
],
"a": 0,
"w": "Une carte Région ne produit que lorsqu'elle est en jeu devant vous : il faut d'abord la jouer."
},
"gratuite": {
"de": "phrases",
"q": "Une carte dit « Gagnez 2 Population. Défaussez 2 cartes. » Il ne vous reste qu'une autre carte en main. Que faites-vous ?",
"o": [
"Vous gagnez 2 Population et vous défaussez votre carte",
"Vous ne pouvez pas jouer la carte",
"Vous gagnez 2 Population et vous ne défaussez rien"
],
"a": 0,
"w": "Chaque phrase se résout séparément, autant que possible : vous défaussez ce que vous pouvez, ici 1 carte."
},
"resoudre-seul": {
"de": "couts",
"q": "Une carte dit « Payez 2 Matériaux. Gagnez 1 Progrès. » Vous avez 1 Matériau et aucun Progrès. Pouvez-vous jouer la carte ?",
"o": [
"Non : Payer est toujours un coût, et un coût se règle en entier",
"Oui : vous payez 1 Matériau et vous gagnez 1 Progrès",
"Oui : vous passez la première phrase et vous gagnez 1 Progrès"
],
"a": 0,
"w": "Quand une carte vous fait Payer, c'est toujours un coût, même sans le mot « pour ». Un coût obligatoire impayable : vous ne jouez pas la carte."
},
"acquerir": {
"de": "choisir",
"q": "Une carte dit « Choisissez : gagnez 2 Matériaux OU gagnez 1 Population. Piochez une carte. » Vous prenez les Matériaux. Piochez-vous une carte ?",
"o": [
"Oui : la phrase placée après la liste s'applique quel que soit votre choix",
"Non : elle va avec la seconde option",
"Seulement si vous renoncez aux Matériaux"
],
"a": 0,
"w": "Vous résolvez une seule option, mais une phrase complète placée après la liste s'applique quel que soit votre choix."
},
"innover": {
"de": "gratuite",
"q": "Vous avez encore vos 3 jetons Action, et un effet vous fait gagner une Action. Que faites-vous ?",
"o": [
"Vous prenez un jeton Action du stock : vous en avez 4",
"Rien : 3 jetons Action est le maximum",
"Vous échangez un jeton Épuisé contre un jeton Action"
],
"a": 0,
"w": "Gagner une Action : un jeton Action du stock, même si vous dépassez trois. Vous revenez à trois au Nettoyage."
},
"pioche-vide": {
"de": "choisir",
"q": "Vous jouez une carte qui dit « Chaque joueur gagne 1 Progrès ». En gagnez-vous un ?",
"o": [
"Oui : « chaque joueur » vous inclut",
"Non : seuls les autres joueurs en gagnent",
"Seulement si la carte porte l'icône d'Attaque"
],
"a": 0,
"w": "« Tous les joueurs » ou « chaque joueur » vous inclut. Seul « tous les autres joueurs » vous exclut."
},
"remplacer": {
"de": "acquerir",
"q": "Vous Acquérez une carte Région visible au Marché. Prenez-vous une Instabilité avec elle ?",
"o": [
"Non : il n'y a pas d'Instabilité sous une carte Région",
"Oui, comme pour toute carte Acquise",
"Oui, sauf si vous payez 1 Progrès"
],
"a": 0,
"w": "Au Marché, une Instabilité se glisse sous chaque carte, sauf sous une carte Région."
},
"marche-seul": {
"de": "innover",
"q": "Une de vos cartes en jeu dit « Lorsque vous Acquérez une carte, gagnez 1 Matériau ». Vous Innovez une carte. Gagnez-vous le Matériau ?",
"o": [
"Non : Innover n'est pas Acquérir",
"Oui : vous avez gagné une carte du Marché",
"Oui, si la carte Innovée était visible au Marché"
],
"a": 0,
"w": "Quand vous Innovez, les effets « lorsque vous Acquérez » ne se déclenchent pas."
},
"instabilites": {
"de": "pioche-vide",
"q": "Vous Innovez une carte Vassal à l'aveugle. Où la cherchez-vous ?",
"o": [
"Dans la pioche Principale : vous révélez ses cartes une à une jusqu'à la première carte Vassal",
"Dans la pioche Vassal",
"Nulle part : une carte Vassal ne s'Innove que visible au Marché"
],
"a": 0,
"w": "Les cartes Vassal n'ont pas de pioche à elles. Vous prenez la première révélée, puis vous mélangez les autres cartes révélées dans la pioche Principale."
},
"abandonner": {
"de": "remplacer",
"q": "Un effet vous fait Acquérir deux cartes. Après la première, une nouvelle carte arrive au Marché pour la remplacer. Pouvez-vous la prendre en second ?",
"o": [
"Oui : chaque acquisition se termine, remplacement compris, avant la suivante",
"Non : vous choisissez les deux cartes avant tout remplacement",
"Non : une carte qui vient d'arriver ne se prend qu'au tour suivant"
],
"a": 0,
"w": "Plusieurs cartes à Acquérir : terminez chaque acquisition, remplacement compris, avant la suivante. Vous pouvez prendre la carte qui vient d'arriver."
},
"reserver": {
"de": "pioche-vide",
"q": "Vous fouillez la pioche Principale pour Innover une carte Vassal, et elle n'en contient aucune. Que gagnez-vous ?",
"o": [
"2 Progrès à la place",
"Rien",
"Une carte de votre choix parmi les cartes révélées"
],
"a": 0,
"w": "Si la fouille ne trouve rien, vous gagnez 2 Progrès à la place."
},
"histoire": {
"de": "instabilites",
"q": "Une carte vous dit « Renvoyez une carte Instabilités ». Que payez-vous pour l'Instabilité renvoyée ?",
"o": [
"Rien : vous ignorez le texte de l'Instabilité",
"3 Matériaux, ou 1 Population, ou 2 cartes défaussées",
"Une Action de plus"
],
"a": 0,
"w": "Renvoyée par un effet de carte, l'Instabilité retourne dans la pile sans coût : son texte est ignoré."
},
"zone-seul": {
"de": "abandonner",
"q": "Une carte Tradition permanente est en jeu devant vous. Un effet vous permet de Rappeler une carte. Pouvez-vous reprendre cette carte Tradition en main ?",
"o": [
"Non : seules les cartes Région peuvent être Rappelées",
"Oui : toute carte en jeu peut être Rappelée",
"Oui, si elle ne porte pas de jeton Épuisé"
],
"a": 0,
"w": "Seules les cartes Région peuvent être Abandonnées ou Rappelées."
},
"solstice": {
"de": "reserver",
"q": "Vous Réservez une carte. D'où vient-elle, et où la mettez-vous ?",
"o": [
"De votre main, face visible, sous la carte en jeu qui porte le mot-clé Réserver",
"De votre défausse, face cachée, sous votre carte État",
"Du Marché, sous une de vos cartes Région"
],
"a": 0,
"w": "Réserver : une carte de votre main, glissée face visible sous la carte en jeu qui porte ce mot-clé."
},
"familles": {
"de": "histoire",
"q": "Votre adversaire a archivé plusieurs cartes dans son Histoire. Pouvez-vous les regarder ?",
"o": [
"Non : vous consultez votre Histoire, pas celle des autres",
"Oui, à tout moment",
"Oui, une fois par manche"
],
"a": 0,
"w": "Vous pouvez consulter votre Histoire, pas celle des autres."
},
"gloire": {
"de": "abandonner",
"q": "Vous Abandonnez une carte Région qui porte un jeton Épuisé. Pouvez-vous reposer ce jeton sur une autre carte ce tour-ci ?",
"o": [
"Non : il ne retourne pas sur votre carte État avant la fin du tour",
"Oui : il retourne aussitôt sur votre carte État",
"Oui, en dépensant une Action"
],
"a": 0,
"w": "Un jeton Épuisé posé sur une carte Région Abandonnée ou Rappelée ne retourne pas sur votre carte État avant la fin du tour."
},
"roi": {
"de": "solstice",
"q": "Solstice. Un de vos effets Solstice ne vous arrange pas, et son texte ne contient pas « pouvez ». Pouvez-vous le passer ?",
"o": [
"Non : il est obligatoire, à résoudre autant que possible",
"Oui : vous choisissez quels effets Solstice résoudre",
"Oui, si vous n'êtes pas le premier joueur"
],
"a": 0,
"w": "Vous résolvez tous vos effets Solstice. Ils sont obligatoires, autant que possible, sauf mention « pouvez » ; vous ne décidez que de leur ordre."
},
"manche-seule": {
"de": "familles",
"q": "Une de vos cartes en jeu porte un effet Solstice. Que devez-vous faire pour qu'il agisse ?",
"o": [
"Rien : il est automatique en fin de manche",
"Poser un jeton Épuisé sur la carte",
"Dépenser une Action pendant votre tour"
],
"a": 0,
"w": "Solstice : automatique en fin de manche. Épuiser : vous décidez, en posant un jeton. Passif : toujours actif tant que la carte est en jeu."
},
"decompte": {
"de": "gloire",
"q": "Vous venez de jouer la carte Gloire et de gagner une carte Renommée. Où sont vos trois cartes Région ?",
"o": [
"Dans votre défausse : vous les avez Abandonnées",
"Toujours en jeu devant vous",
"Dans votre main"
],
"a": 0,
"w": "Gloire vous fait Abandonner trois cartes Région en jeu : elles vont dans votre défausse, et les rejouer vous coûtera des Actions."
},
"effondrement": {
"de": "roi",
"q": "Vous êtes le premier joueur à résoudre Roi des rois : sa face A est visible. Que faites-vous de la carte ensuite ?",
"o": [
"Vous la retournez sur sa face B, ce qui déclenche la fin de partie",
"Vous la prenez dans votre main",
"Vous la laissez face A pour le joueur suivant"
],
"a": 0,
"w": "On ne prend jamais Roi des rois. Face A résolue : la carte est retournée sur sa face B, et cela déclenche la fin de partie."
},
"compter": {
"de": "roi",
"q": "Vous avez déjà résolu la face A de Roi des rois. Plus tard, un effet vous fait Piocher une Renommée, et Roi des rois, face B, est la seule carte de la pioche. La résolvez-vous ?",
"o": [
"Non : chaque joueur ne la résout qu'une seule fois par partie",
"Oui : la face B se résout à chaque fois",
"Oui, mais seulement si vous êtes en Empire"
],
"a": 0,
"w": "Une seule fois par joueur et par partie : qui a résolu la face A ne résout pas la face B."
},
"decompte-seul": {
"de": "decompte",
"q": "La pioche Principale vient de se vider. Que se passe-t-il ?",
"o": [
"Le Décompte est déclenché : on termine la manche, puis on joue une dernière manche complète",
"C'est l'Effondrement : la partie s'arrête tout de suite",
"Rien : on mélange la pile Exil pour refaire la pioche"
],
"a": 0,
"w": "Pioche Principale vide : c'est l'un des déclencheurs du Décompte. L'Effondrement, lui, vient de la pile Instabilités."
},
"epreuve": {
"de": "effondrement",
"q": "Effondrement. Deux Instabilités sont archivées dans votre Histoire. Comptent-elles dans votre total d'Instabilités ?",
"o": [
"Oui : main, zone de jeu, deck, défausse et Histoire",
"Non : l'Histoire est sortie du jeu",
"Non : seules la main et la défausse comptent"
],
"a": 0,
"w": "Chacun compte ses Instabilités dans sa main, sa zone de jeu, son deck, sa défausse et son Histoire. Le plus petit total gagne."
}
};
/*/rap*/
