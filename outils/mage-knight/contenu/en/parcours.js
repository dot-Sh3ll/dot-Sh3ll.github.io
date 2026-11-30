/* ---------- learning path (lot 3, 30/11/2026): chapters, titles, position in the turn, pitfalls, added rule points and new questions.
   The original rule points, questions and mini-games stay in chapitres.js and ateliers.js; STEPS (page.html) redistributes them by rank.
   e[id] = {t: title, pos: position in the turn, p: [[tempting mistake, refutation]], r: [added rule points]} ; q = new questions. ---------- */
const PARC={
chap:["The frame","Your first turn","Your first combat","Taking Damage and recovering","The rhythm of the game","Tougher enemies","The world","Cities and the end of the game"],
hors:["Off the path · Setup and game modes","Off the path · Expansions","Off the path · Glossary"],
ui:{eye:"Chapter {n} of {N} · {c} · step {k} of {m}",pos:"In the game",piege:"Pitfall",ref:"For reference",
 prog:(n,N)=>n+" of "+N+" chapters completed",
 mini:"Mini-game",minis:"Mini-games",reussi:n=>"solved",plateau:"This case is played on the board below: instructions on the left, cards at the bottom.",
 verifier:"Check",exact:"Exact.",non:"Not quite.",prec:"Previous step",suiv:"Next step",libre:"Start a free game",fin:"End of the path: time to practise."},
e:{
"but":{t:"The goal of the game",pos:"Before the game"},
"devant-vous":{t:"What you have in front of you",pos:"Before your first turn"},
"jouer-cartes":{t:"Playing your cards",pos:"Your turn, at any time"},
"mana-source":{t:"Mana from the Source",pos:"Your turn, at any time",p:[
 ["Two stronger effects this turn: you take two dice from the Source.","No. Only one Source die per turn; the other mana must come from a Crystal, a token or an effect."]]},
"se-deplacer":{t:"Moving and exploring",pos:"Your turn: Movement"},
"interagir":{t:"Interacting: recruiting at the Village",pos:"Your turn: the action"},
"le-tour":{t:"The turn, from start to finish",pos:"Your turn: Movement, action, end of turn",p:[
 ["You have 2 Move points left after recruiting: might as well advance one space.","No. All Movement happens before the action; after it, no more moving."],
 ["You hold 7 cards with a Hand Limit of 5: you should discard 2.","No. The Hand Limit never forces a discard: with that many cards or more, you simply don't draw."],
 ["Your hand is perfect: you pass your turn without playing anything, to keep it.","Not allowed. Every turn, you must play or discard at least one card."]]},
"ennemis-errants":{t:"Rampaging enemies: challenging and provoking them",pos:"Your turn: from Movement to the action",r:[
 "Challenging a rampaging enemy: from a space adjacent to its own, you attack it. It is your action for the turn.",
 "Provoking it: moving directly from one space next to it to another space next to it provokes it. It attacks and your Movement stops."],p:[
 ["Orc Marauders stand beside your route: as long as you don't enter their space, nothing happens.","Wrong. Moving from one space next to them to another space next to them provokes them. Exploring from a space next to them, however, does not."]]},
"attaquer":{t:"Attacking: phases 1 and 4",pos:"Combat: phase 1, Ranged and Siege, and phase 4, Attack",p:[
 ["Armor 5: 3 points in phase 1, then 3 in phase 4, that makes 6.","No. You must reach the Armor in a single attack: nothing carries over from one phase to the next, or from one turn to the next."],
 ["Your Ranged Attack is 1 point short: a sideways card will make up the difference.","No. A sideways card always gives one physical point, never Ranged Attack or Siege. It will only count in phase 4."]]},
"parer":{t:"Blocking: all or nothing",pos:"Combat: phase 2, Block",p:[
 ["Block 3 against Attack 4: you would only take 1 Damage.","No. Block is all or nothing: you must match or exceed the Attack, otherwise it reduces nothing and you take the 4 Damage."]]},
"encaisser":{t:"Taking Damage: from Damage to Wounds",pos:"Combat: phase 3, Damage",p:[
 ["5 Damage against Armor 2: 3 would be left.","No. Armor is not subtracted: each Armor step, even incomplete, gives one Wound card. 5 Damage against Armor 2 makes 3 Wounds."]]},
"apres-combat":{t:"After the combat",pos:"Your turn: after the four phases",p:[
 ["The Orcs are defeated: your Hero takes their space.","No. Defeating a rampaging enemy does not move you onto its space: you stay where you are."]]},
"se-reposer":{t:"Resting",pos:"Your turn: Rest, instead of Movement and action",p:[
 ["Resting heals: the discarded Wounds are gone.","No. They go to your discard pile and will come back at the next shuffle. Only Healing and the Magical Glade remove a Wound for good."]]},
"se-soigner":{t:"Healing",pos:"Your turn, at any time except in combat",r:[
 "Starting your turn on a Magical Glade also gives a gold mana token, black at Night."]},
"unites-activer":{t:"Your Units: activating them",pos:"Your turn, at any time",p:[
 ["Your Peasants are Spent: they can do nothing more for you in this combat.","They can. A Spent Unit can still absorb Damage. It is a Wounded Unit that can neither act nor absorb."]]},
"unite-encaisse":{t:"A Unit takes the Damage",pos:"Combat: phase 3, Damage"},
"unite-resistante":{t:"A Resistant Unit",pos:"Combat: phase 3, Damage"},
"jetons-cristaux":{t:"Tokens and Crystals",pos:"Your turn, at any time"},
"niveaux":{t:"Levelling up",pos:"Your turn: end of turn",p:[
 ["The card you gain goes to your discard pile, as in other deck-building games.","No. Any newly gained card goes on top of your Deck, not in your discard pile or your hand."]]},
"fin-du-tour":{t:"The end of the turn, in full",pos:"Your turn: end of turn",p:[
 ["End of turn: you discard, you draw, next player.","There are eight steps, in order, and nothing on the table reminds you of them. The die to reroll, the Mine or Glade, combat rewards and the Level come before the draw."]]},
"fin-de-manche":{t:"The end of the Round",pos:"At the start of your turn, Deck empty",p:[
 ["Your Deck is empty: you shuffle your discard pile to keep drawing.","No. The discard pile is never reshuffled during a Round: you must wait for the next Round."],
 ["You play your turn, then announce the end of the Round.","No. The announcement replaces your whole turn, end of turn included: no Mine, no Magical Glade that turn."]]},
"nouvelle-manche":{t:"A new Round",pos:"Between two Rounds"},
"nuit":{t:"What Night changes",pos:"A whole Night Round",p:[
 ["At Night, black mana replaces any colour, like gold by Day.","No. Black isn't a wildcard: it is mainly used for the stronger effect of Spells. And gold can't be used at Night, wherever it comes from."]]},
"vif-brutal":{t:"Swift and Brutal",pos:"Combat: phase 2, Block, and phase 3, Damage",p:[
 ["Swift and Brutal both double the Attack: same thing.","No. Swift doubles it only for Blocking, Brutal only for Damage."]]},
"toxique":{t:"Poison, Paralyze, Summon",pos:"Combat: phase 2, Block, and phase 3, Damage"},
"feu-glace":{t:"Fire and Ice: blocking",pos:"Combat: phase 2, Block"},
"resistances":{t:"Resistances: attacking",pos:"Combat: phases 1 and 4",p:[
 ["\"Attack 4\" on a red card: that is a Fire Attack.","No. A card's colour doesn't make the element: \"Attack 4\" on a red card is still physical."]]},
"groupe-attaquer":{t:"Several enemies: attacking",pos:"Combat: phases 1 and 4",p:[
 ["You target two enemies at once to save time.","Check their abilities first: a single Resistance reduces all your Attacks of that type, and a single Fortified forbids Ranged Attacks in the first phase. Splitting your attacks avoids these penalties."]]},
"groupe-parer":{t:"Several enemies: blocking, taking Damage",pos:"Combat: phase 2, Block, and phase 3, Damage",p:[
 ["Two enemies with Attack 3 and 4: a Block of 7 stops them both.","No. You block one enemy at a time, never a group Block: here you need a Block of 3 and another of 4."],
 ["Two unblocked attacks: you add up the Damage, then count the Wounds.","No. Each attack is turned into Wounds separately. With Armor 4, attacks of 3 and 5 make 1 + 2 = 3 Wounds, not 8 ÷ 4 = 2."]]},
"assaut":{t:"Assaulting a Keep",pos:"Your turn: from Movement to the action",p:[
 ["The garrison token doesn't show the Fortified ability: your Ranged Attack gets through.","No. Defenders of a fortified site are always Fortified: in the first phase, only Siege hits them. If they also have the Fortified ability, they are untouchable in that phase."],
 ["The Keep is yours: you recruit there straight away.","Not this turn. Your action for the turn was the combat: come back and interact on a later turn."],
 ["Failed assault: that is a Forced Withdrawal, so a Wound.","No. You go back to the space you entered from, with no Wound. The Reputation lost on entering, however, stays lost."]]},
"tour-de-mage":{t:"The Mage Tower",pos:"Your turn: the action"},
"lancer-sort":{t:"Casting a Spell",pos:"Your turn, at any time",p:[
 ["A Spell's basic effect is free, like an Action card's.","No. Even a Spell's basic effect costs one mana of its colour. The stronger effect also requires one black mana."]]},
"village-monastere":{t:"Village and Monastery",pos:"Your turn: the action, and outside your turn"},
"site-aventures":{t:"Entering an adventure site",pos:"Your turn: the action"},
"antre-donjon":{t:"Monster Den and Dungeon",pos:"Your turn: the action",p:[
 ["Monster Den or Dungeon: a brown monster either way, so the same rules.","No. In a Dungeon, your Units stay outside and Night rules apply; after a failure, its token is discarded. In a Monster Den, the undefeated enemy stays in place, face up."]]},
"ruines-artefacts":{t:"Ruins and Artifacts",pos:"Your turn: the action, then end of turn"},
"cite-assaut":{t:"Besieging a City",pos:"Your turn: from Movement to the action"},
"cite-conquise":{t:"In a conquered City",pos:"Your turn: the action, then end of turn"},
"score":{t:"End of the game and scoring",pos:"End of the game"},
"preparer":{t:"Setting up a game",pos:"Setup"},
"fantome":{t:"Playing solo: the Dummy player",pos:"Solo and co-op"},
"legion-ennemis":{p:[
 ["In a group, everything is shared: one enemy's Elusive applies to its neighbours.","No. Only Resistances and Fortification extend to the group. Elusive, Defend or Arcane Immunity stay with each enemy."]]}
},
q:{
"passer":{q:"You hold 5 good cards and have nothing useful to do this turn. Can you pass and keep your whole hand?",o:["Yes, you are never forced to play","No: you must play or discard at least one card","Yes, but only by Resting"],a:1,why:"Every turn, you must play or discard at least one card. Even a Rest requires discarding one."},
"reste":{q:"You have just recruited at the Village: three Move cards played, then Promise for its stronger effect with a Source die. Rage is left in your hand. What do you do at the end of the turn?",o:["I discard the four played cards, keep Rage and draw up to my Limit; the die is rerolled","I discard my whole hand and draw 5 cards","Nothing: the turn ends with the action"],a:0,why:"Played cards go to the discard pile, the others stay in hand, then you draw up to your Hand Limit. The die taken from the Source is rerolled."},
"parade-seuil":{q:"You play Block 4 against an Attack of 4.",o:["The attack is blocked","You are 1 point short: you must exceed the Attack","You take half the Damage"],a:0,why:"Matching the enemy Attack is enough. With Block 3, nothing would have been reduced."},
"tranches":{q:"Your Hero, Armor 2, takes 5 Damage. How many Wound cards do you receive?",o:["2","3","5"],a:1,why:"One Wound per Armor step, rounded up: 2 + 2 + 1, so 3 Wounds."},
"soin":{q:"You play a card that gives Healing 2, then attack Orcs without having used those points. What happens to them?",o:["They can be used during the combat","They are lost as soon as the combat starts","They stay available until the end of the turn"],a:1,why:"Unused Healing points are lost as soon as a combat starts, and no Healing can be played during a combat."},
"epuisee":{q:"Your Peasants are Spent, but not Wounded. An enemy deals Damage to you.",o:["They can still absorb it","They can do nothing more until the next Round","They absorb it, but are destroyed"],a:0,why:"A Spent Unit can still absorb Damage. Wounded, it could neither act nor absorb."},
"carte-gagnee":{q:"Level 2: you choose an Advanced Action from the Offer. Where do you put it?",o:["In my discard pile","On top of my Deck","In my hand"],a:1,why:"Any newly gained card goes on top of your Deck."},
"fin-ordre":{q:"You end your turn on a Mine, after a combat that changes your Level. In what order?",o:["The Mine, then combat rewards, then the Level, then the draw","The draw, then the Level, then the Mine","The Level, then the Mine, then the draw"],a:0,why:"In order: dice rerolled, any Forced Withdrawal, tokens and played cards put away, Mine or Glade, combat rewards, Level, free discard, draw."},
"noir-joker":{q:"It is Night. Can a black die pay for the stronger effect of a green Action card?",o:["Yes, black is the wildcard of the Night","No: black isn't a wildcard","Yes, but only with a black Crystal"],a:1,why:"Black isn't a wildcard: at Night, it is mainly used for the stronger effect of Spells. And there are no black Crystals."},
"couleur-element":{q:"Rage, a red card, gives \"Attack 4\" as its stronger effect. The enemy resists Fire. Is your Attack reduced?",o:["Yes, halved: the card is red","No: this Attack is physical","Yes, it is cancelled"],a:1,why:"A card's colour doesn't make the element: \"Attack 4\" on a red card is still physical."},
"conquete-interaction":{q:"You have just conquered a Keep. Can you recruit there this turn?",o:["Yes, it is mine","No: my action for the turn was the combat","Yes, by losing 1 Reputation"],a:1,why:"One action per turn, and it was the combat. You can interact there on a later turn."},
"score":{q:"End of the game: you have 2 Spells, 1 Artifact, 3 Advanced Actions and 4 Crystals. How many points for these lines of the Scoring card?",o:["9","11","13"],a:1,why:"2 points per Spell or Artifact (6), 1 per Advanced Action (3), 1 per pair of Crystals (2)."}
}};
