/* English version. Same structure as fr.js: chap (chapters of steps), quiz (right answer first, e = step to review). */
const GUIDE = {
 "intro": "This guide does not restate the rules. It gathers the questions to ask yourself every turn, the cards and actions to watch, and what to know about the coalitions and the regions.",
 "chap": [
  {
   "id": "tour",
   "t": "Your turn",
   "etapes": [
    {
     "id": "questions",
     "t": "The key questions to ask at the start of your turn",
     "html": "<ol>\n  <li><b>If no coalition is dominant, am I the one who has placed the most cylinders?</b><br>If not, find a way to place some.</li>\n  <li><b>Is my coalition dominant?</b><br>If not, find a way to add army or road blocks.</li>\n  <li><b>If my coalition is dominant, am I the most influential?</b><br>If not, play patriots, betray cards that carry a reward or buy gifts.</li>\n  <li><b>If I can do nothing to improve my position, how can I hinder the player best placed to win?</b></li>\n</ol>"
    },
    {
     "id": "actions",
     "t": "Which actions deserve your attention?",
     "html": "<div class=\"fiche\">\n<h3>Tax</h3><p>Never forget to check whether you can tax another player directly rather than the market. Quick rules reminder: to do so, you must rule a region where another player has a card from that region in their court.</p>\n<h3>Battle</h3><p>It removes blocks, which is handy for coalition dominance, or lets spies fight to put an end to hostage-taking.</p>\n<h3>Move</h3><p>A strategically important action, because it lets you go after your targets.</p>\n<h3>Betray</h3><p>Handy for removing troublesome politicians or strong cards from your opponents' courts.</p>\n<h3>Build</h3><p>A safe and quick way to widen the gap in coalition dominance.</p>\n<h3>Gift</h3><p>A safe and quick way to widen the gap in influence.</p>\n</div>\n<div class=\"encadre\"><b>As a general rule</b><p>The more a card lets you repeat the same action, the more interesting it is. A card with a 3-space move is strong, for example, because it gives you 3 moves for a single main action, when other cards offer only one.</p></div>"
    }
   ]
  },
  {
   "id": "cartes",
   "t": "Cards and the market",
   "etapes": [
    {
     "id": "reach-momentum",
     "t": "Reach and Momentum: what are they?",
     "html": "<p><b>Reach</b> is your ability to extend your means: more cards you can keep in hand, more cards in your court, more money at your disposal (always keep a few rupees)…</p>\n<p><b>Momentum</b> is your ability to change the course of the game in a big way. To do that, keep hands with high strategic value, in other words high Momentum. For example, a patriot card from another coalition to switch sides suddenly, a card that places many blocks at once (the East India Company, which places 3 roads) or a card that changes the favored suit.</p>"
    },
    {
     "id": "cartes-a-surveiller",
     "t": "Which cards deserve your attention?",
     "html": "<p>High-Momentum cards, but event cards too! There are always 6 in every game, and any of them can shift the game's Momentum significantly if the situation allows. If you forget that an event card will be discarded at the end of your turn, you risk a heavy penalty, for you or your coalition, until the next Dominance Check.</p>\n<p>Of course, the Dominance Check cards matter most. Always keep an idea of who can trigger them, when and how, so you are not caught off guard.</p>\n<div class=\"encadre rouge\"><b>Don't forget!</b><p>They can show up as soon as the second third of the game, and from the middle of the game onward two of them can quite possibly appear at the same time, which triggers a Dominance Check at once.</p></div>"
    },
    {
     "id": "riviere",
     "t": "What should you look for when you read the market?",
     "html": "<p>When you look at the market, watch several things:</p>\n<ol>\n  <li><b>How many patriots does each coalition have?</b> This shows you the favored coalition, and you may decide to join it early in the game.</li>\n  <li><b>How many cards are targeted by coalition rewards?</b> Failing patriots, picking the side that offers the most reward targets can be an indirect reason to choose your coalition early on, or to prepare a change of coalition during the game.</li>\n  <li><b>How many cards change the favored suit?</b> If there are few, the current suit will last, and you can pick the cards of your court accordingly to make the most of bonus actions.</li>\n</ol>"
    }
   ]
  },
  {
   "id": "coalitions",
   "t": "The coalitions",
   "etapes": [
    {
     "id": "afghans",
     "t": "The Afghans",
     "html": "<p>They have 7 patriot cards, the least represented coalition. Yet these are often the most interesting patriots. They lean mostly toward the political suit, which lets them rule regions fairly easily.</p>\n<p>The price to pay is that they are exposed to the Overthrow rule: if all the tribes of a region are eliminated by enemy armies, the political patriots of that region are discarded from the players' courts too.</p>\n<p>Players often invest in this coalition, with gifts among other things, to be the most influential when it counts more than one player. That makes it hard to leave, even when you should. Conversely, it is hard to join, because newcomers have to compete with players who are often already very influential.</p>\n<p>Geographically, the Afghans favor the Kabul region.</p>"
    },
    {
     "id": "russes",
     "t": "The Russians",
     "html": "<p>They have 10 patriot cards. Geared toward intelligence, they do not necessarily have many armies to rule on the ground. This lack of military weight is offset by the number of cylinders played: Russian loyalists place a lot of spies and get by that way.</p>\n<p>Geographically, the Russians favor Transcaspia and Persia.</p>"
    },
    {
     "id": "anglais",
     "t": "The British",
     "html": "<p>They have 13 patriot cards, which makes them the most represented coalition. Although they have the most patriots, they are also often the least interesting.</p>\n<p>Geared toward the military, many of their patriots place British armies (something the Afghans hardly ever do, and the Russians rarely). The British are therefore the coalition most likely to win Dominance Checks! It is rare to see a game without them in the equation, since they show up on the ground so easily.</p>\n<p>There is a small downside, though. Because there are so many British patriots, it is easy to join this coalition and quickly become influential in it!</p>\n<p>Geographically, the British are at home in Punjab and Kandahar.</p>"
    }
   ]
  },
  {
   "id": "regions",
   "t": "The regions",
   "etapes": [
    {
     "id": "regions",
     "t": "The regions and their cards",
     "html": "<p>The other cards are called region cards. Here is what each region offers you.</p>\n<div class=\"fiche\">\n<h3>Transcaspia</h3><p>It often gives access to the Battle action and to placing political tribes, in a setting dominated by Russian spies and patriots. It offers a few strong military cards. So it is an active region, which fighting on the ground can make rather turbulent.</p>\n<h3>Persia</h3><p>It regularly changes the favored suit. It is also a real nest of spies, and the region that offers the most economic leverage. It fairly often gives access to the Build and Battle actions. Although it is the Russians' second stronghold, it has a good mix of patriots from all sides.</p>\n<h3>Herat</h3><p>The region with the fewest cards (14). It is a hub for troop movements, thanks to its many cards that place roads and to its very central position, with 4 shared borders. With so many economic cards, it offers a wide range of bonus actions when that suit is favored. All in all a fairly quiet region, which armies cross from time to time.</p>\n<h3>Kabul</h3><p>The Afghans' favorite region, with many patriots who come from it. The economic suit favors it, and it benefits from cards that place roads and spies, as well as Build actions. In other words, it has what it takes to raise an army, deploy it and, at the same time, place spies to protect its politicians. On the other hand, it reacts slowly militarily, and its politicians are somewhat vulnerable at first.</p>\n<h3>Kandahar</h3><p>It often offers the Build action and economic leverage. It is also one of the British's two favorite playgrounds, with their many patriots in the region. The rupees from leverage and the building of armies or roads therefore work well together there.</p>\n<div class=\"encadre\"><b>Quick reminder</b><p>If a card with leverage is discarded from a player's court, they must pay 2 rupees back to the bank.</p></div>\n<h3>Punjab</h3><p>THE region richest in opportunities (21 cards). It is the British patriots' second stronghold, and it regularly offers battles, betrayals, moves, favored suit changes, gifts, army placements… A region that can boil over very quickly in several suits. Settling in Punjab is always a bit risky when you are not British, but far from impossible! Be ready to fight it out on the ground.</p>\n</div>"
    }
   ]
  },
  {
   "id": "quiz",
   "t": "The final quiz",
   "etapes": [
    {
     "id": "quiz",
     "t": "The final quiz",
     "html": "<p>Eight questions to check what you remember from the guide. Whatever your score, the guide will be complete, and every mistake points you to the step to read again!</p><div class=\"quizbox\" id=\"quiz\"></div>"
    }
   ]
  }
 ],
 "quiz": [
  {
   "q": "No coalition is dominant. What is the first question to ask at the start of your turn?",
   "o": [
    "Am I the one who has placed the most cylinders?",
    "Am I the one with the most rupees?",
    "Am I the one with the most cards in hand?"
   ],
   "x": "With no dominant coalition, whoever has placed the most cylinders scores the most. If that's not you, find a way to place some.",
   "e": "questions"
  },
  {
   "q": "Your coalition is dominant, but you are not the most influential. What should you do?",
   "o": [
    "Play patriots, betray cards that carry a reward or buy gifts.",
    "Place roads everywhere.",
    "Tax the market every turn."
   ],
   "x": "These are the ways to gain influence within your coalition.",
   "e": "questions"
  },
  {
   "q": "When can you tax another player directly?",
   "o": [
    "You rule a region and that player has a card from that region in their court.",
    "You have more rupees than they do.",
    "You are in the same coalition."
   ],
   "x": "That's the guide's quick rules reminder: think of it before taxing the market!",
   "e": "actions"
  },
  {
   "q": "Which of these cards gives you Momentum?",
   "o": [
    "A patriot card from another coalition, to switch sides suddenly.",
    "A card that raises the number of cards you can keep in hand.",
    "A card that earns you a few rupees."
   ],
   "x": "Momentum is your ability to change the course of the game. Keeping more cards or money is Reach.",
   "e": "reach-momentum"
  },
  {
   "q": "Why watch the Dominance Check cards from the second third of the game?",
   "o": [
    "They can show up from then on, and two at once trigger a check immediately.",
    "They make every player lose rupees.",
    "They always change the favored suit."
   ],
   "x": "From the middle of the game onward, two of these cards can appear at the same time, which triggers a Dominance Check at once.",
   "e": "cartes-a-surveiller"
  },
  {
   "q": "Which rule makes Afghan patriots vulnerable?",
   "o": [
    "Overthrow: if all the tribes of a region are eliminated, that region's political patriots are discarded.",
    "They cannot receive gifts.",
    "They are discarded at every Dominance Check."
   ],
   "x": "That's the price of a coalition geared toward the political suit.",
   "e": "afghans"
  },
  {
   "q": "Why are the British the coalition most likely to win Dominance Checks?",
   "o": [
    "Many of their patriots place British armies.",
    "They have the fewest patriots, so less competition.",
    "They place a lot of spies."
   ],
   "x": "Their military-minded patriots make them very present on the ground.",
   "e": "anglais"
  },
  {
   "q": "A card with leverage is discarded from your court. What must you do?",
   "o": [
    "Pay 2 rupees back to the bank.",
    "Nothing at all.",
    "Discard another card from your court."
   ],
   "x": "That's the quick reminder from the Kandahar region, rich in leverage.",
   "e": "regions"
  }
 ]
};
