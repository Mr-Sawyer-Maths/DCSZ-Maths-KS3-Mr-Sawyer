# Star Tracks: master list of rivals and maps

One list to check and compare every rival type and every map. Keep it in step with `tracks/index.html` (`RULES`, `LEVELS`). Last updated 21 Dec 2026.

The numbers in `RULES` are the starting values. Matt can change them on one device with the **Rival rules** panel at the bottom of the level list. It shows only on the teacher try-out page (Teacher tools, Games to try out, Star Tracks, tracks version), never for students.

## Rules every rival follows (Matt, 21 Dec)

- Rivals send only what a player can: ¼, ½, ¾ or all of a star's ships. Where a rule wants an amount, it picks the share closest to it.
- Ships move only along lines. Enemy ships that meet head-on on a line cancel one for one.
- The game goes on while any rival has a star or ships in flight. Grey stars don't have to be taken, except in the welcome level.

## Rival types

### Red: aggressive, not smart (built)

Doesn't stockpile when it can attack. Inconsistent on purpose.

| Number | Start | What it does |
| --- | --- | --- |
| `skip` | 0.2 | Chance a star does nothing this turn |
| `coloured` | 0.75 | Chance it picks a coloured star over a grey one (no preference for the player) |
| `under` | 3 | A send can be up to this many short of taking the star... |
| `over` | 5 | ...or up to this many over (a random amount in between, rounded to the nearest share) |
| `regroup` | 0.6 | When it can't take the star: chance it moves ¾ to its biggest neighbouring star instead |
| `drain` | 0.25 | Otherwise it sends this share at the star anyway, to wear it down |

Back stars (no enemy next to them) send everything one hop toward the front.

### Blue: cautious (built)

| Number | Start | What it does |
| --- | --- | --- |
| `guard` | 0.8 | Keeps this share of the biggest threat next to each star (a star it is about to take doesn't count) |
| `margin` | 1.5 | Attacks only with this many times what it needs, and never below its guard |
| `quiet` | 12 | After this many seconds with nothing coming at it, it gathers into one stack |
| `gather` | 0.75 | Share of each star's spare ships sent toward the stack while gathering |

While things are busy, a star with spare ships tops up the neighbour that's furthest short of its guard, and back stars feed the front. When it's quiet, the stack is its biggest front star; everything flows there until the stack can take something with its margin, then it strikes.

### In a long build-up (both sides stockpiling)

- **Red:** never really builds up. It keeps poking with sends that are a bit short or a bit over, and when it's outnumbered it shuffles ships about or drains. A big player stack will beat it.
- **Blue:** waits out the quiet time, gathers everything on its front star, and strikes the weakest neighbour once the stack has 1.5 times what it needs. Against a player who also stacks, it can wait a long time; turning `margin` down makes it braver.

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

| Lvl | Id | Name | Rivals | Shape and intent | Human-style test bot won |
| --- | --- | --- | --- | --- | --- |
| 0 | t0 | Welcome | none | 4 stars in a chain; learn to send. Every star must be taken | 12 of 12 |
| 1 | t1 | Red | Red | 4 stars, quietly lopsided: the star near Red is worth +2, the one near you +1 | 8 of 12 |
| 2 | s1 | Rectangle | Red | Rectangle of 6 (as in the original); the far corner next to Red is worth +2 | 11 of 12 |
| 3 | s2 | Diamond | Blue | Diamond with a +3 centre; Blue also starts on the star next to yours; the bottom star is big but +2 | 8 of 12 |
| 4 | t2 | Choke point | Red | Big +3 star in the middle, a slow way round the top | 11 of 12 |
| 5 | s3 | Lepus | Red | The hare constellation; you start on the second star with a grey +2 behind you, so you have to go backwards too | 12 of 12 |
| 6 | s4 | Triangle | Red, Blue | The original's triangle: three corners joined round the edge, and a straight Y from the centre to each corner through one star each | 11 of 12 |
| 7 | k1 | Knife fight | Red, Blue | A small triangle with a star at the middle of each side and one in the centre; short lines, fast fighting | 6 of 12 |
| 8 | t4 | Three-way | Red, Blue | Red and Blue start near each other; let them fight | 7 of 12 |

The test bot attacks the best-value neighbour it can take with the smallest share that does it, and feeds the front. It's a rough guide, not a person.

### Parked

- **Blue joins** (old level 6): triangle with a star jutting outside it. Binned for now (Matt, 21 Dec); its inside became Knife fight. If it comes back, straighten its lines.

## Level plan (not built)

- **Quietly lopsided early levels:** far stars that are worth more, so the nearest star isn't always the best first move.
- **Square of 9** (3 by 3 grid, Red in the opposite corner): many routes, good for streams.
- **Hexagon ring with spokes**: six outer stars and a centre; two rivals opposite each other, you between.
- **Two islands and a bridge**: two clusters joined by one long line; whoever holds the bridge ends controls the game.
- **Constellations**: Orion's belt (three stars in a line, rivals at either end), Cassiopeia (the W, a zigzag chain), the Big Dipper (a cup and a handle; the handle is a long way home).
- **Star (pentagram)**: five points joined across; every point touches two far points.
- **Tree**: one trunk splitting into branches; you at a leaf, Blue at the root.
- **Purple's level** (when it's built): a map where chasing Purple's stars leaves you spread thin.
