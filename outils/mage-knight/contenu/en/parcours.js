/* ---------- learning path (lot 3, 30/11/2026): chapters, titles, position in the turn, pitfalls, added rule points and new questions.
   The original rule points, questions and mini-games stay in chapitres.js and ateliers.js; STEPS (page.html) redistributes them by rank.
   e[id] = {t: title, pos: position in the turn, p: [[tempting mistake, refutation]], r: [added rule points]} ; q = new questions. ---------- */
const PARC={
chap:["The frame","Your first turn","Your first combat","Taking Damage and recovering","The rhythm of the game","Tougher enemies","The world","Cities and the end of the game"],
hors:["Off the path · Setup and game modes","Off the path · Expansions","Off the path · Glossary"],
ui:{facult:"optional",assez:"Result: {n} out of {t} with no mistake. This step is finished. The lines marked ✗ are worth reviewing. You can try again whenever you like.",court:"Result: {n} out of {t} with no mistake. Look at the lines marked ✗, then try again: you need at least {m} out of {t} to finish this step.",quiz:"Quiz",simRes:"Attack simulator against a Resistant enemy",br:"Good habit",brs:"Good habits",eye:"Chapter {n} of {N} · {c} · step {k} of {m}",pos:"In the game",piege:"Pitfall",ref:"For reference",
 prog:(n,N)=>n+" of "+N+" chapters completed",
 mini:"Mini-game",minis:"Mini-games",reussi:n=>"solved",plateau:"This case is played on the board below: instructions on the left, cards at the bottom.",
 verifier:"Check",exact:"Exact.",non:"Not quite.",prec:"Previous step",suiv:"Next step",libre:"Start a free game",fin:"End of the path: time to practise."},
e:{
"but":{t:"The goal of the game",pos:"Before the game"},
"devant-vous":{t:"What you have in front of you",pos:"Before your first turn"},
"jouer-cartes":{t:"Playing your cards",pos:"Your turn, at any time"},
"mana-source":{t:"Mana from the Source",pos:"Your turn, at any time",p:[
 ["Two stronger effects this turn: you take two dice from the Source.","Only one Source die per turn. Any other mana must come from a Crystal, a token or an effect."]]},
"se-deplacer":{t:"Moving and exploring",pos:"Your turn: Movement"},
"interagir":{t:"Interacting: recruiting at the Village",pos:"Your turn: the action"},
"le-tour":{t:"The turn, from start to finish",pos:"Your turn: Movement, action, end of turn",p:[
 ["You have 2 Move points left after recruiting: might as well advance one space.","All Movement happens before the action. After it, no more moving."],
 ["You hold 7 cards with a Hand Limit of 5: you should discard 2.","The Hand Limit never forces a discard: with that many cards or more, you simply don't draw."],
 ["Your hand is perfect: you pass your turn without playing anything, to keep it.","Every turn, you must play or discard at least one card."]]},
"ennemis-errants":{t:"Rampaging enemies: challenging and provoking them",pos:"Your turn: from Movement to the action",r:[
 "Challenging a rampaging enemy: from a space adjacent to its own, you attack it. It is your action for the turn.",
 "Provoking it: moving directly from one space next to it to another space next to it provokes it. It attacks and your Movement stops."],p:[
 ["Orc Marauders stand beside your route: as long as you don't enter their space, nothing happens.","Moving from one space next to a rampaging enemy to another space next to it provokes it. Exploring from a space next to it, however, does not."]]},
"attaquer":{t:"Attacking: phases 1 and 4",pos:"Combat: phase 1, Ranged and Siege, and phase 4, Attack",p:[
 ["Your Ranged Attack is 1 point short: a sideways card will make up the difference.","A sideways card always gives one physical point, never Ranged Attack or Siege. It only counts in phase 4."]]},
"parer":{t:"Blocking: all or nothing",pos:"Combat: phase 2, Block",p:[
 ["Block 3 against Attack 4: you would only take 1 Damage.","Block is all or nothing: you must match or exceed the Attack. Block 3 against Attack 4 reduces nothing: you take the 4 Damage."]]},
"encaisser":{t:"Taking Damage: from Damage to Wounds",pos:"Combat: phase 3, Damage",p:[
 ["5 Damage against Armor 2: 3 would be left.","Each Armor step, even incomplete, gives one Wound card: 5 Damage against Armor 2 makes 3 Wounds."]]},
"apres-combat":{t:"After the combat",pos:"Your turn: after the four phases",p:[]},
"se-reposer":{t:"Resting",pos:"Your turn: Rest, instead of Movement and action",p:[
 ["Resting heals: the discarded Wounds are gone.","Wounds discarded while Resting go to your discard pile and will come back at the next shuffle. Only Healing and the Magical Glade remove a Wound for good."]]},
"se-soigner":{t:"Healing",pos:"Your turn, at any time except in combat",r:[
 "Starting your turn on a Magical Glade also gives a gold mana token, black at Night."]},
"unites-activer":{t:"Your Units: activating them",pos:"Your turn, at any time",p:[
 ["Your Peasants are Spent: they can do nothing more for you in this combat.","A Spent Unit can still absorb Damage. It is a Wounded Unit that can neither act nor absorb."]]},
"unite-encaisse":{t:"A Unit takes the Damage",pos:"Combat: phase 3, Damage"},
"unite-resistante":{t:"A Resistant Unit",pos:"Combat: phase 3, Damage"},
"jetons-cristaux":{t:"Tokens and Crystals",pos:"Your turn, at any time"},
"niveaux":{t:"Levelling up",pos:"Your turn: end of turn",p:[
 ["The card you gain goes to your discard pile, as in other deck-building games.","Any newly gained card goes on top of your Deck, not in your discard pile or your hand."]]},
"fin-du-tour":{t:"The end of the turn, in full",pos:"Your turn: end of turn",p:[
 ["End of turn: you discard, you draw, next player.","The end of turn has eight steps, in order, and nothing on the table reminds you of them. The die to reroll, the Mine or Glade, combat rewards and the Level come before the draw."]]},
"fin-de-manche":{t:"The end of the Round",pos:"At the start of your turn, Deck empty",p:[
 ["Your Deck is empty: you shuffle your discard pile to keep drawing.","The discard pile is never reshuffled during a Round: with an empty Deck, you must wait for the next Round."],
 ["You play your turn, then announce the end of the Round.","Announcing the end of the Round replaces your whole turn, end of turn included: no Mine, no Magical Glade that turn."]]},
"nouvelle-manche":{t:"A new Round",pos:"Between two Rounds"},
"nuit":{t:"What Night changes",pos:"A whole Night Round",p:[
 ["At Night, black mana replaces any colour, like gold by Day.","At Night, black mana is mainly used for the stronger effect of Spells: it replaces no colour. And gold can't be used at Night, wherever it comes from."]]},
"vif-brutal":{t:"Swift and Brutal",pos:"Combat: phase 2, Block, and phase 3, Damage",p:[
 ["Swift and Brutal both double the Attack: same thing.","Swift doubles the Attack only for Blocking, Brutal only for Damage."]]},
"toxique":{t:"Poison, Paralyze, Summon",pos:"Combat: phase 2, Block, and phase 3, Damage"},
"feu-glace":{t:"Fire and Ice: blocking",pos:"Combat: phase 2, Block"},
"resistances":{t:"Resistances: attacking",pos:"Combat: phases 1 and 4",p:[
 ["\"Attack 4\" on a red card: that is a Fire Attack.","An \"Attack 4\" with no element named is physical, whatever the card's colour: on a red card, it is still physical."]]},
"groupe-attaquer":{t:"Several enemies: attacking",pos:"Combat: phases 1 and 4",
 r:["<b>Why group:</b> your Attacks add up against the total of their Armor, and a card is used only once. With Attack 5 and Attack 2 against Armor 4 and 3, two separate attacks fail (2 beats neither Armor), but one grouped attack of 7 matches 4 + 3: both enemies fall. <b>Why split:</b> a group is defeated whole or not at all. On its own, one enemy can fall even if you cannot beat both."],
 p:[
 ["You always target the whole group at once, out of habit.","Before targeting a group, check each enemy's abilities: a single Resistance reduces all your Attacks of that type, and a single Fortified forbids Ranged Attacks in the first phase. Splitting your attacks avoids these penalties."]]},
"groupe-parer":{t:"Several enemies: blocking, taking Damage",pos:"Combat: phase 2, Block, and phase 3, Damage",p:[
 ["Two enemies with Attack 3 and 4: a Block of 7 stops them both.","You block one enemy at a time, never a group Block: against two enemies with Attack 3 and 4, you need a Block of 3 and another of 4."],
 ["Two unblocked attacks: you add up the Damage, then count the Wounds.","Each unblocked attack is turned into Wounds separately. With Armor 4, attacks of 3 and 5 make 1 + 2 = 3 Wounds."]]},
"assaut":{t:"Assaulting a Keep",pos:"Your turn: from Movement to the action",p:[
 ["The garrison token doesn't show the Fortified ability: your Ranged Attack gets through.","Defenders of a fortified site are always Fortified, even without the ability on their token: in the first phase, only Siege hits them. If they also have the Fortified ability, they are untouchable in that phase."],
 ["The Keep is yours: you recruit there straight away.","Keep conquered: your action for the turn was the combat. Come back to recruit there on a later turn."],
 ["Failed assault: that is a Forced Withdrawal, so a Wound.","Failed assault: you go back to the space you entered from, with no Wound. The Reputation lost on entering stays lost."]]},
"tour-de-mage":{t:"The Mage Tower",pos:"Your turn: the action"},
"lancer-sort":{t:"Casting a Spell",pos:"Your turn, at any time",p:[
 ["A Spell's basic effect is free, like an Action card's.","Even a Spell's basic effect costs one mana of its colour. The stronger effect also requires one black mana."]]},
"village-monastere":{t:"Village and Monastery",pos:"Your turn: the action, and outside your turn"},
"site-aventures":{t:"Entering an adventure site",pos:"Your turn: the action"},
"antre-donjon":{t:"Monster Den and Dungeon",pos:"Your turn: the action",p:[
 ["Monster Den or Dungeon: a brown monster either way, so the same rules.","In a Dungeon, your Units stay outside and Night rules apply. After a failure, its token is discarded. In a Monster Den, the undefeated enemy stays in place, face up."]]},
"ruines-artefacts":{t:"Ruins and Artifacts",pos:"Your turn: the action, then end of turn"},
"cite-assaut":{t:"Besieging a City",pos:"Your turn: from Movement to the action"},
"cite-conquise":{t:"In a conquered City",pos:"Your turn: the action, then end of turn"},
"score":{t:"End of the game and scoring",pos:"End of the game"},
"preparer":{t:"Setting up a game",pos:"Setup"},
"fantome":{t:"Playing solo: the Dummy player",pos:"Solo and co-op"},
"legion-ennemis":{p:[
 ["In a group, everything is shared: one enemy's Elusive applies to its neighbours.","In a group, only Resistances and Fortification extend to all. Elusive, Defend or Arcane Immunity stay with each enemy."]]}
},
q:{
"passer":{q:"You hold 5 good cards and have nothing useful to do this turn. Can you pass and keep your whole hand?",o:["Yes, you are never forced to play","No: you must play or discard at least one card","Yes, but only by Resting"],a:1,why:"Every turn, you must play or discard at least one card. Even a Rest requires discarding one."},
"reste":{q:"You have just recruited at the Village: three Move cards played, then Promise for its stronger effect with a Source die. Rage is left in your hand. What do you do at the end of the turn?",o:["I discard the four played cards, keep Rage and draw up to my Limit, the die is rerolled","I discard my whole hand and draw 5 cards","Nothing: the turn ends with the action"],a:0,why:"Played cards go to the discard pile, the others stay in hand, then you draw up to your Hand Limit. The die taken from the Source is rerolled."},
"parade-seuil":{q:"You play Block 4 against an Attack of 4.",o:["The attack is blocked","You are 1 point short: you must exceed the Attack","You take half the Damage"],a:0,why:"Matching the enemy Attack is enough. With Block 3, nothing would have been reduced."},
"tranches":{q:"Your Hero, Armor 2, takes 5 Damage. How many Wound cards do you receive?",o:["2","3","5"],a:1,why:"One Wound per Armor step, rounded up: 2 + 2 + 1, so 3 Wounds."},
"soin":{q:"You play a card that gives Healing 2, then attack Orcs without having used those points. What happens to them?",o:["They can be used during the combat","They are lost as soon as the combat starts","They stay available until the end of the turn"],a:1,why:"Unused Healing points are lost as soon as a combat starts, and no Healing can be played during a combat."},
"resist-7":{q:"One of your Units, Ready and not Wounded, has Armor 4 and Physical Resistance. An unblocked enemy deals 7 physical Damage, and you assign it to this Unit. What happens?",o:["It absorbs 4 Damage without being Wounded. The remaining 3 go to your Hero","It absorbs 4 Damage without being Wounded, then it is Wounded and absorbs the remaining 3: your Hero takes nothing","It is Wounded and absorbs 4 Damage. The remaining 3 go to your Hero"],a:1,why:"Resistant to the attack, it first absorbs its Armor, 4, without being Wounded. 3 Damage remain: it is then Wounded and absorbs its Armor a second time, which covers the 3."},
"resist-4":{q:"In another combat, this same Unit, Ready and not Wounded, is assigned a physical attack of 4 Damage. What happens?",o:["It is Wounded and absorbs the 4 Damage","It only absorbs 2 Damage: Resistance halves it","It absorbs the 4 Damage without being Wounded"],a:2,why:"Its Armor of 4 is enough: Resistant to the attack, it absorbs it without being Wounded, and nothing remains. It can't absorb any more during this combat. Halving is what enemy Resistance does to your Attacks."},
"cite-bonus":{q:"A City is conquered. You placed 2 Shields on it, another player 3: they are the Lord. This turn, you interact in the City and end your turn there. What does it give you?",o:["+1 Influence for this interaction, and nothing else: the other bonuses are the Lord's","+2 Influence for this interaction (1 per Shield), and a Hand Limit of +1 for your end-of-turn draw","+2 Influence for this interaction, and a Hand Limit of +2, like the Lord"],a:1,why:"Each Shield you placed on the City gives you +1 Influence when you interact there: 2 here. Ending your turn in or next to a City where you have a Shield raises your Hand Limit by 1. Only the Lord gets +2."},
"epuisee":{q:"Your Peasants are Spent, but not Wounded. An enemy deals Damage to you.",o:["They can still absorb it","They can do nothing more until the next Round","They absorb it, but are destroyed"],a:0,why:"A Spent Unit can still absorb Damage. Wounded, it could neither act nor absorb."},
"carte-gagnee":{q:"Level 2: you choose an Advanced Action from the Offer. Where do you put it?",o:["In my discard pile","On top of my Deck","In my hand"],a:1,why:"Any newly gained card goes on top of your Deck."},
"fin-ordre":{q:"You end your turn on a Mine, after a combat that changes your Level. In what order?",o:["The Mine, then combat rewards, then the Level, then the draw","The draw, then the Level, then the Mine","The Level, then the Mine, then the draw"],a:0,why:"In order: dice rerolled, any Forced Withdrawal, tokens and played cards put away, Mine or Glade, combat rewards, Level, free discard, draw."},
"noir-joker":{q:"It is Night. Can a black die pay for the stronger effect of a green Action card?",o:["Yes, black is the wildcard of the Night","No: black isn't a wildcard","Yes, but only with a black Crystal"],a:1,why:"Black isn't a wildcard: at Night, it is mainly used for the stronger effect of Spells. And there are no black Crystals."},
"couleur-element":{q:"Rage, a red card, gives \"Attack 4\" as its stronger effect. The enemy resists Fire. Is your Attack reduced?",o:["Yes, halved: the card is red","No: this Attack is physical","Yes, it is cancelled"],a:1,why:"A card's colour doesn't make the element: \"Attack 4\" on a red card is still physical."},
"conquete-interaction":{q:"You have just conquered a Keep. Can you recruit there this turn?",o:["Yes, it is mine","No: my action for the turn was the combat","Yes, by losing 1 Reputation"],a:1,why:"One action per turn, and it was the combat. You can interact there on a later turn."},
"score":{q:"End of the game: you have 2 Spells, 1 Artifact, 3 Advanced Actions and 4 Crystals. How many points for these lines of the Scoring card?",o:["9","11","13"],a:1,why:"2 points per Spell or Artifact (6), 1 per Advanced Action (3), 1 per pair of Crystals (2)."}
}};
/* ---------- release 2 (01/12/2026): turn shown, combat shown, first turn on your own ---------- */
Object.assign(PARC.e,{
"tour-montre":{t:"A full turn shown",pos:"Your turn, from start to finish"},
"premier-tour-seul":{t:"Over to you: your first turn",pos:"Your turn, from start to finish"},
"combat-montre":{t:"A full combat shown",pos:"Combat: the four phases"}});
PARC.q.ordre={q:"In what order is a Regular Turn played?",o:["Movement, then a single action, then the end of the turn","An action, then Movement, then the end of the turn","Movement and actions, in any order you like"],a:0,why:"All Movement happens before the action, and there is only one action per turn."};
PARC.tm={leg:"H: your Hero.",bless:"Wound",blessT:"Unplayable. It takes up a place in your hand.",ex:"Worked example",titre:"A full turn shown",etape:"Moment {n} of {m}",etapeR:"Step {n} of {m}",dec:"Decision {n} of {m}",mvt:"Move",inf:"Influence",source:"Source",dePris:"white die taken",deRelance:"die rerolled",deLibre:"white die",unite:"Unit",main:"In hand",jouees:"Played",pioche:"4 new cards",regle:"Rule:",prec:"Previous",suiv:"Next",
 lieux:["Portal","Plains","Village"],alt:"A row of four spaces: the Portal, two Plains, the Village.",
 pas:[{t:"First Round, by Day. You are on the Portal with 5 cards in hand. A Village is three Plains spaces away. Your goal this turn: recruit Peasants there. Move the example forward with \"Next\"."},
 {t:"You play March, Stamina and Swiftness for their basic effect: Move 2 each, so 6 points.",r:"Effects of the same kind add up: play as many cards as you like."},
 {t:"You enter the first Plains: 2 points. 4 are left.",r:"Entering a space costs Move points depending on its terrain. Plains cost 2."},
 {t:"Second Plains: 2 points. 2 are left.",r:"You can play new cards along the way."},
 {t:"The Village: 2 points. Your Movement is over: what comes next is your action.",r:"Regular Turn: an optional Movement, then a single action. No more Movement after the action."},
 {t:"Your action: interacting with the Village. You play Promise for its stronger effect, paid with the white die from the Source: Influence 4.",r:"The stronger effect costs one mana of the card's colour. Source: only one die per turn."},
 {t:"Peasants cost 4 Influence: you recruit them. They take your only Command token and are Ready straight away.",r:"Recruiting: the site's icon must appear on the Unit card, you pay its cost and you need a free Command token."},
 {t:"End of the turn. The white die is rerolled. The four played cards go to the discard pile, Rage stays in hand, and you draw 4 cards to get back to 5.",r:"At the end of the turn, played cards go to the discard pile, the others stay in hand, then you draw up to your Hand Limit."},
 {t:"That is a whole turn: Movement first, then a single action, then the end of the turn. The next steps go over each moment in detail."}]};
