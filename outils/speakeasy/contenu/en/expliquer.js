const EXPL={
ui:{ecran:'Screen {n} of {t}',precedent:'Previous',suivant:'Next',voirPlus:'For later',voirAide:'Show the cheat sheet',debut:'Back to the start',
  aide:'Cheat sheet',aideTitre:'What you can do in a turn, at a glance',plus:'For later',plusTitre:'Keep it for later',
  plusIntro:'No need to mention these before the first turn. Explain each point when the game reaches it.',
  pleinEcran:'Full screen',fleches:'Use the arrow keys to move on.',dire:'Say it',piege:'Pitfall to flag'},
ecrans:[
{t:'Speakeasy in a nutshell',
 dire:"“New York, 1920. Prohibition has just outlawed alcohol, and you fully intend to make a living from it! Each of you runs a crime family: you'll open secret bars, the Speakeasies, keep them supplied, and take control of Manhattan. Winning is simple: be the richest at the end of the game. We'll play four ACTS of 4, 3, 3 and 1 rounds, and in each round, everyone takes a single turn. Do the math: you'll only have eleven turns in the whole game! And the first three ACTS will each end with their share of troublemakers… but I'll tell you about that later.”",
 html:`<div class="trio"><div><h3>To win</h3><p>Have the most money at the end of the game.</p></div><div><h3>Four ACTS</h3><p>Of 4, 3, 3 and 1 rounds.</p></div><div><h3>Eleven turns</h3><p>One turn per round, so every one counts!</p></div></div>`},
{t:'Manhattan',
 dire:"“This is the city we're about to share. It has three Zones, Downtown, Midtown and Uptown, divided into districts. In each district you can see spaces: that's where you'll open your buildings, and you'll pick up the City tile waiting there along the way. Some districts are already held by Mobsters, with Speakeasies of their own. Others have a Cop, and you'll see that he can ruin your evening! All around, in the Ports, there are Ships full of booze. And at the top of the board, the eight locations where you'll go and make deals with Persons of Interest every turn.”",
 html:`<div class="quad"><div><h3>The districts</h3><p>Spaces for your buildings, with a City tile to take.</p></div><div><h3>Mobsters and Cops</h3><p>They already hold part of the city.</p></div><div><h3>The Ports</h3><p>Rum-runner Ships sell their booze there.</p></div><div><h3>The eight locations</h3><p>At the top of the board, that's where you act.</p></div></div>`},
{t:'Your family',
 dire:"“In front of you, your Operations board shows what your family can do. There are four Operations. The VIP Room is how many Family Members you keep at hand. Party is how many barrels you'll be able to sell. Stills is how many barrels you'll be able to produce. And Fleet is how far your Trucks travel. Then there's your Strength, for attacking and defending. Everything starts at level 1. Each time you gain a level, your Infamy also moves forward one space: people in town are talking about you, and your customers pay more for their drinks!”",
 html:`<div class="quad"><div><h3>VIP Room</h3><p>Family Members ready to go.</p></div><div><h3>Party</h3><p>How many barrels you'll be able to sell.</p></div><div><h3>Stills</h3><p>How many barrels you'll be able to produce.</p></div><div><h3>Fleet</h3><p>How far your Trucks go.</p></div></div>
 <p class="big1">And your Strength, for attack as well as defense.</p>`,
 pl:'Quick reminder',
 piege:'One more level always means one more Infamy space. Your Infamy is the sum of your five levels!'},
{t:'Your cash and your safe',
 dire:"“Let's talk money, since that's what will make you win. You keep it in two places. In front of you is your cash: $15 to start with, and that's where the money from your sales goes. Behind your screen is your safe: $30 at the start, hidden from view. Careful, the money in the safe is dirty! It will mostly come from your big boss, Lucky Luciano, when he rewards you for your hold on Manhattan, or from your accountants, when they cook your Books. That said, you can pay with your cash or with your dirty money. But the money from the safe has to be laundered: paying $1 will cost you $2! Don't worry, at the end of the game, every dollar in the safe counts in full.”",
 html:`<div class="duo"><div><h3>Cash, $15 at the start</h3><p>In front of you. It comes from your sales, and you pay with it.</p></div><div><h3>The safe, $30 at the start</h3><p>Hidden. It comes from Lucky Luciano and your Books.</p></div></div>`,
 pl:'Careful',
 piege:'To pay $1 from your safe, you have to take out $2. Better keep it for the end of the game, when every dollar counts in full.'},
{t:'Your turn',
 dire:"“Your turn has three parts. First, if you have a Helper card, you may gain its benefit. Whatever you do, don't throw it away: put it behind your screen, it will come in handy at the very end… Then you send one of your Capos, your lieutenants, to talk with a Person of Interest in one of the eight locations. You perform the actions that person offers, from top to bottom. A person only talks to one Capo per ACT: if an opponent got there before you, it's too late! Finally, you draw an Operations card from the deck of your choice. And it's the next player's turn.”",
 html:`<div class="flow ligne egal"><div>A Helper card<small>if you like</small></div><span aria-hidden="true">→</span><div>A Capo<small>your actions, top to bottom</small></div><span aria-hidden="true">→</span><div>Draw<small>an Operations card</small></div></div>
 <p class="big1">What to remember: each person only talks with one Capo per ACT.</p>`,
 pl:'Quick reminder',
 piege:'The action in a box belongs to the location, and you perform it with any of its people. The other actions only belong to the person right above them.'},
{t:'Playing an Operations card',
 dire:"“The cards you draw stay in your hand until an action lets you play one. There's one type of card for each Operation. You place the card in its frame, on your board, and discard the one that was there. You gain its benefit, then you perform its action: get Protection, sell, produce or deliver, depending on the type. And the card keeps helping you as long as it stays there, thanks to its Leverage. The more Leverage you have, the more Family Members you can send into town.”",
 html:`<ol class="steps etiq"><li data-l="1">Place the card in its frame, replacing the old one.</li><li data-l="2">Gain its benefit.</li><li data-l="3">Perform its action: Protection, sale, production or delivery.</li></ol>
 <p class="big1">Its Leverage counts as long as the card stays there.</p>`},
{t:'Opening your buildings',
 dire:"“At the Contractor Office, you open Speakeasies and your one and only Stills. At the City Planning Office, Nightclubs and Casinos: they cost more, but booze sells better there. Each time, you may open up to two in the turn. You pay, you place the building on an empty space, anywhere you like, you take the City tile, then the benefit printed on your board, under the space you've just emptied. Is the place you like held by a Mobster Speakeasy? There's a way around that, and I'll explain how it works when the time comes, during the game!”",
 html:`<div class="duo"><div><h3>Contractor Office</h3><p>Speakeasies and the Stills.</p></div><div><h3>City Planning Office</h3><p>Nightclubs and Casinos, only one of each per Zone.</p></div></div>
 <ol class="steps etiq"><li data-l="1">Pay and place the building.</li><li data-l="2">Take the City tile, then the benefit under the emptied space.</li></ol>`},
{t:'Produce, deliver, sell',
 dire:"“A bar without booze doesn't earn a dime! To get barrels, you can produce them, if you have Stills, or buy them from the Ships docked in the Ports. Either way, a Truck carries them. It drives from district to district, loads up, and drops a barrel next to each of your bars. Just one per bar, no more. Then a Party card will let you sell. Your Party level says how many barrels, and your Infamy says at what price. The money comes in as cash, and your bars are ready for the next delivery. You can also steal a Ship's cargo, I'll explain that a little later!”",
 html:`<div class="flow ligne egal"><div>Produce or buy<small>Stills or Ship</small></div><span aria-hidden="true">→</span><div>Deliver<small>1 barrel per bar</small></div><span aria-hidden="true">→</span><div>Sell<small>here comes the cash!</small></div></div>
 <div class="duo"><div><h3>How many barrels?</h3><p>Your Party level.</p></div><div><h3>At what price?</h3><p>Your Infamy. Nightclubs and Casinos sell for more.</p></div></div>`,
 pl:'Quick reminder',
 piege:'Only barrels placed next to your bars can be sold. Those in a Truck or at the Stills are waiting to be delivered.'},
{t:'Cops and Family Members',
 dire:"“Now I can explain why Cops may ruin your evening. One Cop in a district, and all your buildings there stop Operating: they don't produce, don't receive anything, don't sell. It's as if they didn't exist! The solution is a Family Member placed next to the building. You keep your Family Members in your VIP area, and you send them out when you get Protection, at City Hall or with a VIP Room card. Each one requires Leverage, and the earlier you play in the round, the higher the Leverage cost. The good news: the Leverage of your cards isn't spent, it will still be there next time.”",
 html:`<div class="duo"><div><h3>A Cop in the district</h3><p>Your buildings without a Family Member aren't Operating, as if they didn't exist.</p></div><div><h3>Get Protection</h3><p>Send Family Members from your VIP area, thanks to your Leverage.</p></div></div>
 <p class="big1">What to remember: a Family Member protects a single building.</p>`},
{t:'The Restaurant',
 dire:"“One of the eight locations is special: the boss's Restaurant. Everyone can go there, even at the same time, and even more than once. There's just an entrance fee: an Operations card from your hand. There, you choose your place in the turn order for the next round, then you take two different actions. You can play an Operations card, use the City tiles you've picked up, or cook your Books. Books mean money for your safe: you place one on a goal you fulfill, and you get paid. But the spaces are limited, so don't wait too long!”",
 html:`<ol class="steps etiq"><li data-l="1">Discard an Operations card from your hand.</li><li data-l="2">Choose your place for the next round.</li><li data-l="3">Take two different actions.</li></ol>
 <div class="trio"><div><h3>A card</h3><p>Play an Operations card.</p></div><div><h3>Tiles</h3><p>Play up to 2 City tiles.</p></div><div><h3>Books</h3><p>Place up to 3, to fill your safe.</p></div></div>`},
{t:'The end of an ACT',
 dire:"“Now I can explain the troublemakers who bring the first three ACTS to a close. First, new Mobsters arrive, where you see the red tiles. They open their Speakeasies, then they attack all our buildings in the district. To keep yours, you have to match their Strength, otherwise you lose it for good. Then new Cops arrive. And only after that does Lucky Luciano look at who controls each district. A building with a Family Member comes before all the others. Otherwise, the biggest one wins. The more districts you control in a Zone, the better he pays you, straight into your safe!”",
 html:`<ol class="steps etiq"><li data-l="1">Mobsters arrive and attack.</li><li data-l="2">New Cops move in.</li><li data-l="3">We check who controls each district.</li><li data-l="4">Lucky Luciano pays, Zone by Zone, into your safe.</li></ol>
 <p class="big1">Who controls? A building with a Family Member first, then Casino, Nightclub, Speakeasy, Stills.</p>`,
 pl:'Quick reminder',
 piege:'To attack, you have to strictly beat the opposing Strength, whereas in defense, matching is enough! And the red tiles are visible during the whole ACT, so get ready.'},
{t:'The end of the game',
 dire:"“ACT 4 only lasts one round: one last Capo each, and it's over. No more attacks, but no more payouts either. Then we open the safes and add everything up: your cash, your safe, and your buildings, as long as a Family Member protects them, even if there's no Cop. And do you remember the Helper cards you put behind your screen? Look closely, there's a bottle on each of them. Every different bottle earns you the amount printed on its card! The richest player wins the game.”",
 html:`<div class="quad"><div><h3>Your cash</h3><p>Everything in front of you.</p></div><div><h3>Your safe</h3><p>Here, $1 is worth $1.</p></div><div><h3>Your buildings</h3><p>Only those with a Family Member.</p></div><div><h3>Your bottles</h3><p>Each different bottle, once.</p></div></div>`,
 pl:'Careful',
 piege:'Keep enough to get Protection one last time: at the end, a building without a Family Member is worth nothing.'}
],
plus:[
['Taking over a Mobster Speakeasy, by beating their Strength','When someone wants a space held by Mobsters.'],
['Hiring Goons, and the Associate who lends you their Strength','At the first visit to the Commission or City Hall.'],
['Placing a Family Member at the Docks, for the benefit of the row','At the first Family Member gained.'],
['Ambushing a Ship','When someone has a Family Member at the Docks.'],
['Buying from a Ship: 2 barrels at most, then it moves to another Port','At the first Truck that reaches a Port.'],
['The second Truck, at Fleet level 3','When someone reaches that level.'],
['The last levels, which require discarding cards','When a track gets close to its end.'],
['The benefits of the Infamy track','When a marker reaches a benefit space.'],
['Upgrading a Speakeasy into a Nightclub or a Casino, and the discount of an empty group','At the first visit to the City Planning Office.'],
['Exchanging a Capo at the Park','When the person you wanted is already taken.'],
['The Restaurant places that require one more card','At the first visit to the Restaurant.'],
['Casinos that earn cash at the end of a round','At the first Casino opened.'],
['Four City tiles at most, at the end of your turn','When someone has five.'],
['The goals for Books, family by family','At the first Book gained.'],
['The Strength of a new Mobster: brown box plus red box, on the day they arrive','At the end of ACT 1.'],
['Ties on the Control track','At the first Lucky Luciano payout.'],
['A tie at the end of the game','At final scoring, if needed.']
],
aide:`<div><h3>Your turn</h3><ul><li>A Helper card, if you like.</li><li>A Capo on an available person, their actions from top to bottom.</li><li>Draw an Operations card.</li></ul></div>
<div><h3>Money</h3><ul><li>Cash: it comes from sales.</li><li>Safe: take out $2 to pay $1.</li></ul></div>
<div><h3>Opening a building</h3><ul><li>Pay, place, take the City tile, then the benefit.</li><li>Only one Nightclub and one Casino per Zone.</li></ul></div>
<div><h3>Booze</h3><ul><li>Produce or buy, deliver, sell.</li><li>One barrel per Operating bar.</li></ul></div>
<div><h3>Cops and Family Members</h3><ul><li>With a Cop, buildings without a Family Member aren't Operating.</li><li>Protection requires Leverage for each Family Member.</li></ul></div>
<div><h3>The Restaurant</h3><ul><li>One card discarded, one place chosen, two different actions.</li></ul></div>
<div><h3>End of ACTS 1 to 3</h3><ul><li>Mobsters, Cops, control, payout.</li><li>In defense, matching is enough.</li></ul></div>
<div><h3>End of the game</h3><ul><li>Cash, safe, protected buildings, different bottles.</li></ul></div>`
};
