/* BATCH 19 (set 18 in question-sets.md): Expressions and equations. 12 questions, 24 Dec 2026. Guide: word-problems-fill-guide.md.
   Algebra answers use ex: true (see checkEx in word-problems-check.js) and are typed on the app's algebra keys.
   Core is types 1 to 3 in a board's style, Extended is 4 and 5. Helpers: var, prefix xe. */
var xeV = v => `_${v}_`;      // a letter in italics
var xeSum = (a, v, b) => `${a === 1 ? '' : a}${xeV(v)} ${b < 0 ? '−' : '+'} ${Math.abs(b)}`;

T({id: 'xe-1a', type: 1, needs: ['AL1'], areas: ['LN'], skel: 'write-cost-of-n-items', ctx: 'shopping', style: 'plain', cur: '', marks: 1,
  desc: 'write an expression for the total of n equal items',
  gen: () => {
    const k = ri(3, 95), v = pick(['n', 'p', 'k', 't', 'm', 'b']);
    const [one, unit, many] = pick([['A ruler costs', 'cents', 'rulers'], ['One bus ticket costs', 'pence', 'bus tickets'], ['Each box holds', 'eggs', 'boxes'], ['Each table seats', 'people', 'tables'],
      ['A spider has', 'legs', 'spiders'], ['Each shelf holds', 'books', 'shelves'], ['One lap of the track is', 'metres', 'laps'], ['Each bag weighs', 'grams', 'bags']]);
    const ask = {cents: `the cost, in cents, of ${xeV(v)} ${many}`, pence: `the cost, in pence, of ${xeV(v)} ${many}`, eggs: `the number of eggs in ${xeV(v)} ${many}`, people: `the number of people ${xeV(v)} ${many} can seat`,
      legs: `the number of legs on ${xeV(v)} ${many}`, books: `the number of books on ${xeV(v)} ${many}`, metres: `the distance, in metres, of ${xeV(v)} ${many}`, grams: `the weight, in grams, of ${xeV(v)} ${many}`}[unit];
    const amount = unit === 'legs' ? 8 : k;
    return W(`${one} ${amount} ${unit}. Write an expression for ${ask}.`, `${amount}${v}`, [`${amount} lots of ${xeV(v)} is ${amount}${xeV(v)}`], {ex: true});
  }});

T({id: 'xe-2a', type: 2, needs: ['AL1'], areas: ['LN'], skel: 'write-add-subtract-share', ctx: 'people', style: 'cam', cur: '', marks: 1,
  desc: 'write an expression: more than, less than or shared equally',
  gen: () => {
    const k = ri(2, 30), v = pick(['n', 'x', 'y', 'a', 'h', 'd']), who = nm(), other = pick(NAMES.filter(x => x !== who)), kind = ri(0, 2), age = ri(2, 8);
    const V = xeV(v);
    if (kind === 0) {
      const [q, d] = pick([`${who} is ${V} years old. ${other} is ${age} years older than ${who}. Write an expression for ${other}'s age.`,
      `${who} has ${V} stickers and then gets ${k} more. Write an expression for the number of stickers ${who} has now.`,
      `A plant is ${V} cm tall. It grows another ${k} cm. Write an expression for its height, in centimetres.`].map((t, i) => [t, i ? k : age]));
      return W(q, `${v}+${d}`, [`${d} more than ${V} is ${V} + ${d}`], {ex: true, alts: [`${d}+${v}`]});
    }
    if (kind === 1) {
      const [q, d] = pick([[`A plank is ${V} cm long. ${who} cuts ${k} cm off it. Write an expression for the length left, in centimetres.`, k],
        [`A bus has ${V} people on it. ${k} people get off. Write an expression for the number of people still on the bus.`, k],
        [`${who} is ${V} years old. ${other} is ${age} years younger. Write an expression for ${other}'s age.`, age]]);
      return W(q, `${v}-${d}`, [`${d} less than ${V} is ${V} − ${d}`], {ex: true});
    }
    const m = ri(2, 12);
    return W(pick([`${V} sweets are shared equally between ${m} people. Write an expression for the number of sweets each person gets.`,
      `A ribbon ${V} cm long is cut into ${m} equal pieces. Write an expression for the length of one piece, in centimetres.`,
      `A bill of ${V} dollars is split equally between ${m} friends. Write an expression for the number of dollars each friend pays.`]), `${v}/${m}`, [`Shared into ${m} equal parts: ${v}/${m}`], {ex: true});
  }});

