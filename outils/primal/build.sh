#!/bin/sh
# Primal: The Awakening : un seul écran, « Expliquer le jeu » (page.html + i18n/<langue>.json + contenu/<langue>/expliquer.js).
# usage (depuis la racine du dépôt) : sh outils/primal/build.sh   (puis python3 outils/site/seo.py)
set -e
python3 outils/site/assembler.py primal
