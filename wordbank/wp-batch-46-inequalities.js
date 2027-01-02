/* BATCH 46: Inequalities (set 46, question-sets.md; word goals: "At least", "no more than"; how many can you buy?). Written by Claude Duet, 31 Dec 2026, on
   Matt's pick ("Set 46"). Twelve questions, levels of problem 2/2/3/2/3, no calculator. The word bank's answer box takes numbers, so every question asks for
   a number that the inequality decides (the most, the fewest, how many), never the inequality itself.
   Types from the 0607 catalogue (Papers 2 and 4, skill "ineq", 49 parts), commonest first: solve a linear inequality 13 (with the letter on both sides 5),
   show one on a number line 8, list the whole numbers that fit 2, quadratic inequalities 2, a double inequality 1, read one from a line 1, write and solve one
   for a hire cost 1; 21 more need a graphics calculator (where one graph is above another). Number lines and quadratics are left to Practice (IQ2) and later.
   Mixing: money (iq-2a, iq-3a, iq-5a, iq-5b), expressions (iq-3a), perimeter (iq-4b). In parts: iq-3a (Core), iq-5a (Extended).
   Guide: word-problems-fill-guide.md. Helpers: var, prefix iq. */
var iqF = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(Math.abs(n), d); n /= g; d /= g; if (d === 1 || [2, 4, 5, 8, 10].includes(d)) return nstr(n / d); const w = Math.trunc(n / d), r = Math.abs(n - w * d); return `${n < 0 ? '−' : ''}${Math.abs(w) ? Math.abs(w) + ' ' : ''}${r}/${d}`; };     // a value as a decimal if it ends, otherwise a mixed number
var iqCap = w => w[0].toUpperCase() + w.slice(1);

/* ---- Level 1 ---- */
T({id: 'iq-1a', type: 1, needs: ['IQ1'], areas: ['LI'], skel: 'at-least-who-can-go-count', ctx: 'leisure', style: 'plain', cur: '', marks: 1,
  desc: 'a ride, a team or a film with an "at least" or "no more than" rule, and a table of five people: how many of them are allowed',
  gen: () => {
    for (;;) {
      const [rule, sign, lo, hi, u, col] = pick([['To go on a ride you must be at least {n} cm tall', 'ge', 110, 150, 'cm', 'Height (cm)'], ['A zip wire is for people who weigh no more than {n} kg', 'le', 60, 100, 'kg', 'Mass (kg)'], ['A junior club is for ages {n} and under', 'le', 10, 14, '', 'Age'], ['A film is for ages {n} and over', 'ge', 12, 15, '', 'Age']]);
      const n = ri(lo, hi), names = shuf(NAMES).slice(0, 5), vals = names.map(() => n + ri(-6, 6) * (u === 'cm' ? 2 : u === 'kg' ? 3 : 1)), ok = vals.filter(v => sign === 'ge' ? v >= n : v <= n).length;
      if (!vals.includes(n) || ok === 0 || ok === 5 || vals.some(v => v < 5)) continue;
      return W(`${rule.replace('{n}', n)}. The table shows five people. How many of them are allowed?`, ok, [`${sign === 'ge' ? 'At least' : 'No more than'} ${n} means ${n} is allowed too`, `Allowed: ${names.filter((_, i) => sign === 'ge' ? vals[i] >= n : vals[i] <= n).join(', ')}`, `${ok} people`],
        {table: [['Name', col], ...names.map((x, i) => [x, vals[i]])], wrongs: miss(ok, [[String(ok - 1), `${sign === 'ge' ? 'At least' : 'No more than'} ${n} includes exactly ${n}.`], [String(5 - ok), 'That counts the people who are not allowed.']])});
    }
  }});

T({id: 'iq-1b', type: 1, needs: ['IQ3'], areas: ['LI'], skel: 'between-two-numbers-count-whole-numbers', ctx: 'leisure', style: 'plain', cur: '', marks: 1,
  desc: 'a club for ages from a to b (one end kept, one left out), or a number of guests more than a and at most b: how many whole numbers fit',
  gen: () => {
    const kind = pick(['age', 'guests', 'marks']), a = kind === 'marks' ? ri(20, 60) : ri(2, 12), b = a + ri(3, 8);
    const q = kind === 'age' ? `A holiday club is for children aged at least ${a} and under ${b}. How many different whole-number ages can go?` : kind === 'guests' ? `A table for a party must have more than ${a} guests and at most ${b} guests. How many different numbers of guests are possible?` : `A grade C is for at least ${a} marks and fewer than ${b} marks. How many different whole-number marks get a grade C?`;
    const [first, last] = kind === 'guests' ? [a + 1, b] : [a, b - 1], n = last - first + 1;
    return W(q, n, [`The whole numbers that fit go from ${first} to ${last}`, `${last} − ${first} + 1 = ${n}`], {wrongs: miss(n, [[String(b - a + 1), `One end is left out: ${kind === 'guests' ? `more than ${a} does not include ${a}` : `under ${b} does not include ${b}`}.`], [String(b - a - 1), 'One end is kept in. Count it.']])});
  }});

