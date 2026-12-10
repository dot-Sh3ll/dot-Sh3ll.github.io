#!/usr/bin/env python3
"""Retire les points-virgules des textes du site (règle de Paul, 07/12/2026 : « pas de point-virgule, une virgule ou un point à la place »).

Ne touche que le texte que lit le visiteur : chaînes des scripts (JS, Python, JSON), texte HTML hors <script> et <style>,
lignes des fichiers de rappels. Jamais le code ni les commentaires.

Choix du remplaçant, pour chaque « ; » :
  - virgule si l'un des deux morceaux est court et simple (le suivant fait 4 mots ou moins sans virgule ni deux-points,
    ou le précédent 3 mots ou moins sans virgule), et toujours entre parenthèses :
    une liste ou un complément (« Coût : 2 ; portée 1 » → « Coût : 2, portée 1 ») ;
  - sinon point, et majuscule au mot suivant (deux phrases).
  Le français perd l'espace d'avant (« a ; b » → « a, b » / « a. B »).

Il faut node et acorn : mkdir ~/jsoutils && cd ~/jsoutils && npm i acorn, puis le petit lecteur chaines.js (voir LRMP_CHAINES).
Usage : python3 outils/site/pointvirgule.py [--ecrire] [--montrer N] fichiers…
Sans --ecrire : compte et montre des exemples, ne modifie rien.
"""
import io, os, re, sys, json, tokenize, tempfile, subprocess

ESP = '   '
# un « ; » de prose : une lettre, un chiffre ou une fermeture avant, du texte après
PV = re.compile(r'(?<=[\w\)»\]%”’"*>.!?])([' + ESP + r']?);[' + ESP + r']+(?=[\w<«“"(\[*])')
FIN_AV = re.compile(r'[.!?:;(\n]|<(?:li|p|br|td|th|h\d|div|b|strong)\b[^>]*>|^')
FIN_AP = re.compile(r'[.!?;\n]|</(?:li|p|td|th|div)>|$')


def mots(s):
    s = re.sub(r'<[^>]+>', ' ', s)
    return len([w for w in re.split(r'\s+', s) if re.search(r'\w', w)])


def remplacer(t):
    """Remplace chaque « ; » de prose du texte t. Renvoie (texte, [(avant, après)])."""
    out, vus, i = [], [], 0
    for m in PV.finditer(t):
        a, b = m.start(), m.end()
        av = t[:a]
        if re.search(r'&#?\w+$', av) or av.rfind('<') > av.rfind('>'):
            continue            # entité HTML (&nbsp;) ou attribut de balise (style="a:1; b:2") : pas du texte
        if re.search(r'[\w-]+:[^\s;:<>]+$', av) and re.match(r'[\w-]+:', t[b:]):
            continue            # déclaration CSS dans une chaîne (« color:red; font-weight:700 », sans espace autour des deux-points)
        k = max(x.end() for x in FIN_AV.finditer(av)) if av else 0
        avant = av[k:]
        reste = t[b:]
        f = FIN_AP.search(reste)
        apres = reste[:f.start()] if f else reste
        court = av.count('(') > av.count(')') or (mots(apres) <= 4 and not re.search(r'[,:]', apres)) or (mots(avant) <= 3 and ',' not in avant)
        out.append(t[i:a])
        if court:
            out.append(', ')
            i = b
        else:
            out.append('. ')
            # majuscule à la première lettre qui suit (après d'éventuelles balises, « « », « ( »)
            j = b
            while j < len(t):
                if t[j] == '<':
                    j = t.find('>', j) + 1 or len(t)
                    continue
                if t[j] in '«“"( *  ':
                    j += 1
                    continue
                break
            out.append(t[b:j])
            out.append(t[j:j + 1].upper())
            i = j + 1
        vus.append((t[max(0, a - 45):a] + '⟦;⟧' + t[b:b + 45], ('virgule' if court else 'point')))
    out.append(t[i:])
    return ''.join(out), vus


