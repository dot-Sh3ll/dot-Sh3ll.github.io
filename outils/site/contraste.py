# Contrôle des contrastes des applis converties (11/12/2026) : chaque onglet, les deux thèmes, les écrans d « Expliquer le jeu ».
# usage : serveur local sur 8766 (python3 -m http.server 8766), puis python3 outils/site/contraste.py ; sortie : textes sous 3,2:1.
import sys, json
from playwright.sync_api import sync_playwright
APPS={"brass-birmingham":'[data-tab]', "speakeasy": '[data-tab]',"spirit-island":'[data-tab]',"nemesis":'[data-tab]',"puerto-rico":'[data-tab]',"imperium":'[data-tab]',
      "ark-nova":None,"twilight-struggle":None,"pax-pamir":None,"aeons-end":'button[role=tab]',"mage-knight":'a[data-mode]',"primal":None}
JS = r"""(()=>{
function rgb(c){const m=c.match(/[\d.]+/g);if(!m)return [0,0,0,0];const v=m.map(Number);if(/^color\(/.test(c)){return [v[0]*255,v[1]*255,v[2]*255,v.length>3?v[3]:1]}return v}
function lum(r,g,b){const f=x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)};return .2126*f(r)+.7152*f(g)+.0722*f(b)}
function fond(e){let acc=null;while(e&&e.nodeType===1){const c=getComputedStyle(e);if(c.backgroundImage&&c.backgroundImage!=='none'&&!/gradient\(transparent/.test(c.backgroundImage))return null;const v=rgb(c.backgroundColor);if((v[3]===undefined||v[3]>0.6)&&c.backgroundColor!=='rgba(0, 0, 0, 0)')return v;e=e.parentElement}return [255,255,255]}
const out=[],vus=new Set();
const W=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(W.nextNode()){const t=W.currentNode;if(!t.textContent.trim())continue;const e=t.parentElement;if(!e||vus.has(e))continue;vus.add(e);
 const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;const c=getComputedStyle(e);if(c.visibility==='hidden'||+c.opacity===0)continue;
 let x=e,hid=false;while(x){if(x.hidden||getComputedStyle(x).display==='none'){hid=true;break}x=x.parentElement}if(hid)continue;
 const f=fond(e);if(!f)continue;const k=rgb(c.color);const a=k[3]===undefined?1:k[3];
 const kk=[0,1,2].map(i=>k[i]*a+f[i]*(1-a));const L1=lum(...kk),L2=lum(...f);const cr=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);
 if(cr<3.2)out.push({cr:+cr.toFixed(2),txt:t.textContent.trim().slice(0,40),sel:e.tagName.toLowerCase()+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).join('.'):''),
   par:(e.parentElement&&e.parentElement.className&&typeof e.parentElement.className==='string')?e.parentElement.className.split(' ')[0]:'',col:c.color,bg:'rgb('+f.join(',')+')'})}
return out})()"""
res={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for app,tabsel in APPS.items():
        for th in ("a","b"):
            pg=b.new_page(viewport={"width":1280,"height":900})
            pg.goto(f"http://localhost:8766/{app}/"); pg.wait_for_timeout(900)
            if th=="b":
                pg.click(".apphead #theme, .apphead #lrmp-theme"); pg.wait_for_timeout(300)
            mode=pg.evaluate("(document.querySelector('.th-l')||{}).textContent")
            tabs=pg.locator(".apphead .lrmp-onglets "+tabsel) if tabsel else None
            n=tabs.count() if tabs else 1
            for i in range(n):
                if tabs: tabs.nth(i).click(); pg.wait_for_timeout(500)
                nom=tabs.nth(i).inner_text().strip() if tabs else "guide"
                # répondre aux questions visibles pour voir les états
                pg.evaluate("document.querySelectorAll('.opts button, .quizbox button').forEach((b,i)=>{if(i<3)try{b.click()}catch(e){}})"); pg.wait_for_timeout(200)
                for x in pg.evaluate(JS):
                    key=(app,mode,x["sel"],x["col"],x["bg"])
                    if key not in res: res[key]=dict(x,app=app,mode=mode,tab=nom)
                if "Expliquer" in nom or "Teach" in nom:
                    for _ in range(14):
                        s=pg.locator('#ex-boite [data-x="suiv"]')
                        if not s.count(): break
                        s.click(); pg.wait_for_timeout(120)
                        for x in pg.evaluate(JS):
                            key=(app,mode,x["sel"],x["col"],x["bg"])
                            if key not in res: res[key]=dict(x,app=app,mode=mode,tab=nom)
            pg.close()
    b.close()
L=sorted(res.values(),key=lambda x:(x["app"],x["mode"] or "",x["cr"]))
json.dump(L,open("/tmp/contraste.json","w"),ensure_ascii=False,indent=1)
for x in L: print(x["app"],x["mode"],x["tab"][:14],x["cr"],x["sel"][:50],"|",x["txt"][:30],"|",x["col"],"sur",x["bg"])
print("total",len(L))
