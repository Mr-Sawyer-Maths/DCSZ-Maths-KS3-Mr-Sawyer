/* BATCH 24: Perimeter and area (set 24, question-sets.md). Twelve questions; three with a calculator (pa-3c, pa-4a, pa-5a). Written by Claude Duet, 30 Dec 2026, on Matt's ask.
   Levels of problem 2/2/3/3/2. Three join another area (money 2, forming equations 1). Two are in parts: pa-4c (Core) and pa-5a (Extended).
   Types from the 0607 catalogue (Papers 2 and 4, skill "area2d"; only 37 parts, as Extended papers ask area inside bigger questions), commonest first:
   a triangle's area (and its height back from the area), rectangles and squares (a side from the area, equal areas), compound shapes (a rectangle
   with a triangle), a border round a shape, perimeter, a trapezium. Then the Core steps up to them, as the word goals ask: fencing, turf, paint.
   Levels 1 to 3 are drawn; at 4 and 5 a simple shape is words only, with the diagram in the solution. Guide: word-problems-fill-guide.md. Helpers: var, prefix pa. */
var paTri = pick => pick([[3, 4, 5], [6, 8, 10], [4, 3, 5], [8, 6, 10], [5, 12, 13], [9, 12, 15], [12, 5, 13]]);      // across, up, sloping side
var paUnits = u => [u, u + '²'];

/* ---- Level 1 ---- */
T({id: 'pa-1a', type: 1, needs: ['PA3'], areas: ['GP'], skel: 'fence-round-a-rectangle', ctx: 'building', style: 'plain', cur: '', marks: 1,
  desc: 'a fence, ribbon or edging all the way round a rectangle or square: the length needed',
  gen: () => {
    for (;;) {
      const sq = Math.random() < .3, w = ri(4, 25), h = sq ? w : ri(3, 18);
      if (!sq && (h >= w || h === w)) continue;
      const [q, u] = pick([[`A farmer puts a fence all the way round a ${sq ? 'square' : 'rectangular'} field. Work out the length of fence needed.`, 'm'],
        [`A ${sq ? 'square' : 'rectangular'} vegetable patch has edging all the way round it. Work out the length of the edging.`, 'm'],
        [`Ribbon goes all the way round the edge of a ${sq ? 'square' : 'rectangular'} card. Work out the length of ribbon needed.`, 'cm'],
        [`A ${sq ? 'square' : 'rectangular'} pen for goats has a fence all the way round it. Work out the length of the fence.`, 'm']]);
      const P_ = 2 * (w + h);
      return W(q, P_, sq ? [`4 × ${w} = ${P_} ${u}`] : [`${w} + ${h} + ${w} + ${h} = ${P_} ${u}`], {suf: ' ' + u, units: paUnits(u),
        fig: {shape: {k: 'rect', w, h, lab: sq ? {s0: `${w} ${u}`} : {s0: `${w} ${u}`, s1: `${h} ${u}`}}},
        wrongs: miss(P_, sq ? [[String(w * w), 'That is the area. The fence goes round the edge: add the four sides.'], [String(2 * w), 'A square has four sides, all the same length.']]
          : [[String(w + h), 'That is only two sides. Add all four.'], [String(w * h), 'That is the area. The fence goes round the edge: add the sides.']])});
    }
  }});

T({id: 'pa-1b', type: 1, needs: ['PA5'], areas: ['GP'], skel: 'area-of-a-rectangle-in-context', ctx: 'building', style: 'plain', cur: '', marks: 1,
  desc: 'a rectangular rug, lawn, floor or poster: its area',
  gen: () => {
    for (;;) {
      const w = ri(3, 12), h = ri(2, 9);
      if (h >= w) continue;
      const [q, u] = pick([['A rectangular lawn is covered with turf. Work out the area of the lawn.', 'm'], ['A rectangular patio is covered with paving. Work out the area of the patio.', 'm'],
        ['A rectangular classroom floor is covered with carpet. Work out the area of the floor.', 'm'], ['A rectangular sticker is on a book. Work out the area of the sticker.', 'cm'],
        ['A rectangular tray is lined with paper. Work out the area of the tray.', 'cm']]);
      const A = w * h;
      return W(q, A, [`${w} × ${h} = ${A} ${u}²`], {suf: ` ${u}²`, fig: {shape: {k: 'rect', w, h, lab: {s0: `${w} ${u}`, s1: `${h} ${u}`}}},
        wrongs: miss(A, [[String(2 * (w + h)), 'That is the perimeter, the distance round the edge. Area is length × width.'], [String(w + h), 'Multiply the length by the width, don\'t add them.']])});
    }
  }});

