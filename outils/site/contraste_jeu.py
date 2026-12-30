# Contrôle des contrastes « en cours de jeu » (11/12/2026) : ce que contraste.py ne voit pas.
# Il parcourt chaque étape des tutoriels et chaque onglet d'outil, clique sur tout ce qui se clique
# (réponses, cartes, dés, boutons des mini-jeux, formulaires des outils) et mesure le texte après chaque clic,
# dans les deux thèmes. Les fonds à demi transparents sont composés, l'opacité des parents compte,
# le texte des dessins SVG est mesuré contre la forme peinte dessous.
# usage : serveur local sur 8766 (python3 -m http.server 8766), puis
#   python3 outils/site/contraste_jeu.py [appli …] [--seuil 3.2] [--clics 28]
# sortie : /tmp/contraste-jeu-<appli>.json et la liste des textes sous le seuil (les boutons désactivés à part).
import sys, json
from playwright.sync_api import sync_playwright

APPS = {"brass-birmingham": '[data-tab]', "speakeasy": '[data-tab]', "spirit-island": '[data-tab]', "nemesis": '[data-tab]', "puerto-rico": '[data-tab]',
        "imperium": '[data-tab]', "ark-nova": None, "twilight-struggle": None, "pax-pamir": '[data-tab]',
        "aeons-end": 'button[role=tab]', "mage-knight": 'a[data-mode]', "primal": None}
args = [a for a in sys.argv[1:] if not a.startswith("--")]
def opt(n, d):
    return float(sys.argv[sys.argv.index(n) + 1]) if n in sys.argv else d
SEUIL, CLICS = opt("--seuil", 3.2), int(opt("--clics", 28))