PARC.cm={titre:"A full combat shown",phases:["Ranged and Siege","Block","Damage","Attack"],armure:"Armor",attaque:"Attack",vaincus:"Defeated",pares:"Attack blocked",gloire:"Fame",rep:"Reputation",
 pas:[{t:"Prowlers, Orc Marauders, are camped on the next space: Armor 3, Attack 4. You challenge them: it is your action for the turn. In hand: Rage, Rage, Determination, Swiftness, March. The Source shows a red, a green and a blue die.",r:"Challenging a rampaging enemy: from a space adjacent to its own, you attack it. It is your action for the turn."},
 {t:"Phase 1, Ranged and Siege. Swiftness's stronger effect would give Ranged Attack 3, but it needs white mana and the Source shows none. Nothing to play: you move on to the next phase.",r:"Phase 1: only Ranged and Siege Attacks count. Defeating the enemy here spares you its counterattack."},
 {t:"Phase 2, Block. The Prowlers attack for 4. Determination and one Rage, played as Block 2 each, make 4: the attack is blocked.",r:"You must match or exceed the enemy Attack. It is all or nothing: a Block that is too weak reduces nothing."},
 {t:"Phase 3, Damage. The attack is blocked: there is nothing to take.",r:"An enemy neither defeated nor blocked deals Damage equal to its Attack."},
 {t:"Phase 4, Attack. You play the other Rage for its stronger effect, paid with the red die: Attack 4, against Armor 3. The Prowlers are defeated.",r:"In this phase, all your Attacks count. You must reach the enemy Armor in a single attack."},
 {t:"You score 2 Fame at once, and 1 Reputation for defeated Orc Marauders. You stay on your space. If the Fame changes your Level, that happens at the end of the turn.",r:"An enemy's Fame is scored at once. The Level only changes at the end of the turn."},
 {t:"A combat is always these four phases, in this order, each played once. The next steps go over them one by one."}]};
