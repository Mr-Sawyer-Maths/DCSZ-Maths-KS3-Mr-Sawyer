# Star games (Duet's folder)

Duet's working folder for Matt's star strategy games, inspired by Little Stars for Little Wars (an old Flash game). Matt allowed Duet to make this one folder and note what it is working on (main chat, 21 Dec 2026). It lives only on the branch `duet/star-streams`: it is not on the live site, and no student page links to it. Nothing here is merged to `main` until Matt says so.

Owner: the star-game channel in Duet. Hub notes: `student-site/docs/games/stars/duet/README.md`. Other chats read this folder but don't edit it.

## What's here

| Path | What it is | State |
| --- | --- | --- |
| `index.html` | **Star Tracks, streams version** (first called Star Streams): free movement, stars anywhere, ¼ ½ ¾ All shares, streams, 4 levels plus a daily map, up to 3 rivals | First draft 21 Dec. A star now lets go after it sends (21 Dec). Ships stop at the first star in their way (30 Dec) |
| `MAPS-AND-RIVALS.md` | Master list: every rival type (rules as tunable numbers) and every map (shape, rivals, intent, test results), plus ideas and a level plan | Kept in step with `tracks/index.html` |
| `tracks/index.html` | **Star Tracks, tracks version** (the name is settled: Matt, 21 Dec): stars on a grid joined by tracks, ships only travel along tracks, "ships+rate" labels, 1 tick a second at speed 1, speeds 1 2 3, 17 levels (Welcome, Red, Rectangle, Neighbours, Three roads, Lepus, Triangle, Knife fight, Crossfire, then Gold rush, Hourglass, Pentagram, Four corners, Hexagon, Spinning, Binary stars, Spiral arm), rivals Red, Blue and Yellow; master list of rivals and maps in `MAPS-AND-RIVALS.md` | First draft 21 Dec |

Saved progress: `mathsStars.v1` (Star Streams) and `mathsStarTracks.v1` (Star Tracks; since 30 Dec it also keeps the fewest ships lost per level and ships lost all time). Both add a line to the Maths Games record (`mathsGames.v1`), ids `stars` and `tracks`.

## Working on now

- **Live for trying (21 Dec 2026, Matt's go):** `teacher-tools/try-out/` on `main` (Games to try out, then Star Tracks with both versions), with a card on the teacher tools landing page. Those are copies of the files here with the back link changed: after a change here, recopy them to `main` (`teacher-tools/try-out/star-tracks/tracks/` and `streams/`). No games-list card.
- Matt picks rules for the rivals. Built so far: Red is aggressive (attacks any joined star it can beat, likes yours best); Blue is greedy (takes grey stars first, keeps a guard facing rivals). Idea not built: a defensive rival that only attacks with twice the ships.
- Matt's idea to keep both games: free jumps between planets, tracks between stars.
- Later: a maths layer once the play feels right.

## Log

- 21 Dec 2026: Star Streams first draft (main chat's Little Stars thread).
- 21 Dec 2026: star-game channel took the folder over. Star Streams: a star lets go after it sends or sets a stream. Star Tracks first draft. Tested only in simulation (rival-against-rival runs and a scripted page test); layout and pace need Matt's eye on a phone and an iPad.
- 21 Dec 2026: name settled as Star Tracks, with two versions (tracks and streams). Try-out pages for teacher tools made on this branch.
- 21 Dec 2026: try-out pages and landing card live on `main` (Matt: "add the card yourself"). Atoms now updates only `teacher-tools/atoms/`.
- 21 Dec 2026: ships drawn as arrows; enemy ships that meet in flight cancel one for one (both versions; Matt).
- 21 Dec 2026: counts no longer stop at 99 (the label shows 1000+ past 999; both versions). Tracks version: bigger board with the controls down the right side (underneath on a tall screen); shape levels Rectangle, Diamond, Lepus and Triangle; rivals now count the other side's help on the way.
- 21 Dec 2026 (Matt's feedback): rivals send only ¼ ½ ¾ All; Red redone (aggressive, random send sizes, 75/25 coloured over grey, regroups or drains when outnumbered); Blue is now cautious (guards, then gathers one stack); game goes on while any rival has ships, grey optional after the welcome level; short intros; level number shown; maps reworked (true triangle, Knife fight, Diamond with Blue next to you, Lepus starting on the second star, quiet asymmetry); Blue joins parked. Rival rules panel on the teacher try-out page.
- 21 Dec 2026: sending from a streaming star ends its stream; side panel reordered (title, Play and Restart, timer and counts, Speed, Send, Stream and Stop stream side by side); plainer hint; Blue joins deleted from the master list (Knife fight replaced it).
- 21 Dec 2026: Stop all streams; Red never runs away and sends at least 10 unless fewer takes the star; Blue grabs greys even when threatened, guards less against far threats, attacks with an edge of 2 to 5 and sometimes forgets growth on the way; Neighbours (fair mirror start), Three roads and Crossfire renamed; Lepus numbers; Red starts as +1 on level 1.
- 30 Dec 2026: Red's smallest send can't go below 8 in the Rules panel (the wobble already never went under 10 unless fewer took the star). Checked Star Streams: enemy ships cancel where they meet, but ships still fly through stars (Matt's thought dump note, not built). MAPS-AND-RIVALS.md: principles of fun, 8 planned maps, random map plan, mixed-mode idea, open questions from RQ-27.
- 30 Dec 2026 (later): Star Streams ships stop at the first star in their way (Matt's thought dump; live on the try-out page). Level plan version 2 in MAPS-AND-RIVALS.md: Yellow the seizer, levels 9 to 23 in five chapters (shapes, Yellow, everyone at once, star systems and the galaxy), each with its challenge and how to win. Nothing in it built yet.
- 30 Dec 2026 (Matt's go): Yellow (the seizer: grabs rich stars with 1 or 2 spare and streams spare ships to its best front; gold, ◆). Levels 9 to 16: Gold rush, Hourglass, Pentagram, Four corners (Blue opposite you), Hexagon, Solar system and Binary stars (planets turn and lines come and go), Spiral arm. Intros no longer describe any colour. Ships lost shown in play, at the end, per level (fewest in a win) and all time. Test player (new, out of 24): new levels 7 to 11, Gold rush 22.
- 30 Dec 2026 (Matt's feedback): intros for Red and Blue name their habit, Yellow's says "they're yellow"; Hourglass easier (Red's side +1, the shared top star +1); Solar system renamed Spinning; Binary stars always has at least one line between systems; Spiral arm has 4 stars per arm curling round the edge; in both versions a stream stops when the star it feeds sends ships back. Random map maker outline in MAPS-AND-RIVALS.md (not built).
- 30 Dec 2026 (later): Spiral arm starts join the middle star near them on the next arm, and one more planet sits past each start. Random map maker built (Make a map card: Designed or Realistic, size, rivals, difficulty, turning; rules checks; 8 test games per map; map numbers; Keep this map). Details in MAPS-AND-RIVALS.md.
- 30 Dec 2026 (map maker, second round): medium and large maps bigger; styles Designed, Constellation (8 figures), Scattered and Moving (always turning; new Trio); random rivals (Purple, Pink, Orange) with a main trait and two sub-traits; Today's map. Saved: `mathsStarTracks.maker.v1` choices, `mathsStarTracks.maps.v1` kept maps.
