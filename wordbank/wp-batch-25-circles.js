/* BATCH 25: Circles (set 25, question-sets.md). Twelve questions; level 4 is all calculator (ci-4a to ci-4d), every other level
   none, so no level mixes the two (Matt, 30 Dec 2026). At level 4 calculator rounds draw on circles and perimeter and area (set 24) together; at level 3, four
   circle questions alone made calculator rounds of all circles, with repeats (a Practice test failed). one-gc-3a (the wheel) stays at level 3, now non-calculator
   in terms of π: at level 4 it wasn't the same kind of question as the others (Matt, 31 Dec 2026). Written by Claude Duet, 30 Dec 2026, on Matt's ask ("Do the next set of problems in the queue").
   Levels of problem 2/2/2/4/2. Four join another area (money, best value, units, angles round a point). In parts: ci-3b (Core) and ci-5a (Extended).
   Types from the 0607 catalogue (Papers 2 and 4; skill "arcs", and circle parts of "area2d"; 40 parts once solids are left for set 27), commonest first:
   segments 11 (most need ½ab sin C, which no level teaches; the right-angle one does not), sectors and arcs 8, shaded or compound regions 8,
   perimeters with arcs 7, working back to a radius or angle 6, a circle's area or circumference 2. The Core steps are the word goals': wheels, tracks, pizzas.
   Without a calculator every answer is in terms of π (CI5): a single number of π, since the app's answer box has no π key for a + bπ.
   Levels 1 to 3 are drawn; at 4 and 5 words only. Guide: word-problems-fill-guide.md. Helpers: var, prefix cr. */
var crCirc = (r, show, u) => ({shape: {k: 'circle', r, show, lab: show === 'r' ? {r: `${r} ${u}`} : {d: `${2 * r} ${u}`}}});
var crSemi = (r, u) => ({shape: {k: 'pm', words: 'A semicircle', it: [{t: 'arc', c: [0, 0], r, a0: 0, a1: 180}, {t: 'line', a: [-r, 0], b: [r, 0]}, {t: 'dot', c: [0, 0]}, {t: 'text', at: [0, 0], s: `${2 * r} ${u}`, dy: 16, anc: 'middle', of: [[-r, 0], [r, 0]]}]}});
var crSector = (r, ang, u, words) => ({shape: {k: 'pm', words, it: [{t: 'area', d: [[['L', [0, 0]], ['A', [0, 0], r, 0, ang]]], fill: false}, {t: 'dot', c: [0, 0]},
  {t: 'text', at: [r / 2, 0], s: `${r} ${u}`, dy: 14, anc: 'middle', of: [[0, 0], [r, 0]]}]}});
var crPi = k => k === 1 ? 'π' : `${nstr(k)}π`;

/* ---- Level 1 ---- */
T({id: 'ci-1a', type: 1, needs: ['CI1'], areas: ['GC'], skel: 'radius-to-diameter-and-back', ctx: 'leisure', style: 'plain', cur: '', marks: 1,
  desc: 'a round table, pond, clock or trampoline with its radius or diameter given (drawn): the other one',
  gen: () => {
    const [what, lo, hi, u] = pick([['A round table', 30, 70, 'cm'], ['A circular pond', 2, 9, 'm'], ['A clock face', 10, 25, 'cm'], ['A round trampoline', 2, 5, 'm'], ['A round rug', 50, 90, 'cm'], ['A circular flower bed', 2, 8, 'm']]);
    const r = ri(lo, hi), toD = Math.random() < .5;
    return W(toD ? `${what} has a radius of ${r} ${u}. Work out its diameter.` : `${what} has a diameter of ${2 * r} ${u}. Work out its radius.`, toD ? 2 * r : r,
      [toD ? `Diameter = 2 × radius = 2 × ${r} = ${2 * r} ${u}` : `Radius = diameter ÷ 2 = ${2 * r} ÷ 2 = ${r} ${u}`], {suf: ' ' + u, fig: crCirc(r, toD ? 'r' : 'd', u),
        wrongs: miss(toD ? 2 * r : r, toD ? [[String(r / 2), 'The diameter goes right across: it is twice the radius.']] : [[String(4 * r), 'The radius is half the diameter: divide by 2.']])});
  }});

