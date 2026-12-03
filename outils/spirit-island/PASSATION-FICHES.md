# Passation : fiches à imprimer pour Spirit Island (03/12/2026)

À lire avec `CLAUDE.md` (sections « Faire une fiche », « Spirit Island ») avant de proposer quoi que ce soit.

## Le but de la conversation
Paul veut décider **quelle fiche** faire pour Spirit Island (aide de jeu, résumé du tour, carte de référence…). D'abord en parler, proposer, puis la dessiner.
Rien n'est fait : aucune fiche Spirit Island n'existe, aucun dossier `outils/spirit-island-fiches/`.

## Règles des fiches (CLAUDE.md, « Faire une fiche »)
- Dessinée d'abord dans un **artefact Design** (préférence de Paul), à partir du gabarit « Gabarit des fiches Less Rules, More Play » (sources `outils/fiches-gabarit/`).
- A5 portrait 559×794 px (paysage 794×559 pour les listes), fond blanc, marges 26 px en haut et 30 px sur les côtés.
- Titres dans la police de l'appli (Spirit Island : **Alegreya**), texte Source Sans 3, 12 px minimum, une seule couleur (turquoise `#3fc9b0` en version foncée), pied « Less Rules, More Play · lessrulesmoreplay.com » dans la couleur de la fiche.
- **Montrer la fiche à Paul dans le Design avant de la mettre sur le site.** Ensuite : script PDF dans `outils/spirit-island-fiches/`, PDF dans `fiches/` (nom sans espaces ni accents, version anglaise à part), `accueil.py fiche <json>`, `seo.py`, `fiches.py`.
- Vouvoiement ; français et anglais.

## Contenu disponible (seules sources)
- Le tutoriel et l'aide-mémoire de l'appli : `outils/spirit-island/contenu/<langue>/parcours.js` (`PARC.aide` = aide-mémoire : le tour, « À ne pas oublier », Agir sur l'île, Peur, Terreur, tableau des pièces) et `expliquer.js` (`EXPL.aide`, `EXPL.plus`).
- Sources de règles : livret **anglais** 23.08 (`SISL-CORE_Rulebook.pdf`, joint par Paul dans l'ancien chat, **pas dans le dépôt : à lui redemander**).
- **Pas de livret français ni de boîte française** chez Paul : noms français provisoires, noms de cartes en anglais (voir CLAUDE.md, « Trois termes non tranchés » : Site Sacré / Lieu sacré ; séparateur / intercalaire de Terreur ; Récupérer / Reprendre).

## Règles de Paul à garder en tête
- Ne rien faire apprendre par cœur de ce que le matériel affiche ; le dos du livret et le plateau Envahisseurs impriment déjà l'ordre du tour, les Dégâts et la Santé des pièces, la Peur d'un Village / d'une Cité : une fiche qui le redit n'apporte peut-être rien. À discuter avec lui.
- Éléments en pastilles : 🔴 Animal · 🟠 Feu · 🟡 Soleil · 🟢 Plante · 🔵 Eau · 🟣 Air · ⚫ Terre · ⚪ Lune.
- Avis franc demandé quand il pose la question « bonne idée ? ».

## Idées à lui soumettre (de ma part, rien de décidé)
1. Aide de jeu A5 recto : le tour en cinq phases + « À ne pas oublier » (ce que rien sur la table ne rappelle : cible choisie à la résolution, Rapide non utilisé perdu, cascade, Retirer / Remplacer sans Peur, Peur en trop qui avance).
2. Fiche « Agir sur l'île » : Dégâts, Détruire / Retirer / Remplacer, Défense, Repousser / Rassembler, portée et Site Sacré, une terre / un tour / une fois.
3. Fiche « Première partie avec la Rivière » : mise en place du plateau A, River's Domain, ordre de la carte de progression.
Les comparer aux aides de jeu déjà imprimées dans la boîte avant de choisir (Paul n'a pas la boîte : lui demander ce qu'il veut éviter de dupliquer).
