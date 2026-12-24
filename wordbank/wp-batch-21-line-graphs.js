/* BATCH 21 (set 20 in question-sets.md): Straight-line graphs in context. 11 questions, 24 Dec 2026. Guide: word-problems-fill-guide.md.
   The graphs are described in fig: {graph} and drawn by the app. lgL(sx, sy, j, k) is a line that starts j squares up and rises k squares
   for every square across, so every upright grid line meets it on a crossing and every reading is exact.
   Core is types 1 to 3 in a board's style, Extended is 4 and 5. Helpers: var, prefix lg. */
var lgL = (sx, sy, j, k) => { const n = Math.min(8, Math.floor((10 - j) / k)); return {sx, sy, n, c: j * sy, m: k * sy / sx, at: i => j * sy + i * k * sy}; };
var lgFig = (xl, yl, L, lab) => ({graph: {x: [0, L.n * L.sx], y: [0, L.at(L.n)], sx: L.sx, sy: L.sy, xl, yl, lines: [{pts: [[0, L.c], [L.n * L.sx, L.at(L.n)]], ...(lab ? {lab} : {})}]}});
var lgTaxi = () => { let L; do { L = lgL(pick([1, 2, 5]), pick([2, 5, 10]), ri(1, 3), 1); } while (!Number.isInteger(L.m * 2) || L.m < 1 || L.m > 10); return L; };
var lgTank = () => { let L; do { L = lgL(pick([1, 2, 5]), pick([5, 10, 20]), ri(1, 4), 1); } while (!Number.isInteger(L.m)); return L; };
var lgHire = [['a taxi journey', 'Distance (km)', 'km', 'journey'], ['a motorbike taxi ride', 'Distance (km)', 'km', 'ride'], ['a delivery by van', 'Distance (km)', 'km', 'delivery'], ['a water taxi trip', 'Distance (km)', 'km', 'trip'], ['a ride in a horse and cart', 'Distance (km)', 'km', 'ride'], ['a parcel sent by courier', 'Distance (km)', 'km', 'delivery'], ['a ride in a minicab', 'Distance (km)', 'km', 'ride'], ['a tuk-tuk ride', 'Distance (km)', 'km', 'ride'], ['a tow truck call-out', 'Distance (km)', 'km', 'call-out']];

T({id: 'lg-1a', type: 1, needs: ['RG4'], areas: ['LR'], skel: 'read-cost-from-graph', ctx: 'travel', style: 'plain', cur: '$', marks: 1,
  desc: 'read the cost of a journey or a hire from its graph',
  gen: () => {
    const L = lgTaxi(), i = ri(1, L.n - 1), x = i * L.sx;
    if (Math.random() < .6) { const [what, xl, , noun] = pick(lgHire);
      return W(`The graph shows the cost, in dollars ($), of ${what}. Use the graph to find the cost of a ${noun} of ${x} km.`, L.at(i), [`Go up from ${x} km to the line, then across: $${L.at(i)}`], {pre: '$', fig: lgFig(xl, 'Cost ($)', L)}); }
    const [thing] = pick([['a bike'], ['a kayak'], ['a paddle board'], ['a pedal boat']]);
    return W(`The graph shows the cost, in dollars ($), of hiring ${thing}. Use the graph to find the cost of hiring it for ${x} hours.`, L.at(i), [`Go up from ${x} hours to the line, then across: $${L.at(i)}`], {pre: '$', fig: lgFig('Time (hours)', 'Cost ($)', L)});
  }});

T({id: 'lg-2a', type: 2, needs: ['RG4'], areas: ['LR'], skel: 'graph-fixed-charge-or-read-back', ctx: 'travel', style: 'cam', cur: '$', marks: 2,
  desc: 'a taxi graph: the charge before any distance, or the distance for a given cost',
  gen: () => {
    const L = lgTaxi(), i = ri(1, L.n - 1), fixed = Math.random() < .45, [what, xl, , noun] = pick(lgHire), y = L.at(i), x = i * L.sx;
    return fixed ? W(`The graph shows the cost, in dollars ($), of ${what}. There is a fixed charge before any distance is travelled. Write down the fixed charge.`, L.c, [`At 0 km the line is at $${L.c}`], {pre: '$', fig: lgFig(xl, 'Cost ($)', L)})
      : W(`The graph shows the cost, in dollars ($), of ${what}. A ${noun} costs $${y}. How far is it?`, x, [`Go across from $${y} to the line, then down: ${x} km`], {suf: ' km', fig: lgFig(xl, 'Cost ($)', L)});
  }});

