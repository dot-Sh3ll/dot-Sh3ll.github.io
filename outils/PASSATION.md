# Passation : prochain chat sur le site Less Rules, More Play (écrite le 11/12/2026, 12 h)

À lire avec `CLAUDE.md` (il suffit pour travailler ; ses dernières entrées décrivent le guide Ark Nova et les retouches de l'accueil du 11/12/2026).
Avant de toucher à un tutoriel : `outils/PEDAGOGIE.md` ; à « Expliquer le jeu » : `outils/EXPLIQUER.md`. Préférences de Paul : celles de sa mémoire
(vouvoiement partout, pousser sur `main` sans demander, avis franc, phrases avec du liant, pas de point-virgule, points d'exclamation bienvenus).

## État au 11/12/2026, midi : guide Ark Nova en ligne et annoncé, plus rien de prévu

- **Guide de stratégie Ark Nova en ligne (FR, EN)** : 7 chapitres, 15 étapes, quiz de mi-parcours (fin du chapitre 3, 5 questions) et quiz final (8 questions).
  Synthèse de cinq posts de joueurs (BGG et Reddit) et de l'expérience de Paul ; crédits en bas de page comme Nemesis (texte de Paul). Police Bitter, vert émeraude, code `an`.
  Noms français tirés du fichier de cartes VF de Paul (`Ark_Nova_Mondes_marins_cartes_stats_FR.ods`, non versé au dépôt). Plan : Claude Doc https://claude.ai/artifact/TvWbL7QFyo3r7BK6ZUNKxr
  (il annonce 18 étapes, la version en ligne en a 15 : chapitre 5 réduit à une étape « Maîtriser la pause », 3.2 fondu dans 3.1, 4.3 dans 2.2, 6.1 dans 6.2).
- **Moteur des guides** (Twilight Struggle, Pax Pamir, Ark Nova, copié dans les trois `page.html`) : accepte désormais plusieurs quiz (`quiz:"clé"` sur une étape,
  `GUIDE.quizzes`) ; seul le quiz final (étape `quiz`) ouvre l'encart de fin.
- **Accueil** : accroche « Apprenez à jouer *en jouant*. » (tutoriels + guides de stratégie), menu « Tous les jeux » par ordre alphabétique, « Quoi de neuf » sans dates
  (entrée Ark Nova en tête), plus de date d'ajout sous les cartes (seulement « Mis à jour le … »).
- **Publications BGG et Reddit d'Ark Nova** rédigées (avec un paragraphe « Why a website and not one big post here? ») : Paul les a postées. Il répond lui-même aux commentaires ;
  une réponse lui a été proposée le 11/12 pour un commentaire qui relevait l'usage de l'IA (réponse : l'IA aide à construire le site, la stratégie vient de ses parties et des joueurs crédités).

## Nouvelle direction dans les applis (11/12/2026, soir) : sept applis converties, trois à faire

- Validée par Paul sur maquette (https://claude.ai/artifact/Jn1cyrscBeRsADy6FXB1Es) et poussée : Brass Birmingham, Spirit Island, Nemesis, Puerto Rico, Ark Nova, Twilight Struggle, Pax Pamir.
  Mécanique et recette : `CLAUDE.md`, « Applis dans la direction « L'étagère » » (`LIVRE` de `chrome.py`, `outils/site/livre.py`, section `body.livre` de `commun/composants.css`).
- **À faire : Imperium, Mage Knight, Aeon's End.** Leurs pages ont un en-tête et un thème propres (`theme.py`, palettes `outils/site/themes/<code>.css`) : il faut d'abord leur donner
  `.apphead .in` + `.title` + `.lrmp-onglets` (ou adapter la section `body.livre`), puis poser le compagnon de Mage Knight, le solo d'Imperium et les outils d'Aeon's End sur le tapis,
  avec les sous-onglets en étiquettes sur une planche de bois (planche « Outils » de la maquette). Livre Outils : `LIVRE[...]="outil"` (Aeon's End).
- Questions posées à Paul, sans réponse : texte courant en Barlow ou police de chaque appli (gardée pour l'instant) ; Mage Knight et Aeon's End sombres (tapis) par défaut ?
- Demandes de Paul du même soir, faites : post-it « Bon réflexe » centré, tasse d'origine gardée dans la barre, autocollant « Mis à jour » sans date sur les couvertures de l'accueil.

## Points ouverts (11/12/2026)

- Guides : « 1 bonnes réponses sur 5 » au singulier (`q_score` des `i18n` des trois guides, pas d'accord du nombre) : à corriger si Paul le remarque ou le demande.
- **Fiche A5 du guide Twilight Struggle** : demandée par Paul, pas faite (la dessiner d'abord dans un artefact Design et la lui montrer).
- Twilight Struggle : orthographe exacte du livret (« Élection », « Instabilité sud-africaine ») et placement soviétique à 9 points au lieu de 6 : questions posées, sans réponse.
- Pax Pamir : anglais de ma traduction, « East India Company » à confirmer.
- Prochain jeu : « À venir » dit toujours « Le prochain jeu est en cours de réflexion. » ; rien de décidé.

## Recette des guides de stratégie (suivie pour Ark Nova)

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
  4. `build.sh` = `python3 outils/site/assembler.py ark-nova` ; carte de l'accueil `carte.json` (étiquette « Guide de stratégie ») puis `accueil.py appli` ; `--jeu-an` dans
     `commun/tokens.css` et la carte de `index.html` aux bonnes couleurs (pour Pax Pamir, la règle `.pp{--accent;--c1;--c2}` d'`index.html` a dû être corrigée à la main).
  5. Lien Ludum dans `JEUX` de `commun/soutien.js` (page produit Ark Nova sur ludum.fr, à trouver), mention légale de l'accueil (`index.html` FR et EN, `ACCUEIL` de `seo.py`),
     `python3 outils/site/stockage.py --maj` (clés `an-guide`, `an-theme`), `seo.py`, `verifier.py`, test Playwright (FR, EN, 1280 et 390 px, toutes les étapes et le quiz),
     entrée « Quoi de neuf » (texte à soumettre à Paul), table des applis de `CLAUDE.md`.
- **Source** : le guide se fait **d'après un document de Paul** (pour Twilight Struggle : son PDF ; pour Pax Pamir : photos de son résumé signé Shell). Le lui demander
  s'il ne l'a pas joint. Ne rien inventer de stratégie : mes ajouts se signalent. **Noms de cartes : vérifier l'anglais et le français sur une liste ou un livret**
  (pour Twilight Struggle, mes noms de mémoire étaient faux en français : Paul a fourni le livret de cartes, et twilightstrategy.com pour l'anglais).
- Quiz : environ huit questions, de ma rédaction, tirées du guide, poussées sans relecture (Paul corrige en ligne). Pas de question dont la réponse va de soi.

## Points ouverts sur les guides (11/12/2026)

- **Fiche A5 du guide Twilight Struggle** : demandée par Paul, pas faite. La dessiner d'abord dans un artefact Design, d'après le gabarit des fiches, et la lui montrer avant le site.
- Twilight Struggle : orthographe exacte du livret ou non (« Élection » avec accent, « Instabilité sud-africaine » au lieu de « Instabilité Sud Africaine ») : question posée, sans réponse.
  Placement soviétique : le guide additionne 9 points (3 RDA + 4 Autriche + 2 Yougoslavie) alors que l'URSS en pose 6 : laissé tel quel, signalé, sans réponse.
- Pax Pamir : anglais de ma traduction, « East India Company » à confirmer.
- Publications BGG des deux guides rédigées pour Paul (11/12) ; il répond lui-même aux commentaires (réponse proposée : le résumé est sur BGG en français depuis des années,
  le site en fait un parcours avec un quiz final pour retenir).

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

## Ensuite

1. **Brass Birmingham**, prochain jeu (Paul a la boîte). Lui demander le livret de règles VF et des photos du matériel ; puis plan du tutoriel
   dans un Claude Doc, à faire valider avant de construire (procédure « Ajouter un jeu » de `CLAUDE.md`, modèle de plan : celui de Spirit Island).
   Les exercices de fin de chapitre : **demander à Paul** s'il veut des quiz de décisions dessinées (comme Spirit Island) ou des mini-jeux (comme 5.6),
   au lieu de supposer ; il a retiré le mini-jeu du chapitre 2 mais demandé celui du 5.6.
2. **Durée d'« Expliquer le jeu » de Spirit Island** (`ex_duree`) : quand Paul aura fini sa relecture et donné la durée.
3. **Tri des 20 schémas restants** (interactif ou fixe) : liste avec une recommandation pour chacun, à soumettre à Paul.
4. **Anciennes fiches au gabarit** : Mage Knight FR (PDF d'images, 4 Mo), Imperium (bleu au lieu du corail), Puerto Rico (polices).
5. **Vers le 24/12/2026** : relire les clics GoatCounter d'achat (`clic-achat-sommaire-…`, `-fin-…`, `-epreuve-…`) et proposer l'emplacement à garder ;
   relire aussi la couverture Search Console.
6. Spirit Island en vrai français le jour d'une boîte VF : 9 photos listées dans `CLAUDE.md`.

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
