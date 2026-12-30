/* BATCH 0, the models: one question for each geometry and statistics area (WP-25, 25 Dec 2026). They are also the models for sets 24 on: between
   them they use every kind of drawing and answer that was new. Guide: word-problems-fill-guide.md. Helpers: var, prefix on. */

// Perimeter and area: a complicated shape, so it is drawn at level 4, with two sides left for the student to find.
T({id: 'one-gp-4a', type: 4, needs: ['PA7'], areas: ['GP'], skel: 'l-shape-area-then-cost', ctx: 'building', style: 'cam', cur: '$', marks: 4,
  desc: 'an L-shaped floor or lawn: the area, then the cost at so much a square metre',
  gen: () => {
    const [what, stuff, costs] = pick([['a patio', 'Paving costs', [20, 25, 30]], ['a lawn', 'Turf costs', [5, 6, 8]], ['a classroom floor', 'Carpet costs', [12, 15, 20]], ['a dance studio floor', 'Wooden flooring costs', [25, 30, 40]], ['a play area', 'Rubber matting costs', [15, 20, 25]], ['a garage floor', 'Floor paint costs', [3, 4, 6]]]);
    let L_, H, a, b, A; do { L_ = ri(6, 12); b = ri(2, 6); H = b + ri(2, 6); a = ri(2, L_ - 2); A = L_ * b + a * (H - b); } while (A > 99 || A % 10 === 0 || a === b || L_ === H);
    const c = pick(costs), part = a * (H - b), base = L_ * b;
    return W(`The diagram shows the plan of ${what}. ${stuff} $${c} for each square metre. Work out the total cost of covering it.`, A * c,
      [`Split it into two rectangles`, `Bottom: ${L_} × ${b} = ${base} m²`, `The top part is ${H} − ${b} = ${H - b} m high`, `Top: ${a} × ${H - b} = ${part} m²`, `${base} + ${part} = ${A} m²`, `${A} × ${c} = $${A * c}`],
      {pre: '$', fig: {shape: {k: 'L', W: L_, H, a, b, lab: {s0: `${L_} m`, s1: `${b} m`, s4: `${a} m`, s5: `${H} m`}}},
        wrongs: miss(A * c, [[(base + a * H) * c, `The top part isn't ${H} m high: take away the ${b} m below it.`], [L_ * H * c, 'That is the whole rectangle. One corner is missing.'], [2 * (L_ + H) * c, 'That uses the perimeter. Covering it needs the area.'], [A, 'That is the area. Now work out the cost.']])});
  }});

// Circles: a calculator question at level 3, so it is drawn and asks for 1 decimal place.
T({id: 'one-gc-3a', type: 4, needs: ['CI2', 'N11'], areas: ['GC'], skel: 'wheel-turns-distance', ctx: 'travel', style: 'edexcel', cur: '', marks: 3, calc: true, tw: ['convert'],
  desc: 'a wheel of known diameter (or radius) turns a number of times: how far it travels, in metres',
  gen: () => {
    for (;;) {
      const [w, lo, hi] = pick([['The wheel of a bike', 50, 70], ['The wheel of a wheelchair', 55, 65], ['The wheel of a scooter', 16, 24], ['The wheel of a pram', 18, 30], ['The wheel of a shopping trolley', 10, 16], ['The wheel of a wheelbarrow', 30, 42]]);
      const d = 2 * ri(lo / 2, hi / 2), r = d / 2, byR = Math.random() < .35, n = ri(6, 60), v = Math.PI * d * n / 100, at = k => to3sf(v * k);
      if (n % 10 === 0 && Math.random() < .5 || !clear3sf(v) || to3sf(3.142 * d * n / 100) !== to3sf(v)) continue;
      return W(`${w} has a ${byR ? 'radius' : 'diameter'} of ${byR ? r : d} cm. The wheel makes ${n} complete turns without slipping. Work out how far it travels. Give your answer in metres, correct to 3 significant figures.`, to3sf(v),
        [...(byR ? [`Diameter: 2 × ${r} = ${d} cm`] : []), `One turn is the circumference: π × ${d} = ${full(Math.PI * d)} cm`, `${n} turns: ${full(Math.PI * d)} × ${n} = ${full(Math.PI * d * n)} cm`, `÷ 100 = ${full(v)} m`, `= ${to3sf(v)} m (3 s.f.)`],
        {suf: ' m', sf3: v, sol: {shape: {k: 'circle', r, show: byR ? 'r' : 'd', lab: byR ? {r: `${r} cm`} : {d: `${d} cm`}}},
          wrongs: miss(to3sf(v), [[byR ? at(.5) : at(2), byR ? 'Circumference is π × diameter. You were given the radius.' : 'You were given the diameter, so don\'t double it: circumference is π × diameter.'], [to3sf(v * 100), 'That is in centimetres. Change it to metres.'], [to3sf(v * 10), 'There are 100 cm in a metre.'], [to3sf(Math.PI * r * r * n / 100), 'That uses the area. The wheel rolls along its edge, so use the circumference.']])});
    }
  }});

