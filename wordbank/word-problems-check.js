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
const BANK = [], PATCH = [];
const H = {ri, pick, shuf, gcd, nstr, F, fs, sup, NAMES, nm, two, mon, cur2, W, P};
// Algebra answers and pattern diagrams are checked with the app's own code, read from practice/index.html, so the two can't drift apart.
const APP = fsx.readFileSync(path.join(__dirname, '..', 'practice', 'index.html'), 'utf8');
const cut = (from, to) => { const a = APP.indexOf(from), b = APP.indexOf(to, a); if (a < 0 || b < 0) throw new Error(`practice/index.html has changed: ${from} was not found`); return APP.slice(a, b); };
const EXPR = new Function('gcd', cut('const EXT = s =>', 'const exNoteHTML') + '\nreturn {exParse, checkExpr, exEvS};')(gcd);
const PATS = new Function(cut('const SQ_FAM = [', 'const sqCount') + '\nreturn SQ_FAM;')();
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
const TRACKS = {A: ['Addition facts', 'A1 A2 A3 A4 A5 A6 A7'], S: ['Subtraction facts', 'S1 S2 S3 S4 S5 S6 S7 S8'], X: ['Extending facts', 'X1 X2 X3 X4 N3 X5 N4 X6 N5'],
  M: ['Multiplication facts', 'M2 M10 M5 M01 M4 M3 M11 M9 M6 M8 M7 M12'], D: ['Division facts', 'D2 D10 D5 D01 D4 D3 D11 D9 D6 D8 D7 D12 KX'],
  NM: ['Mental methods', 'N22 N21 N38 N12 N39 N40'], NP: ['Place value, rounding, estimating', 'N33 N34 N11 N16 N17 N35 N41 NE N32'], NW: ['Written methods', 'WA WS WM1 WM2 WD1 WD4 WM3 WM4 WD2 WD3 WD5'],
  NN: ['Negative numbers', 'N28 N36 N13 N37 N14 N29 N30 N31'], NO: ['Order of operations', 'N15'], NX: ['Powers, roots, factors, primes', 'N18 NX6 NX7 N23 N24 N19 NX5 N25 N26 N27 NX1 NX8 NX2 NX3 NX12 NX4 NX9 NX10 NX11'],
  NR: ['Surds', 'SR1 SR2 SR3 SR4 SR5'], NT: ['Time', 'TM1 TM2 TM3 TM4 TM5 TM6'], NC: ['Calculator skills', 'CS1 CS2 CS3 CS4 CS5 CS6 CS7'], FF: ['Fractions', 'F1 F2 F3 F21 F4 F10 F11 F12 F22 F13 F14 F23 F26'],
  FD: ['Decimals', 'F5 F15 F16 F24'], FE: ['Equivalence', 'F6 F28 F9'], FP: ['Percentages', 'F7 F8 F17 F18 F25 F19 F20 F27'], FM: ['Money', 'MO1 MO2 MO3 MO4 MO5 MO6'], RA: ['Ratio', 'R1 R2 R3 R4 R5 R6 R7 R8 R9 R10 R11'],
  RP: ['Proportion', 'P1 P2 P3 P4 P5 P6 P7 P8'], RC: ['Compound measures', 'RC0 RC1 RC2 RC3 RC4 RC5 RC6'],
  GA: ['Angles', 'AN1 AN2 AN3 AN4 AN5 AN6 AN7 AN8 AN9 AN10 AN18 AN11 AN12 AN13 AN14 AN15 AN16 AN17'], LN: ['Algebra basics', 'AL0 AL1 AL2 AL3 AL4 AL5 AL6 AL7 AL8'],
  LB: ['Brackets', 'BR1 BR2 BR3 BR4 BR5 BR6 BR7 BR8'], LE: ['Equations', 'EQ1 EQ2 EQ3 EQ13 EQ4 EQ5 EQ6 EQ11 EQ7 EQ8 EQ9 EQ10 EQ14'], LI: ['Inequalities', 'IQ1 IQ2 IQ3 IQ4 IQ5 IQ6 IQ7'],
  LQ: ['Sequences', 'SQ1 SQ2 SQ3 SQ4 SQ5 SQ6 SQ7 SQ8'], LF: ['Formulae', 'FO0 FO1 FO2 FO3 FO4'], LG: ['Straight-line graphs', 'GR1 GR2 GR11 GR3 GR4 GR5 GR6 GR7 GR8 GR9 GR10'],
  LC: ['Coordinate geometry', 'CG1 CG2 CG3 CG4 CG5'], LR: ['Real-life graphs', 'RG1 RG2 RG3 RG4 RG5 RG6']};
