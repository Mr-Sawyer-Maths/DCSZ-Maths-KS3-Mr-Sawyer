/* BATCH 15: Multi-part questions, Extended tier. 9 slots. Guide: claude/word-problems-fill-guide.md, especially "Non-calculator": these may use
   the "Upper end" row (4 figures × 2 figures, 3 × 3 figures, long division by a 2-digit number), with WM4 in needs where they do.
   Same shape as batch 14 (3 or 4 parts, one choice, mistake or working-backwards part that is not part (a)), but harder: hub: 'ext', more steps
   per part, and part (a) is level 2 or 3. Helpers: var with the prefix mx.
   Written by Claude Duet, 22 Dec 2026, for a Word problems chat to check, show Matt and join (question-sets.md, "Duet"). */
var mxN = v => v < 0 ? '−' + (-v) : String(v);      // a number with a proper minus sign
var mxS = v => v > 0 ? '+' + v : mxN(v);      // a golf score: +3, 0, −2
var mxR1 = v => Number(v.toPrecision(1));      // round to 1 significant figure
var mxLcm = (a, b) => a * b / gcd(a, b);
var mxSig = v => { const s = String(v).replace('.', '').replace(/^0+/, '').replace(/0+$/, ''); return Math.max(1, s.length); };      // significant figures, as the check counts them
var mxClock = (h, m) => String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
var mxGap = (t1, t2) => {      // minutes from one clock time to a later one (both in minutes after midnight), with the working a student would write
  const h1 = Math.floor(t1 / 60), m1 = t1 % 60, h2 = Math.floor(t2 / 60), m2 = t2 % 60, mins = t2 - t1, a = mxClock(h1, m1), b = mxClock(h2, m2);
  if (h1 === h2) return {mins, steps: [m1 === 0 ? `${a} to ${b} = ${mins} minutes` : `${a} to ${b}: ${m2} − ${m1} = ${mins} minutes`]};
  const nums = [], steps = [];
  if (m1 > 0) { nums.push(60 - m1); steps.push(`${a} to ${mxClock(h1 + 1, 0)} = ${60 - m1} minutes`); }
  const whole = h2 - h1 - (m1 > 0 ? 1 : 0);
  if (whole > 0) { nums.push(whole * 60); steps.push(`${mxClock(m1 > 0 ? h1 + 1 : h1, 0)} to ${mxClock(h2, 0)} = ${whole} ${whole === 1 ? 'hour' : 'hours'} = ${whole * 60} minutes`); }
  if (m2 > 0) { nums.push(m2); steps.push(`${mxClock(h2, 0)} to ${b} = ${m2} minutes`); }
  if (nums.length > 1) steps.push(`${nums.join(' + ')} = ${mins} minutes`);
  return {mins, steps};
};
T({id: 'mx-whole-3', type: 5, needs: ['WM4', 'WD1', 'N5'], areas: ['NW', 'D'], skel: 'festival-budget-long-mult-division', ctx: 'leisure', style: 'cam', cur: '$', marks: 7, hub: 'ext', tw: ['interpret'],
  desc: 'music festival: money from tickets (3 figures × 2 figures), buses needed (long division by 48, 52 or 56, round up), the price of one bus from the total bill (uses (b))',
  gen: () => {
    const V = pick([{stem: pr => `A music festival sells weekend tickets for ${mon(pr, '$')} each.`, sell: t => `The festival sells ${t} weekend tickets.`, veh: 'bus', vehs: 'buses', cap: [48, 52, 56], go: n => `${n} people need a bus to the festival.`, payer: 'The festival'},
      {stem: pr => `A football club sells away-match tickets for ${mon(pr, '$')} each.`, sell: t => `The club sells ${t} tickets.`, veh: 'coach', vehs: 'coaches', cap: [48, 52, 56], go: n => `${n} supporters need a coach to the match.`, payer: 'The club'},
      {stem: pr => `A theme park charges ${mon(pr, '$')} for each school group ticket.`, sell: t => `The park sells ${t} group tickets in a week.`, veh: 'bus', vehs: 'buses', cap: [48, 52, 56], go: n => `${n} students need a bus to the park.`, payer: 'The schools'}]);
    for (;;) {
      const t = ri(120, 899), pr = ri(21, 89), c = pick(V.cap), n = ri(1000, c * 98), q = Math.floor(n / c), k = q + 1, bp = ri(45, 160), bill = k * bp;
      if (t % 10 === 0 || pr % 10 === 0 || n % c === 0 || k > 99 || bill < 1000 || bill > 9999) continue;
      const money = t * pr, tens = Math.floor(pr / 10) * 10, ones = pr % 10;
      return P(V.stem(pr), [
        W(`${V.sell(t)} Calculate the money taken.`, money, ones === 0 ? [`${t} × ${tens} = ${money}`] : [`${t} × ${tens} = ${t * tens}`, ...(ones === 1 ? [] : [`${t} × ${ones} = ${t * ones}`]), `${t * tens} + ${t * ones} = ${money}`], {pre: '$', marks: 2}),
        W(`Each ${V.veh} holds ${c} people. ${V.go(n)} Calculate how many ${V.vehs} are needed.`, k, [`${n} ÷ ${c} = ${q} remainder ${n % c}`, `${q} ${V.vehs} is not enough, so ${k} ${V.vehs}`], {marks: 2}),
        W(`${V.payer} paid ${mon(bill, '$')} for all the ${V.vehs} in part (b). Each ${V.veh} cost the same. Work out the price of one ${V.veh}.`, bp, [`${bill} ÷ ${k} = ${bp}`, `Check: ${k} × ${bp} = ${bill}`], {pre: '$', marks: 3})]);
    }
  }});