MESURE = r"""((SEUIL)=>{
function rgb(c){if(!c||c==='none'||c==='transparent')return [0,0,0,0];const m=c.match(/-?[\d.]+(e-?\d+)?%?/g);if(!m)return [0,0,0,0];
 let v=m.map(x=>x.endsWith('%')?parseFloat(x)/100:Number(x));if(/^color\(/.test(c))return [v[0]*255,v[1]*255,v[2]*255,v.length>3?v[3]:1];
 if(v.length<4)v[3]=1;return v}
function lum(r,g,b){const f=x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)};return .2126*f(r)+.7152*f(g)+.0722*f(b)}
function sur(haut,bas){const a=haut[3];return [0,1,2].map(i=>haut[i]*a+bas[i]*(1-a)).concat([1])}
function fondHtml(e,r){const L=[];while(e&&e.nodeType===1){const c=getComputedStyle(e);let v=rgb(c.backgroundColor);const bi=c.backgroundImage;
  const bt=parseFloat(c.borderTopWidth)||0;if(r&&bt>=14){const a=e.getBoundingClientRect();if(r.top>=a.top-1&&r.bottom<=a.top+bt+3){const b=rgb(c.borderTopColor);if(b[3]>0.9)return b}}   // nom écrit dans le bandeau d'une carte
  if(bi&&bi!=='none'&&v[3]<0.6){if(/url\(/.test(bi))return null;const m=bi.match(/rgba?\([^)]+\)|#[0-9a-f]{3,8}/i);if(m){const g=rgb(m[0]);if(g[3]>v[3])v=g}}
  if(v[3]>0){L.push(v);if(v[3]>=0.99)break}e=e.parentElement}
 let f=[255,255,255,1];for(let i=L.length-1;i>=0;i--)f=sur(L[i],f);return f}
function fondSvg(e){let r=e.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight){e.scrollIntoView({block:'center'});r=e.getBoundingClientRect()}const x=r.left+r.width/2,y=r.top+r.height/2;
 if(x<0||y<0||x>innerWidth||y>innerHeight)return undefined;
 const pile=document.elementsFromPoint(x,y);let vu=false;
 for(const p of pile){if(p===e||e.contains(p)||p.contains(e)&&p.tagName==='text'){vu=true;continue}
  if(!(p instanceof SVGElement)||p.tagName==='svg')break;if(p.tagName==='g'||p.tagName==='text'||p.tagName==='tspan')continue;
  const c=getComputedStyle(p);const v=rgb(c.fill);const a=v[3]*(parseFloat(c.fillOpacity)||1)*(parseFloat(c.opacity)||1);
  if(a>0.5){v[3]=1;return v}}
 // dessin sans clic possible (pointer-events:none) : on cherche la dernière forme pleine dessinée avant le texte et qui le contient
 let der;for(const p of e.closest('svg').querySelectorAll('rect,circle,ellipse,polygon,path')){
  if(!(p.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING))continue;const q=p.getBoundingClientRect();
  if(x<q.left||x>q.right||y<q.top||y>q.bottom)continue;const c=getComputedStyle(p);const v=rgb(c.fill);
  if(v[3]*(parseFloat(c.fillOpacity)||1)*(parseFloat(c.opacity)||1)>0.5){v[3]=1;der=v}}
 return der}
function opa(e){let o=1;while(e&&e.nodeType===1){o*=parseFloat(getComputedStyle(e).opacity);e=e.parentElement}return o}
function inactif(e){while(e&&e.nodeType===1){if(e.disabled||e.getAttribute('aria-disabled')==='true')return true;e=e.parentElement}return false}
const out=[],vus=new Set();
const W=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(W.nextNode()){const t=W.currentNode;if(!t.textContent.trim())continue;const e=t.parentElement;if(!e||vus.has(e))continue;vus.add(e);
 if(e.closest('script,style,noscript,.sitehead,.lrmp-pied,.apphead'))continue;
 const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;const c=getComputedStyle(e);if(c.visibility==='hidden')continue;
 let x=e,hid=false;while(x&&x.nodeType===1){if(x.hidden||getComputedStyle(x).display==='none'){hid=true;break}x=x.parentElement}if(hid)continue;
 const o=opa(e);if(o<0.05)continue;
 const svg=e instanceof SVGElement;let f,k;
 if(svg){k=rgb(c.fill);k[3]*=(parseFloat(c.fillOpacity)||1);const html=e.closest('svg').parentElement;const base=fondHtml(html);if(!base)continue;
   const s=fondSvg(e);f=s||base}
 else{k=rgb(c.color);f=fondHtml(e,r);if(!f)continue}
 k[3]*=o;const kk=sur(k,f);const L1=lum(kk[0],kk[1],kk[2]),L2=lum(f[0],f[1],f[2]);const cr=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);
 const px=parseFloat(c.fontSize),gras=parseInt(c.fontWeight)>=600;const grand=px>=24||(px>=18.66&&gras);
 const lim=grand?Math.min(3,SEUIL):SEUIL;
 if(cr<lim){const cl=x=>(x&&x.getAttribute&&x.getAttribute('class')||'').trim().split(/\s+/).filter(Boolean).join('.');
  const p1=e.parentElement,p2=p1&&p1.parentElement;
  out.push({cr:+cr.toFixed(2),txt:t.textContent.trim().slice(0,44),sel:e.tagName.toLowerCase()+(cl(e)?'.'+cl(e):''),
   par:(p2?p2.tagName.toLowerCase()+(p2.id?'#'+p2.id:'')+(cl(p2)?'.'+cl(p2):'')+' > ':'')+(p1?p1.tagName.toLowerCase()+(p1.id?'#'+p1.id:'')+(cl(p1)?'.'+cl(p1):''):''),
   col:'rgb('+kk.slice(0,3).map(Math.round).join(',')+')',bg:'rgb('+f.slice(0,3).map(Math.round).join(',')+')',px:px,svg:svg,off:inactif(e),op:+o.toFixed(2)})}}
return out})"""