/* ---- Level 2 ---- */
T({id: 'iq-2a', type: 2, needs: ['IQ4', 'MO6'], areas: ['LI', 'FM'], skel: 'most-you-can-buy-with-a-fixed-fee', ctx: 'shopping', style: 'edexcel', cur: '£', marks: 2,
  desc: 'tickets, rides or downloads at a price each plus a booking fee, with no more than a given amount to spend: the most you can buy',
  gen: () => {
    for (;;) {
      const p = ri(2, 9), f = ri(1, 6), M = ri(15, 60), n = Math.floor((M - f) / p);
      if ((M - f) % p === 0 || n < 2 || n > 12) continue;
      const [item, fee] = pick([['cinema tickets', 'a booking fee'], ['rides at a fair', 'an entry fee'], ['swimming sessions', 'a joining fee'], ['games at a bowling alley', 'a shoe hire charge']]), who = nm();
      return W(`${who} has £${M} to spend. ${iqCap(item)} cost £${p} each, and there is ${fee} of £${f}. What is the most ${item.split(' at ')[0]} ${who} can pay for?`, n,
        [`${p}n + ${f} ≤ ${M}`, `${p}n ≤ ${M - f}`, `n ≤ ${iqF(M - f, p)}, so the most is ${n}`], {wrongs: miss(n, [[String(n + 1), `${n + 1} would cost £${p * (n + 1) + f}, more than £${M}. Round down.`], [String(Math.floor(M / p)), `Don't forget the £${f} ${fee.replace(/^an? /, '')}.`]])});
    }
  }});

T({id: 'iq-2b', type: 2, needs: ['IQ4'], areas: ['LI'], skel: 'fewest-to-reach-at-least', ctx: 'school', style: 'aqa', cur: '', marks: 2,
  desc: 'a target of at least T points or pages with some already done and so many for each extra one: the fewest more needed (round up)',
  gen: () => {
    for (;;) {
      const per = ri(3, 9), T_ = 5 * ri(8, 30), have = ri(5, T_ / 2), need = Math.ceil((T_ - have) / per);
      if ((T_ - have) % per === 0 || need < 2 || need > 12) continue;
      const [ctx, each, unit] = pick([[`To pass, ${'{w}'} needs at least ${T_} marks. ${'{w}'} has ${have} marks from part A. Each question in part B is worth ${per} marks.`, 'questions in part B', ''], [`A reading challenge needs at least ${T_} pages. {w} has read ${have} pages, and will now read ${per} pages a day.`, 'more days', ''], [`A charity walk needs at least ${T_} km of walking. {w} has walked ${have} km. Each walk on the list is ${per} km.`, 'more walks', '']]);
      const w = nm();
      return W(`${ctx.replace(/\{w\}/g, w)} What is the fewest ${each} ${w} needs?`, need, [`${have} + ${per}n ≥ ${T_}`, `${per}n ≥ ${T_ - have}`, `n ≥ ${iqF(T_ - have, per)}, so at least ${need}`],
        {wrongs: miss(need, [[String(need - 1), `${need - 1} gives ${have + per * (need - 1)}, which is not enough. Round up.`], [String(Math.ceil(T_ / per)), `${w} already has ${have}. Take that off first.`]])});
    }
  }});

/* ---- Level 3 ---- */
T({id: 'iq-3a', type: 3, needs: ['IQ4', 'AL1'], areas: ['LI', 'LN'], skel: 'hire-cost-expression-then-most-hours', ctx: 'leisure', style: 'cam', cur: '$', marks: 4, hub: 'core',
  desc: 'in parts: hiring a bike, kayak or bouncy castle costs a fixed fee plus so much an hour: the cost of h hours as an expression, then the most whole hours for a budget',
  gen: () => {
    for (;;) {
      const f = ri(3, 15), r = ri(2, 9), B = ri(25, 80), h = Math.floor((B - f) / r);
      if ((B - f) % r === 0 || h < 2 || h > 12) continue;
      const thing = pick(['a bike', 'a kayak', 'a paddle board', 'a bouncy castle', 'a boat']), who = nm();
      return P(`Hiring ${thing} costs $${f} plus $${r} for each hour.`, [
        W('Write an expression for the cost, in dollars, of hiring it for h hours.', `${r}h+${f}`, [`$${r} for each of h hours, plus $${f}`, `${r}h + ${f}`], {ex: true, need: 'collect', marks: 2, alts: [`${f}+${r}h`]}),
        W(`${who} can spend no more than $${B}. What is the most whole hours ${who} can hire it for?`, h, [`${r}h + ${f} ≤ ${B}`, `${r}h ≤ ${B - f}`, `h ≤ ${iqF(B - f, r)}, so ${h} hours`], {marks: 2,
          wrongs: miss(h, [[String(h + 1), `${h + 1} hours would cost $${r * (h + 1) + f}. Round down.`], [String(Math.floor(B / r)), `Don't forget the $${f} fee.`]])})]);
    }
  }});