T({id: 'ci-1b', type: 1, needs: ['CI5'], areas: ['GC'], skel: 'circumference-in-terms-of-pi', ctx: 'travel', style: 'plain', cur: '', marks: 1,
  desc: 'a wheel, hoop, plate or track with its diameter or radius given (drawn): the circumference in terms of π',
  gen: () => {
    const [what, lo, hi, u] = pick([['A bike wheel', 25, 35, 'cm'], ['A hula hoop', 35, 50, 'cm'], ['A dinner plate', 10, 14, 'cm'], ['A round mirror', 15, 30, 'cm'], ['A circular running track', 30, 60, 'm'], ['A round clock', 10, 25, 'cm'],
      ['A circular pond', 2, 9, 'm'], ['A round table', 30, 60, 'cm'], ['A round badge', 2, 4, 'cm'], ['A circular flower bed', 2, 8, 'm']]), r = ri(lo, hi), byR = Math.random() < .4;
    return W(`${what} has a ${byR ? 'radius' : 'diameter'} of ${byR ? r : 2 * r} ${u}. Write its circumference in terms of π.`, 2 * r,
      byR ? [`Circumference = 2 × π × radius = 2 × π × ${r} = ${crPi(2 * r)} ${u}`] : [`Circumference = π × diameter = π × ${2 * r} = ${crPi(2 * r)} ${u}`], {suf: `π ${u}`, fig: crCirc(r, byR ? 'r' : 'd', u),
      wrongs: miss(2 * r, byR ? [[String(r), 'Circumference is 2 × π × radius: double the radius.'], [String(r * r), 'That is the area, πr². Circumference is 2πr.']] : [[String(r), 'Circumference is π × diameter, not π × radius.'], [String(4 * r), `π × ${2 * r}: don't double the diameter.`]])});
  }});

/* ---- Level 2 ---- */
T({id: 'ci-2a', type: 2, needs: ['CI5', 'CI1'], areas: ['GC'], skel: 'area-from-diameter-in-terms-of-pi', ctx: 'food', style: 'aqa', cur: '', marks: 2,
  desc: 'a pizza, round rug, cake, pond or lawn with its diameter (or radius) given (drawn): the area in terms of π',
  gen: () => {
    const [what, lo, hi, u, verb] = pick([['A pizza', 8, 20, 'cm', 'the top of the pizza'], ['A round cake', 8, 15, 'cm', 'the top of the cake'], ['A round rug', 2, 4, 'm', 'the rug'], ['A circular pond', 2, 10, 'm', 'the surface of the pond'],
      ['A round table', 30, 70, 'cm', 'the table top'], ['A circular lawn', 3, 15, 'm', 'the lawn'], ['A round coaster', 4, 6, 'cm', 'the coaster'], ['A round mirror', 10, 35, 'cm', 'the mirror'], ['A round trampoline', 2, 5, 'm', 'the trampoline'], ['A circular play mat', 2, 3, 'm', 'the mat']]), r = ri(lo, hi), A = r * r, byR = Math.random() < .3;
    return W(`${what} has a ${byR ? 'radius' : 'diameter'} of ${byR ? r : 2 * r} ${u}. Work out the area of ${verb}. Give your answer in terms of π.`, A, [...(byR ? [] : [`Radius: ${2 * r} ÷ 2 = ${r} ${u}`]), `Area = π × ${r}² = ${crPi(A)} ${u}²`], {suf: `π ${u}²`, fig: crCirc(r, byR ? 'r' : 'd', u),
      wrongs: miss(A, [[String(4 * A), `Halve the diameter first: the radius is ${r} ${u}.`], [String(2 * r), 'That is the circumference. Area is πr².'], [String(r), `Square the radius: ${r}² = ${r} × ${r} = ${A}.`]])});
  }});

