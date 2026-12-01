# Passation : chantier « Expliquer le jeu » (Mage Knight, Puerto Rico, Imperium)

Écrit le 01/12/2026, pour la session qui reprendra ce chantier. À lire avec `CLAUDE.md` (sections « Mode « Expliquer le jeu » »
et « Ton et rhétorique ») et `outils/PEDAGOGIE.md`. Modèle validé et en ligne : **Nemesis** (`outils/nemesis/contenu/<langue>/expliquer.js`).

## Le but

Un fil rouge pour la personne qui explique le jeu à la table : une dizaine d'écrans, le résumé du tour (`aide`), puis « Pour plus tard »
(`plus`). Boutons : Précédent, Suivant, Plein écran ; flèches du clavier. L'onglet « Expliquer le jeu » existe déjà dans les trois applis,
mais affiche « Section en chantier » (`EXPL.chantier`, en fin de `expliquer.js`) tant que Paul n'a pas validé. Retirer `EXPL.chantier`
(FR et EN) = mise en ligne. Les annonces publiques (accueil « À venir », messages Reddit et BGG du 01/12/2026) le présentent comme « coming soon ».

## Méthode (imposée par Paul)

1. **Un jeu à la fois.** Ordre proposé : Mage Knight (Mission de Reconnaissance), puis Puerto Rico, puis Imperium. Demander à Paul s'il préfère un autre ordre.
2. **Seules sources : le tutoriel et l'aide-mémoire de l'appli** (`contenu/<langue>/chapitres.js`, `parcours.js`, aide-mémoire). Rien de la mémoire,
   rien d'un autre site. Chaque phrase vérifiée contre un point de règle du tutoriel ; les tutoriels ont été refaits le 01/12/2026 (lots 3 et 4) :
   reprendre leur vocabulaire exact (« Limite de cartes en main » pour Mage Knight, noms du matériel avec majuscule, etc.).
3. **Appliquer le ton dès le premier brouillon** (`CLAUDE.md`, « Ton et rhétorique ») : deux voix (`dire` = l'oral, `html` = mots-clés), oral et
   complice, suspense et révélations (semer tôt, payer plus loin), différer sans culpabiliser (tout ce qui est différé va dans `plus`, avec
   son déclencheur en jeu), encadrés courts et parlés, un piège = une erreur que les joueurs font vraiment, verbes et quantités exacts.
4. **Fil des 10 écrans** : but → matériel → rythme → tour → menaces → fin, adapté au jeu.
5. **Relecture de Paul écran par écran sur captures** avant toute mise en ligne :
   `python3 outils/site/expliquer.py <dossier> --fr --theme clair` (le script contourne `EXPL.chantier`), puis envoyer les planches
   `planches/fr-clair-*` ; corriger ; recommencer jusqu'à validation. Puis traduire en anglais et vérifier le rapport (anglais complet, aucun débordement).
6. **Durée** : une fois validé, proposer la ligne « Durée estimée de l'explication : environ N minutes » (clé `ex_duree` des `i18n` + `<p class="lrmp-ex-duree">`
   dans `page.html`, comme Nemesis), avec la durée donnée par Paul.
7. Mise en ligne : retirer `EXPL.chantier`, `build.sh`, `seo.py`, `verifier.py`, pousser ; entrée « Quoi de neuf » proposée à Paul (texte à valider),
   « À venir » mis à jour.

## État des brouillons (01/12/2026)

| Appli | Fichier | État |
|---|---|---|
| Mage Knight | `outils/mage-knight/contenu/<langue>/expliquer.js` | 10 écrans au format Nemesis, avec `dire` (Mission de Reconnaissance, vos cartes font tout, le mana, votre tour, se déplacer et explorer, le combat en quatre phases, Blessures/Repos/Soin, interagir et recruter, monter de Niveau…). **FR seulement : l'`en` est une copie du français à traduire.** Écrit avant les consignes de ton et avant la refonte du tutoriel : à reprendre. |
| Puerto Rico | `outils/puerto-rico/contenu/<langue>/expliquer.js` | 10 écrans au format Nemesis, avec `dire` (Puerto Rico en une phrase, votre domaine, cinq marchandises, choisir un personnage, Paysan et Recruteur, Bâtisseur, Producteur et Marchand, Capitaine…). **FR seulement, `en` = copie du français.** À reprendre avec le ton et le vocabulaire du tutoriel refait. |
| Imperium | `outils/imperium/contenu/<langue>/expliquer.js` | **Ancien format** (tableau `SL` de couples [titre, html], sans `dire`), FR et EN. À réécrire au format `{t, dire, html, piege, pl}` ; les anciens écrans servent de matière, pas de modèle. |

Relecture précédente des brouillons : Claude Doc « Expliquer le jeu · écrans à relire » (https://claude.ai/artifact/9Q1c8epAcy8n7Ut9qMpj6S),
antérieure aux consignes de ton.

## Plein écran : réglé le 01/12/2026

Accord de Paul sur captures avant / après. En plein écran, `ajuster()` (dans `outils/site/partage/expliquer.js`) resserre le contenu de la carte par pas
de 4 % (variable `--ex-z`, propriété `zoom`, plancher 76 %) tant que la boîte dépasse l'écran ; les boutons gardent leur taille. Les quatre applis sont
reconstruites, rapport sans débordement. Si un nouvel écran descend sous 80 % en 1366×768, raccourcir d'abord sa phrase à dire. Constat d'origine ci-dessous.

## Constat d'origine (26/11/2026), pour mémoire

En plein écran 1366×768, certaines boîtes dépassent l'écran (constat du 26/11/2026) : Nemesis sur les écrans 3, 5, 6, l'aide-mémoire et
« Pour plus tard » (jusqu'à 122 px, boutons hors de l'écran) ; Mage Knight sur l'aide-mémoire et « Pour plus tard » ; Imperium sur
l'aide-mémoire (9 px). Rien en 1920×1080 ni sur téléphone. Le moteur est commun (`outils/site/partage/expliquer.js` et `expliquer.css`,
insérés par `<!--PARTAGE:…-->` dans chaque `page.html`) : **montrer les captures à Paul avant d'y toucher**, puis reconstruire toutes les
applis concernées. Relancer `expliquer.py` pour un constat à jour.

## Format d'un écran (rappel)

`const EXPL={ui, ecrans:[{t, dire, html, piege, pl}], aide, plus}` ; mises en page disponibles dans `html` : `big1`, `duo`, `trio`, `quad`,
`flow`, `ol.steps` (`ol.steps etiq` + `data-l="…"`), `ex-cadre` + `h4`, `tags`, deuxième encadré `<div class="ex-piege"><b>Titre</b><p>…</p></div>`.
`plus` : liste de `[quoi, quand]`. Vouvoiement de la tablée partout ; `python3 outils/site/vouvoiement.py scan <fichiers>`.
