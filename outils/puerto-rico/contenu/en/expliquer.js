const EXPL={
ui:{ecran:'Screen {n} of {t}',precedent:'Previous',suivant:'Next',voirPlus:'For later',voirAide:'Show the cheat sheet',debut:'Back to the start',
  aide:'Cheat sheet',aideTitre:'What each role does, at a glance',plus:'For later',plusTitre:'Keep it for later',
  plusIntro:'No need to mention these before the first round. Explain each point when the game reaches it.',
  pleinEcran:'Full screen',fleches:'Use the arrow keys to move on.',dire:'Say it',piege:'Pitfall to flag'},
ecrans:[
{t:'Puerto Rico in a nutshell',
 dire:'“You are in charge of a farm: you plant, you recruit workers, you produce Goods that you can sell or ship, to earn Victory Points. Whoever has the most Victory Points at the end wins. There are three ways to earn them: by shipping your Goods on ships, or by constructing Buildings. Or else by constructing Large Buildings, which give you bonus Victory Points at the end of the game. And know this: at some point in the game, the Goods you haven’t managed to ship, you will lose almost all of them… I’ll tell you when.”',
 html:`<h3>How do you win?</h3><div class="trio"><div><h3>Ship</h3><p>1 VP per barrel of Goods loaded onto a ship.</p></div><div><h3>Build</h3><p>The VP printed on your Buildings.</p></div><div><h3>Large Buildings</h3><p>A bonus if they are occupied at the end of the game.</p></div></div>`},
{t:'Your player board: your Island',
 dire:'“In front of you, your Island board. At the top, the Countryside: that’s where you will place your Estates and Quarries. At the bottom, the City: that’s where you will place your Buildings. The Portrait holds your coins, your barrels and the workers who have no room. Now look at the semicircles on the tiles: each one holds one worker. And remember this: a tile without a worker doesn’t work. Well yes, an Estate doesn’t harvest itself, and Buildings need staff to keep running.”',
 html:`<div class="trio"><div><h3>Countryside</h3><p>12 spaces, at the top: Estates and Quarries.</p></div><div><h3>City</h3><p>12 spaces, at the bottom: Buildings.</p></div><div><h3>Portrait</h3><p>Your coins, your barrels, your workers with no room.</p></div></div>
 <p class="big1">A tile with at least 1 worker is occupied.<br>Only occupied tiles work.</p>`},
{t:'A round: choosing a role',
 dire:'“The heart of the game fits in one single rule. On your turn, you will choose a role, a role card. The first to choose is the player holding the Governor card, the equivalent of the first player card. The role you choose lets everyone perform its action, but you who chose it get an advantage on top. Then it will be the next player’s turn to choose a role among those that remain, and so on: one role each. Once everyone has chosen, the round is over: 1 coin is placed on each role nobody took… and whoever chooses it later will pocket those coins. Then the Governor card passes to the player on the left.”',
 html:`<div class="flow ligne"><div>Choose a role<small>mandatory</small></div><span aria-hidden="true">→</span><div>You act first<small>with the advantage</small></div><span aria-hidden="true">→</span><div>The others act<small>clockwise, without the advantage</small></div></div>
 <div class="duo"><div><h3>Performing the action is optional</h3><p>Except the Captain’s action, a rather special role.</p></div><div><h3>End of the round</h3><p>1 coin on each role not chosen. The Governor card passes to the left.</p></div></div>`,
 pl:'A small pitfall to flag',
 piege:'Each phase starts with the player who chose the role, not with the Governor. The Governor only chooses their role first.'},
{t:'Planting and recruiting',
 dire:'“Let’s start with the two roles that grow your Island. With the Planter, everyone can take one of the face-up Estates and place it on one of their Countryside spaces. The Planter’s advantage: they may take a Quarry instead. Quarries, as you’ll see, lower the construction price of Buildings. With the Recruiter, as you’ve guessed, you can recruit workers: the Recruiter first takes one from the supply, that’s the advantage, then you share out those on the Work Register, one at a time, starting with the Recruiter. Note that it is also the only time you can move your workers from one tile to another.”',
 html:`<div class="duo"><div><h3>Planter</h3><p>One face-up Estate each. Advantage: a Quarry instead.</p></div><div><h3>Recruiter</h3><p>Advantage: 1 worker from the supply. Then the Work Register, one worker at a time. Everyone places and moves their workers.</p></div></div>`,
 pl:'Watch out',
 piege:'A new tile arrives without a worker: it will only work once occupied, during a Recruitment phase.'},
{t:'Producing',
 dire:'“With the Craftsman, everyone produces. There are five Goods: Corn, Fruit, Sugar, Tobacco and Coffee. Corn is simple: an occupied Estate, and you get a barrel. For the other four, you will also need the Building that processes the crop, with a worker inside. Well yes, Coffee doesn’t roast itself. The Craftsman’s advantage: producing one more barrel of a Good they produced this round. But beware: it is the riskiest role, because it often helps the others more than the player who takes it.”',
 html:`<div class="duo"><div><h3>Corn</h3><p>An occupied Estate is enough: 1 barrel.</p></div><div><h3>Fruit, Sugar, Tobacco, Coffee</h3><p>An occupied Estate and an occupied space in the Building of the same type.</p></div></div>
 <p>Advantage: 1 more barrel, of a Good the Craftsman produced.</p>`,
 pl:'A small pitfall to flag',
 piege:'A Building that is built but has no worker produces nothing. And without its Building, an Estate of Fruit, Sugar, Tobacco or Coffee gives nothing either.'},
{t:'Building',
 dire:'“With the Builder, everyone can buy a Building and place it in their City. The Builder’s advantage: they pay 1 coin less. Remember the Planter’s Quarries? Well, each occupied Quarry lowers the price further. There are two families of Buildings: the ones that process your crops, which we just talked about, and Commercial Buildings, which change a rule in your favour. Those, we’ll read their tile together at the first purchase. And note that every Building will earn you Victory Points at the end of the game.”',
 html:`<div class="trio"><div><h3>Advantage</h3><p>The Builder pays 1 coin less.</p></div><div><h3>Quarries</h3><p>Each occupied Quarry lowers the price further.</p></div><div><h3>Victory Points</h3><p>Printed at the top right of the tile.</p></div></div>`,
 pl:'Watch out',
 piege:'A Building arrives without a worker, and you can never own the same one twice. Its VP, however, count at the end even if it stayed empty.'},
{t:'Selling',
 dire:'“To buy all that, you will need coins. With the Trader, everyone can sell one barrel, just one, to the Trading House. Each Good has its price: Corn brings in nothing, Coffee brings in 4 coins. The Trader’s advantage: 1 coin more on their sale. The sneaky part: the Trading House has only four spaces, and it never takes two barrels of the same type. If your neighbour sells Tobacco there before you, you’re stuck with yours. And if you just want coins without helping anyone, there is the Adventurer: 1 coin for you, and nothing for the others.”',
 html:`<ul class="tags"><li>Selling price, in coins:</li><li>Corn <b>0</b></li><li>Fruit <b>1</b></li><li>Sugar <b>2</b></li><li>Tobacco <b>3</b></li><li>Coffee <b>4</b></li></ul>
 <div class="trio"><div><h3>Trading House</h3><p>4 spaces. Never two barrels of the same type, except with a Building that gets around this ban.</p></div><div><h3>Advantage</h3><p>The Trader earns 1 coin more.</p></div><div><h3>Adventurer</h3><p>1 coin for the player who takes it, nothing for the others. Not used with 3 players.</p></div></div>`,
 pl:'A quick reminder',
 piege:'The Trading House is only emptied when it is full. Otherwise its barrels stay, and block their type for next time.'},
{t:'Shipping',
 dire:'“And now, the role that earns Victory Points: the Captain. Everyone, in turn, loads their barrels onto the ships: 1 Victory Point per barrel loaded, whatever the Good. And it goes around the table, as long as someone can still load. The Captain’s advantage: 1 more Victory Point, only once. But careful, here nothing is optional: if you can load, you must load. Even if you were planning to sell that Coffee at the next Trader. Well yes, the Captain doesn’t wait.”',
 html:`<ol class="steps"><li>If you can load, you <b>must</b> load.</li><li>One type of Good each time, and as many barrels as possible.</li><li>A ship carries only one type, and no two ships the same.</li></ol>
 <p>1 VP per barrel loaded, whatever the Good. Advantage: 1 extra VP, only once in the phase.</p>`,
 pl:'A small pitfall to flag',
 piege:'The Tobacco ship is full? You don’t start another ship for Tobacco: no two ships ever carry the same type.'},
{t:'What you keep',
 dire:'“Something I haven’t told you yet… Remember, I warned you that you would lose almost all the Goods you hadn’t shipped? Well, this is it. When nobody can load anymore, everyone keeps only one barrel, the one of their choice. All the rest goes back to the supply. Don’t worry, there are Warehouses to keep more, and the rest of the time you may hold as many barrels as you like. But remember this: if a neighbour chooses the Captain at the wrong time for you, almost your whole harvest is gone.”',
 html:`<div class="trio"><div><h3>Only 1 barrel</h3><p>Everyone keeps 1 barrel of their choice. The rest goes back to the supply.</p></div><div><h3>Warehouses</h3><p>They let you also keep all the barrels of one or more types.</p></div><div><h3>Ships</h3><p>Full ships are emptied. The others keep their cargo and their type.</p></div></div>`,
 pl:'Watch out',
 piege:'A Warehouse never exempts you from loading: load first, store afterwards.'},
{t:'The end of the game',
 dire:'“A game lasts about fifteen rounds, and three events can announce its end: there are no longer enough workers to refill the Work Register. Or a player has filled all 12 spaces of their City. Or else the last Victory Point chip has been taken. But the game doesn’t stop on the spot: the current round is always finished. Then you score: your chips, the points printed on your Buildings, and the bonus of your Large Buildings… provided they are occupied.”',
 html:`<div class="trio"><div><h3>Workers</h3><p>Not enough workers left to refill the Work Register.</p></div><div><h3>Full City</h3><p>A player has filled all 12 City spaces.</p></div><div><h3>VP chips</h3><p>The last VP chip is taken.</p></div></div>
 <p>The current round is always finished. Your score equals your VP chips, plus the VP of your Buildings, plus the bonus of your occupied Large Buildings. Tie: the most coins and barrels.</p>`}],
plus:[
['Estates discarded, then flipped','At the end of the first Planting phase.'],
['Refilling the Work Register','At the end of the first Recruitment phase.'],
['How many barrels you produce (the smaller of the two numbers)','At the first Craftsman where someone has a Production Building.'],
['Commercial Buildings','At the first purchase: read the tile together.'],
['The Quarry cap by board section','At the first purchase with an occupied Quarry.'],
['Which empty ship to choose','At the first Captain.'],
['Large Buildings and their bonuses','When a player gets close to 10 coins.'],
['A Good that runs out','When the supply of a type runs out.'],
['The two-player game and the expansions','Only if you play them.']],
aide:`<div><h3>A round</h3><ul><li>Everyone chooses a role, the Governor first.</li><li>Everyone performs the action. The player who chose acts first, with the advantage.</li><li>End of the round: 1 coin on each role not chosen, the Governor card passes to the left.</li></ul></div>
<div><h3>Planter · Recruiter</h3><ul><li><b>Planter</b>: 1 Estate each, a Quarry instead for the Planter.</li><li><b>Recruiter</b>: 1 worker from the supply for the Recruiter, then the Work Register in turn. Everyone places and moves their workers.</li></ul></div>
<div><h3>Craftsman</h3><ul><li>Corn: occupied Estate. The others: occupied Estate and Building.</li><li>1 more barrel for the Craftsman.</li></ul></div>
<div><h3>Builder</h3><ul><li>1 Building each, never the same one twice.</li><li>1 coin less for the Builder, and 1 less per occupied Quarry (capped by section).</li></ul></div>
<div><h3>Trader · Adventurer</h3><ul><li><b>Trader</b>: 1 sale each, 1 coin more for the Trader. 4 spaces, no duplicates.</li><li><b>Adventurer</b>: 1 coin for the player who takes it, nothing for the others.</li></ul></div>
<div><h3>Captain</h3><ul><li>Loading is mandatory: 1 VP per barrel, 1 extra VP for the Captain.</li><li>Then everyone keeps 1 barrel, plus those in their Warehouses.</li></ul></div>
<div><h3>End of the game</h3><ul><li>Work Register cannot be refilled, full City or last VP chip: finish the round.</li><li>VP chips + VP of Buildings + bonus of occupied Large Buildings.</li></ul></div>`
};
