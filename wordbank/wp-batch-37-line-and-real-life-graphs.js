/* BATCH 37: Straight-line graphs (7) and real-life graphs (6) (set 37, 28 Dec 2026). No calculator.
   The line questions follow the 0607 catalogue, commonest first: the equation through two points, where a line crosses the axes, gradient from an equation.
   The 0607 papers have almost no travel or conversion graphs, so those questions follow the levels RG1 to RG6 and the usual GCSE types.
   Guide: word-problems-fill-guide.md. Helpers: var, prefix sl. A gradient is [up, across], across above 0. */

var slM = v => String(v).replace('-', '−'), slP = p => `(${slM(p[0])},\u00a0${slM(p[1])})`, slA = p => `(${p[0]},${p[1]})`, slBr = v => v < 0 ? `(${slM(v)})` : String(v);
var slG = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d < 0 ? [-n + 0, -d] : [n, d]; }, slOf = (A, B) => slG(B[1] - A[1], B[0] - A[0]);
var slGT = m => m[1] === 1 ? slM(m[0]) : `${m[0] < 0 ? '−' : ''}{${Math.abs(m[0])}/${m[1]}}`;
var slX = m => m[1] === 1 ? (Math.abs(m[0]) === 1 ? (m[0] < 0 ? '−' : '') : slM(m[0])) + '_x_' : slGT(m) + '_x_';
var slC = c => c ? ` ${c < 0 ? '−' : '+'} ${Math.abs(c)}` : '';
var slEq = (m, c) => `_y_ = ${slX(m)}${slC(c)}`.replace(/ /g, '\u00a0');
var slTyped = (m, c) => { const n = Math.abs(m[0]); return `y=${m[0] < 0 ? '-' : ''}${n === 1 ? '' : n}x${m[1] > 1 ? '/' + m[1] : ''}${c ? (c < 0 ? '-' : '+') + Math.abs(c) : ''}`; };
// the last line of the working: a fraction gradient is also written the way the app shows a typed answer, 3x/2
var slEnd = (m, c) => m[1] === 1 ? slEq(m, c) : `${slEq(m, c)}, which is the same as _y_ = ${m[0] < 0 ? '−' : ''}${Math.abs(m[0]) === 1 ? '' : Math.abs(m[0])}_x_/${m[1]}${slC(c)}`;
var slCut = (m, p) => p[1] - m[0] * p[0] / m[1], slLine = (m, c) => ({m: m[0] / m[1], c});
var slGrad = (A, B, n) => `Gradient of ${n}: (${slM(B[1])} − ${slBr(A[1])}) ÷ (${slM(B[0])} − ${slBr(A[0])}) = ${slM(B[1] - A[1])} ÷ ${slBr(B[0] - A[0])} = ${slGT(slOf(A, B))}`;
var slPut = (m, p, c) => `Put in ${slP(p)}: ${slM(p[1])} = ${slGT(m)} × ${slBr(p[0])} + _c_, so _c_ = ${slM(c)}`;
var slForm = 'Give your answer in the form _y_\u00a0=\u00a0_mx_\u00a0+\u00a0_c_.';
var slFit = P_ => { const r = i => { const v = P_.map(p => p[i]).concat(0); return [Math.min(Math.floor(Math.min(...v)) - 1, -1), Math.max(Math.ceil(Math.max(...v)) + 1, 1)]; }, x = r(0), y = r(1); return x[1] - x[0] > 14 || y[1] - y[0] > 14 ? null : {x, y}; };
var slNotes = (right, list) => { const o = {}; for (const [p, why] of list) { const k = Array.isArray(p) ? p.join() : String(p); if ((Array.isArray(p) ? p : [p]).every(v => Number.isInteger(v)) && k !== (Array.isArray(right) ? right.join() : String(right)) && !(k in o)) o[k] = why; } return o; };
// notes for a wrong equation: [gradient, c, the mistake]
var slWrong = (m, c, list) => { const got = new Set([slTyped(m, c)]), out = []; for (const [g, k, why] of list) { if (!Number.isInteger(k) || !g[0]) continue; const t = slTyped(g, k); if (!got.has(t)) { got.add(t); out.push([t, why]); } } return out; };
var slGraph = (xl, yl, sx, nx, sy, ny, lines) => ({graph: {x: [0, nx * sx], y: [0, ny * sy], sx, sy, xl, yl, lines}});

