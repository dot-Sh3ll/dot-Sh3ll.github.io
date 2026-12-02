/* ---------- learning path (batches 3 and 4, 01/12/2026): titles, introductions, positions, pitfalls, new questions and exercises of the steps.
   The prose comes from the original chapters (CH, in chapitres.js), cut by the <!--f:name--> markers and assembled by STEPS in page.html. ---------- */
const PARC={
blocs:['The basics','Your first turn','Reading and resolving a card','The Market','Unrest and Regions','The round and Glory','The end of the game'],
pos:['The whole game','At the start of your turn: the order','Activate order, at any time','End of your turn: Cleanup','When you must draw','When you play a card','Activate or Innovate order','End of the round: the Solstice','End of the game','The whole turn','The whole round'],
ui:{assez:"Result: {n} out of {t} with no mistake. This step is finished. The lines marked ✗ are worth reviewing; you can try again whenever you like.",court:"Result: {n} out of {t} with no mistake. Look at the lines marked ✗, then try again: you need at least {m} out of {t} to finish this step.",br:"Good habit",brs:"Good habits",pos:'In the turn',piege:'Pitfall',ref:'For reference',non:'Not quite.',oui:'Right.',revoir:'Review “{t}”',sit:'What do you do?',verif:'Check that you understood',rappelT:'Before you go on: do you remember?',rappelP:'One question on a step you have already read. Recalling a rule from memory fixes it better than rereading it, and at the table nobody will show you the text.',
 fait:'✓ Step completed.',etape:'Chapter {c} of {nc} · {p} · step {e} of {ne}',hp:'Outside the path',hpNote:'Outside the path: read this step when the time comes, box open. It does not count towards your progress.',
 prog:'{n} chapter{s} completed out of {t}',prec:'Previous step',suiv:'Next step',finP:'Outside the path: set up a game',aideB:'Open the reference sheet',menuO:'Show contents',menuF:'Hide contents',
 defiT:'Already know this?',defiP:'Try “{t}”. Pass it on the first attempt and this chapter counts as known: only its good habits will be left to read.',defiB:'Try',connuT:'Chapter counted as known. Its good habits, worth reading anyway:',pause:'End of the chapter “{b}”. This is a good place to stop: picking up again tomorrow fixes things better than rushing on.',jouer:'You have reached the end of the path. Play a first game in the coming days: that is what will fix the rest.',retT:'Welcome back: three questions before you go on',retP:'They are about steps you have completed. A wrong answer offers to review the step.',retPasser:'Skip',entreeT:'Have you played this game before?',entreeP:'Two shortcuts, without redoing the whole path.',
 hpIt:'Set up a game',hpI:'Setup, to follow with the box open, and what you need to know about the rulebook.',hpPt:'Variants and solo',hpP:'The variants and the solo game against the Bot, to read when the time comes.'},
e:{
but:{t:'The goal and the two endings',l:'You lead a nation: a deck of cards that grows and changes. Two possible endings, worth keeping in mind from now on; the details come in the last chapter.'},
ressources:{t:'Your resources and your tokens',l:'Two things to know before your first turn: your three resources, and the tokens on your State card.',
 p:[['You pay Materials with Population.','Only Progress replaces another resource, 1 Progress for 1 Population or for 2 Materials, with no change given.'],
    ['You spend the resources placed on a card.','Placed on a card, a resource cannot be spent, cannot be moved and does not score, unless a card says otherwise.']]},
ordres:{t:'Three orders',l:'Every turn starts with a choice: one order out of three. Nearly always, it will be Activate.',
 p:[['You take Actions during Innovate or Revolt.','The Innovate and Revolt orders take the whole turn, with no Action and no Exhaust ability. Only Passive abilities stay active.']]},
'tour-montre':{t:'A full turn, shown',l:'Before the detailed rules, here is a whole turn of the Scythians, from the order to Cleanup. Every move will come back in the following steps.'},
jouer:{t:'Take an Action, play a card',l:'An Action is most often playing a card from your hand. Some cards then stay in front of you.'},
epuiser:{t:'Exhaust',l:'Your cards left in play often have an Exhaust ability. One token per card and per turn.',
 p:[['You keep a “when…” ability for later.','A “when…” ability answers an event and resolves right after the sentence that triggered it, not later.'],
    ['You Exhaust the same card twice in a turn.','One Exhaust token per card, and only if you still have a token on your State card.']]},
gagner:{t:'Gaining cards',l:'Your nation grows through the cards you gain. Two verbs keep coming back: Acquire and Break through.'},
nettoyage:{t:'Cleanup',l:'Every turn ends with a four-step Cleanup. Nothing on the table reminds you of it.',
 p:[['You take the Cleanup Progress from your reserve, or forget it.','The Cleanup Progress comes from the supply, and you place it on a Market card at every Cleanup.'],
    ['As in other games, you go back down to 5 cards.','At Cleanup, if you have 5 cards or more, you do not draw, and nothing forces you to discard.']]},
melanger:{t:'Shuffle and grow your nation',l:'When your deck is empty and you must draw, you shuffle your discard pile. That is when your nation evolves.',
 p:[['You shuffle your discard pile without adding anything, or you add two cards.','Before shuffling, you may add a single card per turn, and you need an available Exhaust token, placed as a marker.'],
    ['A “Draw, if possible” effect triggers a shuffle.','“Draw, if possible” never triggers a shuffle: with an empty deck, you simply do not draw.'],
    ['You forget to flip your State card when the Accession arrives.','The Accession in your discard pile: flip your State card, you are now Empire.']]},
'premier-tour':{t:'Your first turn, on your own',l:'The Scythians’ turn, yours to play, without guidance: no message tells you whether a move is right before the review.'},
lire:{t:'Reading a card',l:'Everything a card does is written on it. You still need to know where to look.',
 p:[['You play an Empire card while still Barbarian.','The State icon only limits playing from your hand: as a Barbarian, you can still Acquire or Break through for an Empire card.'],
    ['Once Empire, you stop using your Barbarian cards in play.','Already in play, a Barbarian card keeps its Exhaust ability, even once you are an Empire.']]},
phrases:{t:'Sentence by sentence, as much as possible',l:'Cards are read literally. Four principles to know what you must do.',
 p:[['You treat the whole text as optional, or all of it as mandatory.','Only what follows “may” is optional; everything else is mandatory, as much as possible.']]},
couts:{t:'Costs',l:'Whatever comes before “to” is a cost, and a cost is never paid by half.',
 p:[['You play a card paying only part of its cost.','A mandatory cost is paid in full, otherwise you do not play the card.']]},
choisir:{t:'Choose, all players, Attacks',l:'Three things to read on a card: “Choose” (you resolve only one option), “all players” (you included) and the Attack icon (all other players).',
 p:[['You think you are left out of “all players”.','“All players” includes you; only “all other players” leaves you out.'],
    ['You resolve two options of a Choose.','In a Choose, you resolve only one option; if it asks for a payment you cannot make, you must choose another.']]},
gratuite:{t:'Free Action, gaining an Action',l:'Two exceptions to the count of your 3 Action tokens.',
 p:[['A free Action costs nothing.','A free Action costs no Action token, but the costs written on the card are still due.']]},
'resoudre-seul':{t:'Resolving, on your own',l:'Six card texts, without guidance. For each one, say what the rules require.'},
acquerir:{t:'Acquire',l:'To Acquire is to take a visible card from the Market, with everything that comes with it.',
 p:[['You Acquire a card without taking the Unrest tucked under it.','Acquiring gives you the card, its resources and its Unrest. To avoid the Unrest, you must Break through.']]},
innover:{t:'Break through',l:'Breaking through avoids the Unrest, and lets you take a face-down card.',
 p:[['You Break through for a Fame card with the Innovate order.','Innovate breaks through for a Region card, an Uncivilised card, a Civilised card or a Tributary card, never a Fame card.']]},
'pioche-vide':{t:'When the deck is empty',l:'Tributaries have no deck of their own, and a deck can run out. The search rule.',
 p:[['You search the Main deck as soon as no visible card suits you.','You search the Main deck only if the deck of that category is empty, or for a Tributary card.']]},
remplacer:{t:'The Market refills',l:'The Market always holds five cards. Any emptied slot is refilled at once.'},
'marche-seul':{t:'The Market, on your own',l:'Six decisions on a drawn Market, without guidance.'},
instabilites:{t:'Getting rid of Unrest',l:'Unrest clogs your deck. Three ways to get rid of it.',
 p:[['You play an Unrest card for free.','Playing an Unrest takes an Action, then 3 Materials, or 1 Population, or 2 discarded cards.'],
    ['You take the last Unrest from the pile without thinking.','Taking the last Unrest of the pile triggers the Collapse: the game stops at once.']]},
abandonner:{t:'Abandon and Recall',l:'Your Region cards stay in play. Two verbs take them out.',
 p:[['You lose the resources and the Garrisoned card of an Abandoned Region.','Abandoned Region card: its resources go back to your reserve, and the Garrisoned card follows the Region card.']]},
reserver:{t:'Garrison',l:'A way to slim down your deck: tuck a card under another.',
 p:[['You forget to count a Garrisoned card, or you play it.','A Garrisoned card is no longer in play: you do not play it. But it scores.']]},
histoire:{t:'History',l:'Some cards leave the game for good, without losing their points.'},
'zone-seul':{t:'Unrest and Regions, on your own',l:'Six decisions about your play area, without guidance.'},
solstice:{t:'The Solstice',l:'The Solstice closes every round, when the last player has finished their turn.',
 p:[['You Exhaust during the Solstice.','During the Solstice, no Action and no Exhaust ability. Only Passive abilities stay active.'],
    ['You resolve your Solstice effects in the order they were placed.','When you have several Solstice effects, you decide their order.']]},
familles:{t:'Exhaust, Passive, Solstice',l:'Three kinds of lasting effects, told apart by when they act.'},
gloire:{t:'Glory and Fame',l:'Fame cards are the ones worth the most victory points. The Glory card lets you Abandon three Region cards to gain a Fame card.'},
roi:{t:'King of Kings',l:'The card at the very bottom of the Fame deck. You do not gain it: you resolve it, once per player.'},
'manche-seule':{t:'A round, on your own',l:'From the last turn of the round to the Solstice, then Glory: six decisions without guidance.'},
decompte:{t:'The Countdown',l:'The normal ending: four triggers, then a little more play.',
 p:[['You stop the game as soon as the Countdown is triggered.','Countdown triggered: you finish the current round, Solstice included, then play one full round, Solstice included.']]},
effondrement:{t:'The Collapse',l:'The sudden ending: when the Unrest pile is empty.',
 p:[['You finish the round after a Collapse.','After a Collapse, the game stops instantly, even if a Countdown had already started.']]},
compter:{t:'Counting points',l:'Four kinds of points, and a few counting rules.',
 p:[['A star card scores everything its text says.','A variable value is capped at 10 points per card, Power card included.'],
    ['You forget the Progress in your reserve, or count the Progress placed on cards.','Each Progress in your reserve is worth 1 point. Placed on a card, it does not count.']]},
'decompte-seul':{t:'The end of the game, on your own',l:'Six end-of-game moments, without guidance.'},
epreuve:{t:'Final test: a round, without help',l:'Ten moments of a two-player round, with cases you have not seen yet. The reference sheet is allowed, as at the table.'}
},
/* context added to a question of the original chapters that referred to the previous question (“the same card”) */
qsit:{'marche:1':'A visible Uncivilised in the Market has 2 Progress on it and an Unrest under it.'},
/* new questions, named in STEPS by their key */
q:{
jouee:{q:'You play an Unrest as an Action and pay its cost. Where does it go next?',o:['It goes back to the common pile','Into your discard pile','It stays in play in front of you'],a:0,w:'Played as an Action, an Unrest goes back to the pile.'},
jouer:{q:'You play Carpathians, a Region card, with an Action. Where does the card go once its text is resolved?',o:['It stays in play in front of you','Into your discard pile','Into your History'],a:0,w:'Regions are permanent cards: they stay in your play area until an effect takes them out.'},
deuxfois:{q:'If you have already Exhausted a card, can you Exhaust it a second time in the same turn?',o:['No: once per turn and per card','Yes, with another Exhaust token','Yes, by spending an Action'],a:0,w:'A card that already carries an Exhaust token cannot be Exhausted again this turn.'},
cinq:{q:'Cleanup. You have 6 cards in hand and nothing to discard. What do you do at step 4?',o:['Nothing: you do not draw, and you keep your 6 cards','You discard down to 5','You draw 1 card anyway'],a:0,w:'Step 4: draw up to 5 cards. With 5 or more, you do not draw, and nothing forces you to discard.'},
sipossible:{q:'An effect says “Draw 2 cards, if possible”. Your deck is empty. What happens?',o:['You draw nothing','You shuffle your discard pile and draw 2','You draw from the Nation deck'],a:0,w:'“If possible”: with an empty deck, you simply do not draw, and you do not shuffle.'},
choisir:{q:'“Choose: gain 2 Materials OR pay 1 Progress to gain 2 Population.” You have no Progress. What do you do?',o:['I gain 2 Materials','I choose the Population and gain nothing','I resolve nothing'],a:0,w:'An option whose payment you cannot make cannot be chosen: you take the other one.'},
renommee:{q:'You declare the Innovate order. A Fame card in the Market tempts you. Can you Break through for it?',o:['No: Innovate breaks through for a Region card, an Uncivilised card, a Civilised card or a Tributary card','Yes, without the Unrest','Yes, if it is visible'],a:0,w:'Innovate never breaks through for a Fame card.'},
reservee:{q:'An Uncivilised card is Garrisoned under one of your Region cards. What can you do with it?',o:['Nothing during the game, but it scores','Play it with an Action','Spend it like a resource'],a:0,w:'A Garrisoned card is no longer in play: you do not play it. But it counts in your score.'},
familles:{q:'A card in play has a Passive effect. During Revolt, does it act?',o:['Yes: a Passive is always active while the card is in play','No: Revolt blocks everything','Only if you Exhaust it'],a:0,w:'Passive abilities stay active at all times, Solstice and the Innovate and Revolt orders included.'},
roi:{q:'Only King of Kings is left in the Fame deck, and an effect makes you gain a Fame card. What happens?',o:['You resolve King of Kings','You gain nothing','You gain King of Kings into your hand'],a:0,w:'When King of Kings is the only card left, any effect that makes you gain a Fame card makes you resolve it instead. Once per player and per game.'},
progres:{q:'End of the game: 3 Progress in your reserve, 2 placed on one of your cards. How many points do these Progress score?',o:['3','5','0'],a:0,w:'Each Progress in your reserve is worth 1 point. Those placed on a card do not count, unless the card says otherwise.'}
},
/* the turn shown: [title, text] per step; the drawing of each step is in page.html (TM) */
tm:{t:'A full turn, step by step',h:'You decide nothing: move the turn forward and watch what each move costs. The choices are legal, not necessarily the best.',n:'Step {n} of {t}',prec:'Previous',suiv:'Next',fini:'The whole turn has been shown. The following steps go through each move.',
 pas:[['The start of the turn','You play the Scythians, still Barbarian. The Tents are in play. Reserve: 3 Materials, 2 Population, 1 Progress. Hand: Carpathians, Conquer, Advance and two Unrest. 3 Action tokens and 5 Exhaust tokens on your State card.'],
  ['The order','You declare Activate: you have cards to play and an Exhaust ability in play.'],
  ['Action 1: Carpathians','You remove an Action token and play Carpathians. It is a Region card: it stays in play and gives you 1 Population. Its text lets you Garrison a card: you tuck an Unrest under it.'],
  ['Exhausting the Tents','The Tents answer the Region card you have just played. You move an Exhaust token onto them: 1 more Population.'],
  ['Action 2: Conquer','You pay 2 Population to Acquire the Region card in the Market. It goes to your hand, with no Unrest: there is never one under a Region card. Conquer goes to your discard pile and the Market refills.'],
  ['Action 3: the Unrest','You play the other Unrest by paying 3 Materials. It goes back to the common pile. No Action token left.'],
  ['Cleanup, step 1','You place 1 Progress from the supply on a Market card: here, the Civilised card.'],
  ['Cleanup, steps 2 and 3','Your 3 Action tokens and your 5 Exhaust tokens go back to your State card. You keep the 2 cards left in your hand.'],
  ['Cleanup, step 4, and the shuffle','You draw the 2 cards of your deck; you need 3. Deck empty: the top card of your Nation deck goes to your discard pile, with an Exhaust token on the Nation deck as a marker. You shuffle your discard pile and draw the last card. Next player.']]},
tb:{effet:'Effect',quelc:'Any card of this kind: its text does not matter here.',epuisee:'Exhausted this turn',type:{carpates:'Region'},jouer:'Play',epuiser:'Exhaust',aucune:'no cards',txtT:'What these cards do',txtG:'Cards named only by their category (Region, Tributary, Uncivilised, Civilised) and the “?” cards are any card of that kind: their text does not matter here.',txt:{tentes:'Exhaust: when you play a Region, exhaust this card to gain 1 Population.',carpates:'Gain 1 Population. You MAY garrison 1 card.',conquete:'Choose: pay 2 Population to acquire a Region or a Tributary, OR pay 3 Population to break through for a Region or Tributary.',progres:'Choose: pay 3 Materials to acquire an Uncivilised or a Civilised, OR pay 5 Materials to break through for an Uncivilised or Civilised.',ins:'Choose: pay 1 Population OR discard 2 cards OR pay 3 Materials. If you do, return this card to the Unrest pile.'},etat:'State card',barbare:'Barbarian',action:'Actions',epuise:'Exhaust',res:['Mat.','Pop.','Prog.'],jeu:'In play',main:'Hand',deck:'Deck',def:'Discard',nat:'Nation deck',marche:'Market',ins:'Unrest',vide:'—',
 alt:'Your nation: the State card and its tokens, your reserve, your cards in play and in hand, your decks, then the Market',leg:'Gold token: an Action token; blue token: an Exhaust token; a card in play marked with a blue token is Exhausted. In the Market, “Unrest”: an Unrest under the card; the dots: the Progress placed on it.',
 cat:{reg:'Region',tra:'Uncivilised',civ:'Civilised',vas:'Tributary',ren:'Fame'},sous:'Under it:',unMat:'1 Material on it',slots:'Two slots from the Main deck, then Civilised, Uncivilised, Region.',
 n:{tentes:'Tents',carpates:'Carpathians',conquete:'Conquer',progres:'Advance',ins:'Unrest',region:'Region',vassal:'Tributary',tradition:'Uncivilised',civilise:'Civilised',carte:'?'},
 cc:{tentes:'reg',conquete:'tra',progres:'tra',ins:'ins',region:'reg',carpates:'reg',vassal:'vas',tradition:'tra',civilise:'civ',carte:'x'}},
sc:{pas:'Moment {n} of {t}',non:'No.',suite:'Continue',voir:'See the review',re:'Start again',revoir:'Review “{t}”',revoir2:'Look at the lines marked ✗, then start again: one run without mistakes completes this step.'},
cs:{
 c3:{t:'Your turn: six card texts, without guidance',h:'For each card, say what the rules require. Your reserve is shown under the card.',bravo:'Six cards read without a mistake: you know how to resolve a text.',
  b:{payer:['Progress replaces: 1 for 1 Population or 2 Materials','ressources'],pouvoir:['Only “may” makes something optional','phrases'],cout:['A cost is paid in full, or the card is not played','couts'],choisir:['Choose: one option only, one you can pay','choisir'],tous:['“All other players” does not include you','choisir'],gratuite:['Free Action: no token, but not free of cost','gratuite']},
  pas:[{k:'payer',c:'Pay 2 Materials to gain 3 Population.',r:'Reserve: 1 Material, 0 Population, 1 Progress.',q:'Can you play this card?',o:['Yes: 1 Material and 1 Progress are enough','No: 1 Material is missing','Yes: 1 Material and 1 Population'],a:0,w:'1 Progress is worth 2 Materials, with no change given: with your Material, the total is three.'},
   {k:'pouvoir',c:'Gain 1 Progress. You may Pay 3 Materials to Acquire a Region card.',r:'Reserve: 0 Materials, 0 Population, 0 Progress.',q:'Can you play this card?',o:['Yes: you gain 1 Progress, the rest is optional','No: you cannot pay the 3 Materials','Yes, and you Acquire the Region card without paying'],a:0,w:'What follows “may” is optional. The first sentence resolves: 1 Progress.'},
   {k:'cout',c:'Pay 2 Population to Draw 2 cards.',r:'Reserve: 0 Materials, 1 Population, 0 Progress.',q:'Can you play this card?',o:['No: the cost cannot be paid in full','Yes: you pay 1 Population and draw 1 card','Yes: you pay 1 Population and draw 2 cards'],a:0,w:'A mandatory cost that cannot be paid in full prevents you from playing the card.'},
   {k:'choisir',c:'Choose: gain 2 Materials OR pay 1 Progress to gain 3 Population.',r:'Reserve: 2 Materials, 0 Population, 0 Progress.',q:'What can you do?',o:['Gain 2 Materials','Choose the Population and gain nothing','Resolve both options'],a:0,w:'One option only. The one that asks for a Progress you do not have cannot be chosen: you take the other.'},
   {k:'tous',c:'Attack. All other players Recover an Unrest card.',r:'Three-player game.',q:'Who is affected?',o:['Your two opponents, not you','All three players, you included','One opponent of your choice'],a:0,w:'An Attack affects all other players, as much as possible. “All other” does not include you.'},
   {k:'gratuite',c:'Pay 1 Population to gain 2 Materials.',r:'No Action token left. Another card lets you play this one as a free Action. Reserve: 0 Population, 1 Progress.',q:'Can you play it?',o:['Yes: without an Action token, paying 1 Progress instead of the Population','Yes, without paying anything: it is free','No: you have no Action token left'],a:0,w:'Free means without an Action token. The written cost is still due, and 1 Progress is worth 1 Population.'}]},
 c4:{t:'Your turn: the Market, without guidance',h:'Answer without rereading. The drawing shows the Market at each moment.',bravo:'Six decisions without a mistake: the Market holds no more secrets.',
  b:{acq:['Acquire: the card, its resources and its Unrest','acquerir'],complete:['The Market refills, with an Unrest except under a Region card','remplacer'],inn:['Break through: the Unrest goes back to the pile','innover'],fouille:['You search only if the deck of the category is empty','pioche-vide'],renommee:['Innovate never breaks through for a Fame card','innover'],remplacer:['First two slots: refilled from the Main deck','remplacer']},
  pas:[{k:'acq',q:'You Acquire the Civilised card, which has 2 Progress on it and an Unrest under it. What do you get?',o:['The card, the 2 Progress and the Unrest','The card and the 2 Progress','The card only'],a:0,w:'Acquire: you gain the resources placed on it and the card, with the Unrest tucked under it.'},
   {k:'complete',q:'The Civilised card slot is refilled with a new Civilised. What happens next?',o:['An Unrest from the pile is tucked under it','Nothing','1 Progress is placed on it'],a:0,w:'An Unrest is tucked under the new card, unless it is a Region card.'},
   {k:'inn',q:'With a card, you Break through for the visible Uncivilised, which has 1 Progress on it and an Unrest under it. What happens to the Unrest?',o:['It goes back to the pile; you gain the card and the Progress','It comes with the card','It stays on the slot'],a:0,w:'Breaking through for a visible card: you gain its resources, and the Unrest under it goes back to the pile.'},
   {k:'fouille',q:'Next turn, Innovate order. You want a Civilised card, but not the one in the Market. The Civilised deck still has cards. What do you do?',o:['I take the top card of the Civilised deck','I search the Main deck','Nothing: it has to be visible'],a:0,w:'Breaking through lets you take the top face-down card of the Civilised deck. As long as it has cards, no searching the Main deck.'},
   {k:'renommee',q:'Still with the Innovate order: what if you took a Fame card instead?',o:['Impossible with Innovate','Possible, without the Unrest','Possible, by paying 2 Progress'],a:0,w:'Innovate breaks through for a Region card, an Uncivilised card, a Civilised card or a Tributary card, never a Fame card.'},
   {k:'remplacer',q:'An opponent takes the card in the first slot. Where does the replacement come from?',o:['From the Main deck','From the deck of its category','From the Exile pile'],a:0,w:'The first two slots are refilled from the Main deck; the others from the deck of their slot.'}]},
 c5:{t:'Your turn: your play area, without guidance',h:'Six moments with your Region cards and your Unrest.',bravo:'Six decisions without a mistake: your Region cards and your Unrest hold no more pitfalls.',
  b:{ins:['Playing an Unrest: an Action, then a payment','instabilites'],pacif:['Revolt returns all the Unrest in your hand, without paying','instabilites'],aband:['Abandon: resources to your reserve, the Garrisoned card follows','abandonner'],rappel:['Recall: the Region card goes back to your hand','abandonner'],reserve:['A Garrisoned card scores','reserver'],hist:['History leaves the game, its points count','histoire']},
  pas:[{k:'ins',q:'You have 1 Action left, 2 Materials, 0 Population, 0 Progress and 3 other cards in hand. You play an Unrest to get rid of it. How do you pay?',o:['An Action, and 2 discarded cards','An Action and 2 Materials','The Action is enough'],a:0,w:'It takes 3 Materials, or 1 Population, or 2 discarded cards. Here, only the 2 cards are possible.'},
   {k:'pacif',q:'Next turn: your hand holds 4 Unrest. Which order returns them all without paying anything?',o:['Revolt','Innovate','Activate'],a:0,w:'Revolt returns to the pile as many Unrest from your hand as you want, without paying anything; it takes your whole turn.'},
   {k:'aband',q:'You Abandon Carpathians, which has 1 Material on it and a Garrisoned Unrest under it. What happens to them?',o:['The Material goes to your reserve, the Unrest follows Carpathians to your discard pile','They stay in play','They go back to the supply and the pile'],a:0,w:'The resources placed on it go back to your reserve; the Garrisoned card follows the Region card.'},
   {k:'rappel',q:'A card makes you Recall a Region card. Where does it go?',o:['To your hand','To your discard pile','To your History'],a:0,w:'Recall: the Region card goes back to your hand. Abandon: it goes to your discard pile.'},
   {k:'reserve',q:'End of the game: a 2-point Uncivilised is Garrisoned under a Region card. Does it count?',o:['Yes, its 2 points count','No: it is no longer in play','Only if the Region card is occupied'],a:0,w:'A Garrisoned card is no longer in play, but it counts in your score.'},
   {k:'hist',q:'A card makes you archive an Uncivilised card in your History. Will you see it again?',o:['No, but its points count','Yes, at the next shuffle','Yes, by Recalling it'],a:0,w:'Archived under your Power card, it leaves the game for good. Its points still count.'}]},
 c6:{t:'Your turn: a round, without guidance',h:'From the last turn of the round to the Solstice, then Glory in the next round.',bravo:'Six decisions without a mistake: you know how to end a round.',
  b:{solstice:['After the last turn: the Solstice','solstice'],epuiser:['No Action and no Exhaust during the Solstice','solstice'],ordre:['You decide the order of your Solstice effects','solstice'],passif:['Passive: always active','familles'],gloire:['Glory: three Region cards to Abandon','gloire'],roi:['King of Kings, the last Fame card','roi']},
  pas:[{k:'solstice',q:'You are the last player of the round and you finish your Cleanup. What happens?',o:['The Solstice: everyone resolves their Solstice effects','A new round begins','The first player plays again at once'],a:0,w:'When the last player has finished their turn, everyone resolves their Solstice effects. Then a new round begins.'},
   {k:'epuiser',q:'During the Solstice, one of your Region cards reads “Exhaust: gain 2 Materials”. Can you use it?',o:['No','Yes, if it has no token on it','Yes, by paying an Action'],a:0,w:'During the Solstice, no Action and no Exhaust ability.'},
   {k:'ordre',q:'Two Solstice effects: one makes you pay 1 Population, the other gives you 1. You have none. What do you do?',o:['I resolve the one that gives first, then I pay','I must resolve the first one placed first','I resolve neither'],a:0,w:'When you have several effects, you decide their order.'},
   {k:'passif',q:'One of your cards has a Passive effect. Does it act during the Solstice?',o:['Yes','No','Only if you Exhaust it'],a:0,w:'Passive abilities stay active, the Solstice included.'},
   {k:'gloire',q:'Next round. You have two Region cards in play and the Glory card in hand. Can you play it for a Fame card?',o:['No: you must Abandon three Region cards','Yes, by Abandoning the two','Yes, by paying for the third in Materials'],a:0,w:'The Glory card makes you Abandon three Region cards in play: you need three in front of you.'},
   {k:'roi',q:'Later, only King of Kings is left in the Fame deck, and you gain a Fame card. What happens?',o:['You resolve King of Kings','You gain nothing','You shuffle the Exile pile to draw one'],a:0,w:'When King of Kings is the only card left, any effect that makes you gain a Fame card makes you resolve it. Once per player and per game.'}]},
 c7:{t:'Your turn: the end of the game, without guidance',h:'Six end-of-game moments, in two different games.',bravo:'Six decisions without a mistake: you know how to end and score a game.',
  b:{dec:['Countdown: finish the round, then one full round','decompte'],eff:['Collapse: immediate stop, the fewest Unrest wins','effondrement'],plafond:['A variable card is capped at 10','compter'],progres:['Progress in your reserve counts, not on cards','compter'],hist:['History counts in your score','histoire'],egal:['Collapse with a tie: broken by points','effondrement']},
  pas:[{k:'dec',q:'First game. A player Develops the last card of their Development area, in the middle of the round. What happens?',o:['You finish the round, Solstice included, then play a full round, then score','You score at once','You finish the round, then score'],a:0,w:'The Countdown is triggered: end of the current round, Solstice included, then a last full round, Solstice included. Then you score.'},
   {k:'plafond',q:'Scoring. Your star card says “1 point per Region”; you have 12 Regions. What is it worth?',o:['10','12','0'],a:0,w:'A variable value is capped at 10 points per card.'},
   {k:'progres',q:'You have 4 Progress in your reserve and 2 placed on a card. How many points?',o:['4','6','0'],a:0,w:'Each Progress in your reserve is worth 1 point; those placed on a card do not count.'},
   {k:'hist',q:'A 12-point Fame card is archived in your History. Does it count?',o:['Yes, 12 points','No: it is out of the game','Only 10 points'],a:0,w:'An archived card leaves the game, but its points count. A fixed value has no cap.'},
   {k:'eff',q:'Second game. A Countdown is under way; an Acquire takes the last Unrest from the pile. What happens?',o:['Collapse: the game stops immediately','You finish the round, then score','The Countdown ends normally'],a:0,w:'The Collapse is triggered the instant the pile is empty, even if a Countdown had started. The current Action is interrupted.'},
   {k:'egal',q:'After this Collapse, you and your opponent each have 3 Unrest. Who wins?',o:['Whoever has the most points in the scoring','Whoever took the last Unrest loses','A tie, with no tie-break'],a:0,w:'The lowest total of Unrest wins; in a tie, it is broken by the points scored.'}]}},
ps:{t:'Your turn: a Scythian turn, without guidance',h:'Make your order, your Actions, your abilities, then your Cleanup. No message tells you whether a move is right before the review.',neutre:'Noted.',refus:'This move is not accepted.',bilanT:'Turn over. What slipped:',bravo:'Turn played without a mistake. You know how to play a turn of Imperium.',revoir:'Start the turn again: a turn without mistakes completes this step.',re:'Start again'},
rp:{part:'Have you played this game before?',rep:{t:'Yes, and I need a refresher',l:'Thirteen situations covering the core of the game and its pitfalls. Each mistake shows you the only step to review.',lt:'Refresher path',h:'Answer from memory, without rereading. Nothing is saved in your progress.',bravo:'No mistakes: you can play.',revoir:'Here is what slipped. Each line marked ✗ opens the step to review.'},
 av:{t:'Mini-quiz before you play again',l:'Cleanup and five pitfalls, in six questions. To do just before opening the box.',lt:'Six questions before the game',h:'Two minutes, from memory. Nothing is saved in your progress.',bravo:'No mistakes: enjoy your game.',revoir:'Each line marked ✗ opens the step to review before you play.'}},
ep:{t:'Final test: a round, without help',h:'Two-player game: you play the Romans, still Barbarian, against the Greeks. No guidance; the reference sheet is allowed.',bravo:'Round played without a mistake. You know how to play: all that is missing is the box.',revoir:'Test over, and so is the path: you can play. Each line marked ✗ opens the step to review; you can take the test again whenever you like.',
 b:{m1:['The order depends on your hand','ordres'],m2:['An Empire card is not played while Barbarian','lire'],m3:['Paying: Progress replaces','ressources'],m4:['Exhaust: one token per card and per turn','epuiser'],m5:['Acquire: the Unrest comes along','acquerir'],m6:['Breaking through for a visible card: the Unrest goes back to the pile','innover'],m7:['Cleanup: Progress from the supply onto the Market','nettoyage'],m8:['Empty deck: a Nation card, a marker, then shuffle','melanger'],m9:['Solstice: no Action and no Exhaust','solstice'],m10:['Countdown: the round, then one full round','decompte']},
 pas:[{k:'m1',q:'Your hand: three Unrest, a Region card, a Glory card you cannot play. Which order do you declare if you want to clear your hand of Unrest without paying anything?',o:['Revolt','Activate','Innovate'],a:0,w:'Revolt returns all the Unrest in your hand, without paying anything; it takes the whole turn.'},
  {k:'m2',q:'Next turn, Activate. You have a card marked Empire in hand. Can you play it?',o:['No: your State card shows Barbarian','Yes, with an Action','Yes, by paying 1 more Progress'],a:0,w:'An Empire card is played from your hand only if your State card shows Empire.'},
  {k:'m3',q:'A card says “Pay 3 Materials to Acquire an Uncivilised”. Reserve: 1 Material, 2 Population, 1 Progress. Can you pay?',o:['Yes: 1 Material and 1 Progress','Yes: 1 Material and 2 Population','No'],a:0,w:'1 Progress is worth 2 Materials: 1 + 2 = 3. Population never replaces Materials.'},
  {k:'m4',q:'A Region card in play reads “Exhaust: gain 1 Material” and already has an Exhaust token this turn. Can you Exhaust it again?',o:['No: once per turn and per card','Yes, with another token','Yes, by spending an Action'],a:0,w:'One Exhaust token per card and per turn.'},
  {k:'m5',q:'You Acquire the Uncivilised card, which has 1 Progress on it and an Unrest under it. What do you get?',o:['The card, the Progress and the Unrest','The card and the Progress','The card only'],a:0,w:'Acquiring gives you the card, the resources placed on it and the Unrest tucked under it.'},
  {k:'m6',q:'Your opponent, for their part, breaks through for the visible Civilised. What happens to the Unrest under it?',o:['It goes back to the pile','They take it with the card','It stays on the slot'],a:0,w:'Breaking through for a visible card: the Unrest goes back to the pile.'},
  {k:'m7',q:'Your Cleanup begins. What do you do first?',o:['I place 1 Progress from the supply on a Market card','I place 1 Progress from my reserve on a Market card','I take back my tokens'],a:0,w:'Step 1: 1 Progress from the supply, not from your reserve, onto a Market card. Then the tokens, the discard, the draw.'},
  {k:'m8',q:'Step 4: you need 3 cards, your deck holds 1. Your Nation deck is not empty. What happens?',o:['I draw 1 card; the Nation card goes to my discard pile with a marker token; I shuffle and finish drawing','I shuffle my discard pile as it is and finish drawing','I draw 1 card and stop'],a:0,w:'Empty deck while you must draw: the top card of the Nation deck joins your discard pile, with an Exhaust token as a marker, then you shuffle and go on.'},
  {k:'m9',q:'Your opponent ends the round. Solstice: one of your Region cards has an Exhaust ability. Do you use it?',o:['No: no Action and no Exhaust during the Solstice','Yes, one last time','Yes, if the opponent agrees'],a:0,w:'During the Solstice, no Action and no Exhaust ability; only Solstice effects resolve.'},
  {k:'m10',q:'During this Solstice, an effect triggers the Countdown. How many rounds are left?',o:['One full round, Solstice included','None: you score','Two rounds'],a:0,w:'You finish the current round, here its Solstice, then play a last full round, Solstice included. Then you score.'}]}
};
/*rap*/
/* questions du rappel « Avant de continuer » : générées par outils/site/rappels.py depuis outils/site/rappels/imperium.txt, ne pas modifier ici */
PARC.rap={
"tour-montre": {
"de": "but",
"q": "What triggers a Collapse?",
"o": [
"The Unrest pile is empty",
"A player has no cards left in their deck",
"A player has more Unrest cards than Region cards"
],
"a": 0,
"w": "Empty Unrest pile: the game stops at once, and the player with the fewest Unrest cards wins."
},
"jouer": {
"de": "ressources",
"q": "You must Pay 2 Population. Your reserve: 1 Population, 4 Materials, 1 Progress. Can you pay?",
"o": [
"Yes: 1 Population and 1 Progress",
"Yes: 1 Population and 2 Materials",
"No: you are 1 Population short"
],
"a": 0,
"w": "1 Progress is worth 1 Population. Materials replace nothing: only Progress stands in for another resource."
},
"epuiser": {
"de": "ordres",
"q": "You declare the Innovate order with two good cards in hand. Can you keep them?",
"o": [
"No: your whole hand goes to your discard pile",
"Yes: you only discard the cards you don't want",
"Yes, if you don't Break through for a card"
],
"a": 0,
"w": "Innovate: you put your whole hand in your discard pile, then you Break through for a card."
},
"gagner": {
"de": "ressources",
"q": "You must gain 2 Materials, but there are no Materials tokens left in the supply. What happens?",
"o": [
"You gain them anyway: tokens are unlimited",
"You gain nothing",
"You gain 1 Progress instead"
],
"a": 0,
"w": "Tokens are unlimited: the supply never deprives you of a resource."
},
"nettoyage": {
"de": "jouer",
"q": "You play a card whose text starts with \"Passive\". What happens when you put it down?",
"o": [
"Nothing: it stays in play, its effect will matter later",
"You resolve its text once, then it goes to your discard pile",
"You place an Exhaust token on it"
],
"a": 0,
"w": "A card whose text starts with Exhaust, Passive or Solstice does nothing when you put it down: it is a permanent card."
},
"melanger": {
"de": "epuiser",
"q": "A card in play says \"Exhaust: Pay 1 Population to gain 2 Materials\". You have no Population and no Progress. Can you use this ability?",
"o": [
"No: if you can't pay its cost, you can't use it",
"Yes: you place the Exhaust token and gain nothing",
"Yes, by paying 2 Materials instead"
],
"a": 0,
"w": "If an Exhaust ability has a cost you cannot pay, you cannot use it."
},
"premier-tour": {
"de": "gagner",
"q": "You gain a card from the Market. Where does it almost always go?",
"o": [
"Into your hand",
"Into your discard pile",
"On top of your deck"
],
"a": 0,
"w": "New cards almost always go into your hand: you can play them as soon as you have an Action."
},
"lire": {
"de": "nettoyage",
"q": "Cleanup. You still hold 3 cards you don't want. How many can you discard?",
"o": [
"As many as you like",
"Only one",
"None: you only discard when you hold more than 5 cards"
],
"a": 0,
"w": "In step 3 of Cleanup, you may Discard as many cards from your hand as you like, before drawing up to 5."
},
"phrases": {
"de": "melanger",
"q": "You are about to shuffle your discard pile. Your Nation deck is empty and an Exhaust token is available. What can you add to your discard pile?",
"o": [
"A card from your Development area, by paying for it",
"Nothing: the Nation deck is empty",
"A card from the Market"
],
"a": 0,
"w": "Empty Nation deck: you may Pay for a card in your Development area to put it in your discard pile, with an Exhaust token placed on the area."
},
"couts": {
"de": "nettoyage",
"q": "During your Cleanup, on which Market card do you place the Progress?",
"o": [
"On the card of your choice",
"On the leftmost card",
"On the card with the least Progress on it"
],
"a": 0,
"w": "1 Progress from the supply on a Market card of your choice, at every Cleanup."
},
"choisir": {
"de": "lire",
"q": "You have a Region card in hand. Does it produce resources?",
"o": [
"No: a Region card only produces when it is in play in front of you",
"Yes, once per turn",
"Yes, if you show it to the other players"
],
"a": 0,
"w": "A Region card only produces when it is in play in front of you: you have to play it first."
},
"gratuite": {
"de": "phrases",
"q": "A card says \"Gain 2 Population. Discard 2 cards.\" You have only one other card in hand. What do you do?",
"o": [
"You gain 2 Population and discard your card",
"You cannot play the card",
"You gain 2 Population and discard nothing"
],
"a": 0,
"w": "Each sentence is resolved separately, as much as possible: you discard what you can, here 1 card."
},
"resoudre-seul": {
"de": "couts",
"q": "A card says \"Pay 2 Materials. Gain 1 Progress.\" You have 1 Materials and no Progress. Can you play the card?",
"o": [
"No: Pay is always a cost, and a cost is paid in full",
"Yes: you pay 1 Materials and gain 1 Progress",
"Yes: you skip the first sentence and gain 1 Progress"
],
"a": 0,
"w": "When a card makes you Pay, it is always a cost, even without the word \"to\". A mandatory cost you can't pay: you don't play the card."
},
"acquerir": {
"de": "choisir",
"q": "A card says \"Choose: gain 2 Materials OR gain 1 Population. Draw a card.\" You take the Materials. Do you draw a card?",
"o": [
"Yes: the sentence after the list applies whatever you chose",
"No: it belongs to the second option",
"Only if you give up the Materials"
],
"a": 0,
"w": "You resolve a single option, but a full sentence placed after the list applies whatever you chose."
},
"innover": {
"de": "gratuite",
"q": "You still have your 3 Action tokens, and an effect makes you gain an Action. What do you do?",
"o": [
"You take an Action token from the supply: you now have 4",
"Nothing: 3 Action tokens is the maximum",
"You swap an Exhaust token for an Action token"
],
"a": 0,
"w": "Gaining an Action: an Action token from the supply, even if you go above three. You go back to three at Cleanup."
},
"pioche-vide": {
"de": "choisir",
"q": "You play a card that says \"Each player gains 1 Progress\". Do you gain one?",
"o": [
"Yes: \"each player\" includes you",
"No: only the other players gain one",
"Only if the card has the Attack icon"
],
"a": 0,
"w": "\"All players\" or \"each player\" includes you. Only \"all other players\" leaves you out."
},
"remplacer": {
"de": "acquerir",
"q": "You Acquire a Region card from the Market. Do you take an Unrest with it?",
"o": [
"No: there is no Unrest under a Region card",
"Yes, as with any Acquired card",
"Yes, unless you pay 1 Progress"
],
"a": 0,
"w": "In the Market, an Unrest is tucked under every card, except under a Region card."
},
"marche-seul": {
"de": "innover",
"q": "One of your cards in play says \"When you Acquire a card, gain 1 Materials\". You Break through for a card. Do you gain the Materials?",
"o": [
"No: Breaking through is not Acquiring",
"Yes: you gained a card from the Market",
"Yes, if the card was face up in the Market"
],
"a": 0,
"w": "When you Break through, \"when you Acquire\" effects are not triggered."
},
"instabilites": {
"de": "pioche-vide",
"q": "You Break through blind for a Vassal card. Where do you look for it?",
"o": [
"In the Main deck: you reveal its cards one by one until the first Vassal card",
"In the Vassal deck",
"Nowhere: you can only Break through for a Vassal card that is face up in the Market"
],
"a": 0,
"w": "Vassal cards have no deck of their own. You take the first one revealed, then shuffle the other revealed cards into the Main deck."
},
"abandonner": {
"de": "remplacer",
"q": "An effect makes you Acquire two cards. After the first, a new card enters the Market to replace it. Can you take it second?",
"o": [
"Yes: each acquisition ends, refill included, before the next one",
"No: you choose both cards before any refill",
"No: a card that has just arrived can only be taken next turn"
],
"a": 0,
"w": "Several cards to Acquire: finish each acquisition, refill included, before the next. You may take the card that has just arrived."
},
"reserver": {
"de": "pioche-vide",
"q": "You search the Main deck to Break through for a Vassal card, and it has none. What do you gain?",
"o": [
"2 Progress instead",
"Nothing",
"A card of your choice among the revealed cards"
],
"a": 0,
"w": "If the search finds nothing, you gain 2 Progress instead."
},
"histoire": {
"de": "instabilites",
"q": "A card tells you \"Return an Unrest card\". What do you pay for the returned Unrest?",
"o": [
"Nothing: you ignore the Unrest card's text",
"3 Materials, or 1 Population, or 2 discarded cards",
"One more Action"
],
"a": 0,
"w": "Returned by a card effect, the Unrest goes back to the pile at no cost: its text is ignored."
},
"zone-seul": {
"de": "abandonner",
"q": "A permanent Uncivilised card is in play in front of you. An effect lets you Recall a card. Can you take that Uncivilised card back into your hand?",
"o": [
"No: only Region cards can be Recalled",
"Yes: any card in play can be Recalled",
"Yes, if it has no Exhaust token on it"
],
"a": 0,
"w": "Only Region cards can be Abandoned or Recalled."
},
"solstice": {
"de": "reserver",
"q": "You Garrison a card. Where does it come from, and where does it go?",
"o": [
"From your hand, face up, under the card in play that has the Garrison keyword",
"From your discard pile, face down, under your State card",
"From the Market, under one of your Region cards"
],
"a": 0,
"w": "Garrison: a card from your hand, tucked face up under the card in play that has this keyword."
},
"familles": {
"de": "histoire",
"q": "Your opponent has archived several cards in their History. Can you look at them?",
"o": [
"No: you may look at your own History, not other players'",
"Yes, at any time",
"Yes, once per round"
],
"a": 0,
"w": "You may look through your own History, not anyone else's."
},
"gloire": {
"de": "abandonner",
"q": "You Abandon a Region card that has an Exhaust token on it. Can you put that token on another card this turn?",
"o": [
"No: it doesn't go back to your State card before the end of the turn",
"Yes: it goes straight back to your State card",
"Yes, by spending an Action"
],
"a": 0,
"w": "An Exhaust token on an Abandoned or Recalled Region card does not go back to your State card before the end of the turn."
},
"roi": {
"de": "solstice",
"q": "Solstice. One of your Solstice effects doesn't suit you, and its text does not say \"may\". Can you skip it?",
"o": [
"No: it is mandatory, resolved as much as possible",
"Yes: you choose which Solstice effects to resolve",
"Yes, if you are not the first player"
],
"a": 0,
"w": "You resolve all your Solstice effects. They are mandatory, as much as possible, unless they say \"may\"; you only decide their order."
},
"manche-seule": {
"de": "familles",
"q": "One of your cards in play has a Solstice effect. What must you do for it to work?",
"o": [
"Nothing: it is automatic at the end of the round",
"Place an Exhaust token on the card",
"Spend an Action during your turn"
],
"a": 0,
"w": "Solstice: automatic at the end of the round. Exhaust: you decide, by placing a token. Passive: always on while the card is in play."
},
"decompte": {
"de": "gloire",
"q": "You have just played the Glory card and gained a Fame card. Where are your three Region cards?",
"o": [
"In your discard pile: you Abandoned them",
"Still in play in front of you",
"In your hand"
],
"a": 0,
"w": "Glory makes you Abandon three Region cards in play: they go to your discard pile, and playing them again will cost you Actions."
},
"effondrement": {
"de": "roi",
"q": "You are the first player to resolve King of Kings: its A side is face up. What do you do with the card afterwards?",
"o": [
"You flip it to its B side, which triggers the end of the game",
"You take it into your hand",
"You leave it on its A side for the next player"
],
"a": 0,
"w": "You never take King of Kings. Once its A side is resolved, the card is flipped to its B side, and that triggers the end of the game."
},
"compter": {
"de": "roi",
"q": "You have already resolved the A side of King of Kings. Later, an effect makes you Draw a Fame card, and King of Kings, B side, is the only card left in the deck. Do you resolve it?",
"o": [
"No: each player resolves it only once per game",
"Yes: the B side is resolved every time",
"Yes, but only if you are an Empire"
],
"a": 0,
"w": "Once per player per game: whoever resolved the A side does not resolve the B side."
},
"decompte-seul": {
"de": "decompte",
"q": "The Main deck has just run out. What happens?",
"o": [
"The Countdown is triggered: finish the round, then play one last full round",
"It's a Collapse: the game stops immediately",
"Nothing: the Exile pile is shuffled to form a new deck"
],
"a": 0,
"w": "An empty Main deck is one of the Countdown triggers. The Collapse comes from the Unrest pile."
},
"epreuve": {
"de": "effondrement",
"q": "Collapse. Two Unrest cards are archived in your History. Do they count towards your Unrest total?",
"o": [
"Yes: hand, play area, deck, discard pile and History",
"No: History is out of the game",
"No: only your hand and discard pile count"
],
"a": 0,
"w": "Everyone counts their Unrest in their hand, play area, deck, discard pile and History. The lowest total wins."
}
};
/*/rap*/