T({id: 'ci-2b', type: 2, needs: ['CI6', 'CI5'], areas: ['GC'], skel: 'semicircle-or-quarter-area-in-terms-of-pi', ctx: 'building', style: 'cam', cur: '', marks: 2,
  desc: 'a semicircular rug, window or stage (diameter given), or a quarter-circle lawn or shelf (radius given), drawn: its area in terms of π',
  gen: () => {
    const q = Math.random() < .4, n = q ? 4 : 2;
    const [what, u, lo, hi] = q ? pick([['A lawn', 'm', 2, 12], ['A corner shelf', 'cm', 20, 40], ['A patio', 'm', 2, 6], ['A flower bed', 'm', 2, 8], ['A sandpit', 'm', 2, 4]])
      : pick([['A rug', 'cm', 40, 80], ['A window', 'cm', 40, 80], ['A flower bed', 'm', 2, 6], ['A stage', 'm', 2, 8], ['A table top', 'cm', 40, 70], ['A sticker', 'cm', 2, 8], ['A badge', 'cm', 2, 6], ['A mirror', 'cm', 30, 60], ['A garden pond', 'm', 2, 6], ['A doormat', 'cm', 30, 50]]);
    const R = 2 * ri((q ? Math.max(lo, 4) : lo) / 2, hi / 2), AA = R * R / n, byR = !q && Math.random() < .3;
    const fig = q ? {shape: {k: 'pm', words: 'A quarter circle', it: [{t: 'area', d: [[['L', [0, 0]], ['A', [0, 0], R, 0, 90]]], fill: false}, {t: 'text', at: [R / 2, 0], s: `${R} ${u}`, dy: 14, anc: 'middle', of: [[0, 0], [R, 0]]}]}} : byR ? {shape: {k: 'pm', words: 'A semicircle', it: [{t: 'arc', c: [0, 0], r: R, a0: 0, a1: 180}, {t: 'line', a: [-R, 0], b: [R, 0]}, {t: 'dot', c: [0, 0]}, {t: 'line', a: [0, 0], b: [0, R], s: 'dash'}, {t: 'text', at: [0, R / 2], s: `${R} ${u}`, dx: 8, anc: 'start', of: [[0, 0], [0, R]]}]}} : crSemi(R, u);
    return W(q ? `${what} is a quarter of a circle with a radius of ${R} ${u}. Work out its area. Give your answer in terms of π.` : `${what} is a semicircle with a ${byR ? 'radius' : 'diameter'} of ${byR ? R : 2 * R} ${u}. Work out its area. Give your answer in terms of π.`, AA,
      [...(q || byR ? [] : [`Radius: ${2 * R} ÷ 2 = ${R} ${u}`]), `Whole circle: π × ${R}² = ${crPi(R * R)}`, `${q ? 'A quarter' : 'Half'} of it: ${R * R} ÷ ${n} = ${AA}, so ${crPi(AA)} ${u}²`],
      {suf: `π ${u}²`, fig, wrongs: miss(AA, [[String(R * R), `That is the whole circle. Divide by ${n}.`], ...(q ? [[nstr(R * R / 2), 'A quarter circle: divide by 4, not 2.']] : [[String(2 * R * R), 'Halve the diameter first, then halve the circle.']]), [nstr(2 * R / n), 'That uses the circumference. Area is πr².']])});
  }});