T({id: 'mx-place-3', type: 4, needs: ['NE', 'N17', 'F16', 'F24'], areas: ['NP', 'FD'], skel: 'estimate-division-of-decimals', ctx: 'science', style: 'edexcel', cur: '', marks: 5, hub: 'ext',
  desc: 'estimate (a × b) ÷ c with decimals: round a to 1 significant figure, estimate the whole calculation, a student\'s estimate with one of three mistakes (varies): name it, give the right estimate',
  gen: () => {
    const O = {small: 'Made the number being divided by ten times too small', mult: 'Multiplied by the last number instead of dividing by it', first: 'Made the first number ten times too small'};
    const who = pick(['A scientist uses this calculation in an experiment', 'An engineer uses this calculation to plan a bridge', 'A pilot uses this calculation to plan the fuel for a flight', 'A builder uses this calculation to order concrete']);
    for (;;) {
      const a = ri(110, 990) / 10, b = ri(150, 940) / 100, c = ri(16, 94) / 100, ra = mxR1(a), rb = mxR1(b), rc = mxR1(c);
      if (String(ra).length < 2 || Math.abs(a - ra) / ra > .12 || rb === 1 || rc === .1) continue;
      const top = ra * rb, est = top / rc;
      if (!Number.isInteger(est) || !Number.isInteger(top)) continue;
      const wrong = {small: top / (rc / 10), mult: top * rc, first: ra / 10 * rb / rc};
      if (![wrong.small, wrong.mult, wrong.first].every(v => Number.isInteger(+nstr(v)) && v > 0) || new Set([wrong.small, wrong.mult, wrong.first, est]).size < 4) continue;
      const kind = pick(Object.keys(O)), S = nm(), fmt = () => `(${nstr(a)} × ${nstr(b)}) ÷ ${nstr(c)}`;
      const askA = pick([`Write ${nstr(a)} correct to 1 significant figure.`, `Round ${nstr(a)} to 1 significant figure.`]);
      return P(`${who}: ${fmt()}.`, [
        W(askA, ra, [`${nstr(a)} = ${ra} to 1 significant figure`], {marks: 1}),
        W('Use rounding to 1 significant figure to estimate the value of the calculation. You must show all your working.', est,
          [`${nstr(a)} ≈ ${ra}, ${nstr(b)} ≈ ${rb}, ${nstr(c)} ≈ ${nstr(rc)}`, `${ra} × ${rb} = ${top}`, `${top} ÷ ${nstr(rc)} = ${est}`], {marks: 2}),
        W(`${S} says the estimate is ${nstr(wrong[kind])}. What mistake did ${S} make? Write down the correct estimate.`, est,
          [`(${ra} × ${rb}) ÷ ${nstr(rc)} = ${top} ÷ ${nstr(rc)} = ${est}`, `${S}: ${O[kind].charAt(0).toLowerCase() + O[kind].slice(1)}`], {marks: 2, pick: {opts: shuf(Object.values(O)), a: O[kind]}})]);
    }
  }});
