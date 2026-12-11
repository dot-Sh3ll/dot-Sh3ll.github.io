#!/usr/bin/env python3
"""Direction « L'étagère » dans une appli (11/12/2026) : met les sources d'une appli aux couleurs du livre ouvert.

usage (depuis la racine) :  python3 outils/site/livre.py <dossier> "<sélecteurs du tapis>"
  ex. python3 outils/site/livre.py brass-birmingham ".q,.rappel,.lab"

Modifie outils/<dossier>/page.html (à relancer sans risque, puis build.sh et seo.py) :
  - palette claire = le papier, palette sombre = le tapis (variables --bg, --surface, --sunk, --ink, --muted, --line) ;
  - couleurs de la couverture (--couv-f, --couv-t), lues dans outils/site/accueil/catalogue.json ;
  - bloc /*tapis*/ : les panneaux où l'on joue (quiz, exercices) gardent la palette sombre, même sur la page claire ;
  - thème sombre seulement sur [data-theme="dark"], clair par défaut ; polices Barlow Condensed et Caveat.
L'appli doit aussi figurer dans LIVRE de chrome.py (classe « livre » sur <body>, retour à l'étagère, genre).
Les styles communs sont dans la section « livre » de commun/composants.css.
"""
import json, os, re, sys

R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
CLAIR = {"bg": "#f2efe6", "surface": "#fffdf6", "sunk": "#e8e2d1", "ink": "#14211e", "muted": "#46544f", "line": "#d6cfbd"}
SOMBRE = {"bg": "#0d2420", "surface": "#173831", "sunk": "#0a1c19", "ink": "#f2efe6", "muted": "#b7c5be", "line": "#2f4d45"}


def lum(h):
    h = h.lstrip("#"); v = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    v = [x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4 for x in v]
    return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]


def contraste(a, b):
    x, y = sorted((lum(a), lum(b)), reverse=True)
    return (x + .05) / (y + .05)


def fonce(h, fond, cible=4.6):
    """Assombrit une couleur jusqu'à un contraste AA sur le fond donné."""
    h = h.lstrip("#"); v = [int(h[i:i + 2], 16) for i in (0, 2, 4)]
    while contraste("#%02x%02x%02x" % tuple(v), fond) < cible and max(v) > 0:
        v = [max(0, int(x * .96)) for x in v]
    return "#%02x%02x%02x" % tuple(v)


def poser(dossier, tapis):
    chemin = os.path.join(R, "outils", dossier, "page.html")
    s = open(chemin, encoding="utf-8").read()
    cat = json.load(open(os.path.join(R, "outils", "site", "accueil", "catalogue.json"), encoding="utf-8"))
    jeux = json.load(open(os.path.join(R, "outils", "site", "jeux.json"), encoding="utf-8"))
    code = next(k for k, v in (jeux.items() if isinstance(jeux, dict) else []) if isinstance(v, dict) and v.get("dossier", k) == dossier) if False else None
    for k, j in cat["jeux"].items():
        if any(b["jeu"] == k and b["lien"].startswith(dossier + "/") for b in cat["livres"]):
            code = k
    assert code, "jeu introuvable dans le catalogue : " + dossier
    j = cat["jeux"][code]

    # 1. thème sombre seulement sur demande, clair par défaut
    s = s.replace(':root:not([data-theme="light"]){color-scheme:dark;', ':root[data-theme="dark"]{color-scheme:dark;') if "@media (prefers-color-scheme" not in s else s
    s = re.sub(r"""(LS\.get\((['"])(?:[a-z0-9]+-)?theme\2,\s*)(['"])dark\3""", r"\1\3light\3", s)
    s = re.sub(r"""if\(!TH\.includes\(th\)\)th=(['"])dark\1""", r"if(!TH.includes(th))th=\1light\1", s)

    # 2. palettes : la première ligne de variables est la claire, les suivantes sont sombres
    n = [0]
    def pal(m):
        # palette sombre si le bloc est sous un sélecteur ou une requête « dark », claire sinon
        avant = s[:m.start()]
        k = avant.rfind("{")
        sel = avant[max(avant.rfind("}", 0, k), 0):k] if k >= 0 else ""
        media = avant[max(0, k - 400):k]
        P = SOMBRE if ("dark" in sel or ("prefers-color-scheme: dark" in media and media.rfind("@media") > media.rfind("}"))) else CLAIR
        n[0] += 1
        return "--bg:%s; --surface:%s; --sunk:%s; --ink:%s; --muted:%s; --line:%s;" % tuple(P[k] for k in ("bg", "surface", "sunk", "ink", "muted", "line"))
    s = re.sub(r"--bg:[^;]+;\s*--surface:[^;]+;\s*--sunk:[^;]+;\s*--ink:[^;]+;\s*--muted:[^;]+;\s*--line:[^;]+;", pal, s)
    assert n[0] >= 2, "palettes introuvables dans " + chemin

    # 3. couverture du livre
    s = re.sub(r"--couv-f:[^;]+;--couv-t:[^;]+;", "", s)
    s = s.replace(":root{", ":root{--couv-f:%s;--couv-t:%s;" % (j["fond"], j["texte"]), 1)

    # 4. le tapis : palette sombre gardée dans les panneaux où l'on joue
    m = re.search(r':root\[data-theme="dark"\]\{(.*?)\}', s, flags=re.S)
    assert m, "bloc sombre introuvable dans " + chemin
    sombre = " ".join(m.group(1).replace("color-scheme:dark;", "").split())
    sel = ",".join(x.strip() for x in tapis.split(","))
    bloc = ("/*tapis*/body.livre :is(%s){%s --app-accent:var(--accent);--app-accent-ink:var(--accent-ink);--app-piste:var(--sunk);--app-onglet:var(--muted);"
            "background:var(--surface);color:var(--ink);border:0;border-radius:6px;box-shadow:inset 0 0 0 1px rgba(242,239,230,.13)}\n"
            "body.livre :is(%s) :is(%s){padding:0;background:none;box-shadow:none}/*/tapis*/\n" % (sel, sombre, sel, sel))
    s = re.sub(r"/\*tapis\*/.*?/\*/tapis\*/\n", "", s, flags=re.S)
    i = s.index("</style>")
    s = s[:i] + bloc + s[i:]

    # 5. polices des repères et des mots à la main
    def pol(m):
        f = [x for x in m.group(1).split(",") if x not in ("Barlow Condensed", "Caveat")]
        return "<!--polices:%s-->" % ",".join(f + ["Barlow Condensed", "Caveat"])
    s = re.sub(r"<!--polices:([^>]*)-->", pol, s, count=1)
    open(chemin, "w", encoding="utf-8").write(s)

    # contrôle : les couleurs de texte de la palette claire sur le papier
    clair = re.search(r":root\{(.*?)\}", s, flags=re.S).group(1)
    for k in ("accent", "terra", "ok", "bad", "bleu"):
        mm = re.search(r"--%s:(#[0-9a-fA-F]{6});" % k, clair)
        if mm and contraste(mm.group(1), CLAIR["bg"]) < 4.5:
            print("  à assombrir : --%s %s (%.2f sur le papier) -> %s" % (k, mm.group(1), contraste(mm.group(1), CLAIR["bg"]), fonce(mm.group(1), CLAIR["bg"])))
    print("ok livre", dossier, code, j["fond"], j["texte"])


if __name__ == "__main__":
    poser(sys.argv[1], sys.argv[2])