/* ---- Level 3 ---- */
T({id: 'ci-3a', type: 3, needs: ['CI8', 'CI5'], areas: ['GC'], skel: 'ring-shaped-path-area-exact', ctx: 'nature', style: 'edexcel', cur: '', marks: 3,
  desc: 'a circular pond or fountain with a path of the same width all round: the area of the path (a ring), in terms of π',
  gen: () => {
    const [inner, outer, lo, hi, wmax] = pick([['circular pond', 'path', 2, 8, 2], ['round fountain', 'paved edge', 2, 6, 2], ['circular lawn', 'gravel path', 4, 12, 2], ['round flower bed', 'border of bark', 2, 6, 1], ['round swimming pool', 'tiled edge', 3, 8, 2], ['circular sandpit', 'grass strip', 2, 3, 1], ['round bandstand', 'brick path', 3, 6, 3]]), r = ri(lo, hi), w = ri(1, wmax), R = r + w, A = R * R - r * r;
    const out = Math.random() < .4;
    return W(out ? `A ${inner} has a ${outer} ${w} m wide all the way round it. The ${inner} and the ${outer} together make a circle with a diameter of ${2 * R} m. Work out the area of the ${outer}. Give your answer in terms of π.` : `A ${inner} has a radius of ${r} m. A ${outer} ${w} m wide goes all the way round it. Work out the area of the ${outer}. Give your answer in terms of π.`, A,
      [out ? `Outer radius: ${2 * R} ÷ 2 = ${R} m, ${inner} radius: ${R} − ${w} = ${r} m` : `Outer radius: ${r} + ${w} = ${R} m`, `Whole circle: π × ${R}² = ${crPi(R * R)}`, `${inner[0].toUpperCase() + inner.slice(1)}: π × ${r}² = ${crPi(r * r)}`, `${crPi(R * R)} − ${crPi(r * r)} = ${crPi(A)} m²`],
      {suf: 'π m²', fig: {shape: {k: 'pm', words: `Two circles with the same centre: radii ${r} m and ${R} m`, it: [{t: 'area', d: [[['A', [0, 0], R, 0, 360]]], fill: false}, {t: 'area', d: [[['A', [0, 0], r, 0, 360]]], fill: false}, {t: 'dot', c: [0, 0]},
        {t: 'line', a: [0, 0], b: [r, 0]}, {t: 'line', a: [r, 0], b: [R, 0], s: 'dash'}, {t: 'text', at: [r / 2, 0], s: `${r} m`, dy: -12, anc: 'middle', of: [[0, 0], [r, 0]]}, {t: 'text', at: [(r + R) / 2, 0], s: `${w} m`, dy: -12, anc: 'middle', of: [[r, 0], [R, 0]]}]}}, wrongs: miss(A, [[String(w * w), `Take the ${inner} away from the whole circle, not the width squared.`], [String(R * R), `That is the ${inner} and the ${outer} together. Take the ${inner} away.`], [String((r + 2 * w) ** 2 - r * r), `The ${outer} is ${w} m wide, so the outer radius is ${r} + ${w}, not ${r} + ${2 * w}.`]])});
  }});

T({id: 'ci-3b', type: 3, needs: ['CI1', 'CI5', 'CI6'], areas: ['GC'], skel: 'round-table-radius-circumference-area-half-exact', ctx: 'leisure', style: 'cam', cur: '', marks: 4, hub: 'core',
  desc: 'in parts: a round table top or trampoline: its radius, its circumference and its area in terms of π, then half of it',
  gen: () => {
    const [what, lo, hi, u] = pick([['round table top', 30, 60, 'cm'], ['round trampoline', 2, 5, 'm'], ['circular pond', 2, 8, 'm'], ['round rug', 2, 3, 'm']]), r = ri(lo, hi), name = nm();
    return P(`${name}'s ${what} has a diameter of ${2 * r} ${u}.`, [
      W('Write down its radius.', r, [`${2 * r} ÷ 2 = ${r} ${u}`], {suf: ' ' + u, marks: 1, wrongs: miss(r, [[String(4 * r), 'The radius is half the diameter.']])}),
      W('Work out its circumference. Give your answer in terms of π.', 2 * r, [`π × ${2 * r} = ${crPi(2 * r)} ${u}`], {suf: `π ${u}`, marks: 1, wrongs: miss(2 * r, [[String(r * r), 'That is the area. Circumference is π × diameter.']])}),
      W(`${name} covers half of it with a cloth. Work out the area of the cloth. Give your answer in terms of π.`, r * r / 2, [`Whole area: π × ${r}² = ${crPi(r * r)}`, `Half: ${crPi(r * r / 2)} ${u}²`], {suf: `π ${u}²`, marks: 2,
        wrongs: miss(r * r / 2, [[String(r * r), 'That is the whole circle. The cloth covers half.'], [String(2 * r * r), 'Use the radius, not the diameter, and then halve.']])})]);
  }});

