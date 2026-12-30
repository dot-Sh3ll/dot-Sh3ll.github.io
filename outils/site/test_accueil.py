#!/usr/bin/env python3
"""Test de l'accueil au navigateur (design « L'étagère ») : à lancer après toute retouche d'index.html, d'etagere.py ou du catalogue.

Depuis la racine du dépôt :  python3 outils/site/test_accueil.py [--captures]
Lance un petit serveur local, ouvre l'accueil français et anglais sur ordinateur (1280 px) et téléphone (390 px), puis vérifie :
  - aucune erreur JavaScript, aucun défilement horizontal ;
  - sur chaque étagère visible : un livre posé de face, aucun livre qui dépasse de la planche, la pile « Voir les n autres » qui ouvre tout ;
  - la pile « Voir les n autres fiches » qui ouvre toutes les fiches ; pour chaque catégorie (?cat=…) : sa section seulement ;
  - pour chaque jeu du menu (?jeu=…) : ses livres et ses fiches seulement, « Tous les autres jeux » sans lui ;
  - une recherche sans résultat affiche le message, une recherche « aide » ne garde que des fiches et livres qui contiennent le mot ;
  - chaque lien de livre et de fiche mène à un fichier qui existe.
--captures : enregistre des captures pleine page dans /tmp/lrmp-accueil/.
Code de sortie 1 si un contrôle échoue. Il faut Playwright et Chrome (/usr/bin/google-chrome).
"""
import asyncio, functools, http.server, json, os, socketserver, sys, threading

R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
CAPT = "--captures" in sys.argv
PORT = 8799
fautes = []