T({id: 'mx-neg-3', type: 5, needs: ['N13', 'N14', 'N15'], areas: ['NN', 'NO'], skel: 'golf-scores-relative-to-par', ctx: 'sport', style: 'cam', cur: '', marks: 6, hub: 'ext', neg: true,
  desc: 'golf scores relative to par in a table: one player\'s total, which player wins (lowest total) and that total, a fourth player\'s total as k × (−s) + penalty',
  gen: () => {
    const V = pick([{intro: 'In golf, a score is written compared with par: −3 means 3 under par and +2 means 2 over par. The table shows the scores of three players.', col: 'Round', who: 'player', pen: p => `a ${p}-shot penalty added`, each: 'rounds', sc: 'Player'},
      {intro: 'In a ski race, each run\'s time is written compared with a target time, in seconds: −3 means 3 seconds faster than the target and +2 means 2 seconds slower. The table shows three skiers\' results.', col: 'Run', who: 'skier', pen: p => `a ${p}-second penalty added`, each: 'runs', sc: 'Skier'},
      {intro: 'In crazy golf, each score is written compared with par for the course: −3 means 3 under par and +2 means 2 over par. The table shows three players\' scores on three courses.', col: 'Course', who: 'player', pen: p => `${p} shots added for a lost ball`, each: 'courses', sc: 'Player'}]);
    for (;;) {
      const ps = two().concat(nm()).filter((v, i, arr) => arr.indexOf(v) === i);
      if (ps.length < 3) continue;
      const rows = ps.map(p => ({p, s: [ri(-6, 5), ri(-6, 5), ri(-6, 5)]}));
      rows.forEach(r => { r.t = r.s[0] + r.s[1] + r.s[2]; });
      const ts = rows.map(r => r.t), lo = Math.min(...ts);
      if (ts.filter(t => t === lo).length > 1 || new Set(ts).size < 3) continue;
      const A = pick(rows), win = rows.find(r => r.t === lo), k = pick([3, 4]), s = ri(1, 4), pen = ri(2, 4), ans = -k * s + pen, D = pick([`A fourth ${V.who}`, `Another ${V.who}`]);
      if (ans === 0) continue;
      const sumLine = r => `${mxN(r.s[0])} + ${r.s[1] < 0 ? '(' + mxN(r.s[1]) + ')' : r.s[1]} + ${r.s[2] < 0 ? '(' + mxN(r.s[2]) + ')' : r.s[2]} = ${mxN(r.t)}`;
      return P(V.intro, [
        W(`Work out ${A.p}'s total score.`, A.t, [`${A.p}: ${sumLine(A)}`], {marks: 1}),
        W(`The ${V.who} with the lowest total wins. Which ${V.who} wins? Work out the winner's total score.`, win.t, [...rows.map(r => `${r.p}: ${sumLine(r)}`), `${mxN(lo)} is the lowest`], {marks: 2, pick: {opts: ps.slice(), a: win.p}}),
        W(`${D} scored ${mxN(-s)} in each of ${k} ${V.each}, then had ${V.pen(pen)}. Work out this ${V.who}'s total, written as one calculation.`, ans,
          [`${k} × (${mxN(-s)}) + ${pen}`, `= ${mxN(-k * s)} + ${pen}`, `= ${mxN(ans)}`], {marks: 3})],
      {table: [[V.sc, `${V.col} 1`, `${V.col} 2`, `${V.col} 3`], ...rows.map(r => [r.p, ...r.s.map(mxS)])]});
    }
  }});
