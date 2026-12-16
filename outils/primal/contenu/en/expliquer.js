/* Primal: The Awakening, "Teach the game". Only sources: the rulebook (Prologue, pages 5 to 35) and FAQ v2.1.
   Translated from contenu/fr/expliquer.js with the terms of the English rulebook. */
const EXPL={
ui:{ecran:'Screen {n} of {t}',precedent:'Previous',suivant:'Next',voirPlus:'For later',voirAide:'Show the cheat sheet',debut:'Back to the start',
  aide:'Cheat sheet',aideTitre:'What you can do in a turn, at a glance',plus:'For later',plusTitre:'Keep it for later',
  plusIntro:'No need to mention these before the first turn. Explain each point when the game reaches it.',
  pleinEcran:'Full screen',fleches:'Use the arrow keys to move on.',dire:'Say it',piege:'Pitfall to flag'},
ecrans:[
{t:'Primal in one sentence',
 dire:"“In Primal, you are hunters, and you all play together against a single opponent: a gigantic monster. To win, you have to bring its health down to zero. But the clock is ticking! The hunt lasts ten rounds, not one more: if the monster is still standing at the end of the tenth, you have lost. You also lose if, at any point, there is no hunter left standing. And here is the strangest part: the monster has no turn of its own. So how does it attack you? You'll see… you are the ones who will provoke it!”",
 html:`<div class="trio"><div><h3>All together</h3><p>A team of hunters against a single monster.</p></div><div><h3>Winning</h3><p>Bring the monster's health down to 0.</p></div><div><h3>Losing</h3><p>No hunter left standing, or the end of round 10.</p></div></div>`},
{t:'The monster',
 dire:"“This is the monster board. Along the top, its health track: it starts at 10, and every wound you inflict moves it down one step. Below the board, its stance card, that is, the stance it is in right now. It tells you three things: how much damage it takes to wound it, how much damage it deals when it hits, and which sides you can attack it from. It has three stances, and the more wounded it gets, the more dangerous it becomes! Each stance comes with its peril cards, monster abilities that stay active, and an objective card, a challenge that earns you a bonus if you pull it off. And those three face-down cards on its board? Those are its behavior cards, its moves. Keep an eye on them, we'll come back to them very soon.”",
 html:`<div class="quad"><div><h3>Its health</h3><p>It starts at 10. At 0, it is defeated.</p></div><div><h3>Its stance card</h3><p>Its current stance: its toughness, its damage, its exposed sides.</p></div><div><h3>Peril and objective</h3><p>Abilities that stay active, and a challenge to meet for a bonus.</p></div><div><h3>Its behavior cards</h3><p>Three face-down cards: its moves to come.</p></div></div>`,
 pl:'Quick reminder',
 piege:'When the monster changes stance, its peril and objective cards change too. Take the time to read them again!'},
{t:'The combat board',
 dire:"“The monster stands in the centre, and you move around it. The board is split into four sectors, named after the monster: the front before it, the rear behind it, and a flank on each side. Careful: when the monster turns to face one of you, the sectors turn with it! The one it is looking at becomes the front, and all the others change names. Why does that matter so much? Because you cannot attack it from just anywhere. Its stance card shows a small diagram: the sides in red are exposed, the sides in black are protected. Your attacks only get through from an exposed side. So you are going to have to move!”",
 html:`<div class="duo"><div><h3>Four sectors</h3><p>Front, rear and two flanks, always named after the way the monster is facing.</p></div><div><h3>Exposed sides</h3><p>In red on the stance card. You can only attack from one of them.</p></div></div>
 <p class="big1">The thing to remember: when the monster turns, the sectors turn with it.</p>`},
{t:'Your hunter',
 dire:"“In front of you, your hunter board. Your weapon sets the damage of your attacks. Your armor and your helm set your health: add up their health points, and that is what you can take before being knocked out. You also have a potion, to drink at the start of a round, once only. And that card to the right of your board is your mastery, your hunter's signature technique. For now, it is asleep. It is up to you to unlock it during the fight, and I'll show you how when the time comes. Finally, your deck of action cards: these are all your moves, offensive and defensive alike. You hold 5 of them in hand.”",
 html:`<div class="quad"><div><h3>Your weapon</h3><p>The damage of your attack cards.</p></div><div><h3>Armor and helm</h3><p>Their health points added together are your health.</p></div><div><h3>Your potion</h3><p>A helping hand, once only.</p></div><div><h3>Your mastery</h3><p>A signature technique to unlock during the fight.</p></div></div>`},
{t:'Your action cards',
 dire:"“Your cards come in four colors. Red cards are attacks: they deal your weapon damage to the monster. Blue cards are maneuvers: they remove a struggle token from the monster, and you'll soon see why that is precious. Green cards are dodges and yellow cards are parries: those are your defensive cards. On top of its color, each card has its own text, which applies when you play it. But here is the cheeky part: playing a card has to be paid for… with other cards! Its stamina cost is in the top left corner. To pay it, you discard cards from your hand, and each one gives as much stamina as it has icons in its bottom left corner. So your hand is both your moves and your breath.”",
 html:`<div class="trio"><div><h3>Attack, in red</h3><p>Your weapon damage.</p></div><div><h3>Maneuver, in blue</h3><p>Remove 1 struggle token from the monster.</p></div><div><h3>Dodge in green, parry in yellow</h3><p>Your defensive cards.</p></div></div>
 <p class="big1">The thing to remember: you pay for your cards by discarding other cards.</p>`,
 pl:'Quick reminder',
 piege:'Discard your cards one at a time, and stop as soon as the cost is paid. Any extra stamina is lost.'},
{t:'Your turn',
 dire:"“A round is one turn each, clockwise. And your turn always follows four phases. First, Movement: you may pay 1 stamina to move into a neighbouring sector. If you stay where you are, you become threatened: an easy target! You take that token, and I'll tell you in a moment what it costs you. Next, Action: you play your cards, up to five of them. Then Attrition: that is when the monster makes you pay for your recklessness, and I'll explain it a little further on. And last, the End of turn: you discard the cards you played, and you draw back up to 5 cards in hand.”",
 html:`<ol class="steps etiq"><li data-l="Phase 1">Movement: pay 1 stamina to change sector, or become threatened.</li><li data-l="Phase 2">Action: play up to 5 cards from your hand.</li><li data-l="Phase 3">Attrition: pay the price of risk.</li><li data-l="Phase 4">End of turn: discard the cards you played, then draw back to 5 cards in hand.</li></ol>`,
 pl:'Careful',
 piege:'Staying put is never free: you become threatened, and you stay threatened until your next move.'},
{t:'Your sequence',
 dire:"“The cards you play go down in a row, from left to right: that is your sequence. And the order matters enormously! Look at the text on your cards: many of them carry a small icon that means, for example, ‘if the next card is an attack’ or ‘if this card follows a parry’. Chained well, your cards let you draw or hit harder. That is where the combos are hiding! Each card is resolved completely before you play the next one. One more thing: some cards carry a red icon in the top right corner. Those are aggro cards. As soon as you play one, you take the aggro token: you have just drawn the monster's attention, and it will turn to face you at the end of your turn. Remember the exposed sides…”",
 html:`<div class="duo"><div><h3>Order matters</h3><p>The icons on your cards reward the right chains.</p></div><div><h3>Aggro card</h3><p>Red icon in the top right corner: take the aggro token right away.</p></div></div>
 <p class="big1">At the end of each turn, the monster turns to face the player holding the aggro token.</p>`},
{t:'The monster reacts',
 dire:"“Now is the moment to explain how the monster attacks. Remember its three face-down behavior cards? Look at their backs: each one shows an icon, and that icon is what triggers it. Playing an attack, playing a maneuver, a parry or a dodge, starting your turn in front of it, on its flank or behind it, becoming threatened… As soon as one of you does what the icon shows, you flip the card, apply its effect, then discard it and replace it with a new one. That's right: you always know what will make it react, but never what it will do! That is the real spice of the game: choosing which card you are willing to trigger, and which one you work around.”",
 html:`<ol class="steps etiq"><li data-l="1">A player does what the back of a behavior card shows.</li><li data-l="2">Flip the card and apply its effect.</li><li data-l="3">Discard it, then replace it with the top card of the deck.</li></ol>`,
 pl:'Quick reminder',
 piege:'Always finish resolving your own card completely before you flip the behavior card it triggers.'},
{t:'Attrition',
 dire:"“Back to the third phase of your turn. Once your cards are played, you reveal the top card of the attrition deck. It shows a number: that is how many defensive cards, dodges or parries, you need in your sequence. If you have that many or more, all is well. If not, you suffer the damage shown on the stance card. In other words: the more aggressively you play, the more likely you are to get hit! And this is where the threatened token is paid for. If you are threatened, you reveal two attrition cards instead of one, and you keep the worse one for you. Now you see why it is better to keep moving.”",
 html:`<div class="duo"><div><h3>Enough defensive cards</h3><p>As many as the value revealed, or more: no damage.</p></div><div><h3>Not enough</h3><p>Suffer the damage on the stance card.</p></div></div>
 <div class="ex-cadre"><h4>If you are threatened</h4><p>Reveal two attrition cards, and keep the worse one.</p></div>`},
{t:'Struggle and Unleash',
 dire:"“Something I haven't told you yet: the monster works itself into a rage all on its own. At the start of each round, it gains struggle tokens, one per player. Some of its behavior cards spend them to hit harder. And as soon as it has three per player, it lets loose: that is Unleash. Everybody suffers the damage on its stance card, all at once, and then it keeps only one token per player. How do you stop it? Remember the maneuvers, the blue cards? Each one removes a struggle token from it. So you will have to find your balance between three things: attacking, defending, and calming the monster down.”",
 html:`<div class="trio"><div><h3>At the start of the round</h3><p>The monster gains 1 struggle per player.</p></div><div><h3>At 3 struggle per player</h3><p>Unleash! All hunters suffer the damage on the stance card.</p></div><div><h3>Your maneuvers</h3><p>Each one removes 1 struggle.</p></div></div>`},
{t:'Wounds, knockouts and the end of the hunt',
 dire:"“When you attack, your damage goes onto the monster's stance card. As soon as it reaches the card's toughness value, you remove that many tokens and the monster loses one health: that is a wound. And when its health drops to the threshold printed on the card, it changes stance. Its toughness, its damage, its exposed sides: everything can change! As for you, if your damage reaches your health, you are knocked out. Don't worry, that is not the end. You spend two turns on the ground, then you rise, with a Wound card in your deck and an armor or a helm that no longer protects you. But remember: if nobody is left standing, or if the tenth round ends, the hunt is lost. On the other hand, the very second the monster's health hits zero, you have won!”",
 html:`<div class="duo"><div><h3>Wounding the monster</h3><p>As much damage as its toughness: its health goes down by 1.</p></div><div><h3>Changing stance</h3><p>At each health threshold, a new stance card, more dangerous than the last.</p></div></div>
 <div class="ex-cadre"><h4>If you are knocked out</h4><p>Two turns on the ground, a Wound card in your deck, and an armor or a helm that no longer protects you.</p></div>
 <p class="big1">Monster's health at 0: the hunt is won on the spot!</p>`}
],
plus:[
['Assist: discarding a card so the active player draws','As soon as a player holds a card with Assist.'],
['The potion and Consume abilities','At the start of a round, when someone wants to drink their potion.'],
['The stamina token, gained with 2 cards or more left in hand','At the end of the first Action phase.'],
['Focusing your mastery card','When a player places their first counter on it.'],
['The terrains on the combat board','When a hunter enters a sector that has one.'],
['The boost effect of a behavior card','At the first behavior card that has one.'],
['Rampage cards','At the first rampage card in play.'],
['Several behavior cards triggered at once','The first time it happens.'],
['Replacing a behavior card at the start of the round','At the start of round 2.'],
['The aggro player becomes first player','At the start of round 2.'],
['The behavior deck running out: 1 more struggle','When the last card of the behavior deck enters play.'],
['Fatigue damage, when your deck runs out','When an action deck is nearly empty.'],
['Reviving a knocked-out hunter','At the first knockout.'],
['Armor and helm both depleted: out of the game','At the second knockout of the same hunter.'],
['The order of simultaneous effects: stance, peril, behavior, then the rest','When two effects trigger at the same time.'],
['Card keywords','At each new keyword, in the rulebook glossary.']
],
aide:`<div><h3>The round</h3><ul><li>Each player may resolve one Consume ability.</li><li>The monster gains 1 struggle per player.</li><li>One turn each, starting with the aggro player.</li><li>"At the end of the round" effects, then the next round.</li></ul></div>
<div><h3>Your turn</h3><ul><li>Movement: 1 stamina for an adjacent sector, otherwise threatened.</li><li>Action: up to 5 cards, from left to right.</li><li>Attrition: one card, two if you are threatened.</li><li>End of turn: discard, draw back to 5 cards, turn the monster to face the aggro player.</li></ul></div>
<div><h3>Your cards</h3><ul><li>Attack: your weapon damage, from an exposed side.</li><li>Maneuver: remove 1 struggle.</li><li>Dodge and parry: defensive cards.</li><li>Aggro card: take the aggro token.</li></ul></div>
<div><h3>Paying stamina</h3><ul><li>Discard cards one at a time: 1 stamina per icon in the bottom left corner.</li><li>Stop as soon as the cost is paid.</li></ul></div>
<div><h3>The monster reacts</h3><ul><li>The back of a behavior card shows what triggers it.</li><li>Flip it, apply its effect, replace it.</li><li>At 3 struggle per player: Unleash, everyone suffers the stance damage.</li></ul></div>
<div><h3>Attrition</h3><ul><li>At least as many defensive cards as the value revealed: no damage.</li><li>Otherwise, the damage on the stance card.</li></ul></div>
<div><h3>Wounds and knockouts</h3><ul><li>Damage equal to the toughness: the monster loses 1 health.</li><li>Knocked out: two turns on the ground, a Wound card, a depleted armor or helm.</li><li>Victory at 0 health. Defeat if nobody is left standing, or at the end of round 10.</li></ul></div>`
};
