# Maquette « Les applis dans la nouvelle DA » : tutoriel, guide de stratégie et outils, d'après l'accueil « L'étagère ».
# Principe : on a sorti le livre de l'étagère. La couverture du jeu coiffe la page, les onglets sont des intercalaires,
# on lit sur le papier, on joue sur le tapis vert, on retient sur un post-it jaune.
import os, sys, json, re
import css_inline
sys.path.insert(0, "/home/claude/lrmp-design")
from commun import insecables, ico, LOUPE, TASSE

ICI = os.path.dirname(os.path.abspath(__file__))
RACINE = ICI + "/root/project"
LOGO = "/_blob/446b10ff250072d7312e080542c196b8"
POLICES = ("family=Barlow:wght@400;500;600;700&family=Barlow+Condensed:wght@700&family=Caveat:wght@600;700"
           "&family=Playfair+Display:wght@700&family=Bitter:wght@700&family=Marcellus&family=Rajdhani:wght@700&family=Fraunces:opsz,wght@9..144,600")
TITRE = "Less Rules, More Play · les applis dans la nouvelle direction"

# cf / ct : fond et texte de la couverture (ceux du livre sur l'étagère) ; acc : accent sur papier ; accn : accent sur fond sombre
JEUX = {
    "bb": dict(nom="Brass Birmingham", cf="#23160b", ct="#eba864", acc="#9a4b10", accn="#eba864", police="'Playfair Display',Georgia,serif", gr=700),
    "an": dict(nom="Ark Nova", cf="#1c6e3c", ct="#f6e7b6", acc="#1f7a43", accn="#8fdcab", police="'Bitter',Georgia,serif", gr=700),
    "mk": dict(nom="Mage Knight", cf="#12233f", ct="#a9d0f7", acc="#1f5fa8", accn="#a9d0f7", police="'Marcellus',Georgia,serif", gr=400),
    "pr": dict(nom="Puerto Rico 1897", cf="#e2cc9f", ct="#3a2810", acc="#7a5a2e", accn="#e2cc9f", police="'Fraunces',Georgia,serif", gr=600),
    "nr": dict(nom="Nemesis: Retaliation", cf="#0f1510", ct="#a4dc45", acc="#4c7a12", accn="#a4dc45", police="'Rajdhani','Arial Narrow',sans-serif", gr=700),
}

