/* Joins the word and exam question bank into the one file Maths Practice loads: practice/wordbank.js.
   Usage, in this folder: node join.js
   It reads word-problems-bank.js, every wp-batch-*.js here and word-problems-tags.js, runs word-problems-check.js on the lot
   (300 runs of every question) and stops if there is an error. So adding a batch is: copy its file here, node join.js, push.
   Slots still marked todo are left out. Calculator questions (calc: true) go in, and the app keeps them to an area's own rounds. Comments are left out of the joined file.
   Afterwards run section 21 of the Maths Practice tests: it answers every question through the app's own checker. */
const fs = require('fs'), path = require('path'), {spawnSync} = require('child_process');
process.chdir(__dirname);
const run = spawnSync(process.execPath, ['word-problems-check.js'], {encoding: 'utf8'});
if (run.status !== 0) { console.log(run.stdout + run.stderr); console.log('Not joined: fix the errors above first.'); process.exit(1); }
console.log(run.stdout.split('\n').filter(l => /entries|No errors/.test(l)).join(' '));

// Takes comments out, leaving strings, templates and regular expressions alone.
function strip(src) {
  let out = '', i = 0; const n = src.length, stack = [];
  const str = c => { out += c; i++; while (i < n && src[i] !== c) { if (src[i] === '\\') out += src[i++]; out += src[i++]; } out += src[i++]; };
  const tpl = () => { while (i < n) { if (src[i] === '\\') { out += src[i++]; out += src[i++]; } else if (src[i] === '`') { out += src[i++]; return; } else if (src[i] === '$' && src[i + 1] === '{') { out += '${'; i += 2; stack.push(0); return; } else out += src[i++]; } };
  while (i < n) {
    const c = src[i], d = src[i + 1];
    if (c === '/' && d === '*') { i = src.indexOf('*/', i + 2) + 2; continue; }
    if (c === '/' && d === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && /[(,=:[!&|?{};\n]\s*$/.test(out)) { out += c; i++; let cls = false; while (i < n && (src[i] !== '/' || cls)) { if (src[i] === '\\') out += src[i++]; else if (src[i] === '[') cls = true; else if (src[i] === ']') cls = false; out += src[i++]; } out += src[i++]; continue; }
    if (c === "'" || c === '"') { str(c); continue; }
    if (c === '`') { out += c; i++; tpl(); continue; }
    if (c === '{' && stack.length) stack[stack.length - 1]++;
    if (c === '}' && stack.length) { if (stack[stack.length - 1] === 0) { stack.pop(); out += c; i++; tpl(); continue; } stack[stack.length - 1]--; }
    out += c; i++;
  }
  return out.split('\n').map(l => l.replace(/\s+$/, '')).filter(Boolean).join('\n');
}
const HELP = 'ri, pick, shuf, gcd, nstr, F, fs, sup, NAMES, nm, two, mon, cur2, to1dp, to3sf, clear1dp, clear3sf, full, miss, W, P';
const batches = fs.readdirSync('.').filter(f => /^wp-batch-\d+.*\.js$/.test(f) && /\bgen: /.test(fs.readFileSync(f, 'utf8'))).sort((a, b) => parseInt(a.slice(9)) - parseInt(b.slice(9)));
const bank = strip(fs.readFileSync('word-problems-bank.js', 'utf8')).replace(/^const BANK = \[\];\n/m, '').replace(/^const T = .*\n/m, '').replace(/^.*module\.exports.*\n?/m, '');
if (/module\.exports|const BANK|const T =/.test(bank)) { console.log('Not joined: the first lines of word-problems-bank.js have changed, so join.js needs changing too.'); process.exit(1); }
const part = (name, code) => `// ${name}\n(() => {\n${code}\n})();`;
const out = `/* The word and exam question bank for Maths Practice. Made by wordbank/join.js: don't edit this file, edit the batches in wordbank/
   and join again. Loaded by practice/index.html; if it is missing, the word problems fall back to the 40 inside the app. */
window.MP_WORDS = ({${HELP}}) => {
const BANK = [], PATCH = [], T = e => BANK.push(e), X = (id, o) => PATCH.push([id, o]);
${part('word-problems-bank.js', bank)}
${batches.map(f => part(f, strip(fs.readFileSync(f, 'utf8')))).join('\n')}
${part('word-problems-tags.js', strip(fs.readFileSync('word-problems-tags.js', 'utf8')))}
PATCH.forEach(([id, o]) => { const e = BANK.find(x => x.id === id); if (e) Object.assign(e, o); });
return BANK.filter(e => e.ref || typeof e.gen === 'function');
};
`;
// The joined file must give the same questions as the files it came from: same labels, and the same runs from the same random numbers.
const mul = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const orig = require('./word-problems-check.js'), win = {};
const src = fs.readFileSync('word-problems-check.js', 'utf8'), helpers = new Function(src.slice(src.indexOf('const ri ='), src.indexOf('const BANK =')) + `return {${HELP}};`)();
new Function('window', out)(win);
const got = win.MP_WORDS(helpers), want = orig.BANK.filter(e => e.ref || typeof e.gen === 'function'), real = Math.random;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
let bad = got.length !== want.length ? ['a different number of questions'] : [];
got.forEach((e, i) => { const w = want[i]; if (!w || e.id !== w.id || !same([e.type, e.needs, e.areas, e.hub, e.style, e.marks, e.tw, e.calc], [w.type, w.needs, w.areas, w.hub, w.style, w.marks, w.tw, w.calc])) return bad.push(e.id + ' labels'); if (e.gen) for (let s = 1; s <= 20; s++) { Math.random = mul(s * 97); const a = e.gen(); Math.random = mul(s * 97); const b = w.gen(); if (!same(a, b)) return bad.push(e.id + ' questions'); } });
Math.random = real;
if (bad.length) { console.log('Not joined: the joined file differs from the batches: ' + bad.slice(0, 5).join(', ')); process.exit(1); }
fs.writeFileSync(path.join('..', 'practice', 'wordbank.js'), out);
console.log(`Joined ${got.length} questions from the bank and ${batches.length} batches into practice/wordbank.js (${Math.round(out.length / 1024)} KB).`);
