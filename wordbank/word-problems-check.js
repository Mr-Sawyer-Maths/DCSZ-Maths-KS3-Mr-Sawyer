/* Checks word problem templates.  Usage: node word-problems-check.js wp-batch-2-negatives.js
   Runs every written generator in the file 300 times, lists errors (fix them all) and warnings (read them), and writes
   <file>-samples.md with three runs of each template for a person to read. Exit code 1 if there are errors.
   With no file named it loads word-problems-bank.js and every wp-batch-*.js in this folder (used by word-problems-report.js). */
const fsx = require('fs'), path = require('path');
const args = process.argv.slice(2).filter(a => a.endsWith('.js'));
const files = require.main === module && args.length ? args : ['word-problems-bank.js', ...fsx.readdirSync('.').filter(f => /^wp-batch-.*\.js$/.test(f)).sort((a, b) => parseInt(a.slice(9)) - parseInt(b.slice(9)))].filter(f => fsx.existsSync(f));
const TAGS = 'word-problems-tags.js';      // labels added after a batch was written (twists, area changes). Loaded every time if it is in the folder.

// ---- helpers the generators may use (the same as the app's) ----
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const nstr = x => String(parseFloat(Number(x).toFixed(6)));
const F = (n, d) => `{${n}/${d}}`;
const fs = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : `${n}/${d}`; };      // a fraction answer in simplest form, as text: fs(6, 8) is '3/4'
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹', sup = n => (n < 0 ? '⁻' : '') + String(Math.abs(n)).split('').map(d => SUPS[d]).join('');      // a power: `10${sup(6)}`
const NAMES = ['Aisha', 'Ben', 'Chloe', 'Dev', 'Ella', 'Femi', 'Grace', 'Hamza', 'Isla', 'Jack', 'Kai', 'Leah', 'Maya', 'Noah', 'Olivia', 'Priya', 'Ravi', 'Sam', 'Tia', 'Zara'];
const nm = () => pick(NAMES), two = () => shuf(NAMES).slice(0, 2);
const mon = (x, c = '£') => c + (Number.isInteger(x) ? x : x.toFixed(2));      // money: £4 or £4.50 (new; the app gets it at build time)
const cur2 = () => pick(['£', '$']);                                            // for cur: 'both'
const W = (q_, a, steps, o = {}) => ({q: q_, a: typeof a === 'string' ? a : +nstr(a), steps, ...o});      // a is a number, or a fraction as text ('3/4', '1 3/8')
const P = (stem, parts, o = {}) => ({stem, parts, ...o});      // a question in several parts: a shared stem, then 2 to 4 W(...) parts, each with its own marks
const to1dp = x => +(Math.round(x * 10 + 1e-9) / 10).toFixed(1), to3sf = x => +x.toPrecision(3);      // rounded answers (calculator questions)
const clearAt = (x, k) => { const t = x * k; return Math.abs(t - Math.floor(t) - .5) > .03 && Math.round(t) % 10 !== 0; };
const clear1dp = x => clearAt(x, 10), clear3sf = x => clearAt(x, 10 ** (2 - Math.floor(Math.log10(x))));      // safe to ask for: not near a half-way point, no 0 lost at the end
const full = x => { const s = (Math.floor(x * 1000 + 1e-7) / 1000).toFixed(3); return Math.abs(x * 1000 - Math.round(x * 1000)) < 1e-6 ? nstr(x) : s + '…'; };      // unrounded, for the working: 8.321…
const miss = (a, list) => { const val = v => { const m = /^(-?\d+)\/(\d+)$/.exec(v); return m ? m[1] / m[2] : +v; }, o = {}; for (const [w, why] of list) if (val(w) > 0 && Math.abs(val(w) - val(a)) > 1e-9 && !(String(w) in o)) o[w] = why; return o; };      // wrongs for a question: [[a wrong answer, the note]], leaving out any that turn out to be the right answer
const BANK = [], PATCH = [];
const H = {ri, pick, shuf, gcd, nstr, F, fs, sup, NAMES, nm, two, mon, cur2, to1dp, to3sf, clear1dp, clear3sf, full, miss, W, P};
// Algebra answers and pattern diagrams are checked with the app's own code, read from practice/index.html, so the two can't drift apart.
const APP = fsx.readFileSync(path.join(__dirname, '..', 'practice', 'index.html'), 'utf8');
const cut = (from, to) => { const a = APP.indexOf(from), b = APP.indexOf(to, a); if (a < 0 || b < 0) throw new Error(`practice/index.html has changed: ${from} was not found`); return APP.slice(a, b); };
const EXPR = new Function('gcd', cut('const EXT = s =>', 'const exNoteHTML') + '\nreturn {exParse, checkExpr, exEvS};')(gcd);
const PATS = new Function(cut('const SQ_FAM = [', 'const sqCount') + '\nreturn SQ_FAM;')();
const wpWords = new Function(cut('const WP_KIND = {', '/* ===== end of drawings in words') + '\nreturn wpWords;')();
for (const f of files) {
  const code = fsx.readFileSync(f, 'utf8'), batch = /^wp-batch-(\d+)/.test(path.basename(f)) ? +RegExp.$1 : path.basename(f) === 'word-problems-bank.js' ? 1 : 0;
  let got;
  if (/const BANK = \[\]/.test(code)) got = new Function(...Object.keys(H), 'module', code + '\nreturn BANK;')(...Object.values(H), undefined);      // the first bank file declares its own BANK
  else { got = []; new Function(...Object.keys(H), 'T', 'X', code)(...Object.values(H), o => got.push(o), (id, o) => PATCH.push([id, o])); }      // batch files: T({...}) adds a slot, X(id, {...}) re-labels an existing entry
  got.forEach(e => { e.batch = e.ref ? 0 : batch; e.file = path.basename(f); BANK.push(e); });
}
if (fsx.existsSync(TAGS) && !files.includes(TAGS)) new Function('X', fsx.readFileSync(TAGS, 'utf8'))((id, o) => PATCH.push([id, o]));
const missing = [];
PATCH.forEach(([id, o]) => { if (!BANK.some(x => x.id === id) && (!args.length || files.length > 1)) missing.push(id); const e = BANK.find(x => x.id === id); if (e) Object.assign(e, o); });

// ---- what is allowed ----
// Areas and their levels come from GROUPS in practice/index.html, so a new area or level can be used as soon as the app has it (WP-25, 25 Dec 2026).
const FAMS = {A: 'A1 A2 A3 A4 A5 A6 A7', S: 'S1 S2 S3 S4 S5 S6 S7 S8', M: 'M2 M10 M5 M01 M4 M3 M11 M9 M6 M8 M7 M12', D: 'D2 D10 D5 D01 D4 D3 D11 D9 D6 D8 D7 D12'};      // the fact families, which the app works out
const GROUPS = new Function('famIds', cut('const GROUPS = [', 'if (!DRAFT_ON)') + '\nreturn GROUPS;')(op => FAMS[op].split(' '));
const HIDDEN = new Function(cut('const WAITING = {', 'const isWaiting') + '\nreturn WAITING;')().levels;      // built, but not live yet: a question that needs one stays hidden until it is
const TRACKS = {};
for (const g of GROUPS) if (!g.draft && g.id !== 'W') for (const [t, name, ids] of g.tracks) {
  TRACKS[t] = [name, ids.filter(id => t !== 'NN' || id !== 'N15').join(' ')];
  if (t === 'NN') { TRACKS.NN[0] = 'Negative numbers'; TRACKS.NO = ['Order of operations', 'N15']; }      // kept apart for the word problems since 17 Nov 2026; the app joins them
}
const LEVEL = {}; for (const t in TRACKS) TRACKS[t][1].split(' ').forEach(id => { LEVEL[id] = t; });
const FACTS = ['A', 'S', 'X', 'M', 'D'];
// have/target per area for ladder levels 1-5 (null = the cell doesn't make sense on its own)
const TARGET = {A: [3, 3, 3, 2, null], S: [3, 3, 3, 2, null], X: [3, 3, 3, null, null], M: [3, 3, 3, 2, 2], D: [3, 3, 3, 2, 2], NM: [3, 2, 3, null, null], NP: [3, 2, 3, 2, 2],
  NW: [3, 3, 3, 2, null], NN: [3, 3, 3, 2, 2], NO: [2, 2, 2, 2, 2], NX: [3, 3, 3, 2, 2], FF: [3, 3, 3, 2, 2], FD: [3, 3, 3, 2, 2], FE: [3, null, 2, null, 3], FP: [3, 3, 3, 2, 3], RA: [3, 3, 3, 2, 2], RP: [3, 3, 3, 2, 2],
  NR: [2, 2, 2, 2, 2], NT: [2, 2, 2, 2, 2], NC: [2, 2, 2, 2, 2], FM: [2, 2, 2, 2, 2], RC: [2, 2, 2, 2, 2],
  GA: [2, 2, 2, 2, 2], LN: [2, 2, 2, 2, 2], LB: [2, 2, 2, 2, 2], LE: [2, 2, 2, 2, 2], LI: [2, 2, 2, 2, 2], LQ: [2, 2, 2, 2, 2], LF: [2, 2, 2, 2, 2], LG: [2, 2, 2, 2, 2], LC: [2, 2, 2, 2, 2], LR: [2, 2, 2, 2, 2]};
