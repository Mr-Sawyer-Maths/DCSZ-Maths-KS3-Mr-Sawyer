# DCSZ-Maths-KS3-Mr-Sawyer

Resources and challenges for KS3 maths, served by GitHub Pages at
https://mr-sawyer-maths.github.io/DCSZ-Maths-KS3-Mr-Sawyer/ (repo: Mr-Sawyer-Maths/DCSZ-Maths-KS3-Mr-Sawyer)

| Folder | What it is | Who it's for |
|---|---|---|
| `/` | Landing page with links, and **My record**: practice, challenges and games done on this device, together, by day | Students, and the teacher looking at a student's screen |
| `practice/` | Maths Practice: levelled practice in eight groups: number facts, number skills, fractions/decimals/percentages, ratio and proportion, algebra, geometry, statistics and probability, and word problems. The ⚙ screen holds the student's levels, record and fact card pile (changes need the teacher PIN) | Students, and the teacher |
| `practice/?teacher` | **For my classes**, the teacher view of Maths Practice (Teacher tools; see "Teacher views" below): class list from progress and fluency codes, reports, practice sheets, fact check sheets, the word problem prompt. `#list`, `#sheets`, `#facts`, `#words` open a tab | Teacher |
| `practice/#fc=…` | A fact check link: opens Maths Practice's fact check sheets for the fact cards it carries (each fact's state, 2 bits a fact, and the fluency code; no name). Made on the student's device, opened on the teacher's; it reads and saves nothing on the device that opens it | Teacher, families |
| `practice/packs.js` | Extra word problems (optional; the app works without it) | Students |
| `practice/extra.js` | Added questions for any level, `window.MP_EXTRA` (optional; format at the top of the file). Each round of a level uses one of its added questions | Students |
| `practice/wordbank.js` | The word and exam question bank, `window.MP_WORDS`, made by `wordbank/join.js` (don't edit it). Used by the word problem levels, "Word and exam questions" on each area and Exam style questions. Without it, the 40 problems inside the app are used | Students |
| `challenges/` | Maths Challenges: extension quests by topic, a competition ladder and reports; each student's progress is logged on their own device | Students who want more |
| `challenges/data.js` | The content Mr Sawyer controls in Maths Challenges: classes and open topics, quests, ladder rungs, resources. No student information. Written by `challenges/?teacher` (Setup and publish > Copy data.js), then pasted here | Students |
| `challenges/?teacher` | **Challenges: topics and quests**, the teacher view of Maths Challenges (Teacher tools; see "Teacher views" below): what each class can see, quests, resources, publishing, and See as a class | Teacher |
| `games/` | Maths Games: the race, the guessing games (Angle guesser, Number line, Gradient guesser, Equation hunt), Angle chase and Coordinate hunt, each with today's puzzle or round; a record of games played | Students |
| `games/coordinates/` | Coordinate hunt (21 Dec 2026, built in Duet, looked after by the Games chats): plot points and a picture appears. A tap marks the place and Check sends it; Lines to help joins crossings in the full-grid rounds; pictures are mirrored, sometimes turned, and in full-grid rounds sometimes double size. Four ladders of rounds: Plot (full grid, read and plot, axes only with grid lines after a miss, bigger steps, the origin off to one side), Halfway (steps, midpoints, the other end), Area (draw lines dot to dot, shade pieces, add them up) and Blueprint (all of it, then the area of the outline; opens after round 1 of the other three). Today's picture is the same for everyone (seeded from the date; the 11 pictures with an outline are dealt like a shuffled pack). Timed: the clock plus 5 seconds a wrong try. Its own saved data, `mathsCoords.v1` (the shape is in the page's "saved data" note); its games go in the Maths Games record. `?all` in the address opens every round. Never change its pictures, makers or seed strings once students have played (today's picture would change) | Students |
| `starter/` | The lesson starter, projected from the teacher's laptop: Plenty in 20 at the class's level (a code link to the day's set, so every device gets the same 20 questions), then the class's training game (KenKen on Keen, a puzzle made from the date) or a spin of its games wheel. Copy links for Teams, or a link to the whole starter for another device. Hidden: not linked from the landing page, and search engines are asked not to list it. Keeps the rotation, spins and unpublished ⚙ changes in `mathsSite.starter.v1`; no student data and no records | Teacher |
| `starter/data.js` | The starter settings: classes (Plenty in 20 rotation, wheel games, training game) and the games (link, rules card, training plan). Written by the page's ⚙ (Copy data.js), then pasted here. No student information | Teacher |
| `teacher-tools/` | Teacher tools (20 Dec 2026): a landing page listing the tools: **Starter** (`starter/`), **For my classes** (`practice/?teacher`), **Challenges: topics and quests** (`challenges/?teacher`), **Daily games** (`teacher-tools/daily-games/`, 22 Dec 2026: links to free daily puzzles and guessing games by topic, edited by hand), **Games to try out** (`teacher-tools/try-out/`) and **Atoms** (`teacher-tools/atoms/`): year-free maps of how maths builds from late primary to pre-university courses (IB and A level), with a how-to-read start page, search, clickable diagrams, a page per idea, and downloads (CSV, JSON, a guide to using them with an AI). Hidden: not linked from any student page, and search engines are asked not to list it. Atoms is one page (routes on the hash, such as `#/atom/N-PC-17`) plus `data.js`, `diagrams/` and `downloads/`; saves nothing on the device. Old `teacher-tools/#/…` links are passed on to Atoms. Atoms (`teacher-tools/atoms/`) is built elsewhere from the maps' master CSV and copied in whole: don't edit its files here. Licensed CC BY 4.0. Also **Games to try out** (`teacher-tools/try-out/`, 21 Dec 2026): games still being built, for Mr Sawyer to try on the site before they join the games list; for now Star Tracks (`try-out/star-tracks/`), with its tracks and streams versions. Also **Compounding Money** (`try-out/money/`, FG-16, moved here from `teacher-tools/try-out/money/` on 24 Dec 2026, owned by the Games chats): ten years of saving and investing, a year at a time (the bank, three companies, the Total Market Index Fund; a car from the second go), percentage questions, pause and predict, and today's ten years (seeded from the date). Its own saved data, `mathsMoney.v1` (the shape is in the page's "saved data" note); its games go in the Maths Games record (`money-ten`). Outside links once Ten years is beaten: Build Your Stax, then Jones in the Fast Lane once the student ticks they've finished Build Your Stax. Every number to tune is in one block (`C`) at the top of its script. When it joins the games list: move it to `games/money/` (saved data stays: it belongs to the site, not the folder), add the shared extension log block for its outside links, and give it a card. Owned by Duet's star-game channel, whose working copy is `games/stars/` on the branch `duet/star-streams`; no games-list card, and its games write to the Maths Games record (ids `tracks` and `stars`) | Teachers |
| `wordbank/` | The word and exam question bank, written here and joined into `practice/wordbank.js`: `word-problems-bank.js` and `wp-batch-N-….js` (the questions, each batch with a `-samples.md` preview), `word-problems-tags.js` (labels added later), `word-problems-check.js` (checks a batch), `join.js` (checks everything, then writes the joined file), `word-problems-report.js` (the coverage report). To add a batch: copy its file here, `node join.js`, run the Practice tests, push. No page loads this folder | Data |
| `fact-sessions/` | Retired 7 Dec 2026 and unused: nothing links to it and search engines are asked not to list it. Kept only for a review in March 2027 (then deleted if nothing in it is still wanted). Its sheets became Maths Practice's **fact check** (Learn with fact cards → Fact check sheets, or ⚙ Overview; no PIN; and Teacher tools > For my classes) | Teacher |

## Teacher views (22 Dec 2026)

`?teacher` in the address opens a teacher view of `practice/` or `challenges/`: one copy of the code, no PIN and no name asked, nothing of the student on this device shown or changed. Only `teacher-tools/` links to them. In the code it is the constant `TEACH`.

- **Practice** keeps the class list and extra word problems in `mathsPractice.v1` → `cls` and `packs`, as before. The teacher view writes only those two; a Maths Practice page open in another tab picks them up (`pullClass`), so it can't save an old copy over them.
- **Challenges** keeps the working copy of data.js in `mathsChallenges.teacher.v2`, as before, and saves it only once something changes. Student pages always use the published data.js. The old address `challenges/#teacher` goes to the teacher view.
- **Fact check sheets** open three ways: a student's `#fc=` link (exact), a student on the class list, or a set and level by hand. The last two are worked out from levels (`fcsFromP`, `fcsByHand`) and can't see a student's pile.

## This device (22 Dec 2026)

The box at the end of the landing page: the student's name, one backup file for every page, restore, and erase (teacher PIN: Maths Practice's own, changed in ⚙ Levels).

