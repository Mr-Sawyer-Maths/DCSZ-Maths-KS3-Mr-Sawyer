# Using the maths progression maps (with an AI or on your own)

These maps show how school maths builds, from late primary up to pre-university courses such as IB and A level. Each map breaks a topic into **atoms**: one new idea each, small enough to teach and check on its own, with a worked example. Every atom lists the atoms it needs first. Year levels are deliberately left out: your scheme of work decides those.

They are a working draft by a maths teacher, not yet tested in class. Use them, change them, and share them however you like (CC BY 4.0). If you find a mistake or a gap, a note back is welcome but never expected.

## The files

- `all-maps.csv`: every atom and exit in one file, one row each. This is the one to give an AI.
- `maps/<map>.csv`: one map on its own, with the same columns (handy when a chat can only take a small file).
- `all-maps.json`: the same data for code.

## The columns

| Column | What it means |
| --- | --- |
| `map`, `map_title` | Which map the row belongs to. |
| `topic_area` | Number, Algebra, Geometry and measures, Statistics, or Probability. |
| `id` | A unique code: topic letter, region code, number (such as `N-FR-03`). `N` number, `A` algebra, `G` geometry and measures, `S` statistics, `P` probability. |
| `kind` | `atom`, or `exit` (where another topic takes over). |
| `region` | The strand of the map the atom sits in, such as Fractions or Percentages. |
| `lane`, `row` | Where the box sits on the diagram. `row` 0 is the bottom. |
| `atom` | The idea, in plain words. |
| `example` | A small worked example. |
| `depends_on` | The ids of the atoms this one directly needs first, from any map. Lists are separated by `;` with no spaces. |
| `supports` | The reverse: the atoms that directly need this one. |
| `alternatives` | Other methods for the same job (factor trees and repeated division, for example). Each names the other. |
| `next_atoms` | Exits only: where the next topic picks up, as ids, or as `name: example` for ideas past the top of the maps. |
| `band` | Roughly when it is first taught: `early primary`, `late primary`, `early secondary`, `middle secondary` (up to GCSE Foundation and IGCSE Core), `late secondary` (GCSE Higher and IGCSE Extended), `upper secondary` (IGCSE Additional Maths), or `pre-university` (IB and A level). An atom never needs one from a later band. Early primary atoms are kept where secondary students often still struggle. |
| `atom_type` | After Kris Boulton: `categorical` (what something is), `transformation` (changing one form into another), `fact` (to recall), `routine` (chains earlier atoms with no new idea), or rarely `correlated feature`. |
| `keeps_growing` | `yes` for a routine that comes back with every new topic, such as multi-step problems or estimating. |
| `tested` | Blank until tested in class. |
| `nz_2025`, `england`, `australia_progression`, `cambridge`, `igcse_core`, `gcse_foundation` | Where each curriculum puts the idea, for comparison only. Blank means it wasn't found there. They never set the order. |
| `igcse_extended`, `gcse_higher`, `addmaths`, `ib_aa_sl`, `ib_aa_hl`, `ib_ai_sl`, `ib_ai_hl`, `a_level`, `a_level_further`, `ncea`, `christos` | Where each exam course puts the idea: IGCSE Extended, GCSE Higher, IGCSE Additional Maths, IB Analysis and Approaches (SL, HL), IB Applications and Interpretation (SL, HL), A level Mathematics, A level Further Maths, NCEA Levels 2 and 3, and Christos Nikolaidis's IB sheets. An IB SL reference means HL has it too. Each column follows one edition of its course, named on each idea's page on the site. Blank means the course doesn't name it. |
| `notes` | Judgement calls, close calls, and things to avoid teaching because a later step would undo them. |

## Useful questions to ask

- **What to secure before an atom:** follow `depends_on` down, and theirs, until you reach atoms with none.
- **What an atom opens up:** follow `supports` up.
- **Where a struggling student should start:** among the atoms they can't do, the ones lowest down the `depends_on` chain.
- **Everything in a band, strand, or topic area:** filter `band`, `region` or `topic_area`.

## Example prompts

Paste `all-maps.csv` (or one map's CSV) into your chat first, then try:

- "Using the attached progression map, list every atom a student needs before N-PC-17, in an order I could teach them, lowest first. Give each one's id, name, and example."
- "Plan a sequence of lessons for the Fractions region of the fdp map, early secondary atoms only. Keep the map's order: never teach an atom before the ones in its depends_on."
- "My Year 8 class can't do percentage change. Which atoms below it should I check first, and what short diagnostic question would test each one?"
- "Write three practice questions for each atom in the Percentages region, matching the style of each atom's example."
- "Which atoms in this map are routines that keep growing, and where else do they come back?"
- "Compare this map's order for negative numbers with where the England column puts each atom, and point out where they disagree."

Ask the AI to quote ids from the file rather than invent its own, and to say when an atom it mentions isn't in the file.

## Credit

Maths progression maps by Matt Sawyer, licensed CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).
