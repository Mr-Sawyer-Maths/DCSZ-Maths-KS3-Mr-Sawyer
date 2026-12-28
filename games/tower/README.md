# Line Defence (Duet)

Duet's log for Mr Sawyer's tower defence game (FG-5). The tower-defence channel in Duet owns this folder and the try-out copy. Other chats read it but don't edit it.

**Where the code is:** this branch, `duet/tower-defence`, folder `games/tower/` (`index.html`, one file). A copy for trying is live in teacher tools: `teacher-tools/try-out/tower/` on `main` (the same file with its back link pointing to Games to try out). No games-list card, and no student page links to it.

## Build 3 (28 Dec 2026), from Matt's checks on build 2

- **Straight lines:** the Greeks march in a straight line from their entry point to the Keep. From wave 5, rocks sit across the line and they go round them, then head back towards their line (the path finder that does this is ready for blockers the player builds later).
- **One direction first, any side:** waves 1 to 4 come from one side, picked at random (below, above, left or right). From wave 5 the side can change each wave. A second entry from the opposite side starts on wave 7.
- **Levels:** waves 1 and 2 show the entry and the path; from wave 3 the entry is given as a coordinate and the path stays hidden until the wave starts; from wave 3 the line can be diagonal; from wave 5 rocks.
- **The Keep:** the defend point's new name. The only placement limit is one shaded band around the red path (closer than 0.75 grid units), so grid points right beside a straight path are allowed.
- **Energy:** charge only before wave 1. ON at 50, OFF at empty (0). Easy facts +10, hard +25: 5 easy facts or 2 hard from empty to ON. Drain while towers are on: 1 a second on wave 1 (one easy fact every 10 s keeps level), rising 0.3 a wave to 2.5 on wave 6 (one easy fact every 4 s). Towers still on at the end of a wave stay on into the next.
- **Hop:** faster (0.6 grid units a second) and smoother, with a shorter pause.
- **Moves:** 2 tower moves before each wave. A move that would land on the path, a rock, another tower or off the grid fails and uses up a move.
- **Teacher testing:** `?wave=5` in the address starts at wave 5.

## Later (Matt's ideas, not built)

- Blockers the player builds across the Greeks' line, with different entries blocked in different ways.
- Equations of lines with two entry points.
- Towers moved by any transformation (rotating through skills); towers with a direction of fire or effectiveness.
- The Greeks' direction of travel changed by transformations.
- Reasons to switch between different towers; ways to influence where the Keep moves; a finer grid.
- The Maths Games record entry, a daily defence, links to the student's Practice levels.

## Build 2 (28 Dec 2026), from Matt's feedback on build 1

- **The Greeks:** the enemies are ranked by Greek letter, Alpha the weakest and most common, then Beta, Gamma, Delta, Epsilon and up to Theta. A new rank joins every second wave. Greek names are for the enemies only (Matt, 28 Dec).
- **One direction first:** waves 1 to 3 come from the right edge only; a second entry from the left starts on wave 4. One tower type. Difficulty builds slowly (more Greeks each wave, a new rank every second wave, facts a level harder every second wave, energy drains faster each wave).
- **Charge first:** each wave starts by charging energy with facts (no clock) until the bar reaches ON; only then can towers be placed. If energy is still above ON from the last wave, it goes straight to placing.
- **Energy bar:** towers switch on at the ON mark (60) and stay on, draining, until the bar falls below OFF (20). Easy facts +6, hard +15.
- **Path:** a rough walk of grid steps (straight and diagonal) from the entry point to the defend point, drawn as a rough red track. No building on it, within 1 unit of it (the shaded band), or within 1 unit of the defend point. The defend point moves each wave.
- **Entry as a point:** each wave says where the Greeks enter, as a coordinate. The code keeps entries in one shape (`ENTRY`), so a translated point, a reflected point or a line equation can be added later.
- **Moving towers:** a placed tower moves by a translation vector (a different skill from placing by coordinates). Moves are in a list (`MOVES`), so other skills can rotate in later.
- **Tutorial pop-ups:** charging, the path, the defend point's health and moving, the first time each comes up (or every time, or never: the Tutorials option).
- **Hopping:** slower, one grid point at a time with a pause after each step.
- **Options:** Tutorials on the start screen; the rest under "More options" (movement, speed, path drawn or entry only, type or tap, grid, fact level, waves). Build 1's path types and one-or-both-ends options are gone for now; lines come back as a later entry kind.

**Tuning:** every number is in the block `C` at the top of the script (energy marks and gains, drain, ranks, towers, speed, spawn gap, when the second entry starts).

## Build 1 (21 Dec 2026)

Straight-line paths (grid lines, diagonals, fractions, off-centre, two lines, bent), entries at both ends of a line, energy per shot, two tower types, options for everything.

**Checks:** a jsdom script (straight paths and rocks on both grids for every wave, sides, charging, placing and the band, moves used up, whole games at one fact every 10 and 20 seconds, tutorials remembered). Kept outside the public repo.

**Working on now (28 Dec 2026):** build 3 for Matt to try.