for (const t in TRACKS) TARGET[t] = TARGET[t] || [2, 2, 2, 2, 2];      // any other area: 2 of each level of problem (question-principles)
const TYPES = ['', 'One step, told what to do', 'One step, choose the operation', 'Two steps', 'Several steps or a hidden step', 'Reasoning, working backwards'];
const CTX = ['shopping', 'money', 'work', 'food', 'travel', 'sport', 'leisure', 'school', 'people', 'nature', 'measures', 'science', 'building'];
const STYLE = {plain: 'Plain', cam: 'Cambridge', aqa: 'AQA', edexcel: 'Edexcel', ocr: 'OCR', intl: 'Other countries'};
const UK = ['cam', 'aqa', 'edexcel', 'ocr'];
const UNITS = ['', '£', '$', 'p', 'mm', 'cm', 'm', 'km', 'mm²', 'cm²', 'm²', 'km²', 'mm³', 'cm³', 'm³', 'g', 'kg', 'ml', 'litres', '%', '°C', '°', 'seconds', 'minutes', 'hours'];      // $, mm, litres, seconds, hours: the app's units picker gains them at build time
// Twists: what makes a problem harder than its skeleton alone. Marked * are found by the script; the rest are written in tw: [...].
const TW = {back: 'Working backwards: the start or the change is unknown', extra: 'A number that is not needed (the lower step: spot what you don\'t need)', shared: 'Shared information: parts share some numbers, and some numbers are used by only one part (the step after extra)', convert: 'A unit change the question does not mention',
  interpret: 'The answer needs interpreting: round up or down, whole items', error: 'Find the mistake in some working', time: '* Time: seconds, minutes, hours, clock times',
  table: '* Information in a table', decide: '* Compare and decide (a choice as well as a number)', mix: '* Two topics joined (levels from two areas)', parts: '* Several parts, later ones building on earlier ones'};
const AUTO = ['time', 'table', 'decide', 'mix', 'parts'];
// Most words a question may have. A multi-part question counts its stem and every part.
const WORDS = {1: 40, 2: 45, 3: 55, 4: 75, 5: 75}, WORDS_PARTS = 160, WORDS_PART = 45;
const RUNS = 300;

