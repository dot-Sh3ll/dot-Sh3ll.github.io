/* Mode « Expliquer le jeu » d'Imperium : écrans, « Pour plus tard » et aide-mémoire (moteur commun : outils/site/partage/expliquer.js).
   Seules sources : le tutoriel (chapitres.js, parcours.js, ateliers.js) et l'aide-mémoire de l'appli. Pièges tirés de PARC.e[…].p. */
const EXPL=(()=>{
const ch=(k,t)=>`<span class="chip c-${k}">${t}</span>`;
const M=ch('mat','Matériaux'),P=ch('pop','Population'),G=ch('prog','Progrès');
return {
ui:{ecran:'Écran {n} sur {t}',precedent:'Précédent',suivant:'Suivant',voirPlus:'Pour plus tard',voirAide:'Afficher l\'aide-mémoire',debut:'Revenir au début',
  aide:'Aide-mémoire',aideTitre:'Résumé de ce que vous pouvez faire en un tour',plus:'Pour plus tard',plusTitre:'Gardez-le pour plus tard',
  plusIntro:'Inutile d\'en parler avant le premier tour. Expliquez chaque point quand la partie le rencontre.',
  pleinEcran:'Plein écran',fleches:'Flèches du clavier pour avancer.',dire:'À dire',piege:'Piège à signaler'},
ecrans:[
{t:'Imperium en une phrase',
 dire:'« Vous êtes à la tête d\'une nation antique. Et votre nation, c\'est un paquet de cartes, qui va grossir et se transformer au fil de la partie. Ce qui vous fera gagner, ce sont les points de victoire de vos cartes : celui qui en a le plus à la fin l\'emporte. Les cartes les plus riches en points, ce sont les Renommées : je vous dirai comment en gagner… et ce que ça coûte. Et sachez une chose : la partie peut aussi s\'arrêter net, et là, vos points ne comptent presque plus… je vous dirai pourquoi tout à la fin. »',
 html:`<h3>Comment gagner ?</h3><div class="trio"><div><h3>Vos cartes</h3><p>Elles portent vos points de victoire.</p></div><div><h3>Les Renommées</h3><p>Les cartes les plus riches en points.</p></div><div><h3>Le plus haut total</h3><p>l'emporte au Décompte, la fin normale de la partie.</p></div></div>`},
{t:'Devant vous, votre nation',
 dire:'« Nous allons voir ensemble de quoi est composé votre coin de table. D\'abord votre carte État : pour l\'instant, elle montre sa face Barbare. Retenez qu\'elle a une autre face… on y reviendra. C\'est elle qui porte vos jetons : 3 jetons Action et 5 jetons Épuisé. Ensuite votre carte Puissance, le pouvoir propre à votre nation. Puis votre deck, votre main de 5 cartes et votre défausse. Les cartes que vous jouerez partiront dans votre défausse, sauf celles qui restent en jeu devant vous : vos Régions, surtout. Et puis il y a ces deux paquets auxquels vous ne toucherez pas tout de suite : votre pioche Nation, posée en travers, et vos cartes Développement. Ça, c\'est l\'avenir de votre nation… je vous dirai comment il arrive. »',
 html:`<div class="trio"><div><h3>Carte État</h3><p>Face Barbare. Elle porte vos 3 jetons Action et vos 5 jetons Épuisé.</p></div><div><h3>Deck, main, défausse</h3><p>Une main de 5 cartes. Les cartes jouées partent dans votre défausse.</p></div><div><h3>Zone de jeu</h3><p>Les cartes qui restent en jeu devant vous : vos Régions, surtout.</p></div></div>
 <p class="big1">Pioche Nation et cartes Développement : l'avenir de votre nation.</p>`},
{t:'Trois ressources',
 dire:'« Pour faire vivre tout ça, il vous faudra des ressources. Il y en a trois : les Matériaux, la Population et le Progrès. Vous commencez avec 3 Matériaux, 2 Population et 1 Progrès : c\'est votre réserve. Vous en gagnerez surtout grâce à vos Régions en jeu, et elles vous serviront à payer ce que demandent vos cartes. Le Progrès, lui, est un peu à part : quand vous payez, 1 Progrès peut remplacer 1 Population, ou 2 Matériaux. Et sachez que chaque Progrès encore dans votre réserve à la fin de la partie vaut 1 point de victoire. Le dépenser ou le garder… ce sera à vous de voir. »',
 html:`<div class="trio"><div>${M}<p>3 dans votre réserve au départ.</p></div><div>${P}<p>2 dans votre réserve au départ.</p></div><div>${G}<p>1 dans votre réserve au départ. À la fin, 1 point de victoire par Progrès de votre réserve.</p></div></div>
 <p class="big1">Pour payer : 1 Progrès = 1 Population, ou 2 Matériaux.</p>`,
 pl:'Petit piège à signaler',
 piege:'Seul le Progrès remplace une autre ressource. La Population ne paie jamais des Matériaux, et les Matériaux ne paient jamais de la Population.'},
{t:'Votre tour : un seul ordre',
 dire:'« On joue chacun son tour, dans le sens horaire. À votre tour, vous annoncerez un seul ordre parmi trois, vous le résoudrez, puis vous ferez votre Nettoyage. Presque toujours, votre ordre sera Activation : c\'est lui qui vous permettra de jouer vos cartes. Les deux autres, Recherche et Pacification, prennent tout votre tour : je vous dirai à quoi ils servent dans un instant, quand on aura parlé du Marché et des Instabilités. Et quand tout le monde aura joué, la manche se fermera par le Solstice : chacun résoudra les effets Solstice de ses cartes. Mais ça, je vous le montrerai à la fin de la première manche. »',
 html:`<div class="flow ligne"><div>Annoncer un ordre<small>un seul, parmi trois</small></div><span aria-hidden="true">→</span><div>Le résoudre<small>Activation, presque toujours</small></div><span aria-hidden="true">→</span><div>Nettoyage<small>à la fin de chaque tour</small></div></div>
 <div class="duo"><div><h3>Trois ordres</h3><p>Activation, Recherche, Pacification.</p></div><div><h3>Fin de la manche</h3><p>Quand tout le monde a joué : le Solstice.</p></div></div>`,
 pl:'Petit piège à signaler',
 piege:'Recherche et Pacification prennent tout votre tour : ni Action, ni capacité Épuiser.'},
{t:'Activation : 3 Actions, 5 jetons Épuisé',
 dire:'« Avec l\'ordre Activation, vous aurez deux sortes de jetons, à utiliser dans l\'ordre que vous voulez. D\'abord vos 3 jetons Action : une Action, c\'est le plus souvent jouer une carte de votre main. Vous retirez un jeton Action de votre carte État, vous résolvez le texte de la carte, puis elle part dans votre défausse… sauf les cartes permanentes, comme vos Régions, qui restent en jeu devant vous. Trois jetons, donc en général trois cartes jouées. Ensuite vos 5 jetons Épuisé, et ceux-là ne vous coûtent aucune Action : vous en posez un sur une carte en jeu pour utiliser sa capacité Épuiser. Une fois par tour et par carte : eh oui, une carte épuisée a donné tout ce qu\'elle pouvait. »',
 html:`<div class="duo"><div><h3>3 jetons Action</h3><p>Une Action = jouer une carte de votre main : retirer un jeton, résoudre le texte de la carte.</p></div><div><h3>5 jetons Épuisé</h3><p>Sans dépenser d'Action : poser un jeton sur une carte en jeu, pour sa capacité Épuiser.</p></div></div>
 <p class="big1">Les deux, dans l'ordre que vous voulez.</p>`,
 pl:'Petit piège à signaler',
 piege:'Une même carte ne s\'Épuise qu\'une fois par tour : un seul jeton Épuisé par carte, et seulement s\'il vous en reste un sur votre carte État.'},
{t:'Le Marché : Acquérir ou Innover',
 dire:'« Au milieu de la table, le Marché : cinq cartes visibles, toujours cinq. Et regardez bien : sous chaque carte, sauf sous les Régions, est glissée une carte Instabilités. On ne se sert pas librement au Marché : ce sont vos cartes qui vous permettront d\'y prendre une carte, et leur texte vous dira si vous Acquérez ou si vous Innovez. Acquérir, c\'est prendre la carte… avec l\'Instabilité glissée dessous. Eh oui, une nation qui grandit vite, ça crée du désordre. Innover, c\'est la prendre sans l\'Instabilité. Dans les deux cas, elle arrive dans votre main, et vous gagnez les ressources posées dessus. Et l\'ordre Recherche, vous vous souvenez ? Eh bien, c\'est l\'autre moyen : vous défausserez toute votre main, et vous Innoverez une carte. »',
 html:`<p class="big1">Ce sont vos cartes qui vous font prendre une carte au Marché. Leur texte dit : Acquérir ou Innover.</p>
 <div class="trio"><div><h3>Acquérir</h3><p>La carte, ses ressources, et l'Instabilité glissée dessous.</p></div><div><h3>Innover</h3><p>La carte et ses ressources. L'Instabilité retourne dans la pile.</p></div><div><h3>Ou l'ordre Recherche</h3><p>Défausser toute sa main, puis Innover une carte.</p></div></div>`,
 pl:'Petit piège à signaler',
 piege:'Vous ne laissez pas l\'Instabilité au Marché : Acquérir, c\'est la prendre avec la carte. Pour l\'éviter, il faut Innover.'},
{t:'Les Instabilités',
 dire:'« Parlons de ces Instabilités : c\'est le désordre intérieur de votre nation. Elles ne servent à rien, et elles encombrent votre deck. Il y a trois moyens de vous en défaire : jouer l\'Instabilité, comme une Action, en payant le coût écrit dessus ; ou bien utiliser une carte qui vous dit d\'en renvoyer une ; ou bien encore l\'ordre Pacification, dont je vous avais promis de reparler. Tout votre tour y passera, mais vous renverrez dans la pile, sans rien payer, toutes les Instabilités de votre main. Et cette pile d\'Instabilités, gardez-la à l\'œil : chaque nouvelle carte du Marché en reçoit une, sauf les Régions, et la pile fond. Ce qui se passe quand elle est vide… je vous l\'expliquerai plus tard. Mais il vaut mieux qu\'elle ne se vide pas. »',
 html:`<div class="trio"><div><h3>La jouer</h3><p>Une Action, puis 3 Matériaux, ou 1 Population, ou 2 cartes défaussées.</p></div><div><h3>Un effet de carte</h3><p>« Renvoyez une carte Instabilités » : sans payer le coût de l'Instabilité.</p></div><div><h3>Ordre Pacification</h3><p>Renvoyer toutes les Instabilités de votre main, sans rien payer.</p></div></div>`,
 pl:'Petit piège à signaler',
 piege:'Jouer une Instabilité n\'est pas gratuit : elle vous prend une Action, en plus du coût écrit dessus.'},
{t:'Le Nettoyage',
 dire:'« Quel que soit votre ordre, votre tour se terminera toujours par le Nettoyage, en quatre étapes. D\'abord, vous prendrez 1 Progrès dans le stock pour le poser sur une carte du Marché, celle que vous voulez. Vous vous demandiez d\'où viennent les ressources posées sur les cartes du Marché ? Eh bien, pour l\'essentiel, c\'est vous qui les y mettez, tour après tour… et celui qui prendra la carte les empochera. Ensuite, vos jetons reviendront sur votre carte État, vous pourrez défausser autant de cartes de votre main que vous voulez, et vous piocherez jusqu\'à avoir 5 cartes en main. Un conseil : défaussez largement. Je vous dis pourquoi dans le prochain écran. »',
 html:`<ol class="steps"><li><b>1 Progrès du stock</b> sur une carte du Marché, celle que vous voulez.</li><li>Vos jetons reviennent sur votre carte État : <b>3 jetons Action, 5 jetons Épuisé</b>.</li><li>Défausser autant de cartes de votre main que vous voulez.</li><li>Piocher jusqu'à avoir <b>5 cartes</b> en main.</li></ol>`,
 pl:'Petit piège à signaler',
 piege:'Le Progrès du Nettoyage vient du stock, pas de votre réserve. C\'est l\'oubli le plus courant : rien sur la table ne le rappelle.'},
{t:'Votre nation évolue',
 dire:'« Vous vous souvenez de ces deux paquets auxquels vous ne touchiez pas, votre pioche Nation et vos Développements ? Eh bien, voilà à quoi ils vont vous servir. Quand vous devrez piocher et que votre deck sera vide, le plus souvent pendant votre Nettoyage, vous mélangerez votre défausse pour en refaire un. Ça n\'arrive pas à chaque tour : seulement quand votre deck est épuisé. Et juste avant de mélanger, vous ajouterez à votre défausse la première carte de votre pioche Nation : votre nation grandit. Tout en bas de cette pioche vous attend une carte à part : l\'Avènement. Le jour où elle rejoindra votre défausse, vous retournerez votre carte État… et vous voilà Empire. Et c\'est seulement une fois votre pioche Nation vide, Avènement compris, que viendront vos Développements : à chaque nouveau mélange, vous pourrez en payer un pour l\'ajouter à votre défausse. Voilà pourquoi je vous disais de défausser largement : plus votre deck tourne vite, plus vite votre nation évolue. »',
 html:`<div class="flow ligne"><div>Pioche Nation<small>deck épuisé : une carte, avant de mélanger</small></div><span aria-hidden="true">→</span><div class="hl">Avènement<small>sa dernière carte : vous devenez Empire</small></div><span aria-hidden="true">→</span><div>Développements<small>pioche Nation vide : un par mélange, si vous le payez</small></div></div>`,
 pl:'Attention',
 piege:'Une carte marquée Barbare ou Empire ne se joue de votre main que si votre carte État montre la même face. Une fois en jeu, elle garde sa capacité Épuiser.'},
{t:'Gloire et Renommée',
 dire:'« Je vous avais promis de vous dire comment gagner des Renommées, les cartes les plus riches en points. Eh bien, c\'est surtout grâce à la carte Gloire. Gloire vous fera Abandonner trois Régions en jeu pour gagner une Renommée. Abandonner une Région, c\'est l\'envoyer de votre zone de jeu à votre défausse. Il vous faudra donc trois Régions devant vous… et vos Régions, ce sont surtout elles qui vous donnent vos ressources. Eh oui, la gloire, ça se paie : vos Régions reviendront dans votre main au fil des pioches, mais les rejouer vous coûtera des Actions. »',
 html:`<div class="trio"><div><h3>Vos Régions</h3><p>Les territoires de votre nation. Elles ne produisent qu'en jeu devant vous.</p></div><div><h3>Gloire</h3><p>Abandonner trois Régions en jeu pour gagner une Renommée.</p></div><div><h3>Renommée</h3><p>Souvent 10 points ou plus.</p></div></div>`,
 pl:'Petit rappel',
 piege:'Les ressources posées sur une Région Abandonnée ne sont pas perdues : elles reviennent dans votre réserve.'},
{t:'La fin de la partie',
 dire:'« Reste à savoir quand tout ça s\'arrête. Le cas normal, c\'est le Décompte : il se déclenche, par exemple, quand la pioche Principale est vide, ou quand un joueur Développe sa dernière carte. On termine alors la manche en cours, on en joue une dernière, et on compte les points. Mais je vous avais dit que la partie pouvait aussi s\'arrêter net, et de garder à l\'œil la pile Instabilités. Eh bien voilà : à l\'instant où cette pile est vide, c\'est l\'Effondrement. La partie s\'arrête immédiatement, et on ne compare plus les points : celui qui a le moins d\'Instabilités l\'emporte. Eh oui : quand tout s\'effondre, c\'est la nation la moins instable qui reste debout. »',
 html:`<div class="trio"><div><h3>Décompte</h3><p>Pioche Principale vide, dernier Développement d'un joueur, Roi des rois retournée sur sa face B, ou effet d'une carte.</p></div><div><h3>Encore une manche</h3><p>On termine la manche en cours, on en joue une dernière, puis on compte.</p></div><div><h3>Effondrement</h3><p>Pile Instabilités vide : la partie s'arrête immédiatement. Le moins d'Instabilités l'emporte.</p></div></div>
 <p>Votre score est égal aux points de vos cartes, plus 1 point par Progrès de votre réserve.</p>`,
 pl:'Attention',
 piege:'L\'Effondrement passe avant tout : la partie s\'arrête à l\'instant, même si un Décompte était déjà lancé.'}],
plus:[
['Lire une carte : « pouvez », « pour », Choisir','Aux premières cartes jouées : on les lit ensemble.'],
['Épuiser, Passif, Solstice : quand chaque effet agit','À la première carte permanente posée.'],
['Compléter le Marché','À la première carte prise au Marché.'],
['Le jeton témoin : une seule carte ajoutée par tour','Au premier deck vide.'],
['Déjà 5 cartes ou plus en main','Au Nettoyage de celui qui les a.'],
['Les effets Solstice','À la fin de la première manche.'],
['Action gratuite, Action gagnée','À la première carte qui en parle.'],
['Innover une carte face cachée','Quand aucune carte visible ne convient.'],
['Rappeler, Réserver, archiver dans l\'Histoire','À la première carte qui porte ces mots.'],
['Les Attaques','À la première carte marquée de l\'icône d\'Attaque.'],
['Exiler et Échanger','À la première carte qui le demande.'],
['Le plafond de 10 points des cartes à étoile','À la première carte à étoile gagnée.'],
['Roi des rois','Quand elle reste seule dans la pioche Renommée.'],
['Carthaginois, Celtes, Vikings : leurs règles spéciales','Seulement si quelqu\'un joue l\'une de ces nations.'],
['Le solo contre la C.I.V. et les variantes','Seulement si vous y jouez.']],
aide:`<div><h3>Votre tour</h3><ul><li>Un seul ordre : Activation, Recherche ou Pacification.</li><li>Puis le Nettoyage.</li><li>Quand tout le monde a joué : le Solstice.</li></ul></div>
<div><h3>Activation</h3><ul><li>3 jetons Action : une Action = jouer une carte de votre main.</li><li>5 jetons Épuisé, sans dépenser d'Action : un par carte en jeu et par tour.</li><li>Un coût ne se paie jamais à moitié.</li></ul></div>
<div><h3>Payer</h3><ul><li>1 ${G} = 1 ${P}, ou 2 ${M}, sans rendu de monnaie.</li><li>Seule votre réserve paie, pas les ressources posées sur une carte.</li></ul></div>
<div><h3>Marché</h3><ul><li><b>Acquérir</b> : la carte, ses ressources et l'Instabilité dessous.</li><li><b>Innover</b> : la carte et ses ressources, sans l'Instabilité.</li><li><b>Recherche</b> : défausser sa main, Innover une carte.</li></ul></div>
<div><h3>Instabilités</h3><ul><li>La jouer : une Action, puis 3 Matériaux, 1 Population ou 2 cartes défaussées.</li><li><b>Pacification</b> : toutes celles de votre main, sans rien payer.</li></ul></div>
<div><h3>Nettoyage</h3><ol><li>1 Progrès du stock sur une carte du Marché.</li><li>Jetons récupérés.</li><li>Défausse libre.</li><li>Pioche jusqu'à 5 cartes.</li></ol></div>
<div><h3>Deck vide</h3><ul><li>Avant de mélanger : une carte Nation, puis l'Avènement (Empire), puis un Développement payé.</li><li>Carte Barbare ou Empire : jouable de votre main si votre carte État montre la même face.</li></ul></div>
<div><h3>Gloire</h3><ul><li>Abandonner trois Régions en jeu pour gagner une Renommée.</li><li>Les rejouer coûtera des Actions.</li></ul></div>
<div><h3>Fin de partie</h3><ul><li><b>Décompte</b> : finir la manche, en jouer une dernière, compter. Points des cartes + 1 par Progrès en réserve.</li><li><b>Effondrement</b> : pile Instabilités vide, arrêt immédiat ; le moins d'Instabilités gagne.</li></ul></div>`};
})();
