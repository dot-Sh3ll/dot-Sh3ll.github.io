#!/usr/bin/env python3
"""Accueil, design « L'étagère » (11/12/2026) : écrit les étagères de index.html à partir d'une seule source,
outils/site/accueil/catalogue.json (jeux, livres, fiches).

À lancer depuis la racine du dépôt :
  python3 outils/site/etagere.py            écrit index.html (blocs entre repères), crée les vignettes manquantes des fiches
  python3 outils/site/etagere.py --verifier  contrôle le catalogue sans rien écrire (code de sortie 1 si erreur)
puis python3 outils/site/seo.py (accueil /en/, cache, métadonnées des PDF).

Ce que le script écrit dans index.html (ne jamais écrire ces blocs à la main) :
  <!--etageres-->…<!--/etageres-->   les trois étagères de livres (Tutoriels, Outils, Guides de stratégie) et l'étagère des fiches
  /*jeux*/…/*/jeux*/                  couleurs et police de chaque jeu (classes .livre.<code>)
  /*NAMES*/…/*/NAMES*/                mots de recherche de chaque jeu (script de l'accueil)
Un livre = un jeu et un genre (tuto, outil, guide). Un jeu qui a un tutoriel et des outils a deux livres ; le livre Outils
prend alors les couleurs du jeu inversées. L'épaisseur d'un livre (« epaisseur », en px) dit, en gros, combien de contenu il porte.
Vignettes : img/fiches/<nom du pdf>.webp (première page, 380 px de large, 560 en paysage), créées par pdftoppm si absentes.
"""
import html, json, os, re, subprocess, sys

R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
CAT = os.path.join(R, "outils", "site", "accueil", "catalogue.json")
INDEX = os.path.join(R, "index.html")
GENRES = ("tuto", "outil", "guide")
GENRE = {"tuto": ("Tutoriel", "Tutorial"), "outil": ("Outils", "Tools"), "guide": ("Guide de stratégie", "Strategy guide")}
TRANCHE = {"tuto": ("Tutoriel", "Tutorial"), "outil": ("Outils", "Tools"), "guide": ("Guide", "Guide")}
ETAGERES = {
    "tuto": (("Tutoriels", "Tutorials"), ("Pour apprendre les règles en les jouant", "To learn the rules by playing them")),
    "outil": (("Outils", "Tools"), ("Pour vos parties, à garder ouverts sur la table", "For your games, to keep open at the table")),
    "guide": (("Guides de stratégie", "Strategy guides"), ("Pour aller plus loin, une fois les règles acquises", "To go further, once you know the rules")),
}
BAS = '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>'


def charger():
    return json.load(open(CAT, encoding="utf-8"))


def deux(fr, en, tag="span", cls=""):
    c = f" {cls}" if cls else ""
    if fr == en:
        return f'<{tag} class="{cls}">{fr}</{tag}>' if cls else fr
    return f'<{tag} class="fr{c}">{fr}</{tag}><{tag} class="en{c}">{en}</{tag}>'


def nom_jeu(j):
    return deux(j["nom"]["fr"], j["nom"]["en"])


def vignette(pdf):
    return "img/fiches/" + pdf[:-4] + ".webp"


def verifier(cat):
    """Erreurs bloquantes : liens morts, PDF ou vignettes absents, dates mal formées, genres inconnus."""
    err = []
    J = cat["jeux"]
    for k in ("fond", "texte", "police", "graisse", "tranche", "couv", "hauteur", "nom"):
        for g, j in J.items():
            if k not in j:
                err.append(f"jeu {g} : champ « {k} » manquant")
    vus = set()
    for b in cat["livres"]:
        q = f"livre {b.get('jeu')}/{b.get('genre')}"
        if b.get("jeu") not in J: err.append(f"{q} : jeu inconnu (à ajouter dans « jeux »)")
        if b.get("genre") not in GENRES: err.append(f"{q} : genre inconnu, attendu {GENRES}")
        if (b.get("jeu"), b.get("genre")) in vus: err.append(f"{q} : en double")
        vus.add((b.get("jeu"), b.get("genre")))
        dossier = b.get("lien", "").split("#")[0].strip("/")
        if not dossier or not os.path.exists(os.path.join(R, dossier, "index.html")): err.append(f"{q} : lien « {b.get('lien')} » sans page")
        for k in ("cree", "maj"):
            if not re.fullmatch(r"\d{4}-\d\d-\d\d", b.get(k, "")): err.append(f"{q} : date « {k} » attendue en AAAA-MM-JJ")
        if b.get("maj", "") < b.get("cree", ""): err.append(f"{q} : mise à jour avant la création")
        for l in ("fr", "en"):
            if not b.get("texte", {}).get(l): err.append(f"{q} : texte {l} manquant")
        if not isinstance(b.get("epaisseur"), int) or not 50 <= b["epaisseur"] <= 160: err.append(f"{q} : épaisseur entre 50 et 160 px")
    for f in cat["fiches"]:
        q = f"fiche {f.get('pdf_fr')}"
        if f.get("jeu") not in J: err.append(f"{q} : jeu inconnu")
        for p in (f.get("pdf_fr"), f.get("pdf_en")):
            if p and not os.path.exists(os.path.join(R, "fiches", p)): err.append(f"{q} : fiches/{p} absent")
        for l in ("fr", "en"):
            for k in ("titre", "texte", "format"):
                if not f.get(k, {}).get(l): err.append(f"{q} : {k} {l} manquant")
        for k in ("cree", "maj"):
            if not re.fullmatch(r"\d{4}-\d\d-\d\d", f.get(k, "")): err.append(f"{q} : date « {k} » attendue en AAAA-MM-JJ")
    return err


