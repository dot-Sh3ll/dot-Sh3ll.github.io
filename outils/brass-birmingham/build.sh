#!/bin/sh
# Brass Birmingham suit le format commun : page.html + i18n/<langue>.json + contenu/<langue>/parcours.js.
# usage (depuis la racine du dépôt) : sh outils/brass-birmingham/build.sh   (puis python3 outils/site/seo.py)
set -e
python3 outils/site/assembler.py brass-birmingham
