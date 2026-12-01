const EXPL={
ui:{ecran:'Écran {n} sur {t}',precedent:'Précédent',suivant:'Suivant',voirPlus:'Pour plus tard',voirAide:'Afficher l\'aide-mémoire',debut:'Revenir au début',
  aide:'Aide-mémoire',aideTitre:'Résumé de ce que fait chaque personnage',plus:'Pour plus tard',plusTitre:'Gardez-le pour plus tard',
  plusIntro:'Inutile d\'en parler avant le premier tour. Expliquez chaque point quand la partie le rencontre.',
  pleinEcran:'Plein écran',fleches:'Flèches du clavier pour avancer.',dire:'À dire',piege:'Piège à signaler'},
ecrans:[
{t:'Puerto Rico en une phrase',
 dire:'« Vous êtes à la tête d\'une exploitation agricole : vous plantez, vous recrutez des ouvriers, vous produisez des marchandises que vous pourrez vendre ou expédier, afin de gagner des points de victoire. Celui qui a le plus de points de victoire à la fin l\'emporte. Il y a trois moyens d\'en gagner : en expédiant vos marchandises sur des navires ; ou bien en construisant des bâtiments ; ou bien encore en construisant les grands bâtiments, qui vous donnent des points de victoire en bonus en fin de partie. Et sachez une chose : à un moment de la partie, les marchandises que vous n\'aurez pas réussi à expédier, vous les perdrez presque toutes… je vous dirai quand. »',
 html:`<h3>Comment gagner ?</h3><div class="trio"><div><h3>Expédier</h3><p>1 PV par baril de marchandise chargé sur un navire.</p></div><div><h3>Construire</h3><p>Les PV imprimés sur vos bâtiments.</p></div><div><h3>Grands bâtiments</h3><p>Un bonus s'ils sont occupés à la fin de la partie.</p></div></div>`},
{t:'Votre plateau joueur : votre domaine',
 dire:'« Devant vous, votre plateau Domaine. En haut, les Parcelles : c\'est là que vous poserez vos plantations et vos Carrières. En bas, la Ville : c\'est là que vous poserez vos bâtiments. Le Portrait, lui, accueille vos Pesos, vos barils et les ouvriers qui n\'ont pas de place. Maintenant, regardez les demi-cercles sur les tuiles : chacun accueille un ouvrier. Et retenez bien ceci : une tuile sans ouvrier ne fonctionne pas. Eh oui, une plantation ne se récolte pas toute seule, et les bâtiments ont besoin d\'employés pour tourner. »',
 html:`<div class="trio"><div><h3>Parcelles</h3><p>12 cases, en haut : plantations et Carrières.</p></div><div><h3>Ville</h3><p>12 cases, en bas : bâtiments.</p></div><div><h3>Portrait</h3><p>Vos Pesos, vos barils, vos ouvriers sans place.</p></div></div>
 <p class="big1">Une tuile avec au moins 1 ouvrier est occupée.<br>Seules les tuiles occupées fonctionnent.</p>`},
{t:'Un tour : choisir un personnage',
 dire:'« Le cœur du jeu tient en une seule règle. À votre tour, vous allez choisir un personnage, en prenant sa carte Personnage. Le premier à choisir, c\'est le joueur qui a la carte Gouverneur, l\'équivalent de la carte premier joueur. Le personnage que vous choisissez permet à tout le monde de faire son action, mais vous qui l\'avez choisi, vous aurez un privilège en plus. Puis ce sera au tour du joueur suivant de choisir un personnage parmi ceux qui restent, et ainsi de suite : un personnage chacun. Quand tout le monde a choisi, le tour est fini : on pose 1 Peso sur chaque personnage que personne n\'a pris… et celui qui le choisira plus tard empochera ces Pesos. Puis la carte Gouverneur passe au joueur de gauche. »',
 html:`<div class="flow ligne"><div>Choisir un personnage<small>obligatoire</small></div><span aria-hidden="true">→</span><div>Vous agissez en premier<small>avec le privilège</small></div><span aria-hidden="true">→</span><div>Les autres agissent<small>sens horaire, sans privilège</small></div></div>
 <div class="duo"><div><h3>Faire l'action est facultatif</h3><p>Sauf l'action du Capitaine, un personnage un peu particulier.</p></div><div><h3>Fin du tour</h3><p>1 Peso sur chaque personnage non choisi. La carte Gouverneur passe à gauche.</p></div></div>`,
 pl:'Petit piège à signaler',
 piege:'Chaque phase commence par celui qui a choisi le personnage, pas par le Gouverneur. Le Gouverneur choisit seulement son personnage en premier.'},
{t:'Planter et recruter',
 dire:'« Commençons par les deux personnages qui font grandir votre domaine. Avec le Paysan, chacun pourra prendre une des plantations visibles et la poser sur une de ses Parcelles. Son privilège : il peut prendre une Carrière à la place. Les Carrières, vous le verrez, font baisser le prix de construction des bâtiments. Avec le Recruteur, vous l\'aurez deviné, vous pourrez recruter des ouvriers : il en prend d\'abord un dans la réserve, c\'est son privilège, puis on se partage ceux du Registre, un par un, en commençant par lui. Sachez que c\'est aussi le seul moment où vous pourrez déplacer vos ouvriers d\'une tuile à une autre. »',
 html:`<div class="duo"><div><h3>Paysan</h3><p>Une plantation visible chacun. Privilège : une Carrière à la place.</p></div><div><h3>Recruteur</h3><p>Privilège : 1 ouvrier de la réserve. Puis le Registre, un ouvrier à la fois. Chacun pose et déplace ses ouvriers.</p></div></div>`,
 pl:'Attention',
 piege:'Une nouvelle tuile arrive sans ouvrier : elle ne fonctionnera qu\'une fois occupée, lors d\'une phase du Recruteur.'},
{t:'Produire',
 dire:'« Avec le Producteur, tout le monde produit. Il y a cinq marchandises : le Maïs, les Fruits, le Sucre, le Tabac et le Café. Pour le Maïs, c\'est simple : une plantation occupée, et vous recevez un baril. Pour les quatre autres, il vous faudra en plus le bâtiment qui transforme la récolte, avec un ouvrier dedans. Eh oui, le Café ne se torréfie pas tout seul. Le privilège du Producteur : produire un baril de plus d\'une marchandise qu\'il aura produite ce tour. Mais méfiez-vous : c\'est le personnage le plus risqué, parce qu\'il aide souvent davantage les autres que celui qui le prend. »',
 html:`<div class="duo"><div><h3>Maïs</h3><p>Une plantation occupée suffit : 1 baril.</p></div><div><h3>Fruits, Sucre, Tabac, Café</h3><p>Une plantation occupée et une place occupée dans le bâtiment du même type.</p></div></div>
 <p>Privilège : 1 baril de plus, d'une marchandise que le Producteur a produite.</p>`,
 pl:'Petit piège à signaler',
 piege:'Un bâtiment construit mais sans ouvrier ne produit rien. Et sans son bâtiment, une plantation de Fruits, de Sucre, de Tabac ou de Café ne donne rien non plus.'},
{t:'Construire',
 dire:'« Avec le Bâtisseur, chacun pourra acheter un bâtiment et le poser dans sa Ville. Son privilège : il le paie 1 Peso de moins. Vous vous souvenez des Carrières du Paysan ? Eh bien, chaque Carrière occupée fait encore baisser le prix. Il y a deux familles de bâtiments : ceux qui transforment vos récoltes, dont on vient de parler, et les bâtiments beiges, qui changent une règle à votre avantage. Ceux-là, on lira leur tuile ensemble au premier achat. Et sachez que chaque bâtiment vous rapportera des points de victoire à la fin de la partie. »',
 html:`<div class="trio"><div><h3>Privilège</h3><p>Le Bâtisseur paie 1 Peso de moins.</p></div><div><h3>Carrières</h3><p>Chaque Carrière occupée fait encore baisser le prix.</p></div><div><h3>Points de victoire</h3><p>Imprimés en haut à droite de la tuile.</p></div></div>`,
 pl:'Attention',
 piege:'Un bâtiment arrive sans ouvrier, et vous ne pouvez jamais avoir deux fois le même. Ses PV, eux, comptent à la fin même s\'il est resté vide.'},
{t:'Vendre',
 dire:'« Pour acheter tout ça, il vous faudra des Pesos. Avec le Marchand, chacun pourra vendre un baril, un seul, à la Maison de Commerce. Chaque marchandise a son prix : le Maïs ne rapporte rien, le Café rapporte 4 Pesos. Le privilège du Marchand : 1 Peso de plus sur sa vente. La petite chose coquine : la Maison de Commerce n\'a que quatre places, et elle ne prend jamais deux barils du même type. Si votre voisin y vend son Tabac avant vous, le vôtre vous reste sur les bras. Et si vous voulez juste des Pesos sans aider personne, il y a l\'Aventurier : 1 Peso pour vous, et rien pour les autres. »',
 html:`<ul class="tags"><li>Prix de vente, en Pesos :</li><li>Maïs <b>0</b></li><li>Fruits <b>1</b></li><li>Sucre <b>2</b></li><li>Tabac <b>3</b></li><li>Café <b>4</b></li></ul>
 <div class="trio"><div><h3>Maison de Commerce</h3><p>4 places. Jamais deux barils du même type, sauf avec un bâtiment qui permet de contourner cette interdiction.</p></div><div><h3>Privilège</h3><p>Le Marchand gagne 1 Peso de plus.</p></div><div><h3>Aventurier</h3><p>1 Peso pour celui qui le prend, rien pour les autres. Absent à 3 joueurs.</p></div></div>`,
 pl:'Petit rappel',
 piege:'La Maison de Commerce ne se vide que lorsqu\'elle est pleine. Sinon, ses barils restent, et bloquent leur type pour la prochaine fois.'},
{t:'Expédier',
 dire:'« Et maintenant, le personnage qui rapporte des points de victoire : le Capitaine. Chacun, à tour de rôle, charge ses barils sur les navires : 1 point de victoire par baril chargé, peu importe la marchandise. Et ça tourne autour de la table, tant que quelqu\'un peut encore charger. Le privilège du Capitaine : 1 point de victoire de plus, une seule fois. Mais attention, ici, rien n\'est facultatif : si vous pouvez charger, vous devez charger. Même si vous comptiez vendre ce Café au prochain Marchand. Eh oui, le Capitaine n\'attend pas. »',
 html:`<ol class="steps"><li>Si vous pouvez charger, vous <b>devez</b> charger.</li><li>Un seul type de marchandise à chaque fois, et le maximum possible.</li><li>Un navire ne transporte qu'un type, et deux navires jamais le même.</li></ol>
 <p>1 PV par baril chargé, quelle que soit la marchandise. Privilège : 1 PV de plus, une seule fois dans la phase.</p>`,
 pl:'Petit piège à signaler',
 piege:'Le navire de Tabac est plein ? Vous n\'ouvrez pas un autre navire pour le Tabac : deux navires ne transportent jamais le même type.'},
{t:'Ce que vous gardez',
 dire:'« Chose que je ne vous ai pas encore dite… Vous vous souvenez, je vous avais prévenus que vous perdriez presque toutes les marchandises que vous n\'auriez pas expédiées ? Eh bien, c\'est maintenant. Quand plus personne ne peut charger, chacun ne garde qu\'un seul baril, celui de son choix. Tout le reste retourne à la réserve. Rassurez-vous, il existe des Entrepôts pour en garder davantage, et le reste du temps, vous pouvez avoir autant de barils que vous voulez. Mais retenez-le : si un voisin choisit le Capitaine au mauvais moment pour vous, c\'est presque toute votre récolte qui s\'envole. »',
 html:`<div class="trio"><div><h3>1 seul baril</h3><p>Chacun garde 1 baril de son choix. Le reste retourne à la réserve.</p></div><div><h3>Entrepôts</h3><p>Ils permettent de garder en plus tous les barils d'un ou plusieurs types.</p></div><div><h3>Navires</h3><p>Les navires pleins sont vidés. Les autres gardent leur cargaison et leur type.</p></div></div>`,
 pl:'Attention',
 piege:'Un Entrepôt ne dispense jamais de charger : on charge d\'abord, on stocke ensuite.'},
{t:'La fin de la partie',
 dire:'« La partie dure une quinzaine de tours, et trois événements peuvent en annoncer la fin : il n\'y a plus assez d\'ouvriers pour remplir le Registre ; ou bien un joueur a rempli les 12 cases de sa Ville ; ou bien encore le dernier jeton de points de victoire a été pris. Mais la partie ne s\'arrête pas sur-le-champ : on termine toujours le tour en cours. Ensuite, on compte : vos jetons, les points imprimés sur vos bâtiments, et le bonus de vos grands bâtiments… à condition qu\'ils soient occupés. »',
 html:`<div class="trio"><div><h3>Ouvriers</h3><p>Plus assez d'ouvriers pour remplir le Registre.</p></div><div><h3>Ville pleine</h3><p>Un joueur a rempli ses 12 cases Ville.</p></div><div><h3>Jetons PV</h3><p>Le dernier jeton PV est pris.</p></div></div>
 <p>On termine toujours le tour en cours. Votre score est égal à vos jetons PV, plus les PV de vos bâtiments, plus le bonus de vos grands bâtiments occupés. Égalité : le plus de Pesos et de barils.</p>`}],
plus:[
['Les plantations défaussées, puis révélées','À la fin de la première phase du Paysan.'],
['Le remplissage du Registre','À la fin de la première phase du Recruteur.'],
['Combien de barils vous produisez (le plus petit des deux nombres)','Au premier Producteur où quelqu\'un a un bâtiment de production.'],
['Les bâtiments beiges','Au premier achat : on lit la tuile ensemble.'],
['Le plafond des Carrières selon la rangée du bâtiment','Au premier achat avec une Carrière occupée.'],
['Quel navire vide choisir','Au premier Capitaine.'],
['Les grands bâtiments et leurs bonus','Quand un joueur approche des 10 Pesos.'],
['Une marchandise épuisée','Quand la réserve d\'un type se vide.'],
['La partie à deux et les extensions','Seulement si vous y jouez.']],
aide:`<div><h3>Un tour</h3><ul><li>Chacun choisit un personnage, le Gouverneur en premier.</li><li>Tout le monde fait l'action ; celui qui a choisi agit en premier, avec le privilège.</li><li>Fin du tour : 1 Peso sur chaque personnage non choisi, la carte Gouverneur passe à gauche.</li></ul></div>
<div><h3>Paysan · Recruteur</h3><ul><li><b>Paysan</b> : 1 plantation chacun ; une Carrière à la place pour lui.</li><li><b>Recruteur</b> : 1 ouvrier de la réserve pour lui, puis le Registre à tour de rôle ; chacun pose et déplace ses ouvriers.</li></ul></div>
<div><h3>Producteur</h3><ul><li>Maïs : plantation occupée. Les autres : plantation et bâtiment occupés.</li><li>1 baril de plus pour lui.</li></ul></div>
<div><h3>Bâtisseur</h3><ul><li>1 bâtiment chacun, jamais deux fois le même.</li><li>1 Peso de moins pour lui, et 1 de moins par Carrière occupée (plafond selon la rangée).</li></ul></div>
<div><h3>Marchand · Aventurier</h3><ul><li><b>Marchand</b> : 1 vente chacun, 1 Peso de plus pour lui ; 4 places, pas de doublon.</li><li><b>Aventurier</b> : 1 Peso pour lui, rien pour les autres.</li></ul></div>
<div><h3>Capitaine</h3><ul><li>Charger est obligatoire : 1 PV par baril, 1 PV de plus pour lui.</li><li>Puis chacun garde 1 baril, plus ceux de ses Entrepôts.</li></ul></div>
<div><h3>Fin de partie</h3><ul><li>Registre impossible à remplir, Ville pleine ou dernier jeton PV : on termine le tour.</li><li>Jetons PV + PV des bâtiments + bonus des grands bâtiments occupés.</li></ul></div>`
};
