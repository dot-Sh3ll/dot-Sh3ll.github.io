#!/usr/bin/env python3
"""Put the site header (same as the home page) at the top of an app page, sticky.
usage: chrome.py <code> <file>     (code = fr, en, de… ; ex. chrome.py de aeons-end/de.html)
       chrome.py <dossier>         toutes les pages d'une appli (ex. chrome.py aeons-end)
Le bouton de langue montre toutes les langues dont la page existe dans le dossier (voir langs.py) ;
sur la page française, EN reste affiché grisé tant que en.html n'existe pas."""
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from langs import LABELS, ORDER, available, page_href

if len(sys.argv) == 2 and os.path.isdir(sys.argv[1]):
    folder = sys.argv[1]
    for c in available(folder):
        os.system(f'{sys.executable} "{os.path.abspath(__file__)}" {c} "{os.path.join(folder, "index.html" if c == "fr" else c + ".html")}"')
    sys.exit()
mode, path = sys.argv[1], sys.argv[2]
langs = available(os.path.dirname(path))
if mode not in langs:
    langs.append(mode)
s = open(path, encoding="utf-8").read()

# remove every previous version of the site chrome
s = re.sub(r'<a href="\.\./" class="site-home".*?</a>\n?', '', s, flags=re.S)
s = re.sub(r'<style>\n?\.site-home\{.*?</style>\n?<script>\n?\(function\(\)\{var a=document\.querySelector\("\.site-home"\).*?</script>\n?', '', s, flags=re.S)
s = re.sub(r'<a href="[^"]*" class="site-lang".*?</a>\n<style>\.site-lang.*?</style>\n<script>.*?</script>\n?', '', s, flags=re.S)
s = re.sub(r'<div class="sitebar".*?<!--/sitebar-->\n?', '', s, flags=re.S)
s = re.sub(r'\n?<header class="sitehead".*?<!--/sitehead-->\n?', '\n', s, flags=re.S)
s = re.sub(r'<style id="sitebar-css">.*?</style>\n?', '', s, flags=re.S)
s = re.sub(r'<style id="sitehead-css">.*?</style>\n?', '', s, flags=re.S)

L = LABELS.get(mode, LABELS["en"])
brand = "Less Rules, More Play"
home_aria = L["home"]
kofi = L["kofi"]


def item(c):
    if c == mode:
        return f'<span aria-current="true">{c.upper()}</span>'
    if c not in langs:
        # page française sans version anglaise : le bouton EN est affiché grisé
        return f'<span class="sh-off" title="{LABELS[c]["soon"]}" aria-disabled="true">{c.upper()}</span>'
    href = page_href(c) + f"?lang={c}"
    return (f'<a href="{href}" hreflang="{c}" lang="{c}" aria-label="{LABELS[c]["switch"]}" '
            f'onclick="try{{localStorage.setItem(\'site-lang\',\'{c}\')}}catch(e){{}}">{c.upper()}</a>')


shown = [c for c in ORDER if c in langs or c in ("fr", "en")]
lang_items = "".join(item(c) for c in shown)

TASSE = ('<svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34"><g transform="translate(-0.5 2)">'
         '<path d="M12.5 2.8c-1.5 1.4-1.5 2.9 0 4.3s1.5 2.9 0 4.3M17.5 1.8c-1.5 1.4-1.5 2.9 0 4.3s1.5 2.9 0 4.3" fill="none" stroke="#f3ead8" stroke-width="1.7" stroke-linecap="round" opacity=".7"/>'
         '<path d="M24.6 17.2h1.6a3.4 3.4 0 0 1 0 6.8h-2.4" fill="none" stroke="#FFBE04" stroke-width="2.6" stroke-linecap="round"/>'
         '<path d="M5.5 15.5h20v4.2c0 4.9-4 8.8-8.8 8.8h-2.4c-4.9 0-8.8-3.9-8.8-8.8z" fill="#FFBE04"/>'
         '<ellipse cx="15.5" cy="15.5" rx="10" ry="2.6" fill="#ffd65a"/><ellipse cx="15.5" cy="15.6" rx="8.2" ry="1.7" fill="#5b3318"/>'
         '<path d="M13.4 15.2c.7-.6 1.6.1 2.1.6.5-.5 1.4-1.2 2.1-.6.6.6-.5 1.4-2.1 1.9-1.6-.5-2.7-1.3-2.1-1.9z" fill="#e8c49a"/>'
         '<path d="M8.6 19.5v.8c0 2.8 1.6 5.1 3.9 6.1" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".45"/></g></svg>')