// ---- checks ----
const errs = [], warns = [], samples = {};
const err = (e, m) => errs.push(`${e.id || '?'}: ${m}`), warn = (e, m) => warns.push(`${e.id}: ${m}`);
const st = e => e.ref ? 'in app' : typeof e.gen === 'function' || e.status === 'written' ? 'written' : 'todo';
const UKB = ['aqa', 'edexcel', 'ocr'];
const words = s => String(s).trim().split(/\s+/).filter(Boolean).length;
const isTime = (u, q) => /^(seconds|minutes|hours)$/.test(u) || /\b\d{1,2}:\d{2}\b|\b(seconds|minutes|hours)\b/.test(q);
missing.forEach(id => errs.push(`${TAGS}: re-labels ${id}, which is not in the bank`));
// One answer: a W(...) result, or one part of a P(...) result. Returns the problems found.
function checkAnswer(e, x, where) {
  const f = [];
  if (!x || typeof x.q !== 'string' || !x.q.trim()) return ['no question text' + where];
  if (x.ex) f.push(...checkEx(x)); else if (x.kind) f.push(...checkKind(e, x)); else {
    const isFr = typeof x.a === 'string';
    if (isFr ? !/^(\d+ )?\d+\/[1-9]\d*$/.test(x.a) : (typeof x.a !== 'number' || !isFinite(x.a))) return ["answer must be a number, or a fraction as text like '3/4' or '1 3/8'" + where];
    if (isFr) { const [n, d] = x.a.split(' ').pop().split('/').map(Number); if (gcd(n, d) !== 1 || (x.a.includes(' ') && n >= d)) f.push('fraction answer is not in simplest form'); if (!x.form && !e.needs.some(n => /^PB/.test(n))) f.push("a fraction answer needs form: 'simplest', 'mixed' or 'improper' in the options (a probability can leave it out: any equal fraction or decimal is right)"); }
    if (!isFr && x.a < 0 && !e.neg) f.push('negative answer (add neg: true to the entry if that is intended)');
    if (!isFr && (nstr(x.a).split('.')[1] || '').length > 3) f.push('answer has more than 3 decimal places');
    if (!Array.isArray(x.steps) || !x.steps.length || x.steps.some(s => typeof s !== 'string' || !s.trim())) f.push('steps missing');
    else if (isFr ? !x.steps.join(' ').includes(x.a) : (!x.steps.join(' ').replace(/,/g, '').includes(nstr(Math.abs(x.a))) && !x.steps.join(' ').includes(Math.abs(x.a).toFixed(2)))) f.push('the answer does not appear anywhere in the steps');
  }
  if (x.fig !== undefined) f.push(...checkFig(x.fig));
  if (x.sol !== undefined) f.push(...checkFig(x.sol).map(m => m.replace('diagram', 'diagram in the solution')));
  f.push(...checkRound(e, x));
  // notes: matched as typed; wrongs: matched by value, so {'5/14': '…'} also catches 10/28
  const val = v => { const m = /^(-?\d+)\/(\d+)$/.exec(v); return m ? m[1] / m[2] : +v; };
  for (const [w, t] of [...Object.entries(x.notes || {}), ...Object.entries(x.wrongs || {})]) if (!String(t).trim() || /undefined|NaN/.test(w + t) || w === String(x.a).replace(/[()]/g, '') || (!x.kind && !x.ex && Math.abs(val(w) - val(String(x.a))) < 1e-9)) f.push(`the mistake note for ${w} is empty or is on the right answer`);
  if (x.units && (!Array.isArray(x.units) || x.units.length < 2 || x.units.some(v => !UNITS.includes(v)) || !x.units.includes(((x.pre || '') + (x.suf || '')).trim()))) f.push('units lists 2 or more units to choose from, the right one included');
  const u = ((x.pre || '') + (x.suf || '')).trim();
  if (!UNITS.includes(u.replace(/^π /, '')) && u !== 'π' && !(/^[A-Za-z] =$/.test(u) && !x.suf)) f.push(`unit "${u}" is not in the list`);      // pre: 'x = ' before an equation's answer or a formula
  if (x.pre && x.suf) f.push('use pre or suf, not both');
  if (!u && /\b(seconds|minutes|hours)\b/.test(x.q) && /\bhow (long|much (longer|shorter|faster|slower|later|earlier))\b|\btime\b/i.test(x.q)) f.push("the answer is a time but has no unit: use suf: ' seconds', ' minutes' or ' hours'");
  if (/undefined|NaN|null|\[object/.test([x.q, ...(x.steps || []), ...(x.opts || []), ...(x.ticks || []), ...Object.values(x.notes || {}), ...Object.values(x.wrongs || {})].join(' '))) f.push('undefined/NaN in the text');
  if (/\[\d\]|\(\d marks?\)/.test(x.q)) f.push('marks typed into the question: use the marks field');
  if (/\d\.\d{4,}/.test(x.q + ' ' + (x.steps || []).join(' '))) f.push('a long decimal in the text (floating point?): use nstr()');
  if (x.pick && (!Array.isArray(x.pick.opts) || !x.pick.opts.includes(x.pick.a))) f.push('pick.a must be one of pick.opts');
  if (x.table) f.push(...checkTable(x.table));
  return f.map(m => m + where);
}
/* Answers that are not a number (WP-25, 25 Dec 2026):
   {kind: 'pair'}    a coordinate pair, a: '(3,-2)'
   {kind: 'choice', opts, notes}    one of 2 to 5 options, a: the right one. notes: {'a wrong option': 'the mistake behind it'}, for every wrong one
   {kind: 'self', ticks}    a sentence written in the book: a is a full answer to compare with, ticks says what earns each mark, one a mark.
                     Levels 4 and 5 only; at levels 1 to 3 use a choice (Matt, 25 Dec 2026). */
function checkKind(e, x) {
  const f = [], has = Array.isArray(x.steps) && x.steps.length && x.steps.every(s => typeof s === 'string' && s.trim());
  if (typeof x.a !== 'string' || !x.a.trim()) return ['an answer of this kind must be text'];
  if (x.kind === 'pair') { if (!/^\(-?\d+(\.\d+)?,-?\d+(\.\d+)?\)$/.test(x.a)) f.push("a pair is written '(3,-2)'"); if (!has) f.push('steps missing'); else if (!x.steps.join(' ').replace(/⟮([^|⟯]*)\|([^⟯]*)⟯/g, '($1,$2)').replace(/−/g, '-').replace(/\s/g, '').includes(x.a)) f.push('the answer does not appear anywhere in the steps'); }
  else if (x.kind === 'choice') {
    if (!Array.isArray(x.opts) || x.opts.length < 2 || x.opts.length > 5 || new Set(x.opts).size !== x.opts.length || !x.opts.includes(x.a)) f.push('opts must be 2 to 5 different options with the answer among them');
    else x.opts.forEach(o => { if (o !== x.a && !x.notes?.[o]) f.push(`the wrong option "${o}" needs a note saying the mistake behind it`); });
    if (!has) f.push('steps missing');
  } else if (x.kind === 'self') {
    if (e.type < 4) f.push('an answer in words is for levels 4 and 5: use a choice at levels 1 to 3');
    if (!Array.isArray(x.ticks) || !x.ticks.length || x.ticks.some(t => typeof t !== 'string' || !t.trim()) || x.ticks.length !== (x.marks || e.marks)) f.push('ticks needs one line for each mark');
    if (words(x.a) > 45) f.push('the full answer is over 45 words');
  } else if (x.kind === 'plot') {
    const pts = s => String(s).split(';').map(p => p.split(',').map(Number)), g = x.fig && x.fig.grid, gx = g?.x || [-5, 5], gy = g?.y || [-5, 5], on = ([a, b]) => a >= gx[0] && a <= gx[1] && b >= gy[0] && b <= gy[1];
    if (!/^-?\d+,-?\d+(;-?\d+,-?\d+)*$/.test(x.a)) f.push("points to plot are written '3,-2;1,4'");
    else if (!g) f.push('an answer drawn on the grid needs fig: {grid: …}');
    else { const want = pts(x.a); if (!want.every(on)) f.push('a point to plot is off the grid'); if (new Set(want.map(String)).size !== want.length) f.push('the same point twice');
      if ((g.after || []).some(s => !s.p.every(on))) f.push('the shape shown after the answer is off the grid');
      for (const [w, note] of x.pnotes || []) if (pts(w).length !== want.length || pts(w).every(p => want.some(q => String(p) === String(q))) || !String(note).trim()) f.push('pnotes: [wrong points, the mistake], the same number of points and not the answer'); }
    if (!x.aTxt) f.push('aTxt says the answer in words');
    if (!has) f.push('steps missing');
  } else f.push('unknown kind: ' + x.kind);
  if (x.suf || x.pre || x.pick) f.push('no units or pick with this kind of answer');
  return f;
}
/* A rounded answer (calculator questions). Matt, 25 Dec 2026: 1 decimal place at levels 1 to 3, 3 significant figures at levels 4 and 5,
   and the question always says which. dp1 or sf3 carries the unrounded value: W(q, to3sf(v), [...], {sf3: v}). */
function checkRound(e, x) {
  const f = [], one = /1 decimal place/.test(x.q), three = /3 significant figures/.test(x.q);
  if (x.dp1 != null && x.sf3 != null) f.push('dp1 or sf3, not both');
  if (one !== (x.dp1 != null) || three !== (x.sf3 != null)) if (e.calc) f.push('a question that says 1 decimal place carries dp1, and 3 significant figures sf3: the unrounded value');
  if (x.dp1 != null) { if (to1dp(x.dp1) !== x.a) f.push(`${x.dp1} to 1 decimal place is not ${x.a}`); else if (!clear1dp(x.dp1)) f.push(`${x.dp1} is not safe to round to 1 decimal place: use clear1dp()`); if (e.type > 3) f.push('levels 4 and 5 ask for 3 significant figures'); }
  if (x.sf3 != null) { if (to3sf(x.sf3) !== x.a) f.push(`${x.sf3} to 3 significant figures is not ${x.a}`); else if (!clear3sf(x.sf3)) f.push(`${x.sf3} is not safe to round to 3 significant figures: use clear3sf()`); if (e.type < 4) f.push('levels 1 to 3 ask for 1 decimal place'); }
  if ((x.dp1 != null || x.sf3 != null) && !e.calc) f.push('a rounded answer like this needs calc: true');
  return f;
}
/* An algebra answer (ex: true): a string as it is typed ('3x+5', 'x^2', '5(n-2)'), with need: 'collect', 'expand', 'simplify', 'power'
   or 'factor' when the question asks for that form, and alts for other usual forms. The app's own checker must take it. */
const exText = s => String(s).replace(/[_\s]/g, '').replace(/[−–]/g, '-').replace(/²/g, '^2').replace(/³/g, '^3');
function checkEx(x) {
  const f = [];
  if (typeof x.a !== 'string' || !EXPR.exParse(x.a)) return ['an algebra answer (ex: true) must be a string the app can read, like 3x+5'];
  if (x.need && !['collect', 'expand', 'simplify', 'power', 'factor', 'onefrac'].includes(x.need)) f.push('unknown need: ' + x.need);
  for (const a of [x.a, ...(x.alts || [])]) { const r = EXPR.checkExpr(x, a); if (!r.ok || r.style) f.push(`the app's checker does not take ${a} as a fully right answer`); }
  if (!/[a-zA-Z]/.test(x.a)) f.push('an answer with no letters should be a number, not ex: true');
  if (!Array.isArray(x.steps) || !x.steps.length || x.steps.some(s => typeof s !== 'string' || !s.trim())) f.push('steps missing');
  else if (![x.a, ...(x.alts || [])].some(a => exText(x.steps.join(' ')).includes(exText(a)))) f.push('the answer does not appear anywhere in the steps');
  return f;
}
/* A diagram (fig), described here and drawn by the app:
   {fan: [65, 115], labs: ['65°', 'x']}                   angles round a point or along a line, in order; 'R' a square corner, '' no label
   {tri: [50, 60, 70], labs: [at A, at B, at C], out: 'x', iso: true}   A bottom left, B bottom right, C top; out: the outside angle at B
   {quad: [80, 95, 110, 75], labs: [...]}                 {par: 65, labs: {Tur: '65°', Bll: 'x'}}   two parallel lines and one across
   {pats: 'squares', ns: [1, 2, 3]}                       a pattern family from the app (SQ_FAM), and which patterns to show
   {graph: {x: [0, 10], y: [0, 40], sx, sy, xl, yl, lines: [{pts: [[0, 5], [10, 35]], lab: 'A'}]}}
   {shape: {...}}, {solid: {...}}, {venn: {...}}, {chart: {...}}, {tree: {...}}, {grid: {...}}   what the app's levels give the same drawings:
      the kinds are listed above shDraw, pmDraw, soDraw, vnDraw, chDraw, pbTreeSVG and grDraw in practice/index.html. checkShape and the
      functions after it check every label against the sizes. In a 'pm' figure a text with a number needs of: [point, point] or of: number,
      saying what it measures. A shape labelled in two units needs u, the unit its sizes are in. grid is -5 to 5 unless x and y say otherwise.
   The same descriptions work in sol: a diagram shown with the worked solution, for a question in words that students sketch themselves.
   Matt, 25 Dec 2026: geometry at levels 1 to 3 is drawn; at 4 and 5 a simple shape is words only, with sol, and a complicated one is drawn.
   A label can be algebra ('2x°', 'x + 20°'): then fig.x gives the value of x, and the label is checked against the angle. */
function checkFig(g) {
  const bad = m => ['diagram: ' + m];
  if (!g || typeof g !== 'object') return bad('not an object');
  const lab = (l, v) => {
    if (l === '') return [];
    if (l === 'R') return v === 90 ? [] : bad(`a square corner on a ${v}° angle`);
    if (/^\d+°$/.test(l)) return +l.slice(0, -1) === v ? [] : bad(`the label ${l} is on a ${v}° angle`);
    if (/^[a-z]$/.test(l)) return [];
    const m = /^\(?([^()°]+)\)?°$/.exec(l), P = m && EXPR.exParse(m[1]);
    if (!P || typeof g.x !== 'number') return bad(`cannot read the label ${l} (algebra labels look like 2x° or (x + 20)°, with x: in fig)`);
    return Math.abs(EXPR.exEvS(P.sum, {x: g.x}) - v) < 1e-9 ? [] : bad(`the label ${l} with x = ${g.x} is not ${v}°`);
  };
  const angles = (A, L, total) => !Array.isArray(A) || !A.every(v => Number.isFinite(v) && v > 0) || !Array.isArray(L) || L.length !== A.length ? bad('angles and labs must be two lists of the same length')
    : (total ? A.reduce((s, v) => s + v, 0) !== total : A.reduce((s, v) => s + v, 0) > 360) ? bad(`the angles ${A.join(', ')} have the wrong total`) : A.flatMap((v, i) => lab(L[i], v));
  if (g.fan) return angles(g.fan, g.labs, 0);
  if (g.tri) return [...angles(g.tri, g.labs, 180), ...(g.out ? lab(g.out, 180 - g.tri[1]) : []), ...(g.iso && g.tri[0] !== g.tri[1] ? bad('iso: the two bottom angles must be equal') : [])];
  if (g.quad) return angles(g.quad, g.labs, 360);
  if (g.par !== undefined) {
    if (!(g.par > 20 && g.par < 160) || !g.labs) return bad('par needs the crossing angle and labs');
    return Object.entries(g.labs).flatMap(([k, l]) => /^[TB](ur|ul|ll|lr)$/.test(k) ? lab(l, /ur|ll/.test(k) ? g.par : 180 - g.par) : bad('unknown position ' + k));
  }
  if (g.pats !== undefined) {
    const F = PATS.find(p => p.id === g.pats);
    if (!F) return bad('no pattern family ' + g.pats);
    return Array.isArray(g.ns) && g.ns.length >= 1 && g.ns.length <= 4 && g.ns.every(n => Number.isInteger(n) && n >= 1 && F.a * n + F.b <= 30) ? [] : bad('ns lists 1 to 4 pattern numbers, none with more than 30 pieces');
  }
  if (g.graph) {
    const G = g.graph, n = i => (G['xy'[i]][1] - G['xy'[i]][0]) / G[['sx', 'sy'][i]];
    if (![G.x, G.y].every(r => Array.isArray(r) && r[0] === 0 && r[1] > 0) || ![n(0), n(1)].every(k => Number.isInteger(k) && k >= 4 && k <= 12)) return bad('a graph needs x and y from 0, in 4 to 12 squares of sx and sy');
    if (!G.xl || !G.yl || !Array.isArray(G.lines) || !G.lines.length) return bad('a graph needs axis names xl and yl, and lines');
    return G.lines.every(l => l.pts.length >= 2 && l.pts.every(([x, y]) => x >= 0 && x <= G.x[1] && y >= 0 && y <= G.y[1])) ? [] : bad('a point is off the grid');
  }
  if (g.shape) return checkShape(g.shape, bad);
  if (g.solid) return checkSolid(g.solid, bad);
  if (g.venn) return checkVenn(g.venn, bad);
  if (g.chart) return checkChart(g.chart, bad);
  if (g.tree) return checkTree(g.tree, bad);
  if (g.grid) return checkGrid(g.grid, bad);
  return bad('unknown kind');
}
const LEN = {mm: 1, cm: 10, m: 1000, km: 1e6};
// Length labels against true sizes: [[label, size]]. A label is a number with a unit ('8 cm'), a letter, '?', or algebra ('x + 3', '2x cm') with x: in the figure.
function checkLens(f, L, bad) {
  const out = [], units = new Set();
  const rd = L.map(([l, v]) => { l = String(l); if (/^[a-z?]$/.test(l)) return null; const m = /^\(?([^()]+?)\)?\s*(mm|cm|km|m)?$/.exec(l); if (!m) { out.push(...bad('cannot read the label ' + l)); return null; }
    let n = /^\d+(\.\d+)?$/.test(m[1]) ? +m[1] : null; if (n === null) { const P = EXPR.exParse(m[1]); if (!P || typeof f.x !== 'number') { out.push(...bad(`cannot read the label ${l} (algebra labels need x: in the figure)`)); return null; } n = EXPR.exEvS(P.sum, {x: f.x}); }
    units.add(m[2] || ''); return [l, n, m[2] || '', v]; }).filter(Boolean);
  if (units.size > 1 && (!f.u || units.has(''))) return bad(`labels in different units (${[...units].join(', ')}) need u: the unit the sizes are in, and a unit on every label`);
  for (const [l, n, u, v] of rd) { const k = f.u && u ? LEN[u] / LEN[f.u] : 1, slack = Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6 ? 1e-9 : .0501 * k; if (!(Math.abs(n * k - v) <= slack)) out.push(...bad(`the label ${l} is on a length of ${nstr(v)}${f.u ? ' ' + f.u : ''}`)); }
  return out;
}
const hyp = Math.hypot, pos_ = (...a) => a.every(v => Number.isFinite(v) && v > 0);
function checkShape(f, bad) {
  const L = f.lab || {};
  if (f.k === 'pm') {
    if (!Array.isArray(f.it) || !f.it.length) return bad('pm needs its items');
    const l = [], out = [], num = s => /\d/.test(s);
    for (const o of f.it) {
      if (o.t === 'poly' && o.lab) { if (o.lab.length !== o.p.length) return bad('a polygon needs a label or null for each side'); o.lab.forEach((s, i) => { if (s != null) { const q = o.p[(i + 1) % o.p.length]; l.push([s, hyp(q[0] - o.p[i][0], q[1] - o.p[i][1])]); } }); }
      if (o.t === 'text') { if (o.of == null) { if (num(o.s)) out.push(...bad(`the label ${o.s} needs of: what it measures`)); } else l.push([o.s, typeof o.of === 'number' ? o.of : hyp(o.of[1][0] - o.of[0][0], o.of[1][1] - o.of[0][1])]); }
    }
    return [...out, ...checkLens(f, l, bad)];
  }
  const S = f.k === 'rect' ? pos_(f.w, f.h) && {s0: f.w, s1: f.h, s2: f.w, s3: f.h}
    : f.k === 'L' ? pos_(f.W, f.H, f.a, f.b, f.W - f.a, f.H - f.b) && {s0: f.W, s1: f.b, s2: f.W - f.a, s3: f.H - f.b, s4: f.a, s5: f.H}
    : f.k === 'tri' ? pos_(f.b, f.h) && Number.isFinite(f.o) && {s0: f.b, h: f.h, s1: hyp(f.b - f.o, f.h), s2: hyp(f.o, f.h)}
    : f.k === 'para' ? pos_(f.b, f.h) && Number.isFinite(f.s) && {s0: f.b, s2: f.b, h: f.h, s1: hyp(f.s, f.h), s3: hyp(f.s, f.h)}
    : f.k === 'trap' ? pos_(f.a, f.b, f.h) && Number.isFinite(f.s) && {s0: f.b, s2: f.a, h: f.h, s1: hyp(f.b - f.s - f.a, f.h), s3: hyp(f.s, f.h)}
    : f.k === 'circle' ? pos_(f.r) && {[f.show === 'd' ? 'd' : 'r']: f.show === 'd' ? 2 * f.r : f.r}
    : f.k === 'rt' ? pos_(f.a, f.b) && {s0: f.a, s2: f.b, s1: hyp(f.a, f.b)}
    : f.k === 'iso' ? pos_(f.b, f.h) && {s0: f.b, s1: hyp(f.b / 2, f.h), s2: hyp(f.b / 2, f.h), ...(f.noh ? {} : {h: f.h})} : null;
  if (S === null) return bad('no shape called ' + f.k); if (!S) return bad(`a ${f.k} has a size missing or not above 0`);
  const odd = Object.keys(L).filter(k => S[k] === undefined); if (odd.length) return bad(`a ${f.k} has no side ${odd.join(', ')}, or it isn't drawn`);
  return checkLens(f, Object.entries(L).map(([k, l]) => [l, S[k]]), bad);
}
function checkSolid(f, bad) {
  if (f.k === 'net') return Array.isArray(f.cells) && f.cells.length > 1 ? [] : bad('a net needs its cells');
  const S = f.k === 'cuboid' || f.k === 'cubes' ? {w: f.w, h: f.h, d: f.d} : f.k === 'tri' ? {b: f.b, h: f.h, l: f.l} : f.k === 'trap' ? {a: f.a, b: f.b, h: f.h, l: f.l} : f.k === 'cyl' ? {[f.show === 'd' ? 'd' : 'r']: f.show === 'd' ? 2 * f.r : f.r, h: f.h} : null;
  if (!S) return bad('no solid called ' + f.k); if (!pos_(...Object.values(S))) return bad(`a ${f.k} has a size missing or not above 0`);
  const L = f.lab || {}, odd = Object.keys(L).filter(k => S[k] === undefined); if (odd.length) return bad(`a ${f.k} has no ${odd.join(', ')} to label`);
  return checkLens(f, Object.entries(L).map(([k, l]) => [l, S[k]]), bad);
}
function checkVenn(f, bad) {
  const R = f.n === 2 ? ['a', 'b', 'ab', 'o'] : f.n === 3 ? ['a', 'b', 'c', 'ab', 'ac', 'bc', 'abc', 'o'] : null; if (!R) return bad('a Venn diagram has n: 2 or 3 sets');
  if (!Array.isArray(f.names) || f.names.length !== f.n) return bad('a Venn diagram names each set');
  if ([...Object.keys(f.reg || {}), ...(f.shade || [])].some(k => !R.includes(k))) return bad('a Venn region is one of ' + R.join(', '));
  if (f.total != null) { const v = R.map(k => f.reg?.[k]); if (v.every(n => typeof n === 'number') && v.reduce((a, b) => a + b, 0) !== f.total) return bad(`the regions do not add up to ${f.total}`); }      // total: how many there are altogether
  return [];
}
function checkChart(f, bad) {
  const onGrid = (v, step) => Math.abs(v / (step / 2) - Math.round(v / (step / 2))) < 1e-9;
  if (['bar', 'stick', 'line'].includes(f.type)) {
    const S = f.series || [{vals: f.vals}], lo = f.ymin || 0, n = (f.ymax - lo) / f.step;
    if (!Array.isArray(f.cats) || S.some(s => !Array.isArray(s.vals) || s.vals.length !== f.cats.length || (S.length > 1 && !s.name))) return bad('every set of values needs one value for each name along the bottom, and its own name if there are two or more');
    if (!Number.isInteger(n) || n < 3 || n > 12) return bad('ymax must be 3 to 12 steps up');
    if (S.some(s => s.vals.some(v => v < lo || !onGrid(v, f.step))) || Math.max(...(f.stack ? f.cats.map((_, i) => S.reduce((a, s) => a + s.vals[i], 0)) : S.flatMap(s => s.vals))) > f.ymax) return bad('every value must be on the chart, on a line or half-way between two');
    return f.yl ? [] : bad('the chart needs yl, the name up the side');
  }
  if (f.type === 'pie') { const t = f.sectors.reduce((a, s) => a + s[1], 0); if (Math.abs(t - 360) > 1e-9) return bad(`the angles add up to ${t}°, not 360°`); return f.sectors.flatMap(([n, a, l]) => l != null && /^[\d.]+°$/.test(l) && parseFloat(l) !== a ? bad(`the label ${l} is on ${a}°`) : []); }
  if (f.type === 'pict') return f.rows.every(([, v]) => Number.isInteger(v / f.key * 4)) && f.unit ? [] : bad('each row must be whole, half or quarter pictures, with unit for the key');
  if (f.type === 'tally') return f.head && f.rows.every(r => Number.isInteger(r[1])) ? [] : bad('a tally chart needs head and whole numbers');
  if (f.type === 'dot') return f.cats.length === f.vals.length ? [] : bad('one value for each name');
  if (f.type === 'stem') return f.unit && f.right.length > 4 && [...f.right, ...(f.left || [])].every(v => Number.isInteger(v) && v >= 0 && v < 100) ? [] : bad('a stem-and-leaf diagram needs whole numbers under 100 and unit');
  if (f.type === 'poly') return f.edges.length === f.vals.length + 1 && Math.max(...f.vals) <= f.ymax ? [] : bad('a frequency polygon needs one more edge than values, all under ymax');
  if (f.type === 'hist') return f.bars.every(([a, b, h]) => a < b && h <= f.ymax && a >= f.x[0] && b <= f.x[1]) ? [] : bad('a bar is off the histogram');
  if (f.type === 'cf') return f.pts.every(([x, y], i) => x >= f.x[0] && x <= f.x[1] && y <= f.ymax && (!i || (x > f.pts[i - 1][0] && y >= f.pts[i - 1][1]))) ? [] : bad('cumulative frequency goes up from left to right, on the grid');
  return bad('no chart called ' + f.type);
}
function checkTree(t, bad) {
  if (!Array.isArray(t.a) || t.a.length !== 2 || (t.b && (t.b.length !== 2 || t.b.some(p => p.length !== 2)))) return bad('a tree has two branches from each point');
  const val = p => { const m = /^(\d+)\/(\d+)$/.exec(p); return m ? m[1] / m[2] : /^(0?\.\d+|[01])$/.test(p) ? +p : null; }, cnt = s => { const m = /(\d+)$/.exec(s); return m ? +m[1] : null; }, out = [];
  for (const p of [t.a, ...(t.b || [])]) { const v = p.map(n => val(n.p)); if (p.some((n, i) => n.p && v[i] === null && !/^[a-z?]$/.test(n.p))) out.push(...bad(`cannot read a probability: ${p.map(n => n.p).join(', ')}`)); if (v.every(n => n !== null) && Math.abs(v[0] + v[1] - 1) > 1e-9) out.push(...bad(`the branches ${p.map(n => n.p).join(' and ')} do not add up to 1`)); }
  if (t.root) { const sums = [[t.root, t.a], ...(t.b || []).map((p, i) => [cnt(t.a[i].lab), p])]; for (const [n, p] of sums) { const v = p.map(x => cnt(x.lab)); if (n != null && v.every(x => x != null) && v[0] + v[1] !== +n) out.push(...bad(`${v.join(' and ')} do not add up to ${n}`)); } }
  return out;
}
function checkGrid(g, bad) {
  const x = g.x || [-5, 5], y = g.y || [-5, 5], on = ([a, b]) => Number.isInteger(a) && Number.isInteger(b) && a >= x[0] && a <= x[1] && b >= y[0] && b <= y[1];
  if (x[1] - x[0] > 14 || y[1] - y[0] > 14) return bad('a grid is at most 14 squares each way');
  for (const s of g.shapes || []) { if (s.p.length < 3 || !s.p.every(on)) return bad(`a corner is off the grid or not on a crossing: ${JSON.stringify(s.p)}`); if (s.lab && s.lab.length !== s.p.length) return bad('a shape needs a letter for each corner'); }
  for (const p of g.pts || []) if (!on(p.p)) return bad(`a point is off the grid: ${p.p}`);
  return [];
}
function checkTable(t) {
  if (!Array.isArray(t) || t.length < 2 || t.length > 9 || !t.every(r => Array.isArray(r) && r.length === t[0].length && r.length >= 2 && r.length <= 6)) return ['table must be 2 to 9 rows of 2 to 6 cells, every row the same length, the first row the headings'];
  if (t.flat().some(c => typeof c !== 'string' && typeof c !== 'number')) return ['table cells must be text or numbers'];
  return [];
}
/* Non-calculator bounds (Matt, 17 Nov 2026): every word problem must be doable without a calculator, however hard it is.
   The script reads every "a × b" and "a ÷ b" in the steps and checks it against what the app's levels teach.
   Times/divide by a power of 10 or equivalent is fine (Matt, 30 Dec 2026): × or ÷ 10, 100, 1000, 0.1, 0.01 never needs written working.
   Zeros at the end don't count: ×: counted by significant figures (trailing zeros and the decimal point ignored, so 300 × 0.4 is 1 by 1, 4000 × 250 is 1 by 2).
   The upper end (ladder levels 4 and 5, the hub's Extended tier) may go a step further (Matt, 17 Nov 2026): 4 figures × 2 figures and
   3 × 3 figures with WM4; a 5-figure number × 1 digit with WM2; long division by a 2-digit number with an answer under 1000 (WM4 stands in).
   Templates with calc: true are calculator problems and skip this check. The app never mixes them with the others in one round (Matt, 26 Dec 2026).
      Fine: one figure (or 11, 12) by 2 figures; by 3 or 4 figures needs WM2 (or F16 for money: 2 × £12.45); × 2.5, 25, 1.5 and similar (halving and scaling).
      Squares to 15 × 15 need N18. Other 2 by 2 needs WM3 (or WM4); 3 by 2 needs WM4. Anything bigger is out of bounds.
   ÷: by 1 to 12, by 10, 100, 1000, or by any one-figure number (20, 300, 0.4) is fine, and so is a smaller number over a bigger one
      (36 ÷ 120: a fraction to simplify). By a bigger number only when the answer is 12 or less and the divisor is 100 or less
      (82 ÷ 45, 100 ÷ 25: done by counting up in multiples). Otherwise it is long division, which the app doesn't teach: out of bounds. */
const sigs = s => { s = String(s).replace(/[,\s]/g, '').replace(/^0*\.?0*/, '').replace('.', '').replace(/0+$/, ''); return Math.max(1, s.length); };
const NUMRE = /(\d[\d,]*(?:\.\d+)?|\.\d+)/;
const OPRE = new RegExp(NUMRE.source + String.raw`\s*(p|cm|m|g|kg|ml|seconds|minutes)?\s*([×÷])\s*[£$]?` + NUMRE.source, 'g');
function calcLoad(steps, upper) {      // upper: ladder level 4 or 5, or the hub's Extended tier
  const out = [], txt = steps.join(' | ').replace(/[£$]/g, '').replace(/−/g, '-');
  let m; OPRE.lastIndex = 0;
  while ((m = OPRE.exec(txt))) {
    const a = +m[1].replace(/,/g, ''), op = m[3], b = +m[4].replace(/,/g, '');
    OPRE.lastIndex = m.index + m[0].length - m[4].length;      // overlapping: 5 × 5 × 5 reads both
    if (op === '×') {
      if (a === 1 || b === 1 || FRIENDLY.includes(a) || FRIENDLY.includes(b)) continue;      // × 2.5, × 25, × 12.5 ...: halving and scaling, not long multiplication
      if (POW10(a) || POW10(b)) continue;      // Matt, 30 Dec 2026: "Times/divide by a power of 10 or equivalent is fine" (× 10, 100, 1000, 0.1, 0.01 ... moves the digits)
      if ((Number.isInteger(a) && a <= 12) || (Number.isInteger(b) && b <= 12)) { const h = Math.max(sigs(m[1]), sigs(m[4])); if (h <= 2) continue; if (h <= 4) { out.push(['WM2', `${m[1]} × ${m[4]}`]); continue; } }      // tables, and × 11 or 12 by splitting
      if (a === b && a <= 15 && Number.isInteger(a)) { out.push(['N18', `${m[1]} × ${m[4]}`]); continue; }      // squares to 15 × 15 are known facts once N18 is done
      const [hi, lo] = [sigs(m[1]), sigs(m[4])].sort((x, y) => y - x);
      if (lo === 1 && hi <= 2) continue;
      if (lo === 1 && (hi <= 4 || (upper && hi <= 5))) { out.push(['WM2', `${m[1]} × ${m[4]}`]); continue; }
      if (lo === 2 && hi === 2) out.push(['WM3', `${m[1]} × ${m[4]}`]);
      else if (lo === 2 && hi === 3) out.push(['WM4', `${m[1]} × ${m[4]}`]);
      else if (upper && ((lo === 2 && hi === 4) || (lo === 3 && hi === 3))) out.push(['WM4', `${m[1]} × ${m[4]}`]);      // the upper end: 1245 × 23, 312 × 245
      else if (lo === 1) out.push(['out', `${m[1]} × ${m[4]} (a number with ${hi} figures)`]);
      else out.push(['out', `${m[1]} × ${m[4]}`]);
    } else {
      if (!b) continue;
      if ((Number.isInteger(b) && b <= 12) || sigs(m[4]) === 1 || a < b) continue;      // a < b is a fraction to simplify (36 ÷ 120 = 3/10)
      if (Math.floor(a / b) <= 12 && b <= 100) continue;
      if (upper && Number.isInteger(a) && Number.isInteger(b) && b <= 99 && a / b < 1000) { out.push(['LD', `${m[1]} ÷ ${m[4]}`]); continue; }      // the upper end: long division by a 2-digit number (864 ÷ 24)
      out.push(['out', `${m[1]} ÷ ${m[4]} (long division${upper ? ' by more than a 2-digit number' : ', only at levels 4 and 5 and the Extended tier'})`]);
    }
  }
  return out;
}
const WRITTEN_X = {LD: ['WM4'], WM2: ['WM2', 'WM3', 'WM4', 'F16', 'WD3'], WM3: ['WM3', 'WM4'], WM4: ['WM4'], N18: ['N18', 'WM3', 'WM4']};
const POW10 = x => x > 0 && Math.abs(Math.log10(x) - Math.round(Math.log10(x))) < 1e-9;      // 10, 100, 1000 ... and 0.1, 0.01, 0.001 ...
const FRIENDLY = [0.25, 0.5, 1.5, 2.5, 25, 250, 15, 1.25, 12.5, 125];
const allText = x => x.parts ? [x.stem, ...x.parts.map(p => p.q)].join(' ') : x.q;
const seen = new Set();
for (const e of BANK) {
  if (!e.id || seen.has(e.id)) err(e, 'id missing or used twice'); seen.add(e.id);
  if (![1, 2, 3, 4, 5].includes(e.type)) err(e, 'type must be 1 to 5');
  if (!Array.isArray(e.needs) || !e.needs.length || e.needs.some(n => !LEVEL[n])) err(e, 'needs must list real level ids: ' + JSON.stringify(e.needs));
  if (!Array.isArray(e.areas) || !e.areas.length || e.areas.some(a => !TRACKS[a])) err(e, 'areas must list real area ids: ' + JSON.stringify(e.areas));
  else if (!e.ref && Array.isArray(e.needs) && e.areas.some(a => !FACTS.includes(a) && !e.needs.some(n => LEVEL[n] === a))) err(e, 'an area is listed that none of the needed levels belongs to');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.skel || '')) err(e, 'skel must be lower-case words joined by hyphens');
  if (!CTX.includes(e.ctx)) err(e, 'ctx must be one of: ' + CTX.join(', '));
  if (!STYLE[e.style]) err(e, 'style must be one of: ' + Object.keys(STYLE).join(', '));
  if (!['', '£', '$', 'both'].includes(e.cur)) err(e, "cur must be '', '£', '$' or 'both'");
  if (UKB.includes(e.style) && !['', '£'].includes(e.cur)) err(e, 'AQA, Edexcel and OCR style problems use £ (or no money)');
  if (['cam', 'intl'].includes(e.style) && !['', '$'].includes(e.cur)) err(e, 'Cambridge and overseas style problems use $ (or no money)');
  if (e.tw && (!Array.isArray(e.tw) || e.tw.some(t => !TW[t] || AUTO.includes(t)))) err(e, `tw lists twists from: ${Object.keys(TW).filter(t => !AUTO.includes(t)).join(', ')} (the others are found by the script)`);
  if (e.hub && !['core', 'ext'].includes(e.hub)) err(e, "hub must be 'core' or 'ext'");
  if (e.calc !== undefined && e.calc !== true) err(e, 'calc is either true (a calculator problem) or left out');
  if (Array.isArray(e.needs)) { const h = e.needs.filter(n => HIDDEN.includes(n)); if (h.length) warn(e, `needs ${h.join(', ')}, not live yet: students won't see this question until it is`); }
  if (st(e) === 'todo' && !e.spec) err(e, 'a todo slot needs a spec');
  if (e.base) { const b = BANK.find(x => x.id === e.base); if (!b) { if (!args.length) err(e, `base ${e.base} is not in the bank`); } else if (b.skel !== e.skel) err(e, `an upgrade keeps its base's skeleton (${b.skel})`); }
  // twists found from the labels alone
  e.twists = new Set(e.tw || []);
  if (Array.isArray(e.needs) && new Set(e.needs.map(n => LEVEL[n]).filter(a => a && !FACTS.includes(a))).size >= 2) e.twists.add('mix');
  if (e.parts) e.twists.add('parts');
  if (typeof e.gen === 'function') {
    if (e.status === 'todo' || e.spec) warn(e, 'has a gen but still carries status/spec: delete those two fields and add desc');
    if (!e.desc) err(e, 'a written slot needs a one-line desc');
    if (!e.marks) err(e, 'a written slot needs marks');
    const qs = new Set(), curs = new Set(); let bad = 0, maxW = 0; samples[e.id] = [];
    for (let i = 0; i < RUNS && bad < 3; i++) {
      let x; try { x = e.gen(); } catch (ex) { err(e, 'gen threw: ' + ex.message); bad++; continue; }
      const fail = m => { err(e, `${m}  ←  ${JSON.stringify(x).slice(0, 240)}`); bad++; };
      let found = [];
      if (x && x.parts) {
        e.twists.add('parts');
        if (typeof x.stem !== 'string' || !x.stem.trim()) found.push('a multi-part question needs a stem');
        if (!Array.isArray(x.parts) || x.parts.length < 2 || x.parts.length > 4) found.push('a multi-part question has 2 to 4 parts');
        else {
          x.parts.forEach((p, j) => { found.push(...checkAnswer(e, p, ` (part ${'abcd'[j]})`)); if (!Number.isInteger(p.marks) || p.marks < 1 || p.marks > 5) found.push(`part ${'abcd'[j]} needs marks: 1 to 5 in its options`); if (words(p.q) > WORDS_PART) found.push(`part ${'abcd'[j]} is over ${WORDS_PART} words`); });
          const sum = x.parts.reduce((s, p) => s + (p.marks || 0), 0); if (sum !== e.marks) found.push(`the parts' marks add to ${sum} but the entry says marks: ${e.marks}`);
        }
        if (x.table) found.push(...checkTable(x.table));
        if (x.fig !== undefined) found.push(...checkFig(x.fig));
        if (words(allText(x)) > WORDS_PARTS) found.push(`over ${WORDS_PARTS} words in all`);
        if (/\[\d\]|\(\d marks?\)/.test(x.stem || '')) found.push('marks typed into the stem');
        if (/undefined|NaN|null|\[object/.test(x.stem || '')) found.push('undefined/NaN in the stem');
        (x.parts || []).forEach(p => { if (p.pick) e.twists.add('decide'); if (isTime(((p.pre || '') + (p.suf || '')).trim(), p.q)) e.twists.add('time'); });
      } else {
        found = checkAnswer(e, x, '');
        if (x && x.q && words(x.q) > (WORDS[e.type] || 75)) found.push(`question is over ${WORDS[e.type]} words for level ${e.type} (use parts for a longer question)`);
        if (x && x.pick) e.twists.add('decide');
        if (x && x.q && isTime(((x.pre || '') + (x.suf || '')).trim(), x.q)) e.twists.add('time');
      }
      for (const p of (x && x.parts) || [x]) for (const [lvl, op] of (e.calc ? [] : calcLoad((p && p.steps) || [], e.type >= 4 || e.hub === 'ext'))) {
        if (lvl === 'out') found.push(`not a non-calculator calculation: ${op}. Choose friendlier numbers`);
        else if (!e.needs.some(n => WRITTEN_X[lvl].includes(n))) (e.calcWarn = e.calcWarn || new Set()).add(`${op} needs ${{LD: 'long division by a 2-digit number (WM4 stands in until the app has a long division level)', WM2: 'a 3- or 4-figure number × 1 digit (WM2, or F16 for money)', WM3: '2-digit × 2-digit (WM3)', WM4: '3-digit × 2-digit (WM4)', N18: 'squares to 15 × 15 (N18)'}[lvl]}: add ${lvl} to needs, or choose numbers that avoid it`);
      }
      if (found.length) { found.slice(0, 2).forEach(fail); continue; }
      if (x.table) e.twists.add('table');
      const txt = allText(x) + (x.table ? ' ' + x.table.flat().join(' ') : '');
      ['£', '$'].forEach(c => { if (txt.includes(c)) curs.add(c); });
      for (const p of x.parts || [x]) if ((p.pre === '£' || p.pre === '$') && !txt.includes(p.pre)) fail('the answer currency does not appear in the question');
      maxW = Math.max(maxW, words(allText(x)));
      qs.add(txt + JSON.stringify([x.fig, (x.parts || []).map(p => p.fig)])); if (samples[e.id].length < 3 && !samples[e.id].some(s => allText(s) === allText(x))) samples[e.id].push(x);
    }
    e.maxWords = maxW;
    if (!bad && Array.isArray(e.needs)) { const s = samples[e.id] || [];
      if (!e.nofig && ['GP', 'GC', 'GY', 'GV'].includes(e.areas[0])) { if (e.type <= 3 && s.some(x => !x.parts && !x.fig)) warn(e, 'geometry at levels 1 to 3 is drawn: add fig (or nofig: why not)'); if (e.type >= 4 && s.some(x => !x.parts && !x.fig && !x.sol)) warn(e, 'geometry in words only at levels 4 and 5 shows its diagram in the solution: add sol (or nofig: why not)'); }
      if (!(e.tw || []).some(t => ['extra', 'shared'].includes(t))) for (const x of s) { const g = x.fig && (x.fig.shape || x.fig.solid), work = (x.parts ? x.parts : [x]).flatMap(p => p.steps || []).join(' '), idle = g ? (g.k === 'pm' ? g.it.flatMap(o => o.t === 'text' ? [o.s] : o.lab || []) : Object.values(g.lab || {})).filter(l => l && /\d/.test(l) && !work.includes(/[\d.]+/.exec(l)[0])) : []; if (idle.length) { warn(e, `the working never uses the label ${idle[0]} (tw: ['extra'] if that is the point)`); break; } } }
    if (e.calcWarn) warn(e, [...e.calcWarn].slice(0, 2).join('; '));
    if (!bad) {
      if (qs.size < 15) err(e, `only ${qs.size} different questions in ${RUNS} runs: widen the numbers`);
      const want = e.cur === 'both' ? '$£' : e.cur, got = [...curs].sort().join('');
      if (want !== got) err(e, `cur is '${e.cur}' but the questions use '${got || 'no currency'}'`);
      const s0 = samples[e.id][0];
      if (e.type === 5 && !s0.parts && !s0.pick && !s0.kind && /\b(Does|Is|Which|Who)\b.*\?/.test(s0.q)) warn(e, 'asks a which/does/is question but has no pick field');
      if (e.type <= 2 && !s0.parts && samples[e.id].some(x => x.q.split(/[.?]/).some(s => words(s) > 22))) warn(e, 'a sentence over 22 words at level 1-2');
      if (e.hub && !s0.parts && !UK.includes(e.style)) warn(e, 'a hub question that is neither multi-part nor in a board style');
    }
  }
}
// ---- samples and summary ----
const tableTxt = t => '\n\n  | ' + t[0].join(' | ') + ' |\n  |' + t[0].map(() => '---').join('|') + '|\n' + t.slice(1).map(r => '  | ' + r.join(' | ') + ' |').join('\n') + '\n';
const figTxt = (g, w = 'diagram') => !g ? '' : ` [${w}: ` + (['shape', 'solid', 'venn', 'chart', 'tree', 'grid'].some(k => g[k]) ? wpWords(g).replace(/\.$/, '') : g.graph ? `graph of ${g.graph.yl} against ${g.graph.xl}, ${g.graph.lines.map(l => (l.lab ? l.lab + ' ' : '') + l.pts.map(p => `(${p.join(', ')})`).join(' to ')).join('; ')}`
  : g.pats ? `${g.pats} patterns ${g.ns.join(', ')}` : g.fan ? 'angles ' + g.labs.filter(Boolean).join(', ') + ' along a line or round a point' : g.tri ? 'triangle ' + [...g.labs, g.out].filter(Boolean).join(', ') : g.quad ? 'quadrilateral ' + g.labs.filter(Boolean).join(', ') : 'parallel lines ' + Object.values(g.labs).join(', ')) + ']';