/* ---- Level 2 ---- */
T({id: 'pa-2a', type: 2, needs: ['PA8'], areas: ['GP'], skel: 'area-of-a-triangle-sloping-side-given', ctx: 'leisure', style: 'aqa', cur: '', marks: 2, tw: ['extra'],
  desc: 'a triangular sail, flag, garden or roof end, with its base, its height and a sloping side shown: its area',
  gen: () => {
    for (;;) {
      const [o, h, s] = paTri(pick), b = o + ri(2, 8);
      if ((b * h) % 2 || b > 20) continue;
      const [q, u] = pick([['A sail is a triangle. Work out the area of the sail.', 'm'], ['A paper flag is a triangle. Work out the area of the flag.', 'cm'], ['A flower bed is a triangle. Work out the area of the flower bed.', 'm'],
        ['A piece of card is a triangle. Work out its area.', 'cm'], ['A field is a triangle. Work out the area of the field.', 'm']]);
      const A = b * h / 2;
      return W(q, A, [`½ × ${b} × ${h}`, `= ${A} ${u}²`], {suf: ` ${u}²`, fig: {shape: {k: 'tri', b, h, o, lab: {s0: `${b} ${u}`, h: `${h} ${u}`, s2: `${s} ${u}`}}},
        wrongs: miss(A, [[String(b * h), 'Area of a triangle is ½ × base × height. Halve it.'], [String(b * s / 2), `${s} ${u} is the sloping side. Use the height, at right angles to the base.`], [String(b * s), `Use the height, not the sloping side, and halve it.`]])});
    }
  }});

T({id: 'pa-2b', type: 2, needs: ['PA5', 'PA3'], areas: ['GP'], skel: 'width-from-area-then-perimeter', ctx: 'nature', style: 'cam', cur: '', marks: 2, tw: ['back'],
  desc: 'a rectangle with a known area and length: the width first, then the perimeter',
  gen: () => {
    for (;;) {
      const w = ri(5, 12), h = ri(2, 9);
      if (h >= w) continue;
      const A = w * h, P_ = 2 * (w + h), [what, u] = pick([['A rectangular field', 'm'], ['A rectangular car park', 'm'], ['A rectangular garden', 'm'], ['A rectangular photo', 'cm'], ['A rectangular tile', 'cm']]);
      return W(`${what} has an area of ${A} ${u}². Its length is ${w} ${u}. Work out its perimeter.`, P_, [`Width: ${A} ÷ ${w} = ${h} ${u}`, `${w} + ${h} + ${w} + ${h} = ${P_} ${u}`], {suf: ' ' + u, units: paUnits(u),
        fig: {shape: {k: 'rect', w, h, lab: {s0: `${w} ${u}`, s1: '?'}}},
        wrongs: miss(P_, [[String(h), `That is the width. Now add all four sides.`], [String(2 * (w + A)), `${A} is the area, not a side. Find the width first: ${A} ÷ ${w}.`], [String(w + h), 'That is only two sides. Add all four.']])});
    }
  }});