T({id: 'xe-2b', type: 2, needs: ['EQ2'], areas: ['LE'], skel: 'one-step-equation-from-context', ctx: 'measures', style: 'aqa', cur: '', marks: 2,
  desc: 'equal items with a known total weight or length: solve for one item',
  gen: () => {
    const n = ri(3, 12), w = ri(3, 25), v = pick(['w', 'm', 'x']), [things, unit, verb] = pick([['identical boxes', 'kg', 'weigh'], ['identical bricks', 'kg', 'weigh'], ['identical tins', 'kg', 'weigh'],
      ['identical poles laid end to end', 'm', 'measure'], ['identical panels side by side', 'm', 'measure'], ['identical parcels', 'kg', 'weigh']]);
    return W(`${n} ${things} ${verb} ${n * w} ${unit} altogether. Each one ${verb}s ${xeV(v)} ${unit}. Write an equation and solve it to find ${xeV(v)}.`, w,
      [`${n}${xeV(v)} = ${n * w}`, `Divide both sides by ${n}`, `${xeV(v)} = ${n * w} ÷ ${n} = ${w}`], {pre: `${v} = `});
  }});

T({id: 'xe-3a', type: 3, needs: ['EQ7', 'EQ3'], areas: ['LE'], skel: 'fixed-charge-plus-rate-solve', ctx: 'work', style: 'edexcel', cur: '£', marks: 3,
  desc: 'a fixed charge and a price per hour: the bill is known, find the hours',
  gen: () => {
    const f = 5 * ri(3, 14), r = pick([8, 12, 15, 18, 20, 25, 30, 35, 40]), h = ri(2, 9), t = f + r * h;
    const [who, fee, per] = pick([['A plumber', 'to call out', 'hour'], ['A boat hire shop', 'to book', 'hour'], ['An electrician', 'to visit', 'hour'], ['A DJ', 'for setting up', 'hour'], ['A climbing centre', 'for a group booking', 'hour'], ['A gardener', 'for tools', 'hour']]);
    return W(`${who} charges ${mon(f)} ${fee}, plus ${mon(r)} for each ${per}. The total bill is ${mon(t)}. Work out the number of hours.`, h,
      [`${f} + ${r}_h_ = ${t}`, `${r}_h_ = ${t} − ${f} = ${r * h}`, `_h_ = ${r * h} ÷ ${r} = ${h}`], {suf: ' hours'});
  }});

T({id: 'xe-3b', type: 3, needs: ['AL1', 'AL4'], areas: ['LN'], skel: 'perimeter-expression-collect', ctx: 'building', style: 'ocr', cur: '', marks: 3,
  desc: 'sides written with x: an expression for the perimeter, in its simplest form',
  gen: () => {
    const a = ri(1, 6), b = ri(1, 12), v = pick(['x', 'y', 'a', 'n']), V = xeV(v), tri = Math.random() < .5;
    const s = pick(['A garden', 'A flag', 'A sign', 'A field', 'A rug', 'A window']);
    if (tri) {
      const c = ri(1, 6), d = ri(1, 12), A = a + c + 1, B = b + d;
      return W(`${s} is a triangle with sides ${xeSum(a, v, b)}, ${xeSum(c, v, d)} and ${V}, all in metres. Write an expression for its perimeter in its simplest form.`, `${A}${v}+${B}`,
        [`${xeSum(a, v, b)} + ${xeSum(c, v, d)} + ${V}`, `= ${A}${V} + ${B}`], {ex: true, need: 'collect'});
    }
    const c = ri(1, 4), A = 2 * (a + c), B = 2 * b;
    return W(`${s} is a rectangle with length ${xeSum(a, v, b)} and width ${c === 1 ? '' : c}${V}, both in metres. Write an expression for its perimeter in its simplest form.`, `${A}${v}+${B}`,
      [`Two lengths and two widths: 2 × (${xeSum(a, v, b)}) + 2 × ${c === 1 ? '' : c}${V}`, `= ${A}${V} + ${B}`], {ex: true, need: 'collect', alts: [`2(${a + c}${v}+${b})`]});
  }});