T({id: 'iq-3b', type: 3, needs: ['IQ5'], areas: ['LI'], skel: 'think-of-a-number-letter-both-sides', ctx: 'people', style: 'aqa', cur: '', marks: 3,
  desc: 'think of a whole number: a times it plus b is more than c times it plus d (letter on both sides, sometimes a bracket): the smallest (or largest) it can be',
  gen: () => {
    for (;;) {
      const a = ri(3, 7), c = ri(1, a - 1), b = ri(1, 9), d = ri(b + 1, 30), br = Math.random() < .4, k = br ? ri(2, 4) : 1, A = br ? k : a, B = br ? k * b : b;
      const lhsA = br ? k : a, x = (d - B) / (lhsA - c); if (lhsA <= c || Number.isInteger(x) || x < 1) continue;
      const big = Math.random() < .5, ans = big ? Math.ceil(x) : Math.floor(x), who = nm();
      if (!big && ans < 1) continue;
      const lhs = br ? `adding ${b} to it, then multiplying by ${k}, gives` : `multiplying it by ${a} and adding ${b} gives`, rhs = c === 1 ? `adding ${d} to it` : `multiplying it by ${c} and adding ${d}`;
      return W(`${who} thinks of a whole number. ${iqCap(lhs)} ${big ? 'more than' : 'less than'} ${rhs}. What is the ${big ? 'smallest' : 'largest'} number ${who} could be thinking of?`, ans,
        [`${br ? `${k}(n + ${b})` : `${a}n + ${b}`} ${big ? '>' : '<'} ${c === 1 ? '' : c}n + ${d}`, ...(br ? [`${k}n + ${k * b} ${big ? '>' : '<'} ${c === 1 ? '' : c}n + ${d}`] : []), `${lhsA - c}n ${big ? '>' : '<'} ${d - B}`, `n ${big ? '>' : '<'} ${iqF(d - B, lhsA - c)}, so ${ans}`],
        {wrongs: miss(ans, [[String(big ? ans - 1 : ans + 1), `n must be ${big ? 'more' : 'less'} than ${iqF(d - B, lhsA - c)}.`], [String(Math.round((d - B) / (lhsA + c))), `Take ${c === 1 ? 'n' : c + 'n'} from both sides; don't add it.`]])});
    }
  }});

T({id: 'iq-3c', type: 3, needs: ['IQ7'], areas: ['LI'], skel: 'two-sided-inequality-count-whole-numbers', ctx: 'school', style: 'edexcel', cur: '', marks: 3,
  desc: 'a whole number n with a < kn + b ≤ c (two-sided): how many whole numbers fit, and the largest',
  gen: () => {
    for (;;) {
      const k = ri(2, 5), b = ri(-6, 6), lo = ri(-15, 5), hi = lo + ri(8, 25), L = (lo - b) / k, H = (hi - b) / k, first = Math.floor(L) + 1, last = Math.floor(H), n = last - first + 1;
      if (n < 2 || n > 9 || Number.isInteger(L) && Math.random() < .5) continue;
      const bb = b < 0 ? `− ${-b}` : `+ ${b}`;
      return W(`n is a whole number and ${lo} < ${k}n ${bb} ≤ ${hi}. How many whole numbers could n be?`, n,
        [`${b < 0 ? 'Add' : 'Take'} ${Math.abs(b)} ${b < 0 ? 'to' : 'from'} all three: ${lo - b} < ${k}n ≤ ${hi - b}`, `Divide all three by ${k}: ${iqF(lo - b, k)} < n ≤ ${iqF(hi - b, k)}`, `n is ${first} to ${last}: ${n} whole numbers`],
        {wrongs: miss(n, [[String(n + 1), `n must be more than ${iqF(lo - b, k)}, so ${Math.floor(L)} is left out.`], [String(hi - lo), 'Solve for n first: do the same to all three parts.']])});
    }
  }});