/* ---- Level 3 ---- */
T({id: 'pa-3a', type: 3, needs: ['PA4', 'MO6'], areas: ['GP', 'FM'], skel: 'l-shape-perimeter-missing-sides-fence-cost', ctx: 'building', style: 'ocr', cur: '£', marks: 3,
  desc: 'an L-shaped garden with two sides not marked: the perimeter, then the cost of fencing at so much a metre',
  gen: () => {
    for (;;) {
      const W_ = ri(8, 16), H = ri(7, 14), a = ri(3, W_ - 3), b = ri(2, H - 3), c = pick([4, 5, 6, 8, 9, 12, 15]);
      if (W_ === H || a === b) continue;
      const P_ = 2 * (W_ + H), cost = P_ * c, what = pick(['a garden', 'a yard', 'a play area', 'a paddock', 'a sheep pen', 'a car park']);
      return W(`The diagram shows the plan of ${what}. Fencing costs £${c} a metre. Work out the cost of a fence all the way round it.`, cost,
        [`Missing sides: ${W_} − ${a} = ${W_ - a} m and ${H} − ${b} = ${H - b} m`, `${W_} + ${b} + ${W_ - a} + ${H - b} + ${a} + ${H} = ${P_} m`, `${P_} × ${c} = £${cost}`],
        {pre: '£', fig: {shape: {k: 'L', W: W_, H, a, b, lab: {s0: `${W_} m`, s1: `${b} m`, s4: `${a} m`, s5: `${H} m`}}},
          wrongs: miss(cost, [[String((W_ + b + a + H) * c), 'Two sides have no length marked. Work them out and add all six.'], [String(P_), 'That is the length of fence. Now work out the cost.'],
            [String((W_ * b + a * (H - b)) * c), 'That uses the area. A fence goes round the edge.']])});
    }
  }});

T({id: 'pa-3b', type: 3, needs: ['PA9', 'PA10'], areas: ['GP'], skel: 'trapezium-or-parallelogram-area-sloping-side-given', ctx: 'building', style: 'edexcel', cur: '', marks: 2, tw: ['extra'],
  desc: 'a garden bed, field or window shaped like a trapezium or a parallelogram, with a sloping side shown: its area',
  gen: () => {
    for (;;) {
      const [s, h, sl] = paTri(pick), what = pick([['a flower bed', 'm'], ['a field', 'm'], ['a window', 'm'], ['a piece of card', 'cm'], ['a patio', 'm']]), u = what[1];
      if (Math.random() < .55) {
        const a = ri(3, 12), b = a + s + ri(1, 6), A = (a + b) * h / 2;
        if ((a + b) * h % 2 || b > 24) continue;
        return W(`The diagram shows ${what[0]} in the shape of a trapezium. Work out its area.`, A, [`½ × (${a} + ${b}) × ${h}`, `= ½ × ${a + b} × ${h} = ${A} ${u}²`],
          {suf: ` ${u}²`, fig: {shape: {k: 'trap', a, b, h, s, lab: {s0: `${b} ${u}`, s2: `${a} ${u}`, h: `${h} ${u}`, s3: `${sl} ${u}`}}},
            wrongs: miss(A, [[String((a + b) * h), 'Halve it: area = ½ × (a + b) × height.'], [String((a + b) * sl / 2), `${sl} ${u} is the sloping side. Use the height.`], [String(a * b * h / 2), 'Add the two parallel sides, then multiply by the height and halve.']])});
      }
      const b = ri(Math.max(5, s + 1), 15), A = b * h;
      return W(`The diagram shows ${what[0]} in the shape of a parallelogram. Work out its area.`, A, [`Base × height = ${b} × ${h} = ${A} ${u}²`],
        {suf: ` ${u}²`, fig: {shape: {k: 'para', b, h, s, lab: {s0: `${b} ${u}`, h: `${h} ${u}`, s3: `${sl} ${u}`}}},
          wrongs: miss(A, [[String(b * sl), `${sl} ${u} is the sloping side. Use the height, at right angles to the base.`], [String(b * h / 2), 'Only a triangle has a half. A parallelogram is base × height.']])});
    }
  }});