// Pythagoras: words only at level 4, with the sketch shown in the solution, and 3 significant figures.
T({id: 'one-gy-4a', type: 4, needs: ['PY2'], areas: ['GY'], skel: 'two-legs-then-straight-back-total', ctx: 'travel', style: 'cam', cur: '', marks: 4, calc: true,
  desc: 'two legs at right angles, then straight back to the start: the total distance',
  gen: () => {
    for (;;) {
      const [who, from, go, u, lens] = pick([['A boat', 'harbour', 'sails', 'km', () => ri(6, 36) / 2], ['A drone', 'base', 'flies', 'm', () => ri(6, 45) * 20], ['A walker', 'campsite', 'walks', 'km', () => ri(4, 14) / 2], ['A helicopter', 'airfield', 'flies', 'km', () => ri(12, 90)], ['A robot lawnmower', 'charging point', 'drives', 'm', () => ri(5, 38)]]);
      const a = lens(), b = lens(), h = Math.hypot(a, b), v = a + b + h;      // a across, b up or down
      if (a === b || Math.min(a, b) / Math.max(a, b) < .35 || Math.abs(h - Math.round(h * 2) / 2) < 1e-6 || !clear3sf(v)) continue;
      const up = Math.random() < .5 ? 1 : -1, right = Math.random() < .5 ? 1 : -1, first = Math.random() < .5, V_ = `${b} ${u} due ${up > 0 ? 'north' : 'south'}`, H_ = `${a} ${u} due ${right > 0 ? 'east' : 'west'}`;
      const sx = first ? right : -right, sy = first ? -up : up;      // where the two ends sit from the right-angled corner
      return W(`${who} leaves ${/^A robot|^A drone/.test(who) ? "its" : "a"}${from === "airfield" ? "n" : ""} ${from}, ${go} ${first ? V_ : H_}, then ${first ? H_ : V_}, then goes straight back to the ${from}. Work out the total length of the journey. Give your answer correct to 3 significant figures.`, to3sf(v),
        ['The last part is the hypotenuse of a right-angled triangle', `x² = ${a}² + ${b}² = ${nstr(a * a + b * b)}`, `x = √${nstr(a * a + b * b)} = ${full(h)}`, `${a} + ${b} + ${full(h)} = ${full(v)}`, `= ${to3sf(v)} ${u} (3 s.f.)`],
        {suf: ' ' + u, sf3: v, sol: {shape: {k: 'rt', a, b, rot: sy > 0 ? 0 : 180, flip: sy > 0 ? sx < 0 : sx > 0, lab: {s0: `${a} ${u}`, s1: 'x', s2: `${b} ${u}`}}},
          wrongs: miss(to3sf(v), [[to3sf(h), 'That is only the last part of the journey. The question asks for all of it.'], [to3sf(a + b + a * a + b * b), 'Adding the squares gives x². Take the square root.'], [nstr(a + b), 'That leaves out the way back.'], [to3sf(a + b + Math.sqrt(Math.abs(a * a - b * b))), 'The way back is the longest side, so add the squares.']])});
    }
  }});

