# Star Tracks: master list of rivals and maps

One list to check and compare every rival type and every map. Keep it in step with `tracks/index.html` (`RULES`, `LEVELS`). Last updated 30 Dec 2026. The old Blue joins level is deleted: Knife fight replaced it (Matt, 21 Dec).

The numbers in `RULES` are the starting values. Matt can change them on one device with the **Rival rules** panel at the bottom of the level list. It shows only on the teacher try-out page (Teacher tools, Games to try out, Star Tracks, tracks version), never for students.

## Rules every rival follows (Matt, 21 Dec)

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

The careful test player checks every 1 to 3 seconds. Each of its stars looks at the joined stars it doesn't own, works out what it would take (ships there, plus growth on the way, plus help already flying in, minus its own ships already on the way), adds 2 or 5 spare, and goes for the best value: the most ships a second per ship spent. It sends the smallest of ¼, ½, ¾ or All that covers it, but keeps enough at home to match the biggest rival star next door. Stars with no enemy next to them send everything one step toward the front. It never streams. It's a rough guide, not a person.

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

### Designed maps after level 8 (proposed)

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

- **Star Streams:** "collision between planets and ships (can't just send them through) (retreat thought of and disallowed as default, maybe later power?)". Not built. Today ships fly straight through any star on their path. A proposed rule: a fleet stops at the first star on its path; it joins it if it's yours and attacks it if not. Fleets still can't turn back.
- "idea from tentacles game for space game- modifiers with virtious loops for feeding within etc - can cut things and have things develop"
- "sins of a solar empire rpg - setting mix in star tracks and other things but allow seperated???"
- "maths useage vs none - ?? who cares? - for fun while using logic to do well required"
- "star tracks - do some train and or star trek adjacent theming while keeping things simple?"
