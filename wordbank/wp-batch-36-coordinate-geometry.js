/* BATCH 36: Coordinate geometry (set 36, 28 Dec 2026). Twelve questions, no calculator.
   The types come from the 0607 catalogue, commonest first: perpendicular bisectors, distances, perpendicular lines, midpoints, then the rest.
   Lengths are whole numbers here: exact lengths (surds) are in set 47. The question with a distance needs Pythagoras, so it waits for it.
   Guide: word-problems-fill-guide.md. Helpers: var, prefix lc. A gradient is [up, across], across above 0. */

var lcM = v => String(v).replace('-', '−'), lcP = p => `(${lcM(p[0])},\u00a0${lcM(p[1])})`, lcA = p => `(${p[0]},${p[1]})`;
var lcBr = v => v < 0 ? `(${lcM(v)})` : String(v);
var lcAdd = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1]], lcSub = (a, b) => [a[0] - b[0], a[1] - b[1]];
var lcSame = (a, b) => a[0] === b[0] && a[1] === b[1];
var lcWay = (d, i) => `${Math.abs(d)} ${i ? (d > 0 ? 'up' : 'down') : (d > 0 ? 'right' : 'left')}`;
var lcMove = d => [d[0] && lcWay(d[0], 0), d[1] && lcWay(d[1], 1)].filter(Boolean).join(' and ');
var lcG = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d < 0 ? [-n + 0, -d] : [n, d]; }, lcOf = (A, B) => lcG(B[1] - A[1], B[0] - A[0]), lcPerp = m => lcG(-m[1], m[0]);
var lcGT = m => m[1] === 1 ? lcM(m[0]) : `${m[0] < 0 ? '−' : ''}{${Math.abs(m[0])}/${m[1]}}`;                                        // a gradient in the text
var lcX = m => m[1] === 1 ? (Math.abs(m[0]) === 1 ? (m[0] < 0 ? '−' : '') : lcM(m[0])) + '_x_' : lcGT(m) + '_x_';
var lcC = c => c ? ` ${c < 0 ? '−' : '+'} ${Math.abs(c)}` : '';
var lcEq = (m, c) => `_y_ = ${lcX(m)}${lcC(c)}`.replace(/ /g, '\u00a0');                                                                                         // an equation in the text
var lcTyped = (m, c) => { const n = Math.abs(m[0]), s = m[0] < 0 ? '-' : '', e = c ? (c < 0 ? '-' : '+') + Math.abs(c) : ''; return `y=${s}${n === 1 ? '' : n}x${m[1] > 1 ? '/' + m[1] : ''}${e}`; };
// the last line of the working: a fraction gradient is also written the way the app shows a typed answer, 3x/2
var lcEnd = (m, c) => m[1] === 1 ? lcEq(m, c) : `${lcEq(m, c)}, which is the same as _y_ = ${m[0] < 0 ? '−' : ''}${Math.abs(m[0]) === 1 ? '' : Math.abs(m[0])}_x_/${m[1]}${lcC(c)}`;
var lcCut = (m, P_) => P_[1] - m[0] * P_[0] / m[1];                                                                                       // c, for gradient m through a point
var lcVec = (m, k) => [m[1] * k, m[0] * k];
// "Gradient of AB: (5 − 1) ÷ (4 − 2) = 2"
var lcGrad = (A, B, n) => `Gradient of ${n}: (${lcM(B[1])} − ${lcBr(A[1])}) ÷ (${lcM(B[0])} − ${lcBr(A[0])}) = ${lcM(B[1] - A[1])} ÷ ${lcBr(B[0] - A[0])} = ${lcGT(lcOf(A, B))}`;
var lcPut = (m, P_, c) => !P_[0] ? `${lcP(P_)} is on the _y_-axis, so _c_ = ${lcM(c)}` : `Put in ${lcP(P_)}: ${lcM(P_[1])} = ${lcGT(m)} × ${lcBr(P_[0])} + _c_, so _c_ = ${lcM(c)}`;
// a grid just big enough for some points, axes included; null when it would be over 14 squares either way
var lcFit = P_ => { const r = i => { const v = P_.map(p => p[i]).concat(0); return [Math.min(Math.floor(Math.min(...v)) - 1, -1), Math.max(Math.ceil(Math.max(...v)) + 1, 1)]; }, x = r(0), y = r(1); return x[1] - x[0] > 14 || y[1] - y[0] > 14 ? null : {x, y}; };
var lcSeg = P_ => P_.slice(1).map((b, i) => ({a: P_[i], b, seg: true})), lcPts = (P_, L) => P_.map((p, i) => ({p, lab: L[i]}));
var lcLine = (m, c) => m[1] === 1 ? {m: m[0], c} : {m: m[0] / m[1], c};
// notes for a typed answer, by what is typed: leaves out the right answer, anything not whole, and repeats
var lcNotes = (right, list) => { const o = {}; for (const [p, why] of list) { const k = Array.isArray(p) ? p.join() : String(p); if ((Array.isArray(p) ? p : [p]).every(v => Number.isInteger(v)) && k !== (Array.isArray(right) ? right.join() : String(right)) && !(k in o)) o[k] = why; } return o; };
// notes for a wrong equation: [gradient, a point it goes through, the mistake]
var lcWrong = (m, c, list) => { const got = new Set([lcTyped(m, c)]), out = []; for (const [g, P_, why] of list) { const k = lcCut(g, P_); if (!Number.isInteger(k)) continue; const t = lcTyped(g, k); if (!got.has(t)) { got.add(t); out.push([t, why]); } } return out; };