// Level 1: what the numbers in an equation mean.
T({id: 'ls-1a', type: 1, needs: ['GR3'], areas: ['LG'], skel: 'what-m-or-c-means-in-a-story', ctx: 'science', style: 'aqa', cur: '', marks: 1,
  desc: 'an equation y = mx + c about something real: what one of its numbers tells you',
  gen: () => {
    // [the story, what c is, what m is, c read as "after c", m read as "after m", m read as how long]
    const S = pick([
      {say: e => `A plant is _y_ cm tall after _x_ weeks, where ${e}.`, m: [2, 3, 4, 5, 6], c: [7, 8, 9, 10, 12, 15, 18], C: 'Its height at the start', M: 'How much it grows each week', after: n => `Its height after ${n} weeks`, long: 'How many weeks it grows for'},
      {say: e => `Hiring a bike for _x_ hours costs _y_ dollars, where ${e}.`, m: [3, 4, 5, 6, 7], c: [8, 9, 10, 12, 15, 20], C: 'The fixed charge', M: 'The cost of each hour', after: n => `The cost of ${n} hours`, long: 'How many hours the hire lasts'},
      {say: e => `A tank holds _y_ litres of water after _x_ minutes, where ${e}.`, m: [5, 6, 7, 8, 9], c: [15, 20, 25, 30, 35, 40], C: 'The water in it at the start', M: 'How much water goes in each minute', after: n => `The water in it after ${n} minutes`, long: 'How many minutes it takes to fill'},
      {say: e => `A taxi journey of _x_ km costs _y_ pounds, where ${e}.`, m: [2, 3, 4, 5], c: [6, 7, 8, 9, 10], C: 'The charge before the taxi moves', M: 'The cost of each km', after: n => `The cost of ${n} km`, long: 'How many km the journey is'},
      {say: e => `There are _y_ coins in a jar after _x_ days, where ${e}.`, m: [2, 3, 4, 5, 6], c: [10, 12, 14, 18, 20, 25], C: 'The coins in it at the start', M: 'How many coins go in each day', after: n => `The coins in it after ${n} days`, long: 'How many days coins go in for'},
      {say: e => `Snow on a hill is _y_ cm deep after _x_ hours, where ${e}.`, m: [2, 3, 4, 5], c: [8, 9, 11, 14, 16, 20], C: 'Its depth at the start', M: 'How much deeper it gets each hour', after: n => `Its depth after ${n} hours`, long: 'How many hours it snows for'},
      {say: e => `A puppy has a mass of _y_ kg after _x_ months, where ${e}.`, m: [2, 3, 4], c: [5, 6, 7, 8, 9], C: 'Its mass at the start', M: 'How much mass it gains each month', after: n => `Its mass after ${n} months`, long: 'How many months it grows for'},
      {say: e => `A climber is _y_ metres up a cliff after _x_ minutes, where ${e}.`, m: [2, 3, 4, 5], c: [8, 10, 12, 15, 20, 30], C: 'The height at the start', M: 'How far up the climber goes each minute', after: n => `The height after ${n} minutes`, long: 'How many minutes the climb takes'}]);
    const m = pick(S.m), c = pick(S.c.filter(v => v !== m)), askM = Math.random() < .5, n = askM ? m : c, a = askM ? S.M : S.C;
    const notes = {[askM ? S.C : S.M]: askM ? `The start is where _x_ = 0. That gives _y_ = ${c}, not ${m}.` : `The change each time is the gradient, the number multiplying _x_. That is ${m}.`,
      [S.after(n)]: `To find that, put _x_ = ${n} into the equation. The ${n} itself is part of the rule.`, [S.long]: 'That is _x_, which can change. The numbers in the rule stay the same.'};
    return W(`${S.say(slEq([m, 1], c))} What does the number ${n} tell you?`, a, [askM ? `${m} is multiplied by _x_, so it is the gradient: the change each time` : `When _x_ = 0, _y_ = ${c}: that is the start`, a], {kind: 'choice', opts: shuf([a, ...Object.keys(notes)]), notes});
  }});

// Level 1: where two lines cross, read from a grid.
T({id: 'ls-1b', type: 1, needs: ['GR9'], areas: ['LG'], skel: 'read-where-two-lines-cross', ctx: 'travel', style: 'cam', cur: '', marks: 1,
  desc: 'two straight lines drawn on a map: the coordinates of the point where they cross',
  gen: () => {
    for (;;) {
      const G = [[1, 1], [2, 1], [-1, 1], [-2, 1], [1, 2], [-1, 2], [3, 1], [-3, 1]], m = pick(G), n = pick(G), X = [ri(-4, 4), ri(-4, 4)], c = slCut(m, X), d = slCut(n, X);
      if (m === n || !X[0] || !Number.isInteger(c) || !Number.isInteger(d) || Math.abs(c) > 5 || Math.abs(d) > 5 || Math.abs(Math.atan(m[0] / m[1]) - Math.atan(n[0] / n[1])) < .4) continue;
      const [things, what] = pick([['two straight roads', 'roads'], ['two straight footpaths', 'paths'], ['two railway lines', 'railway lines'], ['two water pipes', 'pipes'], ['two ski runs', 'ski runs'], ['two flight paths', 'flight paths'], ['two electric cables', 'cables']]);
      return W(`The map shows ${things}. Write down the coordinates of the point where the ${what} cross.`, slA(X), [`Across to ${slM(X[0])}, then ${X[1] < 0 ? 'down' : 'up'} to ${slM(X[1])}: ${slP(X)}`],
        {kind: 'pair', fig: {grid: {lines: [slLine(m, c), slLine(n, d)]}}, notes: slNotes(X, [[[0, c], 'That is where one of them crosses the _y_-axis. Look for where the two lines meet.'], [[0, d], 'That is where one of them crosses the _y_-axis. Look for where the two lines meet.'], [[-X[0], X[1]], 'Check the sign of the _x_ number.'], [[X[0], -X[1]], 'Check the sign of the _y_ number.']])});
    }
  }});