CSS = r"""
*{box-sizing:border-box}
body{margin:0}
.pg{--mur:#173831;--mur-fonce:#0d2420;--papier:#f2efe6;--blanc:#fffdf6;--noir:#14211e;--encre2:#46544f;--filet:#d6cfbd;
  --bois:#dcbd92;--chant:#b98f5c;--bois-ink:#24170a;--gold:#ffbe04;--doux:#c9d4cd;--ok:#1b6b3f;--piste:#dbd4c1;
  --pagebg:var(--papier);--pagefg:var(--noir);--tr1:#e6dfcc;--tr2:#c9bfa6;
  --body:"Barlow","Segoe UI",Arial,sans-serif;--cond:"Barlow Condensed","Arial Narrow",sans-serif;--main:"Caveat","Segoe Print",cursive;
  font-family:var(--body);font-size:17px;line-height:1.5;color:var(--papier);background:var(--mur);-webkit-font-smoothing:antialiased;overflow:hidden}
:where(.pg) :where(p,h1,h2,h3,ol,ul,figure){margin:0;padding:0}
:where(.pg) :where(ol,ul){list-style:none}
:where(.pg) a{color:inherit;text-decoration:none}
:where(.pg) button{font:inherit;color:inherit;margin:0;padding:0;border:0;background:none;cursor:pointer;text-align:left}
.pg.nuit,.pg.outil{--pagebg:var(--mur-fonce);--pagefg:var(--papier);--encre2:#b7c5be;--filet:rgba(242,239,230,.17);--piste:rgba(242,239,230,.18);--tr1:#0a1c19;--tr2:#06110f;--ok:#8fdcab}

/* barre du site : celle de l'accueil */
.top{max-width:1140px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px 0 12px}
.top img{display:block;width:62px;height:62px;border-radius:6px}
.top nav{display:flex;align-items:center;gap:22px;font-weight:600;font-size:16px}
.lg{display:flex;gap:4px}
.lg a{display:inline-flex;align-items:center;min-height:44px;padding:0 10px}
.lg a.on{color:var(--gold);text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:7px}
.kf{display:inline-flex;align-items:center;gap:8px;min-height:44px}

/* le livre : couverture du jeu, intercalaires, page */
.livre{max-width:1140px;margin:6px auto 0}
.couv{background:var(--cf);color:var(--ct);border-radius:5px 5px 0 0;padding:14px 40px 0}
.couv-a{display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:44px}
.retour{display:inline-flex;align-items:center;gap:7px;min-height:44px;font-weight:600;font-size:15.5px}
.rond{flex:none;width:40px;height:40px;border-radius:50%;border:1.5px solid color-mix(in srgb,var(--ct) 50%,transparent);display:grid;place-items:center;font-size:18px;line-height:1}
.couv-b{display:flex;align-items:flex-end;justify-content:space-between;gap:28px;margin-top:2px}
.couv-n{padding-bottom:22px}
.genre{display:inline-block;padding-bottom:3px;border-bottom:2px solid currentColor;font-family:var(--cond);font-weight:700;font-size:18px;line-height:1.1}
.nomjeu{margin-top:8px;font-family:var(--titre);font-weight:var(--gr);font-size:44px;line-height:1.04}
.inter{display:flex;align-items:flex-end;gap:5px}
.inter a{display:flex;align-items:center;min-height:48px;padding:0 20px;border-radius:7px 7px 0 0;font-family:var(--cond);font-weight:700;font-size:20px;white-space:nowrap;background:color-mix(in srgb,var(--ct) 17%,transparent)}
.inter a.on{min-height:56px;background:var(--pagebg);color:var(--pagefg)}
.page{background:var(--pagebg);color:var(--pagefg);padding:38px 40px 46px;display:grid;grid-template-columns:262px minmax(0,1fr);gap:54px;box-shadow:5px 5px 0 -1px var(--tr1),9px 9px 0 -2px var(--tr2)}
.page.seule{display:block}

/* sommaire */
.som-t{font-family:var(--cond);font-weight:700;font-size:25px;line-height:1.1}
.som-s{margin-top:4px;font-size:14px;line-height:1.4;color:var(--encre2)}
.prog{height:8px;margin-top:18px;background:var(--piste);border-radius:4px;overflow:hidden}
.prog span{display:block;height:100%;background:var(--acc)}
.prog-l{margin-top:7px;font-size:14.5px;font-weight:600}
.elan{margin-top:8px;font-family:var(--main);font-weight:700;font-size:27px;line-height:1;color:var(--acc);transform:rotate(-2.5deg);transform-origin:left center}
.rech{display:flex;align-items:center;gap:9px;margin-top:22px;height:48px;padding:0 12px;background:#fff;border:2px solid var(--noir);border-radius:4px;color:#46544f;font-size:16px}
.rech input{flex:1;min-width:0;border:0;outline:0;background:transparent;font:inherit;color:inherit}
.rech input::placeholder{color:inherit;opacity:1}
.deja{width:100%;display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:18px;padding:11px 0;border-top:1px solid var(--filet);border-bottom:1px solid var(--filet);font-family:var(--cond);font-weight:700;font-size:18px;line-height:1.15}
.chs{margin-top:8px}
.ch-t{display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:9px 0;font-family:var(--cond);font-weight:700;font-size:19px;line-height:1.15}
.ch-t b{flex:none;font-family:var(--body);font-size:13px;font-weight:600;color:var(--encre2)}
.ch.ok .ch-t b{color:var(--ok);font-size:17px}
.ets{margin:0 0 10px;counter-reset:e}
.ets li{counter-increment:e;display:flex;gap:10px;padding:7px 8px 7px 6px;font-size:15.5px;line-height:1.3}
.ets li::before{content:counter(e);flex:none;width:14px;padding-top:2px;font-size:12px;color:var(--encre2)}
.ets li.fait::after{content:"✓";margin-left:auto;padding-left:6px;color:var(--ok);font-weight:700}
.ets li.ici{margin:3px -8px;padding:9px 12px 9px 14px;background:var(--gold);color:#000;font-weight:700;transform:rotate(-.8deg);box-shadow:0 3px 5px -2px rgba(0,0,0,.35)}
.ets li.ici::before{color:#000}
.achat{margin-top:22px;padding-top:14px;border-top:1px solid var(--filet);font-size:14px;line-height:1.45;color:var(--encre2)}
.achat a{text-decoration:underline;color:var(--pagefg)}

/* étape */
.fil{display:flex;justify-content:space-between;align-items:center;gap:16px;font-family:var(--cond);font-weight:700;font-size:19px;line-height:1.2;color:var(--acc)}
.fil span:last-child{display:inline-flex;align-items:center;gap:10px;white-space:nowrap}
.pips{display:inline-flex;gap:4px}
.pips i{width:16px;height:6px;border-radius:2px;background:var(--piste)}
.pips i.f{background:var(--acc)}
.etape h1{margin-top:10px;font-family:var(--titre);font-weight:var(--gr);font-size:46px;line-height:1.06}
.ou{margin-top:12px;font-size:15.5px;color:var(--encre2)}
.ou b{margin-right:8px;font-family:var(--cond);font-size:17px;color:var(--pagefg)}
.acc{margin-top:18px;max-width:62ch;font-size:21px;line-height:1.45}
.etape h2{margin-top:44px;font-family:var(--titre);font-weight:var(--gr);font-size:28px;line-height:1.12}
.etape p.t{margin-top:16px;max-width:68ch;font-size:18px;line-height:1.6}
.regles{margin-top:8px;counter-reset:r}
.regles li{counter-increment:r;display:grid;grid-template-columns:46px 1fr;gap:4px;padding:17px 0;border-bottom:1px solid var(--filet);font-size:18px;line-height:1.5}
.regles li::before{content:counter(r);font-family:var(--titre);font-weight:var(--gr);font-size:32px;line-height:.95;color:var(--acc)}
.ref{width:100%;display:flex;justify-content:space-between;align-items:center;margin-top:30px;padding:12px 0;border-top:1px solid var(--filet);border-bottom:1px solid var(--filet);font-family:var(--cond);font-weight:700;font-size:19px}

/* le post-it : ce qu'il faut retenir */
.postit{position:relative;max-width:600px;margin:40px 0 0 8px;padding:26px 26px 22px;background:var(--gold);color:#14211e;transform:rotate(-.8deg);box-shadow:0 14px 22px -14px rgba(0,0,0,.6)}
.postit::before,.feuille::before{content:"";position:absolute;top:-12px;left:50%;width:98px;height:26px;margin-left:-49px;background:rgba(23,56,49,.9);transform:rotate(-3deg);box-shadow:0 1px 2px rgba(0,0,0,.25)}
.pg.nuit .postit::before,.pg.nuit .feuille::before{background:rgba(52,110,98,.95)}
.postit .pt{display:flex;align-items:center;gap:8px;font-family:var(--cond);font-weight:700;font-size:22px;line-height:1.1}
.postit p+p{margin-top:7px;font-size:18px;line-height:1.45;font-weight:500}

/* le tapis : là où l'on joue (quiz, exercices) */
.tapis{margin-top:34px;padding:24px 26px 26px;background:var(--mur);color:var(--papier);border-radius:6px;box-shadow:inset 0 0 0 1px rgba(242,239,230,.13)}
.tp-t{font-family:var(--cond);font-weight:700;font-size:25px;line-height:1.1}
.tp-s{margin-top:4px;font-size:15px;color:var(--doux)}
.tp-n{margin-top:18px;font-family:var(--cond);font-weight:700;font-size:17px;color:var(--gold)}
.tp-q{margin-top:14px;font-size:19px;font-weight:600;line-height:1.4}
.tp-n+.tp-q{margin-top:4px}
.tp-o{display:grid;gap:8px;margin-top:14px}
.tp-o button{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:10px 16px;background:var(--papier);color:var(--noir);border-radius:4px;font-size:17px;font-weight:500;line-height:1.35}
.tp-o button.bon{background:#c6efd6;box-shadow:inset 0 0 0 3px #1b6b3f;font-weight:700}
.tp-o button.pale{background:#b7c3bc}
.tp-x{margin-top:12px;padding:12px 16px;background:rgba(155,227,189,.13);border-left:4px solid #9be3bd;font-size:16.5px;line-height:1.45}
.figc{margin-top:16px;padding:18px 18px 12px;background:var(--blanc);color:var(--noir);border-radius:4px;
  --line:#bdb5a2;--ink:#14211e;--muted:#5b6762;--sunk:#f2efe6;--surface:#e7e0cd;--accent:#e0893a;--accent-ink:#23160b;--adv:#77827d;--ch:#1b1b1b;--canal:#2f7fc1;--terra:#7a4fc0;--terra-soft:#e9e0fb}
.figc svg{display:block;width:100%;max-width:540px;margin:0 auto;font-family:var(--body)}
.cle{margin-top:10px;padding-top:9px;border-top:1px dashed #bdb5a2;font-size:13.5px;font-style:italic;line-height:1.45;color:#46544f}
.p-ban{stroke:var(--line);stroke-width:1}.p-nom{font-size:11.5px;font-weight:700;letter-spacing:.06em;fill:var(--ink)}
.p-cad{fill:none;stroke:var(--muted);stroke-width:1;opacity:.55}.p-case{fill:var(--sunk);stroke:var(--line);stroke-width:1}
.p-ic{font-size:11px;fill:var(--muted)}.p-can{stroke:var(--canal);stroke-width:3;stroke-dasharray:6 4;fill:none}
.p-lia{stroke-width:9;stroke-linecap:round;fill:none}.p-tt{font-size:11px;font-weight:700}.p-cube{stroke:rgba(0,0,0,.6);stroke-width:.8}

/* boutons */
.nav{display:flex;justify-content:space-between;gap:16px;margin-top:44px}
.bt{display:flex;flex-direction:column;justify-content:center;min-height:62px;padding:8px 24px;border-radius:4px}
.bt small{font-family:var(--cond);font-weight:700;font-size:15.5px;line-height:1.2}
.bt b{font-size:17px;line-height:1.25}
.bt.sec{border:2px solid var(--pagefg)}
.bt.pri{background:var(--gold);color:#000;text-align:right}

/* guide : deux écoles, deux feuilles scotchées */
.ecoles{display:grid;grid-template-columns:1fr 1fr;gap:30px;margin-top:36px}
.feuille{position:relative;padding:32px 24px 24px;background:var(--blanc);color:#14211e;box-shadow:0 14px 24px -16px rgba(0,0,0,.6),0 0 0 1px #e4ddca}
.feuille:first-child{transform:rotate(-.7deg)}
.feuille+.feuille{transform:rotate(.6deg)}
.feuille .man{font-family:var(--main);font-weight:700;font-size:26px;line-height:1;color:var(--accp)}
.feuille h3{margin-top:5px;font-family:var(--cond);font-weight:700;font-size:24px;line-height:1.12}
.feuille p+p,.feuille h3+p{margin-top:9px;font-size:17px;line-height:1.5}
.commun{margin-top:34px;max-width:66ch;font-size:19px;line-height:1.55}
.commun b{background:linear-gradient(transparent 56%,rgba(255,190,4,.8) 56%)}
.mention{margin-top:46px;padding-top:16px;border-top:1px solid var(--filet);font-size:13.5px;line-height:1.5;color:var(--encre2)}
.mention u{text-underline-offset:3px}

/* outils : tout se passe sur le tapis, les sous-onglets sont des étiquettes sur une planche */
.o-h{display:flex;justify-content:space-between;align-items:baseline;gap:20px;flex-wrap:wrap}
.o-h h1{font-family:var(--titre);font-weight:var(--gr);font-size:42px;line-height:1.05}
.o-h p{font-family:var(--main);font-weight:700;font-size:27px;line-height:1;color:var(--gold);transform:rotate(-1.5deg)}
.planche{display:flex;align-items:center;gap:6px;margin-top:24px;min-height:60px;padding:8px 14px;background:var(--chant);border-top:10px solid var(--bois);box-shadow:0 7px 0 rgba(0,0,0,.3);color:var(--bois-ink)}
.planche a{display:flex;align-items:center;min-height:40px;padding:0 18px;font-family:var(--cond);font-weight:700;font-size:21px;line-height:1}
.planche a.on{background:var(--papier);color:var(--noir);box-shadow:0 2px 0 rgba(0,0,0,.25)}
.o-sec{margin-top:44px}
.o-sec h2{font-family:var(--titre);font-weight:var(--gr);font-size:29px;line-height:1.1}
.o-p{margin-top:10px;max-width:74ch;font-size:17px;color:var(--doux)}
.seg{display:inline-flex;gap:8px;margin-top:16px}
.seg button,.tu{display:flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 20px;border:1.5px solid rgba(242,239,230,.38);border-radius:4px;font-weight:600}
.seg button.on,.tu.on{background:var(--papier);color:var(--noir);border-color:var(--papier);font-weight:700}
.o-lab{margin-top:30px;font-family:var(--cond);font-weight:700;font-size:21px;line-height:1.15}
.o-aide{margin-top:2px;font-size:15px;color:var(--doux)}
.grille{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px}
.tu{min-height:56px;padding:0 10px}
.gem{display:block;flex:none;width:17px;height:22px}
.pas{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:66px;padding:6px 10px 6px 16px;border:1.5px solid rgba(242,239,230,.38);border-radius:4px}
.pas b{display:flex;align-items:center;gap:12px;font-family:var(--titre);font-weight:var(--gr);font-size:32px;line-height:1}
.pm{display:flex;gap:6px}
.pm button,.pm1{display:grid;place-items:center;width:44px;height:44px;border-radius:4px;background:rgba(242,239,230,.13);font-style:normal;font-size:24px;font-weight:600;line-height:1}
.manches{display:flex;align-items:center;gap:14px;margin-top:12px}
.manches b{min-width:38px;text-align:center;font-family:var(--titre);font-weight:var(--gr);font-size:32px;line-height:1}
.go{display:inline-flex;align-items:center;min-height:58px;margin-top:34px;padding:0 32px;background:var(--gold);color:#000;border-radius:4px;font-weight:700;font-size:18px}
.o-row{display:flex;justify-content:space-between;align-items:center;gap:16px}
.bt-s{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border:1.5px solid rgba(242,239,230,.5);border-radius:4px;font-weight:600;font-size:16px}
.o-ref{width:100%;display:flex;justify-content:space-between;align-items:center;margin-top:36px;padding:14px 0;border-top:1px solid var(--filet);border-bottom:1px solid var(--filet);font-family:var(--cond);font-weight:700;font-size:21px}

/* pied : celui de l'accueil */
.pied{margin-top:70px;background:var(--mur-fonce);border-top:8px solid var(--chant)}
.pied div{max-width:1140px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 26px;padding:16px 0 8px;font-size:15.5px;font-weight:600}
.pied a{display:inline-flex;align-items:center;gap:8px;min-height:44px}
.pied a.or{color:var(--gold)}
.pied p{max-width:1140px;margin:0 auto;padding:0 0 26px;font-size:14px;color:var(--doux)}

/* thème sombre : la page passe sur le tapis, les feuilles et les post-it restent clairs */
.pg.nuit .rech{background:rgba(242,239,230,.08);border-color:rgba(242,239,230,.45);color:var(--doux)}
.pg.nuit .tapis{background:var(--mur)}
.pg.nuit .acc{color:var(--papier)}

/* téléphone */
.pg.tel{font-size:16.5px}
.tel .top{padding:9px 16px 8px}
.tel .top img{width:50px;height:50px}
.tel .top nav{gap:8px}
.tel .kf span{display:none}
.tel .livre{margin-top:2px}
.tel .couv{padding:8px 16px 0;border-radius:0}
.tel .couv-b{display:block;margin-top:0}
.tel .couv-n{padding-bottom:14px}
.tel .nomjeu{font-size:31px}
.tel .inter{margin:0 -16px;padding:0 16px;overflow:hidden}
.tel .inter a{min-height:44px;padding:0 13px;font-size:18px}
.tel .inter a.on{min-height:50px}
.tel .page{display:block;padding:22px 16px 34px;box-shadow:none}
.tel .som{padding-bottom:22px;margin-bottom:24px;border-bottom:1px solid var(--filet)}
.som-b{display:flex;align-items:center;justify-content:center;min-height:48px;margin-top:12px;border:2px solid var(--noir);border-radius:4px;font-weight:700}
.tel .rech{margin-top:16px}
.tel .fil{display:block;font-size:17.5px}
.tel .fil span:last-child{margin-top:4px}
.tel .etape h1{font-size:33px}
.tel .acc{font-size:18.5px}
.tel .etape h2{margin-top:34px;font-size:24px}
.tel .regles li{grid-template-columns:36px 1fr;font-size:17px;padding:14px 0}
.tel .regles li::before{font-size:27px}
.tel .postit{margin:34px 2px 0;padding:24px 18px 18px}
.tel .tapis{margin:30px -6px 0;padding:20px 16px 20px}
.tel .tp-q{font-size:18px}
.tel .figc{padding:12px 10px 10px}
.tel .nav{flex-direction:column-reverse;gap:10px}
.tel .bt.pri{text-align:left}
.tel .pied div,.tel .pied p{padding-left:16px;padding-right:16px}

/* planche « Les pièces » */
.pc{max-width:1140px;margin:0 auto;padding:54px 0 60px}
.pc-t{font-family:var(--cond);font-weight:700;font-size:50px;line-height:1}
.pc-s{margin-top:10px;max-width:70ch;font-size:19px;color:var(--doux)}
.pc h2{margin-top:54px;font-family:var(--cond);font-weight:700;font-size:28px;line-height:1.1}
.pc h2 small{margin-left:12px;font-family:var(--body);font-weight:500;font-size:16px;color:var(--doux)}
.trio{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:20px}
.trio>div>p.l{margin-top:12px;font-size:16px;color:var(--doux)}
.trio>div>p.l b{display:block;font-family:var(--cond);font-size:22px;color:var(--papier)}
.ech{height:210px;padding:22px;overflow:hidden}
.ech.pap{background:var(--papier);color:var(--noir)}
.ech.pap .tapis{margin:0;height:100%;padding:16px 18px}
.ech.vide{padding:26px 22px 0}
.couvs{display:grid;gap:14px;margin-top:20px}
.couvs .couv{padding:16px 28px 0}
.couvs .nomjeu{font-size:34px}
.couvs .inter a{min-height:42px;padding:0 16px;font-size:18px}
.couvs .inter a.on{min-height:48px}
.couvs .couv-n{padding-bottom:16px}
.nuancier{display:grid;grid-template-columns:repeat(6,1fr);gap:14px;margin-top:20px}
.nuancier div{font-size:14px;color:var(--doux)}
.nuancier i{display:block;height:74px;margin-bottom:8px;border-radius:3px;box-shadow:inset 0 0 0 1px rgba(242,239,230,.2)}
.nuancier b{display:block;font-size:16px;color:var(--papier)}
.ecr{display:grid;grid-template-columns:repeat(4,1fr);gap:26px;margin-top:20px}
.ecr p.g{font-size:40px;line-height:1.05}
.ecr p.l{margin-top:8px;font-size:15px;color:var(--doux)}
"""

