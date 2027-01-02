/* ---------- « Jouer contre Jo » : le bot solo de Speakeasy ----------
   Sources : livret solo VF (pages 2 à 5, décompte final), FAQ d'avril 2026, les 37 cartes et le plateau de Jo (solo/cartes.json), le plateau côté 1/2 joueurs (paiements).
   L'application tient tout ce qui est à Jo. Elle ne demande que ce qui dépend du joueur, des Bateaux, des Mafieux et de l'offre.
   Moteur (règles) : S = partie, S.f = file d'étapes, avance() règle tout ce qui n'a pas besoin de réponse et note dans S.li ce qu'il faut faire sur la table,
   puis s'arrête sur la première question. Affichage : rendre(). Textes : contenu/<langue>/solo.js (SOLO). */
(function(){
"use strict";
const D=/*data*/null/*/data*/;
const KEY="sp-solo",FR=document.documentElement.lang!=="en",X=SOLO,racine=document.getElementById("jo");
const melange=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const Z=d=>d<7?0:d<13?1:2,DIS=[...Array(16)].map((_,i)=>i+1),RANG={C:3,N:2,S:1,D:0},NIV=["vip","soi","dis","flo"],MANCHES=[0,4,3,3,1],REG=[0,2,2,3];
const PAIE=[[30,20,10],[20,10,0],[40,30,20]],DOCK=["downtown","midtown","uptown"],VALEUR={S:10,N:15,D:20,C:20};
const SEUILS=[[19,20,25],[12,15,20],[5,10,15]];/* Notoriété : prix d'un Speakeasy, prix d'un Nightclub ou Casino */
const carteN=n=>D.action.find(c=>c.n===n);
/* ---------- textes ---------- */
const nb=t=>FR?t.replace(/ ([!?:»])/g,"\u00a0$1").replace(/« /g,"«\u00a0").replace(/(\d) \$/g,"$1\u00a0$"):t;
const arg=n=>FR?`${n}\u00a0$`:`$${n}`;
const T=(t,o)=>nb(t.replace(/\{(\w+)\}/g,(m,k)=>o&&k in o?o[k]:m));
const pl=(x,n)=>x[n>1?1:0].replace("{n}",n);
const nomB=b=>T(X.batD,{b:X.bat[b.t],d:b.d}),nomT=t=>X.bat[t];
/* ---------- état ---------- */
let S=null,H=[],P=null;
const vide=()=>({v:1,on:0});
const sauver=()=>{try{localStorage.setItem(KEY,JSON.stringify({S,H:H.slice(-30)}))}catch(e){}};
try{const x=JSON.parse(localStorage.getItem(KEY)||"null");if(x&&x.S){S=x.S;H=x.H||[]}}catch(e){}
if(!S)S=vide();
const noter=()=>{H.push(JSON.stringify(S));if(H.length>30)H.shift()};
const dit=(k,o,non)=>S.li.push({k,h:T(X.li[k],o),n:non?1:0});
/* ---------- règles ---------- */
const actif=b=>!!b.g||!S.fl.includes(b.d);
const tri=(a,b)=>RANG[b.t]-RANG[a.t]||a.d-b.d;/* valeur d'abord, puis le plus petit District */
const actifs=()=>S.bat.filter(actif).sort(tri);
const valNiv=k=>D.pistes[k][S.niv[k]-1];
const prix=t=>{const s=SEUILS.find(x=>S.no>=x[0])||SEUILS[2];return t==="S"?s[1]:s[2]};
function notoriete(){S.no++;if([11,17,20].includes(S.no)){dit("noAst",{n:S.no});S.f.unshift({k:"ast"})}if(S.no===18){S.ca+=15;dit("no15",{m:arg(15)})}}
function monter(k){if(S.niv[k]>=5){dit("nivMax",{a:X.niv[k]},1);return}S.niv[k]++;const n=S.no+1;dit("niv",{a:X.niv[k],n:S.niv[k],o:n});notoriete()}
function plusBas(){const m=Math.min(...NIV.map(k=>S.niv[k]));return m<5?NIV.find(k=>S.niv[k]===m):null}
/* le tonneau de l'embuscade va au Bâtiment actif de plus grande valeur qui n'en a pas, sinon à la Distillerie active */
const vendeurs=()=>actifs().filter(b=>b.t!=="D"),distil=()=>S.bat.find(b=>b.t==="D"&&actif(b));
const liste=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+X.et+a[a.length-1];
const ACT={
 vip:()=>monter("vip"),soi:()=>monter("soi"),dis:()=>monter("dis"),flo:()=>monter("flo"),
 ordre(){const p=S.basV===2?1:2;S.basJ=p;dit(p===2?"ordre2":"ordre1",{})},
 produire(){if(!distil()){dit("prodNon",{},1);return}const n=valNiv("dis");S.fu+=n;dit("prod",{n:pl(X.tnx,n)})},
 vendre(){const v=vendeurs().filter(b=>b.b).slice(0,valNiv("soi"));if(!v.length){dit("vendNon",{},1);return}let m=0;v.forEach(b=>{b.b=0;m+=prix(b.t)});S.ca+=m;dit("vend",{l:liste(v.map(b=>`${nomB(b)} (${arg(prix(b.t))})`)),m:arg(m)})},
 livrer(){const v=vendeurs().filter(b=>!b.b).slice(0,valNiv("flo"));if(!v.length){dit("livNon",{},1);return}
  const a=distil()?Math.min(S.fu,v.length):0,r=v.length-a;v.forEach(b=>b.b=1);S.fu-=a;
  if(a)dit("livD",{n:pl(X.tnx,a)});if(r)dit("livB",{n:pl(X.tnx,r)});dit("livA",{l:liste(v.map(nomB))})},
 proteger(){const zo=[1,2,0],v=S.bat.filter(b=>!b.g).sort((a,b)=>(S.fl.includes(b.d)-S.fl.includes(a.d))||((b.b||0)-(a.b||0))||RANG[b.t]-RANG[a.t]||zo[Z(a.d)]-zo[Z(b.d)]||a.d-b.d).slice(0,Math.min(valNiv("vip"),S.ga));
  if(!v.length){dit(S.ga?"proNon":"proVide",{},1);return}v.forEach(b=>b.g=1);S.ga-=v.length;dit("pro",{n:pl(X.gan,v.length),l:liste(v.map(nomB))})}
};
const QUEST={speakeasy:{k:"bat",t:"S"},nightclub:{k:"bat",t:"N"},casino:{k:"bat",t:"C"},embuscade:{k:"emb"},livres:{k:"liv",zo:[],pc:0}};
/* Districts où Jo ne peut rien placer, quoi qu'il y ait sur la table : bloqué, déjà deux Bâtiments à lui, ou son Nightclub / Casino de la Zone est déjà ouvert */
const interdit=(d,t)=>S.bl.includes(d)||S.bat.filter(b=>b.d===d).length>1||(t!=="S"&&t!=="D"&&S.bat.some(b=>b.t===t&&Z(b.d)===Z(d)));
function pioche(){if(!S.dd.length){S.dd=melange(S.dx);S.dx=[]}const d=S.dd.shift();S.dx.push(d);return d}
/* Livres : Zones, Hôtel de ville, Docks, Notoriété, puis un seul Livre à Central Park s'il en a placé moins de trois */
function planLivres(st){const L=[],niv=Object.assign({},S.niv);let no=S.no;const bas=()=>{const m=Math.min(...NIV.map(k=>niv[k]));if(m<5){const k=NIV.find(x=>niv[x]===m);niv[k]++;no++;return k}return null},plus=(id,m,up)=>{if(L.length<3&&!S.liv[id]&&!S.pris[id])L.push({id,m,up:up?bas():null})};
 [0,1,2].forEach(z=>{if(st.zo.includes(z))plus("z"+z,20,1)});
 const nd=new Set(S.bat.filter(b=>b.g).map(b=>b.d)).size;[3,5,7].forEach(n=>{if(nd>=n)plus("h"+n,20)});[1,2,3].forEach(n=>{if(S.cs>=n)plus("d"+n,15)});
 [[10,10],[15,15],[22,20]].forEach(x=>{if(no>=x[0])plus("n"+x[0],x[1],1)});
 if(L.length<3&&!st.pc&&(S.liv.p||0)<5)L.push({id:"p",m:10});return L}
const zonesLiv=()=>[0,1,2].filter(z=>!S.liv["z"+z]&&!S.pris["z"+z]&&S.bat.some(b=>b.g&&Z(b.d)===z));
/* ---------- déroulé ---------- */
const capoA=(l,p)=>S.cp.some(c=>c.l===l&&c.p===p),placesDe=l=>l==="doc"?[0]:[0,1];
function avance(){for(let g=0;g<400&&S.f.length;g++){const e=S.f[0];if(!auto(e))return}}
/* rend true si l'étape a été réglée sans question (elle est alors retirée de la file) */
function auto(e){const fini=()=>{const i=S.f.indexOf(e);if(i>=0)S.f.splice(i,1);return true};
 if(e.k==="act"){const a=e.a;if(ACT[a]){fini();ACT[a]();return true}
  const q=JSON.parse(JSON.stringify(QUEST[a]));if(q.k==="bat"){fini();S.f.unshift(Object.assign(q,{vus:[],d:null}));return true}fini();S.f.unshift(q);return true}
 if(e.k==="tj"){S.tr={g:0,a:0};if(!S.pa.length){S.ec&&S.ec.length&&(S.pa=melange(S.ec));S.ec=[];dit("aucune",{},1);return fini()}S.c=S.pa.shift();S.ec=S.ec||[];e.k="lieu";return true}
 if(e.k==="lieu"){const c=carteN(S.c);if(c.lieu==="res"){dit("resto",{});installer(e,-1);return true}
  if(placesDe(c.lieu).every(p=>capoA(c.lieu,p))){dit("plein",{l:X.lieux[c.lieu]},1);ecarter(e);return true}return false}
 if(e.k==="parc"){if(S.cp.filter(c=>c.l==="par").length>1){dit("parcPlein",{},1);ecarter(e);return true}return false}
 if(e.k==="pz")return S.li.length?false:fini();
 if(e.k==="ftj"){S.c=null;S.tr={g:0,a:0};return fini()}
 if(e.k==="bat"){const lim={S:8,N:3,C:3}[e.t];
  if(!e.deb){e.deb=1;if(S.po[e.t]>=lim){dit("batPlus",{b:nomT(e.t)},1);return fini()}if(e.t!=="S"&&DIS.every(d=>interdit(d,e.t))){dit("batZone",{b:nomT(e.t)},1);return fini()}}
  for(let g=0;g<80;g++){if(e.d==null){if(e.vus.length>15){dit("batNon",{b:nomT(e.t)},1);return fini()}e.d=pioche();const deja=e.vus.includes(e.d);if(!deja)e.vus.push(e.d);e.saut=deja;
    const bo=D.districts[e.d];if(bo==="assistant"&&!S.tr.a){S.tr.a=1;dit("dAst",{d:e.d});S.f.unshift({k:"ast"});return true}
    if(bo&&bo!=="assistant"&&!S.tr.g){S.tr.g=1;if(S.ga){const z=DOCK.indexOf(bo.slice(6));S.ga--;S.dk[z]++;dit("dGan",{d:e.d,z:X.zones[z]})}else dit("dGan0",{d:e.d},1)}}
   if(e.saut||interdit(e.d,e.t)){e.d=null;continue}return false}return fini()}
 if(e.k==="d20"){for(let g=0;g<40;g++){if(e.d==null)e.d=pioche();if(S.bl.includes(e.d)){e.d=null;continue}return false}return fini()}
 if(e.k==="d20f"){S.dd=melange(DIS);S.dx=[];return fini()}
 if(e.k==="fm"){const w=S.basV||S.basJ;if(w){const av=S.pr,jo1=S.basJ?S.basJ===1:S.basV===2;S.pr=jo1?"j":"v";dit("ordreF",{a:X.premier[S.pr]});const n=S.bat.filter(b=>b.t==="C"&&actif(b)).length;if(n){S.ca+=5*n;dit("casino",{m:arg(5*n),n:pl(X.cas,n)})}dit("casinoV",{m:arg(5)})}
  S.basV=S.basJ=null;fini();if(S.ma<MANCHES[S.ac]){S.ma++;manche()}else if(S.ac<4)S.f.push({k:"reg",r:[]},{k:"cop",r:[]},{k:"ctl",mieux:[],v:[0,0,0],m:[0,0,0]},{k:"na"});else S.f.push({k:"fin"});return true}
 if(e.k==="reg"){if(!S.bat.length){dit("regRien",{},1);return fini()}return false}
 if(e.k==="ctl"){if(!actifs().length){dit("ctlRien",{},1);return fini()}return false}
 if(e.k==="na"){S.ac++;S.ma=1;S.cp=[];if(S.ac<4){S.pa=melange(S.pa.concat(S.px[S.ac]));S.dd=melange(DIS);S.dx=[];dit(S.ac===2?"na2":"na3",{a:S.ac})}else dit("na4",{});fini();manche();return true}
 return false}
function manche(){S.f.push(...(S.pr==="j"?[{k:"pz",t:"fm"},{k:"tj"},{k:"tv"}]:[{k:"tv"},{k:"tj"}]),{k:"fm"})}
function installer(e,p){const c=carteN(S.c);S.cp.push({l:c.lieu,p});if(S.ec.length){S.pa=S.pa.concat(melange(S.ec));S.ec=[]}
 S.f.splice(S.f.indexOf(e),1,...c.actions.flatMap(a=>a==="speakeasy2"?["speakeasy","speakeasy"]:[a]).map(a=>({k:"act",a})),{k:"pz"},{k:"ftj"})}
function ecarter(e){S.ec.push(S.c);S.c=null;if(!S.pa.length){S.pa=melange(S.ec);S.ec=[];dit("aucune",{},1);S.f.splice(S.f.indexOf(e),1,{k:"pz"});return}S.c=S.pa.shift();e.k="lieu"}
function poser(t,d,tuile){S.bat.push({t,d,g:0,b:0});S.po[t]++;if(tuile)S.tv++}
function commencer(){const pq=n=>melange(D.action.filter(c=>c.paquet===n).map(c=>c.n)),p={1:pq(1),2:pq(2).slice(0,3),3:pq(3),4:pq(4)};
 S=Object.assign(vide(),{on:1,di:P.di,bl:P.bl.slice().sort((a,b)=>a-b),fl:P.fl.slice(),ac:1,ma:1,pr:Math.random()<.5?"j":"v",basV:null,basJ:null,niv:{vip:1,soi:1,dis:1,flo:1},no:5,ca:0,bat:[],po:{S:0,N:0,C:0,D:0},fu:0,ga:12,dk:[0,0,0],tv:0,cs:0,bo:[],liv:{},pris:{},cp:[],c:null,ec:[],tr:{g:0,a:0},f:[],li:[],dd:melange(DIS),dx:[]});
 /* paquet 0 : la carte qui augmente un niveau retourne dans la boîte, puis les cartes de remplacement selon la difficulté */
 let z=pq(0);const i=z.findIndex(n=>NIV.includes(carteN(n).actions[0])),n0=z.splice(i,1)[0];z=melange(z);S.c0=n0;
 const nbr={mur:{},con:{2:1,3:1},gan:{2:2,3:2},gat:{1:1,4:1,2:2,3:2}}[P.di];Object.keys(nbr).forEach(k=>{p[k]=p[k].slice(nbr[k]).concat(z.splice(0,nbr[k]))});
 S.pa=melange(p[1].concat(p[2]));S.px={2:p[3],3:p[4]};
 const k=carteN(n0).actions[0];S.niv[k]=2;dit("dep",{a:X.niv[k]});dit("depO",{a:X.premier[S.pr]});
 S.f=S.pr==="j"?[{k:"v20"},{k:"d20",d:null}]:[{k:"d20",d:null},{k:"v20"}];S.f.push({k:"d20f"});manche();H=[]}
/* ---------- gestes ---------- */
function repondre(a,v){const e=S.f[0],ote=()=>S.f.shift();
 if(a==="ok")return;/* les consignes sont faites, on passe à la suite */
 if(a==="lieu"){const c=carteN(S.c);if(v==="non"){e.k="parc";return}dit("place",{l:X.lieux[c.lieu],p:c.lieu==="doc"?X.pers[2]:X.pers[+v]});installer(e,+v)}
 if(a==="parc"){if(v==="non"){dit("parcPlein",{},1);ecarter(e);return}const c=carteN(S.c),p=placesDe(c.lieu).find(x=>!capoA(c.lieu,x));dit("parcVous",{l:X.lieux[c.lieu]});installer(e,p)}
 if(a==="bat"){if(v==="non"){e.d=null;return}poser(e.t,e.d,v==="t");ote();dit(v==="t"?"batT":"bat",{b:nomT(e.t),d:e.d})}
 if(a==="d20"){if(v==="non"){e.d=null;return}poser("D",e.d,v==="t");ote();dit(v==="t"?"batT":"bat",{b:nomT("D"),d:e.d})}
 if(a==="ast"){if(v!=="0")S.bo.push(+v);ote();dit("ast",{})}
 if(a==="emb"){const z=+v,m=[0,5,10,15,15][S.ac];ote();S.ca+=m;S.cs++;dit("emb",{m:arg(m)});
  const b=vendeurs().find(x=>!x.b);if(b){b.b=1;dit("embB",{l:nomB(b)})}else if(distil()){S.fu++;dit("embD",{})}else dit("embP",{},1);
  if(S.dk[z]){S.dk[z]--;S.ga++;dit("embG",{z:X.zones[z]})}dit("embV",{z:X.zones[z],m:arg(1)});dit("embF",{})}
 if(a==="liv"){const L=planLivres(e);ote();if(!L.length)dit("livrNon",{},1);const u=S.f;S.f=[];L.forEach(x=>{if(x.id==="p")S.liv.p=(S.liv.p||0)+1;else S.liv[x.id]=1;S.ca+=x.m;dit("livr",{o:nomObj(x.id),m:arg(x.m)});if(x.up)monter(x.up)});S.f=S.f.concat(u)}
 if(a==="tv"){if(v)S.basV=+v;ote()}
 if(a==="reg"){const r=e.r.slice().sort((x,y)=>x-y);ote();if(!r.length)dit("regNon",{});S.f.unshift(...r.map(d=>({k:"def",d})))}
 if(a==="def"){const f=+v;ote();S.bat.filter(b=>b.d===e.d).sort(tri).forEach(b=>{if(S.ca>0){const m=Math.min(S.ca,f);S.ca-=m;dit("def",{b:nomB(b),m:arg(m)})}else{S.bat.splice(S.bat.indexOf(b),1);if(b.t==="D")S.fu=0;dit("perdu",{b:nomB(b)})}})}
 if(a==="cop"){S.fl=[...new Set(S.fl.concat(e.r))].sort((x,y)=>x-y);ote();const i=S.bat.filter(b=>!actif(b)&&e.r.includes(b.d)).sort(tri);dit("cop",{});if(i.length)dit("copI",{l:liste(i.map(nomB))})}
 if(a==="ctl"){const c=controle(e);ote();let m=0;c.forEach(x=>{if(!x.n)return;m+=x.j;dit("paie",{z:X.zones[x.z],m:arg(x.j),n:X.rang[x.pj-1]})});S.ca+=m;if(!m)dit("paie0",{},1)}
}
/* contrôle : Jo présente son meilleur Bâtiment actif ; la place compte les marqueurs au-dessus et ceux de la même case */
const meilleur=d=>S.bat.filter(b=>b.d===d&&actif(b)).sort((a,b)=>(b.g-a.g)||RANG[b.t]-RANG[a.t])[0];
const dActifs=()=>[...new Set(actifs().map(b=>b.d))].sort((a,b)=>a-b);
function controle(e){return [0,1,2].map(z=>{const n=dActifs().filter(d=>Z(d)===z&&!e.mieux.includes(d)).length,t=[n,e.v[z],e.m[z]],pl=x=>t.filter(y=>y>=x).length,g=x=>x?PAIE[z][pl(x)-1]:0;return {z,n,pj:n?pl(n):0,j:g(n),v:g(e.v[z])}})}
function score(){const bt=S.bat.filter(b=>b.g).reduce((t,b)=>t+VALEUR[b.t],0),bo=S.bo.reduce((t,x)=>t+x,0);return {ca:S.ca,bt,bo,tv:S.tv,t:S.ca+bt+bo+S.tv}}
function nomObj(id){if(id==="p")return X.obj.p;const k=id[0],n=id.slice(1);return T(k==="d"?X.obj.d[+n>1?1:0]:X.obj[k],{n,z:X.zones[+n]})}

/* ---------- affichage ---------- */
/* les deux personnes de chaque Lieu, côté 1/2 joueurs (photos des cartes) */
const GENS2={hot:["n","c"],com:["f","c"],ent:["f","c"],urb:["n","f"],gar:["c","c"]};
const SPD=window.SPD,bt=(a,v,t,c)=>`<button type="button" data-a="${a}"${v==null?"":` data-v="${v}"`}${c?` class="${c}"`:""}>${t}</button>`;
const rep=(a,v,t,c)=>bt(a,v,nb(t),"rep"+(c?" "+c:""));
const bascule=(a,v,t,on)=>`<button type="button" data-a="${a}" data-v="${v}" aria-pressed="${!!on}">${t}</button>`;
const nombre=(a,i,n,t)=>`<span class="jo-nb"><span>${t}</span><button type="button" data-a="${a}" data-v="${i},-1" aria-label="${T(X.moins,{t})}"${n?"":" disabled"}>−</button><b>${n}</b><button type="button" data-a="${a}" data-v="${i},1" aria-label="${T(X.plus,{t})}">+</button></span>`;
const grille=(a,sel,non)=>`<div class="jo-dis">${[0,1,2].map(z=>`<div><p class="jo-lab">${X.zones[z]}</p><div class="jo-seg">${DIS.filter(d=>Z(d)===z).map(d=>`<button type="button" data-a="${a}" data-v="${d}" aria-pressed="${sel.includes(d)}"${non&&non.includes(d)?" disabled":""}>${d}</button>`).join("")}</div></div>`).join("")}</div>`;
/* Manhattan côté 1/2 joueurs : seulement ce qui est à Jo, les Districts bloqués et les Flics */
function plan(hl){const G=SPD.DG;let h="",leg=[X.plan.jo];DIS.forEach(d=>{const [x,y,w,hh]=G[d],L=S.bat.filter(b=>b.d===d),q=S.bl.includes(d);
  h+=`<rect x="${x}" y="${y}" width="${w}" height="${hh}" class="jp-d z${Z(d)}${q?" q":""}"/><text x="${x+7}" y="${y+19}" class="jp-n">${d}</text>`;
  if(q)h+=`<path d="M${x+w/2-11} ${y+hh/2-9}l22 18m0-18l-22 18" class="jp-x"/>`;
  if(S.fl.includes(d))h+=`<rect x="${x+w-39}" y="${y+5}" width="33" height="17" rx="4" class="jp-f"/><text x="${x+w-22.5}" y="${y+17.5}" class="jp-ft">${SPD.TB.flic}</text>`;
  L.forEach((b,i)=>{const sx=d===1?x+17:x+w/2-34+i*36,sy=d===1?y+28+i*34:y+hh-31,a=actif(b);h+=`<g${a?"":' opacity=".5"'}><rect x="${sx}" y="${sy}" width="32" height="24" rx="3" class="jp-b"/><text x="${sx+16}" y="${sy+17}" class="jp-l">${X.let[b.t]}</text></g>`;
   if(b.g)h+=`<circle cx="${sx-1}" cy="${sy+3}" r="8.5" class="jp-g"/><text x="${sx-1}" y="${sy+7}" class="jp-gt">${X.let.g}</text>`;if(b.b)h+=`<circle cx="${sx+31}" cy="${sy+2}" r="6.5" class="jp-t"/>`});
  if(d===hl)h+=`<rect x="${x+2}" y="${y+2}" width="${w-4}" height="${hh-4}" class="jp-h"/>`});
 const ty=[...new Set(S.bat.map(b=>b.t))];ty.forEach(t=>leg.push(`${X.let[t]} : ${nomT(t)}.`));if(S.bat.some(b=>b.g))leg.push(X.plan.g);if(S.bat.some(b=>b.b))leg.push(X.plan.t);if(S.bat.some(b=>!actif(b)))leg.push(X.plan.i);leg.push(X.plan.q);if(hl)leg.push(X.plan.h);
 return `<figure class="jo-plan"><svg viewBox="-2 -2 658 246" role="img" aria-label="${X.plan.alt}">${h}<rect x="426" y="84" width="228" height="36" rx="4" class="jp-p"/><text x="540" y="108" class="jp-z">Central Park</text>${[117,330,540].map((x,i)=>`<text x="${x}" y="238" class="jp-z">${X.zones[i]}</text>`).join("")}</svg><figcaption>${nb(FR?leg.join(" "):leg.join(" ").replace(/ : /g,": "))}</figcaption></figure>`}
/* la carte Action : Lieu, personnes, actions dans l'ordre */
function laCarte(){if(!S.c)return "";const c=carteN(S.c),l=c.lieu,ge=l==="res"?["n","c","f"]:l==="doc"?["c"]:GENS2[l],p=S.cp.length&&S.cp[S.cp.length-1].l===l&&S.f[0]&&!["lieu","parc"].includes(S.f[0].k)?S.cp[S.cp.length-1].p:-2;
 return `<section class="jo-carte" aria-label="${X.carte}"><div class="jo-c-hd">${X.lieux[l]}<span>${T(X.carteP,{n:c.paquet})}</span></div><div class="jo-c-b"><div class="jo-c-g">${ge.map((g,i)=>`<div${p===i?' class="on"':""}>${SPD.buste(g,i)}${p===i?`<b>${X.ici}</b>`:""}</div>`).join("")}</div><ol>${c.actions.map(a=>`<li>${nb(X.act[a])}</li>`).join("")}</ol></div></section>`}
const consignes=()=>S.li.length?`<ol class="jo-li">${S.li.map(x=>`<li class="${x.n?"non":""}"><b>${nb(X.lt[x.k]||"")}</b>${x.h}</li>`).join("")}</ol>`:"";
function question(){const e=S.f[0],q=(t,r,x)=>`<p class="jo-q">${nb(t)}</p>${x||""}<div class="jo-reps">${r}</div>`;if(!e)return "";
 const oui=(a,d)=>rep(a,"t",X.q.ouiT,"pri")+rep(a,"s",X.q.ouiS)+rep(a,"non",X.q.non);
 switch(e.k){
 case "lieu":{const c=carteN(S.c),l=placesDe(c.lieu).filter(p=>!capoA(c.lieu,p));return q(T(X.q.lieu,{l:X.lieux[c.lieu]}),l.map((p,i)=>rep("lieu",p,c.lieu==="doc"?X.q.libre:X.q.l[p],i?"":"pri")).join("")+rep("lieu","non",l.length>1?X.q.prises:X.q.prise),`<p class="jo-pt">${nb(l.length>1?X.q.lieuP:X.q.lieuP1)}</p>`)}
 case "parc":return q(X.q.parc,rep("parc","oui",X.q.parcO,"pri")+rep("parc","non",X.q.parcN));
 case "bat":return q(T(X.q.bat,{b:nomT(e.t),d:e.d}),oui("bat"),`<p class="jo-pt">${nb(X.q.batP)}</p>`);
 case "d20":return q(T(X.q.d20,{d:e.d}),rep("d20","t",X.q.oui20,"pri")+rep("d20","non",X.q.non),`<p class="jo-pt">${nb(X.q.d20P)}</p>`);
 case "ast":return q(X.q.ast,[20,15,10,5].map(n=>rep("ast",n,T(X.q.astN,{m:arg(n)}))).join("")+rep("ast",0,X.q.astD),`<p class="jo-pt">${nb(S.bo.length?T(X.q.astJ,{l:liste(S.bo.slice().sort((a,b)=>b-a).map(arg))}):X.q.ast0)}</p>`);
 case "emb":return q(X.q.emb,[0,1,2].map(z=>rep("emb",z,X.zones[z])).join(""),`<p class="jo-pt">${nb(X.q.embP)}</p>`);
 case "liv":{const L=planLivres(e),z=zonesLiv();return `<p class="jo-q">${nb(X.q.liv)}</p>${z.length?`<p class="jo-pt">${nb(X.q.livZ)}</p><div class="jo-seg">${z.map(k=>bascule("lz",k,nb(T(X.q.livZb,{z:X.zones[k],l:liste(S.bat.filter(b=>b.g&&Z(b.d)===k).sort(tri).map(nomB))})),e.zo.includes(k))).join("")}</div>`:""}<p class="jo-lab">${nb(L.length?X.q.livL:X.q.liv0)}</p>${L.length?`<ul class="jo-obj">${L.map(x=>`<li><span>${nomObj(x.id)} <b>${arg(x.m)}</b></span>${x.id[0]==="z"?"":bt("lp",x.id,X.q.livP)}</li>`).join("")}</ul>`:""}<div class="jo-reps">${rep("liv",null,X.fait,"pri")}</div>`}
 case "v20":return q(X.q.v20,rep("tv",null,X.q.v20B,"pri"));
 case "tv":{const par=S.cp.map((c,i)=>[c,i]).filter(x=>x[0].l!=="par"&&x[0].l!=="res"),dk=S.dk.reduce((a,b)=>a+b,0);
  return `<p class="jo-q">${nb(X.q.tv)}</p>${par.length||dk?`<details class="jo-ev"${OUV.has("ev")?" open":""} data-d="ev"><summary>${nb(X.q.ev)}</summary>${par.length?`<p class="jo-lab">${nb(T(X.q.evP,{m:arg(5)}))}</p><div class="jo-seg">${par.map(x=>bt("evp",x[1],X.lieux[x[0].l])).join("")}</div>`:""}${dk?`<p class="jo-lab">${nb(X.q.evG)}</p><div class="jo-seg">${bt("evg",1,nb(T(X.q.evGb,{m:arg(1)})))}</div>`:""}</details>`:""}<div class="jo-reps">${rep("tv",null,X.q.tvB,"pri")}${S.basJ?rep("tv",S.basJ===2?1:2,T(X.q.tvR,{n:X.rang[S.basJ===2?0:1]})):rep("tv",1,T(X.q.tvR,{n:X.rang[0]}))+rep("tv",2,T(X.q.tvR,{n:X.rang[1]}))}</div>`}
 case "reg":return `<p class="jo-q">${nb(X.q.reg)}</p><p class="jo-pt">${nb(X.q.regP)}</p><div class="jo-seg">${[...new Set(S.bat.map(b=>b.d))].sort((a,b)=>a-b).map(d=>bascule("rg",d,T(X.district,{d}),e.r.includes(d))).join("")}</div><div class="jo-reps">${rep("reg",null,e.r.length?X.suite:X.q.regN,"pri")}</div>`;
 case "def":return `<p class="jo-q">${nb(T(X.q.def,{d:e.d}))}</p><p class="jo-pt">${nb(X.q.defP)}</p><div class="jo-seg nums">${[5,6,7,8,9,10,11,12,13,14].map(n=>bt("def",n,n)).join("")}</div>`;
 case "cop":return `<p class="jo-q">${nb(X.q.cop)}</p><p class="jo-pt">${nb(X.q.copP)}</p>${grille("cp",e.r.concat(S.fl),S.fl)}<div class="jo-reps">${rep("cop",null,X.suite,"pri")}</div>`;
 case "ctl":{const C=controle(e);return `<p class="jo-q">${nb(X.q.ctl)}</p><p class="jo-pt">${nb(X.q.ctlP)}</p><div class="jo-seg">${dActifs().map(d=>{const b=meilleur(d);return bascule("cm",d,nb(T(b.g?X.q.ctlBg:X.q.ctlB,{d,b:nomT(b.t)})),e.mieux.includes(d))}).join("")}</div><p class="jo-lab">${nb(X.q.ctlZ)}</p><ul class="jo-zo">${C.map(c=>`<li><b>${X.zones[c.z]}</b><span class="jo-nj">${T(X.q.ctlJ,{n:c.n})}</span>${nombre("cv",c.z,e.v[c.z],X.vous)}${nombre("cmf",c.z,e.m[c.z],X.mafieux)}<span class="jo-pa">${nb(T(X.q.ctlR,{j:arg(c.j),v:arg(c.v)}))}</span></li>`).join("")}</ul><div class="jo-reps">${rep("ctl",null,X.q.ctlO,"pri")}</div>`}
 }return ""}
const QUI={tv:"tv",v20:"v20",d20:"m20",reg:"luc",def:"luc",cop:"luc",ctl:"luc",fin:"fin"};
function etape(){const e=S.f[0],li=consignes(),t=X.tit[(e&&e.t&&e.k==="pz"?e.t:QUI[e&&e.k])||"jo"];
 return `<section class="jo-pan" id="jo-etape"><h2>${nb(t)}</h2><p class="jo-ou">${nb(T(e&&(e.k==="v20"||e.k==="d20")?X.m1920:X.ou,{a:S.ac,m:S.ma,n:MANCHES[S.ac]}))}</p>${li}${S.att?`<div class="jo-reps">${rep("ok",null,X.q.okT,"pri")}</div>`:question()}<p class="jo-pied">${H.length?bt("retour",null,"← "+X.retour,"lien"):""}</p></section>`}
const OUV=new Set();
function table(){const c=(k,v)=>`<div><dt>${X.tb[k]}</dt><dd>${v}</dd></div>`,hl=S.f[0]&&["bat","d20","def"].includes(S.f[0].k)?S.f[0].d:null;
 return `<section class="jo-pan"><h2>${X.tb.t}</h2>${plan(hl)}<dl class="jo-dl">${c("ca",arg(S.ca))}${c("no",S.no)}${c("fu",S.fu)}${c("ga",S.ga)}${c("dk",S.dk.some(n=>n)?[0,1,2].filter(z=>S.dk[z]).map(z=>`${X.zones[z]} ${S.dk[z]}`).join(", "):0)}${c("cs",S.cs)}${c("bo",S.bo.length)}${c("tv",S.tv)}</dl>
 <div class="jo-niv">${NIV.map(k=>`<div class="n-${k}"><b>${X.niv[k]}</b><span aria-label="${T(X.niveau,{n:S.niv[k]})}">${[1,2,3,4,5].map(i=>`<i class="${i===S.niv[k]?"on":""}">${i}</i>`).join("")}</span><em>×${valNiv(k)}</em></div>`).join("")}</div>
 <details data-d="cor"${OUV.has("cor")?" open":""}><summary>${nb(X.cor.t)}</summary><p class="jo-pt">${nb(X.cor.p)}</p><div class="jo-cor">${[["ca",X.tb.ca,5],["no",X.tb.no],["fu",X.tb.fu],["ga",X.tb.ga],["cs",X.tb.cs],["tv",X.tb.tv]].map(x=>nombre("cor",x[0],S[x[0]],x[1])).join("")}${NIV.map(k=>nombre("cor",k,S.niv[k],X.niv[k])).join("")}${[0,1,2].map(z=>nombre("cor","dk"+z,S.dk[z],T(X.cor.dk,{z:X.zones[z]}))).join("")}</div>
 ${S.bat.length?`<p class="jo-lab">${X.cor.b}</p><ul class="jo-bt">${S.bat.map((b,i)=>`<li><b>${nomB(b)}</b><span class="jo-seg">${bascule("cb",i+",g",X.cor.g,b.g)}${b.t==="D"?"":bascule("cb",i+",b",X.cor.tn,b.b)}${bt("cb",i+",x",X.cor.x)}</span></li>`).join("")}</ul>`:""}<p class="jo-lab">${X.cor.f}</p>${grille("cf",S.fl)}</details></section>`}
function rappels(){return `<section class="jo-pan"><h2>${X.rap.t}</h2>${X.rap.l.map((r,i)=>`<details data-d="r${i}"${OUV.has("r"+i)?" open":""}><summary>${nb(r[0])}</summary><ul>${r[1].map(x=>`<li>${nb(x)}</li>`).join("")}</ul></details>`).join("")}<p class="jo-pied">${S.conf?`${nb(X.confP)} ${bt("oui",null,X.confO,"pri")} ${bt("nonf",null,X.confN)}`:bt("finir",null,X.finir,"lien")}</p></section>`}
function depart(){P=P||{di:"gan",bl:[],fl:[]};const n=z=>P.bl.filter(d=>Z(d)===z).length,okB=n(0)===2&&n(1)===2&&n(2)===1;
 return `<div class="jo-grille dep"><section class="jo-pan"><h2>${X.dep.t}</h2><p class="jo-lab">${X.dep.di}</p><div class="jo-seg col">${["gat","gan","con","mur"].map(k=>bascule("di",k,`<b>${X.dif[k][0]}</b> ${nb(X.dif[k][1])}`,P.di===k)).join("")}</div><p class="jo-lab">${nb(X.dep.bl)}</p>${grille("bl",P.bl)}<p class="jo-pt">${nb(X.dep.blP)}</p><p class="jo-lab">${nb(X.dep.fl)}</p>${grille("fl",P.fl)}<p class="jo-pt">${nb(X.dep.flP)}</p><p class="jo-go"><button type="button" class="pri big" data-a="go"${okB?"":" disabled"}>${X.dep.go}</button></p>${okB?"":`<p class="jo-pt">${nb(X.dep.goP)}</p>`}</section>
 <section class="jo-pan"><h2>${X.prep.t}</h2><ol class="jo-prep">${X.prep.l.map(x=>`<li>${nb(x)}</li>`).join("")}</ol></section></div>`}
function fin(){const s=score(),v=S.sv,n=v===""||v==null?null:+v;return `<div class="jo-grille dep"><section class="jo-pan" id="jo-etape"><h2>${nb(X.tit.fin)}</h2><dl class="jo-dl un"><div><dt>${X.fin.ca}</dt><dd>${arg(s.ca)}</dd></div><div><dt>${X.fin.bt}</dt><dd>${arg(s.bt)}</dd></div><div><dt>${X.fin.bo}</dt><dd>${arg(s.bo)}</dd></div><div><dt>${X.fin.tv}</dt><dd>${arg(s.tv)}</dd></div><div class="tot"><dt>${X.fin.t}</dt><dd>${arg(s.t)}</dd></div></dl>
 <p class="jo-lab"><label for="jo-sv">${nb(X.fin.v)}</label></p><p class="jo-sv"><input id="jo-sv" type="number" min="0" inputmode="numeric" value="${n==null?"":n}"></p><p class="jo-q" id="jo-verdict" aria-live="polite">${verdict()}</p><p class="jo-pt">${nb(X.fin.p)}</p><p class="jo-pied">${H.length?bt("retour",null,"← "+X.retour,"lien"):""}</p></section><div><div data-lrmp-soutien="partie"></div><p class="jo-go"><button type="button" class="pri big" data-a="oui">${X.nouvelle}</button></p></div></div>`}
function verdict(){const s=score(),v=S.sv;if(v===""||v==null)return "";return nb(T(+v>s.t?X.fin.g:+v===s.t?X.fin.e:X.fin.d,{n:arg(Math.abs(+v-s.t))}))}
function rendre(){const fi=S.on&&S.f[0]&&S.f[0].k==="fin"&&!S.att;racine.classList.toggle("jeu",!!S.on);
 racine.innerHTML=`<h1>${X.t}</h1>${S.on?"":`<p class="chapo">${nb(X.chapo)}</p>`}`+(!S.on?depart():fi?fin():`<div class="jo-grille jeu"><div class="jo-a">${etape()}</div><div class="jo-b">${laCarte()}</div><div class="jo-r">${rappels()}</div><aside class="jo-c">${table()}</aside></div>`)}
function vue(){const e=document.getElementById("jo-etape");if(!e||!racine.offsetParent)return;const r=e.getBoundingClientRect();if(r.top<100||r.top>innerHeight-200)scrollTo({top:scrollY+r.top-130})}
/* après une réponse : tout ce qui se règle seul, puis la prochaine question ; les consignes de la fin du tour de Jo restent affichées avant de vous rendre la main */
function suite(){avance();const e=S.f[0];S.att=S.li.length&&e&&["pz","fin"].includes(e.k)?1:0}
const EDIT={lz(v){const e=S.f[0],z=+v;e.zo=e.zo.includes(z)?e.zo.filter(x=>x!==z):e.zo.concat(z)},lp(v){if(v==="p")S.f[0].pc=1;else S.pris[v]=1},
 rg(v){bas(S.f[0],"r",+v)},cp(v){bas(S.f[0],"r",+v)},cm(v){bas(S.f[0],"mieux",+v)},cv(v){pas(S.f[0].v,v,0,6)},cmf(v){pas(S.f[0].m,v,0,6)},
 evp(v){S.cp[+v].l="par";S.ca+=5},evg(){S.ca+=1},
 cor(v){const [k,n]=v.split(",");if(NIV.includes(k))S.niv[k]=Math.max(1,Math.min(5,S.niv[k]+ +n));else if(k.startsWith("dk"))S.dk[k[2]]=Math.max(0,S.dk[k[2]]+ +n);else S[k]=Math.max(0,S[k]+ +n)},
 cb(v){const [i,k]=v.split(","),b=S.bat[+i];if(k==="x"){S.bat.splice(+i,1);if(b.t==="D")S.fu=0}else if(k==="g"){b.g=b.g?0:1;S.ga=Math.max(0,S.ga+(b.g?-1:1))}else b.b=b.b?0:1},
 cf(v){bas(S,"fl",+v)}};
function bas(o,k,d){o[k]=o[k].includes(d)?o[k].filter(x=>x!==d):o[k].concat(d)}
function pas(t,v,a,b){const [i,n]=v.split(",").map(Number);t[i]=Math.max(a,Math.min(b,t[i]+n))}
function agir(a,v){
 if(a==="di"){P.di=v;return rendre()}
 if(a==="bl"||a==="fl"){const d=+v;if(a==="bl"&&!P.bl.includes(d)&&P.bl.filter(x=>Z(x)===Z(d)).length>=[2,2,1][Z(d)])P.bl=P.bl.filter(x=>x!==P.bl.filter(y=>Z(y)===Z(d))[0]);bas(P,a,d);return rendre()}
 if(a==="go"){commencer();suite();sauver();rendre();return vue()}
 if(a==="finir"||a==="nonf"){S.conf=a==="finir"?1:0;return rendre()}
 if(a==="oui"){S=vide();H=[];P=null;sauver();rendre();return scrollTo(0,0)}
 if(a==="retour"){if(H.length)S=JSON.parse(H.pop());sauver();rendre();return vue()}
 noter();S.conf=0;
 if(EDIT[a]){EDIT[a](v);sauver();return rendre()}
 S.li=[];S.att=0;if(a==="ok"){if(S.f[0]&&S.f[0].k==="pz"){S.f.shift();suite()}}else{repondre(a,v);suite()}
 sauver();rendre();vue()}
racine.addEventListener("click",ev=>{const b=ev.target.closest("button[data-a]");if(!b||b.disabled)return;const a=b.dataset.a,v=b.dataset.v;agir(a,v);
 const n=racine.querySelector(`button[data-a="${a}"]${v==null?"":`[data-v="${CSS.escape(v)}"]`}`);if(n&&!n.disabled)n.focus({preventScroll:true})});
racine.addEventListener("input",ev=>{if(ev.target.id==="jo-sv"){S.sv=ev.target.value;sauver();document.getElementById("jo-verdict").textContent=verdict()}});
racine.addEventListener("toggle",ev=>{const d=ev.target;if(d.dataset&&d.dataset.d){if(d.open)OUV.add(d.dataset.d);else OUV.delete(d.dataset.d)}},true);
window.JO_TEST={get S(){return S},score};
rendre();
})();