// NO (order of operations) is split from NN for the word problems on 17 Nov 2026, so the topics stay clear. The app still has N15 inside NN until the Maths Practice chat splits it; the build maps NO back to NN until then.
// From NM to RC the levels are taken from GROUPS in practice/index.html (Claude Duet, job D8, 23 Dec 2026): the newer Number, FDP and Ratio levels, and the areas Surds (NR), Time (NT), Calculator skills (NC), Money (FM) and Compound measures (RC). Angles, Algebra, Sequences and Graphs were added for WP-23 (24 Dec 2026).
// RA: R1-R11, in the app since 17 Nov 2026. RP: P1-P4 from claude/section-proportion-outline.md; templates that need them stay hidden until Proportion ships.
const LEVEL = {}; for (const t in TRACKS) TRACKS[t][1].split(' ').forEach(id => { LEVEL[id] = t; });
const FACTS = ['A', 'S', 'X', 'M', 'D'];
// have/target per area for ladder levels 1-5 (null = the cell doesn't make sense on its own)
const TARGET = {A: [3, 3, 3, 2, null], S: [3, 3, 3, 2, null], X: [3, 3, 3, null, null], M: [3, 3, 3, 2, 2], D: [3, 3, 3, 2, 2], NM: [3, 2, 3, null, null], NP: [3, 2, 3, 2, 2],
  NW: [3, 3, 3, 2, null], NN: [3, 3, 3, 2, 2], NO: [2, 2, 2, 2, 2], NX: [3, 3, 3, 2, 2], FF: [3, 3, 3, 2, 2], FD: [3, 3, 3, 2, 2], FE: [3, null, 2, null, 3], FP: [3, 3, 3, 2, 3], RA: [3, 3, 3, 2, 2], RP: [3, 3, 3, 2, 2],
  NR: [2, 2, 2, 2, 2], NT: [2, 2, 2, 2, 2], NC: [2, 2, 2, 2, 2], FM: [2, 2, 2, 2, 2], RC: [2, 2, 2, 2, 2],
  GA: [2, 2, 2, 2, 2], LN: [2, 2, 2, 2, 2], LB: [2, 2, 2, 2, 2], LE: [2, 2, 2, 2, 2], LI: [2, 2, 2, 2, 2], LQ: [2, 2, 2, 2, 2], LF: [2, 2, 2, 2, 2], LG: [2, 2, 2, 2, 2], LC: [2, 2, 2, 2, 2], LR: [2, 2, 2, 2, 2]};      // D8: first targets for the new areas