// Level 2: a parallel line, with its y-intercept given.
T({id: 'ls-2a', type: 2, needs: ['GR7', 'GR5'], areas: ['LG'], skel: 'parallel-line-through-an-intercept', ctx: 'travel', style: 'cam', cur: '', marks: 2,
  desc: 'something parallel to a line with a given equation, crossing the y-axis at a given point: its equation',
  gen: () => {
    const m = pick([[2, 1], [3, 1], [4, 1], [5, 1], [-1, 1], [-2, 1], [-3, 1], [-4, 1], [1, 2], [-1, 2], [3, 2], [2, 3]]), c = pick([-8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8].filter(v => v !== m[0])); let d; do { d = pick([-9, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 9]); } while (d === c || d === m[0]);
    const say = pick([`On a map, a railway follows the line ${slEq(m, c)}. A road is parallel to the railway. The road crosses the _y_-axis at ${slP([0, d])}. Write down the equation of the road.`, `One side of a street follows the line ${slEq(m, c)} on a plan. The other side is parallel to it and passes through ${slP([0, d])}. Write down the equation of the other side.`,
      `On a radar screen, a ship follows the line ${slEq(m, c)}. A second ship follows a parallel line through ${slP([0, d])}. Write down the equation of the second ship's line.`, `A designer draws the line ${slEq(m, c)}. The next line in the pattern is parallel to it and goes through ${slP([0, d])}. Write down the equation of the next line.`,
      `A fence follows the line ${slEq(m, c)} on a plan. A path is parallel to the fence. It crosses the _y_-axis at ${slP([0, d])}. Write down the equation of the path.`]);
    const perp = slG(-m[1], m[0]);
    return W(say, slTyped(m, d), [`Parallel lines have the same gradient: ${slGT(m)}`, `It crosses the _y_-axis at ${slM(d)}, so _c_ = ${slM(d)}`, slEnd(m, d)],
      {ex: true, enotes: slWrong(m, d, [[m, c, 'That is the first line again. The parallel line crosses the _y_-axis at a different point.'], [perp, d, 'That is a perpendicular line. Parallel lines have the same gradient.'], [[d, 1], m[1] === 1 ? m[0] : .5, 'The gradient goes with _x_, and the crossing on the _y_-axis goes on its own.'], [[-m[0], m[1]], d, 'Parallel lines have the same gradient, sign included.'], [m, -d, 'Check the sign of _c_.']])});
  }});

// Level 2: the gradient, when y is not on its own.
T({id: 'ls-2b', type: 2, needs: ['GR3'], areas: ['LG'], skel: 'gradient-when-y-is-not-on-its-own', ctx: 'travel', style: 'ocr', cur: '', marks: 2, neg: true,
  desc: 'something straight on a map with an equation like 3y = 6x + 12: rearrange to find its gradient',
  gen: () => {
    for (;;) {
      const a = ri(2, 6), way = pick(['on', 'on', 'add', 'take']), b = ri(1, 12), c = a * ri(1, 6); if (a === b) continue;
      const sg = way === 'add' ? -1 : 1, g = slG(sg * b, a); if (g[1] > 1 && (sg < 0 || g[1] > 5)) continue;
      const bx = `${b === 1 ? '' : b}_x_`, e = (way === 'on' ? `${a}_y_ = ${bx} + ${c}` : way === 'add' ? `${a}_y_ + ${bx} = ${c}` : `${a}_y_ − ${bx} = ${c}`).replace(/ /g, '\u00a0'), first = `${a}_y_ = ${sg < 0 ? '−' : ''}${bx} + ${c}`;
      const thing = pick([['A road', 'the road'], ['A railway', 'the railway'], ['A canal', 'the canal'], ['A footpath', 'the footpath'], ['A fence', 'the fence'], ['A pipe', 'the pipe'], ['A ski run', 'the ski run'], ['A river bank', 'the river bank']]), ans = g[1] === 1 ? g[0] : `${g[0]}/${g[1]}`;
      const wr = [[sg * b, `That is the number with _x_ while there is still ${a}_y_. Divide everything by ${a} first.`], [c / a, 'That is where the line crosses the _y_-axis. The gradient is the number with _x_.'], [-sg * b / a, way === 'on' ? 'Check the sign.' : 'The _x_ term changes sign when you move it to the other side.']];
      return W(`${thing[0]} follows the line ${e} on a map. Work out the gradient of ${thing[1]}.`, ans, [...(way === 'on' ? [] : [`Get _y_ on its own: ${first}`]), `Divide everything by ${a}: ${slEq(g, c / a)}`, `The gradient is ${g[1] === 1 ? slM(g[0]) : ans}`],
        {...(g[1] === 1 ? {} : {form: 'grad'}), notes: slNotes(ans, wr), wrongs: g[1] === 1 ? [] : miss(ans, [[fs(a, b), 'That is upside down. Divide the number with _x_ by the number with _y_.']])});
    }
  }});