- **`KEEP` in `index.html` lists every key a student's work is saved under. A new student page or game that saves something must be added to it**, or backups miss it and an erase leaves it behind. **Things only in Teacher tools stay out of backups and erases**, games to try out included (such as `mathsMoney.v1`): a game joins `KEEP` when it launches. The class list is the one exception (below), as the laptop has the only copy. It must also stop saving once `mathsSite.reset.v1` changes: pages with the shared block check `XL.stale()` in their save; `teacher-tools/try-out/money/` and `games/coordinates/` have their own few lines.
- **The file:** `{app: 'mr-sawyer-maths', v: 1, d, name, data: {key: saved value}}`. No PIN in it. The class list is in it only if there is one.
- **Restore** also reads Maths Practice files from before 22 Dec 2026 (they replace Practice only) and old Challenges codes (`MC1.…`, Challenges only). It keeps this device's PIN, and joins two class lists, the newer copy of each student winning. It's all or nothing: if the browser runs out of room, everything goes back as it was.
- **Erase keeps** the class list, extra word problems, a changed PIN, starter settings and unpublished Challenges changes.

## In class / At home, and game breaks (22 Dec 2026)

- **One switch** on the landing page, Maths Practice, Maths Challenges and Maths Games: `XL.where()` in the shared extension log block draws it, `XL.home()` reads it, and `XL.onHome()` runs when it changes. Every day starts In class; tapping At home lasts for that day. It is on trust.
- **Challenges:** quests with `home: true` show only At home (`forHome`, `off`). The teacher view always shows them.
- **Practice:** no game In class. At home, the target game is offered on the finish screen of a round, quick quiz, speed round or fact card session after 20 minutes of practice (`days[d].t`) counted from the At home tap (`breakStart`; class time is left out), then 10 more after "Keep going", or 20 more after a game (`CONFIG.breakEvery`, `breakMore`). `S.brk` = `{d, at}` is the day and the working seconds at which the next offer is due. The old `mode`, `classGame`, `tokens` and `set` fields are no longer used.

