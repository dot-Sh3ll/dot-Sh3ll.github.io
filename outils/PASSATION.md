# Passation : prochain chat sur le site Less Rules, More Play (mise à jour le 01/01/2027)

**État au 01/01/2027, 19 h : Speakeasy est terminé (Paul : « on a fini avec speakeasy »), tout est en ligne, rien en cours ni non poussé.** Tutoriel (8 chapitres, épreuve, reprise, mini-quiz, rappels, hors parcours), « Expliquer le jeu » (12 minutes) et application solo « Jouer contre Jo » (`speakeasy/#solo`), FR et EN. Détail et sources : fin de `CLAUDE.md`.
Publication BGG rédigée pour Paul (tutoriel et solo en bêta, lien `https://lessrulesmoreplay.com/en/?jeu=sp`), c'est lui qui la poste.

## Chantier suivant : les numéros de schémas dans six tutoriels (demande de Paul, 31/12/2026, à faire « une fois Speakeasy fini », donc maintenant)

**État au 01/01/2027 : Brass Birmingham (validé) et Spirit Island (à relire) sont faits et en ligne.** Détail à la fin de `CLAUDE.md`. Ensuite Nemesis, Mage Knight, Imperium, Puerto Rico : soumettre d'abord à Paul la liste des étapes et des points de règle de chaque jeu.

- **But** : dans Mage Knight, Imperium, Puerto Rico, Nemesis, Spirit Island et Brass Birmingham, numéroter les schémas de chaque étape et les citer dans les points de règle, « (voir schéma n) », EN « (see diagram n) ».
- **Modèle** : `outils/speakeasy/page.html`. Après l'affichage de l'étape, chaque figure reçoit son numéro (`U.sch`, `<p class="sn">`), et `vs()` change la mention en lien qui descend au dessin, dans les points de règle `r` et l'introduction `l`. Les numéros repartent à 1 à chaque étape.
- **Où sont les schémas** : Mage Knight, Imperium et Puerto Rico par `outils/site/schemas.py` ; Nemesis par `outils/nemesis/figures.py` ; Spirit Island et Brass Birmingham par `fig` / `fig2` des étapes (`FIGS` de `page.html`, moteur le plus proche de Speakeasy : commencer par eux).
- **Attention** : ne pas réordonner les points de règle ni déplacer les marqueurs `<!--f:-->` d'Imperium (`STEPS` en dépend) ; ne citer un schéma que si le point parle vraiment de ce qu'il montre ; ne pas numéroter les dessins d'exercices ; vérifier que les mentions ne polluent pas la recherche ni l'aide-mémoire ; FR et EN ensemble.
- **Méthode proposée** : faire la liste des étapes qui ont un schéma et des points qui le citeraient, un jeu à la fois, en commençant par Brass Birmingham, et montrer le premier jeu à Paul avant les cinq autres.

## Speakeasy : ce qui reste ouvert (ne bloque rien)

1. **Le solo porte encore l'étiquette Bêta** (`BETA={"speakeasy/#solo":1}` d'`index.html`) : Paul n'a pas dit l'avoir relu ni joué. La retirer quand il le valide, puis lui soumettre un texte « Quoi de neuf » (aucune entrée n'annonce le solo).
2. **Quatre interprétations du solo sans réponse** : Bateau trop vide complété par la réserve, tonneau volé posé sur la Distillerie seulement si elle est active, plusieurs Bâtiments attaqués défendus du plus cher au moins cher, bouteilles à 15 $ (existent-elles ?).
3. **Paiements à deux joueurs** absents de l'étape `deux-joueurs` (Downtown 30, 20, 10 $, Midtown 20, 10, 0 $, Uptown 40, 30, 20 $, lus sur la photo du plateau) : proposé, sans réponse.
4. Anglais du solo : ma traduction, livret solo anglais non vu. Plus tard : Succès Solo et rangs, page Ludum (`JEUX` de `commun/soutien.js`), fiche A5 à rediscuter.

**Jeux à venir** : Paul attend Too Many Bones et Andromeda's Edge, ne pas les lui réclamer. À réception d'un livret, le lire en entier et donner d'abord un avis.

**Abandonnés par Paul le 26/12/2026, 14 h 06 (« on oublie »), ne plus les proposer ni les demander** : les schémas des formes de plateau de Mage Knight (pyramide, ouvert, ouvert limité) et les photos qui allaient avec, The Elder Scrolls (tutoriel, « Expliquer le jeu » et fiche), le remerciement du lecteur en bas du guide Ark Nova. Les passages plus bas qui les disent en attente sont périmés.

## Fait du 22 au 26/12/2026 (tout est en ligne)

- **Accueil, slogan en pile de livres** (22/12, direction A choisie par Paul) : trois livres couchés sur une planche, l'accroche à côté (dessous sur téléphone). Styles `.haut`, `.tl.t1` à `.t3`, `.bois` d'`index.html`. `ajusterSlogan()` et Rubik ne servent plus à l'accueil. Maquette : https://claude.ai/artifact/S4rXCzKDotz6CGoghVDFCr (directions B et C non retenues).
- **Liseré de gauche des livres du slogan** (demande de Paul, capture sur téléphone) : il suivait l'arrondi du livre et se courbait aux deux bouts, il est maintenant droit (dégradés de fond au lieu d'une ombre intérieure). Interprétation de ma part de « change le liseré », dite à Paul, sans autre retour.
- **« À venir »** : Andromeda's Edge et Speakeasy ajoutés après Too Many Bones (26/12). Aucune entrée « Quoi de neuf » ajoutée pour ces trois changements.

## Fait du 18 au 21/12/2026 (tout est en ligne)

