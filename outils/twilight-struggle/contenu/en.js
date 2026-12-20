/* English version. Same structure as fr.js: chap (chapters of steps), quiz (right answer first, e = step to review). */
const GUIDE = {
 "intro": "This guide does not restate the rules. It gathers general strategy pointers, from the opening setup to realignment, to help you make good choices from your very first games.",
 "chap": [
  {
   "id": "depart",
   "t": "Setup and turn 1",
   "etapes": [
    {
     "id": "placement",
     "t": "Initial influence placement",
     "html": "<div class=\"camps\">\n  <div class=\"camp urss\"><h3>USSR player</h3><p>3 in East Germany, 4 in Austria and 2 in Yugoslavia.</p></div>\n  <div class=\"camp us\"><h3>US player</h3><p>4 in West Germany and 3 in Italy.</p><p>If you hold the Marshall Plan: 3 in West Germany, 2 in Italy, 1 in Greece and 1 in Turkey.</p></div>\n</div>"
    },
    {
     "id": "premier-evenement",
     "t": "Best cards for the turn 1 Headline",
     "html": "<div class=\"camps\">\n  <div class=\"camp urss\"><h3>USSR player</h3><ul class=\"cartes\">\n    <li><b>Red Scare/Purge</b></li><li><b>Suez Crisis</b></li><li><b>Arab-Israeli War</b></li>\n    <li><b>Socialist Governments</b></li><li><b>Vietnam Revolts</b></li></ul></div>\n  <div class=\"camp us\"><h3>US player</h3><ul class=\"cartes\"><li><b>Marshall Plan</b></li>\n    <li><b>Red Scare/Purge</b>, if the rest of your hand has enough Ops.</li>\n    <li><b>Defectors</b>, when you have nothing more aggressive: it cancels the USSR Headline.</li></ul></div>\n</div>"
    },
    {
     "id": "cibles",
     "t": "Countries worth targeting on turn 1",
     "html": "<div class=\"camps\">\n  <div class=\"camp urss\"><h3>USSR player</h3><p>A coup in Iran or Italy. Iran is ideal, because it opens the road to India and lets you secure Asia.</p></div>\n  <div class=\"camp us\"><h3>US player</h3><ul>\n    <li>Secure Israel through Lebanon or Jordan.</li>\n    <li>Go through Egypt to reach Lebanon before Nasser.</li>\n    <li>Head for Thailand, by way of Malaysia.</li>\n    <li>Consolidate South Korea.</li>\n    <li>Take Greece and Turkey before the USSR.</li></ul></div>\n</div>"
    }
   ]
  },
  {
   "id": "cartes",
   "t": "The cards",
   "etapes": [
    {
     "id": "melange",
     "t": "When do cards come back?",
     "html": "<p>Knowing when a card will come back helps you decide whether to play it, discard it or send it to space.</p>\n<ul>\n  <li>Cards played and discarded on turns 1 and 2 will be drawn again between turns 3 and 7.</li>\n  <li>Those from turns 3 to 6 will not be drawn again before turns 7 to 10.</li>\n  <li>Those from turn 7 will probably not be drawn again, or only on turn 10.</li>\n</ul>\n<ul>\n  <li>All Early War cards will be drawn between turns 1 and 3.</li>\n  <li>Mid War cards are shuffled into the deck on turn 4, and will all be drawn between turns 4 and 7.</li>\n  <li>Late War cards are shuffled into the deck on turn 8, and will be drawn between turns 8 and 10.</li>\n</ul>\n<div class=\"encadre\"><b>Remember!</b> If you want to discard one of your opponent's cards, do it on turn 3 or turn 7.</div>"
    },
    {
     "id": "espace",
     "t": "The Space Race: which cards should go to the Moon?",
     "html": "<p>The cards you want to send to space are the ones:</p>\n<ul>\n  <li>that would cause a DEFCON suicide,</li>\n  <li>that would give your opponent access to a country,</li>\n  <li>that would cut you off from a region,</li>\n  <li>whose Ops value does not make up for the damage of the event,</li>\n  <li>and otherwise, a recurring card with a nasty opponent event.</li>\n</ul>\n<div class=\"camps\">\n  <div class=\"camp urss\"><h3>USSR player</h3>\n    <h4>Top priority, because of the DEFCON suicide risk</h4><ul class=\"cartes\">\n    <li><b>CIA Created</b></li><li><b>Grain Sales to Soviets</b></li><li><b>Star Wars</b></li><li><b>Tear Down this Wall</b></li></ul>\n    <h4>Next</h4><ul class=\"cartes\">\n    <li><b>East European Unrest</b></li><li><b>Five Year Plan</b></li><li><b>NORAD</b></li><li><b>Special Relationship</b></li>\n    <li><b>Alliance for Progress</b></li><li><b>Bear Trap</b></li><li><b>Colonial Rear Guards</b></li><li><b>John Paul II Elected Pope</b></li>\n    <li><b>Our Man in Tehran</b></li><li><b>Puppet Governments</b></li><li><b>The Voice of America</b></li><li><b>Ussuri River Skirmish</b></li>\n    <li><b>AWACS Sale to Saudis</b></li><li><b>Solidarity</b></li></ul></div>\n  <div class=\"camp us\"><h3>US player</h3>\n    <h4>Top priority, because of the DEFCON suicide risk</h4><ul class=\"cartes\">\n    <li><b>Lone Gunman</b></li><li><b>We Will Bury You</b></li><li><b>Ortega Elected in Nicaragua</b></li></ul>\n    <h4>Next</h4><ul class=\"cartes\">\n    <li><b>Decolonization</b></li><li><b>De-Stalinization</b></li><li><b>Fidel</b></li><li><b>Socialist Governments</b></li>\n    <li><b>Liberation Theology</b></li><li><b>Muslim Revolution</b></li><li><b>OPEC</b></li><li><b>Quagmire</b></li>\n    <li><b>South African Unrest</b></li><li><b>Glasnost</b></li><li><b>Iranian Hostage Crisis</b></li><li><b>The Reformer</b></li></ul></div>\n</div>"
    }
   ]
  },
  {
   "id": "fin-de-tour",
   "t": "End of turn",
   "etapes": [
    {
     "id": "ar7",
     "t": "AR7, the last action of the turn",
     "html": "<p>AR stands for Action Round. AR1 is the first of the turn and AR7 the last (the sixth on turns 1 to 3). What you do last carries a lot of weight, because your opponent can only answer next turn!</p>\n<h3>Breaking Soviet control</h3>\n<p>One strategy is to break control of a battleground country where the USSR has all the influence, ideally on a continent where it has Domination or Control. On AR1 of the next turn, the USSR player then has to choose. Either they coup to lower DEFCON and lock out the US player, at the risk of letting them take back control of an important battleground. Or they retake the battleground they just lost, but leave the door open to a US coup.</p>\n<h3>Investing in a non-battleground country</h3>\n<p>Some countries, such as Colombia, give access to more interesting countries whose control is often contested. If the US player takes such a country on AR7, they are sure to enjoy it at least until the Headline phase of the next turn.</p>\n<div class=\"encadre rouge\"><b>The Soviet answer on AR1 of the next turn</b><p>The USSR player's best option is to play US cards for their Ops whose event lowers DEFCON. That kills two birds with one stone: they add influence to a country while preventing the US player from making a coup.</p></div>"
    }
   ]
  },
  {
   "id": "realignement",
   "t": "Realignment",
   "etapes": [
    {
     "id": "calculateur",
     "t": "The realignment calculator",
     "html": "<p>The calculator gives your odds of removing at least 1, 2, 3, 4 or 5 influence points, depending on your net bonus and the Ops value of the card you play. For example, if the country you want to realign gives you a −1 modifier and you play a 3 Ops card, choose “−1” and “3”.</p>\n<div class=\"encadre\"><b>Quick reminder</b><p>The net bonus is your modifiers minus your opponent's. Each side gets +1 per adjacent country they control, +1 if they have more influence than the other in the target country and +1 if their superpower is adjacent to it.</p></div>\n<div class=\"calc\" id=\"calc\"></div>\n<details class=\"tables\"><summary>See all the tables</summary><div class=\"tabs\" id=\"tables\"></div></details>"
    },
    {
     "id": "pays-cles",
     "t": "A few key countries to realign",
     "html": "<div class=\"fiche\">\n<h3>Cuba</h3><p>If the US realigns it, the USSR will struggle to settle in North America.</p>\n<h3>Nicaragua and Haiti</h3><p>Two fairly popular targets for <b>Puppet Governments</b>.</p>\n<h3>South Africa</h3><p>If the USSR controls Angola and Botswana, it can easily realign this country and drive the US out of Africa.</p>\n<h3>Venezuela, Brazil, Argentina, Chile</h3><p>South America is a playground built for realignments, and <b>Junta</b> works very well there.</p>\n<h3>Angola</h3><p>Often the target of US realignment attempts.</p>\n<h3>Algeria</h3><p>A battleground that can prove very stable, which makes it a prime target for a strategic realignment to consolidate Domination, or even Control, of the continent.</p>\n<h3>Mexico</h3><p>A prime target for the US player, who can drive the USSR out with <b>Liberation Theology</b>.</p>\n<h3>Europe</h3><p>Realignment attempts are fairly rare there, but they matter. The US player readily tries Italy, France or East Germany, because they often have several allied countries around, and therefore several favorable modifiers.</p>\n</div>"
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
   "q": "You are playing the USSR. Which of these cards makes a good Headline on turn 1?",
   "o": [
    "Suez Crisis",
    "Marshall Plan",
    "Five Year Plan"
   ],
   "x": "Suez Crisis is one of the USSR's best Headlines on turn 1, along with Red Scare/Purge, Arab-Israeli War, Socialist Governments and Vietnam Revolts.",
   "e": "premier-evenement"
  },
  {
   "q": "Why is Iran the ideal target for a Soviet coup on turn 1?",
   "o": [
    "It opens the road to India and lets you secure Asia.",
    "It protects Eastern Europe from a US coup.",
    "It gives access to South America."
   ],
   "x": "From Iran, the USSR can move into India and secure Asia.",
   "e": "cibles"
  },
  {
   "q": "A card is discarded on turn 2. When might it come back?",
   "o": [
    "Between turns 3 and 7.",
    "Never, it is removed from the game.",
    "Only on turn 10."
   ],
   "x": "Cards played and discarded on turns 1 and 2 are drawn again between turns 3 and 7.",
   "e": "melange"
  },
  {
   "q": "On which turns is it best to discard one of your opponent's cards?",
   "o": [
    "On turns 3 and 7.",
    "On turns 1 and 2.",
    "On turns 8 and 9."
   ],
   "x": "Discarded on turns 3 and 7, cards come back as late as possible, or not at all.",
   "e": "melange"
  },
  {
   "q": "You are playing the USSR and can send only one card to space. Which one comes first?",
   "o": [
    "CIA Created",
    "Solidarity",
    "NORAD"
   ],
   "x": "CIA Created is one of the top-priority cards, because of the DEFCON suicide risk. Solidarity and NORAD come next.",
   "e": "espace"
  },
  {
   "q": "On AR7, the US player breaks control of a Soviet battleground. What choice does the USSR face on AR1 of the next turn?",
   "o": [
    "Lower DEFCON with a coup or retake the lost country, but not both.",
    "Discard their whole hand.",
    "Skip their Headline phase."
   ],
   "x": "Either the USSR locks out the US player by lowering DEFCON, at the risk of losing an important battleground, or it retakes the lost country and leaves the door open to a US coup.",
   "e": "ar7"
  },
  {
   "q": "What is the best Soviet answer on AR1 of the next turn?",
   "o": [
    "Play US cards for their Ops whose event lowers DEFCON.",
    "Send a card to space.",
    "Attempt a realignment in Europe."
   ],
   "x": "Two birds with one stone: the USSR gains influence and prevents the US player from making a coup.",
   "e": "ar7"
  },
  {
   "q": "Why does the US player readily attempt a realignment in Italy or France?",
   "o": [
    "They often have several allied countries around, and therefore several favorable modifiers.",
    "The USSR cannot place influence in those countries.",
    "A realignment there always removes all of the opponent's points."
   ],
   "x": "Neighboring allied countries give the US player several favorable modifiers, so a better net bonus.",
   "e": "pays-cles"
  }
 ],
 "calc": {
  "net": "Net bonus",
  "ops": "Ops value",
  "dec": ".",
  "pc": "%",
  "auMoins": "At least {n} point{s}",
  "note": "Each Op is one realignment roll. The odds assume the net bonus stays the same from one roll to the next.",
  "tNet": "Net bonus",
  "tLigne": "At least {n}"
 }
};