css = ""  # styles de la barre : commun/composants.css (lien posé par commun.py)
bar = f"""<header class="sitehead">
<div class="sh-in">
<a class="sh-brand" href="../" aria-label="{home_aria}"><img class="sh-logo" src="../img/logo/logo.svg" alt="" width="62" height="62"></a>
<div class="sh-act">
<div class="sh-lang" role="group" aria-label="Langue / Language">{lang_items}</div>
<span class="sh-sep" aria-hidden="true"></span>
<a class="sh-kofi" href="https://ko-fi.com/paulmoussard" target="_blank" rel="noopener">{TASSE}<span class="sh-kofi-t">{kofi}</span></a>
</div>
</div>
</header><!--/sitehead-->
"""
LIBELLE = r"""<script id="theme-libelle">/* bouton de thème des applis converties : le mode en cours écrit en toutes lettres (demande de Paul, 11/12/2026) */
(function(){var d=document.documentElement,fr=(d.lang||'fr').slice(0,2)==='fr',sonde;
function lum(c){var m=c.match(/\d+(\.\d+)?/g);if(!m)return 1;var v=m.slice(0,3).map(function(x){x=x/255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*v[0]+.7152*v[1]+.0722*v[2]}
function maj(){if(!document.body||!document.body.classList.contains('livre'))return;var b=document.querySelector('.apphead #theme,.apphead #lrmp-theme');
if(!sonde){sonde=document.createElement('i');sonde.style.cssText='position:absolute;width:0;height:0;overflow:hidden;background:var(--bg)';document.body.appendChild(sonde)}
var s=lum(getComputedStyle(sonde).backgroundColor)<.25;d.classList.toggle('lrmp-fond-sombre',s);if(!b)return;var t=s?(fr?'Sombre':'Dark'):(fr?'Clair':'Light'),l=b.querySelector('.th-l');
if(!l){l=document.createElement('span');l.className='th-l';b.appendChild(l)}if(l.textContent!==t)l.textContent=t;b.classList.add('a-libelle')}
try{new MutationObserver(maj).observe(d,{attributes:true,attributeFilter:['data-theme','class']});matchMedia('(prefers-color-scheme: dark)').addEventListener('change',maj)}catch(e){}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#theme,#lrmp-theme'))setTimeout(maj,0)},true);
document.addEventListener('DOMContentLoaded',maj);addEventListener('load',maj)})();</script>
"""
bar += LIBELLE