PARC.ps={titre:"Over to you: your first turn",
 situation:"You stand on a Plains space, at the edge of an unexplored area. Just behind it lies a Village. This turn, recruit Peasants there (4 Influence). Play your cards, move, act, then end your turn: can you make the right decisions?",
 limites:"What this exercise simplifies: the revealed tile is known in advance, your Reputation is 0, and the Source shows a white, a green and a red die.",
 lieux:["Plains","Village"],alt:"Your space, then two unexplored spaces. Once revealed: a Plains and the Village.",
 base:"Basic",am:"Stronger",incM:"Sideways: +1 Move",incI:"Sideways: +1 Influence",jouee:"Played",
 explorer:"Reveal the tile (2 points)",allerPlaine:"Enter the Plains",allerVillage:"Enter the Village",
 recruter:"Recruit the {u} (4 Influence)",finir:"End my turn",re:"Start again",
 deja:"Already done.",unDe:"You have already taken a die from the Source this turn: only one die per turn.",pasCouleur:"You need {c} mana, and the Source shows none.",inutile:"{c} gives you nothing for what you are doing this turn.",joue:"{c} played.",
 apres:"Your action is done: no more Movement this turn.",manque:"You need {n} Move points. Play some cards first.",revele:"Tile revealed: a Plains and the Village. +1 Fame (First Reconnaissance).",voisine:"This space is not next to yours.",avance:"You enter the Plains.",auVillage:"You are at the Village.",
 pasVillage:"You must be at the Village to recruit there.",pasInf:"Peasants cost 4 Influence, you have {n}.",recrute:"Peasants recruited: that was your action for the turn.",uneCarte:"Every turn, you must play or discard at least one card.",
 finQ:"End of the turn: what do you do? Choose everything that applies.",finO:["Reroll the die taken from the Source","Discard the played cards","Keep the unplayed cards in hand","Draw up to 5 cards","Also discard the unplayed cards","Shuffle the discard pile into the Deck"],valider:"Check",
 b:{mvt:"Pay for each move and the exploration with Move points",mana:"Stronger effect: one mana of the card's colour, only one die per turn",inter:"Recruit at the Village with enough Influence",apres:"No Movement after the action",fin:"End of the turn by the rules"},
 reussi:"Solved",aRefaire:"Try again",bravo:"Turn played without a mistake. That is exactly what you will do at the table.",revoir:"Look at the lines marked ✗, then start again: a turn without a mistake completes this step.",voir:"Review the step"};