T({id: 'xe-3c', type: 3, needs: ['EQ3'], areas: ['LE'], skel: 'find-the-mistake-two-step-equation', ctx: 'school', style: 'plain', cur: '', marks: 2, tw: ['error'],
  desc: 'someone solves a two-step equation wrongly: find the right answer',
  gen: () => {
    const a = ri(2, 9), x = ri(2, 12), b = ri(2, 30), c = a * x + b, v = pick(['x', 'y', 'n', 't']), V = xeV(v), who = nm(), kind = ri(0, 2);
    const bad = [`${a}${V} = ${c} + ${b} = ${c + b}`, `${V} = ${c} − ${a} − ${b} = ${c - a - b}`, `${V} + ${b} = ${c} − ${a}`][kind];
    const ask = pick([`${who} is solving ${a}${V} + ${b} = ${c} and writes: ${bad}. This is wrong. Solve the equation correctly.`,
      `Here is a line of ${who}'s working for ${a}${V} + ${b} = ${c}: ${bad}. ${who} has made a mistake. What should ${V} be?`,
      `To solve ${a}${V} + ${b} = ${c}, ${who} starts with ${bad}. Find the mistake, then give the correct value of ${V}.`]);
    return W(ask, x, [`Take ${b} from both sides first: ${a}${V} = ${c} − ${b} = ${a * x}`, `${V} = ${a * x} ÷ ${a} = ${x}`], {pre: `${v} = `});
  }});

T({id: 'xe-4a', type: 4, needs: ['EQ6', 'EQ7'], areas: ['LE'], skel: 'unknowns-both-sides-from-story', ctx: 'leisure', style: 'cam', cur: '', marks: 3,
  desc: 'two people have the same total of equal packs and loose items: find how many in a pack',
  gen: () => {
    const x = ri(4, 30), a = ri(4, 9), b = ri(2, a - 2), c = ri(1, 15), d = (a - b) * x + c, [A, B] = two(), V = xeV('n');
    const [pack, item] = pick([['bags', 'marbles'], ['boxes', 'pencils'], ['packets', 'stickers'], ['tubs', 'counters'], ['jars', 'beads'], ['albums', 'photos']]);
    return W(`Some ${pack} all hold the same number of ${item}. ${A} has ${a} ${pack} and ${c} loose ${item}. ${B} has ${b} ${pack} and ${d} loose ${item}. They have the same total. How many ${item} are in each one?`, x,
      [`${a}${V} + ${c} = ${b}${V} + ${d}`, `${a - b}${V} = ${d} − ${c} = ${d - c}`, `${V} = ${d - c} ÷ ${a - b} = ${x}`], {});
  }});

