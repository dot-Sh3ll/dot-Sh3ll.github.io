/* Brass: Birmingham, English content. Rules sources: the French rulebook (Funforge, v2018.11) and, for clarifications, the "Teaching Guide and FAQ" (official BGG FAQ).
   Terms: those of the English edition, as used in the Teaching Guide (Canal Era, Rail Era, round, Build, Network, Develop, Sell, Loan, Scout, Pass…).
   Every question gives the right answer first; the engine shuffles the order. p = [[mistake, never shown], good habit shown]. */
const PARC={
blocs:["The setup","Your first turn","Coal, iron and beer","Selling","The other actions","The round and the end of the Canal Era","The Rail Era and the end"],
venir:[],
pos:["Before the game","Two rounds","On your turn · each action","Build action","Network action","When you build or sell","Build action · paying the cost","Sell action","When a tile is flipped","Develop action","Loan action","Scout action","End of the round","End of an Era","End of the Canal Era","End of the game"],
ui:{
 sch:"Diagram {n}",retT:"Welcome back: three questions before you carry on",retP:"They are about steps you have completed. A mistake offers to review the step.",hpT:"Have you played this game before?",hpP:"Two shortcuts, without redoing the whole course.",rapT:"Before you go on: do you remember?",rapP:"One question on a step you've already read. Recalling a rule from memory fixes it better than rereading it, and at the table nobody will show you the text.",rapRev:"Review “{t}”",
 pos:"Where in the game",regles:"The rules",quiz:"Quiz",br:"Good habit",brs:"Good habits",ref:"For reference",nonRegle:"Not quite. The rule:",fait:"Step finished ✓",termine:"finished",
 etapeSur:"Chapter {c} of {nc} · {p} · step {n} of {t}",chSur:"{n} chapter{s} finished out of {t}",bientot:"soon",
 chantier:"More is coming: chapter 7 is being written. Meanwhile, the reference sheet sums up what you've just learned.",versAide:"Open the reference sheet",
 sommaireOn:"Show the contents",sommaireOff:"Hide the contents",
 pas:"Decision {n} of {t}",suite:"Next decision",voir:"See the summary",re:"Start again",non:"No.",revoir:"Review “{t}”",
 assez:"Summary: {n} of {t} without a mistake. That's enough: step finished. Each line marked ✗ opens the step to review.",
 court:"Summary: {n} of {t} without a mistake. You need {m} to finish the step: review the lines marked ✗, then start again.",
 defiT:"Already know this?",defiP:"Try “{t}”. Succeed on the first try and the whole chapter counts as finished.",defiB:"Try it",
 connuT:"Chapter counted as known. Its good habits, all the same:",
 pause:"End of the chapter “{b}”: a good place to stop. A night's rest helps you remember what you learned today.",
 theme:{dark:"Theme: dark",light:"Theme: light"}},
tb:{dev:{"titre": "Your player mat: the Manufacturers", "tu": [["I", "Removed · 1 iron"], ["II", "Removed · 1 iron"], ["III", ""]], "cle": "Crossed out: the two tiles removed by one Develop action, I then II. They go back to the box."},moins3:"−3 levels",carteJ:"Wild card",
 ind:{co:"Cotton Mill",ch:"Coal Mine",fe:"Iron Works",ma:"Manufacturer",ce:"Pottery",br:"Brewery"},
 ab:{co:"Cotton",ch:"Coal",fe:"Iron",ma:"Manuf.",ce:"Pottery",br:"Brewery"},
 lieux:{wo:"Wolverhampton",wa:"Walsall",du:"Dudley",bi:"Birmingham",ox:"Oxford"},merVide:"empty",caseRev:"Income space",bonusOx:"Bonus: +2 income spaces",
 tm2:{recto:"Front",biere:"Needs 1 beer barrel to be sold",verso:"Back",pv:"3 VP",rev:"Income",n:"+5 spaces",leg:"The level 1 Manufacturer, front and back. The front says how many barrels its sale needs. The back, its VP and the income it brings."},
 planAlt:"Four locations of the board, their spaces and the canals between them",
 mainT:"Your hand",pis:{alt:"A section of the Progress Track.",cases:"+{n} spaces",base:"Each space shows its number. The coin under a group of spaces gives the income level of those spaces.",rv:"Copper disc: your Income marker.",pv:"Purple disc: your VP marker.",fl:"Dotted circle: its starting space."},planLeg:{ret:"Black band on top: flipped tile.",hex:"⬡: Link icon.",hl:"Purple frame: the location we're talking about.",mar:"Oxford: a Merchant location. Its Merchant tiles show what they buy. Brown circle: the Merchant's beer barrel.",base:"Four locations of the board, drawn simply.",can:"Blue dashes: an empty canal.",lia:"Solid band: a Link tile.",v:"Copper tile: yours.",a:"Grey tile: your opponent's.",niv:"Roman numeral: level.",cub:"Small squares: cubes on the tile.",res:"Copper banner: a location in your network."},
 tl:{empT:"On your player mat",cout:"Cost printed on the left: £5",recto:"Front",recoit:"Receives 2 coal cubes when built",verso:"Back",lia:"⬡⬡",pv:"1 VP",rev:"Income",n:"+4 spaces",
  leg:"The level 1 Coal Mine on your player mat, then both sides of the tile. On the back: 1 VP, +4 income spaces, and, top right, two icons that count for adjacent Links."},
 carteL:"Location card",carteI:"Industry card",
 cartes:{jl:["j", "", "Wild Location"],ji:["j", "", "Wild Industry"],du:["l","or","Dudley"],cov:["l","pu","Coventry"],wal:["l","ro","Walsall"],sta:["l","ro","Stafford"],coa:["l","or","Coalbrookdale"],bir:["l","pu","Birmingham"],
  fe:["i","","Iron Works"],br:["i","","Brewery"],ma:["i","","Manufacturer"]},
 jouee:"Played",piochee:"Drawn",defaussee:"Discarded",
 argent:"Money",revenu:"Income level",depense:"Spent (on your character tile)",manche:"Round",vous:"You",adv:"Your opponent",depenses:"spent this round",marFer:"Iron Market",marCh:"Coal Market",vide:"empty: £{p} per cube"},
hp:[{id:"reprise",t:"Yes, and I need a refresher",l:"Fourteen situations drawn from the whole tutorial, with their drawings. A mistake? The summary line sends you back to the step to reread.",lab:"rp"},
 {id:"avant-de-jouer",t:"Mini-quiz before you play again",l:"Six questions to check that the rules people forget most are still there. Nothing is saved.",lab:"av"}],
rp:{t:"Refresher course",h:"Nothing is saved: do it again whenever you like.",bravo:"It all came back, without a mistake. Enjoy your game!",revoir:"Refresher finished. Each line marked ✗ opens the step to reread before you play.",
 bq:{charbon:"Coal comes from the nearest connected Coal Mine",biere:"An opponent's beer must be connected",vente:"A Merchant that shows your industry",bonus:"Only the barrel of the Merchant you sell to",rail:"Double placement: the beer comes from a Brewery","construire-rail":"In the Rail Era, several tiles per location"}},
av:{t:"Six questions before the game",h:"The rules most often forgotten. Nothing is saved.",bravo:"Six out of six: you are ready. Enjoy your game!",revoir:"Quiz finished. Each line marked ✗ opens the step to reread before you play.",
 bq:{cartes:"Passing costs a card",reseau:"Your network: your own tiles and Links only",fer:"Iron needs no connection",retourner:"Income moves by spaces, not levels",emprunt:"Loan: 3 levels, not 3 spaces","apres-canaux":"Level 1 tiles leave the main board"}},
e:[
{id:"but",b:0,pos:0,t:"The goal and the two eras",l:"You are an entrepreneur in the English Midlands, between 1770 and 1870. You build industries and link them, first with canals, then with railways. The goal: score the most victory points (VP).",
 r:["<b>The game is played over two eras</b>: first the Canal Era, then the Rail Era. The player with the most VP at the end of the Rail Era wins.",
    "<b>VP are scored at the end of each era</b>. Each player scores for their Links, the canals and railways they built, and for their flipped Industry tiles. We'll get to this business of flipped tiles in chapter 4. A few VP also come during the game, from Merchant beer.",
    "<b>Your cards decide what you build, and where.</b> A Location card lets you build in that location. An Industry card lets you build that industry, in a location in your network (what your network is, you'll see in chapter 2). For each action, you play a card from your hand.",
    "<b>Each era is played in rounds</b>: 10 rounds with 2 players, 9 with 3 players, 8 with 4 players. In each round, every player takes a turn.",
    "<b>A competitive game, but not a solitary one.</b> Other players' canals, coal and beer will often help you, and yours will help them. You'll see how in chapter 3."],
 q:[{q:"End of the Canal Era. Your opponent has 40 VP, you have 32. What happens?",
  o:["The game goes on with the Rail Era: the winner is decided at its end.","Your opponent wins: they have the most VP.","VP start again from zero for the Rail Era."],
  w:"VP scored in the Canal Era are kept, and the game goes on: the winner is decided at the end of the Rail Era."}]},
{id:"plateau",b:0,pos:0,t:"The game board",l:"The game board is a map of the Midlands. Let's go over the things that deserve your attention.",
 r:["<b>Locations</b> show their name on a coloured banner: Birmingham, Dudley, Walsall… Each location has <b>spaces</b>, and each space shows one industry, sometimes two (see diagram 1). An Industry tile goes on a space of the same type.",
    "<b>The lines</b> between locations are canals and railways (see diagram 1). Link tiles go on them: canals during the Canal Era, railways during the Rail Era. <b>Be careful to follow these lines</b>: you can't place a canal or a railway just anywhere, only on a printed line between two locations.",
    "<b>Merchants</b> sit on the edges of the board: Warrington, Nottingham, Shrewsbury, Oxford and Gloucester. Nothing is built there: their Merchant tiles buy your goods. That's chapter 4.",
    "<b>The Coal Market and the Iron Market</b> sell and buy cubes. We'll talk about them in more detail in chapter 3.",
    "<b>All around the board</b>, the Progress Track carries your VP marker and your Income marker (see diagram 2). In a corner, the Turn Order Track carries the character tiles: it shows who plays first. <b>Be careful not to mix up your two markers</b> on the Progress Track: when you move your income or your VP, check you're moving the right one. It happens fast."],
 fig:"carte",figL:"In this tutorial, we'll mostly look at these four locations, in the middle of the board.",fig2:"pisteDep",fig2L:"The Progress Track at the start of the game: your VP marker on space 0, your Income marker on space 10.",
 q:[{q:"Look at the drawing. Can you build a Coal Mine in Wolverhampton?",
  o:["Yes, on the space that shows a Manufacturer and a Coal Mine.","No: that space also shows a Manufacturer, it's reserved for it.","Yes, on any empty space in Wolverhampton."],
  w:"A tile goes on a space that shows its industry, even if it shows another one too. The Manufacturer-only space can't take a Coal Mine."}]},
{id:"vos-tuiles",b:0,pos:0,t:"Your player mat and your tiles",l:"In front of you, your player mat holds your Industry tiles, by industry and by level. It also shows what each one costs.",
 r:["<b>Six industries</b>: Cotton Mill, Coal Mine, Iron Works, Manufacturer, Pottery and Brewery. Each has several tiles, stacked by level (I, II, III…) on your mat.",
    "<b>You always take the lowest level tile</b> of the chosen industry. To reach a higher level, the tiles below must leave your mat first: by building them, or with the Develop action, which you'll see in chapter 5.",
    "<b>The cost</b> is printed to the left of each slot: money (in pounds, £), and sometimes coal or iron (see diagram 1).",
    "<b>A tile has two sides.</b> The front shows its level and what it receives or needs. The back is the side with a black top half (see diagram 1): it shows its VP (bottom left), the income it brings (the arrow, bottom right) and icons that count for Links (top right). How to flip a tile to its back? You'll see in chapter 4.",
    "<b>At the start</b>, everyone has £17, their Income marker on space 10 of the Progress Track, 8 cards in hand, and one face-down card that starts their discard pile."],
 fig:"tuiles",
 ref:["A small half-moon next to a slot tells you during which era that tile can be built. You'll meet it again in chapter 7.","On the Progress Track, the coin next to your Income marker gives your income level: space 10 is income level 0."],
 q:[{q:"You build a Manufacturer. Your mat still holds Manufacturers II, III and IV. Which one do you place?",
  o:["Level II: you always take the lowest level tile.","Level IV: the one that scores the most.","Any of them, as long as you pay its cost."],
  w:"You always take the lowest level tile of the chosen industry. Higher levels open up one tile at a time."}]},
{id:"tour-montre",b:1,pos:1,t:"Two rounds shown",l:"Before the details, watch your first two rounds unfold, in a 2-player game. Don't try to remember everything: each moment gets its own step afterwards.",lab:"tm"},
{id:"cartes",b:1,pos:2,t:"One card per action",l:"On your turn, you take two actions. And each action costs you a card from your hand.",
 r:["<b>Two actions per turn</b>, chosen among six: Build, Network, Develop, Sell, Loan and Scout. You may take the same one twice. This chapter shows the first two, the others come later. <b>One exception</b>: in the very first round of the Canal Era, each player takes only one action.",
    "<b>Each action discards a card</b>, face up, onto your discard pile. Only Build needs a specific card. For every other action, any card will do.",
    "<b>You may pass</b> instead of taking an action. You still discard a card.",
    "<b>The money you spend</b> goes on your character tile, on the Turn Order Track. It decides who starts the next round: whoever spent the least during the round plays first.",
    "<b>At the end of your turn</b>, draw back up to 8 cards. Once the draw deck is empty, you stop drawing: your hand shrinks until the end of the era."],
 p:[["Passing without discarding","Every action costs a card, even passing: you always discard two cards per turn, only one in the very first round."]],
 ref:["Wild cards don't go to your discard pile: they go back to their pile in the middle of the board. You'll see them in chapter 5."],
 q:[{q:"Second round. You've taken your first action, and nothing useful remains for the second. What do you do?",
  o:["You pass, discarding a card from your hand.","You pass without discarding: you keep the card for later.","You must take an action, even a useless one."],
  w:"Passing is allowed, but it costs a card, like any action."}]},
{id:"construire",b:1,pos:3,t:"Building",l:"Build places one of your Industry tiles on the board. It's the only action that needs a specific card.",
 r:["<b>With a Location card</b>, you build in that location, even if it isn't part of your network (that's the next step).",
    "<b>With an Industry card</b>, you build the industry it shows (or one of them, if it shows several), in a location in your network.",
    "<b>Which space?</b> If possible, an empty space that shows only your industry. Otherwise, an empty space that shows it with another one. If no empty space shows it, you can't build in that location.",
    "<b>Pay</b> the cost printed on your player mat. If it asks for coal or iron, you'll see in chapter 3 where they come from. A Coal Mine or an Iron Works receives its cubes at once, as shown on the tile.",
    "<b>During the Canal Era</b>, each player has at most one Industry tile per location. Other players may build in the same location as you."],
 p:[["Building with an Industry card outside your network","A Location card builds in that location, even outside your network. An Industry card builds that industry, in your network."],
    ["Placing a second tile in a location once the first is flipped","During the Canal Era, you keep a single Industry tile per location, for the whole era."]],
 ref:["While you have no tiles on the board, neither Industry nor Link, an Industry card lets you build in any location with an empty space for that industry.",
      "A Brewery receives 1 beer barrel if built during the Canal Era, 2 during the Rail Era.",
      "Wild Location: any named location, except the two Farm Breweries. Wild Industry: any industry, in your network. You'll see them in chapter 5."],
 q:[{q:"With the Birmingham Location card, you build a Manufacturer in Birmingham. Two spaces are empty, outlined on the drawing. Which one gets the tile?",
  plan:{T:{bi:[0,0,['fe',1,'a',0,4],0]},hc:[['bi',0],['bi',1]]},
  o:["The space showing only the Manufacturer.","The Cotton / Manufacturer space.","Whichever you like."],
  w:"A space showing only your industry comes before a space it shares with another."}]},
{id:"reseau",b:1,pos:3,t:"Your network",l:"Your network determines where you can build your industries and create Links.",
 r:["<b>A location is part of your network</b> if it holds at least one of your Industry tiles, or if it is adjacent to one of your Link tiles.",
    "A Link tile touches two locations: <b>both</b> join your network, even if you built nothing there.",
    "Other players' tiles add nothing to your network. They'll help you in another way, for coal and beer: that's the next chapter."],
 p:[["Counting a location reached by an opponent's canal as part of your network","A location is in your network if it holds one of your Industry tiles, or is adjacent to one of your Link tiles."]],
 ref:["A Merchant location extends a network like any other. A Link to Gloucester puts it in your network, and you can place the next one from Gloucester."],
 q:[{q:"Which locations are part of your network?",
  plan:{T:{du:[['ch',1,'v',0,2],0],wa:[['fe',1,'a',0,4],0]},Li:[['du','bi','v'],['bi','wa','a']]},
  o:["Dudley and Birmingham.","Dudley, Birmingham and Walsall: a canal links Birmingham to Walsall.","Only Dudley: you built nothing in Birmingham."],
  w:"Dudley holds your Coal Mine, and your canal touches Dudley and Birmingham. Your opponent's canal adds nothing to your network."}]},
{id:"canal",b:1,pos:4,t:"Placing a canal",l:"The Network action places a Link tile on the board. During the Canal Era, these are… canals.",
 r:["<b>Discard any card</b>, then place a Link tile on an empty canal: one with no Link tile, adjacent to a location in your network.",
    "<b>A canal costs £3.</b> During the Canal Era, one Network action places a single canal. To place two, take the action twice.",
    "<b>Only on a canal</b>: lines that are railways only wait for the Rail Era.",
    "While you have no tiles on the board, neither Industry nor Link, you may place your first canal anywhere."],
 q:[{q:"This turn, you want a canal between Dudley and Birmingham, then another between Birmingham and Walsall. How many cards and how much money does it cost?",
  o:["2 cards and £6: two Network actions, one per canal.","1 card and £6: a single Network action places both canals.","1 card and £3: the second canal is free."],
  w:"During the Canal Era, one Network action places a single canal, for £3. Two canals are two actions, so two cards."}]},
{id:"premier-tour",b:1,pos:1,t:"Over to you: your first turn",l:"Five situations: can you make the right decisions? The summary tells you what to review.",lab:"ps"},
{id:"relies",b:2,pos:5,t:"Connected locations",l:"Your network tells you where to build. For coal and beer, another question matters: are the locations connected?",
 r:["<b>Two locations are connected</b> if there is an unbroken line of Link tiles between them (see diagram 1).",
    "<b>It doesn't matter who owns those tiles</b>: your opponents' canals connect you just as well as yours (see diagram 1).",
    "<b>Connected is not the same as network.</b> Your network is for building and placing Links. “Connected” is for coal, an opponent's beer and selling. Two locations in your network may very well not be connected to each other."],
 fig:"relies",figL:"Dudley and Walsall are connected: your canal leads to Birmingham, your opponent's goes on to Walsall.",
 p:[["Thinking you can only go through your own canals","Two locations are connected by an unbroken line of Link tiles, whoever owns them."]],
 q:[{q:"Are Wolverhampton and Birmingham connected?",plan:{T:{du:[['ch',1,'v',0,2],0]},Li:[['wo','du','a'],['du','bi','v']],hl:['wo','bi']},
  o:["Yes: your opponent's canal and yours form an unbroken line.","No: the Wolverhampton-Dudley canal isn't yours.","No: they would need a direct canal."],
  w:"An unbroken line of Link tiles is enough, whoever owns them."}]},
{id:"charbon",b:2,pos:6,t:"Consuming coal",l:"Some industries, and later railways, need coal. Coal travels along your canals… and other players' canals.",
 r:["<b>The cost on your mat says how much coal you need.</b> The location where you build must be connected to a source of coal, once your tile is placed.",
    "<b>First source: the closest unflipped Coal Mine</b> among those that are connected, yours or an opponent's. Distance is counted in Link tiles. That coal is <b>free</b>.",
    "If two Coal Mines are equally close, you choose. If the Mine runs out and you still need coal, move on to the next closest one.",
    "<b>The Coal Market, only if no Coal Mine is connected</b>: provided the location is connected to a Merchant, you buy cubes one at a time, at the lowest price shown.",
    "With no connected Coal Mine and no connection to a Merchant, you can't build the tile."],
 p:[["Paying for a Coal Mine's coal, or using the Market while a Coal Mine is connected","Coal comes from the closest connected Coal Mine, yours or not, and costs nothing. The Market is only used when there's none, and if you're connected to a Merchant."]],
 ref:["Two equally close Coal Mines: take all the coal from the one you chose before moving to the other.","Coal used goes back to the general supply.","Empty Coal Market: you can still buy, at £8 per cube (if the location is connected to a Merchant)."],
 q:[{q:"You build a tile in Birmingham that needs 1 coal. Where does it come from?",plan:{T:{du:[['ch',1,'v',0,2],0],wo:[0,['ch',1,'a',0,2]]},Li:[['wo','du','a'],['du','bi','v']],hl:['bi']},
  o:["From your Coal Mine in Dudley, for free: it's the closest connected Coal Mine (1 canal).","From the Wolverhampton Coal Mine: you take from your opponent first.","From the Coal Market, at the lowest price."],
  w:"Dudley is 1 canal from Birmingham, Wolverhampton 2. The closest connected Coal Mine provides the coal, for free."}]},
{id:"fer",b:2,pos:6,t:"Consuming iron",l:"Iron doesn't need a canal. In those days it was carried by cart: its logistics were simpler than coal's.",
 r:["<b>Iron is used</b> to build some industries (the cost says so) and for the Develop action, which you'll see in chapter 5.",
    "<b>No connection is needed</b>: take iron from any unflipped Iron Works on the board, yours or an opponent's. It's <b>free</b>, and each cube may come from a different Iron Works.",
    "<b>If there's no unflipped Iron Works left</b>, buy iron from the Iron Market, one cube at a time, at the lowest price shown. No connection needed there either."],
 p:[["Looking for a connection to an Iron Works","Iron comes from any Iron Works on the board, with no connection at all."]],
 ref:["Iron used goes back to the general supply.","Empty Iron Market: you can still buy, at £6 per cube."],
 q:[{q:"You build a tile in Dudley that needs 1 iron. Your opponent's Iron Works in Walsall has 4. Can you take it?",plan:{T:{du:[['ch',1,'v',0,2],0],wa:[['fe',1,'a',0,4],0]},hl:['du','wa']},
  o:["Yes, for free: iron needs no connection.","No: Walsall isn't connected to Dudley.","Yes, but you pay your opponent for it."],
  w:"Iron is taken from any unflipped Iron Works, with no connection and no payment."}]},
{id:"vendre-cubes",b:2,pos:3,t:"Coal Mines and Iron Works: the Market, then the back",l:"A Coal Mine or an Iron Works can sell some of its cubes to the Market. But only when you build it.",
 r:["<b>A Coal Mine connected to a Merchant</b> (the double-arrow icon ⇄): as soon as it's built, move as many cubes as possible to the empty spaces of the Coal Market, filling the most expensive ones first (see diagram 1). Each cube earns you the price printed next to its space.",
    "<b>An Iron Works</b> does the same with the Iron Market (see diagram 1), connected or not.",
    "<b>Later is too late</b>: a Coal Mine connected to a Merchant after it was built keeps its coal.",
    "<b>A Coal Mine, an Iron Works or a Brewery flips</b> as soon as its last cube or barrel leaves it, even if an opponent took it. Its owner then moves their Income marker. The back of the tiles and the income increase are covered in the next chapter."],
 fig:"marches",figL:"Both Markets at the start of the game: only the £1 spaces have room.",
 p:[["Selling the cubes of a Coal Mine built earlier to the Market","Cubes are only sold to the Market when you build the Coal Mine or Iron Works."]],
 q:[{q:"You build a level 2 Coal Mine, connected to Oxford: it receives 3 cubes. The Coal Market is drawn below. How many cubes go to the Market, and how much do you earn?",mch:[[1,1],[2,1],[3,2],[4,2],[5,2],[6,2],[7,2]],
  o:["2 cubes, for £3: there are only 2 empty spaces, at £2 and £1.","3 cubes, for £3: the Coal Mine empties in one go.","None: selling to the Market takes an action."],
  w:"The Coal Mine fills the empty spaces, from the most to the least expensive: £2 then £1. The third cube stays on the tile."}]},
{id:"biere",b:2,pos:5,t:"Breweries and beer",l:"The last resource: beer. It's drunk on the spot or it travels… depending on who owns it.",
 r:["<b>A Brewery</b> receives 1 beer barrel when you build it during the Canal Era, 2 during the Rail Era.",
    "<b>Beer is used for selling</b> (the next chapter). And during the Rail Era, beer is used to place 2 railways at once. The top right corner of a tile says how many barrels it needs to be sold.",
    "<b>Three sources, all free</b>, and each barrel may come from a different source: your unflipped Breweries, wherever they are, with no connection. An opponent's unflipped Brewery, if it's connected to the location that needs the beer. The barrel next to the Merchant you're selling to (you'll see it in the next chapter).",
    "<b>Beer can never be bought.</b> With no barrel available, the action that needs it is impossible."],
 p:[["Taking an opponent's beer without a connection, or looking for a connection to your own Brewery","Your beer travels with no connection. An opponent's beer must be connected to the location that needs it."]],
 ref:["Beer barrels used go back to the general supply."],
 q:[{q:"Your opponent's Brewery in Walsall has 1 barrel. You need a beer in Birmingham. Can you take it?",plan:{T:{wa:[0,['br',1,'a',0,1]],du:[['ch',1,'v',0,2],0]},Li:[['du','bi','v']],hl:['wa','bi']},
  o:["No: Walsall isn't connected to Birmingham. If it were your Brewery, you could have.","Yes: beer never needs a connection.","Yes, by paying your opponent £1."],
  w:"An opponent's beer must be connected to the location that needs it. Yours travels with no connection."}]},
{id:"charbon-seul",b:2,pos:3,t:"Over to you: consuming coal",l:"A real mini-game: place what's needed, in the right order, and find the right coal.",lab:"c3"},
{id:"retourner",b:3,pos:8,t:"Flipping a tile and raising your income",l:"I promised in chapter 1: here are flipped tiles! A flipped tile is a tile that starts paying off.",
 r:["<b>Two ways to flip a tile.</b> A Coal Mine, an Iron Works or a Brewery flips when its last cube or barrel leaves it: you saw that in chapter 3. A Cotton Mill, a Manufacturer or a Pottery flips through the Sell action: that's what this chapter is about.",
    "<b>A flipped tile shows its back</b>, with the black top half (see diagram 1). It's still yours, and it stays on the board.",
    "<b>As soon as you flip it, move your Income marker</b> along the Progress Track by the number of spaces shown by the arrow, bottom right of the back (see diagram 2).",
    "<b>Your income level</b> is the coin printed next to the space where your marker stands (see diagram 2). The higher it is, the more money you'll receive at the end of each round: you'll see that in chapter 6.",
    "<b>The VP on the back</b>, bottom left (see diagram 1), only count at the end of the era. An unflipped tile scores no VP."],
 fig:"tuileMa",fig2:"pisteRet",
 p:[["Moving up income levels instead of spaces","Income you gain moves your marker by spaces, along the Progress Track."]],
 ref:["Your income level can't go above 30."],
 q:[{q:"You flip a Manufacturer whose back shows +5. Your Income marker is on space 10. Where does it go?",
  o:["To space 15.","5 income levels further.","Nowhere for now: it only moves at the end of the round."],
  w:"The marker moves at once, by the number of spaces shown: 10 + 5 = 15."}]},
{id:"vente",b:3,pos:7,t:"The Sell action",l:"Sell flips your Cotton Mills, Manufacturers and Potteries. You need a Merchant who buys, and often some beer.",
 r:["<b>Discard any card.</b>",
    "<b>Choose one of your unflipped tiles</b> (Cotton Mill, Manufacturer or Pottery) <b>connected to a Merchant tile</b> that shows that industry's icon (see diagram 1). Merchant tiles are drawn at random at the start of the game and placed in the Merchant locations, on the edges of the board.",
    "<b>Consume the beer barrels</b> shown top right of the tile's front.",
    "<b>Flip the tile</b> and move your Income marker, as in the previous step."],
 fig:"oxford",figL:"Oxford has two Merchant tiles. The left one buys Manufacturers. The right one, Cotton Mills, Manufacturers and Potteries.",
 p:[["Selling to a Merchant who doesn't buy that industry, or without a connection","The Merchant must show your industry's icon, and your tile must be connected to it."]],
 ref:["An empty Merchant tile buys nothing.","In a 2- or 3-player game, Merchant tiles meant for more players stay in the box."],
 q:[{q:"Your Manufacturer in Birmingham is connected to Oxford. Both Oxford Merchants only buy Cotton Mills. Can you sell it?",plan:{T:{bi:[0,['ma',1,'v',0,0],0,0]},Li:[['du','bi','v'],['bi','ox','v']],ox:{t:[['co'],['co']],b:[1,1]},hl:['ox']},
  o:["No: no Oxford Merchant shows the Manufacturer.","Yes: it's connected to a Merchant, that's enough.","Yes, by consuming one more barrel."],
  w:"The Merchant must show your industry's icon."}]},
{id:"bonus",b:3,pos:7,t:"Merchant beer",l:"Next to each Merchant tile, a beer barrel is often waiting. It's the reward for whoever sells that Merchant what it wants.",
 r:["<b>The barrel next to a Merchant tile</b> can be used for a sale made to that Merchant, and only that one.",
    "<b>By taking it, you also gain the bonus printed by that location</b>: depending on the location, a free Develop (Gloucester), +2 income spaces (Oxford), VP (Nottingham, Shrewsbury) or £5 (Warrington).",
    "<b>It's optional</b>: you can consume beer from a Brewery instead.",
    "These barrels are only used for the Sell action. Once taken, they only come back at the end of the Canal Era."],
 p:[["Taking the barrel of a Merchant other than the one you sell to","A Merchant's barrel is only used for a sale made to that Merchant, and you can do without it."]],
 ref:["Gloucester bonus: remove from your player mat the lowest level tile of one industry, without paying iron. Never a Pottery with the lightbulb icon.","Two Merchants in the same location show your industry: you freely choose which one to sell to."],
 q:[{q:"You sell your Manufacturer to the left Merchant, who only buys Manufacturers. Can you take the barrel of the right Merchant, outlined?",plan:{T:{bi:[0,['ma',1,'v',0,0],0,0]},Li:[['du','bi','v'],['bi','ox','v']],ox:{t:[['ma'],['co','ma','ce']],b:[1,1],bonus:"Bonus: +2 income spaces",hc:[1]},hl:['ox']},
  o:["No: only the barrel of the Merchant you sell to.","Yes: both barrels are in Oxford.","Yes, but without the bonus."],
  w:"A sale is made to a single Merchant, and only that Merchant's barrel can be used."}]},
{id:"plusieurs",b:3,pos:7,t:"Several sales in one action",l:"A single Sell action can flip several tiles.",
 r:["<b>After a sale, start again</b> with another of your unflipped tiles, even of another industry, as many times as you want and can.",
    "<b>Each sale is made to a single Merchant</b>, and needs its own barrels.",
    "If you can't consume a tile's beer, it isn't sold."],
 q:[{q:"Your two Manufacturers, each needing 1 barrel, are connected to Oxford. Only one barrel is available to you on the whole board. How many do you sell with this action?",
  o:["Only one: each sale needs its own beer.","Both: a Sell action shares its beer.","None: you need beer for both at once."],
  w:"Each tile sold needs its own barrels. The second one will wait for more beer."}]},
{id:"vendre-seul",b:3,pos:7,t:"Over to you: selling",l:"A real mini-game: choose the tile, the Merchant and the beer, then move your income.",lab:"c4"},
{"id": "developper", "b": 4, "pos": 9, "t": "Develop: skipping levels", "l": "Your tiles are stacked by level on your player mat, and you always take the top one. Develop gets rid of the small ones without building them, so you reach the levels that pay more sooner.", "r": ["<b>Discard any card.</b> A wild card goes back to its pile instead: you'll see wild cards in the step “Scout and wild cards”.", "<b>Remove 1 or 2 Industry tiles from your player mat</b> and put them back in the box. With two tiles, you remove them one after the other. They may come from two different industries.", "<b>Each tile removed is the lowest-level tile of its industry</b>, the one on top of the stack (see diagram 1).", "<b>Each tile removed costs 1 iron cube</b> (see diagram 1), taken as in chapter 3: from any Iron Works, otherwise from the Iron Market.", "<b>Potteries that show a lightbulb</b> can't be removed by Develop: only a Build takes them off your mat."], "fig": "dev", "p": [["Removing a higher-level tile directly, or forgetting the iron", "Each tile removed by Develop costs 1 iron, and it is always the lowest-level tile of its industry."]], "ref": ["Some tiles can only be built in the Canal Era: Develop is also how you remove them afterwards. You'll see this in chapter 7."], "q": [{"q": "You want to reach your Manufacturer III. Your player mat still holds Manufacturers I and II. What can you do with a single Develop action?", "o": ["Remove I, then II: 2 iron cubes.", "Remove II only, for 1 iron cube: I stays for later.", "Nothing: you must build I and II first."], "w": "You always remove the lowest-level tile: I first, then II, for 1 iron each."}]},
{"id": "emprunt", "b": 4, "pos": 10, "t": "Loan: £30 right now", "l": "Short of money? The bank lends you £30, and you'll never pay it back. The price: a lower income for the rest of the game.", "r": ["<b>Discard any card</b>, then take £30 from the bank.", "<b>Move your Income marker back 3 income levels</b>, not 3 spaces on the Progress Track (see diagram 1).", "<b>Put it on the highest space</b> of the income level you reach (see diagram 1).", "<b>You can't take a Loan</b> if it would bring your income level below −10.", "Your income level earns you money, or costs you money, at the end of each round: you'll see this in chapter 6."], "fig": "pisteEmp", "figL": "The rulebook's example: the marker is on space 19, at level 5. After the Loan, it goes back to level 2 and lands on space 14, the highest space of that level.", "p": [["Moving back 3 spaces", "A Loan moves the marker back 3 income levels, not 3 spaces."]], "q": [{"q": "Your Income marker is on space 18. You take a Loan. Where does it go?", "pis": {"de": 8, "a": 20, "rv": 18}, "o": ["To space 12: the highest space of level 1.", "To space 15: 3 spaces back.", "To space 11: the first space of level 1."], "w": "Space 18 is at level 4. Three levels lower is level 1, and the marker lands on its highest space, 12."}]},
{"id": "prospection", "b": 4, "pos": 11, "t": "Scout and wild cards", "l": "Missing the right card to build where you want? Scout swaps three cards from your hand for two wild cards, which stand in for any card.", "r": ["<b>Discard 3 cards from your hand</b>, whatever they are: one for the action, the other two are traded in.", "<b>Take one Wild Location card and one Wild Industry card</b>, from their piles on the main board.", "<b>A Wild Location card</b> counts as any Location card. <b>A Wild Industry card</b>, as any Industry card.", "<b>A wild card you play goes back face up onto its pile</b>, on the main board, not onto your discard pile. I told you so in chapter 2.", "<b>You can't Scout</b> if you already hold a wild card."], "q": [{"q": "You still hold a Wild Industry card, received from an earlier Scout. Can you Scout again?", "o": ["No: you can't while a wild card is in your hand.", "Yes, by discarding that wild card among the 3 cards.", "Yes, but you then only receive a Wild Location card."], "w": "You can't Scout if you already hold a wild card. Play it first."}]},
{"id": "remplacer", "b": 4, "pos": 3, "t": "Overbuilding a tile", "l": "An occupied space isn't always lost: during a Build, you can sometimes place your tile over a tile already there.", "r": ["<b>During a Build</b>, you may place your tile on a space occupied by a tile of the same industry at a lower level. You pay the usual costs.", "<b>Your own tile</b>: any industry. Any cubes or barrels still on it go back to the supply.", "<b>An opponent's tile</b>: only a Coal Mine or an Iron Works, and only when that resource has run out: no cube left on any tile of that type, whoever owns it, and none in the Market.", "<b>The overbuilt tile goes back to the box</b> and won't score any VP. The income and VP its owner already gained stay."], "p": [["Overbuilding an opponent's tile while that resource is still somewhere", "At an opponent's, you only overbuild a Coal Mine or an Iron Works, and only when that resource has run out on the whole board and in the Market."]], "q": [{"q": "No tile on the board holds a coal cube any more. The Coal Market is drawn below. Can you overbuild your opponent's flipped Coal Mine I, in Dudley, with your Coal Mine II?", "plan": {"T": {"du": [["ch", 1, "a", 1, 0], 0]}, "hl": ["du"]}, "mch": [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 1], [7, 2]], "o": ["No: there is still coal in the Market.", "Yes: its Mine is flipped, it produces nothing any more.", "Yes: a level II Mine can always overbuild a level I Mine."], "w": "At an opponent's, coal must have run out everywhere, Market included. Here the Market still holds 3 cubes."}]},
{"id": "autres-seul", "b": 4, "pos": 2, "t": "Over to you: the other actions", "l": "Four situations: can you make the right decisions?", "lab": "c5"},
{"id": "ordre", "b": 5, "pos": 12, "t": "Turn order", "l": "The money you spend doesn't vanish at once. It stays on your Character tile until the end of the round, and it decides who plays first next.", "r": ["<b>All the money you spend on your turn</b> goes on your Character tile, on the Turn Order Track.", "<b>At the end of the round</b>, the player who spent the least plays first in the next round, and so on: whoever spent the most plays last.", "<b>Two players spent the same amount?</b> They keep the same order relative to each other.", "<b>Then all the money on the Character tiles goes back to the bank</b>: everyone starts from zero for the next round."], "fig": "ordreEx", "figL": "You spent £6, your opponent £20: you'll play first in the next round.", "p": [["Thinking the money spent is simply paid to the bank", "The money you spend stays on your Character tile until the end of the round: the less you spend, the earlier you play."]], "q": [{"q": "End of the round. You spent £12, and so did your opponent. You played first this round. Who plays first in the next one?", "o": ["You: on a tie, your relative order doesn't change.", "Your opponent: on a tie, the order flips.", "Whoever has the most money in front of them."], "w": "On a tie, players keep their order relative to each other."}]},
{"id": "revenu", "b": 5, "pos": 12, "t": "Income, even negative", "l": "I promised in chapter 5: here's what your income level is for. At the end of each round, it earns you money… or costs you some.", "r": ["<b>Once turn order is set</b>, each player takes from the bank an amount equal to their income level: the number on the coin below their Income marker's space (see diagram 1).", "<b>Negative income level</b>: you pay that amount to the bank.", "<b>Not enough money to pay?</b> Remove one or more of your Industry tiles from the main board, never a Link. Each gives you half its cost, rounded down. Stop as soon as you can pay, and keep what's left.", "<b>Still not enough?</b> You lose 1 VP for each £ you can't pay.", "<b>No income at the end of the last round of the game.</b>"], "fig": "revenuEx", "figL": "Your marker is on space 15: income level 3. At the end of the round, you take £3 from the bank.", "ref": ["Paying negative income is the only time you may sell your Industry tiles to the bank."], "q": [{"q": "End of the round. Your Income marker is on space 7, and you only have £1. What do you do?", "pis": {"de": 3, "a": 12, "rv": 7}, "o": ["You remove one of your Industry tiles from the board for half its cost, then pay.", "You pay £1, and the rest of the debt is forgotten.", "You remove one of your Links to pay."], "w": "Space 7 is at level −3: you owe £3. You first sell Industry tiles, never Links, for half their cost. Only if that's not enough do you lose 1 VP per missing £."}]},
{"id": "decompte", "b": 5, "pos": 13, "t": "End of an Era: scoring", "l": "An Era ends when the cards run out. Time to count points, first for your Links, then for your tiles.", "r": ["<b>The Era ends at the end of the round</b> in which all players played their last cards: 10 rounds with 2 players, 9 with 3, 8 with 4.", "<b>Links first.</b> For each of your Links, score 1 VP per ⬡ icon in the two locations it connects: on flipped tiles, whoever owns them, and on the banners of Merchant locations. Move your VP marker at once, then remove the Link.", "<b>Then tiles.</b> Score the VP shown bottom left of each of your flipped Industry tiles. An unflipped tile scores nothing.", "<b>Past 100 VP</b>, keep counting by going round the Progress Track a second time."], "p": [["Scoring an unflipped tile, or only your own icons for a Link", "Only flipped tiles score VP. A Link counts the icons in both locations it touches, whoever owns the tiles."]], "q": [{"q": "End of the Canal Era. Your Manufacturer II was never sold. How many VP does it score?", "o": ["None: only flipped tiles score VP.", "The VP shown on its back.", "Half its VP."], "w": "An unflipped tile scores nothing."}]},
{"id": "apres-canaux", "b": 5, "pos": 14, "t": "What changes after the canals", "l": "Once VP are counted, the board changes for the Rail Era. These steps only happen once, at the end of the Canal Era.", "r": ["<b>All level 1 Industry tiles leave the main board</b> and go back to the box, flipped or not. Those on your player mat stay.", "<b>Tiles of level 2 and above stay</b> on the main board.", "<b>Put a beer barrel back</b> on each space showing its icon, next to a Merchant tile.", "<b>Shuffle all discard piles</b> into a new draw deck (first turn face up the face-down card at the bottom of each pile), and everyone draws 8 cards.", "The Rail Era begins: you'll discover it in chapter 7."], "p": [["Removing every tile from the board, or forgetting the big ones stay", "Level 1 tiles leave the main board at the end of the canals. Level 2 and above stay, and will score a second time."]], "ref": ["For a very first game, the rulebook offers an introductory game that stops here, at the end of the Canal Era, with extra scoring (page 12)."], "q": [{"q": "End of the Canal Era. Your flipped Coal Mine I is in Dudley. What happens to it?", "o": ["It goes back to the box: all level 1 tiles leave the main board.", "It stays: it's flipped.", "It goes back to your player mat."], "w": "All level 1 tiles leave the main board. It already scored its VP just before."}]},
{"id": "manche-seule", "b": 5, "pos": 12, "t": "Over to you: the round and the end of the canals", "l": "Five situations: can you make the right decisions?", "lab": "c6"},
{"id": "rail", "b": 6, "pos": 4, "t": "Rail Links", "l": "In the Rail Era, trains replace boats, and every Link now needs coal to be built.", "r": ["<b>No more canals</b>: the Network action now places a rail Link, on a printed railway that has no Link tile yet.", "<b>A rail Link costs £5 and one coal cube.</b> Coal is consumed as for an industry (chapter 3): the Link must be connected to its source once placed.", "<b>Two Links in a single action</b>: £15, one coal for each, and one beer barrel. That barrel comes from a Brewery, never from a Merchant. One from an opponent's Brewery must be connected to the second Link, once placed.", "<b>Links are placed one at a time</b>: each must be connected to a coal source right after it is placed."], "p": [["Taking Merchant beer for the double placement, or forgetting the coal", "Each rail Link needs a coal. To place two at once, the beer comes from a Brewery, never from a Merchant."]], "ref": ["With only one rail Link left in your supply, you cannot do the double placement, even to consume a beer."], "q": [{"q": "You place two rail Links in a single action. Where can the beer barrel come from?", "o": ["From one of your Breweries, or from an opponent's Brewery connected to the second Link.", "From a Merchant's barrel connected to your network.", "From any Brewery, connected or not."], "w": "For the double placement, the beer always comes from a Brewery. Yours needs no connection. An opponent's must be connected to the second Link."}]},
{"id": "construire-rail", "b": 6, "pos": 3, "t": "Building in the Rail Era", "l": "Until now, you were limited to one tile per location. Good news: in the Rail Era, that restriction is gone!", "r": ["<b>Several of your Industry tiles can share a location</b>, each on its own space, never two on the same space.", "<b>Tiles marked with the “Canal Era only” icon</b> on your player mat can no longer be built. To reach the next tiles of that industry, remove them with the Develop action (chapter 5)."], "p": [["Thinking a canal tile still on the player mat can still be built", "A tile marked “Canal Era only” can no longer be built in the Rail Era: a Develop removes it from your player mat."]], "ref": ["The level 1 Pottery doesn't have that icon: it can also be built in the Rail Era."], "q": [{"q": "Rail Era. Your Coal Mine is in Dudley. With the Dudley Location card, can you build your Iron Works on Dudley's other space?", "o": ["Yes: in the Rail Era, several of your tiles can share a location.", "No: only one of your tiles per location.", "Yes, but only if your Mine is flipped."], "w": "The one-tile-per-location limit only applies in the Canal Era."}]},
{"id": "fermes", "b": 6, "pos": 3, "t": "Farm Breweries", "l": "On the board, two small locations have no name. They are farms, and only one thing happens there: brewing beer! 🍺", "r": ["<b>Two locations without a banner</b>, each with a single space showing a Brewery: these are the Farm Breweries. They are used in both Eras.", "<b>Only a Brewery can be built there</b>, with a Brewery Industry card or a Wild Industry card. The Wild Location card doesn't work for them."], "q": [{"q": "You want to build a Brewery on the Farm Brewery near Cannock. Which card do you play?", "o": ["The Brewery Industry card, or a Wild Industry card.", "A Wild Location card.", "The Cannock Location card."], "w": "A Farm Brewery has no Location card, and the Wild Location doesn't work for it: you need a Brewery Industry card or a Wild Industry card."}]},
{"id": "fin", "b": 6, "pos": 15, "t": "The end of the game", "l": "The last cards are played. One last count… and we find out who best industrialised the Midlands!", "r": ["<b>The Rail Era lasts as many rounds as the Canal Era.</b> In the last round, there is no income.", "<b>VP are counted as at the end of the canals</b> (chapter 6): your Links, then your flipped tiles, including level 2+ ones. As you will have guessed: those tiles placed during the Canal Era thus score a second time!", "<b>The player with the most VP wins.</b>", "<b>A tie?</b> The furthest Income marker wins: look at the space, not only the level. Then whoever has the most money. If still tied, the victory is shared."], "p": [["Breaking a tie on income level alone", "On a tie, compare the Income marker's space first, then money."]], "q": [{"q": "End of the game: 112 VP each. Your Income marker is on space 34, your opponent's on space 35: both at level 12. You have more money. Who wins?", "pis": {"de": 30, "a": 38, "rv": 34}, "o": ["Your opponent: the furthest space wins before money.", "You: you have more money.", "Nobody: same income level, shared victory."], "w": "After VP, compare the Income marker's space, then only money."}]},
{"id": "epreuve", "b": 6, "pos": 15, "t": "Final test of the tutorial", "l": "Ten situations, drawn from the whole tutorial: can you make the right decisions? The reference sheet is allowed. Go all the way: each line of the summary sends you back to the step to review.", "lab": "ep"}],
mj:{c3:{t:"Over to you: consuming coal",
 sit:"You want to build your level 1 Iron Works in Birmingham, with the Iron Works Industry card. It costs £5 and 1 coal. Your Coal Mine in Dudley is flipped: it has no coal left. Your opponent's Coal Mine, in Wolverhampton, has 2.",
 ph:["Prepare the ground","Build and take the coal"],
 qA:"What do you do first?",bBat:"Build the Iron Works in Birmingham",bCan:"Place a canal (Network action, £3)",
 errRel:"Not yet: Birmingham isn't in your network, and it isn't connected to any Coal Mine. Without connected coal, the tile can't be built.",
 qC:"Which canal do you place?",canal:{"bi-du":"Dudley – Birmingham","bi-wa":"Birmingham – Walsall","wa-wo":"Wolverhampton – Walsall"},
 errRes:"That canal touches no location in your network: your network is Dudley, where your Coal Mine is.",
 okCanal:"Canal placed for £3: Birmingham joins your network, and it is connected to Dudley, then to Wolverhampton through your opponent's canal.",
 qS:"You build the Iron Works in Birmingham. Where does the coal come from?",src:{du:"From your Coal Mine in Dudley",wo:"From the Wolverhampton Coal Mine (opponent)",m:"From the Coal Market"},
 errDu:"Your Coal Mine in Dudley is flipped: there's no coal left on it.",
 errM:"A connected Coal Mine still has coal: the Market is only used when there's none. And here, Birmingham isn't connected to any Merchant.",
 okSrc:"Right: the Wolverhampton Coal Mine is the only connected Coal Mine with coal left, 2 canals away. It doesn't matter that it's your opponent's.",
 qP:"How much do you pay for this coal cube?",pay:{"0":"Nothing","1":"£1 to your opponent","m":"The Market price"},
 errGra:"Coal taken from a Coal Mine is free, whoever owns it.",okGra:"Nothing: coal from a Coal Mine costs nothing. Your opponent is even happy, their Coal Mine is emptying.",
 ok:"Iron Works built.",bravo:"Spot on: the right canal, in the right order, and the right coal.",reussi:"Success",aRefaire:"Try again",
 b:{res:["A canal adjacent to your network","canal"],rel:["Connect before you build","charbon"],src:["The connected unflipped Coal Mine, whoever owns it","charbon"],gra:["Coal from a Coal Mine is free","charbon"]}},c4:{t:"Over to you: selling",
 sit:"Your two level 1 Manufacturers each need 1 beer barrel (top right of the front). Their back shows +5 income spaces. The one in Birmingham is connected to Oxford by your canals. Your opponent's Brewery, in Walsall, has 1 barrel. Your Income marker is on space 10.",
 ph:["Choose the sale","Consume the beer","Move your income"],bonus:"Bonus: +2 income spaces",
 qT:"Which Manufacturer do you sell?",tuv:{bi:"The one in Birmingham",wo:"The one in Wolverhampton"},
 errRel:"The Wolverhampton Manufacturer isn't connected to any Merchant: it can't be sold.",okT:"Right: Birmingham is connected to Oxford.",
 qM:"Which Oxford Merchant do you sell to?",mer:["The one showing the Manufacturer","The empty Merchant tile"],
 errIco:"An empty Merchant tile buys nothing: it needs your industry's icon.",okM:"This Merchant buys Manufacturers.",
 qB:"Where does the beer barrel come from?",bie:{v:"From your opponent's Brewery, in Walsall",m:"From this Oxford Merchant's barrel",achat:"You buy it from the bank"},
 errAchat:"Beer can never be bought.",okBm:"You take the Merchant's barrel, and its bonus: +2 income spaces.",
 okBv:"You take your opponent's beer: their Brewery is connected to Birmingham. It empties: they flip it and move their income.",
 rapR:"Back of the Manufacturer I: +5 income spaces.",rapB:"Oxford bonus: +2 spaces.",qR:"The Manufacturer is flipped. Where does your Income marker go?",caseN:"Space {n}",niv:"5 income levels further",
 errNiv:"The marker moves by spaces, not income levels.",errBonus:"Don't forget the Oxford bonus: +2 spaces on top of the tile's 5.",errCase:"The tile gives +5 spaces: 10 + 5 = 15.",okR:"Your marker lands on space {n}.",
 ok:"Manufacturer sold.",bravo:"Spot on: the right tile, the right Merchant, the right beer and the right income.",reussi:"Success",aRefaire:"Try again",
 b:{rel:["A tile connected to a Merchant","vente"],ico:["A Merchant showing your industry","vente"],bie:["Beer can never be bought","biere"],rev:["Income spaces, bonus included","retourner"]}}},