const optTxt = x => x.opts ? ` (${x.opts.join(' / ')})` : '', stepTxt = x => x.kind === 'self' ? 'Marks: ' + x.ticks.join(' · ') : x.steps.join(' → ');
const sampleTxt = x => x.parts ? `- ${x.stem}${figTxt(x.fig)}${x.table ? tableTxt(x.table) : ''}\n` + x.parts.map((p, j) => `  - (${'abcd'[j]}) ${p.q}${optTxt(p)}${figTxt(p.fig)} [${p.marks}]  \n    *${stepTxt(p)}*${figTxt(p.sol, 'diagram in the solution')} · **${ansTxt(p)}**`).join('\n')
  : `- ${x.q}${optTxt(x)}${figTxt(x.fig)}${x.table ? tableTxt(x.table) : ''}  \n  *${stepTxt(x)}*${figTxt(x.sol, 'diagram in the solution')} · **Answer: ${ansTxt(x)}**`;
const ansTxt = x => x.kind === 'plot' ? 'draws ' + x.aTxt : (x.pick ? x.pick.a + ', ' : '') + (x.pre || '') + (typeof x.a === 'string' ? (x.kind === 'pair' ? x.a.replace(',', ', ').replace(/-/g, '−') : x.a) : (x.pre === '£' || x.pre === '$') && !Number.isInteger(x.a) ? x.a.toFixed(2) : nstr(x.a)) + (x.suf || '');
if (require.main === module) {
  const todo = BANK.filter(e => st(e) === 'todo'), written = BANK.filter(e => typeof e.gen === 'function');
  if (args.length) {
    const S = [`# Samples: ${files.join(', ')}`, '', `Made by \`word-problems-check.js\` on ${new Date().toISOString().slice(0, 10)}. ${written.length} written, ${todo.length} still to do, ${errs.length} errors, ${warns.length} warnings.`, '',
      'Three runs of each template. The checks cannot tell whether a problem reads well, whether the working is right, or whether it needs a skill the student has not met. Read for those.', ''];
    if (warns.length) { S.push('**Warnings**', ''); warns.forEach(w => S.push('- ' + w)); S.push(''); }
    for (const e of written) { S.push(`**${e.id}** · level ${e.type} · ${e.skel} · needs ${e.needs.join(', ')} · ${STYLE[e.style]} · ${e.marks} mark${e.marks > 1 ? 's' : ''}${e.twists.size ? ' · twists: ' + [...e.twists].join(', ') : ''}${e.hub ? ' · hub ' + e.hub : ''}${e.calc ? ' · **calculator**' : ''}`, ''); (samples[e.id] || []).forEach(x => S.push(sampleTxt(x))); S.push(''); }
    if (todo.length) S.push('**Not written:** ' + todo.map(e => e.id + (e.note ? ` (${e.note})` : '')).join(', '), '');
    const out = files[0].replace(/\.js$/, '') + '-samples.md'; fsx.writeFileSync(out, S.join('\n')); console.log('Samples written to ' + out);
  }
  console.log(`${BANK.length} entries · written ${written.length} · todo ${todo.length}`);
  errs.forEach(x => console.log('ERROR  ' + x)); warns.forEach(x => console.log('warn   ' + x));
  console.log(errs.length ? `${errs.length} error(s). Fix them and run again.` : 'No errors.');
  process.exit(errs.length ? 1 : 0);
}
module.exports = {BANK, cut, HIDDEN, st, TRACKS, TARGET, TYPES, CTX, STYLE, UK, TW, AUTO, LEVEL, FACTS, errs, warns, samples, nstr, ansTxt, sampleTxt};