/* ---- Level 4 ---- */
T({id: 'iq-4a', type: 4, needs: ['IQ6'], areas: ['LI'], skel: 'something-goes-down-at-least-must-stay', ctx: 'nature', style: 'cam', cur: '', marks: 3,
  desc: 'a tank, a phone battery or a pond losing so much each minute, hour or day, with at least so much that must stay: the most whole minutes (an inequality where the sign turns round)',
  gen: () => {
    for (;;) {
      const [what, u, t, lo, hi] = pick([['A water tank holds {s} litres. It loses {r} litres a minute. At least {m} litres must stay in it.', 'L', 'minutes', 40, 200], ['A phone battery is at {s}%. It goes down {r}% an hour. It must not go below {m}%.', '%', 'hours', 60, 100], ['A pond has {s} cm of water. It loses {r} cm a day in hot weather. It must keep at least {m} cm for the fish.', 'cm', 'days', 40, 120]]);
      const s = ri(lo, hi), r = ri(2, 9), m = ri(5, s / 2), x = (s - m) / r, ans = Math.floor(x); if (Number.isInteger(x) || ans < 2 || ans > 15 || (t === 'hours' && s > 100)) continue;
      return W(`${what.replace('{s}', s).replace('{r}', r).replace('{m}', m)} For how many whole ${t} can it go on?`, ans,
        [`${s} − ${r}t ≥ ${m}`, `−${r}t ≥ ${m - s}`, `Divide by −${r} and turn the sign round: t ≤ ${iqF(s - m, r)}`, `So ${ans} ${t}`],
        {wrongs: miss(ans, [[String(ans + 1), `After ${ans + 1} ${t} there would be ${s - r * (ans + 1)}, less than ${m}. Round down.`], [String(Math.floor(s / r)), `At least ${m} must stay. Take it off first.`]])});
    }
  }});

T({id: 'iq-4b', type: 4, needs: ['IQ4', 'PA3', 'AL4'], areas: ['LI', 'GP'], skel: 'perimeter-less-than-largest-whole-side', ctx: 'building', style: 'edexcel', cur: '', marks: 3,
  desc: 'a rectangular pen or frame x long and x + a (or 2x − a) wide, made from no more than P metres of fencing or wood: the largest whole x',
  gen: () => {
    for (;;) {
      const two = Math.random() < .4, a = ri(1, 6), P_ = 2 * ri(10, 40), k = two ? 6 : 4, c = two ? -2 * a : 2 * a, x = (P_ - c) / k, ans = Math.floor(x);
      if (Number.isInteger(x) || ans < 3 || two && 2 * ans - a < 1) continue;
      const [what, u] = pick([['A rectangular sheep pen', 'm of fencing'], ...(P_ >= 50 ? [['A rectangular picture frame', 'cm of wood']] : []), ['A rectangular vegetable bed', 'm of edging'], ['A rectangular rabbit run', 'm of mesh']]), w = two ? `(2x − ${a})` : `(x + ${a})`, uu = u.split(' ')[0];
      return W(`${what} is x ${uu} long and ${w} ${uu} wide. It is made with no more than ${P_} ${u}, all the way round. x is a whole number. What is the largest x can be?`, ans,
        [`Perimeter: 2x + 2${w} = ${k}x ${c < 0 ? '−' : '+'} ${Math.abs(c)}`, `${k}x ${c < 0 ? '−' : '+'} ${Math.abs(c)} ≤ ${P_}`, `${k}x ≤ ${P_ - c}, x ≤ ${iqF(P_ - c, k)}`, `So x = ${ans}`],
        {sol: {shape: {k: 'rect', w: 6, h: 3.5, lab: {s0: 'x', s1: two ? '?' : '?'}}}, wrongs: miss(ans, [[String(ans + 1), `x = ${ans + 1} needs ${k * (ans + 1) + c} ${u}. Round down.`], [String(Math.floor((P_ - c) / (k / 2))), 'The perimeter goes all the way round: two lengths and two widths.']])});
    }
  }});

