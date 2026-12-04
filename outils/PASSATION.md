# Passation : prochain chat sur le site Less Rules, More Play (écrite le 03/12/2026, 22 h 35)

À lire avec `CLAUDE.md` (il suffit pour travailler ; ses entrées datées du 03/12/2026 en fin de fichier décrivent la journée).
Avant de toucher à un tutoriel : `outils/PEDAGOGIE.md`. Préférences de Paul : celles de sa mémoire (vouvoiement partout, pousser sur `main` sans demander, avis franc, etc.).

## Où on en est (03/12/2026, 22 h 35)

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
- **Aide de jeu de la boîte (une seule face, photo du 04/12, 12 h 45)** : elle imprime la définition de « Votre Réseau » et des « Lieux reliés », les sources de charbon
  (Mine reliée la plus proche ; Marché si relié à un Marchand), de fer (n'importe quelle Usine sidérurgique ; Marché ; aucune Liaison nécessaire) et de bière
  (vos Brasseries reliées ou non ; Brasserie adverse reliée ; case du Marchand relié, seulement en Vente), les étapes des six actions, cartes Industrie / Lieu,
  une tuile par joueur et par lieu aux canaux, les deux remplacements, « Emprunt : 30 £, reculer de 3 Niveaux, à la plus grande valeur de ce Niveau »,
  Prospection interdite avec un Joker en main, 2 Liaisons ferroviaires : bière d'une Brasserie. **Donc, règle de Paul : aucune question de récitation sur ces points ;
  questions de situation, extrait de l'aide de jeu rappelé à l'écran** (proposé dans le plan, à valider). Elle écrit « marqueur de revenus » et « ère » : garder les mots du livret.
- Fins de chapitre, choix de Paul : **quiz de décisions dessinées, plus deux vrais mini-jeux** (acheminer du charbon, vendre avec de la bière).
- **Plan soumis, en attente de sa validation** : Claude Doc « Brass Birmingham · plan du tutoriel » (https://claude.ai/artifact/DJSTvdpwG4MJFCjKNdKXgm) :
  7 chapitres, 35 étapes, tour montré (Mine de charbon à Dudley, canal Dudley-Birmingham, Usine sidérurgique), 18 bons réflexes, huit points à valider
  (dont l'identité proposée : `brass-birmingham`, `bb`, cuivre `#e0893a`, Playfair Display, thème sombre). **Rien n'est construit, aucune appli créée.**

## Points ouverts avec Paul

- Mini-jeu 5.6 de Spirit Island : ses deux choix de simplification (ci-dessus) attendent son avis.
- Fiche Spirit Island, verso : la tournure de Paul « une terre sur laquelle une Présence à vous est présente » répète « présent » ; j'ai proposé
  « une terre où se trouve l'une de vos Présences », sans rien changer. Ses corrections sont dans `outils/spirit-island-fiches/fr/` mais **pas reportées
  dans le Design** (https://claude.ai/artifact/Br3dFdQRCzB9WdfrmWKynf) : s'il retouche la fiche dans le Design, repartir de sa version, puis `pdf.py` et `seo.py`.
- Kingdom Come et Greenwood : avis donnés (pas de tutoriel pour Kingdom Come ; Greenwood demande un livret VF qu'il n'a pas), sans réponse.
