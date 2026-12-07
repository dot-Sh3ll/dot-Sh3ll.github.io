const EXPL={
ui:{ecran:'Screen {n} of {t}',precedent:'Previous',suivant:'Next',voirPlus:'For later',voirAide:'Show the cheat sheet',debut:'Back to the start',
  aide:'Cheat sheet',aideTitre:'What you can do in a turn, at a glance',plus:'For later',plusTitre:'Keep it for later',
  plusIntro:'No need to mention these before the first turn. Explain each point when the game reaches it.',
  pleinEcran:'Full screen',fleches:'Use the arrow keys to move on.',dire:'Say it',piege:'Pitfall to flag'},
ecrans:[
{t:'Brass Birmingham in a nutshell',
 dire:"“We’re in the Midlands, in England, between 1770 and 1870. You’re each an entrepreneur: you’ll build industries and connect them, first with canals, then with railways. The goal is to score the most victory points. The game is played in two Eras, the Canal Era and then the Rail Era, and points are scored at the end of each one. It’s a competitive game, but nobody plays in their own corner: your canals, your coal and your beer will help the others, and theirs will help you. And keep this in mind: some of your industries can score points twice… I’ll tell you how at the very end!”",
 html:`<div class="trio"><div><h3>Two Eras</h3><p>Canals, then railways. Points are scored at the end of each.</p></div><div><h3>Winning</h3><p>Have the most victory points at the end of the Rail Era.</p></div><div><h3>Together, but competing</h3><p>The others’ canals, coal and beer help you too.</p></div></div>`},
{t:'The board',
 dire:"“Here’s the map of the Midlands. Each location has its name on a coloured banner and has spaces, and each space shows the industry that can be built there. Between the locations, you can see lines: those are canals and railways, and Links can only be placed on these printed lines. On the edge of the board, here are the Merchants. Nothing is built there, they’re the ones who buy your goods. Here, the Coal Market and the Iron Market. And all around the board, the Progress Track, where everyone has two markers: one for victory points, one for Income.”",
 html:`<div class="quad"><div><h3>Locations</h3><p>Spaces, each one for an industry.</p></div><div><h3>Lines</h3><p>Canals and railways, where Links are placed.</p></div><div><h3>Merchants</h3><p>On the edge of the board, they buy your goods.</p></div><div><h3>Progress Track</h3><p>Your victory points and your Income.</p></div></div>`,
 pl:'Careful',
 piege:'You have two markers on the Progress Track. When you move your Income or your victory points, make sure you move the right one!'},
{t:'Your player mat',
 dire:"“In front of you, your player mat holds your Industry tiles: six industries, stacked by level. Cotton Mills, Coal Mines, Iron Works, Manufacturers, Potteries and Breweries. You always take the lowest-level tile, the one on top of the stack, and its cost is printed right next to it: money, and sometimes coal or iron. Each tile has two sides. The front shows what it needs. The back, the one with the black upper half, shows what it earns: victory points and Income. And here’s the important bit: a tile on the board earns nothing until it has been flipped. How do you flip it? I’ll tell you a little later!”",
 html:`<div class="duo"><div><h3>Front</h3><p>What the tile needs to be built or sold.</p></div><div><h3>Back</h3><p>Black half: its victory points and the Income it earns.</p></div></div>
 <p class="big1">What to remember: a tile earns nothing until it is flipped.</p>`},
{t:'Your turn',
 dire:"“On your turn, you take two actions, chosen from six, and you can take the same one twice. Each action costs you a card from your hand, even if you pass. Only Build needs a specific card: for everything else, any card will do. At the end of your turn, you draw back up to 8 cards. Of the six actions, I’ll introduce three right now: Build, Network and Sell. The other three, I’ll explain when you need them. And the money you spend, put it on your Character tile. It doesn’t vanish straight away… you’ll see why at the end of the round!”",
 html:`<div class="flow ligne"><div>Action 1<small>one card</small></div><span aria-hidden="true">→</span><div>Action 2<small>one card</small></div><span aria-hidden="true">→</span><div>Draw<small>back up to 8 cards</small></div></div>
 <div class="duo"><div><h3>Explained now</h3><p>Build, Network and Sell.</p></div><div><h3>Explained when needed</h3><p>Develop, Loan and Scout.</p></div></div>`,
 pl:'Quick reminder',
 piege:'Every action costs a card, even when you pass: you always discard two cards per turn.'},
{t:'Building',
 dire:"“To build, the card is what matters. With a Location card, you build in that location. With an Industry card, you build that industry, but only in a location of your Network. Your Network is the locations where you already have an Industry tile, and the ones your Links touch. You place the tile on an empty space showing its industry, you pay the cost printed on your mat, and that’s it! A Coal Mine or an Iron Works gets its cubes straight away. Also note that, during the Canal Era, you’re only allowed one tile per location. The other players, though, can build in the same location as you.”",
 html:`<div class="duo"><div><h3>Location card</h3><p>Build in that location, even outside your Network.</p></div><div><h3>Industry card</h3><p>Build that industry in a location of your Network.</p></div></div>
 <div class="ex-cadre"><h4>Your Network</h4><p>The locations where you have an Industry tile, and the ones your Links touch.</p></div>`,
 pl:'Quick reminder',
 piege:'During the Canal Era, you keep only one of your Industry tiles per location, for the whole Era.'},
{t:'Canals',
 dire:"“The Network action places a Link. During the Canal Era, these are canals: £3 each, one per action, on an empty canal line touching your Network. And as long as you have nothing on the board, your first canal goes wherever you like. What are Links for? First, to grow your Network, since both locations it touches join it. Then, to connect locations together. And here, it doesn’t matter whose canals they are: your opponents’ canals connect you just as well as your own! You’ll see right away why being connected matters so much.”",
 html:`<div class="duo"><div><h3>Growing your Network</h3><p>Both locations touched join it.</p></div><div><h3>Connecting locations</h3><p>Through an unbroken chain of Links, whoever owns them.</p></div></div>
 <p class="big1">Your Network is for building, and “connected” is for coal, beer and selling. They’re not the same thing!</p>`},
{t:'Coal, iron and beer',
 dire:"“Some builds need coal or iron, and sales often need beer. Coal travels along the canals: you take it from the nearest connected Coal Mine, yours or an opponent’s, and it’s free! If no Mine is connected, you buy it from the Coal Market, as long as you’re connected to a Merchant. Iron, on the other hand, travelled by cart: you take it from any Iron Works on the board, with no connection at all, also for free, and otherwise from the Iron Market. And beer? Your own Breweries supply you wherever they are, while an opponent’s must be connected. And beer can never be bought!”",
 html:`<div class="trio"><div><h3>Coal</h3><p>From the nearest connected Mine, whoever owns it. Otherwise the Market, if you’re connected to a Merchant.</p></div><div><h3>Iron</h3><p>From any Iron Works, no connection needed. Otherwise the Market.</p></div><div><h3>Beer</h3><p>Your Breweries with no connection, the others’ if connected. It can never be bought.</p></div></div>`,
 pl:'Careful',
 piege:'The Coal Market is only used when no Mine is connected. Coal from a connected Mine, even an opponent’s, always comes first.'},
{t:'Selling and flipping your tiles',
 dire:"“I promised you: here’s how a tile gets flipped! There are two ways. A Coal Mine, an Iron Works or a Brewery flips when its last cube or its last barrel leaves it, even if an opponent took it. Good news for its owner! Cotton Mills, Manufacturers and Potteries, on the other hand, flip with the Sell action: your tile must be connected to a Merchant showing that industry’s icon, and you supply the beer shown at the top right of the tile. As soon as a tile is flipped, you move your Income marker forward by the number of spaces shown by its arrow. Its victory points will wait until the end of the Era.”",
 html:`<div class="duo"><div><h3>Mines, Iron Works, Breweries</h3><p>Flipped when their last cube or barrel leaves.</p></div><div><h3>Cotton Mills, Manufacturers, Potteries</h3><p>Flipped by selling: a connected Merchant showing the icon, and the beer required.</p></div></div>
 <p class="big1">A flipped tile moves your Income forward at once. Its points are scored at the end of the Era.</p>`},
{t:'The end of the round',
 dire:"“When everyone has played, the round ends. Remember the money on your Character tile? Well, that’s what sets the turn order: whoever spent the least will go first next round, and whoever spent the most will go last. In a tie, the order doesn’t change. Then that money goes back to the bank. Next, everyone collects their income. Look at the coin printed next to your Income marker: that’s your income level, and the bank pays you that amount. It starts at zero, and you should know it can even go negative. In that case, you pay the bank!”",
 html:`<ol class="steps etiq"><li data-l="1">Turn order: the less you spent, the earlier you’ll play.</li><li data-l="2">The money spent goes back to the bank.</li><li data-l="3">Income: the bank pays you your income level, or you pay it if it’s negative.</li></ol>`},
{t:'The end of the Canal Era',
 dire:"“The Era ends when all the cards have been played: 10 rounds with two players, 9 with three, 8 with four. Then we score. First your Links: each one scores 1 point per Link icon in the two locations it connects, on flipped tiles, whoever owns them, and on Merchant banners. Then the canals are removed. Next, your flipped tiles score the points printed at the bottom left. And the board changes: all level 1 tiles leave the board, but level 2 and higher ones stay! The cards are shuffled, everyone draws 8 again, and off we go to the railways.”",
 html:`<ol class="steps etiq"><li data-l="1">Links: 1 point per ⬡ icon in the two connected locations, then they are removed.</li><li data-l="2">Flipped tiles: the points printed at the bottom left.</li><li data-l="3">Level 1 tiles leave the board, level 2 and higher stay.</li></ol>`,
 pl:'Careful',
 piege:'A tile that hasn’t been flipped scores no points.'},
{t:'The railways and the end of the game',
 dire:"“All aboard! The Network action now places a rail Link, on a railway line, for £5 and one coal cube. You can even place two at once, for £15, one coal each and one beer barrel. And good news: you can now build several tiles in the same location. This Era lasts as many rounds as the first one, and there’s no income in the very last round. Then we score exactly as at the end of the canals. Remember, I told you some industries could score twice? Well, your level 2 and higher tiles, flipped during the canals, are still there… and they score a second time! The player with the most points wins.”",
 html:`<div class="duo"><div><h3>Rail Link</h3><p>£5 and 1 coal. Two at once: £15, 1 coal each and 1 beer barrel.</p></div><div><h3>Building</h3><p>Several of your tiles in the same location.</p></div></div>
 <p class="big1">Level 2 and higher tiles still on the board score a second time!</p>`,
 pl:'Quick reminder',
 piege:'Each rail Link must be connected to its coal source once placed.'}
],
plus:[
['Develop: skipping levels, 1 iron per tile removed','When someone wants to skip levels.'],
['Loan: £30, and the Income marker drops 3 income levels','When a player first runs short of money.'],
['Scout and Wild cards','When someone doesn’t have the card they need.'],
['Merchant beer and its Bonus','At the first sale.'],
['Several sales in one action','At the first sale.'],
['A Mine or Iron Works selling its cubes to the Market','At the first Coal Mine or Iron Works built.'],
['Which space to choose when a space shows two industries','At the first doubt.'],
['Building over a lower-level tile','When a space runs out.'],
['Potteries with a light bulb','At the first Develop on a Pottery.'],
['Negative income that can’t be paid','When a player first can’t pay.'],
['Farm Breweries','At the first Brewery built.'],
['“Canal Era only” tiles','At the start of the Rail Era.'],
['Ties at the end of the game','At the final scoring, if needed.'],
['Over 100 points: a second lap of the track','When a marker passes 100.']
],
aide:`<div><h3>Your turn</h3><ul><li>Two actions, one card each, even to pass.</li><li>A single action in the very first round.</li><li>Draw back up to 8 cards.</li><li>Money spent goes on your Character tile.</li></ul></div>
<div><h3>Build</h3><ul><li>Location card: in that location. Industry card: in your Network.</li><li>Lowest-level tile, cost printed on your mat.</li><li>Canals: one of your tiles per location.</li></ul></div>
<div><h3>Network</h3><ul><li>Canal: £3, one per action.</li><li>Railway: £5 and 1 coal. Two at once: £15, 1 coal each and 1 beer.</li></ul></div>
<div><h3>Resources</h3><ul><li>Coal: nearest connected Mine, otherwise the Market if connected to a Merchant.</li><li>Iron: any Iron Works, otherwise the Market.</li><li>Beer: your Breweries, or the others’ if connected.</li></ul></div>
<div><h3>Sell</h3><ul><li>Tile connected to a Merchant showing its icon.</li><li>Supply the beer required, flip the tile, move your Income forward.</li></ul></div>
<div><h3>End of the round</h3><ul><li>The less you spent, the earlier you play.</li><li>Everyone collects their income level, or pays it if negative.</li></ul></div>
<div><h3>End of an Era</h3><ul><li>Links: 1 point per ⬡ icon in the two locations.</li><li>Then flipped tiles.</li><li>After the canals, level 1 leaves the board.</li></ul></div>`
};