// Level 1: halfway between two places on a map.
T({id: 'lc-1a', type: 1, needs: ['CG2'], areas: ['LC'], skel: 'midpoint-of-two-places', ctx: 'travel', style: 'cam', cur: '', marks: 2,
  desc: 'two places marked on a map: the coordinates of the place halfway between them',
  gen: () => {
    const [a, b, mid] = pick([['a school', 'a library', 'bus stop'], ['a café', 'a museum', 'fountain'], ['a campsite', 'a lake', 'water tap'], ['a harbour', 'an island', 'buoy'], ['a castle', 'a bridge', 'signpost'], ['a hotel', 'a beach', 'kiosk'], ['a farm', 'a windmill', 'gate']]);
    for (;;) {
      const A = [ri(-5, 5), ri(-5, 5)], B = [ri(-5, 5), ri(-5, 5)], d = lcSub(B, A); if (d[0] % 2 || d[1] % 2 || !d[0] || !d[1] || Math.abs(d[0]) + Math.abs(d[1]) < 6) continue;
      const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], half = 'That is half the distance between them. Start at A and move that far, or add the two numbers and halve.', S = {pts: lcPts([A, B], 'AB'), lines: lcSeg([A, B])};
      return W(`The map shows ${a} at A and ${b} at B. A ${mid} is exactly halfway between them. Write down the coordinates of the ${mid}.`, lcA(M),
        [`A is ${lcP(A)} and B is ${lcP(B)}`, `_x_: (${lcM(A[0])} + ${lcBr(B[0])}) ÷ 2 = ${lcM(M[0])}`, `_y_: (${lcM(A[1])} + ${lcBr(B[1])}) ÷ 2 = ${lcM(M[1])}`, `Halfway is ${lcP(M)}`],
        {kind: 'pair', fig: {grid: S}, sol: {grid: {...S, pts: [...S.pts, {p: M, lab: 'M'}]}}, notes: lcNotes(M, [[[d[0] / 2, d[1] / 2], half], [[-d[0] / 2, -d[1] / 2], half], [[A[0] + B[0], A[1] + B[1]], 'Halve both numbers as well.']])});
    }
  }});

// Level 1: the last corner of a shape, tapped on the grid.
T({id: 'lc-1b', type: 1, needs: ['CG1'], areas: ['LC'], skel: 'fourth-corner-of-a-shape', ctx: 'building', style: 'aqa', cur: '', marks: 2,
  desc: 'three corners of a rectangle, square or kite are marked: tap the fourth',
  gen: () => {
    const kind = pick(['rectangle', 'rectangle', 'square', 'kite', 'kite']);
    for (;;) {
      let P_;
      if (kind === 'rectangle') { const x = ri(-5, 3), y = ri(-5, 3), w = ri(2, 8), h = ri(2, 8); if (w === h) continue; P_ = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
      else if (kind === 'square') { const a = ri(1, 4), b = pick([-3, -2, -1, 1, 2, 3]), A = [ri(-5, 5), ri(-5, 5)]; P_ = [A, [A[0] + a, A[1] + b], [A[0] + a - b, A[1] + b + a], [A[0] - b, A[1] + a]]; }
      else { const x = ri(-3, 3), top = ri(1, 5), w = ri(1, 4), h1 = ri(1, 4), h2 = ri(2, 7); if (h1 === h2) continue; P_ = [[x, top], [x + w, top - h1], [x, top - h1 - h2], [x - w, top - h1]]; if (Math.random() < .5) P_ = P_.map(([a, b]) => [b, a]); }
      if (kind === 'kite') { if (Math.random() < .5) P_ = [P_[2], P_[1], P_[0], P_[3]]; if (Math.random() < .5) P_ = [P_[0], P_[3], P_[2], P_[1]]; } else { const s = ri(0, 3); P_ = P_.slice(s).concat(P_.slice(0, s)); if (Math.random() < .5) P_ = [P_[0], P_[3], P_[2], P_[1]]; }
      if (!P_.every(p => Math.abs(p[0]) <= 5 && Math.abs(p[1]) <= 5)) continue;
      const [A, B, C, D] = P_, thing = pick(kind === 'kite' ? ['badge', 'flower bed', 'logo', 'window', 'mosaic tile'] : ['garden pond', 'stage', 'sandpit', 'vegetable patch', 'swimming pool', 'patio']), step = lcSub(C, B);
      const order = 'Go round the shape in order: A, B, C, then D.', on = p => Math.abs(p[0]) <= 5 && Math.abs(p[1]) <= 5, seen = new Set([D.join()]);
      const pnotes = [[lcSub(lcAdd(A, B), C), order], [lcSub(lcAdd(B, C), A), order], [lcSub(lcAdd(A, C), B), 'That makes a parallelogram. In a kite, B and D are the same distance from the line AC, on opposite sides.']].filter(([p]) => on(p) && ![A, B, C].some(q_ => lcSame(p, q_)) && !seen.has(p.join()) && seen.add(p.join())).map(([p, n]) => [p.join(), n]);
      const up = A[0] === C[0], far = up ? B[0] - A[0] : B[1] - A[1], side = n => `${Math.abs(n)} square${Math.abs(n) > 1 ? 's' : ''} ${up ? (n > 0 ? 'to the right of' : 'to the left of') : (n > 0 ? 'above' : 'below')}`;
      const steps = kind === 'kite' ? [`AC is the line of symmetry, and B is ${side(far)} it`, `D is the same distance on the other side, ${side(-far)} it: ${lcP(D)}`]
        : [`From B to C is ${lcMove(step)}`, `From A to D is the same move: ${lcP(A)} goes to ${lcP(D)}`];
      return W(`The plan of a ${thing} is a ${kind} ABCD. ${kind === 'kite' ? 'AC is its line of symmetry. ' : ''}Corners A, B and C are marked. Tap the grid to mark corner D.`, D.join(), steps,
        {kind: 'plot', fig: {grid: {pts: lcPts([A, B, C], 'ABC'), lines: lcSeg([A, B, C]), after: [{p: P_, lab: ['', '', '', 'D'], img: true}]}}, pnotes, aTxt: `D ${lcP(D)}`});
    }
  }});

// Level 2: one end and the middle are known, so go on past the middle.
T({id: 'lc-2a', type: 2, needs: ['CG3'], areas: ['LC'], skel: 'other-end-from-the-middle', ctx: 'building', style: 'edexcel', cur: '', marks: 2, tw: ['back'],
  desc: 'one end and the middle of something straight: the coordinates of the other end',
  gen: () => {
    for (;;) {
      const A = [ri(-8, 8), ri(-8, 8)], d = [ri(-6, 6), ri(-6, 6)], M = lcAdd(A, d), B = lcAdd(M, d), g = lcFit([A, M, B]); if (!d[0] || !d[1] || Math.abs(d[0]) + Math.abs(d[1]) < 3 || !g || B.some(v => Math.abs(v) > 12)) continue;
      const a = lcP(A), m = lcP(M), say = pick([`AB is a diameter of a round pond. A is ${a} and the centre of the pond is M ${m}. Work out the coordinates of B.`, `A straight fence goes from A ${a} to B. Its gate, M ${m}, is exactly halfway along. Work out the coordinates of B.`,
        `A straight road goes from village A ${a} to village B. A petrol station is halfway, at M ${m}. Work out the coordinates of B.`, `On a plan, a seesaw turns about its middle, M ${m}. One end is at A ${a}. Work out the coordinates of the other end, B.`,
        `A swimmer goes straight across a lake from A ${a} to B. Halfway, the swimmer passes a buoy at M ${m}. Work out the coordinates of B.`, `On a plan, a straight hedge goes from A ${a} to B. A bird bath, M ${m}, is halfway along it. Work out the coordinates of B.`]);
      return W(say, lcA(B), [`From A to M is ${lcMove(d)}`, `Do the same again from M: B is ${lcP(B)}`],
        {kind: 'pair', sol: {grid: {...g, pts: lcPts([A, M, B], 'AMB'), lines: lcSeg([A, B])}},
          notes: lcNotes(B, [[[(A[0] + M[0]) / 2, (A[1] + M[1]) / 2], 'That is halfway from A to M. M is the middle, and B is on the other side of it.'], [d, 'That is the move from A to M. Make the same move again, starting from M.'], [lcAdd(A, d, -1), 'That goes the wrong way from A. Go from A to M, then on past M.'], [[A[0] + M[0], A[1] + M[1]], 'Don\'t add the two points. Find the move from A to M, then make it again from M.']])});
    }
  }});

// Level 2: a point on a line, with one coordinate missing. The line is drawn, but the point is off the picture, so the equation is needed.
T({id: 'lc-2b', type: 2, needs: ['CG4'], areas: ['LC'], skel: 'missing-coordinate-on-a-line', ctx: 'science', style: 'ocr', cur: '', marks: 2, neg: true,
  desc: 'something travels along a line with a given equation: the missing coordinate of a point on it',
  gen: () => {
    for (;;) { const m = pick([2, 3, 4, 5, -1, -2, -3]), c = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), x = pick([-1, 1]) * ri(2, 12); if (Math.abs(m * x + c) > 5) return lcOnLine(m, c, x); }
  }});