// Level 3: the commonest line question in the papers, the equation through two points.
T({id: 'ls-3a', type: 3, needs: ['GR6'], areas: ['LG'], skel: 'equation-through-two-points', ctx: 'travel', style: 'aqa', cur: '', marks: 3,
  desc: 'something straight that goes through two points on a map: its equation',
  gen: () => {
    for (;;) {
      const m = pick([[2, 1], [3, 1], [4, 1], [1, 1], [-1, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2], [3, 2], [1, 3]]), k = ri(2, 4), A = [ri(-6, 6), ri(-8, 8)], B = [A[0] + k * m[1], A[1] + k * m[0]], c = slCut(m, A), g = slFit([A, B, [0, c]]);
      if (!g || !Number.isInteger(c) || !c || Math.abs(c) > 10 || !A[0] || !B[0] || B.some(v => Math.abs(v) > 9)) continue;
      const a = slP(A), b = slP(B), say = pick([`A straight road goes through A ${a} and B ${b} on a map. Find the equation of the road.`, `A plane flies in a straight line on a radar screen. It passes through A ${a} and B ${b}. Find the equation of its path.`, `On a plan, a straight wall joins A ${a} to B ${b}. Find the equation of the line the wall follows.`,
        `A laser beam starts at A ${a} and hits a mirror at B ${b}. Find the equation of the beam.`, `A cable car runs in a straight line from A ${a} to B ${b} on a map. Find the equation of the line.`, `A straight canal passes through A ${a} and B ${b} on a map. Find the equation of the canal.`]);
      const up = slG(m[1], m[0]);
      return W(`${say} ${slForm}`, slTyped(m, c), [slGrad(A, B, 'AB'), slPut(m, A, c), slEnd(m, c)],
        {ex: true, sol: {grid: {...g, pts: [{p: A, lab: 'A'}, {p: B, lab: 'B'}], lines: [slLine(m, c)]}},
          enotes: slWrong(m, c, [[up, slCut(up, A), 'The gradient is upside down. It is the change in _y_ ÷ the change in _x_.'], [[-m[0], m[1]], slCut([-m[0], m[1]], A), 'Check the sign of the gradient. Take the points in the same order, top and bottom.'], [m, A[1], `${slM(A[1])} is the _y_ number of A. A is not on the _y_-axis, so put A into the equation to find _c_.`], [m, B[1], `${slM(B[1])} is the _y_ number of B. B is not on the _y_-axis, so put B into the equation to find _c_.`], [m, -c, 'Check the sign of _c_.']])});
    }
  }});

// Level 5, in parts, Extended: gradient, equation, then the triangle the line makes with the axes.
T({id: 'ls-5a', type: 5, needs: ['GR4', 'GR6', 'GR8', 'PA8'], areas: ['LG', 'GP'], skel: 'triangle-between-a-line-and-the-axes', ctx: 'building', style: 'cam', cur: '', marks: 7, neg: true,
  desc: 'a straight road through two points: its gradient, its equation, then the area between the road and the axes',
  gen: () => {
    for (;;) {
      const m = pick([[2, 1], [3, 1], [1, 1], [-1, 1], [-2, 1], [-3, 1], [1, 2], [1, 3], [3, 2], [2, 3]]), k = ri(2, 4), A = [ri(-8, 8), ri(-8, 8)], B = [A[0] + k * m[1], A[1] + k * m[0]], c = slCut(m, A), x0 = -c * m[1] / m[0] + 0;
      if (!Number.isInteger(c) || !Number.isInteger(x0) || Math.abs(c) < 2 || Math.abs(x0) < 2 || Math.abs(c) > 12 || Math.abs(x0) > 12 || [...A, ...B].some(v => !v || Math.abs(v) > 10)) continue;
      const g = slFit([A, B, [0, c], [x0, 0]]), area = Math.abs(c * x0) / 2; if (!g || !Number.isInteger(area) || area < 6) continue;
      const a = slP(A), b = slP(B), ga = m[1] === 1 ? m[0] : `${m[0]}/${m[1]}`, w = Math.abs(x0), h = Math.abs(c);
      const [stem, it, tri] = pick([[`On a plan, a straight road goes through A ${a} and B ${b}. Each unit on the plan is 1 m.`, 'the road', 'A triangular garden fills the space between the road, the _x_-axis and the _y_-axis. Work out the area of the garden.'],
        [`A straight fence passes through A ${a} and B ${b} on the plan of a farm. One unit on the plan is 1 m.`, 'the fence', 'A triangular pen is enclosed by the fence, the _x_-axis and the _y_-axis. Work out the area of the pen.'],
        [`The plan of a stage has a straight edge through A ${a} and B ${b}. Each unit is 1 m.`, 'the edge', 'The triangle between this edge, the _x_-axis and the _y_-axis is painted black. Work out the area that is painted.'],
        [`A straight path is drawn on a plan of a park. It goes through A ${a} and B ${b}. Each unit is 1 m.`, 'the path', 'The path and the two axes make a triangle, which is planted with flowers. Work out the area of the triangle.']]);
      return P(stem, [
        W('Work out the gradient of AB.', ga, [slGrad(A, B, 'AB').replace(/\{(\d+)\/(\d+)\}$/, '$1/$2')], {marks: 2, ...(m[1] === 1 ? {} : {form: 'grad'}), notes: slNotes(ga, [[-m[0] / m[1], 'Check the signs. Take the points in the same order, top and bottom.']]), wrongs: m[0] < 2 || m[0] === m[1] ? [] : miss(ga, [[`${m[1]}/${m[0]}`, 'That is upside down. Gradient is the change in _y_ ÷ the change in _x_.']])}),
        W(`Find the equation of ${it}. ${slForm}`, slTyped(m, c), [slPut(m, A, c), slEnd(m, c)], {ex: true, marks: 2, enotes: slWrong(m, c, [[m, A[1], `${slM(A[1])} is the _y_ number of A. A is not on the _y_-axis, so put A into the equation to find _c_.`], [m, B[1], `${slM(B[1])} is the _y_ number of B. B is not on the _y_-axis, so put B into the equation to find _c_.`], [m, -c, 'Check the sign of _c_.']])}),
        W(tri, area, [`On the _y_-axis, _x_ = 0: it crosses at ${slP([0, c])}`, `On the _x_-axis, _y_ = 0: 0 = ${slX(m)}${slC(c)}, so it crosses at ${slP([x0, 0])}`, `The triangle is ${w} m by ${h} m`, `${w} × ${h} ÷ 2 = ${area} m²`],
          {suf: ' m²', marks: 3, sol: {grid: {...g, shapes: [{p: [[0, 0], [x0, 0], [0, c]]}], pts: [{p: A, lab: 'A'}, {p: B, lab: 'B'}], lines: [slLine(m, c)]}}, wrongs: miss(area, [[w * h, 'That is a rectangle. A triangle is half of base × height.'], [w + h, 'For the area, multiply the base by the height, then halve.']])})]);
    }
  }});

