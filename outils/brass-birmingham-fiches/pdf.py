#!/usr/bin/env python3
"""Fiche A5 recto verso Brass Birmingham : pages .dc.html (artefact Design « Brass Birmingham · aide de jeu A5 recto verso »,
https://claude.ai/artifact/KFR7DRViWCkyyMMQRAHCQh) -> PDF du site.

Usage (racine du dépôt) : python3 outils/brass-birmingham-fiches/pdf.py ; puis python3 outils/site/seo.py (métadonnées des PDF).
Pages : fr/ et en/ (Recto.dc.html, Verso.dc.html), copiées du Design ; les trous {{accent}}, {{teinte}}, {{filet}} sont
remplacés ici par la couleur de la fiche (cuivre du jeu assombri, #9a4b10). Polices : commun/polices (celles du site).
"""
import re, pathlib
from playwright.sync_api import sync_playwright

ICI = pathlib.Path(__file__).resolve().parent
RACINE = ICI.parent.parent
PAGES = ['Recto.dc.html', 'Verso.dc.html']
FICHES = {'brass-birmingham-aide-de-jeu.pdf': 'fr', 'brass-birmingham-game-aid.pdf': 'en'}
ACCENT = '#9a4b10'


def melange(h, t):
    n = int(h[1:], 16)
    return '#' + ''.join('%02x' % round(v + (255 - v) * t) for v in (n >> 16, (n >> 8) & 255, n & 255))


TROUS = {'accent': ACCENT, 'teinte': melange(ACCENT, .92), 'filet': melange(ACCENT, .65)}
P = RACINE / 'commun' / 'polices'
POLICES = ''.join(f"@font-face{{font-family:'{f}';font-style:{st};font-weight:{w};src:url({(P/n).as_uri()})}}\n" for f, st, w, n in (
    ('Playfair Display', 'normal', '400 900', 'playfair-display-latin.woff2'),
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
    for pdf, dossier in FICHES.items():
        pages = [page(dossier, n) for n in PAGES]
        html = ('<!doctype html><html lang="' + dossier + '"><head><meta charset="utf-8"><style>' + POLICES + pages[0][0] +
                '@page{size:148mm 210mm;margin:0}html,body{margin:0}.pg{width:148mm!important;height:210mm!important;page-break-after:always}'
                '</style></head><body>' + ''.join(c for _, c in pages) + '</body></html>')
        tmp = ICI / ('_' + pdf + '.html')
        tmp.write_text(html, encoding='utf-8')
        pg = nav.new_page()
        pg.goto(tmp.as_uri()); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(300)
        # contrôle : rien ne doit dépasser du bas de la page
        deb = pg.evaluate('''[...document.querySelectorAll('.pg')].map(d=>{const b=d.getBoundingClientRect().bottom;
            return Math.max(0,...[...d.querySelectorAll('*')].map(e=>e.getBoundingClientRect().bottom-b))})''')
        pg.pdf(path=str(RACINE / 'fiches' / pdf), width='148mm', height='210mm', print_background=True)
        pg.close(); tmp.unlink()
        print('fiches/' + pdf, '· débordement (px) par page :', [round(x) for x in deb])
    nav.close()