CHEVRON = '<path d="M15 5l-7 7 7 7"/>'
BAS = '<path d="M6 9l6 6 6-6"/>'
COCHE = '<path d="M5 12.5l4.5 4.5L19 7.5"/>'


# Étroit (fenêtre de téléphone) : les planches d'ordinateur s'empilent au lieu de se serrer.
ETROIT = ("@media (max-width:760px){.page{display:block!important;padding:22px 16px 34px!important}.som{margin-bottom:28px}"
          ".couv{padding:8px 16px 0!important}.couv-b{display:block!important}.inter{overflow-x:auto}.top{padding:9px 16px 8px!important}"
          ".ecoles,.grille,.trio,.nuancier,.ecr{grid-template-columns:minmax(0,1fr)!important}.etape h1,.o-h h1{font-size:33px!important}"
          ".pied div,.pied p,.pc{padding-left:16px!important;padding-right:16px!important}}")


def partage(css):
    """Les règles qui restent dans <helmet> (base, pseudo-éléments, dessin SVG) et celles qui passent en style en ligne,
    pour que le panneau de propriétés du canevas les lise et les modifie."""
    garde, ligne = [], []
    for m in re.finditer(r"([^{}]+)\{([^{}]*)\}", re.sub(r"/\*.*?\*/", "", css, flags=re.S)):
        sel = m.group(1).strip()
        regle = "%s{%s}" % (sel, m.group(2).strip())
        (garde if "::" in sel or ":where" in sel or sel.startswith((".p-", "*", "body")) or ".figc svg" in sel else ligne).append(regle)
    return "\n".join(garde), "\n".join(ligne)


