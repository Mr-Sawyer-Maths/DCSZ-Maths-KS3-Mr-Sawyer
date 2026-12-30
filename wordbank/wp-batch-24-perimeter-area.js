/* BATCH 24: Perimeter and area (set 24, question-sets.md). Twelve questions; three with a calculator, all at level 4 (pa-4a, pa-4b, pa-4c), so no level of this set mixes the two (Matt, 30 Dec). Written by Claude Duet, 30 Dec 2026, on Matt's ask.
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

T({id: 'pa-3c', type: 3, needs: ['PA5', 'WD4'], areas: ['GP'], skel: 'paint-or-turf-tins-to-buy', ctx: 'building', style: 'cam', cur: '', marks: 3, tw: ['interpret'],
  desc: 'a wall to paint, a lawn to turf or a floor to tile: how many tins, rolls or boxes to buy (round up)',
  gen: () => {
    for (;;) {
      const S = pick([{what: 'A wall', dim: 'high', w: ri(4, 12), h: ri(2, 3), one: 'One tin of paint covers', per: pick([5, 6, 8, 10]), many: 'tins of paint', few: 'tins'},
        {what: 'A lawn', dim: 'wide', w: ri(5, 12), h: ri(3, 9), one: 'One roll of turf covers', per: pick([2, 3, 4]), many: 'rolls of turf', few: 'rolls'},
        {what: 'A floor', dim: 'wide', w: ri(3, 8), h: ri(2, 6), one: 'One box of tiles covers', per: pick([2, 3, 4]), many: 'boxes of tiles', few: 'boxes'},
        {what: 'A fence', dim: 'high', w: ri(6, 15), h: 2, one: 'One tin of wood stain covers', per: pick([4, 5, 7]), many: 'tins of wood stain', few: 'tins'},
        {what: 'A patio', dim: 'wide', w: ri(4, 9), h: ri(2, 5), one: 'One pack of paving slabs covers', per: pick([3, 4, 5]), many: 'packs of slabs', few: 'packs'}]);
      const A = S.w * S.h, q = Math.floor(A / S.per), r = A % S.per, n = q + 1;
      if (S.h >= S.w || r === 0 || q < 2 || q > 12) continue;
      const who = nm(), job = {wall: 'paint a wall', lawn: 'turf a lawn', floor: 'tile a floor', fence: 'stain a fence', patio: 'pave a patio'}[S.what.split(' ')[1]];
      return W(pick([`${S.what} is a rectangle ${S.w} m long and ${S.h} m ${S.dim}. ${S.one} ${S.per} m². Work out how many ${S.many} are needed.`,
        `${who} wants to ${job}. It is a rectangle ${S.w} m long and ${S.h} m ${S.dim}. ${S.one} ${S.per} m². How many ${S.many} does ${who} need to buy?`]), n,
        [`Area: ${S.w} × ${S.h} = ${A} m²`, `${A} ÷ ${S.per} = ${q} remainder ${r}`, `${q} ${S.few} is not enough, so ${n}`],
        {fig: {shape: {k: 'rect', w: S.w, h: S.h, lab: {s0: `${S.w} m`, s1: `${S.h} m`}}},
          wrongs: miss(n, [[String(q), `${q} ${S.few} cover only ${q * S.per} m². Round up.`], [String(Math.ceil(2 * (S.w + S.h) / S.per)), 'That uses the perimeter. Paint, turf and tiles cover the area.']])});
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

T({id: 'pa-4b', type: 4, needs: ['PA11', 'PA7a'], areas: ['GP'], skel: 'path-round-a-rectangle-area-of-the-path-calculator', ctx: 'nature', style: 'cam', cur: '', marks: 3, calc: true,
  desc: 'a path (or border) of the same width all round a rectangle, sizes in metres to 1 decimal place: the area of the path, to 3 significant figures',
  gen: () => {
    for (;;) {
      const L_ = ri(60, 149) / 10, Wd = ri(30, 89) / 10, p = ri(5, 15) / 10, OL = Math.round((L_ + 2 * p) * 10) / 10, OW = Math.round((Wd + 2 * p) * 10) / 10, A = Math.round((OL * OW - L_ * Wd) * 1e6) / 1e6;
      if (Wd >= L_ || [L_, Wd, p].some(v => Number.isInteger(v)) || !clear3sf(A) || Number.isInteger(A * 10)) continue;
      const [inner, outer] = pick([['lawn', 'path'], ['pond', 'path'], ['swimming pool', 'tiled edge'], ['flower bed', 'gravel path'], ['patio', 'border of pebbles']]), In = inner[0].toUpperCase() + inner.slice(1);
      return W(`A rectangular ${inner} is ${nstr(L_)} m long and ${nstr(Wd)} m wide. A ${outer} ${nstr(p)} m wide goes all the way round it. Work out the area of the ${outer}. Give your answer correct to 3 significant figures.`, to3sf(A),
        [`${In} and ${outer} together: ${nstr(OL)} m by ${nstr(OW)} m`, `${nstr(OL)} × ${nstr(OW)} = ${full(OL * OW)} m²`, `${In}: ${nstr(L_)} × ${nstr(Wd)} = ${full(L_ * Wd)} m²`, `${full(OL * OW)} − ${full(L_ * Wd)} = ${full(A)} = ${to3sf(A)} m²`],
        {suf: ' m²', sf3: A, sol: {shape: {k: 'rect', w: OL, h: OW, lab: {s0: `${nstr(OL)} m`, s1: `${nstr(OW)} m`}}},
          wrongs: miss(to3sf(A), [[String(to3sf((L_ + p) * (Wd + p) - L_ * Wd)), `The ${outer} is on both sides: add ${nstr(2 * p)} m to each length, not ${nstr(p)} m.`], [String(to3sf(OL * OW)), `That is the ${inner} and the ${outer} together. Take away the ${inner}.`]])});
    }
  }});

T({id: 'pa-4c', type: 4, needs: ['PA7a', 'PA3', 'MO6'], areas: ['GP', 'FM'], skel: 'room-floor-area-carpet-cost-skirting-length-calculator', ctx: 'building', style: 'cam', cur: '$', marks: 5, hub: 'core', calc: true,
  desc: 'in parts: a rectangular room with sides in metres to 1 decimal place: the floor area, the cost of carpet at so much a square metre, then the skirting board round the edge, less the doorway',
  gen: () => {
    for (;;) {
      const W10 = ri(35, 79), H10 = ri(26, 54), w = W10 / 10, h = H10 / 10, c = pick([12, 15, 18, 22, 25]), d = pick([0.8, 0.9]), room = pick(['bedroom', 'kitchen', 'office', 'dining room', 'living room']);
      if (H10 >= W10 || W10 % 10 === 0 || H10 % 10 === 0) continue;
      const A = W10 * H10 / 100, P_ = (2 * W10 + 2 * H10) / 10, cost = Math.round(A * c * 100) / 100, sk = Math.round((P_ - d) * 10) / 10, name = nm();
      return P(`${name}'s ${room} is a rectangle ${nstr(w)} m long and ${nstr(h)} m wide.`, [
        W('Work out the area of the floor.', A, [`${nstr(w)} × ${nstr(h)} = ${nstr(A)} m²`], {suf: ' m²', marks: 1, wrongs: miss(A, [[nstr(P_), 'That is the perimeter. Area is length × width.']])}),
        W(`Carpet costs $${c} for each square metre. Work out the cost of carpet for the whole floor.`, cost, [`${nstr(A)} × ${c} = $${cost.toFixed(2)}`], {pre: '$', marks: 2,
          wrongs: miss(cost, [[(Math.round(P_ * c * 100) / 100).toFixed(2), 'Carpet covers the floor: use the area, not the perimeter.']])}),
        W(`Skirting board goes all the way round the edge of the floor, except for a doorway ${nstr(d)} m wide. Work out the length of skirting board needed.`, sk,
          [`Perimeter: ${nstr(w)} + ${nstr(h)} + ${nstr(w)} + ${nstr(h)} = ${nstr(P_)} m`, `${nstr(P_)} − ${nstr(d)} = ${nstr(sk)} m`], {suf: ' m', marks: 2, units: paUnits('m'),
            wrongs: miss(sk, [[nstr(P_), 'Take away the doorway: no skirting board goes there.'], [nstr(Math.round((w + h - d) * 10) / 10), 'Add all four walls, then take away the doorway.']])})],
        {sol: {shape: {k: 'rect', w, h, lab: {s0: `${nstr(w)} m`, s1: `${nstr(h)} m`}}}});
    }
  }});

/* ---- Level 5 ---- */
T({id: 'pa-5a', type: 5, needs: ['PA12', 'PA13', 'PA10'], areas: ['GP'], skel: 'triangle-height-from-area-units-then-trapezium-side', ctx: 'leisure', style: 'edexcel', cur: '', marks: 6, hub: 'ext', tw: ['back'],
  desc: 'in parts: a triangular sail of known area and base: its height, its area in cm², then the missing parallel side of a trapezium-shaped sail with the same area',
  gen: () => {
    for (;;) {
      const b = ri(2, 6), h = ri(2, 9), A2 = b * h, A = A2 / 2, h2 = pick([2, 3, 4, 5, 6, 8].filter(d => A2 % d === 0 && d !== h)), a2 = ri(1, 6);
      if (!h2 || b === h) continue;
      const x = A2 / h2 - a2;
      if (x <= 0 || x === a2) continue;
      const boat = pick(['a sailing boat', 'a model boat', 'a windsurf board', 'a small yacht', 'a canoe']);
      return P(`A sail on ${boat} is a triangle. Its area is ${nstr(A)} m² and its base is ${b} m.`, [
        W('Work out the height of the sail.', h, [`½ × ${b} × _h_ = ${nstr(A)}`, `${b} × _h_ = ${A2}`, `_h_ = ${A2} ÷ ${b} = ${h} m`], {suf: ' m', marks: 2,
          wrongs: miss(h, [[nstr(A / b), 'Double the area first: the area is ½ × base × height.']])}),
        W('Write the area of the sail in cm².', A * 10000, [`1 m² is 100 cm by 100 cm, so multiply by 100 twice`, `${nstr(A)} × 100 = ${A * 100}`, `${A * 100} × 100 = ${A * 10000} cm²`], {suf: ' cm²', marks: 1,
          wrongs: miss(A * 10000, [[String(A * 100), '1 m² is 100 cm by 100 cm, so it is 10 000 cm², not 100.']])}),
        W(`A second sail is a trapezium with the same area. Its parallel sides are ${a2} m and _x_ m, and they are ${h2} m apart. Work out _x_.`, x,
          [`½ × (${a2} + _x_) × ${h2} = ${nstr(A)}`, `(${a2} + _x_) × ${h2} = ${A2}, so ${a2} + _x_ = ${A2 / h2}`, `_x_ = ${A2 / h2} − ${a2} = ${x} m`], {suf: ' m', marks: 3,
            wrongs: miss(x, [[String(A2 / h2), `That is both parallel sides together. Take away ${a2}.`], [nstr(A / h2 - a2), 'Double the area first: the area is ½ × (a + b) × height.']])})],
        {sol: {shape: {k: 'tri', b, h, o: b / 3, lab: {s0: `${b} m`, h: `${h} m`}}}});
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