# Ce qui se clique dans la zone de contenu : boutons, cases, cartes, zones d'un dessin (curseur « pointer »).
CIBLES = r"""(()=>{
const HORS='.sitehead,.apphead,.lrmp-pied,footer,aside,nav,#toc,.toc,#lrmp-rech,#lrmp-rech-aide,.lrmp-mp,.lrmp-soutien,[data-lrmp-soutien],.mention';
const NON=/plein .cran|full ?screen|imprimer|print|pdf|revoir «|review “|voir l..tape|effacer tout|tout effacer|supprimer la partie|ko-fi|ludum/i;
const L=[];document.querySelectorAll('main *, #app-tuto *, #app-comp *, .tab *, body > section *').forEach(e=>{
 if(e.closest(HORS))return;if(e.tagName==='A'&&e.getAttribute('href')&&!/^#?$/.test(e.getAttribute('href')))return;
 if(e.matches('[data-go],[data-ch],[data-id],[data-topic],input[type=text],input[type=search],input[type=file],textarea'))return;
 if(e.disabled)return;const r=e.getBoundingClientRect();if(r.width<6||r.height<6)return;
 const c=getComputedStyle(e);if(c.visibility==='hidden'||c.pointerEvents==='none')return;
 const clic=e.matches('button,input[type=checkbox],input[type=radio],summary,[role=button],[onclick]')||(c.cursor==='pointer'&&(!e.parentElement||getComputedStyle(e.parentElement).cursor!=='pointer'));
 if(!clic)return;if(e.offsetParent===null&&!(e instanceof SVGElement))return;
 const txt=(e.textContent||e.value||'').trim().slice(0,30);if(NON.test(txt))return;
 const sig=e.tagName+'|'+(e.getAttribute('class')||'')+'|'+txt+'|'+[...e.attributes].filter(a=>a.name.startsWith('data-')).map(a=>a.name+'='+a.value).join(',');
 e.setAttribute('data-cj',L.length);L.push(sig)});
return L})()"""

# Le bouton « étape suivante » de chaque moteur (Mage Knight a le sien ; ses boutons data-go lancent une partie).
SUIV = {"mage-knight": '#c-bot button[data-topic]'}
SUIV_DEFAUT = 'button[data-go].pri,button[data-go].primary,.endnav button[data-go],#ex-boite [data-x="suiv"],.nav button.pri,button.suiv'
JS_SUIV = r"""(a)=>{const [sel,clic]=a;const b=[...document.querySelectorAll(sel)].filter(e=>e.offsetParent!==null&&!e.disabled);
 const x=b[b.length-1];if(clic){if(x)x.click();return x?1:0}
 const h=[...document.querySelectorAll('main h1,main h2,#c-top h1,#c-top h2,.content h1,.tab h1')].find(e=>e.offsetParent!==null);
 const ex=[...document.querySelectorAll('#ex-boite h2,#ex-boite h3')].find(e=>e.offsetParent!==null);
 return [location.hash+'|'+(h?h.textContent.trim().slice(0,34):'')+'|'+(ex?ex.textContent.trim().slice(0,24):''), x?(x.dataset.go||x.dataset.topic||x.textContent.trim().slice(0,20)):null]}"""

