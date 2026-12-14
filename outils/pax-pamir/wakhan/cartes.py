#!/usr/bin/env python3
"""Écrit dans outils/pax-pamir/page.html le bloc /*cartes*/…/*/cartes*/ : les 24 cartes IA du Wakhan.

usage (depuis la racine du dépôt) : python3 outils/pax-pamir/wakhan/cartes.py      (outils/pax-pamir/build.sh le lance)

Source unique : outils/pax-pamir/wakhan/cartes.json, transcription des cartes de Paul (photos du 14/12/2026, recto et verso).
Une carte = [id, loyauté de gauche à droite, flèche rouge (h = en haut, b = en bas), case de la flèche noire (1 à 6),
             régions de gauche à droite, ligne 1, ligne 2, mention du haut du verso (S ou I), premier nombre du verso].
La troisième ligne de toutes les cartes est « Radicaliser. ». Le texte des lignes est dans contenu/<langue>/wakhan.js (WAKHAN.lignes).
"""
import json, os, re

ICI = os.path.dirname(os.path.abspath(__file__))
# pastilles des cartes : vert à l'oiseau, rose au lion, jaune à l'ours
COAL = {"vert": "a", "rose": "b", "jaune": "r"}          # a = Afghans, b = Anglais, r = Russes
# symboles des régions, lus sur le plateau (photo de Paul, 14/12/2026) : octogone = Herat, pentagone = Kaboul, étoile à huit branches = Transcaspie,
# cercle = Penjab, étoile à cinq branches = Perse, carré = Kandahar. Les noms affichés sont dans WAKHAN.reg (contenu/<langue>/wakhan.js).
FORME = {"octogone": "o", "pentagone": "p", "etoile8": "g", "cercle": "c", "etoile5": "s", "carre": "q"}
LIGNE = {
    "Si une coalition est dominante, radicalisez un patriote correspondant.": "dom",
    "Si aucune coalition ne domine, radicalisez la carte qui placerait le plus d'espions et/ou de tribus.": "esp",
    "Si le secteur militaire est favorisé, radicalisez la carte militaire de plus haut rang.": "mil",
    "Radicalisez une carte qui permettra à Wakhan de gouverner une nouvelle région.": "gouv",
    "Si Wakhan n'a pas de carte avec l'action Déplacer radicalisez une carte avec une action Déplacer.": "sansdep",
    "Radicalisez la carte politique de plus haut rang.": "pol",
    "Radicalisez la carte espionnage de plus haut rang.": "espi",
    "Combattez sur la carte de cour de plus haute priorité, avec le plus d'espions et sur laquelle Wakhan a également au moins un espion.": "cbt",
    "Si Wakhan a moins de 2 roupies, radicalisez la carte qui lui rapportera le plus de roupies.": "roup",
    "Si la cour de Wakhan atteint sa limite, radicalisez la carte politique de plus haut rang.": "lim",
    "Radicalisez la carte qui placerait le plus d'armées et/ou de routes.": "arm",
    "Radicalisez une carte d'espionnage.": "unesp",
    "Si Wakhan possède moins d'espions qu'un autre joueur, radicalisez la carte espionnage de plus haut rang.": "moinsesp",
    "Si le secteur politique est favorisé, radicalisez la carte économique de plus haut rang.": "eco",
    "Taxer.": "Tx", "Trahir.": "Tr", "Construire.": "Co", "Déplacer.": "De", "Combattre.": "Cb", "Radicaliser.": "Ra",
}


def bloc():
    d = json.load(open(os.path.join(ICI, "cartes.json"), encoding="utf-8"))
    lignes = []
    for c in d["cartes"]:
        assert c["actions"][2] == "Radicaliser.", c["id"]
        v = c["verso"]
        assert v["nombres"] == [(v["nombres"][0] + k) % 6 for k in range(6)], c["id"]
        lignes.append([c["id"], "".join(COAL[x] for x in c["loyaute"]), c["fleche_rouge"][0], c["fleche_noire"],
                       "".join(FORME[x] for x in c["regions"]), LIGNE[c["actions"][0]], LIGNE[c["actions"][1]],
                       "S" if v["haut"].startswith("Sup") else "I", v["nombres"][0]])
    assert len(lignes) == 24 and len({x[0] for x in lignes}) == 24
    return "/*cartes*/const WK_CARTES=" + json.dumps(lignes, ensure_ascii=False, separators=(",", ":")) + ";/*/cartes*/"


if __name__ == "__main__":
    page = os.path.join(ICI, "..", "page.html")
    s = open(page, encoding="utf-8").read()
    assert "/*cartes*/" in s, "bloc /*cartes*/ introuvable dans page.html"
    s = re.sub(r"/\*cartes\*/.*?/\*/cartes\*/", lambda m: bloc(), s, flags=re.S)
    open(page, "w", encoding="utf-8").write(s)
    print("ok cartes du Wakhan : 24 cartes")