var lcOnLine = (m, c, x) => {
  const g = [m, 1], eq = lcEq(g, c), findX = Math.random() < .5, y = m * x + c, k = findX ? x : y, pt = findX ? `(_k_, ${lcM(y)})` : `(${lcM(x)}, _k_)`;
  const say = pick([`A ship follows the line ${eq} on a radar screen. It passes a buoy at the point ${pt}, off the edge of the screen. Work out the value of _k_.`, `A laser beam travels along the line ${eq}. It hits a mirror at the point ${pt}, off the edge of the diagram. Work out the value of _k_.`,
    `A straight tram track follows the line ${eq} on a map. There is a tram stop at the point ${pt}, off the edge of the map. Work out the value of _k_.`, `A rocket in a computer game flies along the line ${eq}. It hits a target at the point ${pt}, off the edge of the grid. Work out the value of _k_.`,
    `A water pipe follows the line ${eq} on a plan. It has a tap at the point ${pt}, off the edge of the plan. Work out the value of _k_.`]);
  const mul = Math.abs(m) === 1 ? '' : `${lcM(m)} × `, times = m === -1 ? `−${lcBr(x)}` : `${mul}${lcBr(x)}`;
  const steps = findX ? [`_k_ is the _x_ value, and ${lcM(y)} is the _y_ value`, `${lcM(y)} = ${lcX(g).replace('_x_', '_k_')}${lcC(c)}`, `${lcM(y - c)} = ${lcX(g).replace('_x_', '_k_')}`, `_k_ = ${lcM(x)}`] : [`_k_ is the _y_ value when _x_ = ${lcM(x)}`, `_k_ = ${times}${lcC(c)}`, ...(m === -1 ? [] : [`_k_ = ${lcM(m * x)}${lcC(c)}`]), `_k_ = ${lcM(y)}`];
  return W(say, k, steps, {pre: 'k = ', fig: {grid: {lines: [{m, c}]}},
    notes: lcNotes(k, findX ? [[m * y + c, `That puts ${lcM(y)} in place of _x_. Here ${lcM(y)} is the _y_ value.`], [y - c, `That is ${lcX(g).replace('_x_', '_k_')}. Now divide by ${lcM(m)}.`], [(y + c) / m, c > 0 ? `Take away the ${c}, because the line adds it.` : `Add the ${-c}, because the line takes it away.`]]
      : [[(x - c) / m, `That puts ${lcM(x)} in place of _y_. Here ${lcM(x)} is the _x_ value.`], [m * x, `Now ${c > 0 ? `add ${c}` : `take away ${-c}`}.`], [m * x - c, `Check the last step: the line ${c > 0 ? `adds ${c}` : `takes away ${-c}`}.`], [-m * x + c, 'Check the signs when you multiply.']])});
};