// Level 5: the line through two points is carried on. Does it reach a third point?
T({id: 'ls-5b', type: 5, needs: ['GR6', 'CG4'], areas: ['LG', 'LC'], skel: 'is-a-third-point-on-the-line', ctx: 'travel', style: 'edexcel', cur: '', marks: 4, neg: true,
  desc: 'something moves in a straight line through two points: where it is at a later x, and whether it reaches a given point',
  gen: () => {
    for (;;) {
      const m = pick([[2, 1], [3, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2], [3, 2], [-3, 2], [1, 3], [2, 3]]), k = ri(1, 3), A = [ri(-8, 4), ri(-9, 9)], B = [A[0] + k * m[1], A[1] + k * m[0]], j = ri(2, 4), T_ = [B[0] + j * m[1], B[1] + j * m[0]], c = slCut(m, A), hit = Math.random() < .5, off = pick([-2, -1, 1, 2]);
      const Q = [T_[0], T_[1] + (hit ? 0 : off)], g = slFit([A, B, T_, Q]); if (!g || !Number.isInteger(c) || j === k || !A[0] || !B[0] || !Q[1] || [...T_, ...B].some(v => Math.abs(v) > 12)) continue;
      const a = slP(A), b = slP(B), t = slP(Q), kk = `(${slM(T_[0])},\u00a0_k_)`;
      const say = pick([`On a map, a drone flies in a straight line over A ${a} and B ${b}. It carries on in the same line to the point ${kk}. A tower is at ${t}. Work out the value of _k_. Does the drone fly over the tower?`, `On a radar screen, a ship sails in a straight line through A ${a} and B ${b}. It carries on in the same line to the point ${kk}. A buoy is at ${t}. Work out the value of _k_. Does the ship reach the buoy?`,
        `A laser beam goes in a straight line through A ${a} and B ${b}. It carries on in the same line to the point ${kk}. A mirror is at ${t}. Work out the value of _k_. Does the beam hit the mirror?`, `On a map, a straight tunnel is dug through A ${a} and B ${b}. It carries on in the same line to the point ${kk}. A station is at ${t}. Work out the value of _k_. Does the tunnel reach the station?`]);
      return W(say, T_[1], [slGrad(A, B, 'AB'), slPut(m, A, c), slEq(m, c), `When _x_ = ${slM(T_[0])}: _y_ = ${slGT(m)} × ${slBr(T_[0])}${slC(c)} = ${slM(T_[1])}`, hit ? `${t} is on the line, so yes` : `The line goes through ${slP(T_)}, not ${t}, so no`],
        {pick: {opts: ['Yes', 'No'], a: hit ? 'Yes' : 'No'}, sol: {grid: {...g, pts: [{p: A, lab: 'A'}, {p: B, lab: 'B'}, {p: Q, lab: 'T'}], lines: [slLine(m, c)]}},
          notes: slNotes(T_[1], [[B[1] + m[0] * k, 'That is one more move the same as A to B. Check how far across the third point is.'], [Q[1], `That is the point you were given. Use A and B to find where the line is when _x_ = ${slM(T_[0])}.`], [-m[0] * (T_[0] - A[0]) / m[1] + A[1], 'Check the sign of the gradient.'], [m[0] * T_[0] / m[1], 'That leaves out _c_. Find it by putting A into the equation.']])});
    }
  }});

// Level 1: read a conversion graph, either way.
T({id: 'rg-1a', type: 1, needs: ['RG1'], areas: ['LR'], skel: 'read-a-conversion-graph', ctx: 'measures', style: 'ocr', cur: '', marks: 1,
  desc: 'a graph that changes one unit into another: read it, in either direction',
  gen: () => {
    for (;;) {
      const [u, v, r, steps_] = pick([['miles', 'kilometres', 1.6, [5, 10]], ['inches', 'centimetres', 2.5, [2, 4]], ['feet', 'centimetres', 30, [1, 2]], ['cups', 'millilitres', 250, [1, 2]], ['teaspoons', 'millilitres', 5, [1, 2, 4]], ['gallons', 'litres', 4.5, [2, 4]], ['pounds', 'Thai baht', 40, [5, 10]]]);
      const sx = pick(steps_), k = pick([1, 2]), sy = r * sx / k, n = ri(5, k === 2 ? 6 : 10); if (!Number.isInteger(sy)) continue;
      const i = ri(1, n), x = i * sx, y = i * k * sy, back = Math.random() < .5, cap = s => s[0].toUpperCase() + s.slice(1), fig = slGraph(cap(u), cap(v), sx, n, sy, n * k, [{pts: [[0, 0], [n * sx, n * k * sy]]}]);
      const start = pick([`The graph changes ${u} into ${v}.`, `You can use this graph to change between ${u} and ${v}.`, `Here is a conversion graph for ${u} and ${v}.`]);
      return back ? W(`${start} Use the graph to change ${y} ${v} into ${u}.`, x, [`Go across from ${y} ${v} to the line, then down: ${x} ${u}`], {fig, wrongs: miss(x, [[y * r, `That starts on the ${u} axis. Find ${y} on the ${v} axis instead.`]].filter(([w]) => Number.isInteger(w) && y <= n * sx))})
        : W(`${start} Use the graph to change ${x} ${u} into ${v}.`, y, [`Go up from ${x} ${u} to the line, then across: ${y} ${v}`], {fig, wrongs: miss(y, [[x / r, `That starts on the ${v} axis. Find ${x} on the ${u} axis instead.`]].filter(([w]) => Number.isInteger(w)))});
    }
  }});

