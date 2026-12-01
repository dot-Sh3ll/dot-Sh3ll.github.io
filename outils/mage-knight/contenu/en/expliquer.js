const EXPL={
ui:{ecran:'Screen {n} of {t}',precedent:'Previous',suivant:'Next',voirPlus:'For later',voirAide:'Show the cheat sheet',debut:'Back to the start',
  aide:'Cheat sheet',aideTitre:'What you can do in a turn, at a glance',plus:'For later',plusTitre:'Keep it for later',
  plusIntro:'No need to mention these before the first turn. Explain each point when the game reaches it.',
  pleinEcran:'Full screen',fleches:'Use the arrow keys to move on.',dire:'Say it',piege:'Pitfall to flag'},
ecrans:[
{t:'Mage Knight in a nutshell',
 dire:'“You play a Mage Knight: you explore an unknown world, defeat enemies and grow more and more powerful. What will raise your Level is Fame. And you should know that the player with the most Fame wins. And the game may end sooner than planned… I’ll tell you why at the very end.”',
 html:`<h3>How do you win?</h3><div class="trio"><div><h3>Explore</h3><p>Each tile revealed: +1 Fame.</p></div><div><h3>Fight</h3><p>Each enemy defeated earns you Fame.</p></div><div><h3>The most Fame</h3><p>wins at the end of the game.</p></div></div>`},
{t:'Your cards do everything',
 dire:'“In Mage Knight, everything goes through your cards: moving, recruiting, attacking, defending yourself. You start with a Deck of 16 cards and a hand of 5. Each card has two effects: the top one, free, and the bottom one, stronger, but it costs mana. And a card you have no use for is never wasted: it can be played sideways, that is, turned horizontally on the table, to earn you 1 point of Move, Influence, Attack or Block, your choice.”',
 html:`<p class="big1">Effects of the same kind add up: play as many cards as you like.</p>
 <div class="trio"><div><h3>Basic effect</h3><p>At the top of the card. Free.</p></div><div><h3>Stronger effect</h3><p>At the bottom. One mana of the card's colour.</p></div><div><h3>Sideways</h3><p>1 Move, 1 Influence, 1 Attack or 1 Block.</p></div></div>`,
 pl:'Watch out',
 piege:'A card is only used once per turn, for a single one of its effects: basic, stronger, or sideways.'},
{t:'Mana',
 dire:'“Mana pays for your stronger effects, and it must be the colour the card asks for. There are three ways to get mana: use a Mana die from the Source; or use Crystals, which you will gain and can keep for later; or else mana tokens, to be used during your turn. As for the Source dice, you can only take one per turn.”',
 html:`<div class="trio"><div><h3>Source die</h3><p>Only one per turn, rerolled at the end of your turn.</p></div><div><h3>Crystal</h3><p>You keep it. Three per colour at most.</p></div><div><h3>Token</h3><p>Lost at the end of the turn if unused.</p></div></div>
 <p>Gold mana replaces any basic colour, by Day only.</p>`,
 pl:'A small pitfall to flag',
 piege:'Two stronger effects in the same turn? You don’t take two dice from the Source: the other mana must come from a Crystal, a token or an effect.'},
{t:'Your turn',
 dire:'“On your turn, you can do two things: move, if you want to, then take a single action. The possible actions: fight an enemy, interact with a site, or enter an adventure site. However, once your action is done, you can’t move another step. When your turn is over, all the cards you played go to your discard pile, then you draw up to your Hand Limit, which is 5 cards to begin with. If you are wounded, instead of moving and taking an action, you can also Rest: I’ll tell you about that when we get to Wounds.”',
 html:`<div class="flow ligne"><div>Move<small>optional</small></div><span aria-hidden="true">→</span><div>A single action<small>fight, interact, adventure site</small></div><span aria-hidden="true">→</span><div>End of turn<small>discard the cards you played, draw up to your Hand Limit</small></div></div>
 <div class="duo"><div><h3>At least one card</h3><p>Every turn, you play or discard at least one card.</p></div><div><h3>Or instead: Rest</h3><p>No movement and no action.</p></div></div>`,
 pl:'A small pitfall to flag',
 piege:'7 cards in hand with a Hand Limit of 5? You discard nothing: you simply don’t draw.'},
{t:'Moving and exploring',
 dire:'“Depending on the terrain you move across, it will cost you more or fewer Move points. Crossing Plains is fairly easy; crossing a Desert is harder. Some terrains are easier or harder to cross depending on whether it is Day or Night. Yes, Mage Knight has a Day-Night cycle. But don’t worry, it doesn’t change much: I’ll tell you about it during the game. If your Hero is at the edge of a tile, they are considered to be at the edge of the world map: for 2 points, they can reveal a new tile, which will be placed next to theirs.”',
 html:`<ul class="tags"><li>Plains <b>2</b></li><li>Hills <b>3</b></li><li>Forest <b>3</b></li><li>Wasteland <b>4</b></li><li>Desert <b>5</b></li><li>Swamp <b>5</b></li><li>Lake, mountain: impassable</li></ul>
 <p class="big1">Revealing a tile: 2 points, from a space adjacent to its position. +1 Fame.</p>`,
 pl:'A quick reminder',
 piege:'Got 2 Move points left after your action? Too late: all Movement happens before the action, and unspent points are lost at the end of the turn.'},
{t:'Interacting and recruiting',
 dire:'“In a Village or a Monastery, your action is to interact. You will play cards to gain Influence, in order to recruit Units who will fight for you, among other things, or to buy Healing. Note that depending on your Reputation, you get a small Influence bonus when you interact… or a penalty, if it is bad. At Level 1, you can only recruit a single Unit.”',
 html:`<div class="duo"><div><h3>Recruiting</h3><p>The site's icon on the Unit card, its cost in Influence, a free Command token.</p></div><div><h3>Healing</h3><p>3 Influence per Healing point at the Village, 2 at the Monastery.</p></div></div>`},
{t:'Enemies on the map',
 dire:'“As you might expect, the world of Mage Knight is teeming with enemies. You might, for example, run into Orc Marauders, rampaging enemies: if you get too close, they will attack you, but you can also choose to attack them. Ridding a region of its rampaging enemies raises your Reputation: Villages are always glad to feel a little safer. Some sites you can pass through without interacting with them, such as Monster Dens, Dungeons or Ruins. On the other hand, you can’t enter a Keep or a Mage Tower without it defending itself. And while defeating rampaging enemies earns you Reputation, you can imagine that attacking a Keep or a Mage Tower costs you some.”',
 html:`<div class="trio"><div><h3>Rampaging enemies</h3><p>Attack them from an adjacent space: that is your action. Defeated: Reputation gained.</p></div><div><h3>Monster Den, Dungeon, Ruins</h3><p>You can pass through without fighting.</p></div><div><h3>Keep, Mage Tower</h3><p>Entering starts the assault: −1 Reputation.</p></div></div>`,
 pl:'Watch out',
 piege:'Moving from one space next to the Orc Marauders to another space next to them provokes them: they attack, and your Movement stops. Exploring from a space next to them, however, does not provoke them.'},
{t:'Combat in four phases',
 dire:'“A combat always takes place in four phases, in this order. First, you can attack from range. If the enemy isn’t defeated in that phase, it strikes back: you must then either block or take the Damage. And finally, it’s your turn to attack with everything you have left: all your Attacks count, including Ranged and Siege. There are a few subtleties, like Fire and Ice attacks, and a few abilities enemies may have, but I’ll explain those when we meet one.”',
 html:`<ol class="steps etiq"><li data-l="Phase 1"><b>Ranged and Siege</b>: only these Attacks count.</li><li data-l="Phase 2"><b>Block</b>: match or exceed the enemy's Attack.</li><li data-l="Phase 3"><b>Damage</b>: an enemy neither defeated nor blocked hits you.</li><li data-l="Phase 4"><b>Attack</b>: all your Attacks count. Reach its Armor in a single attack.</li></ol>
 <p>For each enemy defeated, the Fame gained is scored immediately.</p>`,
 pl:'A small pitfall to flag',
 piege:'If you don’t fully block an attack, you take all of its Damage. It’s all or nothing.'},
{t:'Wounds, Rest and Healing',
 dire:'“You didn’t manage to block an attack? Then, depending on your Armor, the Damage you take will give you more or fewer Wound cards, which go into your hand. A Wound can’t be played, can’t be played sideways and isn’t discarded at the end of the turn: it’s a wasted slot in your hand. Remember when I mentioned Rest, which replaces your turn? Well, instead of moving and acting, you can discard one non-Wound card to discard as many Wounds as you like. But careful: they are only discarded, not destroyed. They will come back. To get rid of them once and for all, you will need to heal. Healing a Unit and healing your Hero work a little differently, but I’ll explain that when the time comes, during the game.”',
 html:`<div class="trio"><div><h3>A Unit takes the Damage</h3><p>It absorbs as much Damage as its Armor, and becomes Wounded.</p></div><div><h3>Rest</h3><p>One non-Wound card and as many Wounds as you like, to your discard pile.</p></div><div><h3>Healing</h3><p>It removes a Wound for good. Never during a combat.</p></div></div>`,
 pl:'Watch out',
 piege:'Damage and Wounds are two different things. The little calculation of how many Wounds you take from Damage, I’ll explain when the time comes.'},
{t:'The end of a Round',
 dire:'“When your Deck is empty, you don’t reshuffle your discard pile to make a new draw pile. In Mage Knight, when your Deck is empty at the start of your turn, you may announce the end of the Round: each of the other players then takes one last turn. After that, and only then, everyone reshuffles all their cards, Wounds included… and Day turns to Night.”',
 html:`<div class="trio"><div><h3>Empty Deck</h3><p>At the start of your turn, you may decide to skip it to end the Round. If your hand is empty too, you must announce the end of the Round.</p></div><div><h3>New Round</h3><p>All your cards are reshuffled, Wounds included. Day turns to Night.</p></div><div><h3>Tactic cards</h3><p>Each Round, the player with the least Fame chooses first; the lowest number goes first.</p></div></div>`,
 pl:'A small pitfall to flag',
 piege:'You don’t play your turn before announcing the end of the Round: the announcement replaces it entirely.'},
{t:'The end of the game',
 dire:'“I told you the game might end sooner than planned. Well, here’s why: the scenario sets the number of Rounds, but also what ends the game. In First Reconnaissance, for example, it’s when the City tile is revealed: each player then takes one last turn, and it’s over. In a conquest scenario, it’s when the City has been conquered. And what if the scenario’s goal isn’t reached within the set number of Rounds? The game still ends at the end of the last Round. In competitive play, you count the points, and the player with the most Fame wins. In co-op, the team wins or loses together: goal missed, everyone loses.”',
 html:`<div class="trio"><div><h3>The scenario decides</h3><p>The number of Rounds and what ends the game.</p></div><div><h3>First Reconnaissance</h3><p>City tile revealed: each player takes one last turn.</p></div><div><h3>Conquest scenario</h3><p>When the City has been conquered.</p></div></div>
 <p>Your score equals your Fame, plus the various Achievements you have accomplished.</p>`}],
plus:[
['Activating a Unit (Spent until the end of the Round, it can still absorb Damage)','At the first Unit recruited.'],
['Healing a Unit','At the first Healing of a Wounded Unit.'],
['How many Wounds (one per Armor step, rounded up)','At the first Damage taken.'],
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
<div><h3>End of the game</h3><ul><li>Set by the scenario (Reconnaissance: City tile revealed, then one last turn), otherwise the end of the last Round.</li><li>Fame + Achievements.</li></ul></div>`
};