- **Accueil, « À venir »** : une seule ligne, « Prochains jeux : Too Many Bones et Andromeda's Edge. » (Speakeasy retiré le 31/12/2026, en bêta) (Andromeda's Edge et Speakeasy ajoutés à la demande de Paul, 26/12/2026, rien lu ni construit, livrets et matériel à lui demander) (schémas interactifs retirés, demande de Paul).
- **Ark Nova, quiz final, question 5** (retour d'un lecteur) : réponses en lettres (« Trois d'Attrait. », « Three Appeal. »…). Réponse au lecteur rédigée pour Paul.
- **Twilight Struggle, étape `premier-evenement`, côté US** (retour d'un lecteur, vérifié sur twilightstrategy.com) : Plan Marshall, puis Peur rouge/Purge « si le reste de votre main a assez de points d'Opérations », puis Transfuges « à défaut d'une carte plus offensive ». Réponse au lecteur rédigée pour Paul.
  **Non vérifié** : le nom français « Transfuges » (livret de cartes FR absent de la session). **Question sans réponse** : créditer twilightstrategy.com en bas du guide (il n'a pas de mention de sources) ?
- **Champ « Rechercher une règle… » d'« Apprendre » un peu plus visible**, six tutoriels (`commun/composants.css`, `#lrmp-rech`) : loupe de la couleur du jeu, filet plus net, ombre légère, halo au focus. Mage Knight non capturé au test (champ invisible au chargement dans mon script), mêmes styles.
- **Mage Knight, schémas de mise en place des scénarios de Volkare** (détail à la fin de `CLAUDE.md`) : Le Retour (Épique) et La Quête en solo et à deux, dans « Apprendre » (étape `volkare`) et dans le compagnon (sous « Mise en place » de chaque scénario de Volkare). Exception voulue par Paul à « schémas de mise en place abandonnés » (09/12).
- **Mage Knight, étape `volkare` : trois points de règle ajoutés** (FR, EN, `contenu/<langue>/chapitres.js`) : lecture de la carte scénario (flèches de couleur, rouge = attaque, Sort = en double), Cristaux sur les emplacements de l'Offre des Unités, Blessure = repos + dé. De ma rédaction, d'après la page 15 du livret de La Légion Oubliée et le compagnon, **non relus par Paul**.
- **« Quoi de neuf »** : entrée du 21/12/2026 en tête (texte validé par Paul), « Mage Knight : les plateaux des scénarios de Volkare dessinés… », lien `?jeu=mk`.

- **Ark Nova, retour d'un lecteur (21/12/2026, 16 h 44, plan validé par Paul dans le Claude Doc « Ark Nova · retour d'un lecteur sur le guide stratégique », https://claude.ai/artifact/S82FzN12idHK13frjRLKdJ)** : conseil inversé, FR et EN. Étape `premier-projet` : les récompenses de la partie violette (enclos de taille 2, Saisir une carte, 5 crédits, reçues tout de suite puis à chaque pause) d'abord, le bénévole seulement sous conditions (encadré « Et le bénévole ? », 2 points de Conservation = amélioration ou bénévole, confirmé par Paul, livret p. 15 et 18). Étape `cartes` : piocher dans le paquet est souvent le meilleur choix, Saisir pour une carte précise. Quiz final, question 3 réécrite. Mondes marins (universités) : rien d'écrit, faute de source. Remercier ce lecteur en bas du guide : abandonné (Paul, 26/12/2026). Réponse au lecteur rédigée dans le Doc, Paul la poste.

## À faire ou à confirmer avec Paul

1. **ABANDONNÉ (Paul, 26/12/2026). Mage Knight, formes de plateau des autres scénarios (accepté le 21/12)** : schémas « Plateau en pyramide » (27 scénarios), « Plateau ouvert » (8), « ouvert limité à 3 colonnes » et « à 4 colonnes » (Les Ombres de Tezla). **Rien n'est dessiné : j'attends ses photos** du livret de base (mise en place côté A et côté B) et du livret de Tezla. Ensuite : reprendre le générateur `mk-volkare` de `outils/mage-knight/page.html`, schéma sous « Mise en place » de chaque scénario du compagnon et dans l'étape « Préparer une partie » d'« Apprendre ».
2. **Le Retour de Volkare, Éclair** affiche le schéma de l'Épique (page 13 non vue). Laissé tel quel, ne plus demander la photo (Paul, 26/12/2026).
3. **Étape `volkare`** : dix points de règle, la couper en deux (« Affronter Volkare » / « Le tour de Volkare ») ? « Le dé Mana de son jeton » à confirmer (section « Général Volkare » du livret non lue).
4. **Sorts interactifs (109 à 112)** : leurs noms français ne sont dans aucune source. Noms anglais donnés de mémoire à Paul, non vérifiés. S'il donne les noms imprimés, les ajouter à `VK_DECK` du compagnon (FR, EN).
5. **Non, refusés par Paul le 21/12** : schémas de mise en place pour Pax Pamir (pioche de Wakhan) et Twilight Struggle (placement de départ). Ne plus les proposer.



**18/12/2026, 23 h 42 (Paul)**, gardé pour mémoire : « À venir » de l'accueil ne garde qu'une ligne, « Prochain jeu : Too Many Bones. » (EN « Next game: Too Many Bones. »), la ligne des schémas interactifs est retirée. Too Many Bones : rien de lu, rien de construit, livret et matériel à demander à Paul. Il n'a pas répondu sur The Elder Scrolls.

## ABANDONNÉ le 26/12/2026 : The Elder Scrolls : La Trahison de la Deuxième Ère (avis du 18/12/2026, gardé pour mémoire)

- **Reçu** : le livre de règles VF (Lucky Duck Games, version 1.0, 98 pages, cinq PDF `TES_R01_Rulebook_FR_web_1` à `_5`, non versés au dépôt : à lui redemander en pièce jointe). Lu en entier.
- **Avis donné : non pour un tutoriel.** Trois raisons : (1) la boîte contient un **livret Tutoriel** pas à pas (pages 7, 10, 92), dont les exemples « Théo et Loreleï » du livre de règles sont des extraits, plus la rencontre d'introduction « Évasion de prison » (pages 92 à 94) ;
  (2) le cœur du jeu est imprimé sur du matériel que le livret ne montre presque pas ; (3) ni Paul ni moi n'y avons joué.
- **Conseillé à la place : un « Expliquer le jeu » et une fiche A5** (comme Primal). « Expliquer le jeu » : faisable d'après le livret seul (campagne en trois sessions, journée en cinq phases, tapis et cycle des dés, round de bataille, tour d'ennemi, trois types de bataille, round de fatigue).
  Fiche A5 : recto la journée, verso le round de bataille (pages 13, 34 à 45, 57 à 64, 86), **à condition d'avoir vu les deux faces de la fiche de référence de la boîte** pour ne pas la refaire.
- **Ce qui manque dans le livret** : le livret Tutoriel (la pièce qui décide) ; 21 des 24 fiches de ligne de compétences (en entier : Une main et un bouclier p. 21 ; en partie : Acrobaties p. 22, Combat p. 18) ; les faces des dés (Combat, Combat ennemis, instabilité, état) ;
  12 des 15 fiches de classe (vus : Archer recto verso p. 25, Sorcier et Acrobate côté Novice p. 26 et 27) ; 8 des 10 peuples (vus : Elfe noire p. 24, Argonienne p. 27) ; la fiche de référence (états complets p. 67, compétences d'ennemis tronquées p. 4 et 67, compétences autochtones) ;
  les coûts en XP du tapis d'aventurier (p. 31, illisibles sur l'image p. 18) ; les cinq livrets de quêtes (vus : Lilmoth p. 40, trois débuts de quête p. 47, Prison de Rose Noire p. 81 ; météo du Marais Noir : Soleil 3, Pluie 2, rien pour les Inondations).
- **Termes** : tout est en VF officielle. Flottements du livret à faire trancher par Paul : « Piste de Récupération » (titre p. 23) contre « piste de Repos », « Larcin » / « Larçin » (p. 4, 55), paisible / pacifique, conflictuelle / belliqueuse.
  Coquilles à ne pas recopier : titre de la page 47 (« carte Quête secondaire » pour une étape de quête de guilde), prénoms de l'exemple p. 89, « Spriggran » p. 79, « orc » p. 84.
- **Demandé à Paul** : le livret Tutoriel (la page 10 dit que les documents français se téléchargent sur le site de Lucky Duck), la fiche de référence recto verso, une photo nette d'un tapis d'aventurier et de la fiche Combat, la FAQ ou les errata (la page 10 les place au-dessus du livret).
- **Trouvé en ligne, non ouvert** : Dized héberge les règles avec un bouton « Lancer le tutoriel » (`rules.dized.com/fr/game/uA1IUAmrROyhokhzHGBvTg/…`). Page Ludum pour `JEUX` : `the-elder-scrolls-la-trahison-de-la-deuxieme-ere-14072` (259,90 €).
- **Question posée, sans réponse** : veut-il le plan de l'« Expliquer le jeu » et de la fiche dans un Claude Doc, ou envoie-t-il d'abord le Tutoriel ? **Ne rien construire sans son accord** ; pas de tutoriel à reproposer sans avoir lu le livret Tutoriel.
  S'il dit oui : identité à lui proposer (dossier, code, couleur, police), plan dans un Claude Doc, recette de Primal (fin de `CLAUDE.md`), `outils/EXPLIQUER.md`, fiche d'abord dans un Design, étiquette « Bêta » tant qu'il n'a pas relu.

## Grille suivie pour cet avis (à reprendre pour un prochain livret)

Lire le livret en entier avant de répondre, et juger sur ces points (leçons de Spirit Island, de Greenwood et de Primal) :
- **Tout ce qu'un tutoriel doit montrer est-il dans le livret ?** Texte des cartes, valeurs des tuiles, plateaux, aides de jeu. Le blocage de Spirit Island venait des textes de cartes absents du livret (il a fallu des captures du jeu numérique et des photos du plateau). Lister précisément ce qui manque, page à l'appui.
- **Les termes français** : livret VF ou seulement anglais ? Sans source française, les noms sont des traductions maison à confirmer (Spirit Island), ou l'on garde les mots des cartes en anglais (Primal).
- **Ce que le matériel affiche** ne se demande jamais par cœur et se rappelle à l'écran : il faut donc savoir ce qui est imprimé (photos, ou illustrations du livret).
- **Le livret suffit-il déjà ?** Un livret qui est lui-même un tutoriel pas à pas (Prologue de Primal) ne justifie pas un tutoriel : proposer alors « Expliquer le jeu » et une fiche A5. Kingdom Come : avis « pas de tutoriel ».
- **Règles qui ne s'écrivent pas de mémoire** : rien n'entre dans une appli sans source dans les documents de Paul. Dire ce qu'il faudrait lui demander (photos, FAQ, page Ludum) et ce qui resterait « à confirmer ».
Donner l'avis d'abord (oui, oui sous conditions, non), puis la liste de ce qui manque. Ne rien construire sans son accord, plan dans un Claude Doc comme pour Brass et Spirit Island.

Dernier chantier (17/12/2026, en ligne) : **Aeon's End, « Nouveau marché », après les retours d'un débutant** : piles au coût libre tirées par l'outil, « Classique » et « Optimisé » cochés par défaut, phrases d'aide (première partie, lecture des coûts, orientations propres à l'outil, bouton Changer). Détail à la fin de `CLAUDE.md`. Réponse au joueur rédigée pour Paul (il la poste lui-même). Non fait, à n'écrire que d'après la page du livret : les marchés conseillés du livret de base (« Deck Destruction », « Free charges »).
Le 17/12 aussi : réponse rédigée pour Paul à un commentaire sur l'outil Wakhan de Pax Pamir.

Avant (16/12/2026), terminé, validé par Paul et en ligne : **Primal: The Awakening**, un « Expliquer le jeu » seul (`primal/`, FR et EN, 11 écrans, 16 « Pour plus tard », durée « environ 8 minutes »)
et une fiche A5 recto verso (`fiches/primal-aide-de-jeu.pdf`, `fiches/primal-game-aid.pdf`), livre « Outils » et fiche sur l'accueil, entrée « Quoi de neuf » en ligne (texte validé, lien `?jeu=pta`). Tout est à la fin de `CLAUDE.md`.
- Formulaire « Votre avis » vérifié le 16/12/2026 : le champ « Appli » du formulaire Google est un texte libre, rien à ajouter pour un nouveau jeu.
- Publication BGG de Primal rédigée pour Paul le 16/12/2026 (en anglais, lien `/en/?jeu=pta`, finit par la phrase du pouce levé). C'est lui qui publie.
- Design de la fiche : « Primal: The Awakening · aide de jeu A5 recto verso » (https://claude.ai/artifact/Xtjrw7zCATGLsoJ54mhE5C). Sources `outils/primal-fiches/` (`fr/`, `en/`, `pdf.py`, `fiche-aide-de-jeu.json`).

**Nouvelles règles de Paul (16/12/2026), à appliquer partout** :
- tout ce qui est poussé sans sa relecture porte « Bêta » sur l'accueil **à la place** de « Nouveau » / « Mis à jour » (`BETA={code:1}` du script d'`index.html`, `decorate()`), retiré dès qu'il a validé ;
- dans « Expliquer le jeu », plus de « Je vous l'avais promis » : écrire « C'est maintenant que je vous explique … ». La formule reste dans des écrans en ligne de Brass Birmingham, Imperium et Spirit Island (non touchés, proposé à Paul sans réponse).

Avant (15/12/2026) : **deux fiches A5 recto verso pour les extensions de Mage Knight**,
La Légion Oubliée et Les Ombres de Tezla, en français et en anglais, validées par Paul dans le Design, posées sur l'accueil et dans l'encart « À imprimer » de Mage Knight,
annoncées dans « Quoi de neuf » (texte validé, lien `?jeu=mk`). Tout est décrit à la fin de `CLAUDE.md` (section « Mage Knight : fiches A5 des deux extensions »).

À retenir de ce chantier :
- Design : « Mage Knight · fiches A5 des deux extensions » (https://claude.ai/artifact/XSSkHRT2PubxxpcEfvhFBp). Sources `outils/mage-knight-fiches/extensions/` (`fr/`, `en/`, `pdf.py`, `fiche-legion.json`, `fiche-tezla.json`).
  Après une retouche du Design : recopier les pages dans `fr/` (`Main.dc.html` du Design = `Legion-recto.dc.html`), reporter en anglais, `pdf.py`, `seo.py`, `verifier.py`, pousser.
- L'anglais des fiches est ma traduction (termes de l'appli anglaise), Paul ne l'a pas relu.
- **Après une nouvelle fiche, ne pas lancer `fiches.py` sans argument** : il déplace le bloc des fiches dans Imperium, Puerto Rico et Mage Knight. Relancer le `build.sh` du jeu concerné, puis `seo.py`.
- `seo.py` ne préfixe plus par `../` un lien qui commence par `?` : un lien `?jeu=<code>` de « Quoi de neuf » filtre l'accueil anglais sur `/en/`.

Avant (14/12/2026) : l'outil « Jouer avec Wakhan » de Pax Pamir, terminé, en ligne et annoncé (publication BGG rédigée pour Paul, il la poste lui-même).

À lire avec `CLAUDE.md` (il suffit pour travailler). Préférences de Paul : celles de sa mémoire
(vouvoiement partout, pousser sur `main` sans demander, avis franc, phrases avec du liant, pas de point-virgule, points d'exclamation bienvenus).

**Idées non faites, à ne proposer que si Paul demande** : relecture du pas-à-pas de Wakhan en jouant une vraie partie, image de partage de Pax Pamir (elle dit seulement « Guide stratégique »),
fiche A5 du tour de Wakhan, suivi des roupies ou de la cour de Wakhan dans l'outil. Pour les fiches des extensions de Mage Knight : reprendre les vignettes des sites de l'aide de jeu,
ajouter les nouveaux Héros (Wolfhawk, Krang, Braevalar) et la variante solo « Contrôle sur les Offres », alléger le recto de la Légion qui redit les pages 5 et 6 de l'aide de jeu.

## Chantier : l'automa du Wakhan (Pax Pamir, seconde édition)

**Ce qui existe** : `pax-pamir/` est un **guide stratégique** (code `pp`, violet aubergine `#8e4fa8`, Cinzel, gabarit de Twilight Struggle : `outils/pax-pamir/page.html`, `contenu/<langue>.js` = `GUIDE`, sauvegarde `pp-guide`).
Il n'y a aucun outil de jeu pour Pax Pamir. L'automa serait un **livre « Outils »** du même jeu sur l'accueil, comme le compagnon de Mage Knight (`mage-knight/#compagnon`) ou le solo d'Imperium (`imperium/#solo`).

### État au 14/12/2026, 13 h : l'outil est construit et en ligne

- **En ligne** : onglet « Jouer avec Wakhan » de `pax-pamir/` (adresse `pax-pamir/#wakhan`), FR et EN, livre Outils sur l'accueil. Tout est décrit à la fin de `CLAUDE.md`
  (section « Pax Pamir : outil « Jouer avec Wakhan » ») : sources, cartes, moteur, sauvegarde `pp-wakhan`, tests.
- **Décisions de Paul** : pas-à-pas guidé, adresse `pax-pamir/#wakhan`, encart de don discret en fin de partie. Rien après la page 18 du livret.
- **Quatre points confirmés par Paul le 14/12/2026 (« c'est bon pour tes questions »)** : coalitions des trois pastilles,
  flèche rouge entre deux joueurs, colonne 0 du marché à gauche, « marché » et « Combattre » plutôt que « rivière » et « Bataille ».
  Le nom des six régions est réglé (photo du plateau, 14/12/2026) : l'outil les affiche à côté des symboles, avec l'orthographe du plateau (Kaboul, Penjab, Herat), gardée.
- **« Quoi de neuf »** : entrée du 14/12/2026 en ligne (texte validé par Paul).
- **Idées non faites, à ne proposer que s'il demande** : une fiche A5 du tour de Wakhan, le suivi des roupies ou de la cour de Wakhan dans l'outil.

### Questions posées à Paul avant d'écrire (fait le 14/12/2026, gardé pour mémoire)

1. **Les règles du Wakhan.** Lui demander le livret (PDF ou photos) de la partie solo / Wakhan et **le texte ou des photos de toutes les cartes Wakhan** (flèches de priorité, actions, pragmatisme…).
   Ne rien écrire de mémoire : ce qui n'est pas dans ses documents n'entre pas dans l'outil. Préciser l'édition et la langue de sa boîte (termes français à reprendre tels quels).
2. **Ce que l'outil fait vraiment.** Trois niveaux possibles, à lui faire choisir (avis franc demandé) :
   a) un **pas-à-pas guidé** : l'outil tire la carte Wakhan et dit, dans l'ordre, quoi regarder sur la table et quelle action le Wakhan fait, la personne répond par oui / non (le plus fiable : on ne modélise pas le plateau) ;
   b) un **suivi partiel** (pioche Wakhan, ordre des priorités, rappel des règles de fin de tour) sans décision automatique ;
   c) une **simulation complète** de la table (rivière, régions, coalitions) : très lourd, risque d'erreur élevé, déconseillé.
   Mon avis à lui donner : a), sur le modèle du compagnon Fantôme de Mage Knight.