T({id: 'xe-4b', type: 4, needs: ['BR2', 'AL4'], areas: ['LB', 'LN'], skel: 'tickets-expand-and-collect', ctx: 'leisure', style: 'aqa', cur: '', marks: 3,
  desc: 'prices written with x, several of each: expand the brackets and simplify the total',
  gen: () => {
    const m = ri(2, 6), n = ri(2, 6), k = ri(2, 9), V = xeV('x'), less = Math.random() < .5;
    const [place, big, small] = pick([['a cinema', 'adults', 'children'], ['a zoo', 'adults', 'children'], ['a theatre', 'adults', 'students'], ['a museum', 'adults', 'seniors'], ['a fun fair', 'riders', 'watchers'], ['a swimming pool', 'adults', 'children']]);
    const one = {adults: 'an adult', children: 'a child', students: 'a student', seniors: 'a senior', riders: 'a rider', watchers: 'a watcher'};
    const A = m + n, B = less ? -m * k : n * k, e = `${A}x${B < 0 ? '-' : '+'}${Math.abs(B)}`;
    const prices = less ? `A ticket for ${one[big]} costs ${V} dollars. A ticket for ${one[small]} costs ${V} − ${k} dollars.` : `A ticket for ${one[small]} costs ${V} dollars. A ticket for ${one[big]} costs ${V} + ${k} dollars.`;
    return W(`At ${place}, ${prices.replace(/^A/, 'a')} Write a simplified expression for the total cost of ${n} ${big} and ${m} ${small}.`, e,
      [less ? `${n}${V} + ${m}(${V} − ${k})` : `${n}(${V} + ${k}) + ${m}${V}`, less ? `= ${n}${V} + ${m}${V} − ${m * k}` : `= ${n}${V} + ${n * k} + ${m}${V}`, `= ${A}${V} ${B < 0 ? '−' : '+'} ${Math.abs(B)}`], {ex: true, need: 'expand'});
  }});

T({id: 'xe-5a', type: 5, needs: ['EQ7', 'EQ5'], areas: ['LE'], skel: 'perimeter-backwards-to-area', ctx: 'building', style: 'edexcel', cur: '', marks: 5, tw: ['back'],
  desc: 'a rectangle: how much longer than wide, and the perimeter, lead to the area',
  gen: () => {
    let w, d; do { w = ri(3, 12); d = ri(2, 15); } while (w + d > 25);
    const p = 4 * w + 2 * d, l = w + d, V = xeV('w'), times = Math.random() < .35, k = ri(2, 4), w2 = ri(3, 12), p2 = 2 * w2 * (k + 1);
    const s = pick(['A rectangular vegetable plot', 'A rectangular pool', 'A rectangular classroom', 'A rectangular lawn', 'A rectangular stage']);
    if (times) return W(`${s} is ${k} times as long as it is wide. Its perimeter is ${p2} m. Work out its area, in square metres.`, k * w2 * w2,
      [`2(${k}${V} + ${V}) = ${p2}`, `${2 * (k + 1)}${V} = ${p2}, so ${V} = ${w2}`, `Length ${k} × ${w2} = ${k * w2}`, `Area ${k * w2} × ${w2} = ${k * w2 * w2}`], {});
    return W(`${s} is ${d} m longer than it is wide. Its perimeter is ${p} m. Work out its area, in square metres.`, l * w,
      [`2(${V} + ${V} + ${d}) = ${p}`, `4${V} + ${2 * d} = ${p}`, `4${V} = ${p - 2 * d}, so ${V} = ${w}`, `Length ${w} + ${d} = ${l}`, `Area ${l} × ${w} = ${l * w}`], {});
  }});

T({id: 'xe-5b', type: 5, needs: ['EQ10'], areas: ['LE'], skel: 'two-orders-simultaneous', ctx: 'food', style: 'cam', cur: '$', marks: 4,
  desc: 'two orders of the same two things with their totals: find one price',
  gen: () => {
    let x, y, a, b, c, d; do { x = ri(2, 9); y = ri(1, 8); a = ri(2, 5); b = ri(1, 3); c = ri(1, 4); d = ri(2, 5); } while (x === y || a * d === b * c || a * d - b * c < 0 || b === d && a === c);
    const t1 = a * x + b * y, t2 = c * x + d * y, [p, q, one] = pick([['coffees', 'muffins', 'coffee'], ['pizzas', 'drinks', 'pizza'], ['burgers', 'salads', 'burger'], ['pies', 'juices', 'pie'], ['wraps', 'smoothies', 'wrap'], ['sandwiches', 'cakes', 'sandwich']]);
    const it = (n, w) => `${n} ${n === 1 ? (w === 'sandwiches' ? 'sandwich' : w === 'smoothies' ? 'smoothie' : w === 'pies' ? 'pie' : w.slice(0, -1)) : w}`, X = xeV('x'), Y = xeV('y'), cx = v => (v === 1 ? '' : v);
    return W(`${it(a, p)} and ${it(b, q)} cost ${mon(t1, '$')}. ${it(c, p)} and ${it(d, q)} cost ${mon(t2, '$')}. Find the cost of one ${one}.`, x,
      [`${cx(a)}${X} + ${cx(b)}${Y} = ${t1} and ${cx(c)}${X} + ${cx(d)}${Y} = ${t2}`, `Multiply the first by ${d} and the second by ${b}: ${a * d}${X} + ${b * d}${Y} = ${t1 * d}, ${b * c}${X} + ${b * d}${Y} = ${t2 * b}`,
        `Take away: ${cx(a * d - b * c)}${X} = ${t1 * d - t2 * b}`, `${X} = ${x}`], {pre: '$'});
  }});