def ecrire(nom, titre, corps, w, h):
    corps = insecables(corps)
    garde, ligne = partage(CSS)
    corps = css_inline.inline_fragment(corps, ligne)
    html = ('<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n<title>%s</title>\n'
            '<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n'
            '<link href="https://fonts.googleapis.com/css2?%s&display=swap" rel="stylesheet">\n<style>\n%s\n</style>\n</helmet>\n%s\n</x-dc>\n'
            '<script type="text/x-dc" data-dc-script data-props=\'{"$preview":{"width":%d,"height":%d}}\'>\n'
            'class Component extends DCLogic {\nrenderVals() {\nreturn {};\n}\n}\n</script>\n</body>\n</html>\n'
            % (titre, POLICES, garde + "\n" + ETROIT, corps.strip(), w, h))
    assert "{{" not in html, "accolades doubles dans " + nom
    os.makedirs(RACINE, exist_ok=True)
    open(os.path.join(RACINE, nom), "w", encoding="utf-8").write(html)


def racine(jeu, corps, cls=""):
    j = JEUX[jeu]
    sombre = "nuit" in cls or "outil" in cls
    style = "--cf:%s;--ct:%s;--acc:%s;--accp:%s;--titre:%s;--gr:%d" % (j["cf"], j["ct"], j["accn"] if sombre else j["acc"], j["acc"], j["police"], j["gr"])
    return '<div class="pg %s" style="%s">%s</div>' % (cls, style, corps)


