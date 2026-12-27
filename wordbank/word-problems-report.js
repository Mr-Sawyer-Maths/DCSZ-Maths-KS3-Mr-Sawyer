/* Writes word-problems-status.md from word-problems-bank.js and every wp-batch-*.js in this folder.
   Usage, in this folder: node word-problems-report.js path/to/word-problems-status.md */
const fsx = require('fs');
const {BANK, cut, HIDDEN, st, TRACKS, TARGET, CTX, STYLE, UK, TW, errs, warns} = require('./word-problems-check.js');
const twl = e => [...e.twists].sort().join(', ');
const outFile = process.argv[2] || 'word-problems-status.md';      // where to write it: the status report lives in the hub's word problems docs
// ---- report ----
const live = BANK.filter(e => st(e) !== 'todo'), todo = BANK.filter(e => st(e) === 'todo');
const key = e => `${e.type}|${[...e.needs].sort().join('+')}|${e.skel}|${[...e.twists].sort().join('+')}`;
const L = [];
const tbl = (head, rows) => { L.push('| ' + head.join(' | ') + ' |', '|' + head.map(() => '---').join('|') + '|'); rows.forEach(r => L.push('| ' + r.join(' | ') + ' |')); L.push(''); };
L.push('# Word problem bank: status', '', `Made by \`word-problems-report.js\` from the bank and batch files on ${new Date().toISOString().slice(0, 10)}. Do not edit by hand: run the script again.`, '',
  `**${BANK.length} entries:** ${BANK.filter(e => st(e) === 'in app').length} in the app, ${BANK.filter(e => st(e) === 'written').length} written and passing the checks, ${todo.length} slots to do. **Errors: ${errs.length}. Warnings: ${warns.length}.**`, '');
if (errs.length) { L.push('## Errors (fix these)', ''); errs.forEach(x => L.push('- ' + x)); L.push(''); }
if (warns.length) { L.push('## Warnings (a person should look)', ''); warns.forEach(x => L.push('- ' + x)); L.push(''); }

// ---- coverage by exam topic (WP-20) ---- the topics and what counts as Core or Extended come from practice/index.html
const {SPINE, tierOf} = new Function(cut('const tierOf = ', 'const STYLES') + cut('const SPINE = [', '/* How a question fits') + '\nreturn {SPINE, tierOf};')();
const EXAM = {core: 4, ext: 4}, AREA_GOAL = 12;      // Core and Extended for each topic (outline, 17 Nov 2026); templates for each area (Matt, 24 Dec 2026)
const appArea = a => a === 'NO' ? 'NN' : a, areasOf = e => [...new Set(e.areas.map(appArea))], name = a => a === 'NN' ? 'Negative numbers and order of operations' : TRACKS[a][0];
const open = live.filter(e => !e.needs.some(n => HIDDEN.includes(n))), inAreas = (l, as) => l.filter(e => areasOf(e).some(a => as.includes(a))), nCalc = l => l.filter(e => e.calc).length;
const know = SPINE.flatMap(s => s[2]), extra = [...new Set(Object.keys(TRACKS).map(appArea))].filter(a => !know.includes(a));
const topics = [...SPINE, ...extra.map(a => ['', `${name(a)} (no exam topic)`, [a]])];
L.push('## Coverage by exam topic', '', `Templates students can meet, by exam topic. **Core** is a board style at problem levels 1 to 3, **Extended** at levels 4 and 5 (or as the entry's \`hub\` says); **Other** is everything else, met in the problem levels and on the area's page. Goals: ${EXAM.core} Core and ${EXAM.ext} Extended for each topic, and ${AREA_GOAL} templates in all for each area. ✓ goal met. A question that uses two topics counts in both.`, '');
const cov = topics.map(([id, nm_, as]) => { const g = inAreas(open, as), tier = t => g.filter(e => tierOf(e) === t), core = tier('core'), ext = tier('ext');
  const low = as.map(a => [a, inAreas(open, [a]).length]).filter(x => x[1] < AREA_GOAL), marks = l => l.filter(e => !e.calc).reduce((s, e) => s + (e.marks || 2), 0);
  return {id, nm: nm_, as, g, core, ext, short: id ? Math.max(0, EXAM.core - core.length) + Math.max(0, EXAM.ext - ext.length) : 0, low, rounds: Math.floor(marks([...core, ...ext]) / 10)}; });
