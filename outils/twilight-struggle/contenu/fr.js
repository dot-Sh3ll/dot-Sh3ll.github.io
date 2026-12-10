/* Twilight Struggle : guide de stratégie générale de Paul Moussard (document du 08/07/2024), en français.
   Une partie = un onglet. Vouvoiement, pas de point-virgule. Noms de cartes : anglais en gras, français à côté. */
const GUIDE = {
intro: "Ce guide ne reprend pas les règles. Il rassemble des repères de stratégie générale, du placement de départ jusqu'au réalignement, pour vous aider à faire les bons choix dès vos premières parties.",
calc: {
  net: "Bonus net", ops: "Valeur en Ops", dec: ",", pc: "&nbsp;%",
  auMoins: "Au moins {n} point{s}",
  note: "Chaque Op est un jet de réalignement. Les chances supposent que le bonus net reste le même d'un jet à l'autre.",
  tNet: "Bonus net", tLigne: "Au moins {n}"
},
parties: [
{id: "depart", onglet: "Placement et tour 1", titre: "Le placement de départ et le tour 1", html: `
<h2>La distribution d'influence initiale</h2>
<div class="camps">
  <div class="camp urss"><h3>Joueur URSS</h3><p>3 en Allemagne de l'Est (RDA), 4 en Autriche et 2 en Yougoslavie.</p></div>
  <div class="camp us"><h3>Joueur US</h3><p>4 en Allemagne de l'Ouest (RFA) et 3 en Italie.</p><p>Si vous avez le Plan Marshall en main : 3 en RFA, 2 en Italie, 1 en Grèce et 1 en Turquie.</p></div>
</div>
<h2>La meilleure carte pour la phase « Premier évènement » du tour 1</h2>
<div class="camps">
  <div class="camp urss"><h3>Joueur URSS</h3><ul class="cartes">
    <li><b>Red Scare/Purge</b> <span>(Peur rouge/Purge)</span></li>
    <li><b>Suez Crisis</b> <span>(Crise de Suez)</span></li>
    <li><b>Arab-Israeli War</b> <span>(Guerre israélo-arabe)</span></li>
    <li><b>Socialist Governments</b> <span>(Gouvernements socialistes)</span></li>
    <li><b>Vietnam Revolts</b> <span>(Le Vietnam se révolte)</span></li></ul></div>
  <div class="camp us"><h3>Joueur US</h3><ul class="cartes">
    <li><b>Marshall Plan</b> <span>(Plan Marshall)</span></li></ul></div>
</div>
<h2>Les pays intéressants à cibler au tour 1</h2>
<div class="camps">
  <div class="camp urss"><h3>Joueur URSS</h3><p>Un coup d'État en Iran ou en Italie. L'Iran est l'idéal, car il vous ouvre la route de l'Inde et vous permet de sécuriser l'Asie.</p></div>
  <div class="camp us"><h3>Joueur US</h3><ul>
    <li>Sécurisez Israël par le Liban ou la Jordanie.</li>
    <li>Traversez l'Égypte pour atteindre le Liban avant Nasser.</li>
    <li>Allez vers la Thaïlande, en passant par la Malaisie.</li>
    <li>Consolidez la Corée du Sud.</li>
    <li>Prenez la Grèce et la Turquie avant l'URSS.</li></ul></div>
</div>`},

{id: "cartes", onglet: "Cartes et espace", titre: "Le mélange des cartes et la course à l'espace", html: `
<h2>Quand les cartes reviennent-elles ?</h2>
<p>Savoir quand une carte reviendra vous aide à décider s'il vaut mieux la jouer, la défausser ou l'envoyer dans l'espace.</p>
<ul>
  <li>Les cartes jouées et défaussées aux tours 1 et 2 seront repiochées entre les tours 3 et 7.</li>
  <li>Celles des tours 3 à 6 ne seront pas repiochées avant les tours 7 à 10.</li>
  <li>Celles du tour 7 ne seront probablement pas repiochées, ou alors au tour 10.</li>
</ul>
<ul>
  <li>Les cartes Début de guerre seront toutes piochées entre les tours 1 et 3.</li>
  <li>Les cartes Milieu de guerre sont mélangées au paquet au tour 4, et seront toutes piochées entre les tours 4 et 7.</li>
  <li>Les cartes Fin de guerre sont mélangées au paquet au tour 8, et seront piochées entre les tours 8 et 10.</li>
</ul>
<div class="encadre"><b>À retenir !</b> Si vous voulez défausser une carte de votre adversaire, faites-le plutôt aux tours 3 et 7.</div>

<h2>La course à l'espace : quelles cartes envoyer sur la Lune ?</h2>
<p>Les cartes que vous voulez envoyer dans l'espace sont celles :</p>
<ul>
  <li>qui provoqueraient un DEFCON suicide,</li>
  <li>qui donneraient à votre adversaire l'accès à un pays,</li>
  <li>qui vous retireraient l'accès à une région,</li>
  <li>dont la valeur en Ops ne compense pas les dégâts de l'évènement,</li>
  <li>et sinon, une carte récurrente dont l'évènement adverse est pénible.</li>
</ul>
<div class="camps">
  <div class="camp urss"><h3>Joueur URSS</h3>
    <h4>En priorité, à cause du risque de DEFCON suicide</h4><ul class="cartes">
    <li><b>CIA Created</b> <span>(Création de la CIA)</span></li>
    <li><b>Grain Sales to Soviets</b> <span>(Vente de céréales aux Soviétiques)</span></li>
    <li><b>Star Wars</b> <span>(La guerre des étoiles)</span></li>
    <li><b>Tear Down this Wall</b> <span>(Abattez ce mur)</span></li></ul>
    <h4>Ensuite</h4><ul class="cartes">
    <li><b>East European Unrest</b> <span>(Agitation en Europe de l'Est)</span></li>
    <li><b>Five Year Plan</b> <span>(Plan quinquennal)</span></li>
    <li><b>NORAD</b></li>
    <li><b>Special Relationship</b> <span>(Relation spéciale)</span></li>
    <li><b>Alliance for Progress</b> <span>(Alliance pour le progrès)</span></li>
    <li><b>Bear Trap</b> <span>(Piège à ours)</span></li>
    <li><b>Colonial Rear Guards</b> <span>(Arrière-gardes coloniales)</span></li>
    <li><b>John Paul II Elected Pope</b> <span>(Jean-Paul II élu pape)</span></li>
    <li><b>Our Man in Tehran</b> <span>(Notre agent à Téhéran)</span></li>
    <li><b>Puppet Governments</b> <span>(Gouvernements fantoches)</span></li>
    <li><b>The Voice of America</b> <span>(La Voix de l'Amérique)</span></li>
    <li><b>Ussuri River Skirmish</b> <span>(Escarmouche sur l'Oussouri)</span></li>
    <li><b>AWACS Sale to Saudis</b> <span>(Vente d'AWACS aux Saoudiens)</span></li>
    <li><b>Solidarity</b> <span>(Solidarność)</span></li></ul></div>
  <div class="camp us"><h3>Joueur US</h3>
    <h4>En priorité, à cause du risque de DEFCON suicide</h4><ul class="cartes">
    <li><b>Lone Gunman</b> <span>(Tireur isolé)</span></li>
    <li><b>We Will Bury You</b> <span>(Nous vous enterrerons)</span></li>
    <li><b>Ortega Elected in Nicaragua</b> <span>(Ortega élu au Nicaragua)</span></li></ul>
    <h4>Ensuite</h4><ul class="cartes">
    <li><b>Decolonization</b> <span>(Décolonisation)</span></li>
    <li><b>De-Stalinization</b> <span>(Déstalinisation)</span></li>
    <li><b>Fidel</b></li>
    <li><b>Socialist Governments</b> <span>(Gouvernements socialistes)</span></li>
    <li><b>Liberation Theology</b> <span>(Théologie de la libération)</span></li>
    <li><b>Muslim Revolution</b> <span>(Révolution islamique)</span></li>
    <li><b>OPEC</b> <span>(OPEP)</span></li>
    <li><b>Quagmire</b> <span>(Bourbier)</span></li>
    <li><b>South African Unrest</b> <span>(Agitation en Afrique du Sud)</span></li>
    <li><b>Glasnost</b></li>
    <li><b>Iranian Hostage Crisis</b> <span>(Crise iranienne des otages)</span></li>
    <li><b>The Reformer</b> <span>(Le réformateur)</span></li></ul></div>
</div>`},

{id: "fin-de-tour", onglet: "Fin de tour", titre: "L'AR7, ou la dernière action du tour", html: `
<p>AR désigne un tour d'action (<i>Action Round</i>). L'AR1 est le premier du tour, l'AR7 le dernier (le sixième aux tours 1 à 3). Ce que vous faites en dernier pèse lourd, car votre adversaire ne pourra répondre qu'au tour suivant !</p>
<h3>Casser le contrôle de l'URSS</h3>
<p>Une stratégie consiste à briser le contrôle d'un pays sensible où l'URSS a toute l'influence, de préférence sur un continent où elle a la domination ou le contrôle. À l'AR1 du tour suivant, le joueur URSS devra alors choisir. Soit il fait un coup d'État pour faire baisser le DEFCON et bloquer le joueur US, au risque de lui laisser reprendre le contrôle d'un pays sensible important. Soit il reprend le contrôle du pays sensible qu'il vient de perdre, mais il laisse la porte ouverte à un coup d'État US.</p>
<h3>Investir dans un pays non sensible</h3>
<p>Certains pays, comme la Colombie, donnent accès à d'autres pays plus intéressants, dont le contrôle est souvent disputé. Si le joueur US prend un pays de ce genre à l'AR7, il est sûr d'en profiter au moins jusqu'à la phase de premier évènement du tour suivant.</p>
<div class="encadre rouge"><b>La riposte de l'URSS à l'AR1 du tour suivant</b><p>La meilleure option du joueur URSS est de jouer, pour leur valeur en Ops, des cartes US dont l'évènement fait baisser le DEFCON. Il fait ainsi d'une pierre deux coups : il augmente son influence dans un pays tout en empêchant le joueur US de faire un coup d'État.</p></div>`},

{id: "realignement", onglet: "Réalignement", titre: "Le réalignement", html: `
<p>Le calculateur donne vos chances de retirer au moins 1, 2, 3, 4 ou 5 points d'influence, selon votre bonus net et la valeur en Ops de la carte jouée. Par exemple, si le pays que vous voulez réaligner vous donne un modificateur de −1 et que vous jouez une carte de 3 Ops, choisissez « −1 » et « 3 ».</p>
<div class="encadre"><b>Petit rappel</b><p>Le bonus net, ce sont vos modificateurs moins ceux de votre adversaire. Chacun compte +1 par pays adjacent qu'il contrôle, +1 s'il a plus d'influence que l'autre dans le pays visé et +1 si sa superpuissance est adjacente au pays.</p></div>
<div class="calc" id="calc"></div>
<details class="tables"><summary>Voir tous les tableaux</summary><div class="tabs" id="tables"></div></details>

<h2>Quelques pays clés à réaligner</h2>
<div class="fiche">
<h3>Cuba</h3><p>Si les US la réalignent, l'URSS aura du mal à s'installer en Amérique du Nord.</p>
<h3>Nicaragua et Haïti</h3><p>Deux cibles assez populaires pour la carte <b>Puppet Governments</b> (Gouvernements fantoches).</p>
<h3>Afrique du Sud</h3><p>Si l'URSS prend le contrôle de l'Angola et du Botswana, elle pourra réaligner facilement ce pays et chasser les US d'Afrique.</p>
<h3>Venezuela, Brésil, Argentine, Chili</h3><p>L'Amérique du Sud est un terrain de jeu taillé pour les réalignements, et la carte <b>Junta</b> y fonctionne très bien.</p>
<h3>Angola</h3><p>Souvent visée par les tentatives de réalignement US.</p>
<h3>Algérie</h3><p>C'est un pays sensible qui peut s'avérer très stable, donc une cible de choix pour un réalignement stratégique qui consolide une domination, voire un contrôle du continent.</p>
<h3>Mexique</h3><p>Une cible de choix pour le joueur US, qui peut en chasser l'URSS avec la carte <b>Liberation Theology</b> (Théologie de la libération).</p>
<h3>Europe</h3><p>Les tentatives de réalignement y sont assez rares, mais importantes. Le joueur US tente volontiers l'Italie, la France ou l'Allemagne de l'Est (RDA), car il a souvent plusieurs pays alliés autour, et donc plusieurs modificateurs favorables.</p>
</div>`}
]
};