def haut():
    return ('<header class="top"><a href="#" aria-label="Less Rules, More Play, accueil"><img src="%s" alt=""></a>'
            '<nav aria-label="Langue et soutien"><div class="lg"><a href="#" class="on">FR</a><a href="#">EN</a></div>'
            '<a href="#" class="kf">%s<span>Offrir un café</span></a></nav></header>') % (LOGO, ico(TASSE, 24, 2))


def couv(jeu, genre, onglets=(), actif=0, retour=True):
    j = JEUX[jeu]
    inter = ""
    if onglets:
        inter = '<nav class="inter" aria-label="Sections">%s</nav>' % "".join(
            '<a href="#"%s>%s</a>' % (' class="on" aria-current="page"' if i == actif else "", o) for i, o in enumerate(onglets))
    a = ('<div class="couv-a"><a href="#" class="retour">%sRetour à l\'étagère</a>'
         '<button type="button" class="rond" aria-label="Thème clair ou sombre"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3.5a8.5 8.5 0 0 0 0 17z" fill="currentColor"/></svg></button></div>' % ico(CHEVRON, 18, 2.4)) if retour else ""
    return ('<div class="couv">%s<div class="couv-b"><div class="couv-n"><span class="genre">%s</span>'
            '<p class="nomjeu">%s</p></div>%s</div></div>') % (a, genre, j["nom"], inter)


def pied():
    return ('<footer class="pied"><div><a href="#">%sRetour à l\'étagère</a><a href="#">Signaler un problème</a>'
            '<a href="#" class="or">%s<span>Cet outil vous a plu ? Offrez-moi un café</span></a></div>'
            '<p>Création de fan non officielle et gratuite, sans lien avec l\'éditeur du jeu.</p></footer>') % (ico(CHEVRON, 20, 2.2), ico(TASSE, 22, 2))


def pips(n, t):
    return '<span class="pips" aria-hidden="true">%s</span>' % "".join('<i%s></i>' % (' class="f"' if i < n else "") for i in range(t))


# ---------------------------------------------------------------- tutoriel : Brass Birmingham, « Acheminer du charbon »
PLAN = json.load(open("/tmp/bbplan.json"))["html"]
PLAN_SVG = PLAN[PLAN.index("<svg"):PLAN.index("</svg>") + 6]
PLAN_CLE = ("Quatre lieux du plateau, dessinés simplement. Pointillés bleus : canal libre. Bande pleine : tuile Liaison posée. "
            "Tuile cuivre : à vous. Tuile grise : à votre adversaire. Chiffre romain : niveau. Petits carrés : cubes sur la tuile. "
            "Cadre violet : le lieu dont on parle.")


def sommaire_bb(tel=False):
    tete = ('<p class="som-t">Apprendre les règles</p><p class="som-s">D\'après le livret de règles, avec les précisions de la FAQ</p>'
            '<div class="prog" role="img" aria-label="2 chapitres terminés sur 7"><span style="width:31%"></span></div>'
            '<p class="prog-l">2 chapitres terminés sur 7</p><p class="elan">Vous prenez le rythme !</p>')
    rech = '<label class="rech">%s<input type="search" placeholder="Rechercher une règle…" aria-label="Rechercher une règle"></label>' % ico(LOUPE, 20, 2.2)
    if tel:
        return '<nav class="som" aria-label="Sommaire">%s%s<a href="#" class="som-b">Afficher le sommaire</a></nav>' % (tete, rech)
    chs = [("1. Le cadre", "✓", "ok", None), ("2. Votre premier tour", "✓", "ok", None),
           ("3. Charbon, fer et bière", "1/6", "", [("Des lieux reliés", "fait"), ("Acheminer du charbon", "ici"), ("Acheminer du fer", ""),
                                                    ("Mines et Usines : le Marché, puis le verso", ""), ("Les Brasseries et la bière", ""),
                                                    ("À vous de jouer : acheminer du charbon", "")]),
           ("4. Vendre", "0/5", "", None), ("5. Les autres actions", "0/5", "", None),
           ("6. La Manche et la fin des canaux", "0/5", "", None), ("7. Les chemins de fer et la fin", "0/5", "", None)]
    liste = ""
    for t, n, c, ets in chs:
        e = ('<ol class="ets">%s</ol>' % "".join('<li%s>%s</li>' % (' class="%s"' % k if k else "", x) for x, k in ets)) if ets else ""
        liste += '<li class="ch %s"><p class="ch-t"><span>%s</span><b>%s</b></p>%s</li>' % (c, t, n, e)
    return ('<nav class="som" aria-label="Sommaire">%s%s<button type="button" class="deja"><span>Vous avez déjà joué à ce jeu ?</span>%s</button>'
            '<ol class="chs">%s</ol><p class="achat">Il vous manque la boîte ? <a href="#">Acheter Brass Birmingham sur Ludum</a> '
            '(lien affilié pour soutenir mon travail)</p></nav>') % (tete, rech, ico(BAS, 18, 2.4), liste)


REGLES_BB = [
    "<b>Le coût sur votre plateau dit combien de charbon il faut.</b> Le lieu où vous construisez doit être relié à une source de charbon, une fois votre tuile posée.",
    "<b>Première source : la Mine de charbon non retournée la plus proche</b> parmi celles qui sont reliées, à vous ou à un adversaire. La distance se compte en tuiles Liaison. Ce charbon est gratuit.",
    "<b>Si deux Mines sont à distance égale, vous choisissez.</b> Si la Mine se vide et qu'il vous faut encore du charbon, passez à la plus proche des suivantes.",
    "<b>Le Marché du charbon, seulement s'il n'y a aucune Mine reliée :</b> à condition que le lieu soit relié à un Marchand, vous achetez les cubes un par un, au prix le plus bas affiché.",
    "<b>Sans Mine reliée et sans lien vers un Marchand,</b> vous ne pouvez pas construire la tuile.",
]


