const EXPL={
ui:{ecran:'Screen {n} of {t}',precedent:'Previous',suivant:'Next',voirPlus:'For later',voirAide:'Show the cheat sheet',debut:'Back to the start',
  aide:'Cheat sheet',aideTitre:'What you can do in a turn, at a glance',plus:'For later',plusTitre:'Keep it for later',
  plusIntro:'No need to mention these before the first turn. Explain each point when the game reaches it.',
  pleinEcran:'Full screen',fleches:'Use the arrow keys to move on.',dire:'Say it',piege:'Pitfall to flag'},
ecrans:[
{t:'Mage Knight in a nutshell',
 dire:'“You play a Mage Knight: you explore an unknown world, defeat enemies and grow more and more powerful. Tonight, we’re playing First Reconnaissance, over 3 Rounds. The player with the most Fame wins, and Fame is also what raises your Level. And the game may end sooner than planned… I’ll tell you why at the very end.”',
 html:`<h3>How do you win?</h3><div class="trio"><div><h3>Explore</h3><p>Each tile revealed: +1 Fame.</p></div><div><h3>Fight</h3><p>Each enemy defeated earns you Fame.</p></div><div><h3>The most Fame</h3><p>wins at the end of the game.</p></div></div>`},
{t:'Your cards do everything',
 dire:'“In Mage Knight, everything goes through your cards: moving, persuading, attacking, defending yourself. You start with a Deck of 16 cards and a hand of 5. Each card has two effects: the top one, free, and the bottom one, stronger, but it costs mana. And a card you have no use for is never wasted: played sideways, turned horizontally, it is still worth 1 point: of Move, Influence, Attack or Block, your choice.”',
 html:`<p class="big1">Effects of the same kind add up: play as many cards as you like.</p>
 <div class="trio"><div><h3>Basic effect</h3><p>At the top of the card. Free.</p></div><div><h3>Stronger effect</h3><p>At the bottom. One mana of the card's colour.</p></div><div><h3>Sideways</h3><p>1 Move, 1 Influence, 1 Attack or 1 Block.</p></div></div>`,
 pl:'Watch out',
 piege:'A card is only used once per turn, for a single one of its effects: basic, stronger, or sideways.'},
{t:'Mana',
 dire:'“Mana pays for your stronger effects, and it must be the colour of the card: red, blue, white or green. On the table, the Source: Mana dice. And here’s a small frustration: you only take one die from it per turn. So every Crystal you gain, hold on to it: that is your own private reserve.”',
 html:`<div class="trio"><div><h3>Source</h3><p>Only one die per turn, rerolled at the end of your turn.</p></div><div><h3>Token</h3><p>Lost at the end of the turn if unused.</p></div><div><h3>Crystal</h3><p>You keep it. Three per colour at most.</p></div></div>
 <p>Gold mana replaces any basic colour, by Day only.</p>`,
 pl:'A small pitfall to flag',
 piege:'Two stronger effects in the same turn? You don’t take two dice from the Source: the other mana must come from a Crystal, a token or an effect.'},
{t:'Your turn',
 dire:'“Your turn comes in three beats. First you move, if you want to. Then a single action: fight, interact with a site, or enter an adventure site. And once your action is done, you don’t move another step. Finally, you tidy up: the cards you played go to your discard pile, and you draw up to your Hand Limit, 5 to begin with. If you’re in bad shape, you can also Rest instead: I’ll tell you about that when we get to Wounds.”',
 html:`<div class="flow"><div>Move<small>optional</small></div><span aria-hidden="true">→</span><div>A single action<small>fight, interact, adventure site</small></div><span aria-hidden="true">→</span><div>End of turn<small>discard the cards you played, draw up to your Hand Limit</small></div></div>
 <div class="duo"><div><h3>At least one card</h3><p>Every turn, you play or discard at least one card.</p></div><div><h3>Or instead: Rest</h3><p>No movement and no action.</p></div></div>`,
 pl:'A small pitfall to flag',
 piege:'7 cards in hand with a Hand Limit of 5? You discard nothing: you simply don’t draw.'},
{t:'Moving and exploring',
 dire:'“Each terrain has its price in Move points: Plains are cheap, the Swamp swallows you up, and lakes and mountains are impassable. At the edge of the map lies the unknown: for 2 points, from an adjacent space, you reveal a new tile. And remember Fame? Here, each tile you reveal earns you 1. So go explore!”',
 html:`<ul class="tags"><li>Plains <b>2</b></li><li>Hills <b>3</b></li><li>Forest <b>3</b></li><li>Wasteland <b>4</b></li><li>Desert <b>5</b></li><li>Swamp <b>5</b></li><li>Lake, mountain: impassable</li></ul>
 <p class="big1">Revealing a tile: 2 points, from a space adjacent to its position. +1 Fame.</p>
 <p>You freely alternate moving and exploring.</p>`,
 pl:'A quick reminder',
 piege:'Got 2 Move points left after your action? Too late: all Movement happens before the action, and unspent points are lost at the end of the turn.'},
{t:'Interacting and recruiting',
 dire:'“In a Village or a Monastery, your action is to interact. You play cards for their Influence, and you buy: Units, who fight alongside you and take the blows for you, or Healing. That’s when your Reputation comes into play: it modifies your Influence. And for now, you only have room for a single Unit.”',
 html:`<div class="trio"><div><h3>Recruiting</h3><p>The site's icon on the Unit card, its cost in Influence, a free Command token.</p></div><div><h3>Healing</h3><p>3 Influence per Healing point at the Village, 2 at the Monastery.</p></div><div><h3>Activating a Unit</h3><p>It is Spent until the end of the Round.</p></div></div>
 <p>Reputation: applied only once per turn. In this scenario, no Elite Units.</p>`,
 pl:'Watch out',
 piege:'Your Peasants are Spent? They can still absorb Damage. It is a Wounded Unit that can neither act nor absorb.'},
{t:'Enemies on the map',
 dire:'“The world isn’t empty. Orc Marauders are camped on the map: from an adjacent space, you can challenge them, and that is your action. But you can also provoke them without meaning to. And then there are the sites: a Keep or a Mage Tower defends itself as soon as you enter, whereas a Monster Den, a Dungeon or Ruins can always be passed through without fighting. Red and white Enemy tokens are the most dangerous.”',
 html:`<div class="duo"><div><h3>Rampaging enemies</h3><p>Challenge them from an adjacent space: that is your action. Their space is off-limits until they are defeated.</p></div><div><h3>Sites</h3><p>Keep, Mage Tower: entering starts the assault, −1 Reputation. Monster Den, Dungeon, Ruins: you can always ignore them.</p></div></div>`,
 pl:'Watch out',
 piege:'Moving from one space next to the Orc Marauders to another space next to them provokes them: they attack, and your Movement stops. Exploring from a space next to them, however, does not provoke them.'},
{t:'Combat in four phases',
 dire:'“A combat is always four phases, in this order. First, you can strike from afar: an enemy defeated there doesn’t strike back. Then it attacks: either you block, or you take the Damage. And finally, you hit with everything you have left. Fire, Ice and enemy abilities: I’ll explain those at the first enemy that has any.”',
 html:`<ol class="steps etiq"><li data-l="Phase 1"><b>Ranged and Siege</b>: only these Attacks count.</li><li data-l="Phase 2"><b>Block</b>: match or exceed its Attack.</li><li data-l="Phase 3"><b>Damage</b>: an enemy neither defeated nor blocked hits you.</li><li data-l="Phase 4"><b>Attack</b>: all your Attacks count. Reach its Armor in a single attack.</li></ol>
 <p class="big1">What to remember: it is all or nothing, and nothing carries over from one phase to the next.</p>
 <p>Rampaging enemy defeated: its Fame is scored immediately, and you stay where you are.</p>`,
 pl:'A small pitfall to flag',
 piege:'Block 3 against Attack 4 is not 1 Damage: the Block reduces nothing, you take 4. And 3 points in phase 1 plus 3 in phase 4 don’t make 6 against Armor 5: nothing carries over.'},
{t:'Wounds, Rest and Healing',
 dire:'“And if you didn’t block? The Damage turns into Wound cards, which go into your hand. A Wound can’t be played, can’t be played sideways and isn’t discarded at the end of the turn: it’s a wasted slot in your hand. Remember when I mentioned Rest? Here it is: instead of moving and acting, you discard one non-Wound card and as many Wounds as you like. But careful, they will come back. To get rid of them for good, you need Healing.”',
 html:`<p class="big1">One Wound per Armor step, rounded up.</p>
 <div class="trio"><div><h3>A Unit takes the Damage</h3><p>It absorbs as much Damage as its Armor, and becomes Wounded.</p></div><div><h3>Rest</h3><p>One non-Wound card and as many Wounds as you like, to your discard pile.</p></div><div><h3>Healing</h3><p>It removes a Wound for good. Never during a combat.</p></div></div>`,
 pl:'Watch out',
 piege:'Armor is not subtracted: 5 Damage against Armor 2 is not 3 Damage, it is 3 Wounds.'},
{t:'The Round: your Deck isn’t reshuffled',
 dire:'“Something I haven’t told you yet: when your Deck is empty, you don’t reshuffle your discard pile. The cards you played won’t come back until the next Round. When your Deck is empty at the start of your turn, you may announce the end of the Round: each of the other players then plays one last turn. After that, everyone reshuffles all their cards, Wounds included… and Day turns to Night.”',
 html:`<div class="trio"><div><h3>Empty Deck</h3><p>At the start of your turn: you may announce the end of the Round. Empty hand too: you must.</p></div><div><h3>New Round</h3><p>All your cards are reshuffled, Wounds included. Day turns to Night.</p></div><div><h3>Tactic cards</h3><p>Each Round, the player with the least Fame chooses first; the lowest number goes first.</p></div></div>`,
 pl:'A small pitfall to flag',
 piege:'You don’t play your turn before announcing the end of the Round: the announcement replaces it entirely.'},
{t:'The end of the game',
 dire:'“I told you the game might end sooner than planned. Well, here’s why: somewhere among the tiles left to explore hides a City. In this scenario, you don’t enter it… but as soon as its tile is revealed, each player plays one last turn, and it’s over. Otherwise, the game ends after the 3 Rounds.”',
 html:`<div class="trio"><div><h3>The City tile</h3><p>Revealed: each player plays one last turn. No entering the City.</p></div><div><h3>3 Rounds</h3><p>Day and Night alternate.</p></div><div><h3>Scoring</h3><p>Your Fame, plus the Achievements on the Scoring card.</p></div></div>`}],
plus:[
['Tactic cards, one by one','When choosing them, at the start of each Round.'],
['Levelling up','At the first Level gained, at 3 Fame.'],
['What Night changes','When Day turns to Night, in the second Round.'],
['Enemy abilities, Fire, Ice and Resistances','At the first enemy that has any: read its token together.'],
['Assaulting a Keep or a Mage Tower','Before the first assault.'],
['Fighting several enemies','When a combat brings several together.'],
['Knocked out','When someone risks as many Wounds as their Hand Limit.'],
['Forced Withdrawal','When someone is about to end their turn on an unsafe space.'],
['Crystal Mine, Magical Glade, Monster Den, Dungeon, Ruins','When they are discovered.'],
['Spells and Artifacts','At the first reward or the first purchase.'],
['Taking back a choice','At the first “wait, let me redo that”.'],
['Solo: 4 Rounds and the Dummy player','Only if you play solo.']],
aide:`<div><h3>Your turn</h3><ul><li>Move (optional), then a single action, then the end of the turn.</li><li>Or Rest.</li><li>At least one card played or discarded.</li></ul></div>
<div><h3>Cards</h3><ul><li>Basic effect free, stronger for one mana of its colour.</li><li>Sideways = 1 Move, Influence, Attack or Block.</li></ul></div>
<div><h3>Mana</h3><ul><li>1 Source die per turn.</li><li>Tokens lost at the end of the turn; Crystals kept (3 per colour).</li><li>Gold = any basic colour, by Day.</li></ul></div>
<div><h3>Terrain (Day)</h3><ul><li>Plains 2 · Hills 3 · Forest 3</li><li>Wasteland 4 · Desert 5 · Swamp 5</li><li>Revealing a tile: 2 (+1 Fame).</li></ul></div>
<div><h3>Combat</h3><ul><li>Ranged and Siege → Block → Damage → Attack.</li><li>All or nothing: the Armor in a single attack.</li></ul></div>
<div><h3>Wounds</h3><ul><li>1 per Armor step, rounded up.</li><li>Rest: to the discard pile, they come back. Healing: removed.</li></ul></div>
<div><h3>End of the Round</h3><ul><li>Deck empty at the start of your turn: you may announce it.</li><li>The others play one last turn.</li></ul></div>
<div><h3>End of the game</h3><ul><li>3 Rounds, or City tile revealed: one last turn for each player.</li><li>Fame + Achievements.</li></ul></div>`
};
