# Pédagogie des tutoriels : méthode du site Less Rules, More Play

À lire **avant de toucher à un tutoriel (« Apprendre »), un aide-mémoire ou « Expliquer le jeu »**. Ce fichier condense le document de Paul
« Apprendre les règles d'un jeu : lignes directrices de conception » (Claude Doc, https://claude.ai/artifact/A1kv9oHyH4hRRcbFZiumqe, qui reste
la référence : preuves, limites, sources) et décrit **comment il a été appliqué sur Nemesis**, le jeu modèle (30/11/2026).
En cas de doute sur une ligne, ouvrir le document ; ne rien justifier par une idée de sa section 14 (styles d'apprentissage, pyramide des 10 %…).

## 1. La cible

À la table, sans livret ni IA (l'aide-mémoire est autorisé), la personne doit : dire à quoi sert ce qu'elle fait (but, fin, ce qui fait gagner) ;
savoir où elle en est (phase, tour) ; énumérer de tête ce qu'elle a le droit de faire ; exécuter chaque action correctement (conditions, coût,
effets, ordre) ; ne pas oublier ce que rien ne signale (entretien de fin de tour, effets déclenchés) ; résoudre un cas inhabituel.

Quatre erreurs réelles : **omission** (rien ne déclenche le rappel : fin de tour), **intrusion d'un autre jeu** (convention importée),
**règle mal encodée** (le premier encodage persiste : ne jamais enseigner une simplification fausse), **blocage** (règle reconnue, jamais rappelée).

Priorité quand deux lignes se contredisent : **exactitude des règles, puis transfert à la table, puis charge du novice, puis confort.**
Seules sources de règles : le tutoriel et l'aide-mémoire de l'appli (eux-mêmes vérifiés sur le livret et les FAQ, voir CLAUDE.md). Tout écart ou
toute déduction se signale à Paul.

## 2. Le plan en quatre lots (repasse d'une appli existante)

| Lot | Contenu | Lignes | État au 30/11/2026 |
|---|---|---|---|
| 1 | Vocabulaire (« terminé », « Vérifiez que vous avez compris »), rappels différés à l'ouverture d'une étape, mise en place et variantes hors parcours | MET-1, MET-2, DUR-1, MFT-4, ORD-7 | Fait : Nemesis, Puerto Rico, Mage Knight, Imperium |
| 2 | Aide-mémoire : bloc « À ne pas oublier » en entrées « Quand… : … », mise en place en fin de page | FIC-1, FIC-2, CIB-3 | Fait : les quatre jeux |
| 3 | Tour montré avant les actions, une idée par étape (5 points de règle au plus), pièges réfutés dans le fil, position dans le tour, consolidation sans guidage en fin de chapitre, exercices visuels | ORD-2, DEC-1, DEC-3, DEC-5, EXC-3, MFT-3, MED-5 | Fait : les quatre jeux (Imperium le 01/12/2026) |
| 4 | Défi d'entrée par chapitre, parcours de reprise, « Avant de jouer », questions de retour, points d'arrêt, épreuve finale | EXP-1, DUR-2, DUR-3, DUR-5, MET-4 | Fait : les quatre jeux (Imperium le 01/12/2026) |
| + | Sommaire en chapitres repliables, progression « n chapitres terminés sur N » | MOT-4 | Fait : les quatre jeux |

Aeon's End n'a pas de partie « Apprendre » : pas concerné.

## 3. Méthode pour le lot 3 d'un jeu (celle suivie sur Nemesis)

1. **Tri avant d'écrire (ANA-1).** Lister tous les points de règle du tutoriel existant et les ranger en quatre destinations : *noyau* (premiers
   chapitres, pratiqué jusqu'à l'exécution sans aide), *courant* (parcours), *référence* (bloc replié « Pour référence », aide-mémoire),
   *hors parcours* (mise en place, modes, extensions). Lister les **pièges** : erreurs que les joueurs font vraiment (chaque question de FAQ est
   une erreur observée, ANA-3).