/* ---- Level 4: all calculator ---- */
T({id: 'ci-4a', type: 4, needs: ['CI2', 'MO6'], areas: ['GC', 'FM'], skel: 'fence-round-a-circle-whole-metres-cost', ctx: 'building', style: 'cam', cur: '$', marks: 3, calc: true, tw: ['interpret'],
  desc: 'a circular pond, pen or flower bed: its circumference, fencing bought in whole metres, then the cost',
  gen: () => {
    for (;;) {
      const [what, lo, hi] = pick([['a circular pond', 15, 60], ['a circular sheep pen', 30, 80], ['a circular flower bed', 15, 40], ['a round paddling pool', 12, 30], ['a round fire pit', 10, 20], ['a round vegetable patch', 15, 35]]), r = ri(lo, hi) / 10, C = 2 * Math.PI * r, m = Math.ceil(C), p = pick([4, 5, 6, 8, 9, 12, 15]);
      if (r * 10 % 10 === 0 || C - Math.floor(C) < .1 || Math.ceil(C) - C < .05) continue;
      return W(`A fence goes all the way round ${what} with a radius of ${nstr(r)} m. Fencing is sold in whole metres and costs $${p} a metre. Work out the cost of the fencing.`, m * p,
        [`Circumference: 2 × π × ${nstr(r)} = ${full(C)} m`, `Buy ${m} m (${m - 1} m is not enough)`, `${m} × ${p} = $${m * p}`], {pre: '$', sol: crCirc(r, 'r', 'm'),
          wrongs: miss(m * p, [[String((m - 1) * p), `${m - 1} m is not enough to go all the way round. Round up.`], [String(Math.ceil(Math.PI * r) * p), 'The circumference is 2 × π × radius, or π × diameter.'], [String(Math.ceil(Math.PI * r * r) * p), 'That uses the area. A fence goes round the edge.']])});
    }
  }});

T({id: 'ci-4b', type: 4, needs: ['CI3', 'P3'], areas: ['GC', 'RP'], skel: 'pizza-areas-better-value-calculator', ctx: 'food', style: 'aqa', cur: '£', marks: 3, calc: true,
  desc: 'two round pizzas (or cakes, or pies) of different sizes and prices: the area of the larger to 3 significant figures, and which is better value',
  gen: () => {
    for (;;) {
      const d1 = pick([20, 22, 24, 25, 26]), d2 = pick([30, 32, 35, 36, 40]), p1 = pick([5, 6, 7, 8]), p2 = pick([9, 10, 11, 12, 13, 14]), A1 = Math.PI * (d1 / 2) ** 2, A2 = Math.PI * (d2 / 2) ** 2;
      const u1 = A1 / p1, u2 = A2 / p2;
      if (Math.abs(u1 - u2) / Math.min(u1, u2) < .08 || !clear3sf(A2)) continue;
      const [food, s, L] = pick([['pizza', 'A small pizza', 'A large pizza'], ['cake', 'A small cake', 'A large cake'], ['pie', 'A small pie', 'A large pie'], ['tart', 'A small tart', 'A large tart'], ['quiche', 'A small quiche', 'A large quiche']]), best = u2 > u1 ? 'The large one' : 'The small one';
      const ask = pick([`Work out the area of the large ${food}, to 3 significant figures. Which is better value?`, `Find the area of the large ${food}, to 3 significant figures. Which gives more for each £1?`, `Work out the area of the large one, to 3 significant figures. Which ${food} is better value?`]);
      return W(`${s}: diameter ${d1} cm, £${p1}. ${L}: diameter ${d2} cm, £${p2}. ${ask}`, to3sf(A2),
        [`Radii: ${d2} ÷ 2 = ${nstr(d2 / 2)} cm and ${d1} ÷ 2 = ${nstr(d1 / 2)} cm`, `Large: π × ${nstr(d2 / 2)}² = ${full(A2)} = ${to3sf(A2)} cm²`, `Small: π × ${nstr(d1 / 2)}² = ${full(A1)} cm²`, `For each £1: large ${full(u2)} cm², small ${full(u1)} cm²`, `${best} gives more for each £1`],
        {suf: ' cm²', sf3: A2, pick: {opts: ['The small one', 'The large one'], a: best}, sol: crCirc(d2 / 2, 'd', 'cm'),
          wrongs: miss(to3sf(A2), [[to3sf(Math.PI * d2 * d2), 'Halve the diameter first: area is π × radius².'], [to3sf(Math.PI * d2), 'That is the circumference. Area is πr².']])});
    }
  }});

