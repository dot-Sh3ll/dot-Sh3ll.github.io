#!/usr/bin/env python3
"""Écrit le moteur du bot solo (solo/jo.js, avec les cartes de solo/cartes.json) dans page.html, entre <!--jo--> et <!--/jo-->.
Lancé par outils/speakeasy/build.sh. Ne pas modifier ce bloc dans page.html : tout se fait dans solo/."""
import json, os
I = os.path.dirname(os.path.abspath(__file__))
d = json.load(open(os.path.join(I, "cartes.json"), encoding="utf-8")); d.pop("_note")
js = open(os.path.join(I, "jo.js"), encoding="utf-8").read().replace("/*data*/null/*/data*/", json.dumps(d, ensure_ascii=False, separators=(",", ":")))
p = os.path.join(I, "..", "page.html"); s = open(p, encoding="utf-8").read()
a, b = s.index("<!--jo-->") + 9, s.index("<!--/jo-->")
s = s[:a] + "\n<script>\n<!--CONTENU:solo-->\n" + js.strip() + "\n</script>\n" + s[b:]
open(p, "w", encoding="utf-8").write(s)