T({id: 'pa-3c', type: 3, needs: ['PA7a', 'WD4'], areas: ['GP'], skel: 'paint-or-turf-tins-to-buy-calculator', ctx: 'building', style: 'cam', cur: '', marks: 3, calc: true, tw: ['interpret'],
  desc: 'a wall to paint or a lawn to turf, with sides in metres to 2 decimal places: how many tins or rolls to buy (round up)',
  gen: () => {
    for (;;) {
      const w = ri(301, 899) / 100, h = ri(181, 395) / 100, A = Math.round(w * h * 1e6) / 1e6;
      if (w * 100 % 10 === 0 || h * 100 % 10 === 0) continue;
      const S = pick([{what: 'A wall', dim: 'high', one: 'One tin of paint covers', per: pick([5, 6, 8, 10]), many: 'tins of paint', u: 'm'},
        {what: 'A lawn', dim: 'wide', one: 'One roll of turf covers', per: pick([1.5, 2, 2.5]), many: 'rolls of turf', u: 'm'},
        {what: 'A floor', dim: 'wide', one: 'One box of tiles covers', per: pick([1.5, 2, 3]), many: 'boxes of tiles', u: 'm'}]);
      const k = A / S.per, n = Math.ceil(k);
      if (Math.abs(k - Math.round(k)) < .08 || n < 2) continue;
      return W(`${S.what} is a rectangle ${nstr(w)} m long and ${nstr(h)} m ${S.dim}. ${S.one} ${nstr(S.per)} m². Work out how many ${S.many} are needed.`, n,
        [`Area: ${nstr(w)} × ${nstr(h)} = ${full(A)} m²`, `${full(A)} ÷ ${nstr(S.per)} = ${full(k)}`, `${Math.floor(k)} is not enough, so ${n}`],
        {fig: {shape: {k: 'rect', w, h, lab: {s0: `${nstr(w)} m`, s1: `${nstr(h)} m`}}},
          wrongs: miss(n, [[String(n - 1), `${n - 1} ${S.many} cover only ${nstr(Math.round((n - 1) * S.per * 100) / 100)} m². Round up.`], [String(Math.ceil(2 * (w + h) / S.per)), 'That uses the perimeter. Paint, turf and tiles cover the area.']])});
    }
  }});

/* ---- Level 4 ---- */
T({id: 'pa-4a', type: 4, needs: ['PA11', 'PA10a'], areas: ['GP'], skel: 'house-end-rectangle-and-triangle-calculator', ctx: 'building', style: 'aqa', cur: '', marks: 3, calc: true,
  desc: 'the end wall of a house, shed or barn: a rectangle with a triangle on top, sizes in metres to 2 decimal places: its area to 3 significant figures',
  gen: () => {
    for (;;) {
      const w = ri(401, 899) / 100, h1 = ri(201, 499) / 100, h2 = ri(101, 299) / 100, A = Math.round((w * h1 + w * h2 / 2) * 1e8) / 1e8;
      if ([w, h1, h2].some(v => v * 100 % 10 === 0) || !clear3sf(A)) continue;
      const what = pick(['house', 'shed', 'barn', 'garage', 'cabin']);
      return W(`The end wall of a ${what} is a rectangle ${nstr(w)} m wide and ${nstr(h1)} m high, with a triangle on top. The top of the triangle is ${nstr(h2)} m above the rectangle. Work out the area of the end wall. Give your answer correct to 3 significant figures.`,
        to3sf(A), [`Rectangle: ${nstr(w)} × ${nstr(h1)} = ${full(w * h1)} m²`, `Triangle: ½ × ${nstr(w)} × ${nstr(h2)} = ${full(w * h2 / 2)} m²`, `Total: ${full(A)} = ${to3sf(A)} m²`],
        {suf: ' m²', sf3: A, sol: {shape: {k: 'pm', words: `The end of the ${what}`, it: [{t: 'poly', p: [[0, 0], [w, 0], [w, h1], [w / 2, h1 + h2], [0, h1]], lab: [`${nstr(w)} m`, `${nstr(h1)} m`, null, null, null]}]}},
          wrongs: miss(to3sf(A), [[String(to3sf(w * (h1 + h2))), 'The triangle is half of a rectangle: halve its part.'], [String(to3sf(w * h1)), 'Add the triangle on top as well.']])});
    }
  }});

