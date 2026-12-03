const EXPL={
ui:{ecran:'Screen {n} of {t}',precedent:'Previous',suivant:'Next',voirPlus:'For later',voirAide:'Show the cheat sheet',debut:'Back to the start',
  aide:'Cheat sheet',aideTitre:'What you can do in a turn, at a glance',plus:'For later',plusTitre:'Keep it for later',
  plusIntro:'No need to mention these before the first turn. Explain each point when the game reaches it.',
  pleinEcran:'Full screen',fleches:'Use the arrow keys to move on.',dire:'Say it',piege:'Pitfall to flag'},
ecrans:[
{t:'Spirit Island in a nutshell',
 dire:'“You each play a Spirit of the island. Invaders are trying to colonise it: as they settle, they damage the land and attack the people of the island, the Dahan. It’s a cooperative game: we all win together, and we all lose together. To win, you’ll have to drive the Invaders off the island. Don’t worry: at first it looks impossible, but during the game winning gets easier and easier… I’ll tell you how at the very end. And there are three ways to lose: I’ll give them to you along the way.”',
 html:`<div class="trio"><div><h3>Cooperative</h3><p>Everyone wins or loses together.</p></div><div><h3>Win</h3><p>Drive the Invaders out. At first, none may remain… but Fear will change that.</p></div><div><h3>Lose</h3><p>Three ways, introduced as we go.</p></div></div>`},
{t:'The island',
 dire:'“Each island board has eight lands, two of each terrain: Jungle, Mountain, Sands and Wetland. Keep the terrains in mind: they decide where the Invaders act. A land that touches the Ocean is coastal: this is where the Invaders land. The island already holds Invaders, Dahan, and sometimes Blight: Blight is damaged land, and I’ll come back to it a little later.”',
 html:`<div class="quad"><div><h3>Jungle</h3></div><div><h3>Mountain</h3></div><div><h3>Sands</h3></div><div><h3>Wetland</h3></div></div>
 <div class="duo"><div><h3>Adjacent</h3><p>Two lands that touch, even at a corner.</p></div><div><h3>Coastal</h3><p>A land that touches the Ocean. The Ocean is not a land.</p></div></div>`},
{t:'Your Spirit',
 dire:'“In front of you is your Spirit panel. At the top, your three Growth options: we’ll get to them in a moment. Below, two tracks covered with Presence tokens: the Energy you gain each turn, and how many cards you can play. Every time you add a Presence to the island, you uncover a higher number. In other words, the more present you are on the island, the more powerful you become. And you start the game with four unique Power cards, specific to your Spirit.”',
 html:`<p class="big1">The key point: every Presence placed on the island makes you stronger, either with more Energy to spend on Powers, or by letting you play more cards each turn.</p>
 <div class="trio"><div><h3>Growth</h3><p>Three options, at the top of the panel.</p></div><div><h3>Two tracks</h3><p>Energy gained per turn, cards played per turn.</p></div><div><h3>Presence</h3><p>The lands you occupy.</p></div></div>`},
{t:'The turn',
 dire:'“In each phase, everyone plays at the same time, and you can talk freely: feel free to agree on a plan. First, the Spirit phase: you grow, gain Energy and choose your cards. Then your Fast Powers act. Then the Invaders. Then your Slow Powers. And finally, Time Passes: we tidy up and start again.”',
 html:`<div class="flow ligne"><div>Spirits<small>Growth, Energy, cards</small></div><span aria-hidden="true">→</span><div>Fast Powers</div><span aria-hidden="true">→</span><div>Invaders</div><span aria-hidden="true">→</span><div>Slow Powers</div><span aria-hidden="true">→</span><div>Time Passes</div></div>
 <p class="big1">Everyone plays at the same time.</p>`},
{t:'The Spirit phase',
 dire:'“You start with Growth. Your panel says how many options to choose, just one for the River, and each option is done in full: place a Presence on the island, take your discarded cards back into your hand, gain a new Power card… Then you gain the highest uncovered number on your Energy track. Note that any Energy you don’t spend stays yours from one turn to the next. Finally, you play your cards, at most as many as the uncovered number on your Card Plays track, and you pay for them right away, even the ones that only act at the end of the turn.”',
 html:`<ol class="steps etiq"><li data-l="1">Growth: as many options as your panel says, each carried out in full.</li><li data-l="2">Gain Energy: the highest uncovered number.</li><li data-l="3">Play cards: as many as your Card Plays track, and pay for them.</li></ol>`,
 pl:'Quick reminder',
 piege:'Every card is paid for now, before any effect: Energy that a Power brings in this turn will pay for next turn’s cards.'},
{t:'Your Power cards',
 dire:'“On each card you read its Energy cost, its speed, its range and its target. A Fast card acts before the Invaders; a Slow card, after. However, you don’t choose the target when you play the card, but when it acts. So a Slow card can wait and see what the Invaders did. And each card has little coloured icons that stand for elements. They are never spent, they are counted: with enough elements, your Spirit’s Innate Power triggers, for free.”',
 html:`<div class="duo"><div><h3>Fast</h3><p>Acts before the Invaders.</p></div><div><h3>Slow</h3><p>Acts after the Invaders.</p></div></div>
 <div class="duo"><div><h3>The target</h3><p>Chosen when the card acts, within range of one of your Presence.</p></div><div><h3>Elements</h3><p>They count towards your Innate Power.</p></div></div>`,
 pl:'Watch out',
 piege:'A Fast Power you don’t use during the Fast phase is lost for this turn: it doesn’t wait for the Slow Powers.'},
{t:'The Invaders',
 dire:'“The Invaders can do three things: explore, which spreads them across the island; build Towns and Cities; and ravage whatever is around them. On their board are three spaces, each with a card showing a terrain: they only act in lands of that terrain. In each Invader phase, we Ravage, then Build, then turn over a new card to Explore. And then the cards slide to the left. In other words: what is explored today gets built tomorrow, and ravaged the day after. You can see the danger coming, so make the most of it! And here is the first way to lose: if you must turn over a card to Explore and the deck is empty, you lose.”',
 html:`<div class="flow ligne"><div>Ravage</div><span aria-hidden="true">←</span><div>Build</div><span aria-hidden="true">←</span><div>Explore<small>new card</small></div></div>
 <p class="big1">What is explored today is built tomorrow, then ravaged the day after.</p>`,
 pl:'First way to lose',
 piege:'You must turn over an Invader card to Explore, and the deck is empty: you lose.'},
{t:'Ravage and the Dahan',
 dire:'“Ravage is when it hurts. In each ravaged land, you add up the Invaders’ Damage: 1 per Explorer, 2 per Town, 3 per City. That total Damage hurts the land: from 2 Damage taken, it gets a Blight, to show that the land has been damaged. Then that same total hits the Dahan: every 2 Damage destroys one. And if a Dahan takes just 1 Damage, it is hurt, and its piece is turned upside down. But the Dahan don’t take it lying down, and they fight back: each Dahan still standing deals 2 Damage to the Invaders in its land.”',
 html:`<div class="trio"><div><h3>Damage</h3><p>Explorer 1 Damage, Town 2 Damage, City 3 Damage.<br>It all adds up.</p></div><div><h3>The land</h3><p>2 Damage or more: 1 Blight.</p></div><div><h3>The Dahan</h3><p>1 Damage hurts a Dahan, 2 Damage destroys one. Surviving Dahan fight back, dealing 2 Damage each to the Invaders.</p></div></div>`,
 pl:'A pitfall to flag',
 piege:'The Damage total is not split: all of it applies to the land, then all of it to the Dahan.'},
{t:'Blight',
 dire:'“I told you we’d come back to Blight. When Blight arrives in a land, every Spirit with Presence there loses one, and it’s gone for good. Worse still: if the land already had Blight, the new one cascades, and one more Blight goes into a neighbouring land. Each Blight placed on the island is taken from the Invader board, and if that space runs out, you lose the game. Another way to lose the game: a Spirit with no Presence left on the island.”',
 html:`<div class="trio"><div><h3>A Presence lost</h3><p>Every Spirit present in the land loses one.</p></div><div><h3>Cascade</h3><p>Blight already in the land? One more in an adjacent land.</p></div><div><h3>Two ways to lose</h3><p>No Blight left on the Invader board, or a Spirit with no Presence on the island.</p></div></div>`,
 pl:'Quick reminder',
 piege:'Before a Ravage, spot the lands that already have Blight: that’s where the next one will cascade.'},
{t:'Acting on the island',
 dire:'“So how do we fight back? Well, with your Powers. Some deal Damage to Invaders: an Explorer has 1 health point, a Town 2, a City 3. Other Powers give what’s called Defend: it reduces the Damage of the next Ravage. Other Powers still can move Invaders into neighbouring lands, or Gather Dahan where they’ll be useful. A Power acts on a single land, and its target must be within range of one of your Presence tokens. Good news: every Town or City destroyed scares the Invaders. And that’s what I’ll explain on the next screen, which is also the last one.”',
 html:`<div class="trio"><div><h3>Damage</h3><p>Explorer 1 health point, Town 2 health points, City 3 health points.</p></div><div><h3>Defend</h3><p>Protects the land and the Dahan for the whole current turn.</p></div><div><h3>Push, Gather</h3><p>To or from an adjacent land.</p></div></div>
 <p class="big1">One Power, one land: its target, within range of one of your Presence.</p>`},
{t:'Fear and victory',
 dire:'“Remember, I said winning would get easier? Well, that’s thanks to Fear. Each Town destroyed brings 1 Fear, each City 2, and some Powers generate Fear too. Once you’ve built up enough Fear, you earn a Fear card, often quite strong, which will weaken the Invaders in several different ways the next turn. And the more Fear cards you earn, the higher the Terror Level rises. At Level 1, you must drive out every Invader: Explorers, Towns and Cities. At Level 2, it’s enough that no Towns or Cities remain. And at Level 3, it’s enough that no Cities remain. And more good news: if you earn the very last Fear card, it’s simply an immediate victory, whatever the state of the island.”',
 html:`<ol class="steps etiq"><li data-l="Terror 1">No Invaders left on the island (Explorer, Town and City).</li><li data-l="Terror 2">No Towns or Cities left.</li><li data-l="Terror 3">No Cities left.</li></ol>`}
],
plus:[
['Where the Invaders explore','At the first Explore.'],
['Town or City: what gets built','At the first Build.'],
['A damaged Dahan, which recovers','At the first Ravage that deals only 1 Damage to the Dahan.'],
['Range, the Target box and Sacred Sites','At the first Power that comes from a Sacred Site or limits its target.'],
['River’s Domain, the River’s special rule','If someone plays this Spirit, before their first card.'],
['Innate Power thresholds','When someone gets close to their first threshold.'],
['Skipping a Power and keeping its elements','At the first Power that would do nothing.'],
['Destroy, Remove, Replace','At the first Power that mentions them.'],
['The Fear Pool and Fear cards','At the first Fear generated.'],
['Terror Level dividers','At the first Fear card that uncovers one.'],
['Gaining a Power card, Minor or Major','At the first Growth that gains one.'],
['Forgetting a card after a Major Power','At the first Major Power gained.'],
['Reclaiming your cards','When someone is almost out of cards in hand.'],
['One land, one turn, once; do as much as you can','At the first doubt about a Power.'],
['The Blight card and the Blighted Island','Once you are comfortable, not for the first game.']],
aide:`<div><h3>The turn</h3><ul><li>Spirit phase: Growth, Energy, play and pay for your cards.</li><li>Fast Powers, Invaders, Slow Powers.</li><li>Time Passes.</li></ul></div>
<div><h3>Your cards</h3><ul><li>Paid when played; target chosen when they act.</li><li>Unused Fast Power: lost for the turn.</li><li>Unspent Energy: kept.</li></ul></div>
<div><h3>Invaders</h3><ul><li>Ravage, then Build, then Explore.</li><li>Then the cards slide to the left.</li></ul></div>
<div><h3>Ravage</h3><ul><li>Damage: Explorer 1, Town 2, City 3.</li><li>Land: 2 or more, 1 Blight. Dahan: 2 destroys one.</li><li>Each surviving Dahan: 2 Damage.</li></ul></div>
<div><h3>Blight</h3><ul><li>One Presence of each Spirit in the land is destroyed.</li><li>Already Blighted: cascade into an adjacent land.</li></ul></div>
<div><h3>Fear</h3><ul><li>Town destroyed 1, City 2.</li><li>Earned Fear cards: resolved at the start of the next Invader phase.</li></ul></div>
<div><h3>Victory</h3><ul><li>Terror 1: no Invaders. 2: no Towns or Cities. 3: no Cities.</li><li>Last Fear card earned.</li></ul></div>
<div><h3>Losing</h3><ul><li>No Blight left on the Invader board.</li><li>A Spirit with no Presence on the island.</li><li>Empty Invader deck when it’s time to Explore.</li></ul></div>`
};