// Shapes and symmetry: a choice, with a note for the mistake behind every wrong option.
var onQ = {      // [the shape drawn in the solution, its clues, how they settle it]
  parallelogram: [[[0, 0], [5, 0], [7, 3], [2, 3]], [['Its opposite sides are parallel, but it has no lines of symmetry.', 'Opposite sides parallel: a parallelogram, rhombus, rectangle or square', 'No lines of symmetry leaves only the parallelogram'], ['It has rotational symmetry of order 2, but no lines of symmetry.', 'A rectangle and a rhombus also have order 2, but they have two lines of symmetry', 'So it is a parallelogram']]],
  rhombus: [[[0, 0], [5, 0], [8, 4], [3, 4]], [['All four sides are equal, but it has no right angles.', 'Four equal sides: a square or a rhombus', 'No right angles, so it is a rhombus'], ['Its diagonals cross at right angles, and it has exactly two lines of symmetry.', 'Diagonals that cross at right angles: a square, rhombus or kite', 'A square has four lines of symmetry and a kite has one, so it is a rhombus']]],
  kite: [[[3, 0], [6, 4], [3, 6], [0, 4]], [['It has two pairs of equal sides, but no parallel sides.', 'No parallel sides: a kite, or a shape with no special name', 'Two pairs of equal sides, next to each other, so it is a kite'], ['One of its diagonals is a line of symmetry. The other is not.', 'A diagonal is a line of symmetry in a square, a rhombus or a kite', 'In a square and a rhombus both diagonals are, so it is a kite']]],
  trapezium: [[[0, 0], [7, 0], [5, 3], [1, 3]], [['It has exactly one pair of parallel sides.', 'Parallelograms, rhombuses, rectangles and squares have two pairs. A kite has none', 'One pair, so it is a trapezium'], ['Two of its sides are parallel. The other two are not.', 'So it has just one pair of parallel sides', 'That makes it a trapezium']]],
  rectangle: [[[0, 0], [7, 0], [7, 4], [0, 4]], [['All its angles are equal, but its sides are not all equal.', 'Four equal angles are 90° each: a rectangle or a square', 'The sides are not all equal, so it is a rectangle'], ['Its diagonals are equal, and it has exactly two lines of symmetry.', 'Equal diagonals and two lines of symmetry: a rectangle', 'A square also has equal diagonals, but four lines of symmetry']]],
  square: [[[0, 0], [5, 0], [5, 5], [0, 5]], [['It has four lines of symmetry.', 'A rectangle and a rhombus have two lines of symmetry, and a kite has one', 'Four lines of symmetry, so it is a square'], ['It has rotational symmetry of order 4.', 'It fits onto itself four times in a full turn, so its sides and angles are all equal', 'So it is a square']]]};
var onNo = {      // why each shape is not the answer: [the answer it is offered beside: the note]. A trapezium has at least one pair of parallel sides (Matt), so it can be true but not the most exact name
  parallelogram: {rhombus: 'The sides of an ordinary parallelogram are not all equal, and it has no lines of symmetry.', kite: 'A parallelogram has parallel sides, and no lines of symmetry.', trapezium: 'A parallelogram has two pairs of parallel sides, not one.', rectangle: 'An ordinary parallelogram has angles that are not all equal, and no lines of symmetry.', square: 'An ordinary parallelogram has no lines of symmetry, and rotational symmetry of order 2.'},
  rhombus: {parallelogram: 'A rhombus has two lines of symmetry: its diagonals.', kite: 'A rhombus has parallel sides, and both its diagonals are lines of symmetry.', trapezium: 'A rhombus has two pairs of parallel sides, not one.', rectangle: 'An ordinary rhombus has angles that are not all equal, and diagonals that are not equal.', square: 'An ordinary rhombus has two lines of symmetry, and rotational symmetry of order 2.'},
  kite: {parallelogram: 'A kite has no parallel sides, one line of symmetry and no rotational symmetry.', rhombus: 'A kite has two pairs of equal sides, but only one line of symmetry.', trapezium: 'A kite has no parallel sides.', rectangle: 'A kite has only one line of symmetry, and its angles are not all equal.', square: 'A kite has only one line of symmetry, and no rotational symmetry.'},
  trapezium: {parallelogram: 'Both pairs of its sides are parallel, so there is a more exact name than trapezium.', rhombus: 'Trapezium is not the most exact name: this shape has two pairs of parallel sides, and all its sides are equal.', kite: 'A trapezium has a pair of parallel sides, and its diagonals are not usually lines of symmetry.', rectangle: 'Trapezium is not the most exact name: this shape has two pairs of parallel sides, and all its angles are equal.', square: 'Trapezium is not the most exact name: this shape has four equal sides and four right angles.'},
  rectangle: {parallelogram: 'A rectangle has two lines of symmetry.', rhombus: 'An ordinary rectangle has sides that are not all equal, and diagonals that do not cross at right angles.', kite: 'A rectangle has parallel sides, and its diagonals are not usually lines of symmetry.', trapezium: 'A rectangle has two pairs of parallel sides, not one.', square: 'An ordinary rectangle has two lines of symmetry, and rotational symmetry of order 2.'},
  square: {parallelogram: 'A square has four lines of symmetry.', rhombus: 'A square has four right angles, and four lines of symmetry.', kite: 'A square has parallel sides, and both its diagonals are lines of symmetry.', trapezium: 'A square has two pairs of parallel sides, not one.', rectangle: 'The sides of a square are all equal, and it has four lines of symmetry.'}};