def lancer(app, tabsel, b):
    res, fait = {}, []
    def mesurer(pg, mode, tab, etape):
        try:
            L = pg.evaluate(MESURE + f"({SEUIL})")
        except Exception:
            return
        for x in L:
            key = (mode, x["sel"], x["par"], x["col"], x["bg"])
            if key not in res or x["cr"] < res[key]["cr"]:
                res[key] = dict(x, app=app, mode=mode, tab=tab, etape=etape)
    def singe(pg, mode, tab, etape, maxi):
        vus = {}
        mesurer(pg, mode, tab, etape)
        for _ in range(maxi):
            try:
                L = pg.evaluate(CIBLES)
            except Exception:
                break
            choix = [(vus.get(s, 0), i) for i, s in enumerate(L) if vus.get(s, 0) < 3]
            if not choix:
                break
            choix.sort()
            n, i = choix[0]
            vus[L[i]] = n + 1
            try:
                pg.locator(f'[data-cj="{i}"]').first.click(timeout=600, force=True)
            except Exception:
                continue
            pg.wait_for_timeout(70)
            mesurer(pg, mode, tab, etape)
    for th in ("a", "b"):
        ctx = b.new_context(viewport={"width": 1280, "height": 900})
        pg = ctx.new_page()
        pg.route("**/*", lambda r: r.continue_() if "localhost" in r.request.url else r.abort())
        pg.on("dialog", lambda d: d.accept())
        pg.goto(f"http://localhost:8766/{app}/"); pg.wait_for_timeout(900)
        if th == "b":
            pg.click(".apphead #theme, .apphead #lrmp-theme"); pg.wait_for_timeout(300)
        mode = pg.evaluate("(document.querySelector('.th-l')||{}).textContent") or th
        tabs = pg.locator(".apphead .lrmp-onglets " + tabsel) if tabsel else None
        n = tabs.count() if tabs else 1
        for i in range(n):
            if tabs:
                try: tabs.nth(i).click(); pg.wait_for_timeout(500)
                except Exception: continue
            nom = (tabs.nth(i).inner_text().strip() if tabs else "guide") or f"onglet {i+1}"
            vues = []
            sel = SUIV.get(app, SUIV_DEFAUT)
            # applis à adresses (#étape) : on relève d'abord la suite des étapes, puis on ouvre chacune par son adresse,
            # pour qu'un clic du singe qui change d'étape ne fasse rien sauter
            suite_h = []
            if app not in SUIV:
                for _ in range(90):
                    et, nxt = pg.evaluate(JS_SUIV, [sel, 0]); h = et.split('|')[0]
                    if not h or h in suite_h or '#ex-boite' in sel and et.split('|')[2]: break
                    suite_h.append(h)
                    if not nxt or not pg.evaluate(JS_SUIV, [sel, 1]): break
                    pg.wait_for_timeout(90)
            if len(suite_h) > 3:
                for h in suite_h:
                    pg.evaluate("(h)=>{if(location.hash!==h)location.hash=h}", h); pg.wait_for_timeout(160)
                    et, nxt = pg.evaluate(JS_SUIV, [sel, 0])
                    vues.append(et); singe(pg, mode, nom, et, CLICS)
                fait.append((mode, nom, len(vues))); continue
            for _ in range(90):                         # une étape après l'autre, tant qu'il y a un « suivant »
                et, nxt = pg.evaluate(JS_SUIV, [sel, 0])
                if et + '>' + str(nxt) in vues: break
                vues.append(et + '>' + str(nxt))
                singe(pg, mode, nom, et, CLICS if nxt else CLICS * 4)
                if not nxt: break
                et2, nxt2 = pg.evaluate(JS_SUIV, [sel, 0])
                if et2 != et and et.split('|')[0]:      # un clic a changé d'étape : on y revient par l'adresse
                    try: pg.evaluate("(h)=>{location.hash='';location.hash=h}", et.split('|')[0]); pg.wait_for_timeout(200)
                    except Exception: pass
                if not pg.evaluate(JS_SUIV, [sel, 1]): break
                pg.wait_for_timeout(140)
            fait.append((mode, nom, len(vues)))
        ctx.close()
    L = sorted(res.values(), key=lambda x: (x["off"], x["mode"], x["cr"]))
    json.dump(L, open(f"/tmp/contraste-jeu-{app}.json", "w"), ensure_ascii=False, indent=1)
    for m, t, k in fait: print(f"# {app} · {m} · {t} : {k} étape(s)")
    for x in L:
        print(app, x["mode"], x["tab"][:12], x["etape"][:22], x["cr"], "INACTIF" if x["off"] else "", "SVG" if x["svg"] else "", x["par"][-46:], ">", x["sel"][:34], "|", x["txt"][:26], "|", x["col"], "sur", x["bg"])
    print(f"total {app} : {sum(1 for x in L if not x['off'])} (+ {sum(1 for x in L if x['off'])} sur des boutons désactivés)")

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    for app in (args or APPS):
        lancer(app, APPS[app], b)
    b.close()