T({id: 'lg-2b', type: 2, needs: ['RG4'], areas: ['LR'], skel: 'tank-graph-time-or-amount', ctx: 'measures', style: 'edexcel', cur: '', marks: 2,
  desc: 'a tank that already holds some water is filled: read the time to reach an amount, or the water added',
  gen: () => {
    const L = lgTank(), i = ri(2, L.n), back = Math.random() < .5, V = L.at(i), t = i * L.sx;
    const s = pick(['A water tank', 'A fish pond', 'A paddling pool', 'A water trough', 'A rain barrel', 'A hot tub']);
    return back ? W(`${s} is being filled with a hose. The graph shows the water in it. After how many minutes does it hold ${V} litres?`, t, [`Go across from ${V} to the line, then down: ${t}`], {suf: ' minutes', fig: lgFig('Time (minutes)', 'Water (litres)', L)})
      : W(`${s} is being filled with a hose. The graph shows the water in it. How much water is added in the first ${t} minutes?`, V - L.c, [`At the start: ${L.c} litres. After ${t} minutes: ${V} litres`, `${V} − ${L.c} = ${V - L.c}`], {suf: ' litres', fig: lgFig('Time (minutes)', 'Water (litres)', L)});
  }});

T({id: 'lg-3a', type: 3, needs: ['RG4', 'GR4'], areas: ['LR', 'LG'], skel: 'graph-cost-for-each-km', ctx: 'travel', style: 'aqa', cur: '£', marks: 3,
  desc: 'a taxi graph: the cost for each kilometre, on top of the fixed charge',
  gen: () => {
    const L = lgTaxi(), x = L.n * L.sx, y = L.at(L.n), [what, xl] = pick(lgHire);
    return W(`The graph shows the cost in pounds (£) of ${what}. There is a fixed charge, then a charge for each kilometre. Work out the charge for each kilometre.`, L.m,
      [`Fixed charge (at 0 km): £${L.c}`, `Cost of ${x} km on top of that: ${y} − ${L.c} = ${y - L.c}`, `${y - L.c} ÷ ${x} = ${L.m}, so £${mon(L.m).slice(1)} for each kilometre`], {pre: '£', fig: lgFig(xl, 'Cost (£)', L)});
  }});

T({id: 'lg-3b', type: 3, needs: ['RG3', 'GR4'], areas: ['LR', 'LG'], skel: 'tank-graph-rate', ctx: 'science', style: 'ocr', cur: '', marks: 3,
  desc: 'water in a container that did not start empty: how fast it is filling',
  gen: () => {
    const L = lgTank(), x = L.n * L.sx, y = L.at(L.n), s = pick(['a water tank', 'a fish pond', 'a paddling pool', 'a water trough', 'a rain barrel', 'a tank at a fire station', 'a fish tank', 'a water butt in a garden', 'a tank on a farm']);
    return W(`The graph shows the water in ${s} while it is being filled. Work out how many litres go in each minute.`, L.m,
      [`At the start: ${L.c} litres. After ${x} minutes: ${y} litres`, `${y} − ${L.c} = ${y - L.c}`, `${y - L.c} ÷ ${x} = ${L.m}`], {suf: ' litres', fig: lgFig('Time (minutes)', 'Water (litres)', L)});
  }});

T({id: 'lg-3c', type: 3, needs: ['RG3'], areas: ['LR'], skel: 'distance-time-speed-per-hour', ctx: 'sport', style: 'plain', cur: '', marks: 3, tw: ['convert'],
  desc: 'distance against minutes: the speed in kilometres per hour',
  gen: () => {
    let sx, sy, k, n, v; do { sx = pick([2, 3, 4, 5, 6, 10, 12, 15, 20, 30]); sy = pick([1, 2, 4, 5, 10]); k = pick([1, 2]); n = ri(4, Math.min(8, 10 / k)); v = k * sy * 60 / sx; } while (v < 4 || v > 120 || !Number.isInteger(v));
    const who = v <= 8 ? pick(['a walker', 'a hiker']) : v <= 16 ? pick(['a runner', 'a canoeist']) : v <= 32 ? pick(['a cyclist', 'a skier']) : v <= 60 ? pick(['a car', 'a bus']) : pick(['a car', 'a train']);
    const x = n * sx, y = n * k * sy;
    return W(`The graph shows the journey of ${who} travelling at a steady speed. Work out the speed in kilometres per hour (km/h).`, v,
      [`${y} km in ${x} minutes`, `In 1 square across, ${sx} minutes, the distance is ${k * sy} km`, `${60 / sx} lots of ${sx} minutes make an hour: ${60 / sx} × ${k * sy} = ${v}`], {fig: {graph: {x: [0, x], y: [0, y], sx, sy, xl: 'Time (minutes)', yl: 'Distance (km)', lines: [{pts: [[0, 0], [x, y]]}]}}});
  }});