T({id: 'one-gs-2a', type: 2, needs: ['SH3', 'SH4', 'SH5', 'SH6'], areas: ['GS'], skel: 'name-the-quadrilateral-from-clues', ctx: 'building', style: 'aqa', cur: '', marks: 1,
  desc: 'a four-sided design described by its sides, angles or symmetry: name the shape',
  gen: () => {
    const T_ = Object.keys(onQ), a = pick(T_), [P_, clues] = onQ[a], [clue, ...why] = pick(clues), a_ = s => `A ${s}`;
    const wrong = shuf(T_.filter(s => s !== a)).slice(0, 3), who = nm(), thing = pick(['a badge', 'a garden pond', 'a stained glass window', 'a table top', 'a tile', 'a logo', 'a mirror', 'a flower bed']);
    return W(`${who} is designing ${thing} with four straight sides. ${clue} What is the best name for the shape?`, a_(a), why,
      {kind: 'choice', opts: shuf([a, ...wrong].map(a_)), notes: Object.fromEntries(wrong.map(s => [a_(s), onNo[s][a]])), sol: {shape: {k: 'pm', it: [{t: 'poly', p: P_}], words: a_(a), nonote: true}}});
  }});

// Transformations: a grid, coordinates to type, then a full description written in the book and marked by the student.
var onIn = P_ => P_.every(p => Math.abs(p[0]) <= 5 && Math.abs(p[1]) <= 5), onM = v => String(v).replace('-', '−'), onP = p => `(${onM(p[0])}, ${onM(p[1])})`;
T({id: 'one-gt-4a', type: 4, needs: ['TF3', 'TF10'], areas: ['GT'], skel: 'reflect-a-corner-then-describe-fully', ctx: 'school', style: 'cam', cur: '', marks: 5,
  desc: 'a triangle on a grid: where a corner goes in a reflection, then describe fully a rotation or an enlargement',
  gen: () => {
    for (;;) {
      const rot = Math.random() < .6, [p, q_] = rot ? pick([[1, 2], [1, 3], [2, 3], [2, 1], [3, 1], [3, 2]]) : pick([[1, 2], [2, 1], [1, 3], [3, 1]]), sx = pick([1, -1]), sy = pick([1, -1]), A = [ri(-5, 5), ri(-5, 5)];
      const P_ = [A, [A[0] + p * sx, A[1]], [A[0], A[1] + q_ * sy]], c = [ri(-3, 3), ri(-3, 3)], cw = Math.random() < .5, k = 2;
      const f = ([x, y]) => { const u = x - c[0], v = y - c[1]; return rot ? (cw ? [c[0] + v, c[1] - u] : [c[0] - v, c[1] + u]) : [c[0] + k * u, c[1] + k * v]; };
      const I = P_.map(f), box = S => [0, 1].map(i => [Math.min(...S.map(t => t[i])), Math.max(...S.map(t => t[i]))]), [X1, Y1] = box(P_), [X2, Y2] = box(I);
      if (!onIn(P_) || !onIn(I) || !(X1[1] < X2[0] || X2[1] < X1[0] || Y1[1] < Y2[0] || Y2[1] < Y1[0])) continue;      // the two triangles stay apart
      if (P_.some(t => t[0] === c[0] && t[1] === c[1] || I.some(u => Math.max(Math.abs(t[0] - u[0]), Math.abs(t[1] - u[1])) < 2))) continue;      // corners too close together would share a label's place
      const vert = Math.random() < .5, m = pick([-2, -1, 1, 2]), R = vert ? [2 * m - A[0], A[1]] : [A[0], 2 * m - A[1]], wrongWay = vert ? [A[0], 2 * m - A[1]] : [2 * m - A[0], A[1]], axis = vert ? [-A[0], A[1]] : [A[0], -A[1]], gap = Math.abs((vert ? A[0] : A[1]) - m);
      if (!onIn([R]) || !gap || String(wrongWay) === String(R) || String(axis) === String(R)) continue;
      const mir = P_.map(([x, y]) => vert ? [2 * m - x, y] : [x, 2 * m - y]), line = vert ? {x: m} : {y: m}, eq = `${vert ? 'x' : 'y'} = ${onM(m)}`;
      const shape = {p: P_, lab: ['A', 'B', 'C']}, im = {p: I, lab: ['D', 'E', 'F'], img: true}, dir = cw ? 'clockwise' : 'anticlockwise', other = cw ? 'anticlockwise' : 'clockwise';
      return P('Triangle ABC and triangle DEF are drawn on the grid.', [
        W(`Triangle ABC is reflected in the line ${eq}. Write down the coordinates of the image of A.`, `(${R[0]},${R[1]})`, [`${eq} is a ${vert ? 'vertical' : 'horizontal'} line`, `A ${onP(A)} is ${gap} square${gap > 1 ? 's' : ''} from the line, so its image is ${gap} square${gap > 1 ? 's' : ''} from it on the other side`, `A goes to ${onP(R)}`],
          {kind: 'pair', marks: 2, notes: {[wrongWay.join()]: `That uses the line ${vert ? 'y' : 'x'} = ${onM(m)}. The line ${eq} goes ${vert ? 'up and down' : 'across'}.`, [axis.join()]: `That reflects in the ${vert ? 'y' : 'x'}-axis. Find the line ${eq} first.`}, ...(onIn(mir) ? {sol: {grid: {shapes: [shape, {p: mir, img: true}], lines: [{...line, dash: true}]}}} : {})}),
        W('Describe fully the single transformation that maps triangle ABC onto triangle DEF.', rot ? `A rotation of 90° ${dir}, centre ${onP(c)}.` : `An enlargement, scale factor ${k}, centre ${onP(c)}.`, [],
          {kind: 'self', marks: 3, ticks: rot ? ['It is a rotation, and no other transformation is mentioned', `90° ${dir} (270° ${other} is the same)`, `The centre is ${onP(c)}`] : ['It is an enlargement, and no other transformation is mentioned', `The scale factor is ${k}`, `The centre is ${onP(c)}`],
            sol: {grid: {shapes: [shape, im], pts: [{p: c, cen: true}]}}})],
        {fig: {grid: {shapes: [shape, im]}}});
    }
  }});

