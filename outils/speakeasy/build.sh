#!/bin/sh
# Speakeasy suit le format commun : page.html + i18n/<langue>.json + contenu/<langue>/parcours.js.
# usage (depuis la racine du dépôt) : sh outils/speakeasy/build.sh   (puis python3 outils/site/seo.py)
set -e
python3 outils/site/assembler.py speakeasy
