#!/usr/bin/env python3
"""Ajouter ou modifier les livres et les fiches de l'accueil (design « L'étagère », 11/12/2026) sans toucher au HTML.

Source unique : outils/site/accueil/catalogue.json (jeux, livres, fiches). Chaque commande modifie le catalogue, puis relance
etagere.py (qui écrit index.html) et home_lang.py. Ensuite : python3 outils/site/seo.py.

À lancer depuis la racine du dépôt :
  python3 outils/site/accueil.py liste                     livres et fiches, avec leurs dates
  python3 outils/site/accueil.py maj <cible> [AAAA-MM-JJ]   date de mise à jour (badge « Mis à jour ») d'un livre ou d'une fiche
                                                          cible = dossier (le livre Tutoriel, ou le seul livre du jeu),
                                                          lien exact (mage-knight/#compagnon) ou nom du PDF (puerto-rico-batiments.pdf)
  python3 outils/site/accueil.py appli <appli.json>        ajoute (ou remplace) un livre ; jeu, genre et lien le désignent
  python3 outils/site/accueil.py fiche <fiche.json>        ajoute (ou remplace) une fiche PDF

appli.json (exemple : accueil/exemples/exemple-appli.json) :
  {"dossier": "puerto-rico", "jeu": "pr", "genre": "tuto",       genre : tuto, outil ou guide (défaut tuto)
   "lien": "puerto-rico/",                                        facultatif (défaut dossier/) ; un livre Outils pointe sur son onglet (#compagnon)
   "nom": {"fr": "Puerto Rico 1897", "en": "Puerto Rico 1897"},  nom du jeu (sert à un nouveau jeu)
   "texte": {"fr": "...", "en": "..."},
   "epaisseur": 90,                                               facultatif : largeur de la tranche en px (62 à 136 ; ≈ quantité de contenu)
   "nouveau_jeu": {"chip": "Puerto Rico", "recherche": "puerto rico 1897",
                   "accent": "#e2cc9f", "fond": "#e2cc9f", "texte": "#3a2810", "police": "Fraunces", "graisse": 600}}
                   seulement si le jeu n'est pas encore sur le site (fond / texte : couleurs du livre ; police hébergée dans commun/polices)
fiche.json (exemple : accueil/exemples/exemple-fiche.json) :
  {"jeu": "pr", "pdf_fr": "puerto-rico-batiments.pdf", "pdf_en": "puerto-rico-buildings.pdf",
   "titre": {"fr": "Bâtiments", "en": "Buildings"}, "texte": {...}, "format": {"fr": "A5 paysage, 3 pages", "en": "A5 landscape, 3 pages"}}
"""
import datetime, json, os, re, subprocess, sys

H = os.path.dirname(os.path.abspath(__file__))
P = "index.html"
CAT = os.path.join(H, "accueil", "catalogue.json")
TODAY = datetime.date.today().isoformat()


def charger():
    return json.load(open(CAT, encoding="utf-8"))


