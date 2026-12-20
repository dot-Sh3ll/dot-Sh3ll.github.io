/* Twilight Struggle : guide stratégique générale de Paul Moussard, en français.
   chap = chapitres du sommaire, chacun fait d'étapes {id, t, html} ; le dernier chapitre est le quiz final (quiz : {q, o, x, e}, bonne réponse en premier, e = étape à revoir).
   Vouvoiement, pas de point-virgule. */
const GUIDE = {
 "intro": "Ce guide ne reprend pas les règles. Il rassemble des repères de stratégie générale, du placement de départ jusqu'au réalignement, pour vous aider à faire les bons choix dès vos premières parties.",
 "chap": [
  {
   "id": "depart",
   "t": "Le placement et le tour 1",
   "etapes": [
    {
     "id": "placement",
     "t": "La distribution d'influence initiale",
     "html": "<div class=\"camps\">\n  <div class=\"camp urss\"><h3>Joueur URSS</h3><p>3 en Allemagne de l'Est (RDA), 4 en Autriche et 2 en Yougoslavie.</p></div>\n  <div class=\"camp us\"><h3>Joueur US</h3><p>4 en Allemagne de l'Ouest (RFA) et 3 en Italie.</p><p>Si vous avez le Plan Marshall en main : 3 en RFA, 2 en Italie, 1 en Grèce et 1 en Turquie.</p></div>\n</div>"
    },
    {
     "id": "premier-evenement",
     "t": "La meilleure carte pour la phase « Premier évènement » du tour 1",
     "html": "<div class=\"camps\">\n  <div class=\"camp urss\"><h3>Joueur URSS</h3><ul class=\"cartes\">\n    <li><b>Red Scare/Purge</b> <span>(Peur rouge/Purge)</span></li>\n    <li><b>Suez Crisis</b> <span>(Crise de Suez)</span></li>\n    <li><b>Arab-Israeli War</b> <span>(Guerre Arabo-Israélienne)</span></li>\n    <li><b>Socialist Governments</b> <span>(Gouvernements socialistes)</span></li>\n    <li><b>Vietnam Revolts</b> <span>(Révoltes au Vietnam)</span></li></ul></div>\n  <div class=\"camp us\"><h3>Joueur US</h3><ul class=\"cartes\">\n    <li><b>Marshall Plan</b> <span>(Plan Marshall)</span></li>\n    <li><b>Red Scare/Purge</b> <span>(Peur rouge/Purge)</span>, si le reste de votre main a assez de points d'Opérations.</li>\n    <li><b>Defectors</b> <span>(Transfuges)</span>, à défaut d'une carte plus offensive : elle annule le premier évènement soviétique.</li></ul></div>\n</div>"
    },
    {
     "id": "cibles",
     "t": "Les pays intéressants à cibler au tour 1",
     "html": "<div class=\"camps\">\n  <div class=\"camp urss\"><h3>Joueur URSS</h3><p>Un coup d'État en Iran ou en Italie. L'Iran est l'idéal, car il vous ouvre la route de l'Inde et vous permet de sécuriser l'Asie.</p></div>\n  <div class=\"camp us\"><h3>Joueur US</h3><ul>\n    <li>Sécurisez Israël par le Liban ou la Jordanie.</li>\n    <li>Traversez l'Égypte pour atteindre le Liban avant Nasser.</li>\n    <li>Allez vers la Thaïlande, en passant par la Malaisie.</li>\n    <li>Consolidez la Corée du Sud.</li>\n    <li>Prenez la Grèce et la Turquie avant l'URSS.</li></ul></div>\n</div>"
    }
   ]
  },
  {
   "id": "cartes",
   "t": "Les cartes",
   "etapes": [
    {
     "id": "melange",
     "t": "Quand les cartes reviennent-elles ?",
     "html": "<p>Savoir quand une carte reviendra vous aide à décider s'il vaut mieux la jouer, la défausser ou l'envoyer dans l'espace.</p>\n<ul>\n  <li>Les cartes jouées et défaussées aux tours 1 et 2 seront repiochées entre les tours 3 et 7.</li>\n  <li>Celles des tours 3 à 6 ne seront pas repiochées avant les tours 7 à 10.</li>\n  <li>Celles du tour 7 ne seront probablement pas repiochées, ou alors au tour 10.</li>\n</ul>\n<ul>\n  <li>Les cartes Début de guerre seront toutes piochées entre les tours 1 et 3.</li>\n  <li>Les cartes Milieu de guerre sont mélangées au paquet au tour 4, et seront toutes piochées entre les tours 4 et 7.</li>\n  <li>Les cartes Fin de guerre sont mélangées au paquet au tour 8, et seront piochées entre les tours 8 et 10.</li>\n</ul>\n<div class=\"encadre\"><b>À retenir !</b> Si vous voulez défausser une carte de votre adversaire, faites-le plutôt aux tours 3 et 7.</div>"
    },
    {
     "id": "espace",
     "t": "La course à l'espace : quelles cartes envoyer sur la Lune ?",
     "html": "<p>Les cartes que vous voulez envoyer dans l'espace sont celles :</p>\n<ul>\n  <li>qui provoqueraient un DEFCON suicide,</li>\n  <li>qui donneraient à votre adversaire l'accès à un pays,</li>\n  <li>qui vous retireraient l'accès à une région,</li>\n  <li>dont la valeur en Ops ne compense pas les dégâts de l'évènement,</li>\n  <li>et sinon, une carte récurrente dont l'évènement adverse est pénible.</li>\n</ul>\n<div class=\"camps\">\n  <div class=\"camp urss\"><h3>Joueur URSS</h3>\n    <h4>En priorité, à cause du risque de DEFCON suicide</h4><ul class=\"cartes\">\n    <li><b>CIA Created</b> <span>(Création de la CIA)</span></li>\n    <li><b>Grain Sales to Soviets</b> <span>(Vente de grains aux soviétiques)</span></li>\n    <li><b>Star Wars</b> <span>(La guerre des étoiles)</span></li>\n    <li><b>Tear Down this Wall</b> <span>(« Abattez ce mur »)</span></li></ul>\n    <h4>Ensuite</h4><ul class=\"cartes\">\n    <li><b>East European Unrest</b> <span>(Instabilité en Europe de l'Est)</span></li>\n    <li><b>Five Year Plan</b> <span>(Plan quinquennal)</span></li>\n    <li><b>NORAD</b></li>\n    <li><b>Special Relationship</b> <span>(Relations privilégiées)</span></li>\n    <li><b>Alliance for Progress</b> <span>(Alliance pour le progrès)</span></li>\n    <li><b>Bear Trap</b> <span>(Piège à ours)</span></li>\n    <li><b>Colonial Rear Guards</b> <span>(Arrière-garde coloniale)</span></li>\n    <li><b>John Paul II Elected Pope</b> <span>(Élection du Pape Jean-Paul II)</span></li>\n    <li><b>Our Man in Tehran</b> <span>(Notre homme à Téhéran)</span></li>\n    <li><b>Puppet Governments</b> <span>(Gouvernements fantoches)</span></li>\n    <li><b>The Voice of America</b> <span>(La voix de l'Amérique)</span></li>\n    <li><b>Ussuri River Skirmish</b> <span>(Escarmouche de la rivière Ussuri)</span></li>\n    <li><b>AWACS Sale to Saudis</b> <span>(Vente d'AWACS aux Saoudiens)</span></li>\n    <li><b>Solidarity</b> <span>(Solidarnosc)</span></li></ul></div>\n  <div class=\"camp us\"><h3>Joueur US</h3>\n    <h4>En priorité, à cause du risque de DEFCON suicide</h4><ul class=\"cartes\">\n    <li><b>Lone Gunman</b> <span>(Tireur isolé)</span></li>\n    <li><b>We Will Bury You</b> <span>(« Nous vous enterrerons »)</span></li>\n    <li><b>Ortega Elected in Nicaragua</b> <span>(Ortega est élu au Nicaragua)</span></li></ul>\n    <h4>Ensuite</h4><ul class=\"cartes\">\n    <li><b>Decolonization</b> <span>(Décolonisation)</span></li>\n    <li><b>De-Stalinization</b> <span>(Déstalinisation)</span></li>\n    <li><b>Fidel</b></li>\n    <li><b>Socialist Governments</b> <span>(Gouvernements socialistes)</span></li>\n    <li><b>Liberation Theology</b> <span>(Théologie de la Libération)</span></li>\n    <li><b>Muslim Revolution</b> <span>(Révolution islamique)</span></li>\n    <li><b>OPEC</b> <span>(OPEP)</span></li>\n    <li><b>Quagmire</b> <span>(Bourbier)</span></li>\n    <li><b>South African Unrest</b> <span>(Instabilité sud-africaine)</span></li>\n    <li><b>Glasnost</b></li>\n    <li><b>Iranian Hostage Crisis</b> <span>(Crise des otages en Iran)</span></li>\n    <li><b>The Reformer</b> <span>(Le réformateur)</span></li></ul></div>\n</div>"
    }
   ]
  },
  {
   "id": "fin-de-tour",
   "t": "La fin du tour",
   "etapes": [
    {
     "id": "ar7",
     "t": "L'AR7, ou la dernière action du tour",
     "html": "<p>AR désigne un tour d'action (<i>Action Round</i>). L'AR1 est le premier du tour, l'AR7 le dernier (le sixième aux tours 1 à 3). Ce que vous faites en dernier pèse lourd, car votre adversaire ne pourra répondre qu'au tour suivant !</p>\n<h3>Casser le contrôle de l'URSS</h3>\n<p>Une stratégie consiste à briser le contrôle d'un pays sensible où l'URSS a toute l'influence, de préférence sur un continent où elle a la domination ou le contrôle. À l'AR1 du tour suivant, le joueur URSS devra alors choisir. Soit il fait un coup d'État pour faire baisser le DEFCON et bloquer le joueur US, au risque de lui laisser reprendre le contrôle d'un pays sensible important. Soit il reprend le contrôle du pays sensible qu'il vient de perdre, mais il laisse la porte ouverte à un coup d'État US.</p>\n<h3>Investir dans un pays non sensible</h3>\n<p>Certains pays, comme la Colombie, donnent accès à d'autres pays plus intéressants, dont le contrôle est souvent disputé. Si le joueur US prend un pays de ce genre à l'AR7, il est sûr d'en profiter au moins jusqu'à la phase de premier évènement du tour suivant.</p>\n<div class=\"encadre rouge\"><b>La riposte de l'URSS à l'AR1 du tour suivant</b><p>La meilleure option du joueur URSS est de jouer, pour leur valeur en Ops, des cartes US dont l'évènement fait baisser le DEFCON. Il fait ainsi d'une pierre deux coups : il augmente son influence dans un pays tout en empêchant le joueur US de faire un coup d'État.</p></div>"
    }
   ]
  },
  {
   "id": "realignement",
   "t": "Le réalignement",
   "etapes": [
    {
     "id": "calculateur",
     "t": "Le calculateur de réalignement",
     "html": "<p>Le calculateur donne vos chances de retirer au moins 1, 2, 3, 4 ou 5 points d'influence, selon votre bonus net et la valeur en Ops de la carte jouée. Par exemple, si le pays que vous voulez réaligner vous donne un modificateur de −1 et que vous jouez une carte de 3 Ops, choisissez « −1 » et « 3 ».</p>\n<div class=\"encadre\"><b>Petit rappel</b><p>Le bonus net, ce sont vos modificateurs moins ceux de votre adversaire. Chacun compte +1 par pays adjacent qu'il contrôle, +1 s'il a plus d'influence que l'autre dans le pays visé et +1 si sa superpuissance est adjacente au pays.</p></div>\n<div class=\"calc\" id=\"calc\"></div>\n<details class=\"tables\"><summary>Voir tous les tableaux</summary><div class=\"tabs\" id=\"tables\"></div></details>"
    },
    {
     "id": "pays-cles",
     "t": "Quelques pays clés à réaligner",
     "html": "<div class=\"fiche\">\n<h3>Cuba</h3><p>Si les US la réalignent, l'URSS aura du mal à s'installer en Amérique du Nord.</p>\n<h3>Nicaragua et Haïti</h3><p>Deux cibles assez populaires pour la carte <b>Puppet Governments</b> (Gouvernements fantoches).</p>\n<h3>Afrique du Sud</h3><p>Si l'URSS prend le contrôle de l'Angola et du Botswana, elle pourra réaligner facilement ce pays et chasser les US d'Afrique.</p>\n<h3>Venezuela, Brésil, Argentine, Chili</h3><p>L'Amérique du Sud est un terrain de jeu taillé pour les réalignements, et la carte <b>Junta</b> (Junte) y fonctionne très bien.</p>\n<h3>Angola</h3><p>Souvent visée par les tentatives de réalignement US.</p>\n<h3>Algérie</h3><p>C'est un pays sensible qui peut s'avérer très stable, donc une cible de choix pour un réalignement stratégique qui consolide une domination, voire un contrôle du continent.</p>\n<h3>Mexique</h3><p>Une cible de choix pour le joueur US, qui peut en chasser l'URSS avec la carte <b>Liberation Theology</b> (Théologie de la Libération).</p>\n<h3>Europe</h3><p>Les tentatives de réalignement y sont assez rares, mais importantes. Le joueur US tente volontiers l'Italie, la France ou l'Allemagne de l'Est (RDA), car il a souvent plusieurs pays alliés autour, et donc plusieurs modificateurs favorables.</p>\n</div>"
    }
   ]
  },
  {
   "id": "quiz",
   "t": "Le quiz final",
   "etapes": [
    {
     "id": "quiz",
     "t": "Le quiz final",
     "html": "<p>Huit questions pour vérifier ce que vous avez retenu du guide. Quel que soit votre score, le guide sera terminé, et chaque erreur vous renverra vers l'étape à relire !</p><div class=\"quizbox\" id=\"quiz\"></div>"
    }
   ]
  }
 ],
 "quiz": [
  {
   "q": "Vous jouez l'URSS. Laquelle de ces cartes fait un bon premier évènement au tour 1 ?",
   "o": [
    "Suez Crisis (Crise de Suez)",
    "Marshall Plan (Plan Marshall)",
    "Five Year Plan (Plan quinquennal)"
   ],
   "x": "Suez Crisis fait partie des meilleurs premiers évènements de l'URSS au tour 1, avec Red Scare/Purge, Arab-Israeli War, Socialist Governments et Vietnam Revolts.",
   "e": "premier-evenement"
  },
  {
   "q": "Pourquoi l'Iran est-il la cible idéale d'un coup d'État soviétique au tour 1 ?",
   "o": [
    "Il ouvre la route de l'Inde et permet de sécuriser l'Asie.",
    "Il protège l'Europe de l'Est d'un coup d'État US.",
    "Il donne accès à l'Amérique du Sud."
   ],
   "x": "Depuis l'Iran, l'URSS peut s'installer en Inde et sécuriser l'Asie.",
   "e": "cibles"
  },
  {
   "q": "Une carte est défaussée au tour 2. Quand risque-t-elle de revenir ?",
   "o": [
    "Entre les tours 3 et 7.",
    "Jamais, elle est retirée de la partie.",
    "Seulement au tour 10."
   ],
   "x": "Les cartes jouées et défaussées aux tours 1 et 2 sont repiochées entre les tours 3 et 7.",
   "e": "melange"
  },
  {
   "q": "À quels tours vaut-il mieux défausser une carte de votre adversaire ?",
   "o": [
    "Aux tours 3 et 7.",
    "Aux tours 1 et 2.",
    "Aux tours 8 et 9."
   ],
   "x": "Défaussées aux tours 3 et 7, les cartes reviennent le plus tard possible, voire jamais.",
   "e": "melange"
  },
  {
   "q": "Vous jouez l'URSS et vous pouvez envoyer une seule carte dans l'espace. Laquelle choisir en priorité ?",
   "o": [
    "CIA Created (Création de la CIA)",
    "Solidarity (Solidarnosc)",
    "NORAD"
   ],
   "x": "CIA Created fait partie des cartes à envoyer en priorité, à cause du risque de DEFCON suicide. Solidarity et NORAD viennent ensuite.",
   "e": "espace"
  },
  {
   "q": "À l'AR7, le joueur US casse le contrôle d'un pays sensible soviétique. Quel choix attend l'URSS à l'AR1 du tour suivant ?",
   "o": [
    "Faire baisser le DEFCON par un coup d'État ou reprendre le pays perdu, mais pas les deux.",
    "Défausser toute sa main.",
    "Renoncer à sa phase de premier évènement."
   ],
   "x": "Soit l'URSS bloque le joueur US en faisant baisser le DEFCON, au risque de perdre un pays sensible important, soit elle reprend le pays perdu et laisse la porte ouverte à un coup d'État US.",
   "e": "ar7"
  },
  {
   "q": "Quelle est la meilleure riposte soviétique à l'AR1 du tour suivant ?",
   "o": [
    "Jouer pour leurs Ops des cartes US dont l'évènement fait baisser le DEFCON.",
    "Envoyer une carte dans l'espace.",
    "Tenter un réalignement en Europe."
   ],
   "x": "D'une pierre deux coups : l'URSS gagne de l'influence et empêche le joueur US de faire un coup d'État.",
   "e": "ar7"
  },
  {
   "q": "Pourquoi le joueur US tente-t-il volontiers un réalignement en Italie ou en France ?",
   "o": [
    "Il a souvent plusieurs pays alliés autour, donc plusieurs modificateurs favorables.",
    "Ce sont des pays où l'URSS ne peut pas placer d'influence.",
    "Un réalignement y retire toujours tous les points de l'adversaire."
   ],
   "x": "Les pays alliés voisins donnent au joueur US plusieurs modificateurs favorables, donc un meilleur bonus net.",
   "e": "pays-cles"
  }
 ],
 "calc": {
  "net": "Bonus net",
  "ops": "Valeur en Ops",
  "dec": ",",
  "pc": "&nbsp;%",
  "auMoins": "Au moins {n} point{s}",
  "note": "Chaque Op est un jet de réalignement. Les chances supposent que le bonus net reste le même d'un jet à l'autre.",
  "tNet": "Bonus net",
  "tLigne": "Au moins {n}"
 }
};