T({id: 'mx-powers-3', type: 5, needs: ['N19', 'NX5'], areas: ['NX'], skel: 'lighthouse-flashes-lcm-count', ctx: 'travel', style: 'cam', cur: '', marks: 5, hub: 'ext',
  desc: 'two lighthouses flash together at midnight: flashes of one in 2 minutes, seconds until they next flash together (LCM), how many times together in one hour',
  gen: () => {
    const story = pick(['light', 'bus', 'run']);
    for (;;) {
      if (story === 'light') {
        const a = pick([6, 8, 10, 12, 15, 20, 24, 30, 40]), b = pick([9, 12, 14, 15, 16, 18, 20, 24, 25, 30, 36, 45]), L = mxLcm(a, b), big = Math.max(a, b), small = Math.min(a, b);
        if (a === b || a % b === 0 || b % a === 0 || 3600 % L !== 0 || L / big > 10 || L / small > 12) continue;
        const n = 3600 / L; if (!((mxSig(n) === 1 && mxSig(L) <= 2) || (n <= 12 && mxSig(L) <= 2) || (mxSig(L) === 1 && mxSig(n) <= 2))) continue; const mults = []; for (let x = big; x <= L; x += big) mults.push(x);
        return P(`Two lighthouses flash together at midnight. The first flashes every ${a} seconds. The second flashes every ${b} seconds.`, [
          W('How many times does the first lighthouse flash in the 2 minutes after midnight?', 120 / a, ['2 minutes = 120 seconds', `120 ÷ ${a} = ${120 / a}`], {marks: 1}),
          W('Work out how many seconds after midnight the lighthouses next flash together.', L, [`Multiples of ${big}: ${mults.join(', ')}`, `${L / small} × ${small} = ${L}, so ${L} is also a multiple of ${small}`, `They flash together after ${L} seconds`], {suf: ' seconds', marks: 2}),
          W('How many times do they flash together in the hour after midnight? Do not count midnight.', n, ['1 hour = 3600 seconds', `${n} × ${L} = 3600`, `So ${n} times`], {marks: 2})]);
      }
      if (story === 'bus') {
        const a = pick([6, 9, 10, 12, 15, 18, 20, 30]), b = pick([8, 12, 15, 16, 18, 20, 24, 40, 45]), L = mxLcm(a, b), big = Math.max(a, b), small = Math.min(a, b);
        if (a === b || a % b === 0 || b % a === 0 || 720 % L !== 0 || L / big > 10 || L / small > 12) continue;
        const kk = ri(2, 5), n = 720 / L; if (!((mxSig(n) === 1 && mxSig(L) <= 2) || (n <= 12 && mxSig(L) <= 2) || (mxSig(L) === 1 && mxSig(n) <= 2))) continue; const mults = []; for (let x = big; x <= L; x += big) mults.push(x);
        return P(`Buses on two routes leave a bus station together at 07:00. On route A a bus leaves every ${a} minutes. On route B a bus leaves every ${b} minutes.`, [
          W(`The 07:00 bus is the 1st route A bus. How many minutes after 07:00 does the ${['', '', '3rd', '4th', '5th', '6th'][kk]} route A bus leave?`, kk * a, [`${kk} × ${a} = ${kk * a}`], {suf: ' minutes', marks: 1}),
          W('Work out how many minutes after 07:00 buses on both routes next leave together.', L, [`Multiples of ${big}: ${mults.join(', ')}`, `${L / small} × ${small} = ${L}, so ${L} is also a multiple of ${small}`, `They leave together after ${L} minutes`], {suf: ' minutes', marks: 2}),
          W('How many times do buses on both routes leave together between 07:00 and 19:00? Do not count 07:00.', n, ['12 hours = 720 minutes', `${n} × ${L} = 720`, `So ${n} times`], {marks: 2})]);
      }
      const kk = ri(3, 6), a = pick([60, 70, 75, 80, 90]), b = pick([64, 72, 80, 84, 90, 96]), L = mxLcm(a, b), big = Math.max(a, b), small = Math.min(a, b);
      if (a === b || a % b === 0 || b % a === 0 || L / big > 10 || L / small > 12) continue;
      const mults = []; for (let x = big; x <= L; x += big) mults.push(x);
      return P(`Two runners start together from the start line of a track and keep running laps. The first runner takes ${a} seconds for each lap. The second runner takes ${b} seconds for each lap.`, [
        W(`How many seconds does the first runner take to run ${kk} laps?`, kk * a, [`${kk} × ${a} = ${kk * a}`], {suf: ' seconds', marks: 1}),
        W('Work out how many seconds after the start the two runners are next on the start line together.', L, [`Multiples of ${big}: ${mults.join(', ')}`, `${L / small} × ${small} = ${L}, so ${L} is also a multiple of ${small}`, `Together after ${L} seconds`], {suf: ' seconds', marks: 2}),
        W('How many laps has the second runner finished at that moment?', L / b, [`${L / b} × ${b} = ${L}`, `So ${L / b} laps`], {marks: 2})]);
    }
  }});
