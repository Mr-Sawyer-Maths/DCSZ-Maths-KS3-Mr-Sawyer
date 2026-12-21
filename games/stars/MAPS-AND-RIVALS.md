# Star Tracks: master list of rivals and maps

One list to check and compare every rival type and every map. Keep it in step with `tracks/index.html` (`RULES`, `LEVELS`). Last updated 21 Dec 2026. The old Blue joins level is deleted: Knife fight replaced it (Matt, 21 Dec).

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
| `minSend` | 10 | Won't send fewer than this, unless fewer is enough to take the star (then it sends just enough) |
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

## Level plan (not built)

- **Quietly lopsided early levels:** far stars that are worth more, so the nearest star isn't always the best first move.
- **Square of 9** (3 by 3 grid, Red in the opposite corner): many routes, good for streams.
- **Hexagon ring with spokes**: six outer stars and a centre; two rivals opposite each other, you between.
- **Two islands and a bridge**: two clusters joined by one long line; whoever holds the bridge ends controls the game.
- **Constellations**: Orion's belt (three stars in a line, rivals at either end), Cassiopeia (the W, a zigzag chain), the Big Dipper (a cup and a handle; the handle is a long way home).
- **Star (pentagram)**: five points joined across; every point touches two far points.
- **Tree**: one trunk splitting into branches; you at a leaf, Blue at the root.
- **Purple's level** (when it's built): a map where chasing Purple's stars leaves you spread thin.
