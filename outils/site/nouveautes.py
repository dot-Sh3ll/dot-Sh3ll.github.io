#!/usr/bin/env python3
"""Accueil : pastille « Nouveau » sous le titre et section « Quoi de neuf / À venir » (au-dessus de « Qui suis-je ? »).
Source : outils/site/accueil/nouveautes.json. Écrit index.html entre <!--neuf-->…<!--/neuf--> et <!--actu-->…<!--/actu-->.
Usage (depuis la racine) : python3 outils/site/nouveautes.py, puis python3 outils/site/seo.py (accueil /en/, cache)."""
import json, re, pathlib
R = pathlib.Path(__file__).resolve().parents[2]
D = json.loads((R / "outils/site/accueil/nouveautes.json").read_text(encoding="utf-8"))
MOIS = {"fr": ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
        "en": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]}
def jour(d, l):
    a, m, j = (int(x) for x in d.split("-"))
    return f"{j} {MOIS['fr'][m-1]}" if l == "fr" else f"{MOIS['en'][m-1]} {j}"
def deux(fr, en, tag="span"):
    return f'<{tag} class="fr">{fr}</{tag}><{tag} class="en">{en}</{tag}>'
n = D["neuf"][0]
pastille = (f'<a class="neuf" href="#actu"><i aria-hidden="true"></i><b>{deux("Nouveau", "New")}</b>'
            f'<time datetime="{n["date"]}">{deux(jour(n["date"], "fr"), jour(n["date"], "en"))}</time>'
            f'<span class="neuf-t">{deux(n["court"]["fr"], n["court"]["en"])}</span></a>')
def ligne(e):
    t = deux(e["fr"], e["en"])
    if e.get("lien"): t += f' <a href="{e["lien"]}">{deux("Voir", "See it")}</a>'
    d = f'<time datetime="{e["date"]}">{deux(jour(e["date"], "fr"), jour(e["date"], "en"))}</time>' if e.get("date") else ""
    return f"<li>{d}<span>{t}</span></li>"
actu = (f'<section class="actu" id="actu" aria-labelledby="actu-t">\n'
        f'    <div class="actu-c"><h3 id="actu-t">{deux("Quoi de neuf", "What\'s new")}</h3><ul>{"".join(ligne(e) for e in D["neuf"][:3])}</ul></div>\n'
        f'    <div class="actu-c avenir"><h3>{deux("À venir", "What\'s next")}</h3><ul>{"".join(ligne(e) for e in D["avenir"])}</ul>'
        f'<p>{deux("Une idée, un jeu à proposer ?", "An idea, a game to suggest?")} <a href="#avis">{deux("Dites-le-moi", "Tell me")}</a>.</p></div>\n  </section>')
p = R / "index.html"; s = p.read_text(encoding="utf-8")
for nom, bloc in (("neuf", pastille), ("actu", actu)):
    m = re.search(rf"<!--{nom}-->.*?<!--/{nom}-->", s, re.S)
    assert m, f"repère <!--{nom}--> absent de index.html"
    s = s[:m.start()] + f"<!--{nom}-->{bloc}<!--/{nom}-->" + s[m.end():]
p.write_text(s, encoding="utf-8"); print("ok accueil : pastille et section « Quoi de neuf / À venir »")
