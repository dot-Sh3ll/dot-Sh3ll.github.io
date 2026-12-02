/* ---------- learning path (lot 3, 30/11/2026): titles, leads, pitfalls and the shown turn of the 30 steps.
   Rules, questions, mini-games and diagrams come from the original chapters (CH), picked by STEPS in page.html. ---------- */
const PARC={
blocs:['The frame','Your first Turn','The Round','When an Intruder shows up','Fighting','The Facility','Holding on','Getting out and ending'],
pos:['Before the game','Player Phase, your Turn','Player Phase, the end of your Turn','The whole Round','Intruder Phase','Event Phase','Cleanup Phase','End of the game','At any time'],
ui:{assez:"Result: {n} out of {t} with no mistake. This step is finished. The lines marked ✗ are worth reviewing; you can try again whenever you like.",court:"Result: {n} out of {t} with no mistake. Look at the lines marked ✗, then try again: you need at least {m} out of {t} to finish this step.",br:"Good habit",brs:"Good habits","defiT": "Already know this?", "defiP": "Try \"{t}\". Pass it at the first attempt and this chapter counts as known: you will only have its good habits left to read.", "defiB": "Try it", "connuT": "Chapter counted as known. Its good habits are still worth reading:", "pause": "End of the chapter \"{b}\". This is a good place to stop: coming back tomorrow fixes things better than doing it all in one go.", "jouer": "You have reached the end of the course. Play a first game in the next few days: that is what will fix the rest.", "revoir": "Review \"{t}\"", "retT": "Welcome back: three questions before you carry on", "retP": "They are about steps you have completed. A mistake offers to review the step.", "retPasser": "Skip", "entreeT": "Have you played this game before?", "entreeP": "Two shortcuts, without going through the whole course again.","predDe": "The die shows: {v}.", "predQ": "Before you look: what happens?", "pred": {"rien": "Nothing happens", "pose": "A Noise marker is placed", "resout": "A Noise marker is resolved: Intruders appear in the Corridor", "entre": "An Intruder enters your Room"}, "predOk": "Well spotted.", "predKo": "Not quite.",couloir:'Corridor',marqueur:'Noise',zone:['Landing','Zone'],salle:'Discovered Room',planAlt:'Map: the Landing Zone, its three Corridors numbered 1, 2 and 4, and the discovered Room with its Corridors 3 and 2',carte:'Action card',fouille:'Search',pos:'In the Round',piege:'Pitfall',ref:'For reference',tourT:'A full Turn, step by step',tourH:'You decide nothing here: move the Turn forward and watch what each move costs.',main:'Cards in hand',carteN:'Action card',cjEffet:'Effect',cjFouille:'Draw 1 Item card per Item icon of the Room, keep 1 and put the others back under their deck, without showing them.',cjQuelc:'Any Action card: here, it is used to pay for an action.',cjDef:'Discarded',cjPayer:'Discard to pay',oxy:'Oxygen',prec:'Previous',suiv:'Next',pas:'Step {n} of {t}',fini:'The whole Turn has been shown.'},
ex:{t:'Your go: a full Turn, with no guidance',h:'Perform your 2 Actions, then end your Turn. Limits of this exercise: the Noise die never shows a Hazard, and Search can only be played in the Room you discover.',
 debut:'It is your Turn. You are in the Landing Zone, 5 cards in hand, Oxygen at 7, Life Support inactive.',
 aDep:'Move',aFou:'Play Search',aFin:'End my Turn',valider:'Confirm the markers',lancer:'Roll the Noise die',re:'Start again',
 fOxy:'Lose 1 Oxygen',fSante:'Lose 1 Health',fPioche:'Draw up to 5 cards',fSuivant:'Nothing else: next player',
 payer:'Moving costs 1 card. Choose the card to discard from your hand.',payeOk:'Card discarded face up: its effect is not resolved.',payeFouille:'That is allowed, but you have just discarded your Search card: you will not be able to play it.',choisir:'Now choose an adjacent Corridor on the map.',
 explore:'Unexplored Corridor: you draw an Exploration card, the Room and its Corridors are placed, your miniature moves in. The arrival effect calls for a Noise roll.',
 deRes:'The Noise die shows {n}. On the map, tick every Corridor where you place a Noise marker, then confirm. No Corridor? Confirm without ticking anything.',
 bruitKo:'Not quite. The die shows {n}: find every Corridor with that number adjacent to your Room, including the one you came through. Each empty Corridor with that number gets a marker. Try again.',
 bruitOk:'Correct: each adjacent, empty Corridor with that number gets a Noise marker.',bruitRien:'Correct: no Corridor with that number is adjacent to your Room, so nothing happens.',
 fouZone:'In this exercise, Search can only be played in the Room you discover. Move first.',fouPlus:'You no longer have the Search card in hand.',fouOk:'Search played, cost 0: you draw 1 Item card per Item icon of the Room, keep 1, then discard Search.',
 dejaDep:'In this exercise, one Movement is enough. You have one Action left to perform in this Room.',plus2:'You have already performed your 2 Actions. All that is left is to end your Turn.',pas2:'You must perform 2 Actions before ending your Turn.',
 finQ:'Your 2 Actions are done. What is left to do before the next player goes?',oxyOk:'Correct: your Section\'s Life Support is inactive, so you lose 1 Oxygen at the end of each Turn. Anything else?',oxyDeja:'Oxygen is only lost once per Turn.',
 santeKo:'No: you only lose 1 Health at the end of your Turn if your Room has Fire. It does not here.',piocheKo:'No: you only draw back up to 5 cards in the Cleanup Phase, at the end of the Round.',oubliOxy:'You are forgetting something: your Section\'s Life Support is inactive.',
 bravo:'Turn played without a mistake. This is exactly what you will do at the table.',revoir:'Turn over. Look at the lines marked ✗, then start again: a Turn without a mistake completes this step.',
 b:{payer:'Pay for the Movement with 1 card',bruit:'Resolve the Noise roll at the first attempt',fouille:'Play Search in the discovered Room',oxy:'Lose 1 Oxygen at the end of the Turn, without being reminded',fin:'End the Turn without any extra move'}},
ren:{"t": "Your go: an Encounter, with no guidance", "h": "Five moments of the same scene. Each time, say what happens: nobody whispers the rule to you.", "salle": "Your Room", "alt": "Map: your Room and its three Corridors numbered 2, 3 and 4", "leg": "1: you, first in Turn order · 2: Bruno · A: Adult · S: Secure token", "non": "No.", "suite": "Continue", "voir": "See the summary", "re": "Start again", "bravo": "Encounter resolved without a mistake. You know what happens when something comes out of a Corridor.", "revoir": "Scene over. Look at the lines marked ✗, then start again: a scene without a mistake completes this step.", "pas": [{"q": "You have just entered this Room: Noise roll. The die shows {n}, and Corridor {n} already has a Noise marker. What do you do?", "o": ["I place a second Noise marker", "I remove the marker and draw a token from the Intruder bag", "Nothing: the Corridor is already marked"], "a": 1, "w": "A Corridor that is already marked: you resolve the marker. You remove it and draw a token from the bag, which you resolve in that Corridor. Here, the white number on the back is 1: an Adult appears in Corridor {n}."}, {"q": "An Adult has just appeared in Corridor {n}, right next to you. Does it Attack you?", "o": ["Yes, right away: I am the one who made the Noise", "No: it is in a Corridor, not in my Room", "Yes, as soon as it appears, wherever it is"], "a": 1, "w": "The Surprise Attack only applies to an Intruder that appears in a Room or enters one. In its Corridor, the Adult waits. Now comes Bruno's Turn: he moves and joins you."}, {"q": "Every Movement causes a Noise roll, even into an occupied Room. Bruno rolls the die: {n}, the Corridor where the Adult is waiting. What happens?", "o": ["Bruno places a Noise marker in Corridor {n}", "The Adult enters your Room", "Bruno draws a new token from the Intruder bag"], "a": 1, "w": "A Corridor picked by the die that holds at least 1 Intruder: the largest one enters the Room. The Adult is now with you."}, {"q": "The Adult enters the Room, which contains 2 Secure tokens. What happens?", "o": ["It Attacks Bruno, who caused it to arrive", "It Attacks me: I am first in Turn order", "1 Secure token is discarded: no Attack"], "a": 2, "w": "When an Intruder enters a Room containing at least 1 Character and 1 Secure token, 1 token is discarded instead of the Attack. It is mandatory. Without a token, it would have Attacked Bruno, who caused it to arrive."}, {"q": "Let us say nobody shoots or moves. The Intruder Phase comes: the Adult is still there, and 1 Secure token is left. What happens?", "o": ["The last token is discarded: no Attack", "The Adult Attacks Bruno: he is the one who brought it", "The Adult Attacks me: I am first in Turn order"], "a": 2, "w": "Secure tokens do not protect against Intruders already present. In the Intruder Phase, each Intruder Attacks the first in Turn order among the Characters in its Room: you. You draw an Intruder Attack card and resolve the effect of the Adult icon."}], "b": {"marqueur": "Resolve a Noise marker that is already there", "couloir": "No Attack while the Intruder is in a Corridor", "entre": "A Corridor picked by the die that holds an Intruder: it enters", "secu": "A Secure token replaces the Attack of an Intruder that enters", "phase": "Intruder Phase: first in Turn order, Secure tokens no longer help"}},
tx:{"t": "Your go: a Combat, with no guidance", "h": "An Adult is in your Room and already has 1 Hit marker. You have 2 Actions and a loaded Weapon. Shoot, and read the die yourself.", "vous": "You", "alt": "Your Room: you and an Adult with {c} Hit marker(s)", "de": "Shoot die", "deLeg": "★: Critical hit · ▮: Ammo", "mun": ["Weapon empty", "Half Ammo token", "Full Ammo token"], "face": {"C": "Critical hit", "M": "the Ammo face"}, "debut": "It is your Turn. The Adult is wounded: 1 Hit marker. Your 2 Actions are ahead of you.", "aTir": "Fire a Shot", "touche": "Deal 1 Hit to the Adult", "lancer": "Roll the Shoot die", "re": "Start again", "non": "No.", "payer": "Shooting costs 1 card. Choose the card to discard from your hand.", "paye": "Card discarded. You aim at the Adult: now resolve the Shot.", "deAvant": "Not yet: the Hit is dealt before the roll, no matter what.", "toucheOk": "1 Hit dealt: the Adult now has {c}.", "toucheDeja": "Only one Hit per Shot.", "deRes": "The Shoot die shows: {f}. What happens?", "v": {"mort": "The Adult dies", "vit": "The Adult survives", "mun": "It survives, and I spend Ammo"}, "eCrit": "Critical hit: the Adult dies.", "eMort": "{f} is lower than or equal to {c} Hit markers: the Adult dies.", "eVit": "{f} is higher than {c}: the Adult survives and keeps its Hit markers.", "eMun": "Ammo face: you spend Ammo (a full token is flipped, a half token is discarded). The Adult survives, with its Hit markers.", "encore": "You have 1 Action left.", "finMort": "The Adult is dead.", "finVit": "Your 2 Actions are done: the Adult is still there, with its {c} Hit markers.", "bravo": "Combat resolved without a mistake.", "revoir": "Look at the lines marked ✗, then start again: a Combat without a mistake completes this step.", "b": {"touche": "Deal the Hit before rolling the die", "lire": "Read the die at the first attempt: Critical hit, number against Hit markers, Ammo"}},
mn:{"t": "Your go: a whole Round, with no guidance", "h": "From the end of your Turn to the Round track: five moments, in the order of the Round.", "ph": ["Player", "Intruder", "Event", "Cleanup"], "alt": "The four Phases of the Round and the Round track", "leg": "Top: the current Phase. Bottom: the Round track.", "bravo": "Round played through without a mistake.", "pas": [{"q": "You have just performed your 2 Actions. Bruno has not Passed yet. What happens?", "o": ["The Intruder Phase begins", "Bruno takes his Turn, then it is my Turn again", "I draw back up to 5 cards"], "a": 1, "w": "Turns go round, clockwise, until everyone has Passed. The Player Phase does not end before that."}, {"q": "Everyone has Passed: Intruder Phase. An Adult is with you in a Room with Fire. In what order do you handle its Attack and the Fire Hit?", "o": ["It Attacks, then receives 1 Hit from the Fire", "It receives 1 Hit from the Fire, then it Attacks", "The Fire holds it back: it does not Attack"], "a": 1, "w": "Intruder Phase: first each Intruder in a Room with Fire receives 1 Hit, then Intruders Attack the Characters in their Room."}, {"q": "Event Phase. What comes first?", "o": ["A token from the Intruder bag, then the Event card", "The Event card, then a token from the Intruder bag", "The Event card, and nothing else"], "a": 1, "w": "You draw and resolve an Event card (Intruders move, then main effect, then secondary effect), then you draw a token from the Intruder bag: the colony develops."}, {"q": "The token drawn from the bag is the Blank token. Once resolved, where does it go?", "o": ["Under its pile, out of the bag, like the others", "Back into the bag", "It is removed from the game"], "a": 1, "w": "A drawn token goes back under its pile, out of the bag. Only the Blank token always goes back into the bag."}, {"q": "Cleanup Phase. You were the Starting Player and you have 2 cards left in hand. What do you do?", "o": ["I keep the Starting Player token and draw 5 cards", "I pass the Starting Player token to my left and draw 3 cards", "I pass the Starting Player token to my left and draw 5 cards"], "a": 1, "w": "The Starting Player token passes to the left, everyone draws back up to 5 cards in hand (here, 3), then the Round track moves forward one space."}], "b": {"tours": "Turns go round until everyone has Passed", "feu": "Intruder Phase: Fire first, Attacks second", "evenement": "Event Phase: the card, then the token from the bag", "vierge": "The Blank token always goes back into the bag", "nettoyage": "Cleanup: Starting Player, back up to 5 cards, Round track"}},
cx:{"t": "Your go: the Facility, with no guidance", "h": "Fire, a Door, a Malfunction: five situations in the same Room.", "l": {"feu": "Fire", "panne": "Malfunction", "pf": "Closed Door", "pd": "Destroyed Door", "sq": "The Room you left"}, "alt": "Your Room, with Fire, and the Corridor behind the Door", "leg": "Solid dot: you · A: Adult · squares: Hit markers", "bravo": "Five situations, no mistake: the Facility holds no more secrets for you.", "pas": [{"q": "You end your Turn in this Room with Fire. Your Section's Life Support is active. What do you lose?", "o": ["Nothing: Life Support is active", "1 Health", "1 Oxygen and 1 Health"], "a": 1, "w": "A Character ending their Turn in a Room with Fire loses 1 Health. Active Life Support only stops the Oxygen loss."}, {"q": "An Adult is waiting in the Corridor, behind a closed Door. You have a loaded Weapon. Can you fire a Burst at that Corridor?", "o": ["Yes: the Burst destroys the Door", "No: no Burst through a closed Door", "Yes, with 1 Hit fewer"], "a": 1, "w": "A closed Door blocks everything on the other side, except Noise markers: no Movement, no Burst."}, {"q": "An Event card moves the Adult towards your Room. The Door is still closed. What happens?", "o": ["It stays stuck behind the Door", "It destroys the Door instead of moving", "It goes through the Door and Attacks you"], "a": 1, "w": "Intruders that must pass through a closed Door destroy it instead of moving. A destroyed Door stays open for good."}, {"q": "Your Room gets a Malfunction marker. What can you still do there?", "o": ["Use the Room, by paying 1 more card", "No more Room action, but I can still play Search there", "Neither the Room action nor Search"], "a": 1, "w": "With a Malfunction marker, the Room's action is unavailable, in any way. Its Item icons still count: Search still works."}, {"q": "Later, the Adult came in, you dealt it 2 Hits, then you left the Room: it is alone there. An Event card moves Intruders out of Rooms: it goes back into the Corridor. What about its Hit markers?", "o": ["It keeps them", "It discards them", "It keeps 1"], "a": 1, "w": "A wounded Intruder moving into a Corridor discards its Hit markers: you have to start all over again. While you were in the Room, it would not have left: an Intruder in a Room with a Character stays in combat."}], "b": {"feu": "Ending your Turn in a Room with Fire: 1 Health", "rafale": "No Burst through a closed Door", "porte": "Intruders destroy the Door instead of moving", "panne": "Malfunction: no Room action, Search still works", "cubes": "A wounded Intruder, alone in a Room, moving into a Corridor discards its Hit markers"}},
tn:{"t": "Your go: holding on, with no guidance", "h": "Your hand, your Oxygen, your board: three moments where mistakes are common.", "l": {"cont": "Contamination", "plateau": "On your board:", "rien": "nothing", "suff": "Suffocating token", "larve": "Larva"}, "bravo": "Three moments, no mistake: you will hold on.", "pas": [{"q": "You have 5 cards in hand, including 1 Contamination card. How many cards can you discard to pay for Actions?", "o": ["5", "4", "None while the Contamination card is in hand"], "a": 1, "w": "A Contamination card has the same back as your Action cards, but it cannot pay for an Action: you have 4 left."}, {"q": "Your Oxygen counter is at 0. End of your Turn, your Section's Life Support is inactive: you must lose 1 Oxygen. What happens?", "o": ["My Character dies at once", "I get a Suffocating token and the counter stays at 0", "I lose 1 Health instead"], "a": 1, "w": "If the counter would fall below 0, you get a Suffocating token and set the counter to 0: you have one Turn to find Oxygen, or you die."}, {"q": "An effect makes you resolve an Infection Procedure. You scan the Contamination card in your hand: \"Infected\". You have no Larva. What happens?", "o": ["My Character dies", "I place a Larva on my board, then the Contamination card goes to my discard pile", "I place a Larva on my board and the Contamination card is removed from the game"], "a": 1, "w": "Infection Procedure: if a card is infected, place a Larva on your board (unless there already is one), then put all Contamination cards from your hand into your discard pile."}], "b": {"conta": "A Contamination card does not pay for an Action", "suff": "Oxygen below 0: Suffocating token, not instant death", "infection": "Infection Procedure: Larva, then Contamination cards to the discard pile"}},
st:{"t": "Your go: getting out, with no guidance", "h": "The Lander is coming. Five moments between you and the way out.", "l": {"v": "Lander", "x": "Autodestruction", "ship": ["Not here yet", "Lander landed", "Launched: escaped"], "boom": "Facility destroyed"}, "alt": "The Round track, the Landing Zone and the Lander", "leg": "1: you · 2: Bruno · A: Adult. Chloé is elsewhere in the Facility.", "bravo": "Out without a mistake. Now do it again with real Intruders.", "pas": [{"q": "The Round track reaches the Lander token's space. The top Anti-Aircraft token is revealed: inactive. What happens?", "o": ["The Lander is shot down", "The Lander lands in the Landing Zone", "The Lander waits for the next Round"], "a": 1, "w": "Anti-Aircraft inactive: the Lander lands in the Landing Zone and the Anti-Aircraft tokens are removed. Active, it would have been shot down."}, {"q": "You are in the Landing Zone and you board: a Room action, with a Noise roll. The roll brings an Adult into the Room. What about you?", "o": ["I board anyway", "The action fails: I stay in the Room", "I board after suffering its Attack"], "a": 1, "w": "Boarding requires a Noise roll: if there is an Intruder in the Room after the roll, the action fails."}, {"q": "Next Round: the Adult is gone, the Noise rolls bring nobody, Bruno and you are on board. Your Turn comes, the Section's Life Support is inactive. What do you lose?", "o": ["1 Oxygen, as at the end of every Turn", "Nothing: on board, my Turn is skipped", "1 Oxygen, but no Health"], "a": 1, "w": "On board, your Turn is skipped: you lose neither Oxygen nor Health, and you draw as usual in the Cleanup Phase."}, {"q": "Start of the Event Phase. Bruno wants to launch right now; you want to wait for Chloé. Who decides?", "o": ["All passengers must agree", "Any passenger may decide, alone", "The first in Turn order"], "a": 1, "w": "At the start of the Event Phase, any passenger may decide, alone, to launch the Lander. Everyone on board has escaped."}, {"q": "Chloé, still in the Facility, has gone into hibernation. But the Autodestruction had been started, and the Round track reaches its token. What becomes of Chloé?", "o": ["She survives: the Hibernatorium protects her", "She dies: the Facility explodes, Hibernatorium included", "She counts as escaped"], "a": 1, "w": "When the Round track reaches the Autodestruction token, the Facility explodes: everyone still inside dies, Hibernatorium included. And a hibernating Character has not escaped anyway."}], "b": {"dca": "Anti-Aircraft inactive: the Lander lands", "embarquer": "An Intruder in the Room after the Noise roll: the action fails", "bord": "On board: Turn skipped, no Oxygen or Health lost", "decoller": "A single passenger is enough to launch", "hiber": "Facility destroyed: hibernating Characters die, and hibernating is not escaping"}},
rp:{"part": "Have you played this game before?", "rep": {"t": "Yes, and I need a refresher", "l": "Fourteen situations covering the core of the game and its pitfalls. Each mistake shows you the one step to review.", "lt": "Refresher course", "h": "Answer from memory, without rereading. Nothing is saved in your progress.", "bravo": "No mistake: you are ready to play.", "revoir": "Here is what slipped. Each line marked ✗ opens the step to review."}, "av": {"t": "Mini-quiz before you play again", "l": "The skeleton of the Turn and four pitfalls, in five questions. Do it just before opening the box.", "lt": "Five questions before the game", "h": "Two minutes, from memory. Nothing is saved in your progress.", "bravo": "No mistake: enjoy your game.", "revoir": "Each line marked ✗ opens the step to review before you play."}, "sq": {"q": "Your 2 Actions are done. What is left to do before the next player goes?", "o": ["Draw back up to 5 cards", "Lose 1 Oxygen if my Section's Life Support is inactive, then 1 Health if my Room has Fire", "Nothing: the Turn ends there"], "a": 1, "w": "After your 2 Actions: Oxygen loss (your Section's Life Support inactive), then Fire damage (Room with Fire). You only draw in the Cleanup Phase."}},
ep:{"t": "Final test: a whole Round, with no help", "h": "Ten moments of a Round, from the first Movement to the Round track. No guidance; the Reference is allowed, as at the table.", "bravo": "A whole Round without a mistake. You know how to play: all you need now is the box.", "revoir": "Test over, and so is the course: you can play. Each line marked ✗ opens the step to review; you can take the test again whenever you like.", "pas": [{"q": "You pay 1 card and move into an already discovered Room, where Bruno is. Do you make a Noise roll?", "o": ["No: the Room is already discovered", "Yes", "No: Bruno is already there"], "a": 1, "w": "Every Movement causes a Noise roll, even into an occupied Room.", "lab": "Every Movement causes a Noise roll", "rev": "explorer"}, {"q": "The Noise die shows 3. Two Corridors numbered 3 are adjacent to your Room: one is empty, the other holds a Larva. What happens?", "o": ["A Noise marker in the empty Corridor, nothing else", "A Noise marker in the empty Corridor, and the Larva enters your Room", "The Larva enters your Room, no marker"], "a": 1, "w": "The die picks every Corridor with that number adjacent to your Room, and each one is resolved: the one holding an Intruder sends it in, the one that is empty and unmarked gets a Noise marker.", "lab": "Noise roll: every Corridor with the number is resolved", "rev": "jet-de-bruit"}, {"q": "The Larva enters and Attacks at once. Who, and how?", "o": ["Bruno, first in Turn order: he draws an Intruder Attack card", "Me: I get 1 Contamination card and the Larva goes on my board", "Me: I draw an Intruder Attack card"], "a": 1, "w": "The target is the player who caused the Intruder to arrive. A Larva uses no Attack card: you get 1 Contamination card in your discard pile and the Larva goes on your Character board.", "lab": "Larva Attack: Contamination, and Larva on the board", "rev": "encaisser"}, {"q": "Second Action: you play Search. The Room shows 2 Item icons. What do you do?", "o": ["I draw 1 Item card", "I draw 2 Item cards, keep 1, and the other goes back under its deck", "I draw 2 Item cards and keep both"], "a": 1, "w": "Search: draw 1 Item card per Item icon of the Room, keep 1 and put the others back under their deck, without showing them.", "lab": "Search: 1 card per Item icon, keep 1", "rev": "payer-jouer"}, {"q": "Your 2 Actions are done. Your Oxygen is at 3, your Section's Life Support is inactive, the Room has no Fire. What do you lose?", "o": ["Nothing", "1 Oxygen", "1 Oxygen and 1 Health"], "a": 1, "w": "After your 2 Actions: Oxygen loss if your Section's Life Support is inactive, then Fire damage if the Room has Fire. Here, 1 Oxygen only.", "lab": "End of Turn: 1 Oxygen if Life Support is inactive", "rev": "fin-de-tour"}, {"q": "On your next Turn, you Pass. You hold 2 Action cards and 1 Contamination card. What can you do with them?", "o": ["Nothing: I keep them all", "Discard the ones I want, the Contamination card included", "Discard the Action cards, but not the Contamination card"], "a": 1, "w": "Passing is an Action. When you Pass, you may discard as many Action and Contamination cards from your hand as you like; then your Turn is skipped until the end of the Round.", "lab": "Passing: you may discard, Contamination cards included", "rev": "fin-de-tour"}, {"q": "Intruder Phase. In a nearby Room with Fire, an Adult on its own already has 1 Hit marker. What happens to it?", "o": ["Nothing: Fire only hurts Characters", "It receives 1 Hit and Attacks nobody", "It dies"], "a": 1, "w": "Intruder Phase: each Intruder in a Room with Fire receives 1 Hit. Then Intruders Attack the Characters in their Room: here, there are none.", "lab": "Intruder Phase: Fire hits Intruders too", "rev": "feu-panne"}, {"q": "Event Phase: after the card, an Adult token is drawn from the Intruder bag. Once resolved, where does it go?", "o": ["Back into the bag", "Under its pile, out of the bag", "On the board, in a Corridor"], "a": 1, "w": "The drawn Adult token goes back under its pile of Adult tokens, out of the bag: it can be put back in later. Only the Blank token always goes back into the bag.", "lab": "A drawn token goes back under its pile", "rev": "evenement"}, {"q": "Cleanup Phase: your hand is empty, and so is your deck. What do you do?", "o": ["I do not draw this Round", "I shuffle my discard pile, Contamination cards included, and draw 5 cards", "I remove the Contamination cards from my discard pile, shuffle it and draw 5 cards"], "a": 1, "w": "Empty deck: shuffle your discard pile to make a new one. Contamination cards went there like the others and have the same back: they come back with it.", "lab": "Empty deck: shuffle your discard pile", "rev": "reactions"}, {"q": "Much later, Round 14 ends. Your Character is alive, in the Facility: neither gone nor hibernating. What now?", "o": ["I reveal my Objective", "My Character is dead", "I win if the squad's mission is accomplished"], "a": 1, "w": "The game stops at the end of Round 14: those who are neither gone nor hibernating are dead.", "lab": "End of Round 14: neither gone nor hibernating, dead", "rev": "compte-tours"}]},
tour:[
 ['The start of your Turn','You are in the Landing Zone. You must perform 2 Actions.',5,7],
 ['Action 1: Move','Cost: 1 card. You discard a card from your hand, face up: its effect is not resolved. You choose an adjacent Corridor that is still unexplored.',4,7],
 ['Exploration','You draw an Exploration card and orient it like the board. You place the Room shown and its Corridors, then you move your miniature into the new Room.',4,7],
 ['The arrival effect: a Noise roll','You roll the Noise die: 3. Only one Corridor numbered 3 is adjacent to your Room and it is empty: you place a Noise marker there.',4,7],
 ['Action 2: play an Action card','Cost: 0. You reveal Search, resolve its effect, then discard it: draw 1 Item card per Item icon of the Room, keep 1, put the others under their deck.',3,7],
 ['The end of your Turn','Your Section\'s Life Support is inactive: you lose 1 Oxygen. Your Room has no Fire: no damage.',3,6],
 ['And then?','The next player takes their Turn. When yours comes back, you perform 2 more Actions with your 3 cards, or you Pass. When everyone has Passed: Intruder Phase, Event Phase, then Cleanup, where everyone draws back up to 5 cards.',3,6]],
e:{
'cadre':{t:'The goal of the game',l:'You are a Marine sent into an infested alien Facility. The squad has a shared mission, but everyone also pursues their own Objectives: there can be several winners, or none.'},
'devant-vous':{t:'What you have in front of you',l:'Three things are enough to follow your first Turn: your 5 Action cards in hand, your Oxygen counter set to 7, your Health track. At the start, all three Life Support systems of the Facility are inactive.'},
'tour-montre':{t:'A full Turn, shown',l:'Before the details of the Actions, here is a whole Turn, as simple as it gets. Each move comes back in the following steps.'},
'deux-actions':{t:'Two Actions per Turn',l:'On your Turn, you perform 2 Actions. Each has a cost, from 0 to 2 Action cards.'},
'explorer':{t:'Moving and exploring',l:'Moving costs 1 card and takes you to the Room at the end of an adjacent Corridor. If nobody has been there yet, you discover it.',
 p:[['People often think a Noise roll only follows an Exploration.','Every Movement causes a Noise roll, even into a discovered Room, even if another Character is there.']]},
'jet-de-bruit':{t:'The Noise roll',l:'Every Movement makes noise. The die points at Corridors adjacent to your Room, or announces a Hazard. Three cases follow, from the calmest to the worst.'},
'fin-de-tour':{t:'The end of your Turn, and Passing',l:'After your 2 Actions come two checks that nothing on the table reminds you of. And when you cannot or will not act anymore, you Pass.',
 p:[['Nothing signals the end of the Turn, so it gets forgotten.','When you end your Turn, even when you Pass: your Section\'s Life Support is inactive, so you lose 1 Oxygen.'],
    ['People remember burning Intruders, not themselves.','When you end your Turn in a Room with Fire: you lose 1 Health.'],
    ['People think they Pass automatically once their hand is empty.','Pass is an Action in its own right. If you cannot perform any other Action, you must Pass.']]},
'phases':{t:'The four phases of a Round',l:'A Round always runs through the same phases: the players, the Intruders, an Event, the Cleanup.'},
'evenement':{t:'The Event Phase and the Intruder bag',l:'Every Round, an Event card shakes up the Facility, then a token drawn from the bag makes the colony grow.',
 p:[['By reflex, people put the token they just drew back into the bag.','The drawn Intruder token goes back under its stack, outside the bag. Only the Blank token always returns to the bag.']]},
'compte-tours':{t:'The Round track',l:'The Round track advances one space at each Cleanup. Three spaces matter: the Lander token\'s, the Autodestruction token\'s, and the last one.'},
'intrus-arrive':{t:'An Intruder appears',l:'Sooner or later, a Noise roll brings something in. Here is what happens when an Intruder arrives in your Room.',
 p:[['People wait for the Intruder Phase to resolve its Attack.','An Intruder that appears in a Room or enters it Attacks a Character there at once, without waiting for the Intruder Phase.']]},
'encaisser':{t:'Taking the hit: Serious Wound, Armor, Larva',l:'An Intruder Attack costs Health, inflicts a Serious Wound, or worse. The Larva follows a rule of its own.',
 p:[['People draw an Attack card for a Larva, as for the other Intruders.','When a Larva Attacks you: no Attack card. You get 1 Contamination card in your discard pile and the Larva goes onto your Character board: you are infected.']]},
'en-combat':{t:'You are in Combat',l:'As soon as an Intruder is in your Room, you are in Combat: some Actions are forbidden, and leaving has a price.',
 p:[['People leave the Room as if nothing were there.','When you Move, each Intruder in your Room and in the chosen Corridor first resolves an Attack against you, from largest to smallest, 3 at most.']]},
'securiser':{t:'Securing a Room',l:'A Secure token stops the next Attack of an Intruder that arrives. It does nothing else.',
 p:[['People feel protected against an Intruder already in the Room.','The Secure token only works against an Intruder that enters the Room or is placed in it, not against one already there. It is then discarded instead of the Attack, whether you like it or not.']]},
'phase-intrus':{t:'The Intruder Phase',l:'Once every player has Passed, the Intruders Attack.'},
'le-tir':{t:'Shooting',l:'Shooting targets an Intruder in your Room. Each shot adds a Hit, and the more Hits it carries, the more likely it is to die.',
 p:[['As in most games, people spend one Ammo for every shot.','A single shot spends no Ammo, except on the Ammo face of the die. That result applies on top of your Weapon\'s effect, unless the Weapon says "instead".']]},
'melee':{t:'Melee',l:'Without a loaded ranged Weapon, Melee remains. It costs a lot before you even roll the die.',
 p:[['People roll the die straight away.','Melee: first, get 1 Contamination card. Only then do you choose your target.'],
    ['People always take the retaliation of an Intruder that survives Melee.','You can parry the Attack of an Intruder that survives your Melee by placing a Malfunction marker on one of your Weapons. Think of it before drawing the Attack card.']]},
'la-rafale':{t:'Bursts',l:'A Burst targets an adjacent Corridor, not your Room. It spends Ammo and can hit several Intruders at once.'},
'la-reine':{t:'The Queen',l:'The Queen carries no Hit markers: her Hits advance along a track, and she has her own Health cards.',
 p:[['People shoot the Queen like an Adult, counting markers on her.','Against the Queen, the Hit first moves her marker one space along the track, then you roll the die: it is compared with the marker\'s position.']]},
'lieux':{t:'Sections, Rooms and Corridors',l:'The Facility is built during the game. Here is how to read what is in front of you.'},
'utiliser-salle':{t:'Using a Room',l:'Each Room has an effect, printed on its tile. No need to memorise them: they are all in the Rooms tab.'},
'feu-panne':{t:'Fire and Malfunction',l:'Two markers change what a Room lets you do and what it costs you.'},
'contaminations':{t:'Contamination and the Scanner',l:'Contamination cards clog your deck and may hide an infection. Only the Scanner can tell.',
 p:[['It has the same back as an Action card, so people discard it to pay.','A Contamination card never pays for an Action, even though it has the same back as an Action card.']]},
'equipement':{t:'Items: hands and Backpack',l:'What you carry fits in two hands and a Backpack.'},
'objectif':{t:'Choosing your Objective',l:'You were dealt two Objectives. Once per game, you keep only one.',
 p:[['People keep both Objectives as long as possible, to wait and see.','Choosing your Objective early pays off: the first player to choose draws 3 Action cards, the next ones 2, the last ones 1. And you never choose in the middle of an Action.']]},
'reactions':{t:'Reactions, empty deck, Robot',l:'Three rules that come up in almost every game, without belonging to a precise moment of the Turn.'},
'vaisseau':{t:'The Lander and the Anti-Aircraft',l:'The first way out alive: the Lander, if it manages to land.',
 p:[['People board without any risk.','Boarding requires a Noise roll. If an Intruder is in the Room after the roll, the Action fails.']]},
'navette':{t:'The Shuttle and hibernation',l:'Two other ways to end the game in a safe place, each with its limit.',
 p:[['People enter the Shuttle or a pod without any risk.','Entering the Shuttle or hibernating requires a Noise roll. If an Intruder is in the Room after the roll, the Action fails.']]},
'autodestruction':{t:'Autodestruction',l:'One player can doom the Facility. The Round track will say when.',
 p:[['People feel safe once hibernating.','If the Facility is destroyed, hibernating Characters die. And an Autodestruction already started still explodes if the game ends first, just before the end-of-game sequence.']]},
'fin-de-partie':{t:'The end of the game: infection and hatching',l:'Getting out is not enough: you still have to survive what you carry inside you.'},
'payer-jouer':{t:'Paying for an Action, playing a card',l:'The same Action card has two uses: play it for its effect, or discard it to pay for something else. Search is the one you will play most often early in the game.'},
'intrus-bougent':{t:'How Intruders move',l:'Intruders move as a group, towards the nearest Character. Three rules are enough to predict where they will go.'},
'intrus-evenement':{t:'Events and target priority',l:'Event cards move the Intruders all at once. When two Characters are equally close, a priority order decides.'},
'grenade':{t:'Grenades, and wounds in Corridors',l:'A Grenade hits a Corridor like a Burst, without being one. And in a Corridor, wounds are not kept.',
 p:[['People leave their Hit markers on Intruders that go into a Corridor.','A wounded Intruder that goes into a Corridor discards its Hit markers. Intruders in Corridors do not keep their wounds.']]},
'portes':{t:'Doors and reinforced Corridors',l:'Two ways to close the way: a Door stops almost everything, a reinforced Corridor makes no more noise.'},
'infection-eclosion':{t:'Infection and hatching',l:'Two procedures decide your fate when an infection comes to light. You will meet them again at the end of the game.'},
'ceinture-tactique':{t:'The Tactical Belt and Oxygen',l:'Four slots on the left of your board, for the tokens that save you: Ammo, Oxygen, Medpack, Grenade.'},
'objectif-revele':{t:'Revealing your Objective',l:'If you are still alive after infection and hatching, one question remains: did you do what you had to do?',
 p:[['People put "escaped" and "hibernating" in the same box.','A Character who escaped counts as escaped even if they die during hatching; a hibernating Character has not escaped.']]},
'premier-tour':{t:'Your first Turn, on your own',l:'Nobody tells you what to do: explore a Room, search it, then end your Turn. At the table, you will get no more help than this.'},
'rencontre':{t:"An Encounter, on your own",l:"A Noise marker, an Adult, two Secure tokens and Bruno: it is up to you to say what happens, move after move."},
'combat-seul':{t:"A Combat, on your own",l:"An Adult in your Room, a loaded Weapon, 2 Actions. Nobody reads the die for you."},
'manche-seule':{t:"A Round, on your own",l:"From the end of your Turn to the Round track: it is up to you to say what happens in each Phase."},
'complexe-seul':{t:"The Facility, on your own",l:"A Room with Fire, a closed Door, a Malfunction: the Facility is not on your side."},
'tenir-seul':{t:"Holding on, on your own",l:"Contamination, Oxygen, infection: the rules that decide whether you will still be there at the end."},
'sortir-seul':{t:"Getting out, on your own",l:"The Lander is coming. You still have to get on board, and to know who decides when it leaves."},
'epreuve':{t:"The final test",l:"A whole Round, with no guidance. The result is shown rule by rule, with the steps to review."}
}};
PARC.q={droite:{q:`An Attack makes you lose 1 Health. Which way do you move your marker on the Health track?`,o:[`To the left`,`To the right`,`It does not move: you draw a Serious Wound`],a:1,w:`Losing Health moves the marker right; regaining Health moves it left.`},
avance:{q:`At what point of the Round does the Round track move forward?`,o:[`At the start of the Player Phase`,`In the Cleanup Phase, by one space`,`After each Event card`],a:1,w:`The Round track moves forward one space at every Cleanup: it is the last step of the Round.`},
couloir:{q:`An Adult has 1 Hit in your Room. It goes into a Corridor. What happens to its Hit?`,o:[`It keeps it until it comes back into a Room`,`It is discarded: in a Corridor, an Intruder does not keep its wounds`,`It is doubled: the next Hit kills it`],a:1,w:`Intruders in Corridors do not keep their wounds: a wounded Intruder that goes into a Corridor discards its Hit markers.`},
effet:{q:`You are in a discovered Room, with no Intruder. What does it take to get its effect?`,o:[`Nothing: the effect applies as soon as you enter`,`Performing the Use the Room Action: it is what resolves the effect`,`Waiting for the Event Phase`],a:1,w:`Using a Room is an Action: the Use the Room Action is what resolves its effect.`},
deux:{q:`You have performed a first Action and no other tempts you. Can you end your Turn after a single Action?`,o:[`Yes, the second Action is optional`,`No: you must perform 2 Actions; the second may be Pass`,`Yes, by discarding 1 card`],a:1,w:`You must perform 2 Actions. If you want or can perform no other, you perform the Pass Action.`}};
/*rap*/
/* questions du rappel « Avant de continuer » : générées par outils/site/rappels.py depuis outils/site/rappels/nemesis.txt, ne pas modifier ici */
PARC.rap={
"deux-actions": {
"de": "cadre",
"q": "How many hidden Objectives do you receive at the start, and how many must you complete to win?",
"o": [
"You receive 2 and keep 1, which you must complete",
"You receive 2 and must complete both",
"You receive 1, and must complete the squad's Mission Task too"
],
"a": 0,
"w": "One personal Objective and one mission Objective. Once per game, you choose one: that is the one you must complete."
},
"payer-jouer": {
"de": "devant-vous",
"q": "An effect lets you heal 2 Health. You'd rather heal only 1. Is that allowed?",
"o": [
"Yes: you may always heal less than allowed",
"No: you heal both",
"Only if your marker is in the Healthy section"
],
"a": 0,
"w": "Healing moves the marker to the left, and you may choose to heal less than allowed."
},
"explorer": {
"de": "devant-vous",
"q": "Your Health marker reaches the space with a skull. What happens?",
"o": [
"Your Character dies: their miniature and Items are removed, you can no longer win",
"You take a Serious Wound and the marker moves back one space",
"You skip your Turns until another Character heals you"
],
"a": 0,
"w": "The skull space means your Character's death, and with it any chance of winning."
},
"jet-de-bruit": {
"de": "deux-actions",
"q": "Can you perform the same Action twice in your Turn, for example two Movements?",
"o": [
"Yes: nothing forbids it",
"No: your 2 Actions must be different",
"Yes, but the second costs 1 more card"
],
"a": 0,
"w": "You must perform 2 Actions, and you may perform the same one twice."
},
"fin-de-tour": {
"de": "payer-jouer",
"q": "You discard a Search card to pay for a Movement. Is its effect resolved?",
"o": [
"No: a card discarded to pay has no effect",
"Yes, after the Movement",
"Yes, if the Room you enter has Item icons"
],
"a": 0,
"w": "To pay, discard the cards face up: their effects are not resolved. Then resolve the Action."
},
"premier-tour": {
"de": "explorer",
"q": "You Move Cautiously into a Room that is already explored. When you arrive, what do you do before the Noise roll?",
"o": [
"You place a Secure token in the Room you enter",
"Nothing: moving cautiously spares you the Noise roll",
"You draw an Exploration card"
],
"a": 0,
"w": "When you Move Cautiously, a Secure token goes in the Room you enter; the Noise roll still happens."
},
"phases": {
"de": "jet-de-bruit",
"q": "The Noise die shows Hazard. What happens?",
"o": [
"You draw a token from the Intruder bag and resolve it in the \"Room\" column: most often, an Intruder appears in your Room",
"You place a Noise marker in every adjacent Corridor",
"Nothing: Hazard points to no Corridor"
],
"a": 0,
"w": "Hazard: something drops from the ceiling. Ignore the number on the back of the token, then put it back under its pile."
},
"evenement": {
"de": "fin-de-tour",
"q": "You have Passed. During another player's Turn, can you still play a Reaction?",
"o": [
"Yes: your Turn is skipped, but Reactions are still possible",
"No: once you have Passed, you play nothing more this Round",
"Only if you kept a card in hand when you Passed"
],
"a": 0,
"w": "After Passing, your Turn is skipped until the end of the Round, but you can still play Reactions."
},
"compte-tours": {
"de": "jet-de-bruit",
"q": "You roll a 2 on the Noise die, and no Corridor adjacent to your Room is numbered 2. What happens?",
"o": [
"Nothing",
"You place a Noise marker in the nearest Corridor",
"You roll again"
],
"a": 0,
"w": "No Corridor with that number: nothing happens."
},
"manche-seule": {
"de": "phases",
"q": "A rule must break a tie between two players, and the Starting Player is neither of them. Who has priority?",
"o": [
"The one closer to the Starting Player, clockwise",
"The one with the lower Help sheet number",
"The one with less Health"
],
"a": 0,
"w": "Priority goes to the holder of the Starting Player token or, failing that, to the closest player to them clockwise."
},
"intrus-arrive": {
"de": "phases",
"q": "Intruder Phase. The Nest is on Fire and still has Eggs. What happens?",
"o": [
"The Nest loses 1 Egg",
"Nothing: Fire only affects Intruders",
"All the Eggs in the Nest are destroyed"
],
"a": 0,
"w": "In the Intruder Phase, each Intruder in a Room with Fire takes 1 Hit, and a Nest on Fire loses 1 Egg."
},
"encaisser": {
"de": "compte-tours",
"q": "The Autodestruction token has been placed on the track. During Cleanup, the Round track reaches its space. What happens?",
"o": [
"The Facility explodes",
"The Lander tries to land",
"Nothing: only the last space ends the game"
],
"a": 0,
"w": "Lander token space: the Lander tries to land. Autodestruction token space: the Facility explodes. Last space: end of the game."
},
"en-combat": {
"de": "evenement",
"q": "You must add 2 Queen tokens to the bag, but only one is left on the pile. What do you do?",
"o": [
"You add the one that is left",
"You add nothing",
"You add a Drone to make up the difference"
],
"a": 0,
"w": "If a pile runs out, add what is left: components are limited."
},
"securiser": {
"de": "intrus-arrive",
"q": "An Intruder enters a Room with Alice and Bruno in it. Bruno's Noise roll brought it there. Whom does it attack?",
"o": [
"Bruno, who caused its arrival",
"Alice, if she is first in turn order",
"Whoever has the least Health"
],
"a": 0,
"w": "The attack targets the player who caused the Intruder's arrival; otherwise, the first in turn order among those in the Room."
},
"phase-intrus": {
"de": "encaisser",
"q": "Your Health marker is already in the Heavily Injured section. You find an Armor. Can you equip it?",
"o": [
"No: you must discard it",
"Yes, it protects you from the next point lost",
"Yes, but it goes in your Backpack"
],
"a": 0,
"w": "Marker already Heavily Injured: you cannot equip a new Armor. It never goes in the Backpack."
},
"intrus-bougent": {
"de": "en-combat",
"q": "An Adult is in your Room, and so is Bruno. Can you Trade Items with Bruno?",
"o": [
"No: Trade is a Not in Combat Action",
"Yes, for 1 card",
"Yes, if Bruno agrees"
],
"a": 0,
"w": "Not in Combat Actions are impossible in a Room with at least 1 Intruder. Trade is one of them."
},
"intrus-evenement": {
"de": "securiser",
"q": "An Adult is already in your Room. Can you place a Secure token there?",
"o": [
"No: not while an Intruder is in it",
"Yes, it will stop its next attack",
"Yes, up to 3 tokens"
],
"a": 0,
"w": "You cannot secure a Room an Intruder is in. And a token never protects you from Intruders already there."
},
"rencontre": {
"de": "phase-intrus",
"q": "Intruder Phase. Two Rooms in the Facility hold Intruders and Characters. Which one goes first?",
"o": [
"The top-left Room, then row by row",
"The Starting Player's Room",
"The Room with the most Intruders"
],
"a": 0,
"w": "Start with the top-left Room, row by row; in each Room, the largest Intruders attack first."
},
"le-tir": {
"de": "intrus-bougent",
"q": "A Corridor holds a Drone and two Adults. They must enter your Room. Who enters?",
"o": [
"Only the Drone, the largest",
"All three",
"An Adult, the smallest going first"
],
"a": 0,
"w": "When several Intruders must enter an occupied Room from a Corridor, only the largest one enters, and it attacks at once."
},
"melee": {
"de": "intrus-evenement",
"q": "An Event card shows the \"Room\" icon. What do Intruders alone in a Room, with no Character, do?",
"o": [
"They leave towards a Corridor",
"They stay where they are",
"They move two spaces towards the nearest Character"
],
"a": 0,
"w": "The \"Room\" icon moves all Intruders out of Rooms into a Corridor, except those in Combat with a Character."
},
"la-rafale": {
"de": "intrus-bougent",
"q": "Intruders look for the shortest path to you. A closed Door is on that path. Do they take it into account?",
"o": [
"No: they ignore Doors when working out the path",
"Yes: they take another path",
"Yes: they stay where they are"
],
"a": 0,
"w": "The path is worked out ignoring Doors. A closed Door they must cross, they destroy instead of moving."
},
"grenade": {
"de": "le-tir",
"q": "You Shoot a Larva in your Room and the Shooting die shows 5. What happens to it?",
"o": [
"It dies: 1 Hit kills a Larva, whatever the die",
"It survives: it would need 5 Hit markers",
"It survives, and you spend Ammo"
],
"a": 0,
"w": "Larvae die at the first Hit, whatever the die shows."
},
"la-reine": {
"de": "melee",
"q": "In Melee, the Adult survives your attack. Can you avoid its retaliation?",
"o": [
"Yes: by putting a Malfunction marker on one of your Weapons to parry",
"No: it always retaliates",
"Yes: by discarding 1 Action card"
],
"a": 0,
"w": "If it survives, it retaliates with an Intruder Attack, unless you parry with a Weapon that takes a Malfunction marker."
},
"combat-seul": {
"de": "la-rafale",
"q": "Burst: you get 1 Hit. The Corridor holds only a Drone. What happens?",
"o": [
"The Hit is lost: a Drone must take exactly 2",
"The Drone keeps 1 Hit marker until the next Burst",
"The Drone retreats into the next Room"
],
"a": 0,
"w": "Exactly 2 Hits per Drone. Hits that can't be assigned are lost, and Intruders in Corridors don't keep their wounds."
},
"lieux": {
"de": "grenade",
"q": "Your Weapon has an effect that applies when you Burst. Does it apply when you throw a Grenade?",
"o": [
"No: a Grenade is not a Burst",
"Yes, the Grenade goes through the Weapon",
"Yes, if the Weapon is loaded"
],
"a": 0,
"w": "Grenade: Burst die + 2 Hits in an adjacent Corridor. It is not a Burst: Weapon effects do not apply."
},
"portes": {
"de": "la-reine",
"q": "The Queen is activated, but no Character is in her Room. What does she do?",
"o": [
"She moves once towards the nearest Character",
"Nothing: she only attacks a Character in her Room",
"She lays 2 Larvae into the bag"
],
"a": 0,
"w": "When activated, she attacks a Character in her Room if possible; otherwise, she moves once towards the nearest one."
},
"utiliser-salle": {
"de": "la-reine",
"q": "The Queen is in a Corridor. How many other Intruders can that Corridor still hold?",
"o": [
"2",
"5",
"None"
],
"a": 0,
"w": "In a Corridor, the Queen counts as 4 Intruders: with her, there can be only 2 other Intruders."
},
"feu-panne": {
"de": "lieux",
"q": "A Corridor lies on the border between Sections A and B. Which Section does it belong to?",
"o": [
"Both",
"The one with the lower reference number",
"Neither"
],
"a": 0,
"w": "A Corridor on the border of 2 Sections is in both."
},
"complexe-seul": {
"de": "portes",
"q": "You reinforce a Corridor. Can Intruders still move through it?",
"o": [
"Yes: it makes no more noise, but it stays open",
"No: it is closed for good",
"Only the Queen"
],
"a": 0,
"w": "A reinforced Corridor is worth 0: no Noise roll places a marker there any more, but Intruders can still move through."
},
"contaminations": {
"de": "utiliser-salle",
"q": "A Room offers two effects separated by OR. What do you resolve with a Room action?",
"o": [
"Only one of them, your choice",
"Both, in order",
"The first, then the second for 1 more card"
],
"a": 0,
"w": "When a Room offers two effects separated by OR, you choose one."
},
"infection-eclosion": {
"de": "feu-panne",
"q": "An Event spreads Fire from a neighbouring Room to yours. A closed Door separates the two Rooms. Does your Room catch Fire?",
"o": [
"No: a closed Door stops Fire",
"Yes: Fire goes under Doors",
"Yes, if your Room has a Malfunction"
],
"a": 0,
"w": "Some Events spread Fire to adjacent Rooms; a closed Door stops it."
},
"equipement": {
"de": "feu-panne",
"q": "Your rifle has a Malfunction marker. Can you still use the Tactical Gear tokens on it?",
"o": [
"Yes: only the Weapon itself can no longer be used",
"No: they are blocked while the Malfunction stays",
"No: they are discarded"
],
"a": 0,
"w": "With a Malfunction, a Heavy Item can no longer be used at all, but its Tactical Gear tokens remain usable."
},
"ceinture-tactique": {
"de": "contaminations",
"q": "An effect gives you a Contamination card. Where do you put it?",
"o": [
"In your discard pile",
"In your hand",
"On top of your deck"
],
"a": 0,
"w": "A Contamination card you receive goes into your discard pile. It will come back into your hand with your Action cards."
},
"objectif": {
"de": "infection-eclosion",
"q": "During the game, a hatching kills your Character. What is placed in your Room?",
"o": [
"1 Adult, which attacks if another Character is there",
"1 Larva",
"Nothing"
],
"a": 0,
"w": "Hatching during the game: your Character is killed and 1 Adult appears in your Room; if another Character is there, it attacks them."
},
"reactions": {
"de": "equipement",
"q": "Each of your hands already holds a Heavy Item. You find a Weapon. How do you take it?",
"o": [
"By discarding one of the Items you carry",
"By putting it in your Backpack",
"You can't until a hand is free"
],
"a": 0,
"w": "One Heavy Item per hand. Hands full: discard a carried Item to take the new one. The Backpack only takes regular Items."
},
"tenir-seul": {
"de": "ceinture-tactique",
"q": "With the Use any Tactical Gear action, can you move an Ammo token from one Weapon to another?",
"o": [
"No: you may rearrange your tokens, except from one Weapon to another",
"Yes, freely",
"Yes, if both Weapons are in your hands"
],
"a": 0,
"w": "You may rearrange your tokens between slots, except from one Weapon to another."
},
"vaisseau": {
"de": "objectif",
"q": "You choose your Objective. What do you do with the other card?",
"o": [
"You remove it, without showing it",
"You reveal it to the other players",
"You keep it aside until the end"
],
"a": 0,
"w": "Keep 1 Objective card, remove the other without showing it. This is not an Action."
},
"navette": {
"de": "reactions",
"q": "The \"Duck and Cover\" card asks you to discard 1 more card. You have no other card in hand. Can you play it?",
"o": [
"No: you may only choose an effect you can resolve in full",
"Yes, without discarding",
"Yes, by losing 1 Health"
],
"a": 0,
"w": "You may only choose an effect if you can resolve it in full."
},
"autodestruction": {
"de": "reactions",
"q": "When is the Robot card revealed?",
"o": [
"When a Room is connected to the Hibernatorium for the first time",
"During setup",
"When a Character enters Life Support Control A"
],
"a": 0,
"w": "Once the card is revealed, the Robot can be activated. Only one of the 6 Robot cards is used per game."
},
"fin-de-partie": {
"de": "vaisseau",
"q": "At Life Support Control B, you look at the Anti-Aircraft tokens. Can you show them to the others?",
"o": [
"No: you may say what you saw, or lie, but not show them",
"Yes, if all players agree",
"No, and you may not talk about them"
],
"a": 0,
"w": "You check them in secret and may reorder them. What you say about them, true or false, is up to you."
},
"objectif-revele": {
"de": "navette",
"q": "Two Characters want to leave with the Escape Shuttle. How many can get in?",
"o": [
"Only one",
"Two",
"Everyone who passes their Noise roll"
],
"a": 0,
"w": "The Shuttle has only one seat."
},
"sortir-seul": {
"de": "autodestruction",
"q": "You start the Autodestruction during Round 6. On which space do you place the token?",
"o": [
"On the Round 11 space: 5 Rounds later, 4 spaces in between",
"On the last space of the Round track",
"On the next space"
],
"a": 0,
"w": "The token goes 5 Rounds after the current one, or after the last space if fewer are left. Only the Reactor can stop it."
},
"epreuve": {
"de": "fin-de-partie",
"q": "End of the game, no Larva on your board. Before the Infection procedure, what do you take into your hand?",
"o": [
"Your deck and your discard pile",
"4 cards from your deck",
"Nothing: you only scan your hand"
],
"a": 0,
"w": "No Larva: take your deck and discard pile into your hand, then resolve an Infection procedure; if a Larva appears, a hatching follows."
}
};
/*/rap*/