T({id: 'pa-4b', type: 4, needs: ['PA11', 'PA5'], areas: ['GP'], skel: 'path-round-a-rectangle-area-of-the-path', ctx: 'nature', style: 'cam', cur: '', marks: 3,
  desc: 'a path (or border, or frame) of the same width all round a rectangle: the area of the path',
  gen: () => {
    for (;;) {
      const L = ri(6, 18), Wd = ri(3, 10), p = ri(1, 2), OL = L + 2 * p, OW = Wd + 2 * p;
      if (Wd >= L || OW > 12 || (OL > 12 && OL % 10 && OW > 12)) continue;
      const [inner, outer, u] = pick([['lawn', 'path', 'm'], ['pond', 'path', 'm'], ['swimming pool', 'tiled edge', 'm'], ['photo', 'frame', 'cm'], ['flower bed', 'gravel path', 'm']]);
      const A = OL * OW - L * Wd;
      return W(`A rectangular ${inner} is ${L} ${u} long and ${Wd} ${u} wide. A ${outer} ${p} ${u} wide goes all the way round it. Work out the area of the ${outer}.`, A,
        [`${inner[0].toUpperCase() + inner.slice(1)} and ${outer} together: ${L} + ${2 * p} = ${OL} ${u} by ${Wd} + ${2 * p} = ${OW} ${u}`, `${OL} × ${OW} = ${OL * OW} ${u}²`, `${inner[0].toUpperCase() + inner.slice(1)}: ${L} × ${Wd} = ${L * Wd} ${u}²`, `${OL * OW} − ${L * Wd} = ${A} ${u}²`],
        {suf: ` ${u}²`, sol: {shape: {k: 'rect', w: OL, h: OW, lab: {s0: `${OL} ${u}`, s1: `${OW} ${u}`}}},
          wrongs: miss(A, [[String((L + p) * (Wd + p) - L * Wd), `The ${outer} is on both sides: add ${2 * p} ${u} to each length, not ${p}.`], [String(OL * OW), `That is the ${inner} and the ${outer} together. Take away the ${inner}.`]])});
    }
  }});

T({id: 'pa-4c', type: 4, needs: ['PA5', 'PA3', 'MO6'], areas: ['GP', 'FM'], skel: 'room-floor-area-carpet-cost-skirting-length', ctx: 'building', style: 'cam', cur: '$', marks: 5, hub: 'core',
  desc: 'in parts: a rectangular room: the floor area, the cost of carpet at so much a square metre, then the skirting board round the edge, less the doorway',
  gen: () => {
    for (;;) {
      const w = ri(4, 9), h = ri(3, 8), c = pick([12, 15, 20, 25, 30]), d = 1, room = pick(['bedroom', 'kitchen', 'office', 'dining room', 'living room']);
      if (h >= w) continue;
      const A = w * h, P_ = 2 * (w + h), name = nm();
      return P(`${name}'s ${room} is a rectangle ${w} m long and ${h} m wide.`, [
        W('Work out the area of the floor.', A, [`${w} × ${h} = ${A} m²`], {suf: ' m²', marks: 1, wrongs: miss(A, [[String(P_), 'That is the perimeter. Area is length × width.']])}),
        W(`Carpet costs $${c} for each square metre. Work out the cost of carpet for the whole floor.`, A * c, [`${A} × ${c} = $${A * c}`], {pre: '$', marks: 2,
          wrongs: miss(A * c, [[String(P_ * c), 'Carpet covers the floor: use the area, not the perimeter.']])}),
        W(`Skirting board goes all the way round the edge of the floor, except for a doorway ${d} m wide. Work out the length of skirting board needed.`, P_ - d,
          [`Perimeter: ${w} + ${h} + ${w} + ${h} = ${P_} m`, `${P_} − ${d} = ${P_ - d} m`], {suf: ' m', marks: 2, units: paUnits('m'),
            wrongs: miss(P_ - d, [[String(P_), 'Take away the doorway: no skirting board goes there.'], [String(w + h - d), 'Add all four walls, then take away the doorway.']])})],
        {sol: {shape: {k: 'rect', w, h, lab: {s0: `${w} m`, s1: `${h} m`}}}});
    }
  }});