// Level 3: a straight-line distance on a map with a scale, or how much longer the way round is.
T({id: 'lc-3a', type: 3, needs: ['CG6', 'PY2'], areas: ['LC', 'GY'], skel: 'distance-on-a-map-with-a-scale', ctx: 'travel', style: 'cam', cur: '', marks: 3,
  desc: 'two points on a map with a scale: the straight-line distance, or how much further it is along the roads',
  gen: () => {
    const [places, who, goes, u, scales, other, drives] = pick([['two towns', 'drone', 'flies', 'km', [2, 3, 5], 'van', 'drives'], ['two hospitals', 'helicopter', 'flies', 'km', [2, 4, 5], 'ambulance', 'drives'], ['two harbours', 'ferry', 'sails', 'km', [2, 3, 4], 'car', 'drives'], ['two rooftops', 'pigeon', 'flies', 'm', [20, 50, 100]], ['two ski huts', 'cable car', 'travels', 'm', [100, 200]]]);
    for (;;) {
      const [a, b, h] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]), round = u === 'km' && Math.random() < .5, s = round ? 1 : pick(scales), sx = pick([-1, 1]), sy = pick([-1, 1]), A = [ri(-6, 6), ri(-6, 6)], B = [A[0] + sx * a, A[1] + sy * b]; if (B.some(v => Math.abs(v) > 6)) continue;
      const start = `The map shows ${places}, A and B. Each square is ${s} ${u} wide. A ${who} ${goes} in a straight line from A to B.`, sq = a * a + b * b, ans = round ? (a + b - h) * s : h * s;
      const steps = [`Across ${a} squares, ${sy > 0 ? 'up' : 'down'} ${b} squares`, `${a}² + ${b}² = ${a * a} + ${b * b} = ${sq}`, ...(round ? [`√${sq} = ${h} km`] : [`√${sq} = ${h} squares`, `${h} × ${s} = ${h * s} ${u}`])];
      return W(round ? `${start} ${other === 'ambulance' ? 'An' : 'A'} ${other} ${drives} due ${sx > 0 ? 'east' : 'west'}, then due ${sy > 0 ? 'north' : 'south'}, from A to B. Work out how much further the ${other} travels.` : `${start} Work out how far the ${who} ${goes}.`, ans,
        round ? [...steps, `The ${other}: ${a} + ${b} = ${a + b} km`, `${(a + b) * s} − ${h * s} = ${ans} ${u}`] : steps,
        {suf: ' ' + u, fig: {grid: {x: [-6, 6], y: [-6, 6], pts: lcPts([A, B], 'AB'), lines: lcSeg([A, B])}},
          wrongs: miss(ans, round ? [[h * s, `That is how far the ${who} goes. How much further is the ${other}'s way?`], [(a + b) * s, `That is how far the ${other} goes. Take away the ${who}'s distance.`]]
            : [[h, `That is in squares. Each square is ${s} ${u}.`], [(a + b) * s, 'That goes across and then up or down. The straight line is shorter: use Pythagoras.'], [sq, 'Take the square root, then use the scale.'], [sq * s, 'Take the square root before you use the scale.']])});
    }
  }});

// Level 3: the area of a triangle on a plan, then its cost, or how many bags.
T({id: 'lc-3b', type: 3, needs: ['CG5', 'PA8'], areas: ['LC', 'GP'], skel: 'triangle-on-a-plan-then-cost-or-bags', ctx: 'building', style: 'edexcel', cur: '£', marks: 3,
  desc: 'a triangle on a plan with one level or upright side: its area, then the cost of covering it or the number of bags needed',
  gen: () => {
    const [thing, stuff, costs, one, bag, covers] = pick([['flower bed', 'Bark', [3, 4, 5], 'bag', 'compost', [3, 4, 5, 6]], ['lawn', 'Turf', [4, 5, 6, 8], 'box', 'grass seed', [4, 5, 7, 8]], ['patio', 'Paving', [20, 25, 30], 'bag', 'sand', [2, 3, 4]], ['sail', 'Cloth', [6, 9, 12], 'tin', 'waterproof spray', [3, 4, 5]], ['play area', 'Rubber matting', [15, 20, 30], 'bag', 'wood chips', [2, 3, 4]], ['wall', 'Wallpaper', [3, 5, 6], 'tin', 'paint', [4, 6, 7, 9]]]);
    for (;;) {
      const w = ri(3, 9), h = ri(3, 9), o = ri(-1, w + 1), x = ri(-5, 5), y = ri(-5, 5), turn = Math.random() < .5, s = pick([1, -1]); if (w * h % 2) continue;
      let P_ = [[x, y], [x + w, y], [x + o, y + s * h]]; if (turn) P_ = P_.map(([a, b]) => [b, a]); if (!P_.every(p => Math.abs(p[0]) <= 5 && Math.abs(p[1]) <= 5)) continue;
      const A = w * h / 2, bags = Math.random() < .4, c = pick(bags ? covers : costs); if (A < 6 || bags && (A % c === 0 || A < 2 * c)) continue;
      const need = Math.ceil(A / c), start = `The plan shows a triangular ${thing} ABC. Each square is 1 m wide.`, steps = [`The base AB is ${w} m, and the height to C is ${h} m`, `${w} × ${h} ÷ 2 = ${A} m²`];
      if (bags) { const many = one === 'box' ? 'boxes' : one + 's';
        return W(`${start} One ${one} of ${bag} covers ${c} m². Work out how many ${many} are needed to cover the ${thing}.`, need, [...steps, `${A} ÷ ${c} = ${need - 1} remainder ${A % c}`, `${need - 1} ${many} is not enough, so ${need}`],
          {fig: {grid: {shapes: [{p: P_, lab: ['A', 'B', 'C']}]}}, wrongs: miss(need, [[need - 1, `${need - 1} ${many} would leave some of it uncovered. Round up.`], [Math.ceil(w * h / c), 'A triangle is half of base × height.'], [A, `That is the area. Each ${one} covers ${c} m².`]])}); }
      return W(`${start} ${stuff} costs £${c} for each square metre. Work out the total cost of the ${stuff.toLowerCase()} for this ${thing}.`, A * c, [...steps, `${A} × ${c} = £${A * c}`],
        {pre: '£', fig: {grid: {shapes: [{p: P_, lab: ['A', 'B', 'C']}]}}, wrongs: miss(A * c, [[w * h * c, 'A triangle is half of base × height.'], [A, 'That is the area. Now work out the cost.'], [(w + h) * c, 'Covering it needs the area: base × height ÷ 2.']])});
    }
  }});