T({id: 'lg-4a', type: 4, needs: ['RG4', 'GR4'], areas: ['LR', 'LG'], skel: 'graph-cost-beyond-the-grid', ctx: 'travel', style: 'edexcel', cur: '£', marks: 4,
  desc: 'a journey too long for the graph: find the rule and use it',
  gen: () => {
    const L = lgTaxi(), x = L.n * L.sx, y = L.at(L.n), far = Math.ceil(x * pick([2, 3, 4]) / 10) * 10 + pick([0, 10, 20]), cost = L.c + L.m * far, [what, xl, , noun] = pick(lgHire);
    return W(`The graph shows the cost in pounds (£) of ${what}. The charge carries on in the same way. Work out the cost of a ${noun} of ${far} km.`, cost,
      [`Fixed charge: £${L.c}`, `Each km: (${y} − ${L.c}) ÷ ${x} = £${mon(L.m).slice(1)}`, `${far} × ${L.m} = ${far * L.m}`, `${L.c} + ${far * L.m} = ${cost}`], {pre: '£', fig: lgFig(xl, 'Cost (£)', L)});
  }});

T({id: 'lg-4b', type: 4, needs: ['RG4'], areas: ['LR'], skel: 'two-plans-on-one-graph', ctx: 'money', style: 'cam', cur: '$', marks: 4,
  desc: 'two price plans on one graph: which is cheaper for a given use and by how much, or where they cost the same',
  gen: () => {
    let sy, jA, jB, kA, kB, cross, n; do { sy = pick([2, 5]); jA = ri(0, 2); jB = ri(3, 5); kA = 2; kB = 1; cross = jB - jA; n = Math.min(8, Math.floor((10 - jA) / kA), 10 - jB); } while (cross < 1 || cross >= n);
    const [what, xl, unit, sx] = pick([['two phone plans', 'Calls (minutes)', 'minutes', 50], ['two gym plans', 'Visits', 'visits', 2], ['two car park tickets', 'Time (hours)', 'hours', 1], ['two streaming plans', 'Films', 'films', 2], ['two printing services', 'Posters', 'posters', 10]]);
    const at = (j, k, i) => (j + k * i) * sy, line = (j, k, lab) => ({pts: [[0, j * sy], [n * sx, at(j, k, n)]], lab});
    const fig = {graph: {x: [0, n * sx], y: [0, Math.max(at(jA, kA, n), at(jB, kB, n))], sx, sy, xl, yl: 'Cost ($)', lines: [line(jA, kA, 'A'), line(jB, kB, 'B')]}};
    if (Math.random() < .35) return W(`The graph shows the costs, in dollars ($), of ${what}, A and B. For how many ${unit} do the two cost the same?`, cross * sx,
      [`The lines cross at ${cross * sx} ${unit}, where both cost $${at(jA, kA, cross)}`], {fig});
    let i; do { i = ri(1, n); } while (i === cross);
    const a = at(jA, kA, i), b = at(jB, kB, i);
    return W(`The graph shows the costs, in dollars ($), of ${what}, A and B. For ${i * sx} ${unit}, which is cheaper, and how much is saved by choosing it?`, Math.abs(a - b),
      [`A costs $${a}, B costs $${b}`, `${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}`, `${a < b ? 'A' : 'B'} is cheaper`], {pre: '$', pick: {opts: ['A', 'B'], a: a < b ? 'A' : 'B'}, fig});
  }});