// Units and measures: two steps and a change of unit.
T({id: 'one-nu-3a', type: 3, needs: ['UM5'], areas: ['NU'], skel: 'rate-times-time-then-convert', ctx: 'science', style: 'edexcel', cur: '', marks: 3, tw: ['convert'],
  desc: 'so much every minute (or second), for some hours (or minutes): the total in the larger unit',
  gen: () => {
    const [say, ask_, s, b, k, rates, big] = pick([
      [r => `A tap drips ${r} ml of water every minute.`, 'how much water drips from the tap', 'ml', 'litres', 1000, [4, 5, 6, 8, 12, 15, 20], 'hours'],
      [r => `A snail crawls ${r} cm every minute.`, 'how far it crawls', 'cm', 'm', 100, [3, 4, 5, 6, 7, 8], 'hours'],
      [r => `A machine uses ${r} g of plastic every minute.`, 'how much plastic it uses', 'g', 'kg', 1000, [15, 20, 25, 30, 40, 50], 'hours'],
      [r => `A conveyor belt moves ${r} cm every second.`, 'how far it moves', 'cm', 'm', 100, [12, 15, 20, 25, 30, 40], 'minutes'],
      [r => `A water cooler leaks ${r} ml every minute.`, 'how much water leaks', 'ml', 'litres', 1000, [3, 5, 7, 9, 10, 25], 'hours'],
      [r => `A printer uses ${r} mm of paper every second.`, 'how much paper it uses', 'mm', 'm', 1000, [40, 50, 60, 80, 90], 'minutes']]);
    const r = pick(rates), n = ri(3, 9), one = r * 60, tot = one * n, a = tot / k, small = big === 'hours' ? 'minutes' : 'seconds', one_ = big.slice(0, -1);
    return W(`${say(r)} Work out ${ask_} in ${n} ${big}. Give your answer in ${b === 'm' ? 'metres' : b === 'kg' ? 'kilograms' : b}.`, a,
      [`There are 60 ${small} in ${one_ === 'hour' ? 'an hour' : 'a minute'}: ${r} × 60 = ${one} ${s}`, `${one} × ${n} = ${tot} ${s}`, `${tot} ÷ ${k} = ${nstr(a)} ${b}`],
      {suf: ' ' + b, wrongs: miss(a, [[nstr(r * n / k), `That is for ${n} ${small}, not ${n} ${big}. There are 60 ${small} in ${one_ === 'hour' ? 'an hour' : 'a minute'}.`], [tot, `That is in ${s}. Change it to ${b === 'm' ? 'metres' : b === 'kg' ? 'kilograms' : b}.`], [nstr(tot / (k === 1000 ? 100 : 1000)), `There are ${k} ${s} in 1 ${b === 'litres' ? 'litre' : b}.`]])});
  }});