// Level 3, in parts, Core: a parallelogram. Its last corner, where its diagonals cross, and a gradient.
T({id: 'lc-3c', type: 3, needs: ['CG1', 'CG2', 'GR4'], areas: ['LC', 'LG'], skel: 'parallelogram-corner-diagonals-gradient', ctx: 'building', style: 'aqa', cur: '', marks: 5, neg: true,
  desc: 'three corners of a parallelogram on a plan: the fourth, where the diagonals cross, and the gradient of a side',
  gen: () => {
    for (;;) {
      const m = pick([1, 2, 3, -1, -2, -3]), t = pick([1, 2, -1, -2]), u = [t, m * t], v = [ri(-5, 5), ri(-5, 5)], A = [ri(-5, 5), ri(-5, 5)], B = lcAdd(A, u), C = lcAdd(B, v), D = lcAdd(A, v), P_ = [A, B, C, D], cross = u[0] * v[1] - u[1] * v[0];
      if (!P_.every(p => Math.abs(p[0]) <= 5 && Math.abs(p[1]) <= 5) || Math.abs(cross) < 8 || !(u[0] * v[0] + u[1] * v[1]) || !v[0] || (A[0] + C[0]) % 2 || (A[1] + C[1]) % 2) continue;
      if (Math.abs(u[0] * v[0] + u[1] * v[1]) > .85 * Math.hypot(...u) * Math.hypot(...v)) continue;                 // not too thin
      const E = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], order = 'Go round the shape in order: A, B, C, then D.', shown = {grid: {pts: lcPts([A, B, C], 'ABC'), lines: lcSeg([A, B, C])}}, all = {grid: {shapes: [{p: P_, lab: ['A', 'B', 'C', 'D']}], pts: [{p: E}], lines: [...lcSeg([A, C]), ...lcSeg([B, D])]}};
      const [stem, mid, side] = pick([['The plan of a park is a parallelogram ABCD. Corners A, B and C are marked on the grid.', 'A fountain stands where the diagonals AC and BD cross. Work out the coordinates of the fountain.', 'A path runs along the side AB. Work out its gradient.'],
        ['A car park has four corners, A, B, C and D. ABCD is a parallelogram. The grid shows A, B and C.', 'A lamp post is put where the diagonals AC and BD cross. Work out the coordinates of the lamp post.', 'Work out the gradient of the side AB.'],
        ['A courtyard ABCD is in the shape of a parallelogram. Three of its corners are shown on the grid.', 'A statue is placed where the diagonals AC and BD meet. Work out the coordinates of the statue.', 'A wall is built along the side AB. Work out the gradient of the line AB.'],
        ['A designer draws a parallelogram ABCD for a logo. The first three corners are on the grid.', 'A star goes where the diagonals AC and BD cross. Work out the coordinates of the star.', 'Work out the gradient of AB.']]);
      return P(stem, [
        W('Write down the coordinates of D.', lcA(D), [`From B to C is ${lcMove(v)}`, `From A to D is the same move: D is ${lcP(D)}`], {kind: 'pair', marks: 1, notes: lcNotes(D, [[lcSub(lcAdd(A, B), C), order], [lcSub(lcAdd(B, C), A), order]])}),
        W(mid, lcA(E), ['The diagonals cross at the midpoint of AC', `_x_: (${lcM(A[0])} + ${lcBr(C[0])}) ÷ 2 = ${lcM(E[0])}, _y_: (${lcM(A[1])} + ${lcBr(C[1])}) ÷ 2 = ${lcM(E[1])}`, `They cross at ${lcP(E)}`],
          {kind: 'pair', marks: 2, sol: all, notes: lcNotes(E, [[[(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], 'That is the middle of the side AB. The diagonals join opposite corners.'], [[(C[0] - A[0]) / 2, (C[1] - A[1]) / 2], 'That is half the move from A to C. Start at A, then make that move.'], [[A[0] + C[0], A[1] + C[1]], 'Halve both numbers as well.']])}),
        W(side, m, [`From A to B is ${lcMove(u)}`, `Gradient: ${lcM(u[1])} ÷ ${lcBr(u[0])} = ${lcM(m)}`], {marks: 2, notes: {...lcNotes(m, [[-m, m > 0 ? 'Going from left to right, the line goes up, so the gradient is positive.' : 'Going from left to right, the line goes down, so the gradient is negative.'], [u[1], 'That is only the change in _y_. Divide it by the change in _x_.']]), ...(Math.abs(m) > 1 ? {[`${m < 0 ? '-' : ''}1/${Math.abs(m)}`]: 'That is upside down. Gradient is the change in _y_ ÷ the change in _x_.'} : {})}})],
        {fig: shown});
    }
  }});