T({id: 'ci-4c', type: 4, needs: ['CI4', 'UM2'], areas: ['GC', 'NU'], skel: 'radius-back-from-area-or-distance-in-cm-calculator', ctx: 'nature', style: 'edexcel', cur: '', marks: 3, calc: true, tw: ['back', 'convert'],
  desc: 'a round rug, mat or pond with its area in m² (or a wheel that travels a distance in m in a number of turns): the radius in centimetres, to 3 significant figures',
  gen: () => {
    for (;;) {
      if (Math.random() < .5) {
        const [what, lo, hi] = pick([['A round rug', 10, 50], ['A round mat', 5, 20], ['A round table cloth', 10, 30], ['A circular pond', 30, 99], ['A round paddling pool', 20, 60]]), A = ri(lo, hi) / 10, r = Math.sqrt(A / Math.PI) * 100;
        if (A * 10 % 10 === 0 || !clear3sf(r)) continue;
        return W(`${what} has an area of ${nstr(A)} m². Work out its radius in centimetres. Give your answer correct to 3 significant figures.`, to3sf(r),
          [`π × r² = ${nstr(A)}`, `r² = ${nstr(A)} ÷ π = ${full(A / Math.PI)}`, `r = √${full(A / Math.PI)} = ${full(r / 100)} m`, `× 100 = ${full(r)} = ${to3sf(r)} cm`],
          {suf: ' cm', sf3: r, sol: {shape: {k: 'circle', r: 1, show: 'r', lab: {r: 'r'}}},
            wrongs: miss(to3sf(r), [[to3sf(r / 100), 'That is in metres. There are 100 cm in a metre.'], [to3sf(A / Math.PI * 100), 'That is r². Take the square root before changing to cm.'], [to3sf(Math.sqrt(A * 10000 / Math.PI) / 10), 'An area in m² changes to cm² by × 10 000, not × 100. Find r in metres first.']])});
      }
      const [what, lo, hi] = pick([['The wheel of a bike', 25, 35], ['The wheel of a scooter', 8, 12], ['The wheel of a pram', 9, 15], ['The wheel of a wheelchair', 27, 33]]), n = ri(10, 60), r0 = ri(lo * 10, hi * 10) / 10, d = Math.round(2 * Math.PI * r0 * n / 100 * 10) / 10, r = d * 100 / (2 * Math.PI * n);
      if (!clear3sf(r) || d * 10 % 10 === 0) continue;
      return W(`${what} turns ${n} times and travels ${nstr(d)} m. It does not slip. Work out the radius of the wheel in centimetres. Give your answer correct to 3 significant figures.`, to3sf(r),
        [`One turn: ${nstr(d)} ÷ ${n} = ${full(d / n)} m`, `× 100 = ${full(d * 100 / n)} cm, the circumference`, `r = ${full(d * 100 / n)} ÷ (2 × π) = ${full(r)} = ${to3sf(r)} cm`],
        {suf: ' cm', sf3: r, sol: {shape: {k: 'circle', r: 1, show: 'r', lab: {r: 'r'}}},
          wrongs: miss(to3sf(r), [[to3sf(r * 2), 'That is the diameter. Halve it.'], [to3sf(r / 100), 'That is in metres. There are 100 cm in a metre.'], [to3sf(d * 100 / n), 'That is the circumference of the wheel. Divide by 2 × π.']])});
    }
  }});