// Averages: work out a median and a range, then compare two groups in words.
T({id: 'one-sa-4a', type: 4, needs: ['AV2', 'AV10'], areas: ['SA'], skel: 'median-range-then-compare', ctx: 'people', style: 'cam', cur: '', marks: 5,
  desc: 'one group as a list, the other as its median and range: find both for the list, then compare the groups',
  gen: () => {
    // who, what is listed, unit, lowest and highest, "on average, X ..." if bigger and if smaller, and what is spread out
    const [G1, G2, of, u, lo, hi, more, less, vary] = pick([
      ['Team A', 'Team B', 'the ages of the players in Team A', ' years', 16, 38, 'is older', 'is younger', 'ages'], ['Class A', 'Class B', 'the marks of some students in Class A', '', 21, 49, 'did better', 'did worse', 'marks'],
      ['Field A', 'Field B', 'the heights, in centimetres, of some plants in Field A', ' cm', 18, 60, 'has taller plants', 'has shorter plants', 'heights'], ['Farm A', 'Farm B', 'the masses, in grams, of some eggs from Farm A', ' g', 44, 72, 'has heavier eggs', 'has lighter eggs', 'masses'],
      ['Bus A', 'Bus B', 'the numbers of minutes that Bus A was late on some days', ' minutes', 1, 24, 'is later', 'is less late', 'times']]);
    for (;;) {
      const n = pick([7, 9]), v = []; while (v.length < n) { const x = ri(lo, hi); if (!v.includes(x)) v.push(x); }
      const s = v.slice().sort((a, b) => a - b), mid = (n - 1) / 2, med = s[mid], rng = s[n - 1] - s[0], med2 = med + pick([-1, 1]) * ri(3, 7), rng2 = rng + pick([-1, 1]) * ri(4, 9), un = u.trim() === 'years' ? '' : u;
      if (v[mid] === med || med2 - lo < 1 || med2 > hi || rng < 8 || rng2 < 5 || rng2 > hi - lo) continue;
      const A_ = med > med2 ? more : less, wide = rng > rng2, T1 = `On average, ${G1} ${A_}: its median is ${med > med2 ? 'higher' : 'lower'}, ${med} compared with ${med2}`, T2 = `${G1}'s ${vary} vary ${wide ? 'more' : 'less'}: its range is ${wide ? 'bigger' : 'smaller'}, ${rng} compared with ${rng2}`;
      return P(`Here are ${of}: ${v.join(', ')}. For ${G2}, the median is ${med2}${un} and the range is ${rng2}${un}.`, [
        W(`Work out the median for ${G1}.`, med, [`In order: ${s.join(', ')}`, `${n} values, so the middle one is number ${mid + 1}: ${med}${un}`], {marks: 2, ...(un ? {suf: un} : {}), wrongs: miss(med, [[v[mid], 'Put the values in order first, then find the middle one.']])}),
        W(`Work out the range for ${G1}.`, rng, [`Largest − smallest: ${s[n - 1]} − ${s[0]} = ${rng}${un}`], {marks: 1, ...(un ? {suf: un} : {}), wrongs: miss(rng, [[Math.abs(v[n - 1] - v[0]), 'That uses the first and last values in the list. Use the largest and the smallest.'], [s[n - 1], 'That is the largest. Take away the smallest.']])}),
        W(`Compare ${G1} with ${G2}. Write two comparisons.`, `${T1}. ${T2}.`, [], {kind: 'self', marks: 2, ticks: [`Compared the medians and said what it means: on average, ${G1} ${A_}`, `Compared the ranges and said what it means: ${G1}'s ${vary} vary ${wide ? 'more' : 'less'}`]})]);
    }
  }});