// Two points whose perpendicular bisector (or a perpendicular through an end) has a whole-number y-intercept.
var lcSlopes = [[1, 1], [-1, 1], [2, 1], [-2, 1], [3, 1], [-3, 1], [1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [-2, 3], [3, 2], [-3, 2]];
var lcBis = () => { for (;;) { const m = pick(lcSlopes), p = lcPerp(m), M = [ri(-6, 6), ri(-6, 6)], d = lcVec(m, pick([1, 2, 3, -1, -2, -3])), A = lcSub(M, d), B = lcAdd(M, d), c = lcCut(p, M); if (Number.isInteger(c) && Math.abs(c) <= 12 && [...A, ...B].every(v => Math.abs(v) <= 9) && Math.abs(d[0]) + Math.abs(d[1]) >= 3) return {m, p, M, A, B, c}; } };
var lcBisSteps = S => [`Midpoint of AB: ((${lcM(S.A[0])} + ${lcBr(S.B[0])}) ÷ 2, (${lcM(S.A[1])} + ${lcBr(S.B[1])}) ÷ 2) = ${lcP(S.M)}`, lcGrad(S.A, S.B, 'AB'), `Perpendicular gradient: ${lcGT(S.p)}`, lcPut(S.p, S.M, S.c), lcEq(S.p, S.c)];
var lcFlip = m => lcG(m[1], m[0]), lcNeg = m => [-m[0], m[1]];

// Level 4, Extended: the commonest question of all, the equation of a perpendicular bisector.
T({id: 'lc-4a', type: 4, needs: ['CG9'], areas: ['LC'], skel: 'equation-of-a-perpendicular-bisector', ctx: 'building', style: 'cam', cur: '', marks: 5,
  desc: 'two places on a plan, and something straight that is the perpendicular bisector of the line joining them: its equation',
  gen: () => {
    for (;;) {
      const S = lcBis(), {m, p, M, A, B, c} = S, g = lcFit([A, B, M]); if (!g) continue;
      const a = lcP(A), b = lcP(B), end = 'Give your answer in the form _y_\u00a0=\u00a0_mx_\u00a0+\u00a0_c_.';
      const say = pick([`Two lamp posts are at A ${a} and B ${b} on a plan. A path is the perpendicular bisector of AB. Find the equation of the path.`, `On a map, two villages are at A ${a} and B ${b}. The border between them is the perpendicular bisector of AB. Find the equation of the border.`,
        `Two trees are at A ${a} and B ${b} on the plan of a garden. A hedge is planted along the perpendicular bisector of AB. Find the equation of the hedge.`, `A designer joins A ${a} to B ${b}. The line of symmetry of the design is the perpendicular bisector of AB. Find the equation of the line of symmetry.`,
        `Two goalposts are at A ${a} and B ${b} on a plan. A white line is painted along the perpendicular bisector of AB. Find the equation of the white line.`]);
      return W(`${say} ${end}`, lcTyped(p, c), [...lcBisSteps(S).slice(0, -1), lcEnd(p, c)], {ex: true, sol: {grid: {...g, pts: [...lcPts([A, B], 'AB'), {p: M, lab: 'M'}], lines: [...lcSeg([A, B]), {...lcLine(p, c), dash: true}]}},
        enotes: lcWrong(p, c, [[p, A, 'That goes through A. A bisector goes through the midpoint.'], [p, B, 'That goes through B. A bisector goes through the midpoint.'], [m, M, 'That has the same gradient as AB. Perpendicular gradients multiply to −1.'], [lcNeg(m), M, 'Turn the gradient upside down as well as changing its sign.'], [lcFlip(m), M, 'Change the sign of the gradient as well as turning it upside down.']])});
    }
  }});

// Level 4, in parts, Extended: a side of a rectangle, at right angles to one that is known.
T({id: 'lc-4b', type: 4, needs: ['GR4', 'GR6', 'GR10', 'CG4'], areas: ['LC', 'LG'], skel: 'equation-of-the-next-side-of-a-rectangle', ctx: 'sport', style: 'edexcel', cur: '', marks: 7,
  desc: 'two corners of a rectangle: the gradient of one side, the equation of the next side, then a corner on it',
  gen: () => {
    for (;;) {
      const m = pick([[1, 1], [2, 1], [3, 1], [1, 2], [1, 3], [2, 3], [3, 2]]), p = lcPerp(m), A = [ri(-7, 7), ri(-7, 7)], B = lcAdd(A, lcVec(m, pick([1, 2, 3, -1, -2, -3]))), c = lcCut(p, B), C = lcAdd(B, lcVec(p, pick([1, 2, 3, -1, -2, -3]))), D = lcSub(lcAdd(A, C), B), g = lcFit([A, B, C, D]);
      if (!g || !Number.isInteger(c) || Math.abs(c) > 12 || !C[0] || [A, B, C, D].some(q_ => q_.some(v => Math.abs(v) > 11))) continue;
      const ab = Math.hypot(...lcSub(B, A)), bc = Math.hypot(...lcSub(C, B)); if (Math.abs(ab - bc) < .01 || Math.min(ab, bc) / Math.max(ab, bc) < .3) continue;
      const a = lcP(A), b = lcP(B), [stem, eq_] = pick([[`The plan of a tennis court is a rectangle ABCD. A is the point ${a} and B is the point ${b}.`, 'the side BC'], [`A swimming pool is drawn on a grid as a rectangle ABCD, with A at ${a} and B at ${b}.`, 'the line BC'], [`ABCD is a rectangle. It is the plan of a football pitch. A has coordinates ${a} and B has coordinates ${b}.`, 'the touchline BC'], [`A rectangular garden ABCD has corners at A ${a} and B ${b} on a plan.`, 'the fence BC']]);
      return P(stem, [
        W('Work out the gradient of AB.', m[1] === 1 ? m[0] : `${m[0]}/${m[1]}`, [lcGrad(A, B, 'AB')], {marks: 2, ...(m[1] === 1 ? {} : {form: 'grad'}), wrongs: miss(m[1] === 1 ? m[0] : `${m[0]}/${m[1]}`, [[m[0] === 1 ? m[1] : `${m[1]}/${m[0]}`, 'That is upside down. Gradient is the change in _y_ ÷ the change in _x_.']])}),
        W(`Find the equation of ${eq_}. Give your answer in the form _y_\u00a0=\u00a0_mx_\u00a0+\u00a0_c_.`, lcTyped(p, c), ['The angle at B is 90°, so BC is perpendicular to AB', `Gradient of BC: ${lcGT(p)}`, lcPut(p, B, c), lcEnd(p, c)],
          {ex: true, marks: 3, enotes: lcWrong(p, c, [[p, A, 'That goes through A. BC goes through B.'], [m, B, 'That has the same gradient as AB. BC is at right angles to it.'], [lcNeg(m), B, 'Turn the gradient upside down as well as changing its sign.'], [lcFlip(m), B, 'Change the sign of the gradient as well as turning it upside down.']])}),
        W(`The _x_-coordinate of C is ${lcM(C[0])}. Work out the coordinates of C.`, lcA(C), [`C is on BC, so put _x_ = ${lcM(C[0])} into ${lcEq(p, c)}`, `_y_ = ${lcGT(p)} × ${lcBr(C[0])}${lcC(c)} = ${lcM(C[1])}`, `C is ${lcP(C)}`],
          {kind: 'pair', marks: 2, sol: {grid: {...g, shapes: [{p: [A, B, C, D], lab: ['A', 'B', 'C', 'D']}]}}, notes: lcNotes(C, [[[C[0], -p[0] * C[0] / p[1] + c], 'Check the sign when you multiply.'], [[C[0], p[0] * C[0] / p[1]], `Now ${c > 0 ? `add ${c}` : `take away ${-c}`}.`]].filter(([, n]) => c || !n.startsWith('Now')))})]);
    }
  }});

// Level 4, in parts, Extended: a point that splits a line in a ratio, then the far end when the line goes on.
T({id: 'lc-4c', type: 4, needs: ['CG7', 'R6'], areas: ['LC', 'RA'], skel: 'split-a-line-in-a-ratio-then-go-on', ctx: 'travel', style: 'cam', cur: '', marks: 6,
  desc: 'a point on a line in a given ratio: the fraction of the way, its coordinates, then the end of a longer line',
  gen: () => {
    for (;;) {
      const [r, s] = pick([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [1, 4], [4, 1]]), N = r + s, e = [ri(-3, 3), ri(-3, 3)], A = [ri(-8, 8), ri(-8, 8)], B = lcAdd(A, e, N), P_ = lcAdd(A, e, r); if (!e[0] || !e[1]) continue;
      const [v, w] = pick([[2, 1], [3, 1], [3, 2], [4, 1], [4, 3], [5, 1], [5, 2], [2, 3], [1, 2]]), f = [e[0] * N / v, e[1] * N / v]; if (!f.every(Number.isInteger) || v === r && w === s) continue;
      const C = lcAdd(B, f, w), g = lcFit([A, B, C]); if (!g || C.some(x => Math.abs(x) > 12)) continue;
      const a = lcP(A), b = lcP(B), AP = `AP\u00a0:\u00a0PB = ${r}\u00a0:\u00a0${s}`, AB = `AB\u00a0:\u00a0BC = ${v}\u00a0:\u00a0${w}`, d = lcSub(B, A), part = v === 1 ? 'part' : 'parts';
      const [stem, where, on] = pick([[`A straight cycle path goes from a car park at A ${a} to a café at B ${b}. There is a bench on the path at P, where ${AP}.`, 'the bench, P', 'The path carries on in the same straight line to a lake at C'], [`On a map, a zip wire goes in a straight line from a tower at A ${a} to a platform at B ${b}. A flag hangs from it at P, where ${AP}.`, 'the flag, P', 'A second wire carries on from B in the same straight line to another platform at C'],
        [`A straight railway joins station A ${a} to station B ${b}. A signal is beside the track at P, where ${AP}.`, 'the signal, P', 'The railway carries on in the same straight line to station C'], [`A straight pipe is laid from a pump at A ${a} to a house at B ${b}. There is a tap on the pipe at P, where ${AP}.`, 'the tap, P', 'The pipe is made longer, in the same straight line, to reach a barn at C']]);
      return P(stem, [
        W('What fraction of the way from A to B is P?', fs(r, N), [`${r} + ${s} = ${N} parts from A to B`, `AP is ${r} of them: ${r}/${N}`], {form: 'simplest', marks: 1, wrongs: miss(fs(r, N), [[fs(r, s), `That compares AP with PB. The whole of AB is ${N} parts.`], [fs(s, N), 'That is the fraction for PB. AP is the first number in the ratio.']])}),
        W(`Work out the coordinates of ${where}.`, lcA(P_), [`From A to B is ${lcMove(d)}`, `{${r}/${N}} of that is ${lcMove([e[0] * r, e[1] * r])}`, `Start from A: P is ${lcP(P_)}`], {kind: 'pair', marks: 2,
          notes: lcNotes(P_, [[[e[0] * r, e[1] * r], 'That is the move from A to P. Add it on to A.'], [lcAdd(A, e, s), 'That splits it the other way round. AP is the first number in the ratio.'], [[A[0] + d[0] * r / s, A[1] + d[1] * r / s], `There are ${N} parts altogether, so P is {${r}/${N}} of the way.`]])}),
        W(`${on}, where ${AB}. Work out the coordinates of C.`, lcA(C), [`AB is ${v} ${part}: ${lcMove(d)}`, ...(v === 1 ? [] : [`1 part is ${lcMove(f)}`]), `BC is ${w} ${w === 1 ? 'part' : 'parts'}: ${lcMove([f[0] * w, f[1] * w])}`, `Start from B: C is ${lcP(C)}`],
          {kind: 'pair', marks: 3, sol: {grid: {...g, pts: lcPts([A, P_, B, C], 'APBC'), lines: lcSeg([A, C])}}, notes: lcNotes(C, [[lcAdd(A, f, w), 'That starts from A. C is past B, so start from B.'], [lcAdd(B, d), 'That makes BC as long as AB. Use the ratio.'], [[f[0] * w, f[1] * w], 'That is the move from B to C. Add it on to B.'], [lcAdd(B, f, -w), 'That goes back towards A. The line carries on past B.'], [[B[0] + d[0] * w / (v + w), B[1] + d[1] * w / (v + w)], `AB on its own is ${v} ${part}, not ${v + w}.`]])})]);
    }
  }});

// Level 5: a right angle is known, so work back to a missing coordinate.
T({id: 'lc-5a', type: 5, needs: ['CG8'], areas: ['LC'], skel: 'right-angle-find-the-missing-coordinate', ctx: 'building', style: 'aqa', cur: '', marks: 4, neg: true, tw: ['back'],
  desc: 'three corners with a right angle at the middle one, and one coordinate missing: work back from the gradients',
  gen: () => {
    for (;;) {
      const m = pick(lcSlopes.filter(g => g[0] !== 1 || g[1] !== 1)), p = lcPerp(m), t = pick([1, 2, 3, -1, -2, -3]), A = [ri(-8, 8), ri(-8, 8)], B = lcAdd(A, lcVec(m, pick([1, 2, 3, -1, -2, -3]))), v = lcVec(p, t), C = lcAdd(B, v), g = lcFit([A, B, C]);
      if (!g || [...B, ...C].some(q_ => Math.abs(q_) > 11) || Math.hypot(...v) < 3) continue;
      const i = pick([0, 1]), k = C[i], known = v[1 - i], a = lcP(A), b = lcP(B), cc = i ? `(${lcM(C[0])}, _k_)` : `(_k_, ${lcM(C[1])})`;
      const say = pick([`Three corners of a rectangular field are at A ${a}, B ${b} and C ${cc} on a plan. The angle at B is a right angle.`, `A triangular sail has corners at A ${a}, B ${b} and C ${cc} on a plan. Angle ABC is 90°.`, `A road goes straight from A ${a} to B ${b}. It turns through a right angle at B, then goes straight to C ${cc}.`,
        `Two walls of a room meet at B ${b} at a right angle. One wall goes to A ${a} and the other to C ${cc}.`, `A robot moves in a straight line from A ${a} to B ${b}. It turns 90°, then moves straight to C ${cc}.`]);
      const at = (q_, i_) => { const d = q_[0] / q_[1], x = i_ ? B[1] + d * v[0] : B[0] + v[1] / d; return x; }, unit = lcMove([Math.sign(t) * p[1], Math.sign(t) * p[0]]), lots = Math.abs(t);
      return W(`${say} Work out the value of _k_.`, k, [lcGrad(A, B, 'AB'), `BC is perpendicular to AB, so its gradient is ${lcGT(p)}`, `A gradient of ${lcGT(p)} is ${unit}`, `From B to C is ${lcWay(known, 1 - i)}${lots === 1 ? '' : `, ${lots} lots of that`}, so it is ${lcWay(v[i], i)}`, `_k_ = ${lcM(B[i])} ${v[i] < 0 ? '−' : '+'} ${Math.abs(v[i])} = ${lcM(k)}`],
        {pre: 'k = ', sol: {grid: {...g, pts: lcPts([A, B, C], 'ABC'), lines: lcSeg([A, B, C])}},
          notes: lcNotes(k, [[at(m, i), 'That puts C on the line AB, so there is no right angle at B. Find the perpendicular gradient.'], [at(lcNeg(m), i), 'Turn the gradient upside down as well as changing its sign.'], [at(lcFlip(m), i), 'Change the sign of the gradient as well as turning it upside down.'], [v[i], `That is how far it is from B to C. Start from B ${lcP(B)}.`]])});
    }
  }});

// Level 5: the same distance from two places, on a given line. The student has to see that it needs the perpendicular bisector.
T({id: 'lc-5b', type: 5, needs: ['CG9', 'GR8'], areas: ['LC', 'LG'], skel: 'same-distance-from-two-places-on-a-line', ctx: 'travel', style: 'cam', cur: '', marks: 6,
  desc: 'a place on a straight road that is the same distance from two towns: find where, using the perpendicular bisector',
  gen: () => {
    const kind = pick(['x', 'x', 'x', 'y', 'y', 'h', 'v']);
    for (;;) {
      const S = lcBis(), {m, p, M, A, B, c} = S, n = pick([-3, -2, 2, 3, 4]);
      const X = kind === 'x' ? [-c * p[1] / p[0] + 0, 0] : kind === 'y' ? [0, c] : kind === 'h' ? [(n - c) * p[1] / p[0] + 0, n] : [n, p[0] * n / p[1] + c]; if (!X.every(Number.isInteger) || [A, B, M].some(q_ => lcSame(q_, X)) || X.some(v => Math.abs(v) > 10)) continue;
      const i = kind === 'y' || kind === 'v' ? 0 : 1, at = X[i]; if (A[i] === at || B[i] === at) continue;                       // neither town is on the road
      const g = lcFit([A, B, X]); if (!g) continue;
      const road = kind === 'x' ? 'along the _x_-axis' : kind === 'y' ? 'along the _y_-axis' : `along the line ${i ? '_y_' : '_x_'} = ${lcM(n)}`, a = lcP(A), b = lcP(B);
      const say = pick([`On a map, two villages are at A ${a} and B ${b}. A straight road runs ${road}. A bus stop is put on the road, the same distance from A as from B. Work out the coordinates of the bus stop.`, `Two schools are at A ${a} and B ${b} on a map. A straight railway runs ${road}. A station is built on the railway, exactly as far from A as from B. Work out the coordinates of the station.`,
        `Two farms are at A ${a} and B ${b} on a map. A straight river runs ${road}. The farmers build a bridge over the river, the same distance from each farm. Work out the coordinates of the bridge.`, `Two campsites are at A ${a} and B ${b} on a map. A straight beach runs ${road}. A lifeguard stands on the beach, the same distance from both campsites. Work out the coordinates of the lifeguard.`,
        `Two offices are at A ${a} and B ${b} on a map. A straight cable runs ${road}. A phone mast goes on the cable, equally far from both offices. Work out the coordinates of the mast.`]);
      const last = i ? [`On the ${kind === 'x' ? '_x_-axis' : 'line'}, _y_ = ${lcM(at)}: ${lcM(at)} = ${lcX(p)}${lcC(c)}, so _x_ = ${lcM(X[0])}`] : [`On the ${kind === 'y' ? '_y_-axis' : 'line'}, _x_ = ${lcM(at)}: _y_ = ${at ? `${lcGT(p)} × ${lcBr(at)}${lcC(c)} = ` : ''}${lcM(X[1])}`];
      const ab = i ? [A[0] + (at - A[1]) * m[1] / m[0], at] : [at, A[1] + (at - A[0]) * m[0] / m[1]];
      return W(say, lcA(X), ['Every point the same distance from A and B is on the perpendicular bisector of AB', ...lcBisSteps(S), ...last, `It is at ${lcP(X)}`],
        {kind: 'pair', sol: {grid: {...g, pts: [...lcPts([A, B], 'AB'), {p: M, lab: 'M'}, {p: X, lab: 'P'}], lines: [...lcSeg([A, B]), {...lcLine(p, c), dash: true}, ...(kind === 'h' || kind === 'v' ? [{[i ? 'y' : 'x']: n}] : [])]}},
          notes: lcNotes(X, [[M, 'That is halfway between A and B, but it has to be on the line in the question.'], [ab, 'That is where AB crosses the line. It is not the same distance from A as from B.'], [i ? [M[0], at] : [at, M[1]], 'That is level with the midpoint. Go along the perpendicular bisector of AB instead.'], [i ? [0, c] : [-c * p[1] / p[0] + 0, 0], 'That is on the perpendicular bisector, but on the wrong line.']])});
    }
  }});
