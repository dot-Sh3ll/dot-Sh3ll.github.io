#!/usr/bin/env python3
"""Fiches A5 recto verso des deux extensions de Mage Knight (La Légion Oubliée, Les Ombres de Tezla) : pages .dc.html
(artefact Design « Mage Knight · fiches A5 des deux extensions », https://claude.ai/artifact/XSSkHRT2PubxxpcEfvhFBp) -> PDF du site.

Usage (racine du dépôt) : python3 outils/mage-knight-fiches/extensions/pdf.py ; puis python3 outils/site/seo.py (métadonnées des PDF).
Pages : fr/ (copies du Design ; Main.dc.html du Design = Legion-recto.dc.html ici) et en/ (traduction, termes de l'appli anglaise).
Les trous {{accent}}, {{teinte}}, {{filet}} sont remplacés ici par le bleu des fiches Mage Knight (#52789d). Polices : commun/polices.
Seule source des textes : les étapes « extensions » du tutoriel (outils/mage-knight/contenu/<langue>/chapitres.js), plus les récompenses
du Dédale et du Labyrinthe, reprises de l'aide de jeu (aide/fr/5-legion.html).
"""
import re, pathlib
from playwright.sync_api import sync_playwright

ICI = pathlib.Path(__file__).resolve().parent
RACINE = ICI.parent.parent.parent
FICHES = {'mage-knight-legion-oubliee.pdf': ('fr', 'Legion'), 'mage-knight-lost-legion.pdf': ('en', 'Legion'),
          'mage-knight-ombres-de-tezla.pdf': ('fr', 'Tezla'), 'mage-knight-shades-of-tezla.pdf': ('en', 'Tezla')}
ACCENT = '#52789d'


def melange(h, t):
    n = int(h[1:], 16)
    return '#' + ''.join('%02x' % round(v + (255 - v) * t) for v in (n >> 16, (n >> 8) & 255, n & 255))


TROUS = {'accent': ACCENT, 'teinte': melange(ACCENT, .92), 'filet': melange(ACCENT, .65)}
P = RACINE / 'commun' / 'polices'
POLICES = ''.join(f"@font-face{{font-family:'{f}';font-style:{st};font-weight:{w};src:url({(P/n).as_uri()})}}\n" for f, st, w, n in (
    ('Marcellus', 'normal', '400', 'marcellus-latin.woff2'),
    ('Source Sans 3', 'normal', '200 900', 'source-sans-3-latin.woff2'),
    ('Source Sans 3', 'italic', '200 900', 'source-sans-3-italic-latin.woff2')))


def page(dossier, nom):
    s = (ICI / dossier / nom).read_text(encoding='utf-8')
    style = ''.join(re.findall(r'<style>(.*?)</style>', s, re.S))
    corps = re.search(r'</helmet>(.*)</x-dc>', s, re.S).group(1)
    corps = re.sub(r'\{\{\s*(\w+)\s*\}\}', lambda m: TROUS[m.group(1)], corps)
    return style, corps.replace('<div style="width:559px', '<div class="pg" style="width:559px', 1)


with sync_playwright() as p:
    nav = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for pdf, (dossier, ext) in FICHES.items():
        pages = [page(dossier, f'{ext}-{c}.dc.html') for c in ('recto', 'verso')]
        html = ('<!doctype html><html lang="' + dossier + '"><head><meta charset="utf-8"><style>' + POLICES + pages[0][0] +
                '@page{size:148mm 210mm;margin:0}html,body{margin:0}.pg{width:148mm!important;height:210mm!important;page-break-after:always}'
                '</style></head><body>' + ''.join(c for _, c in pages) + '</body></html>')
        tmp = ICI / ('_' + pdf + '.html')
        tmp.write_text(html, encoding='utf-8')
        pg = nav.new_page()
        pg.goto(tmp.as_uri()); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(300)
        # contrôle : le pied de page ne doit pas dépasser du bas de la page
        deb = pg.evaluate('''[...document.querySelectorAll('.pg')].map(d=>{const b=d.getBoundingClientRect().bottom;
            return Math.max(0,...[...d.querySelectorAll('*')].map(e=>e.getBoundingClientRect().bottom-b))})''')
        pg.pdf(path=str(RACINE / 'fiches' / pdf), width='148mm', height='210mm', print_background=True)
        pg.close(); tmp.unlink()
        print('fiches/' + pdf, '· débordement (px) par page :', [round(x) for x in deb])
    nav.close()