T({id: 'ci-4d', type: 4, needs: ['CI7', 'AN3'], areas: ['GC', 'GA'], skel: 'last-slice-angle-round-centre-then-sector', ctx: 'food', style: 'cam', cur: '', marks: 4, calc: true,
  desc: 'a round pizza, cake or pie cut from the centre: three slices with given angles are eaten; the angle of what is left, then its area or curved edge, to 3 significant figures',
  gen: () => {
    for (;;) {
      const ang = 5 * ri(5, 30), r = ri(4, 15), area = Math.random() < .55, v = area ? ang / 360 * Math.PI * r * r : ang / 360 * 2 * Math.PI * r;
      const e1 = 5 * ri(8, 24), e2 = 5 * ri(8, 24), e3 = 360 - ang - e1 - e2;
      if (e3 < 30 || e3 > 140 || new Set([e1, e2, e3, ang]).size < 4 || !clear3sf(v)) continue;
      const [food, u] = pick([['pizza', 'cm'], ['cake', 'cm'], ['pie', 'cm'], ['cheese', 'cm'], ['tart', 'cm']]);
      return W(`A round ${food} has a radius of ${r} ${u}. It is cut into slices from the centre. Three slices, with angles ${e1}°, ${e2}° and ${e3}°, are eaten. The rest of the ${food} is left in one piece. Work out ${area ? 'the area of the top of the piece that is left' : 'the length of the curved edge of the piece that is left'}. Give your answer correct to 3 significant figures.`, to3sf(v),
        [`Angles round the centre add to 360°: 360 − ${e1} − ${e2} − ${e3} = ${ang}°`, area ? `${ang}/360 × π × ${r}² = ${full(v)}` : `${ang}/360 × 2 × π × ${r} = ${full(v)}`, `= ${to3sf(v)} ${area ? u + '²' : u} (3 s.f.)`],
        {suf: area ? ` ${u}²` : ' ' + u, sf3: v, sol: crSector(r, ang, u, `The piece that is left: radius ${r} ${u}, angle ${ang}°`),
          wrongs: miss(to3sf(v), area ? [[to3sf(Math.PI * r * r), 'That is the whole top. Take the fraction that is left.'], [to3sf(ang / 360 * 2 * Math.PI * r), 'That is the curved edge. The area uses π × r².'], [to3sf((360 - ang) / 360 * Math.PI * r * r), 'That is the part that was eaten.']]
            : [[to3sf(2 * Math.PI * r), 'That is the whole edge. Take the fraction that is left.'], [to3sf(ang / 360 * Math.PI * r * r), 'That is the area. The curved edge uses 2 × π × r.']])});
    }
  }});

