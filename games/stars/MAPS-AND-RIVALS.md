# Star Tracks: master list of rivals and maps

One list to check and compare every rival type and every map. Keep it in step with `tracks/index.html` (`RULES`, `LEVELS`). Last updated 30 Dec 2026. The old Blue joins level is deleted: Knife fight replaced it (Matt, 21 Dec).

The numbers in `RULES` are the starting values. Matt can change them on one device with the **Rival rules** panel at the bottom of the level list. It shows only on the teacher try-out page (Teacher tools, Games to try out, Star Tracks, tracks version), never for students.

## Rules every rival follows (Matt, 21 Dec)

- Intros (Matt, 30 Dec, later): "Meet Red, they're aggressive." and "Meet Blue, they're cautious." are a small tutorial on their habits; "Meet Yellow, they're yellow." gives nothing away. No other text describes how a colour plays.

- Rivals send only what a player can: ¼, ½, ¾ or all of a star's ships. Where a rule wants an amount, it picks the share closest to it.
- Ships move only along lines. Enemy ships that meet head-on on a line cancel one for one.
- The game goes on while any rival has a star or ships in flight. Grey stars don't have to be taken, except in the welcome level.

## Rival types

### Red: aggressive, not smart (built)

Doesn't stockpile when it can attack, and never runs away (Matt, 21 Dec: keep Red and Blue straightforward). Inconsistent on purpose.

| Number | Start | What it does |
| --- | --- | --- |
| `skip` | 0.2 | Chance a star does nothing this turn |
| `coloured` | 0.75 | Chance it picks a coloured star over a grey one (no preference for the player) |
| `minSend` | 10 | Won't send fewer than this, unless fewer is enough to take the star (then it sends just enough). The short-or-over wobble can't take a send below it, and the Rules panel can't set it below 8 (`RED_FLOOR`; Matt, 30 Dec: "not less than 8-10 if it'll be a mistake"). Checked 30 Dec in 160 rival runs: every Red send under 10 took its star, alone or with Red ships already on the way |
| `under` | 3 | A send can be up to this many short of taking the star... |
| `over` | 5 | ...or up to this many over (a random amount in between, rounded to the nearest share) |
| `drain` | 0.25 | When it can't take the star, it sends this share at it anyway, but only if that's at least `minSend` |

Back stars (no enemy next to them) send everything one hop toward the front.

### Blue: cautious, opportunistic (built)