tm:{t:"Two rounds, moment by moment",h:"2-player game, Canal Era. The app plays for you. Move on when you're ready.",n:"Moment {n} of {t}",prec:"← Back",suiv:"Next →",
 fini:"Those were your first two rounds. If not everything is clear yet, that's normal: the next steps go back over each moment.",
 pas:[["The start","You have £17, 8 cards in hand, and your Income marker on space 10 of the Progress Track, income level 0. The board is empty."],
  ["Round 1 · a single action","In the very first round, each player takes only one action. You choose Build. You discard the Dudley Location card, which lets you build in Dudley. Dudley has a Coal Mine space: you place your level 1 Coal Mine there, your lowest level tile. It costs £5, printed on your mat, and receives 2 coal cubes."],
  ["End of your turn","The £5 you spent go on your character tile. You draw a card to get back to 8. Each action is paid by discarding a card from your hand: since you took a single action, you discarded a single card. The step “One card per action” comes back to this."],
  ["End of the round","Your opponent spent £8, you spent £5: since you spent the least, you'll play first in round 2. Then everyone receives the money of their income level: £0 for you."],
  ["Round 2 · action 1, Network","You take the Network action, which places a Link tile. To do it, you discard a card from your hand, here Stafford: any card will do for this action. For £3, you place a canal between Dudley and Birmingham. This canal touches Dudley, already in your network thanks to your Coal Mine. Now Birmingham is part of your network too."],
  ["Action 2, Build","You discard the Iron Works Industry card: it lets you build an Iron Works in your network, so in Birmingham. Cost: £5 and 1 coal. You take that coal for free from your Coal Mine in Dudley, connected to Birmingham by your canal. The logistics of coal will be explained in chapter 3. The Iron Works starts with 4 iron cubes stored on the tile. Just like the coal, they'll serve as resources for building."],
  ["The iron goes to the Market","Right after it's built, an Iron Works fills the empty spaces of the Iron Market. At the start, only the two £1 spaces are empty: 2 cubes go there, and earn you £2. 2 remain on your Iron Works. We'll see everything about the Coal and Iron Markets in chapter 3."]]},