// Level 3, in parts, Core: the standard travel graph, there, a stop, and back.
T({id: 'rg-3a', type: 3, needs: ['RG2', 'RG3', 'RC2'], areas: ['LR', 'RC'], skel: 'travel-graph-there-stop-back', ctx: 'travel', style: 'edexcel', cur: '', marks: 5, hub: 'core',
  desc: 'a distance-time graph of a trip there and back: how far, how long the stop is, and the speed on the way home',
  gen: () => {
    for (;;) {
      const sx = pick([5, 10, 15]), sy = pick([1, 2, 5]), a = ri(1, 5), s = ri(1, 4), b = ri(1, 6), h = ri(3, 8), n = a + s + b, d = h * sy, r = b * sx, v = d * 60 / r, u = d * 60 / (a * sx);
      if (n < 5 || n > 12 || 60 % r || a === b || a === s || s === b || !Number.isInteger(v) || u > 90 || v > 90) continue;
      const M = [[7, 'walks', ['the library', 'the park', 'the bakery']], [12, 'runs', ['the park', 'the beach', 'the sports hall']], [30, 'cycles', ['the beach', 'the swimming pool', 'the river', 'the skate park']], [90, 'drives', ['the airport', 'the garden centre', 'the dentist', 'the farm shop']]], lo = Math.min(u, v), hi = Math.max(u, v), way = M.find(([top], i) => hi <= top && lo >= (i ? [0, 7, 9, 24][i] : 3)); if (!way) continue;
      const [, goes, places] = way, place = pick(places), S = nm(), lots = 60 / r, fig = slGraph('Time (minutes)', 'Distance from home (km)', sx, n, sy, h + 1, [{pts: [[0, 0], [a * sx, d], [(a + s) * sx, d], [n * sx, 0]]}]);
      return P(`${S} ${goes} from home to ${place}, stops there, then ${goes} home. The graph shows the trip.`, [
        W(`How far is ${place} from home?`, d, [`The highest part of the graph is at ${d} km`], {suf: ' km', marks: 1}),
        W(`How long does ${S} stop at ${place}?`, s * sx, [`The line is flat from ${a * sx} to ${(a + s) * sx} minutes`, `${(a + s) * sx} − ${a * sx} = ${s * sx} minutes`], {suf: ' minutes', marks: 1, wrongs: miss(s * sx, [[(a + s) * sx, `That is when ${S} leaves. The stop starts when the line goes flat.`], [a * sx, `That is how long it takes to get there. The stop is the flat part.`], [s, `Each square across is ${sx} minutes.`]])}),
        W(`Work out ${S}'s speed on the way home, in kilometres per hour (km/h).`, v, [`${d} km in ${n * sx} − ${(a + s) * sx} = ${r} minutes`, r === 60 ? `${r} minutes is 1 hour, so the speed is ${v} km/h` : `${lots} lots of ${r} minutes make an hour: ${lots} × ${d} = ${v}`],
          {marks: 3, wrongs: miss(v, [[u, `That is the speed on the way there. Use the part of the line that comes back down.`], [d, r === 60 ? '' : `That is the distance. ${S} goes ${d} km in ${r} minutes, so how far in 60 minutes?`]].filter(([w, t]) => t && Number.isInteger(w)))})], {fig});
    }
  }});