# ---------- repérage des zones de texte ----------
ACORN = os.environ.get('LRMP_CHAINES', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pv', 'chaines.js'))   # node + acorn (npm i acorn), voir l'aide


def zones_js(s, debut=0, fin=None):
    """Positions [a, b) des chaînes d'un script JS, lues par un vrai analyseur (acorn) : jamais de code ni de commentaire."""
    fin = len(s) if fin is None else fin
    seg = s[debut:fin]
    # les {{clé}} des gabarits ne sont pas du JS : on les neutralise sans changer les longueurs
    seg2 = re.sub(r'\{\{\w+\}\}', lambda m: '0' * len(m.group(0)), seg)
    seg2 = re.sub(r'<!--(PARTAGE|CONTENU|COMMUN):[^>]*-->', lambda m: ' ' * len(m.group(0)), seg2)
    seg2 = re.sub(r'</?script\b[^>]*>', lambda m: ' ' * len(m.group(0)), seg2)   # contenus qui ouvrent ou ferment leur balise
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as t:
        t.write(seg2)
    r = json.loads(subprocess.run(['node', ACORN, t.name], capture_output=True, text=True).stdout)
    os.unlink(t.name)
    if 'err' in r:
        raise SystemExit(f'JS illisible ({r["err"]}) : rien de touché. Fichier en cause : voir la ligne au-dessus.')
    return [(debut + x, debut + y) for x, y in r['z']]


def zones_html(s):
    """Texte HTML (hors balises, <script>, <style>, commentaires) + chaînes des <script>."""
    z, i = [], 0
    for m in re.finditer(r'<script\b[^>]*>(.*?)</script>|<style\b[^>]*>.*?</style>|<!--.*?-->|<[^>]+>', s, re.S):
        if m.start() > i:
            z.append((i, m.start()))
        if m.group(1) is not None:
            z += zones_js(s, m.start(1), m.end(1))
        i = m.end()
    if i < len(s):
        z.append((i, len(s)))
    # un texte coupé seulement par des balises de mise en forme (<b>, <span>…) reste un seul morceau : « a ; <b>b</b> »
    fus = []
    for a, b in z:
        if fus and re.fullmatch(r'(?:\s|</?(?:b|i|em|strong|span|a|br|sup|sub|small|u|mark)\b[^>]*>)*', s[fus[-1][1]:a]):
            fus[-1] = (fus[-1][0], b)
        else:
            fus.append((a, b))
    return fus


def zones_py(s):
    z, lignes = [], s.splitlines(True)
    off = [0]
    for l in lignes:
        off.append(off[-1] + len(l))
    FM = getattr(tokenize, 'FSTRING_MIDDLE', -1)     # Python 3.12+ : le texte d'une f-chaîne est découpé en morceaux
    for t in tokenize.generate_tokens(io.StringIO(s).readline):
        if t.type == FM:
            z.append((off[t.start[0] - 1] + t.start[1], off[t.end[0] - 1] + t.end[1]))
            continue
        if t.type == tokenize.STRING:
            a = off[t.start[0] - 1] + t.start[1]; b = off[t.end[0] - 1] + t.end[1]
            if re.match(r'^[rRbBuUfF]*("""|\'\'\')', t.string) and a == off[t.start[0] - 1] + len(lignes[t.start[0] - 1]) - len(lignes[t.start[0] - 1].lstrip()):
                # docstring de tête de ligne : un commentaire, pas du texte du site
                pre = s[off[t.start[0] - 1]:a]
                if pre.strip() == '':
                    continue
            z.append((a, b))
    return z


def zones(chemin, s):
    if chemin.endswith('.py'):
        return zones_py(s)
    if chemin.endswith('.js'):
        return zones_js(s)
    if chemin.endswith('.html'):
        return zones_html(s)
    if chemin.endswith('.json'):
        return [(m.start(1), m.end(1)) for m in re.finditer(r'"((?:[^"\\]|\\.)*)"', s)]
    if chemin.endswith('.txt'):   # rappels : toutes les lignes sauf commentaires et « @ »
        z, i = [], 0
        for l in s.splitlines(True):
            if not l.startswith(('#', '@')):
                z.append((i, i + len(l)))
            i += len(l)
        return z
    return []


def traiter(chemin, ecrire, montrer):
    s = open(chemin, encoding='utf-8').read()
    zs = sorted(zones(chemin, s))
    out, i, tout = [], 0, []
    for a, b in zs:
        if a < i:
            continue
        out.append(s[i:a])
        t, vus = remplacer(s[a:b])
        out.append(t); tout += vus; i = b
    out.append(s[i:])
    n = ''.join(out)
    if chemin.endswith('.json') and n != s:
        json.loads(n)
    if ecrire and n != s:
        open(chemin, 'w', encoding='utf-8').write(n)
    for x in tout[:montrer]:
        print('   ', x[1].ljust(7), x[0].replace('\n', ' '))
    return len(tout)


if __name__ == '__main__':
    a = sys.argv[1:]
    ecrire = '--ecrire' in a
    montrer = 0
    if '--montrer' in a:
        montrer = int(a[a.index('--montrer') + 1]); del a[a.index('--montrer'):a.index('--montrer') + 2]
    total = 0
    for f in [x for x in a if not x.startswith('--')]:
        n = traiter(f, ecrire, montrer)
        if n:
            print(n, f)
        total += n
    print('total', total, '(écrit)' if ecrire else '(rien d\'écrit)')