def etape_bb(court=False):
    rappel = "" if court else (
        '<section class="tapis"><p class="tp-t">Avant de continuer : vous vous souvenez ?</p>'
        '<p class="tp-s">Une question sur une étape déjà lue.</p>'
        '<p class="tp-q">Un adversaire a posé un canal entre Dudley et Birmingham. Pouvez-vous poser le vôtre sur cette même ligne ?</p>'
        '<div class="tp-o"><button type="button">Oui, chaque joueur peut y poser la sienne</button><button type="button">Oui, en payant le double</button>'
        '<button type="button">Non : une ligne ne reçoit qu\'une seule tuile Liaison</button></div></section>')
    regles = REGLES_BB[:3] if court else REGLES_BB
    ref = "" if court else '<button type="button" class="ref"><span>Pour référence (3)</span>%s</button>' % ico(BAS, 20, 2.4)
    return ('<article class="etape">'
            '<p class="fil"><span>Chapitre 3 sur 7, Charbon, fer et bière</span><span>Étape 2 sur 6 %s</span></p>'
            '<h1>Acheminer du charbon</h1>'
            '<p class="ou"><b>Où dans la partie</b>Action Construction, au moment de payer le coût</p>'
            '<p class="acc">Certaines industries, et plus tard les chemins de fer, demandent du charbon. Le charbon voyage par vos canaux… et par ceux des autres.</p>'
            '%s<h2>Les points de règle</h2><ol class="regles">%s</ol>'
            '<aside class="postit"><p class="pt">%sBon réflexe</p><p>Le charbon vient de la Mine reliée la plus proche, à vous ou non, et ne coûte rien. '
            'Le Marché ne sert que s\'il n\'y en a pas, et si vous êtes relié à un Marchand.</p></aside>%s'
            '<section class="tapis"><p class="tp-t">Quiz</p>'
            '<p class="tp-q">Vous construisez à Birmingham une tuile qui demande 1 charbon. D\'où vient-il ?</p>'
            '<figure class="figc">%s<figcaption class="cle">%s</figcaption></figure>'
            '<div class="tp-o"><button type="button" class="pale">De la Mine de Wolverhampton : on prend d\'abord chez l\'adversaire.</button>'
            '<button type="button" class="pale">Du Marché du charbon, au prix le plus bas.</button>'
            '<button type="button" class="bon">%sDe votre Mine de Dudley, gratuitement : c\'est la Mine reliée la plus proche (1 canal).</button></div>'
            '<p class="tp-x">La Mine de Wolverhampton est reliée aussi, mais à 2 canaux. Le Marché ne sert que sans Mine reliée.</p></section>'
            '<div class="nav"><a href="#" class="bt sec"><small>Étape précédente</small><b>Des lieux reliés</b></a>'
            '<a href="#" class="bt pri"><small>Étape suivante</small><b>Acheminer du fer</b></a></div>'
            '</article>') % (pips(2, 6), rappel, "".join("<li><span>%s</span></li>" % r for r in regles),
                             ico(COCHE, 22, 3), ref, PLAN_SVG, PLAN_CLE, ico(COCHE, 22, 3))


ONG_BB = ("Apprendre", "Expliquer le jeu", "Aide-mémoire")


def tutoriel():
    return racine("bb", haut() + '<main class="livre">' + couv("bb", "Tutoriel", ONG_BB)
                  + '<div class="page">' + sommaire_bb() + etape_bb() + "</div></main>" + pied())


def tutoriel_tel():
    return racine("bb", haut() + '<main class="livre">' + couv("bb", "Tutoriel", ONG_BB)
                  + '<div class="page">' + sommaire_bb(True) + etape_bb(True) + "</div></main>" + pied(), "tel")


def tutoriel_nuit():
    return racine("bb", haut() + '<main class="livre">' + couv("bb", "Tutoriel", ONG_BB)
                  + '<div class="page">' + sommaire_bb() + etape_bb(True) + "</div></main>" + pied(), "nuit")


# ---------------------------------------------------------------- guide : Ark Nova, « Quelle action améliorer… »
def sommaire_an():
    chs = [("1. Une course, pas un moteur", "✓", "ok", None), ("2. Bien démarrer", "✓", "ok", None),
           ("3. Les actions et leurs améliorations", "0/4", "", [("Quelle action améliorer, et à quelle force jouer ?", "ici"),
                                                                 ("Les cartes, sans gaspiller d'action", ""), ("Les mécènes : moteur ou piège ?", ""),
                                                                 ("Quiz de mi-parcours", "")]),
           ("4. Choisir ses animaux", "0/2", "", None), ("5. La pause et l'adversaire", "0/1", "", None),
           ("6. Les plateaux", "0/1", "", None), ("7. Fermer la partie", "0/2", "", None), ("8. Le quiz final", "0/1", "", None)]
    liste = ""
    for t, n, c, ets in chs:
        e = ('<ol class="ets">%s</ol>' % "".join('<li%s>%s</li>' % (' class="%s"' % k if k else "", x) for x, k in ets)) if ets else ""
        liste += '<li class="ch %s"><p class="ch-t"><span>%s</span><b>%s</b></p>%s</li>' % (c, t, n, e)
    return ('<nav class="som" aria-label="Sommaire"><p class="som-t">Le guide, étape par étape</p>'
            '<p class="som-s">15 étapes et deux quiz, d\'après des centaines de parties de joueurs</p>'
            '<div class="prog" role="img" aria-label="6 étapes lues sur 17"><span style="width:35%%"></span></div>'
            '<p class="prog-l">Étapes lues : 6 sur 17</p><ol class="chs" style="margin-top:18px">%s</ol></nav>') % liste