// Level 4: one price on a graph, the other in a table.
T({id: 'rg-4a', type: 4, needs: ['RG4', 'GR4'], areas: ['LR', 'LG'], skel: 'graph-against-table-which-is-cheaper', ctx: 'money', style: 'edexcel', cur: '£', marks: 5,
  desc: 'one company\'s prices on a graph and another\'s in a table: which is cheaper for a longer hire, and by how much',
  gen: () => {
    for (;;) {
      const sx = pick([1, 1, 2]), sy = pick(sx === 2 ? [10, 20] : [5, 10]), j = ri(1, 2), n = ri(6, 8), m1 = sy / sx, c1 = j * sy, m2 = pick([4, 6, 7, 8, 9, 11, 12, 15, 18]), c2 = pick([10, 12, 15, 20, 25, 30, 35, 40, 45]), N = pick(sx === 2 ? [15, 20] : [9, 10, 11, 12, 20]), A = c1 + m1 * N, B = c2 + m2 * N, t = pick([[2, 4, 6], [2, 5, 8], [3, 5, 7], [4, 6, 8]]);
      if (m1 > 12 || m1 === m2 || (m1 - m2) * (c1 - c2) >= 0 || A === B || Math.abs(A - B) > 60 || Math.abs(A - B) < 3) continue;       // the one with the bigger start has the smaller daily price
      const [thing, per] = pick([['a tent', 'day'], ['a bike', 'day'], ['a kayak', 'day'], ['a projector', 'day'], ['a sound system', 'day'], ['a meeting room', 'hour'], ['a tennis court', 'hour'], ['a football pitch', 'hour']]), cheap = A < B ? 'A' : 'B';
      return W(`The graph and table show the cost of hiring ${thing} from companies A and B: a fixed fee, then the same amount for each ${per}. Which is cheaper for ${N} ${per}s, and by how much?`, Math.abs(A - B),
        [`A: fixed fee £${c1}, and (${c1 + n * sy} − ${c1}) ÷ ${n * sx} = £${m1} each ${per}`, `A for ${N} ${per}s: ${c1} + ${N} × ${m1} = £${A}`, `B: (${c2 + m2 * t[1]} − ${c2 + m2 * t[0]}) ÷ (${t[1]} − ${t[0]}) = £${m2} each ${per}`, `B: fixed fee ${c2 + m2 * t[0]} − ${t[0]} × ${m2} = £${c2}`, `B for ${N} ${per}s: ${c2} + ${N} × ${m2} = £${B}`, `${Math.max(A, B)} − ${Math.min(A, B)} = £${Math.abs(A - B)}, and ${cheap} is cheaper`],
        {pre: '£', pick: {opts: ['A', 'B'], a: cheap}, table: [[per === 'day' ? 'Days' : 'Hours', ...t.map(String)], ['Cost from B', ...t.map(i => `£${c2 + m2 * i}`)]], fig: slGraph(per === 'day' ? 'Time (days)' : 'Time (hours)', 'Cost from A (£)', sx, n, sy, j + n, [{pts: [[0, c1], [n * sx, c1 + n * sy]]}]),
          wrongs: miss(Math.abs(A - B), [[Math.abs(m1 - m2) * N, 'That leaves out the fixed fees. Add each one on.'], [Math.abs(m1 - m2), `That is the difference for one ${per}, without the fixed fees.`]])});
    }
  }});

// Level 4: somebody else's average speed is wrong.
T({id: 'rg-4b', type: 4, needs: ['RG3', 'RC4'], areas: ['LR', 'RC'], skel: 'average-speed-from-a-graph-find-the-mistake', ctx: 'travel', style: 'aqa', cur: '', marks: 4, tw: ['error'],
  desc: 'a distance-time graph with a stop, and a wrong average speed for the whole journey: name the mistake, then work it out',
  gen: () => {
    for (;;) {
      const sy = pick([5, 10, 15, 20, 30]), t1 = ri(1, 4), s = ri(1, 2), t2 = ri(1, 4), h1 = ri(1, 7), h2 = ri(1, 7), T_ = t1 + s + t2, D = (h1 + h2) * sy, v1 = h1 * sy / t1, v2 = h2 * sy / t2, v = D / T_; if (T_ < 4 || T_ > 8 || h1 + h2 < 4 || h1 + h2 > Math.min(6, T_ + 1) || v1 === v2) continue;
      const O = {stop: ['Left out the time for the stop', D / (t1 + t2)], mean: ['Added the two speeds and halved', (v1 + v2) / 2], first: ['Used only the part before the stop', v1]}, all = [v1, v2, v, ...Object.values(O).map(o => o[1])];
      if (!all.every(Number.isInteger) || new Set([v, ...Object.values(O).map(o => o[1])]).size < 4 || Math.max(v1, v2) > 90) continue;
      const top = Math.max(v1, v2), low = Math.min(v1, v2); let who = top <= 30 && low >= 8 ? pick(['a cyclist', 'a group of cyclists']) : low >= 10 && top <= 25 ? 'a canal boat' : low >= 20 ? pick(['a coach', 'a lorry', 'a car', 'a delivery van']) : null; if (!who) continue;
      const S = nm(), kind = pick(['stop', 'mean', 'first']);
      return W(`The graph shows the journey of ${who}. ${S} says, "The average speed for the whole journey is ${O[kind][1]} km/h." ${S} is wrong. What mistake did ${S} make? Work out the correct average speed, in km/h.`, v,
        [`Total distance: ${D} km`, `Total time, with the stop: ${T_} hours`, `${D} ÷ ${T_} = ${v} km/h`, `${S}: ${O[kind][0].charAt(0).toLowerCase() + O[kind][0].slice(1)}`],
        {pick: {opts: shuf(Object.values(O).map(o => o[0])), a: O[kind][0]}, fig: slGraph('Time (hours)', 'Distance (km)', 1, T_, sy, h1 + h2, [{pts: [[0, 0], [t1, h1 * sy], [t1 + s, h1 * sy], [T_, D]]}]),
          wrongs: miss(v, [[O.stop[1], 'The whole journey includes the stop. Use the total time.'], [O.mean[1], 'Use total distance ÷ total time, not the middle of the two speeds.'], [O.first[1], 'That is the speed before the stop. Use the whole journey.'], [v2, 'That is the speed after the stop. Use the whole journey.']])});
    }
  }});