## Records

Every section keeps a record of what the student did, and the landing page reads all three together (it only reads; it never changes them). New sections and games should keep one in the same shape.

| Section | Where | Kept in |
|---|---|---|
| Maths Practice | ⚙ > Record tab | `mathsPractice.v1` → `log` (its own richer entries, plus `t` and `w`) |
| Maths Challenges | My progress > My record | `mathsChallenges.mine.v1` → `log` |
| Maths Games | 📋 My games record (top of the games list) | `mathsGames.v1` → `log` |
| Quests and stretch links (from 24 Nov 2026) | Landing page > My extensions; also each page's own record | `mathsSite.ext.v1` → `log` (shared) |

One entry: `{t, d, id, nm, ok, res, secs, note?}`
- `t` when, in ms (`null` for entries copied from before the record started, 23 Nov 2026); `d` the local day, `YYYY-MM-DD`
- `id` the quest, game or level; `nm` its name in words (so the landing page never needs the section's own lists) In Maths Practice, word problem levels are `WT1`-`WT5` (`W1`-`W6` until 22 Dec 2026, never used again), `WL-<area>` is a round of an area's word and exam questions, and `WH` an exam style round (its score is marks); `wq` lists the round's questions
- `ok` `true` completed / won / passed, `false` not completed / lost / stopped early, `null` no answer or not applicable
- `res` the result in words, as the student sees it; `secs` time spent, or `null`; `note` the student's own words
- extras a section may add: games `sc`, `n`, `slips`, `fx` (which facts, or the emoji line for the Angle guesser); game ids so far `race`, `angle-round`, `angle-day`, `numline-round` (a Number line round or today's climb), `numline-day` (today's number), `gradient-round` (a Gradient guesser round or today's round), `gradient-day` (today's line), `equation-day` (Equation hunt: today's Mini or Classic, or a practice one; `fx` is the squares, a row a guess, and 💡 if the hint was used), `chase-round` (Angle chase: a round or today's round; `res` the time with penalties, `secs` the time spent, `sc` diagrams right first time, `fx` ⭐ 🔶 ✖ a diagram), `money-ten` (Compounding Money, written by `teacher-tools/try-out/money/` into this record: a finished ten years or one stopped early; `ok` beaten, `res` the total and the bank line, `sc`/`n` checks right, `fx` where the savings went); `coord-round` and `coord-day` (Coordinate hunt, written by `games/coordinates/`: a round, or today's picture; `res` the time with penalties, `secs` the time spent, `sc` points right first time, `n` points and areas, `fx` 🎯 🟪 🟧 ⬜ each, or a round stopped early); challenges `v` (a score). Each record keeps its last 400.

Practice entries keep their own fields (`sc`, `n`, `rate`, `pass`, `above`, `secs` …); the landing page maps them: `w` → name, `sc/n` → result, `pass` → ok.
A round where the student tapped "I didn't do them in my book" on the marking page (from 4 Dec 2026) keeps `nobook: true` and `bn` (how many book questions were skipped): `sc/n` is then the typed questions only, and `pass` is false. `back` counts the times they went from the answers back to the questions.
Rounds with graphs in the book (Straight-line graphs, from 30 Nov 2026) also keep `gq`: `{n, ok, fail, felt, gsec}`: how many graphs, how many marked right, which drawing-checklist boxes were missed (`axes`, `scale`, `pts`, `tbl`, `line`, `lab`, `xy`, `tri`, and from 15 Dec 2026 `sol`: where two lines cross marked with its coordinates), the student's "My graphs were…" (`neat`, `wonky`, `slow`) and the book time per graph.

## The grid drawing (for other pages)

`practice/index.html` draws coordinate grids with one self-contained block between the markers `grid drawing (gr…)` and `end of the grid drawing` (`grDraw`, `grClip`, `grBox`, `grHit`), and its CSS rules after the comment `grid drawing (Algebra build 2)`. It reads nothing else from the page except the colour variables `--ink`, `--line`, `--muted`, `--l`, `--panel` and `--warn`. To reuse it, copy both and set those variables. The Maths Games Gradient guesser does (7 Dec 2026): a copy of the block sits just after its header comment, the CSS rules after the comment `the Gradient guesser`, and `--l` is set on `.ggfig`. `nonum: true` (15 Dec 2026, Algebra build 4) draws a grid with no numbers on the axes, for sketches. If the Practice copy changes, copy it across again (last copied 15 Dec 2026; the Practice tests check that the two blocks match); `ggSvg` takes parts away from what `grDraw` draws (grid lines, axes, numbers), so keep its markup the same.

## The angle drawing (for other pages)

`practice/index.html` draws angle diagrams and makes the Angles questions in one block, from the comment `Angles (group G, area GA)` to just before `AN16 Bearings in diagrams` (`agDraw`, the figure helpers and the makers `agLineQ` … `agLongQ`, `agPolyQ`, `agRegQ`), with its CSS rules `.agfig`, `.fignote` and `.farnote`. It needs `esc`, `ri`, `pick`, `shuf` and `q` (a question with options) from the page, and the colour variables `--ink`, `--muted`, `--warn` and `--g`. The Maths Games Angle chase uses it (14 Dec 2026): a copy sits inside `const AGP = (() => { … })()`, which supplies `q`, `shuf` and a do-nothing `sk`, and its CSS after the comment `Angle chase`. Angle chase's today's round runs these makers with a seeded `Math.random`, so don't copy a changed version across part-way through a day, and know that a change to a maker changes the days still to come.

## Extension log (quests and stretch links, from 24 Nov 2026)

One block of code, the same in all four pages (`index.html`, `practice/`, `challenges/`, `games/`), between the markers `extension log: shared by every page` and `end of the extension log`. Change it in one page and copy it to the others; the tests check the four copies match. It sets up `window.XL`; each page tells it about its quests with `XL.describe(id)`.

| Key | What it holds |
|---|---|
| `mathsSite.name.v1` | The student's name, asked once on whichever page they open first. Maths Practice's `name` carries over and is kept in step. Students change it on the landing page (This device, no PIN) |
| `mathsSite.backup.v1` | The date of the last backup made on this device |
| `mathsSite.reset.v1` | When this device was last restored or erased. A page opened before then doesn't save, and loads itself again |
| `mathsSite.home.v1` | The date At home was last tapped. Today's date means At home; anything else, or nothing, means In class |
| `mathsSite.away.v1` | The quest or stretch link open now: `{src, id, nm, mode, url?, how?, rec?, t, at, untimed?}` |
| `mathsSite.ext.v1` | `{log: [...]}`, the extension record, last 400 |
| `mathsSite.photos.v1` | `[{t, d, data}]`: photos, about 800 px JPEG; kept for 10 days, at most 10, always the newest. `t` matches the entry's `t` |

- **Starting.** A quest starts when the student taps its link (`a[data-away]`), or **Start** on a quest with no link (`[data-xstart]`). Only one at a time: starting another first asks about the open one.
- **The box.** "What did you do?" shows on any page of the site they open next, or when they come back to the tab, and stays until they choose Completed it / Not completed. It asks what kind of work (website, book, both), has a date tick for book work, an optional note and an optional photo, and a score for quests that keep one. "Done it" and "Done today" (`[data-xdone]`) open the same box; if the quest wasn't started first, it is "not timed". Quests with no link have Start only, with no "Done it" until started, so they are always timed.
- **Time** runs from the start until they answer, and stops at 45 minutes ("45 min+"). There is no cut-off: however late, they are asked.
- **Taking turns.** After a screen quest: "Next one on paper. Write today's date first." Starting a screen quest straight after a screen one: "Try a paper one?" with paper quests and Go anyway. `challenges/#paper` opens the list filtered to paper quests.
- **Paper or screen** is the `mode` field on each quest in `challenges/data.js` (`"paper"` or `"screen"`), set in the teacher view ("Where the work happens"). Screen only when the answer goes in on the website; anything recorded off the site (Visual patterns, Four-colour maps) is paper. Stretch links are screen. What students need from the teacher first is the `ask` field ("a pack of cards"), shown as the ask pop-up, which says "ask your teacher". The older `paper: true` (2 quests) still works and asks for "a paper copy".

One entry: the shared shape `{t, d, id, nm, ok, res, secs, note?}` plus `src` (`challenges` / `practice`), `mode` (`paper` / `screen`), `kind` (`site` / `book` / `both`), `dated` (the date tick; book work only), `photo` (true if one was added, even after it has been pruned), `start` (ms), `cap` (time reached 45 min), `untimed`, `v` (a score). Completed with `photo: false` shows as "not verified".

Maths Challenges applies its answers to its own progress (done, best score, the day; `me.xt` is the last one applied) and shows them in My record with its older `log`. Maths Practice's Record tab shows its stretch links from here. The landing page reads them in My record and in **My extensions**: the last 14 days, with a count ("4 this fortnight (3 completed), 2 on paper").

Before 24 Nov 2026 these visits used `mathsChallenges.away.v1` / `mathsPractice.away.v1` and went in each page's own log (Practice entries with `ext: true`). Those entries stay where they are; a visit still open in an old key is moved over when that page next opens.

All progress is saved in each person's own browser. Nothing about students is stored in this repo.

**Keep these addresses the same.** Progress is tied to the web address, so moving the site to another GitHub account, organisation or host, or renaming this repo, would start everyone fresh. Changing what's inside the files is fine.

Design notes, plans and the test scripts are kept in Mr Sawyer's private teaching notes (the `student-site/` folder), not in this public repo. Run the page's test script before pushing a change to it.