def guide():
    etape = ('<article class="etape">'
             '<p class="fil"><span>Chapitre 3 sur 8, Les actions et leurs améliorations</span><span>Étape 1 sur 4 %s</span></p>'
             '<h1>Quelle action améliorer, et à quelle force jouer ?</h1>'
             '<p class="acc">C\'est la question la plus débattue du jeu. Un point met tout le monde d\'accord : <b>Association s\'améliore en dernier</b>.</p>'
             '<p class="t">L\'améliorer tout de suite pour les dons à 2 ou 5 crédits vous prive de cartes ou de constructions plus utiles. '
             'Elle sert surtout en milieu et fin de partie, quand vos bénévoles et vos jetons X permettent de soutenir un projet et de faire autre chose dans la même action.</p>'
             '<h2>Deux écoles pour la première amélioration</h2>'
             '<div class="ecoles">'
             '<section class="feuille"><p class="man">première école</p><h3>Mécènes d\'abord, puis Cartes</h3>'
             '<p>Mécènes améliorée est toujours jouable, rapporte des points gratuitement et donne la main sur le moment de la pause. '
             'Dans les statistiques, c\'est l\'amélioration la plus liée à la victoire, sans doute aussi parce qu\'on la fait quand on a déjà un bon mécène en main.</p></section>'
             '<section class="feuille"><p class="man">seconde école</p><h3>Animaux d\'abord, ou Construction tôt</h3>'
             '<p>Animaux améliorée donne 1 point de Réputation gratuit à chaque fois que vous la jouez en force 5. '
             'Construction améliorée permet plusieurs bâtiments différents dans la même action, par exemple un enclos et un kiosque, et d\'atteindre plus vite les bonus du plateau.</p></section>'
             '</div>'
             '<p class="commun"><b>Le terrain commun :</b> améliorez l\'action que vous jouerez le plus souvent à pleine force. Vous n\'êtes pas obligé de tout améliorer pour gagner !</p>'
             '<h2>La force de vos actions</h2>'
             '<p class="t">Visez la pleine force pour Animaux, Cartes et Construction. Mais une action en force 2 ou 3 qui suffit à jouer l\'animal dont vous avez besoin vaut mieux qu\'une force 5 inutile. '
             'Si vous ne pourrez jouer Animaux ou Construction qu\'une fois avant la pause, laissez-les à droite et jouez d\'abord vos autres actions.</p>'
             '<h2>L\'action X n\'est pas une passe</h2>'
             '<p class="t">Prendre un jeton X et ramener une action en position 1 fait monter toutes les autres. Si votre Association est en position 5 sans bénévole libre, '
             'la ramener renforce vos prochains tours et vous garde un X. Et ces X, dépensez-les : ils renforcent vos actions, et les joueurs qui en utilisent beaucoup gagnent plus souvent.</p>'
             '<div class="nav"><a href="#" class="bt sec"><small>Étape précédente</small><b>Les zoos partenaires d\'abord</b></a>'
             '<a href="#" class="bt pri"><small>Étape suivante</small><b>Les cartes, sans gaspiller d\'action</b></a></div>'
             '<p class="mention">Guide de fan, gratuit et non officiel, sans lien avec Feuerland Spiele ni ses éditeurs partenaires. Guide de Paul Moussard. '
             'Merci à ceux qui ont écrit ces analyses, pour avoir complété mon expérience personnelle : <u>What I learned from 100 games of Ark Nova</u>, par IirionClaus, '
             '<u>The ultimate indisputable Ark Nova map tier list</u>, par montu, <u>How to be OK at Ark Nova</u>, par TheLand, <u>My Ark Nova lessons</u>, par victorbr, '
             '<u>I analysed 10,000 games of Ark Nova</u>, par Runedk93.</p>'
             '</article>') % pips(1, 4)
    return racine("an", haut() + '<main class="livre">' + couv("an", "Guide de stratégie")
                  + '<div class="page">' + sommaire_an() + etape + "</div></main>" + pied())


# ---------------------------------------------------------------- outils : Mage Knight, « Compagnon de partie »
def gem(c):
    return ('<svg class="gem" viewBox="0 0 20 26" aria-hidden="true"><path d="M10 1 19 10 10 25 1 10z" fill="%s"/>'
            '<path d="M10 1 19 10H1z" fill="rgba(255,255,255,.38)"/><path d="M10 1 19 10 10 25 1 10z" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1"/></svg>') % c


GEMS = [("rouge", "#d9483a"), ("vert", "#3f9c55"), ("bleu", "#3b7fd0"), ("blanc", "#f4f1e6")]


def outils():
    def rang(choisi):
        return "".join('<button type="button" class="tu%s">%s%s</button>' % (" on" if i == choisi else "", gem(c), n) for i, (n, c) in enumerate(GEMS))
    deck = "".join('<div class="pas"><b>%s4</b><span class="pm"><button type="button" aria-label="Une carte %s de moins">−</button><button type="button" aria-label="Une carte %s de plus">+</button></span></div>' % (gem(c), n, n) for n, c in GEMS)
    corps = ('<div class="o-h"><h1>Compagnon de partie</h1><p>Pour le solo et la coopération</p></div>'
             '<nav class="planche" aria-label="Sections du compagnon"><a href="#" class="on" aria-current="page">Partie</a><a href="#">Scénarios</a>'
             '<a href="#">Carnet</a><a href="#">Combat</a><a href="#">Score final</a></nav>'
             '<section class="o-sec"><h2>Mise en place du Fantôme</h2>'
             '<p class="o-p">Aucun scénario choisi : passez par l\'onglet Scénarios, ou réglez la partie à la main ci-dessous.</p>'
             '<div class="seg"><button type="button" class="on">Solo</button><button type="button">Coopération à deux</button></div>'
             '<p class="o-p">Prenez au hasard un Héros que personne n\'a choisi. Le compagnon remplace son Deck et ses Cristaux : rien à poser sur la table pour lui.</p>'
             '<p class="o-lab">Ses 3 cristaux de départ</p>'
             '<p class="o-aide">Les trois points colorés en bas de sa carte Héros. Exemple du livret : Goldyx a vert, vert, bleu.</p>'
             '<div class="grille">%s%s%s</div>'
             '<p class="o-lab">Son deck de 16 cartes Action basique, par couleur</p>'
             '<div class="grille">%s</div>'
             '<p class="o-aide" style="margin-top:10px">Par défaut 4 de chaque couleur. Vérifiez sur les cartes du Héros et corrigez si besoin. Total : 16.</p>'
             '<p class="o-lab">Nombre de Manches</p>'
             '<div class="manches"><button type="button" class="pm1" aria-label="Une Manche de moins">−</button><b>6</b><button type="button" class="pm1" aria-label="Une Manche de plus">+</button><span class="o-aide" style="margin:0 0 0 6px">3 Jours, 3 Nuits</span></div>'
             '<a href="#" class="go">Commencer la partie</a></section>'
             '<section class="o-sec"><div class="o-row"><h2>Historique</h2><a href="#" class="bt-s">Annuler</a></div>'
             '<p class="o-p">Rien pour l\'instant.</p></section>'
             '<button type="button" class="o-ref"><span>Rappel des règles du Fantôme</span>%s</button>'
             '<p class="mention" style="border-top:0;margin-top:14px">Aide de jeu non officielle pour Mage Knight, d\'après le Livret de Règles et le Livret de Règles des Extensions. '
             'La partie en cours est gardée dans ce navigateur.</p>') % (rang(1), rang(1), rang(2), deck, ico(BAS, 22, 2.4))
    ong = ("Apprendre", "S'entraîner", "Expliquer le jeu", "Compagnon de partie", "Aide-mémoire")
    return racine("mk", haut() + '<main class="livre">' + couv("mk", "Outils", ong, 3)
                  + '<div class="page seule">' + corps + "</div></main>" + pied(), "outil")


