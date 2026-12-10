/* “Teach the game” mode for Imperium: screens, “For later” and cheat sheet (shared engine: outils/site/partage/expliquer.js).
   Only sources: the tutorial (chapitres.js, parcours.js, ateliers.js) and the app's reference sheet. Pitfalls taken from PARC.e[…].p. */
const EXPL=(()=>{
const ch=(k,t)=>`<span class="chip c-${k}">${t}</span>`;
const M=ch('mat','Materials'),P=ch('pop','Population'),G=ch('prog','Progress');
return {
ui:{ecran:'Screen {n} of {t}',precedent:'Previous',suivant:'Next',voirPlus:'For later',voirAide:'Show the cheat sheet',debut:'Back to the start',
  aide:'Cheat sheet',aideTitre:'What you can do in a turn, at a glance',plus:'For later',plusTitre:'Keep it for later',
  plusIntro:'No need to mention these before the first turn. Explain each point when the game reaches it.',
  pleinEcran:'Full screen',fleches:'Use the arrow keys to move on.',dire:'Say it',piege:'Pitfall to flag'},
ecrans:[
{t:'Imperium in a nutshell',
 dire:'“You lead an ancient nation. And your nation is a deck of cards, which will grow and transform over the game. What will make you win is the victory points on your cards: whoever has the most at the end wins. The cards worth the most points are the Fame cards: I’ll tell you how to gain them… and what it costs. And you should know one thing: the game can also stop dead, and then your points hardly count any more… I’ll tell you why at the very end.”',
 html:`<h3>How do you win?</h3><div class="trio"><div><h3>Your cards</h3><p>They carry your victory points.</p></div><div><h3>Fame cards</h3><p>The cards worth the most points.</p></div><div><h3>The highest total</h3><p>wins at the Countdown, the normal end of the game.</p></div></div>`},
{t:'In front of you, your nation',
 dire:'“Let’s look together at what your corner of the table is made of. First your State card: for now, it shows its Barbarian side. Remember that it has another side… we’ll come back to that. It holds your tokens: 3 Action tokens and 5 Exhaust tokens. Then your Power card, your nation’s own power. Then your deck, your hand of 5 cards and your discard pile. The cards you play will go to your discard pile, except those that stay in play in front of you: your Regions, mostly. And then there are these two piles you won’t touch just yet: your Nation deck, placed crosswise, and your Development cards. That is your nation’s future… I’ll tell you how it arrives.”',
 html:`<div class="trio"><div><h3>State card</h3><p>Barbarian side. It holds your 3 Action tokens and your 5 Exhaust tokens.</p></div><div><h3>Deck, hand, discard pile</h3><p>A hand of 5 cards. The cards you play go to your discard pile.</p></div><div><h3>Play area</h3><p>The cards that stay in play in front of you: your Regions, mostly.</p></div></div>
 <p class="big1">Nation deck and Development cards: your nation's future.</p>`},
{t:'Three resources',
 dire:'“To keep all this going, you will need resources. There are three: Materials, Population and Progress. You start with 3 Materials, 2 Population and 1 Progress: that is your reserve. You will gain them mostly from your Regions in play, and you will use them to pay what your cards ask for. Progress is a bit special: when you pay, 1 Progress can replace 1 Population, or 2 Materials. And you should know that each Progress still in your reserve at the end of the game is worth 1 victory point. Spend it or keep it… that will be up to you.”',
 html:`<div class="trio"><div>${M}<p>3 in your reserve at the start.</p></div><div>${P}<p>2 in your reserve at the start.</p></div><div>${G}<p>1 in your reserve at the start. At the end, 1 victory point per Progress in your reserve.</p></div></div>
 <p class="big1">To pay: 1 Progress = 1 Population, or 2 Materials.</p>`,
 pl:'A small pitfall to flag',
 piege:'Only Progress replaces another resource. Population never pays for Materials, and Materials never pay for Population.'},
{t:'Your turn: a single order',
 dire:'“Players take turns, going clockwise. On your turn, you will announce a single order out of three, resolve it, then do your Cleanup. Nearly always, your order will be Activate: it is the one that lets you play your cards. The other two, Innovate and Revolt, take your whole turn: I’ll tell you what they are for in a moment, once we have talked about the Market and Unrest. And when everyone has played, the round will close with the Solstice: each player will resolve the Solstice effects on their cards. But that, I’ll show you at the end of the first round.”',
 html:`<div class="flow ligne"><div>Announce an order<small>a single one, out of three</small></div><span aria-hidden="true">→</span><div>Resolve it<small>Activate, nearly always</small></div><span aria-hidden="true">→</span><div>Cleanup<small>at the end of every turn</small></div></div>
 <div class="duo"><div><h3>Three orders</h3><p>Activate, Innovate, Revolt.</p></div><div><h3>End of the round</h3><p>When everyone has played: the Solstice.</p></div></div>`,
 pl:'A small pitfall to flag',
 piege:'Innovate and Revolt take your whole turn: no Action, no Exhaust ability.'},
{t:'Activate: 3 Actions, 5 Exhaust tokens',
 dire:'“With the Activate order, you will have two kinds of tokens, to use in whatever order you like. First your 3 Action tokens: an Action is most often playing a card from your hand. You remove an Action token from your State card, resolve the card’s text, then it goes to your discard pile… except permanent cards, like your Regions, which stay in play in front of you. Three tokens, so usually three cards played. Then your 5 Exhaust tokens, and those cost you no Action: you place one on a card in play to use its Exhaust ability. Once per turn per card: yes, an exhausted card has given all it had.”',
 html:`<div class="duo"><div><h3>3 Action tokens</h3><p>An Action = playing a card from your hand: remove a token, resolve the card's text.</p></div><div><h3>5 Exhaust tokens</h3><p>Without spending an Action: place a token on a card in play, for its Exhaust ability.</p></div></div>
 <p class="big1">Both, in whatever order you like.</p>`,
 pl:'A small pitfall to flag',
 piege:'The same card can only be Exhausted once per turn: one Exhaust token per card, and only if you still have one on your State card.'},
{t:'The Market: Acquire or Break through',
 dire:'“In the middle of the table, the Market: five visible cards, always five. And look closely: under each card, except under Regions, an Unrest card is tucked. You don’t help yourself freely at the Market: your cards are what let you take a card there, and their text tells you whether you Acquire or Break through. To Acquire is to take the card… with the Unrest tucked under it. Yes, a nation that grows fast creates disorder. To Break through is to take it without the Unrest. Either way, it goes into your hand, and you gain the resources placed on it. And the Innovate order, remember? Well, that is the other way: you will discard your whole hand, and Break through for one card.”',
 html:`<p class="big1">Your cards are what make you take a Market card. Their text says: Acquire or Break through.</p>
 <div class="trio"><div><h3>Acquire</h3><p>The card, its resources, and the Unrest tucked under it.</p></div><div><h3>Break through</h3><p>The card and its resources. The Unrest goes back to the pile.</p></div><div><h3>Or the Innovate order</h3><p>Discard your whole hand, then Break through for one card.</p></div></div>`,
 pl:'A small pitfall to flag',
 piege:'You don’t leave the Unrest in the Market: to Acquire is to take it with the card. To avoid it, you must Break through.'},
{t:'Unrest',
 dire:'“Let’s talk about this Unrest: it is your nation’s internal disorder. Unrest cards are useless, and they clog your deck. There are three ways to get rid of them: play the Unrest card, as an Action, paying the cost written on it. Or use a card that tells you to return one. Or else the Revolt order, which I promised to come back to. It will take your whole turn, but you will return to the pile, without paying anything, all the Unrest in your hand. And that Unrest pile, keep an eye on it: every new Market card gets one, except Regions, and the pile melts away. What happens when it is empty… I’ll explain later. But you’d rather it didn’t empty.”',
 html:`<div class="trio"><div><h3>Play it</h3><p>An Action, then 3 Materials, or 1 Population, or 2 discarded cards.</p></div><div><h3>A card effect</h3><p>“Return an Unrest card”: without paying the Unrest's cost.</p></div><div><h3>Revolt order</h3><p>Return all the Unrest in your hand, without paying anything.</p></div></div>`,
 pl:'A small pitfall to flag',
 piege:'Playing an Unrest card isn’t free: it takes one of your Actions, on top of the cost written on it.'},
{t:'Cleanup',
 dire:'“Whatever your order, your turn will always end with Cleanup, in four steps. First, you will take 1 Progress from the supply and place it on a Market card, whichever you like. Were you wondering where the resources on the Market cards come from? Well, for the most part, you are the ones putting them there, turn after turn… and whoever takes the card will pocket them. Next, your tokens will return to your State card, you may discard as many cards from your hand as you like, and you will draw until you have 5 cards in hand. A tip: discard generously. I’ll tell you why on the next screen.”',
 html:`<ol class="steps"><li><b>1 Progress from the supply</b> onto a Market card, whichever you like.</li><li>Your tokens return to your State card: <b>3 Action tokens, 5 Exhaust tokens</b>.</li><li>Discard as many cards from your hand as you like.</li><li>Draw until you have <b>5 cards</b> in hand.</li></ol>`,
 pl:'A small pitfall to flag',
 piege:'The Cleanup Progress comes from the supply, not from your reserve. It is the most common thing to forget: nothing on the table reminds you of it.'},
{t:'Your nation evolves',
 dire:'“Remember those two piles you weren’t touching, your Nation deck and your Developments? Well, here is what they will do for you. When you need to draw and your deck is empty, most often during your Cleanup, you will shuffle your discard pile to make a new one. That doesn’t happen every turn: only when your deck has run out. And just before shuffling, you will add the top card of your Nation deck to your discard pile: your nation grows. At the very bottom of that deck, a special card awaits you: the Accession. The day it joins your discard pile, you will flip your State card… and you are now an Empire. And only once your Nation deck is empty, Accession included, will your Developments come: at each new shuffle, you may pay for one to add it to your discard pile. That is why I told you to discard generously: the faster your deck cycles, the faster your nation evolves.”',
 html:`<div class="flow ligne"><div>Nation deck<small>deck run out: one card, before shuffling</small></div><span aria-hidden="true">→</span><div class="hl">Accession<small>its last card: you become an Empire</small></div><span aria-hidden="true">→</span><div>Developments<small>Nation deck empty: one per shuffle, if you pay for it</small></div></div>`,
 pl:'Watch out',
 piege:'A card marked Barbarian or Empire can only be played from your hand if your State card shows the same side. Once in play, it keeps its Exhaust ability.'},
{t:'Glory and Fame',
 dire:'“I promised to tell you how to gain Fame cards, the cards worth the most points. Well, it is mostly thanks to the Glory card. Glory will make you Abandon three Regions in play to gain a Fame card. To Abandon a Region is to send it from your play area to your discard pile. So you will need three Regions in front of you… and your Regions are mostly what gives you your resources. Yes, glory comes at a price: your Regions will come back to your hand as you draw, but replaying them will cost you Actions.”',
 html:`<div class="trio"><div><h3>Your Regions</h3><p>Your nation's territories. They only produce while in play in front of you.</p></div><div><h3>Glory</h3><p>Abandon three Regions in play to gain a Fame card.</p></div><div><h3>Fame</h3><p>Often worth 10 points or more.</p></div></div>`,
 pl:'A quick reminder',
 piege:'The resources placed on an Abandoned Region aren’t lost: they return to your reserve.'},
{t:'The end of the game',
 dire:'“All that’s left is knowing when it all stops. The normal case is the Countdown: it is triggered, for example, when the Main deck is empty, or when a player Develops their last card. You then finish the current round, play one last round, and count the points. But I told you the game could also stop dead, and to keep an eye on the Unrest pile. Well, here it is: the moment that pile is empty, it is the Collapse. The game stops immediately, and points are no longer compared: whoever has the fewest Unrest cards wins. Yes: when everything collapses, the least unstable nation is the one left standing.”',
 html:`<div class="trio"><div><h3>Countdown</h3><p>Main deck empty, a player's last Development, King of Kings flipped to side B, or a card effect.</p></div><div><h3>One more round</h3><p>You finish the current round, play one last round, then count.</p></div><div><h3>Collapse</h3><p>Unrest pile empty: the game stops immediately. The fewest Unrest cards wins.</p></div></div>
 <p>Your score is the points on your cards, plus 1 point per Progress in your reserve.</p>`,
 pl:'Watch out',
 piege:'The Collapse comes before everything: the game stops instantly, even if a Countdown had already started.'}],
plus:[
['Reading a card: “may”, “to”, Choose','At the first cards played: read them together.'],
['Exhaust, Passive, Solstice: when each effect acts','At the first permanent card placed.'],
['Refilling the Market','At the first card taken from the Market.'],
['The marker token: a single card added per turn','At the first empty deck.'],
['Already 5 cards or more in hand','At the Cleanup of whoever has them.'],
['Solstice effects','At the end of the first round.'],
['Free Action, gaining an Action','At the first card that mentions them.'],
['Breaking through for a face-down card','When no visible card suits.'],
['Recall, Garrison, putting a card into History','At the first card that carries these words.'],
['Attacks','At the first card marked with the Attack icon.'],
['Exile and Exchange','At the first card that asks for it.'],
['The 10-point cap on star cards','At the first star card gained.'],
['King of Kings','When it is the only card left in the Fame deck.'],
['Carthaginians, Celts, Vikings: their special rules','Only if someone plays one of these nations.'],
['Solo against the Bot, and the variants','Only if you play them.']],
aide:`<div><h3>Your turn</h3><ul><li>A single order: Activate, Innovate or Revolt.</li><li>Then Cleanup.</li><li>When everyone has played: the Solstice.</li></ul></div>
<div><h3>Activate</h3><ul><li>3 Action tokens: an Action = playing a card from your hand.</li><li>5 Exhaust tokens, without spending an Action: one per card in play, per turn.</li><li>A cost is never paid by half.</li></ul></div>
<div><h3>Paying</h3><ul><li>1 ${G} = 1 ${P}, or 2 ${M}, with no change given.</li><li>Only your reserve pays, not the resources placed on a card.</li></ul></div>
<div><h3>Market</h3><ul><li><b>Acquire</b>: the card, its resources and the Unrest under it.</li><li><b>Break through</b>: the card and its resources, without the Unrest.</li><li><b>Innovate</b>: discard your hand, Break through for one card.</li></ul></div>
<div><h3>Unrest</h3><ul><li>Play it: an Action, then 3 Materials, 1 Population or 2 discarded cards.</li><li><b>Revolt</b>: all the Unrest in your hand, without paying anything.</li></ul></div>
<div><h3>Cleanup</h3><ol><li>1 Progress from the supply onto a Market card.</li><li>Tokens taken back.</li><li>Discard freely.</li><li>Draw up to 5 cards.</li></ol></div>
<div><h3>Empty deck</h3><ul><li>Before shuffling: a Nation card, then the Accession (Empire), then a paid Development.</li><li>Barbarian or Empire card: playable from your hand if your State card shows the same side.</li></ul></div>
<div><h3>Glory</h3><ul><li>Abandon three Regions in play to gain a Fame card.</li><li>Replaying them will cost Actions.</li></ul></div>
<div><h3>End of the game</h3><ul><li><b>Countdown</b>: finish the round, play one last round, count. Points on cards + 1 per Progress in reserve.</li><li><b>Collapse</b>: Unrest pile empty, immediate stop. The fewest Unrest cards wins.</li></ul></div>`};
})();