/* ---------- release 3 (01/12/2026): consolidations of chapters 3 to 8 ---------- */
Object.assign(PARC.e,{
"combat-seul":{t:"Over to you: your first combat",pos:"Combat: the four phases"},
"recuperer-seul":{t:"Over to you: taking Damage and recovering",pos:"Combat, then the following turns"},
"manche-seule":{t:"Over to you: a whole Round",pos:"From the end of a turn to the next Round"},
"ennemi-seul":{t:"Over to you: reading an enemy",pos:"Combat: the four phases"},
"carte-seule":{t:"Over to you: on the map",pos:"Your turn: from Movement to the action"},
"cite-seule":{t:"Over to you: taking a City",pos:"From the assault to the end of the game"}});
PARC.mj={lieux:{plaine:"Plains",foret:"Forest",village:"Village",portail:"Portal",colline:"Hills"},orques:"Orcs",aller:"Enter the {l} space ({n} points)",
 revele:"Tile revealed: a Plains and the Village.",orJour:"Gold die taken: by Day, it replaces any colour.",orNuit:"The Source shows no {c} die, and gold mana can't be used at Night.",
 rep:"Reputation",repV:"+2, so +1 Influence when you interact",nuit:"Night",pasInf:"The Peasants cost 4 Influence. Your cards give {n}, your Reputation adds 1.",
 "m-cartes":{titre:"Enter the Forest",sit:"You stand on a Plains space. The Forest next to it costs 3 Move points. With no mana this turn, enter the Forest with these three cards.",alt:"Two spaces: your Plains, then a Forest that costs 3.",ok:"You are in the Forest. A sideways card is worth 1 point, whatever its text says."},
 "m-mana":{titre:"A stronger effect",sit:"Daytime. You stand on the Portal. The Forest lies behind a Plains space: 2 points, then 3. The Source shows a gold, a red and a blue die. Reach the Forest.",alt:"Three spaces: the Portal, a Plains that costs 2, a Forest that costs 3.",ok:"You are in the Forest. March's stronger effect needed a green mana: the gold die replaced it. Only one die from the Source per turn."},
 "m-explorer":{titre:"Reveal a tile",sit:"You stand on a Plains space, at the edge of an unexplored area. With no mana this turn, reveal the next tile, then enter the Village.",alt:"Your Plains, then two unexplored spaces. Once revealed: a Plains and the Village, 2 points each.",ok:"You are in the Village: 2 points to reveal the tile, then the cost of each space."},
 "m-reput":{titre:"Reputation pays",sit:"You are in the Village, with no mana and a poor hand. Your Reputation is at +2: it adds 1 Influence when you interact. Recruit the Peasants (4 Influence).",ok:"Peasants recruited: 3 Influence from your cards, plus 1 from your Reputation. This bonus only counts once per turn."},
 "m-orques":{titre:"Go around the Orcs",sit:"Orc Marauders are camped on the Hills next to you. Moving directly from a space adjacent to them to another space adjacent to them provokes them. With no mana this turn, reach the Village without a combat.",alt:"Four spaces: your Plains, the Orcs' Hills next to it, a Forest (3) and the Village (2) below. The Village touches the Orcs' space, the Forest does not.",ok:"You are in the Village without a combat: the Forest doesn't touch the Orcs' space.",ko:"The Orcs attack and your Movement stops: your Plains and the Village are both adjacent to their space. Start again."},
 "m-nuit":{titre:"The Forest at Night",sit:"It is Night: Forest costs 5 instead of 3. The Source shows a gold, a red and a blue die. Enter the Forest.",alt:"Two spaces: your Plains, then a Forest that costs 5 at Night.",ok:"You are in the Forest: March for 2 points and three sideways cards. At Night, the gold die was no use to you."}};