/* ---- Level 5 ---- */
T({id: 'pa-5a', type: 5, needs: ['PA12', 'PA13', 'PA10a'], areas: ['GP'], skel: 'triangle-height-from-area-units-then-trapezium-side-calculator', ctx: 'leisure', style: 'edexcel', cur: '', marks: 6, hub: 'ext', calc: true, tw: ['back'],
  desc: 'in parts: a triangular sail of known area and base: its height, its area in cm², then the missing parallel side of a trapezium-shaped sail with the same area',
  gen: () => {
    for (;;) {
      const A = ri(251, 899) / 100, b = ri(181, 399) / 100, hh = 2 * A / b, a2 = ri(11, 29) / 10, h2 = ri(21, 39) / 10, x = 2 * A / h2 - a2;
      if (A * 100 % 10 === 0 || b * 100 % 10 === 0 || !clear3sf(hh) || !clear3sf(x) || x < 0.6 || Math.abs(x - a2) < .2 || a2 * 10 % 10 === 0 || h2 * 10 % 10 === 0) continue;
      const boat = pick(['a sailing boat', 'a model boat', 'a windsurf board', 'a small yacht']);
      return P(`A sail on ${boat} is a triangle. Its area is ${nstr(A)} m² and its base is ${nstr(b)} m.`, [
        W('Work out the height of the sail. Give your answer correct to 3 significant figures.', to3sf(hh), [`½ × ${nstr(b)} × _h_ = ${nstr(A)}`, `_h_ = ${nstr(A)} × 2 ÷ ${nstr(b)} = ${full(hh)}`, `= ${to3sf(hh)} m`],
          {suf: ' m', sf3: hh, marks: 2, wrongs: miss(to3sf(hh), [[String(to3sf(A / b)), 'Double the area first: the area is ½ × base × height.']])}),
        W('Write the area of the sail in cm².', Math.round(A * 10000), [`1 m² = 100 × 100 = 10 000 cm²`, `${nstr(A)} × 10 000 = ${Math.round(A * 10000)} cm²`], {suf: ' cm²', marks: 1,
          wrongs: miss(Math.round(A * 10000), [[String(Math.round(A * 100)), '1 m² is 100 cm by 100 cm, so it is 10 000 cm², not 100.']])}),
        W(`A second sail is a trapezium with the same area. Its parallel sides are ${nstr(a2)} m and ${'_x_'} m, and they are ${nstr(h2)} m apart. Work out ${'_x_'}. Give your answer correct to 3 significant figures.`, to3sf(x),
          [`½ × (${nstr(a2)} + _x_) × ${nstr(h2)} = ${nstr(A)}`, `${nstr(a2)} + _x_ = ${nstr(A)} × 2 ÷ ${nstr(h2)} = ${full(2 * A / h2)}`, `_x_ = ${full(x)} = ${to3sf(x)} m`],
          {suf: ' m', sf3: x, marks: 3, wrongs: miss(to3sf(x), [[String(to3sf(2 * A / h2)), `That is both parallel sides together. Take away ${nstr(a2)}.`], [String(to3sf(A / h2 - a2)), 'Double the area first: the area is ½ × (a + b) × height.']])})],
        {sol: {shape: {k: 'tri', b, h: hh, o: b / 3, lab: {s0: `${nstr(b)} m`}}}});
    }
  }});

T({id: 'pa-5b', type: 5, needs: ['PA3', 'PA5', 'EQ7'], areas: ['GP', 'LE'], skel: 'rectangle-k-times-as-long-same-perimeter-as-square-area', ctx: 'nature', style: 'aqa', cur: '', marks: 4,
  desc: 'a rectangle k times as long as it is wide has the same perimeter as a given square: the area of the rectangle',
  gen: () => {
    for (;;) {
      const k = pick([2, 3, 4, 5]), w = ri(2, 12), s = (k + 1) * w / 2;
      if (!Number.isInteger(s) || s < 4 || s > 30) continue;
      const [it, u] = pick([['field', 'm'], ['garden', 'm'], ['pen', 'm'], ['photo', 'cm'], ['tile', 'cm'], ['place mat', 'cm'], ['flower bed', 'm'], ['play area', 'm']]);
      const A = k * w * w, times = {2: 'twice', 3: 'three times', 4: 'four times', 5: 'five times'}[k];
      return W(`A square ${it} has sides ${s} ${u} long. A rectangular ${it} has the same perimeter. The rectangular ${it} is ${times} as long as it is wide. Work out the area of the rectangular ${it}.`, A,
        [`Square: 4 × ${s} = ${4 * s} ${u}`, `Width _w_, length ${k}_w_: ${2 * k + 2}_w_ = ${4 * s}, so _w_ = ${w} ${u}`, `Length: ${k} × ${w} = ${k * w} ${u}`, `Area: ${k * w} × ${w} = ${A} ${u}²`],
        {suf: ` ${u}²`, sol: {shape: {k: 'rect', w: k * w, h: w, lab: {s0: `${k * w} ${u}`, s1: `${w} ${u}`}}},
          wrongs: miss(A, [[String(s * s), 'That is the area of the square. The two have the same perimeter, not the same area.'], [String(w), `That is the width. Now work out the length and the area.`], [String(k * w * w * 2), 'Area is length × width.']])});
    }
  }});