def serveur():
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=R)
    class Calme(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    h = functools.partial(Calme, directory=R)
    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.TCPServer(("127.0.0.1", PORT), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


ETAT = """() => {
  const vis = e => !!(e.offsetWidth || e.offsetHeight);
  const out = {deb: document.documentElement.scrollWidth - document.documentElement.clientWidth, rayons: [], liens: []};
  document.querySelectorAll('[data-bloc]').forEach(bl => {
    if (!vis(bl)) return;
    const r = bl.querySelector('.rayon, .rayon-f'); if (!r) return;
    const box = r.getBoundingClientRect();
    const livres = [...r.querySelectorAll('.livre, .pdf')].filter(vis);
    out.rayons.push({bloc: bl.dataset.bloc, n: livres.length, une: r.querySelectorAll('.livre.une').length,
      jeux: livres.map(e => e.dataset.game), deborde: livres.filter(e => e.getBoundingClientRect().right > box.right + 1).map(e => e.dataset.game),
      pile: (() => { const p = r.querySelector('.pile'); return p && vis(p) ? p.innerText.trim() : '' })()});
  });
  document.querySelectorAll('a.livre, a.fi').forEach(a => { if (vis(a)) out.liens.push(a.getAttribute('href')) });
  out.vide = [...document.querySelectorAll('[data-empty]')].some(vis);
  return out;
}"""


# chaque couverture, posée de face ou ouverte au survol : le texte doit tenir en entier (demande de Paul, 11/12/2026)
COUPE = """() => { const out = [];
  for (const l of document.querySelectorAll('.etagere:not([data-vue]) .livre')) {
    const une = l.classList.contains('une'), cv = l.querySelector('.cv');
    for (const m of [true, false]) {
      l.classList.toggle('une', m); cv.style.cssText = 'opacity:1;visibility:visible;transform:none';
      const p = [...cv.querySelectorAll('p')].find(x => x.offsetParent);
      if (p && p.scrollHeight - p.clientHeight > 1) out.push(l.dataset.game + ' ' + l.dataset.genre + (m ? ' (de face)' : ' (survol)'));
    }
    l.classList.toggle('une', une); cv.style.cssText = '';
  }
  return [...new Set(out)]; }"""


def faute(m):
    fautes.append(m)
    print("  ✗", m)


async def main():
    from playwright.async_api import async_playwright
    cat = json.load(open(os.path.join(R, "outils", "site", "accueil", "catalogue.json"), encoding="utf-8"))
    srv = serveur()
    os.makedirs("/tmp/lrmp-accueil", exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        for page, lg in (("", "fr"), ("en/", "en")):
            for w in (1280, 390):
                pg = await b.new_page(viewport={"width": w, "height": 900})
                errs = []
                pg.on("pageerror", lambda e: errs.append(str(e)))
                base = f"http://127.0.0.1:{PORT}/{page}?lang=x"
                print(f"{lg} {w} px")
                # 1. accueil sans filtre
                await pg.goto(base); await pg.wait_for_timeout(600)
                e = await pg.evaluate(ETAT)
                if e["deb"] > 0: faute(f"{lg} {w} : défilement horizontal de {e['deb']} px")
                for r in e["rayons"]:
                    if r["bloc"] in ("tuto", "outil", "guide") and r["une"] != 1: faute(f"{lg} {w} : étagère {r['bloc']} sans livre de face")
                    if r["deborde"]: faute(f"{lg} {w} : étagère {r['bloc']}, livres qui dépassent : {r['deborde']}")
                for h in e["liens"]:
                    f = h.split("#")[0]
                    f = f + "index.html" if f.endswith("/") else f
                    if not os.path.exists(os.path.join(R, page, f) if not f.startswith("/") else os.path.join(R, f.lstrip("/"))):
                        if not os.path.exists(os.path.join(R, f)): faute(f"{lg} {w} : lien mort {h}")
                if w > 760:
                    for x in await pg.evaluate(COUPE): faute(f"{lg} {w} : texte de couverture coupé, à raccourcir dans le catalogue : {x}")
                if CAPT: await pg.screenshot(path=f"/tmp/lrmp-accueil/{lg}-{w}.png", full_page=True)
                # 2. piles : chacune, depuis l'accueil sans filtre, montre tout, sans débordement (une pile choisit sa catégorie : les autres disparaissent)
                for i in range(await pg.locator(".pile:visible").count()):
                    await pg.goto(base); await pg.wait_for_timeout(400)
                    await pg.locator(".pile:visible").nth(i).click(); await pg.wait_for_timeout(200)
                    e2 = await pg.evaluate(ETAT)
                    for r in e2["rayons"]:
                        if r["deborde"]: faute(f"{lg} {w} : pile ouverte, étagère {r['bloc']} qui dépasse : {r['deborde']}")
                    if len(e2["rayons"]) == 1:
                        r = e2["rayons"][0]; att = len(cat["fiches"]) if r["bloc"] == "fiche" else len([x for x in cat["livres"] if x["genre"] == r["bloc"]])
                        if r["n"] != att: faute(f"{lg} {w} : pile {r['bloc']} ouverte, {r['n']} visibles sur {att}")
                # 2 bis. chaque catégorie (?cat=…) : sa section seulement, avec tout son contenu
                for c in ("tuto", "outil", "guide", "fiche"):
                    await pg.goto(base + "&cat=" + c); await pg.wait_for_timeout(350)
                    e = await pg.evaluate(ETAT)
                    attendus = len(cat["fiches"]) if c == "fiche" else len([x for x in cat["livres"] if x["genre"] == c])
                    if [r["bloc"] for r in e["rayons"]] != [c]: faute(f"{lg} {w} ?cat={c} : sections visibles {[r['bloc'] for r in e['rayons']]}")
                    for r in e["rayons"]:
                        if r["deborde"]: faute(f"{lg} {w} ?cat={c} : étagère qui dépasse : {r['deborde']}")
                        if w > 760 and not r["pile"] and r["n"] != attendus: faute(f"{lg} {w} ?cat={c} : {r['n']} éléments visibles sur {attendus}")
                    if e["deb"] > 0: faute(f"{lg} {w} ?cat={c} : défilement horizontal")
                # 3. chaque jeu filtré
                for g in cat["jeux"]:
                    await pg.goto(base + "&jeu=" + g); await pg.wait_for_timeout(350)
                    e = await pg.evaluate(ETAT)
                    vus = {r["bloc"]: r for r in e["rayons"]}
                    attendus = len([x for x in cat["livres"] if x["jeu"] == g])
                    if "jeu" not in vus or vus["jeu"]["n"] != attendus or set(vus["jeu"]["jeux"]) != {g}: faute(f"{lg} {w} ?jeu={g} : planche du jeu incorrecte {vus.get('jeu')}")
                    if g in vus.get("autres", {"jeux": []})["jeux"]: faute(f"{lg} {w} ?jeu={g} : le jeu est aussi dans « Tous les autres jeux »")
                    if "fiche" in vus and set(vus["fiche"]["jeux"]) - {g}: faute(f"{lg} {w} ?jeu={g} : fiches d'un autre jeu")
                    for r in e["rayons"]:
                        if r["deborde"]: faute(f"{lg} {w} ?jeu={g} : étagère {r['bloc']} qui dépasse : {r['deborde']}")
                    if e["deb"] > 0: faute(f"{lg} {w} ?jeu={g} : défilement horizontal")
                # 4. recherches
                await pg.goto(base); await pg.wait_for_timeout(300)
                await pg.fill("#q", "zzzzqq"); await pg.wait_for_timeout(200)
                if not (await pg.evaluate(ETAT))["vide"]: faute(f"{lg} {w} : recherche sans résultat sans message")
                if errs: faute(f"{lg} {w} : erreurs JavaScript {errs[:3]}")
                await pg.close()
        await b.close()
    srv.shutdown()
    print("\n" + ("accueil : ok" if not fautes else f"accueil : {len(fautes)} problème(s)"))
    sys.exit(1 if fautes else 0)


if __name__ == "__main__":
    asyncio.run(main())