PARC.cs={ui:{revoir:"Look at the lines marked ✗, then start again: a run without a mistake completes this step.",suite:"Continue",bilan:"See the summary"},
c3:{t:"Over to you: your first combat",e:"Bridge Guard",i:"A Bridge Guard (Armor 4, Attack 4) blocks your way. You challenge it. No solution is offered: play the four phases and win, without a Wound.",k:"You took {n} Wound(s). Start again: there is a way to block exactly."},
c6:{t:"Over to you: reading an enemy",e:["Wild Wolves","Stone Golems"],i:"Two enemies at once. Read their abilities before you play: nothing will be whispered to you. Defeat them both, without a Wound.",k:"You took {n} Wound(s). Read each enemy's abilities again, then start again."},
c4:{t:"Over to you: taking Damage and recovering",i:"A combat that goes wrong, then the turns that follow: five situations: can you make the right decisions?",bravo:"Five decisions, no mistake: you know how to take Damage and recover.",
 b:{blessures:["Turning Damage into Wounds","encaisser"],unite:["What a Wounded Unit can still do","unites-activer"],repos:["Standard Rest","se-reposer"],clairiere:["The Magical Glade","se-soigner"],soin:["Healing a Unit","se-soigner"]},
 pas:[{k:"blessures",q:"Brutes deal you 8 unblocked Damage. Your Peasants (Armor 3) take it first. Your Hero has Armor 2. How many Wounds for your Hero?",o:[["3",1,"8 − 3 = 5 Damage left: three steps of Armor 2, the last one incomplete."],["5",0,"Armor is not subtracted: each step of 2 Damage, even incomplete, gives a Wound. 5 left makes 3 Wounds."],["2",0,"5 Damage are left after the Peasants: three steps of Armor 2."]]},
  {k:"unite",q:"On the next turn, another enemy attacks you. Can your Peasants, Wounded in the previous combat, absorb Damage?",o:[["No: a Wounded Unit can neither act nor absorb",1,"They must be healed first."],["Yes: they are still Ready",0,"Ready or Spent makes no difference: Wounded, a Unit can neither act nor absorb."],["Yes, once per Round",0,"A Wounded Unit can neither act nor absorb."]]},
  {k:"repos",q:"Your hand: March, Rage and 3 Wounds. You Rest. What do you discard?",o:[["One non-Wound card and the 3 Wounds",1,"That is a Standard Rest: one normal card and as many Wounds as you like."],["A single Wound",0,"That is Slow Recovery, when your hand holds only Wounds."],["Only the 3 Wounds",0,"A Standard Rest also requires discarding one non-Wound card."]]},
  {k:"clairiere",q:"You end this Rest turn on a Magical Glade. A Wound is in your discard pile.",o:[["The Glade removes a Wound from your hand or discard pile",1,"It is an end-of-turn step, not Healing: it works even on a Rest turn."],["Nothing: you cannot heal while Resting",0,"The Glade is not Healing: it acts at the end of the turn, Rest or not."],["It also heals your Peasants",0,"The Glade never helps Units."]]},
  {k:"soin",q:"You play Healing 2. Your Peasants (level 1) have a Wound, and you have a Wound in hand. What can you heal?",o:[["Both: 1 point for your hand, 1 point for the Peasants",1,"Healing a Unit costs as many points as its level: 1 for Peasants."],["Only your hand",0,"One point is enough for level 1 Peasants."],["Only the Peasants, for 2 points",0,"A Unit costs as many points as its level, here 1."]]}]},
c5:{t:"Over to you: a whole Round",i:"From the end of a turn until Night falls: five moments, in the order of the game.",bravo:"Round played through without a mistake.",
 b:{cristaux:["Crystals: three per colour at most","jetons-cristaux"],niveau:["Levelling up","niveaux"],manche:["Empty Deck and end of the Round","fin-de-manche"],nuit:["What Night changes","nuit"]},
 pas:[{k:"cristaux",q:"You end your turn on a green Crystal Mine. You already have 3 green Crystals.",o:[["You receive nothing",1,"Three per colour at most. An extra Crystal from a Mine is lost."],["You receive a green mana token",0,"That is for an extra Crystal gained from an effect. A Mine's is lost."],["You receive a fourth Crystal",0,"Three Crystals per colour at most."]]},
  {k:"niveau",q:"That same turn, your Fame crossed the Level 2 line. When, and what do you receive?",o:[["At the end of the turn: a Skill and an Advanced Action, which goes on top of your Deck",1,"The Level changes at the end of the turn. Any gained card goes on top of the Deck."],["Straight away: an Advanced Action in your hand",0,"The Level only changes at the end of the turn, and the card goes on top of the Deck."],["Next Round: a Command token",0,"Command tokens come at odd Levels. And the Level changes at the end of the turn."]]},
  {k:"manche",q:"At the start of your next turn, your Deck is empty. You have 2 cards left in hand.",o:[["You choose: play a turn, or announce the end of the Round",1,"The announcement is only mandatory if your hand is empty too."],["You shuffle your discard pile to draw",0,"The discard pile is never reshuffled during a Round."],["You must announce the end of the Round",0,"Only if your hand is empty too."]]},
  {k:"manche",q:"You announce the end of the Round.",o:[["You don't play, each other player plays one last turn",1,"The announcement replaces your whole turn, end of turn included."],["You play your turn, then everyone plays one last turn",0,"The announcement replaces your turn."],["The Round stops at once for everyone",0,"Each other player still plays one last turn."]]},
  {k:"nuit",q:"Night begins. You want to enter a Forest, then pay for a green card's stronger effect with the gold die from the Source. Terrain costs: Forest costs 3 by Day, 5 at Night.",o:[["The Forest costs 5, and the gold die is useless",1,"At Night, Forest costs 5 instead of 3, and gold can't be used."],["The Forest costs 3, and gold replaces green",0,"At Night, Forest costs 5, and gold is no longer usable."],["The Forest costs 5, and gold replaces green",0,"At Night, gold can't be used, wherever it comes from."]]}]},
c7:{t:"Over to you: on the map",i:"A Keep, a Mage Tower, a Dungeon, a Monster Den: five moments on the map.",bravo:"Five places, no mistake.",
 b:{assaut:["Assaulting a Keep","assaut"],sort:["Paying for a Spell's stronger effect","lancer-sort"],aventure:["Dungeon and Monster Den","antre-donjon"]},
 pas:[{k:"assaut",q:"You enter an unconquered Keep. The garrison token doesn't show the Fortified ability. In phase 1, does your Ranged Attack 4 reach its Armor 3?",o:[["No: defenders of a fortified site are always Fortified, only Siege counts",1,"Keep that Attack for phase 4."],["Yes: 4 against 3",0,"Defenders of a fortified site are always Fortified: in phase 1, only Siege hits them."],["Yes, but halved",0,"It doesn't count at all in phase 1: only Siege hits a Fortified enemy."]]},
  {k:"assaut",q:"You conquer the Keep. Can you recruit there this turn?",o:[["No: your action for the turn was the combat",1,"Come back and interact on a later turn."],["Yes, it is yours",0,"One action per turn, and it was the combat."],["Yes, by losing 1 more Reputation",0,"One action per turn, and it was the combat."]]},
  {k:"sort",q:"It is Night. You want a red Spell's stronger effect. You have a red Crystal. The Source shows a black die.",o:[["It is possible: the Crystal pays the red, the die pays the black",1,"Only one Source die, and the rest comes from a Crystal."],["It is impossible: you would need two dice",0,"The Crystal provides the red. The Source die, the black."],["It is impossible at Night",0,"On the contrary: a Spell's stronger effect is only possible at Night, or in a Dungeon."]]},
  {k:"aventure",q:"In broad Day, you enter a Dungeon with your Ready Peasants.",o:[["Your Peasants stay outside, and Night rules apply",1,"In a Dungeon, no Units and no gold mana."],["Your Peasants can absorb Damage, but not act",0,"They stay outside: no ability, no Damage."],["Nothing special: it is Day",0,"In a Dungeon, Night rules apply even by Day, and your Units stay outside."]]},
  {k:"aventure",q:"Another day, you fail against a Monster Den's monster.",o:[["It stays in place, face up",1,"The next Hero who enters will face the same monster."],["Its token is discarded",0,"That is the Dungeon."],["It becomes a rampaging enemy",0,"It stays in the Monster Den, face up."]]}]},
c8:{t:"Over to you: taking a City",i:"From an assault on the White City to its bonuses: four moments.",bravo:"City taken without a mistake.",
 b:{assaut:["Assaulting a City","cite-assaut"],boucliers:["Shields and City Lord","cite-assaut"],cite:["A conquered City's bonuses","cite-conquise"]},
 pas:[{k:"assaut",q:"You enter an unconquered White City. A defender has Armor 4. What Attack do you need, and can it be hit with Ranged Attacks in phase 1?",o:[["5, and not at Range: it is Fortified",1,"The White City adds 1 Armor, and City defenders are Fortified."],["4, and at Range if you like",0,"The White City adds 1 Armor, and its defenders are Fortified."],["5, and at Range if you like",0,"City defenders are Fortified: in phase 1, only Siege hits them."]]},
  {k:"boucliers",q:"You defeat 2 of the 3 defenders.",o:[["You place 2 Shields on the City card, it is not conquered",1,"All defenders must be defeated, and those you beat don't come back."],["The City is yours",0,"All its defenders must be defeated."],["Nothing is gained: the defeated defenders will come back",0,"They don't come back, and your 2 Shields stay on the City card."]]},
  {k:"boucliers",q:"Another player defeats the last defender and places 1 Shield.",o:[["You are the City Lord: 2 Shields against 1",1,"The Lord is the player with the most Shields. On a tie, whoever placed first."],["They are the Lord: they conquered the City",0,"Only the number of Shields counts."],["Nobody is the Lord",0,"The player with the most Shields is the Lord."]]},
  {k:"cite",q:"You end your turn next to this City. Your Hand Limit is 5, and a Keep of yours is adjacent too. Up to how many cards do you draw?",o:[["7: +2 for the Lord, not added to the Keep's bonus",1,"You keep the better of the two bonuses."],["8: +2 and +1",0,"The two bonuses don't add up: you keep the better one."],["6",0,"The Lord of a City where they placed a Shield gets +2."]]}]}};