/* ---- Level 5 ---- */
T({id: 'ci-5a', type: 5, needs: ['CI7', 'CI5', 'CI4'], areas: ['GC'], skel: 'sector-area-then-angle-back-then-radius-back', ctx: 'food', style: 'cam', cur: '', marks: 6, hub: 'ext', tw: ['back'],
  desc: 'in parts: slices of a round cake or pizza: a slice\'s area in terms of π, the angle of another slice from its area, then the radius of another cake from a slice\'s area and angle',
  gen: () => {
    for (;;) {
      const r = ri(6, 12), N = [3, 4, 5, 6, 8, 9, 10, 12], n1 = pick(N), n2 = pick(N), n3 = pick(N), R = ri(4, 12), k1 = r * r / n1, k2 = r * r / n2, k3 = R * R / n3;
      if (!Number.isInteger(k1) || !Number.isInteger(k2) || !Number.isInteger(k3) || n1 === n2 || R === r) continue;
      const a1 = 360 / n1, a2 = 360 / n2, a3 = 360 / n3, food = pick(['cake', 'pizza', 'pie', 'cheese']);
      return P(`A round ${food} has a radius of ${r} cm. It is cut into slices from the centre.`, [
        W(`One slice has an angle of ${a1}° at the centre. Work out the area of its top. Give your answer in terms of π.`, k1, [`${a1}° is 1/${n1} of 360°`, `Whole top: π × ${r}² = ${crPi(r * r)}`, `${r * r} ÷ ${n1} = ${k1}, so ${crPi(k1)} cm²`], {suf: 'π cm²', marks: 2,
          wrongs: miss(k1, [[nstr(2 * r / n1), 'That uses 2 × π × r, the circumference. Area uses π × r².'], [String(r * r), 'That is the whole top. Take the fraction of it.']])}),
        W(`Another slice has a top with an area of ${crPi(k2)} cm². Work out its angle at the centre.`, a2, [`Whole top: π × ${r}² = ${crPi(r * r)}`, `${r * r} ÷ ${k2} = ${n2}, so the slice is 1/${n2} of the ${food}`, `360 ÷ ${n2} = ${a2}°`], {suf: '°', marks: 2,
          wrongs: miss(a2, [[String(n2), `The slice is 1/${n2} of the ${food}. Find 1/${n2} of 360°.`], [nstr(360 * k2 / 100), 'Compare it with the whole top, π × r², not with 100.']])}),
        W(`A slice of a different round ${food} has an angle of ${a3}° and a top with an area of ${crPi(k3)} cm². Work out the radius of that ${food}.`, R, [`${a3}° is 1/${n3} of 360°`, `Whole top: ${k3} × ${n3} = ${R * R}, so ${crPi(R * R)}`, `r² = ${R * R}, r = ${R} cm`], {suf: ' cm', marks: 2,
          wrongs: miss(R, [[String(R * R), 'That is r². Take the square root.']])})]);
    }
  }});

T({id: 'ci-5b', type: 5, needs: ['CI6', 'CI8', 'CI5'], areas: ['GC'], skel: 'semicircle-logo-two-small-semicircles-cut-out-exact', ctx: 'school', style: 'aqa', cur: '', marks: 4,
  desc: 'a logo: a large semicircle with two small semicircles cut out along its straight edge, side by side: the area left, in terms of π',
  gen: () => {
    for (;;) {
      const [thing, verb, top] = pick([['logo', 'draws', 40], ['badge', 'designs', 12], ['card', 'cuts out', 24], ['sticker', 'designs', 16], ['stencil', 'cuts out', 30], ['logo', 'paints', 40]]), a = 2 * ri(2, 10), b = 2 * ri(2, 10), D = a + b, big = D * D / 8, s1 = a * a / 8, s2 = b * b / 8, A = big - s1 - s2, who = nm();
      if (a === b || D > top || D < 8 || !Number.isInteger(big) && D % 4) continue;
      const half = (d) => `radius ${d / 2}, π × ${d / 2}² ÷ 2 = ${crPi(d * d / 8)}`;
      return W(`${who} ${verb} a ${thing}. It starts as a semicircle with a diameter of ${D} cm. Two smaller semicircles, with diameters ${a} cm and ${b} cm, are cut out side by side along the straight edge. Work out the area of the ${thing} that is left. Give your answer in terms of π.`, A,
        [`Large semicircle: ${half(D)}`, `Small ones: ${half(a)} and ${half(b)}`, `${big} − ${s1} − ${s2} = ${A}, so ${crPi(A)} cm²`],
        {suf: 'π cm²', sol: {shape: {k: 'pm', words: `The ${thing}: a semicircle of diameter ${D} cm with semicircles of diameter ${a} cm and ${b} cm cut out along its straight edge`, it: [{t: 'area', d: [[['A', [0, 0], D / 2, 0, 180], ['A', [-D / 2 + a / 2, 0], a / 2, 180, 360], ['A', [D / 2 - b / 2, 0], b / 2, 180, 360]]], fill: false}]}},
          wrongs: miss(A, [[String(big - s1), 'There are two small semicircles to take away.'], [String(4 * A), 'Use the radius: half of each diameter.'], [String(big), 'Take the two small semicircles away.'], [String(2 * A), 'Each piece is a semicircle: halve each whole circle.']])});
    }
  }});
