# Passation : prochain chat sur le site Less Rules, More Play (écrite le 03/12/2026, 17 h 10)

À lire avec `CLAUDE.md` (il suffit pour travailler ; ses entrées datées du 03/12/2026 en fin de fichier décrivent la journée).
Avant de toucher à un tutoriel : `outils/PEDAGOGIE.md`. Préférences de Paul : celles de sa mémoire (vouvoiement partout, pousser sur `main` sans demander, avis franc, etc.).

## Où on en est (03/12/2026, soir)

- **Spirit Island est en ligne, sans bêta** (FR, EN) : tutoriel de 7 chapitres (34 étapes), reprise « Vous avez déjà joué à ce jeu ? », rappels « Avant de continuer »,
  « Expliquer le jeu » (11 écrans, corrigés par Paul), aide-mémoire, **aide de jeu A5 recto verso** (`fiches/spirit-island-aide-de-jeu.pdf`, `spirit-island-game-aid.pdf`).
- Noms de cartes : **plus aucun nom anglais en français** ; mes traductions sont sans source française (à confirmer le jour où Paul a une boîte VF) : liste dans `CLAUDE.md`, entrée « noms français ».
- Accueil : carte Spirit Island au même niveau de détail que les autres ; « Quoi de neuf » : « Spirit Island arrive. » ; « À venir » : « Prochain jeu : Brass Birmingham. ».
- Publications Reddit et BGG : Spirit Island rédigée (Paul la poste) ; Imperium et Puerto Rico : faites. **Toute publication finit par**
  « If you found this post helpful, a thumbs up helps more players find it. Thanks! 👍 ». Liens vers l'accueil filtré (`https://lessrulesmoreplay.com/en/?jeu=si`).
- Worker Cloudflare de récupération : **abandonné** (plus personne ne passe par paulmoussard.com), ne plus le proposer.

## Demain (04/12/2026) : le chantier décidé par Paul

**Spirit Island : passer les consolidations des chapitres 2 à 6 au gabarit mini-jeu compact** (règle de Paul du 02/12 : modèle « Votre premier tour »
de Mage Knight, `mjHtml()` dans `outils/mage-knight/page.html` : une situation en deux phrases, un petit dessin, les cartes en main avec leur texte,
des gestes vérifiés, la règle au moment de l'erreur et à la réussite). Aujourd'hui ce sont des quiz de décisions sur un dessin (moteur `suite()`,
scènes `C3`, `C4`… de `outils/spirit-island/page.html`, textes `PARC.cs` et `PARC.cs.ps` de `contenu/<langue>/parcours.js`).
Plan proposé à Paul : **commencer par le chapitre 2** (`premier-tour` : choisir une Croissance, payer et jouer une carte, viser une terre à portée),
le lui montrer, puis les chapitres 3 à 6. Garder : terminé à 70 %, titres « À vous de jouer : … », compteur juste au-dessus de la question, carte de l'île
affichée dès qu'on parle de terres numérotées, rien à connaître par cœur de ce que le matériel affiche, défis d'entrée et reprise qui réutilisent ces consolidations
(`DEFI`, `RPSEL` : à adapter si le format change). Sauvegarde `si-tuto` : ne rien renommer.

**Fait le 03/12/2026 au soir : chapitre 2** (`mjTour`, `PARC.mj.ps` ; détail dans `CLAUDE.md`, dernière entrée Spirit Island). Montré à Paul : **attendre son avis avant les chapitres 3 à 6**.
Search Console (rapport de couverture du 30/11, joint par Paul) : 7 pages indexées, 28 non indexées, surtout « détectée, non indexée » ; le sitemap est à jour (32 adresses, Spirit Island compris), rien à corriger.

## Ensuite

1. **Brass Birmingham**, prochain jeu (Paul a la boîte). Lui demander le livret de règles VF et des photos du matériel ; puis plan du tutoriel
   dans un Claude Doc, à faire valider avant de construire (procédure « Ajouter un jeu » de `CLAUDE.md`, modèle de plan : celui de Spirit Island).
2. **Durée d'« Expliquer le jeu » de Spirit Island** (`ex_duree`) : quand Paul aura fini sa relecture et donné la durée.
3. **Tri des 20 schémas restants** (interactif ou fixe) : liste avec une recommandation pour chacun, à soumettre à Paul.
4. **Anciennes fiches au gabarit** : Mage Knight FR (PDF d'images, 4 Mo), Imperium (bleu au lieu du corail), Puerto Rico (polices).
5. **Vers le 24/12/2026** : relire les clics GoatCounter d'achat (`clic-achat-sommaire-…`, `-fin-…`, `-epreuve-…`) et proposer l'emplacement à garder.
6. Spirit Island en vrai français le jour d'une boîte VF : 9 photos listées dans `CLAUDE.md`.

## Points ouverts avec Paul

- Fiche Spirit Island, verso : la tournure de Paul « une terre sur laquelle une Présence à vous est présente » répète « présent » ; j'ai proposé
  « une terre où se trouve l'une de vos Présences », sans rien changer. Ses corrections sont dans `outils/spirit-island-fiches/fr/` mais **pas reportées
  dans le Design** (https://claude.ai/artifact/Br3dFdQRCzB9WdfrmWKynf) : s'il retouche la fiche dans le Design, repartir de sa version, puis `pdf.py` et `seo.py`.
- Kingdom Come et Greenwood : avis donnés (pas de tutoriel pour Kingdom Come ; Greenwood demande un livret VF qu'il n'a pas), sans réponse.
