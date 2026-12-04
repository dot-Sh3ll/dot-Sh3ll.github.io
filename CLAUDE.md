# CLAUDE.md : site Less Rules, More Play (lessrulesmoreplay.com)

Aides de jeu gratuites pour jeux de société experts : tutoriels interactifs, compagnons solo, fiches PDF à imprimer.
Site statique servi par GitHub Pages (branche `main`, domaine `lessrulesmoreplay.com` dans `CNAME`, DNS chez OVH).
Ancien domaine `paulmoussard.com` (changement d'adresse fait dans Search Console le 26/11/2026) (enregistré chez OVH, DNS chez Cloudflare depuis le 26/11/2026, DNSSEC coupé) : règle Cloudflare
« Single Redirect » 301 `http*://*paulmoussard.com/*` → `https://lessrulesmoreplay.com/${3}`, chaîne de requête conservée ; à garder au moins jusqu'en 2028. Auteur : **Paul Moussard**.
Ce fichier suffit pour travailler sur le site ; `outils/README.md` détaille chaque script.
**Nouveau chat : lire d'abord `outils/PASSATION.md`** (état au 03/12/2026, 22 h 35, suite prévue, points ouverts).
**Avant de toucher à un tutoriel, un aide-mémoire ou « Expliquer le jeu » : lire `outils/PEDAGOGIE.md`** ; pour « Expliquer le jeu », aussi `outils/EXPLIQUER.md` (passation) (méthode pédagogique du site, condensé du
document de Paul, recette suivie sur Nemesis, contrôle avant de pousser).

## Règles de travail (à respecter sans exception)

- **Parler à Paul en français.**
- **Vouvoyer le lecteur partout** : « vous » en français. Jamais de tutoiement, y compris
  dans les textes d'interface écrits dans le code (« Essayez une autre réponse », pas « Essaie »).
  Vérifier : `python3 outils/site/vouvoiement.py scan <fichiers>` ;
  le scan ne voit pas tout : relire les impératifs qui ressemblent à des noms (« Défausse », « Pioche »).
- **Ne pas changer le contenu pédagogique** (règles, explications) sauf erreur manifeste, à signaler à Paul.
- **Aucune URL publique ne doit casser** (Search Console, liens partagés sur Discord). Une URL qui change :
  redirection + sitemap, et demander à Paul avant. Ne jamais supprimer `googleaae1513be976b5cd.html`.
- **Pousser directement sur `main`, sans demander.** Avant : `git fetch && git pull --rebase` (Paul édite parfois `main`).
  Après : **ne pas attendre la publication** (choix de Paul, 30/11/2026) ; dire « poussé, en ligne d'ici une à deux minutes ».
  Ne vérifier l'état que si Paul signale un problème ou le demande :
  `gh api "repos/dot-Sh3ll/dot-sh3ll.github.io/actions/runs?per_page=4" --jq '.workflow_runs[] | [.name, .head_sha[0:7], .status, .conclusion] | @tsv'`
- Push refusé (403, « not in this session's authorized repository set ») : ajouter le dépôt à la session avec l'accès
  en écriture, mettre le remote en minuscules (`git remote set-url origin https://github.com/dot-Sh3ll/dot-sh3ll.github.io`),
  réessayer. Le message « This repository moved » qui suit est sans conséquence.
- Décision irréversible ou ambiguë (supprimer une page, changer une URL, changer l'identité visuelle) : demander à Paul.
- **Avant chaque push : `python3 outils/verifier.py`** (0 erreur attendue).

## Architecture

```
index.html            accueil, page SOURCE (FR + EN écrits à la main) : on ne modifie que celle-ci
en/                   accueil anglais GÉNÉRÉ depuis index.html par seo.py (ne pas modifier) ; de/ : redirection vers /en/
<appli>/index.html    appli en français ; <appli>/en.html : anglais (même dossier = même jeu)
commun/               socle partagé : tokens.css (jetons), composants.css (barre du site, onglets, pied, encart fiches, recherche),
                      polices.css + polices/ (woff2 hébergés, plus de Google Fonts), sauvegarde.js, recherche.js (recherche dans les tutoriels et l'aide-mémoire), schemas.js (schémas interactifs)
fiches/               PDF à imprimer (nom sans espaces ni accents ; version anglaise à part)
img/og/               images de partage 1200×630 (og_images.py) ; icons/ : icônes PWA
sw.js, manifest.webmanifest   PWA ; liste du cache et version écrites par outils/site/sw.py
sitemap.xml, robots.txt, 404.html
outils/               scripts (non publiés, exclus par _config.yml)
.github/workflows/verifier.yml   lance outils/verifier.py à chaque push
```

Applis (registre : `outils/site/jeux.json`) :

| Dossier | Code | Couleur (`--jeu-*`) | Police de titre | Langues | Comment la page est produite |
|---|---|---|---|---|---|
| `mage-knight` | mk | `#7db7ef` bleu | Marcellus | FR EN | **format commun** : `outils/mage-knight/` + `build.sh` (assembleur, schémas, thème, précisions) |
| `imperium` | imp | `#ec7f6d` corail | Cinzel / Marcellus | FR EN | **format commun** : `outils/imperium/` + `build.sh` (assembleur, schémas, thème) |
| `aeons-end` | ae | `#c495f5` violet | Marcellus | FR EN | **format commun** : `outils/aeons-end/` + `build.sh` ; FR et EN à la main (allemand retiré le 26/11/2026, `de.html` renvoie vers `en.html`) |
| `puerto-rico` | pr | `#e2cc9f` sable | Fraunces | FR EN | **format commun** : `outils/puerto-rico/` + `build.sh` (assembleur puis schémas : sans `schemas.py`, les 2 schémas disparaissent) |
| `nemesis` | nr | `#9bd33a` vert acide | Rajdhani | FR EN | **format commun** : `outils/nemesis/` (`page.html`, `i18n/`, `contenu/<langue>/`) + `assembler.py nemesis` |
| `spirit-island` | si | `#3fc9b0` turquoise | Alegreya | FR EN | **format commun** : `outils/spirit-island/` + `build.sh` (7 chapitres en ligne depuis le 03/12/2026) |
| `brass-birmingham` | bb | `#e0893a` cuivre | Playfair Display | FR EN | **format commun** : `outils/brass-birmingham/` + `build.sh` (moteur repris de Spirit Island ; bêta, chapitres 1 à 3 en ligne depuis le 04/12/2026) |

Chaque jeu garde **sa police de titre et son thème** (clair ou sombre). L'expérience est commune : même barre du site,
mêmes onglets principaux (`.lrmp-onglets`, couleur de l'appli via `--app-accent`, `--app-accent-ink`, `--app-piste`,
`--app-onglet`), même pied de page, même encart « À imprimer », mêmes jetons (`commun/tokens.css`).

### Identité visuelle (26/11/2026, choix de Paul)

- **Logo** : `img/logo/logo.svg` (carré jaune « Less Rules, More Play ») et `img/logo/icone.svg` (monogramme « mp ») ; icônes PWA et favicon
  (`icons/`) tirées de `icone.svg`. Jaune du logo `#ffbe04` = `--site-gold` (`commun/tokens.css`) et `--gold` de l'accueil.
- **Barre du haut** (accueil : `index.html` ; applis : `chrome.py` + `commun/composants.css`, même dessin) : logo complet à gauche (62 px, barre 80 px) ;
  sur téléphone (≤ 640 px) le même logo complet en 50 px (demande de Paul, 02/12/2026 : le monogramme « mp » est réservé aux icônes, favicon et PWA ; plus d'icône ni de texte dans la barre). À droite : FR · EN soulignés en jaune,
  trait de 2 px, « Offrir un café » + tasse SVG à droite (tasse seule sur téléphone, `TASSE` dans `chrome.py`). `--sitehead-h` : 81 px, 65 px sur téléphone.
- **Polices hors applis** : titres en Fraunces 600 (italique dans `commun/polices/fraunces-italic-*`), texte Figtree. Les applis gardent leurs polices et thèmes.
- **Accueil** : titre « Apprenez le jeu *en jouant*. » ; sous l'accroche, les cartes « Quoi de neuf » et « À venir » (30/11/2026, à la place des quatre atouts) ; recherche + menu « Tous les jeux » (`<select id="jeu">`, remplace les boutons par jeu ; `?jeu=` marche
  toujours ; `accueil.py` y ajoute les nouveaux jeux) ; bio « Qui suis-je ? » (27/11 : ancien responsable UX design, association à Strasbourg) ; cartes d'applis et fiches **sans émojis** (27/11/2026 ; `glyphe` et `icone` restent dans les JSON d'`accueil.py`, non affichés), cartes d'applis sur fond sombre, bordure et lueur intérieure de la couleur du jeu, halo et petits points
  en dégradé depuis le bas ; fiches au même style, halo depuis la droite (depuis le bas sur téléphone), bouton « ⬇ PDF », nombre de pages à la ligne (`<br>`).
- Maquettes : artefact Design « Less Rules, More Play · maquette du nouveau logo » (https://claude.ai/artifact/6kzgCKHjFaG5YpiGCrQ2SZ), propositions de cartes A à F.

### Blocs générés dans les pages (ne pas les écrire à la main)

| Bloc | Posé par | Contenu |
|---|---|---|
| `<script id="site-lang-js">` en tête | `outils/site/lang.py` | redirection de langue, sauvegardes séparées par langue |
| `<!--seo-->…<!--/seo-->` | `outils/site/seo.py` | description, canonical, hreflang + x-default, Open Graph, Twitter, JSON-LD |
| `<!--polices:…-->…<!--/polices-->` | `outils/site/polices.py` (via chrome.py) | lien vers `commun/polices.css` + préchargements |
| `<!--commun-->…<!--/commun-->` | `outils/site/commun.py` (via chrome.py) | `tokens.css` et `composants.css` avec `?v=<empreinte>` |
| `<header class="sitehead">` | `outils/site/chrome.py` | barre du site : dé, nom, langues, Ko-fi |
| `<!--pwa-->…<!--/pwa-->` | `outils/site/pwa.py` | manifest, icônes, service worker, **GoatCounter** (code `shell`) |
| `<footer class="lrmp-pied">` | `outils/site/pied.py` | retour, « Signaler un problème » (formulaire avec le jeu choisi), Ko-fi, mention fan |
| `<!--fiches-->…<!--/fiches-->` | `outils/site/fiches.py` | encart « À imprimer » de l'aide-mémoire, rappel en fin de tutoriel |
| `/*precisions*/…/*/precisions*/` (script de Mage Knight) | `outils/mage-knight/precisions.py` | précisions de chaque étape d'origine (redistribuées par `STEPS` dans « Pour référence »), questions de l'ancienne étape « Cas épineux » (reprises par `STEPS`), en-tête et remerciement |
| `<!--schemas-->…<!--/schemas-->` | `outils/site/schemas.py` | schémas SVG des tutoriels Mage Knight, Imperium, Puerto Rico, insérés sous les règles du chapitre |
| `<!--PARTAGE:fichier-->` (dans `page.html`) | `outils/site/assembler.py` | morceau commun lu dans `outils/site/partage/` : `expliquer.js` (moteur du mode « Expliquer le jeu ») et `expliquer.css` |
| `<!--COMMUN:fichier.js-->` (dans `page.html`) | `outils/site/assembler.py` | balise `<script defer>` vers `commun/fichier.js` avec son empreinte (`recherche.js`) |
| `<!--theme-->…<!--/theme-->`, `#lrmp-theme`, `#theme-js` | `outils/site/theme.py` | bouton de thème clair / sombre d'Imperium, Aeon's End et Mage Knight (palettes : `outils/site/themes/<code>.css`) |

## Mode « Expliquer le jeu » (onglet après « Apprendre », dans toutes les applis sauf Aeon's End)

- Un fil rouge pour la personne qui explique le jeu à la table : une dizaine d'écrans, puis le résumé du tour,
  puis « Pour plus tard ». Boutons (choix de Paul) : Précédent, Suivant (jusqu'au dernier écran, sans retour au début), Plein écran ; rien d'autre. Flèches ← → du clavier, signalées par une petite astuce à droite des boutons (masquée sur tactile et téléphone). Moteur commun : `outils/site/partage/expliquer.js` + `expliquer.css` (insérés par `<!--PARTAGE:…-->`).
- Contenu : `outils/<appli>/contenu/<langue>/expliquer.js` (`const EXPL={ui, ecrans:[{t, dire, html, piege, pl}], aide, plus}`).
  `dire` = phrase en italique entre guillemets sous le titre (le récit de Paul) ; `piege` = encadré, titré `pl`
  (« Attention », « Petit rappel »…). Mises en page : `big1`, `duo`, `trio`, `quad`, `flow`, `ol.steps` (`ol.steps etiq` +
  `data-l="Phase 1"` pour des étiquettes), `ex-cadre` + `h4` (cadre titré), `tags` ; `flow ligne` garde le déroulé sur une seule ligne (hors téléphone).
- **Seules sources : le tutoriel et l'aide-mémoire de l'appli.** Ton voulu par Paul : informel, un peu de récit, des révélations
  (« Chose que je ne vous ai pas encore dite… »). Paul relit écran par écran sur captures avant toute mise en ligne.
- Captures et relecture : `python3 outils/site/expliquer.py <dossier>` (voir Commandes).
- État (26/11/2026, soir) : **Nemesis validé et en ligne (FR, EN)**, corrections de Paul du 26/11 au soir comprises (écrans 1, 2, 4, 5, 6, 8, 10 ; durée estimée ; « Pour plus tard » en entier en plein écran). Mage Knight, Puerto Rico, Imperium : `EXPL.chantier` affiche
  « Section en chantier » ; les brouillons sont dans leurs `expliquer.js` (Mage Knight et Puerto Rico : FR seulement, l'`en`
  est une copie du français à traduire ; Imperium : ses anciens écrans, sans `dire`). Brouillons relus dans le doc
  « Expliquer le jeu · écrans à relire » (https://claude.ai/artifact/9Q1c8epAcy8n7Ut9qMpj6S). Retirer `EXPL.chantier` une fois validé.
- **Mage Knight en ligne depuis le 01/12/2026 (FR, EN)**, corrigé deux fois par Paul après lecture en ligne : 11 écrans (le jeu en une phrase, vos cartes,
  le mana, votre tour, se déplacer et explorer, interagir et recruter, les ennemis sur la carte, le combat en quatre phases, Blessures / Repos / Soin,
  la fin d'une Manche, la fin de la partie selon le scénario), 15 entrées « Pour plus tard », durée « environ 10 minutes » (`ex_duree`). Accueil et
  publications Reddit / BGG mis à jour. **Modèle le plus récent du ton de Paul : ses corrections sont résumées dans `outils/EXPLIQUER.md`, à lire avant d'écrire.**
- **Puerto Rico en ligne depuis le 01/12/2026 (FR, EN)** : 10 écrans (le jeu en une phrase, votre domaine, choisir un personnage, planter et recruter,
  produire, construire, vendre, expédier, ce que vous gardez (révélation annoncée à l'écran 1), la fin de la partie), 9 entrées « Pour plus tard ».
  Poussé avant relecture à la demande de Paul, puis corrigé (écrans 1 à 8) ; durée « environ 8 minutes » ; accueil à jour. Vocabulaire tranché par Paul : « personnage » partout en français (plus « rôle »), « role » en anglais.
- **Imperium en ligne depuis le 01/12/2026 (FR, EN)**, réécrit au format commun : 11 écrans (le jeu en une phrase, votre nation devant vous, trois ressources,
  un seul ordre, Activation, le Marché, les Instabilités, le Nettoyage, votre nation évolue (révélation annoncée à l'écran 2), Gloire et Renommée, la fin de la
  partie (l'Effondrement, annoncé aux écrans 1 et 7)), 15 entrées « Pour plus tard ». Pièges tirés de `PARC.e[…].p`. Retirés de l'ancien brouillon faute de source
  dans le tutoriel : « −2 points par Instabilité » et l'usage de chaque ressource. Corrigé par Paul le 02/12/2026 (écran 2 « Devant vous, votre nation » et « coin de table » ;
  écran 5 refait « Activation : 3 Actions, 5 jetons Épuisé » (Épuiser ne coûte pas d'Action) ; écran 6 : ce sont les cartes ou l'ordre Recherche qui font prendre au Marché ;
  écran 9 : on mélange seulement quand le deck est épuisé, Développements une fois la pioche Nation vide) puis **validé (« nickel »)** ; accueil à jour le 02/12/2026.
  Durée « environ 8 minutes » (`ex_duree`, donnée par Paul le 02/12/2026).
  Dans `outils/imperium/page.html`, `.ex-corps ol.steps li{display:block;border-bottom:0}` empêche la liste à cocher de la mise en place de déteindre sur `ol.steps`.
- Ordre des onglets partout : Apprendre · Expliquer le jeu · … · Aide-mémoire en dernier ; dans Mage Knight : Apprendre · S'entraîner · Expliquer le jeu · Compagnon de partie · Aide-mémoire. Imperium : le compagnon « À plusieurs »
  (feuille de score, Effondrement) a été supprimé ; `#plusieurs` ouvre « Expliquer le jeu ». Mage Knight : « Partie libre » s'appelle « S'entraîner ».

### Ton et rhétorique d'« Expliquer le jeu » (tirés de Nemesis, validé par Paul ; à appliquer dès le premier brouillon)

- **Deux voix.** `dire` = ce que la personne dit à la table, à l'oral : le récit, les images, l'humour. L'écran (`html`) ne garde que les
  mots-clés : cartes `h3` + une phrase courte, une phrase `big1` (« Ce qu'il faut retenir : … ») au plus. Ne pas répéter le récit à l'écran.
- **Oral et complice**, vouvoiement de la tablée : phrases courtes, « Eh oui, vous vous attendiez à quoi ? », « La petite chose coquine : … »,
  « tout un tas de choses pas cool pour l'équipe », « rassurez-vous ». Un peu d'humour, jamais de second degré qui brouille la règle.
- **Suspense et révélations** : points de suspension avant la chute (« plusieurs gagnants… ou aucun », « … où il n'y a qu'une seule place ») ;
  révélation tardive (« Chose que je ne vous ai pas encore dite : … ») ; rappel d'une promesse faite plus tôt (« Vous vous souvenez, je vous
  avais dit que… Eh bien, … »). Semer tôt une récompense ou une menace, la payer plus loin.
- **Différer sans culpabiliser** : « je vous expliquerai ça pendant la partie », « le moment venu ». Tout ce qui est différé va dans `plus`
  (`[quoi, quand]`, le « quand » étant le déclencheur en jeu : « À sa première apparition », « Au premier doute »).
- **Encadrés** (`piege` + `pl`, ou `<div class="ex-piege"><b>Titre</b><p>…</p></div>` dans `html` pour un 2e encadré) : titres courts et parlés,
  « Attention », « Petit rappel », « Petit piège à signaler », ou une question (« Besoin de cartes en plus ? »). Un piège = une erreur que les
  joueurs font vraiment.
- **Précision des mots** (corrections de Paul) : verbes exacts (« vous vous déplacez d'une salle à une autre », pas « vous changez de salle ») ;
  noms du matériel avec la majuscule de l'appli (cartes Action, jeton Munitions) et les quantités exactes (« une moitié de jeton Munitions ») ;
  dire d'où vient une chose (« une mission tirée au hasard, visible de tous ») ; nuancer les conditions (« si tout le monde n'est pas déjà parti,
  en hibernation ou mort »).
- **Fil des 10 écrans** (modèle Nemesis) : le jeu en une phrase et comment on gagne → mission / objectifs → anatomie du plateau → la manche →
  votre tour → se déplacer → les ennemis → se battre → le retournement (révélation) → sortir / fin de partie. Adapter à chaque jeu, garder
  l'ordre « but → matériel → rythme → tour → menaces → fin ».
- Ligne de durée sous l'introduction (`ex_duree` dans `i18n/<langue>.json` + `<p class="lrmp-ex-duree">` dans `page.html`, Nemesis seulement
  pour l'instant : « Durée estimée de l'explication : environ 8 minutes ») : à proposer pour chaque jeu une fois validé, avec la durée donnée par Paul.

## Recherche dans les tutoriels (30/11/2026 ; Nemesis, Puerto Rico, Imperium, Mage Knight, FR et EN)

- Un champ « Rechercher une règle… » en tête du sommaire d'« Apprendre » (touche `/` pour y aller, Échap pour effacer). Pendant la frappe, les
  résultats remplacent le chapitre : les points de règle, lignes de tableau et définitions qui contiennent le mot, en entier, groupés par chapitre,
  mot surligné ; le sommaire ne garde que les chapitres trouvés, avec le nombre de passages. Un clic ouvre le chapitre sur le passage (cadre jaune),
  tous les mots y sont surlignés et une barre en bas de l'écran donne « ← Résultats », occurrence précédente / suivante, « × ».
- Recherche sans accents ni majuscules, par début de mot (« bless » trouve Blessure, blessé), pluriels ramenés au singulier, plusieurs mots = tous
  présents dans le même passage, mots vides ignorés ; si aucun mot ne commence ainsi, on cherche à l'intérieur des mots. Mini-jeux et quiz exclus.
- Code : `commun/recherche.js` (moteur, textes FR et EN, rien d'enregistré dans le navigateur) + section « recherche » de `commun/composants.css`.
  Chaque `page.html` décrit son tutoriel dans `window.LRMP_RECH` (champ, zone, lecture, `chapitres()`, `ouvrir`, `racine`, `courant` ; voir l'en-tête
  du script), masque son sommaire sous `html.lrmp-rech-q` et son chapitre sous `html.lrmp-rech-r`, et charge le script par `<!--COMMUN:recherche.js-->`.
  Imperium lit ses étapes dans la page (`window.IMP_TUTO`, posé dans `contenu/<langue>/ateliers.js`) ; Mage Knight repose le champ dans le sommaire à chaque affichage.
- Après une modification de `commun/recherche.js` : reconstruire les quatre applis (`build.sh`, nouvelle empreinte) puis `seo.py`.
  Après une modification du CSS : `chrome.py` sur chaque appli puis `seo.py` (règle des feuilles communes).
- **Recherche dans l'aide-mémoire (02/12/2026, choix de Paul : filtre sur place + pont ; Nemesis, Mage Knight, Puerto Rico, Imperium, FR et EN)** : même champ
  sous le titre de l'onglet Aide-mémoire (`#lrmp-rech-aide`, posé par `recherche.js`). Pendant la frappe, il ne reste que les rubriques qui contiennent
  le mot (un titre et ce qui le suit, ou le panneau dont il est le premier élément) ; dedans, les passages sans le mot sont masqués (classe `lrmp-rech-h`),
  sauf si le titre de la rubrique correspond (elle reste entière). Sous le champ : nombre de passages et pont « Aussi dans le tutoriel : n passages » ;
  dans les résultats du tutoriel : « Aussi dans l'aide-mémoire : n passages ». Chaque `page.html` déclare `LRMP_RECH.aide`
  (`racine`, `apres?`, `entier?` pour les fiches d'un seul tenant : `.bcard` de Puerto Rico, `.nat` d'Imperium ; `ignorer?` ; `onglet(nom)`).
  Les filtres propres aux pages (bâtiments de Puerto Rico, mots-clés d'Imperium) restent en place. Rien d'enregistré.

## Repasse pédagogique, lot 1 (30/11/2026, en ligne ; d'après le document de Paul, lignes MET-1, MET-2, DUR-1, MFT-4, ORD-7)

- **Vocabulaire** : « Vérifiez que vous avez compris » (plus « acquis »), chapitre « terminé » (plus « validé »), partout.
- **Rappel à l'ouverture d'un chapitre** (« Avant de continuer : vous vous souvenez ? ») : une question du quiz du chapitre lu 3 chapitres plus tôt,
  une autre 5 plus tôt (Imperium : une situation de chacune des deux étapes précédentes). Ne compte pas dans la progression ; une mauvaise réponse
  propose « Revoir « chapitre » ». Nemesis et Puerto Rico : `rappel()` dans `page.html`, réponses dans `ST.q` (clés `chapitre:rN`) ;
  Mage Knight : `rappelHtml()` dans `page.html`, réponses non enregistrées ; Imperium : dans `build()` des `ateliers.js`.
- **Hors parcours** : mise en place, modes, variantes et extensions passent après le parcours, sous « Hors parcours · … », sans numéro et hors de la
  progression. Mêmes identifiants, donc mêmes adresses (`#mep-complexe`…) et mêmes progressions enregistrées. Nemesis : `mep-complexe`, `mep-joueurs`,
  `modes` (parcours de 22 chapitres) ; Puerto Rico : `mep`, `deux`, `ext1` à `ext4` (14) ; Imperium : `installer`, `plus` (4 étapes) ; listes `HORS`
  dans `page.html` (Imperium : dans `ateliers.js`). Mage Knight : hors parcours depuis son lot 3 (`hp` dans `STEPS`).
- **Imperium** : une étape est terminée quand chaque situation de « Que faites-vous ? » a reçu sa bonne réponse (`store.ok` dans `imperium-tuto`) ;
  le bouton s'appelle « Étape suivante » et ne valide plus rien. Les étapes déjà terminées le restent.
- **Lot 2 (aide-mémoire, FIC-1, FIC-2, CIB-3), fait le 30/11/2026 sur les quatre jeux, modèle validé par Paul sur Nemesis** : un bloc
  « À ne pas oublier » juste sous le squelette du tour, en entrées « Quand… : … » (`ul.quand`) pour ce que rien sur la table ne rappelle, toutes
  tirées du tutoriel ; la mise en place à part, en fin de page. Nemesis : `contenu/<langue>/aide.js` (5 entrées, règles d'or réécrites par situation,
  liens `data-ch` vers les chapitres hors parcours). Puerto Rico : clé `aide_memoire_puerto_rico` des `i18n` (6 entrées, fins de phase), tableau de
  mise en place déplacé avant les bâtiments par `page.html`. Mage Knight : `contenu/<langue>/aide.html`, panneau `.oubli` (6 entrées, dont trois
  reprises des « À ne pas oublier » de `precisions.py`). Imperium : `build()` des `ateliers.js` (« Votre tour » en premier, 4 entrées, puis les douze
  rappels ; lien vers l'étape « Installer une partie »). Les fiches PDF ne sont pas touchées.
- **Lot 3, Nemesis, première passe en ligne (30/11/2026, plan validé par Paul)** : parcours de 30 étapes (45 aujourd'hui) en 8 blocs. Plan, tri des 166 points
  de règle et 18 pièges : Claude Doc https://claude.ai/artifact/KweayTQBYSc3WSADHfCn7p. Mécanique : `STEPS` dans `outils/nemesis/page.html` désigne,
  par leur rang, les points de règle (`src`), la référence repliée (`ref`), les précisions (`faq`), les questions (`cas`, `quiz`), le schéma (`fig`)
  et le mini-jeu (`lab`) des chapitres d'origine, qui restent dans `contenu/<langue>/chapitres.js` : **ne pas réordonner les points de règle ni les
  questions d'un chapitre sans mettre `STEPS` à jour**. Titres, introductions, pièges (réfutation en deux phrases) et tour montré :
  `contenu/<langue>/parcours.js` (`PARC`). Position dans la manche sous le titre ; référence et précisions dans un bloc replié « Pour référence (n) ».
  Reprise des sauvegardes une fois (`ST.v2`) : ancien chapitre terminé → étapes qui le reprennent, réponses recopiées ; anciennes adresses par `ALIAS`.
  **Deuxième passe (30/11/2026, en ligne)** : 39 étapes, 5 points de règle au plus par étape (les 7 étapes lourdes découpées ; reprise des
  sauvegardes par `ST.v3`, table `V2` dans `page.html`). Le tour montré est dessiné : `plan(e)` (plan miniature SVG, main de 5 cartes, cadran
  d'oxygène), commun à `LABS.tour` et à `LABS.premier`. Étape `premier-tour` « Votre premier tour, seul » (fin du bloc 1) : aucun guidage, chaque
  geste vérifié contre la règle (payer 1 carte, couloir, dé, cocher les couloirs qui reçoivent un marqueur Bruit, Fouille, fin de tour), bilan sur
  5 règles ; l'étape n'est terminée qu'après un tour sans faute (`ST.fin`). Textes : `PARC.ex` et `PARC.ui` de `parcours.js`.
  Demande de Paul : donner une dimension visuelle aux exercices et aux points que cela éclaire (comme Mage Knight).
  **Consolidations de fin de bloc (30/11/2026, en ligne ; Paul : « construis directement mais vérifie »)** : 41 étapes. `rencontre` (fin du bloc
  Intrus, `LABS.rencontre`, textes `PARC.ren`) : 5 décisions sur un même plan (marqueur Bruit déjà posé, pas d'attaque depuis un couloir, l'Intrus
  entre, Sécurisation au lieu de l'attaque, phase Intrus : premier dans l'ordre du tour et Sécurisation sans effet) ; couloir et ordre des réponses
  tirés au hasard. `combat-seul` (fin du bloc Se battre, `LABS.combat`, `PARC.tx`) : deux tirs sur un Adulte, carte à payer, touche avant le dé,
  vrai dé Tir à 8 faces, verdict rendu par l'apprenant. Chaque texte a été vérifié contre les points de règle de `chapitres.js`.
  **Suite du même jour (en ligne)** : 45 étapes, une consolidation à la fin de chaque bloc du parcours (sauf « Le cadre »). `manche-seule`
  (`PARC.mn`), `complexe-seul` (`cx`), `tenir-seul` (`tn`, 4 décisions depuis le 02/12/2026), `sortir-seul` (`st`) : 5 décisions chacune sur un dessin qui évolue, moteur commun
  `sceneLab(id, clé, règles du bilan, dessin, états)` dans `page.html` (deux états par décision : question, réponse ; ordre des réponses tiré au
  hasard ; textes communs dans `PARC.ren`). Les pièges qui n'avaient pas de question y sont : feu en fin de tour, touches perdues dans un couloir,
  jet de bruit pour embarquer, hibernation et complexe détruit. Simulateur de bruit (`ateliers.js`, bouton « Lancer le dé ») : prédiction avant le
  résultat (`PARC.ui.pred*`).
  Relecture de Paul sur les consolidations et le lot 4 : « c'est bon pour moi » (01/12/2026).
- **Lot 4, Nemesis (30/11/2026, en ligne ; EXP-1, DUR-2, DUR-3, DUR-5, MET-4)**, 46 étapes :
  - *Épreuve finale* `epreuve` (`PARC.ep`) : dix moments d'une manche, cas neufs, aide-mémoire autorisé ; bilan règle par règle, chaque ligne
    manquée ouvre l'étape à revoir ; terminée après une manche sans faute. Moteur `suiteLab(id, X, dessin, états, {libre})`.
  - *Défi d'entrée* : en tête de chaque chapitre (2 à 8), « Vous connaissez déjà ? Essayez » ouvre la consolidation du chapitre (`DEFI`). Réussie au
    premier essai (`ST.rate` garde les essais manqués), les étapes du chapitre sont terminées (`ST.connu`) et ses pièges s'affichent sous le bilan.
  - *Reprise* : deux entrées hors parcours et hors progression, section « Vous avez déjà joué à ce jeu ? » (EN « Have you played this game before? » ; noms choisis par Paul, 30/11/2026 ; affichée en tête du sommaire, ouverte par défaut, sans changer les numéros), annoncées sur la première étape : `reprise` « Oui, et j'ai besoin de me rafraîchir la mémoire » (EN « Yes, and I need a refresher »)
    (14 situations) et `avant-de-jouer` (5 questions). `situations()` les compose à partir des consolidations et des cas des étapes ; `PARC.rp`.
  - *Retour après 18 h et plus* (`ST.vu`, 3 étapes terminées au moins) : trois questions sur des étapes terminées, que l'on peut passer (`RV`).
  - *Points d'arrêt* : une ligne en fin de chapitre (« bon endroit pour s'arrêter »), et l'invitation à jouer après l'épreuve.
- **Sommaire par chapitres (choix délégué par Paul, 30/11/2026 : « 45 étapes » fait peur)** : Nemesis affiche 8 chapitres repliables (seul le
  chapitre en cours est ouvert, compteur « 3/8 » ou ✓ ; depuis le 01/12/2026, demande de Paul : au chargement seuls « Vous avez déjà joué à ce jeu ? » et le chapitre 1 sont ouverts, dans les quatre jeux), étapes numérotées dans leur chapitre, « n chapitres terminés sur 8 », la barre avance
  toujours étape par étape ; en-tête d'étape « Chapitre 2 sur 8 · … · étape 5 sur 8 ». Dans les textes : « chapitre » pour un bloc, « étape »
  pour une page. Les variables `b`, `blocs` gardent leur nom dans le code. À reprendre tel quel pour le lot 3 des autres jeux.
  **Étendu le 30/11/2026 (demande de Paul)** : Puerto Rico (4 chapitres : Découvrir, Les personnages, Les bâtiments, Fin de partie ; `toc()` et
  `progress()` de `page.html`, clés `chapitre_valide_sur`, `etape_sur` des `i18n`) et Mage Knight (7 chapitres + « Pour aller plus loin » ;
  depuis son lot 3, `renderNav()` et `mkParts()` sont dans `page.html`, communs aux deux langues, textes dans `PARC.ui`). Dans ces deux jeux, une page s'appelle désormais « étape » (« Étape suivante », « Voir l'étape « … » »).
  Imperium : depuis son lot 3, 7 chapitres (`toc()` et `progress()` du moteur de `page.html`).
- Constat (à ne pas « corriger ») : la clé de sauvegarde anglaise de Nemesis est `en:en:nemr-tuto` (préfixe de l'i18n + préfixe de `lang.py`) ;
  la renommer ferait perdre les progressions.
- **Lot 3, Mage Knight, première mise en ligne (30/11/2026, plan validé par Paul : Claude Doc « Mage Knight · plan des lots 3 et 4 »,
  https://claude.ai/artifact/F3txFEqqaJuK9KvWJrc2if)** : 39 étapes en 8 chapitres + hors parcours (mise en place et modes : Préparer une partie,
  Fantôme, Coopération, JcJ ; extensions ; Glossaire). « Cas épineux » dissous dans les étapes. `STEPS`, `SLUG`, `ALIAS`, migration et rendu du
  parcours dans `outils/mage-knight/page.html` (commun aux deux langues) ; titres, positions, 27 pièges, 2 points de règle ajoutés (ennemi errant,
  mana de la Clairière) et 12 questions neuves dans `contenu/<langue>/parcours.js` ; points de règle et questions d'origine inchangés dans
  `chapitres.js` (**ne pas les réordonner sans mettre `STEPS` à jour**). `mk-course` passe au format 2 (identifiants ; ancien contenu gardé dans
  `v1`), une seule fois. `precisions.py` ne pose plus que les précisions, l'étape « Cas épineux » (lue par `SLUG`, hors affichage) et l'en-tête.
  Vocabulaire : « Limite de cartes en main » partout (choix de Paul). La règle s'affiche après une mauvaise réponse aussi.
  **Mise en ligne 2 (01/12/2026, captures validées par Paul)** : 42 étapes. `tour-montre` (2.2, 9 moments, `TM` + `tmHtml()`), `premier-tour-seul`
  (fin du chapitre 2, `PS` + `psHtml()` : aucune consigne, gestes vérifiés, bilan sur 5 règles, terminé après un tour sans faute), `combat-montre`
  (3.2, 7 moments, `CM` + `cmHtml()`). Moteur dans `page.html` (mini-jeux `x-tour`, `x-combat`, `x-seul`), textes `PARC.tm`, `PARC.cm`, `PARC.ps`.
  **Mise en ligne 3 (01/12/2026)** : 48 étapes, une consolidation sans guidage à la fin de chaque chapitre 2 à 8. Arène sans « Une solution »
  (`noHint`) : `combat-seul` (c3, Garde à Armure 4 et Attaque 4, pile sur le seuil) et `ennemi-seul` (c6, un ennemi Vif et un ennemi Résistant à battre
  séparément) ; suites de cinq décisions (moteur `DC`, `dcHtml()`, réponses mélangées, bilan par règle) : `recuperer-seul` (c4), `manche-seule` (c5),
  `carte-seule` (c7), `cite-seule` (c8). Textes `PARC.cs`. Chaque réponse vérifiée contre les points de règle de `chapitres.js`.
  **Lot 4 (01/12/2026, en ligne)** : 51 étapes. Épreuve finale `epreuve` (fin du chapitre 8, dix cas neufs, `PARC.l4.ep`) ; défi d'entrée en tête
  des chapitres 2 à 8 (`CONS`, `lot4Haut()`) : consolidation réussie du premier coup (`RATE` garde les ratés) → chapitre tenu pour connu (`CONNU`,
  étapes ajoutées à `FIN`), ses pièges affichés sur la consolidation (`lot4Bas()`) ; section « Vous avez déjà joué à ce jeu ? » (hp 4, en tête du
  sommaire, ouverte par défaut) : `reprise` (14 situations tirées des consolidations et des questions) et `avant-de-jouer` (6 questions), rien
  d'enregistré ; retour après 18 h et plus (`VU`, `RV`) : trois questions sur des étapes terminées, « Passer » ; points d'arrêt en fin de chapitre et
  invitation à jouer après l'épreuve. `rate`, `connu`, `vu` ajoutés à `mk-course` (format 2 inchangé).
  **Retouches (01/12/2026, en ligne)** : écarts 5, 6 et 8 du plan faits (aide-mémoire : mana noir aligné, panneau « Nouvelle Manche », entrée Limite près d'une Forteresse ; précision des Draconiens passée dans « Légion : sites »). Écrans de reprise et « Avant de jouer » présentés comme Nemesis (choix de Paul) : titre, introduction, panneau « Parcours de reprise » / « Six questions avant la partie », « Étape n sur m », sans carte « Mini-jeu » (`PARC.l4.rep/av` : `i`, `lt`, `h`). **Mage Knight : lots 3 et 4 terminés.**
  Accueil : entrée « Quoi de neuf » du 01/12/2026 (texte validé par Paul). Récapitulatifs préparés pour Reddit (Nemesis, Mage Knight), dans le style de Paul : « Few news from the … Tutorial! », une puce par nouveauté, « Happy learning ».
- **Lots 3 et 4, Puerto Rico (01/12/2026, en ligne ; plan validé par Paul : Claude Doc « Puerto Rico 1897 · plan des lots 3 et 4 »,
  https://claude.ai/artifact/7YqmVGqh9JVMrsvqBL9Bv7)** : 35 étapes en 7 chapitres (Le cadre, Votre premier tour, Construire, Vendre, Expédier,
  Les bâtiments beiges, Les grands bâtiments et la fin) + hors parcours inchangé. `STEPS`, `ALIAS` (`stockage`→`stocker`, `bat`→`tuile`,
  `petits`→`hacienda`), reprise des sauvegardes `ST.v2` (ancien contenu dans `ST.v1`) dans `outils/puerto-rico/page.html` ; titres, positions,
  33 pièges, 9 questions neuves (`PARC.q`) et tous les textes des exercices dans `contenu/<langue>/parcours.js`. Points de règle et questions
  d'origine inchangés dans `chapitres.js` (**ne pas les réordonner sans mettre `STEPS` à jour**). Dessins dans la page : `table(e)` (cartes
  Personnage, Registre, trois domaines ; mise en page téléphone à 340 de large), `domaineD`, `flotteD`, `maisonD`. Tour montré `tour-montre`
  (`TM`, 9 pas), consolidations sans guidage par le moteur `suite(id, X, dessin, états, {libre})` : `premier-tour` (`PARC.ps`),
  `construire-seul`, `marchand-seul`, `capitaine-seul`, `domaine-seul`, `decompte-seul` (`PARC.cs.c3` à `c7`). Lot 4 : épreuve `epreuve`
  (`PARC.ep`, dix moments, deux tours à 4), défis d'entrée (`DEFI`, `ST.rate`, `ST.connu`), retour après 18 h (`ST.vu`, `RV`), points d'arrêt,
  « Vous avez déjà joué à ce jeu ? » en tête du sommaire et ouvert (`reprise` 14 situations, `avant-de-jouer` 6 questions, `situations()`).
  Schémas : ancres `carrieres` et `navires` dans `schemas.py`. Écarts faits : « à chaque fois que vous chargez » (FR), Bohio retiré d'une
  explication du Recruteur, entrée « tuile sans ouvrier » dans « À ne pas oublier », fins de partie nommées à l'étape 1 ; la phrase sur le livret
  français (« le plus grand navire ») est gardée. Écart au plan : la consolidation du Capitaine est une suite de six décisions dessinées ; le
  simulateur de navires reste guidé à l'étape « Quel navire ? ». La règle s'affiche aussi après une mauvaise réponse. **Puerto Rico : lots 3 et 4 terminés.**
- **Lots 3 et 4, Imperium (01/12/2026, en ligne ; plan validé par Paul : Claude Doc « Imperium · plan des lots 3 et 4 »,
  https://claude.ai/artifact/5HGhcZeuJn3442KNig7Zqp)** : 36 étapes en 7 chapitres (Le cadre, Votre premier tour, Lire et résoudre une carte, Le Marché,
  Instabilités et Régions, La manche et la Gloire, La fin de partie) + hors parcours (`installer`, `plus`) + « Vous avez déjà joué à ce jeu ? » (`reprise`
  14 situations, `avant-de-jouer` 6). La prose des chapitres d'origine n'est pas réécrite : `chapitres.js` (FR et EN) porte des marqueurs `<!--f:nom-->`
  (`|ul`, `|olN` pour une puce de liste) et `STEPS` (moteur dans `outils/imperium/page.html`, fonction `lancerParcours()`, appelée à la fin
  d'`ateliers.js`) assemble les fragments : **ne pas déplacer un marqueur sans mettre `STEPS` à jour, mêmes marqueurs en FR et en EN**. Questions :
  quiz des chapitres (enfin affichés), situations `SC` d'`ateliers.js`, questions neuves `PARC.q` (écrites bonne réponse en premier, ordre tourné par clé).
  Textes : `contenu/<langue>/parcours.js` (`PARC` : titres, positions, pièges, `tm`, `cs.c3` à `c7`, `ps`, `ep`, `rp`, `tb`, `qsit`). Dessins `nationD(e)`
  (carte État et jetons, réserve, en jeu, main, piles, Marché) pour le tour montré et les consolidations du Marché et de la zone de jeu ; carte dessinée
  pour « Résoudre, seul ». Consolidations par `suite()` (reprise de Puerto Rico), « Votre premier tour, seul » = mini-jeu guidé d'origine sans messages
  (`labGuided`, `PARC.ps`). Sauvegarde `imperium-tuto` gardée : reprise une fois (`store.v2`, ancien contenu dans `store.v1`), anciennes étapes →
  `ALIAS`, situations réussies recopiées ; ajouts `q`, `fin`, `rate`, `connu`, `vu`. Schémas : `OU` d'Imperium cherche le titre `h1` de l'étape.
  Écart 1 du plan fait (« Comment suivre ce tutoriel »). Une question des chapitres renvoyait à la précédente (« la même carte ») : contexte ajouté par `PARC.qsit`.
  02/12/2026 (Paul) : quiz `['bases',0]` (« 4 Matériaux, 2 Matériaux et 1 Progrès ») retiré de l'étape `ressources`, redondant avec la situation `decouvrir:0` ; réponses enregistrées décalées une fois (`store.vRes`).
- **Imperium, termes anglais officiels (02/12/2026, retour d'un joueur anglophone, vérifiés sur les livrets Osprey)** : l'anglais suivait jusque-là une traduction maison.
  Désormais : ordres **Activate**, **Innovate**, **Revolt** (plus « Activation », « Research », « Pacify ») ; au Marché **Acquire** et **Break through** (« break through for a Region »,
  plus « Innovate ») ; **Uncivilised** (plus « Tradition ») ; **Garrison / Garrisoned** pour glisser une carte sous une autre (« reserve » reste la réserve de jetons) ;
  carte de départ **Advance** (plus « Progress » ; la ressource reste Progress). Fait dans `contenu/en/*.js`, le bloc anglais de `schemas.py` et `imperium-fiches/en.py` (PDF régénérés).
  Le bot solo reconnaît encore « Progress » dans une partie enregistrée avant la correction (`matches` de `solo.js`). Le français n'a pas changé. Les noms de cartes
  « Celtic Innovation » et « Greek Innovation » sont gardés. Non signalé, laissé tel quel : « Countdown » (le livret dit « Scoring ») et « Cleanup » (« Clean up »).
- **« Mini-quiz avant d'y rejouer » (EN « Mini-quiz before you play again »)** : nouveau nom de l'entrée « Avant de jouer » (`avant-de-jouer`, adresse inchangée) dans les quatre tutoriels, demande de Paul du 02/12/2026 (`PARC…av.t` et, pour Mage Knight, `PARC.e['avant-de-jouer'].t`).
- **« Vous avez déjà joué à ce jeu ? » replié et jamais rouvert au chargement (demande de Paul, 02/12/2026 ; remplace « ouvert par défaut » partout ci-dessus)** : dans les quatre
  tutoriels, la section reste en tête du sommaire mais repliée ; si la dernière étape ouverte était `reprise` ou `avant-de-jouer`, le chargement reprend à la
  première étape non terminée du parcours (la sauvegarde n'est pas modifiée avant la première navigation ; aucune clé ni format changé). Une adresse `#reprise` /
  `#avant-de-jouer` (Nemesis, Puerto Rico) et l'encart de la première étape y mènent toujours. Mage Knight : test sur `hp===4` (les étapes de `COURSE` n'ont pas de champ `libre`).
- **Sommaire qui suit la lecture (demande de Paul, 02/12/2026)** : dans les quatre tutoriels, quand « étape suivante » fait entrer dans un nouveau chapitre du parcours,
  le sommaire replie le chapitre quitté et déplie le nouveau (`OUV` / `FERM` dans `show()` de Nemesis et Puerto Rico, `go()` d'Imperium ; `MKOUV` / `MKFERM` au clic `data-topic` de Mage Knight).
  Seulement pour l'étape qui suit immédiatement, hors « hors parcours » ; un clic dans le sommaire ou « précédent » ne replie rien. Au chargement, la règle du 01/12 reste (chapitre 1 ouvert).
- **Ligne de durée d'« Expliquer le jeu » (02/12/2026, demande de Paul)** : elle dit aussi que le jeu doit être installé avant d'expliquer :
  « Durée estimée de l'explication : environ N minutes, une fois le jeu entièrement mis en place. » (EN « …, once the game is fully set up. »), dans les quatre jeux.
- **Encart « Vous avez déjà joué à ce jeu ? » (01/12/2026, demande de Paul)** : identique dans Nemesis, Puerto Rico, Mage Knight et Imperium : titre en gras, « Deux raccourcis, sans refaire tout le parcours. » à la ligne, boutons groupés (`.defi-b`). Les boutons doivent pouvoir revenir à la ligne (Mage Knight débordait sur téléphone avec `flex:0 0 auto`, corrigé le 02/12/2026 : `flex:0 1 auto;min-width:0;max-width:100%;white-space:normal`).
- **Encart « À imprimer » et champ de recherche de l'aide-mémoire (02/12/2026)** : le champ est sous le titre, l'encart des fiches juste après ; `fiches.py` saute
  `#lrmp-rech-aide` quand il cherche son encart (sinon il en posait un second, bug signalé par Paul).
- **Accueil, « Tutoriels à la une »** : Imperium daté du 02/12/2026 (`accueil.py maj imperium`) pour sa mise à niveau, donc en tête avec le badge « Mis à jour ».
- **Badges de l'accueil (demande de Paul, 01/12/2026)** : « Nouveau » / « Mis à jour » seulement sur ce qui a la date d'ajout ou de mise à jour
  la plus récente du site (script `decorate()` d'`index.html`), plus sur tout ce qui a moins de 30 jours.
- **Rappel « Avant de continuer » : une seule question (demande de Paul, 02/12/2026)**, dans les quatre tutoriels : celle de l'étape lue 3 étapes plus tôt, à défaut 5 (`.slice(0,1)` dans `rappel()` / `rappelHtml()`), texte « Une question sur une étape déjà lue. ». Une même question ne revient donc plus dans deux rappels. Questions neuves : voir l'entrée « Rappel « Avant de continuer » : questions neuves » plus bas.
- **Sommaire au chargement (demande de Paul, 02/12/2026 midi ; remplace « chapitre 1 ouvert » ci-dessus)** : dans les quatre tutoriels, le chapitre déplié au chargement est celui de la
  première étape non terminée du parcours (`DEPC` dans `toc()` de Nemesis, Puerto Rico, Imperium ; `MKDEP` dans `renderNav()` de Mage Knight ; calculé une fois, au premier affichage).
  Ajout de ma part, signalé à Paul : si l'étape affichée est dans un autre chapitre du parcours, ce chapitre est déplié aussi (sinon l'étape en cours serait invisible dans le sommaire).
  Tout terminé : chapitre de l'étape affichée. L'étape affichée ne change pas, aucune clé ni format de sauvegarde touché. Testé FR et EN (parcours neuf, chapitre 2 en cours, retour au chapitre 1).
- **Rappel « Avant de continuer » : questions neuves, en ligne le 02/12/2026 (demande de Paul : jamais une question déjà vue ni très proche ; « pousse » sans relecture préalable, il corrigera en ligne)** :
  153 questions, une par étape d'arrivée (de la 4e étape du parcours à l'épreuve), sur une étape lue 3 à 5 étapes plus tôt, sur une facette qu'aucun quiz, situation, consolidation, épreuve ou reprise ne pose.
  Imperium 33, Nemesis 43, Mage Knight 46, Puerto Rico 31. **Source unique : `outils/site/rappels/<appli>.txt`** (FR et EN, bonne réponse en « + »), injectée par
  `python3 outils/site/rappels.py` dans le bloc `/*rap*/PARC.rap=…;/*/rap*/` de `contenu/<langue>/parcours.js` (ne pas l'écrire à la main ; le script vérifie les identifiants d'étape), puis `build.sh` et `seo.py`.
  Moteurs : `rapQ(id)` (ordre des réponses tourné par l'identifiant, comme `rot()`) dans `rappel()` de Nemesis, Puerto Rico et Imperium, `rappelHtml()` de Mage Knight ; sans entrée dans `PARC.rap`, l'ancien tirage reste.
  Réponses enregistrées sous la lettre `n` (`<étape>:n0`) au lieu de `r`, pour ne pas colorer une question neuve avec une ancienne réponse (Mage Knight n'enregistre rien). Aucune clé de sauvegarde touchée.
  Relecture de Paul dans les Claude Docs : Imperium https://claude.ai/artifact/23qniH24p4A8bQzQqxzexK, Nemesis https://claude.ai/artifact/JzD8Vb1onVgYPz6aCBHWq3,
  Mage Knight https://claude.ai/artifact/HpVGnnNDZZzBGzUYAAFfcZ, Puerto Rico https://claude.ai/artifact/Ef9ak2zWv6CYM2UdtJykZe (chacun finit par « Ce qui vient de moi, à vérifier »). Ses corrections se font dans les `.txt`.
  Anglais écrit avec les termes de chaque appli (Imperium : Innovate / Break through / Revolt / Garrison / Uncivilised ; Nemesis : Drone, Hazard, Secure token, « Duck and Cover » ; Puerto Rico : coins, phases Recruitment, Production, Trade, Shipment).
- **Nemesis, corrections de Paul du 02/12/2026 (13 h)** : simulateur du jet de bruit (`LABS.bruit`, étape `jet-de-bruit`) : plus de « Lancer le dé » ni de prédiction, on choisit la face (1, 2, 3, 4, Danger),
  « Nouvelle situation » à droite après un espace (`.dice-new`) ; plan redessiné : salle centrale bien plus grande, couloirs étroits en pointillés et étiquetés « Couloir » (`.map .cor.cv/.ch`, `.clab`).
  Simulateur « la colonie grandit » (`LABS.sac`) retiré de l'étape `evenement` (code gardé). Tir et mêlée (`LABS.tir`) : plus de lancer, « Choisissez la face du dé : » devant les faces, « Nouvelle situation ».
  Rafale (`LABS.rafale`) : l'appli lance le dé (un lancer par couloir), la personne répartit. Consolidation `manche-seule` : « Dans quel ordre gère-t-on son attaque et la touche du feu ? ».
  Étape `grenade` : point « Oxygène, Medpack, Grenade » (`['ceinture',[5]]`) retiré, passé en référence de `ceinture-tactique`. Étape `melee` : piège ajouté (parer la riposte avec un marqueur Panne sur une arme).
  Schéma de la Reine : boîtes sur plusieurs lignes, textes dictés par Paul (« autant de cartes Santé qu'indiqué sur la carte révélée », « une fois l'effet de la carte révélée appliqué, remettez le cube à 0, puis défaussez la carte »).
  **Règle de Paul : aucune question ne fait apprendre par cœur ce qu'on ajoute au sac Intrus (c'est sur l'aide de jeu)** ; seule exception voulue : le jeton vierge revient toujours dans le sac. Retirés : quiz `['sac',0]` (étape `evenement`),
  `['reine',1]` et `['sac',1]` (étape `la-reine`), question du rappel de `intrus-arrive` (remplacée par le nid en feu) ; réponses enregistrées recopiées une fois (`ST.vSac`).
- **Nemesis, corrections de Paul du 02/12/2026 (13 h 39), en ligne** : (a) plan du simulateur de bruit redessiné dans le style du schéma « plateau » : salle grande et pleine (`--sunk`, trait fin),
  couloirs en bandes de 30 px collées à la salle, numéro dans la bande, contenu à côté (« Couloir n », Intrus, pastille « marqueur Bruit », vide) ; classes `.map .mc/.mb/.ml/.mbr` de `page.html`, propres à ce simulateur
  (les règles `.cor` génériques sont gardées, plus utilisées par ce plan). (b) `complexe-seul`, dernière décision : le cas était impossible (un Intrus dans une salle avec un personnage reste en combat) ;
  désormais le personnage a quitté la salle, l'Adulte blessé y est seul, puis l'Événement le fait sortir (états `parti:1`, libellé `cx.l.sq`, bilan `b.cubes`). (c) Étape `objectif` : cas `['cartes',0]` retiré
  (écrit sur le plateau), réponse `objectif:c0` supprimée une fois (`ST.vObj`). (d) `tenir-seul` : question du jeton Oxygène et règle `oxy` retirées, **quatre** décisions (les autres consolidations en gardent cinq).
  **Question posée à Paul, sans réponse** : retirer aussi de `tenir-seul` « premier à choisir son objectif, combien de cartes » (même principe : piste Choix d'objectif du plateau) ?
  (e) `commun/composants.css` : flèches des champs numériques toujours visibles (`::-webkit-inner/outer-spin-button{opacity:1}`), toutes applis ; vérifié dans Chrome, **Firefox non testé** (pas de Firefox dans l'environnement ; la règle est préfixée WebKit, sans effet sur lui).
  (f) Épreuve, question 8 : bonne réponse gardée, explication « sous sa pile de jetons Adulte, hors du sac : il pourra y être remis plus tard ».
  **Règle de Paul, générale : aucune question ne fait apprendre par cœur ce qui est écrit sur le matériel (plateau, jetons, aide de jeu).**
- **Mage Knight, corrections de Paul du 02/12/2026 (13 h 53), en ligne** : étapes renommées « Un tour complet montré » et « Un combat complet montré » (sans virgule ; EN « A full turn shown », « A full combat shown » ;
  le combat et l'anglais sont une extension de ma part, signalée). Dessin `rangSvg` (tour montré, « Votre premier tour, seul ») : case Village sur fond vert comme la Plaine, légende « H : votre Héros. » (`PARC.tm.leg`, `.mkd-leg`).
  Tour montré et combat montré : les cartes en main et jouées sont de petites cartes (`carteM` / `cartesM`, `.mkd-cartes.mini` : nom, Base, Amélioré, textes `bt` / `st` de `C`), plus des pastilles au nom seul.
  Plateau simulé (`plateau.js`, mini-jeux et « S'entraîner ») : le pion du joueur est un H, plus un bouclier. **Règle : le Héros est toujours un pion « H ».**
  « Votre premier tour, seul » (`psHtml`) : message et boutons (Recruter, Terminer mon tour, Recommencer) au-dessus des cartes, pour ne pas les manquer sans faire défiler (demande de Paul, 02/12/2026, 13 h 58).
- **Questions sur le matériel retirées, Mage Knight et Puerto Rico (validé par Paul le 02/12/2026, 14 h ; liste soumise avant, classement = déduction de ma part, le tutoriel ne dit pas ce qui est imprimé)** :
  Mage Knight : `journuit:2` (Désert de Nuit), `sorts:2` (Sort vert en Tour de Mage), `niveaux:0` (Niveau 3) et la 3e étape de l'histoire `t-niveau`, `aventures:2` (récompense d'un Antre), `cites:0` (Cité Verte),
  `legion-sites:1` (Camp de réfugiés), `n:score` et la décision « score » de `c8` (quatre décisions ; la reprise prend `c8` [0,3], 13 situations). Ensemble `RETIREES` de `page.html` : filtre aussi les étapes `all`, efface ces réponses de `QA` à chaque chargement (clés stables, rien ne se décale).
  Puerto Rico : `['bat',0]` (Brûlerie), cas `['petits',1]` (Usine) et `['petits',3]` (Marchés), cas `['grands',1]` (Palais), quiz `['grands',0]` (Douane) et `['grands',1]` (Résidence), cas `['n','score']`, 2e question d'`ext1` et d'`ext2` (supprimées de `chapitres.js`) ;
  `c6` sans la décision Usine (quatre), `c7` réduite à deux décisions (PV imprimés, Forteresse sans ouvrier ; Résidence, Palais et total retirés : « retire la petite question calcul ») ; dans `c4`, les deux décisions de prix donnent le prix à l'écran au lieu d'être retirées (sans elles, la Maison ne se remplit pas).
  Réponses recopiées une fois (`ST.vMat`). Rappels retirés : `@ étape | -` dans `rappels/<appli>.txt` (nouveau, `rappels.py` écrit `null` : pas de rappel sur l'étape) ; Mage Knight `combat-montre`, `cite-conquise`, `cite-seule`, `epreuve` ; Puerto Rico `marchand-seul`, `fin`, `grands`, `bonus`, `decompte-seul`.
  Gardés (règle ou calcul, à rediscuter si Paul le demande) : terrain de Nuit dans un tour, Niveau 10 maximum, Limite près d'une Forteresse ou d'une Cité ; prix avec Carrières, privilèges des personnages.
  Mage Knight, histoire « Un tour complet, décision par décision » (`t-tour`, étape `encaisser`) : la main est dessinée en petites cartes à chaque étape (`ST_MAIN`, `stMain()` dans `page.html`, appelée par `stHtml` des `ateliers.js` ; Blessure : `PARC.tm.bless/blessT`).
- **Règle de Paul (02/12/2026, 14 h 09), tous les tutoriels : une étape n'affiche que les points de règle qui la concernent strictement.** Rien de ce qu'une étape précédente a déjà dit :
  la redite allonge l'étape et démotive ; on fait retenir par les questions, pas en rabâchant. Les couples règle + piège de la même étape restent (méthode EXC-3) ; un piège qui redit une question de l'étape se retire.
  **Mage Knight fait le 02/12/2026** : pièges « Armure 5 : 3 + 3 » (`attaquer`) et « votre Héros prend leur case » (`apres-combat`) retirés (ils redisaient les questions `combat:0` et `epineux:0`) ;
  `unites-activer` n'affiche plus que l'activation (`unites` [3,4] ; recrutement sur un site, jeton Commandement et renvoi d'une Unité en référence repliée) ; `attaquer` sans « carte inclinée = point physique » (dit à `jouer-cartes`) ;
  `se-reposer` sans le second énoncé du Repos (`blessures` [4]) ni « pas de Soin pendant un combat » (phrase [2,0] de `tour` [2]) ; en référence repliée : le résumé de la Réputation dans `assaut`, « un seul dé de la Source » dans `lancer-sort`,
  « or la Nuit, noir le Jour » dans `nuit`.
  Étape `unite-resistante` (02/12/2026, Paul : « aucune des 2 n'est claire ») : quiz `unites:0` et `unites:1` remplacés par `n:resist-7` et `n:resist-4` (`PARC.q`, situations complètes : Unité Disponible d'Armure 4 à Résistance physique, Dégâts assignés ; anciens identifiants dans `RETIREES`, réponses effacées). Laissé, à signaler : le prix du Soin redit dans `village-monastere` (il faudrait réécrire la phrase du Village).
  **Puerto Rico, Nemesis, Imperium faits le 02/12/2026 (Paul : « applique la règle »)**, redites passées en référence repliée (rien n'est supprimé des sources) :
  Puerto Rico : `but` sans le choix du personnage (`but` [0], objet de `tour`) ; `tour` sans « celui qui choisit agit en premier » (`tour` [3]) ; `tuile` sans « occupé = fonctionne » ni la règle des bâtiments industriels (`bat` [1,6]) ;
  `grands` sans « 2 cases, un seul bâtiment, 4 PV » (`grands` [0]) ; `fin` sans les conditions 1 et 2 (`fin` [1,2]) ; `decompte` sans les trois sources de PV (`fin` [4]).
  Nemesis (`pts` accepte désormais `[i, k]` = phrase k du point i, comme Mage Knight) : `evenement` sans « le même sac sert aux jets de bruit » (`sac` [4]) ; `compte-tours` sans les conditions de fin (`fin` [0]) ;
  `intrus-arrive` sans « jeton sous sa pile, vierge dans le sac » (`bruit` [[3,0]]) ; `portes` sans « renforcé = 0 » redit (`bruit` [5]) ; `utiliser-salle` sans le jet de bruit des salles de sortie (`salles` [4], objet de `vaisseau` et `navette`) ;
  `feu-panne` sans les effets du feu déjà dits (`marqueurs` [[0,1]] : reste la propagation). Imperium : `ressources` sans `bases:act` (jetons Action et Épuisé), `phrases` sans `resoudre:p4`, `abandonner` sans `gloire:perm`, `gloire` sans `gloire:gloire` (redisait `bases:ren`).
  Laissés, jugés différents ou indispensables à une liste : squelette de la manche (`phases` de Nemesis), étapes numérotées du Nettoyage d'Imperium, couples règle + piège.
  Mage Knight, `groupe-attaquer` (02/12/2026, Paul : « ça fait gagner du temps, mais comment ? ») : point ajouté (`PARC.e…r`) « Pourquoi grouper / Pourquoi séparer » avec l'exemple Attaque 5 + Attaque 2 contre Armures 4 et 3 ;
  déduit de deux règles du tutoriel (« une carte ne sert qu'une fois par tour », « un groupe est vaincu en entier ou pas du tout »), signalé à Paul. Piège reformulé : « Vous ciblez toujours tout le groupe d'un coup, par habitude. »
  Mage Knight, `cite-conquise` (02/12/2026, Paul : question peu explicite) : quiz `cites:1` (« 2 Boucliers… quels bonus ? ») remplacé par `n:cite-bonus` (2 Boucliers contre 3 au Seigneur, on interagit et on finit son tour dans la Cité ; +2 Influence pour l'interaction, Limite +1 pour la pioche ; `cites:1` dans `RETIREES`).
- **Puerto Rico, repasse de Paul du 02/12/2026 (15 h)** : étape `tour` (« Choisir un personnage ») : ses deux pièges retirés (privilège pour tous, phase commencée par le Gouverneur ; `PARC.e.tour` n'a plus de `p`, FR et EN), ils redisaient l'accroche et les questions de l'étape ; 31 pièges restent. Étape `paysan` : piège abrégé « On pose sa nouvelle plantation et on la croit productive tout de suite. » (EN « People place their new Estate and expect it to produce at once. »), réfutation inchangée.
  Suite (15 h 16) : étape `paysan`, cas `['paysan',2]` (plantation de Café) remplacé par `['n','cafe']` (`PARC.q.cafe` : bonne réponse dictée par Paul, « … en phase du Recruteur, et si vous avez aussi une Brûlerie de Café avec un ouvrier » ; explication « Une plantation seule ne produit pas. » + l'ancienne ; l'original reste dans `chapitres.js`, non affiché) ; ancienne réponse `paysan:c2` effacée une fois (`ST.vCafe`). Étape `registre` : mini-jeu « Distribuer et remplir le Registre » retiré (`lab:'recruit'` ôté de `STEPS` ; `LABS.recruit` reste dans `ateliers.js`, non affiché), Paul : « il sert à rien ».
- **Encarts de soutien : don et achat affilié (demande de Paul, 02/12/2026, 16 h ; il a retenu les propositions 1, 2, 3, 6, 7)** : source unique `commun/soutien.js`
  (les pages posent `<div data-lrmp-soutien="type"></div>`, rempli par le script au chargement puis à chaque nouvel affichage par un `MutationObserver` : le script est chargé en différé, donc **ne pas appeler `lrmpSoutien()` dans un rendu, il n'existe pas encore au premier affichage** ; `window.lrmpSoutien(type)` rend le HTML ; textes FR et EN, lien Ko-fi, table `JEUX` des pages produit Ludum, suffixe affilié `?aff=72` ; chargé par `<!--COMMUN:soutien.js-->`
  dans les cinq `page.html`, dans le cache de `sw.py`) + section « soutien » de `commun/composants.css` (`.lrmp-soutien`, couleur `--app-accent`).
  `'epreuve'` : sous le bilan de l'épreuve finale **réussie** (Nemesis, Puerto Rico, Imperium : `id==='epreuve'` dans `suiteLab` / `suite` ; Mage Knight : `dcHtml`, `id==='ep'`) :
  « Ce tutoriel vous a servi ? », bouton « Offrir un café », puis **en français seulement** « Il vous manque la boîte ? » + « Acheter <jeu> sur Ludum » (`rel="sponsored"`)
  et la mention « Lien affilié : en achetant par ce lien, vous soutenez mon travail. Ludum me reverse une commission sur votre achat. » (formule demandée par Paul à 16 h 43, « quelque chose comme ça », mise au propre). Rien si l'épreuve est manquée et n'a jamais été réussie, rien d'affilié en anglais (boutique française). **L'encart reste affiché quand on revient sur l'épreuve déjà réussie** (`ST.fin.epreuve` ou `ST.done.epreuve`, `fin.epreuve` ou `done.epreuve` d'`imperium-tuto`, `chapDone` de Mage Knight ; correction du 02/12/2026, 16 h 35 : Paul, parcours terminé, ne voyait rien, l'encart n'apparaissait que juste après le bilan).
  `'partie'` : don seul, à la fin d'une partie avec un compagnon : solo d'Imperium (`again()` de `solo.js`), compagnon de Mage Knight (panneau « Partie terminée » de `compagnon.js`),
  Aeon's End (victoire enregistrée au journal, `affichage.js`). Clics comptés par GoatCounter (événements `clic-don-epreuve-<dossier>`, `clic-achat-epreuve-<dossier>`, `clic-don-partie-<dossier>` ; ajout de ma part, signalé).
  Textes de ma rédaction, poussés sans relecture (Paul corrige en ligne). Proposition 3 (« Acheter l'extension ») **non faite** : les extensions des tutoriels sont dans la boîte de base
  (Mage Knight Ultimate, Puerto Rico 1897), signalé à Paul. Proposition 7 (lien « Acheter le jeu » sur les cartes de l'accueil) : texte à lui soumettre avant de pousser.
  Après une modification de `commun/soutien.js` : `build.sh` des cinq applis puis `seo.py` ; du CSS : `chrome.py` sur chaque appli puis `seo.py`. Tests : fin de partie jouée dans le compagnon de Mage Knight ; solo d'Imperium et journal d'Aeon's End non joués jusqu'au bout.
- **Aeon's End, Expédition : choix des boîtes sur place (demande de Paul, 02/12/2026, 16 h 11)** : le formulaire « Nouvelle expédition » contient la liste repliable « Boîtes utilisées »
  (`#x-boxes`, `#x-boxlist`, `#x-boxsum`), la même que dans « Nouveau marché » ; la phrase dit « La caserne de départ est tirée dans ces boîtes : … ». `renderBoxes()` pose la liste aux deux endroits
  par `boxesInto(conteneur, préfixe)` (`affichage.js` ; cases `data-box`, jumelles tenues à jour), `boxSum()` écrit les deux compteurs ; `renderExp()` la repose et garde l'état déplié (`xboxes`).
  Même clé `ae-boxes2`, rien de neuf d'enregistré. FR et EN.
- **Aeon's End : don et achat discrets (demande de Paul, 02/12/2026, 16 h 21 : « élégant, discret, sans être invasif »)** : deux lignes de texte, sans cadre (`.lrmp-soutien-l`),
  posées par `commun/soutien.js` dans des `<div data-lrmp-soutien="type">` d'`interface.html` (remplis au chargement) : `ligne-don` sous le marché généré (« Cet outil est gratuit. Offrir un café »),
  `ligne-gamme` dans « Boîtes utilisées » de « Nouveau marché », **au-dessus de « Tout cocher / Tout décocher »** (déplacée à la demande de Paul, 16 h 31), en français seulement (« Il vous manque une boîte ? Voir la gamme Aeon's End sur Ludum (lien affilié pour soutenir mon travail) », mention dictée par Paul, table `GAMMES`).
  Clics comptés (`clic-don-ligne-aeons-end`, `clic-achat-gamme-aeons-end`). L'encart après une victoire enregistrée reste.
- **Accueil : ligne « Acheter le jeu sur Ludum (lien affilié) » sous les cartes d'appli : retirée le 03/12/2026 (demande de Paul)** (table `ACHAT`, styles `.achat` et événement `clic-achat-accueil-…` supprimés d'`index.html`). Les liens Ludum restent dans `commun/soutien.js` (`JEUX`, `GAMMES`) : **ajouter un jeu = compléter `JEUX` seulement.**
- **Encart de soutien dans le sommaire, parcours terminé (demande de Paul sur capture, 02/12/2026, 16 h 41 ; s'ajoute à l'encart de l'étape de l'épreuve, qui reste)** : dans les quatre
  tutoriels, entre « n chapitres terminés sur N » et le champ de recherche, un encart compact (type `'fin'`, `.lrmp-soutien-c`) quand **toutes les étapes du parcours** sont terminées :
  « Tutoriel terminé. Il vous a servi ? », « Offrir un café », et en français « Il vous manque la boîte ? Acheter <jeu> sur Ludum (lien affilié pour soutenir mon travail) ».
  Le titre tient toujours sur une ligne (demande de Paul, 16 h 52) : `white-space:nowrap` et taille `min(1em,6.5cqw)`, l'encart étant un conteneur (`container-type:inline-size`) ; un titre plus long demande de baisser `6.5cqw`.
  Nemesis, Puerto Rico, Imperium : `<div id="lrmp-fin" data-lrmp-soutien="fin" hidden>` dans `page.html`, affiché par `progress()` ; Mage Knight : posé par `renderNav()` quand `done===PARCOURS.length`.
  Clics : `clic-don-fin-<dossier>`, `clic-achat-fin-<dossier>`.
- **Phrase d'encouragement sous la barre de progression (demande de Paul, 02/12/2026, 17 h 34 ; textes dictés ou validés par lui)** : dans les quatre tutoriels, sous « n chapitres terminés sur N »,
  une phrase selon le nombre de chapitres terminés (`.lrmp-elan`, style dans `commun/composants.css`). Source unique : `outils/site/partage/elan.js` (`lrmpElan(ch, nb)`, FR et EN, inséré par
  `<script><!--PARTAGE:elan.js--></script>` dans les quatre `page.html`) ; `progress()` remplit `#lrmp-elan` (Nemesis, Puerto Rico, Imperium), `renderNav()` la pose dans Mage Knight.
  0 : « C'est parti pour le premier chapitre ! » ; 1 : « Bravo, c'est un bon début. » ; 2 : « Vous prenez le rythme. » ; 3 : « Trois chapitres déjà. Ça avance bien ! » ; 4 sur 8 : « La moitié est faite ! »
  (4 sur 7 : « Plus de la moitié est faite ! ») ; 5 sur 8 : « Rien ne vous arrête ! » ; reste 2 : « Plus que deux chapitres ! » ; reste 1 : « Vous y êtes presque : un dernier chapitre. » ; tout terminé : rien
  (l'encart de soutien prend la place). Les deux dernières se règlent sur ce qui reste, pour servir à 7 comme à 8 chapitres (adaptation de ma part, signalée). Anglais de ma rédaction.
  Après une modification d'`elan.js` : `build.sh` des quatre applis puis `seo.py`.
  Même jour : titre de l'encart du sommaire (`'fin'` de `commun/soutien.js`) « Bravo, tutoriel terminé 🔥 » puis, à la ligne, « Il vous a été utile ? » (EN « Well done, tutorial finished 🔥 » / « Was it useful? ») :
  deux lignes parce que le titre, plus long, ne tient plus sur une seule (choix de ma part, signalé) ; bouton « Offrir un café ❤️ » dans ce seul encart.
- **Mage Knight : mini-jeux compacts à la place du grand plateau simulé (demande de Paul, 02/12/2026, 17 h 39 : tutoriel long, jeux « trop denses » ; modèle = « Votre premier tour, seul » ; tri validé par lui)** :
  les mini-jeux `L…` (plateau simulé de `plateau.js` : carte entière, Source, panneau de consigne) ne sont plus dans le parcours. Six sont refaits au format compact
  (moteur `MJD` / `mjHtml()` / `mjAct()` dans `page.html`, type de cas `mj`, textes `PARC.mj` FR et EN ; petit dessin de cases `mjSvg`, main en cartes avec boutons Base / Amélioré / Inclinée,
  boutons « Entrer dans la case … », message d'erreur par la règle, « Réussi » + la règle) : `m-cartes` (2.3, Forêt à 3 avec Marche, Rage, Promesse, sans mana), `m-mana` (2.4, dés or, rouge, bleu : le dé or paie Marche améliorée),
  `m-explorer` (2.5, révéler puis Village), `m-reput` (2.6, recruter avec Réputation +2 ; `L3` retiré, un seul jeu sur l'étape), `m-orques` (3.1, quatre cases, détour par la Forêt), `m-nuit` (5.6, Forêt à 5, dé or inutilisable).
  Retirés des étapes, sans remplaçant : `L4` (3.6 Après le combat), `L11` (5.1 Jetons et Cristaux), `L5` (6.1 Vif et Brutal, l'arène `a-vif` reste), `L6` (7.1 Assaut, l'arène `a-fort` reste). Les leçons restent dans `plateau.js` (non affichées) ; « S'entraîner » n'est pas touché.
  Sauvegardes : au chargement, un ancien mini-jeu réussi vaut son remplaçant (`L0`→`m-cartes`, `L1`→`m-mana`, `L2`→`m-explorer`, `L10`→`m-reput`, `L9`→`m-orques`, `L8`→`m-nuit`), aucune clé changée.
  De ma rédaction, signalé à Paul : mains réduites à l'essentiel, dés de `m-mana` et `m-nuit` (or, rouge, bleu au lieu de vert, rouge, or : le jeu de Nuit exerce ainsi « or inutilisable la Nuit »), textes de situation et de réussite (tirés des leçons d'origine et des points de règle).
  **Question posée à Paul, en attente** : les arènes de combat (`a-…`) et les histoires « décision par décision » (`t-…`, `s-…`) sont-elles trop longues aussi ? Liste par chapitre et étape envoyée le 02/12/2026.
- **Règles de Paul du 02/12/2026 (18 h), tous les tutoriels, présents et à venir** :
  (1) **gabarit d'exercice = le mini-jeu compact** de Mage Knight (`mjHtml`) : une situation en deux phrases, un petit dessin, les cartes en main avec leur texte, des gestes vérifiés, la règle au moment de l'erreur et à la réussite ; pas de grand plateau, pas de panneau de consigne.
  (2) **Plus de « Piège » : un encadré « Bon réflexe » / « Bons réflexes »** (EN « Good habit(s) ») par étape, vert, qui ne donne que la règle dite positivement ; **on n'affiche plus la phrase fausse** (« on a l'impression que le jeu est blindé de pièges », « on lit des phrases fausses avant la vraie »).
  Source inchangée : `PARC.e[…].p = [[erreur, bon réflexe]]` ; l'erreur (`x[0]`) reste dans les sources pour écrire les questions, seule `x[1]` s'affiche, et doit se lire seule (sans « Non. », sans pronom qui renvoie à l'erreur).
  Rendu : `brH(liste)` dans les quatre `page.html` (étape, chapitre tenu pour connu, index de recherche), styles `.reflexe`, libellés `PARC.ui.br` / `brs`. Les 109 textes ont été réécrits le 02/12/2026 (FR et EN ; 60 à la main, les autres par simple retrait de l'amorce) : **réécriture de ma part, à relire par Paul**.
  (3) **Deux calculs au plus par étape** qui porte sur un calcul. Fait sur Puerto Rico 3.2 (`carrieres` : un cas et une question ; Palais du Gouverneur et `PARC.q.plafond` retirés de l'étape, réponses effacées une fois, `ST.vCalc`) ; **reste à passer sur les autres étapes des quatre jeux**.
  Même jour : Puerto Rico `carrieres` : encadré « jamais moins de 0 » et mini-jeu « Combien coûte ce bâtiment ? » (`lab:'build'`) retirés. Dessin `domaineD` corrigé (capture de Paul : Pesos sur le titre, PV sur le nom des bâtiments) : Pesos à droite du titre, PV imprimés sur une seconde ligne (« 1 PV », `PARC.tb.pvC`).
  Mage Knight : simulateur « Essayez : la Parade » retiré de 6.3 (`lab` ôté de `feu-glace`) ; à 6.4 (`resistances`), le simulateur d'attaque sort du panneau des règles et devient un panneau à part entre le mini-jeu et « Vérifier », titré « Simulateur d'attaque contre un ennemi Résistant » (`PARC.ui.simRes`). Paul a dit « réduire le bloc » : compris comme « le sortir des règles », le contenu du simulateur n'a pas changé (à confirmer).
  Phrases d'encouragement : en italique, toutes avec un point d'exclamation ; encart de fin « Bravo ! Tutoriel terminé 🔥 ».
- **Suite du 02/12/2026 (18 h 05 à 18 h 10), Paul : « tu peux trancher »** :
  *Deux calculs au plus* : relevé fait au navigateur sur les 182 étapes des quatre jeux (412 questions) et sur les consolidations. Seules deux étapes dépassaient : Puerto Rico `carrieres` (déjà réduite) et
  Imperium `compter` (quiz `['cartes',0]`, « 14 points… combien marquez-vous ? », retiré : il redisait le plafond de 10 de la situation ; réponse `compter:q0` effacée une fois, `store.vCalc`).
  Laissées telles quelles, jugées hors de la règle : les épreuves finales (dix moments, chaque calcul porte sur une règle différente ; Puerto Rico en a quatre) et les étapes à deux calculs.
  *Un bon réflexe ne parle que de son étape* (règle de Paul) : Puerto Rico `tuile` : « Les PV imprimés comptent toujours… » retiré (il parlait du décompte dans le chapitre Construire ; le réflexe de `grands` le dit au bon moment). Les autres relus : gardés.
  *Ce qu'on coche ou choisit dans un exercice dit ce qu'il fait* (règle de Paul, tous les jeux : « je coche Comptoir mais je ne sais pas ce qu'il fait ») : Puerto Rico, `chkB(id, nom, effet)` dans `ateliers.js` (FR et EN), styles `.chkc` :
  Maison de Commerce (privilège du Marchand, Comptoir, Petit Marché, Grand Marché), « Qu'est-ce que je produis ? » (Usine, privilège du Producteur), « Qu'ai-je le droit de garder ? » (Petit et Grand Entrepôt) ; effets lus dans `BI[…].fx` et `PARC.tb.rdef`.
  Relevé des autres jeux : Nemesis et Imperium ne cochent que des états (« La Reine est sur le plateau »), Mage Knight des cartes dont le texte est affiché : rien à changer.
- **Puerto Rico, prix de la Maison de Commerce (Paul, 02/12/2026, 18 h 11 : « c'est écrit sur le plateau, là tu demandes de connaître le prix par cœur »)** : sous le dessin `maisonD` (consolidation `marchand-seul`,
  et partout où ce dessin sert), un encadré donne les cinq prix (`PARC.tb.prixT`, valeurs de `PRICE`) et l'effet de chaque bâtiment présent chez les joueurs (`BI[…].fx`) ; même ligne de prix dans le mini-jeu « La Maison de Commerce » (4.2).
  **Règle générale : ce que le plateau affiche (prix, pistes, coûts) est rappelé à l'écran dans tout exercice qui en a besoin.**
  Cases `.chkc` rangées sur une grille de deux colonnes égales, même hauteur par ligne, une colonne sous 560 px (`.row:has(>.chkc)` ; capture de Paul, 18 h 12 : « toutes les tailles, placées au hasard »).
- **Puerto Rico, simulateur de chargement des navires replié (Paul, 02/12/2026, 18 h 14)** : à l'étape `navires`, le simulateur est dans un bloc replié « Simulateur : chargement des navires (facultatif) », que l'on ouvre si l'on veut (`PLIE` dans `page.html`, `details.labplie`, `PARC.ui.facult`). Pour replier un autre mini-jeu de Puerto Rico : ajouter son nom à `PLIE`.
- **Puerto Rico 5.4 (`entrepots`), question « Même situation avec un Petit Entrepôt occupé » (Paul, 02/12/2026, 18 h 18 : « quelle même situation ? »)** : elle renvoyait à une question restée à l'étape précédente. Remplacée par `['n','petit-ent']` (`PARC.q`, situation complète : fin de phase du Capitaine, 3 Maïs, 2 Sucre, 1 Café, Petit Entrepôt occupé ; mêmes réponses) ; l'original reste dans `chapitres.js`, non affiché ; ancienne réponse `entrepots:c0` effacée une fois (`ST.vEnt`). **À surveiller dans tout découpage : une question qui dit « même situation », « la même carte », « alors » dépend de sa voisine.**
- **Puerto Rico : toute question où l'on vend un baril rappelle les prix (Paul, 02/12/2026, 18 h 22, sur 6.3 « Marchand avec Petit et Grand Marché, vous vendez 1 Café »)** : `prixN(texte)` dans `page.html` ajoute la ligne des cinq prix (`PARC.tb.prixT`) sous la question dès que son énoncé dit « vendez », « vend », « sell(s) » (pas « vendre », ni « ne vendez rien ») : questions des étapes (`qBlock`), décisions des consolidations et de l'épreuve (`suite`, sauf quand le dessin `maisonD` les affiche déjà). Une question de vente neuve est donc couverte sans rien faire.
  **À rediscuter avec Paul (même principe, classement = déduction de ma part)** : Mage Knight fait donner de tête le coût d'un terrain de Nuit (consolidation `manche-seule` : Forêt 5 ; épreuve : Désert 3).
- **Puerto Rico 6.4 (`port`) : « Mini-jeu : fiches des petits bâtiments » retiré (Paul, 02/12/2026, 18 h 23 : « ce n'est pas un jeu », et rien ne justifie de voir tous les bâtiments à ce moment du parcours)** : `lab:'cards'` ôté de `STEPS` ; `LABS.cards` reste dans `ateliers.js`, non affiché (les fiches des bâtiments sont dans l'aide-mémoire).
- **Puerto Rico, dessin `domaineD` : ce que font les bâtiments (Paul sur capture, 02/12/2026, 18 h 25)** : sous le dessin (consolidations `construire-seul`, `domaine-seul`, `decompte-seul`), `batFx()` donne l'effet du bâtiment encadré (`vise`) dans un encadré, et celui des autres dans un bloc à déplier « Ce que font les autres bâtiments (n) » (`PARC.tb.batAut` / `batTous`, textes `BI[…].fx`).
- **Repasse « rien à connaître par cœur de ce que le matériel affiche », Mage Knight, Nemesis, Imperium (Paul, 02/12/2026, 18 h 25 ; classement = déduction de ma part)** :
  Mage Knight : les deux décisions qui faisaient donner de tête un coût de terrain de Nuit l'affichent dans l'énoncé (« Coûts de terrain : la Forêt coûte 3 le Jour, 5 la Nuit. » dans `PARC.cs.c5`, « le Désert coûte 5 le Jour, 3 la Nuit. » dans `PARC.l4.ep`).
  Nemesis : étape `deux-actions`, quiz du coût de la rafale (coûts imprimés sur le plateau Personnage) remplacé par `['n','deux']` (`PARC.q.deux`, nouveau dans Nemesis : « une seule action, est-ce permis ? » ; `qs()` de `page.html` accepte `['n', clé]`) ;
  étape `utiliser-salle` : les trois quiz « quelle salle fait quoi » retirés (fiche des salles). **Elle n'a plus de question : `check()` termine désormais à la lecture une étape du parcours sans question ni mini-jeu** (exception à « une étape se termine sur des réponses », signalée à Paul). Réponses effacées une fois (`ST.vMat2`).
  Imperium : rien de retiré.
  **Signalés à Paul, non tranchés** : Nemesis `devant-vous` (cadran d'oxygène et recycleurs au départ), `compte-tours` (case de départ du jeton Vaisseau), `reactions` (coût d'activation du robot à distance), `grenade` (touches d'une grenade) ; Imperium `instabilites` (coût pour jouer une Instabilité, écrit sur la carte) et les questions de mise en place d'`installer` (hors parcours).
- **Paul, 02/12/2026, 18 h 31** : *vocabulaire, tous les tutoriels* : **des questions s'appellent « Quiz », jamais « Mini-jeu »** ; « mini-jeu » est réservé aux vrais moments interactifs (arènes de Mage Knight, mini-jeux compacts).
  Fait : titre du bloc de cas de Puerto Rico (`h_cas_pratiques`) et de Nemesis (`titre_cas`) : « Quiz » (FR et EN, il disait « Mini-jeux » même pour une seule question) ; Mage Knight : `PARC.ui.quiz` quand l'exercice de l'étape n'est fait que de questions (histoires `story`, suites de décisions `dec`), « Mini-jeu(x) » sinon.
  Puerto Rico : mini-jeux « La fin est-elle déclenchée ? » (7.1, `lab:'endsim'`) et « Bonus d'un grand bâtiment » (7.3, `lab:'large'`) retirés des étapes (code gardé dans `ateliers.js`).
  *Matériel, réponses de Paul* : visibles sur le plateau ou la carte, donc retirés : Nemesis `devant-vous` (cadran d'oxygène et recycleurs au départ), `compte-tours` (case du jeton Vaisseau), `reactions` (coût du robot à distance), `grenade` (touches d'une grenade), réponses effacées une fois (`ST.vMat3`) ;
  Imperium `instabilites` (coût d'une Instabilité, écrit sur la carte), `store.vIns`, reprise à 13 situations (« Treize situations… »). Ces étapes sans question ni mini-jeu se terminent à la lecture (`check()` de Nemesis et d'Imperium).
- **Épreuve finale : terminée dès qu'on est allé au bout, quel que soit le score (demande de Paul, 02/12/2026, 18 h 37 ; remplace « terminée après une manche sans faute » partout ci-dessus)**, dans les quatre tutoriels :
  le but est que la personne finisse le parcours et voie l'encart de don et d'achat. Arrivé au bilan, l'étape `epreuve` est terminée (`finLab` de Nemesis et Puerto Rico, `IMP.fin`, `winCase('ep')` de Mage Knight) et l'encart de soutien s'affiche ;
  sans faute : message `bravo` ; avec des fautes : « Épreuve terminée, et le parcours aussi : vous pouvez jouer. Chaque ligne marquée ✗ ouvre l'étape à revoir ; vous pouvez refaire l'épreuve quand vous le voulez. » (`revoir` de `PARC.ep` ; Mage Knight : `PARC.l4.ep.finiT` / `fini`), le bilan règle par règle reste.
  Une épreuve manquée n'est plus comptée dans `ST.rate`. **Les consolidations de fin de chapitre restent « sans faute ».** Textes de ma rédaction (FR et EN).
- **Réponses de Paul du 02/12/2026 (19 h 08) aux douze questions en attente, en ligne le soir même** :
  *Consolidations de fin de chapitre : terminées à partir de 70 % (remplace « sans faute » partout ci-dessus)*, dans les quatre tutoriels. `seuil(t)`, `verdict(n, t, bravo)` et `clore(id, v)`
  dans `page.html` de Nemesis, Puerto Rico et Imperium ; `seuil`, `verdictT`, `dcCons` dans Mage Knight (suites `DC` et « Votre premier tour, seul » `PS.nb`). Le compte se fait sur les lignes du bilan
  (règles sans erreur) : 4 sur 5, 5 sur 6, 3 sur 4 ; à 2 ou 3 lignes il faut tout (Puerto Rico `decompte-seul`, Nemesis `tenir-seul`, Mage Knight `cite-seule`). Textes `PARC.ui.assez` / `court`
  (« Bilan : {n} sur {t} sans erreur. … », de ma rédaction, FR et EN). **Choix de ma part, signalés à Paul** : le défi d'entrée (chapitre tenu pour connu) demande toujours le sans-faute (un passage
  avec une erreur est noté dans `rate` avant d'être terminé) ; restent « sans faute », faute de bilan chiffrable : les arènes de Mage Knight (`combat-seul`, `ennemi-seul`) et « Votre premier tour, seul » d'Imperium.
  *Épreuves finales : deux calculs au plus.* Puerto Rico : restent le prix avec Carrières (m2) et Produire (m6) ; m4 (Recruteur : d'où vient l'ouvrier du privilège, qui se sert en premier), m5 (Registre : ce qui fixe le nombre)
  et m8 (quel baril peut-il vendre) reformulés sans calcul. Mage Knight : restent l'Attaque en phase 4 et les Dégâts sur l'Unité ; `mvt` (2 points, explorer coûte 2) et `fin` (« jusqu'à votre Limite ») reformulés. Nemesis et Imperium : rien à réduire.
  *Une question simple pour les cinq étapes qui se terminaient à la lecture* (de ma rédaction, tirées des points de règle de l'étape ; aucune ne reprend une question de rappel, d'étape ou d'épreuve) : Nemesis `PARC.q.droite`
  (`devant-vous` : perdre de la santé déplace le cube vers la droite), `avance` (`compte-tours` : il avance à chaque Nettoyage), `couloir` (`grenade` : un Intrus qui part dans un couloir défausse ses touches), `effet` (`utiliser-salle` : c'est l'action de salle qui résout l'effet) ;
  Imperium `PARC.q.jouee` (`instabilites` : jouée comme une Action, elle retourne dans la pile). **Avant d'écrire une question d'étape, vérifier `outils/site/rappels/<appli>.txt` : les rappels couvrent déjà beaucoup de facettes.**
  *Nemesis `tenir-seul`* : question « premier à choisir son objectif » retirée, **trois** décisions (contamination, suffocation, infection). *Puerto Rico `fin-du-tour`* : bon réflexe « action facultative » retiré.
  *Mage Knight* : arènes et histoires jugées de la bonne longueur (ne plus les raccourcir) ; `village-monastere` : « Village : recruter, se soigner » et « Monastère : recruter, se soigner, apprendre… » (prix du Soin dit à `se-soigner` ; le Monastère est une extension de ma part) ;
  6.4 `resistances` : le simulateur d'attaque est replié (`details.simplie`, « … (facultatif) », `PARC.ui.facult`, état ouvert gardé par `SIMO`).
  *Cœur ❤️* aussi sur le bouton de l'encart de l'épreuve (`commun/soutien.js`, type `'epreuve'` ; pas sur `'partie'`).
  *Repasse des bons réflexes* (106 restants) : huit réécrits pour se lire seuls et positivement (Puerto Rico `batisseur`, `hacienda` ; Nemesis `navette`, `fin-de-tour` [2] ; Mage Knight `encaisser`, `nuit`, `resistances`, `groupe-parer` [1]) ; les autres relus et gardés.
  **Retirées le soir même (Paul, 22 h 06 : « vraiment débile »)** : `droite` (`devant-vous`), `avance` (`compte-tours`) et `jouee` (Imperium `instabilites`) ; ces trois étapes se terminent de nouveau à la lecture, réponses effacées une fois (`ST.vSimple`, `store.vSimple`). Restent `couloir` (`grenade`) et `effet` (`utiliser-salle`). **Leçon : ne pas écrire une question dont la réponse va de soi ; mieux vaut une étape sans question.** Paul fera sa repasse de Nemesis.
  **Allègement des questions d'étape (Paul, 22 h 13 : retirer celles qui vont de soi ou qui se répètent ; « le but, c'est de voir si la personne a compris une fois, après elle va jouer »)** : 260 questions d'étape relues, 20 retirées (choix de ma part, liste donnée à Paul).
  Nemesis : `cadre` (les trois sorties), `fin-de-tour` (recycleur actif), `la-rafale` (1 touche par Adulte, déjà dans le cas), `utiliser-salle` (`effet`, étape de nouveau sans question) ; `ST.vAlleg`.
  Puerto Rico : `domaine` (1 ouvrier par demi-cercle), `tour` (personnage déjà pris), `paysan` (qui renouvelle), `producteur` (Raffinerie, moment du bonus), `fin-du-tour` (Pesos du Gouverneur et Gouverneur suivant : la question `reste` les reprend), `tuile` (Port sans ouvrier ; la reprise prend désormais le cas de la Brûlerie), `aventurier` (les autres ne font rien), `fin` (jetons PV) ; réponses restantes recopiées à leur nouveau rang (`ST.vAlleg`).
  Imperium : `melanger` (deck vide en plein tour), `decompte` (tours restants), `solstice` (Épuiser pendant le Solstice), tous trois doublons de la situation de l'étape, et `choisir` (« tous les autres joueurs ») ; `store.vAlleg` ; la reprise prend la question `choisir` pour cette étape.
  Mage Knight : `but:1` (`devant-vous`, matériel de départ) et `epineux:6` (`antre-donjon`, doublon du dé or) dans `RETIREES`.
  Sources inchangées (`chapitres.js`) : seules les listes `quiz` / `cas` de `STEPS` changent. **Avant d'ajouter une question : une seule par règle et par étape, jamais une question dont la réponse est dans l'énoncé ou le titre.**
  Nemesis 8.4 (`fin-de-partie`) : simulateur « survivre à l'éclosion » retiré (Paul, 22 h 39 ; `lab:'fin'` ôté de `STEPS`, `LABS.fin` reste dans `ateliers.js`, non affiché) ; l'étape garde sa question.
  **Formule d'achat : « sur Ludum », plus « chez Ludum » (Paul, 22 h 40)**, partout : encarts de `commun/soutien.js` (« Acheter <jeu> sur Ludum », « Voir la gamme … sur Ludum ») et ligne des cartes de l'accueil (« Acheter le jeu sur Ludum (lien affilié) »).
  Question 6 (mise en place d'Imperium `installer`) : Paul s'en moque, on n'y touche pas. **Firefox : toujours non testé** (pas de Firefox installable dans l'environnement) ; la règle des flèches est préfixée WebKit, donc sans effet sur lui.
- **Réponses de Paul du 03/12/2026 (0 h 01) aux questions en attente, en ligne** : *le défi d'entrée passe à 70 %* (remplace « demande toujours le sans-faute » ci-dessus), dans les quatre tutoriels :
  une consolidation réussie au premier essai à 70 % du bilan ou plus tient le chapitre pour connu ; seul un passage sous le seuil est noté dans `rate`. Nemesis, Puerto Rico, Imperium : `clore(id,v)` de `page.html`
  (`if(v[1])return finLab(id);rate(id)`) ; Mage Knight : `suiviDefis()` (suites `DC` : sous `seuil(tot)` ; « Votre premier tour, seul » : `PS.ok===false`). Un `rate` déjà enregistré reste (aucune clé ni format changé).
  Le texte du défi (« Réussi du premier coup… ») n'a pas changé. Testé au navigateur sur les quatre jeux (70 % au premier essai → connu ; raté puis réussi → pas connu), FR et EN, 1280 et 390 px.
  *Restent « sans faute », confirmé par Paul* : les arènes de Mage Knight (`combat-seul`, `ennemi-seul`) et « Votre premier tour, seul » d'Imperium. *Les 20 questions retirées le 02/12 ne sont pas remises.*
  *Prix du Soin retiré de la phrase du Monastère : validé. Les 8 bons réflexes réécrits : validés.* *Flèches des champs numériques dans Firefox* : Paul s'en moque ; Firefox ne s'installe pas dans l'environnement (essai du 03/12), sujet clos.
  *Cartes dessinées pour les bâtiments de Puerto Rico* : idée retirée de la liste « plus tard » (Paul : « tu peux enlever » ; compris ainsi, rien de tel n'existe sur le site, à confirmer s'il voulait autre chose).
  *Jeu suivant* : Brass Birmingham (Paul a la boîte) ou Greenwood (il n'a pas la boîte : dire après lecture du livret VF s'il suffit, le blocage de Spirit Island venait des textes de cartes absents du livret).
- **Ligne d'achat en bas du sommaire tant que le tutoriel n'est pas terminé (demande de Paul, 03/12/2026, 10 h 08 ; il a écarté la même ligne en tête de l'aide-mémoire ; rien dans les étapes)** : Nemesis, Puerto Rico, Imperium, Mage Knight,
  en français seulement : « Il vous manque la boîte ? Acheter <jeu> sur Ludum (lien affilié pour soutenir mon travail) », une ligne sans cadre (`.lrmp-soutien-l`, comme Aeon's End), type `'ligne-achat'` de `commun/soutien.js`.
  Nemesis, Puerto Rico, Imperium : `<div id="lrmp-achat" data-lrmp-soutien="ligne-achat">` après la liste du sommaire dans `page.html`, masqué par `progress()` quand toutes les étapes du parcours sont terminées (l'encart `'fin'` prend alors le relais, avec le « Bravo », le café et le rappel d'achat) ;
  Mage Knight : `.mk-achat`, posé par `renderNav()` tant que `done<PARCOURS.length`. Masquée pendant une recherche, et sur téléphone quand le sommaire est replié (Nemesis, Puerto Rico, Imperium ; Mage Knight l'affiche toujours, son sommaire n'est pas repliable) ; vide en anglais, donc invisible.
  Clics comptés : `clic-achat-sommaire-<dossier>` (à comparer dans trois semaines à `clic-achat-fin-…` et `clic-achat-epreuve-…`). **Constat signalé à Paul** : sur un écran de 800 px de haut, le bas du sommaire est sous la ligne de flottaison dans les quatre jeux (il faut faire défiler le sommaire) ; visible d'emblée à 1080 px. Autre place possible s'il la veut plus visible : sous la phrase d'encouragement, là où l'encart de fin apparaît ensuite. **Réponse de Paul (03/12/2026, 10 h 14) : la ligne reste en bas du sommaire ; peu visible sur téléphone, ce n'est pas grave.**
- **Points clos par Paul le 02/12/2026 midi** : Roi des rois, texte anglais des deux cartes : il n'a pas la carte anglaise, on garde la traduction maison, ne plus en reparler ; aide du solo d'Imperium
  (« La face A déclenche la fin de partie ») : **ne rien toucher**.
- **Retour d'une réponse de la couleur du bouton choisi (demande de Paul, 02/12/2026)** : Nemesis, Puerto Rico, Imperium : `.q:has(.opts button.right|.wrong) .why` (texte vert ou rouge, fond `--ok-soft` / `--bad-soft`, trait à gauche) et `.sc .out.ok|.bad` (Imperium : `.good|.warn`) pour les suites de décisions ; Mage Knight l'avait déjà (`.fb.good`, `.fb.bad`).
- **Imperium, retouches de Paul du 02/12/2026** : ordre Recherche « Une carte choisie du Marché, sans Instabilité. » ; tour montré, pas 7 « ici, la carte Civilisé » et pas 8 « Vous gardez les 2 cartes qu'il vous reste en main. » ; compteur de jetons : le bouton « Mélanger ma défausse en plein tour » devient « Devoir piocher, deck vide » (ce n'est pas une Action) ; question `deuxfois` reformulée sans les Tentes.
- **Textes d'étape courts (demande de Paul, 02/12/2026, valable pour tous les tutoriels)** : un long texte démotive ; synthétiser et ne pas redire ce que l'introduction, la liste ou les pièges de l'étape disent déjà. Fait sur l'étape `melanger` d'Imperium (fragment `['bases','deck']` retiré de l'étape, fragments `mel`, `m1`, `m2`, `temoin`, `sipossible` resserrés, FR et EN ; environ 330 mots → 220). Reste à passer sur les autres étapes et les autres jeux, en lui soumettant les textes.
  Mini-jeu « Faites tourner votre deck » (`lab-deck`) retiré de la même étape le 02/12/2026 (Paul : inutile en l'état) ; le fragment et `labDeck()` restent dans les sources, non affichés. L'étape n'a donc plus de mini-jeu : à remplacer seulement si une idée pertinente vient.
- **Imperium : le texte des cartes est affiché dans les exercices (demande de Paul, 02/12/2026 : « je suis aveugle »)** : sous chaque dessin `nationD` (tour montré, consolidation « zone de jeu »), un bloc `.nd-txt` « Ce que font ces cartes » donne le texte des cartes nommées présentes en jeu, en main ou Réservées (`PARC.tb.txt`, mêmes textes que `TXT` de `labGuided` : Tentes, Carpates, Conquête, Progrès, Instabilités) et dit que les cartes nommées par leur seule catégorie sont quelconques ; dans « Votre premier tour, seul », le texte des cartes n'est plus replié. Règle pour tout exercice futur, dans tous les jeux : une carte nommée dans un exercice a son texte à l'écran.
- **Cartes dessinées comme dans Mage Knight (demande de Paul, 02/12/2026, sur capture de la main de Mage Knight : « plus lisible et intuitif », voulu dans tous les modules Apprendre)** : Imperium fait : `carteJ(c, bouton)` dans `page.html` (bandeau de la couleur de la catégorie, nom, libellé « Épuiser » / « Choisir » / « Effet », texte, options de « Choisir » en liste, pastilles Dessous / Épuisée, bouton dans la carte), styles `.cjs`, `.cj` ; utilisée par `nationD` (zones En jeu et Main du tour montré et de « zone de jeu » ; elle remplace le bloc `.nd-txt`) et par `labGuided` (« Votre premier tour, seul » : boutons « Jouer » et « Épuiser » dans les cartes). Textes : `PARC.tb.txt`, `type`, `cc`. Le Marché garde ses vignettes. **Nemesis et Puerto Rico faits le 02/12/2026 (maquettes montrées, Paul : « parfait »)** : mêmes styles `.cjs` / `.cj` dans leurs `page.html`. Nemesis : `plan(e)` dessine la main en cartes (Fouille avec son texte `PARC.ui.cjFouille`, tiré du point de règle ; les quatre autres « Carte Action » quelconques, phrase `cjQuelc` de ma rédaction ; bouton « Défausser pour payer » dans la carte). Puerto Rico : `table(e)` pose les six cartes Personnage au-dessus du dessin (« Action pour tous », « Privilège », textes `PARC.tb.rdef` recopiés du tableau de l'aide-mémoire ; personnage en cours encadré, « Pris par … », Pesos en pastille) ; le SVG ne dessine plus les personnages (`viewBox` décalé). Les bâtiments de Puerto Rico ne sont pas passés à ce dessin.
- **Imperium, vocabulaire (demande de Paul, 02/12/2026)** : dans le tutoriel, on écrit « une carte Région », « une carte Tradition », « une carte Civilisé », « une carte Vassal » (pluriel « cartes Région »), plus « un Civilisé », « une Région » tout court ; en anglais « a Region card », « an Uncivilised card », etc. Fait par remplacement dans `contenu/<langue>/parcours.js`, `chapitres.js`, `ateliers.js` ; non touchés : les textes de cartes cités (entre guillemets, `TXT`, `PARC.tb.txt`), les titres de chapitre, « Expliquer le jeu », le glossaire, le solo. À respecter dans tout texte neuf.
- **Imperium, étapes `gloire` et `roi` clarifiées (demande de Paul, 02/12/2026)** : accroche de `gloire` dictée par Paul ; fragment `rdr` réécrit d'après le livret VF qu'il a cité : face A au départ ; première résolution : face A, puis la carte est retournée sur sa face B, ce qui déclenche le Décompte ; ensuite on résout la face B sans retourner la carte ; une fois par joueur. « Retournée face cachée » remplacé partout par « retournée sur sa face B » (tutoriel, simulateur, « Expliquer le jeu », schéma EN). Les deux faces sont dessinées en cartes `.cj k-ren` (HTML écrit dans le fragment `rdr`, demande de Paul) plutôt que décrites. Texte des cartes recopié des photos de Paul (1REN9A, 1REN9B) ; l'anglais des cartes est ma traduction, pas le texte officiel. Effets des deux faces donnés par Paul carte en main (A : Barbare 6 Progrès, Empire 3 Progrès + Développer sans payer ; B : Barbare 4 Progrès, Empire Développer sans payer) ; Regarder une Renommée la fait aussi résoudre. Pas de jeton Roi des rois dans Antique : l'étape dit que rien dans la boîte ne rappelle qui l'a déjà résolue, et qu'Horizons fournit un jeton par joueur (précision voulue par Paul). Mini-jeu « feuille de score » (`lab-score`) retiré de l'étape `compter` (Paul : pas pertinent) ; fragment et `labScore()` restent dans les sources.
- **Coche ✓ d'un chapitre terminé en vert (demande de Paul, 02/12/2026)**, dans le sommaire des quatre tutoriels : classe `.pn.ok` (`--ok` dans Nemesis et Puerto Rico, `--laurel` dans Imperium, `--good` dans Mage Knight), comme les coches d'étape.
- **Demande de Paul (30/11/2026) : chaque tutoriel doit avoir son chapitre « Vous avez déjà joué à ce jeu ? »** en tête du sommaire, comme Nemesis
  (reprise « Oui, et j'ai besoin de me rafraîchir la mémoire » + « Avant de jouer »). Fait : Nemesis, Mage Knight, Puerto Rico, Imperium.

## Langues

- **Langues du site : `fr` et `en` seulement.** Allemand et espagnol abandonnés (26-27/11/2026) : outils, tables et textes retirés ; il ne reste que les redirections des anciennes adresses et la recopie des sauvegardes « de: ».
- Une appli sans page dans la langue du visiteur s'ouvre en **anglais** (`FALLBACK`).
- Choix mémorisé dans `localStorage["site-lang"]` (bouton de langue de la barre, accueil). Sans choix, la langue du
  navigateur décide ; les robots ne sont jamais redirigés. `?lang=xx` dans l'adresse bloque la redirection.
- Accueil : `/` et `/en/` sont de vraies pages ; `/?lang=en` redirige vers `/en/` (anciens liens). **Plus aucune page en allemand**
  (Aeon's End allemand supprimé le 26/11/2026, décision de Paul : « on ne l'utilisera plus jamais ») : `/de/` renvoie vers `/en/`
  (`REDIRIGE` dans `seo.py`), `aeons-end/de.html` vers `aeons-end/en.html` (page écrite à la main, garder pour les anciens liens).
  Les pages de redirection sont ignorées par `langs.available()` et `verifier.py`.
- **Format de traduction commun pour les nouvelles applis** (modèle `outils/modele-appli`) : textes d'interface par clés dans
  `i18n/<langue>.json` (mêmes clés partout), contenu dans `contenu/<langue>.js` ; `assembler.py` signale les clés
  manquantes et reprend l'anglais. Une appli en plusieurs morceaux utilise des emplacements nommés `<!--CONTENU:nom-->`
  remplis par `contenu/<langue>/nom.js` ou `nom.html` (toutes les applis). **Toutes les applis sont au format commun** : on modifie `outils/<dossier>/` (gabarit, `i18n/`, `contenu/<langue>/`), jamais les pages, puis `build.sh`.
- État des traductions : `python3 outils/traduire_etat.py`.

## Commandes

Toujours depuis la racine du dépôt.

| But | Commande |
|---|---|
| Vérifier tout le site | `python3 outils/verifier.py` (`--rapide` : sans HTML ni vouvoiement ; html-validate : `npm i -g html-validate`) |
| Référencement, sitemap, accueil /en/ (et redirection /de/), cache PWA, métadonnées PDF | `python3 outils/site/seo.py` (à relancer après presque tout) |
| Avancement des traductions | `python3 outils/traduire_etat.py` |
| Créer une appli | `python3 outils/nouvelle_appli.py <dossier> <code> "<Nom FR>" "<Nom EN>" <#couleur> <glyphe> [police]` |
| Reconstruire une appli faite sur le modèle | `python3 outils/site/assembler.py <dossier>` puis `seo.py` |
| Reconstruire une appli | `sh outils/<dossier>/build.sh` (assembleur puis, selon l'appli, schémas, thème, précisions) puis `seo.py` |
| Barre du site + feuilles communes + polices d'une appli | `python3 outils/site/chrome.py <dossier>` |
| Pied de page | `python3 outils/site/pied.py <dossier> "<option du formulaire>"` |
| Schémas des tutoriels Mage Knight, Imperium, Puerto Rico | `python3 outils/site/schemas.py <dossier>` ou `--tout` (les `build.sh` de Mage Knight, Imperium et Puerto Rico le font) |
| Mage Knight : précisions (compendium BGG), questions de l'ancienne étape « Cas épineux », en-tête | `python3 outils/mage-knight/precisions.py` (contenu FR et EN dans le script ; `outils/mage-knight/build.sh` le lance) |
| Bouton de thème (Imperium, Aeon's End, Mage Knight) | `python3 outils/site/theme.py <dossier>` ou `--tout` (les `build.sh` de ces trois applis le font) |
| Accueil : « Quoi de neuf » et « À venir » | `python3 outils/site/nouveautes.py` (source `outils/site/accueil/nouveautes.json`) puis `seo.py` |
| Accueil : carte d'appli, de fiche, date de mise à jour | `python3 outils/site/accueil.py appli\|fiche <json>` ; `accueil.py maj <dossier ou pdf>` (badge « Mis à jour ») — ne pas couper sa sortie avec `\| head` |
| « Expliquer le jeu » : captures, planches de 3 écrans, débordements, texte Markdown | `python3 outils/site/expliquer.py <dossier> [--ecrans 1,5,aide,plus] [--fr\|--en] [--theme clair\|sombre]` (sortie `/tmp/lrmp-expliquer/<dossier>/`, voir `rapport.md`) |
| Images de partage | `python3 outils/site/og_images.py` (Playwright) |
| Test au navigateur | Playwright, Chrome `/usr/bin/google-chrome` (`--no-sandbox`) ; `python3 -m http.server 8766` à la racine |

Aucun script n'utilise de chemin fixe : tout se lance depuis la racine du dépôt.

## Procédures

### Ajouter un jeu
1. `python3 outils/nouvelle_appli.py pax-pamir pp "Pax Pamir" "Pax Pamir" "#d9a54a" "🐫"` : crée les sources
   (`outils/pax-pamir/`), l'entrée de `jeux.json`, le jeton `--jeu-pp`, la carte, le filtre et l'option du formulaire de
   l'accueil, les pages FR et EN, l'image de partage, le SEO, le sitemap et le cache.
2. Écrire le tutoriel et l'aide-mémoire dans `outils/pax-pamir/contenu/fr.js` et `en.js` (vouvoiement), enrichir
   `page.html` si l'appli a besoin d'ateliers, puis `python3 outils/site/assembler.py pax-pamir`.
3. Relire la carte (`outils/pax-pamir/carte.json` puis `accueil.py appli`) et les titres de `jeux.json` (titre ≤ 60 car.,
   description ≤ 160).
4. Citer le jeu dans l'introduction et la mention légale de l'accueil : `index.html` (FR et EN), `ACCUEIL` dans `outils/site/seo.py`.
5. `python3 outils/site/seo.py`, `python3 outils/verifier.py`, commit, push, suivre la publication.

### Ajouter une langue
Plus prévu (décision de Paul, 27/11/2026). Si Paul le redemande : `langs.py` (`ORDER`, `LABELS`), `pied.py`, `theme.py`, `seo.py` (`ACCUEIL_LANGS`, `ACCUEIL`, `LOCALE`, `FIL`),
`home_lang.py` + `accueil/<code>.json` (copie d'`en.json`), `i18n/<code>.json` + `contenu/<code>/` de chaque appli, `jeux.json` (`seo.<code>`).

### Faire une fiche
1. La dessiner dans un artefact **Design**, à partir du gabarit (artefact « Gabarit des fiches Less Rules, More Play »,
   sources dans `outils/fiches-gabarit/`) : A5 portrait 559×794 px (paysage 794×559 pour les listes), **fond blanc**,
   marges 26 px en haut, 30 px sur les côtés, titres dans la police de l'appli du jeu, texte Source Sans 3 en 12 px
   minimum, une seule couleur (celle du jeu en version foncée), pied
   « Less Rules, More Play · lessrulesmoreplay.com » **dans la couleur de la fiche**.
2. **Montrer la fiche à Paul dans le Design avant de la mettre sur le site.**
3. Copier les pages dans `outils/<jeu>-fiches/fr/`, produire le PDF avec le script du jeu dans `fiches/`, la version anglaise
   s'il y en a une. Scripts : Puerto Rico `outils/puerto-rico/fiches/gen.py` et `gen_en.py` ; Imperium `outils/imperium-fiches/en.py`
   puis `pdf.py` ; Mage Knight aide de jeu `outils/mage-knight-fiches/aide/aide.py` (FR, images dans `aide/img/`) et
   `aide/en.py` (EN : les pages FR traduites bloc par bloc via `aide/en.json`, même mise en page), module de quêtes `quetes/quetes.py` : un seul PDF de 12 pages, règles (1 à 8) puis scénarios (9 à 12, pages de
   `quetes/scenarios.py`) ; les anciennes adresses des scénarios reçoivent le même PDF.
   Nemesis : `outils/nemesis-fiches/gen_pages.py` (FR) et `gen_pages_en.py` (EN) écrivent les pages, puis `pdf.py`
   (aide de jeu en portrait, salles en paysage ; artefact Design « Fiches Nemesis: Retaliation · gabarit commun »).
   Toutes les fiches actuelles suivent le gabarit (relookées le 25/11/2026).
4. `python3 outils/site/accueil.py fiche <json>` (modèle : `outils/site/accueil/exemples/exemple-fiche.json`),
   puis `seo.py` (les générateurs de PDF effacent les métadonnées : auteur « Paul Moussard »),
   puis `python3 outils/site/fiches.py` (la fiche apparaît dans l'appli du jeu).

## Sauvegardes des visiteurs (règle absolue, 27/11/2026)

Les progressions, carnets et journaux vivent dans le stockage local du navigateur (`localStorage`). **Aucune mise à jour ne doit les faire perdre.**
- **Ne jamais renommer ni abandonner une clé** (`mk-carnet-v1`, `aeons-end-journal-v1`…). Registre : `outils/site/stockage.json` ;
  `verifier.py` met une ERREUR si une clé du registre n'est plus utilisée, et signale les nouvelles (`python3 outils/site/stockage.py --maj`).
- **Changer le format d'une donnée = migration** au chargement (lire l'ancien format, compléter avec les valeurs par défaut, ne jamais remettre à zéro).
  Les chargements actuels fusionnent déjà avec les valeurs par défaut (`Object.assign(blank(), …)`) : garder ce principe.
- Pages non françaises : `lang.py` préfixe les clés par la langue (`en:…`) ; ses fonctions d'origine restent dans `Storage.prototype.__lrmp`.
  Retirer une langue = recopier ses clés vers une autre (fait pour `de:` → `en:`, une fois, `lrmp-mig-de`).
- Ne jamais changer de domaine sans plan de récupération : le stockage est rangé par adresse. Ancien domaine : `outils/site/recuperation/`
  (Worker Cloudflare `paulmoussard.com/recuperer` → `#lrmp-import=` ; mise en place par Paul, voir `LISEZMOI.md`).
- **Rien à faire pour les visiteurs** (choix de Paul : pas d'export ni d'import à leur demander). `commun/sauvegarde.js` (chargé par le pied de chaque appli,
  posé par `pied.py`, et par l'accueil) demande `navigator.storage.persist()` (sauf Firefox), reçoit `#lrmp-import=` et, une fois `RECUP_ACTIF` à `true`,
  fait une seule fois par navigateur le détour par `paulmoussard.com/recuperer` (repli sans Worker : `recuperer.html`, ne pas supprimer).
  Export / import en fichier : codés (`lrmpSauvegarde`, attributs `data-lrmp-sauver` / `data-lrmp-restaurer`), boutons retirés du pied (`SAUVE` dans `pied.py`).
- **Worker abandonné (décision de Paul, 03/12/2026, 17 h 08 : plus personne ne passe par paulmoussard.com)** : `RECUP_ACTIF` reste à `false`, le code de récupération reste en place (inactif) ; ne plus le proposer.

## Points d'attention

- **GoatCounter** (statistiques, code `shell`) : posé par `pwa.py` ; `verifier.py` signale une page sans lui.
- **Formulaire « Votre avis »** (Google Forms, dans `index.html`) : chaque jeu y a une option (`formulaire` dans `jeux.json`) ;
  `pied.py` refuse un jeu absent du formulaire. Le service worker ne met jamais en cache `docs.google.com`.
- **Ko-fi** : `https://ko-fi.com/paulmoussard` (barre du site, pied, accueil).
- **Service worker** : réseau d'abord pour les pages, cache d'abord pour le reste ; `VERSION` = empreinte du contenu,
  recalculée par `seo.py` → `sw.py`. Ne pas l'écrire à la main.
- **Feuilles communes** : un changement de `commun/*.css` doit être suivi de `chrome.py` sur chaque dossier d'appli
  (nouvelle empreinte `?v=`) et de `seo.py`.
- Les pages `en/` et `de/` de l'accueil sont générées : toute retouche se fait à la source (`aeons-end/de.html` : redirection écrite à la main).
- `localStorage` toujours dans `try/catch` (navigation privée, stockage bloqué).
- Contrastes : AA (4,5:1) pour le texte ; `assembler.py` assombrit la couleur du jeu pour les thèmes clairs.
- Schémas du tutoriel Nemesis : `outils/nemesis/figures.py` écrit `contenu/fr/schemas.js` et `contenu/en/schemas.js`, puis `assembler.py nemesis` ;
  SVG dans la page, couleurs des variables de l'appli (thèmes clair et sombre), légende et texte alternatif dans les deux langues.
- **Thèmes** : chaque appli a un bouton ◐. Nemesis et Puerto Rico : dans leurs sources. Imperium, Aeon's End, Mage Knight :
  `theme.py` ; Imperium suit le système par défaut, Aeon's End et Mage Knight restent sombres par défaut (le clair est une option).
  Une couleur écrite en dur dans ces pages doit avoir sa version claire dans `outils/site/themes/<code>.css`.
- Points ouverts : noms anglais des salles
  aléatoires de Nemesis (traductions maison sauf Shelter et Technical Corridor Entrance).

## Décisions de Paul

- **Précisions de règles (FAQ, compendium, errata), dans toutes les applis** : encadrés titrés simplement « Précisions » (« Clarifications »), jamais « officielles », sans nom de source, de version ni de date dans les encadrés ni dans le texte (pas de « (FAQ officielle) »). La source n'est citée qu'à deux endroits : deux lignes sous « Apprendre les règles » en tête de la colonne des chapitres (« D'après le livret de règles » / « Avec les précisions de … ») et un remerciement avec liens dans la mention en bas de page (Nemesis : Bernaar ; Mage Knight : BillNC). Pas de pitch sous le titre.
- **Versions de règles suivies** (vérifiées le 26/11/2026, aucune règle du tutoriel ne contredit un erratum) :
  Mage Knight = livret de l'édition Ultimate (Intrafin) + Q&A Compendium de BillNC (août 2026, dernière version) ;
  Nemesis = livret VF + FAQ officielle v1.2 (+ précisions de la FAQ VF v1.1 d'avril 2026, Antoine Prono, remercié dans le pied) + recensement de Bernaar (à jour) ;
  Puerto Rico 1897 = livret de l'édition corrigée de 2023 ; Imperium = livret Horizons VF du 19 juillet 2026 (contient les errata
  d'Antique) ; Aeon's End = pas de partie « Apprendre », le mode Expédition suit Une Ère Nouvelle (pied de page).
  À revoir si un éditeur publie une nouvelle FAQ ou un nouveau livret.
- **Agricola : projet abandonné.**
- **Français et anglais seulement** (26-27/11/2026) : allemand et espagnol abandonnés, plus aucune trace dans les outils ; ne traduire aucune appli dans une autre langue sans que Paul le demande.

## À faire (par ordre d'intérêt)

0. **Repasse « Apprendre » de Paul (relecture étape par étape) : terminée sur les quatre jeux** (Puerto Rico, Nemesis, Mage Knight, Imperium ; 02/12/2026, 22 h 44). Accueil : entrée « Tutoriels allégés » en tête de « Quoi de neuf » (texte validé par Paul).
0. **Repasse pédagogique (chantier en cours, document de Paul ; méthode dans `outils/PEDAGOGIE.md`)** : lots 1 et 2 faits sur les quatre jeux ;
   lots 3 et 4 faits sur les quatre jeux : **Nemesis**, **Mage Knight**, **Puerto Rico** et **Imperium** (01/12/2026). Relectures de Nemesis (consolidations,
   épreuve finale) et d'Imperium (captures, trois écarts au plan) : Paul, 01/12/2026 : « c'est bon pour moi ». Accueil à jour (« Quoi de neuf » du 01/12/2026).
   Messages de première publication Reddit et BGG préparés pour Puerto Rico et Imperium (modèle : celui de Nemesis, émojis, « coming soon » pour « Expliquer le jeu »).

0 bis. **« Quoi de neuf » et « À venir » sur l'accueil (demande de Paul, 30/11/2026, en ligne ; but : montrer que le site est actif)** :
   deux cartes côte à côte **sous l'accroche**, à la place de la liste des quatre atouts : « Quoi de neuf » et « À venir », **2 entrées chacune** (choix de Paul, 01/12/2026 ; `nouveautes.py` n'affiche que les 2 premières).
   Choix de Paul : il a préféré ces deux cartes en haut à la pastille d'une ligne que j'avais proposée (ne pas la remettre). Masquées pendant
   une recherche ou un filtre. Source : `outils/site/accueil/nouveautes.json`, puis `python3 outils/site/nouveautes.py` et `seo.py`
   (bloc `<!--neuf-->` d'`index.html`, à ne pas écrire à la main ; `<!--actu-->` reste vide). **À chaque mise en ligne notable : ajouter l'entrée
   en tête de `neuf` et tenir « À venir » à jour.** Ne rien y annoncer que Paul n'a pas décidé (pas de Pax Pamir). Toujours nommer les jeux concernés (jamais « les quatre jeux »), et soumettre le texte à Paul avant de pousser.

1. **Schémas** : faits et validés par Paul, en FR et EN (Nemesis 11, Mage Knight 6, Imperium 4, Puerto Rico 2 ; les 9 derniers
   ajoutés le 26/11 : mana, tour, Niveaux ; Marché, zones des cartes, fin de partie ; actions, phase Intrus ; Carrières).
   Écartés par Paul : « plusieurs ennemis » de Mage Knight (`mk_groupe` reste dans schemas.py, non utilisé). Piste : versions interactives.

2. **« Expliquer le jeu » : prochain chantier. Passation complète dans `outils/EXPLIQUER.md`** (méthode, état des brouillons, problème de plein écran
   réglé le 01/12/2026, leçons des corrections de Paul sur Mage Knight). Nemesis, Mage Knight, Puerto Rico et Imperium en ligne et validés (Imperium le 02/12/2026, accueil à jour).
   Durée d'Imperium posée le 02/12/2026 (8 minutes). Texte de première publication de Puerto Rico rédigé pour lui le 02/12/2026 midi (formule « Free and unofficial… » à caler sur celle de sa publication Imperium, dont je n'avais pas le texte). Annonces complètes rédigées pour lui le 02/12/2026 (23 h) pour Imperium, Puerto Rico, Nemesis et Mage Knight, au format de son annonce Puerto Rico (« Good habits » à la place de « pitfalls », liens `/en/?jeu=<code>`). Publications Reddit et BGG d'Imperium et de Puerto Rico : **faites par Paul** (03/12/2026). Toute publication BGG ou Reddit finit par « If you found this post helpful, a thumbs up helps more players find it. Thanks! 👍 » (demande de Paul, 03/12/2026).
   Aeon's End : pas concerné.
3. **Outil de conception d'« Expliquer le jeu »** : fait (`outils/site/expliquer.py`, 26/11/2026). À lancer pour chaque série de captures
   à montrer à Paul (planches `fr-clair-*` d'abord) et avant chaque mise en ligne (rapport sans débordement, anglais complet).
   Constat du 26/11 : en plein écran 1366×768, Nemesis déborde sur les écrans 3, 5, 6, l'aide-mémoire et « Pour plus tard »
   (jusqu'à 122 px, boutons hors de l'écran) ; Mage Knight sur l'aide-mémoire et « Pour plus tard » ; Imperium sur l'aide-mémoire (9 px). Rien en 1920×1080 ni sur téléphone.
   **Réglé le 01/12/2026 (accord de Paul sur captures avant / après)** : en plein écran, `ajuster()` (`partage/expliquer.js`) resserre le contenu de la carte
   par pas de 4 % (`--ex-z`, `zoom`, jusqu'à 76 %) tant que la boîte dépasse l'écran ; les boutons gardent leur taille. Un écran qui tient n'est pas touché.
   Rapport sans débordement sur Nemesis, Mage Knight, Puerto Rico, Imperium (FR, EN, 1366×768, 1920×1080, téléphone). Écran le plus serré : Nemesis 3 (76 %).
4. **Recherche dans l'aide-mémoire** : faite le 02/12/2026 sur les quatre jeux (voir « Recherche dans les tutoriels »). Accueil mis à jour le 02/12/2026 à la demande de Paul : entrée « Quoi de neuf », et « À venir » = schémas interactifs + « Prochain jeu : Spirit Island » (ligne confirmée par Paul le 02/12/2026 midi).
5. **Schémas interactifs** (demande de Paul, 01/12/2026) : **pilote de trois en ligne le 02/12/2026**, un par famille (plan validé par Paul), à faire valider avant de généraliser :
   *pas à pas* = la manche de Nemesis (`'inter': 'pas'`, `'pas'` dans `figures.py` : les textes sont les points de règle de l'étape et la légende) ;
   *valeurs à régler* = « Des Dégâts aux Blessures » de Mage Knight (`"inter": "tranches"` + `"l"` dans `schemas.py` : prédiction, puis tranches dessinées ; Héros seulement, Armure 2 à 5) ;
   *toucher pour voir* = les zones de cartes d'Imperium (`"inter": "zones"` + `"textes"`, recomposés à partir de la description et de la légende du schéma).
   Moteur : `commun/schemas.js` (chargé par `<!--COMMUN:schemas.js-->`, dans le cache de `sw.py`) + section « schémas interactifs » de `commun/composants.css` ;
   une `<figure data-inter>` porte des parties `data-k` (et `data-z` si cliquables) et une liste cachée `ol.lrmp-inter-t`. Le dessin d'origine reste affiché tant qu'on n'y touche pas.
   **Pilote validé par Paul le 02/12/2026 midi (« c'est bon pour moi »). Reste : le tri des 20 autres schémas (interactif ou fixe), à lui soumettre.** Puerto Rico ne charge pas encore `schemas.js`.
6. Search Console : fait (changement d'adresse vers lessrulesmoreplay.com et sitemap envoyés, 26/11/2026).

Pax Pamir : ne pas en parler à Paul ni le proposer ; il le relancera lui-même.

## Prochains jeux à couvrir (liste et ordre donnés par Paul, 02/12/2026)

1. **Spirit Island**.
2. **Greenwood** : à voir s'il y a besoin d'un tutoriel, selon le livre de règles.
3. **Kingdom Come** : à voir s'il y a besoin d'un tutoriel, selon le livre de règles.
4. **Brass Birmingham**.

État au 02/12/2026 (rien de construit) : **Spirit Island** : plan soumis à Paul dans le Claude Doc « Spirit Island · plan du tutoriel » (https://claude.ai/artifact/Xdzg7oNDnrteKHxC4Y9TmE ; 7 chapitres, 34 étapes, 24 pièges, 8 décisions à valider : livret VF et tirage, esprit du tour montré, photos du matériel…). **Tutoriel lancé par Paul le 02/12/2026 au soir** : plan mis à jour selon ses règles pédagogiques du 02/12 (nouvelle section « Règles pédagogiques appliquées » ; les 24 pièges sont des « Bons réflexes » réécrits pour se lire seuls, l'erreur n'est plus affichée ; consolidations au gabarit mini-jeu compact ou « Quiz », terminées à 70 % ; une question au plus par étape ; épreuve finale terminée quel que soit le score). Proposé à Paul, en attente de son accord : dossier `spirit-island`, code `si`, couleur turquoise `#3fc9b0`, police de titre Alegreya (à héberger dans `commun/polices/` ; repli : Marcellus). **Rien n'est construit tant qu'il n'a pas validé les 8 décisions et fourni le livret VF et les photos.** Reçu de Paul le 02/12/2026 (23 h) : le livret **anglais** version 23.08 (`SISL-CORE_Rulebook.pdf`, 32 pages ; non versé au dépôt, à lui redemander en pièce jointe) : l'erratum « +1 Désolation » y est imprimé dans la mise en place (décision 6 réglée) ; le dos de couverture donne l'ordre du tour, les dégâts, la santé et la Peur de chaque pièce, et le plateau Envahisseurs affiche l'ordre des phases et la Peur d'un Village ou d'une Cité détruits : ces valeurs se rappellent à l'écran, on ne les demande jamais. Le plan a été écrit sur un tirage plus ancien : à recouper avec la version 23.08 avant d'écrire. Toujours attendus : les termes français (livret VF, ou termes donnés par Paul d'après sa boîte), les photos du matériel, la page Ludum, ses réponses aux décisions 1 à 5, 7 et 8, son accord sur le code, la couleur et la police. Chapitre 7 : pas de consolidation propre en plus de l'épreuve finale (signalé, sans réponse). **Recoupement du plan avec le livret 23.08 fait le 02/12/2026 (23 h 30), page par page contre le tirage de 2018 (Paul a joint les deux PDF ; même pagination, les renvois de pages du plan restent justes)** ; écarts signalés à Paul : (1) p. 6 erratum « exactement 1 Désolation de plus, quel que soit le nombre de joueurs » imprimé ; (2) p. 8, 16 et 20 : « on ne choisit pas la cible en phase Esprits, mais en phase Pouvoirs Rapides ou Lents » est désormais **dans le livret** (le plan le donnait comme précision de FAQ : bon réflexe n° 6 sourcé livret) ; (3) p. 17 : principe renommé « You don't have to use a Power » : on renonce aux effets du texte, on garde les éléments (utile pour un seuil), l'Énergie n'est pas rendue ; (4) p. 18 et glossaire p. 31 : Remplacer = échanger la pièce contre une autre (ni « retirer » ni « ajouter »), les dégâts sont gardés ; (5) p. 9 : le jeton de rappel de l'île désolée se pose sur « Earned Fear Cards » ou sur l'emplacement Ravager ; (6) p. 3 : la carte de progression s'ajoute aux cartes uniques ; (7) dos de couverture (p. 32, « VER : 23.08 ») : il imprime aussi « chiffre découvert le plus élevé » des deux pistes, « Reclaim One : à chaque phase Esprits », Site Sacré = 2 Présences ou plus, « Désolation si 2 dégâts ou plus », la référence des cibles et des portées : **les bons réflexes n° 1, 19 et 23 et les lignes du noyau correspondantes portent sur du matériel imprimé : à rappeler à l'écran, sans question dessus** (à confirmer par Paul : le dos du livret compte-t-il comme « sur la table » ?). Aucune règle du plan n'est contredite par la version 23.08. Paul a rejoint le « Résumé FR v4 » (document de fan, trois extensions mêlées) : il ne donne ni les quatre terrains, ni les noms d'Esprits et de cartes Pouvoir, ni le nom français des marqueurs ; à lui demander s'il vaut comme source des termes. **PROJET SPIRIT ISLAND EN SUSPENS (décision de Paul, 02/12/2026, 23 h 58)** : il n'a pas la boîte, donc ni photos ni textes de cartes ; rien n'est construit, aucune appli créée, décisions 1 à 5, 7 et 8 et identité (`spirit-island`, `si`, `#3fc9b0`, Alegreya) toujours sans réponse. **Reçu de Paul le 03/12/2026 (captures du jeu numérique Steam, en anglais, et photo du plateau A)** : plateau de la Rivière recto et verso (mise en place : 1 Présence dans le Marais de plus grand numéro de son plateau de départ), ses 4 cartes uniques, les 7 cartes de progression avec leur texte (Crues subites : 1 Dégât, +1 si la terre est côtière), plateau Envahisseurs, cartes Envahisseurs I à III, niveaux de Terreur, 8 cartes Peur ; le jeu numérique mêle les extensions (Événements de Branch & Claw, cartes Désolation non sûres) : ne pas s'en servir. Plateau A (face équilibrée) : 1 Montagne vide, 2 Marais (Cité, 1 Dahan), 3 Jungle (2 Dahan), 4 Désert (1 Désolation), 5 Marais vide (Présence de la Rivière), 6 Montagne (1 Dahan), 7 Désert (2 Dahan), 8 Jungle (1 Village). **Le français manque toujours (Paul ne l'a pas au 03/12/2026)** : j'ai conseillé d'attendre plutôt que de traduire ou de faire l'anglais seul. **CONSTRUCTION LANCÉE LE 03/12/2026 (accord de Paul : version anglaise d'abord, et une version française avec les noms de cartes en anglais en attendant l'édition française), en ligne sur `main` depuis le 03/12/2026, 11 h 15 (Paul : « tu peux pousser ce que tu as fait et continuer »), avec deux chapitres sur sept**. **Mention « Bêta » (demande de Paul, 03/12/2026, 11 h 17)** : pastille à côté du titre de l'appli (`.beta`, clé `beta`), ligne sous « Apprendre les règles » (`.betanote`, clé `beta_note` : nombre de chapitres écrits, et en français les cartes en anglais), étiquette « Bêta » jaune à côté de « Nouveau » sur la carte de l'accueil (table `BETA` du script d'`index.html`, posée par `decorate()` dans un conteneur `.badges` ; retirer `si` de `BETA` à la fin) et texte de la carte (`carte.json` puis `accueil.py appli`) ; **à mettre à jour à chaque chapitre ajouté (« quatre chapitres sur sept »), et à retirer quand les sept sont écrits** (carte de l'accueil : texte par défaut, sans « Bêta », demande de Paul du 03/12/2026 ; seule l'étiquette « Bêta » à côté de « Nouveau » le signale ; lien Ludum de la gamme `8496-gamme-spirit-island` dans `JEUX`). Dossier `spirit-island`, code `si`, couleur `#3fc9b0`, police Alegreya (hébergée, `commun/polices/alegreya-*`, `FICHIERS` de `polices.py`), thème clair / sombre dans les sources (bouton ◐), `build.sh` = assembleur. Moteur neuf et court dans `outils/spirit-island/page.html`, tout le contenu dans `contenu/<langue>/parcours.js` (`PARC` : `blocs`, `venir` = chapitres pas encore écrits (grisés dans le sommaire, comptés dans « n chapitres terminés sur 7 », l'encart de fin ne s'affiche pas tant qu'il en reste), `e` = étapes avec leurs points de règle `r`, bons réflexes `p`, référence `ref`, questions `q` (bonne réponse en premier), `fig`, `lab` ; `tm` tour montré ; `cs.ps` consolidation ; `tb` textes des dessins et des cartes ; `aide`). Sauvegarde `si-tuto` par identifiants d'étape (`done`, `cur`, `q`, `fin`, `rate`, `connu`), `si-tab`, `si-theme`, au registre. Dessins : `ile(e)` (schéma du plateau A, voisinages 1-2, 1-4, 1-5, 1-6, 2-3, 2-4, 3-4, 4-5, 5-6, 5-7, 5-8, 6-8, 7-8 : lus sur la photo de Paul et de mémoire, à confirmer), `fiche(e)` (Croissance et pistes de River Surges in Sunlight), `carte()` (les 4 cartes et le pouvoir inné avec leur texte), `scene(e)`. **Écrits et testés (FR, EN, 1280 et 390 px, 0 erreur JS, 0 débordement) : chapitres 1 « Le cadre » (3 étapes) et 2 « Votre premier tour » (6 étapes : tour montré en 9 moments, Croissance, Énergie et cartes jouées, Lire une carte Pouvoir, Rapide ou Lent, « Votre premier tour, seul » en 5 décisions, terminé à 70 %, défi d'entrée du chapitre 2).** **Chapitres 3 « Les Envahisseurs » (6 étapes : trois cartes qui glissent, Exploration, Construction, Ravage, riposte des Dahan, « Une phase des Envahisseurs, seul ») et 4 « Désolation et Présence » (4 étapes : ajouter une Désolation, la cascade, la défaite, « Une terre désolée, seul ») en ligne le 03/12/2026 à midi**, FR et EN, testés comme les deux premiers ; consolidations `c3` et `c4` = cinq décisions sur le dessin du plateau A (scènes `C3`, `C4` de `page.html`, textes `PARC.cs`), défis d'entrée des chapitres 3 et 4 ; aide-mémoire complété (Ravage, Désolation, Peur d'un Village ou d'une Cité, tableau des pièces). Restent à écrire : chapitres 5 « Agir sur l'île », 6 « Peur et Terreur », 7 « Grandir ». Tour montré (mise en scène de ma part) : solo, plateau A, Présence en 5, Exploration de départ Désert (4 et 7), Croissance option 2 (Présences en 7 et 4), 2 Énergies, Flash Floods (Rapide, détruit l'Explorateur de 4) et River's Bounty (Lente, +1 Dahan et +1 Énergie en 7), Massive Flooding seuil 1 (Repousse le Village de 7 vers 8), Exploration Montagne (1 et 6), puis Ravage du tour 2 en 7 (1 Dégât : ni Désolation ni Dahan détruit, riposte des 3 Dahan). Français provisoire : termes relevés sur TricTrac (Repousser, Rassembler, Récupérer, Site Sacré, Désolation, Village, Cité, Ravage, Construction, Exploration, Croissance, pouvoir inné) ; **de ma part, à confirmer** : Marais, Montagne, Jungle, « le Temps passe », piste « Cartes jouées », Santé, Dégât, « emplacement Désolation », et tout le texte français des cartes. Pas encore faits : chapitres 3 à 7, rappels « Avant de continuer », reprise et mini-quiz, retour après 18 h, épreuve finale, « Expliquer le jeu », aide-mémoire complet (il ne couvre que les chapitres 1 et 2). Écart au plan : la consolidation du chapitre 2 est un quiz de cinq décisions dessinées, pas encore un mini-jeu à gestes. Site de cartes en anglais signalé par Paul : https://sick.oberien.de (cartes chargées par script, à lire au navigateur). **Pour la version française définitive, il faut toujours 9 photos de l'édition française** : fiche de Jaillissement de la rivière étincelante recto et verso, ses 4 cartes Pouvoir, sa carte de progression, un plateau d'île (face équilibrée), le plateau Envahisseurs ; utiles : carte Désolation recto verso, 3 cartes Envahisseurs (niveaux I, II, III), 2 ou 3 cartes Peur, un séparateur de Terreur, les aides de jeu. Acquis d'ici là : livret anglais 23.08 recoupé ; aide de jeu Eolindel v1.3 jointe par Paul (fan, extensions mêlées) : terrains Jungle, Désert, Montagne, Fange ; Esprits débutants Frappe cinglante de l'éclair, Jaillissement de la rivière étincelante, Force vitale de la terre, Ombre vacillante de la flamme ; zones Réserve de Peur, Peur générée, Cartes Peur gagnées ; faces Luxuriante / Désolée ; « Phase du Temps ». Noms trouvés en ligne (forum TricTrac 2019 et Résumé FR v2.3, **sources secondaires, à confirmer sur les cartes**) : Don de la rivière, Emporté par les eaux, Crues subites, Bénédiction de vigueur, pouvoir inné Inondation de masse. **Trois termes non tranchés** : Site sacré (Résumé, TricTrac) ou Lieu sacré (Eolindel) ; séparateur ou intercalaire de Terreur ; Récupérer ou Reprendre. Le texte des cartes n'a pas de source fiable en ligne (deux pages se contredisent sur Crues subites) : **ne pas l'écrire de mémoire**. Piste non vérifiée pour le livret VF : `https://trukmuchspot.fr/wp-content/uploads/2019/08/spirit-island-regles.pdf` (PDF sans texte lisible par l'outil ; à faire télécharger et joindre par Paul). L'accueil annonce encore « Prochain jeu : Spirit Island » dans « À venir » : question posée à Paul (laisser, retirer ou remplacer), ne rien changer sans son texte. **Greenwood** : avis donné, un tutoriel court du jeu de base se justifie (il faut le livret VF). **Kingdom Come** : avis donné, pas de tutoriel (le livret et les exemples de l'éditeur suffisent, anglais seulement pour l'instant) ; peut-être « Expliquer le jeu » et aide-mémoire plus tard. Paul n'a pas encore répondu sur ces trois points .

Sur l'accueil, seul « Prochain jeu : Spirit Island » est annoncé dans « À venir » (confirmé par Paul le 02/12/2026 midi) ; ne pas annoncer les autres sans sa demande.
**Pax Pamir** (automatiser le Wakhan) : Paul le relancera lui-même ; ne pas en parler.

- **Spirit Island, réécriture des chapitres 1 à 4 (demande de Paul, 03/12/2026, 11 h 55 : « moins sec, plus explicite »)** : ton plus parlé, chaque renvoi à une notion pas encore vue rassure (« vous le verrez au chapitre… »), rappels de promesses (« Je vous l'avais promis : voici la Désolation »). **À garder pour les chapitres 5 à 7.** En français : « plateau » d'Esprit (carton), jamais « fiche ». Étapes `esprit` et `croissance` : dessin `plateau()` de `page.html` (« Voici à quoi ressemble votre plateau d'Esprit » : Croissance non cliquable, pistes, pouvoir inné, règle spéciale ; pas de carte). Éléments en pastilles (choix de Paul) : 🔴 Animal · 🟠 Feu · 🟡 Soleil · 🟢 Plante · 🔵 Eau · 🟣 Air · ⚫ Terre · ⚪ Lune, légende `TB.elLeg` sous le plateau et sous les cartes. Noms français provisoires (TricTrac 2019 et un résumé de joueurs, à confirmer sur les cartes) : Jaillissement de la rivière étincelante, Bénédiction de vigueur, Crues subites, Don de la rivière, Emporté par les eaux, Inondation de masse ; River's Domain reste en anglais (aucune source). Victoire au niveau de Terreur 3 : écrit « il suffit qu'il ne reste aucune Cité » (la formulation dictée, « tout au plus des cités », inversait la règle ; signalé à Paul).
- **Spirit Island, tour montré corrigé par Paul (03/12/2026, 12 h 22), modèle d'écriture pour tous les tutoriels** : dire le pourquoi concret de chaque choix (« on choisit la terre 4, car elle est à une terre au plus de votre Présence » ; « la terre 7, puisque vous y avez une Présence : portée 0, il agit sur place ») ; consigne directe à l'impératif (« Choisissez une cible à portée ») plutôt que « c'est maintenant seulement que… » ; une image parlante (les éléments « vous serviront plus tard dans votre tour, un peu comme du mana ») ; annoncer ce qu'une phase peut faire avant l'exemple (« Les Envahisseurs peuvent faire trois choses… ») ; **ne pas écrire ce qui va de soi ni les contre-sens** (« pas 1 + 2 », « bien qu'elle soit Lente », « tous les éléments disparaissent », « aucune cible pour l'instant ») ; expliquer le principe d'une mécanique la première fois qu'elle apparaît (le pouvoir inné « fonctionne par seuils, selon le nombre d'éléments accumulés »).
- **Spirit Island, corrections de Paul (03/12/2026, 12 h 41)** : une question peut porter le plateau Envahisseurs dessiné (`inv:{rav,con,exp}` dans `q`, rendu par `qBlock` → `envah()`) ; `envah()` rappelle sous le dessin que les cartes glissent vers la gauche (`TB.invLeg`, imprimé sur le plateau). « Pas de carte, pas d'action » gardé (cas réel en début de partie, dit ainsi).
- **Paul, 03/12/2026 (13 h 04 à 13 h 06), tous les modules Apprendre** : dans un exercice à décisions, « Décision n sur t » se place **juste au-dessus de la question**, sous le dessin (Spirit Island `suite` corrigé ; Nemesis `rencontre` n'avait pas de compteur, ajouté ; Puerto Rico, Imperium, Mage Knight, les autres suites de Nemesis : déjà en place). **Plus de titres en « …, seul » / « …, alone » / « …, on your own »** (effet de style que Paul n'aime pas) : retirés dans les cinq tutoriels (67 occurrences, ids d'étape inchangés) ; Puerto Rico `decompte-seul` s'appelle « Compter un domaine » (EN « Scoring an estate ») pour ne pas doublonner `decompte`. Spirit Island chapitre 4 : la consolidation `desolation-seule` passe à **quatre** décisions (la cascade est dite dans la bonne réponse de la première, demande de Paul ; la décision « cascade » faisait doublon, retirée).
- **Compteurs harmonisés (Paul, 03/12/2026, 13 h 11), cinq tutoriels** : exercice à décisions (consolidations, épreuves, reprise, histoires « décision par décision » de Mage Knight) = « Décision n sur t » (EN « Decision n of t ») ; tour montré (l'appli joue, l'apprenant regarde) = « Moment n sur t » (choix de ma part, signalé : « Décision » y serait faux). Clés : Nemesis `PARC.ui.pas` / `ui.mom` ; Puerto Rico et Imperium `PARC.sc.pas` / `PARC.tm.n` ; Mage Knight `PARC.tm.dec` (suites `DC`), `stHtml` des `ateliers.js`. Puerto Rico `decompte-seul` : « Compter son score de fin » (EN « Counting your final score »).
  **Titres des exercices de fin de chapitre (choix de Paul, 03/12/2026, 13 h 16)** : « À vous de jouer : <sujet> » (EN « Over to you: <sujet> »), dans les cinq tutoriels, pour toutes les consolidations (« …, sans aide » de Mage Knight retiré aussi). **Règle pour tout nouvel exercice de fin de chapitre.**
- **Spirit Island, chapitres 5 à 7 écrits et en ligne (03/12/2026, 13 h 45 ; Paul : « tu peux commencer à écrire les chapitres suivants »)** : les sept chapitres sont en ligne (34 étapes), FR et EN, testés (1280 et 390 px, 0 erreur, 0 débordement).
  Chapitre 5 « Agir sur l'île » : `degats`, `defense`, `deplacer` (Rassembler et Repousser), `portee` (paie la promesse du chapitre 1 : River's Domain et le Site Sacré), `principes` (une terre, un tour, une fois ; faire le maximum), `agir-seul` (c5, cinq décisions : sauver le Désert 7). Chapitre 6 « Peur et Terreur » : `peur`, `cartes-peur`, `terreur`, `peur-seule` (c6, cinq décisions sur la Réserve de Peur et Demoralized). Chapitre 7 « Grandir » : `inne`, `gagner-carte`, `recuperer`, `temps`, `epreuve` (dix moments, deux calculs, terminée quel que soit le score, `suite(…,{libre:1})`, encart de soutien `#ep-sout` sous le bilan et au retour sur l'étape). Défis d'entrée des chapitres 5 et 6 (`DEFI`). Aide-mémoire complété (Peur, Terreur, Agir sur l'île).
  Dessins neufs dans `page.html` : `peurD(e)` (niveau de Terreur, Réserve de Peur, Peur générée, Cartes Peur gagnées ; scène `v:'peur'`), `peurC(id, niveau)` (carte Peur, niveau en cours encadré ; scène `v:'cp'`). Cartes ajoutées à `TB.cartes` d'après les captures Steam de Paul : Nature's Resilience, Uncanny Melting, Pull Beneath the Hungry Earth, Encompassing Ward (cartes de progression de la Rivière) ; cartes Peur `TB.peurs` : Demoralized, Dahan on Their Guard. **Noms anglais gardés en français (aucune source française), texte français de ma traduction.**
  Sources : livret anglais 23.08, pages 8, 9, 12 à 19 (Réserve de Peur : 4 marqueurs par joueur, page 6). Déduction signalée : avec la carte de progression, gagner un Pouvoir Majeur fait toujours oublier une carte (la progression ne remplace que « piocher 4, en garder 1 »). Écart au plan : consolidations des chapitres 5 et 6 en quiz de décisions dessinées, comme les chapitres 2 à 4.
  **Bêta gardée en attendant Paul** (note : « les sept chapitres sont écrits, la reprise et « Expliquer le jeu » arrivent »). Restent : reprise « Vous avez déjà joué à ce jeu ? » et mini-quiz, rappels « Avant de continuer », retour après 18 h, « Expliquer le jeu », schémas interactifs du plan, entrée « Quoi de neuf » (texte à soumettre).
- **Spirit Island, reprise, mini-quiz et rappels (03/12/2026, 14 h ; demande de Paul : « Vous avez déjà joué à ce jeu ? », « Avant de continuer », puis « Expliquer le jeu » ; la bêta reste jusqu'à ce qu'il ait tout validé)** :
  *« Vous avez déjà joué à ce jeu ? »* : `PARC.hp` (FR et EN) ajoutées à la fin de `CH` avec `hp:1`, `b:-1`, hors progression (`NP` ne les compte pas) ; section repliée en tête du sommaire (`HPO`, jamais ouverte au chargement ; si l'étape enregistrée est une reprise, le chargement reprend à la première étape non terminée, `CUR0`, sauvegarde inchangée) ; encart sur la première étape (deux boutons, `.defi-b`). `reprise` : 14 situations tirées des consolidations avec leurs dessins (`RPSEL`, `RP()`, `RPE`) ; `avant-de-jouer` « Mini-quiz avant d'y rejouer » : 6 questions d'étape (`AVSEL`, `AV()`) ; `suite(…,{hp:1})` : rien d'enregistré. Précédent / suivant restent dans le groupe (parcours ou reprise).
  *Rappels « Avant de continuer »* : 24 questions neuves, une par étape d'arrivée hors exercices et épreuve (choix de ma part, signalé), chacune sur une étape lue 3 à 5 étapes plus tôt. Source `outils/site/rappels/spirit-island.txt` ; `rappels.py` accepte désormais Spirit Island (étapes lues dans `PARC.e` de `contenu/fr/parcours.js`, faute de `STEPS`). Rendu dans `show()` (bloc `.rappel`, réponse sous `<étape>:n0`, bouton « Revoir « … » » après une erreur).
- **Spirit Island, « Expliquer le jeu » (03/12/2026, 14 h 30 ; demande de Paul)** : onglet entre « Apprendre » et « Aide-mémoire » (`page.html` : bouton `data-tab="expliquer"`, `#tab-expliquer`, `<!--PARTAGE:expliquer.css-->` **dans** la balise `<style>`, `<!--PARTAGE:expliquer.js-->` + `<!--CONTENU:expliquer-->` ; clés `ex_titre`, `ex_intro` ; pas encore de `ex_duree`, à poser avec la durée donnée par Paul). Contenu `contenu/<langue>/expliquer.js` : 11 écrans (le jeu en une phrase, l'île, votre Esprit, le tour, la phase des Esprits, vos cartes Pouvoir, les Envahisseurs, le Ravage et les Dahan, la Désolation, agir sur l'île, la Peur et la victoire), 15 entrées « Pour plus tard », aide-mémoire. Promesses semées et payées : victoire plus facile (écran 1 → 11), trois défaites données une à une (écrans 7 et 9, rappelées à l'écran 11), Désolation (écrans 2 → 9). Seules sources : tutoriel et aide-mémoire ; de ma part, signalé : « la Désolation, c'est la terre abîmée », « les Envahisseurs explorent volontiers sur la côte » (déduit de la condition d'Exploration). **`EXPL.chantier` retiré le 03/12/2026, 15 h 45 (Paul : « on passe à expliquer le jeu ») : écrans visibles en ligne, relecture de Paul en cours ; durée à poser ensuite.** `expliquer.py spirit-island` : aucun débordement (FR, EN, 1366×768, 1920×1080, téléphone).
- **Spirit Island, corrections de Paul (03/12/2026, 15 h 11)** : accueil, « Quoi de neuf » du 03/12/2026 (texte validé : « Spirit Island arrive en bêta… Certains noms sont encore en anglais, en attendant que j'aie une boîte française. » ; EN sans cette phrase ; « À venir » inchangé, pas de réponse de Paul). Étape `degats` : accroche « C'est là que vos Pouvoirs entrent en jeu. » ; point 4 : « Attention : ni l'un ni l'autre ne génère de Peur. » en gras. **Règle de Paul : une question qui parle de terres numérotées montre la carte de l'île** (pas de charge mentale) : clé `ile:{L, hl}` dans `q` (rendue par `qBlock` → `ile()`, et dans le mini-quiz `avant-de-jouer` par l'état passé à `suite`) ; posée sur les questions des étapes `explorer`, `cascade`, `deplacer`, `portee`. À faire pour toute question neuve de ce genre.
- **Spirit Island, corrections de Paul (03/12/2026, 15 h 14 et 15 h 16)** : consolidation du chapitre 5, décision 1 : l'énoncé rappelle River's Domain (« une Présence dans un Marais compte comme un Site Sacré » : écrit sur le plateau d'Esprit, à ne pas faire retenir). **Dans tout dessin d'exercice, les cartes passent sous le schéma** : `scene()` met `jeu` et `main` en dernier, quel que soit l'ordre de `e.v`. **Étape `peur` (6.1) : exemple montré en cinq moments** (« Un exemple montré : la Peur », `PARC.tmp`, états `TP`, `lab:"tmp"` à la place du dessin `peurE`) : solo, 2 Peurs déjà générées, Ravage du Village en 7, riposte des Dahan (1 Peur), Uncanny Melting en 4 depuis le Marais 5 (1 Peur, Désolation retirée), carte Peur gagnée et marqueurs remis à 4 ; mise en scène de ma part, chaque geste tiré du tutoriel. L'étape se termine en allant au dernier moment. Le moteur du tour montré est devenu `montre(id, X, états)` (`LABS.tm`, `LABS.tmp`).
- **Spirit Island, chapitre 6 (Paul, 03/12/2026, 15 h 19)** : quiz de `cartes-peur`, explication « Les cartes gagnées sont face cachée et attendent la prochaine phase des Envahisseurs… elles attendront donc le tour suivant. » ; quiz de `terreur` : l'énoncé rappelle les trois niveaux de Terreur et leur condition de victoire (imprimés sur le matériel).
- **Spirit Island (Paul, 03/12/2026, 15 h 22)** : consolidation `peur-seule`, décision 1 : « Réserve : 3 marqueurs ; Peur générée : 1. » retiré de l'énoncé (le dessin le montre). **Phrase d'encouragement** : Spirit Island appelait `lrmpElan(Math.min(ch,NBC-3),NBC)`, bridage resté de la bêta (« Plus de la moitié » à 6 sur 7) : remplacé par `lrmpElan(ch,NBC)` ; vérifié au navigateur de 0 à 7 chapitres. Les quatre autres jeux appelaient déjà `lrmpElan` avec le vrai nombre. Libellé « n chapitre(s) terminé(s) » accordé (`chSur` avec `{s}`, FR et EN).
- **Spirit Island, exemple montré de la Peur allégé (Paul, 03/12/2026, 15 h 28 : « beaucoup moins verbeux », ne parler que des marqueurs, de la Réserve, de la Peur générée et des cartes)** : six moments d'une ou deux phrases, seul le panneau Peur est dessiné (plus d'île ni de carte) : départ (2 marqueurs avancés), Village détruit (1 Peur), Pouvoir (1 Peur, Réserve vide), carte Peur gagnée et marqueurs remis, plus tard Cité détruite (2 Peurs), la Peur en trop avance aussitôt. `TP` = liste `[gen, gag]` dans `page.html`, textes `PARC.tmp`.
- **Spirit Island (Paul, 03/12/2026, 15 h 36)** : étape `temps`, accroche « … On fait un petit nettoyage. » (EN « Time for a little clean-up. ») à la place de « Le tour se range. » ; épreuve finale, décision 2 (Énergie) réécrite : situation dite en clair (2 Énergies gardées, +1 de la Croissance), réponses complètes (« 6 Énergies : les 3 que vous aviez, plus 3 pour le chiffre le plus élevé de la piste », « 11 Énergies : la somme de tous les chiffres découverts », « 4 Énergies : l'Énergie du tour précédent est perdue »), la valeur de la piste n'est lue que sur le dessin.
- **Spirit Island (Paul, 03/12/2026, 15 h 42)** : question de l'étape `portee` (aussi décision 5 du mini-quiz « avant d'y rejouer ») : l'énoncé rappelle River's Domain, la bonne réponse n'en parle plus (« Oui : la terre 4 est à 1 terre du Marais 5. »), FR et EN.
- **Spirit Island, ligne sous « Apprendre les règles » (Paul, 03/12/2026, 15 h 44)** : `beta_note` FR = « Noms des cartes en anglais en attendant que j'aie une boîte française. » ; EN vide (`.betanote:empty` masquée). La pastille « Bêta » du titre et l'étiquette de l'accueil restent jusqu'à la validation complète de Paul.
- **Barre du site qui bougeait d'une page à l'autre (Paul, 03/12/2026, 15 h 45, captures : accueil puis « Expliquer le jeu » de Spirit Island)** : une page assez courte pour n'avoir pas de barre de défilement recentrait tout le contenu (barre du site comprise) d'une demi-largeur de barre. `html{scrollbar-gutter:stable}` réserve toujours cette place : en tête de `commun/composants.css` (toutes les applis, `chrome.py` relancé sur les six) et dans le `<style>` d'`index.html` (accueil).
- **Spirit Island, « Expliquer le jeu », corrections de Paul (03/12/2026, 16 h 10)** : écrans 1, 2, 3, 5, 6, 8, 9, 10, 11 réécrits d'après sa dictée (FR, puis EN) : écran 1 colonisation, Dahan attaqués, « au début, cela paraît impossible » ; écran 2 « c'est par ici que les Envahisseurs débarquent » ; écran 3 « À chaque fois que vous ajouterez une Présence… », « Ce qu'il faut retenir » = plus d'Énergie ou plus de cartes, bloc « Énergie gagnée par tour, cartes jouées par tour » ; écran 5 « une option à réaliser en entier » ; écran 6 « Par contre, … », « icônes de couleur qui correspondent à des éléments », « Le détail… » retiré ; écran 8 Dégâts, Désolation « pour indiquer que la terre a été abîmée », Dahan blessé (jeton la tête en bas), blocs et encadré réécrits ; écran 9 réorganisé, blocs « Une Désolation est déjà sur la terre ? », « Deux moyens de perdre » ; écran 10 réécrit, « points de vie » (mot de Paul ; le tutoriel dit « Santé »), Défense « Protège la terre et les Dahan durant tout le tour en cours » ; écran 11 réécrit, « Dernière carte Peur gagnée : victoire » et l'encadré des trois défaites retirés. Interprétation signalée : bloc Dahan écrit « 1 Dégât blesse un Dahan, 2 Dégâts en détruisent un » (dictée « les blesse / les détruisent »). Aucun débordement.
- **Spirit Island, noms français (demande de Paul, 03/12/2026, 16 h 36 : « traduire au mieux tous les noms anglais »)** : plus aucun nom anglais dans la version française. Traductions de ma part, sans source française, **à confirmer sur les cartes** : Domaine de la rivière (River's Domain), Résilience de la nature (Nature's Resilience), Fonte surnaturelle (Uncanny Melting), Entraîné sous la terre affamée (Pull Beneath the Hungry Earth), Protection enveloppante (Encompassing Ward), Démoralisés (Demoralized), Dahan sur leurs gardes (Dahan on Their Guard). `beta_note` FR vidée (ligne sous « Apprendre les règles » retirée) ; phrase « Certains noms sont encore en anglais… » retirée de l'entrée « Quoi de neuf » (devenue fausse ; signalé à Paul). Pastille « Bêta » inchangée.
- **Spirit Island, aide de jeu A5 recto verso (03/12/2026, en ligne)** : choix de Paul : fusion des idées 1 et 2 de la passation, sans nom de carte ni d'Esprit. Dessinée dans le Design « Spirit Island · aide de jeu A5 recto verso » (https://claude.ai/artifact/Br3dFdQRCzB9WdfrmWKynf), **textes retouchés par Paul** dans le Design (16 h 57), coquilles corrigées par moi (accord « frappe », majuscules Énergie, Pouvoirs, Présence, Esprit). Sources : `outils/spirit-island-fiches/fr/` et `en/` (`Recto.dc.html`, `Verso.dc.html`, copies du Design ; anglais de ma traduction, termes de l'appli anglaise), `pdf.py` (remplace `{{accent}}`, `{{teinte}}`, `{{filet}}` par #288272 et ses mélanges, polices du site, signale un débordement) → `fiches/spirit-island-aide-de-jeu.pdf`, `fiches/spirit-island-game-aid.pdf`. Carte de l'accueil : `fiche-aide-de-jeu.json`. `fiches.py` : Spirit Island ajouté à `CONF` (encart « À imprimer » de l'aide-mémoire, rappel en fin de tutoriel). Après une retouche : `pdf.py`, `seo.py`.
- **Spirit Island : bêta retirée (demande de Paul, 03/12/2026, 17 h)** : pastille du titre et ligne `.betanote` ôtées de `page.html` (clés `beta`, `beta_note` et styles laissés, inutilisés), `BETA={}` dans `index.html` (mécanisme gardé pour un prochain jeu), « Quoi de neuf » : « Spirit Island arrive. » / « Spirit Island is here. ».
- **Suite décidée par Paul (03/12/2026, 17 h 08)** : prochain jeu **Brass Birmingham** (Paul a la boîte) ; « À venir » de l'accueil : « Prochain jeu : Brass Birmingham. » / « Next game: Brass Birmingham. ». ~~Demain (04/12/2026) : consolidations des chapitres 2 à 6 au mini-jeu compact~~ : abandonné le soir même (voir plus bas). Carte de l'accueil Spirit Island : texte aligné sur les autres jeux (`carte.json`, 03/12/2026).
- **Spirit Island, mini-jeu compact du chapitre 2 : essayé puis retiré (03/12/2026, 17 h 25, demande de Paul : « revient à l'ancien exercice »)** : un tour joué (`mjTour`, `PARC.mj`) a été en ligne quelques minutes (commit 23889fc, à reprendre de là si besoin) ; `premier-tour` est de nouveau le quiz de cinq décisions dessinées (`suite`, `PARC.cs.ps`). **Ne pas repasser les consolidations de Spirit Island au mini-jeu compact sans nouvelle demande de Paul.**
- **Spirit Island, mini-jeu de l'étape 5.6 `agir-seul` (demande de Paul, 03/12/2026, 17 h 27 : « fais un vrai mini-jeu »), en ligne** : à la place du quiz c5, `mjSauver(id, X0)` dans `page.html` (`LABS.c5`, textes `PARC.mj.c5`, FR et EN). Sauver le Désert 7 avant son Ravage : Énergie 2, 2 cartes au plus, main Résilience de la nature, Crues subites, Emporté par les eaux ; trois phases (jouer, Pouvoirs Rapides, Ravage), cible choisie sur les terres, Ravage calculé (Défense, Désolation qui détruit la Présence, Dahan détruits ou endommagés), riposte des Dahan répartie Dégât par Dégât (les Dégâts au-delà de la Santé sont perdus), Peur du Village détruit. Seule solution : Résilience sur la terre 7 depuis le Marais 5 (Domaine de la rivière), puis 2 Dégâts au Village et au moins 1 à l'Explorateur. Bilan sur cinq règles (`por`, `en`, `vit`, `def`, `deg`), terminé si le but est atteint avec 4 sur 5 ; défi d'entrée du chapitre 5 inchangé (`finLab`, `ST.rate`). Le quiz d'origine (`PARC.cs.c5`, états `C5`) sert encore à la reprise (`RPSEL`). De ma part, signalé : Crues subites touche d'abord l'Explorateur (pas de choix de répartition pour ce Pouvoir) ; `ADJ` = voisinages du plateau A lus sur le dessin. Les consolidations des autres chapitres restent des quiz.
- **Passation fiches Spirit Island** : `outils/spirit-island/PASSATION-FICHES.md` (Paul ouvre un autre chat pour décider quelle fiche faire).
- **Brass Birmingham, bêta en ligne (04/12/2026 ; plan validé par Paul à 12 h 49 : Claude Doc « Brass Birmingham · plan du tutoriel », https://claude.ai/artifact/DJSTvdpwG4MJFCjKNdKXgm)** :
  appli `brass-birmingham`, code `bb`, cuivre `#e0893a`, Playfair Display (hébergée : `commun/polices/playfair-display-*`, `FICHIERS` de `polices.py`), **thème sombre par défaut** (bouton ◐ : sombre / clair, `bb-theme`).
  Sources : livret VF (Funforge, v2018.11, photos de Paul) + « Teaching Guide and FAQ » (FAQ officielle de BGG) ; l'aide de jeu envoyée par Paul est **une aide de fan : on suppose que les joueurs ne l'ont pas** (elle ne compte pas comme « sur la table »).
  Moteur repris de Spirit Island (`suite`, `montre`, `finLab`, défis, rappels prêts), dessins neufs dans `page.html` : `plan(e)` (Wolverhampton, Walsall, Dudley, Birmingham : cases et canaux lus sur la photo du plateau, **à confirmer**), `tuiles()` (Mine I recto et verso), `mains()` (cartes en main), `etat()`, `ordre()`, `marche()` (Marché du fer, trois lignes). Contenu : `contenu/<langue>/parcours.js` (`PARC`, même forme que Spirit Island ; `q[].plan` dessine le plan sous une question).
  En ligne : chapitre 1 « Le cadre » (3 étapes) et chapitre 2 « Votre premier tour » (tour montré en 7 moments sur deux Manches, une carte par action, construire, votre Réseau, poser un canal, quiz de fin « À vous de jouer : votre premier tour », 5 décisions, 70 %) ; `PARC.venir` = chapitres 3 à 7.
  Pas encore : chapitres 3 à 7 (mini-jeux 3.6 charbon et 4.5 vente), reprise et mini-quiz (la section est masquée tant que `PARC.hp` est vide), rappels, épreuve, « Expliquer le jeu », fiche, entrée « Quoi de neuf » (texte à soumettre). Étiquette « Bêta » de l'accueil : `BETA={bb:1}` d'`index.html` ; pastille du titre et `beta_note` des `i18n` à mettre à jour à chaque chapitre.
  Valeurs des tuiles (verso), tuiles Marchand et coûts : voir `outils/PASSATION.md`. Mention légale de l'accueil : Spirit Island et Brass: Birmingham ajoutés le 04/12/2026 (la description SEO de l'accueil ne cite toujours que les cinq premiers jeux).
- **Brass Birmingham, corrections de Paul sur les chapitres 1 et 2 (04/12/2026, 13 h 50 et 14 h 09), en ligne** : ton plus explicatif, chaque renvoi à plus tard dit où (« On verra… au chapitre 4 ») ; points d'attention ajoutés (suivre les lignes imprimées pour les Liaisons ; ne pas confondre les marqueurs de PV et de Revenu) ; **rôle des cartes dit dès l'étape 1** (carte Lieu = ce lieu, carte Industrie = cette industrie dans votre Réseau) ; le tour montré dit l'action avant la carte défaussée.
  **Règle de Paul pour tous les dessins : la légende ne cite que ce qui est dessiné** (`plan()` compose sa légende à partir de `TB.planLeg` selon ce qui est présent) ; chaque lieu du plan a un cadre (`.p-cad`) ; les cartes en main sont titrées « Votre main » (`TB.mainT`). Quiz de l'étape 2 : sur un lieu dessiné (Wolverhampton), jamais sur un lieu absent du dessin.
  « parfois deux » (industries par case) gardé : aucune case du plateau n'en montre plus de deux d'après la photo ; question posée à Paul.
- **Brass Birmingham, chapitre 3 « Charbon, fer et bière » en ligne (04/12/2026)** : `relies`, `charbon`, `fer`, `vendre-cubes` (Marché et retournement des Mines, Usines, Brasseries), `biere`, et le mini-jeu `charbon-seul` (`mjCharbon` dans `page.html`, textes `PARC.mj.c3` : poser le canal Dudley-Birmingham, puis construire l'Usine et prendre le charbon sur la Mine adverse de Wolverhampton, gratuit ; bilan sur 4 règles, 70 % ; défi d'entrée du chapitre 3). Dessin des Marchés `marche()` : charbon 1 à 7 £ (2 cases chacun, vide : 8 £), fer 1 à 5 £ (vide : 6 £), **capacités déduites du plateau et des prix « vide » du livret, à confirmer**. Questions : `q.mch` / `q.mfe` dessinent un Marché sous la question. Aide-mémoire : section « Les ressources ».