T({id: 'lg-4c', type: 4, needs: ['RG4', 'GR5', 'FO2'], areas: ['LR', 'LG', 'LF'], skel: 'formula-from-a-graph', ctx: 'work', style: 'cam', cur: '', marks: 3,
  desc: 'write the formula for the cost from its graph',
  gen: () => {
    const L = lgTaxi(), trade = Math.random() < .5;
    const [who, xl, v, per] = trade ? pick([['a plumber', 'Time (hours)', 'h', 'hours'], ['an electrician', 'Time (hours)', 'h', 'hours'], ['a painter', 'Time (days)', 'd', 'days'], ['a tutor', 'Lessons', 'n', 'lessons'], ['a gardener', 'Time (hours)', 'h', 'hours'], ['a music teacher', 'Lessons', 'n', 'lessons']])
      : pick([['a taxi journey', 'Distance (km)', 'd', 'kilometres'], ['a delivery', 'Distance (km)', 'd', 'kilometres'], ['a car hire', 'Time (days)', 'd', 'days']]);
    const ans = `${L.m === 1 ? '' : L.m}${v}+${L.c}`;
    return W(`The graph shows the cost, _C_ dollars, of ${trade ? `hiring ${who}` : who} for _${v}_ ${per}. Write a formula for _C_ in terms of _${v}_.`, ans,
      [`The line starts at ${L.c}`, `Across ${L.n * L.sx}, up ${L.at(L.n) - L.c}: ${L.at(L.n) - L.c} ÷ ${L.n * L.sx} = ${L.m} for each one`, `_C_ = ${L.m === 1 ? '' : L.m}_${v}_ + ${L.c}`], {ex: true, pre: 'C = ', alts: [`${L.c}+${L.m === 1 ? '' : L.m}${v}`], fig: lgFig(xl, 'Cost ($)', L)});
  }});

T({id: 'lg-5a', type: 5, needs: ['GR4', 'GR6', 'FO2'], areas: ['LG', 'LF'], skel: 'two-bills-find-the-rule', ctx: 'work', style: 'aqa', cur: '£', marks: 4, tw: ['back'],
  desc: 'two hire bills for different lengths: find the fixed fee and the daily price, then another bill',
  gen: () => {
    const f = 5 * ri(2, 12), r = pick([6, 8, 9, 12, 15, 20]), a = ri(2, 4), b = a + ri(2, 4), c = ri(b + 1, 12);
    const [thing, per] = pick([['a digger', 'day'], ['a marquee', 'day'], ['a canoe', 'hour'], ['a generator', 'day'], ['a meeting room', 'hour'], ['a trailer', 'day']]);
    const bill = n => f + r * n;
    return W(`The cost of hiring ${thing} is a fixed fee plus the same amount for each ${per}. Hiring for ${a} ${per}s costs £${bill(a)}. Hiring for ${b} ${per}s costs £${bill(b)}. Work out the cost for ${c} ${per}s.`, bill(c),
      [`${b - a} more ${per}s cost ${bill(b)} − ${bill(a)} = ${r * (b - a)}`, `One ${per}: ${r * (b - a)} ÷ ${b - a} = ${r}`, `Fixed fee: ${bill(a)} − ${a} × ${r} = ${f}`, `${f} + ${c} × ${r} = ${bill(c)}`], {pre: '£'});
  }});

T({id: 'lg-3d', type: 3, needs: ['RG4', 'GR4'], areas: ['LR', 'LG'], skel: 'graph-three-part-hire', ctx: 'travel', style: 'ocr', cur: '£', marks: 5, hub: 'core',
  desc: 'a taxi graph in three parts: the fixed charge, a cost read off, then the charge for each kilometre',
  gen: () => {
    const L = lgTaxi(), i = ri(1, L.n - 1), x = i * L.sx, y = L.at(i), end = L.n * L.sx, top = L.at(L.n), [what, xl, , noun] = pick(lgHire);
    return P(`The graph shows the cost in pounds (£) of ${what}.`, [
      W('There is a fixed charge before any distance is travelled. Write down the fixed charge in pounds (£).', L.c, [`At 0 km the line is at £${L.c}`], {pre: '£', marks: 1}),
      W(`Find the cost of a ${noun} of ${x} km, in pounds (£).`, y, [`Go up from ${x} km and across: £${y}`], {pre: '£', marks: 1}),
      W('Work out the charge for each kilometre, in pounds (£).', L.m, [`${top} − ${L.c} = ${top - L.c} for ${end} km`, `${top - L.c} ÷ ${end} = ${L.m}`], {pre: '£', marks: 3})], {fig: lgFig(xl, 'Cost (£)', L)});
  }});
