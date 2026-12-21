# Line Defence (Duet)

Duet's log for Mr Sawyer's tower defence game (FG-5). The tower-defence channel in Duet owns this folder and the try-out copy. Other chats read it but don't edit it.

**Where the code is:** this branch, `duet/tower-defence`, folder `games/tower/` (`index.html`, one file). A copy for trying is live in teacher tools: `teacher-tools/try-out/tower/` on `main` (the same file with its back link pointing to Games to try out). No games-list card, and no student page links to it.

**The game (prototype, 21 Dec 2026):** waves of shapes walk along straight lines to the base. Build phase, no clock: type a tower's coordinates. Wave phase: answer quick facts for energy (Easy +1, Hard +3); towers fire only while there is energy. Facts get harder each wave (six levels, from doubles to squares and bonds to 100). Everything is plain polygons for now; Matt will give theme ideas.

**Toggles on the start screen** (saved on the device in `mathsTower.proto.v1`): paths (grid lines, diagonals, fractions, off-centre `y = mx + c`, two lines crossing for 4 entries, bent paths), both ends or one end of each line, hop (point to point along the line, like a chess piece) or glide, speed, path drawn or equation only before the wave, type or tap to place, grid size, facts start level and whether they grow, number of waves.

**Tuning:** every number is in the block `C` at the top of the script (energy, towers, attackers, speed, spawn gap).

**Not yet:** no Maths Games record entry (the record ids would be new, such as `tower-round`), no daily defence, no link to the student's Practice levels (easy and hard cards use the game's own fact levels for now), no hard mode where you work out the entry point.

**Checks:** a jsdom script (path geometry on all grids, every fact level, a whole game played at several answer speeds, typing rules). Kept outside the public repo.

**Working on now (21 Dec 2026):** first prototype for Matt to try for feel and animation.