T({id: 'mx-frac-3', type: 4, needs: ['F12', 'F13', 'F14'], areas: ['FF'], skel: 'recipe-mixed-numbers-scale-divide', ctx: 'food', style: 'aqa', cur: '', marks: 6, hub: 'ext',
  desc: 'recipe with a mixed number of cups of flour and a fraction of a cup of sugar: flour as an improper fraction, flour for several batches as a mixed number, full batches from a bag of sugar (divide by a fraction, round down)',
  gen: () => {
    const V = pick([{stem: (a, b) => `A recipe for one batch of biscuits uses ${a} cups of flour and ${b} of a cup of sugar.`, m1: 'flour', m2: 'sugar', unit: 'cups', one: 'cup', box: B => `A bag holds ${B} cups of sugar.`, thing: 'batches of biscuits'},
      {stem: (a, b) => `To make one batch of green paint, Sam mixes ${a} litres of yellow paint with ${b} of a litre of blue paint.`, m1: 'yellow paint', m2: 'blue paint', unit: 'litres', one: 'litre', box: B => `A tin holds ${B} litres of blue paint.`, thing: 'batches of green paint'},
      {stem: (a, b) => `One batch of mortar uses ${a} buckets of sand and ${b} of a bucket of cement.`, m1: 'sand', m2: 'cement', unit: 'buckets', one: 'bucket', box: B => `A bag holds ${B} buckets of cement.`, thing: 'batches of mortar'}]);
    for (;;) {
      const w = ri(1, 3), d = pick([2, 3, 4]), n = ri(1, d - 1), k = pick([2, 3, 4]), [sn, sd] = pick([[2, 3], [3, 4], [3, 5], [5, 8], [3, 8], [2, 5]]), B = pick([5, 6, 7, 9, 10]);
      if (gcd(n, d) !== 1) continue;
      const imp = w * d + n, big = imp * k, mixW = Math.floor(big / d), mixR = big % d;
      if (mixR === 0) continue;
      const g = gcd(mixR, d), mixed = `${mixW} ${mixR / g}/${d / g}`, tot = B * sd, full = Math.floor(tot / sn), rem = tot % sn;
      if (rem === 0) continue;
      const totW = Math.floor(tot / sn), gg = gcd(rem, sn);
      return P(V.stem(`{${w} ${n}/${d}}`, F(sn, sd)), [
        W(`Write the amount of ${V.m1} as an improper fraction.`, `${imp}/${d}`, [`${w} × ${d} + ${n} = ${imp}`, `${w} ${n}/${d} = ${imp}/${d}`], {form: 'improper', marks: 2}),
        W(`Work out the amount of ${V.m1} needed for ${k} batches. Give your answer as a mixed number.`, mixed, [`${imp}/${d} × ${k} = ${big}/${d}`, `${big}/${d} = ${mixed}`], {suf: '', form: 'mixed', marks: 2}),
        W(`${V.box(B)} Work out how many full ${V.thing} it makes.`, full,
          [`${B} ÷ ${sn}/${sd} = ${B} × ${sd}/${sn} = ${tot}/${sn}`, `${tot}/${sn} = ${totW} ${rem / gg}/${sn / gg}`, `${full} full batches`], {marks: 2})]);
    }
  }});