/* ---------- lot 4 (01/12/2026): final test, entry challenges, "Have you played this game before?", return, stopping points ---------- */
PARC.hors.push("Have you played this game before?");
Object.assign(PARC.e,{
"epreuve":{t:"Final test: a Round, unaided",pos:"A whole Round"},
"reprise":{t:"Yes, and I need a refresher",pos:""},
"avant-de-jouer":{t:"Mini-quiz before you play again",pos:""}});
PARC.l4={
 entreeT:"Have you played this game before?",entreeP:"Two shortcuts, without redoing the whole path.",
 rep:{t:"Yes, and I need a refresher",i:"Thirteen situations covering the core of the game and its pitfalls. Each mistake shows you the one step to review.",lt:"Refresher course",h:"Answer from memory, without rereading. Nothing is saved in your progress.",bravo:"No mistake: you are ready to play."},
 av:{t:"Mini-quiz before you play again",i:"How the turn runs and the most costly pitfalls, in six questions. Do it just before opening the box.",lt:"Six questions before the game",h:"Two minutes, from memory. Nothing is saved in your progress.",bravo:"Everything is in place: enjoy the game."},
 defiT:"Already know this?",defiP:"Try \"{t}\". Solved at the first attempt, this chapter counts as known: only its good habits will be left to read.",defiB:"Try it",
 connuT:"Chapter counted as known. Its good habits, worth reading anyway:",
 pause:"End of the chapter \"{c}\". This is a good place to stop: a night's rest helps you remember what you learned today.",
 jouer:"You know how to play. Set up a first game of First Reconnaissance in the coming days: the table is where it all falls into place.",
 rv:{t:"Welcome back. Three questions on what you have already seen, before you carry on.",passer:"Skip"},
 ep:{t:"Final test: a Round, unaided",i:"Ten situations of a First Reconnaissance Round, from the first step to the first evening: can you make the right decisions? The reference sheet is allowed, as at the table.",bravo:"Full Round without a mistake. You know how to play: all you need is the box.",finiT:"Test over",fini:"The path is complete: you can play. Each line marked ✗ opens the step to review. You can take the test again whenever you like.",
  b:{errants:["Rampaging enemies","ennemis-errants"],mvt:["Moving and exploring","se-deplacer"],parer:["Blocking: all or nothing","parer"],unite:["A Unit takes the Damage","unite-encaisse"],attaquer:["Attacking in phase 4","attaquer"],apres:["After the combat","apres-combat"],fin:["The end of the turn","fin-du-tour"],repos:["Resting","se-reposer"],manche:["The end of the Round","fin-de-manche"],nuit:["What Night changes","nuit"]},
  pas:[{k:"errants",q:"You set off from the Portal. The shortest path goes from one space next to Orc Marauders to another space next to them.",o:[["They attack, and your Movement stops",1,"Moving from one space next to them to another space next to them provokes them."],["Nothing, as long as you don't enter their space",0,"Moving along their space is enough to provoke them."],["They attack, but you finish your Movement first",0,"The combat starts at once: your Movement stops."]]},
   {k:"mvt",q:"You take the detour. You are now at the edge of an unexplored area, with 2 Move points.",o:[["You reveal the tile from your space: exploring costs 2 points",1,"Revealing a tile costs 2 from an adjacent space. You freely alternate moving and exploring."],["Impossible: revealing a tile takes 3 points",0,"Revealing a tile costs 2 points."],["Impossible: you must first enter the unexplored area",0,"You reveal the tile from a space next to where it goes."]]},
   {k:"parer",q:"A turn later, you challenge Orcs: Armor 4, Attack 5. You gather Block 4.",o:[["The Block fails: you take 5 Damage",1,"All or nothing: you needed at least 5."],["You only take 1 Damage",0,"A Block that is too weak reduces nothing."],["The attack is blocked: close enough",0,"You must match or exceed the Attack."]]},
   {k:"unite",q:"Those 5 Damage: your Guardsmen (Armor 5) are Ready, your Hero has Armor 2.",o:[["Your Guardsmen absorb it all and become Wounded",1,"An assigned Unit becomes Wounded and absorbs as much Damage as its Armor: 5."],["Your Guardsmen absorb it all without being Wounded",0,"Without a Resistance, a Unit that absorbs Damage becomes Wounded."],["Your Hero takes 3 Wounds, the Guardsmen can't help",0,"A Ready Unit can absorb Damage instead of the Hero."]]},
   {k:"attaquer",q:"Phase 4. You still have a Ranged Attack 2 you didn't play in phase 1, and Rage for Attack 2. The Orcs have Armor 4.",o:[["Defeated: in phase 4, all your Attacks count, 2 + 2 = 4",1,"Ranged Attacks still available count in phase 4."],["No: a Ranged Attack only counts in phase 1",0,"In phase 4, all your Attacks count, Ranged ones included."],["No: you need 4 on a single card",0,"A single attack, but made of as many cards as you like."]]},
   {k:"apres",q:"The Orcs are defeated. Their Fame takes you over a line of the track.",o:[["Fame is scored at once, you stay on your space, and the Level changes at the end of the turn",1,"Defeating a rampaging enemy does not move you onto its space."],["You take their space and level up at once",0,"You stay where you are, and the Level only changes at the end of the turn."],["Fame is scored at the end of the Round",0,"An enemy's Fame is scored at once."]]},
   {k:"fin",q:"Another turn: you end it on a blue Mine. You played some cards and have some left in hand, fewer than your Hand Limit.",o:[["A blue Crystal, the played cards to the discard pile, then you draw up to your Limit",1,"The Mine comes before the draw. You draw up to your Limit."],["You draw up to your Limit, then the Crystal",0,"You draw up to your Limit, after the Mine's effect."],["You discard your whole hand and draw a fresh hand",0,"Only played cards go to the discard pile."]]},
   {k:"repos",q:"Next turn, no enemy in sight. Your hand: 2 Wounds and 3 other cards. You Rest.",o:[["You discard one non-Wound card, and the 2 Wounds if you like",1,"That is a Standard Rest."],["You discard a single Wound",0,"That is Slow Recovery, with a hand of Wounds only."],["You remove the 2 Wounds from the game",0,"They go to your discard pile and will come back."]]},
   {k:"manche",q:"Later, at the start of your turn: empty Deck, and no cards left in hand.",o:[["You must announce the end of the Round",1,"Empty deck and empty hand: the announcement is mandatory."],["You choose: play or announce",0,"The choice only exists if you still have cards in hand."],["You shuffle your discard pile",0,"Never before the end of the Round."]]},
   {k:"nuit",q:"Night falls. A Desert lies between you and an unconquered Mage Tower. Terrain costs: Desert costs 5 by Day, 3 at Night.",o:[["The Desert costs 3, and the Tower's garrison stays hidden until the assault",1,"At Night, Desert costs 3 instead of 5, and garrisons are no longer revealed by simply being adjacent."],["The Desert costs 5, and the garrison is revealed when you arrive next to it",0,"At Night it is the reverse: 3 for the Desert, garrison hidden."],["The Desert costs 3, and the garrison is revealed when you arrive next to it",0,"At Night, the garrison stays hidden until the assault."]]}]}};