| Number | Start | What it does |
| --- | --- | --- |
| `guard` | 0.8 | Keeps this share of the biggest threat next to a star. A far threat counts for less, because Blue's star grows while those ships travel; a star it is about to take doesn't count |
| `greyGuard` | 0.4 | Only this share when it's taking a grey star, so it still grabs greys when threatened |
| `edgeMin` | 2 | Attacks any star it can take with this many... |
| `edgeMax` | 5 | ...to this many spare (random in between), cheapest first |
| `notice` | 0.5 | Chance it remembers the target grows while its ships are on the way (it isn't a perfect calculator) |
| `quiet` | 12 | After this many seconds with nothing coming at it, gathers into one stack |
| `gather` | 0.75 | Share of each star's spare ships sent toward the stack while gathering |

While things are busy, a star with spare ships tops up the neighbour that's furthest short of its guard, and back stars feed the front. When it's quiet, the stack is its biggest front star; everything flows there until the stack can take something, then it strikes.

### Yellow: the seizer (built 30 Dec)

Matt, 30 Dec: Yellow "doesn't have to just feed one front but it'll commit its sends in order to grab greys and move ships to fronts that lead to value first so it'll show players how to use that send mechanic again". It is the only rival that streams, so it shows players what streams are for.

| Number | Start | What it does |
| --- | --- | --- |
| `edgeMin` | 1 | Takes a star with this many spare... |
| `edgeMax` | 2 | ...to this many (it spreads fast, but each new star starts weak) |
| `rich` | 2 | A star making at least this many a second is a prize it goes for first |
| `hit` | 1 | A coloured star counts this much extra, so it attacks rivals as well as greys |
| `guard` | 0.3 | Keeps this share of the biggest threat next to a star |
| `shift` | 0.6 | A front star whose best target is worth less than this share of the best front's streams its ships there |

Each turn: every Yellow star takes the best star it can afford (rich ones first, then the most rate per ship). Then Yellow finds its front star with the most value in reach, and every back star, and every front star with little to do, streams toward it. Its home star often streams itself empty, which is the way to beat it: hit its fresh grabs or its emptied back stars. Gold, with its own mark (◆).

### In a long build-up (both sides stockpiling)

- **Red:** never really builds up. It keeps poking with sends of 10 or more that are a bit short or a bit over, and drains a star it can't take once a quarter of its ships is 10 or more. A big player stack will beat it.
- **Blue:** keeps taking greys and anything it has an edge on. When nothing is coming at it, it gathers everything on its front star and strikes once that stack beats a neighbour by 2 to 5. Against a player who also stacks, it can wait a long time; lowering `guard` makes it braver.

### Ideas, not built (no new colours yet)

| Colour | Idea | In a long build-up |
| --- | --- | --- |
| Yellow | Greedy: grabs grey stars first, then feeds the front | Keeps every grey star it can, then streams to the front |
| Purple (Matt's idea) | Regrouper: when a bigger attack is coming that it can't beat, empties the star toward its biggest stack before the hit, so the attacker takes an empty star; stacks as big as possible, then strikes | Builds one huge stack and dares you to come at it |
| Orange | Turtle: fortifies and rarely attacks; only takes a star it can win easily | Gets very big and stays put; a map hazard more than a threat |
| Pink | Streamer: sets up chains of streams toward one target | Its ships keep flowing, so a build-up never happens on its side |
| White | Copycat: copies the last kind of move the player made | Mirrors you |

## Maps (level order, 21 Dec)

Stars are [grid x, grid y, owner, ships, rate]. The grid is 16 by 12. Shape maps keep stars exactly on straight lines.

| Lvl | Id | Name | Rivals | Shape and intent | Careful test player won |
| --- | --- | --- | --- | --- | --- |
| 0 | t0 | Welcome | none | 4 stars in a chain; learn to send. Every star must be taken | 12 of 12 |
| 1 | t1 | Red | Red | 4 stars, quietly lopsided: Red starts as a +1, the star near Red is worth +2, the one near you +1 | 12 of 12 |
| 2 | s1 | Rectangle | Red | Rectangle of 6 (as in the original); the far corner next to Red is worth +2 | 9 of 12 |
| 3 | s2 | Neighbours | Blue | Diamond with a +3 centre. You and Blue start on neighbouring corners, both 8+2, and the map is a mirror image: a completely fair start (Matt) | 4 of 12 |
| 4 | t2 | Three roads | Red | Big +3 star in the middle and three routes across (was Choke point) | 9 of 12 |
| 5 | s3 | Lepus | Red | The hare constellation. You start on the second star as a +1, with a grey 16+2 behind you and a grey 6+2 in front, so it looks fair if you ignore the stars behind; you have to go backwards too | 9 of 12 |
| 6 | s4 | Triangle | Red, Blue | The original's triangle: three corners joined round the edge, and a straight Y from the centre to each corner through one star each | 7 of 12 |
| 7 | k1 | Knife fight | Red, Blue | A small triangle with a star at the middle of each side and one in the centre; short lines, fast fighting | 4 of 12 |
| 8 | t4 | Crossfire | Red, Blue | Red and Blue start near each other; let them fight. Matt: "really good design" (21 Dec). Was Three-way | 5 of 12 |
| 9 | y1 | Gold rush | Yellow | Fair mirror, 1 against 1, a field of +2 and +3 greys between. Challenge: Yellow grabs the rich greys faster. Win: take your nearest greys, then hit Yellow's new stars and its emptied home | 22 of 24 |
| 10 | y2 | Hourglass | Yellow, Red | Two triangles meeting at a +3 centre; you and Yellow share the top, Red has the bottom. Matt (30 Dec): too hard, so everything on Red's side makes +1 and the star between you and Yellow is +1 (now 13 of 24). Challenge: Yellow and you race for the top, Red keeps hitting the centre. Win: when Yellow turns on Red, take its corner | 9 of 24 |
| 11 | y3 | Pentagram | Yellow, Blue | Five points joined across, five +2 inner stars. Challenge: no safe back stars. Win: hold the inner pentagon; the points are worth less | 11 of 24 |
| 12 | y4 | Four corners | Red, Blue, Yellow | Matt's design: a ring of 4 stars, each joined to its 2 neighbours, each with one outer start star; fully symmetrical. Blue faces you across the ring, Red and Yellow are your neighbours. Challenge: every ring star touches two rivals. Win: let your neighbours wear each other down, take the weaker one, and get big before Blue's stack comes | 9 of 24 |
| 13 | y5 | Hexagon | Red, Blue, Yellow | Six round a +3 hub. You have a grey on each side; Yellow sits between Red and Blue. Challenge: the hub touches everyone. Win: take your greys, then use the hub to hit whoever is weakest | 11 of 24 |
| 14 | y6 | Spinning (was Solar system; Matt, 30 Dec) | Red, Blue, Yellow | A +4 sun, 4 inner planets turning one way (150 s a turn), 8 outer planets turning the other way (300 s). Sun to inner and round each ring are fixed lines; an inner and an outer planet are joined only while they pass close (a line in play 88% of the time, about 10 changes a minute). Challenge: the way in keeps moving. Win: time your sends for when a line to the inner ring opens, and take the sun last | 8 of 24 |
| 15 | y7 | Binary stars | Red, Blue, Yellow | Two systems, each a +3 sun with 4 planets turning opposite ways; you and Yellow in one, Red and Blue in the other. The systems are joined while two planets face each other, and otherwise by the closest pair, so there is always at least one line (Matt, 30 Dec). Now 11 of 24. Challenge: win your own system before the other side reaches you. Win: let Yellow overreach, take its planets, then guard the planets that face the other system | 7 of 24 |
| 16 | y8 | Spiral arm | Red, Blue, Yellow | A +3 core with four arms that curl round towards the edge (Matt, 30 Dec: more planets per arm): a link star by the core, then 3 planets, with a colour on each tip. Later the same day (Matt): each start star joins the middle star near it on the next arm (that is how the arms connect now), and there is one more planet past each start, so each arm is a link star, 3 planets, the start and one more. Now 13 of 24. Challenge: the core is everyone's road. Win: grow your arm, then go into the core from the side away from the strongest rival | 10 of 24 |

Levels 0 to 8 above show the 21 Dec test player out of 12. From 30 Dec a new test player is used (out of 24): the same rules, but it keeps only 0.7 of the biggest rival star next to it (not counting the star it attacks), and helps a joined star that's more threatened. Its results for the old levels: Welcome 24, Red 24, Rectangle 20, Neighbours 23, Three roads 14, Lepus 16, Triangle 16, Knife fight 11, Crossfire 11.

The 21 Dec careful test player checks every 1 to 3 seconds. Each of its stars looks at the joined stars it doesn't own, works out what it would take (ships there, plus growth on the way, plus help already flying in, minus its own ships already on the way), adds 2 or 5 spare, and goes for the best value: the most ships a second per ship spent. It sends the smallest of ¼, ½, ¾ or All that covers it, but keeps enough at home to match the biggest rival star next door. Stars with no enemy next to them send everything one step toward the front. It never streams. It's a rough guide, not a person.

## Level plan (older notes, 21 Dec; the plan below replaces it)

- **Quietly lopsided early levels:** far stars that are worth more, so the nearest star isn't always the best first move.
- **Square of 9** (3 by 3 grid, Red in the opposite corner): many routes, good for streams.
- **Hexagon ring with spokes**: six outer stars and a centre; two rivals opposite each other, you between.
- **Two islands and a bridge**: two clusters joined by one long line; whoever holds the bridge ends controls the game.
- **Constellations**: Orion's belt (three stars in a line, rivals at either end), Cassiopeia (the W, a zigzag chain), the Big Dipper (a cup and a handle; the handle is a long way home).
- **Star (pentagram)**: five points joined across; every point touches two far points.
- **Tree**: one trunk splitting into branches; you at a leaf, Blue at the root.
- **Purple's level** (when it's built): a map where chasing Purple's stars leaves you spread thin.

## Plan for what comes next (30 Dec 2026, not built; for Matt to check)

Matt, 30 Dec: "a progression of cool designed maps and a few random map options based on the principles of fun we learn from the cool designed maps." Nothing below is built yet.

### What makes the current levels fun (principles)

Taken from the nine levels and the careful test player's wins (out of 12, from the table above). The test player is a rough guide, not a person.

1. **The obvious first move is not the best one (quiet asymmetry).** Red (12 of 12), Rectangle (9), Lepus (9): the star next to you isn't the best buy, because a far star is worth more or a rich grey sits behind you. A careful player wins; a greedy-nearest player does worse.
2. **A prize in the middle that everyone can reach.** Three roads (9): a +3 centre with three routes in. It gives every game a place where the fight happens.
3. **Grey stars worth grabbing, at a price.** Lepus's grey 16+2 behind you: taking it slows your front for a while, and that trade is the decision.
4. **Being caught between rivals, or letting them fight.** Triangle (7) and Crossfire (5): the best moments come from timing your way in while Red and Blue wear each other down. Crossfire is the one Matt called really good design.
5. **Short lines make fast, tense games.** Knife fight (4): little time to react, so every send matters.
6. **A fair mirror is a pure test of skill.** Neighbours (4): with nothing lopsided to use, it's the hardest one-rival level. It sits at level 3, before Three roads (9) and Lepus (9), so it's a difficulty spike; it may sit better after Lepus.
7. **Shapes you recognise.** Rectangle, Diamond, Triangle and Lepus read at a glance, and the shape itself tells you where the routes are.
8. **Small enough to read.** 4 to 10 stars, each star with 1 to 4 lines, sends landing in about 3 to 8 seconds.

**Difficulty target:** the test player wins 9 to 12 of 12 on a level that teaches one idea, and 4 to 7 of 12 on a climax level. A rival level it wins 12 of 12 (after level 1) or 0 of 12 needs changing.

### Designed maps after level 8 (first proposal, 30 Dec; the fuller level plan further down replaces it)

Each map teaches one idea. Two short chapters, so a student meets each new shape with one rival before two.

| Lvl | Name | Rivals | Shape | What it teaches |
| --- | --- | --- | --- | --- |
| 9 | Square of nine | Red | 3 by 3 grid, Red in the far corner, +3 centre | Many routes: the first map where a stream down one lane pays off. Red spreads itself thin |
| 10 | Two islands | Red | Two clusters of 4 joined by one long bridge | Holding the near end of the bridge decides the game; stacking at a bridgehead |
| 11 | Big Dipper | Blue | The cup and its handle; you at the tip of the handle, Blue in the cup | A long supply line: feeding the front from far back, while cautious Blue waits |
| 12 | Tree | Blue | One trunk splitting into branches; you at a leaf, Blue at the root | Climbing toward a rival who holds the only way through |
| 13 | Orion's belt | Red, Blue | Three big belt stars in a line, Red and Blue at either end, you on a shoulder above | Being the third party: let them fight over the belt, then take it |
| 14 | Hexagon | Red, Blue | Six stars in a ring with spokes to a +3 hub; Red and Blue opposite, you between them | Caught in the middle: the hub is a shortcut, and holding it is risky |
| 15 | Cassiopeia | Red, Blue | The W: a zigzag chain; Red at one end, Blue at the other, you in the middle dip | Fighting on two fronts, and choosing which side to hit first |
| 16 | Pentagram | Red, Blue | Five points joined across, five inner stars; one rival each side of you | No safe back stars: every star touches two far ones |

Each one gets the same build checks as the current levels: stars exactly on the grid lines, no track through another star, and test-player runs against the difficulty target above.

### Random maps from those principles (proposed)

A short list of extra options on the level list, for example "Random: one rival", "Random: two rivals" and "Today's map" (the same map for everyone on a day, like the streams version). Each shows its number (seed), so a good one can be kept as a designed level.

How a map is made:

1. **Pick a family of shape:** ring, grid, polygon with spokes, two clusters and a bridge, tree, or chain. 6 to 12 stars on the 16 by 12 grid.
2. **Lines:** the map is joined up, no lines cross, no line passes through a star, every star has 1 to 4 lines, and every line is short enough for a send to land in 3 to 8 seconds.
3. **Starts:** you and each rival the same number of steps from the middle, at least 3 steps from each other, with the same start ships and rate.
4. **Values:** split the map by who is nearest. Each side's share adds up to the same rate (within +1). Then add one quiet asymmetry: a richer grey one step further away than the nearest grey. At least one +3 star is the same distance from two sides.
5. **Grey ships:** 4 to 18, more on richer stars.

Checks before a map is offered (it's made again, up to a set number of tries, if it fails):

- **Seat swap:** the test player plays from each start. The wins from each seat are within 2 of 12 of each other.
- **Difficulty:** the test player wins 4 to 10 of 12 overall.
- **Length:** games last between about 1 and 5 minutes.

### Stretch idea: mixed mode (Matt, 30 Dec; idea only)

Main stars joined by set lines, as in the tracks version. Around each main star, a few production planets that you can jump between freely, like the streams version. So the fight between systems goes along the lines, and the fight inside a system is free movement. Questions for later: can a fleet leave a system only from its main star; do planets grow while their main star belongs to someone else; does a planet's owner change when its main star falls.

### Open questions from Matt's thought dump (27 Dec; hub request RQ-27), all to discuss

- **Star Streams:** "collision between planets and ships (can't just send them through) (retreat thought of and disallowed as default, maybe later power?)". **Built 30 Dec (Matt: "Build the collision"):** a fleet stops at the first star on its straight path, joining it if it's yours and attacking it if not; streams stop there too, and the dashed stream line shows where. Fleets still can't turn back (retreat as a later power is still open). Rivals only aim at stars they can reach without hitting another first. Bot-against-rivals runs: level 2 games got longer and some stalled, because nobody can snipe across the map now; a person needs to judge how it feels.
- "idea from tentacles game for space game- modifiers with virtious loops for feeding within etc - can cut things and have things develop"
- "sins of a solar empire rpg - setting mix in star tracks and other things but allow seperated???"
- "maths useage vs none - ?? who cares? - for fun while using logic to do well required"
- "star tracks - do some train and or star trek adjacent theming while keeping things simple?"

## Level plan, version 2 (30 Dec 2026)

**Built 30 Dec (Matt's choices):** Gold rush, Hourglass, Pentagram, Four corners, Hexagon (all colours), Solar system (turning), Binary stars (turning), Spiral arm (arms joined): levels 9 to 16 in the table above. Not built: Square of nine, Two islands, Ladder, Big Dipper and Tree (no more levels with Red or Blue alone), Crossroads and Frontier (Matt: skip). No chapters in the player's view. Time to win and ships lost are recorded instead of goals.

Matt, 30 Dec: "a few more geometric ones, to introduce a 4th colour yellow we could do a 1v1 map, yellow needs a new idea from the others ... Then multi event maps like the center of 4 stars each linked to 2 neighbours and each one has an outer star where all of the colours start on one of those, all symmetrical ... I like the idea of a star system, and some galactic map style places. We should have a good idea of the challenge we have in mind for each of these and how players could win."

From the Little Stars games (ideas only, no maps copied): the sequel gives every level a time goal and an efficiency goal, and lets a star be set up for defence or for making ships; players on Kongregate asked for team games (2 against 2), and a colour-blind player found green and yellow hard to tell apart. Little else about its levels is written up online.

### Yellow: the seizer (new rival, not built)

Yellow's new idea: **it races for growth, then pushes on one front only.** Red pokes everywhere at random and Blue guards everywhere; Yellow does neither.

| Number | Start idea | What it does |
| --- | --- | --- |
| `grabRate` | 2 | Goes for stars that make 2 or more ships a tick first, grey or weakly held |
| `grabEdge` | 1 to 2 | Takes them with only 1 or 2 spare, so it spreads fast but each new star starts weak |
| `focus` | 15 s | Every so often picks one front (the enemy it is strongest against) and feeds only that front |
| `homeGuard` | 0.3 | Keeps little at home and on its quiet side, because everything goes to the focus |

**How to beat it:** let it grab, then hit a star it has only just taken while it still holds a few ships, or hit its quiet side, which it leaves thin. Matching it grab for grab loses, because it is faster.

**Look:** gold, not lemon yellow, with its own mark (◆) on every star and count, so it can't be mixed up with your green.

### The levels

Each line says the challenge the level sets and how a player can win it. Levels 0 to 8 stay as they are (Neighbours may move to after Lepus).

**Chapter 2: shapes with one rival**

| Lvl | Name | Rivals | Map | The challenge | How to win |
| --- | --- | --- | --- | --- | --- |
| 9 | Square of nine | Red | 3 by 3 grid, Red in the far corner, +3 centre | Many routes, and Red attacks down all of them | Take the centre early, then stream down one edge; Red spreads thin and can't hold every lane |
| 10 | Two islands | Red | Two clusters of 4 joined by one long bridge | Ships take a long time to cross, so attacks are slow and easy to see coming | Finish your own island first, then stack at your end of the bridge; never send half-sized waves across |
| 11 | Ladder | Blue | Two long rows joined by rungs; you and Blue at opposite ends | A long front where Blue can shift its guard along the rungs | Feint on one row to pull Blue's guard, then send your stack down the other |
| 12 | Big Dipper | Blue | The cup and its long handle; you at the tip of the handle | Your only way in is a long supply line while Blue waits in the cup | Stream along the handle so the front never runs dry, and only strike the cup when the stack is big |
| 13 | Tree | Blue | A trunk splitting into branches; you at one leaf, Blue at the root | Blue holds the only way through | Take the side branches first for growth; Blue gathers a stack when it's quiet, so keep it busy with small pushes until you're bigger |

**Chapter 3: Yellow**

| Lvl | Name | Rivals | Map | The challenge | How to win |
| --- | --- | --- | --- | --- | --- |
| 14 | Gold rush | Yellow | Fair mirror, 1 against 1: you and Yellow at either end, a field of +2 and +3 greys between, guarded by few ships | Yellow takes the rich greys faster than you can | Take the two greys nearest you, then hit Yellow's new stars while they still hold only a few ships |
| 15 | Hourglass | Yellow, Red | Two triangles meeting at one centre star; you and Yellow share the top, Red has the bottom | Yellow pushes on one front at a time, and Red attacks the centre over and over | Watch which way Yellow is facing; when it turns on Red, take its quiet corner |
| 16 | Pentagram | Yellow, Blue | Five points joined across, five inner stars | No safe back stars: every star touches two far ones | Hold the inner pentagon; the points are worth less than they look |

**Chapter 4: everyone at once (multi-event maps)**

| Lvl | Name | Rivals | Map | The challenge | How to win |
| --- | --- | --- | --- | --- | --- |
| 17 | Four corners (Matt's design) | Red, Blue, Yellow | A centre ring of 4 stars, each joined to its 2 neighbours; each ring star has one outer star, and each colour starts on one of them. Fully symmetrical | Everyone is one step from the ring, and every ring star touches two rivals | Don't race into the ring first: Red will, and loses ships to its neighbours. Take your ring star when its neighbours are busy, then pick off the first colour to weaken. Each colour that falls changes the map, so it plays as a few short games in a row |
| 18 | Crossroads | Red, Blue, Yellow | A plus sign: a big centre star with four arms, one colour at each tip | The centre touches everyone, and whoever holds it is everyone's target | Leave the centre alone while the others fight over it; grow your arm, then take the centre once it has changed hands a few times |
| 19 | Hexagon | Red, Blue | Six stars in a ring with spokes to a +3 hub; Red and Blue opposite, you between them | Caught in the middle with rivals on both sides | Use the hub as a shortcut to whichever side is weaker, but don't leave your ring stars empty |

**Chapter 5: star systems and the galaxy**

| Lvl | Name | Rivals | Map | The challenge | How to win |
| --- | --- | --- | --- | --- | --- |
| 20 | Solar system | Red, Blue | A sun (the biggest star on any map) with an inner ring of 4 planets and an outer ring of 8, joined round each ring, with only a few spokes between rings | Going round a ring is slow; the spokes are the only shortcuts | Hold a pair of spokes and you control who reaches the sun; take the sun last, when no one can hit it back |
| 21 | Binary stars | Yellow, Blue | Two small systems, each round its own sun, joined by one lane; you share a system with Yellow | You have to win your own system before the long fight across the lane | Let Yellow overreach toward the lane, then take its home planets behind it |
| 22 | Spiral arm | Red, Blue, Yellow | A galaxy: a rich core with four curving arms; each colour starts at an arm tip | The core is the richest place, but every arm leads to it | Grow your arm first; enter the core from the side away from the strongest rival |
| 23 | Frontier | Red, Blue, Yellow | Four systems of 3 or 4 stars, joined by long lanes in a ring, with one lane across the middle | Lanes are long, so an attack can be seen a long way off, and the middle lane is the shortcut | Hold both ends of the middle lane; the rivals then have to go the long way round |

### Other ideas from this round

- **Goals on each level**, like the sequel's: a time to beat and a "few ships lost" goal, shown as two marks on the level list. Gives a reason to replay a level already won.
- **Team game:** 2 against 2 (you and a friendly colour) as a later option.
- **Random maps** use the same families as the chapters above (ring, grid, ladder, plus sign, systems joined by lanes), with the fairness checks described earlier.

## Random map maker: outline (30 Dec 2026; built the same day, see below)

Matt, 30 Dec: "Make up an outline of principles for a random generated map maker. I think it would be nice to have options between realistic and not and having a lot more things" that can vary.

### Two styles

- **Realistic (space):** stars sit where real skies put them: clusters, systems with planets on orbits, arms of a galaxy, empty space between. Lines follow nearness. Rates follow size (a sun is rich, a moon is poor). Things can turn.
- **Designed (puzzle):** clean shapes on the grid: rings, grids, polygons, stars and constellations, exact symmetry. Lines are drawn on purpose, with choke points and shortcuts. Nothing has to look like real space.
- A slider between them could mix the two: a designed skeleton with realistic scatter, or a real-looking galaxy with a few deliberate choke points.

### What can vary (the menu)

1. **Size:** 6 to 20 stars; small and fast, or big and slow.
2. **Shape family:** ring, grid, polygon with spokes, pentagram or other star polygon, tree, chain, two or more clusters joined by lanes, a solar system, binary stars, a spiral galaxy, a known constellation.
3. **Symmetry:** none, mirror (left and right), turn by a half, a third or a quarter, or a fair-but-not-mirrored map checked by sims.
4. **Rivals:** which colours (Red, Blue, Yellow, later ones) and how many (1 to 3), where they start (next to you, opposite, in a corner, already fighting each other).
5. **Your start:** equal to the rivals, a little behind (a comeback map), a little ahead (a learning map), or in the middle of everyone.
6. **Star values:** rates +1 to +4, how many rich stars, whether the rich ones are in the middle, at the edge or behind you (quiet asymmetry).
7. **Grey stars:** how many, how many ships they hold, whether they're cheap grabs or tough nuts.
8. **Lines:** how many per star (1 to 5), long or short (slow or fast fights), choke points, loops, shortcuts across the middle.
9. **Movement:** none, one ring turning, rings turning opposite ways, systems turning so lanes between them come and go, with "always at least one line" as an option.
10. **Speed of rivals:** how often they think, and their rule numbers (the Rival rules panel values).
11. **Win condition:** wipe out every rival (now), take every star, hold a star for a time, or last the longest.
12. **Look:** grid or no grid, star names from a list, a theme (space, trains, Star Trek-style), background stars.
13. **Seed and day:** a number so a map can be replayed, shared and kept; a "Today's map" that is the same for everyone that day.

### Rules the maker always follows (from the designed levels)

- Joined up: every star can be reached.
- Readable: no two stars overlap, no line passes through a star, lines cross as little as possible.
- Every star has 1 to 5 lines; a send lands in about 2 to 8 seconds.
- Each side's fair share: split the map by who is nearest; each side's share of rate is within +1, unless "a little behind/ahead" was picked.
- At least one interesting choice: a rich star that is further away than the nearest grey, or a shared prize two sides can reach.
- Starts at least 2 lines apart, unless "already fighting" was picked.

### Checks before a map is shown

- **Seat swap:** the test player plays from each start; wins from each seat are within 2 of 24 of each other (for a fair map).
- **Difficulty:** the test player wins inside the chosen band (easy 16 to 22 of 24, normal 8 to 15, hard 3 to 7).
- **Length:** most games end within 1 to 5 minutes; none stall for 15 minutes.
- If a map fails, the maker tries again with a new seed (up to a set number of tries).

### How it could appear

A "Make a map" card under the levels: pick Realistic or Designed (or the slider), size, rivals and difficulty, with "Surprise me" for the rest. It shows the seed, and "Keep this map" saves it to a short list on the device.

### What was built (30 Dec 2026)

A **Make a map** card under the levels (tracks version). Choices are kept on the device (`mathsStarTracks.maker.v1`).

- **Style:** Designed or Realistic. **Size:** small 6 to 9 stars, medium 10 to 14, large 15 to 20. **Difficulty:** easy, normal, hard. **Rivals:** any one, two or all three colours, or Surprise me. **Planets turn:** for Realistic only.
- **Designed shapes** (the same for every seat, turned round the centre; two sides use the full width): Ring (a ring of stars, often with a hub joined between the starts), Wheel (hub, an inner star and an outer start for each side, like Four corners, with greys between the starts), Double ring (an inner and an outer ring joined by spokes), Clusters (one cluster per side round a hub, sometimes with bridges).
- **Realistic shapes:** Drift (scattered clusters joined by nearness, starts as far apart as the lines allow, grey rates nudged until every side's share is within 1.5), System (a sun with an inner and an outer ring; turning if picked, with at least one line between the rings), Twins (two or three suns with planets; turning if picked, always joined).
- **Rules each map must pass** (`mapProblems`): the right number of starts, no stars overlapping or at the very edge, no fixed line through a star, every star reachable, no star with more than 5 lines, every side's nearby rate within 1.5, starts at least 2 lines apart. Turning maps skip the last three (their lines move).
- **Difficulty:** your start is 12 ships on easy, 8 on normal, 6 on hard (rivals 8); rivals think every 4 ticks on easy, 3 otherwise.
- **Checks** (`checkMap`): the page plays each map 8 times with the test player (up to 7 game minutes each, in a fraction of a second). It is shown if the test player wins 5 to 8 (easy), 3 to 5 (normal) or 1 to 3 (hard) with at most one stalled game. After 8 checked maps it shows the closest one and says so. The intro says how many test games were won.
- **Map number:** every map has one (its seed). Typing a number with the same choices makes exactly the same map again (it is not checked again). **Keep this map** saves it to a list on the device (`mathsStarTracks.maps.v1`, up to 30) with Play and remove buttons; records (best time, fewest lost) work for kept maps too.
- **Not built yet from the outline:** the Realistic to Designed slider, other win conditions, themes and star names on stars, constellation and pentagram families, a shared "Today's map", seat-swap checks (Designed maps are fair by their shape; Realistic ones by the share rule).

In sims (normal difficulty, medium size) most choices find a fitting map within a few tries; one rival (Yellow) on hard sometimes falls back to the closest map.

### Second round (30 Dec 2026, Matt's asks)

- **Sizes:** small 6 to 9 stars, medium 15 to 20 (the old large), large 24 to 32 (about 1.5 to 2 times). Each shape has a most-stars limit; a size picks only shapes that can hold it.
- **Styles are now four:** Designed (Ring, Wheel, Rings: two or three rings joined by spokes, Clusters), Constellation, Scattered (the old Drift), Moving (System with two or three rings, Twins, and the new **Trio**: three suns with planets). Moving maps always turn, with at least one line between rings or systems ("Realistic" was renamed, as Matt asked; maps kept before keep working, made as Scattered or Moving).
- **Constellation maps:** Orion, Cassiopeia, the Big Dipper, Cygnus, Scorpius, Leo, Lyra and Pegasus, drawn with their usual lines (sometimes mirrored), with a field of extra stars round them for bigger sizes. Field stars never sit on a line and join their nearest one or two stars; starts are as far apart as the lines allow, then grey rates are nudged for a fair share.
- **Random rivals** (colours Purple ★, Pink ✚, Orange ⬟; picked as "One/Two/Three random rivals"). `makeRival` gives each one a main trait and two different sub-traits, then moves every number up to 20% either way, so no two are the same. Like every colour, nothing in the game describes them.

| Main trait | What it does |
| --- | --- |
| Hothead | Attacks a lot (sends can be 2 short to 4 over), guards little, never sends fewer than 8 unless that takes the star |
| Turtle | Attacks with 3 to 7 spare, guards against a whole threat, gathers a stack after about 10 quiet seconds and only strikes to win |
| Grabber | Takes stars with 1 or 2 spare, likes greys, streams its back stars forward (like Yellow) |

| Sub-trait | What it adds |
| --- | --- |
| Grudge | Goes after whoever last attacked it |
| Bully | Picks on stars with few ships |
| Hunter | Likes your stars best |
| Hoarder | Skips more turns, then sends at least 12 |
| Quick | Thinks more often |
| Streamer | Streams back stars toward its best front |
| Greedy | Grey stars first |
| Wobbly | Very uneven send sizes |

- **Today's map:** a "Play today's map" button on the card. The date picks the style and rivals (medium, normal) and the map, so everyone gets the same one that day. It is not test-played (test games use chance, so that would change it from device to device); it still follows every map rule. The card shows "Won today ✓" once you've won it.
- In sims (normal): most choices find a fitting map within a few tries in well under a second; some (Blue alone on medium or large designed maps, some constellations and scattered maps) fall back to the closest map and say so.