# ---------------------------------------------------------------- la planche « Les pièces »
def pieces():
    def mini(jeu, genre, ong, actif=0):
        j = JEUX[jeu]
        return '<div style="--cf:%s;--ct:%s;--titre:%s;--gr:%d">%s</div>' % (j["cf"], j["ct"], j["police"], j["gr"], couv(jeu, genre, ong, actif, retour=False))
    nu = [("Mur et tapis", "#173831"), ("Page sombre", "#0d2420"), ("Papier", "#f2efe6"), ("Bois", "#dcbd92"), ("Chant du bois", "#b98f5c"), ("Jaune du logo", "#ffbe04")]
    return racine("bb", '<div class="pc">'
        '<p class="pc-t">Le livre sorti de l\'étagère</p>'
        '<p class="pc-s">Sur l\'accueil, chaque jeu est un livre. Dans une appli, ce livre est ouvert : sa couverture coiffe la page, ses onglets sont des intercalaires, '
        'et trois matières disent ce que l\'on fait.</p>'
        '<h2>Trois matières, trois gestes</h2><div class="trio">'
        '<div><div class="ech pap"><p style="font-family:var(--titre);font-weight:700;font-size:26px;line-height:1.1">Acheminer du charbon</p>'
        '<p style="margin-top:10px;font-size:17px">Certaines industries, et plus tard les chemins de fer, demandent du charbon. Le charbon voyage par vos canaux…</p></div>'
        '<p class="l"><b>On lit sur le papier</b>Les règles, les guides, l\'aide-mémoire : une page crème, le texte en Barlow, les titres dans la police du jeu.</p></div>'
        '<div><div class="ech pap" style="padding:14px"><div class="tapis"><p class="tp-n" style="margin:0">Décision 2 sur 5</p><p class="tp-q" style="margin-top:4px;font-size:17px">D\'où vient le charbon ?</p>'
        '<div class="tp-o" style="margin-top:10px"><button type="button" style="min-height:40px;padding:6px 14px">De votre Mine de Dudley</button><button type="button" style="min-height:40px;padding:6px 14px">Du Marché du charbon</button></div></div></div>'
        '<p class="l"><b>On joue sur le tapis</b>Quiz, exercices et outils : un tapis vert, des réponses en crème. Le thème sombre met toute la page sur le tapis.</p></div>'
        '<div><div class="ech vide"><aside class="postit" style="margin:0 6px"><p class="pt">%sBon réflexe</p>'
        '<p style="font-size:16.5px">Le charbon vient de la Mine reliée la plus proche, et ne coûte rien.</p></aside></div>'
        '<p class="l"><b>On retient sur un post-it</b>Le bon réflexe d\'une étape : un post-it jaune, scotch vert, comme sur les fiches de l\'accueil.</p></div>'
        '</div>'
        '<h2>Chaque jeu garde sa couverture<small>Les couleurs et la police de son livre sur l\'étagère</small></h2><div class="couvs">%s%s%s%s%s</div>'
        '<h2>Les couleurs de l\'accueil, rien de plus</h2><div class="nuancier">%s</div>'
        '<h2>Quatre écritures</h2><div class="ecr">'
        '<div><p class="g" style="font-family:var(--titre);font-weight:700">Titre du jeu</p><p class="l">La police de chaque jeu, pour le nom et les titres d\'étape.</p></div>'
        '<div><p class="g" style="font-weight:500">Texte courant</p><p class="l">Barlow, pour tout ce qui se lit.</p></div>'
        '<div><p class="g" style="font-family:var(--cond);font-weight:700">Repères</p><p class="l">Barlow Condensed, pour le sommaire, les intercalaires et les étiquettes.</p></div>'
        '<div><p class="g" style="font-family:var(--main);font-weight:700;color:var(--gold);font-size:46px">Mots à la main</p><p class="l">Caveat, pour les encouragements et les notes.</p></div>'
        '</div></div>' % (ico(COCHE, 22, 3),
                          mini("bb", "Tutoriel", ONG_BB), mini("an", "Guide de stratégie", ()),
                          mini("mk", "Outils", ("Apprendre", "S'entraîner", "Expliquer le jeu", "Compagnon de partie", "Aide-mémoire"), 3),
                          mini("nr", "Tutoriel", ("Apprendre", "Expliquer le jeu", "Salles", "Aide-mémoire")),
                          mini("pr", "Tutoriel", ONG_BB),
                          "".join('<div><i style="background:%s"></i><b>%s</b>%s</div>' % (c, n, c) for n, c in nu)))


PLANCHES = [
    ("Main", "Le principe, en une planche", pieces, 1280),
    ("Tutoriel", "Tutoriel, une étape (Brass Birmingham)", tutoriel, 1280),
    ("Tutoriel-telephone", "Tutoriel, téléphone", tutoriel_tel, 390),
    ("Tutoriel-sombre", "Tutoriel, thème sombre", tutoriel_nuit, 1280),
    ("Guide", "Guide de stratégie (Ark Nova)", guide, 1280),
    ("Outils", "Outils (Mage Knight, compagnon de partie)", outils, 1280),
]

if __name__ == "__main__":
    hp = ICI + "/hauteurs.json"
    H = json.load(open(hp)) if os.path.exists(hp) else {}
    for nom, titre, f, w in PLANCHES:
        ecrire(nom + ".dc.html", titre, f(), w, H.get(nom, 2400))
    # canevas : les pièces à gauche, puis tutoriel (ordinateur, téléphone, sombre), puis guide et outils
    boards, order, notes, x = {}, [], {}, 0
    groupes = [("Le principe", ["Main"]), ("Tutoriel", ["Tutoriel", "Tutoriel-telephone", "Tutoriel-sombre"]),
               ("Guide de stratégie", ["Guide"]), ("Outils", ["Outils"])]
    larg = {n: w for n, _, _, w in PLANCHES}
    titres = {n: t for n, t, _, _ in PLANCHES}
    for i, (g, noms) in enumerate(groupes):
        if len(noms) > 1:  # un titre seulement au-dessus d'un groupe de plusieurs planches
            notes["titre-%d" % i] = {"x": x, "y": -300, "text": g, "kind": "title1", "maxW": sum(larg[n] for n in noms) + 80 * (len(noms) - 1)}
        for n in noms:
            b = {"x": x, "y": 0, "w": larg[n], "h": H.get(n, 2400), "title": titres[n]}
            if larg[n] > 400: b["expand"] = "fill"
            boards[n + ".dc.html"] = b; order.append(n + ".dc.html")
            x += larg[n] + 80
        x += 160
    doc = {"v": 3, "createdOnFiles": {"v": 1, "at": "2026-12-11T14:05:00Z"}, "title": TITRE, "launch": {"view": "canvas"}, "pages": [], "boards": boards, "order": order, "notes": notes, "designSystems": []}
    json.dump(doc, open(RACINE + "/canvas.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(order)
