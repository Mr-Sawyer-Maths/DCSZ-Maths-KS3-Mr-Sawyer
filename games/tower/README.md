# Line Defence (Duet)

Duet's log for Mr Sawyer's tower defence game (FG-5). The tower-defence channel in Duet owns this folder and the try-out copy. Other chats read it but don't edit it.

**Where the code is:** this branch, `duet/tower-defence`, folder `games/tower/` (`index.html`, one file). A copy for trying is live in teacher tools: `teacher-tools/try-out/tower/` on `main` (the same file with its back link pointing to Games to try out). No games-list card, and no student page links to it.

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

## Later (Matt's ideas, not built)

- Reasons to switch between different towers (one tower type for now).
- Ways to influence where the defend point moves.
- Entries given by transformations, then by line equations; a finer grid.
- Other skills to move towers (reflection, rotation, an equation), rotating.
- The Maths Games record entry, a daily defence, links to the student's Practice levels.

## Build 1 (21 Dec 2026)

Straight-line paths (grid lines, diagonals, fractions, off-centre, two lines, bent), entries at both ends of a line, energy per shot, two tower types, options for everything.

**Checks:** a jsdom script (path rules on both grids and every wave, charging, placing and the band, moving, whole games at several answer speeds, tutorials remembered). Kept outside the public repo.

**Working on now (28 Dec 2026):** build 2 for Matt to try.
