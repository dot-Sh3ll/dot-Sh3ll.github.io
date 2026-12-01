# Passation : chantier « Expliquer le jeu » (Mage Knight, Puerto Rico, Imperium)

Écrit le 01/12/2026, mis à jour le même jour après Mage Knight, pour la session qui reprendra ce chantier. À lire avec `CLAUDE.md` (sections « Mode « Expliquer le jeu » »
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
| Mage Knight | `outils/mage-knight/contenu/<langue>/expliquer.js` | **En ligne depuis le 01/12/2026 (FR, EN)**, corrigé deux fois par Paul après lecture en ligne : 11 écrans, 15 entrées « Pour plus tard », durée « environ 10 minutes » (`ex_duree`). **C'est le modèle le plus récent du ton de Paul : le lire avant d'écrire un autre jeu.** |
| Puerto Rico | `outils/puerto-rico/contenu/<langue>/expliquer.js` | **En ligne depuis le 01/12/2026 (FR, EN)**, corrigé par Paul après lecture en ligne (écrans 1 à 8), durée « environ 8 minutes », accueil à jour (« Quoi de neuf », « À venir » = Imperium seul). Publications Reddit / BGG de Puerto Rico : à mettre à jour quand Paul les collera. Vocabulaire tranché par Paul le 01/12/2026 : « personnage » partout en français, à l'oral comme à l'écran, comme dans le tutoriel (« à tour de rôle » reste) ; l'anglais garde « role », le mot du tutoriel anglais. |
| Imperium | `outils/imperium/contenu/<langue>/expliquer.js` | **Validé par Paul le 02/12/2026 (« nickel ») après une série de corrections, accueil à jour ; durée « environ 8 minutes » (`ex_duree`, 02/12/2026). Restent ses publications Reddit / BGG.** **En ligne depuis le 01/12/2026 (FR, EN)**, réécrit au format `{t, dire, html, piege, pl}` : 11 écrans, 15 entrées « Pour plus tard », pièges tirés de `PARC.e[…].p`. Poussé avant relecture à la demande de Paul (« pour que je puisse corriger ») : restent ses corrections, la durée, puis l'accueil (« Quoi de neuf », « À venir »), **seulement après sa validation**, et ses publications Reddit / BGG. En plein écran 1366×768, les écrans 6 et 11 sont à 80 % : raccourcir la phrase à dire si une correction les allonge. |

Relecture précédente des brouillons : Claude Doc « Expliquer le jeu · écrans à relire » (https://claude.ai/artifact/9Q1c8epAcy8n7Ut9qMpj6S),
antérieure aux consignes de ton.

## Ce que les corrections de Paul sur Mage Knight ont appris (01/12/2026) : à appliquer dès le premier jet

Paul a validé le premier jet sur captures (« c'est bon pour moi »), puis a dicté deux séries de corrections **après l'avoir lu en ligne**. Prévoir ce
deuxième temps : pousser vite, puis corriger. Ses dictées contiennent la ponctuation à voix haute (« deux points », « virgule ») et des hésitations
(« un point, 2 points ») : les interpréter, ne jamais écrire une quantité que le tutoriel ne donne pas, et lui signaler chaque interprétation.

- **`dire` explique au futur, à la tablée** : « Pendant votre tour, vous pourrez faire deux choses : … », « il vous en coûtera plus ou moins… »,
  « Sachez que… », « Comme vous vous en doutez, … », « Eh oui, … Mais rassurez-vous, ça ne change pas grand-chose : je vous en parlerai pendant la partie. »
- **Énumérer** : « Il y a trois moyens d'avoir du mana : … ; ou bien … ; ou bien encore … ».
- **Justifier une règle par le thème** quand c'est possible : « Débarrasser une région de ses ennemis errants augmente votre Réputation : les Villages sont
  toujours heureux de se sentir un peu plus en sécurité. »
- **Rien qui date ou situe la soirée** (« Ce soir, on joue… » retiré). L'écran de fin de partie dit ce qui déclenche la fin en général, avec des exemples,
  et ce qui se passe si l'objectif n'est pas atteint.
- **Les calculs et les détails d'exécution sont différés** : « Dégâts et Blessures sont deux choses différentes. Le petit calcul…, je vous l'expliquerai le
  moment venu. » → entrée dans `plus`. De même l'activation des Unités, le Soin d'une Unité. Une précision comme « appliquée une seule fois par tour » sort de l'écran.
- **Encadrés = la règle dite simplement**, pas un exemple chiffré : « Si vous ne parez pas totalement une attaque, vous prenez l'intégralité de ses Dégâts.
  C'est tout ou rien. » Si l'encadré dit l'essentiel, pas de ligne « Ce qu'il faut retenir ».
- **Écran allégé** : deux ou trois cases au plus, à l'infinitif et sans pronom flou (« égaler ou dépasser l'Attaque de l'ennemi », pas « son Attaque »).
- **Verbes du jeu** : « recruter » (pas « convaincre »), « acheter des soins » (pas « payer du Soin »), « Au Niveau 1, vous ne pouvez recruter qu'une seule Unité ».
- **Déroulé du tour sur une ligne** : `<div class="flow ligne">` (ajouté au moteur ; repasse sur plusieurs lignes sur téléphone).
- **Durée** : Paul la donne après lecture en ligne (Mage Knight : 10 minutes pour 11 écrans ; Nemesis : 8 pour 10).
- **Corrections de Paul sur Imperium (02/12/2026)** : il signale toute phrase qui lui fait se poser une question de règle (« si je me pose la question, c'est que ce n'est pas clair ») : y répondre, puis le dire à l'écran. Cas vus : une capacité Épuiser coûte-t-elle une Action ? (non : jetons séparés) ; prend-on librement au Marché ? (non : les cartes, ou l'ordre Recherche) ; « à chaque mélange » = à chaque tour ? (non : deck épuisé) ; Développements avant l'Avènement ? (non). Il préfère annoncer la suite sans promettre « tout de suite » (« dans le prochain écran », « je vous expliquerai plus tard ») et éviter un mot du jeu employé dans un autre sens (« zone de jeu » → « coin de table »).
- **Après la mise en ligne** : entrée « Quoi de neuf » (lien `…/#expliquer`), « À venir » sans le jeu fait, puis mise à jour des publications Reddit et BGG du
  jeu, que Paul colle dans la conversation : ligne « 🗣️ Teach the game » dans la liste, ligne datée « EDIT » en bas, coquilles corrigées, ses mots gardés.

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