const got = (n, goal) => `${n >= goal ? '✓ ' : ''}${n}/${goal}`;
tbl(['Exam topic', 'Core', 'Extended', 'Other', 'All', 'Of these, calculator', 'Exam rounds with no repeat', 'Areas under ' + AREA_GOAL], cov.map(c => [c.nm, c.id ? got(c.core.length, EXAM.core) : '–', c.id ? got(c.ext.length, EXAM.ext) : '–', c.g.length - c.core.length - c.ext.length, c.g.length, nCalc(c.g) || '', c.id ? c.rounds : '–', c.low.map(([a, n]) => `${name(a)} ${n}`).join(', ') || '✓']));
const gaps = cov.filter(c => c.short), most = [...gaps].sort((a, b) => b.short - a.short);
L.push('"Exam rounds with no repeat": non-calculator marks in the topic, in rounds of about 10. It shows how near timed exam rounds are (WP-26).', '',
  gaps.length ? `**Gaps, biggest first:** ${most.map(c => `${c.nm} (${[['Core', EXAM.core - c.core.length], ['Extended', EXAM.ext - c.ext.length]].filter(x => x[1] > 0).map(x => `${x[1]} ${x[0]}`).join(', ')})`).join(' · ')}.` : '**No gaps:** every exam topic has its Core and Extended questions.', '');
/* Calculator questions students can't reach yet. A calculator round needs company, as in practice/index.html: 2 in an area (doorKinds),
   3 exam questions for Exam style questions (hubCalc), 3 at a problem level (wpCalcTurn). Change these if those change. */
const calcs = open.filter(e => e.calc), way = e => inAreas(calcs, areasOf(e)).length && areasOf(e).some(a => inAreas(calcs, [a]).length >= 2) || tierOf(e) && calcs.filter(tierOf).length >= 3 || calcs.filter(x => x.type === e.type).length >= 3;
const shut = calcs.filter(e => !way(e)), waiting = live.filter(e => !open.includes(e));
L.push('**Hidden from students now:** ' + (shut.length || waiting.length ? [...shut.map(e => `\`${e.id}\` (${name(areasOf(e)[0])}, calculator, level ${e.type}): shows once its area has 2 calculator questions`), ...waiting.map(e => `\`${e.id}\`: needs a level that isn't live (${e.needs.filter(n => HIDDEN.includes(n)).join(', ')})`)].join(' · ') + '.' : 'nothing.'), '',
  ...(shut.length ? ['All calculator questions also show once there are 3 in a board style (Exam style questions) or 3 at one problem level. **Writing for one of these areas?** Add at least 2 calculator questions of your own, so the round opens with 3.', ''] : []));

L.push('## 0. Batches', '');
const bs = [...new Set(BANK.filter(e => e.batch).map(e => e.batch))].sort((a, b) => a - b);
tbl(['Batch', 'File', 'Slots', 'Written', 'To do'], bs.map(b => { const g = BANK.filter(e => e.batch === b); return [b, g[0].file, g.length, g.filter(e => st(e) === 'written').length, g.filter(e => st(e) === 'todo').length]; }));
L.push('## 1. The grid', '', 'Each cell: **have / target**, then `+n` for slots listed but not yet written. Have counts templates in the app and written ones. ✓ target met · – no target for this cell.', '');
tbl(['Area', ...[1, 2, 3, 4, 5].map(t => 'L' + t), 'Still short'], Object.keys(TRACKS).map(a => { let short = 0; const cells = [0, 1, 2, 3, 4].map(i => { const have = live.filter(e => e.type === i + 1 && e.areas.includes(a)).length, td = todo.filter(e => e.type === i + 1 && e.areas.includes(a)).length, tg = TARGET[a][i];
  if (tg == null) return have || td ? `${have}${td ? ' +' + td : ''}` : '–'; short += Math.max(0, tg - have - td); return `${have >= tg ? '✓ ' : ''}${have}/${tg}${td ? ' +' + td : ''}`; }); return [TRACKS[a][0], ...cells, short || '']; }));
L.push('"Still short" counts cells where even the listed slots would not reach the target: that is where new slots need designing.', '');

L.push('## 2. Every template, by area', '', 'Read across a row to see what a problem is made of. Two rows that match on level, needs and skeleton are the same maths in different clothes.', '');
for (const a of Object.keys(TRACKS)) { const rows = BANK.filter(e => e.areas[0] === a).sort((x, y) => x.type - y.type || x.skel.localeCompare(y.skel)); if (!rows.length) { L.push(`**${TRACKS[a][0]}:** nothing listed first under this area.`, ''); continue; }
  L.push(`### ${TRACKS[a][0]}`, ''); tbl(['Level', 'Skeleton', 'Needs', 'Also counts for', 'Setting', 'Style', 'Money', 'Twists', 'Status', 'Batch', 'Id'], rows.map(e => ['L' + e.type, e.skel, e.needs.join(', '), e.areas.slice(1).map(x => TRACKS[x][0]).join(', '), e.ctx, STYLE[e.style], e.cur, twl(e), st(e), e.batch || '', e.id])); }