// Probability: a tree diagram to finish. The full one is in the solution.
T({id: 'one-sp-4a', type: 4, needs: ['PB11'], areas: ['SP'], skel: 'two-without-replacement-same-or-different', ctx: 'leisure', style: 'cam', cur: '', marks: 4,
  desc: 'two taken without replacement, with the first branches of the tree given: the same colour, or different colours',
  gen: () => {
    const [box, thing] = pick([['A bag contains', 'counters'], ['A jar contains', 'sweets'], ['A drawer contains', 'socks'], ['A box contains', 'pens'], ['A bag contains', 'marbles'], ['A tin contains', 'badges']]);
    const [c1, c2] = shuf(['red', 'blue', 'green', 'yellow', 'black', 'white']).slice(0, 2);
    let r, b, T_; do { r = ri(2, 8); b = ri(2, 8); T_ = r + b; } while (r === b || T_ < 6 || T_ > 12);
    const U = T_ - 1, D = T_ * U, same = Math.random() < .5, C = s => s[0].toUpperCase() + s.slice(1), n1 = same ? r * (r - 1) : r * b, n2 = same ? b * (b - 1) : b * r, N = n1 + n2, back = same ? r * r + b * b : 2 * r * b;
    const tree = f => ({a: [{lab: C(c1), p: `${r}/${T_}`}, {lab: C(c2), p: `${b}/${T_}`}], b: [[{lab: C(c1), p: f ? `${r - 1}/${U}` : ''}, {lab: C(c2), p: f ? `${b}/${U}` : ''}], [{lab: C(c1), p: f ? `${r}/${U}` : ''}, {lab: C(c2), p: f ? `${b - 1}/${U}` : ''}]]});
    return W(`${box} ${r} ${c1} ${thing} and ${b} ${c2} ${thing}. Two are taken at random, one after the other, and not put back. The tree diagram is not finished. Work out the probability that they are ${same ? 'the same colour' : 'different colours'}.`, fs(N, D),
      [`After the first is taken, ${U} are left`, same ? `Both ${c1}: ${F(r, T_)} × ${F(r - 1, U)} = ${F(n1, D)}` : `${C(c1)}, then ${c2}: ${F(r, T_)} × ${F(b, U)} = ${F(n1, D)}`, same ? `Both ${c2}: ${F(b, T_)} × ${F(b - 1, U)} = ${F(n2, D)}` : `${C(c2)}, then ${c1}: ${F(b, T_)} × ${F(r, U)} = ${F(n2, D)}`, `Add the two ends: ${F(n1, D)} + ${F(n2, D)} = ${F(N, D)}${gcd(N, D) > 1 ? ` = {${fs(N, D)}}` : ''}`],
      {fig: {tree: tree(false)}, sol: {tree: tree(true)}, wrongs: miss(fs(N, D), [[fs(back, T_ * T_), `The first one isn't put back, so only ${U} are left for the second.`], [fs(n1, D), 'That is one way it can happen. There is another: add them.'], [fs(n2, D), 'That is one way it can happen. There is another: add them.'], [fs(D - N, D), `That is the probability that they are ${same ? 'different colours' : 'the same colour'}.`]])});
  }});