def vignettes(cat):
    from PIL import Image
    for f in cat["fiches"]:
        for p in (f["pdf_fr"], f.get("pdf_en")):
            if not p:
                continue
            dst = os.path.join(R, vignette(p))
            src = os.path.join(R, "fiches", p)
            if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src):
                continue
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            tmp = "/tmp/vignette-" + p[:-4]
            subprocess.run(["pdftoppm", "-f", "1", "-l", "1", "-r", "110", "-png", "-singlefile", src, tmp], check=True)
            im = Image.open(tmp + ".png").convert("RGB")
            w = 380 if im.width < im.height else 560
            im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(dst, "WEBP", quality=78, method=6)
            print("vignette", vignette(p))


def taille(p):
    from PIL import Image
    return Image.open(os.path.join(R, vignette(p))).size


def livre(b, j, inv):
    g = b["genre"]
    ep = b["epaisseur"]
    hp = round(50 + (ep - 62) * 34 / 74)                 # épaisseur dans la pile du téléphone
    lp = round(84 + (j["hauteur"] - 252) * 16 / 88)       # longueur dans la pile du téléphone (%)
    cls = f'card livre {b["jeu"]}' + (" inv" if inv else "")
    tr = deux(*TRANCHE[g])
    ge = deux(*GENRE[g])
    return f'''
    <a class="{cls}" data-game="{b["jeu"]}" data-genre="{g}" data-created="{b["cree"]}" data-updated="{b["maj"]}" href="{b["lien"]}" style="--ep:{ep}px;--hp:{hp}px;--lp:{min(lp, 100)}%">
      <div class="tr" aria-hidden="true"><span class="tr-n">{nom_jeu(j)}</span><span class="tr-g">{tr}</span></div>
      <div class="cv">
        <div class="banner"><span class="cv-g">{ge}</span><h3>{nom_jeu(j)}</h3></div>
        <p class="fr">{b["texte"]["fr"]}</p>
        <p class="en">{b["texte"]["en"]}</p>
        <div class="foot"><span class="date"></span><span class="go"><span class="fr">Ouvrir</span><span class="en" data-k="open-{b["jeu"]}">Open</span></span></div>
      </div>
    </a>'''


def rotation(nom):
    h = sum(ord(c) * (i + 1) for i, c in enumerate(nom))
    return round(((h % 41) - 20) / 10, 1) or 0.8


def fiche(f, j):
    rot = rotation(f["pdf_fr"])
    contre = round(-rot * 1.6 + (2.2 if rot <= 0 else -2.2), 1)
    def fmt(t):
        return re.sub(r",\s*(recto verso|double-sided)", "", t)
    out = []
    for l, p in (("fr", f["pdf_fr"]), ("en", f.get("pdf_en") or f["pdf_fr"])):
        w, h = taille(p)
        lien = "Télécharger le PDF" if l == "fr" else "Download the PDF"
        tag = "" if (l == "fr" or f.get("pdf_en")) else ' <span class="vf">(en français)</span>'
        out.append(f'<a class="fi {l}{" pays" if w > h else ""}" href="fiches/{p}" download style="--r:{rot}deg">'
                   f'<img src="{vignette(p)}" alt="" width="{w}" height="{h}" loading="lazy" decoding="async">'
                   f'<span class="no" style="--rn:{contre}deg"><span class="sc" aria-hidden="true"></span>'
                   f'<span class="no-t"><span class="j">{j["nom"][l]}</span><span class="sep"> · </span><span class="nm">{f["titre"][l]}</span></span>'
                   f'<span class="no-f">Format {fmt(f["format"][l])}{tag}</span>'
                   f'<span class="no-l">{BAS}{lien}</span></span></a>')
    return f'''
    <article class="pdf {f["jeu"]}" data-game="{f["jeu"]}" data-created="{f["cree"]}" data-updated="{f["maj"]}">
      {"".join(out)}
      <p class="desc fr">{f["texte"]["fr"]}</p>
      <p class="desc en">{f["texte"]["en"]}</p>
    </article>'''


