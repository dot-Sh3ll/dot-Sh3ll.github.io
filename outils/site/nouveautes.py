#!/usr/bin/env python3
"""Accueil : les deux cartes « Quoi de neuf » et « À venir », sous l'accroche.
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
def ligne(e):
    t = deux(e["fr"], e["en"])
    if e.get("lien"): t += f' <a href="{e["lien"]}">{deux("Voir", "See it")}</a>'
    d = f'<time datetime="{e["date"]}">{deux(jour(e["date"], "fr"), jour(e["date"], "en"))}</time>' if e.get("date") else ""
    return f"<li>{d}<span>{t}</span></li>"
actu = (f'<section class="actu" id="actu" aria-labelledby="actu-t">\n'
        f'    <div class="actu-c"><h3 id="actu-t">{deux("Quoi de neuf", "What\'s new")}</h3><ul>{"".join(ligne(e) for e in D["neuf"][:2])}</ul></div>\n'
        f'    <div class="actu-c avenir"><h3>{deux("À venir", "What\'s next")}</h3><ul>{"".join(ligne(e) for e in D["avenir"][:2])}</ul>'
        f'<p>{deux("Une idée, un jeu à proposer ?", "An idea, a game to suggest?")} <a href="#avis">{deux("Je vous écoute !", "I'm listening!")}</a></p></div>\n  </section>')
p = R / "index.html"; s = p.read_text(encoding="utf-8")
# les deux cartes sont sous l'accroche (choix de Paul, 30/11/2026 : elles remplacent la pastille « Nouveau ») ; le repère <!--actu--> du bas reste vide
for nom, bloc in (("neuf", actu), ("actu", "")):
    m = re.search(rf"<!--{nom}-->.*?<!--/{nom}-->", s, re.S)
    assert m, f"repère <!--{nom}--> absent de index.html"
    s = s[:m.start()] + f"<!--{nom}-->{bloc}<!--/{nom}-->" + s[m.end():]
p.write_text(s, encoding="utf-8"); print("ok accueil : « Quoi de neuf » et « À venir »")