cs:{c5:{"t": "Over to you: the other actions", "h": "", "bravo": "Four decisions without a mistake: every rule applied.", "b": {"dev": ["A lightbulb Pottery can't be removed by Develop", "developper"], "emp": ["A Loan never takes you below level −10", "emprunt"], "jok": ["A wild card you play goes back to its pile", "prospection"], "rem": ["The overbuilt tile leaves without VP", "remplacer"]}, "pas": [{"k": "dev", "q": "Develop action. The top tile of your Potteries shows a lightbulb. Can you remove it?", "o": ["No: a lightbulb Pottery only leaves your mat through a Build.", "Yes, for 1 iron cube, like any tile.", "Yes, but for 2 iron cubes."], "w": "Lightbulb Potteries can't be removed by Develop: you must build them to reach the next level."}, {"k": "emp", "q": "Your Income marker is on space 3, and you're short of money. Can you take a Loan?", "o": ["Yes: you go down to level −10, the lowest allowed.", "No: a Loan is forbidden while your income level is negative.", "No: it would take you below level −10."], "w": "From space 3, at level −7, three levels lower is −10: that's allowed. Only a Loan that would take you below −10 is forbidden."}, {"k": "jok", "q": "You play your Wild Location card to build in Walsall. Where does the card go?", "o": ["Face up onto the Wild Location pile, on the main board.", "Onto your discard pile, like the other cards.", "Out of the game, into the box."], "w": "A wild card you play goes back onto its pile on the main board: another player can take it again by Scouting."}, {"k": "rem", "q": "Canal Era. You build your Manufacturer II in Birmingham, over your own Manufacturer I, which hasn't been sold yet. What happens to Manufacturer I?", "o": ["It goes back to the box, without scoring VP.", "It scores its VP, then goes to the box.", "It goes back onto your player mat."], "w": "The overbuilt tile goes back to the box and won't score any VP. Manufacturer II is paid for as usual."}]},
ps:{t:"Over to you: your first turn",h:"",bravo:"Five decisions without a mistake: every rule applied.",
 b:{act:["A single action in the first round","cartes"],carte:["Industry card: in your network","construire"],cas:["The space showing only your industry","construire"],lieu:["One of your tiles per location, in the Canal Era","construire"],can:["One canal per Network action, £3","canal"]},
 pas:[{k:"act",q:"First round of the game. How many actions do you take, and how many cards do you discard?",
   o:["One action, and one card discarded.","Two actions, and two cards discarded.","Two actions, and only one card discarded."],
   w:"In the very first round of the Canal Era, each player takes only one action, for one card."},
  {k:"carte",q:"Your Coal Mine is in Dudley, you've placed nothing else. With the Manufacturer Industry card, can you build a Manufacturer in Birmingham?",
   o:["No: an Industry card builds in your network, and Birmingham isn't part of it.","Yes: Birmingham has an empty Manufacturer space.","Yes, by paying £3 more."],
   w:"An Industry card builds in a location in your network. The Birmingham Location card would have allowed it."},
  {k:"cas",q:"Your canal puts Birmingham in your network. With the Manufacturer Industry card, you build in Birmingham. Both outlined spaces are empty. Which one do you take?",
   o:["The Manufacturer-only space.","The Cotton / Manufacturer space.","Whichever you like."],
   w:"A space showing only your industry comes before a shared space."},
  {k:"lieu",q:"Canal Era. You already have your Coal Mine in Dudley. With the Dudley Location card, can you build your Iron Works on Dudley's second space?",
   o:["No: during the Canal Era, only one of your Industry tiles per location.","Yes: the Iron Works space is empty.","Yes, because you play that location's card."],
   w:"During the Canal Era, each player has at most one Industry tile per location, whatever card is played."},
  {k:"can",q:"You have £9 left. You want to link Birmingham to Walsall this turn. What do you do?",
   o:["One Network action: one card discarded, £3, and the canal is placed.","Two Network actions: a canal needs two.","One Network action for £5."],
   w:"During the Canal Era, one Network action places a canal for £3. Here it touches Birmingham, which is in your network."}]},"c6":{"t": "Over to you: the round and the end of the canals", "h": "", "bravo": "Five decisions without a mistake: the end of a round and of the canals hold no secrets.", "b": {"ord": ["The less you spend, the earlier you play", "ordre"], "rev": ["Income follows the income level, not the space", "revenu"], "neg": ["Negative income: your tiles, then your VP", "revenu"], "lia": ["A Link counts every icon in both locations", "decompte"], "niv": ["Level 2 and above tiles stay", "apres-canaux"]}, "pas": [{"k": "ord", "q": "End of the round. Who plays first in the next round, and what happens to the money on the Character tiles?", "o": ["You, then the money on both Character tiles goes back to the bank.", "Your opponent: they invested more.", "You, and you get your £9 back."], "w": "Whoever spent the least plays first. Then all the money on the Character tiles goes back to the bank."}, {"k": "rev", "q": "End of the round. How much money do you receive?", "o": ["£3: your income level, shown on the coin.", "£16: the number of the space.", "Nothing: income only comes at the end of an Era."], "w": "You receive your income level, the number on the coin under your space: here £3."}, {"k": "neg", "q": "End of the round. You have no money left, and no Industry tile on the main board. What happens?", "o": ["You lose 2 VP, 1 for each £ you can't pay.", "You remove one of your Links to pay.", "Nothing: with no money, you don't pay."], "w": "Space 8 is at level −2. With no money and no tile to sell, you lose 1 VP per missing £."}, {"k": "lia", "q": "End of an Era. Your canal connects two locations. In one, your opponent's flipped tile shows 1 ⬡ icon. The other is a Merchant location whose banner shows 2. How many VP does this canal score?", "o": ["3 VP: every icon in both locations counts, whoever owns the tile.", "2 VP: only the Merchant's banner.", "None: it touches none of your tiles."], "w": "A Link counts every ⬡ icon in the two locations it connects: 1 + 2 = 3 VP."}, {"k": "niv", "q": "End of the Canal Era. What happens to your flipped Manufacturer II in Birmingham?", "o": ["It stays on the main board, and will score its VP again at the end of the railways.", "It goes back to the box, like level 1 tiles.", "It goes back to your player mat."], "w": "Only level 1 tiles leave the main board. A flipped level 2 tile stays, and will score a second time."}]}},