def etageres(cat):
    J = cat["jeux"]
    tutos = {b["jeu"] for b in cat["livres"] if b["genre"] == "tuto"}
    h = ['\n  <!-- Écrit par outils/site/etagere.py depuis outils/site/accueil/catalogue.json : ne pas modifier à la main. -->']
    for g in GENRES:
        (t_fr, t_en), (s_fr, s_en) = ETAGERES[g]
        livres = [b for b in cat["livres"] if b["genre"] == g]
        corps = "".join(livre(b, J[b["jeu"]], g == "outil" and b["jeu"] in tutos) for b in livres)
        vide = ('\n    <p class="empty" data-empty hidden><span class="fr">Rien ne correspond à votre recherche.</span>'
                '<span class="en">Nothing matches your search.</span></p>') if g == "tuto" else ""
        h.append(f'''
  <section class="etagere" data-bloc="{g}" aria-labelledby="et-{g}">
  <div class="rayon" data-sort data-genre="{g}">{corps}{vide}
    <button class="pile" type="button" hidden><span class="pile-e"></span><span class="pile-b" aria-hidden="true"><i></i><i></i><i></i></span></button>
  </div>
  <div class="planche"><h2 id="et-{g}">{deux(t_fr, t_en)}</h2><p class="sous">{deux(s_fr, s_en)}</p></div>
  </section>
''')
    # accueil filtré sur un jeu (?jeu=…) : ses livres posés de face sur une seule planche, puis ses fiches, puis « Tous les autres jeux »
    # (mêmes livres, recopiés ; le script de la page ne montre que les bonnes copies)
    ordre = sorted(cat["livres"], key=lambda b: GENRES.index(b["genre"]))
    corps = "".join(livre(b, J[b["jeu"]], b["genre"] == "outil" and b["jeu"] in tutos) for b in ordre)
    h.insert(1, f'''
  <section class="etagere" data-bloc="jeu" data-vue="jeu" aria-labelledby="et-jeu">
  <div class="rayon jeu">{corps}
  </div>
  <div class="planche"><h2 id="et-jeu"></h2></div>
  </section>
''')
    alpha = sorted(cat["livres"], key=lambda b: (J[b["jeu"]]["nom"]["fr"].lower(), GENRES.index(b["genre"])))
    autres = "".join(livre(b, J[b["jeu"]], b["genre"] == "outil" and b["jeu"] in tutos) for b in alpha)
    corps = "".join(fiche(f, J[f["jeu"]]) for f in cat["fiches"])
    h.append(f'''
  <section class="etagere fiches" data-bloc="fiche" id="fiches" aria-labelledby="et-fiche">
  <div class="rayon-f pdfs" data-sort>{corps}
    <p class="empty" data-empty hidden><span class="fr">Pas encore de fiche pour cette recherche.</span><span class="en">No printable matches your search yet.</span></p>
    <button class="pile pile-f" type="button" hidden><span class="pile-e"></span><span class="pile-b" aria-hidden="true"><i></i><i></i><i></i></span></button>
  </div>
  <div class="planche"><h2 id="et-fiche">{deux("Fiches à imprimer", "Printables")}</h2><p class="sous">{deux("À garder près du plateau", "To keep by the board")}</p></div>
  </section>

  <section class="etagere" data-bloc="autres" data-vue="autres" aria-labelledby="et-autres">
  <div class="rayon autres">{autres}
    <button class="pile" type="button" hidden><span class="pile-e"></span><span class="pile-b" aria-hidden="true"><i></i><i></i><i></i></span></button>
  </div>
  <div class="planche"><h2 id="et-autres">{deux("Tous les autres jeux", "All the other games")}</h2><p class="sous vu">{deux("Survolez une boîte pour voir sa couverture !", "Hover over a box to see its cover!")}</p></div>
  </section>
  ''')
    return "".join(h)


def css_jeux(cat):
    l = []
    for g, j in cat["jeux"].items():
        l.append(f".livre.{g}{{--f:{j['fond']};--t:{j['texte']};--police:'{j['police']}';--gr:{j['graisse']};--tt:{j['tranche']}px;--tc:{j['couv']}px;--h:{j['hauteur']}px}}")
    return "\n" + "\n".join(l) + "\n"


def names(cat):
    d = {}
    for g, j in cat["jeux"].items():
        mots = {j["nom"]["fr"].lower(), j["nom"]["en"].lower()} | set(j.get("recherche", []))
        d[g] = " ".join(sorted(mots))
    return json.dumps(d, ensure_ascii=False)


def remplacer(s, a, b, neuf):
    i = s.index(a) + len(a)
    k = s.index(b, i)
    return s[:i] + neuf + s[k:]


def ecrire():
    cat = charger()
    err = verifier(cat)
    if err:
        sys.exit("etagere.py : catalogue invalide\n  " + "\n  ".join(err))
    vignettes(cat)
    s = open(INDEX, encoding="utf-8").read()
    s = remplacer(s, "<!--etageres-->", "<!--/etageres-->", etageres(cat))
    s = remplacer(s, "/*jeux*/", "/*/jeux*/", css_jeux(cat))
    s = remplacer(s, "/*NAMES*/", "/*/NAMES*/", names(cat))
    open(INDEX, "w", encoding="utf-8").write(s)
    print(f"ok accueil : {len(cat['livres'])} livres, {len(cat['fiches'])} fiches")


if __name__ == "__main__":
    os.chdir(R)
    if "--verifier" in sys.argv:
        e = verifier(charger())
        print("\n".join(e) if e else "catalogue : ok")
        sys.exit(1 if e else 0)
    ecrire()