2. **Plan soumis à Paul avant de construire** : chapitres (5 à 8), étapes par chapitre, premier tour type, pièges. Le mettre dans un Claude Doc
   (modèle : plan Nemesis, https://claude.ai/artifact/KweayTQBYSc3WSADHfCn7p). Paul valide le plan ; ensuite il a dit « construis directement mais
   vérifie » pour les exercices.
3. **Ordre** : le cadre (but, fin, ce qui fait gagner) → ce qu'on a devant soi → **un tour complet montré** → les actions une à une → la manche →
   les menaces → le reste → sortir / fin de partie. Ne pré-enseigner que ce dont le tour montré a besoin.
4. **Une étape = une idée de règle et son exercice** : 5 points de règle au plus, 3 termes nouveaux au plus, la position dans le tour sous le
   titre, les pièges en encadré (« Piège. » + l'erreur + la réfutation en deux phrases), la référence et les précisions de FAQ dans un bloc replié.
   **Rien qui a déjà été dit dans une étape précédente** (règle de Paul, 02/12/2026) : seulement les points qui concernent strictement l'étape ; la redite passe en référence repliée ou disparaît, et la mémoire s'entretient par les questions.
5. **Ne pas réécrire les règles** : sur Nemesis, les points de règle et les questions restent dans `chapitres.js` ; `STEPS` (dans `page.html`)
   les redistribue par leur rang. Les titres, introductions, pièges et exercices neufs vont dans `parcours.js` (`PARC`).
6. **Une consolidation sans guidage à la fin de chaque chapitre** (DEC-3, MFT-3) : aucun contenu nouveau, 5 décisions sur un dessin qui évolue,
   ou un vrai geste à faire (payer une carte, cliquer un couloir, lancer un dé, rendre le verdict). Bilan règle par règle ; l'étape n'est terminée
   qu'après un passage sans faute. Les réponses sont mélangées, les cas varient d'un essai à l'autre quand c'est possible.
7. **Dimension visuelle (demande de Paul)** : un exercice ou un point de règle que l'image éclaire reçoit un dessin (SVG dans la page, couleurs
   des variables de l'appli, texte alternatif dans les deux langues). Pas de décor : l'image porte la règle (MED-2).
8. **Simulateurs** : faire prédire avant de montrer le résultat (MED-5) ; écrire à l'écran ce que le simulateur simplifie (ENT-2).
9. **Vérifier chaque texte neuf contre les points de règle** avant de pousser, et dire à Paul ce qui est de la mise en scène (prénoms, numéros de
   cases) et ce qui est une déduction.
10. **Sauvegardes** : une étape découpée ou renommée = migration (`ST.v2`, `ST.v3` sur Nemesis) et table d'alias pour les anciennes adresses.

### Règles de Paul du 02/12/2026, qui priment sur les lignes ci-dessus et sur EXC-3

- **Exercices : le gabarit compact.** Une situation en deux phrases, un petit dessin, les cartes en main avec leur texte, quelques gestes vérifiés, la règle
  dite à l'erreur et à la réussite. Modèle : `mjHtml` de Mage Knight (« Entrer dans la Forêt », « Contourner les Orques »). Pas de plateau entier ni de panneau de consigne.
- **« Bon réflexe », plus de « Piège ».** Un seul encadré par étape, qui donne la règle positivement. On n'écrit plus la phrase fausse à l'écran : l'erreur
  tentante vit dans les mauvaises réponses des questions. Chaque bon réflexe se lit seul.
- **Deux calculs au plus par étape.**
- Un mini-jeu ou un simulateur qui n'apporte rien se retire.
- Un bon réflexe ne parle que de l'idée de son étape.
- Vocabulaire : une série de questions s'appelle « Quiz » ; « mini-jeu » est réservé à ce qui se joue (arène, mini-jeu compact).
- **Une consolidation de fin de chapitre est terminée à partir de 70 % de règles sans erreur** (bilan affiché, lignes ✗ à revoir) ; le défi d'entrée passe au même seuil de 70 % depuis le 03/12/2026 (réussi au premier essai, le chapitre est tenu pour connu). **L'épreuve finale** est terminée quel que soit le score et ne contient pas plus de deux calculs.
- Une question d'étape ne reprend jamais une question de rappel (`outils/site/rappels/<appli>.txt`) : vérifier avant d'écrire.
- Ce que le matériel affiche (prix, coûts, pistes) est rappelé à l'écran dans tout exercice qui en a besoin : on ne le fait jamais deviner.
- Dans un exercice, tout ce qu'on coche, choisit ou joue (bâtiment, carte, privilège) affiche ce qu'il fait.

## 4. Lot 4 (modèle Nemesis)

- **Épreuve finale** : un tour ou une manche entière en une dizaine de moments, **cas neufs**, aide-mémoire autorisé ; bilan règle par règle,
  chaque ligne manquée ouvre l'étape à revoir. Jamais de « Félicitations, vous savez jouer ! » sur un simple quiz.
- **Défi d'entrée** en tête de chaque chapitre : « Vous connaissez déjà ? Essayez » ouvre la consolidation du chapitre. Réussie au premier essai,
  le chapitre est tenu pour connu ; ses pièges s'affichent quand même (ils ne se sautent jamais). Manquée : parcours normal, sans commentaire.
- **Reprise, dans chaque tutoriel (demande de Paul)** : chapitre « Vous avez déjà joué à ce jeu ? » en tête du sommaire, ouvert par défaut ; « Oui, et j'ai besoin de me rafraîchir la mémoire » (10 à 15 situations couvrant noyau et pièges, chaque échec ouvre la seule étape concernée) et
  « Avant de jouer » (squelette du tour + 3 à 5 pièges). Hors parcours, rien d'enregistré.
- **Retour après une absence** : trois questions sur des étapes terminées, que l'on peut passer mais pas supprimer.
- **Points d'arrêt** : une ligne en fin de chapitre (« bon endroit pour s'arrêter, reprendre demain fixe mieux »), invitation à jouer dans les jours
  qui suivent la fin du parcours. Jamais « encore douze étapes ! ».

## 5. Progression et vocabulaire (choix de Paul, 30/11/2026)

- **Ne jamais afficher un grand total d'étapes** (« 45 étapes » fait peur). Sommaire en **chapitres** repliables, seul le chapitre en cours
  ouvert, compteur par chapitre (« 3/8 », puis ✓) ; étapes numérotées dans leur chapitre ; « n chapitres terminés sur N » ; en-tête
  « Chapitre 2 sur 8 · Votre premier tour · étape 5 sur 8 ». La barre avance étape par étape (progression honnête, MOT-4).
- **« Chapitre » = un groupe d'étapes ; « étape » = une page.** Plus de « bloc » ni de « partie » (ambigu avec une partie de jeu) dans les textes.
- « Terminé », jamais « validé » ni « acquis ». On ne valide jamais sur déclaration : une étape se termine sur des réponses.
- Vouvoiement partout ; termes exacts de l'édition, un seul mot par notion, majuscules du matériel comme dans l'appli.

## 6. Aide-mémoire et « Expliquer le jeu »

- **Aide-mémoire** : squelette du tour en tête, puis « À ne pas oublier » (ce que rien sur la table ne rappelle, en « Quand… : … », dans l'ordre
  du tour), puis la référence ; mise en place à la fin. Chaque entrée commence par une situation observable. Tout vient du tutoriel.
- **« Expliquer le jeu »** : ton et fil des dix écrans dans CLAUDE.md (section dédiée). Paul relit écran par écran sur captures avant mise en ligne.
  Règle d'équité : on ne diffère pas une règle dont l'ignorance fait perdre ou coûte cher à un joueur.

## 7. Contrôle avant de pousser (section 16 du document, à passer en entier pour un lot 3 ou 4)

Plan : tri en quatre destinations et liste des pièges ; but et fin dits à l'étape 1 ; tour complet montré avant le détail des actions ; un tour
joué dans les dix premières minutes ; mise en place hors parcours.
Chaque étape : une idée de règle ; rien de faux, même provisoirement ; termes de l'édition ; texte et image dans le même écran sur téléphone ;
rien de décoratif ; position dans le tour visible.
Exercices : exemple résolu avant le premier exercice d'une procédure ; chaque règle du noyau exécutée une fois sans aide et reprise dans deux
questions différées ; questions = situations de table ; chaque distracteur = une erreur réelle, chaque réponse suivie de la règle ; chaque piège a
sa réfutation et sa question ; seuils testés à la frontière ; un mini-jeu se gagne en appliquant la règle visée.
Durée : reprise ouverte par un rappel ; paires confondables exercées mêlées (tir et rafale, par exemple) ; parcours de reprise et « Avant de
jouer » ; épreuve finale avec résultat par règle ; chapitre sautable sur défi réussi, pièges exceptés.
Technique : `python3 outils/verifier.py` (0 erreur), vouvoiement, FR et EN, 1280 px et 390 px sans débordement, aucune erreur JavaScript, aucune
clé de sauvegarde renommée.

La seule vraie mesure reste une première partie : recueillir les règles manquées à la table et les verser dans la liste des pièges du jeu.

## 8. Puerto Rico 1897 et Imperium : faits le 01/12/2026 (point de départ conservé ci-dessous)

**Imperium (01/12/2026)** : 36 étapes en 7 chapitres, détail dans CLAUDE.md. Recette nouvelle : quand la prose d'origine est longue et juste, la découper par marqueurs (`<!--f:nom-->`) plutôt que la réécrire ; les étapes l'assemblent.

**Fait (01/12/2026)** : plan validé (https://claude.ai/artifact/7YqmVGqh9JVMrsvqBL9Bv7), 35 étapes en 7 chapitres, détail dans CLAUDE.md. Recettes nouvelles : dessin de table (`table(e)`, deux mises en page selon la largeur, lisible à 390 px), moteur de décisions `suite()` avec un dessin par état, `situations()` pour la reprise. Pour Imperium : même méthode (tri, pièges, plan dans un Claude Doc avant de construire).

Ordre décidé par Paul : Nemesis (fait), Mage Knight (fait le 01/12/2026), **puis Puerto Rico**, puis Imperium. Même méthode : tri, pièges et plan
soumis à Paul dans un Claude Doc **avant** de construire (modèle : « Mage Knight · plan des lots 3 et 4 »,
https://claude.ai/artifact/F3txFEqqaJuK9KvWJrc2if, sections : ce qu'il faut valider, état des lieux, premier tour type et noyau, tri des points
de règle, pièges, plan en chapitres avec un schéma, consolidations, hors parcours, lot 4, sauvegardes, écarts relevés).

**Ce qui existe (mesuré le 01/12/2026, à confirmer en ouvrant les fichiers)**
- Sources : `outils/puerto-rico/` (`page.html`, `i18n/`, `contenu/<langue>/` : `chapitres.js` règles, cas et quiz ; `donnees.js` bâtiments et
  navires ; `ateliers.js` les 10 ateliers `LABS` ; `navires.js` ; `expliquer.js`), puis `sh outils/puerto-rico/build.sh` (assembleur **puis
  schémas** : sans `schemas.py`, les 2 schémas disparaissent) et `seo.py`.
- 20 chapitres, environ 152 points de règle, 85 questions (cas et quiz). 4 chapitres de parcours dans le sommaire : Découvrir (but, mep, tour),
  Les personnages (paysan, recruteur, batisseur, producteur, marchand, capitaine, stockage, aventurier), Les bâtiments (bat, petits, grands),
  Fin de partie (fin). Hors parcours depuis le lot 1 (`HORS` dans `page.html`) : `mep`, `deux`, `ext1` à `ext4`.
- 6 à 8 points de règle par chapitre, **12 dans « petits »** (les petits bâtiments) : à découper, ou à passer en grande partie en référence (le texte
  de chaque bâtiment est imprimé sur sa tuile, CIB-2).
- Ateliers : `setup`, `round`, `plant`, `recruit`, `build`, `prod`, `trade`, `ship`, `store`, `cards`, `large`, `endsim` (le simulateur de fin).
- Déjà faits : lot 1 (rappels `rappel()`, hors parcours), lot 2 (« À ne pas oublier », clé `aide_memoire_puerto_rico` des `i18n`), recherche,
  2 schémas (`capitaine`, `batisseur`), sommaire par chapitres (`toc()`, `progress()`).
- **Sauvegardes** : `pr1897-tuto` = `{done:{id:1}, cur:id, q:{'chapitre:…':…}}`, **déjà par identifiants** (comme Nemesis) : un découpage se migre
  comme `ST.v2` / `ST.v3` de Nemesis (ancien chapitre terminé → étapes qui le reprennent, réponses recopiées), plus simple que Mage Knight.
  Adresses par chapitre (`#capitaine`…) : garder les anciennes par une table `ALIAS`, comme Nemesis.

**Ce que demande le lot 3 ici**
- Un tour (une manche) montré avant le détail des rôles : un gouverneur, chaque joueur choisit un rôle, privilège, puis tout le monde agit ;
  premier tour type à proposer à Paul.
- Une étape par rôle est déjà presque « une idée par étape » ; découper ce qui dépasse 5 points (mep hors parcours, petits bâtiments, capitaine).
- Pièges probables à confirmer dans les textes : le privilège (seul celui qui choisit), le Capitaine (obligation de charger, un navire par type de
  marchandise, garder une seule marchandise en fin de phase sans Entrepôt), le Producteur (bâtiment de production + plantation occupées), le
  Marchand (pas deux fois la même marchandise dans le comptoir), les colons du navire répartis en commençant par le joueur au rôle.
- Consolidations : une manche entière sans aide en fin de chapitre « Les personnages » (choisir les rôles, appliquer chaque phase), un calcul de fin
  de partie sans aide.
- Lot 4 : épreuve finale, défis d'entrée, chapitre « Vous avez déjà joué à ce jeu ? » en tête du sommaire (demande de Paul pour chaque jeu),
  retour après une absence, points d'arrêt.

**Mage Knight : lots 3 et 4 terminés (01/12/2026)**, écarts du plan compris. Pour le chapitre « Vous avez déjà joué à ce jeu ? », reprendre
la présentation de Nemesis (titre, introduction, panneau titré avec sous-titre « Répondez de tête… », « Étape n sur m », pas de carte « Mini-jeu ») :
c'est celle que Paul préfère.

**Recettes réutilisables tirées de Mage Knight** (`outils/mage-knight/page.html`) : `STEPS` par rang avec phrase partielle (`[i, k]`), questions
neuves `n:clé` dans `PARC.q` ; moteur d'exemple montré pas à pas (`TM`/`tmHtml`, une liste d'états + `PARC.tm.pas`) ; tour seul vérifié geste par
geste (`PS`/`psHtml`) ; suite de décisions générique (`DC`/`dcHtml`, `PARC.cs.<id>` = `{i, b:{clé:[libellé, étape]}, pas:[{k,q,o:[[texte,
juste, explication]]}]}`) qui sert aux consolidations, à l'épreuve, à la reprise et à « Avant de jouer » ; lot 4 dans `lot4Haut()` / `lot4Bas()`.
Tests : scripts Playwright qui jouent chaque exercice une fois avec une erreur et une fois sans faute, dans les deux langues (390 et 1280 px).

## 9. Les 73 lignes du document, en une phrase chacune

- **CIB-1 · Rattacher chaque contenu à l'une des six capacités** : Avant d'écrire une étape, un exercice ou une ligne de fiche, nommer la capacité qu'il entraîne. Aucune : le couper. *Erreur type : Une étape sur l'histoire du jeu ou son auteur. Une question de quiz sur le nombre de cartes dans la boîte.*
- **CIB-2 · Séparer ce qui doit être en tête de ce qui peut rester sur la table** : En tête : ce qui sert à voir ses options, ce qui s'applique à chaque tour, et tout ce que rien sur la table ne rappellera. Sur la table : ce qui est imprimé sur un composant ou la fiche et se consulte à un moment prévisible (mise en place, tableaux, coûts imprimés). *Erreur type : Faire mémoriser un tableau de coûts déjà imprimé sur le plateau. À l'inverse, laisser sur la seule fiche une règle sans déclencheur visible.*
- **CIB-3 · Traiter les omissions comme un problème de déclencheur** : Pour chaque étape que rien n'annonce, écrire « Quand [événement visible], alors [action] » et l'attacher à un geste ou un composant : une carte piochée, un jeton, une piste. *Erreur type : « N'oubliez pas l'oxygène. » au lieu de « Quand vous annoncez la fin de votre tour : recycleur de votre section arrêté, donc 1 oxygène en moins. »*
- **ANA-1 · Ne rien rédiger avant d'avoir le tri et le premier tour type** : Produire d'abord le tableau des règles cotées et triées, puis le soumettre à Paul avec le plan des blocs. *Erreur type : Reprendre les titres du livret comme liste d'étapes.*
- **ANA-2 · Trier d'abord sur le signalement, ensuite sur la fréquence** : Une règle rare mais silencieuse et coûteuse s'enseigne. Une règle fréquente mais imprimée sur le composant peut rester en référence. *Erreur type : Classer en « détail » une pénalité de fin de tour parce qu'elle tient en une ligne du livret.*
- **ANA-3 · Lire chaque question de FAQ comme une erreur observée** : Pour chaque entrée de FAQ, formuler l'erreur que des joueurs ont réellement commise, puis la traiter selon la section 5. *Erreur type : Recopier la FAQ dans un encadré en fin de chapitre.*
- **ANA-4 · Vérifier chaque règle à la source, signaler tout doute** : Citer la page pour chaque règle de l'inventaire. En cas d'ambiguïté ou de divergence entre éditions, demander à Paul plutôt que trancher. *Erreur type : Énoncer une règle d'après le souvenir d'une autre édition ou d'un jeu voisin.*
- **ORD-1 · Annoncer le but et la condition de victoire avant toute règle** : Étape 1 : le rôle du joueur, ce qui fait gagner et ce qui met fin à la partie, en quelques phrases. *Erreur type : Ouvrir sur l'inventaire du matériel ou la mise en place. À l'inverse, afficher la grille de score complète à l'étape 1.*
- **ORD-2 · Montrer un tour complet simplifié avant de détailler les actions** : Dès que le cadre est posé, dérouler un tour entier commenté, réduit au strict nécessaire. L'appli joue, l'apprenant fait avancer. *Erreur type : Douze étapes sur des actions séparées avant que l'apprenant ait vu à quoi ressemble un tour.*
- **ORD-3 · Pré-enseigner seulement ce dont le tour montré a besoin** : Juste avant le tour montré, nommer les deux ou trois composants et zones qu'il utilise, isolément, sur l'image réelle. Rien d'autre. *Erreur type : Un tour complet du matériel et de l'iconographie avant la première action.*
- **ORD-4 · Suivre le graphe de dépendances** : Une règle vient après tout ce qu'elle suppose. À dépendances égales, la plus fréquente d'abord. *Erreur type : Expliquer le combat avant les cartes qui produisent les valeurs d'attaque. Bon exemple existant : Mage Knight suit cartes, mana, tour, mouvement, combat.*
- **ORD-5 · Grouper par situation de jeu, pas par composant** : Organiser les blocs selon le moment où la règle sert : « à votre tour », « quand un ennemi attaque », « en fin de manche ». *Erreur type : Un chapitre « Les jetons » qui passe en revue tous les jetons du jeu.*
- **ORD-6 · Fin de partie : annoncée au début, détaillée à la fin** : La condition de fin figure à l'étape 1. Le décompte précis vient quand tous les éléments comptés sont connus. *Erreur type : L'apprenant termine le tutoriel sans savoir quand la partie s'arrête.*
- **ORD-7 · Sortir la mise en place du parcours d'apprentissage** : La mise en place complète est une liste à suivre, sur la fiche. Dans Apprendre : seulement ce qu'il faut pour suivre, et, pour qui a la boîte, une mise en place minimale à manipuler. *Erreur type : Les étapes 2 et 3 consacrées à la mise en place, avant que l'apprenant sache ce qu'est un tour.*
- **DEC-1 · Une étape = une idée de règle et son exercice** : Par étape : une règle nouvelle (une condition, sa conséquence), au plus deux ou trois termes ou icônes nouveaux, puis une action de l'apprenant avant toute autre nouveauté. *Erreur type : Une étape qui aligne six à huit points de règle indépendants, puis trois questions.*
- **DEC-2 · Compter les interactions, pas les lignes** : Une règle qui oblige à tenir en tête trois autres règles pas encore automatisées est une étape lourde, même en une phrase. La faire précéder d'une consolidation, ou la décomposer : le cas simple, puis chaque branche, puis le mélange. *Erreur type : Une puce « s'il y a un Intrus…, sinon s'il y a un marqueur…, sinon… » enseignée d'un bloc. Le jet de bruit de Nemesis se découpe en trois cas successifs, puis un exercice qui les mêle.*
- **DEC-3 · Clore chaque bloc par une consolidation sans nouveauté** : Après trois à cinq étapes, un exercice qui combine leurs règles dans une situation de jeu. Il n'introduit rien. *Erreur type : Un exercice de synthèse qui glisse une exception inédite « au passage ».*
- **DEC-4 · Découper une procédure longue en sous-buts nommés** : Regrouper les pas d'une procédure (combat, résolution d'un événement) sous des intitulés qui disent leur fonction. Reprendre les noms de phases du jeu quand ils existent. *Erreur type : Une liste numérotée de onze pas sans regroupement. Bon exemple existant : le combat de Mage Knight en quatre phases nommées.*
- **DEC-5 · Situer chaque étape dans le tour** : Afficher en permanence le squelette du tour ou de la manche, avec la position de l'étape en cours. *Erreur type : « Étape 12 sur 25 » pour seul repère : l'apprenant sait où il est dans le tutoriel, pas dans le jeu.*
- **EXC-1 · La règle générale d'abord, pratiquée ; l'exception ensuite** : Énoncer la règle, la faire appliquer au moins une fois, puis introduire l'exception dans une étape distincte. *Erreur type : « Vous piochez deux cartes, sauf si…, auquel cas…, à moins que… »*
- **EXC-2 · Ne jamais enseigner une simplification fausse** : Enseigner une règle vraie mais incomplète, et borner sa portée : « Pour l'instant, avec les cartes de départ… », « En règle générale… ; une exception arrive plus loin ». *Erreur type : « On ne peut jamais… » à l'étape 4, contredit à l'étape 15.*
- **EXC-3 · Réfuter explicitement les erreurs prévisibles** : Pour chaque piège, dans l'étape de la règle : nommer l'erreur tentante, dire qu'elle est fausse, donner la règle et sa raison. Puis une question dont le distracteur principal est cette erreur. *Erreur type : La règle exacte énoncée platement, le piège relégué dans un chapitre final. Bonne forme : « Dans la plupart des deck-builders, on mélange sa défausse pour refaire sa pioche. Pas à Aeon's End : on la retourne sans la mélanger. »*
- **EXC-4 · Classer les cas rares par déclencheur, pas par thème** : Dans l'aide-mémoire, chaque cas commence par la situation observable : « Deux couloirs portent le même numéro : … ». Pas de chapitre « exceptions » dans Apprendre. *Erreur type : Une rubrique « Précisions diverses » ou « Cas épineux » ordonnée par page du livret.*
- **EXC-5 · Un encadré replié ne compte pas comme enseigné** : Tout ce qui est replié ou facultatif (« Précisions (3) ») est de la référence. Un piège figure dans le fil principal, avec son exercice. *Erreur type : Une règle dont l'oubli fausse la partie, rangée dans un encadré à déplier.*
- **EXC-6 · Tester la frontière de la règle** : Pour une règle à seuil (« au moins », « adjacent », « jusqu'à »), un exercice pile sur le seuil et un juste à côté. *Erreur type : Seulement des cas typiques. Pour la Parade de Mage Knight, il faut Parade 4 contre Attaque 4 (parée) et Parade 3 contre Attaque 4 (rien n'est réduit).*
- **VOC-1 · Les termes exacts de l'édition, un seul mot par notion** : Employer les mots imprimés sur les cartes et le plateau de l'édition visée, en français comme en anglais. Ne jamais varier pour le style. *Erreur type : « Manche », puis « round », puis « tour de table » pour la même chose.*
- **VOC-2 · Juste à temps, pas en glossaire d'ouverture** : Deux ou trois termes ou icônes nouveaux par étape, chacun juste avant son premier usage. Le glossaire existe, comme référence, dans l'aide-mémoire. *Erreur type : Étape 1 : « Les quatorze icônes du jeu ».*
- **VOC-3 · L'icône sur le composant réel, son sens collé à elle** : Montrer la carte ou la zone du plateau telle qu'elle est, l'étiquette posée contre l'élément désigné. Pas de légende séparée. *Erreur type : Un tableau « icône, signification » sous un schéma du plateau.*
- **VOC-4 · Tester dans le sens de l'usage** : Montrer une carte et demander « Que pouvez-vous faire avec ? ». Pas « Quelle icône signifie X ? ». *Erreur type : Un jeu de paires icône-nom.*
- **VOC-5 · Le thème, seulement s'il explique la règle** : Donner la raison thématique quand elle rend la règle déductible : « Une Blessure occupe une place dans votre main : blessé, vous avez moins d'options. » Sinon, s'en passer. *Erreur type : Un paragraphe d'univers avant chaque règle. Une justification thématique inventée qui pousse à une généralisation fausse.*
- **VOC-6 · Mots-clés imprimés : les plus fréquents en tête, les autres sur la fiche** : Enseigner dans Apprendre les trois à cinq mots-clés que l'apprenant lira dès ses premières cartes. Les autres vont sur la fiche, classés comme sur les cartes. *Erreur type : Un chapitre qui défile vingt mots-clés avec leur définition.*
- **MFT-1 · Première rencontre : un exemple résolu, pas un problème** : Montrer un cas concret résolu pas à pas sur les composants réels. Chaque pas affiche la règle qui le justifie. L'apprenant fait avancer. *Erreur type : Huit puces de règle, puis « À vous : battez cet ennemi. »*
- **MFT-2 · Estomper le guidage** : Exemple complet, puis exemple dont l'apprenant fait le dernier pas, puis les deux derniers, puis un cas seul. *Erreur type : Trois exemples entièrement guidés, puis un test final sans filet. Ou l'inverse : un panneau qui dicte chaque geste jusqu'au bout.*
- **MFT-3 · Chaque règle du noyau est exécutée une fois sans aucun guidage** : Avant la fin d'Apprendre, l'apprenant applique chaque règle du noyau dans un cas où rien ne lui indique quoi faire. *Erreur type : « Le panneau de droite vous guide » sur tous les exercices, sans exception.*
- **MFT-4 · Faire rappeler, pas relire** : Chaque règle du noyau revient dans au moins deux questions ultérieures, texte masqué. Préférer la production (« Que pouvez-vous faire ici ? », « Quel est le pas suivant ? ») à la reconnaissance. *Erreur type : Un encadré « À retenir » en fin d'étape. Ou trois questions posées sous le texte qui contient leurs réponses.*
- **MFT-5 · Tester ce qui se fait à la table, dans le format de la table** : Une question est une situation : « Vous faites 3, deux couloirs 3 adjacents sont vides : que faites-vous ? ». Inclure des tâches de production : lister toutes les actions permises dans un état donné ; dire ce qu'il reste à faire en fin de tour. *Erreur type : « Combien de faces a le dé Bruit ? »*
- **MFT-6 · QCM : des distracteurs qui sont des erreurs réelles** : Chaque mauvaise réponse est une erreur que des joueurs commettent (convention du genre, FAQ, cas frontière). Jamais d'option absurde. Après la réponse, juste ou fausse, afficher la règle. *Erreur type : « Oui / Non / Seulement les jours pairs ».*
- **MFT-7 · Feedback : dire la règle, pas seulement « faux »** : Après une erreur : la bonne réponse, la règle qui s'applique en une ou deux phrases, le nom du piège s'il est connu ; puis un cas voisin plus tard. Après une réussite : confirmer par la règle en une ligne. Le feedback porte sur la tâche, jamais sur la personne. *Erreur type : « Raté ! Réessayez. », ou « Bravo, vous êtes un stratège né ! »*
- **MFT-8 · Faire s'engager sur une réponse avant de la donner, quand elle se raisonne** : Pour un piège, demander une prédiction (choisir, placer, saisir) avant de révéler la règle. *Erreur type : « Devinez combien de cartes on pioche » en ouverture d'étape.*
- **MFT-9 · Un « pourquoi » ciblé, pas à chaque étape** : Sur les règles dont la logique compte, poser une question d'explication : « Pourquoi une Parade 3 ne sert-elle à rien ici ? », avec choix ou révélation. *Erreur type : Un champ « Expliquez avec vos mots » à chaque écran, sur téléphone.*
- **MFT-10 · Varier les cas** : Chaque règle du noyau est pratiquée sur au moins trois cas qui diffèrent en surface (autres cartes, autres valeurs, autre position), dont un à la frontière (EXC-6). *Erreur type : Le même ennemi aux mêmes valeurs dans l'exemple, le mini-jeu et le quiz.*
- **MED-1 · Texte et image ensemble, dans le même écran** : L'explication est posée sur l'image ou juste contre elle. Sur téléphone, le schéma et son commentaire tiennent dans une hauteur d'écran, sans défilement. *Erreur type : Un bloc de texte, puis le schéma plus bas. « Voir le schéma ci-dessus. »*
- **MED-2 · Retirer ce qui ne sert pas la règle** : Dans un écran de règle : pas d'illustration d'ambiance, pas d'anecdote, pas d'animation de fond. Pas non plus la même information dite trois fois (texte, légende, bulle). *Erreur type : Une créature menaçante en bandeau de chaque écran.*
- **MED-3 · Montrer où regarder** : Mettre en évidence la zone concernée du plateau ou de la carte, atténuer le reste. Recadrer plutôt que redessiner. *Erreur type : Le plateau entier, et un paragraphe qui commence par « En bas à gauche… ».*
- **MED-4 · Des séquences que l'apprenant fait avancer, pas d'animation automatique** : Montrer un tour ou une résolution image par image, un pas par appui. Ni lecture automatique, ni narration audio imposée. *Erreur type : Vingt secondes d'animation d'un tour complet, sans pause possible.*
- **MED-5 · Simulateur : prédire d'abord, voir ensuite** : L'apprenant s'engage sur une prédiction avant que le simulateur résolve. Le simulateur affiche chaque règle appliquée. Un bouton génère une nouvelle situation. *Erreur type : « Lancer le dé », le résultat s'affiche, l'apprenant relance.*
- **MED-6 · Mini-jeu : la mécanique du mini-jeu est la règle** : Ce qui fait gagner le mini-jeu est l'application correcte de la règle visée, dans un état qui ressemble à la partie. Le score mesure l'exactitude, rien d'autre. *Erreur type : Un jeu de mémoire sur les icônes. Un chronomètre qui récompense la vitesse. Un mini-jeu qui exige une règle pas encore vue.*
- **DUR-1 · Espacer à l'intérieur du tutoriel** : Chaque règle du noyau revient dans une question trois à cinq étapes plus loin, puis en fin de bloc, puis à l'ouverture du bloc suivant. *Erreur type : Toutes les questions sur une règle juste sous son énoncé, puis plus jamais.*
- **DUR-2 · Ouvrir chaque reprise par un rappel** : Quand l'apprenant revient, commencer par trois à cinq questions sur les blocs déjà faits. Une réponse fausse renvoie à l'étape concernée. Le rappel peut être passé. *Erreur type : « Reprendre à l'étape 14 », sans rien d'autre.*
- **DUR-3 · Prévoir des points d'arrêt et dire qu'ils sont utiles** : En fin de bloc, proposer de s'arrêter là et dire en une ligne que revenir le lendemain consolide. Inviter à jouer une première partie dans les jours qui suivent la fin du tutoriel. *Erreur type : « Encore douze étapes ! » pour pousser à tout finir d'une traite.*
- **DUR-4 · Entrelacer les règles qui se confondent, après les avoir apprises séparément** : Repérer les paires confondables (deux types d'attaque, deux icônes voisines, deux dés). Les enseigner chacune dans sa propre étape, puis proposer des cas mêlés où l'apprenant doit d'abord reconnaître quelle règle s'applique. *Erreur type : Un « quiz mixte » qui tire des questions au hasard dans tous les chapitres. Bonnes paires : Tir (dans une salle) et Rafale (dans un couloir) à Nemesis ; Attaque à distance et Attaque de siège à Mage Knight.*
- **DUR-5 · Un parcours de reprise pour qui revient après des mois** : Une entrée « Je connais déjà, je reviens » : dix à quinze situations couvrant le noyau et les pièges. Chaque échec ouvre la seule étape concernée. Une version courte « Avant de jouer » : le squelette du tour et les trois à cinq pièges, sous forme de questions. *Erreur type : Imposer les vingt-cinq étapes à qui revient. Ou n'offrir que la fiche : la relire donne l'impression de savoir sans vérifier les pièges.*
- **MET-1 · Ne jamais valider sur déclaration** : Une étape se valide par une réponse ou un geste correct. Aucun bouton « J'ai compris », aucune question « Est-ce clair ? ». *Erreur type : « J'ai compris, suivant. »*
- **MET-2 · Mesurer après un délai, pas à chaud** : Le contrôle qui compte a lieu plusieurs étapes plus loin ou à la séance suivante. Les questions posées juste sous le texte vérifient la compréhension : utiles, mais à nommer ainsi. *Erreur type : Un chapitre marqué « validé », ou un titre « Vérifiez que c'est acquis », après trois questions posées sous les puces.*
- **MET-3 · Un critère par règle, pas par temps passé** : Une règle du noyau est tenue pour acquise quand elle a été rappelée correctement, sans indice, lors d'au moins deux séances distinctes. L'appli suit ce décompte et repropose les règles manquées. *Erreur type : « 12 chapitres validés sur 30 » pour seul indicateur.*
- **MET-4 · Finir Apprendre par un tour complet sans aide** : Dernière épreuve : un tour ou une manche entière, sans guidage, fiche autorisée. Afficher le résultat règle par règle et les étapes à revoir. *Erreur type : « Félicitations, vous savez jouer ! » après le dernier quiz.*
- **MET-5 · Dire ce qu'il est inutile de retenir** : Marquer explicitement la référence : « Inutile de retenir ce tableau : il est sur la fiche, bloc Combat. » *Erreur type : Tout présenté avec le même poids, du nombre de manches au coût de chaque terrain.*
- **MOT-1 · Atteindre vite un premier tour joué** : L'apprenant joue un tour complet simplifié dans les dix premières minutes. *Erreur type : Quarante minutes de règles avant de toucher à quoi que ce soit.*
- **MOT-2 · Laisser la main, avec un chemin conseillé** : L'apprenant peut passer, revenir, choisir son bloc. Le chemin conseillé reste le défaut, et ce que coûte un saut est dit en une ligne. *Erreur type : Des verrous sur les chapitres. À l'inverse, un sommaire sans ordre conseillé.*
- **MOT-3 · Dire à quoi sert chaque exercice à la table** : Une ligne avant un exercice exigeant : « À la table, personne ne vous proposera trois réponses : ici, vous cherchez seul. » *Erreur type : Une question de rappel sans explication, vécue comme une interrogation surprise.*
- **MOT-4 · Une progression honnête, pas de récompenses décoratives** : Afficher ce qui reste, le temps estimé, la maîtrise par règle. Par défaut : ni points, ni badges, ni séries, ni confettis. *Erreur type : « Série de 5 jours ! » sur un tutoriel qu'on ouvre deux fois.*
- **MOT-5 · Viser la réussite avec effort** : Des exercices que l'apprenant réussit le plus souvent, mais pas sans réfléchir. Indices à la demande, en deux niveaux : rappel de la règle, puis pas suivant. *Erreur type : Une question piège sur une règle jamais vue. À l'inverse, une question dont la réponse se devine sans avoir lu.*
- **EXP-1 · Un défi d'entrée par bloc** : En tête de bloc, un cas facultatif : « Vous connaissez déjà ? Essayez. » Réussi : le bloc est tenu pour connu et l'apprenant ne voit que ses pièges. Manqué : parcours normal, sans commentaire. *Erreur type : Un interrupteur « Débutant / Expert » au démarrage, sur simple déclaration.*
- **EXP-2 · S'appuyer sur ce que les joueurs du genre savent, et marquer les écarts** : Une note brève : « Comme dans la plupart des jeux de pose d'ouvriers… » ou « Contrairement à… ». Toujours en complément, jamais comme seule explication. *Erreur type : « Ça marche comme à Dominion. »*
- **EXP-3 · Deux densités, jamais une version moyenne** : Apprendre est écrit pour le novice. L'aide-mémoire et le parcours de reprise (DUR-5) servent celui qui sait. Ne pas chercher un texte unique pour les deux. *Erreur type : Raccourcir les étapes d'Apprendre « pour ne pas lasser les habitués ».*
- **ENT-1 · S'entraîner n'introduit aucune règle** : Chaque cas porte l'étiquette des règles qu'il exerce, toutes vues dans Apprendre. Le feedback renvoie à l'étape d'origine. *Erreur type : Une extension ou un cas de FAQ inédit glissant dans un scénario d'entraînement.*
- **ENT-2 · Des cas complets et mêlés, l'aide seulement à la demande** : Proposer : « Que pouvez-vous faire ici ? », des tours entiers, la fin de tour avec son entretien, le tour de l'adversaire automatisé, les cas frontière, les paires confondables (DUR-4). Aucun indice spontané. Si le simulateur simplifie le jeu, l'écrire à l'écran. *Erreur type : Un mode libre où l'on ne combat qu'un ennemi à la fois, sans dire que le jeu réel en permet plusieurs.*
- **ENT-3 · « Trouvez l'erreur », avec parcimonie** : Montrer un tour joué qui contient une erreur connue (un piège) et demander laquelle. Toujours afficher ensuite la version corrigée. *Erreur type : Un exemple faux montré à un novice qui n'a pas encore vu la version juste.*
- **ENT-4 · Avec la boîte : faire manipuler** : Offrir une variante « sur la table » : « Posez…, piochez…, que faites-vous ? », avec autocontrôle. Toujours doublée d'un équivalent sans boîte. *Erreur type : Un exercice impossible sans la boîte.*
- **FIC-1 · La fiche est un index de situations, pas un résumé du livret** : Suivre l'ordre du tour. Chaque entrée commence par ce que le joueur observe : « Quand… », puis l'action. Employer les termes et les icônes du jeu. *Erreur type : Les titres du livret, avec trois lignes de résumé sous chacun.*
- **FIC-2 · En haut, ce qui s'oublie** : D'abord le squelette du tour et les étapes sans signal (CIB-3). Puis les tableaux. Puis les cas rares. La mise en place à part, en liste à suivre : une action par ligne. *Erreur type : L'entretien de fin de tour en petits caractères au verso.*
- **FIC-3 · Rien qui demande une lecture suivie** : Fragments, tableaux, une ligne par entrée. Ni explication, ni thème. Lisible posée sur la table, imprimable en noir sur blanc. *Erreur type : Un paragraphe rédigé par phase.*
- **FIC-4 · Concevoir la fiche avec Apprendre, et la montrer dans le tutoriel** : Chaque règle classée « référence » a son renvoi dans Apprendre : « Sur la fiche, bloc Combat. » L'épreuve finale (MET-4) se joue fiche en main. *Erreur type : Une fiche découverte le soir de la partie.*
