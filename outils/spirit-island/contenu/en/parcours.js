/* Spirit Island, English content. Rules source: the core rulebook (version 23.08). Card and panel texts: River Surges in Sunlight.
   Each question lists its right answer first; the engine rotates or shuffles the order. p = [[mistake, never shown], good habit shown]. */
const PARC={
blocs:["The frame","Your first turn","The Invaders","Blight and Presence","Acting on the island","Fear and Terror","Growing"],
venir:[],
pos:["Before the game","Spirit phase · Growth","Spirit phase · Energy and cards","Spirit phase · Play cards","Fast and Slow Power phases","A whole turn","Invader phase","Invader phase · Explore","Invader phase · Build","Invader phase · Ravage","Whenever a Blight is added","Power phases · Resolving a Power","Whenever you generate Fear","Invader phase · Fear","Spirit phase","Time Passes"],
ui:{
 hpT:"Have you played this game before?",hpP:"Two shortcuts, without redoing the whole course.",rapT:"Before you go on: do you remember?",rapP:"One question on a step you have already read. Recalling a rule from memory fixes it better than rereading it, and at the table nobody will show you the text.",rapRev:"Go back to “{t}”",
pos:"Where in the turn",regles:"The rules",quiz:"Quiz",br:"Good habit",brs:"Good habits",ref:"For reference",nonRegle:"Not quite. The rule:",fait:"Step finished ✓",termine:"finished",
 etapeSur:"Chapter {c} of {nc} · {p} · step {n} of {t}",chSur:"{n} chapter{s} finished out of {t}",bientot:"soon",
 chantier:"",versAide:"Open the reference sheet",
 sommaireOn:"Show the contents",sommaireOff:"Hide the contents",
 pas:"Decision {n} of {t}",suite:"Next decision",voir:"See the result",re:"Start again",non:"No.",revoir:"Review “{t}”",
 assez:"Result: {n} out of {t} without a mistake. That is enough: step finished. Each ✗ line opens the step to review.",
 court:"Result: {n} out of {t} without a mistake. It takes {m} to finish this step: review the ✗ lines, then start again.",
 defiT:"Know this already?",defiP:"Try “{t}”. Pass it first time and the whole chapter counts as finished.",defiB:"Try it",
 connuT:"Chapter counted as known. Its good habits, all the same:",
 pause:"End of the chapter “{b}”: a good place to stop. A night's rest helps you remember what you learned today.",
 theme:{auto:"Theme: automatic",dark:"Theme: dark",light:"Theme: light"}},
tb:{ocean:"OCEAN",terr:{j:"Jungle",m:"Mountain",s:"Sands",w:"Wetland"},terrN:{j:"Jungle",m:"Mountain",s:"Sands",w:"Wetland"},
 pc:{p:"P",x:"E",t:"T",c:"C",d:"D",dd:"D",b:"B"},
 ileAlt:"Board A: eight numbered lands and their pieces",
 ileLeg:"P: your Presence · E: Explorer · T: Town · C: City · D: Dahan (red outline: Damaged) · B: Blight. Simplified drawing of board A: same lands, same neighbours.",
 crT:"The River's Growth: one option per turn",option:"Option",
 plT:"This is what your Spirit panel looks like",plIn:"Innate Power",plSp:"Special rule",spN:"River's Domain",spX:"Your Presence in Wetlands counts as a Sacred Site. What a Sacred Site is, you will see in the chapter “Acting on the island”.",
 elLeg:"Elements: 🔴 Animal (the claw) · 🟠 Fire · 🟡 Sun · 🟢 Plant (nature) · 🔵 Water · 🟣 Air (the feather) · ⚫ Earth (the mountain) · ⚪ Moon",
 cr:["Reclaim Cards · Gain a Power Card · Gain 1 Energy","Add a Presence (range 1) · Add a Presence (range 1)","Gain a Power Card · Add a Presence (range 2)"],
 pistesT:"Presence tracks",pEn:"Energy per turn",pCp:"Card Plays",recl:"Reclaim One",
 pistesLeg:"Solid circle: uncovered. Dashed circle: still covered by a Presence. Filled: the number that counts.",
 cout:"Cost",innee:"Innate",rapide:"Fast",lent:"Slow",portee:"Range",elem:"Elements",effet:"Effect",energie:"Energy",
 jouee:"Played",resolue:"Resolving",seuil:"Threshold met",defaussee:"Discarded",vide:"no card",
 inv:{rav:"Ravage",con:"Build",exp:"Explore"},invLeg:"← Invader board: at the end of each Invader phase, the cards slide one space to the left.",el1:"🟡🟡 🔵🔵 🔴",
 peurT:{niv:"Terror Level",res:"Fear Pool",gen:"Generated Fear",gag:"Earned Fear Cards",leg:"The Fear Pool holds 4 markers per player: the Invader board says so."},
 carteP:"Fear card",niveau:"Level",
 peurs:{dem:{n:"Demoralized",l:["Defend 1 in all lands.","Defend 2 in all lands.","Defend 3 in all lands."]},
  gua:{n:"Dahan on Their Guard",l:["Lands with Dahan have Defend 1 per Dahan.","Lands with Dahan have Defend 1 + Defend 1 per Dahan.","Lands with Dahan have Defend 2 per Dahan."]}},
 cartes:{
  boon:{n:"Boon of Vigor",c:0,v:"rapide",r:"any Spirit",e:"🟡 🔵 🟢",x:"If you target yourself, gain 1 Energy. If you target another Spirit, they gain 1 Energy per Power Card they played this turn."},
  flash:{n:"Flash Floods",c:2,v:"rapide",r:"1 · any land",e:"🟡 🔵",x:"1 Damage. If target land is Coastal, +1 Damage."},
  bounty:{n:"River's Bounty",c:0,v:"lent",r:"0 · any land",e:"🟡 🔵 🔴",x:"Gather up to 2 Dahan. If there are now at least 2 Dahan, add 1 Dahan and gain 1 Energy."},
  wash:{n:"Wash Away",c:1,v:"lent",r:"1 · any land",e:"🔵 ⚫",x:"Push up to 3 Explorers / Towns."},
  resil:{n:"Nature's Resilience",c:1,v:"rapide",r:"1 from a Sacred Site · any land",e:"⚫ 🟢 🔴",x:"Defend 6.<br><b>If you have 🔵🔵:</b> you may instead Remove 1 Blight."},
  melt:{n:"Uncanny Melting",c:1,v:"lent",r:"1 from a Sacred Site · any land",e:"🟡 ⚪ 🔵",x:"If Invaders are present, 1 Fear. If target land is Sands or Wetland, Remove 1 Blight."},
  pull:{n:"Pull Beneath the Hungry Earth",c:1,v:"lent",r:"1 · any land",e:"⚪ 🔵 ⚫",x:"If your Presence is present, 1 Fear and 1 Damage. If target land is Sands or Wetland, 1 Damage."},
  ward:{n:"Encompassing Ward",c:1,v:"rapide",r:"none · any Spirit",e:"🟡 🔵 ⚫",x:"Target Spirit provides Defend 2 in each of its lands."},
  inne:{n:"Massive Flooding",v:"innee",r:"1 from a Sacred Site · any land",e:"Thresholds, not gained",x:"<b>🟡 🔵🔵:</b> Push 1 Explorer / Town. <b>🟡🟡 🔵🔵🔵:</b> instead, 2 Damage, Push up to 3 Explorers / Towns. <b>🟡🟡🟡 🔵🔵🔵🔵 ⚫:</b> instead, 2 Damage to each Invader.<br><i>River's Domain: your Presence in Wetlands counts as a Sacred Site.</i>"}}},
hp:[{id:"reprise",t:"Yes, and I need a refresher",l:"Fourteen situations drawn from the whole tutorial, with their drawings. A mistake? The summary line sends you back to the step to reread.",lab:"rp"},
 {id:"avant-de-jouer",t:"Mini-quiz before you play again",l:"Six questions to check that the most often forgotten rules are still there. Nothing is saved.",lab:"av"}],
rp:{t:"Refresher course",h:"Nothing is saved: do it again whenever you like.",bravo:"It all came back, without a mistake. Enjoy your game!",revoir:"Refresher finished. Each line marked ✗ opens the step to reread before you play."},
av:{t:"Six questions before the game",h:"The rules most often forgotten. Nothing is saved.",bravo:"Six out of six: you are ready. Enjoy your game!",revoir:"Quiz finished. Each line marked ✗ opens the step to reread before you play."},
mep:{"t": "Setting up the game", "horsT": "Extras · Setup", "aideT": "Setup", "l": "Here is everything to put on the table before the first turn, in order. The numbers on the two diagrams match the lists that follow them.", "tT": "The table", "jT": "In front of each player", "tL": ["<b>The Invader Board</b> goes on one side of the table.", "<b>The Fear Pool</b> gets 4 Fear markers per player.", "<b>The Fear deck</b>: shuffle the Fear cards and keep 9. Slide the Terror Level 3 divider above the bottom 3 cards, then the Terror Level 2 divider three cards higher. You get three groups of 3 cards.", "<b>The Invader deck</b> goes on the Explore space. From top to bottom, it holds 3 Stage I cards, 4 Stage II cards and 5 Stage III cards. Shuffle each Stage separately, and put the extra cards away without looking at them.", "<b>Blight</b>: for your first games, the Blight space gets 5 Blight per player, plus 1 more. With a Blight card, it is the number shown on the card, plus 1 more.", "<b>The island</b>: place one island board per player in the middle of the table. On each land, put the pieces drawn there: Towns, Cities, Dahan and Blight. That Blight comes from the box, not from the Blight space.", "<b>Minor Powers and Major Powers</b> form two decks, shuffled separately. Leave room for their discard piles.", "<b>The supply</b>: Energy, Explorers, Towns, Cities and Dahan stay within everyone's reach."], "jL": ["Take the <b>Presence tokens</b> and the markers of one colour.", "Choose a Spirit: take <b>its Spirit panel and its four Unique Power cards</b>, which form your starting hand. For a first game, take its Progression card too.", "Each player starts on a different island board. <b>The back of your Spirit panel</b> tells you where to place your first Presence on that island board.", "Flip your Spirit panel, then <b>cover its two tracks</b> with the rest of your Presence: one per space, except the leftmost space of each track."], "fin": "<b>To finish, the Invaders Explore a first time!</b> Flip the top card of the Invader deck and Explore in that terrain. Then slide the card onto the Build space: the game can begin.", "s": {"env": "Invader Board", "peur": "Fear Pool", "peurN": "4 markers per player", "pp": "Fear deck", "c3": "3 cards", "sep2": "Terror 2 divider", "sep3": "Terror 3 divider", "des": "Blight space", "desN": "5 per player, plus 1", "vide": "empty", "pe": "Invader deck", "n1": "3 cards · Stage I", "n2": "4 cards · Stage II", "n3": "5 cards · Stage III", "ile": "The island · 1 island board per player", "pm": "Minor Powers", "pM": "Major Powers", "def": "+ discard", "res": "Supply", "resN": "Energy · Explorers · Towns · Cities · Dahan", "jo": "Players sit around the island.", "ileLeg": "C: City · T: Town · D: Dahan · B: Blight.", "leg": "The table for a one-player game, with island board A and its starting pieces.", "col": "Presence tokens and markers of your colour", "pl": "Spirit panel", "main": "Your starting hand", "prog": "Progression card (first game)", "ileJ": "Your island board", "ileJLeg": "P: your Presence.", "pisLeg": "Number: uncovered space. P: space covered by a Presence.", "legJ": "The example of River Surges in Sunlight: its first Presence goes in the highest-numbered Wetland, here land 5."}},
e:[
{id:"role",b:0,pos:0,t:"Your role, victory and the three defeats",l:"You play the Spirits of an island. Settlers, the Invaders, land on it and ravage it: together, you will drive them off.",
 r:["<b>A cooperative game.</b> Every player is a Spirit. You win or lose together. Within each phase of the turn, everyone plays at the same time, and you may talk freely: share your plans!",
    "<b>You win</b> the moment the condition of the current Terror Level is met. At Terror Level 1, there must be no trace of the Invaders left on the island: no Explorer, no Town, no City.",
    "<b>Frightening the Invaders with Fear cards makes victory easier.</b> The Fear cards you earn raise the Terror Level. At level 2, it is enough that no Town and no City remain. At level 3, it is enough that no City remains: a few Explorers and Towns may stay. A whole chapter will show you how to earn those cards.",
    "<b>You lose</b> in three ways: the last Blight leaves the Blight space of the Invader board; a Spirit has no Presence left on the island; or a card must be turned up to Explore and the Invader deck is empty. These three defeats will make more sense later on."],
 q:[{q:"Terror Level 2. No City on the island; your Power destroys the last Town. 3 Explorers remain. What happens?",
  o:["You win at once: at level 2, no Town and no City is enough.","Play goes on: every Invader has to leave the island.","You win at the end of the turn, if no Town is built before then."],
  w:"You win the moment the condition of the current Terror Level is met. At level 2, Explorers no longer count."}]},
{id:"ile",b:0,pos:0,t:"The island: lands, terrains, coast",l:"Each player brings a piece of the island: a board. Here is board A, the one you will see throughout this tutorial.",
 r:["Each board has <b>eight numbered lands</b>, two of each terrain: Jungle, Mountain, Sands, Wetland. Terrain matters a lot: it says where the Invaders will act.",
    "Two lands are <b>adjacent</b> when they touch, even at a corner, even across two boards when you play with others.",
    "A land that touches the Ocean is <b>Coastal</b>; the others are Inland. The Ocean is not a land: nothing is ever placed there.",
    "Each land shows the pieces it starts with. These can be Invaders (Explorer, Town, City), Dahan, the people of the island, and Blight. You will see what Blight is a little later."],fig:"ile"},
{id:"esprit",b:0,pos:0,t:"Your Spirit: its panel and its four cards",l:"Each Spirit has its cardboard panel and four Power cards. In this tutorial, you play River Surges in Sunlight.",
 r:["The top part of <b>your Spirit panel</b> shows the three options you will have in your Growth phase. Below come two Presence tracks (Energy per turn, Card Plays), your innate Power and your special rule. No need to worry: each of these parts gets its own step in the next chapter.",
    "Your <b>four unique Power cards</b> are your starting hand. You will learn to read them in the next chapter.",
    "A <b>Presence token</b> marks a land you occupy. The back of your Spirit panel says where you place them at the start of the game: for this Spirit, one Presence in the highest-numbered Wetland of its island board.",
    "The rest of your Presence tokens go on the two tracks, one per space, except the leftmost space of each. You will soon see why: every Presence that leaves a track uncovers a higher number."],fig:"plateau"},
{id:"tour-montre",b:1,pos:5,t:"A full turn shown",l:"A turn has five phases, always in this order: Spirit phase, Fast Powers, Invader phase, Slow Powers, and finally Time Passes (the last phase). Before going into details, watch one whole turn unfold. Don't try to remember everything: each moment gets its own step afterwards.",lab:"tm"},
{id:"croissance",b:1,pos:1,t:"Growth",l:"Every turn starts with Growth: your Spirit spreads across the island, or regains its strength.",
 r:["Your panel says how many Growth options to choose: the River chooses <b>one</b> of three (some Spirits choose more). Do <b>everything</b> the chosen option shows, in the order you like.",
    "<b>Add a Presence</b>: take it from the track you choose, always the leftmost one still covered, and place it within the range shown, counted from a land with your Presence.",
    "<b>Reclaim Cards</b>: take every card of your discard pile back into your hand.",
    "<b>Gain a Power Card</b>: a new card joins your hand. How to choose it? That is for a later chapter."],fig:"plateau",
 p:[["Reading the number above the arrow as a number of Presence to add","The number above the arrow of “Add a Presence” is a range: how far from your Presence the new one may go."]],
 q:[{q:"You choose option 2: Add a Presence (range 1), twice. You took the first one from the Energy track. Where may the second come from?",
  o:["From either track: you choose the track for each Presence.","From the Energy track only: one option, one track.","From the Card Plays track only: one from each track."],
  w:"Each time you add a Presence, you choose its track. On that track, you take the leftmost one still covered."}]},
{id:"energie",b:1,pos:2,t:"Energy and cards played",l:"Remember the two tracks on your panel? They set what you can do this turn.",
 r:["<b>Gain Energy</b>: the highest uncovered number of your Energy track. Unspent Energy stays with you from turn to turn.",
    "<b>Play cards</b>: at most the highest uncovered number of your Card Plays track, however much Energy you have.",
    "<b>Pay at once</b> the cost of every card you play, even those that will only act later in the turn."],
 p:[["Paying for a card with Energy a Power is about to bring","Every card is paid for in the Spirit phase, before any effect: Energy a Power brings this turn will pay for next turn's cards."]],
 ref:["Unless your panel says otherwise, you start the game with no Energy: on turn 1 it all comes from Growth and the track."],
 q:[{q:"Your Energy track shows 1, 2, 2 uncovered, and you kept 1 Energy from last turn. You want to play two cards that cost 2 each. Can you?",
  o:["No: you gain 2, the highest number, which makes 3 Energy.","Yes: you gain 1 + 2 + 2 = 5, which makes 6 Energy.","Yes: Slow cards are paid for later, in their own phase."],
  w:"You gain only the highest uncovered number, 2. With the 1 you kept, that makes 3: one card at 2, not both."}]},
{id:"carte",b:1,pos:3,t:"Reading a Power card",l:"Everything a Power does is printed on its card. Here are your four cards, and your innate Power: take a moment to look at them.",
 r:["Each card gives its <b>cost</b> in Energy, its <b>speed</b> (Fast or Slow, the next step covers it), its <b>range</b> and its <b>target</b>.",
    "Each card also carries <b>elements</b>, the small coloured icons. They are yours as soon as you play the card, and until the end of the turn, when Time Passes.",
    "Elements are never spent: they are counted. With enough elements, your <b>innate Power</b> triggers, at no Energy cost and without counting as a card played."],fig:"main",
 q:[{q:"Slow phase. Earlier this turn you played and resolved Flash Floods (🟡 🔵), and you played River's Bounty (🟡 🔵 🔴). Massive Flooding asks for 🟡 🔵🔵. Can you use it?",
  o:["Yes: the elements of both cards last until Time Passes.","No: Flash Floods has resolved, its elements are gone.","No: the first Power to use an element spends it."],
  w:"Elements last from the moment a card is played until Time Passes, and they are counted, never spent: 2 Sun and 2 Water here."}]},
{id:"rapide-lent",b:1,pos:4,t:"Fast or Slow",l:"The Invaders act in the middle of the turn. A Power's speed says whether it acts before them, or after.",
 r:["<b>Fast</b> Powers resolve before the Invader phase, <b>Slow</b> ones after it. The same goes for innate Powers.",
    "A Fast Power not used in the Fast phase is lost for the turn: it cannot wait for the Slow phase.",
    "You may always skip the effect of a Power. You keep its elements; its Energy is not given back."],
 p:[["Choosing the target when playing the card","The target is chosen when the Power resolves: a Slow Power picks its land once the Invaders have acted."]],
 q:[{q:"Two players. You played Flash Floods, a Fast card, to destroy an Explorer in land 4. But the other Spirit has just removed it. Fast phase: what can you do with your card?",
  o:["Aim it at another land in range: the target is only chosen now.","Nothing: its target was set when you played it.","Keep it for the Slow phase, after the Invaders have Explored."],
  w:"The target is chosen when the Power resolves, so any land in range will do. But a Fast Power is used in the Fast phase, or not at all."}]},
{id:"premier-tour",b:1,pos:5,t:"Over to you: your first turn",l:"Nothing new here: it is the turn after the one you watched, and this time, you decide. Five situations: can you make the right decisions?",lab:"ps"},
{id:"trois-cartes",b:2,pos:6,t:"Three cards that slide",l:"Good news: the Invaders decide nothing. Three cards say where they will act, and you can read them in advance to plan your answer.",
 r:["The Invader board has three spaces: <b>Ravage, Build, Explore</b>. Each one acts only in the lands of the terrain shown on its card. At the start of the game, some spaces are still empty: no card, no action.",
    "Every Invader phase resolves them in that order. For Explore, a new card is turned up from the Invader deck.",
    "Then the cards <b>slide left</b>: the Explore card goes to Build, the Build card to Ravage, and the Ravage card to the discard pile. What was just Explored will be Built next turn, then Ravaged the turn after."],
 ref:["Before these three actions, the Invader phase has two earlier parts, Blighted Island and Fear: don't worry about them yet, later chapters cover them.","Later in the deck, some cards show two terrains (the action hits the lands of both) or the Coastal lands."],
 q:[{inv:{rav:'j',con:'w',exp:'s'},q:"Here is the Invader board during this turn: Ravage in the Jungles, Build in the Wetlands, and the card turned up to Explore is Sands. Where will the Invaders Ravage next turn?",
  o:["In the Wetlands: the Build card slides to the Ravage space.","In the Jungles again: the Ravage card stays put.","In the Sands: the newest card acts first."],
  w:"The cards slide left at the end of the phase: what was Built this turn is Ravaged next turn, what was Explored is Built."}]},
{id:"explorer",b:2,pos:7,t:"Explore",l:"And this is how the Invaders spread over the island, from the coast and from their settlements.",
 r:["Turn up the top card of the Invader deck. In every land of that terrain that meets the condition (next rule), add <b>1 Explorer</b>, taken from the supply.",
    "The condition: the land <b>holds</b> a Town or a City, or it is <b>adjacent</b> to a land that holds one, or else to the Ocean. One reason is enough.",
    "Never more than 1 Explorer per land, even if several reasons add up. And an Explorer does not draw another one."],fig:"depart",figL:"Board A at the start of the game.",
 q:[{ile:{L:{2:{c:1,d:1},3:{d:2},4:{b:1,x:1},5:{p:1},6:{d:1},7:{d:2,x:1},8:{t:1}},hl:[3,8]},q:"Board A at the start of the game. The Explore card is Jungle: lands 3 and 8. Where does an Explorer arrive?",
  o:["In both: land 3 is Coastal, land 8 holds a Town.","In land 8 only: Explorers set out from a Town or a City.","In land 3 only: a land that already holds a Town is not Explored."],
  w:"A land qualifies if it holds a Town or a City, or touches a Town, a City or the Ocean. One reason is enough."}]},
{id:"construire",b:2,pos:8,t:"Build",l:"Where the Invaders have set foot, they settle.",
 r:["In every land of the Build card's terrain that <b>holds Invaders</b>, a lone Explorer included, add 1 Town or 1 City.",
    "More Towns than Cities in that land: add a <b>City</b>. In every other case: add a <b>Town</b>.",
    "The new piece comes from the supply: nothing is replaced, the Explorer stays."],
 p:[["Building in every land of the terrain","Ravage and Build only touch lands that already hold Invaders: an empty land is left alone."]],
 q:[{q:"Build in the Jungles. Land 8 holds 2 Towns and 1 Explorer, no City. What is added?",
  o:["A City: the land holds more Towns than Cities.","A Town: Cities come only after a Ravage.","Nothing: a land holds 2 Towns at most."],
  w:"More Towns than Cities, here 2 against 0: a City is added, and the two Towns stay."}]},
{id:"ravager",b:2,pos:9,t:"Ravage: the land and the Dahan",l:"The moment you want to avoid. A Ravage hits two things at once: the land itself, and the Dahan who live there.",
 r:["In every land of the Ravage card's terrain that holds Invaders, add up their Damage: <b>1 per Explorer, 2 per Town, 3 per City</b>.",
    "<b>The land</b>: 2 Damage or more adds 1 Blight, one only, however high the total. Less than 2 does nothing. What Blight does, and why you should fear it, is the whole next chapter.",
    "<b>The Dahan</b>: every 2 Damage destroys one Dahan. You may not spread the Damage to spare them; a single Damage left over only Damages a Dahan, who recovers when Time Passes."],
 p:[["Splitting the Damage between the land and the Dahan","The Damage total is not shared out: it applies in full to the land, and in full to the Dahan."]],
 q:[{q:"Ravage in a land with 1 Town, 1 Explorer and 2 Dahan: 2 + 1 = 3 Damage. What happens, before any fighting back?",
  o:["1 Blight is added, 1 Dahan is destroyed, the other is Damaged.","1 Blight is added and the Dahan are spared: only 1 Damage was left for them.","1 Blight is added and both Dahan are Damaged: the Damage is spread out."],
  w:"The 3 Damage apply in full to the land (2 or more: 1 Blight) and in full to the Dahan (2 destroy one, the last one Damages the other)."}]},
{id:"riposte",b:2,pos:9,t:"The Dahan fight back",l:"The Dahan never attack first. But when they are Ravaged, they hit back: they are your best allies.",
 r:["Once the Invaders' Damage is resolved in a land, every <b>surviving</b> Dahan there, Damaged or not, deals <b>2 Damage</b> to the Invaders of that land. You choose how to spread it.",
    "An Invader is destroyed by Damage equal to its Health: <b>Explorer 1, Town 2, City 3</b>. Destroying a Town earns 1 Fear, a City 2 Fear: a later chapter will tell you what to do with it.",
    "The Dahan fight back even if the Ravage dealt them no Damage. But they only fight back when there is a Ravage."],
 ref:["Your Presence does not fight back: the Invaders do not attack the Spirits."],
 q:[{q:"Ravage in a land with 1 City, 1 Explorer and 3 Dahan: 3 + 1 = 4 Damage. How do the Dahan fight back?",
  o:["1 Dahan, 2 Damage: the 4 Damage first destroyed the 2 other Dahan.","3 Dahan, 6 Damage: both sides strike at the same time.","Nobody: a Ravage with a City leaves no survivor."],
  w:"The Invaders' Damage comes first: 4 Damage destroy 2 Dahan. Only the survivor fights back, with 2 Damage."}]},
{id:"envahisseurs-seul",b:2,pos:6,t:"Over to you: an Invader phase",l:"Nothing new: three cards, board A a few turns in, and you resolve the phase. Five situations: can you make the right decisions?",lab:"c3"},
{id:"desolation",b:3,pos:10,t:"Adding a Blight",l:"As promised, here is Blight. It wounds the land, and it wounds you too.",
 r:["Every Blight added to the island is taken from the <b>Blight space</b> of the Invader board. Keep an eye on it: it is one of the three defeats.",
    "Whenever a Blight is added to a land, every Spirit with Presence there has <b>one Presence destroyed</b>.",
    "A destroyed Presence is set beside the island: it does <b>not</b> go back to your tracks: it is gone for good."],
 ref:["The Blight placed on the island during setup destroyed nothing: these effects apply once the game has begun."],
 q:[{q:"A Ravage adds a Blight to land 7, where you have 2 Presence. What becomes of them?",
  o:["One is destroyed and set beside the island; the other stays.","Both are destroyed: a Blighted land holds no Presence.","One goes back to cover the leftmost free space of a track."],
  w:"A Blight added destroys one Presence per Spirit in that land. Destroyed, it leaves play: it does not go back to your tracks."}]},
{id:"cascade",b:3,pos:10,t:"The cascade",l:"One Blight in a land is a wound. The second one spreads.",
 r:["If the land <b>already held a Blight</b>, the new one cascades: you must add one more Blight to <b>one adjacent land</b>, of your choice.",
    "If that land held a Blight too, it cascades again from there, and so on.",
    "Each Blight added by a cascade destroys Presence like any other."],
 p:[["Forgetting the cascade","Before a Ravage, find the lands that already hold a Blight: that is where the next one will cascade."]],
 q:[{ile:{L:{2:{c:1,d:1},3:{d:2},4:{b:1,x:1,t:1},5:{p:1},6:{d:1},7:{d:2},8:{t:1}},hl:[4]},q:"A Ravage adds a Blight to land 4, which already holds one. No adjacent land holds any. What comes next?",
  o:["You add one more Blight to one adjacent land, which you choose.","Nothing: a land can hold several Blight without consequence.","You add one more Blight to every adjacent land."],
  w:"A Blight added to a land that already held one cascades: one more Blight, in a single adjacent land of your choice."}]},
{id:"ile-desolee",b:3,pos:10,t:"Too much Blight: defeat",l:"Remember the first defeat condition, mentioned at the very start of this tutorial? The Blight space of the Invader board is a countdown.",
 r:["For your first games, use the Blight space printed on the Invader board: <b>if it is ever empty, you lose</b>.",
    "Good news: a Blight you remove from the island goes back to that space, and buys you some time.",
    "Later, once you are comfortable, a <b>Blight card</b> will cover the space. When its last Blight is taken, you follow the card: either you lose, or you flip it to its Blighted Island side and do what it says."],
 ref:["Once the card shows its Blighted Island side, its instruction applies at the start of every Invader phase."],
 q:[{q:"First game, no Blight card. The Blight space holds 1 Blight. A Ravage adds a Blight to a land. What happens?",
  o:["You lose at once: the space is empty.","Nothing yet: you lose only if another Blight is needed.","You refill the space from the box."],
  w:"With the printed space, the game is lost the moment no Blight is left on it."}]},
{id:"desolation-seule",b:3,pos:10,t:"Over to you: a Blighted land",l:"Nothing new: one Ravage on board A, and its consequences. Four situations: can you make the right decisions?",lab:"c4"},
{id:"degats",b:4,pos:11,t:"Damage, Destroy, Remove, Replace",l:"You now know what the Invaders do. Your turn to act on the island! This is where your Powers come into play.",
 r:["<b>Damage</b>: unless stated otherwise, it is always Damage to the Invaders in the target land, and you split it among them as you like. Your Powers harm neither the land nor the Dahan.",
    "An Invader is destroyed as soon as its Damage reaches its Health: Explorer 1, Town 2, City 3. Damage from several Powers adds up within a turn; whatever is left on a survivor clears when Time Passes.",
    "<b>Destroy</b>: the piece goes back to the supply. A destroyed Town generates 1 Fear, a City 2 Fear, whether by Damage or by an effect. What Fear does is the next chapter.",
    "<b>Remove</b>: the piece goes back to the supply, as if it fled. <b>Replace</b>: you swap the piece for another one, which keeps any Damage already taken. <strong>Watch out: neither one generates Fear.</strong>"],fig:"flash",
 p:[["Gaining Fear by Removing or Replacing a Town","Remove and Replace generate no Fear: only a destroyed Town or City does."]],
 q:[{q:"A Power Removes a Town and a City from land 2. How much Fear do you generate?",
  o:["None: Remove generates no Fear.","3: 1 for the Town, 2 for the City.","1: they are not destroyed, so the Fear is reduced."],
  w:"Only a destroyed Town or City generates Fear. Removed, the piece leaves without frightening anyone."}]},
{id:"defense",b:4,pos:11,t:"Defend",l:"Sometimes you can't drive the Invaders off in time. Then you protect the land.",
 r:["<b>Defend 2</b> means: whenever the Invaders deal Damage in the target land this turn, reduce by 2 the Damage done to the land and to the Dahan.",
    "Several Defend effects in the same land add up, and they last the whole turn.",
    "Defend harms no one: the Invaders stay, they just Ravage less hard."],fig:"ward",
 q:[{q:"Ravage in a land with 1 City, 1 Explorer and 2 Dahan: 4 Damage. The land has Defend 3. What happens, before the Dahan fight back?",
  o:["Only 1 Damage gets through: no Blight, one Dahan is just Damaged.","Defend only protects the land: 4 Damage destroy both Dahan.","1 Damage is left: a Blight is added."],
  w:"Defend reduces the Damage done to the land and to the Dahan: 4 − 3 = 1. It takes 2 for a Blight, 2 to destroy a Dahan."}]},
{id:"deplacer",b:4,pos:11,t:"Gather and Push",l:"The Dahan are your best allies, and the Invaders are not always in the right place. These two verbs move pieces around.",
 r:["<b>Gather</b>: bring pieces into the target land, from lands adjacent to it.",
    "<b>Push</b>: the reverse. Move pieces out of the target land into adjacent lands. Each piece goes where you like, not necessarily to the same place; never into the Ocean.",
    "Pieces never move more than one land: a Power's range is for choosing the target, not for going further."],fig:"deplacer",
 p:[["Having a Power affect neighbouring lands","A Power acts on a single land, its target. Only Gather and Push move pieces from or to a neighbouring land."]],
 q:[{ile:{L:{2:{c:1,d:1},3:{d:2},4:{b:1},5:{p:1},6:{d:1},7:{d:2,p:1},8:{t:1,x:1}},hl:[8]},q:"You play Wash Away on land 8, which holds 1 Town and 1 Explorer. Where can they go?",
  o:["Each into a land adjacent to 8, your choice, not necessarily the same one.","Both into the same adjacent land.","Up to 1 land from your Presence, like the card's range."],
  w:"Push sends each piece into a land adjacent to the target, whichever you like. Range only matters for choosing the target."}]},
{id:"portee",b:4,pos:11,t:"Range and Sacred Sites",l:"Remember your Spirit's special rule, at the very start? I promised to explain what a Sacred Site is. Here it is.",
 r:["A Power's <b>range</b> says how many lands away from one of your Presence it can target. Range 0: a land where you have Presence. You can always target closer.",
    "A <b>Sacred Site</b> is a land where you have at least two Presence. Some Powers can only be used from a Sacred Site: the icon is left of the range.",
    "For your Spirit, the special rule River's Domain changes everything: a Presence in a Wetland counts as a Sacred Site, even on its own.",
    "The <b>Target</b> box may restrict the land: a terrain, a Coastal land, or a land holding certain pieces."],fig:"resil",
 p:[["Forgetting a card's target restriction","A card's Target box may restrict the terrain or the content of the land: read it before choosing."]],
 q:[{ile:{L:{2:{c:1,d:1},3:{d:2},4:{b:1,x:1},5:{p:1},6:{d:1},7:{d:2,p:1},8:{t:1}},hl:[4,5,7]},q:"You play Nature's Resilience: range 1 from a Sacred Site. You have a single Presence in Wetland 5 and a single one in Sands 7. Reminder of your Spirit's special rule, River's Domain: a Presence in a Wetland counts as a Sacred Site. Can you target land 4?",
  o:["Yes: land 4 is 1 land away from Wetland 5.","No: a Sacred Site needs two Presence in the same land.","Yes, but from Sands 7, which is also 1 land away."],
  w:"Thanks to River's Domain, your Presence in a Wetland counts as a Sacred Site. Sands 7 is not one: a single Presence."}]},
{id:"principes",b:4,pos:11,t:"One land, one turn, one use",l:"Three principles apply to every Power. They settle almost every doubt.",
 r:["<b>Do as much as you can</b>: if part of a Power doesn't apply, skip it and do the rest. The only targeting limits are those in the Target box.",
    "<b>One land</b>: all of a Power's effects happen in the same land, its target. “Destroy up to 3 Explorers” means 3 Explorers in that land.",
    "<b>One turn</b>: an effect that changes nothing on the board, like “Invaders do not Build here”, lasts this turn only.",
    "<b>One use</b>: each Power is used once per turn. An Innate Power triggers only once, even with twice the Elements it asks for."],fig:"pull",
 q:[{q:"You play Pull Beneath the Hungry Earth on a Sands land 1 land from your Presence, where you have no Presence. What does the card do?",
  o:["1 Damage: the first line doesn't apply, you do the rest.","Nothing: the first line doesn't apply, the card is wasted.","1 Fear and 2 Damage: you are in range."],
  w:"Do as much as you can: the “if your Presence is present” line is skipped, but the land is Sands, so 1 Damage."}]},
{id:"agir-seul",b:4,pos:11,t:"Over to you: saving a land",l:"Sands 7 is about to be Ravaged this turn, and you have three cards in hand to save it: can you make the right decisions?",lab:"c5"},
{id:"peur",b:5,pos:12,t:"Generating Fear",l:"From the start, you have been earning Fear without knowing what it was for. Here, at last, is the answer: Fear brings victory closer.",
 r:["Fear comes from Powers bearing its symbol, and from every Town or City destroyed.",
    "For each Fear generated, move one Fear marker from the <b>Fear Pool</b> to the <b>Generated Fear</b> area of the Invader board.",
    "When the last marker leaves the Pool, the top card of the Fear deck goes, face down, into the <b>Earned Fear Cards</b> area. Then all markers return to the Pool, and any leftover Fear moves on at once."],lab:"tmp",
 p:[["Forgetting the Fear from a destroyed Town or City","1 Fear per Town, 2 per City, every time one is destroyed: the Invader board reminds you."]],
 q:[{q:"Solo game: the Fear Pool holds 4 markers. 3 have already moved. The Dahan fighting back destroy a City. What happens?",
  o:["You earn a Fear card, and 1 marker moves at once in the Pool, reset to 4.","You earn a Fear card, and the leftover Fear is lost.","The last marker moves; the second Fear waits for next turn."],
  w:"The City generates 2 Fear: the first empties the Pool, you earn a card, the markers come back, and the second Fear moves at once."}]},
{id:"cartes-peur",b:5,pos:13,t:"Resolving Fear cards",l:"An earned Fear card means a bad moment for the Invaders… but not right away.",
 r:["Earned Fear cards wait, face down. They are resolved at the start of the next Invader phase, right after Blighted Island, one at a time, in the order you earned them.",
    "Each card has three effects, one per Terror Level. You apply only the one for the current level when you resolve it, which may be higher than when you earned it.",
    "Like those of Powers, its effects last this turn only, unless they change something on the board. Then the card goes to the Fear discard."],fig:"peurC",
 p:[["Resolving a Fear card as soon as it is earned","An earned Fear card waits, face down, for the next Invader phase."]],
 q:[{q:"You earn a Fear card during the Slow Power phase. When do you resolve it?",
  o:["At the start of next turn's Invader phase.","Right away, before the other Slow Powers.","In this turn's Invader phase, which is already over: it is lost."],
  w:"Earned cards are face down and wait for the next Invader phase: this turn's is over, so they will wait until next turn."}]},
{id:"terreur",b:5,pos:12,t:"Terror Levels and victory",l:"I told you at the very start: the more the Invaders fear you, the easier victory gets. Here is how the level rises.",
 r:["Terror Level dividers sit inside the Fear deck. When an earned card reveals a divider, place it over the current Terror Level, printed on the board at first.",
    "The new level and its victory condition apply at once: if it is already met, you win on the spot.",
    "If you earn the last card of the Fear deck, you reveal “Victory”: you win, whatever the state of the island."],
 q:[{q:"Terror Level 1. No Town or City is left on the island, only two Explorers. An earned Fear card reveals the Terror Level 2 divider. Reminder of the levels: at level 1, no Invaders may remain; at level 2, no Towns or Cities; at level 3, no Cities. What happens?",
  o:["You win at once: at level 2, no Town and no City is enough.","Nothing until the Invader phase, when the card is resolved.","You still have to drive off the two Explorers."],
  w:"The new level applies as soon as the divider is revealed, with its victory condition."}]},
{id:"peur-seule",b:5,pos:13,t:"Over to you: Fear",l:"A solo game, the Fear Pool and a Fear card: follow the Fear from start to finish. Five situations: can you make the right decisions?",lab:"c6"},
{id:"inne",b:6,pos:11,t:"Elements and Innate Power",l:"Remember the Elements, “a bit like mana”? Here is what they are really for: triggering your Innate Power.",
 r:["Your Innate Power triggers for free if you have all the Elements of one of its thresholds: it costs no Energy and no Card Play.",
    "Apply every threshold you meet, from top to bottom: they add up. Except when a threshold says “instead”: it replaces the previous ones.",
    "A threshold checks your Elements, it does not use them up. Each Spirit counts only its own.",
    "You may act as if you had fewer Elements, to avoid a threshold."],fig:"inne",
 p:[["Believing a Power's line replaces the one before","A Power's thresholds add up, except when a threshold says “instead”."],["Spending Elements, or sharing them between Spirits","A threshold checks your Elements without using them up, and each Spirit counts only its own."]],
 q:[{q:"The cards you played give you 🟡🟡 🔵🔵🔵. What does Massive Flooding do?",
  o:["2 Damage and Push up to 3 Explorers / Towns, instead of the first threshold.","Push 1 Explorer / Town, then 2 Damage and Push up to 3.","Nothing: the first threshold already used up your Elements."],
  w:"The second threshold says “instead”: it replaces the first instead of adding to it."}]},
{id:"gagner-carte",b:6,pos:14,t:"Gaining a Power Card",l:"Your Spirit also grows by learning new Powers. I promised in chapter 2 to tell you how: here it is.",
 r:["When you gain a Power Card, choose the Minor or the Major Power deck. Draw 4 cards, keep one in your hand, and discard the others into that deck's discard pile.",
    "After a Major Power, you must Forget one of your Power Cards: it leaves the game. A Forgotten unique card goes under your Spirit panel.",
    "For your first games, take your Spirit's Power Progression card: instead of drawing 4 cards, you take the next one on its list."],
 q:[{q:"First game, with the Power Progression card. You gain a Power Card, and the next one on the list is a Major Power. What do you do?",
  o:["You take it into your hand, then Forget one of your Power Cards.","You take it into your hand, and that's all: the Progression replaces the whole rule.","You draw 4 Major Powers and keep one."],
  w:"The Progression only replaces “draw 4, keep 1”. Gaining a Major Power still makes you Forget a card."}]},
{id:"recuperer",b:6,pos:14,t:"Reclaiming cards",l:"Your played cards pile up in your discard. To play them again, you have to reclaim them.",
 r:["The <b>Reclaim Cards</b> Growth returns every card in your discard to your hand.",
    "On your Card Plays track, the <b>Reclaim One</b> space, once revealed, lets you take back one card in each Spirit phase, starting the turn you reveal it."],
 p:[["Taking back only one card with the Reclaim Growth","The Reclaim Cards Growth returns your whole discard."]],
 q:[{q:"During your Growth, you take the Presence that covered the “Reclaim One” space. When can you use it?",
  o:["From this Spirit phase on, then in every Spirit phase.","Starting next turn.","Only once in the game."],
  w:"The space works in every Spirit phase while revealed, including the turn you reveal it."}]},
{id:"temps",b:6,pos:15,t:"Time Passes",l:"The last phase of the turn, and the last step before the final test. Time for a little clean-up.",
 r:["The cards played this turn go to your discard.",
    "Damage left on pieces clears: stand Damaged pieces back up. The Elements go away.",
    "Single-turn effects end: a Defend, “Invaders do not Build here”…"]},
{id:"epreuve",b:6,pos:5,t:"Final test: a turn, unaided",l:"Ten situations, drawn from the whole tutorial: can you make the right decisions? The reference sheet is allowed. Go all the way: each line of the summary sends you back to the step to review.",lab:"ep"}],
tmp:{t:"A worked example: Fear",h:"Solo game. Follow only the Fear markers; move on when you're ready.",
 fini:"Your earned Fear cards wait, face down: the next step says when to resolve them.",
 pas:[["At the start","In a solo game, the Fear Pool holds 4 markers. Here, 2 have already moved to Generated Fear."],
  ["1 Fear","A Town is destroyed: 1 Fear. One marker moves from the Pool to Generated Fear."],
  ["1 more Fear","A Power generates 1 Fear. The last marker moves: the Pool is empty."],
  ["A Fear card earned","Pool empty: draw the top Fear card and place it, face down, in Earned Fear Cards. The 4 markers go back to the Pool."],
  ["Later","3 markers have moved. A City is destroyed: 2 Fear. The first one empties the Pool."],
  ["The extra Fear","A second Fear card is earned, the 4 markers come back, and the second Fear moves at once."]]},
tm:{t:"One turn, moment by moment",h:"Solo game, board A, River Surges in Sunlight. The app plays; you move on when you are ready.",n:"Moment {n} of {t}",prec:"← Back",suiv:"Next →",
 fini:"That is a whole turn, and the start of the next. If not everything is clear yet, that is normal: the following steps take its parts one at a time.",
 pas:[["Setup","The back of your Spirit panel says: 1 Presence in the highest-numbered Wetland of its island board, here land 5. Then the Invaders take their starting action: a Sands card is turned up, and an Explorer lands in each Sands land next to a Town, a City or the Ocean. Land 4 is next to the City of land 2, land 7 next to the Town of land 8. The card goes to the Build space."],
  ["Spirit phase · Growth","The River chooses one Growth option and does all of it. Here, option 2: two Presence, each within 1 land of your Presence. One leaves the Energy track for land 7, the other leaves the Card Plays track for land 4. Each track now shows a 2."],
  ["Spirit phase · Gain Energy", "You gain the highest uncovered number of the Energy track: 2."],
  ["Spirit phase · Play cards", "Card Plays shows 2: you play two cards and pay for them now. Flash Floods costs 2. River's Bounty costs 0, and it is paid for now. The elements on the cards you just played, 🟡🟡 🔵🔵 🔴, will be useful later in your turn, a bit like mana."],
  ["Fast Powers", "Flash Floods is a Fast card: it resolves before the Invaders. Choose a target in range. Here, you pick land 4, because it is within one land of your Presence. The Damage destroys the Explorer, who has 1 Health. Land 4 is not Coastal, so there is no extra Damage."],
  ["Invader phase", "The Invaders can do three different things: Ravage what is around them, Build Towns or Cities, or Explore, which makes them spread over the island. <b>Ravage</b>: no card on that space yet, nothing happens. <b>Build</b>: the Sands card. Land 7 holds an Explorer, so a Town is added. Land 4 has no Invader left, nothing is built there. <b>Explore</b>: a new card, Mountain. An Explorer lands in land 1, which is Coastal, and in land 6, next to the Town of land 8. Then the cards slide left: Sands will be Ravaged next turn, and the Mountains will host the Invaders' new buildings."],
  ["Slow Powers", "River's Bounty is a Slow Power: it resolves now, once the Invader phase is over. Here, you target land 7, since you have a Presence there: this Power has range 0, it acts on the spot. The land already holds 2 Dahan, so you add 1 Dahan and gain 1 Energy. Your innate Power, Massive Flooding, is Slow too. It works by thresholds: its effect depends on how many elements you gathered from the cards you played. With 🟡🟡 🔵🔵, its first threshold, 🟡 🔵🔵, is met: from Wetland 5, which counts as a Sacred Site for this Spirit (you will see later what that is), it Pushes the Town out of land 7 into land 8."],
  ["Time Passes", "The two cards you played go to your discard pile. All leftover Damage is cleared. You keep your 1 Energy."],
  ["Next turn · Ravage","The Sands card is now on the Ravage space. In land 7, the lone Explorer deals 1 Damage. It takes 2 to add a Blight to the land and 2 to destroy a Dahan: the land holds, one Dahan is only Damaged. Then the 3 Dahan fight back, 2 Damage each: the Explorer is destroyed. Land 4 has no Invader: no Ravage there."]]},
mj:{terre:"Land",jouer:"Play",util:"Use",utilisee:"Used",nonJ:"Not played",annuler:"Cancel",reussi:"Done",aRefaire:"Try again",
 c5:{t:"Over to you: saving a land",ph:["Play cards","Fast Powers","Invaders: Ravage"],
  sit:"The Ravage card shows Sands: land 7 is about to be Ravaged this turn. You have one Presence in Wetland 5 and one in Sands 7, 2 Energy, and your Card Plays track shows 2. <b>Your goal: no Blight in land 7, and no Invader left there once the Ravage is over.</b>",
  sante:"From the rulebook: an Explorer deals 1 Damage, a Town 2. Health: Explorer 1, Town 2, Dahan 2. Your special rule, River's Domain: your Presence in Wetlands counts as a Sacred Site.",
  cj:"Cards played: {n} of 2",defE:"Land 7: Defend {n}",
  qJ:"Play your cards, then go to Fast Powers.",qR:"Use your Fast Powers, then go to the Invader phase.",qCible:"{c}: choose a target in range.",
  qRip:"The Dahan fight back: {n} Damage left to assign. Click a piece to give it 1 Damage.",
  bRap:"Go to Fast Powers",bInv:"Go to the Invader phase",bT:"1 Damage to the Town (taken: {n})",bX:"1 Damage to the Explorer (taken: {n})",
  lim:"Your Card Plays track shows 2: you play no more cards this turn.",
  pasE:"{c} costs {k} Energy, and you have {e} left. Each card is paid for when it is played.",joue:"{c} is played, and paid for at once.",
  lentTot:"{c} is a Slow Power: it resolves after the Invader phase, too late for this Ravage.",
  horsS:"Land {n} is out of range of Nature's Resilience: range 1 from a Sacred Site. Your only Sacred Site is Wetland 5 (River's Domain); Sands 7, with a single Presence, is not one.",
  horsP:"Land {n} is out of range of {c}: range 1 from a land where you have a Presence.",
  resil:"Nature's Resilience gives land {n} Defend 6 for the whole turn.",flashX:"Flash Floods deals 1 Damage in land {n}: the Explorer is destroyed.",flashT:"Flash Floods deals 1 Damage to the Town in land {n}: it needs 2, it holds.",flash0:"Flash Floods has nothing to hit in land {n}.",
  ravD:"Ravage in land 7: the Invaders deal {d} Damage{v}, so {r} to the land and the same to the Dahan.",ravDef:", minus Defend {n}",
  ravB:"2 Damage or more: a Blight is added, and it destroys your Presence in land 7.",ravDa:"One Dahan is destroyed.",ravDa2:"Both Dahan are destroyed.",ravDd:"One Dahan is Damaged.",rav0:"No Blight, no Dahan hurt.",
  rip:"The surviving Dahan fight back: {n} Damage, to assign among the Invaders.",rip0:"No Dahan left to fight back.",
  ripR:"Fighting back: {q} is destroyed.",ripR2:"Fighting back: {q} are destroyed.",ripRien:"The Dahan destroy nothing.",vil:"the Town",exp:"the Explorer",et:" and ",peur:"The destroyed Town earns 1 Fear.",
  koB:"A Blight reached land 7. Only the Defend 6 of Nature's Resilience, placed before the Ravage, brought the Damage down to 0.",
  koI:"An Invader is left in land 7. An Invader is destroyed as soon as its Damage reaches its Health: anything beyond that is lost.",
  ok:"Land 7 is saved: Defend 6 cancelled the Damage, and both Dahan, unhurt, fought back.",bravo:"A land saved without a mistake: every rule applied.",
  b:{por:["Range and Sacred Sites","portee"],en:["Energy: each card paid for when played","energie"],vit:["Fast before the Invaders, Slow after","rapide-lent"],def:["Defend reduces Damage to the land and the Dahan","defense"],deg:["Assigning Damage: just what each piece needs","degats"]}}},
cs:{ps:{t:"Over to you: your first turn",h:"Turn 2 of the same game.",bravo:"A clean turn: every rule applied.",
 b:{cr:["Growth: everything the option shows","croissance"],en:["Energy: the highest uncovered number","energie"],pay:["Cards: paid for when played","energie"],el:["Elements: yours when the card is played","carte"],vit:["Fast before the Invaders, Slow after","rapide-lent"]},
 pas:[{k:"cr",q:"Growth. You choose option 2 and place a first Presence, taken from the Energy track. What about the second?",o:["You must place it too: you do everything the option shows.","It is optional: one Presence is enough.","You may swap it for the 1 Energy of option 1."],w:"One option, and everything it shows. The second Presence comes from the track you choose."},
  {k:"en",q:"You took both Presence from the Energy track: it now shows 1, 2, 2, 3. You had 1 Energy left. How much Energy do you have after Gain Energy?",o:["4: you gain 3, the highest number, plus the 1 Energy you had left.","9: you gain 1 + 2 + 2 + 3.","3: Energy kept from last turn is lost."],w:"You gain the highest uncovered number, 3, on top of the 1 you kept."},
  {k:"pay",q:"Card Plays shows 2. You play Boon of Vigor (0) and Wash Away (1, Slow). When do you pay for Wash Away?",o:["Now, in the Spirit phase, like every card played.","In the Slow phase, when it resolves.","Never, if you end up skipping its effect."],w:"Every card is paid for the moment it is played, whatever its speed."},
  {k:"el",q:"Both cards are played. When do you get the Water and Earth of Wash Away, a Slow card?",o:["At once: elements come with playing the card.","In the Slow phase, when it resolves.","Next turn: the elements of a Slow card come late."],w:"Elements are yours as soon as the card is played, and until Time Passes."},
  {k:"vit",q:"Fast phase: Boon of Vigor, aimed at yourself, gives you 1 Energy. The Invaders are about to Build in a land within range of Wash Away. Can Wash Away Push them out before they Build?",o:["No: Wash Away is Slow, it resolves after the Invader phase.","Yes: you choose when each of your Powers resolves.","Yes, by paying 1 more Energy."],w:"Slow Powers resolve after the Invaders. Wash Away will act on what the Build leaves behind."}]},
c3:{t:"Over to you: an Invader phase",h:"Ravage in the Mountains, Build in the Jungles, then Explore. Damage: Explorer 1, Town 2, City 3. Health: Explorer 1, Town 2, City 3, Dahan 2.",bravo:"A clean phase: every rule applied.",
 b:{rav:["Ravage: the same Damage to the land and to the Dahan","ravager"],rip:["Surviving Dahan fight back, 2 Damage each","riposte"],con:["Build: Town or City, only where Invaders are","construire"],exp:["Explore: a source in the land or next to it","explorer"],gli:["The cards slide left","trois-cartes"]},
 pas:[{k:"rav",q:"Ravage in the Mountains. Land 6: 1 Town, 1 Explorer, 2 Dahan, so 3 Damage. What happens first?",o:["1 Blight is added, 1 Dahan is destroyed, the other is Damaged.","1 Blight is added; the Dahan are spared, the Damage went to the land.","1 Dahan is destroyed; no Blight, the Damage went to the Dahan."],w:"The 3 Damage apply in full to the land (1 Blight) and in full to the Dahan (one destroyed, one Damaged)."},
  {k:"rip",q:"One Dahan survives in land 6, Damaged. What does he do?",o:["He deals 2 Damage: enough to destroy the Town, for 1 Fear.","Nothing: a Damaged Dahan does not fight back.","He deals 1 Damage: he is Damaged."],w:"Every surviving Dahan, Damaged or not, deals 2 Damage. A Town has 2 Health; destroying it earns 1 Fear."},
  {k:"con",q:"Build in the Jungles. Land 3 holds 1 Explorer; land 8 holds 2 Towns and 1 Explorer. What is added?",o:["A Town in land 3, a City in land 8.","A Town in each.","Nothing in land 3: an Explorer alone does not Build."],w:"Any Invader is enough to Build. More Towns than Cities, as in land 8: a City. Otherwise: a Town."},
  {k:"exp",q:"Explore: the card turned up is Wetland. Land 5 holds only your Presence. Does an Explorer arrive there?",o:["Yes: it touches land 8, which holds Towns and a City.","No: your Presence keeps the Explorers out.","No: land 5 is not Coastal."],w:"A land is Explored if it holds a Town or a City, or touches one, or the Ocean. Your Presence stops nothing."},
  {k:"gli",q:"The phase ends and the cards slide. Where will the Invaders Ravage next turn?",o:["In the Jungles: the Build card slides to Ravage.","In the Mountains again.","In the Wetlands: the card just turned up."],w:"Build slides to Ravage, Explore slides to Build: the Jungles are Ravaged next turn, the Wetlands are Built."}]},
c4:{t:"Over to you: a Blighted land",h:"Ravage in the Sands. First games: no Blight card, the printed Blight space.",bravo:"Nothing missed: every consequence of that Blight.",
 b:{aj:["A Blight added destroys 1 Presence per Spirit, and cascades if the land already held one","desolation"],cas:["A second Blight cascades to one adjacent land","cascade"],ch:["Choosing where the cascade goes","cascade"],pr:["A destroyed Presence leaves play","desolation"],df:["An empty Blight space: defeat","ile-desolee"]},
 pas:[{k:"aj",q:"Ravage in land 4: 1 Town and 1 Explorer, 3 Damage. The land already holds 1 Blight and 1 of your Presence. What happens in land 4?",o:["A Blight is added and your Presence there is destroyed. And since the land already held a Blight, another one is added to an adjacent land.","A Blight is added; your Presence is safe, the Invaders do not attack Spirits.","No Blight: the land already holds one."],w:"2 Damage or more: a Blight is added, and it destroys one Presence of each Spirit in the land. The land already held one: the new Blight cascades to an adjacent land, which you choose."},
    {k:"ch",q:"The adjacent lands: 1 (empty), 2 (1 Blight, a City), 3 (2 Dahan), 5 (2 of your Presence). Which of these choices costs you least?",o:["Land 1: no Presence lost, no further cascade.","Land 2: it holds a Blight already, one more changes nothing.","Land 5: two Presence together hold out."],w:"In land 2 the Blight would cascade again; in land 5 it would destroy one of your Presence. Land 1 loses nothing."},
  {k:"pr",q:"The Presence destroyed in land 4: where does it go?",o:["Beside the island: it is out of play.","Back on a track, on the leftmost free space.","Into land 5, with your other Presence."],w:"A destroyed Presence is set beside the island. It does not go back to the panel."},
  {k:"df",q:"Before this Ravage, the Blight space of the board held 2 Blight. You have just taken two. And now?",o:["You lose: the space is empty.","You take the next ones from the box.","You lose at the end of the turn, if no Blight has come back."],w:"With the printed space, the game is lost the moment no Blight is left on it."}]},
c5:{t:"Over to you: saving a land",h:"The Ravage card shows Sands: land 7 is about to be Ravaged this turn. Damage and Health: Explorer 1, Town 2, City 3, Dahan 2.",bravo:"A land saved without a mistake: every rule applied.",
 b:{por:["Range and Sacred Site","portee"],def:["Defend reduces Damage to the land and to the Dahan","defense"],deg:["A destroyed Town generates 1 Fear, whatever dealt the Damage","degats"],pou:["Push: each piece to an adjacent land, your choice","deplacer"],ret:["Remove generates no Fear","degats"]},
 pas:[{k:"por",q:"Nature's Resilience is Fast: range 1 from a Sacred Site. You have a single Presence in Wetland 5 and a single one in Sands 7. Reminder of your Spirit's special rule, River's Domain: a Presence in a Wetland counts as a Sacred Site. Can you target land 7?",o:["Yes: your Presence in Wetland 5 counts as a Sacred Site, and land 7 is 1 land away.","No: you would need two Presence in the same land.","Yes, but only because you have a Presence in land 7."],w:"River's Domain: your Presence in a Wetland counts as a Sacred Site. From Wetland 5, land 7 is within range 1."},
  {k:"def",q:"Land 7 has Defend 6. When it Ravages, the Town and the Explorer deal 3 Damage. What happens?",o:["The Damage drops to 0: no Blight, no Dahan hurt; then the 2 Dahan fight back.","Defend only protects the land: one Dahan is destroyed.","Defend 6 stops the Ravage: the Dahan don't fight back."],w:"Defend reduces the Damage done to the land and to the Dahan. The Ravage does happen: the Dahan fight back, even without taking Damage."},
  {k:"deg",q:"The 2 Dahan fight back with 4 Damage: you put 2 on the Town and 2 on the Explorer. Result?",o:["Both are destroyed, and the Town generates 1 Fear.","Both are destroyed, with no Fear: the Dahan struck, not a Spirit.","The Town is only Damaged: it needs 3 Damage."],w:"A destroyed Town generates 1 Fear, whether the Damage comes from a Power or from the Dahan."},
  {k:"pou",q:"Slow Power phase. Land 8 holds 1 Town and 1 Explorer. You play Wash Away on it: Push up to 3 Explorers / Towns. Where do they go?",o:["Each into a land adjacent to 8, your choice, not necessarily the same.","Both into the same adjacent land.","Anywhere within 1 land of your Presence."],w:"Push sends each piece into a land adjacent to the target, whichever you like."},
  {k:"ret",q:"Another Spirit Removes the City from land 2. How much Fear?",o:["None: Remove generates no Fear.","2: one City fewer on the island.","1: it isn't destroyed, so the Fear is reduced."],w:"Only a destroyed Town or City generates Fear. Removed, the City leaves without frightening anyone."}]},
c6:{t:"Over to you: Fear",h:"Solo game: the Fear Pool holds 4 markers. Fear: 1 per destroyed Town, 2 per destroyed City.",bravo:"All the Fear followed without a mistake.",
 b:{gen:["Each Fear moves one marker","peur"],car:["Empty Pool: a Fear card earned, the markers come back","peur"],qua:["An earned card waits for the next Invader phase","cartes-peur"],niv:["Apply the effect of the current Terror Level","cartes-peur"],vic:["A new level applies at once, with its victory","terreur"]},
 pas:[{k:"gen",q:"A Power destroys a City. How many markers are left in the Pool?",o:["1: the City generates 2 Fear, two markers move.","2: one marker per destroyed piece.","3: Fear only moves in the Invader phase."],w:"Each Fear generated moves one marker, right away. A destroyed City is 2 Fear."},
  {k:"car",q:"Then the Dahan, fighting back, destroy a Town. What happens?",o:["The last marker moves: you earn a Fear card, and the 4 markers return to the Pool.","The last marker moves; the Fear card arrives at the end of the turn.","Nothing more: the Pool is empty, further Fear is lost."],w:"When the Pool empties, the top card of the Fear deck goes to Earned Fear Cards, and the markers return to the Pool."},
  {k:"qua",q:"You earned that card during the Invader phase, while Ravaging. When do you resolve it?",o:["At the start of next turn's Invader phase.","Right away, before the Build.","At this turn's Time Passes."],w:"Fear cards are resolved at the start of the Invader phase, before the Ravage: this turn's has already gone by."},
  {k:"niv",q:"When you resolve it, it is Demoralized, and the Terror Level has risen to 2 in the meantime. Which effect do you apply?",o:["Defend 2 in all lands.","Defend 1 in all lands: the level when it was earned.","Defend 1, then Defend 2: the effects add up."],w:"Only the effect of the current Terror Level applies, at the moment you resolve the card."},
  {k:"vic",q:"Later, an earned Fear card reveals the Terror Level 3 divider. Two Towns and an Explorer remain, no City. What happens?",o:["You win at once: at level 3, no City left is enough.","You will win when the card is resolved.","You still have to destroy the two Towns."],w:"The new level and its victory condition apply as soon as the divider is revealed."}]},
ep:{t:"Final test: a turn, unaided",h:"",bravo:"No mistakes! You are ready to play.",revoir:"Test finished, and the course too: you can play. Each line marked ✗ opens the step to review; you can take the test again whenever you like.",
 b:{cr:["Growth: everything the option shows","croissance"],en:["Energy: the highest uncovered number","energie"],rl:["Fast before the Invaders","rapide-lent"],ex:["An Explorer is not a source for Exploring","explorer"],rv:["Ravage and Defend","defense"],ca:["Cascade: a single adjacent land","cascade"],pe:["A Fear card waits for the next Invader phase","cartes-peur"],in:["An “instead” threshold replaces the previous ones","inne"],ga:["After a Major Power, Forget a card","gagner-carte"],re:["The Reclaim Growth returns the whole discard","recuperer"]},
 pas:[{k:"cr",q:"Growth: you choose option 1, “Reclaim Cards · Gain a Power Card · Gain 1 Energy”. You only need your cards back. What do you do?",o:["All three: an option is done in full.","Only Reclaim: the rest is optional.","Reclaim, then another option for the Energy."],w:"The River chooses only one option, and does everything it shows."},
  {k:"en",q:"Start of a turn. You have 2 Energy left from the previous turn, and your Growth has just given you 1 more. How much Energy do you have after Gain Energy?",o:["6 Energy: the 3 you had, plus 3 for the highest number on the track.","11 Energy: you gain the sum of every uncovered number on the track.","4 Energy: the Energy from the previous turn is lost."],w:"Gain Energy gives only the highest uncovered number, 3. It adds to the Energy you already had, which carries over from turn to turn."},
  {k:"rl",q:"Land 7 is about to be Ravaged this turn. Which of these cards can act before the Ravage to protect it?",o:["Nature's Resilience: it is Fast.","Wash Away: it is Slow.","Either, if you pay for it early enough."],w:"Fast Powers resolve before the Invader phase, Slow ones after."},
  {k:"ex",q:"Explore in the Mountains. An Inland Mountain holds only an Explorer; no neighbouring land holds a Town or a City. Does an Explorer arrive there?",o:["No: an Explorer is not a source for Exploring.","Yes: the land already holds an Invader.","Yes, and it replaces the first one with a Town."],w:"A land is Explored if it holds or touches a Town or a City, or touches the Ocean. An Explorer doesn't count."},
  {k:"rv",q:"Ravage in a land with 1 City, 1 Explorer and 2 Dahan, under Defend 2. What happens, before the Dahan fight back?",o:["2 Damage get through: 1 Blight, and 1 Dahan destroyed.","Defend protects the Dahan, not the land: 1 Blight, no Dahan hurt.","4 Damage: 1 Blight and both Dahan destroyed."],w:"4 − 2 = 2 Damage, in full to the land and in full to the Dahan."},
  {k:"ca",q:"This Ravage adds a Blight to a land that already held one. What do you do?",o:["You add a Blight to a single adjacent land, of your choice.","A Blight in every adjacent land.","Nothing more."],w:"The cascade goes into a single adjacent land, the one you choose."},
  {k:"pe",q:"The Dahan fighting back earn you a Fear card. When do you resolve it?",o:["At the start of next turn's Invader phase.","Right away, during this Ravage.","In this turn's Slow Power phase."],w:"An earned Fear card waits for the next Invader phase."},
  {k:"in",q:"Slow Powers: you have 🟡🟡🟡 🔵🔵🔵🔵 ⚫. What does Massive Flooding do?",o:["Only 2 Damage to each Invader: the third threshold replaces the others.","All three thresholds, one after another.","The first two thresholds, the third being too costly."],w:"The third threshold says “instead”: it replaces the first two."},
  {k:"ga",q:"You gain a Major Power card. What happens next?",o:["You Forget one of your Power Cards.","Nothing: you add it to your hand.","You discard your hand."],w:"After a Major Power, you must Forget one of your Power Cards."},
  {k:"re",q:"Your hand is nearly empty and your discard holds 4 cards. You choose the Reclaim Cards Growth. How many do you take back?",o:["All 4: the whole discard returns to your hand.","Only one, of your choice.","As many as your Card Plays track allows."],w:"The Reclaim Cards Growth returns your whole discard."}]}
},
aide:`<h1>Reference sheet</h1>
<h2>The turn</h2>
<ol class="phases"><li><b>Spirit phase.</b> Growth (as many options as your panel says, each in full) · Gain Energy · Play cards and pay for them.</li>
<li><b>Fast Powers.</b> Cards and innate Powers; targets are chosen now.</li>
<li><b>Invader phase.</b> Blighted Island · Fear · Ravage · Build · Explore · the Invader cards slide left.</li>
<li><b>Slow Powers.</b> Cards and innate Powers; targets are chosen now.</li>
<li><b>Time Passes.</b> Played cards go to your discard pile; elements and Damage are cleared.</li></ol>
<h2>Don't forget</h2>
<ul class="quand"><li><b>When you play a card:</b> pay for it now, take its elements now, choose no target yet.</li>
<li><b>When the Fast phase ends:</b> a Fast Power you did not use is lost for the turn.</li>
<li><b>When Time Passes:</b> your unspent Energy stays with you.</li>
<li><b>When a land is Ravaged:</b> the same Damage hits the land (2 or more: 1 Blight) and the Dahan (2 destroy one); then every surviving Dahan deals 2 Damage.</li>
<li><b>When a Blight is added to a land:</b> one Presence of each Spirit there is destroyed; if the land already held a Blight, one more goes to one adjacent land.</li>
<li><b>When a Town or a City is destroyed:</b> 1 Fear for a Town, 2 for a City. Remove or Replace: no Fear.</li>
<li><b>When the Fear Pool empties:</b> a Fear card is earned, face down; the markers come back, leftover Fear moves at once.</li>
<li><b>When a card reveals a Terror Level divider:</b> the new level and its victory apply at once.</li>
<li><b>At the start of the Invader phase:</b> resolve earned Fear cards, in order, at the current Terror Level.</li>
<li><b>After gaining a Major Power:</b> Forget one of your Power Cards.</li></ul>
<h2>Acting on the island</h2>
<p><b>Damage</b>: to the Invaders in the target land, split as you like; it adds up within the turn. <b>Destroy</b>: Fear for a Town or a City. <b>Remove</b>, <b>Replace</b>: no Fear; a Replaced piece keeps its Damage.</p>
<p><b>Defend N</b>: Invader Damage to the land and the Dahan drops by N, all turn. <b>Gather</b>: from adjacent lands into the target. <b>Push</b>: from the target into adjacent lands, each piece where you like.</p>
<p><b>Range</b>: from one of your Presence. <b>Sacred Site</b>: a land with at least two of your Presence (for the River, any Presence in a Wetland). One land, one turn, one use; do as much as you can.</p>
<p><b>Innate Power</b>: thresholds met add up, except “instead”. <b>Gain a Power Card</b>: draw 4, keep 1 (first game: the next card of the Progression).</p>
<h2>The pieces</h2>
<p><b>Explorer</b>: 1 Health, 1 Damage. <b>Town</b>: 2 Health, 2 Damage. <b>City</b>: 3 Health, 3 Damage. <b>Dahan</b>: 2 Health, 2 Damage when fighting back.</p>
<p><b>Explore</b>: lands holding a Town or a City, or adjacent to a Town, a City or the Ocean. <b>Build</b>: lands holding Invaders; a City if more Towns than Cities, otherwise a Town.</p>
`
};
/*rap*/
/* questions du rappel « Avant de continuer » : générées par outils/site/rappels.py depuis outils/site/rappels/spirit-island.txt, ne pas modifier ici */
PARC.rap={
"croissance": {
"de": "ile",
"q": "Two lands on two different boards touch only at a corner. Are they adjacent?",
"o": [
"Yes: a corner is enough, even across two boards",
"No: they need a shared edge",
"Only if they are on the same board"
],
"a": 0,
"w": "Two lands are adjacent as soon as they touch, even at a corner, even across two boards."
},
"energie": {
"de": "esprit",
"q": "At the start of the game, where are the Presence tokens that are not on the island?",
"o": [
"On your two tracks, one per space, except the leftmost space of each",
"In the supply, next to your Spirit panel",
"On the Energy track only"
],
"a": 0,
"w": "The rest of your Presence covers both tracks, except the leftmost space of each."
},
"carte": {
"de": "ile",
"q": "A Power would have you Push a piece into the Ocean. Is that possible?",
"o": [
"No: the Ocean is not a land, nothing is ever placed there",
"Yes, if the land it leaves is Coastal",
"Yes, but the piece is then removed from play"
],
"a": 0,
"w": "The Ocean is not a land: nothing ever goes there."
},
"rapide-lent": {
"de": "croissance",
"q": "You add a Presence at range 1. Where is that range counted from?",
"o": [
"From a land where you already have Presence",
"From your Spirit's starting Wetland",
"From the track you take the token from"
],
"a": 0,
"w": "Range is counted from a land where you already have Presence."
},
"trois-cartes": {
"de": "energie",
"q": "At the end of the turn, you have 2 unspent Energy left. What happens to it?",
"o": [
"You keep it for next turn",
"It is lost when Time Passes",
"It goes back to your Energy track"
],
"a": 0,
"w": "Unspent Energy carries over from turn to turn."
},
"explorer": {
"de": "rapide-lent",
"q": "You skip the effect of a card you played and paid for. What do you keep?",
"o": [
"Its Elements, but not the Energy you paid",
"The Energy you paid, which is given back",
"Nothing: the card does not count as played"
],
"a": 0,
"w": "You may always skip a Power's effect: you keep its Elements, the Energy is not given back."
},
"construire": {
"de": "rapide-lent",
"q": "You did not use a Fast Power during the Fast phase. Can you use it in the Slow phase?",
"o": [
"No: it is lost for the turn",
"Yes: it waits for the next phase",
"Yes, by paying 1 more Energy"
],
"a": 0,
"w": "A Fast Power is used in the Fast phase, or not at all."
},
"ravager": {
"de": "trois-cartes",
"q": "In what order do the Invaders act during their phase?",
"o": [
"Ravage, then Build, then Explore",
"Explore, then Build, then Ravage",
"In whatever order the players choose"
],
"a": 0,
"w": "The Invader phase resolves Ravage, Build, Explore, then the cards slide left."
},
"riposte": {
"de": "explorer",
"q": "Explore: a land holds a City and also touches the Ocean. How many Explorers arrive?",
"o": [
"Just one",
"Two: one per reason",
"Three: the City counts double"
],
"a": 0,
"w": "Never more than 1 Explorer per land, even if several reasons add up."
},
"desolation": {
"de": "construire",
"q": "Build in a land holding an Explorer. What happens to the Explorer?",
"o": [
"It stays: the Town comes from the supply, in addition",
"It is replaced by the Town",
"It goes off to explore a neighbouring land"
],
"a": 0,
"w": "The new piece comes from the supply: nothing is replaced."
},
"cascade": {
"de": "riposte",
"q": "The Invaders Ravage a land where you have 2 Presence and no Dahan. What does your Presence do?",
"o": [
"Nothing: Presence does not fight back",
"2 Damage each",
"1 Damage each"
],
"a": 0,
"w": "Your Presence does not fight back: the Invaders do not attack Spirits."
},
"ile-desolee": {
"de": "ravager",
"q": "Ravage in a land with a single Explorer and one Dahan. What happens, before fighting back?",
"o": [
"1 Damage: no Blight, the Dahan is just Damaged",
"1 Blight, and the Dahan is destroyed",
"Nothing: a lone Explorer does not Ravage"
],
"a": 0,
"w": "It takes 2 Damage for a Blight and 2 to destroy a Dahan; 1 Damage only Damages the Dahan."
},
"degats": {
"de": "desolation",
"q": "Does the Blight placed on the island during setup destroy Presence?",
"o": [
"No: these effects only apply once the game has begun",
"Yes, one Presence per Spirit in the land",
"Yes, and it cascades"
],
"a": 0,
"w": "Setup Blight destroys nothing: the effects apply once the game has begun."
},
"defense": {
"de": "ile-desolee",
"q": "A Power has you Remove a Blight from the island. Where does it go?",
"o": [
"Back on the Blight space of the Invader board",
"Into the box",
"Into an adjacent land"
],
"a": 0,
"w": "A Blight removed from the island goes back to the Blight space."
},
"deplacer": {
"de": "ile-desolee",
"q": "Game with a Blight card. Its last Blight is taken. What do you do?",
"o": [
"You follow the card: either you lose, or you flip it to its Blighted Island side",
"You always lose",
"You refill the card from the box"
],
"a": 0,
"w": "When the Blight card is empty, you follow what it says: defeat, or flip it to its Blighted Island side."
},
"portee": {
"de": "degats",
"q": "Two Powers each deal 1 Damage to the same Town, in the same turn. What happens to it?",
"o": [
"It is destroyed: Damage adds up within the turn",
"It stays Damaged: each Power counts separately",
"It is destroyed next turn"
],
"a": 0,
"w": "Damage from several Powers adds up within a turn; a Town has 2 Health."
},
"principes": {
"de": "defense",
"q": "A land gets Defend 2, then Defend 3 from another Power. What Defend does it have?",
"o": [
"Defend 5: they add up",
"Defend 3: only the strongest",
"Defend 2: the first one"
],
"a": 0,
"w": "Several Defend effects in the same land add up."
},
"peur": {
"de": "deplacer",
"q": "A Power has you Gather 2 Dahan into the target land. Where can they come from?",
"o": [
"From lands adjacent to the target",
"From any land within range of your Presence",
"From the supply"
],
"a": 0,
"w": "Gather brings pieces into the target land from lands adjacent to it."
},
"cartes-peur": {
"de": "principes",
"q": "A Power says: “Invaders do not Build in target land.” For how long?",
"o": [
"This turn only",
"Until the end of the game",
"Until the next Build in that land, whenever it comes"
],
"a": 0,
"w": "An effect that changes nothing on the board lasts this turn only."
},
"terreur": {
"de": "portee",
"q": "You have 2 Presence in Sands 7. Is it a Sacred Site?",
"o": [
"Yes: a Sacred Site is a land with at least two of your Presence",
"No: only Wetlands can be Sacred Sites",
"No: it takes three"
],
"a": 0,
"w": "A Sacred Site is a land where you have at least two Presence; for the River, one is enough in a Wetland."
},
"inne": {
"de": "cartes-peur",
"q": "You earned two Fear cards this turn. In what order do you resolve them?",
"o": [
"In the order you earned them",
"In whatever order you like",
"The most recent first"
],
"a": 0,
"w": "Earned Fear cards are resolved one at a time, in the order they were earned."
},
"gagner-carte": {
"de": "terreur",
"q": "You earn the last card of the Fear deck. What happens?",
"o": [
"You win the game, whatever the state of the island",
"You reshuffle the Fear discard",
"The Terror Level goes back to 1"
],
"a": 0,
"w": "Earning the last Fear card reveals “Victory”: you win."
},
"recuperer": {
"de": "terreur",
"q": "An earned Fear card reveals a Terror Level divider. Where do you put it?",
"o": [
"Over the current Terror Level",
"Under the Fear deck",
"In the Fear discard"
],
"a": 0,
"w": "The revealed divider goes over the current Terror Level: the new level applies at once."
},
"temps": {
"de": "inne",
"q": "Your Elements meet a threshold of your Innate Power that you would rather avoid. What can you do?",
"o": [
"Act as if you had fewer Elements",
"Nothing: a threshold met always applies",
"Discard a card to lose its Elements"
],
"a": 0,
"w": "You may always act as if you had fewer Elements, to avoid a threshold."
}
};
/*/rap*/
