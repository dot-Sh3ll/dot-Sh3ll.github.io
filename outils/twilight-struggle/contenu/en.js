/* Twilight Struggle: Paul Moussard's general strategy guide, English translation. One part = one tab. */
const GUIDE = {
intro: "This guide does not restate the rules. It gathers general strategy pointers, from the opening setup to realignment, to help you make good choices from your very first games.",
calc: {
  net: "Net bonus", ops: "Ops value", dec: ".", pc: "%",
  auMoins: "At least {n} point{s}",
  note: "Each Op is one realignment roll. The odds assume the net bonus stays the same from one roll to the next.",
  tNet: "Net bonus", tLigne: "At least {n}"
},
parties: [
{id: "depart", onglet: "Setup and turn 1", titre: "Opening setup and turn 1", html: `
<h2>Initial influence placement</h2>
<div class="camps">
  <div class="camp urss"><h3>USSR player</h3><p>3 in East Germany, 4 in Austria and 2 in Yugoslavia.</p></div>
  <div class="camp us"><h3>US player</h3><p>4 in West Germany and 3 in Italy.</p><p>If you hold the Marshall Plan: 3 in West Germany, 2 in Italy, 1 in Greece and 1 in Turkey.</p></div>
</div>
<h2>Best cards for the turn 1 Headline</h2>
<div class="camps">
  <div class="camp urss"><h3>USSR player</h3><ul class="cartes">
    <li><b>Red Scare/Purge</b></li><li><b>Suez Crisis</b></li><li><b>Arab-Israeli War</b></li>
    <li><b>Socialist Governments</b></li><li><b>Vietnam Revolts</b></li></ul></div>
  <div class="camp us"><h3>US player</h3><ul class="cartes"><li><b>Marshall Plan</b></li></ul></div>
</div>
<h2>Countries worth targeting on turn 1</h2>
<div class="camps">
  <div class="camp urss"><h3>USSR player</h3><p>A coup in Iran or Italy. Iran is ideal, because it opens the road to India and lets you secure Asia.</p></div>
  <div class="camp us"><h3>US player</h3><ul>
    <li>Secure Israel through Lebanon or Jordan.</li>
    <li>Go through Egypt to reach Lebanon before Nasser.</li>
    <li>Head for Thailand, by way of Malaysia.</li>
    <li>Consolidate South Korea.</li>
    <li>Take Greece and Turkey before the USSR.</li></ul></div>
</div>`},

{id: "cartes", onglet: "Cards and space", titre: "The reshuffle and the Space Race", html: `
<h2>When do cards come back?</h2>
<p>Knowing when a card will come back helps you decide whether to play it, discard it or send it to space.</p>
<ul>
  <li>Cards played and discarded on turns 1 and 2 will be drawn again between turns 3 and 7.</li>
  <li>Those from turns 3 to 6 will not be drawn again before turns 7 to 10.</li>
  <li>Those from turn 7 will probably not be drawn again, or only on turn 10.</li>
</ul>
<ul>
  <li>All Early War cards will be drawn between turns 1 and 3.</li>
  <li>Mid War cards are shuffled into the deck on turn 4, and will all be drawn between turns 4 and 7.</li>
  <li>Late War cards are shuffled into the deck on turn 8, and will be drawn between turns 8 and 10.</li>
</ul>
<div class="encadre"><b>Remember!</b> If you want to discard one of your opponent's cards, do it on turn 3 or turn 7.</div>

<h2>The Space Race: which cards should go to the Moon?</h2>
<p>The cards you want to send to space are the ones:</p>
<ul>
  <li>that would cause a DEFCON suicide,</li>
  <li>that would give your opponent access to a country,</li>
  <li>that would cut you off from a region,</li>
  <li>whose Ops value does not make up for the damage of the event,</li>
  <li>and otherwise, a recurring card with a nasty opponent event.</li>
</ul>
<div class="camps">
  <div class="camp urss"><h3>USSR player</h3>
    <h4>Top priority, because of the DEFCON suicide risk</h4><ul class="cartes">
    <li><b>CIA Created</b></li><li><b>Grain Sales to Soviets</b></li><li><b>Star Wars</b></li><li><b>Tear Down this Wall</b></li></ul>
    <h4>Next</h4><ul class="cartes">
    <li><b>East European Unrest</b></li><li><b>Five Year Plan</b></li><li><b>NORAD</b></li><li><b>Special Relationship</b></li>
    <li><b>Alliance for Progress</b></li><li><b>Bear Trap</b></li><li><b>Colonial Rear Guards</b></li><li><b>John Paul II Elected Pope</b></li>
    <li><b>Our Man in Tehran</b></li><li><b>Puppet Governments</b></li><li><b>The Voice of America</b></li><li><b>Ussuri River Skirmish</b></li>
    <li><b>AWACS Sale to Saudis</b></li><li><b>Solidarity</b></li></ul></div>
  <div class="camp us"><h3>US player</h3>
    <h4>Top priority, because of the DEFCON suicide risk</h4><ul class="cartes">
    <li><b>Lone Gunman</b></li><li><b>We Will Bury You</b></li><li><b>Ortega Elected in Nicaragua</b></li></ul>
    <h4>Next</h4><ul class="cartes">
    <li><b>Decolonization</b></li><li><b>De-Stalinization</b></li><li><b>Fidel</b></li><li><b>Socialist Governments</b></li>
    <li><b>Liberation Theology</b></li><li><b>Muslim Revolution</b></li><li><b>OPEC</b></li><li><b>Quagmire</b></li>
    <li><b>South African Unrest</b></li><li><b>Glasnost</b></li><li><b>Iranian Hostage Crisis</b></li><li><b>The Reformer</b></li></ul></div>
</div>`},

{id: "fin-de-tour", onglet: "End of turn", titre: "AR7, the last action of the turn", html: `
<p>AR stands for Action Round. AR1 is the first of the turn and AR7 the last (the sixth on turns 1 to 3). What you do last carries a lot of weight, because your opponent can only answer next turn!</p>
<h3>Breaking Soviet control</h3>
<p>One strategy is to break control of a battleground country where the USSR has all the influence, ideally on a continent where it has Domination or Control. On AR1 of the next turn, the USSR player then has to choose. Either they coup to lower DEFCON and lock out the US player, at the risk of letting them take back control of an important battleground. Or they retake the battleground they just lost, but leave the door open to a US coup.</p>
<h3>Investing in a non-battleground country</h3>
<p>Some countries, such as Colombia, give access to more interesting countries whose control is often contested. If the US player takes such a country on AR7, they are sure to enjoy it at least until the Headline phase of the next turn.</p>
<div class="encadre rouge"><b>The Soviet answer on AR1 of the next turn</b><p>The USSR player's best option is to play US cards for their Ops whose event lowers DEFCON. That kills two birds with one stone: they add influence to a country while preventing the US player from making a coup.</p></div>`},

{id: "realignement", onglet: "Realignment", titre: "Realignment", html: `
<p>The calculator gives your odds of removing at least 1, 2, 3, 4 or 5 influence points, depending on your net bonus and the Ops value of the card you play. For example, if the country you want to realign gives you a −1 modifier and you play a 3 Ops card, choose “−1” and “3”.</p>
<div class="encadre"><b>Quick reminder</b><p>The net bonus is your modifiers minus your opponent's. Each side gets +1 per adjacent country they control, +1 if they have more influence than the other in the target country and +1 if their superpower is adjacent to it.</p></div>
<div class="calc" id="calc"></div>
<details class="tables"><summary>See all the tables</summary><div class="tabs" id="tables"></div></details>

<h2>A few key countries to realign</h2>
<div class="fiche">
<h3>Cuba</h3><p>If the US realigns it, the USSR will struggle to settle in North America.</p>
<h3>Nicaragua and Haiti</h3><p>Two fairly popular targets for <b>Puppet Governments</b>.</p>
<h3>South Africa</h3><p>If the USSR controls Angola and Botswana, it can easily realign this country and drive the US out of Africa.</p>
<h3>Venezuela, Brazil, Argentina, Chile</h3><p>South America is a playground built for realignments, and <b>Junta</b> works very well there.</p>
<h3>Angola</h3><p>Often the target of US realignment attempts.</p>
<h3>Algeria</h3><p>A battleground that can prove very stable, which makes it a prime target for a strategic realignment to consolidate Domination, or even Control, of the continent.</p>
<h3>Mexico</h3><p>A prime target for the US player, who can drive the USSR out with <b>Liberation Theology</b>.</p>
<h3>Europe</h3><p>Realignment attempts are fairly rare there, but they matter. The US player readily tries Italy, France or East Germany, because they often have several allied countries around, and therefore several favorable modifiers.</p>
</div>`}
]
};
