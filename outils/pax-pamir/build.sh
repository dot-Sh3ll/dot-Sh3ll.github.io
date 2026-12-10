#!/bin/sh
# Guide de stratégie : page.html + i18n/<langue>.json + contenu/<langue>.js.
# usage (depuis la racine du dépôt) : sh outils/pax-pamir/build.sh   (puis python3 outils/site/seo.py)
set -e
python3 outils/site/assembler.py pax-pamir