// Data and graphs: read a dual bar chart, choose and work out.
T({id: 'one-sg-3a', type: 3, needs: ['DG6'], areas: ['SG'], skel: 'dual-bar-biggest-difference', ctx: 'school', style: 'edexcel', cur: '', marks: 3,
  desc: 'a dual bar chart: where the difference between the two sets is greatest, and how big it is',
  gen: () => {
    const D_ = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], [of, S1, S2, cats, yl, one, unit] = pick([
      ['how many students in Year 7 and Year 8 walked to school', 'Year 7', 'Year 8', D_, 'Students', 'day', 'students'], ['how many hot and cold drinks a café sold', 'Hot', 'Cold', D_, 'Drinks', 'day', 'drinks'],
      ['how many adults and children visited a pool', 'Adults', 'Children', D_, 'Visitors', 'day', 'people'], ['how many books two classes borrowed', 'Class 7A', 'Class 7B', ['Sep', 'Oct', 'Nov', 'Dec'], 'Books', 'month', 'books'],
      ['how many boys and girls joined some clubs', 'Boys', 'Girls', ['Chess', 'Art', 'Drama', 'Coding'], 'Students', 'club', 'students']]);
    for (;;) {
      const step = pick([2, 5, 10]), mk = () => cats.map(() => ri(3, 19) * (step === 5 ? 5 : step / 2) / (step === 5 ? 2 : 1)), a = mk().map(v => Math.round(v / (step === 5 ? 5 : 1)) * (step === 5 ? 5 : 1)), b = mk().map(v => Math.round(v / (step === 5 ? 5 : 1)) * (step === 5 ? 5 : 1));
      const d = a.map((v, i) => Math.abs(v - b[i])), best = Math.max(...d), i = d.indexOf(best), top = Math.max(...a, ...b), ymax = Math.ceil(top / step) * step, tall = a.map((v, j) => Math.max(v, b[j])).indexOf(top);
      if (d.filter(v => v === best).length > 1 || best < 2 * step || ymax / step < 5 || ymax / step > 10 || tall === i && Math.random() < .8 || d.some(v => !v) || Math.min(...a, ...b) < step) continue;
      return W(`The bar chart shows ${of}. For which ${one} was the difference between the two bars the greatest? Work out this difference.`, best,
        [...cats.map((c, j) => `${c}: ${Math.max(a[j], b[j])} − ${Math.min(a[j], b[j])} = ${d[j]}`), `The greatest is ${cats[i]}: ${best}`],
        {pick: {opts: cats, a: cats[i]}, fig: {chart: {type: 'bar', cats, series: [{name: S1, vals: a}, {name: S2, vals: b}], ymax, step, yl}},
          wrongs: miss(best, [[d[tall], `That is the difference for the tallest bar. Check every ${one}.`], [Math.max(a[i], b[i]), 'That is the height of the taller bar. Take away the other one.'], [a[i] + b[i], 'That adds the two bars. The difference is a subtraction.']])});
    }
  }});

// Graph calculations: a pie chart with one angle missing.
T({id: 'one-sk-4a', type: 4, needs: ['DC1', 'DC2'], areas: ['SK'], skel: 'pie-missing-angle-then-frequency', ctx: 'people', style: 'aqa', cur: '', marks: 4,
  desc: 'a pie chart with one angle missing and the number in one other sector: how many in the sector with no angle',
  gen: () => {
    const [of, who, names] = pick([['how some students travel to school', 'students', [['Walk', 'walk'], ['Bus', 'come by bus'], ['Car', 'come by car'], ['Bike', 'come by bike']]], ['the favourite fruit of some children', 'children', [['Apple', 'chose apple'], ['Mango', 'chose mango'], ['Grapes', 'chose grapes'], ['Banana', 'chose banana']]],
      ['the pets seen at a vet one week', 'pets', [['Dogs', 'were dogs'], ['Cats', 'were cats'], ['Rabbits', 'were rabbits'], ['Birds', 'were birds']]], ['the drinks sold by a café one morning', 'drinks', [['Tea', 'were tea'], ['Coffee', 'were coffee'], ['Juice', 'were juice'], ['Water', 'were water']]],
      ['the favourite sports of some students', 'students', [['Tennis', 'chose tennis'], ['Football', 'chose football'], ['Hockey', 'chose hockey'], ['Rugby', 'chose rugby']]]]);
    for (;;) {
      const each = pick([3, 4, 5, 6, 8, 9, 10, 12]), all = 360 / each, N = shuf(names), x = [ri(3, all), ri(3, all), ri(3, all)]; x.push(all - x[0] - x[1] - x[2]);
      const ang = x.map(v => v * each); if (x[3] < 3 || ang.some(v => v < 36 || v > 170) || new Set(x).size < 4 || ang.some(v => v === 90)) continue;
      const [k, m] = shuf([0, 1, 2, 3]), known = ang.filter((_, i) => i !== m);
      return W(`The pie chart shows ${of}. ${x[k]} of the ${who} ${N[k][1]}. Work out how many of the ${who} ${N[m][1]}.`, x[m],
        [`Missing angle: 360 − ${known.join(' − ')} = ${ang[m]}°`, `${N[k][0]}: ${ang[k]}° is ${x[k]} ${who}, so ${ang[k]} ÷ ${x[k]} = ${each}° for each`, `${N[m][0]}: ${ang[m]} ÷ ${each} = ${x[m]}`],
        {fig: {chart: {type: 'pie', show: 'angles', sectors: N.map(([n], i) => [n, ang[i], ...(i === m ? ['?'] : [])])}},
          wrongs: miss(x[m], [[ang[m], 'That is the angle, in degrees. Now work out how many it stands for.'], [all, `That is how many ${who} there are altogether.`], [all - x[k], 'That is everyone else. The question asks for one part.']])});
    }
  }});