const TYPES = ['', 'One step, told what to do', 'One step, choose the operation', 'Two steps', 'Several steps or a hidden step', 'Reasoning, working backwards'];
const CTX = ['shopping', 'money', 'work', 'food', 'travel', 'sport', 'leisure', 'school', 'people', 'nature', 'measures', 'science', 'building'];
const STYLE = {plain: 'Plain', cam: 'Cambridge', aqa: 'AQA', edexcel: 'Edexcel', ocr: 'OCR', intl: 'Other countries'};
const UK = ['cam', 'aqa', 'edexcel', 'ocr'];
const UNITS = ['', '£', '$', 'p', 'mm', 'cm', 'm', 'km', 'g', 'kg', 'ml', 'litres', '%', '°C', '°', 'seconds', 'minutes', 'hours'];      // $, mm, litres, seconds, hours: the app's units picker gains them at build time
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
  if (x.ex) f.push(...checkEx(x)); else {
    const isFr = typeof x.a === 'string';
    if (isFr ? !/^(\d+ )?\d+\/[1-9]\d*$/.test(x.a) : (typeof x.a !== 'number' || !isFinite(x.a))) return ["answer must be a number, or a fraction as text like '3/4' or '1 3/8'" + where];
    if (isFr) { const [n, d] = x.a.split(' ').pop().split('/').map(Number); if (gcd(n, d) !== 1 || (x.a.includes(' ') && n >= d)) f.push('fraction answer is not in simplest form'); if (!x.form) f.push("a fraction answer needs form: 'simplest', 'mixed' or 'improper' in the options"); }
    if (!isFr && x.a < 0 && !e.neg) f.push('negative answer (add neg: true to the entry if that is intended)');
    if (!isFr && (nstr(x.a).split('.')[1] || '').length > 3) f.push('answer has more than 3 decimal places');
    if (!Array.isArray(x.steps) || !x.steps.length || x.steps.some(s => typeof s !== 'string' || !s.trim())) f.push('steps missing');
    else if (isFr ? !x.steps.join(' ').includes(x.a) : (!x.steps.join(' ').replace(/,/g, '').includes(nstr(Math.abs(x.a))) && !x.steps.join(' ').includes(Math.abs(x.a).toFixed(2)))) f.push('the answer does not appear anywhere in the steps');
  }
  if (x.fig !== undefined) f.push(...checkFig(x.fig));
  const u = ((x.pre || '') + (x.suf || '')).trim();
  if (!UNITS.includes(u) && !(/^[A-Za-z] =$/.test(u) && !x.suf)) f.push(`unit "${u}" is not in the list`);      // pre: 'x = ' before an equation's answer or a formula
  if (x.pre && x.suf) f.push('use pre or suf, not both');
  if (!u && /\b(seconds|minutes|hours)\b/.test(x.q) && /\bhow (long|much (longer|shorter|faster|slower|later|earlier))\b|\btime\b/i.test(x.q)) f.push("the answer is a time but has no unit: use suf: ' seconds', ' minutes' or ' hours'");
  if (/undefined|NaN|null|\[object/.test(x.q + ' ' + (x.steps || []).join(' '))) f.push('undefined/NaN in the text');
  if (/\[\d\]|\(\d marks?\)/.test(x.q)) f.push('marks typed into the question: use the marks field');
  if (/\d\.\d{4,}/.test(x.q + ' ' + (x.steps || []).join(' '))) f.push('a long decimal in the text (floating point?): use nstr()');
  if (x.pick && (!Array.isArray(x.pick.opts) || !x.pick.opts.includes(x.pick.a))) f.push('pick.a must be one of pick.opts');
  if (x.table) f.push(...checkTable(x.table));
  return f.map(m => m + where);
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
  return bad('unknown kind');
}
function checkTable(t) {
  if (!Array.isArray(t) || t.length < 2 || t.length > 9 || !t.every(r => Array.isArray(r) && r.length === t[0].length && r.length >= 2 && r.length <= 6)) return ['table must be 2 to 9 rows of 2 to 6 cells, every row the same length, the first row the headings'];
  if (t.flat().some(c => typeof c !== 'string' && typeof c !== 'number')) return ['table cells must be text or numbers'];
  return [];
}
/* Non-calculator bounds (Matt, 17 Nov 2026): every word problem must be doable without a calculator, however hard it is.
   The script reads every "a × b" and "a ÷ b" in the steps and checks it against what the app's levels teach.
   Zeros at the end don't count: ×: counted by significant figures (trailing zeros and the decimal point ignored, so 300 × 0.4 is 1 by 1, 4000 × 250 is 1 by 2).
   The upper end (ladder levels 4 and 5, the hub's Extended tier) may go a step further (Matt, 17 Nov 2026): 4 figures × 2 figures and
   3 × 3 figures with WM4; a 5-figure number × 1 digit with WM2; long division by a 2-digit number with an answer under 1000 (WM4 stands in).
   Templates with calc: true are calculator problems and skip this check; they wait for the Calculator skills area.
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
  if (e.calc && st(e) !== 'todo') warn(e, 'a calculator problem: the non-calculator check is skipped. These wait for the Calculator skills area, which is not in the app yet');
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
    if (e.calcWarn) warn(e, [...e.calcWarn].slice(0, 2).join('; '));
    if (!bad) {
      if (qs.size < 15) err(e, `only ${qs.size} different questions in ${RUNS} runs: widen the numbers`);
      const want = e.cur === 'both' ? '$£' : e.cur, got = [...curs].sort().join('');
      if (want !== got) err(e, `cur is '${e.cur}' but the questions use '${got || 'no currency'}'`);
      const s0 = samples[e.id][0];
      if (e.type === 5 && !s0.parts && !s0.pick && /\b(Does|Is|Which|Who)\b.*\?/.test(s0.q)) warn(e, 'asks a which/does/is question but has no pick field');
      if (e.type <= 2 && !s0.parts && samples[e.id].some(x => x.q.split(/[.?]/).some(s => words(s) > 22))) warn(e, 'a sentence over 22 words at level 1-2');
      if (e.hub && !s0.parts && !UK.includes(e.style)) warn(e, 'a hub question that is neither multi-part nor in a board style');
    }
  }
}
// ---- samples and summary ----
const tableTxt = t => '\n\n  | ' + t[0].join(' | ') + ' |\n  |' + t[0].map(() => '---').join('|') + '|\n' + t.slice(1).map(r => '  | ' + r.join(' | ') + ' |').join('\n') + '\n';
const figTxt = g => !g ? '' : ' [diagram: ' + (g.graph ? `graph of ${g.graph.yl} against ${g.graph.xl}, ${g.graph.lines.map(l => (l.lab ? l.lab + ' ' : '') + l.pts.map(p => `(${p.join(', ')})`).join(' to ')).join('; ')}`
  : g.pats ? `${g.pats} patterns ${g.ns.join(', ')}` : g.fan ? 'angles ' + g.labs.filter(Boolean).join(', ') + ' along a line or round a point' : g.tri ? 'triangle ' + [...g.labs, g.out].filter(Boolean).join(', ') : g.quad ? 'quadrilateral ' + g.labs.filter(Boolean).join(', ') : 'parallel lines ' + Object.values(g.labs).join(', ')) + ']';
const sampleTxt = x => x.parts ? `- ${x.stem}${figTxt(x.fig)}${x.table ? tableTxt(x.table) : ''}\n` + x.parts.map((p, j) => `  - (${'abcd'[j]}) ${p.q}${figTxt(p.fig)} [${p.marks}]  \n    *${p.steps.join(' → ')}* · **${ansTxt(p)}**`).join('\n')
  : `- ${x.q}${figTxt(x.fig)}${x.table ? tableTxt(x.table) : ''}  \n  *${x.steps.join(' → ')}* · **Answer: ${ansTxt(x)}**`;
const ansTxt = x => (x.pick ? x.pick.a + ', ' : '') + (x.pre || '') + (typeof x.a === 'string' ? x.a : (x.pre === '£' || x.pre === '$') && !Number.isInteger(x.a) ? x.a.toFixed(2) : nstr(x.a)) + (x.suf || '');
if (require.main === module) {
  const todo = BANK.filter(e => st(e) === 'todo'), written = BANK.filter(e => typeof e.gen === 'function');
  if (args.length) {
    const S = [`# Samples: ${files.join(', ')}`, '', `Made by \`word-problems-check.js\` on ${new Date().toISOString().slice(0, 10)}. ${written.length} written, ${todo.length} still to do, ${errs.length} errors, ${warns.length} warnings.`, '',
      'Three runs of each template. The checks cannot tell whether a problem reads well, whether the working is right, or whether it needs a skill the student has not met. Read for those.', ''];
    if (warns.length) { S.push('**Warnings**', ''); warns.forEach(w => S.push('- ' + w)); S.push(''); }
    for (const e of written) { S.push(`**${e.id}** · level ${e.type} · ${e.skel} · needs ${e.needs.join(', ')} · ${STYLE[e.style]} · ${e.marks} mark${e.marks > 1 ? 's' : ''}${e.twists.size ? ' · twists: ' + [...e.twists].join(', ') : ''}${e.hub ? ' · hub ' + e.hub : ''}`, ''); (samples[e.id] || []).forEach(x => S.push(sampleTxt(x))); S.push(''); }
    if (todo.length) S.push('**Not written:** ' + todo.map(e => e.id + (e.note ? ` (${e.note})` : '')).join(', '), '');
    const out = files[0].replace(/\.js$/, '') + '-samples.md'; fsx.writeFileSync(out, S.join('\n')); console.log('Samples written to ' + out);
  }
  console.log(`${BANK.length} entries · written ${written.length} · todo ${todo.length}`);
  errs.forEach(x => console.log('ERROR  ' + x)); warns.forEach(x => console.log('warn   ' + x));
  console.log(errs.length ? `${errs.length} error(s). Fix them and run again.` : 'No errors.');
  process.exit(errs.length ? 1 : 0);
}
module.exports = {BANK, st, TRACKS, TARGET, TYPES, CTX, STYLE, UK, TW, AUTO, LEVEL, FACTS, errs, warns, samples, nstr, ansTxt, sampleTxt};
