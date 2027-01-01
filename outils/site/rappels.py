#!/usr/bin/env python3
"""Questions du rappel « Avant de continuer » (une par étape, jamais déjà posée ailleurs dans le tutoriel).

Source : outils/site/rappels/<appli>.txt (français et anglais, bonne réponse en « + »).
« @ étape | - » sans question : pas de rappel sur cette étape (question retirée, 02/12/2026).
Écrit le bloc /*rap*/PARC.rap={…};/*/rap*/ à la fin de outils/<appli>/contenu/<fr|en>/parcours.js,
après avoir vérifié que chaque étape (d'arrivée et source) existe dans STEPS de outils/<appli>/page.html.
Ensuite : reconstruire l'appli (build.sh), puis seo.py.

usage (depuis la racine du dépôt) : python3 outils/site/rappels.py [appli …]   (sans argument : toutes)
"""
import json, re, sys, pathlib

RACINE = pathlib.Path('outils')
APPLIS = ['imperium', 'nemesis', 'mage-knight', 'puerto-rico', 'spirit-island', 'brass-birmingham', 'speakeasy']


def lire(appli):
    blocs, cur = [], None
    for n, l in enumerate((RACINE / 'site' / 'rappels' / f'{appli}.txt').read_text(encoding='utf-8').splitlines(), 1):
        l = l.rstrip()
        if not l or l.startswith('#'):
            continue
        if l.startswith('@'):
            a, d = [x.strip() for x in l[1:].split('|')]
            cur = {'id': a, 'de': d, 'fr': {'o': []}, 'en': {'o': []}, 'ligne': n, 'lang': 'fr', 'vide': d == '-'}
            blocs.append(cur)
            continue
        tag, _, txt = l.partition(' ')
        if tag in ('Q:', 'q:'):
            cur['lang'] = 'fr' if tag == 'Q:' else 'en'
            cur[cur['lang']]['q'] = txt
        elif tag in ('W:', 'w:'):
            cur['fr' if tag == 'W:' else 'en']['w'] = txt
        elif tag == '+':
            cur[cur['lang']]['o'].insert(0, txt)
        elif tag == '-':
            cur[cur['lang']]['o'].append(txt)
        else:
            sys.exit(f'{appli}.txt, ligne {n} : ligne incomprise « {l} »')
    return blocs


def etapes(appli):
    s = (RACINE / appli / 'page.html').read_text(encoding='utf-8')
    m = re.search(r'const STEPS=\[(.*?)\];', s, re.S)
    if not m:  # Spirit Island, Brass Birmingham : les étapes sont dans PARC.e de contenu/fr/parcours.js
        return set(re.findall(r'\{"?id"?: ?"([^"]+)"', (RACINE / appli / 'contenu' / 'fr' / 'parcours.js').read_text(encoding='utf-8')))
    return set(re.findall(r"\{id:'([^']+)'", m.group(1)))


def main(applis):
    for appli in applis:
        blocs, ids = lire(appli), etapes(appli)
        vus = set()
        for b in blocs:
            for k in ('id',) if b['vide'] else ('id', 'de'):
                if b[k] not in ids:
                    sys.exit(f'{appli} : étape inconnue « {b[k]} » (ligne {b["ligne"]})')
            if b['id'] in vus:
                sys.exit(f'{appli} : deux questions pour l\'étape « {b["id"]} »')
            vus.add(b['id'])
            for lg in () if b['vide'] else ('fr', 'en'):
                x = b[lg]
                if not x.get('q') or not x.get('w') or len(x['o']) != 3:
                    sys.exit(f'{appli} : question incomplète en {lg} (ligne {b["ligne"]})')
        for lg in ('fr', 'en'):
            rap = {b['id']: None if b['vide'] else {'de': b['de'], 'q': b[lg]['q'], 'o': b[lg]['o'], 'a': 0, 'w': b[lg]['w']} for b in blocs}
            bloc = '/*rap*/\n/* questions du rappel « Avant de continuer » : générées par outils/site/rappels.py depuis outils/site/rappels/' + appli + '.txt, ne pas modifier ici */\nPARC.rap=' + json.dumps(rap, ensure_ascii=False, indent=0) + ';\n/*/rap*/'
            f = RACINE / appli / 'contenu' / lg / 'parcours.js'
            s = f.read_text(encoding='utf-8')
            if '/*rap*/' in s:
                s = re.sub(r'/\*rap\*/.*?/\*/rap\*/', lambda m: bloc, s, flags=re.S)
            else:
                s = s.rstrip('\n') + '\n' + bloc + '\n'
            f.write_text(s, encoding='utf-8')
        print(f'ok {appli} : {len(blocs)} questions (fr, en)')


if __name__ == '__main__':
    main(sys.argv[1:] or APPLIS)