# app-specific offsets so the app's own sticky bars sit below the site header
extra = ""
if "imperium" in path:
    extra = """<style id="sitehead-css-imp">
html{scroll-padding-top:calc(var(--sitehead-h) + 84px)!important}
header.top{top:var(--sitehead-h)!important}
@media (min-width:861px){nav{top:var(--sitehead-h)!important;height:calc(100vh - var(--sitehead-h))!important}}
.fpanel{top:calc(62px + var(--sitehead-h))!important}
.app{max-width:var(--site-w);margin:0 auto;padding-left:var(--site-pad)!important;padding-right:var(--site-pad)!important}
main{padding-left:clamp(16px,3vw,32px)!important;padding-right:0!important}
#hd,.wrap,#tab-solo.dig .wrap,.mp{max-width:var(--site-w)!important;padding-left:var(--site-pad)!important;padding-right:var(--site-pad)!important}
#tab-solo.dig #dg-market{max-width:var(--site-w)!important;width:calc(100% - 2*var(--site-pad))!important}
.aide{max-width:var(--site-w)!important;margin-left:auto!important;margin-right:auto!important;padding-left:var(--site-pad)!important;padding-right:var(--site-pad)!important}
@media (max-width:860px){main{padding-left:0!important}}
header.top{padding-left:max(var(--site-pad),calc((100% - var(--site-w))/2 + var(--site-pad)))!important;padding-right:max(var(--site-pad),calc((100% - var(--site-w))/2 + var(--site-pad)))!important}
</style>
"""
elif "mage-knight" in path:
    extra = """<style id="sitehead-css-mk">
.app-tuto #side-nav{top:calc(8px + var(--sitehead-h))!important;max-height:calc(92vh - var(--sitehead-h))!important}
.app-tuto .wrap,.app-comp .wrap{max-width:var(--site-w)!important;padding-left:var(--site-pad)!important;padding-right:var(--site-pad)!important}
.topbar{max-width:none!important;margin:0 0 6px!important;padding:10px calc(max(0px,(100% - var(--site-w))/2) + var(--site-pad))!important;border-bottom:1px solid var(--line);background:color-mix(in srgb,var(--bg) 92%,transparent)}
.topbar>.brand{font-size:21px;line-height:1.1}
@media (max-width:480px){.topbar{justify-content:space-between!important;text-align:left!important}.topbar>.brand{font-size:18px}}
</style>
"""
elif "aeons-end" in path:
    extra = """<style id="sitehead-css-ae">
body:not(.livre) main{max-width:var(--site-w)!important;padding-left:var(--site-pad)!important;padding-right:var(--site-pad)!important}
</style>
"""
s = re.sub(r'<style id="sitehead-css-(imp|mk|ae)">.*?</style>\n?', '', s, flags=re.S)
s = s.replace("</head>", css + extra + "</head>", 1)
s = re.sub(r'\n?<script id="theme-libelle">.*?</script>', '', s, flags=re.S)
s = re.sub(r"(<body[^>]*>)\n?", lambda m: m.group(1) + "\n" + bar, s, count=1)

# Direction « L'étagère » (11/12/2026) : les applis converties reçoivent la classe « livre » sur <body> (styles : section
# « livre » de commun/composants.css) et, dans leur couverture (.apphead), le retour à l'étagère et leur genre.
LIVRE = {"brass-birmingham": "tuto", "spirit-island": "tuto", "nemesis": "tuto", "puerto-rico": "tuto",
         "ark-nova": "guide", "twilight-struggle": "guide", "pax-pamir": "guide", "aeons-end": "outil", "imperium": "tuto", "mage-knight": "tuto"}
GENRES = {"fr": {"tuto": "Tutoriel", "guide": "Guide de stratégie", "outil": "Outils", "retour": "Retour à l'étagère"},
          "en": {"tuto": "Tutorial", "guide": "Strategy guide", "outil": "Tools", "retour": "Back to the shelf"}}
dossier = os.path.basename(os.path.dirname(os.path.abspath(path)))
s = re.sub(r'<a class="lrmp-retour".*?</a><span class="lrmp-genre">.*?</span>\n?', '', s, flags=re.S)
if dossier in LIVRE:
    G = GENRES.get(mode, GENRES["en"])
    if not re.search(r'<body[^>]*class="[^"]*livre', s):
        s = re.sub(r"<body(\s[^>]*)?>", lambda m: '<body class="livre"' + (m.group(1) or "") + ">", s, count=1)
    meta = ('<a class="lrmp-retour" href="%s"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
            'stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>%s</a><span class="lrmp-genre">%s</span>\n'
            % ("../", G["retour"], G[LIVRE[dossier]]))
    s = re.sub(r'(<header class="apphead"><div class="in">\n?)', lambda m: m.group(1) + meta, s, count=1)
open(path, "w", encoding="utf-8").write(s)
print("ok", mode, path)
import commun, polices
commun.poser(path)   # feuilles communes : commun/tokens.css, commun/composants.css
polices.poser(path)  # polices hébergées sur le site (commun/polices.css)
