#!/bin/sh
# Guide stratégique : page.html + i18n/<langue>.json + contenu/<langue>.js.
# Outil « Jouer avec Wakhan » : contenu/<langue>/wakhan.js, et les 24 cartes IA écrites dans page.html par wakhan/cartes.py (source : wakhan/cartes.json).
# usage (depuis la racine du dépôt) : sh outils/pax-pamir/build.sh   (puis python3 outils/site/seo.py)
set -e
python3 outils/pax-pamir/wakhan/cartes.py
python3 outils/site/assembler.py pax-pamir
