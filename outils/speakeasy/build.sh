#!/bin/sh
# Speakeasy suit le format commun : page.html + i18n/<langue>.json + contenu/<langue>/parcours.js.
# usage (depuis la racine du dépôt) : sh outils/speakeasy/build.sh   (puis python3 outils/site/seo.py)
# Bot solo « Jouer contre Jo » : solo/jo.js et solo/cartes.json (écrits dans page.html par solo/poser.py), textes dans contenu/<langue>/solo.js.
set -e
python3 outils/speakeasy/solo/poser.py
python3 outils/site/assembler.py speakeasy