def enregistrer(cat, s=None):
    json.dump(cat, open(CAT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    if s is not None:
        open(P, "w", encoding="utf-8").write(s)
    subprocess.run([sys.executable, os.path.join(H, "etagere.py")], check=True)
    subprocess.run([sys.executable, os.path.join(H, "home_lang.py"), P], check=True)


def liste(cat):
    print("LIVRES")
    for b in cat["livres"]:
        print(f"  {b['lien']:30} {b['genre']:6} créé {b['cree']}  maj {b['maj']}  épaisseur {b['epaisseur']}")
    print("FICHES")
    for f in cat["fiches"]:
        print(f"  {f['pdf_fr']:42} créée {f['cree']}  maj {f['maj']}")


def maj(cat, cible, date):
    hits = [b for b in cat["livres"] if b["lien"] == cible]
    if not hits:
        d = cible.strip("/") + "/"
        du = [b for b in cat["livres"] if b["lien"].split("#")[0] == d]
        hits = [b for b in du if b["genre"] == "tuto"] or du[:1]
    hits += [f for f in cat["fiches"] if cible in (f["pdf_fr"], f.get("pdf_en"))]
    if not hits:
        sys.exit(f"Rien trouvé pour {cible} (voir : accueil.py liste)")
    for x in hits:
        x["maj"] = date


def compter_jeux(s):
    """« Tous les jeux (n) » : n = nombre d'options du menu id="jeu" (hors « all »)."""
    i = s.index('id="jeu"'); j = s.index("</select>", i)
    n = len(re.findall(r'<option value="(?!all")', s[i:j]))
    return s[:i] + re.sub(r'<option value="all"[^>]*>[^<]*</option>',
        f'<option value="all" data-fr="Tous les jeux ({n})" data-en="All games ({n})">Tous les jeux ({n})</option>', s[i:j], count=1) + s[j:]


def trier_menu(s):
    """menu « Tous les jeux » de l'accueil par ordre alphabétique (demande de Paul, 11/12/2026) ; « Tous les jeux » reste en tête"""
    i = s.index('id="jeu"'); i = s.index("\n", i) + 1; j = s.index("      </select>", i)
    lignes = [l for l in s[i:j].split("\n") if l.strip()]
    tete = [l for l in lignes if 'value="all"' in l]
    reste = sorted((l for l in lignes if 'value="all"' not in l), key=lambda l: re.sub(r"<[^>]+>", "", l).strip().casefold())
    return s[:i] + "\n".join(tete + reste) + "\n" + s[j:]


def nouveau_jeu(cat, s, j):
    jeu, g = j["jeu"], j["nouveau_jeu"]
    if jeu not in cat["jeux"]:
        nom = j.get("nom") or {"fr": g["chip"], "en": g["chip"]}
        if isinstance(nom, str):
            nom = {"fr": nom, "en": nom}
        nom.setdefault("en", nom["fr"])
        cat["jeux"][jeu] = {"fond": g.get("fond", "#1d2230"), "texte": g.get("texte", g.get("accent", "#f2efe6")),
                            "police": g.get("police", "Fraunces"), "graisse": g.get("graisse", 600),
                            "tranche": g.get("tranche", 26), "couv": g.get("couv", 34), "hauteur": g.get("hauteur", 310),
                            "nom": nom, "recherche": [g.get("recherche", nom["fr"]).lower()]}
    if f'<option value="{jeu}">' not in s:
        i = s.index('</option>\n      </select>', s.index('id="jeu"'))  # menu « Tous les jeux » de l'accueil
        s = s[:i + 9] + f'\n        <option value="{jeu}">{g["chip"]}</option>' + s[i + 9:]
        s = compter_jeux(trier_menu(s))
        # formulaire d'avis : le nouveau jeu va à la fin du menu (« Le site en général » et « Une idée pour un autre jeu » restent en tête, choix de Paul du 09/12/2026)
        k = s.index('</select>', s.index('<select name="app"'))
        k = s.rindex('</option>', 0, k) + 9
        s = s[:k] + f'\n            <option value="{g["chip"]}">{g["chip"]}</option>' + s[k:]
    return s


def appli(cat, s, j):
    g = j.get("genre", "tuto")
    lien = j.get("lien", j["dossier"] + "/")
    if "nouveau_jeu" in j:
        s = nouveau_jeu(cat, s, j)
    old = next((b for b in cat["livres"] if b["jeu"] == j["jeu"] and b["genre"] == g), None)
    b = {"jeu": j["jeu"], "genre": g, "lien": lien, "texte": j["texte"],
         "cree": old["cree"] if old else j.get("cree", TODAY), "maj": TODAY,
         "epaisseur": j.get("epaisseur", old["epaisseur"] if old else 90)}
    if old:
        cat["livres"][cat["livres"].index(old)] = b
    else:
        cat["livres"].insert(0, b)
    return s


def fiche(cat, j):
    old = next((f for f in cat["fiches"] if f["pdf_fr"] == j["pdf_fr"]), None)
    titre = {c: re.sub(r"^.*? · ", "", t) for c, t in j["titre"].items()}  # « Puerto Rico · Bâtiments » → « Bâtiments »
    f = {"jeu": j["jeu"], "titre": titre, "texte": j["texte"],
         "format": j.get("format") or (old or {}).get("format") or {"fr": "A5", "en": "A5"},
         "pdf_fr": j["pdf_fr"], "pdf_en": j.get("pdf_en"),
         "cree": old["cree"] if old else j.get("cree", TODAY), "maj": TODAY}
    for p in (f["pdf_fr"], f["pdf_en"]):
        if p and not os.path.exists(os.path.join("fiches", p)):
            print(f"attention : fiches/{p} n'existe pas encore")
    if old:
        cat["fiches"][cat["fiches"].index(old)] = f
    else:
        cat["fiches"].insert(0, f)


if __name__ == "__main__":
    if not os.path.exists(P):
        sys.exit("À lancer depuis la racine du dépôt.")
    a = sys.argv[1:] or ["liste"]
    cat = charger()
    if a[0] == "liste":
        liste(cat)
    elif a[0] == "maj":
        maj(cat, a[1], a[2] if len(a) > 2 else TODAY)
        enregistrer(cat)
    elif a[0] == "appli":
        s = appli(cat, open(P, encoding="utf-8").read(), json.load(open(a[1], encoding="utf-8")))
        enregistrer(cat, s)
    elif a[0] == "fiche":
        fiche(cat, json.load(open(a[1], encoding="utf-8")))
        enregistrer(cat)
    else:
        sys.exit(__doc__)