T({id: 'mx-dec-3', type: 5, needs: ['F46', 'WD3', 'N11'], areas: ['FD', 'NW', 'NP'], skel: 'three-sizes-best-buy-saving', ctx: 'shopping', style: 'edexcel', cur: '£', marks: 6, hub: 'ext', tw: ['convert'],
  desc: 'three bag sizes (500 g, 1 kg, 2.5 kg) in a table: price per 100 g of the smallest in pence, the best value (and its price per 100 g), the saving on 5 kg in the best-value size instead of the worst',
  gen: () => {
    for (;;) {
      const item = pick(['rice', 'pasta', 'porridge oats', 'flour', 'sugar']), name = nm(), u = [ri(14, 44), ri(12, 40), ri(10, 36)];
      if (new Set(u).size < 3) continue;
      const sizes = [['500 g', 5, 10], ['1 kg', 10, 5], ['2.5 kg', 25, 2]], price = sizes.map((s, i) => s[1] * u[i]);      // [label, how many 100 g, how many bags make 5 kg]
      const bi = u.indexOf(Math.min(...u)), wi = u.indexOf(Math.max(...u)), save = 50 * (u[wi] - u[bi]);
      const g = p => mon(p / 100);
      return P(`A shop sells ${item} in three sizes.`, [
        W('Work out the price per 100 g of the 500 g bag. Give your answer in pence.', u[0], [`${g(price[0])} = ${price[0]}p`, '500 g = 5 × 100 g', `${price[0]} ÷ 5 = ${u[0]}`], {suf: 'p', marks: 2}),
        W('Which size is the best value? Give its price per 100 g in pence.', u[bi],
          [`500 g: ${price[0]} ÷ 5 = ${u[0]}p`, `1 kg = 1000 g = 10 × 100 g: ${price[1]} ÷ 10 = ${u[1]}p`, `2.5 kg = 2500 g = 25 × 100 g`, `${price[2]} × 4 = ${price[2] * 4}, and ${price[2] * 4} ÷ 100 = ${u[2]}p`, `${sizes[bi][0]} is the best value`],
          {suf: 'p', marks: 2, pick: {opts: sizes.map(s => s[0]), a: sizes[bi][0]}}),
        W(`${name} needs 5 kg of ${item}. Work out how much ${name} saves by buying it all in the best-value size instead of the worst-value size. Give your answer in pounds.`, save / 100,
          ['5 kg = 5000 g = 50 × 100 g', `Best: 50 × ${u[bi]}p = ${g(50 * u[bi])}`, `Worst: 50 × ${u[wi]}p = ${g(50 * u[wi])}`, `${g(50 * u[wi])} − ${g(50 * u[bi])} = ${g(save)}`], {pre: '£', marks: 2})],
      {table: [['Size', 'Price'], ...sizes.map((s, i) => [s[0], g(price[i])])]});
    }
  }});