T({id: 'xe-5c', type: 5, needs: ['EQ7', 'EQ3', 'AL4'], areas: ['LE', 'LN'], skel: 'consecutive-numbers-backwards', ctx: 'school', style: 'ocr', cur: '', marks: 3, tw: ['back'],
  desc: 'three consecutive whole, even or odd numbers with a known total: find the largest or smallest',
  gen: () => {
    const kind = pick(['whole', 'even', 'odd']), step = kind === 'whole' ? 1 : 2, first = kind === 'whole' ? ri(8, 90) : kind === 'even' ? 2 * ri(4, 45) : 2 * ri(4, 45) + 1;
    const total = 3 * first + 3 * step, big = Math.random() < .5, ans = big ? first + 2 * step : first, V = xeV('n');
    const s = pick(['', `${nm()} is thinking of numbers. `, 'A puzzle says: ', `${nm()} writes a list. `, 'On a quiz card: ']);
    return W(`${s}Three consecutive ${kind === 'whole' ? 'whole' : kind} numbers add up to ${total}. Find the ${big ? 'largest' : 'smallest'} of the three.`, ans,
      [`Call them ${V}, ${V} + ${step} and ${V} + ${2 * step}`, `3${V} + ${3 * step} = ${total}`, `3${V} = ${total - 3 * step}, so ${V} = ${first}`, ...(big ? [`Largest: ${first} + ${2 * step} = ${ans}`] : [`Smallest: ${ans}`])], {});
  }});

T({id: 'xe-4c', type: 4, needs: ['AL1', 'AL2', 'EQ7'], areas: ['LN', 'LE'], skel: 'hire-expression-substitute-solve', ctx: 'work', style: 'cam', cur: '$', marks: 5, hub: 'core', tw: ['back'],
  desc: 'hire with a fixed fee and a daily price: write the expression, work out a cost, then find the number of days',
  gen: () => {
    const f = 5 * ri(2, 12), r = pick([6, 8, 9, 12, 15, 20, 25]), n = ri(3, 9); let m; do { m = ri(4, 12); } while (m === n);
    const [shop, thing] = pick([['A hire shop', 'a floor sander'], ['A bike shop', 'a bike'], ['A garden centre', 'a lawnmower'], ['A sports shop', 'a kayak'], ['A music shop', 'a keyboard'], ['A camping shop', 'a tent']]);
    return P(`${shop} hires out ${thing}. It charges a fee of ${mon(f, '$')}, plus ${mon(r, '$')} for each day.`, [
      W(`Write an expression for the cost, in dollars, of hiring for ${xeV('d')} days.`, `${r}d+${f}`, [`${r} for each of ${xeV('d')} days, plus ${f}: ${r}${xeV('d')} + ${f}`], {ex: true, alts: [`${f}+${r}d`], marks: 2}),
      W(`Work out the cost, in dollars, of hiring for ${n} days.`, r * n + f, [`${r} × ${n} = ${r * n}`, `${r * n} + ${f} = ${r * n + f}`], {pre: '$', marks: 1}),
      W(`A customer pays ${mon(r * m + f, '$')}. Work out the number of days.`, m, [`${r}${xeV('d')} + ${f} = ${r * m + f}`, `${r}${xeV('d')} = ${r * m}`, `${r * m} ÷ ${r} = ${m}`], {marks: 2})]);
  }});
