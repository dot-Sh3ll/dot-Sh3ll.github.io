/* ---------- parcours (lot 3, 30/11/2026) : titres, introductions, pièges et tour montré des 30 étapes.
   Les points de règle, questions, mini-jeux et schémas viennent des chapitres d'origine (CH), choisis par STEPS dans page.html. ---------- */
const PARC={
blocs:['Le cadre','Votre premier tour','La manche','Quand un Intrus arrive','Se battre','Le complexe','Tenir jusqu\'au bout','Sortir et finir'],
pos:['Avant la partie','Phase Joueurs, votre tour','Phase Joueurs, la fin de votre tour','Toute la manche','Phase Intrus','Phase Événement','Phase Nettoyage','Fin de partie','À tout moment'],
ui:{assez:"Bilan : {n} sur {t} sans erreur. L’étape est terminée. Les lignes marquées ✗ sont à revoir ; vous pouvez recommencer quand vous le voulez.",court:"Bilan : {n} sur {t} sans erreur. Regardez les lignes marquées ✗, puis recommencez : il en faut au moins {m} sur {t} pour terminer cette étape.",br:"Bon réflexe",brs:"Bons réflexes","defiT": "Vous connaissez déjà ?", "defiP": "Essayez « {t} ». Réussi du premier coup, ce chapitre est tenu pour connu : il ne vous restera que ses bons réflexes à lire.", "defiB": "Essayer", "connuT": "Chapitre tenu pour connu. Ses bons réflexes, à lire quand même :", "pause": "Fin du chapitre « {b} ». C'est un bon endroit pour s'arrêter : reprendre demain fixe mieux que tout enchaîner.", "jouer": "Vous êtes au bout du parcours. Jouez une première partie dans les jours qui viennent : c'est elle qui fixera le reste.", "revoir": "Revoir « {t} »", "retT": "Vous revenez : trois questions avant de reprendre", "retP": "Elles portent sur des étapes que vous avez terminées. Une erreur vous propose de revoir l'étape.", "retPasser": "Passer", "entreeT": "Vous avez déjà joué à ce jeu ?", "entreeP": "Deux raccourcis, sans refaire tout le parcours.","predDe": "Le dé donne : {v}.", "predQ": "Avant de regarder : que se passe-t-il ?", "pred": {"rien": "Rien ne se passe", "pose": "Un marqueur Bruit est posé", "resout": "Un marqueur Bruit est résolu : des Intrus apparaissent dans le couloir", "entre": "Un Intrus entre dans votre salle"}, "predOk": "Bien vu.", "predKo": "Pas tout à fait.",couloir:'Couloir',marqueur:'Bruit',zone:['Zone','d\'atterrissage'],salle:'Salle découverte',planAlt:'Plan : la zone d\'atterrissage, ses trois couloirs numérotés 1, 2 et 4, et la salle découverte avec ses couloirs 3 et 2',carte:'Carte Action',fouille:'Fouille',pos:'Dans la manche',piege:'Piège',ref:'Pour référence',tourT:'Un tour complet, pas à pas',tourH:'Vous ne décidez rien : faites avancer le tour et regardez ce que chaque geste coûte.',main:'Cartes en main',carteN:'Carte Action',cjEffet:'Effet',cjFouille:'Piochez 1 carte Objet par icône Objet de la salle, gardez-en 1 et remettez les autres sous leur paquet, sans les montrer.',cjQuelc:'Carte quelconque : ici, elle sert à payer une action.',cjDef:'Défaussée',cjPayer:'Défausser pour payer',oxy:'Oxygène',prec:'Précédent',suiv:'Suivant',pas:'Pas {n} sur {t}',fini:'Tour montré en entier.'},
ex:{t:'À vous : un tour complet, sans guidage',h:'Faites vos 2 actions, puis terminez votre tour. Limites de cet exercice : le dé Bruit ne donne jamais Danger, et la Fouille ne se joue que dans la salle que vous découvrez.',
 debut:'C\'est votre tour. Vous êtes dans la zone d\'atterrissage, 5 cartes en main, oxygène à 7, recycleurs inactifs.',
 aDep:'Se déplacer',aFou:'Jouer Fouille',aFin:'Terminer mon tour',valider:'Valider les marqueurs',lancer:'Lancer le dé Bruit',re:'Recommencer',
 fOxy:'Perdre 1 oxygène',fSante:'Perdre 1 santé',fPioche:'Piocher jusqu\'à 5 cartes',fSuivant:'Rien d\'autre : au joueur suivant',
 payer:'Se déplacer coûte 1 carte. Choisissez dans votre main la carte à défausser.',payeOk:'Carte défaussée face visible : son effet n\'est pas résolu.',payeFouille:'C\'est permis, mais vous venez de défausser votre Fouille : vous ne pourrez plus la jouer.',choisir:'Choisissez maintenant un couloir adjacent sur le plan.',
 explore:'Couloir inexploré : vous piochez une carte Exploration, la salle et ses couloirs se posent, votre figurine avance. L\'effet d\'arrivée demande un jet de bruit.',
 deRes:'Le dé Bruit donne {n}. Sur le plan, cochez chaque couloir où vous posez un marqueur Bruit, puis validez. Aucun couloir ? Validez sans rien cocher.',
 bruitKo:'Pas tout à fait. Le dé donne {n} : repérez tous les couloirs de ce numéro adjacents à votre salle, y compris celui par lequel vous êtes arrivé. Chaque couloir vide de ce numéro reçoit un marqueur. Recommencez.',
 bruitOk:'Exact : chaque couloir adjacent de ce numéro, vide, reçoit un marqueur Bruit.',bruitRien:'Exact : aucun couloir de ce numéro n\'est adjacent à votre salle, il ne se passe rien.',
 fouZone:'Dans cet exercice, la Fouille ne se joue que dans la salle que vous découvrez. Déplacez-vous d\'abord.',fouPlus:'Vous n\'avez plus la carte Fouille en main.',fouOk:'Fouille jouée, coût 0 : vous piochez 1 carte Objet par icône Objet de la salle, vous en gardez 1, puis vous défaussez Fouille.',
 dejaDep:'Dans cet exercice, un seul déplacement suffit. Il vous reste une action à faire dans cette salle.',plus2:'Vous avez déjà fait vos 2 actions. Il reste à terminer votre tour.',pas2:'Vous devez faire 2 actions avant de terminer votre tour.',
 finQ:'Vos 2 actions sont faites. Que reste-t-il à faire avant de laisser la main ?',oxyOk:'Exact : le recycleur de votre section est inactif, donc 1 oxygène en moins à la fin de chaque tour. Autre chose ?',oxyDeja:'L\'oxygène ne se perd qu\'une fois par tour.',
 santeKo:'Non : on ne perd 1 santé en fin de tour que si la salle est en feu. Ce n\'est pas le cas ici.',piocheKo:'Non : on ne remonte à 5 cartes qu\'à la phase Nettoyage, à la fin de la manche.',oubliOxy:'Vous oubliez quelque chose : le recycleur de votre section est inactif.',
 bravo:'Tour joué sans erreur. C\'est exactement ce que vous ferez à la table.',revoir:'Tour terminé. Regardez les lignes marquées ✗, puis recommencez : un tour sans erreur termine cette étape.',
 b:{payer:'Payer le déplacement avec 1 carte',bruit:'Résoudre le jet de bruit du premier coup',fouille:'Jouer Fouille dans la salle découverte',oxy:'Perdre 1 oxygène en fin de tour, sans qu\'on vous le rappelle',fin:'Terminer le tour sans geste en trop'}},
ren:{"t": "À vous : une rencontre, sans guidage", "h": "Cinq moments d'une même scène. À chaque fois, dites ce qui se passe : personne ne vous souffle la règle.", "salle": "Votre salle", "alt": "Plan : votre salle et ses trois couloirs numérotés 2, 3 et 4", "leg": "1 : vous, premier dans l'ordre du tour · 2 : Bruno · A : Adulte · S : jeton Sécurisation", "non": "Non.", "suite": "Continuer", "voir": "Voir le bilan", "re": "Recommencer", "bravo": "Rencontre résolue sans erreur. Vous savez ce qui se passe quand quelque chose sort d'un couloir.", "revoir": "Scène terminée. Regardez les lignes marquées ✗, puis recommencez : une scène sans erreur termine cette étape.", "pas": [{"q": "Vous venez d'entrer dans cette salle : jet de bruit. Le dé donne {n}, et le couloir {n} porte déjà un marqueur Bruit. Que faites-vous ?", "o": ["Je pose un deuxième marqueur Bruit", "Je retire le marqueur et je pioche un jeton dans le sac Intrus", "Rien : le couloir est déjà marqué"], "a": 1, "w": "Un couloir déjà marqué : on résout le marqueur. Vous le retirez et vous piochez un jeton dans le sac, que vous résolvez dans ce couloir. Ici, le chiffre blanc au dos donne 1 : un Adulte apparaît dans le couloir {n}."}, {"q": "Un Adulte vient d'apparaître dans le couloir {n}, juste à côté de vous. Vous attaque-t-il ?", "o": ["Oui, tout de suite : c'est moi qui ai fait le bruit", "Non : il est dans un couloir, pas dans ma salle", "Oui, dès qu'il apparaît, où qu'il soit"], "a": 1, "w": "L'attaque immédiate ne concerne qu'un Intrus qui apparaît dans une salle ou qui y entre. Dans son couloir, l'Adulte attend. Arrive le tour de Bruno : il se déplace et vous rejoint."}, {"q": "Tout déplacement entraîne un jet de bruit, même vers une salle occupée. Bruno lance le dé : {n}, le couloir où attend l'Adulte. Que se passe-t-il ?", "o": ["Bruno pose un marqueur Bruit dans le couloir {n}", "L'Adulte entre dans votre salle", "Bruno pioche un nouveau jeton dans le sac Intrus"], "a": 1, "w": "Un couloir désigné qui contient au moins 1 Intrus : le plus gros entre dans la salle. L'Adulte est maintenant avec vous."}, {"q": "L'Adulte entre dans la salle, qui contient 2 jetons Sécurisation. Que se passe-t-il ?", "o": ["Il attaque Bruno, qui a provoqué son arrivée", "Il m'attaque : je suis premier dans l'ordre du tour", "On défausse 1 jeton Sécurisation : pas d'attaque"], "a": 2, "w": "Quand un Intrus entre dans une salle qui contient au moins 1 personnage et 1 jeton Sécurisation, on défausse 1 jeton au lieu de l'attaque. C'est obligatoire. Sans jeton, il aurait attaqué Bruno, qui a provoqué son arrivée."}, {"q": "Supposons que personne ne tire ni ne bouge. La phase Intrus arrive : l'Adulte est toujours là, et il reste 1 jeton Sécurisation. Que se passe-t-il ?", "o": ["On défausse le dernier jeton : pas d'attaque", "L'Adulte attaque Bruno : c'est lui qui l'a fait venir", "L'Adulte m'attaque : je suis premier dans l'ordre du tour"], "a": 2, "w": "Les jetons Sécurisation ne protègent pas des Intrus déjà présents. À la phase Intrus, chaque Intrus attaque le premier dans l'ordre du tour parmi les personnages de sa salle : vous. Vous piochez une carte Attaque d'Intrus et résolvez l'effet de l'icône Adulte."}], "b": {"marqueur": "Résoudre un marqueur Bruit déjà posé", "couloir": "Pas d'attaque tant que l'Intrus est dans un couloir", "entre": "Un couloir désigné qui contient un Intrus : il entre", "secu": "Un jeton Sécurisation remplace l'attaque d'un Intrus qui entre", "phase": "Phase Intrus : premier dans l'ordre du tour, la Sécurisation ne sert plus"}},
tx:{"t": "À vous : un combat, sans guidage", "h": "Un Adulte est dans votre salle et porte déjà 1 touche. Vous avez 2 actions et une arme chargée. Tirez, et lisez le dé vous-même.", "vous": "Vous", "alt": "Votre salle : vous et un Adulte qui porte {c} touche(s)", "de": "Dé Tir", "deLeg": "★ : coup critique · ▮ : munitions", "mun": ["Arme vide", "Jeton Munitions à moitié", "Jeton Munitions plein"], "face": {"C": "coup critique", "M": "la face munitions"}, "debut": "C'est votre tour. L'Adulte est blessé : 1 touche. Vos 2 actions sont devant vous.", "aTir": "Effectuer un tir", "touche": "Poser 1 touche sur l'Adulte", "lancer": "Lancer le dé Tir", "re": "Recommencer", "non": "Non.", "payer": "Tirer coûte 1 carte. Choisissez dans votre main la carte à défausser.", "paye": "Carte défaussée. Vous visez l'Adulte : à vous de résoudre le tir.", "deAvant": "Pas encore : la touche se pose avant le jet, quoi qu'il arrive.", "toucheOk": "1 touche posée : l'Adulte en porte {c}.", "toucheDeja": "Une seule touche par tir.", "deRes": "Le dé Tir donne : {f}. Que se passe-t-il ?", "v": {"mort": "L'Adulte meurt", "vit": "L'Adulte survit", "mun": "Il survit, et je dépense des munitions"}, "eCrit": "Coup critique : l'Adulte meurt.", "eMort": "{f} est inférieur ou égal à {c} touches : l'Adulte meurt.", "eVit": "{f} est plus grand que {c} : l'Adulte survit et garde ses touches.", "eMun": "Face munitions : pris de panique, vous dépensez des munitions (un jeton plein se retourne, un jeton à moitié se défausse). L'Adulte survit, avec ses touches.", "encore": "Il vous reste 1 action.", "finMort": "L'Adulte est mort.", "finVit": "Vos 2 actions sont faites : l'Adulte est toujours là, avec ses {c} touches.", "bravo": "Combat résolu sans erreur.", "revoir": "Regardez les lignes marquées ✗, puis recommencez : un combat sans erreur termine cette étape.", "b": {"touche": "Poser la touche avant de lancer le dé", "lire": "Lire le dé du premier coup : critique, chiffre contre touches, munitions"}},
mn:{"t": "À vous : une manche entière, sans guidage", "h": "De la fin de votre tour au compte-tours : cinq moments, dans l'ordre de la manche.", "ph": ["Joueurs", "Intrus", "Événement", "Nettoyage"], "alt": "Les quatre phases de la manche et le compte-tours", "leg": "En haut : la phase en cours. En bas : le compte-tours.", "bravo": "Manche déroulée sans erreur.", "pas": [{"q": "Vous venez de faire vos 2 actions. Bruno, lui, n'a pas encore passé. Que se passe-t-il ?", "o": ["La phase Intrus commence", "Bruno joue son tour, puis c'est de nouveau à moi", "Je pioche pour remonter à 5 cartes"], "a": 1, "w": "On enchaîne les tours, dans le sens horaire, jusqu'à ce que tout le monde ait passé. La phase Joueurs ne s'arrête pas avant."}, {"q": "Tout le monde a passé : phase Intrus. Un Adulte est avec vous dans une salle en feu. Dans quel ordre gère-t-on son attaque et la touche du feu ?", "o": ["Il attaque, puis il subit 1 touche du feu", "Il subit 1 touche du feu, puis il attaque", "Le feu le retient : il n'attaque pas"], "a": 1, "w": "Phase Intrus : d'abord chaque Intrus dans une salle en feu subit 1 touche, ensuite les Intrus attaquent les personnages de leur salle."}, {"q": "Phase Événement. Par quoi commence-t-on ?", "o": ["Un jeton du sac Intrus, puis la carte Événement", "La carte Événement, puis un jeton du sac Intrus", "La carte Événement, et rien d'autre"], "a": 1, "w": "On pioche et on résout une carte Événement (des Intrus se déplacent, puis effet principal, puis effet secondaire), puis on pioche un jeton dans le sac Intrus : la colonie se développe."}, {"q": "Le jeton pioché dans le sac est le jeton vierge. Une fois résolu, où va-t-il ?", "o": ["Sous sa pile, hors du sac, comme les autres", "Il retourne dans le sac", "Il est retiré du jeu"], "a": 1, "w": "Un jeton pioché retourne sous sa pile, hors du sac. Seul le jeton vierge revient toujours dans le sac."}, {"q": "Phase Nettoyage. Vous étiez premier joueur et il vous reste 2 cartes en main. Que faites-vous ?", "o": ["Je garde le jeton Premier joueur et je pioche 5 cartes", "Je passe le jeton Premier joueur à mon voisin de gauche et je pioche 3 cartes", "Je passe le jeton Premier joueur à mon voisin de gauche et je pioche 5 cartes"], "a": 1, "w": "Le jeton Premier joueur passe au voisin de gauche, chacun pioche pour remonter à 5 cartes en main (ici, 3), puis le compte-tours avance d'une case."}], "b": {"tours": "Les tours s'enchaînent jusqu'à ce que tout le monde ait passé", "feu": "Phase Intrus : le feu d'abord, les attaques ensuite", "evenement": "Phase Événement : la carte, puis le jeton du sac", "vierge": "Le jeton vierge retourne toujours dans le sac", "nettoyage": "Nettoyage : premier joueur, remonter à 5 cartes, compte-tours"}},
cx:{"t": "À vous : le complexe, sans guidage", "h": "Du feu, une porte, une panne : cinq situations dans la même salle.", "l": {"feu": "Feu", "panne": "Panne", "pf": "Porte fermée", "pd": "Porte détruite", "sq": "La salle quittée"}, "alt": "Votre salle, en feu, et le couloir derrière la porte", "leg": "Rond plein : vous · A : Adulte · carrés : touches", "bravo": "Cinq situations, aucune erreur : le complexe n'a plus de secret pour vous.", "pas": [{"q": "Vous finissez votre tour dans cette salle en feu. Le recycleur de votre section est actif. Que perdez-vous ?", "o": ["Rien : le recycleur est actif", "1 point de santé", "1 oxygène et 1 point de santé"], "a": 1, "w": "Un personnage qui finit son tour dans une salle en feu perd 1 point de santé. Le recycleur actif n'évite que la perte d'oxygène."}, {"q": "Un Adulte attend dans le couloir, derrière une porte fermée. Vous avez une arme chargée. Pouvez-vous tirer une rafale dans ce couloir ?", "o": ["Oui : la rafale détruit la porte", "Non : pas de rafale à travers une porte fermée", "Oui, avec 1 touche de moins"], "a": 1, "w": "Une porte fermée bloque tout ce qui est de l'autre côté, sauf les marqueurs Bruit : ni déplacement, ni rafale."}, {"q": "Une carte Événement déplace l'Adulte vers votre salle. La porte est toujours fermée. Que se passe-t-il ?", "o": ["Il reste bloqué derrière la porte", "Il détruit la porte au lieu de bouger", "Il traverse la porte et vous attaque"], "a": 1, "w": "Les Intrus qui doivent franchir une porte fermée la détruisent au lieu de bouger. Une porte détruite reste ouverte pour toujours."}, {"q": "Votre salle reçoit un marqueur Panne. Que pouvez-vous encore y faire ?", "o": ["L'action de la salle, en payant 1 carte de plus", "Plus d'action de salle, mais je peux encore y jouer Fouille", "Ni action de salle, ni Fouille"], "a": 1, "w": "Avec un marqueur Panne, l'action de la salle est indisponible, d'aucune façon. Ses icônes Objet restent valables : la Fouille marche toujours."}, {"q": "Plus tard, l'Adulte est entré, vous lui avez infligé 2 touches, puis vous avez quitté la salle : il y est seul. Une carte Événement fait sortir les Intrus des salles : il repart dans le couloir. Et ses touches ?", "o": ["Il les garde", "Il les défausse", "Il en garde 1"], "a": 1, "w": "Un Intrus blessé qui va dans un couloir défausse ses cubes de touches : tout est à refaire. Tant que vous étiez dans la salle, il n'en serait pas sorti : un Intrus dans une salle avec un personnage reste en combat."}], "b": {"feu": "Finir son tour dans une salle en feu : 1 point de santé", "rafale": "Pas de rafale à travers une porte fermée", "porte": "Les Intrus détruisent la porte au lieu de bouger", "panne": "Panne : plus d'action de salle, la Fouille reste", "cubes": "Un Intrus blessé, seul dans une salle, qui part dans un couloir défausse ses touches"}},
tn:{"t": "À vous : tenir, sans guidage", "h": "Votre main, votre oxygène, votre plateau : trois moments où l'on se trompe souvent.", "l": {"cont": "Contamination", "plateau": "Sur votre plateau :", "rien": "rien", "suff": "jeton Suffocation", "larve": "Larve"}, "bravo": "Trois moments, aucune erreur : vous tiendrez.", "pas": [{"q": "Vous avez 5 cartes en main, dont 1 carte Contamination. Combien de cartes pouvez-vous défausser pour payer des actions ?", "o": ["5", "4", "Aucune tant que la Contamination est en main"], "a": 1, "w": "Une carte Contamination a le même dos que vos cartes Action, mais elle ne peut pas payer une action : il vous en reste 4."}, {"q": "Votre cadran d'oxygène est à 0. Fin de votre tour, recycleur de votre section inactif : vous devez perdre 1 oxygène. Que se passe-t-il ?", "o": ["Mon personnage meurt aussitôt", "Je reçois un jeton Suffocation et le cadran reste à 0", "Je perds 1 point de santé à la place"], "a": 1, "w": "Si le cadran tombe en dessous de 0, vous recevez un jeton Suffocation et remettez le cadran à 0 : vous avez un tour pour trouver de l'oxygène, sinon vous mourez."}, {"q": "Un effet vous fait résoudre une procédure d'infection. Vous scannez la Contamination de votre main : « Infectée ». Vous n'avez pas de Larve. Que se passe-t-il ?", "o": ["Mon personnage meurt", "Je place une Larve sur mon plateau, puis la Contamination va dans ma défausse", "Je place une Larve sur mon plateau et la Contamination est retirée du jeu"], "a": 1, "w": "Procédure d'infection : s'il y a une carte infectée, placez une Larve sur votre plateau (sauf s'il y en a déjà une), puis mettez toutes les Contaminations de votre main dans votre défausse."}], "b": {"conta": "Une Contamination ne paie pas une action", "suff": "Oxygène sous 0 : jeton Suffocation, pas la mort immédiate", "infection": "Procédure d'infection : Larve, puis Contaminations en défausse"}},
st:{"t": "À vous : sortir, sans guidage", "h": "Le vaisseau arrive. Cinq moments entre vous et la sortie.", "l": {"v": "Vaisseau", "x": "Autodestruction", "ship": ["Pas encore là", "Vaisseau posé", "Décollé : échappés"], "boom": "Complexe détruit"}, "alt": "Le compte-tours, la zone d'atterrissage et le vaisseau", "leg": "1 : vous · 2 : Bruno · A : Adulte. Chloé, elle, est ailleurs dans le complexe.", "bravo": "Sortie sans erreur. Reste à le refaire avec de vrais Intrus.", "pas": [{"q": "Le compte-tours arrive sur la case du jeton Vaisseau. On révèle le jeton DCA du dessus : inactive. Que se passe-t-il ?", "o": ["Le vaisseau est abattu", "Le vaisseau se pose dans la zone d'atterrissage", "Le vaisseau attend la manche suivante"], "a": 1, "w": "DCA inactive : le vaisseau se pose dans la zone d'atterrissage et les jetons DCA sont retirés. Active, il aurait été abattu."}, {"q": "Vous êtes dans la zone d'atterrissage et vous embarquez : action de salle, avec un jet de bruit. Le jet fait entrer un Adulte dans la salle. Et vous ?", "o": ["J'embarque quand même", "L'action échoue : je reste dans la salle", "J'embarque après avoir subi son attaque"], "a": 1, "w": "Embarquer demande un jet de bruit : s'il y a un Intrus dans la salle après le jet, l'action échoue."}, {"q": "Manche suivante : l'Adulte n'est plus là, les jets de bruit ne font venir personne, Bruno et vous êtes à bord. Votre tour arrive, recycleur de la section inactif. Que perdez-vous ?", "o": ["1 oxygène, comme à chaque fin de tour", "Rien : à bord, mon tour est ignoré", "1 oxygène, mais pas de santé"], "a": 1, "w": "À bord, votre tour est ignoré : vous ne perdez ni oxygène ni santé, et vous piochez normalement à la phase Nettoyage."}, {"q": "Début de la phase Événement. Bruno veut décoller tout de suite ; vous voulez attendre Chloé. Qui décide ?", "o": ["Il faut l'accord de tous les passagers", "N'importe quel passager peut décider, seul", "Le premier dans l'ordre du tour"], "a": 1, "w": "Au début de la phase Événement, n'importe quel passager peut décider, seul, de faire décoller le vaisseau. Tous ceux à bord sont échappés."}, {"q": "Chloé, restée dans le complexe, s'est mise en hibernation. Mais l'autodestruction avait été lancée, et le compte-tours atteint son jeton. Que devient Chloé ?", "o": ["Elle survit : l'hibernatorium la protège", "Elle meurt : le complexe explose, hibernatorium compris", "Elle compte comme échappée"], "a": 1, "w": "Quand le compte-tours atteint le jeton Autodestruction, le complexe explose : tout le monde encore dedans meurt, hibernatorium compris. Et un personnage en hibernation n'est de toute façon pas échappé."}], "b": {"dca": "DCA inactive : le vaisseau se pose", "embarquer": "Un Intrus dans la salle après le jet de bruit : l'action échoue", "bord": "À bord : tour ignoré, ni oxygène ni santé perdus", "decoller": "Un seul passager suffit pour décoller", "hiber": "Complexe détruit : les hibernés meurent, et hiberner n'est pas s'échapper"}},
rp:{"part": "Vous avez déjà joué à ce jeu ?", "rep": {"t": "Oui, et j'ai besoin de me rafraîchir la mémoire", "l": "Quatorze situations qui couvrent le cœur du jeu et ses pièges. Chaque erreur vous montre la seule étape à revoir.", "lt": "Parcours de reprise", "h": "Répondez de tête, sans relire. Rien n'est enregistré dans votre progression.", "bravo": "Aucune erreur : vous pouvez jouer.", "revoir": "Voici ce qui a glissé. Chaque ligne marquée ✗ ouvre l'étape à revoir."}, "av": {"t": "Mini-quiz avant d'y rejouer", "l": "Le squelette du tour et quatre pièges, en cinq questions. À faire juste avant d'ouvrir la boîte.", "lt": "Cinq questions avant la partie", "h": "Deux minutes, de tête. Rien n'est enregistré dans votre progression.", "bravo": "Aucune erreur : bonne partie.", "revoir": "Chaque ligne marquée ✗ ouvre l'étape à revoir avant de jouer."}, "sq": {"q": "Vos 2 actions sont faites. Que reste-t-il à faire avant de laisser la main ?", "o": ["Piocher pour remonter à 5 cartes", "Perdre 1 oxygène si le recycleur de ma section est inactif, puis 1 point de santé si ma salle est en feu", "Rien : le tour s'arrête là"], "a": 1, "w": "Après vos 2 actions : perte d'oxygène (recycleur de votre section inactif), puis dégâts du feu (salle en feu). On ne repioche qu'à la phase Nettoyage."}},
ep:{"t": "Dernière épreuve : une manche complète, sans aide", "h": "Dix moments d'une manche, du premier déplacement au compte-tours. Aucun guidage ; l'aide-mémoire est autorisé, comme à la table.", "bravo": "Manche complète sans erreur. Vous savez jouer : il ne manque que la boîte.", "revoir": "Épreuve terminée, et le parcours aussi : vous pouvez jouer. Chaque ligne marquée ✗ ouvre l'étape à revoir ; vous pouvez refaire l'épreuve quand vous le voulez.", "pas": [{"q": "Vous payez 1 carte et vous vous déplacez vers une salle déjà découverte, où Bruno se trouve. Faites-vous un jet de bruit ?", "o": ["Non : la salle est déjà découverte", "Oui", "Non : Bruno y est déjà"], "a": 1, "w": "Tout déplacement entraîne un jet de bruit, même vers une salle occupée.", "lab": "Tout déplacement entraîne un jet de bruit", "rev": "explorer"}, {"q": "Le dé Bruit donne 3. Deux couloirs 3 sont adjacents à votre salle : l'un est vide, l'autre contient une Larve. Que se passe-t-il ?", "o": ["Un marqueur Bruit dans le couloir vide, rien d'autre", "Un marqueur Bruit dans le couloir vide, et la Larve entre dans votre salle", "La Larve entre dans votre salle, pas de marqueur"], "a": 1, "w": "Le dé désigne tous les couloirs de ce numéro adjacents à votre salle, et chacun est traité : celui qui contient un Intrus le fait entrer, celui qui est vide et sans marqueur reçoit un marqueur Bruit.", "lab": "Jet de bruit : chaque couloir du numéro est traité", "rev": "jet-de-bruit"}, {"q": "La Larve entre et attaque aussitôt. Qui, et comment ?", "o": ["Bruno, premier dans l'ordre du tour : il pioche une carte Attaque d'Intrus", "Moi : je reçois 1 carte Contamination et la Larve va sur mon plateau", "Moi : je pioche une carte Attaque d'Intrus"], "a": 1, "w": "La cible est le joueur qui a provoqué l'arrivée de l'Intrus. Une Larve n'utilise pas de carte Attaque : vous recevez 1 carte Contamination dans votre défausse et la Larve va sur votre plateau Personnage.", "lab": "Attaque de Larve : Contamination, et Larve sur le plateau", "rev": "encaisser"}, {"q": "Deuxième action : vous jouez Fouille. La salle montre 2 icônes Objet. Que faites-vous ?", "o": ["Je pioche 1 carte Objet", "Je pioche 2 cartes Objet, j'en garde 1, l'autre retourne sous son paquet", "Je pioche 2 cartes Objet et je garde les deux"], "a": 1, "w": "Fouille : piochez 1 carte Objet par icône Objet de la salle, gardez-en 1 et remettez les autres sous leur paquet, sans les montrer.", "lab": "Fouille : 1 carte par icône Objet, on en garde 1", "rev": "payer-jouer"}, {"q": "Vos 2 actions sont faites. Votre oxygène est à 3, le recycleur de votre section est inactif, la salle n'est pas en feu. Que perdez-vous ?", "o": ["Rien", "1 oxygène", "1 oxygène et 1 point de santé"], "a": 1, "w": "Après vos 2 actions : perte d'oxygène si le recycleur de votre section est inactif, puis dégâts du feu si la salle est en feu. Ici, 1 oxygène seulement.", "lab": "Fin de tour : 1 oxygène si le recycleur est inactif", "rev": "fin-de-tour"}, {"q": "À votre tour suivant, vous passez. Vous avez en main 2 cartes Action et 1 carte Contamination. Que pouvez-vous en faire ?", "o": ["Rien : je les garde toutes", "Défausser celles que je veux, Contamination comprise", "Défausser les cartes Action, mais pas la Contamination"], "a": 1, "w": "Passer est une action. En passant, vous pouvez défausser autant de cartes Action et Contamination de votre main que vous voulez ; ensuite, votre tour est ignoré jusqu'à la fin de la manche.", "lab": "Passer : on peut défausser, Contaminations comprises", "rev": "fin-de-tour"}, {"q": "Phase Intrus. Dans une salle en feu voisine, un Adulte seul porte déjà 1 touche. Que lui arrive-t-il ?", "o": ["Rien : le feu ne blesse que les personnages", "Il subit 1 touche et n'attaque personne", "Il meurt"], "a": 1, "w": "Phase Intrus : chaque Intrus dans une salle en feu subit 1 touche. Ensuite, les Intrus attaquent les personnages de leur salle : ici, il n'y en a pas.", "lab": "Phase Intrus : le feu touche aussi les Intrus", "rev": "feu-panne"}, {"q": "Phase Événement : après la carte, on pioche un jeton Adulte dans le sac Intrus. Une fois résolu, où va-t-il ?", "o": ["Il retourne dans le sac", "Sous sa pile, hors du sac", "Sur le plateau, dans un couloir"], "a": 1, "w": "Le jeton Adulte pioché retourne sous sa pile de jetons Adulte, hors du sac : il pourra y être remis plus tard. Seul le jeton vierge revient toujours dans le sac.", "lab": "Un jeton pioché retourne sous sa pile", "rev": "evenement"}, {"q": "Phase Nettoyage : votre main est vide, votre pioche aussi. Que faites-vous ?", "o": ["Je ne pioche pas cette manche", "Je mélange ma défausse, Contaminations comprises, et je pioche 5 cartes", "Je retire les Contaminations de ma défausse, je la mélange et je pioche 5 cartes"], "a": 1, "w": "Pioche vide : mélangez votre défausse pour en refaire une. Les cartes Contamination y sont allées comme les autres et ont le même dos : elles reviennent avec.", "lab": "Pioche vide : on mélange sa défausse", "rev": "reactions"}, {"q": "Bien plus tard, la manche 14 se termine. Votre personnage est vivant, dans le complexe : ni parti, ni en hibernation. Et maintenant ?", "o": ["Je révèle mon objectif", "Mon personnage est mort", "Je gagne si la mission de l'escouade est accomplie"], "a": 1, "w": "La partie s'arrête à la fin de la manche 14 : ceux qui ne sont ni partis ni en hibernation sont morts.", "lab": "Fin de la manche 14 : ni parti ni en hibernation, mort", "rev": "compte-tours"}]},
tour:[
 ['Le début de votre tour','Vous êtes dans la zone d\'atterrissage. Vous devez faire 2 actions.',5,7],
 ['Action 1 : Se déplacer','Coût : 1 carte. Vous défaussez une carte de votre main, face visible : son effet n\'est pas résolu. Vous choisissez un couloir adjacent, encore inexploré.',4,7],
 ['L\'exploration','Vous piochez une carte Exploration et vous l\'orientez comme le plateau. Vous placez la salle indiquée et ses couloirs, puis vous déplacez votre figurine dans la nouvelle salle.',4,7],
 ['L\'effet d\'arrivée : un jet de bruit','Vous lancez le dé Bruit : 3. Un seul couloir 3 est adjacent à votre salle et il est vide : vous y posez un marqueur Bruit.',4,7],
 ['Action 2 : jouer une carte Action','Coût : 0. Vous révélez Fouille, vous résolvez son effet, puis vous la défaussez : piochez 1 carte Objet par icône Objet de la salle, gardez-en 1, remettez les autres sous leur paquet.',3,7],
 ['La fin de votre tour','Le recycleur d\'air de votre section est inactif : vous perdez 1 oxygène. Votre salle n\'est pas en feu : pas de dégâts.',3,6],
 ['Et ensuite ?','Le joueur suivant joue son tour. Quand le vôtre revient, vous refaites 2 actions avec vos 3 cartes, ou vous passez. Quand tout le monde a passé : phase Intrus, phase Événement, puis Nettoyage, où chacun remonte à 5 cartes.',3,6]],
e:{
'cadre':{t:'Le but du jeu',l:'Vous êtes un Marine envoyé dans un complexe extraterrestre infesté. L\'escouade a une mission commune, mais chacun poursuit aussi ses propres objectifs : il peut y avoir plusieurs gagnants, ou aucun.'},
'devant-vous':{t:'Ce que vous avez devant vous',l:'Trois choses suffisent pour suivre votre premier tour : vos 5 cartes Action en main, votre cadran d\'oxygène réglé sur 7, votre piste de santé. Au départ, les trois recycleurs d\'air du complexe sont inactifs.'},
'tour-montre':{t:'Un tour complet, montré',l:'Avant le détail des actions, voici un tour entier, le plus simple possible. Chaque geste reviendra dans les étapes suivantes.'},
'deux-actions':{t:'Deux actions par tour',l:'À votre tour, vous faites 2 actions. Chacune a un coût, de 0 à 2 cartes Action.'},
'explorer':{t:'Se déplacer et explorer',l:'Se déplacer coûte 1 carte et vous emmène dans la salle au bout d\'un couloir adjacent. Si personne n\'y est encore allé, vous la découvrez.',
 p:[['On croit souvent que le jet de bruit ne suit qu\'une exploration.','Tout déplacement entraîne un jet de bruit, même vers une salle déjà découverte, même si un autre personnage s\'y trouve.']]},
'jet-de-bruit':{t:'Le jet de bruit',l:'Chaque déplacement fait du bruit. Le dé désigne des couloirs adjacents à votre salle, ou annonce un Danger. Trois cas se suivent, du plus calme au plus grave.'},
'fin-de-tour':{t:'La fin de votre tour, et Passer',l:'Après vos 2 actions, deux vérifications que rien sur la table ne vous rappelle. Et quand vous ne pouvez ou ne voulez plus agir, vous passez.',
 p:[['Rien ne signale la fin de tour, et on l\'oublie.','Quand vous terminez votre tour, même en passant : recycleur de votre section inactif, donc 1 oxygène en moins.'],
    ['On pense aux Intrus qui brûlent, pas à soi.','Quand vous terminez votre tour dans une salle en feu : 1 point de santé en moins.'],
    ['On croit passer tout seul quand la main est vide.','Passer est une action à part entière. Si vous ne pouvez faire aucune autre action, vous devez passer.']]},
'phases':{t:'Les quatre phases d\'une manche',l:'Une manche enchaîne toujours les mêmes phases : les joueurs, les Intrus, un événement, le nettoyage.'},
'evenement':{t:'La phase Événement et le sac Intrus',l:'À chaque manche, une carte Événement bouscule le complexe, puis un jeton tiré du sac fait grandir la colonie.',
 p:[['Par réflexe, on remet dans le sac le jeton qu\'on vient de tirer.','Le jeton Intrus pioché retourne sous sa pile, hors du sac. Seul le jeton vierge revient toujours dans le sac.']]},
'compte-tours':{t:'Le compte-tours',l:'Le compte-tours avance d\'une case à chaque Nettoyage. Trois cases comptent : celle du jeton Vaisseau, celle du jeton Autodestruction, et la dernière.'},
'intrus-arrive':{t:'Un Intrus apparaît',l:'Tôt ou tard, un jet de bruit fait venir quelque chose. Voici ce qui se passe quand un Intrus arrive dans votre salle.',
 p:[['On attend la phase Intrus pour résoudre son attaque.','Un Intrus qui apparaît dans une salle ou y entre attaque aussitôt un personnage présent, sans attendre la phase Intrus.']]},
'encaisser':{t:'Encaisser : blessure grave, armure, Larve',l:'Une attaque d\'Intrus fait perdre de la santé, inflige une blessure grave, ou pire. La Larve, elle, suit sa propre règle.',
 p:[['On pioche une carte Attaque pour une Larve, comme pour les autres Intrus.','Une Larve qui vous attaque : pas de carte Attaque. Vous recevez 1 carte Contamination dans votre défausse et la Larve va sur votre plateau Personnage : vous êtes infecté.']]},
'en-combat':{t:'Vous êtes en combat',l:'Dès qu\'un Intrus est dans votre salle, vous êtes engagé dans un combat : certaines actions vous sont interdites, et partir a un prix.',
 p:[['On quitte la salle comme si de rien n\'était.','Quand vous vous déplacez, chaque Intrus de votre salle et du couloir emprunté résout d\'abord une attaque contre vous, du plus gros au plus petit, 3 au plus.']]},
'securiser':{t:'Sécuriser une salle',l:'Un jeton Sécurisation arrête la prochaine attaque d\'un Intrus qui arrive. Il ne fait rien d\'autre.',
 p:[['On se croit protégé d\'un Intrus déjà présent dans la salle.','Le jeton Sécurisation ne joue que contre un Intrus qui entre dans la salle ou qui y est placé, pas contre un Intrus déjà présent. Il est alors défaussé au lieu de l\'attaque, que vous le vouliez ou non.']]},
'phase-intrus':{t:'La phase Intrus',l:'Quand tous les joueurs ont passé, les Intrus attaquent.'},
'le-tir':{t:'Le tir',l:'Tirer vise un Intrus de votre salle. Chaque tir lui ajoute une touche, et plus il en porte, plus il a de chances de mourir.',
 p:[['Comme dans la plupart des jeux, on dépense une munition à chaque tir.','Le tir au coup par coup ne dépense aucune munition, sauf sur la face munitions du dé. Ce résultat s\'applique en plus de l\'effet de votre arme, sauf si elle dit « au lieu de ».']]},
'melee':{t:'La mêlée',l:'Sans arme à distance chargée, il reste la mêlée. Elle coûte cher avant même de lancer le dé.',
 p:[['On lance le dé tout de suite.','Mêlée : d\'abord, recevez 1 carte Contamination. Ensuite seulement vous choisissez votre cible.'],
    ['On subit forcément la riposte d\'un Intrus qui survit à la mêlée.','Vous pouvez parer la riposte d\'un Intrus qui survit à la mêlée en plaçant un marqueur Panne sur l\'une de vos armes. Pensez-y avant de piocher la carte Attaque.']]},
'la-rafale':{t:'La rafale',l:'La rafale vise un couloir adjacent, pas votre salle. Elle dépense des munitions et peut toucher plusieurs Intrus à la fois.'},
'la-reine':{t:'La Reine',l:'La Reine ne porte pas de cubes : ses touches avancent sur une piste, et elle a ses propres cartes Santé.',
 p:[['On tire sur la Reine comme sur un Adulte, en comptant des cubes sur elle.','Contre la Reine, la touche fait d\'abord avancer son cube d\'un cran sur la piste, puis vous lancez le dé : il se compare à la position du cube.']]},
'lieux':{t:'Sections, salles et couloirs',l:'Le complexe se construit pendant la partie. Voici comment lire ce que vous avez sous les yeux.'},
'utiliser-salle':{t:'Utiliser une salle',l:'Chaque salle a un effet, imprimé sur sa tuile. Inutile de les retenir : ils sont tous dans l\'onglet Salles.'},
'feu-panne':{t:'Feu et panne',l:'Deux marqueurs changent ce qu\'une salle permet et ce qu\'elle vous coûte.'},
'contaminations':{t:'Contamination et scanner',l:'Les cartes Contamination encombrent votre deck et cachent peut-être une infection. Seul le scanner le dit.',
 p:[['Elle a le même dos qu\'une carte Action, alors on la défausse pour payer.','Une carte Contamination ne paie jamais une action, même si elle a le même dos qu\'une carte Action.']]},
'equipement':{t:'Objets : mains et sac à dos',l:'Ce que vous portez tient dans deux mains et un sac à dos.'},
'objectif':{t:'Choisir son objectif',l:'Vous avez reçu deux objectifs. Une fois par partie, vous en gardez un seul.',
 p:[['On garde ses deux objectifs le plus longtemps possible, pour voir venir.','Choisir son objectif tôt rapporte : le premier joueur à choisir pioche 3 cartes Action, les suivants 2, les derniers 1. Et le choix ne se fait jamais au milieu d\'une action.']]},
'reactions':{t:'Réactions, pioche vide, robot',l:'Trois règles qui reviennent dans presque toutes les parties, sans appartenir à un moment précis du tour.'},
'vaisseau':{t:'Le vaisseau et la DCA',l:'Première façon de sortir vivant : le vaisseau, s\'il arrive à se poser.',
 p:[['On embarque sans risque.','Embarquer demande un jet de bruit. S\'il y a un Intrus dans la salle après le jet, l\'action échoue.']]},
'navette':{t:'La navette et l\'hibernation',l:'Deux autres façons de finir la partie en lieu sûr, chacune avec sa limite.',
 p:[['On entre dans la navette ou dans une nacelle sans risque.','Entrer dans la navette ou en hibernation demande un jet de bruit. S\'il y a un Intrus dans la salle après le jet, l\'action échoue.']]},
'autodestruction':{t:'L\'autodestruction',l:'Un joueur peut condamner le complexe. Le compte-tours dira quand.',
 p:[['On se croit à l\'abri en hibernation.','Si le complexe est détruit, les hibernés meurent. Et une autodestruction enclenchée explose même si la partie se termine avant, juste avant la séquence de fin.']]},
'fin-de-partie':{t:'La fin de partie : infection et éclosion',l:'Être sorti ne suffit pas : il reste à survivre à ce que vous portez en vous.'},
'payer-jouer':{t:'Payer une action, jouer une carte',l:'Une même carte Action a deux usages : la jouer pour son effet, ou la défausser pour payer autre chose. La Fouille est celle que vous jouerez le plus souvent en début de partie.'},
'intrus-bougent':{t:'Comment les Intrus se déplacent',l:'Les Intrus bougent en groupe, vers le personnage le plus proche. Trois règles suffisent pour prévoir où ils iront.'},
'intrus-evenement':{t:'Événements et priorités de cible',l:'Les cartes Événement déplacent les Intrus d\'un coup. Quand deux personnages sont à égale distance, un ordre de priorité tranche.'},
'grenade':{t:'La grenade, et les blessures dans les couloirs',l:'La grenade frappe un couloir comme une rafale, sans en être une. Et dans un couloir, les blessures ne se conservent pas.',
 p:[['On laisse leurs cubes aux Intrus qui partent dans un couloir.','Un Intrus blessé qui va dans un couloir défausse ses cubes de touches. Les Intrus des couloirs ne gardent pas leurs blessures.']]},
'portes':{t:'Portes et couloirs renforcés',l:'Deux façons de fermer le passage : une porte arrête presque tout, un couloir renforcé ne fait plus de bruit.'},
'infection-eclosion':{t:'Infection et éclosion',l:'Deux procédures décident de votre sort quand une infection se révèle. Vous les retrouverez à la fin de la partie.'},
'ceinture-tactique':{t:'La ceinture tactique et l\'oxygène',l:'Quatre emplacements à gauche de votre plateau, pour les jetons qui vous sauvent : munitions, oxygène, medpack, grenade.'},
'objectif-revele':{t:'Révéler son objectif',l:'Si vous êtes encore en vie après l\'infection et l\'éclosion, il reste une seule question : avez-vous fait ce que vous deviez faire ?',
 p:[['On range « parti » et « en hibernation » dans la même case.','Un personnage échappé compte comme échappé même s\'il meurt à l\'éclosion ; un personnage en hibernation n\'est pas échappé.']]},
'premier-tour':{t:'Votre premier tour, seul',l:'Personne ne vous dit quoi faire : explorez une salle, fouillez-la, puis terminez votre tour. À la table, vous n\'aurez pas plus d\'aide.'},
'rencontre':{t:"Une rencontre, seul",l:"Un marqueur Bruit, un Adulte, deux jetons Sécurisation et Bruno : à vous de dire ce qui se passe, coup après coup."},
'combat-seul':{t:"Un combat, seul",l:"Un Adulte dans votre salle, une arme chargée, 2 actions. Personne ne lit le dé à votre place."},
'manche-seule':{t:"Une manche, seul",l:"De la fin de votre tour au compte-tours : à vous de dire ce qui se passe à chaque phase."},
'complexe-seul':{t:"Le complexe, seul",l:"Une salle en feu, une porte fermée, une panne : le complexe ne vous aide pas."},
'tenir-seul':{t:"Tenir, seul",l:"Contamination, oxygène, infection : les règles qui décident si vous serez encore là à la fin."},
'sortir-seul':{t:"Sortir, seul",l:"Le vaisseau arrive. Reste à monter dedans, et à savoir qui décide du départ."},
'epreuve':{t:"La dernière épreuve",l:"Une manche entière, sans guidage. Le résultat s'affiche règle par règle, avec les étapes à revoir."}
}};
PARC.q={droite:{q:`Une attaque vous fait perdre 1 point de santé. Dans quel sens déplacez-vous votre cube sur la piste de santé ?`,o:[`Vers la gauche`,`Vers la droite`,`Il ne bouge pas : vous piochez une blessure grave`],a:1,w:`Perdre de la santé déplace le cube vers la droite ; en regagner le déplace vers la gauche.`},
avance:{q:`À quel moment de la manche le compte-tours avance-t-il ?`,o:[`Au début de la phase Joueurs`,`À la phase Nettoyage, d'une case`,`Après chaque carte Événement`],a:1,w:`Le compte-tours avance d'une case à chaque Nettoyage : c'est la dernière étape de la manche.`},
couloir:{q:`Un Adulte porte 1 touche dans votre salle. Il part dans un couloir. Que devient sa touche ?`,o:[`Il la garde jusqu'à son retour dans une salle`,`Elle est défaussée : dans un couloir, un Intrus ne garde pas ses blessures`,`Elle est doublée : il meurt à la prochaine touche`],a:1,w:`Les Intrus des couloirs ne gardent pas leurs blessures : un Intrus blessé qui va dans un couloir défausse ses cubes de touches.`},
effet:{q:`Vous êtes dans une salle déjà découverte, sans Intrus. Que faut-il pour profiter de son effet ?`,o:[`Rien : l'effet s'applique dès que vous entrez`,`Faire l'action de salle : c'est elle qui résout l'effet`,`Attendre la phase Événement`],a:1,w:`Utiliser une salle est une action : c'est l'action de salle qui résout son effet.`},
deux:{q:`Vous avez fait une première action et aucune autre ne vous tente. Pouvez-vous finir votre tour avec une seule action ?`,o:[`Oui, la seconde action est facultative`,`Non : vous devez faire 2 actions ; la seconde peut être Passer`,`Oui, en défaussant 1 carte`],a:1,w:`Vous devez faire 2 actions. Si vous n'en voulez ou n'en pouvez aucune autre, vous faites l'action Passer.`}};
/*rap*/
/* questions du rappel « Avant de continuer » : générées par outils/site/rappels.py depuis outils/site/rappels/nemesis.txt, ne pas modifier ici */
PARC.rap={
"deux-actions": {
"de": "cadre",
"q": "Combien d'objectifs cachés recevez-vous au départ, et combien devez-vous en accomplir pour gagner ?",
"o": [
"Vous en recevez 2 et vous en gardez 1, que vous devez accomplir",
"Vous en recevez 2 et vous devez accomplir les deux",
"Vous en recevez 1, plus la mission de l'escouade à accomplir aussi"
],
"a": 0,
"w": "Un objectif personnel et un objectif de mission. Une fois par partie, vous en choisissez un : c'est lui qu'il faut accomplir."
},
"payer-jouer": {
"de": "devant-vous",
"q": "Un effet vous fait regagner 2 points de santé. Vous préférez n'en regagner qu'1. Est-ce permis ?",
"o": [
"Oui : vous pouvez toujours regagner moins que permis",
"Non : vous regagnez les 2",
"Seulement si votre cube est dans la section En forme"
],
"a": 0,
"w": "Regagner de la santé déplace le cube vers la gauche, et vous pouvez choisir de regagner moins que permis."
},
"explorer": {
"de": "devant-vous",
"q": "Votre cube de santé atteint la case marquée d'un crâne. Que se passe-t-il ?",
"o": [
"Votre personnage meurt : sa figurine et ses objets sont retirés, vous ne pouvez plus gagner",
"Vous recevez une blessure grave et le cube recule d'une case",
"Vous passez vos tours jusqu'à ce qu'un autre personnage vous soigne"
],
"a": 0,
"w": "La case du crâne, c'est la mort du personnage, et avec elle toute chance de victoire."
},
"jet-de-bruit": {
"de": "deux-actions",
"q": "Pouvez-vous faire deux fois la même action pendant votre tour, par exemple deux déplacements ?",
"o": [
"Oui : rien ne l'interdit",
"Non : vos 2 actions doivent être différentes",
"Oui, mais la seconde coûte 1 carte de plus"
],
"a": 0,
"w": "Vous devez faire 2 actions, et vous pouvez faire deux fois la même."
},
"fin-de-tour": {
"de": "payer-jouer",
"q": "Vous défaussez une carte Fouille pour payer un déplacement. Son effet se résout-il ?",
"o": [
"Non : une carte défaussée pour payer n'a aucun effet",
"Oui, après le déplacement",
"Oui, si la salle d'arrivée a des icônes Objet"
],
"a": 0,
"w": "Pour payer, défaussez les cartes face visible : leurs effets ne sont pas résolus. Puis résolvez l'action."
},
"premier-tour": {
"de": "explorer",
"q": "Vous faites un déplacement prudent vers une salle déjà découverte. En arrivant, que faites-vous avant le jet de bruit ?",
"o": [
"Vous posez un jeton Sécurisation dans la salle d'arrivée",
"Rien : le déplacement prudent vous dispense du jet de bruit",
"Vous piochez une carte Exploration"
],
"a": 0,
"w": "En déplacement prudent, un jeton Sécurisation va dans la salle d'arrivée ; le jet de bruit a lieu quand même."
},
"phases": {
"de": "jet-de-bruit",
"q": "Le dé Bruit donne Danger. Que se passe-t-il ?",
"o": [
"Vous piochez un jeton dans le sac Intrus et le résolvez dans la colonne « salle » : le plus souvent, un Intrus apparaît dans votre salle",
"Vous posez un marqueur Bruit dans chaque couloir adjacent",
"Rien : Danger ne désigne aucun couloir"
],
"a": 0,
"w": "Danger : quelque chose tombe du plafond. On ignore le chiffre au dos du jeton, puis on le remet sous sa pile."
},
"evenement": {
"de": "fin-de-tour",
"q": "Vous avez passé. Pendant le tour d'un autre joueur, pouvez-vous encore jouer une réaction ?",
"o": [
"Oui : votre tour est ignoré, mais les réactions restent possibles",
"Non : une fois que vous avez passé, vous ne jouez plus rien de la manche",
"Seulement si vous avez gardé une carte en main en passant"
],
"a": 0,
"w": "Après Passer, votre tour est ignoré jusqu'à la fin de la manche, mais vous pouvez encore jouer des réactions."
},
"compte-tours": {
"de": "jet-de-bruit",
"q": "Vous faites 2 au dé Bruit, et aucun couloir adjacent à votre salle ne porte le numéro 2. Que se passe-t-il ?",
"o": [
"Rien",
"Vous posez un marqueur Bruit dans le couloir le plus proche",
"Vous relancez le dé"
],
"a": 0,
"w": "Aucun couloir de ce numéro : il ne se passe rien."
},
"manche-seule": {
"de": "phases",
"q": "Une règle doit départager deux joueurs, et le premier joueur n'est pas l'un des deux. Qui a la priorité ?",
"o": [
"Celui des deux qui est le plus proche du premier joueur, dans le sens horaire",
"Celui qui a le plus petit numéro d'aide de jeu",
"Celui qui a le moins de santé"
],
"a": 0,
"w": "La priorité va au détenteur du jeton Premier joueur, ou à défaut au plus proche de lui dans le sens horaire."
},
"intrus-arrive": {
"de": "phases",
"q": "Phase Intrus. Le nid est en feu et contient encore des œufs. Que se passe-t-il ?",
"o": [
"Le nid perd 1 œuf",
"Rien : le feu ne touche que les Intrus",
"Tous les œufs du nid sont détruits"
],
"a": 0,
"w": "En phase Intrus, chaque Intrus d'une salle en feu subit 1 touche, et le nid en feu perd 1 œuf."
},
"encaisser": {
"de": "compte-tours",
"q": "Le jeton Autodestruction a été posé sur la piste. Au Nettoyage, le compte-tours avance sur sa case. Que se passe-t-il ?",
"o": [
"Le complexe explose",
"Le vaisseau tente d'atterrir",
"Rien : seule la dernière case met fin à la partie"
],
"a": 0,
"w": "Case du jeton Vaisseau : le vaisseau tente d'atterrir. Case du jeton Autodestruction : le complexe explose. Dernière case : fin de partie."
},
"en-combat": {
"de": "evenement",
"q": "Vous devez ajouter 2 jetons Reine au sac, mais il n'en reste qu'un sur la pile. Que faites-vous ?",
"o": [
"Vous ajoutez celui qui reste",
"Vous n'ajoutez rien",
"Vous ajoutez un Guerrier pour compléter"
],
"a": 0,
"w": "Si une pile est vide, ajoutez ce qui reste : le matériel est limité."
},
"securiser": {
"de": "intrus-arrive",
"q": "Un Intrus entre dans une salle où se trouvent Alice et Bruno. C'est le jet de bruit de Bruno qui l'a fait venir. Qui attaque-t-il ?",
"o": [
"Bruno, qui a provoqué son arrivée",
"Alice, si elle est première dans l'ordre du tour",
"Celui qui a le moins de santé"
],
"a": 0,
"w": "L'attaque vise le joueur qui a provoqué l'arrivée de l'Intrus ; sinon, le premier dans l'ordre du tour parmi ceux de la salle."
},
"phase-intrus": {
"de": "encaisser",
"q": "Votre cube de santé est déjà dans la section État critique. Vous trouvez une armure. Pouvez-vous l'équiper ?",
"o": [
"Non : vous devez la défausser",
"Oui, elle vous protège du prochain point perdu",
"Oui, mais elle va dans votre sac à dos"
],
"a": 0,
"w": "Cube déjà en État critique : impossible d'équiper une nouvelle armure. Elle ne va jamais dans le sac à dos."
},
"intrus-bougent": {
"de": "en-combat",
"q": "Un Adulte est dans votre salle, et Bruno aussi. Pouvez-vous échanger des objets avec Bruno ?",
"o": [
"Non : Échanger est une action hors combat",
"Oui, pour 1 carte",
"Oui, si Bruno est d'accord"
],
"a": 0,
"w": "Les actions marquées hors combat sont impossibles dans une salle avec au moins 1 Intrus. Échanger en fait partie."
},
"intrus-evenement": {
"de": "securiser",
"q": "Un Adulte est déjà dans votre salle. Pouvez-vous y placer un jeton Sécurisation ?",
"o": [
"Non : impossible si un Intrus s'y trouve",
"Oui, il arrêtera sa prochaine attaque",
"Oui, jusqu'à 3 jetons"
],
"a": 0,
"w": "On ne sécurise pas une salle occupée par un Intrus. Et un jeton ne protège jamais des Intrus déjà présents."
},
"rencontre": {
"de": "phase-intrus",
"q": "Phase Intrus. Deux salles du complexe contiennent des Intrus et des personnages. Par laquelle commence-t-on ?",
"o": [
"Par la salle en haut à gauche, puis rangée par rangée",
"Par la salle du premier joueur",
"Par la salle qui contient le plus d'Intrus"
],
"a": 0,
"w": "On commence par la salle en haut à gauche, rangée par rangée ; dans chaque salle, les plus gros attaquent d'abord."
},
"le-tir": {
"de": "intrus-bougent",
"q": "Un couloir contient un Guerrier et deux Adultes. Ils doivent entrer dans votre salle. Qui entre ?",
"o": [
"Seul le Guerrier, le plus gros",
"Les trois",
"Un Adulte, le plus petit passant en premier"
],
"a": 0,
"w": "Quand plusieurs Intrus doivent entrer d'un couloir dans une salle occupée, seul le plus gros y entre, et il attaque aussitôt."
},
"melee": {
"de": "intrus-evenement",
"q": "Une carte Événement porte l'icône « salle ». Que font les Intrus seuls dans une salle, sans personnage ?",
"o": [
"Ils sortent vers un couloir",
"Ils restent sur place",
"Ils se déplacent de deux cases vers le personnage le plus proche"
],
"a": 0,
"w": "L'icône « salle » fait sortir tous les Intrus des salles vers un couloir, sauf ceux qui sont en combat avec un personnage."
},
"la-rafale": {
"de": "intrus-bougent",
"q": "Les Intrus cherchent le chemin le plus court vers vous. Une porte fermée se trouve sur ce chemin. En tiennent-ils compte pour le calculer ?",
"o": [
"Non : ils ignorent les portes pour calculer le chemin",
"Oui : ils prennent un autre chemin",
"Oui : ils restent sur place"
],
"a": 0,
"w": "Le chemin se calcule en ignorant les portes. Une porte fermée qu'ils doivent franchir, ils la détruisent au lieu de bouger."
},
"grenade": {
"de": "le-tir",
"q": "Vous tirez sur une Larve dans votre salle et le dé Tir donne 5. Que devient-elle ?",
"o": [
"Elle meurt : 1 touche tue une Larve, quel que soit le dé",
"Elle survit : il lui faudrait 5 cubes",
"Elle survit, et vous dépensez des munitions"
],
"a": 0,
"w": "Les Larves meurent à la première touche, quel que soit le dé."
},
"la-reine": {
"de": "melee",
"q": "En mêlée, l'Adulte survit à votre attaque. Pouvez-vous éviter sa riposte ?",
"o": [
"Oui : en mettant un marqueur Panne sur l'une de vos armes pour la parer",
"Non : il riposte toujours",
"Oui : en défaussant 1 carte Action"
],
"a": 0,
"w": "S'il survit, il riposte par une attaque d'Intrus, sauf si vous parez avec une arme qui reçoit un marqueur Panne."
},
"combat-seul": {
"de": "la-rafale",
"q": "Rafale : vous obtenez 1 touche. Le couloir ne contient qu'un Guerrier. Que se passe-t-il ?",
"o": [
"La touche est perdue : un Guerrier doit en recevoir exactement 2",
"Le Guerrier garde 1 cube jusqu'à la prochaine rafale",
"Le Guerrier recule dans la salle voisine"
],
"a": 0,
"w": "Exactement 2 touches par Guerrier. Les touches qu'on ne peut pas répartir sont perdues, et les Intrus des couloirs ne gardent pas leurs blessures."
},
"lieux": {
"de": "grenade",
"q": "Votre arme a un effet qui s'applique quand vous tirez une rafale. S'applique-t-il quand vous lancez une grenade ?",
"o": [
"Non : une grenade n'est pas une rafale",
"Oui, la grenade passe par l'arme",
"Oui, si l'arme est chargée"
],
"a": 0,
"w": "Grenade : dé Rafale + 2 touches dans un couloir adjacent. Ce n'est pas une rafale : les effets d'arme ne s'appliquent pas."
},
"portes": {
"de": "la-reine",
"q": "La Reine est activée, mais aucun personnage n'est dans sa salle. Que fait-elle ?",
"o": [
"Elle se déplace une fois vers le personnage le plus proche",
"Rien : elle n'attaque qu'un personnage de sa salle",
"Elle pond 2 Larves dans le sac"
],
"a": 0,
"w": "Activée, elle attaque un personnage de sa salle si possible ; sinon, elle se déplace une fois vers le plus proche."
},
"utiliser-salle": {
"de": "la-reine",
"q": "La Reine est dans un couloir. Combien d'autres Intrus ce couloir peut-il encore accueillir ?",
"o": [
"2",
"5",
"Aucun"
],
"a": 0,
"w": "Dans un couloir, la Reine compte pour 4 Intrus : avec elle, il ne peut y avoir que 2 autres Intrus."
},
"feu-panne": {
"de": "lieux",
"q": "Un couloir est à la frontière des sections A et B. À quelle section appartient-il ?",
"o": [
"Aux deux",
"À celle de son plus petit numéro de référence",
"À aucune"
],
"a": 0,
"w": "Un couloir à la frontière de 2 sections est dans les deux."
},
"complexe-seul": {
"de": "portes",
"q": "Vous renforcez un couloir. Les Intrus peuvent-ils encore y passer ?",
"o": [
"Oui : il ne fait plus de bruit, mais il reste ouvert",
"Non : il est fermé pour de bon",
"Seulement la Reine"
],
"a": 0,
"w": "Un couloir renforcé vaut 0 : aucun jet de bruit n'y place plus de marqueur, mais les Intrus peuvent toujours y passer."
},
"contaminations": {
"de": "utiliser-salle",
"q": "Une salle propose deux effets séparés par OU. Que résolvez-vous avec une action de salle ?",
"o": [
"Un seul des deux, au choix",
"Les deux, dans l'ordre",
"Le premier, puis le second pour 1 carte de plus"
],
"a": 0,
"w": "Quand une salle propose deux effets séparés par OU, vous en choisissez un."
},
"infection-eclosion": {
"de": "feu-panne",
"q": "Un événement propage le feu d'une salle voisine vers la vôtre. Une porte fermée sépare les deux salles. Votre salle prend-elle feu ?",
"o": [
"Non : une porte fermée arrête le feu",
"Oui : le feu passe sous les portes",
"Oui, si votre salle est en panne"
],
"a": 0,
"w": "Certains événements propagent le feu aux salles adjacentes ; une porte fermée l'arrête."
},
"equipement": {
"de": "feu-panne",
"q": "Votre fusil porte un marqueur Panne. Pouvez-vous encore utiliser les jetons tactiques posés dessus ?",
"o": [
"Oui : seule l'arme ne peut plus servir",
"Non : ils sont bloqués tant que la panne reste",
"Non : ils sont défaussés"
],
"a": 0,
"w": "En panne, un objet lourd ne peut plus servir du tout, mais ses jetons tactiques restent utilisables."
},
"ceinture-tactique": {
"de": "contaminations",
"q": "Un effet vous donne une carte Contamination. Où la mettez-vous ?",
"o": [
"Dans votre défausse",
"Dans votre main",
"Sur le dessus de votre pioche"
],
"a": 0,
"w": "Une carte Contamination reçue va dans votre défausse. Elle reviendra en main avec vos cartes Action."
},
"objectif": {
"de": "infection-eclosion",
"q": "En cours de partie, une éclosion tue votre personnage. Que pose-t-on dans votre salle ?",
"o": [
"1 Adulte, qui attaque s'il y a un autre personnage",
"1 Larve",
"Rien"
],
"a": 0,
"w": "Éclosion en cours de partie : votre personnage est tué et 1 Adulte apparaît dans votre salle ; s'il y a un autre personnage, il l'attaque."
},
"reactions": {
"de": "equipement",
"q": "Vos deux mains tiennent déjà un objet lourd chacune. Vous trouvez une arme. Comment la prendre ?",
"o": [
"En défaussant l'un des objets que vous portez",
"En la mettant dans votre sac à dos",
"Impossible tant qu'une main n'est pas libre"
],
"a": 0,
"w": "Un objet lourd par main. Mains pleines : défaussez un objet porté pour prendre le nouveau. Le sac à dos ne prend que les objets communs."
},
"tenir-seul": {
"de": "ceinture-tactique",
"q": "Avec l'action Utiliser un équipement tactique, pouvez-vous passer un jeton Munitions d'une arme à une autre ?",
"o": [
"Non : on réorganise ses jetons, sauf d'une arme vers une autre arme",
"Oui, librement",
"Oui, si les deux armes sont dans vos mains"
],
"a": 0,
"w": "Vous pouvez réorganiser vos jetons entre emplacements, sauf d'une arme vers une autre arme."
},
"vaisseau": {
"de": "objectif",
"q": "Vous choisissez votre objectif. Que faites-vous de l'autre carte ?",
"o": [
"Vous la retirez, sans la montrer",
"Vous la révélez aux autres joueurs",
"Vous la gardez en réserve jusqu'à la fin"
],
"a": 0,
"w": "Gardez 1 carte Objectif, retirez l'autre sans la montrer. Ce n'est pas une action."
},
"navette": {
"de": "reactions",
"q": "La carte « À couvert » demande de défausser 1 carte de plus. Vous n'avez pas d'autre carte en main. Pouvez-vous la jouer ?",
"o": [
"Non : on ne choisit un effet que si on peut le résoudre entièrement",
"Oui, sans défausser",
"Oui, en perdant 1 point de santé"
],
"a": 0,
"w": "Vous ne pouvez choisir un effet que si vous pouvez le résoudre entièrement."
},
"autodestruction": {
"de": "reactions",
"q": "À quel moment la carte Robot est-elle révélée ?",
"o": [
"Quand une salle est reliée à l'hibernatorium pour la première fois",
"Dès la mise en place",
"Quand un personnage entre dans la salle de contrôle du recycleur A"
],
"a": 0,
"w": "Une fois la carte révélée, le robot peut être activé. Une seule des 6 cartes Robot sert par partie."
},
"fin-de-partie": {
"de": "vaisseau",
"q": "Au Contrôle du recycleur B, vous regardez les jetons DCA. Pouvez-vous les montrer aux autres ?",
"o": [
"Non : vous pouvez dire ce que vous avez vu, ou mentir, mais pas les montrer",
"Oui, si tous les joueurs sont d'accord",
"Non, et vous n'avez pas le droit d'en parler"
],
"a": 0,
"w": "Vous les consultez en secret et pouvez les réordonner. Ce que vous en dites, vrai ou faux, n'engage que vous."
},
"objectif-revele": {
"de": "navette",
"q": "Deux personnages veulent partir avec la navette d'évacuation. Combien peuvent y entrer ?",
"o": [
"Un seul",
"Deux",
"Tous ceux qui réussissent leur jet de bruit"
],
"a": 0,
"w": "La navette n'a qu'une seule place."
},
"sortir-seul": {
"de": "autodestruction",
"q": "Vous lancez l'autodestruction pendant la manche 6. Sur quelle case posez-vous le jeton ?",
"o": [
"Sur la case de la manche 11 : 5 manches plus loin, 4 cases entre les deux",
"Sur la dernière case du compte-tours",
"Sur la case suivante"
],
"a": 0,
"w": "Le jeton se pose à 5 manches de la manche en cours, ou après la dernière case s'il en reste moins. Seul le Réacteur peut l'arrêter."
},
"epreuve": {
"de": "fin-de-partie",
"q": "Fin de partie, sans Larve sur votre plateau. Avant la procédure d'infection, que prenez-vous en main ?",
"o": [
"Votre pioche et votre défausse",
"4 cartes de votre pioche",
"Rien : vous scannez seulement votre main"
],
"a": 0,
"w": "Sans Larve : prenez en main votre pioche et votre défausse, puis résolvez une procédure d'infection ; si une Larve apparaît, suit une éclosion."
}
};
/*/rap*/