T({id: 'mx-pct-3', type: 5, needs: ['F18', 'F20', 'F17'], areas: ['FP'], skel: 'reverse-then-increase-overall-change', ctx: 'shopping', style: 'ocr', cur: '£', marks: 6, hub: 'ext', tw: ['back'],
  desc: 'bike in a sale: original price from the sale price (reverse percentage), the sale price raised by 10% or 20%, the new price as a percentage of the original',
  gen: () => {
    for (;;) {
      const r = pick([10, 20, 25]), O = 100 * ri(2, 12), S = O * (100 - r) / 100, up = pick([10, 20]), N = S * (100 + up) / 100, pc = N / O * 100;
      if (!Number.isInteger(S) || !Number.isInteger(N) || S % 10 !== 0 || +nstr(pc) !== Math.round(pc * 10) / 10 || (r === 25 && mxSig(S / 3) > 2) || (up === 20 && mxSig(S / 10) > 2)) continue;
      const thing = pick(['bike', 'scooter', 'guitar', 'tent']), keep = 100 - r, part = r === 25 ? 3 : keep / 10, unitPct = r === 25 ? 25 : 10, unit = S / part;
      return P(`A shop has a sale on a ${thing}.`, [
        W(`The sale price is ${mon(S)} after ${r}% off. Work out the original price.`, O, [`${keep}% of the price = ${mon(S)}`, `${unitPct}% = ${S} ÷ ${part} = ${unit}`, `100% = ${unit} × ${100 / unitPct} = ${O}`], {pre: '£', marks: 2}),
        W(`After the sale, the shop increases the sale price by ${up}%. Work out the new price.`, N, [`10% of ${S} = ${S / 10}`, ...(up === 20 ? [`20% = 2 × ${S / 10} = ${S / 5}`] : []), `${S} + ${S * up / 100} = ${N}`], {pre: '£', marks: 2}),
        W('Work out the new price as a percentage of the original price.', pc, [`${N}/${O}`, `${O} ÷ ${O / 100} = 100 and ${N} ÷ ${O / 100} = ${nstr(pc)}`, `${N}/${O} = ${nstr(pc)}/100 = ${nstr(pc)}%`], {suf: '%', marks: 2})]);
    }
  }});
T({id: 'mx-ratio-3', type: 5, needs: ['R6', 'R8', 'R11'], areas: ['RA'], skel: 'three-way-ratio-difference-combine', ctx: 'money', style: 'cam', cur: '$', marks: 7, hub: 'ext', topics: ['ratio', 'money'],
  desc: 'three people share money: combine A : B and B : C, C\'s share from B\'s, the total; another time two people share in a ratio with a given difference: the total',
  gen: () => {
    const V = pick([{s: (A, B, C) => `${A}, ${B} and ${C} share some money.`, o: (E, H) => `Another time, ${E} and ${H} share some money`, tot: 'Work out the total amount of money shared.'},
      {s: (A, B, C) => `${A}, ${B} and ${C} run a cake stall and share the profit.`, o: (E, H) => `At the next fair, ${E} and ${H} run the stall and share the profit`, tot: 'Work out the total profit.'},
      {s: (A, B, C) => `${A}, ${B} and ${C} win a quiz and share the prize money.`, o: (E, H) => `In another quiz, ${E} and ${H} share the prize money`, tot: 'Work out the total prize money.'}]);
    for (;;) {
      const [A, B, C] = shuf(['Aisha', 'Ben', 'Chloe', 'Dev', 'Ella', 'Femi', 'Grace', 'Hamza', 'Isla', 'Kai', 'Maya', 'Noah']).slice(0, 3);
      const p = ri(1, 5), q = ri(2, 6), r = ri(2, 6), s = ri(2, 7);
      if (gcd(p, q) !== 1 || gcd(r, s) !== 1 || p === q || r === s || q === r) continue;
      const x = p * r, y = q * r, z = q * s, g = gcd(gcd(x, y), z), X = x / g, Y = y / g, Z = z / g, unit = pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 80, 90]), bAmt = Y * unit, cAmt = Z * unit, tot = (X + Y + Z) * unit;
      if (Y > 12 || X + Y + Z > 30 || tot > 2000) continue;
      const m = ri(2, 7), n = ri(m + 1, 9), part = pick([5, 10, 15, 20, 25, 30, 40, 50, 60]), d = (n - m) * part, t2 = part * (m + n), [E, H] = two();
      if (gcd(m, n) !== 1 || E === H) continue;
      const lcmStep = q === r ? '' : `${p} : ${q} = ${x} : ${y} and ${r} : ${s} = ${y} : ${z}`;
      return P(`${V.s(A, B, C)} ${A}'s share : ${B}'s share = ${p} : ${q}. ${B}'s share : ${C}'s share = ${r} : ${s}.`, [
        W(`${B} gets ${mon(bAmt, '$')}. Work out how much ${C} gets.`, cAmt,
          [lcmStep, `${A} : ${B} : ${C} = ${x} : ${y} : ${z}${g > 1 ? ` = ${X} : ${Y} : ${Z}` : ''}`, `One part = ${bAmt} ÷ ${Y} = ${unit}`, `${C}: ${Z} × ${unit} = ${cAmt}`].filter(Boolean), {pre: '$', marks: 2}),
        W(V.tot, tot, [`${X} + ${Y} + ${Z} = ${X + Y + Z} parts`, `${X + Y + Z} × ${unit} = ${tot}`], {pre: '$', marks: 2}),
        W(`${V.o(E, H)} in the ratio ${m} : ${n}. ${H} gets ${mon(d, '$')} more than ${E}. Work out the total amount ${E} and ${H} share.`, t2,
          [...(n - m === 1 ? [`${n} − ${m} = 1 part = ${d}`] : [`${n} − ${m} = ${n - m} parts = ${d}`, `One part = ${d} ÷ ${n - m} = ${part}`]), `${m} + ${n} = ${m + n} parts`, `${m + n} × ${part} = ${t2}`], {pre: '$', marks: 3})]);
    }
  }});