/*rap*/
/* questions du rappel « Avant de continuer » : générées par outils/site/rappels.py depuis outils/site/rappels/mage-knight.txt, ne pas modifier ici */
PARC.rap={
"jouer-cartes": {
"de": "but",
"q": "You explore. On which tiles will you find the Cities?",
"o": [
"On the Core tiles (brown back), which come after the Countryside tiles",
"On the Countryside tiles (green back)",
"On the starting tile, from setup"
],
"a": 0,
"w": "The map is built by exploring: first the Countryside tiles, then the Core tiles, where the Cities are."
},
"mana-source": {
"de": "devant-vous",
"q": "You want the bottom effect of a green Action card. What must you pay?",
"o": [
"One green mana",
"Nothing: both effects are free",
"One mana of any color"
],
"a": 0,
"w": "The top effect is free. The bottom one, the stronger effect, costs one mana of the card's color."
},
"se-deplacer": {
"de": "devant-vous",
"q": "Are gold and black among the four basic mana colors?",
"o": [
"No: they are the two special colors. The basic ones are red, blue, white and green",
"Yes, both of them",
"Gold is, black isn't"
],
"a": 0,
"w": "Four basic colors, two special ones. The difference matters for the Source and for Day and Night."
},
"interagir": {
"de": "jouer-cartes",
"q": "You have played two Movement cards, then change your mind. Nothing has been revealed yet. Can you take them back?",
"o": [
"Yes: you may undo your choices as long as nothing new has been revealed",
"No: a card played is played",
"Yes, but you lose 1 Movement point"
],
"a": 0,
"w": "A tile, an enemy token, a drawn card or a rolled die closes the door to taking things back."
},
"le-tour": {
"de": "mana-source",
"q": "What happens to the Source die you used this turn?",
"o": [
"It is rerolled at the end of your turn",
"It keeps its face until the end of the Round",
"You keep it as a Crystal"
],
"a": 0,
"w": "One die per turn, taken when you use it, rerolled at the end of your turn."
},
"premier-tour-seul": {
"de": "se-deplacer",
"q": "At the end of your turn, you have 1 unspent Movement point. What happens to it?",
"o": [
"It is lost",
"It is added to your next turn's Movement",
"It counts as 1 Influence"
],
"a": 0,
"w": "Unspent Movement points are lost at the end of the turn."
},
"ennemis-errants": {
"de": "interagir",
"q": "You recruit a Unit at the Village. You need the Influence for its cost and the Village icon on its card. What else?",
"o": [
"A free Command token",
"One mana of the Unit's color",
"Nothing else"
],
"a": 0,
"w": "Without a free Command token, you must disband a Unit to recruit another."
},
"combat-montre": null,
"attaquer": {
"de": "le-tour",
"q": "You have just recruited at the Village. A rampaging enemy is on a neighbouring space. Can you attack it this turn?",
"o": [
"No: a Normal turn has only one action",
"Yes, if you haven't moved",
"Yes, combat is not an action"
],
"a": 0,
"w": "Optional Movement, then a single action: combat, interaction or entering an adventure site."
},
"parer": {
"de": "ennemis-errants",
"q": "A rampaging enemy blocks the shortest path. Can you cross its space without fighting it?",
"o": [
"No: its space is off-limits until it is defeated",
"Yes, like an adventure site",
"Yes, by paying 2 more Movement points"
],
"a": 0,
"w": "An adventure site can be ignored. A rampaging enemy's space cannot."
},
"encaisser": {
"de": "ennemis-errants",
"q": "Which enemy token colors mean the most dangerous opponents?",
"o": [
"Red and white",
"Green and brown",
"Grey"
],
"a": 0,
"w": "Tokens are sorted by back color: each color matches a kind of site or opponent, and red and white are the most dangerous."
},
"apres-combat": {
"de": "attaquer",
"q": "In phase 1, your Ranged Attack defeats the enemy. What happens next?",
"o": [
"It doesn't strike back: no Block to play, no Damage",
"It still attacks in phase 2",
"You must still attack it in phase 4"
],
"a": 0,
"w": "Defeating the enemy in phase 1 spares you its attack."
},
"combat-seul": {
"de": "parer",
"q": "You play Block 6 against an Attack of 4. Do the 2 extra points count in the Attack phase?",
"o": [
"No: nothing carries over from one phase to another",
"Yes, as 2 Attack points",
"Yes, against another enemy"
],
"a": 0,
"w": "A Block is for blocking, nothing else. Anything above is lost."
},
"se-reposer": {
"de": "encaisser",
"q": "You have a Wound card in hand. Can you play it sideways for 1 Movement point?",
"o": [
"No: a Wound can't be played, sideways or otherwise",
"Yes, like any card",
"Yes, but only for 1 Block"
],
"a": 0,
"w": "A Wound stays in your hand: it can't be played, played sideways, or discarded at the end of the turn."
},
"se-soigner": {
"de": "apres-combat",
"q": "You defeat rampaging Orc Marauders. How much Reputation do you gain?",
"o": [
"+1",
"+2",
"None"
],
"a": 0,
"w": "+1 Reputation per Orc Marauders, +2 per Draconum. Met in Ruins, they earn none."
},
"unites-activer": {
"de": "apres-combat",
"q": "You fail against a rampaging enemy. What happens to it?",
"o": [
"It stays on its space",
"It is discarded",
"It follows you onto your space"
],
"a": 0,
"w": "On a failure, a rampaging enemy stays on its space. After a failed assault, you are the one who withdraws."
},
"unite-encaisse": {
"de": "se-reposer",
"q": "You choose to Rest. Can you move this turn?",
"o": [
"No: no Movement and no action",
"Yes, before Resting",
"Yes, one space"
],
"a": 0,
"w": "Resting replaces the Normal turn: no Movement and no action. Special effects and Healing are still possible."
},
"unite-resistante": {
"de": "se-soigner",
"q": "You play Healing 1 with a Wound in hand. Where does that Wound go?",
"o": [
"It is removed for good",
"Into your discard pile",
"Under your Deck"
],
"a": 0,
"w": "Each Healing point removes a Wound from your hand for good. A Rest, by contrast, sends it to the discard pile."
},
"recuperer-seul": {
"de": "unites-activer",
"q": "You recruit Peasants. Can they provide Influence to pay for their own recruitment?",
"o": [
"No: they arrive Ready, but not to pay for their own recruitment",
"Yes, they arrive Ready",
"No: they arrive Spent"
],
"a": 0,
"w": "The new recruit can be used right away, except to pay for its own recruitment."
},
"jetons-cristaux": {
"de": "unite-encaisse",
"q": "Your Peasants (Armor 3) take an attack of 2 Damage. What happens?",
"o": [
"They are Wounded, and the 2 Damage are absorbed",
"Nothing: 2 is below their Armor",
"They are destroyed"
],
"a": 0,
"w": "An assigned Unit becomes Wounded and absorbs up to its Armor. Only a Unit Resistant to the attack's type can absorb without being Wounded."
},
"niveaux": {
"de": "unite-resistante",
"q": "Your Resistant Golems took a first attack without being Wounded. A second enemy strikes. Can they take Damage again?",
"o": [
"No: a Unit takes Damage only once per combat",
"Yes, as long as they aren't Wounded",
"Yes, but they are Wounded automatically"
],
"a": 0,
"w": "Resistant or not, a Unit takes Damage only once per combat."
},
"fin-du-tour": {
"de": "unites-activer",
"q": "You activate your Peasants. Until when do they stay Spent?",
"o": [
"Until the end of the Round",
"Until the end of your turn",
"Until you heal them"
],
"a": 0,
"w": "Activating a Unit makes it Spent until the end of the Round."
},
"fin-de-manche": {
"de": "jetons-cristaux",
"q": "You have a red Crystal in your Inventory. When can you spend it as mana?",
"o": [
"Whenever you like",
"Only at the end of the Round",
"Only instead of the Source die"
],
"a": 0,
"w": "A Crystal turns back into pure mana whenever you decide. The reverse needs an effect."
},
"nouvelle-manche": {
"de": "niveaux",
"q": "You are Level 10, and your Fame crosses another line of the track. What happens?",
"o": [
"Nothing more: Level 10 is the maximum",
"You reach Level 11",
"You receive an extra Skill"
],
"a": 0,
"w": "One Level per line crossed, at the end of the turn, up to Level 10."
},
"nuit": {
"de": "fin-du-tour",
"q": "End of the turn, free discard step. Can you discard a Wound to draw one more card?",
"o": [
"No: the free discard never takes Wounds",
"Yes, just one",
"Yes, as many as you like"
],
"a": 0,
"w": "Free discard, never Wounds, then draw up to your Hand Limit."
},
"manche-seule": {
"de": "fin-de-manche",
"q": "Mid-turn, an effect makes you draw, but your Deck is empty. Do you reshuffle your discard pile?",
"o": [
"No: you wait until the end of the Round",
"Yes, as in other games",
"Yes, if you have no cards left in hand"
],
"a": 0,
"w": "When the Deck is empty, the discard pile is not reshuffled: you have to wait for the end of the Round."
},
"vif-brutal": {
"de": "nouvelle-manche",
"q": "New Round. What happens to the bottom card of the Spell Offer?",
"o": [
"It goes back under its deck, and a new card arrives at the top",
"It stays: the Offer only changes once empty",
"It goes to the player with the least Fame"
],
"a": 0,
"w": "The Spell and Advanced Action Offers slide at every new Round."
},
"toxique": {
"de": "nuit",
"q": "It is Day. Can a black mana token pay for anything?",
"o": [
"No: black can't be used by Day",
"Yes, as a wild color",
"Yes, for a Spell's basic effect"
],
"a": 0,
"w": "Black mana can't be used by Day, gold mana by Night, wherever they come from."
},
"feu-glace": {
"de": "nouvelle-manche",
"q": "You used a \"once per Round\" Skill: its tile is flipped. When can you use it again?",
"o": [
"At the start of the next Round",
"At the start of your next turn",
"Never: it is used up for the game"
],
"a": 0,
"w": "At each new Round, flipped Skills come back, just like Spent Units."
},
"resistances": {
"de": "vif-brutal",
"q": "A Brutal enemy has Attack 4. What Block is enough to block it?",
"o": [
"Block 4: Brutal only doubles the Damage",
"Block 8",
"It can't be blocked"
],
"a": 0,
"w": "Swift doubles the Attack for Blocking. Brutal doubles it for Damage."
},
"groupe-attaquer": {
"de": "toxique",
"q": "A Paralyze enemy is not blocked, and your Hero takes its Damage. What happens?",
"o": [
"You discard all your non-Wound cards",
"You get one more Wound in your discard pile",
"You skip your next turn"
],
"a": 0,
"w": "Paralyze: a Hero who takes its Damage discards all their other cards. A Unit that would be Wounded is destroyed."
},
"groupe-parer": {
"de": "feu-glace",
"q": "A Cold Fire Attack targets you. Which Block is fully efficient?",
"o": [
"Only Cold Fire",
"Fire or Ice",
"Any Block"
],
"a": 0,
"w": "Against Cold Fire, only Cold Fire is efficient. Other Blocks are added up then halved."
},
"ennemi-seul": {
"de": "resistances",
"q": "An enemy resists Fire, but not Ice. Is your Cold Fire Attack reduced?",
"o": [
"No: only an enemy resisting both Fire and Ice reduces it",
"Yes, by half",
"Yes, the Fire part only"
],
"a": 0,
"w": "Cold Fire is only reduced by an enemy that resists both Fire and Ice."
},
"assaut": {
"de": "groupe-attaquer",
"q": "Two enemies face you. In the Attack phase, can you attack one, then the other, with two separate attacks?",
"o": [
"Yes: several separate attacks are allowed in the same phase",
"No: only one attack per phase",
"No: you must target them together"
],
"a": 0,
"w": "Target one or more enemies per attack, and make as many separate attacks as you like."
},
"tour-de-mage": {
"de": "groupe-parer",
"q": "Two enemies are neither defeated nor blocked. Who decides the order in which they strike?",
"o": [
"You",
"The strongest strikes first",
"The order of the tokens on the space"
],
"a": 0,
"w": "In the Damage phase, each enemy neither defeated nor blocked strikes, in the order you choose."
},
"lancer-sort": {
"de": "groupe-attaquer",
"q": "You target two enemies together, one is Fortified. In the first phase, does your Ranged Attack work against the group?",
"o": [
"No: a single Fortified enemy forbids it, split your attacks",
"Yes, against both",
"Yes, but halved"
],
"a": 0,
"w": "In a targeted group, a single Fortified enemy forbids Ranged Attacks in the first phase. Splitting your attacks avoids the penalty."
},
"village-monastere": {
"de": "assaut",
"q": "During your Movement, you enter an unconquered Keep. Can you keep moving?",
"o": [
"No: your Movement ends and the assault begins",
"Yes, if you don't fight",
"Yes, until your points run out"
],
"a": 0,
"w": "Entering an unconquered fortified site ends your Movement and starts the assault (−1 Reputation)."
},
"site-aventures": {
"de": "tour-de-mage",
"q": "You buy a Spell in a conquered Mage Tower. Where does it go?",
"o": [
"On top of your Deck",
"Into your hand",
"Into your discard pile"
],
"a": 0,
"w": "The Spell goes on top of your Deck, and the Offer is refilled from the top."
},
"antre-donjon": {
"de": "lancer-sort",
"q": "It is Day, outside any Dungeon. Can you cast a Spell's stronger effect?",
"o": [
"No: it needs a black mana, which can't be used by Day",
"Yes, with a gold mana instead of black",
"Yes, by paying two mana of its color"
],
"a": 0,
"w": "Stronger effect: one mana of its color and one black mana. Only possible at Night, or in a Dungeon."
},
"ruines-artefacts": {
"de": "village-monastere",
"q": "How many times can you plunder a Village between two of your turns?",
"o": [
"Once",
"Once per Village",
"As many times as you like"
],
"a": 0,
"w": "Only one plunder between two of your turns, and it is not an action."
},
"carte-seule": {
"de": "site-aventures",
"q": "You defeat the enemy of an adventure site. Do you gain Reputation?",
"o": [
"No: no Reputation to gain or lose",
"Yes, +1",
"No, and you lose 1"
],
"a": 0,
"w": "Adventure sites don't affect Reputation. Once conquered, the site gets your Shield token, and the reward comes at the end of the turn."
},
"cite-assaut": {
"de": "antre-donjon",
"q": "You have already conquered this Dungeon. Can you go back in?",
"o": [
"Yes, but for Fame only",
"No: a conquered site is closed",
"Yes, with the same die reward"
],
"a": 0,
"w": "A conquered Dungeon can be explored again, for Fame only."
},
"cite-conquise": null,
"score": {
"de": "ruines-artefacts",
"q": "You play an Artifact's basic effect. Where does it go afterwards?",
"o": [
"Into your discard pile, like a normal card",
"It is removed from the game",
"Under the Artifact deck"
],
"a": 0,
"w": "Basic effect: a normal card. Only the stronger effect destroys it."
},
"cite-seule": null,
"epreuve": null
};
/*/rap*/