L.push('## 3. Possibly redundant', '');
const groups = {}; BANK.forEach(e => (groups[key(e)] = groups[key(e)] || []).push(e));
const red = Object.values(groups).filter(g => g.length > 2 || (g.length === 2 && g[0].ctx === g[1].ctx));
if (!red.length) L.push('None. (Flagged when three or more entries share level, needs, skeleton and twists, or two share those and the setting.)', '');
else { L.push('Three or more entries sharing level, needs, skeleton and twists, or two sharing those and the setting:', ''); red.forEach(g => L.push(`- L${g[0].type} ${g[0].skel} (needs ${g[0].needs.join(', ')}): ${g.map(e => `${e.id} [${e.ctx}]`).join(', ')}`)); L.push(''); }
const skels = {}; BANK.forEach(e => (skels[e.skel] = skels[e.skel] || []).push(e));
L.push('Skeletons used more than once (fine when the level, the needs or the setting differ; this is the mix-and-match list):', '');
Object.entries(skels).filter(([, g]) => g.length > 1).sort().forEach(([s, g]) => L.push(`- **${s}**: ${g.map(e => `${e.id} (L${e.type}, ${e.needs.join('+')}, ${e.ctx})`).join(' · ')}`)); L.push('');

L.push('## 4. Where problems can be added', '', 'App levels that no word problem needs yet. A student who has just secured one of these gets nothing new.', '');
tbl(['Area', 'Levels with a problem', 'Levels with none'], Object.keys(TRACKS).map(a => { const ids = TRACKS[a][1].split(' '), has = ids.filter(id => BANK.some(e => e.needs.includes(id))); return [TRACKS[a][0], has.join(' ') || '–', ids.filter(id => !has.includes(id)).join(' ') || '–']; }));
L.push('For the five facts areas this understates things: a problem that needs a later level (N5, KX) also uses the earlier facts.', '');
const single = Object.entries(skels).filter(([, g]) => g.length === 1).map(([s]) => s);
L.push(`Skeletons with only one setting so far (${single.length}): a second setting or an exam-style wording is the cheapest thing to add.`, '', single.sort().join(' · '), '');


L.push('## 5. Twists: how problems get harder', '', 'A twist is what makes a problem harder than its skeleton: see `claude/word-problems-complexity.md`. Counts of templates (in the app, written, or planned) with each twist.', '');
const tws = Object.keys(TW);
tbl(['Area', ...tws, 'None'], Object.keys(TRACKS).map(a => { const g = BANK.filter(e => e.areas[0] === a || e.areas.includes(a)); return [TRACKS[a][0], ...tws.map(t => g.filter(e => e.twists.has(t)).length || ''), g.filter(e => !e.twists.size).length || '']; }));
tbl(['Ladder level', ...tws, 'None', 'Longest question (words)'], [1, 2, 3, 4, 5].map(t => { const g = BANK.filter(e => e.type === t); return ['L' + t, ...tws.map(w => g.filter(e => e.twists.has(w)).length || ''), g.filter(e => !e.twists.size).length || '', Math.max(0, ...g.map(e => e.maxWords || 0)) || '']; }));
L.push('Twists: ' + tws.map(t => `**${t}** ${TW[t].replace('* ', '')}`).join(' · '), '');
const ladders = {}; BANK.forEach(e => (ladders[e.skel] = ladders[e.skel] || []).push(e));
const grown = Object.entries(ladders).filter(([, g]) => new Set(g.map(twl)).size > 1);
L.push('Skeletons that already come with and without a twist (the mix-and-match ladder):', '', grown.length ? grown.map(([s, g]) => `- **${s}**: ` + g.map(e => `${e.id} (L${e.type}${e.twists.size ? ', ' + twl(e) : ''})`).join(' · ')).join('\n') : 'None yet.', '');
L.push('## 6. The mix', '');
const count = (f, vals) => vals.map(v => [v, BANK.filter(e => f(e) === v).length]);
tbl(['Style', 'Entries'], count(e => e.style, Object.keys(STYLE)).map(([v, n]) => [STYLE[v] + (UK.includes(v) ? ' (UK)' : ''), n]));
tbl(['Money', 'Entries'], count(e => e.cur, ['£', '$', 'both', '']).map(([v, n]) => [v || 'none', n]));
tbl(['Setting', 'Entries'], count(e => e.ctx, CTX).filter(x => x[1]).sort((a, b) => b[1] - a[1]));

L.push('## 7. Slots to do', '');
if (!todo.length) L.push('None.', ''); else tbl(['Batch', 'Id', 'Area', 'Level', 'Skeleton', 'Style', 'Money'], todo.map(e => [e.batch, e.id, TRACKS[e.areas[0]][0], 'L' + e.type, e.skel, STYLE[e.style], e.cur]));

fsx.writeFileSync(outFile, L.join('\n'));
console.log(`Exam topics short of Core or Extended: ${gaps.length}. Hidden: ${[...shut, ...waiting].map(e => e.id).join(', ') || 'nothing'}`);
console.log(`Status written to ${outFile}: ${BANK.length} entries, ${todo.length} to do, ${errs.length} errors, ${warns.length} warnings`);