T({id: 'mx-time-3', type: 5, needs: ['N5', 'N12', 'WA'], areas: ['X', 'NM', 'NW'], skel: 'train-journey-two-changes', ctx: 'travel', style: 'cam', cur: '', marks: 6, hub: 'ext',
  desc: 'two trains in a table (leaves, arrives): first journey in minutes, wait between trains, early or late against a planned arrival time (never on time)',
  gen: () => {
    for (;;) {
      const name = nm(), l1 = ri(6 * 12, 15 * 12) * 5, d1 = ri(5, 30) * 5 + pick([0, 2, 3, 4]), a1 = l1 + d1, w = ri(1, 9) * 5 + pick([0, 2, 3]), l2 = a1 + w, d2 = ri(6, 24) * 5 + pick([0, 1, 4]), a2 = l2 + d2, off = (ri(2, 25)) * (Math.random() < .5 ? 1 : -1), plan = a2 - off;
      if (a2 > 22 * 60 || plan % 5 !== 0 || d1 < 25) continue;
      const g1 = mxGap(l1, a1), g2 = mxGap(a1, l2), late = a2 > plan, gap = late ? mxGap(plan, a2) : mxGap(a2, plan), [f1, f2, to] = pick([['Leeds', 'York', 'Newcastle'], ['Bristol', 'Reading', 'London'], ['Glasgow', 'Edinburgh', 'Aberdeen'], ['Cardiff', 'Swansea', 'Carmarthen'], ['Brighton', 'London', 'Oxford']]);
      const hm = t => mxClock(Math.floor(t / 60), t % 60);
      return P(`${name} travels from ${f1} to ${to} by two trains, changing at ${f2}. The table shows the times.`, [
        W('Work out how long the first train journey takes. Give your answer in minutes.', g1.mins, g1.steps, {suf: ' minutes', marks: 2}),
        W(`Work out how long ${name} waits at ${f2} between the trains.`, g2.mins, g2.steps, {suf: ' minutes', marks: 2}),
        W(`${name} planned to arrive in ${to} by ${hm(plan)}. Did ${name} arrive early or late? Work out how many minutes early or late.`, Math.abs(off),
          [`The second train arrives at ${hm(a2)}`, ...gap.steps, `${name} is ${late ? 'late' : 'early'}`], {suf: ' minutes', marks: 2, pick: {opts: ['Early', 'Late'], a: late ? 'Late' : 'Early'}})],
      {table: [['Train', 'Leaves', 'Arrives'], [`${f1} to ${f2}`, hm(l1), hm(a1)], [`${f2} to ${to}`, hm(l2), hm(a2)]]});
    }
  }});