/* ---- Level 5 ---- */
T({id: 'iq-5a', type: 5, needs: ['IQ7', 'MO6'], areas: ['LI', 'FM'], skel: 'taxi-fare-between-two-amounts-shortest-and-longest', ctx: 'travel', style: 'cam', cur: '$', marks: 4, hub: 'ext',
  desc: 'in parts: a taxi or delivery charges a fixed amount plus so much a km; a trip cost more than one amount and at most another: the shortest, then the longest whole number of km',
  gen: () => {
    for (;;) {
      const f = ri(2, 8), r = ri(2, 6), lo = ri(10, 30), hi = lo + ri(8, 30), L = (lo - f) / r, H = (hi - f) / r, first = Math.floor(L) + 1, last = Math.floor(H);
      if (L < 1 || last - first < 2) continue;
      const [what, a] = pick([['A taxi charges', 'trip'], ['A delivery company charges', 'delivery'], ['A minibus hire charges', 'trip']]);
      return P(`${what} $${f} plus $${r} for each km. A ${a} cost more than $${lo} and no more than $${hi}. The distance was a whole number of km.`, [
        W('What is the shortest the distance could be?', first, [`${lo} < ${r}d + ${f} ≤ ${hi}`, `${lo - f} < ${r}d ≤ ${hi - f}`, `${iqF(lo - f, r)} < d ≤ ${iqF(hi - f, r)}`, `Shortest: ${first} km`], {suf: ' km', marks: 2, wrongs: miss(first, [[String(Math.ceil(L) === first ? first - 1 : Math.floor(L)), `It cost more than $${lo}, so d must be more than ${iqF(lo - f, r)}.`]])}),
        W('What is the longest the distance could be?', last, [`d ≤ ${iqF(hi - f, r)}, so ${last} km`], {suf: ' km', marks: 2, wrongs: miss(last, [[String(last + 1), `${last + 1} km would cost $${r * (last + 1) + f}, more than $${hi}.`]])})]);
    }
  }});

T({id: 'iq-5b', type: 5, needs: ['IQ5', 'MO6'], areas: ['LI', 'FM'], skel: 'one-saves-one-spends-when-is-one-ahead', ctx: 'money', style: 'aqa', cur: '£', marks: 3,
  desc: 'one person has more money and spends so much a week, another has less and saves so much a week: after how many whole weeks does the second have more',
  gen: () => {
    for (;;) {
      const A = 10 * ri(6, 20), s = ri(3, 12), B = 5 * ri(1, 10), v = ri(3, 12), x = (A - B) / (s + v), ans = Math.floor(x) + 1;
      if (A <= B + 20 || Number.isInteger(x) || ans < 3 || ans > 15) continue;
      const [p, q] = [nm(), nm()]; if (p === q) continue;
      return W(`${p} has £${A} and spends £${s} each week. ${q} has £${B} and saves £${v} each week. After how many whole weeks will ${q} have more money than ${p}?`, ans,
        [`${B} + ${v}w > ${A} − ${s}w`, `${v + s}w > ${A - B}`, `w > ${iqF(A - B, s + v)}, so after ${ans} weeks`],
        {wrongs: miss(ans, [[String(ans - 1), `After ${ans - 1} weeks ${q} has £${B + v * (ans - 1)} and ${p} has £${A - s * (ans - 1)}: not more yet.`], [String(Math.ceil((A - B) / v)), `${p} is spending too, so the gap closes by £${v + s} a week.`]])});
    }
  }});

T({id: 'iq-5c', type: 5, needs: ['IQ5', 'IQ3'], areas: ['LI'], skel: 'two-inequalities-together-how-many-whole-numbers', ctx: 'people', style: 'edexcel', cur: '', marks: 4,
  desc: 'a whole number fits two rules at once (each a linear inequality, one with the letter on both sides): how many whole numbers fit both',
  gen: () => {
    for (;;) {
      const a = ri(2, 6), b = ri(1, 9), c = ri(b + 2, 40), L = (c - b) / a, p = ri(3, 6), q = ri(1, p - 1), d = ri(2, 30), H = d / (p - q), first = Math.floor(L) + 1, last = Number.isInteger(H) ? H : Math.floor(H), n = last - first + 1;
      if (n < 2 || n > 8 || Number.isInteger(L)) continue;
      const who = nm();
      return W(`${who} is thinking of a whole number n. Rule 1: ${a}n + ${b} > ${c}. Rule 2: ${p}n ≤ ${q === 1 ? '' : q}n + ${d}. How many whole numbers fit both rules?`, n,
        [`Rule 1: ${a}n > ${c - b}, n > ${iqF(c - b, a)}`, `Rule 2: ${p - q === 1 ? '' : p - q}n ≤ ${d}, n ≤ ${iqF(d, p - q)}`, `n is ${first} to ${last}: ${n} numbers`],
        {wrongs: miss(n, [[String(n + 1), `n must be more than ${iqF(c - b, a)}, so ${Math.floor(L)} does not fit.`], [String(n - 1), `n can equal ${last}: Rule 2 says "≤".`]])});
    }
  }});