// Level 5: a speed-time graph the student has to draw, worked backwards from the distance.
T({id: 'rg-5a', type: 5, needs: ['RG6', 'PA10'], areas: ['LR', 'GP'], skel: 'top-speed-from-the-distance', ctx: 'travel', style: 'cam', cur: '', marks: 4, tw: ['back'],
  desc: 'speeds up, stays steady, slows to a stop, and the total distance is known: find the top speed',
  gen: () => {
    for (;;) {
      const [who, from, lo, hi] = pick([['A tram', 'one stop to the next', 8, 18], ['A train', 'one station to the next', 20, 40], ['A bus', 'one stop to the next', 6, 15], ['A tourist train', 'one stop to the next', 4, 10], ['An underground train', 'one station to the next', 12, 24], ['A car', 'one junction to the next', 10, 25]]);
      const t1 = 5 * ri(1, 6), t2 = 5 * ri(2, 14), t3 = 5 * ri(1, 6), T_ = t1 + t2 + t3, M = (T_ + t2) / 2, V = ri(lo, hi), D = M * V, sy = [4, 5, 6].map(k => V / k).find(Number.isInteger), sx = [5, 10, 15, 20].find(s_ => T_ / s_ <= 12 && T_ / s_ >= 4 && [t1, t1 + t2, T_].every(t => t % s_ === 0));
      if (!sy || !sx || V > 2 * Math.min(t1, t3) || t1 === t3 || !Number.isInteger(M) || !(M <= 12 || M % 10 === 0 && M <= 90)) continue;
      return W(`${who} goes from ${from}. It speeds up steadily from rest for ${t1} seconds. It then travels at its top speed for ${t2} seconds. Then it slows down steadily for ${t3} seconds and stops. It travels ${D} m altogether. Work out its top speed, in metres per second (m/s).`, V,
        ['On a speed–time graph, the area under the line is the distance', `The shape is a trapezium: ${t2} along the top and ${t1} + ${t2} + ${t3} = ${T_} along the bottom`, `(${t2} + ${T_}) ÷ 2 = ${M}, so ${M} × top speed = ${D}`, `${D} ÷ ${M} = ${V} m/s`],
        {sol: slGraph('Time (seconds)', 'Speed (m/s)', sx, T_ / sx, sy, V / sy, [{pts: [[0, 0], [t1, V], [t1 + t2, V], [T_, 0]]}]),
          wrongs: miss(V, [[D / T_, 'That is the average speed. The top speed is more, because it is slower at the start and the end.'], [D / t2, `That uses only the ${t2} seconds at top speed. Some of the distance is covered while speeding up and slowing down.`], [V / 2, 'The area of a trapezium is half of the two parallel sides added, times the height.']].filter(([w]) => Number.isInteger(w)))});
    }
  }});

// Level 5: one journey is drawn, the other has to be added. Where do they meet?
T({id: 'rg-5b', type: 5, needs: ['RG2', 'RG3', 'RC2'], areas: ['LR', 'RC'], skel: 'catching-up-on-a-travel-graph', ctx: 'travel', style: 'ocr', cur: '', marks: 4,
  desc: 'one person\'s journey is drawn, a faster one sets off later along the same road: when, or where, the second catches up',
  gen: () => {
    for (;;) {
      const sx = pick([5, 10, 15, 20]), sy = pick([1, 2, 5]), a = pick([1, 1, 2]), b = ri(a + 1, 4), d = ri(1, 5), t = b * d / (b - a), n = Math.min(12, Math.floor(12 / a)), va = a * sy * 60 / sx, vb = b * sy * 60 / sx; if (!Number.isInteger(t) || t >= n || t < 3 || !Number.isInteger(va) || !Number.isInteger(vb)) continue;
      const nx = Math.max(6, Math.min(n, t + ri(1, 2))), ny = a * nx; if (ny < 4 || ny > 12) continue;
      const way = (v, first) => v >= 3 && v <= 6 ? ['walks', 'walking'] : v >= 8 && v <= 12 ? ['runs', 'running'] : v > 12 && v <= 30 ? ['cycles', 'cycling'] : v > 30 && v <= 80 ? ['drives', 'driving'] : null, wa = way(va), wb = way(vb); if (!wa || !wb) continue;
      const [A, B] = two(), where = Math.random() < .4, from = pick(['school', 'the station', 'the campsite', 'the village', 'the sports centre']), y = a * t * sy, end = Math.min(nx, d + ny / b), k = Math.floor(end - d);
      const say = `${A} ${wa[0]} along a straight road from ${from}, as the graph shows. ${B} leaves ${d * sx} minutes later and ${wb[0]} the same way at a steady ${vb} km/h.`;
      const steps = [`${vb} km in 60 minutes is ${b * sy} km in every ${sx} minutes`, `Draw ${B}'s line from (${d * sx}, 0), up ${b * sy} km for every ${sx} minutes`, `The lines cross at ${t * sx} minutes, ${y} km from ${from}`];
      const sol = slGraph('Time (minutes)', `Distance from ${from} (km)`, sx, nx, sy, ny, [{pts: [[0, 0], [nx * sx, ny * sy]]}, {pts: [[d * sx, 0], [(d + k) * sx, b * k * sy]]}]), fig = slGraph('Time (minutes)', `Distance from ${from} (km)`, sx, nx, sy, ny, [{pts: [[0, 0], [nx * sx, ny * sy]]}]); if (d + k < t) continue;
      return where ? W(`${say} How far from ${from} does ${B} catch up with ${A}?`, y, steps, {suf: ' km', fig, sol, wrongs: miss(y, [[a * d * sy, `That is how far ahead ${A} is when ${B} sets off. ${A} keeps moving.`]])})
        : W(`${say} How many minutes after ${A} sets off does ${B} catch up?`, t * sx, steps, {suf: ' minutes', fig, sol, wrongs: miss(t * sx, [[(t - d) * sx, `That is the time since ${B} set off. Count from when ${A} set off.`], [d * sx, `That is when ${B} sets off.`]])});
    }
  }});
