/* ---------- learning path (lot 3, 01/12/2026): titles, introductions, position in the round, pitfalls and new questions of the steps.
   Rules, questions, labs and diagrams come from the original chapters (CH, in chapitres.js), picked by STEPS in page.html. ---------- */
const PARC={
blocs:['The frame','Your first round','Building','Trading','Shipping','Commercial Buildings','Large Buildings and the end'],
pos:['Whole game','When you choose a role','Planting phase','Recruitment phase','Recruitment phase, at the end','Production phase','End of the round','Build phase','Trade phase','Trade phase, at the end','Shipment phase, each time you load','Shipment phase, at the end','Game end','Whole round','Planting and Build phases','Production and Shipment phases'],
ui:{defiT:'Already know this?',defiP:'Try "{t}". Succeed at the first attempt and this chapter counts as known: only its pitfalls will be left to read.',defiB:'Try it',connuT:'Chapter counted as known. Its pitfalls, worth reading anyway:',pause:'End of the chapter "{b}". A good place to stop: coming back tomorrow fixes things better than doing it all in one go.',jouer:'You have reached the end of the path. Play a first game in the coming days: that is what will fix the rest.',retT:'Welcome back: three questions before you carry on',retP:'They cover steps you have completed. A mistake offers to review the step.',retPasser:'Skip',entreeT:'Have you played this game before?',entreeP:'Two shortcuts, without redoing the whole path.',pos:'In the round',piege:'Pitfall',ref:'For reference',nonRegle:'Not quite.'},
tb:{vous:'Your Island',jetons:'VP chips',ouvTot:'Workers',domAlt:'Your Island: coins, Countryside and City, each Building with its printed VP',domLeg:'Each Building shows its printed VP on the right; brown dot: it is occupied. The Building concerned is outlined.',
 cales:'{n} holds',plein:'full',vide:'empty',gm:{c:'Corn',f:'Fruit',s:'Sugar',t:'Tobacco',k:'Coffee'},pv:'VP',flotteAlt:'The three ships and their cargo, then each player\'s barrels and VP',flotteLeg:'At the top, the ships and their holds; below, each player\'s barrels and VP. The player loading is outlined.',
 maison:'Trading House',maisonAlt:'The Trading House and its 4 spaces, then each player\'s barrels, Buildings and coins',maisonLeg:'At the top, the 4 spaces of the Trading House; below, each player\'s barrels, useful Buildings and coins. The player selling is outlined.',
 bat:{smk:'Small Market',lmk:'Large Market',har:'Harbor',tob:'Tobacco St.',res:'Residence',frt:'Fortress',cth:'City Hall',hac:'Hacienda',byd:'Builders Yard',sch:'School',off:'Office',fac:'Factory',wha:'Wharf',lsm:'L. Sugar Mill',ssm:'S. Sugar Mill',swh:'S. Warehouse',lwh:'L. Warehouse',sfw:'S. Fruit W.',lfw:'L. Fruit W.',cof:'Coffee R.',hos:'Hospital'},roles:{pla:'Planter',bat:'Builder',rec:'Recruiter',art:'Craftsman',neg:'Trader',cap:'Captain'},rdef:{pla:['Each player takes 1 face-up Estate.','A Quarry instead of an Estate.'],bat:['Each player may buy 1 Building.','−1 coin.'],rec:['The Work Register is shared out 1 by 1 from the Recruiter; place and rearrange workers.','+1 worker from the supply.'],art:['Everyone produces.','+1 barrel of a Good produced.'],neg:['Each player may sell 1 barrel.','+1 coin.'],cap:['Mandatory loading, in rotation, 1 type per turn.','+1 VP once per phase.']},rAct:'Action for everyone',rPriv:'Privilege',rPris:'Taken by',rPeso:'coin on it',rPesos:'coins on it',reg:'Work Register',vis:'Face-up Estates',gov:'Governor',parc:'Countryside',ville:'City',portrait:'Portrait',
 abr:{c:'Co',f:'Fr',s:'Su',t:'To',k:'Cf',q:'Qu'},leg:'Co Corn · Fr Fruit · Su Sugar · To Tobacco · Cf Coffee · Qu Quarry · brown dot: a worker · yellow coin: a coin · small barrel: a barrel. The current role and the acting player are outlined.',
 alt:'The table: the six role cards and their coins, the Work Register, the face-up Estates, then the Islands of Ana, Bruno and Carla with their coins, barrels, Countryside and City'},
tm:{t:'A full round, step by step',h:'You decide nothing: move the round forward and watch what each role triggers. Ana\'s, Bruno\'s and Carla\'s choices are allowed, not necessarily the best.',n:'Step {n} of {t}',prec:'Previous',suiv:'Next',fini:'Round shown in full. The following steps go through each role.',
 pas:[['The start of the round','Three players. Ana is Governor, Bruno sits to her left, then Carla. Each has 2 coins and their starting Estate, without a worker. Four Estates are face up, the Work Register holds 3 workers. Ana chooses first.'],
  ['Ana chooses the Planter','She takes the card and acts first, with the advantage: instead of an Estate, she takes a Quarry. She places it on an empty Countryside space, without a worker.'],
  ['Everyone takes an Estate','Clockwise, without the advantage: Bruno takes a Corn, Carla a Sugar, from the face-up Estates. Then Ana, who chose the Planter, discards the remaining Estates and flips four: one more than the number of players.'],
  ['Bruno chooses the Recruiter','Advantage: he first takes 1 worker from the supply. Then the Work Register is shared out one worker at a time, starting with him: Bruno, Carla, Ana.'],
  ['Everyone places their workers','Bruno occupies his Fruit and his Corn, Carla her Corn, Ana her Fruit. Carla\'s Sugar and Ana\'s Quarry stay empty: there were no workers left for them.'],
  ['The Work Register is refilled','The Recruiter counts the empty semicircles on all players\' Buildings: none, since nobody has a Building. So he puts back the minimum, as many workers as players: 3.'],
  ['Carla chooses the Craftsman','She produces first: her occupied Corn gives 1 barrel, with no Building. Ana: her Fruit is occupied, but without a Fruit Warehouse, nothing. Bruno: 1 Corn, and nothing for his Fruit.'],
  ['The Craftsman\'s advantage','Once everyone has produced, Carla takes 1 extra barrel of a Good she produced: a second Corn.'],
  ['The end of the round','Everyone has chosen a role. The Builder, the Trader and the Captain were not taken: Ana places 1 coin from the Bank on each. The cards come back and the Governor card passes to Bruno, who will choose first next round.']]},
cs:{
 c3:{t:'Your turn: five purchases, without guidance',h:'Your Island has 3 occupied Quarries. For each purchase, give the price paid, or say why it is impossible.',bravo:'Five purchases without a mistake: you know what a Building costs.',
  n:['You are not the Builder. Target: the Large Warehouse, cost 6, second section.','You are the Builder. Target: the Builders Yard, cost 2, top section.','Target: a second Small Market, cost 1, top section.','Later in the game: you have a single free City space left. Target: the Residence, cost 10.','You are the Builder, but no Building interests you.'],
  b:{plafond:['Quarries, capped by section','carrieres'],plancher:['Advantage and Quarries add up, never below 0','carrieres'],doublon:['Never the same Building twice','batisseur'],grand:['A Large Building needs 2 free spaces','ville'],sans:['No building, no advantage','ville']},
  pas:[{k:'plafond',q:'How much do you pay for the Large Warehouse?',o:['4 coins','3 coins','6 coins'],a:0,w:'In the second section, at most 2 Quarries count, even if you have 3: 6 − 2 = 4.'},
   {k:'plancher',q:'How much do you pay for the Builders Yard?',o:['0 coins','Nothing, and the Bank gives you 2 coins','1 coin'],a:0,w:'In the top section, 1 Quarry counts: 2 − 1 − 1 (advantage) = 0. Never below 0.'},
   {k:'doublon',q:'Can you buy this second Small Market?',o:['No: never the same Building twice','Yes, for 0 coins thanks to your Quarries','Yes, and its effects add up'],a:0,w:'Each Building can only be built once per player.'},
   {k:'grand',q:'Can you buy the Residence?',o:['No: a Large Building takes 2 adjacent spaces','Yes, for 7 coins','Yes, for 6 coins'],a:0,w:'It needs 2 adjacent free spaces. You may move your Buildings, never remove any: with a single free space, it is impossible.'},
   {k:'sans',q:'What do you get for your advantage?',o:['Nothing','1 coin','You must buy the cheapest Building'],a:0,w:'The advantage is a discount: without building, the Builder gets nothing. Building remains optional.'}]},
 c4:{t:'Your turn: a Trade phase, without guidance',h:'Four players. The Trading House already holds a Sugar. Ana chose the Trader.',bravo:'Phase played without a mistake: you know what the Trading House accepts, and when it is emptied.',
  b:{prix:['Selling price, and +1 coin for the Trader','marchand'],doublon:['No two barrels of the same type in the Trading House','maison'],comptoir:['The Office allows a duplicate, not a fifth space','marches'],pleine:['Full Trading House: nobody sells anymore','maison'],vider:['End of phase: the Trading House is only emptied when full','maison']},
  pas:[{k:'prix',q:'Ana sells a Tobacco. How much does she get?',o:['4 coins','3 coins','5 coins'],a:0,w:'Tobacco: 3 coins, plus 1 coin of advantage for the Trader.'},
   {k:'doublon',q:'Bruno, with no Building, wants to sell a Sugar. Is it possible?',o:['No: there is already Sugar in the Trading House','Yes, for 2 coins','Yes, for 3 coins with the advantage'],a:0,w:'The Trading House does not accept two barrels of the same type, except from a player with an occupied Office.'},
   {k:'prix',q:'Bruno then sells his Corn. How much does he get?',o:['0 coins','1 coin','Nothing: Corn cannot be sold'],a:0,w:'Corn sells for 0 coins, and the advantage is the Trader\'s alone. Selling for 0 is allowed.'},
   {k:'comptoir',q:'Carla has an occupied Office and wants to sell a Tobacco. What happens?',o:['She sells it for 3 coins, and the Trading House is full','Impossible: there is already Tobacco','She sells it for 4 coins'],a:0,w:'The Office lifts the ban on duplicates. She gets the Tobacco price, 3 coins. The Trading House now holds its 4 barrels.'},
   {k:'pleine',q:'Diego wants to sell his Coffee. What happens?',o:['Impossible: the Trading House is full','He sells it for 4 coins','It replaces the Corn, which is worth nothing'],a:0,w:'The Trading House has only 4 spaces. Once full, nobody can sell there.'},
   {k:'vider',q:'Everyone has played. What happens to the Trading House?',o:['Ana empties it: it is full','The barrels stay for the next phase','Only the duplicate Tobacco is removed'],a:0,w:'At the end of the phase, the Trader empties the Trading House if it is full. With 3 barrels, they would have stayed.'}]},
 c5:{t:'Your turn: a Shipment phase, without guidance',h:'Three players. The 5-hold ship already carries 2 Corn. Ana chose the Captain. Loading goes around until nobody can load anymore.',bravo:'Phase played without a mistake: you know how to load, and what is left at the end.',
  b:{plusgros:['An empty ship: the one that loads the most','navires'],oblig:['Loading is mandatory, and as much as possible','capitaine'],deux:['Never two ships with the same type','navires'],priv:['The Captain\'s advantage, only once','capitaine'],garder:['End of phase: only one barrel kept','stocker'],vider:['Only full ships are emptied','stocker']},
  pas:[{k:'plusgros',q:'Ana loads her 5 Coffee. The 4-hold and 6-hold ships are empty. Where do they go?',o:['On the 6-hold ship: 5 Coffee','On the 4-hold ship: 4 Coffee','On either, as she likes'],a:0,w:'The 6-hold ship lets her load 5 barrels, the 4-hold only 4: she must take the 6. She earns 5 VP, plus 1 VP of advantage.'},
   {k:'oblig',q:'Bruno has 4 Sugar. He would rather sell them later. What must he do?',o:['Load his 4 Sugar on the 4-hold ship','Pass and keep his Sugar','Load just 1 Sugar'],a:0,w:'If he can load, he must load, and as much as possible: 4 Sugar, which fill the ship. 4 VP.'},
   {k:'deux',q:'Carla has 3 Sugar and 2 Coffee. The Sugar ship is full, the Coffee ship has 1 space. What does she do?',o:['She loads 1 Coffee','She loads her Sugar on the 5-hold ship','Nothing: her Sugar has no room left'],a:0,w:'Sugar already has its ship, which is full: no other ship may take it. She can load Coffee, so she must: 1 Coffee, which fills the ship.'},
   {k:'priv',q:'Ana loads her 2 Corn on the Corn ship. How many VP?',o:['2 VP','3 VP','1 VP'],a:0,w:'1 VP per barrel. The Captain\'s advantage only counts once in the phase: Ana already got it.'},
   {k:'garder',q:'Nobody can load anymore. Carla still has 3 Sugar and 1 Coffee, with no Warehouse. What does she keep?',o:['A single barrel, for example the Coffee','Her 3 Sugar','1 Sugar and 1 Coffee'],a:0,w:'Without a Warehouse, everyone keeps only 1 barrel in total. The rest goes back to the supply.'},
   {k:'vider',q:'Which ships does Ana empty?',o:['The Sugar and Coffee ships, which are full; the Corn ship keeps its 4 barrels','All three ships','None: they are emptied at the start of the next phase'],a:0,w:'Only full ships are emptied. The Corn ship keeps its 4 barrels, and its type, for the next phase.'}]},
 c6:{t:'Your turn: an Island, one decision per phase',h:'Your Island has six occupied Commercial Buildings. In each phase, the Building concerned is outlined.',bravo:'Five decisions without a mistake: you can read what your Buildings change.',
  n:['An opponent chose the Planter. There are Quarries left.','You build a Large Sugar Mill (3 semicircles).','Production phase: you produce 2 Corn, 1 Sugar and 1 Tobacco.','Trade phase: the Trading House holds Sugar, Tobacco and Coffee.','Shipment phase: you have 4 Corn, and the Corn ship is full.'],
  b:{hacienda:['Hacienda: a face-down Estate, before the normal action','hacienda'],ecole:['School: a single worker, from the supply','ouvrier-offert'],usine:['Factory: the number of types produced','port'],comptoir:['Office: a duplicate allowed, still 1 barrel','marches'],chantier:['Wharf: a Chartered Ship, once per phase','port']},
  pas:[{k:'hacienda',q:'What can you do in this phase?',o:['Place the top Estate of a face-down stack, then take a Quarry','Take two Quarries','Take a Quarry instead of the face-down Estate'],a:0,w:'The Hacienda first gives a face-down Estate, placed at once. Then your normal action: thanks to the Builders Yard, a Quarry instead of an Estate.'},
   {k:'ecole',q:'What does the School bring you?',o:['1 worker from the supply, placed on the Large Sugar Mill','3 workers, one per semicircle','1 worker from the Work Register, placed where you like'],a:0,w:'The School places a single worker, from the supply (from the Work Register only if the supply is empty), and only on the Building just built. The Hospital does the same for an Estate or a Quarry.'},
   {k:'usine',q:'How many coins does the Factory bring?',o:['2 coins','4 coins','3 coins'],a:0,w:'The Factory counts the types produced, not the barrels: 3 types, 2 coins.'},
   {k:'comptoir',q:'You sell a Tobacco. What happens?',o:['You sell it for 3 coins, thanks to the Office','Impossible: there is already Tobacco','You sell both your types for 6 coins'],a:0,w:'The Office lets you sell a type already present, if there is room left. Still only 1 barrel.'},
   {k:'chantier',q:'What can you do with your 4 Corn?',o:['Ship them on a Chartered Ship with the Wharf: 4 VP','Nothing: Corn already has its ship','Ship 2 of them on the Chartered Ship'],a:0,w:'Once per phase, the Wharf ships all your barrels of one type on a Chartered Ship, with no limit, at 1 VP per barrel. Using it is optional.'}]},
 c7:{t:'Your turn: scoring, without guidance',h:'Game end. You have 25 VP in chips and 15 workers. Your Fortress has no worker.',bravo:'Correct scoring: you can score a game.',
  n:['The VP printed on your Buildings: the small number on the right of each tile.','Your Fortress, without a worker.','Your Residence, occupied: 11 Countryside spaces are filled.','Your City Hall, occupied.','The total.'],
  b:{imprimes:['Printed VP count, occupied or not','tuile'],bonus:['A Large Building\'s bonus needs a worker','grands'],residence:['Residence: by Countryside spaces filled','grands'],palais:['City Hall: Commercial Buildings only','bonus'],total:['Chips + printed VP + bonuses of occupied Large Buildings','decompte']},
  pas:[{k:'imprimes',q:'How many printed VP in total?',o:['21','17','13'],a:0,w:'1 + 2 + 3 + 3 + 4 + 4 + 4 = 21. The Fortress without a worker keeps its 4 printed VP.'},
   {k:'bonus',q:'What bonus does the Fortress bring?',o:['None: it has no worker','5 VP: 15 workers divided by 3','None, and it loses its 4 VP too'],a:0,w:'A Large Building\'s bonus needs a worker on it at the end of the game. Its 4 printed VP are already counted.'},
   {k:'residence',q:'What bonus does the Residence bring?',o:['6 VP','4 VP','11 VP'],a:0,w:'11 Countryside spaces filled: 6 VP (1 to 9: 4; 10: 5; 11: 6; 12: 7).'},
   {k:'palais',q:'What bonus does City Hall bring?',o:['6 VP','7 VP','4 VP'],a:0,w:'1 VP per Commercial Building, occupied or not, itself included: Small Market, Large Market, Harbor, Residence, Fortress, City Hall. The Tobacco Storage is a Production Building.'},
   {k:'total',q:'What is your score?',o:['58','63','52'],a:0,w:'25 (chips) + 21 (printed VP) + 6 (Residence) + 6 (City Hall) = 58.'}]}},
rp:{part:'Have you played this game before?',rep:{t:'Yes, and I need a refresher',l:'Fourteen situations covering the core of the game and its pitfalls. Each mistake shows you the one step to review.',lt:'Refresher path',h:'Answer from memory, without rereading. Nothing is saved to your progress.',bravo:'No mistakes: you are ready to play.',revoir:'Here is what slipped. Each line marked ✗ opens the step to review.'},
 av:{t:'Mini-quiz before you play again',l:'The skeleton of a round and five pitfalls, in six questions. To do just before opening the box.',lt:'Six questions before the game',h:'Two minutes, from memory. Nothing is saved to your progress.',bravo:'No mistakes: enjoy the game.',revoir:'Each line marked ✗ opens the step to review before playing.'}},
ep:{t:'Final test: two rounds, without help',h:'Four players: Ana is Governor, then Bruno, Carla and Diego. No guidance; the reference sheet is allowed.',bravo:'Two rounds without a mistake. You can play: all that is missing is the box.',revoir:'Test over. Each line marked ✗ opens the step to review; then take the test again: one run without a mistake completes the path.',
 b:{m1:['Choosing a role: its coins, the order, the advantage','tour'],m2:['Quarries, capped by section','carrieres'],m3:['Only the Planter takes a Quarry','paysan'],m4:['The Recruiter: supply, then the Work Register one by one','recruteur'],m5:['The Work Register: at least the number of players','registre'],m6:['Producing: the smaller of two numbers; the bonus barrel','producteur'],m7:['End of the round: 1 coin per role not chosen','fin-du-tour'],m8:['The Trading House refuses duplicates','maison'],m9:['The empty ship that loads the most; if equal, your choice','navires'],m10:['An end condition: finish the round','fin']},
 pas:[{k:'m1',q:'Ana, the Governor, chooses the Builder, which carries 2 coins. What does she get, and who buys first?',o:['The 2 coins; she buys first, with a 1-coin discount','The 2 coins; Bruno buys first, to the Governor\'s left','Nothing: those coins go back to the Bank; she buys first'],a:0,w:'The player who chooses a role takes its coins and always acts first, alone with the advantage.'},
  {k:'m2',q:'Bruno has 2 occupied Quarries and is not the Builder. He buys the Harbor (cost 8, third section). How much does he pay?',o:['6 coins','5 coins','8 coins'],a:0,w:'In the third section, up to 3 Quarries count: both his Quarries help. 8 − 2 = 6.'},
  {k:'m3',q:'Bruno chooses the Planter. Carla, with no Builders Yard, would like a Quarry. What can she do?',o:['Take a face-up Estate, or nothing','Take a Quarry, placed without a worker','Take a Quarry, but after everyone else'],a:0,w:'Only the Planter may take a Quarry, thanks to the advantage; the others need an occupied Builders Yard.'},
  {k:'m4',q:'Carla chooses the Recruiter. The Work Register holds 6 workers. How many workers does she receive in total?',o:['3','2','4'],a:0,w:'1 from the supply (advantage), then the Work Register is shared out one by one from her: Carla, Diego, Ana, Bruno, Carla, Diego. Total: 3.'},
  {k:'m5',q:'End of the phase: 3 semicircles are empty on all players\' Buildings, the supply has 10 workers. How many workers go on the Work Register?',o:['4','3','10'],a:0,w:'As many as empty semicircles on Buildings, but at least the number of players: 4.'},
  {k:'m6',q:'Diego chooses the Craftsman. He has 3 occupied Sugar Estates, an occupied Small Sugar Mill and 1 occupied Corn. What does he get?',o:['1 Sugar and 1 Corn, then 1 more barrel, Sugar or Corn','3 Sugar and 1 Corn, then 1 more barrel','1 Sugar and 1 Corn, then 1 extra Coffee'],a:0,w:'The Small Sugar Mill has only one semicircle: 1 Sugar. Corn needs no Building. The bonus barrel is of a Good produced during the phase.'},
  {k:'m7',q:'All four players have chosen. The Trader, the Captain and the Adventurer are left. What happens?',o:['1 coin from the Bank on each; the Governor card passes to Bruno','Nothing: they go back to the middle','1 coin on each; Ana stays Governor'],a:0,w:'The Governor places 1 coin on each role not chosen, then the Governor card passes to the left.'},
  {k:'m8',q:'Next round. Bruno chooses the Trader. The Trading House holds Tobacco and Corn. He has 1 Tobacco and 1 Coffee, no Building. What does he sell?',o:['The Coffee: 4 + 1 = 5 coins','The Tobacco: 3 + 1 = 4 coins','The Tobacco and the Coffee: 9 coins'],a:0,w:'Tobacco is already in the Trading House: without an Office, no duplicate. He sells a single barrel, his Coffee, plus 1 coin of advantage.'},
  {k:'m9',q:'Carla chooses the Captain. The 6- and 7-hold ships are empty, the 5-hold carries 4 Sugar. She loads her 6 Tobacco. Where?',o:['On the 6 or the 7, as she likes: 6 barrels either way','On the 7, the largest, no choice','On the Sugar ship, which still has a space'],a:0,w:'Among empty ships, the one that lets you load the most barrels. Here both take 6: she chooses. A ship carries only one type.'},
  {k:'m10',q:'During this phase, Carla takes the last VP chip. What happens?',o:['Further VP go on paper, the round is finished, then you score','The game stops at once','One more full round is played, then you score'],a:0,w:'Taking the last VP chip triggers the end: further VP are kept on paper and the current round is finished, then you score.'}]},
sc:{pas:'Moment {n} of {t}',non:'No.',suite:'Continue',voir:'See the summary',re:'Start again',revoir:'Review "{t}"',revoir2:'Look at the lines marked ✗, then start again: one run without a mistake completes this step.'},
ps:{t:'Your turn: the next round, without guidance',h:'Round 2: Bruno is Governor. Six moments of the round; each time, say what happens. Nobody whispers the rule.',
 bravo:'Round played without a mistake. You can run a game: what follows adds building, trading and shipping.',
 b:{recrut:['The Recruiter\'s advantage comes from the supply; the Work Register is shared out starting with them','recruteur'],portrait:['A worker goes onto the Portrait only if no semicircle is free','recruteur'],registre:['The Work Register: empty semicircles on Buildings, at least the number of players','registre'],carriere:['Only the Planter takes a Quarry; the tile arrives without a worker','paysan'],prod:['Producing: occupied Estate and Building, except for Corn','producteur'],fin:['End of the round: 1 coin per role not chosen, the Governor card passes to the left','fin-du-tour']},
 pas:[{k:'recrut',q:'Bruno, the Governor, chooses the Recruiter. How do the workers arrive?',o:['Bruno takes 1 worker from the supply, then the Work Register is shared out: Bruno, Carla, Ana','The Work Register is shared out starting with Bruno, and he takes 1 extra worker from the Work Register','Everyone takes 1 worker from the supply, Bruno takes 2'],a:0,w:'The advantage comes from the supply. Then the 3 workers of the Work Register go one by one from the Recruiter: Bruno gets 2, Carla 1, Ana 1.'},
  {k:'portrait',q:'Carla has 1 worker to place. Her Corn is occupied, her Sugar is empty. Where does the worker go?',o:['On the Sugar','On the Portrait, until she gets a Sugar Mill','On the Corn, next to the first one'],a:0,w:'A semicircle is free: the worker goes there. The Portrait is only used when nothing is free, which is Bruno\'s case: his 2 workers wait there. Ana occupies her Quarry.'},
  {k:'registre',q:'End of the phase. Nobody has a Building. How many workers does Bruno put back on the Work Register?',o:['3','0','4'],a:0,w:'Count the empty semicircles on Buildings: none. The minimum applies: as many workers as players, 3.'},
  {k:'carriere',q:'Carla chooses the Planter and takes a Quarry. Now it is Ana\'s turn; she has no Builders Yard. What may she take?',o:['A face-up Estate, placed without a worker','A Quarry, placed without a worker','A face-up Estate, with a worker from the supply'],a:0,w:'Without a Builders Yard, only the Planter takes a Quarry. Ana takes a Coffee, Bruno a Sugar; both tiles arrive without a worker. Carla then renews the face-up Estates.'},
  {k:'prod',q:'Ana chooses the Craftsman. Carla has her Corn and her Sugar occupied, without a Sugar Mill. What does she produce?',o:['1 Corn','1 Corn and 1 Sugar','Nothing: Ana chose the Craftsman'],a:0,w:'Corn is produced without a Building; Sugar needs an occupied Sugar Mill. Carla: 1 Corn, Bruno: 1 Corn. Ana produced nothing: she gets no bonus barrel.'},
  {k:'fin',q:'All three roles have been chosen. What happens at the end of the round?',o:['1 more coin on the Builder, the Trader and the Captain, which then carry 2 each; the Governor card passes to Carla','1 coin only on the roles that carry none yet; the Governor card passes to Carla','1 coin on the Builder, the Trader and the Captain; Bruno stays Governor'],a:0,w:'The Governor places 1 coin on each role not chosen, even if it already carries some: they pile up. Then the Governor card passes to the left, to Carla.'}]},
e:{
'epreuve':{t:'Final test: two rounds, without help',l:'Ten moments of a four-player game, with cases you have not seen yet. The reference sheet is allowed, as at the table.'},
'construire-seul':{t:'Building, on your own',l:'Five purchases on your Island, without guidance. For each one, say what it costs, or whether it is impossible.'},
'marchand-seul':{t:'A Trade phase, on your own',l:'Four players at the Trading House, one after another, then the end of the phase. Each time, say what happens.'},
'capitaine-seul':{t:'A Shipment phase, on your own',l:'Three players, three ships, a whole phase to the end. Each time, say what the rule requires.'},
'domaine-seul':{t:'Reading an Island',l:'An Island full of Commercial Buildings, and one decision per phase. What each Building changes, without rereading its card.'},
'decompte-seul':{t:'Scoring, on your own',l:'An Island at the end of the game. Score it line by line, as at the table.'},
'tour-montre':{t:'A full round, shown',l:'Before the details of each role, here is a first round with three players, from the first choice to the end of the round. Every step will come back in the following steps.'},
'premier-tour':{t:'Your first round, on your own',l:'The next round, without guidance: at each moment, say what happens. No new rule, only those of this chapter.'},
but:{t:'Object of the game',l:'You run a farm: you plant, recruit and produce, then sell and ship. Whoever has the most Victory Points (VP) at the end wins. The game ends at the end of a round, once the Work Register can no longer be refilled, a player has filled all 12 City spaces, or the last VP chip is taken.'},
domaine:{t:'Your Island',l:'Your Island board has two areas: the Countryside at the top, the City at the bottom. What matters are the semicircles: a tile only works if a worker stands on it.'},
tour:{t:'Choosing a role',l:'In each phase, one player chooses a role. Everyone performs that role\'s action, but the player who chose it acts first, and only they get the advantage.',
 p:[['People often think everyone gets the advantage.','Wrong: everyone performs the action, but only the player who chose the role gets the advantage.'],
    ['People start every phase with the Governor.','Wrong: each phase starts with the player who chose the role, then goes clockwise. The Governor only chooses first.']]},
paysan:{t:'The Planter',l:'The Planter develops the Countryside: a new Estate for everyone, and a Quarry for the player who chose it, if they want one.',
 p:[['People place their new Estate with a worker, or expect it to produce at once.','Wrong: the tile arrives without a worker and only produces once occupied, after a Recruitment phase.'],
    ['Everyone helps themselves to the Quarry stack.','Wrong: only the Planter may take a Quarry, thanks to the advantage. Others need an occupied Builders Yard.']]},
recruteur:{t:'The Recruiter: receiving and placing workers',l:'This is the only time your workers arrive and move. The Work Register is shared out one worker at a time, then everyone places theirs.',
 p:[['People take the advantage worker from the Work Register.','Wrong: it comes from the supply, before the share-out. The Work Register is then shared among everyone, starting with the Recruiter.'],
    ['In many worker-placement games, you move your workers whenever you like.','Not here: workers are placed and moved only in the Recruitment phase. For the rest of the round, they stay put.'],
    ['People leave a worker on the Portrait "for later".','Wrong: a worker goes onto the Portrait only if there is no empty semicircle left on your Island.']]},
registre:{t:'Refilling the Work Register',l:'Once everyone has placed their workers, the Recruiter refills the Work Register for next time. Nothing on the table reminds you.',
 p:[['People forget to refill the Work Register, or count the empty semicircles of Estates.','Only the empty semicircles on Buildings count, across all players, with at least as many workers as players.']]},
producteur:{t:'The Craftsman',l:'Everyone produces. For almost every Good, you need both the Estate and the Building that processes it, both occupied.',
 p:[['People count one barrel per occupied Estate, Building or not.','Wrong, except for Corn: Fruit, Sugar, Tobacco and Coffee also need an occupied space in the Production Building of the same type. A Building that is built but empty produces nothing.'],
    ['People produce as much as they have occupied Estates.','Each worker in a Production Building processes 1 barrel: you produce the smaller of the two numbers, occupied Estates or occupied spaces.'],
    ['The Craftsman picks the bonus barrel from any Good.','Wrong: they take 1 barrel of a Good they produced during this phase, once everyone has produced.']]},
'fin-du-tour':{t:'The end of the round',l:'Once everyone has chosen a role, the round ends. Two steps that nothing reminds you of prepare the next one.',
 p:[['People forget the coins on roles nobody took.','The Governor places 1 coin from the Bank on each role not chosen. These coins pile up from round to round.'],
    ['People only take a role if they can perform its action.','Wrong: the action is optional, except the Captain\'s. You may take a role for its coins, or to keep its phase from the others.']]},
batisseur:{t:'The Builder',l:'Everyone may buy one Building and place it in their City. The player who chose the Builder pays 1 coin less.',
 p:[['People buy a Building they already own, to stack its effect.','Wrong: you never own the same Building twice.']]},
carrieres:{t:'Quarries lower the price',l:'Each occupied Quarry takes 1 coin off a Building\'s price, up to a cap set by the Building\'s section on the board.',
 p:[['People subtract all their occupied Quarries from the price.','Wrong: the cap depends on the Building\'s section: 1 Quarry in the top section, 2 in the second, 3 in the third, 4 for Large Buildings.'],
    ['With enough discounts, the Bank pays you.','Wrong: a Building never costs less than 0.']]},
ville:{t:'A full City and Large Buildings',l:'Your City has 12 spaces. A Large Building takes two, and a full City ends your purchases… and the game.',
 p:[['The Builder expects the advantage even without building.','Wrong: if they buy nothing, they get nothing.'],
    ['People place a Large Building on the last free space.','Wrong: it needs 2 adjacent free spaces. You may move your Buildings to free them, never remove any.']]},
tuile:{t:'What a Building tile tells you',l:'Each tile shows its cost, its VP and its semicircles. Commercial Buildings change a rule; Production Buildings process a crop.',
 p:[['People do not count the VP of a Building left without a worker.','Wrong: printed VP always count, occupied or not. Only the bonus of Large Buildings needs a worker.']]},
marchand:{t:'The Trader',l:'Everyone may sell one barrel to the Trading House, for coins. The Trader earns 1 coin more.'},
maison:{t:'The Trading House',l:'The Trading House has only 4 spaces and refuses duplicates. It is only emptied when full.',
 p:[['People sell a barrel of a type already in the Trading House.','Forbidden, except for a player with an occupied Office.'],
    ['People empty the Trading House at the end of every Trade phase.','Wrong: the Trader only empties it when it is full. Otherwise its barrels stay and block their type for next time.']]},
aventurier:{t:'The Adventurer',l:'The only role with no action: it brings one coin to the player who takes it, and nothing to the others.'},
capitaine:{t:'The Captain: loading',l:'Players load their barrels onto ships for VP, and it goes around the table as long as someone can load. Nothing here is optional.',
 p:[['People keep their barrels to sell later instead of loading.','Wrong: if you can load, you must load. You only choose the type, among those that can be loaded.'],
    ['People load part of their barrels, or two types at once.','Wrong: each time you load, one type only, and as many barrels of that type as possible.'],
    ['The Captain takes the bonus VP at every load.','Wrong: 1 extra VP only once in the phase, if they loaded at least 1 barrel.']]},
navires:{t:'Which ship?',l:'Each ship carries one type only, and each type has only one ship. Choosing a ship follows a precise rule.',
 p:[['The Tobacco ship is full: people start another ship for Tobacco.','Wrong: no two ships ever carry the same type, even when the first one is full.'],
    ['People take any empty ship they like, or always the largest.','Wrong: you take the empty ship that lets you load the most barrels. If they allow the same number, you choose.']]},
stocker:{t:'End of the phase: keeping a barrel',l:'Once nobody can load anymore, everyone keeps almost nothing, and only full ships are emptied.',
 p:[['People keep one barrel of each type, or empty every ship.','Everyone keeps only 1 barrel in total; the rest goes back to the supply. Only full ships are emptied: the others keep their cargo and their type.']]},
entrepots:{t:'Warehouses',l:'The Small and Large Warehouses let you keep whole types, on top of the usual barrel.',
 p:[['With a Warehouse, people keep their barrels instead of loading them.','Wrong: you load first, like everyone; the Warehouse only works at the end of the phase.']]},
hacienda:{t:'The Hacienda and the Builders Yard',l:'Two Buildings for the Planting phase: an extra Estate for one, a Quarry for everyone for the other.',
 p:[['With the Hacienda and the Builders Yard, people take two Quarries.','Wrong: the Hacienda always gives a face-down Estate. The Builders Yard only applies to your normal action.']]},
'ouvrier-offert':{t:'A free worker: Hospital and School',l:'These two Buildings work the same way: a worker arrives with the tile, one in your Countryside, the other in your City.',
 p:[['People fill the whole new Building through the School, with workers from the Work Register.','Wrong: a single worker, taken from the supply, and from the Work Register only if the supply is empty. Same rule for the Hospital.']]},
marches:{t:'Selling better: Markets and the Office',l:'Three Buildings for the Trade phase: two bring more coins, the third accepts duplicates.',
 p:[['With an Office, people sell into a full Trading House, or several barrels.','Wrong: the Office only lifts the ban on duplicates. Still 1 barrel, and nothing if the Trading House is full.']]},
port:{t:'The Factory, the Harbor and the Wharf',l:'The Factory pays for the variety of your production; the Harbor and the Wharf bring VP when you load.',
 p:[['The Factory pays for every barrel produced.','Wrong: it counts the types of Goods produced, not the barrels.']]},
fin:{t:'The three end conditions',l:'Three events announce the end. None of them stops the game on the spot.',
 p:[['In many games, play stops as soon as the condition is met.','Not here: the current round is always finished, down to the last role, then you score.']]},
grands:{t:'Large Buildings',l:'Five Buildings at 10 coins, on 2 spaces. Each is worth 4 VP, plus a bonus if it is occupied at the end of the game.',
 p:[['People count the bonus of an empty Large Building, or take away its 4 VP too.','Its 4 printed VP always count. The bonus needs a worker on it at the end of the game.']]},
bonus:{t:'Fortress, Customs House, City Hall',l:'Three more bonuses, counting three different things: your workers, your VP chips, your Commercial Buildings.',
 p:[['City Hall counts every Building, the Customs House every VP.','Wrong: City Hall only counts Commercial Buildings, itself included; the Customs House only the VP chips earned during the game.']]},
decompte:{t:'Scoring',l:'Three sources of VP, added up once the last round is over.'}
},
/* new questions, referred to in STEPS as ['n', key] */
q:{
but:{q:`Where do VP come from at the end of the game?`,o:[`VP chips earned by shipping, VP printed on Buildings and bonuses of occupied Large Buildings`,`VP chips, plus leftover coins and barrels`,`VP printed on Buildings and on Estates`],a:0,w:`Three sources: VP chips earned by shipping, VP printed on your Buildings, bonuses of your occupied Large Buildings. Coins and barrels only break ties.`},
portrait:{q:`Recruitment phase. You receive 2 workers. There is one empty semicircle on your Coffee Roaster and one on a Corn Estate. Where do they go?`,o:[`One on each empty semicircle`,`One on the Coffee Roaster, the other on the Portrait for later`,`Both on the Portrait, until you build`],a:0,w:`A worker goes onto the Portrait only if no semicircle is free. Here two semicircles are waiting: each worker takes one.`},
reste:{q:`The last player has just played their role. What is left before the next round?`,o:[`Nothing: the player to the Governor's left chooses a role`,`The Governor places 1 coin on each role not chosen, the cards come back, the Governor card passes to the left`,`Everyone takes 1 coin from the Bank, then the Governor card passes to the left`],a:1,w:`End of the round: 1 coin from the Bank on each role not chosen, everyone returns their card, and the Governor card passes to the player on the left.`},
plafond:{q:`You have 2 occupied Quarries and buy the Office (cost 5, second section) without being the Builder. How much do you pay?`,o:[`3`,`4`,`5`],a:0,w:`Cap of 2 Quarries in the second section: both your Quarries count, exactly at the cap. 5 − 2 = 3.`},
sans:{q:`You chose the Builder, but no Building interests you. What do you get?`,o:[`1 coin, for the advantage`,`Nothing`,`Nothing, and you must still build`],a:1,w:`The advantage is a discount: if the Builder builds nothing, they get nothing. Building remains optional.`},
rien:{q:`You are the Trader. The Trading House is empty and you only have one Corn barrel. What can you do?`,o:[`Sell it: 0 coins, plus 1 coin of advantage`,`Nothing: Corn cannot be sold`,`Sell it for 0 coins: the advantage does not apply to Corn`],a:0,w:`Selling Corn for 0 coins is allowed, and the Trader gets the price plus 1 coin of advantage: 1 coin. Selling nothing would bring nothing.`},
maximum:{q:`The Sugar ship has 3 free spaces; the other ships carry other Goods. You have 5 Sugar and nothing else. What do you load?`,o:[`3 Sugar`,`1 Sugar, to keep the rest`,`Nothing: you wait for a ship to empty`],a:0,w:`You must load, and as much as possible: 3 Sugar, which fill the ship. The other 2 wait for the end of the phase.`},
entrepot:{q:`You have an occupied Small Warehouse and 4 Coffee. The Coffee ship has 2 free spaces. What do you do?`,o:[`I load 2 Coffee; at the end of the phase, the Warehouse keeps the other 2`,`I keep my 4 Coffee in the Warehouse, without loading`,`I load 2 Coffee and lose the other 2`],a:0,w:`A Warehouse never exempts you from loading: you first load as much as you can. At the end of the phase, the Small Warehouse keeps all barrels of one type: your 2 remaining Coffee.`},
score:{q:`Game end. You have 23 VP in chips, your Buildings show 14 printed VP in total, and your Residence is occupied with 10 Countryside spaces filled. Your score?`,o:[`42`,`37`,`46`],a:0,w:`Chips (23) + printed VP of all your Buildings, Residence included (14) + bonus of the occupied Residence, 10 spaces filled (5) = 42.`}
}
};
/*rap*/
/* questions du rappel « Avant de continuer » : générées par outils/site/rappels.py depuis outils/site/rappels/puerto-rico.txt, ne pas modifier ici */
PARC.rap={
"tour-montre": {
"de": "but",
"q": "You choose the Craftsman. Do the other players produce too?",
"o": [
"Yes: everyone performs the action, only you get the advantage",
"No: only the player who chose acts",
"Only those with a Production Building"
],
"a": 0,
"w": "Everyone performs the chosen role's action; only the player who chose it gets its advantage."
},
"paysan": {
"de": "domaine",
"q": "On your Island board, where do your Estates go, and where do your Buildings go?",
"o": [
"Estates and Quarries on the 12 Countryside spaces at the top, Buildings on the 12 City spaces at the bottom",
"Everything on the same spaces, in order of arrival",
"Estates on the Portrait"
],
"a": 0,
"w": "12 Countryside spaces at the top, 12 City spaces at the bottom. The Portrait holds your coins, your barrels and workers with no room."
},
"recruteur": {
"de": "tour",
"q": "It's your turn to choose, and no role interests you. Can you choose nothing?",
"o": [
"No: choosing is mandatory; performing the action is optional (except for the Captain)",
"Yes, you pass",
"Yes, and you take 1 coin"
],
"a": 0,
"w": "Choosing a role is mandatory. Anyone who can't or won't act is simply skipped, except with the Captain."
},
"registre": {
"de": "tour",
"q": "With 4 players, how many roles does each player choose per round?",
"o": [
"One",
"Two",
"Three"
],
"a": 0,
"w": "One role per player per round. Only with two players does each choose three."
},
"producteur": {
"de": "paysan",
"q": "There are no Quarries left. What does the Planter's advantage give you?",
"o": [
"Nothing: the Planter loses the advantage",
"A second Estate",
"1 coin instead"
],
"a": 0,
"w": "The Planter's advantage is the Quarry. No more Quarries, no more advantage."
},
"fin-du-tour": {
"de": "recruteur",
"q": "Recruitment phase. Can you move a worker already placed to another tile on your Island?",
"o": [
"Yes, freely, during this phase",
"No: a placed worker never moves again",
"Only to a Building"
],
"a": 0,
"w": "During the Recruitment phase, everyone places their new workers and may freely move the old ones."
},
"premier-tour": {
"de": "registre",
"q": "The worker supply is empty. What does the Recruiter get for the advantage?",
"o": [
"Nothing: the Recruiter loses the advantage",
"A worker taken from the Work Register",
"1 coin instead"
],
"a": 0,
"w": "The advantage worker comes from the supply. Empty supply, no more advantage."
},
"batisseur": {
"de": "producteur",
"q": "You are the Craftsman, but you produced nothing. Do you get an extra barrel?",
"o": [
"No: no production, no advantage",
"Yes, a Corn",
"Yes, of the good of your choice"
],
"a": 0,
"w": "The advantage barrel is of a good the Craftsman produced during this phase."
},
"carrieres": {
"de": "fin-du-tour",
"q": "End of the round. Where do the coins the Governor places on unchosen roles come from?",
"o": [
"From the Bank",
"From the Governor's own coins",
"From whoever chose the Adventurer"
],
"a": 0,
"w": "The Governor places 1 coin from the Bank on each unchosen role."
},
"ville": {
"de": "producteur",
"q": "It's your turn to produce, but there are no Coffee barrels left in the supply. What happens?",
"o": [
"You don't get any: production order matters",
"You get Tobacco instead",
"Coffee barrels are taken from the ships"
],
"a": 0,
"w": "If a good runs out in the supply, the following players get none."
},
"tuile": {
"de": "batisseur",
"q": "You build a Building, without a School. Does it come with a worker?",
"o": [
"No: it arrives empty",
"Yes, a worker from the supply",
"Yes, if you are the Builder"
],
"a": 0,
"w": "The new Building arrives without a worker, except with an occupied School. It only works once occupied."
},
"construire-seul": {
"de": "carrieres",
"q": "You have 4 occupied Quarries and buy a Building from the first section, without being the Builder. How many Quarries lower the price?",
"o": [
"Only one",
"All four",
"Two"
],
"a": 0,
"w": "Cap by section: 1 Quarry in the first section, 2 in the second, 3 in the third, 4 for Large Buildings."
},
"marchand": {
"de": "ville",
"q": "You want a Large Building, but your free City spaces aren't adjacent. Can you move your Buildings to make room?",
"o": [
"Yes: you may rearrange them, never remove any",
"No: a placed Building never moves",
"Yes, by discarding a small Building"
],
"a": 0,
"w": "Rearranging your Buildings for a Large one is allowed; removing one, never."
},
"maison": {
"de": "tuile",
"q": "Once the Building is built, what is the number in its first semicircle for?",
"o": [
"Nothing: it was its cost",
"Its end-of-game VP",
"The number of workers it holds"
],
"a": 0,
"w": "The first semicircle shows the cost; the VP are at the top right."
},
"aventurier": {
"de": "tuile",
"q": "What does a Commercial Building's icon tell you?",
"o": [
"The phase in which its function applies",
"Its VP value",
"The role you must choose to use it"
],
"a": 0,
"w": "Commercial Building functions are optional; their icon tells you in which phase they apply."
},
"marchand-seul": {
"de": "marchand",
"q": "You are not the Trader and have no selling Building. You sell a Sugar barrel. How much do you get?",
"o": [
"2 coins",
"3 coins",
"1 coin"
],
"a": 0,
"w": "Prices: Corn 0, Fruit 1, Sugar 2, Tobacco 3, Coffee 4. The Trader's advantage adds 1."
},
"capitaine": {
"de": "marchand",
"q": "You chose the Trader, but you sell nothing. Do you get the advantage coin?",
"o": [
"No: no sale, no coin",
"Yes, you earn it by choosing",
"Yes, if the Trading House is full"
],
"a": 0,
"w": "The advantage coin is added to a sale's price. If the Trader sells nothing, they don't get it."
},
"navires": {
"de": "aventurier",
"q": "You choose the Adventurer, with no coins on it. What do you get?",
"o": [
"1 coin from the Bank",
"Nothing: the Adventurer has no action",
"A worker"
],
"a": 0,
"w": "The Adventurer earns 1 coin, plus any coins on the card. The other players do nothing."
},
"stocker": {
"de": "maison",
"q": "End of the Trade phase: the Trading House is full. What happens to it?",
"o": [
"The Trader empties it: the barrels go back to the supply",
"It stays full until the next Trade phase",
"Only the cheapest barrel is removed"
],
"a": 0,
"w": "Full at the end of the phase, the Trading House is emptied. Otherwise, its barrels stay for the next Trade phase."
},
"entrepots": {
"de": "capitaine",
"q": "Every player has loaded once, but Ana still has barrels that can be shipped. Is the Shipment phase over?",
"o": [
"No: it goes around until nobody can load any more",
"Yes: one load per player",
"Yes, except for the Captain"
],
"a": 0,
"w": "The Captain loads first, then everyone clockwise, going around several times if needed."
},
"capitaine-seul": {
"de": "navires",
"q": "The 5-hold ship already carries 2 Corn. Can you load Sugar on it?",
"o": [
"No: a ship carries only one kind of good",
"Yes, if there's room left",
"Yes, if you are the Captain"
],
"a": 0,
"w": "One ship, one kind of good. And two ships never carry the same kind."
},
"hacienda": {
"de": "stocker",
"q": "During the Production phase, you have 7 barrels on your Portrait, with no Warehouse. Must you return any?",
"o": [
"No: storage is only checked at the end of the Shipment phase",
"Yes, all but one",
"Yes, any above 5"
],
"a": 0,
"w": "Outside the end of the Shipment phase, you may have as many barrels as you like."
},
"ouvrier-offert": {
"de": "entrepots",
"q": "You have only an occupied Large Warehouse. What do you keep at the end of the Shipment phase?",
"o": [
"All barrels of 2 kinds, plus the usual barrel",
"All barrels of 2 kinds, without the usual barrel",
"All barrels of 3 kinds"
],
"a": 0,
"w": "Small Warehouse: 1 kind. Large: 2 kinds. Both: 3 kinds. Always on top of the usual barrel."
},
"marches": {
"de": "navires",
"q": "You load a good no ship carries. Two empty ships let you load the same number of barrels. Who chooses?",
"o": [
"You",
"The Captain",
"The larger ship must be used"
],
"a": 0,
"w": "Several empty ships: the one that lets you load the most. If the load is the same, you choose."
},
"port": {
"de": "hacienda",
"q": "With the Hacienda, you draw an Estate you don't like. Can you discard it?",
"o": [
"No: you place it at once",
"Yes, and you draw another",
"Yes, and you take 1 coin instead"
],
"a": 0,
"w": "Hacienda: the top Estate of a face-down pile, placed at once, with no discard allowed. Then your normal action."
},
"domaine-seul": {
"de": "ouvrier-offert",
"q": "Occupied Hacienda and Hospital: in the Planting phase, you place two tiles. How many workers does the Hospital give you?",
"o": [
"Just one, on either tile",
"Two, one per tile",
"None: the Hacienda cancels it"
],
"a": 0,
"w": "With the Hacienda, the Hospital's worker goes on either of the two tiles, but there is only one."
},
"fin": {
"de": "marches",
"q": "Occupied Large Market, no Small Market. You sell a Fruit barrel, without being the Trader. How much do you get?",
"o": [
"3 coins",
"2 coins",
"4 coins"
],
"a": 0,
"w": "Fruit 1 coin, +2 with the Large Market (+3 if there were also an occupied Small Market)."
},
"grands": {
"de": "port",
"q": "Occupied Harbor: you load twice during the Shipment phase. How many VP does the Harbor add?",
"o": [
"2: +1 for each load",
"1, once per phase",
"None if you are not the Captain"
],
"a": 0,
"w": "The Harbor gives +1 VP for each load, including with the Wharf."
},
"bonus": {
"de": "port",
"q": "Occupied Factory: in the Production phase, you produce 4 different kinds of goods. How many coins?",
"o": [
"3",
"4",
"5"
],
"a": 0,
"w": "2 kinds: 1 coin; 3: 2; 4: 3; 5: 5. The number of barrels per kind doesn't matter."
},
"decompte": {
"de": "fin",
"q": "End of the Recruitment phase: the supply doesn't have enough workers to refill the Work Register. What happens?",
"o": [
"The game will end at the end of the round",
"The game stops at once",
"Nothing: you refill with what's left"
],
"a": 0,
"w": "This is one of the three end conditions. The current round is always finished."
},
"decompte-seul": {
"de": "grands",
"q": "Occupied Fire Station. You have a Small Sugar Mill and a Tobacco Storage, occupied or not. What bonus?",
"o": [
"3 VP: 1 for the small Production Building, 2 for the large one",
"2 VP",
"4 VP"
],
"a": 0,
"w": "+1 VP per small Production Building, +2 per large one, occupied or not."
}
};
/*/rap*/