3. **L'adresse** (une URL ne doit jamais casser ensuite) : proposer un onglet de l'appli existante (`pax-pamir/#wakhan`, comme `mage-knight/#compagnon`), donc un onglet « Wakhan » à côté du guide.
   Variante : dossier à part `pax-pamir-wakhan/`. Faire valider avant de construire.
4. **Thème et dessin** : même couverture que le guide (couleurs `fond` / `texte` du livre Pax Pamir dans `outils/site/accueil/catalogue.json`), outil sur le tapis (direction « L'étagère »).

### Points techniques

- Le gabarit des guides n'a pas d'onglets depuis le 11/12 (un sommaire et des étapes). Un onglet « Wakhan » demande d'ajouter une barre d'intercalaires `.lrmp-onglets` dans `outils/pax-pamir/page.html`
  (voir comment Mage Knight sépare ses `.app` par `.modes a`), sans casser les adresses du guide (`#depart`, `#fin-de-tour`… ouvrent toujours la bonne étape).
- Nouvelle sauvegarde (partie en cours, pioche Wakhan) : une **clé neuve** (`pp-wakhan`), jamais réutiliser `pp-guide`. L'ajouter au registre (`python3 outils/site/stockage.py --maj`).
- Accueil : livre Outils par `accueil.py appli <json>` (`genre: "outil"`, `lien: "pax-pamir/#wakhan"`), couleurs inversées automatiquement (le jeu a déjà un livre).
- Fin de partie : encart de don discret comme les autres compagnons (type `'partie'` de `commun/soutien.js`), à confirmer avec Paul (il a retiré tout soutien des guides le 10/12).
- Contrôles avant de pousser : `build.sh`, `seo.py`, `verifier.py`, test au navigateur (FR, EN, 1280 et 390 px, clair et sombre), `contraste_jeu.py pax-pamir`, `test_accueil.py`.

## État au 11/12/2026, 17 h : les dix applis dans la nouvelle direction, rien en cours

- **Direction « L'étagère » dans les dix applis** (tutoriels, guides, outils d'Aeon's End), validée par Paul : couverture du livre, papier, tapis, post-its, planches.
  Mécanique : `LIVRE` de `chrome.py`, `outils/site/livre.py`, section `body.livre` de `commun/composants.css`. Imperium, Mage Knight et Aeon's End convertis le 11/12 :
  couverture `.apphead` dans leurs sources, thème Clair / Sombre écrit en toutes lettres sur le bouton (script `theme-libelle` de `chrome.py`).
- **« Expliquer le jeu »** redessiné (fiche « À dire à la table », cartes sur le tapis, post-it à ruban crème, « Pour plus tard » en fiches) : `partage/expliquer.js` (`dessinerLivre()`) et `expliquer.css`.
- **Encart de fin** (tutoriels et guides) en marque-page avec coupon à découper (`.lrmp-mp`, `commun/soutien.js`) ; aucune ligne ne finit sur un signe ou un mot seul.
- **Scotch adaptatif** : vert sur le papier, crème sur fond sombre (`--scotch`, classe `lrmp-fond-sombre` sur `<html>`).
- **Couleurs** : audit `python3 outils/site/contraste.py` (onglets, deux thèmes, écrans d'« Expliquer ») ; tous les parcours relus étape par étape, rien sous le seuil.
- **Plus de « Retour à l'étagère » / « Back to the shelf »** (couverture et pied) : le logo ramène à l'accueil.
- Accueil : piles « Voir les n autres » qui filtrent par catégorie (`?cat=`), autocollant « Mis à jour » sans date. Guide Ark Nova : « Deux écoles » en feuilles côte à côte.
- 11/12/2026, 17 h 30 : accueil, « Qui suis-je ? » et formulaire en carnet ouvert ; aide-mémoire des six tutoriels dans la nouvelle direction (post-it, tour sur le tapis, fiche bristol). Détail dans `CLAUDE.md`.
- Publication Ark Nova : mention « Who is this guide for? » rédigée pour Paul (il la poste lui-même).

## Chantier abandonné le 11/12/2026, 19 h 25 : le guide stratégique de Brass Birmingham

**Abandonné par Paul avant toute construction (« il y a déjà un guide qui a été fait, imbattable ») : ne plus le proposer.** Rien n'a été créé. La recette ci-dessous reste valable pour le guide d'un jeu qui a déjà son tutoriel.

**Rien n'est commencé.** Brass Birmingham a déjà son tutoriel (`brass-birmingham/`, code `bb`, cuivre `#e0893a`, Playfair Display, thème sombre par défaut).
Le guide est **un second livre du même jeu** sur l'étagère « Guides stratégiques », comme Ark Nova, Twilight Struggle et Pax Pamir.

### À demander à Paul avant d'écrire (ne rien construire sans ses réponses)

1. **La source.** Les autres guides viennent d'un document de Paul (Twilight Struggle : son PDF ; Pax Pamir : son résumé signé Shell) ou d'une synthèse de textes de joueurs qu'il a validée (Ark Nova).
   Lui demander : a-t-il un document à lui, ou veut-il une synthèse ? Dans ce cas, lui proposer une liste de sources (fils BGG de stratégie, guides de joueurs) **avant** d'écrire.
   Attention : depuis l'environnement, BGG renvoie une erreur et Reddit est bloqué (constat d'Ark Nova). S'il veut une synthèse de fils BGG ou Reddit, il faudra qu'il colle les textes ou les joigne en PDF.
2. **Le plan** : le soumettre dans un Claude Doc (chapitres, étapes, quiz), comme pour Ark Nova (« version courte » : 7 chapitres, une quinzaine d'étapes). Il choisit.
3. **L'adresse** : je propose `brass-birmingham-strategie/` (un dossier à part, le tutoriel garde `brass-birmingham/`). Changer d'avis plus tard casserait une URL : la faire valider.
4. **Quiz de mi-parcours** en plus du quiz final ? (Ark Nova en a un, Twilight Struggle et Pax Pamir non.)

### Recette (adaptée de celle des guides, plus bas)

1. **Créer le dossier** en copiant `outils/ark-nova/` (le gabarit le plus récent : quiz de mi-parcours, « Deux écoles » en feuilles côte à côte, mention des sources en bas de page) vers `outils/brass-birmingham-strategie/`.
   `nouvelle_appli.py` crée aussi un **nouveau jeu** (catalogue, menu « Tous les jeux », formulaire, `--jeu-*`) : ici, c'est le même jeu que le tutoriel. Soit l'utiliser puis retirer à la main
   le jeu en double (catalogue `jeux`, menu de l'accueil, option du formulaire), soit, plus propre, n'ajouter que ce qui manque : entrée dans `outils/site/jeux.json` (dossier, code propre au registre,
   titres et descriptions SEO ≤ 60 et ≤ 160 caractères, image de partage, couleur, `formulaire` = l'option déjà existante de Brass), `LIVRE` de `chrome.py` (`"brass-birmingham-strategie": "guide"`).
   Vérifier avec `verifier.py` et `test_accueil.py` qu'aucun contrôle ne suppose « un dossier = un jeu ».
2. **Couleurs** : celles de Brass (cuivre, fond `#23160b`, texte `#eba864` de son livre dans `catalogue.json`), police Playfair Display (déjà hébergée). Remplacer les verts d'Ark Nova dans les deux thèmes de `page.html`,
   puis `python3 outils/site/livre.py brass-birmingham-strategie ".quizbox,.calc"` (palettes, couverture, tapis) : il signale les couleurs trop pâles sur le papier (le cuivre clair a déjà été assombri en `#9a4b10` dans le tutoriel).
3. **Contenu** `contenu/{fr,en}.js` : `GUIDE = {intro, chap:[{id, t, etapes:[{id, t, html, quiz?}]}], quizzes?, quiz:[{q, o (bonne en premier), x, e}]}` ; mention des sources dans la clé `pied_mentions` des `i18n` si c'est une synthèse.
   **Termes** : ceux du tutoriel (livret VF Funforge) : Réseau, relié, Liaison, Manche, Période des canaux / des chemins de fer, tuiles retournées, Marchand, Tonneau, Développement, Emprunt, Prospection, Marché du charbon et du fer, Niveau de revenu. Anglais : ceux de `outils/brass-birmingham/contenu/en/`.
   Les règles se vérifient contre le tutoriel et le livret, jamais de mémoire ; un désaccord entre deux sources s'écrit comme un désaccord (« Deux écoles »).
4. **Accueil** : un livre `{"jeu":"bb","genre":"guide","lien":"brass-birmingham-strategie/", "texte":{fr,en}, "cree", "maj", "epaisseur"}` par `accueil.py appli` (ou à la main dans `catalogue.json`, puis `etagere.py`) ;
   le filtre `?jeu=bb` montrera alors les deux livres. Lien Ludum : déjà dans `JEUX` de `commun/soutien.js` sous `brass-birmingham` ; l'encart de fin lit la table par dossier, donc ajouter la même entrée sous le nouveau dossier.
5. **Clés de sauvegarde** : copier Ark Nova donne `an-guide`, `an-theme` : **les renommer avant la première mise en ligne** (par exemple `bbs-guide`, `bbs-theme`), puis `python3 outils/site/stockage.py --maj`.
6. Puis `sh outils/brass-birmingham-strategie/build.sh`, `seo.py`, `verifier.py`, `contraste.py`, `test_accueil.py`, test Playwright (FR, EN, 1280 et 390 px, clair et sombre, toutes les étapes et les quiz),
   entrée « Quoi de neuf » (texte soumis à Paul avant), table des applis de `CLAUDE.md`.

### Règles d'écriture à tenir (rappel)

Vouvoiement, phrases avec du liant, pas de point-virgule, points d'exclamation bienvenus, pas de titres secs en « X, Y ». Feuilles « Deux écoles » : le texte suit le titre gras sans virgule ni deux-points en tête,
avec une majuscule. Pas de statistiques non vérifiables (Paul a retiré « Ce que disent les chiffres » d'Ark Nova). Quiz : pas de question dont la réponse va de soi, un seul calcul au plus.

## Reste à faire (rien n'est demandé ; à proposer seulement si Paul cherche quoi faire)

1. **Contrastes en cours de jeu : faits le 11/12/2026** (outil `contraste_jeu.py`, voir `CLAUDE.md`).
   Le bouton « Annuler » désactivé du compagnon de Mage Knight est pâle exprès.
2. **Vers le 24/12/2026** : relire les clics GoatCounter d'achat (`clic-achat-sommaire-…`, `-fin-…`, `-epreuve-…`, `-fin-guide-…`) et proposer l'emplacement à garder ; relire la couverture Search Console.
3. **Anciennes fiches au gabarit : rien à faire** (vérifié le 11/12/2026, les trois sont déjà au gabarit, la note était périmée).
4. **Prochain jeu** : pas encore choisi (« À venir » : « Le prochain jeu est en cours de réflexion. »). Recette d'un tutoriel : `CLAUDE.md`, « Ajouter un jeu » ; d'un guide : plus bas.
5. Petits points restés sans réponse (à ne relancer que s'il revient sur le jeu) : Brass « parfois deux » industries par case, coûts du tour montré, voisinages du plan ;
   Spirit Island, deux simplifications du mini-jeu 5.6 ; Spirit Island en vrai français le jour d'une boîte VF (9 photos listées dans `CLAUDE.md`).

## Points ouverts (11/12/2026)

- **Paul a abandonné le 11/12/2026, 16 h 53 (« tout ça tu peux oublier »), ne plus les proposer** : fiche A5 de Twilight Struggle, vérifications du guide Ark Nova (plateaux, cartes, crédit du post Reddit), questions de Twilight Struggle (orthographe, placement à 9), « East India Company » de Pax Pamir, accord « 1 bonnes réponses », tri des 20 schémas interactifs, noms français de Spirit Island, « À venir », texte de la publication Brass.
- **Abandonné le 11/12/2026, 19 h 25** : le guide stratégique de Brass Birmingham (un guide existant suffit, selon Paul).

## Recette des guides stratégiques (suivie pour Ark Nova)

- Même forme que les guides Twilight Struggle et Pax Pamir (en ligne depuis le 10/12/2026, réorganisés le 11/12) : **pas de tutoriel ni d'aide-mémoire**, un sommaire
  à gauche (chapitres repliables, étapes numérotées, ✓ des étapes lues, « Étapes lues : n sur t »), Précédent / Étape suivante, **un quiz final** (et, si Paul le veut, un quiz de mi-parcours comme Ark Nova) (dernier chapitre,
  étape `quiz`, une question à la fois, bilan avec « Revoir « étape » » par erreur, terminé quel que soit le score), encart de fin « Bravo ! Stratégie étudiée 🔥 » dans le
  sommaire sous la barre (type `'fin-guide'` de `commun/soutien.js`, achat Ludum en français seulement). Thème sombre par défaut, bouton ◐.
- **Recette suivie pour Pax Pamir, à refaire pour Ark Nova** :
  1. `python3 outils/nouvelle_appli.py ark-nova an "Ark Nova" "Ark Nova" "#<couleur>" "<glyphe>" "<police>"` (code, couleur et police à proposer à Paul ; vérifier
     que le code `an` n'est pas déjà pris dans `outils/site/jeux.json`, et que la police est hébergée dans `commun/polices/`, sinon l'ajouter à `FICHIERS` de `polices.py`).
  2. Remplacer `outils/ark-nova/page.html` et `i18n/{fr,en}.json` par des copies de `outils/twilight-struggle/` (ou `pax-pamir/`), puis changer les couleurs des deux thèmes
     dans le CSS (accent, `--bleu` = couleur seconde), sans le bloc du calculateur si Ark Nova n'en a pas (`GUIDE.calc` absent : la page s'en passe).
     **Le moteur est copié dans chaque guide : une retouche du moteur se fait dans tous les guides.**
  3. Contenu `outils/ark-nova/contenu/{fr,en}.js` : `const GUIDE = {intro, chap:[{id, t, etapes:[{id, t, html}]}], quiz:[{q, o (bonne réponse en premier), x (explication), e (id de l'étape à revoir)}]}`.
  4. `build.sh` = `python3 outils/site/assembler.py ark-nova` ; carte de l'accueil `carte.json` (étiquette « Guide stratégique ») puis `accueil.py appli` ; `--jeu-an` dans
     `commun/tokens.css` et la carte de `index.html` aux bonnes couleurs (pour Pax Pamir, la règle `.pp{--accent;--c1;--c2}` d'`index.html` a dû être corrigée à la main).
  5. Lien Ludum dans `JEUX` de `commun/soutien.js` (page produit Ark Nova sur ludum.fr, à trouver), mention légale de l'accueil (`index.html` FR et EN, `ACCUEIL` de `seo.py`),
     `python3 outils/site/stockage.py --maj` (clés `an-guide`, `an-theme`), `seo.py`, `verifier.py`, test Playwright (FR, EN, 1280 et 390 px, toutes les étapes et le quiz),
     entrée « Quoi de neuf » (texte à soumettre à Paul), table des applis de `CLAUDE.md`.
- **Source** : le guide se fait **d'après un document de Paul** (pour Twilight Struggle : son PDF ; pour Pax Pamir : photos de son résumé signé Shell). Le lui demander
  s'il ne l'a pas joint. Ne rien inventer de stratégie : mes ajouts se signalent. **Noms de cartes : vérifier l'anglais et le français sur une liste ou un livret**
  (pour Twilight Struggle, mes noms de mémoire étaient faux en français : Paul a fourni le livret de cartes, et twilightstrategy.com pour l'anglais).
- Quiz : environ huit questions, de ma rédaction, tirées du guide, poussées sans relecture (Paul corrige en ligne). Pas de question dont la réponse va de soi.

## Points ouverts sur les guides (11/12/2026)

- Abandonnés par Paul le 11/12/2026 (voir plus haut).

## État du 09/12/2026 (1 h) : Brass Birmingham complet, sans bêta

- **Brass Birmingham en ligne, bêta retirée le 08/12/2026** (FR, EN) : tutoriel de 7 chapitres et épreuve finale, « Expliquer le jeu » (11 écrans, 14 entrées
  « Pour plus tard », écrans 3 et 4 retouchés par Paul), aide-mémoire, aide de jeu A5 recto verso (`fiches/brass-birmingham-aide-de-jeu.pdf`, `brass-birmingham-game-aid.pdf`).
  Accueil : carte datée du 08/12/2026 (« Mis à jour »), « Quoi de neuf » « Brass Birmingham est complet. … », « À venir » « Le prochain jeu est en cours de réflexion. ».
- Publication Reddit / BGG de Brass rédigée pour Paul le 08/12/2026 (il l'a postée ; il répond lui-même aux commentaires, je lui ai proposé une réponse le 09/12).
- **Fait le 09/12/2026 (1 h 30)** : reprise « Vous avez déjà joué à ce jeu ? » (14 situations) et « Mini-quiz avant d'y rejouer » (6 questions), 25 rappels
  « Avant de continuer » (`outils/site/rappels/brass-birmingham.txt`), FR et EN, en ligne. Détail dans la dernière entrée de `CLAUDE.md`. Choix des situations et questions
  de rappel de ma rédaction, poussés sans relecture : Paul corrige en ligne.
- **Reste à faire sur Brass** :
  1. Durée d'« Expliquer le jeu » : faite (9 minutes, Brass et Spirit Island).
  2. Entrée « Quoi de neuf » pour la reprise et les rappels, seulement s'il la veut (texte à lui soumettre).
  3. Points ouverts : « parfois deux » industries par case ; coûts du tour montré (Mine I 5 £, Usine sidérurgique I 5 £ + 1 charbon) ; voisinages du plan à confirmer.
- **Points-virgules : chantier fait le 10/12/2026** (voir `CLAUDE.md`, outil `outils/site/pointvirgule.py`).
- **Brass Birmingham en ligne en bêta, chapitres 1 à 4 sur 7** (FR, EN). Chapitres 1 et 2 corrigés par Paul (voir `CLAUDE.md`, entrée « corrections de Paul sur les chapitres 1 et 2 ») ;
  **Chapitres 3 et 4 corrigés par Paul (04/12/2026, 14 h 43 et 15 h, en ligne). Chapitre 5 corrigé par Paul (07/12/2026, 10 h 28). Chapitres 6 et 7 et épreuve finale écrits et en ligne le 07/12/2026 (chapitre 7 et épreuve à relire par Paul ; intro de 6.1 corrigée). Suite : reprise « Vous avez déjà joué à ce jeu ? » et mini-quiz, rappels « Avant de continuer », « Expliquer le jeu », fiche, entrée « Quoi de neuf » (texte à soumettre), retrait de la bêta quand Paul le dira.**
  Il enverra ses corrections étape par étape, comme pour les chapitres 1 et 2 : les appliquer dans `outils/brass-birmingham/contenu/fr/parcours.js`, reporter dans `en/parcours.js`,
  `sh outils/brass-birmingham/build.sh`, `python3 outils/site/seo.py`, tester (Playwright, FR et EN, 1280 et 390 px, mini-jeux joués jusqu'au bout), `verifier.py`, pousser.
- Étapes à relire : chapitre 3 `relies`, `charbon`, `fer`, `vendre-cubes`, `biere`, mini-jeu `charbon-seul` (`mjCharbon`, `PARC.mj.c3`) ;
  chapitre 4 `retourner`, `vente`, `bonus`, `plusieurs`, mini-jeu `vendre-seul` (`mjVente`, `PARC.mj.c4`). Défis d'entrée `DEFI` des chapitres 3 et 4.
- **Confirmé par Paul le 04/12/2026 (14 h 27)** : canal Birmingham–Oxford ; Marchés (photo) : charbon 1 à 7 £, 2 cases par prix, vide 8 £ ; fer 1 à 5 £, 2 cases par prix, vide 6 £ ;
  les cases à point (une case à 1 £ du charbon, les deux du fer) sont celles laissées vides à la mise en place, ce que dessinent déjà `MCH` et `MFE` ;
  photo de la tuile Manufacture I : je lis 1 Tonneau, +5, 3 PV, comme dans `tuileMa()`.
- Reste à confirmer : « parfois deux » industries par case (aucune case n'en montre plus sur la photo) ; coûts du tour montré (Mine I 5 £ ; Usine sidérurgique I 5 £ + 1 charbon).
- Ensuite : chapitre 5 « Les autres actions » (Emprunt, Développement, Prospection et Jokers, remplacer une tuile ; règles relevées dans le livret, résumé plus bas), puis 6 et 7,
  reprise et mini-quiz, rappels, épreuve finale, « Expliquer le jeu », fiche A5, entrée « Quoi de neuf » (texte à soumettre), lien Ludum dans `JEUX`. Mettre à jour `beta_note` à chaque chapitre.
- **Règles relevées pour le chapitre 5** (livret VF) : Emprunt : 30 £, le marqueur de Revenu recule de 3 Niveaux (pas de cases), sur la case la plus haute du nouveau Niveau ; interdit s'il ferait passer sous −10.
  Développement : retirer 1 ou 2 tuiles de son plateau, chacune la plus basse de son industrie, 1 fer chacune ; pas les Usines de céramique à ampoule.
  Prospection : défausser 3 cartes, prendre 1 Joker Lieu et 1 Joker Industrie ; interdit si l'on a déjà un Joker. Remplacer : sa propre tuile, toujours ; celle d'un adversaire seulement
  une Mine ou une Usine sidérurgique, et s'il ne reste ni charbon ni fer nulle part, Marché compris ; la tuile remplacée sort sans PV, le revenu gagné reste.

## État du 03/12/2026 (22 h 35)

- **Spirit Island est en ligne, sans bêta** (FR, EN) : tutoriel de 7 chapitres (34 étapes), reprise « Vous avez déjà joué à ce jeu ? », rappels « Avant de continuer »,
  « Expliquer le jeu » (11 écrans, corrigés par Paul), aide-mémoire, **aide de jeu A5 recto verso** (`fiches/spirit-island-aide-de-jeu.pdf`, `spirit-island-game-aid.pdf`).
- Noms de cartes : **plus aucun nom anglais en français** ; mes traductions sont sans source française (à confirmer le jour où Paul a une boîte VF) : liste dans `CLAUDE.md`, entrée « noms français ».
- Accueil : carte Spirit Island au même niveau de détail que les autres ; « Quoi de neuf » : « Spirit Island arrive. » ; « À venir » : « Prochain jeu : Brass Birmingham. ».
- Publications Reddit et BGG : Spirit Island rédigée (Paul la poste) ; Imperium et Puerto Rico : faites. **Toute publication finit par**
  « If you found this post helpful, a thumbs up helps more players find it. Thanks! 👍 ». Liens vers l'accueil filtré (`https://lessrulesmoreplay.com/en/?jeu=si`).
- Worker Cloudflare de récupération : **abandonné**, ne plus le proposer.

## Fait ce soir (03/12/2026, 17 h 15 à 22 h 35)

- **Consolidations de Spirit Island au mini-jeu compact : essai du chapitre 2, retiré** (Paul : « revient à l'ancien exercice »). `premier-tour` est de nouveau
  le quiz de cinq décisions dessinées. Le code du mini-jeu essayé (`mjTour`) reste dans l'historique, commit `23889fc`. **Ne pas repasser les autres
  consolidations au mini-jeu sans nouvelle demande de Paul** : le chantier « chapitres 2 à 6 » prévu pour le 04/12 est abandonné.
- **Un seul vrai mini-jeu, à sa demande : l'étape 5.6 `agir-seul`** « À vous de jouer : sauver une terre » (`mjSauver()` dans `outils/spirit-island/page.html`,
  textes `PARC.mj.c5`, FR et EN ; détail dans `CLAUDE.md`). Sauver le Désert 7 avant son Ravage avec Énergie 2, deux cartes au plus et trois cartes en main ;
  seule solution : Résilience de la nature sur la terre 7 depuis le Marais 5, puis bien répartir la riposte des Dahan. Bilan sur cinq règles, terminé à 4 sur 5
  si le but est atteint. Le quiz d'origine (`PARC.cs.c5`) sert encore à la reprise. Liseré turquoise léger autour de « Jouer », « Utiliser » et « Recommencer »
  (demande de Paul, 22 h 33). **Choix de ma part, signalés, sans réponse** : Crues subites frappe d'abord l'Explorateur (pas de choix de la pièce) ; la Cité de la
  terre 2 et le Village de la terre 8 ne servent que de décor. Thème sombre du liseré non vérifié à l'écran (même couleur d'accent, devrait ressortir).
- **Search Console** (rapport de couverture du 30/11, détail des adresses donné par Paul) : rien à corriger, sitemap à jour (32 adresses).
  `?app=` = lien « Signaler un problème » du pied (formulaire), `?jeu=` = accueil filtré : canonique vers l'accueil, voulu ; `aeons-end/de.html` : redirection voulue ;
  PDF et `aeons-end/en.html` : « détectée, non indexée », normal pour un domaine d'une semaine. Conseil donné : « Demander une indexation » de `/en/`,
  `imperium/en.html` et `puerto-rico/en.html` (« explorée, non indexée » au 1er décembre). À revoir dans deux ou trois semaines.

## Brass Birmingham (04/12/2026)

- Paul a envoyé le livret VF (Funforge, v2018.11, pages 1 et 4 à 12 ; les pages 2 et 3 sont de l'histoire, sans règle), le plateau central, le plateau de joueur
  et une vingtaine de cartes. Photos non versées au dépôt : à lui redemander en pièce jointe. Tout est reçu.
- **Verso des tuiles Industrie, lus sur ses photos du 04/12 (12 h 40)**, au format niveau : PV, cases de revenu, icônes de Liaison.
  Usine de céramique I : 10, +5, 1 · II : 1, +1, 1 · III : 11, +5, 1 · IV : 1, +1, 1 · V : 20, +5, 1.
  Brasserie I : 4, +4, 2 · II : 5, +5, 2 · III : 7, +5, 2 · IV : 10, +5, 2.
  Manufacture I : 3, +5, 2 · II : 5, +1, 1 · III : 4, +4, 0 · IV : 3, +6, 1 · V : 8, +2, 2 · VI : 7, +6, 1 · VII : 9, +4, 0 · VIII : 11, +1, 1.
  Mine de charbon I : 1, +4, 2 · II : 2, +7, 1 · III : 3, +6, 1 · IV : 4, +5, 1.
  Filature de coton I : 5, +5, 1 · II : 5, +4, 2 · III : 9, +3, 1 · IV : 12, +2, 1.
  Usine sidérurgique I : 3, +3, 1 · II : 5, +3, 1 · III : 7, +2, 1 · IV : 9, +1, 1.
  Les coûts (recto, plateau de joueur) restent à relever sur sa photo du plateau au moment de construire, et à lui faire confirmer.
- **Les 9 tuiles Marchand, lues sur sa photo du 04/12 (12 h 44)**, avec le nombre de joueurs imprimé en haut : Manufacture (2, 3, 4) ; vide (2, 3, 4) ;
  Manufacture + Usine de céramique + Filature de coton (2, 3, 4) ; Filature de coton (2, 3, 4) ; vide (2, 3, 4) ; vide (3, 4) ; Usine de céramique (3, 4) ;
  Manufacture (4) ; Filature de coton (4). Les tuiles vides ne portent pas l'icône de flèches. Carte Joker Industrie vue aussi (les six industries).
- **Aide de jeu reçue le 04/12 (12 h 45) : document de fan, non officiel, absent de la boîte. Paul : partir du principe que les gens ne l'ont pas.**
  Elle ne compte donc pas comme matériel « sur la table » : les règles des actions et des ressources s'enseignent et peuvent se demander.
  Elle sert seulement de liste de contrôle pour l'aide-mémoire.
- Fins de chapitre, choix de Paul : **quiz de décisions dessinées, plus deux vrais mini-jeux** (acheminer du charbon, vendre avec de la bière).
- **Plan validé par Paul le 04/12/2026, 12 h 49** : Claude Doc « Brass Birmingham · plan du tutoriel » (https://claude.ai/artifact/DJSTvdpwG4MJFCjKNdKXgm) :
  7 chapitres, 35 étapes, tour montré (Mine de charbon à Dudley, canal Dudley-Birmingham, Usine sidérurgique), 18 bons réflexes, huit points à valider
  (dont l'identité proposée : `brass-birmingham`, `bb`, cuivre `#e0893a`, Playfair Display, thème sombre). **Appli créée, chapitres 1 et 2 en ligne en bêta le 04/12/2026 (détail dans `CLAUDE.md`). Chapitres 3 et 4 en ligne le 04/12/2026 après-midi. Suite : chapitre 5 « Les autres actions ».**

## Points ouverts avec Paul

- Mini-jeu 5.6 de Spirit Island : ses deux choix de simplification (ci-dessus) attendent son avis.
- Fiche Spirit Island, verso : la tournure de Paul « une terre sur laquelle une Présence à vous est présente » répète « présent » ; j'ai proposé
  « une terre où se trouve l'une de vos Présences », sans rien changer. Ses corrections sont dans `outils/spirit-island-fiches/fr/` mais **pas reportées
  dans le Design** (https://claude.ai/artifact/Br3dFdQRCzB9WdfrmWKynf) : s'il retouche la fiche dans le Design, repartir de sa version, puis `pdf.py` et `seo.py`.
- Kingdom Come et Greenwood : avis donnés (pas de tutoriel pour Kingdom Come ; Greenwood demande un livret VF qu'il n'a pas), sans réponse.