ep:{"t": "Final test of the tutorial", "h": "", "bravo": "Ten decisions without a mistake: you're ready for your first game. Happy industrialising!", "revoir": "Test finished, and the tutorial too: you can play. Each line marked ✗ opens the step to review. You can take the test again whenever you like.", "b": {"carte": ["Location card: build outside your network", "construire"], "ch": ["Coal comes from the closest connected Mine", "charbon"], "fe": ["Iron needs no connection", "fer"], "bi": ["Your beer needs no connection", "biere"], "re": ["An emptied tile flips at once", "vendre-cubes"], "em": ["Loan: 3 levels, not 3 spaces", "emprunt"], "rv": ["No income in the last round", "fin"], "ra": ["Double placement: the beer comes from a Brewery", "rail"], "cr": ["Canal tiles: removed by Develop", "construire-rail"], "li": ["A Link counts the icons of flipped tiles", "decompte"]}, "pas": [{"k": "carte", "q": "Canal Era. Birmingham is not in your network, and you want to build your Manufacturer there. In your hand: the Manufacturer Industry card and the Birmingham Location card. Which do you play?", "o": ["The Birmingham Location card: it lets you build there, even outside your network.", "The Manufacturer Industry card: it's the industry you're building.", "Either one."], "w": "An Industry card only builds in a location of your network. A Location card works for that location, in or out of your network."}, {"k": "ch", "q": "Your new tile needs 1 coal. Two Mines are connected: yours, 2 Links away, and an opponent's, 1 Link away. Where do you take the coal?", "o": ["From the opponent's Mine: it's the closest, and it's free.", "From your Mine: your coal comes first.", "From the coal market."], "w": "Coal comes from the closest connected Mine, whoever owns it, and costs nothing."}, {"k": "fe", "q": "You need 1 iron. An opponent's Iron Works, with no connection to your location, still holds 2 cubes. What do you do?", "o": ["You take a cube from that Iron Works, for free.", "You buy the iron from the iron market.", "Nothing: it isn't connected, you can't build."], "w": "Iron needs no connection: it comes from any unflipped Iron Works, for free."}, {"k": "bi", "q": "You sell a Manufacturer that needs 1 barrel. Your Brewery isn't connected to that location, an opponent's is. Which can you use?", "o": ["Both: your beer needs no connection, an opponent's does.", "Only your opponent's, since it's connected.", "Only yours."], "w": "Your beer travels without a connection. An opponent's must be connected to the location that needs it."}, {"k": "re", "q": "An opponent takes the last coal cube from your Mine. What happens?", "o": ["You flip your Mine and move your Income marker the number of spaces shown on the tile.", "Your opponent flips your Mine and moves their income.", "Nothing until the end of the Era."], "w": "A Mine, Iron Works or Brewery that is emptied flips at once, even if an opponent emptied it: its owner moves their income."}, {"k": "em", "q": "Your Income marker is on space 31, at level 11. You take a Loan. What happens?", "pis": {"de": 22, "a": 33, "rv": 31}, "o": ["You take £30, and the marker moves back to space 26, the furthest of level 8.", "You take £30, and the marker moves back 3 spaces, to space 28.", "You take £30, and the marker moves back to space 25."], "w": "A Loan moves you back 3 levels, not 3 spaces: from level 11 to level 8, on the furthest space of that level."}, {"k": "rv", "q": "End of the last round of the game. Your income level is 7. What do you receive?", "o": ["Nothing: no income in the last round.", "£7.", "7 VP."], "w": "The last round of the game gives no income: you go straight to scoring."}, {"k": "ra", "q": "Rail Era. You place two rail Links in one action. The only barrels available are an Oxford Merchant's and one on an opponent's Brewery, connected to your second Link. Which do you take?", "o": ["The one on the opponent's Brewery.", "The Oxford Merchant's.", "Either."], "w": "For the double placement, the beer comes from a Brewery, never from a Merchant. An opponent's must be connected to the second Link: it is."}, {"k": "cr", "q": "Rail Era. Your lowest Coal Mine tile shows the “Canal Era only” icon. You want to build a Mine. What do you do?", "o": ["First a Develop to remove it: it can no longer be built.", "You build it normally.", "You take the next Mine straight away, without removing anything."], "w": "A canal tile can no longer be built in the Rail Era. You always take the lowest tile, so you must remove it with a Develop."}, {"k": "li", "q": "End of the Canal Era. Your canal connects Dudley to Birmingham. In Birmingham, your Manufacturer and your opponent's Iron Works are flipped and each show 1 ⬡ icon. In Dudley, your opponent's Mine is not flipped. How many VP does your canal score?", "o": ["2 VP: the icons of the two flipped tiles.", "3 VP: every tile in both locations.", "1 VP: only your tile."], "w": "A Link counts the ⬡ icons on the flipped tiles of the two locations it connects, whoever owns them. An unflipped tile doesn't count."}]},
aide:`<h1>Reference</h1>
<h2>Your turn</h2>
<ol class="phases"><li><b>Two actions</b>, each for a card discarded face up. A single action in the very first round of the Canal Era.</li>
<li><b>Money spent</b> goes on your character tile.</li>
<li><b>Draw</b> back up to 8 cards, as long as the draw deck isn't empty.</li></ol>
<h2>Don't forget</h2>
<ul class="quand"><li><b>When you pass:</b> still discard a card.</li>
<li><b>When you build with an Industry card:</b> only in a location in your network. With a Location card: in that location, even outside your network.</li>
<li><b>When you build during the Canal Era:</b> only one of your Industry tiles per location.</li>
<li><b>When you take a tile:</b> always the lowest level tile of the chosen industry.</li>
<li><b>When you choose a space:</b> first a space showing only your industry, otherwise a shared space.</li>
<li><b>When you play a wild card:</b> it goes back face up onto its pile, not onto your discard pile.</li>
<li><b>When you build over a tile:</b> same industry, higher level. At an opponent's, only a Coal Mine or an Iron Works whose resource has run out on the board and in the Market. The overbuilt tile goes to the box, without VP.</li></ul>
<h2>Your network</h2>
<p>The locations that hold one of your Industry tiles, and those adjacent to one of your Link tiles. Not to be confused with “connected”: an unbroken line of Link tiles, owned by any player.</p>
<h2>Resources</h2>
<ul class="quand"><li><b>When you need coal:</b> the closest unflipped Coal Mine among those connected, yours or not, for free. No connected Coal Mine: the Coal Market, if the location is connected to a Merchant (empty: £8 per cube).</li>
<li><b>When you need iron:</b> any unflipped Iron Works, no connection, for free. None: the Iron Market, no connection (empty: £6 per cube).</li>
<li><b>When you need beer:</b> your Breweries, no connection. An opponent's, if connected. The barrel of the Merchant you're selling to. It can never be bought.</li>
<li><b>When you build a Coal Mine or an Iron Works:</b> at once fill the empty Market spaces, most expensive first (Coal Mine: only if connected to a Merchant). Never later.</li>
<li><b>When the last cube or barrel leaves a tile:</b> its owner flips it and moves their Income marker.</li>
<li><b>When you flip a tile:</b> move your Income marker by the number of spaces shown, at once.</li>
<li><b>When you take a Merchant's barrel:</b> only that of the Merchant you sell to, and you gain its bonus.</li></ul>
<h2>The actions so far</h2>
<ul class="quand"><li><b>Build:</b> the right card · the lowest level tile · the space · the cost printed on your mat.</li>
<li><b>Network, Canal Era:</b> any card · £3 · an empty canal adjacent to your network · a single canal per action.</li>
<li><b>Sell:</b> any card · one of your Cotton Mills, Manufacturers or Potteries, connected to a Merchant showing its icon · the barrels shown on the tile · flip it, move your income · start again with another tile if you like.</li>
<li><b>Develop:</b> any card · remove 1 or 2 tiles from your player mat, each time the lowest-level tile of its industry · 1 iron cube per tile · never a lightbulb Pottery.</li>
<li><b>Loan:</b> any card · £30 · move your Income marker back 3 income levels, to the highest space of the level reached · never below level −10.</li>
<li><b>Scout:</b> 3 cards discarded · take one Wild Location and one Wild Industry card · not allowed if you already hold a wild card.</li>
<li><b>Pass:</b> one card discarded.</li></ul>
<h2>End of the round</h2>
<ol class="phases"><li><b>Turn order</b>: whoever spent the least plays first. On a tie, the relative order doesn't change. Then the money on the Character tiles goes back to the bank.</li>
<li><b>Income</b>: take your income level from the bank, or pay it if it's negative. Not enough money: sell your Industry tiles for half their cost (rounded down), then 1 VP per missing £. No income in the last round of the game.</li></ol>
<h2>End of an Era</h2>
<ol class="phases"><li><b>Links</b>: 1 VP per ⬡ icon in the two connected locations (flipped tiles of all players, Merchant banners), then remove the Link.</li>
<li><b>Tiles</b>: the VP of your flipped Industry tiles. An unflipped tile scores nothing.</li>
<li><b>End of the canals only</b>: level 1 tiles leave the main board. Put the Merchants' beer back. Shuffle the discards into a deck, 8 cards each.</li></ol>
<h2>Rail Era</h2>
<ul><li><b>Network</b>: one rail Link, £5 and 1 coal. Two at once, £15, 1 coal each and 1 barrel from a Brewery (never from a Merchant). Each Link must be connected to its coal source once placed.</li>
<li><b>Build</b>: several of your tiles per location, one per space. “Canal Era only” tiles can no longer be built: remove them with Develop.</li>
<li><b>Farm Breweries</b>: a Brewery only, with a Brewery Industry card or a Wild Industry card.</li>
<li><b>End of the game</b>: no income in the last round. Scoring as at the end of the canals. Tie: Income marker's space, then money.</li></ul>
<h2>Player setup</h2>
<ol><li>A player mat, £17, a character tile, and the Link and Industry tiles of your colour, stacked front side up on your mat.</li>
<li>Your VP marker on space 0 of the Progress Track, your Income marker on space 10.</li>
<li>8 cards in hand, and 1 face-down card to start your discard pile.</li>
<li>The character tiles are placed at random on the Turn Order Track.</li></ol>`
};
/*rap*/
/* questions du rappel « Avant de continuer » : générées par outils/site/rappels.py depuis outils/site/rappels/brass-birmingham.txt, ne pas modifier ici */
PARC.rap={
"cartes": {
"de": "but",
"q": "During the Canal Era, you place a canal. When will it score VP for you?",
"o": [
"At the end of the Era, when VP are counted",
"Right away, as soon as it is placed",
"At the end of every round"
],
"a": 0,
"w": "VP for Links and flipped tiles are counted at the end of each Era."
},
"construire": {
"de": "plateau",
"q": "Two locations sit next to each other on the board, but no printed line runs between them. Can you place a canal between the two?",
"o": [
"No: a Link only goes on a printed line",
"Yes, as long as the two locations are neighbours",
"Yes, if one of them holds one of your tiles"
],
"a": 0,
"w": "A Link tile only goes on a printed line that joins two locations."
},
"reseau": {
"de": "plateau",
"q": "Oxford is a Merchant location, on the edge of the board. Can you build one of your Industry tiles there?",
"o": [
"No: nothing is built at a Merchant, it buys your goods",
"Yes, if it is part of your network",
"Yes, but only a Brewery"
],
"a": 0,
"w": "Nothing is built in a Merchant location: its Merchant tiles buy your goods."
},
"canal": {
"de": "cartes",
"q": "End of your turn: you hold 6 cards, and the draw deck is empty. What do you do?",
"o": [
"Nothing: you no longer draw, and your hand shrinks until the end of the Era",
"You shuffle the discard piles into a new draw deck",
"The Era ends at once"
],
"a": 0,
"w": "Once the draw deck is empty, you no longer draw: your hand shrinks until the end of the Era."
},
"relies": {
"de": "construire",
"q": "Your opponent already has a tile in Birmingham, where some spaces are still free. With the Birmingham Location card, can you build there too?",
"o": [
"Yes: several players can build in the same location",
"No: a location an opponent occupies is closed to you",
"Yes, but only on top of their tile"
],
"a": 0,
"w": "Other players can build in the same location as you. The limit of one tile per location, during the Canal Era, applies to each player."
},
"charbon": {
"de": "canal",
"q": "An opponent has placed a canal between Dudley and Birmingham. Can you place yours on that same line?",
"o": [
"No: a line only ever takes one Link tile",
"Yes, each player can place their own",
"Yes, by paying double"
],
"a": 0,
"w": "A free canal is a canal with no Link tile on it: once taken, it is no longer available."
},
"fer": {
"de": "canal",
"q": "Start of the game: you have no tile on the board yet. Where can you place your first canal?",
"o": [
"Wherever you like, on a free canal",
"Nowhere: you must build an industry first",
"Only next to an opponent's tile"
],
"a": 0,
"w": "As long as you have no tile on the board, neither Industry nor Link, you place your first canal wherever you like."
},
"vendre-cubes": {
"de": "relies",
"q": "You have a tile in Dudley and another in Walsall, with no Link between the two. Are these two locations connected?",
"o": [
"No: both are in your network, but no chain of Links runs from one to the other",
"Yes: two locations in your network are always connected",
"Yes, since your tiles are there"
],
"a": 0,
"w": "Connected is not the same as network: two locations in your network may well not be connected to each other."
},
"biere": {
"de": "charbon",
"q": "You need 2 coal. The nearest connected Coal Mine holds only one. Where does the second come from?",
"o": [
"From the next nearest connected Coal Mine",
"From the Coal Market, necessarily",
"From nowhere: the Build is impossible"
],
"a": 0,
"w": "If the Mine runs out and you still need coal, you move on to the next nearest connected Mine."
},
"retourner": {
"de": "fer",
"q": "You need 1 iron, and no unflipped Iron Works is left on the board. What do you do?",
"o": [
"You buy it from the Iron Market, with no connection needed",
"You buy it from the Iron Market, provided you are connected to a Merchant",
"Nothing: no Iron Works, no iron"
],
"a": 0,
"w": "With no unflipped Iron Works, iron is bought from the Iron Market, at the lowest price shown. There too, no connection is needed."
},
"vente": {
"de": "vendre-cubes",
"q": "Your Coal Mine, built two rounds ago, has just been connected to a Merchant by a new canal. Do its cubes go to the Market?",
"o": [
"No: a Mine only sells to the Market at the moment it is built",
"Yes, as soon as it is connected to a Merchant",
"Yes, with a Sell action"
],
"a": 0,
"w": "Later is too late: a Mine connected to a Merchant after it was built keeps its coal."
},
"bonus": {
"de": "biere",
"q": "You need 2 barrels. Your Brewery holds 1, and an opponent's Brewery, connected to the location that needs the beer, holds 1 as well. Do you have what you need?",
"o": [
"Yes: each barrel can come from a different source",
"No: both barrels must come from the same Brewery",
"No: an opponent's beer can never be taken"
],
"a": 0,
"w": "Beer sources are all free, and each barrel can come from a different source."
},
"plusieurs": {
"de": "retourner",
"q": "Your Brewery is connected to a Merchant. Can you flip it with a Sell action?",
"o": [
"No: a Brewery flips when its last barrel leaves it",
"Yes, if you supply a barrel",
"Yes, like any Industry tile"
],
"a": 0,
"w": "Selling flips Cotton Mills, Manufacturers and Potteries. A Coal Mine, an Iron Works or a Brewery flips when its last cube or barrel leaves it."
},
"developper": {
"de": "bonus",
"q": "You sell to a Merchant whose barrel is still there, and your Brewery holds a barrel too. Do you have to take the Merchant's?",
"o": [
"No: it is optional, the beer from your Brewery works too",
"Yes: the Merchant's barrel is always taken first",
"Yes, otherwise the sale is cancelled"
],
"a": 0,
"w": "Taking the Merchant's barrel is optional: you can supply beer from a Brewery instead."
},
"emprunt": {
"de": "plusieurs",
"q": "In a single Sell action, can you sell a Cotton Mill, then a Manufacturer?",
"o": [
"Yes: as many tiles as you want and can, even from different industries",
"No: one industry only per Sell action",
"No: one tile only per Sell action"
],
"a": 0,
"w": "After a sale, you can go again with another of your unflipped tiles, even from another industry."
},
"prospection": {
"de": "bonus",
"q": "A Merchant's barrel was taken during the Canal Era. When does a new barrel come back there?",
"o": [
"At the end of the Canal Era, not before",
"At the end of the round",
"As soon as a Brewery is built"
],
"a": 0,
"w": "Once taken, Merchant barrels only come back at the end of the Canal Era."
},
"remplacer": {
"de": "developper",
"q": "In a single Develop action, can you remove a Manufacturer and a Cotton Mill?",
"o": [
"Yes: up to 2 tiles, even from two different industries, for 1 iron each",
"No: both tiles must be from the same industry",
"Yes, and a single iron cube covers both"
],
"a": 0,
"w": "Develop removes 1 or 2 tiles, which may come from two different industries. Each tile removed costs 1 iron cube."
},
"ordre": {
"de": "emprunt",
"q": "You borrowed £30 from the bank. When do you pay it back?",
"o": [
"Never: the price of the Loan is the income you lost",
"At the end of the Era",
"At the end of the game, in VP"
],
"a": 0,
"w": "The £30 from a Loan are never paid back. You pay for them with a lower income for the rest of the game."
},
"revenu": {
"de": "remplacer",
"q": "An opponent's Cotton Mill I sits on the space you want. Can you build your Cotton Mill II over it?",
"o": [
"No: at an opponent's, only a Coal Mine or an Iron Works can be overbuilt",
"Yes: a higher level always overbuilds a lower one",
"Yes, if their Cotton Mill is already flipped"
],
"a": 0,
"w": "You overbuild your own tiles of any industry. At an opponent's, only a Coal Mine or an Iron Works, and only when that resource has run out."
},
"decompte": {
"de": "prospection",
"q": "You play your Wild Industry card for a Build. Where can you build?",
"o": [
"In a location of your network, the industry of your choice",
"In any location on the board",
"In your network, but only a Coal Mine or an Iron Works"
],
"a": 0,
"w": "A Wild Industry card counts as any Industry card: it builds the industry of your choice, in your network."
},
"apres-canaux": {
"de": "remplacer",
"q": "You build your Coal Mine II over your own Coal Mine I, which still holds 1 cube. What happens to that cube?",
"o": [
"It goes back to the supply",
"It moves onto the new Mine",
"It goes to the Coal Market, and you collect its price"
],
"a": 0,
"w": "When you overbuild your own tile, any cubes or barrels still on it go back to the supply."
},
"rail": {
"de": "decompte",
"q": "End of the Canal Era: your canals have just scored their VP. What happens to them?",
"o": [
"They are removed from the board",
"They stay in place and still serve in the next Era",
"They are replaced by railways, for free"
],
"a": 0,
"w": "During scoring, each Link scores its VP, then it is removed from the board."
},
"construire-rail": {
"de": "apres-canaux",
"q": "End of the Canal Era. Your Iron Works I was never built: it is still on your player mat. What happens to it?",
"o": [
"It stays there: only level 1 tiles on the main board leave",
"It goes back to the box, like all level 1 tiles",
"It is placed on the main board for free"
],
"a": 0,
"w": "Level 1 tiles leave the main board. Those on your player mat stay."
},
"fermes": {
"de": "decompte",
"q": "When does an Era end?",
"o": [
"At the end of the round in which all players played their last cards",
"As soon as the draw deck is empty",
"When a player has no Industry tiles left on their player mat"
],
"a": 0,
"w": "An Era ends at the end of the round in which all players played their last cards."
},
"fin": {
"de": "rail",
"q": "You want to place a rail Link. Once placed, it would be connected to no Coal Mine and no Merchant. Can you place it?",
"o": [
"No: its coal must be able to reach it, as for an industry",
"Yes: only industries need to be connected to their coal",
"Yes, by buying the coal from the Market"
],
"a": 0,
"w": "Each rail Link needs one coal cube, and it must be connected to its source once placed."
}
};
/*/rap*/
