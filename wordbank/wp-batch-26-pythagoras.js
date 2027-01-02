/* BATCH 26: Pythagoras (set 26, question-sets.md; topic plan "Sets 26 and 55" in ../topic-plans/area-circles-volume-pythagoras.md). Written by Claude Duet,
   31 Dec 2026, on Matt's ask ("Fixes, then set 26"). Twelve questions, levels of problem 2/2/3/3/2. Level 4 is all calculator (py-4a to py-4c, with one-gy-4a
   already there), every other level none, so no level mixes the two (Matt, 30 Dec 2026). Levels 1 to 3 and 5 use whole-number triples or surds.
   Plan rows: 1 ladder or ramp (py-1b), 2 a shorter side from the diagonal (py-2a), 3 two legs then straight back (one-gy-4a), 4 is the corner square (py-2b),
   5 which point is nearer (py-3a), 6 isosceles height then area (py-3b), 7 squares on the sides (py-1a), 8 surds (py-5a), 9 both possible third sides (py-5b),
   11 the longest rod in a box (py-4b). Rows 10 and 12 need PY11, not built; in their place py-3c (a rectangle from its diagonal, then its area) and py-4c
   (a screen's height from its diagonal, then its area), the commonest "find a side, then use it" types.
   Types from the 0607 catalogue (Papers 2 and 4, skill "pythag", 65 parts; vectors, trigonometry and cones left for their own sets), commonest first:
   distance between two points 11, a side then an area or perimeter 8, diagonals in boxes and prisms 8, heights inside shapes 7, the longest side in a story 4,
   a shorter side 4, surds 3. Four join another area: py-3a and py-4a (coordinates), py-3b, py-3c and py-4c (area). In parts: py-3b (Core), py-5b (Extended).
   Guide: word-problems-fill-guide.md. Helpers: var, prefix py. */
var pyTri = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];
var pySurd = n => { let k = 1, m = n; for (let f = Math.floor(Math.sqrt(m)); f >= 2; f--) if (m % (f * f) === 0) { k = f; m = m / (f * f); break; } return [k, m]; };
var pyS = n => { const [k, m] = pySurd(n); return m === 1 ? String(k) : `${k === 1 ? '' : k}√${m}`; };
var pyEasy = (x, y) => { const z = n => { while (n % 10 === 0) n /= 10; return n; }; return Math.min(z(x), z(y)) < 10 && Math.max(z(x), z(y)) < 100; };     // one of the two is a single digit, once the zeros are off
var pyShow = n => pyS(n) === '√' + n ? '√' + n : `√${n} = ${pyS(n)}`;
var pyRt = (a, b, labs) => ({shape: {k: 'rt', a, b, lab: labs}});

/* ---- Level 1 ---- */
T({id: 'py-1a', type: 1, needs: ['PY1'], areas: ['GY'], skel: 'squares-on-the-sides-areas', ctx: 'building', style: 'plain', cur: '', marks: 1,
  desc: 'three square tiles, rugs or flower beds whose sides make a right-angled triangle between them: the area of the third square from the other two (drawn)',
  gen: () => {
    const [what, UU, kk] = pick([['square tiles', 'cm', [1, 2]], ['square flower beds', 'm', [1, 2]], ['square stickers', 'cm', [1]], ['square ponds', 'm', [1, 2]], ['square photos', 'cm', [1, 2]], ['square mats', 'dm', [1]]].filter(r => r[1] !== 'dm')), [a, b, c] = pick(pyTri.slice(0, 4)), k = pick(kk), A = (a * k) ** 2, B = (b * k) ** 2, C = (c * k) ** 2, big = Math.random() < .6;
    const start = pick([`Three ${what} touch at their corners around a right-angled triangle.`, `The sides of three ${what} make a right-angled triangle.`]), q = big ? `${start} The two smaller squares have areas ${A} ${UU}² and ${B} ${UU}². Work out the area of the largest square.`
      : `${start} The largest square has an area of ${C} ${UU}². Another has an area of ${A} ${UU}². Work out the area of the third square.`;
    const P = a * k, Q = b * k;
    return W(q, big ? C : B, [big ? `The two smaller squares add up to the largest: ${A} + ${B} = ${C} ${UU}²` : `The largest square is the other two added: ${C} − ${A} = ${B} ${UU}²`],
      {suf: ` ${UU}²`, fig: {shape: {k: 'pm', words: 'A right-angled triangle with a square on each side', nonote: true, it: [{t: 'poly', p: [[0, 0], [P, 0], [0, Q]]}, {t: 'poly', p: [[0, 0], [P, 0], [P, -P], [0, -P]]}, {t: 'poly', p: [[0, 0], [0, Q], [-Q, Q], [-Q, 0]]}, {t: 'poly', p: [[P, 0], [0, Q], [Q, Q + P], [P + Q, P]]}]}},
        wrongs: miss(big ? C : B, big ? [[String(P + Q), 'That adds the sides. Add the areas of the squares.'], [String(Math.abs(B - A)), 'The largest square is the two smaller ones added, not taken away.']] : [[String(C + A), 'The largest square is the two smaller ones added, so take away.']])});
  }});

T({id: 'py-1b', type: 1, needs: ['PY7'], areas: ['GY'], skel: 'longest-side-in-a-story-triples', ctx: 'leisure', style: 'plain', cur: '', marks: 2,
  desc: 'a zip wire, a guy rope, a path across a field or a ramp: the two shorter sides (a whole-number triple) are given, drawn: the longest side',
  gen: () => {
    const [what, u, kl, ask] = pick([
      ['A zip wire goes from the top of a tower {b} m tall to the ground, {a} m from the tower.', 'm', [1, 2, 3], 'How long is the zip wire?'],
      ['A guy rope goes from the top of a pole {b} m tall to a peg {a} m from the pole.', 'm', [1], 'How long is the guy rope?'],
      ['A rectangular field is {a} m long and {b} m wide. A straight path crosses it from corner to corner.', 'm', [10, 20], 'How long is the path?'],
      ['A ramp goes up {b} cm over a flat distance of {a} cm.', 'cm', [10, 20], 'How long is its sloping top?'],
      ['A kite is {b} m up, straight above a point {a} m from where its string is held at ground level.', 'm', [2, 3, 4], 'How long is the string?']]); 
    for (;;) {
      let [a, b, c] = pick(pyTri); const k = pick(kl);
      if (Math.random() < .5) [a, b] = [b, a];
      a *= k; b *= k; c *= k;
      if (/ramp/.test(what) && b > a / 3) continue;
      if (/tower/.test(what) && (b > 40 || a > 80) || /pole/.test(what) && (b > 12 || a > 15) || /field/.test(what) && a * b > 200000 || /kite/.test(what) && b > 80) continue;
      return W(`${what.replace('{a}', a).replace('{b}', b)} ${ask}`, c, [`It is the longest side: ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}`, `√${c * c} = ${c} ${u}`],
        {suf: ' ' + u, fig: pyRt(a, b, {s0: `${a} ${u}`, s1: '?', s2: `${b} ${u}`}), wrongs: miss(c, [[String(a + b), 'Square the two sides, add, then take the square root.'], [String(c * c), `That is the length squared. Take the square root of ${c * c}.`]])});
    }
  }});

/* ---- Level 2 ---- */
T({id: 'py-2a', type: 2, needs: ['PY7'], areas: ['GY'], skel: 'shorter-side-from-diagonal-triples', ctx: 'building', style: 'aqa', cur: '', marks: 2,
  desc: 'a gate with a diagonal brace, a wardrobe door, a picture frame or a field: the diagonal and one side given (a triple), drawn: the other side',
  gen: () => {
    for (;;) {
      const [what, u, k, part, the, dim] = pick([['A gate', 'cm', pick([10, 20, 30, 40]), 'A diagonal bar on the gate', 'the gate', 'height'], ['A rectangular picture frame', 'cm', pick([2, 3, 4, 5]), 'A diagonal wire across the back of the frame', 'the frame', 'height'], ['A rectangular field', 'm', pick([5, 10, 20]), 'A diagonal path across the field', 'the field', 'length'], ['A tablet screen', 'cm', pick([1, 2]), 'The diagonal of the screen', 'the screen', 'height'], ['A rectangular window', 'cm', pick([10, 20, 30]), 'The diagonal of the window', 'the window', 'height']]);
      let [a, b, c] = pick(pyTri.slice(0, 5)); if (Math.random() < .5) [a, b] = [b, a]; a *= k; b *= k; c *= k;
      if (what === 'A gate' && (a > 400 || b > 200 || b < 60)) continue;
      if (/window|frame/.test(what) && (a > 300 || b > 300)) continue;
      if (/tablet/.test(what) && (a > 30 || b > 30 || Math.min(a, b) < 10)) continue;
      return W(`${what} is ${a} ${u} wide. ${part} is ${c} ${u} long. Work out the ${dim} of ${the}.`, b,
        [`The diagonal is the longest side, so take away: ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}`, `√${b * b} = ${b} ${u}`],
        {suf: ' ' + u, fig: pyRt(a, b, {s0: `${a} ${u}`, s1: `${c} ${u}`, s2: '?'}), wrongs: miss(b, [[nstr(Math.round(Math.sqrt(a * a + c * c) * 10) / 10), 'The diagonal is the longest side, so take the squares away, not add them.'], [String(c - a), 'Square both, take away, then take the square root.']])});
    }
  }});

T({id: 'py-2b', type: 2, needs: ['PY6'], areas: ['GY'], skel: 'is-the-corner-square-decide', ctx: 'building', style: 'edexcel', cur: '', marks: 2,
  desc: 'a builder, gardener or carpenter measures two sides and the diagonal of a corner (drawn): is the corner a right angle? Decide by the squares',
  gen: () => {
    for (;;) {
      let [a, b, c] = pick(pyTri.slice(0, 4)); const k = pick([1, 2, 10, 20, 50]), ok = Math.random() < .5; a *= k; b *= k; c *= k;
      const C = ok ? c : c + pick([-1, 1]) * pick(k >= 10 ? [k / 5, k / 2] : [1]);
      if (Math.max(a, b, C) > 400 || Math.min(a, b) < 3) continue;
      const u = k >= 10 ? 'cm' : 'm', long = Math.max(a, b) / (u === 'cm' ? 100 : 1);      // the longer side in metres: each thing has its own sizes
      const [who, thing] = pick([['A builder', 'the corner of a wall', 0, 50], ['A gardener', 'the corner of a vegetable bed', .8, 16], ['A carpenter', 'the corner of a table top', .6, 3], ['A painter', 'the corner of a mural', .8, 12], ['A teacher', 'the corner of a display board', .6, 3]].filter(t => long >= t[2] && long <= t[3]));
      const opts = ['Yes, it is a right angle', 'No, it is not a right angle'], ans = ok ? opts[0] : opts[1], s = a * a + b * b, cs = (a * a + b * b - C * C) / (2 * a * b);
      return W(`${who} measures ${thing}. The two sides are ${a} ${u} and ${b} ${u}, and the diagonal between their ends is ${C} ${u}. Is the corner a right angle?`, ans,
        [`${a}² + ${b}² = ${a * a} + ${b * b} = ${s}`, `${C}² = ${C * C}`, ok ? `They are the same, so it is a right angle` : `${s} is not ${C * C}, so it is not a right angle`],
        {kind: 'choice', opts, notes: {[opts[ok ? 1 : 0]]: ok ? `${a}² + ${b}² = ${s} and ${C}² = ${C * C}: they match.` : `${a}² + ${b}² = ${s} but ${C}² = ${C * C}: they don't match.`},
          fig: {shape: {k: 'pm', words: `Two sides of ${a} ${u} and ${b} ${u}, with a diagonal of ${C} ${u}`, it: [{t: 'poly', p: [[0, 0], [a, 0], [b * cs, b * Math.sqrt(1 - cs * cs)]], lab: [`${a} ${u}`, `${C} ${u}`, `${b} ${u}`]}]}}});
    }
  }});

/* ---- Level 3 ---- */
T({id: 'py-3a', type: 3, needs: ['CG6', 'PY7'], areas: ['GY', 'LC'], skel: 'which-point-is-nearer-distance', ctx: 'travel', style: 'cam', cur: '', marks: 3,
  desc: 'a map grid in km: a start and two places with coordinates (differences make whole-number triples): which place is nearer, and how far it is',
  gen: () => {
    for (;;) {
      const sx = ri(-4, 4), sy = ri(-4, 4), TT = [[3, 4, 5, 1], [3, 4, 5, 2], [5, 12, 13, 1]], [t1, t2] = [pick(TT), pick(TT)], T1 = t1.slice(0, 3), T2 = t2.slice(0, 3), k1 = t1[3], k2 = t2[3];
      const sg = () => pick([-1, 1]), sw = (t) => Math.random() < .5 ? [t[0], t[1]] : [t[1], t[0]];
      const [p1, q1] = sw(T1), [p2, q2] = sw(T2), A = [sx + sg() * p1 * k1, sy + sg() * q1 * k1], B = [sx + sg() * p2 * k2, sy + sg() * q2 * k2], dA = T1[2] * k1, dB = T2[2] * k2;
      const xs = [sx, A[0], B[0]], ys = [sy, A[1], B[1]], X0 = Math.min(...xs) - 1, X1 = Math.max(...xs) + 1, Y0 = Math.min(...ys) - 1, Y1 = Math.max(...ys) + 1;
      if (dA === dB || X1 - X0 > 14 || Y1 - Y0 > 14 || X0 > 0 || X1 < 0 || Y0 > 0 || Y1 < 0) continue;
      const [place, a1, b1] = pick([['the campsite', 'the lake', 'the waterfall'], ['the school', 'the library', 'the sports centre'], ['the harbour', 'the lighthouse', 'the island'], ['the farm', 'the village', 'the station'], ['the hotel', 'the beach', 'the museum']]), near = dA < dB ? a1 : b1, Cap = w => w[0].toUpperCase() + w.slice(1);
      const opts = [a1[0].toUpperCase() + a1.slice(1), b1[0].toUpperCase() + b1.slice(1)], ans = dA < dB ? opts[0] : opts[1];
      return W(`On a map with a grid in km, ${place} is at S (${sx}, ${sy}), ${a1} is at P (${A[0]}, ${A[1]}) and ${b1} is at Q (${B[0]}, ${B[1]}). Which is nearer to ${place} in a straight line, and how far away is it?`, Math.min(dA, dB),
        [`${opts[0]}: across ${Math.abs(A[0] - sx)}, up or down ${Math.abs(A[1] - sy)}, so √(${(A[0] - sx) ** 2} + ${(A[1] - sy) ** 2}) = √${dA * dA} = ${dA} km`, `${opts[1]}: across ${Math.abs(B[0] - sx)}, up or down ${Math.abs(B[1] - sy)}, so √(${(B[0] - sx) ** 2} + ${(B[1] - sy) ** 2}) = √${dB * dB} = ${dB} km`, `${near[0].toUpperCase() + near.slice(1)} is nearer`],
        {suf: ' km', pick: {opts, a: ans}, fig: {grid: {pts: [{p: [sx, sy], lab: 'S'}, {p: A, lab: 'P'}, {p: B, lab: 'Q'}], x: [X0, X1], y: [Y0, Y1]}}, wrongs: miss(Math.min(dA, dB), [[String(Math.max(dA, dB)), 'That is the place further away.'], [String(dA < dB ? Math.abs(A[0] - sx) + Math.abs(A[1] - sy) : Math.abs(B[0] - sx) + Math.abs(B[1] - sy)), 'That adds the across and the up. The straight line is the long side of a right-angled triangle.']])});
    }
  }});

T({id: 'py-3b', type: 3, needs: ['PY8', 'PA8'], areas: ['GY', 'GP'], skel: 'isosceles-end-height-then-area', ctx: 'leisure', style: 'cam', cur: '', marks: 4, hub: 'core',
  desc: 'in parts: the end of a tent, a roof or a ramp is an isosceles triangle (drawn): its height, then its area',
  gen: () => {
    for (;;) {
      let [a, b, c] = pick(pyTri.slice(0, 5)); const k = pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]); a *= k; b *= k; c *= k;     // a half the base, b the height
      if (Math.random() < .5) [a, b] = [b, a];
      const [what, u, bmin, bmax, hmax] = pick([['The end of a tent', 'cm', 100, 300, 200], ['The end of a garden shed roof', 'cm', 150, 300, 120], ['A triangular sail', 'cm', 100, 400, 600], ['The front of a dog kennel roof', 'cm', 50, 120, 60], ['A triangular banner', 'cm', 30, 120, 200], ['A triangular road sign', 'cm', 60, 120, 110], ['The gable end of a playhouse', 'cm', 100, 200, 100]]);
      if (2 * a < bmin || 2 * a > bmax || b > hmax || b < a / 3 || !pyEasy(a, b)) continue;
      return P(`${what} is an isosceles triangle. Its base is ${2 * a} ${u} and its two sloping sides are each ${c} ${u}.`, [
        W('Work out its height.', b, [`The height cuts the base in half: ${a} ${u}`, `${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}`, `√${b * b} = ${b} ${u}`], {suf: ' ' + u, marks: 2,
          wrongs: miss(b, [[nstr(Math.round(Math.sqrt(c * c - 4 * a * a) * 10) / 10 || c), 'The height cuts the base in half. Use half of the base.']])}),
        W('Work out its area.', a * b, [`½ × base × height: ${2 * a} ÷ 2 = ${a}, then ${a} × ${b} = ${a * b} ${u}²`], {suf: ` ${u}²`, marks: 2, wrongs: miss(a * b, [[String(2 * a * b), 'A triangle is half of base × height.'], [String(a * c), 'Use the height, not the sloping side.']])})],
        {fig: {shape: {k: 'iso', b: 2 * a, h: b, noh: true, lab: {s0: `${2 * a} ${u}`, s1: `${c} ${u}`, s2: `${c} ${u}`}}}});
    }
  }});

T({id: 'py-3c', type: 3, needs: ['PY7', 'PA5'], areas: ['GY', 'GP'], skel: 'rectangle-side-from-diagonal-then-area', ctx: 'building', style: 'edexcel', cur: '', marks: 3,
  desc: 'a rectangular phone, field, lawn or table top: the diagonal and one side given (a triple), drawn: its area',
  gen: () => {
    for (;;) {
      const [what, u, ks] = pick([['A rectangular lawn', 'm', [1, 2, 3]], ['A rectangular field', 'm', [5, 10, 20]], ['A rectangular table top', 'cm', [5, 10, 20]], ['A rectangular rug', 'cm', [10, 20, 30, 40]], ['A rectangular photo', 'cm', [1, 2]], ['A rectangular car park', 'm', [2, 5, 10]], ['A rectangular playground', 'm', [1, 2, 4]], ['A rectangular noticeboard', 'cm', [5, 10, 20]]]);
      let [a, b, c] = pick(pyTri.slice(0, 6)); const k = pick(ks); if (Math.random() < .5) [a, b] = [b, a]; a *= k; b *= k; c *= k;
      if (u === 'cm' && Math.max(a, b) > 400 || /photo/.test(what) && Math.max(a, b) > 40 || !pyEasy(a, b)) continue;
      return W(pick([`${what} is ${a} ${u} long. Its diagonal is ${c} ${u}. Work out its area.`, `${what} has a diagonal of ${c} ${u}. One side is ${a} ${u}. What is its area?`]), a * b, [`Width: ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}, √${b * b} = ${b} ${u}`, `Area: ${a} × ${b} = ${a * b} ${u}²`],
        {suf: ` ${u}²`, fig: {shape: {k: 'pm', words: `A rectangle ${a} ${u} long with a diagonal of ${c} ${u}`, it: [{t: 'poly', p: [[0, 0], [a, 0], [a, b], [0, b]], lab: [`${a} ${u}`, null, null, null]}, {t: 'line', a: [0, 0], b: [a, b]}, {t: 'text', at: [a / 2, b / 2], s: `${c} ${u}`, dx: -10, dy: -10, anc: 'end', of: [[0, 0], [a, b]]}]}},
          wrongs: miss(a * b, [[String(a * c), 'Find the width first: the diagonal is not a side.'], [String(2 * (a + b)), 'That is the perimeter. Area is length × width.']])});
    }
  }});

/* ---- Level 4: all calculator ---- */
T({id: 'py-4a', type: 4, needs: ['CG6', 'PY2'], areas: ['GY', 'LC'], skel: 'distance-between-two-points-decimals', ctx: 'travel', style: 'cam', cur: '', marks: 3, calc: true,
  desc: 'two places on a map grid in km, one coordinate negative: the straight-line distance between them, to 3 significant figures',
  gen: () => {
    for (;;) {
      const A = [ri(-6, 6), ri(-6, 6)], B = [ri(-6, 6), ri(-6, 6)], dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy);
      if (!dx || !dy || A.concat(B).includes(0) || Number.isInteger(d) || !A.concat(B).some(v => v < 0) || Math.abs(dx) < 2 || Math.abs(dy) < 2 || !clear3sf(d)) continue;
      const [p, q, what] = pick([['A lighthouse', 'a buoy', 'a boat sails straight'], ['A drone base', 'a farm', 'a drone flies straight'], ['A hut', 'a summit', 'a walker goes straight'], ['A helipad', 'a hospital', 'a helicopter flies straight']]);
      return W(`On a map with a grid in km, ${p.toLowerCase()} is at (${A[0]}, ${A[1]}) and ${q} is at (${B[0]}, ${B[1]}). ${what[0].toUpperCase() + what.slice(1)} from one to the other. How far does it go? Give your answer correct to 3 significant figures.`, to3sf(d),
        [`Across: from ${A[0]} to ${B[0]} is ${Math.abs(dx)}; up or down: from ${A[1]} to ${B[1]} is ${Math.abs(dy)}`, `√(${Math.abs(dx)}² + ${Math.abs(dy)}²) = √${dx * dx + dy * dy} = ${full(d)}`, `= ${to3sf(d)} km (3 s.f.)`],
        {suf: ' km', sf3: d, sol: {grid: {pts: [{p: A, lab: 'A'}, {p: B, lab: 'B'}], lines: [{a: A, b: B, seg: true}], x: [-7, 7], y: [-7, 7]}},
          wrongs: miss(to3sf(d), [[String(Math.abs(dx) + Math.abs(dy)), 'That adds the across and the up. The straight line is the long side of a right-angled triangle.'], [to3sf(Math.hypot(B[0] + A[0], B[1] + A[1])), 'Take one coordinate from the other to get the across and the up.']])});
    }
  }});

T({id: 'py-4b', type: 4, needs: ['PY9'], areas: ['GY'], skel: 'longest-rod-in-a-box', ctx: 'shopping', style: 'aqa', cur: '', marks: 4, calc: true,
  desc: 'a cuboid box: the longest straight stick that fits inside, to 3 significant figures, and whether a given umbrella, pole or bat fits',
  gen: () => {
    for (;;) {
      const l = ri(30, 90), w = ri(15, 45), h = ri(10, 40), d = Math.hypot(l, w, h);
      if (w >= l || h >= l || !clear3sf(d) || Number.isInteger(d)) continue;
      const [obj, box] = pick([['an umbrella', 'a box'], ['a snooker cue', 'a crate'], ['a cricket bat', 'a storage box'], ['a walking stick', 'a parcel box'], ['a curtain pole', 'a packing box']]), L = Math.round(d) + pick([-3, -2, 2, 3]), fits = L <= d;
      const opts = ['Yes, it fits', 'No, it does not fit'], ans = fits ? opts[0] : opts[1];
      return W(`${box[0].toUpperCase() + box.slice(1)} is a cuboid ${l} cm long, ${w} cm wide and ${h} cm high. Work out the length of the longest straight stick that fits inside it, correct to 3 significant figures. Will ${obj} ${L} cm long fit?`, to3sf(d),
        [`Diagonal of the base: √(${l}² + ${w}²) = √${l * l + w * w} = ${full(Math.hypot(l, w))}`, `Through the box: √(${l * l + w * w} + ${h}²) = √${l * l + w * w + h * h} = ${full(d)} = ${to3sf(d)} cm`, `${L} cm ${fits ? 'is shorter' : 'is longer'}, so ${fits ? 'it fits' : 'it does not fit'}`],
        {suf: ' cm', sf3: d, pick: {opts, a: ans}, sol: {solid: {k: 'cuboid', w: l, h, d: w, lab: {w: `${l} cm`, h: `${h} cm`, d: `${w} cm`}}}, wrongs: miss(to3sf(d), [[to3sf(Math.hypot(l, w)), 'That is across the bottom. The longest stick goes from a bottom corner to the opposite top corner: use the height too.'], [String(l + w + h), 'Square the three lengths, add, then take the square root.']])});
    }
  }});

T({id: 'py-4c', type: 4, needs: ['PY7', 'PA5'], areas: ['GY', 'GP'], skel: 'screen-height-from-diagonal-then-area-calculator', ctx: 'shopping', style: 'edexcel', cur: '', marks: 4, calc: true,
  desc: 'a TV, laptop, tablet or phone screen: its diagonal and width given: its area, to 3 significant figures',
  gen: () => {
    for (;;) {
      const [what, lo, hi, r0, r1] = pick([['A TV screen', 60, 160, .5, .6], ['A laptop screen', 28, 40, .55, .65], ['A tablet screen', 18, 30, .65, .78], ['A phone screen', 13, 18, .44, .5], ['A computer monitor', 50, 80, .52, .6]]);
      const dg = ri(lo, hi), wd = Math.round(dg * Math.cos(Math.atan(r0 + Math.random() * (r1 - r0))) * 10) / 10, ht = Math.sqrt(dg * dg - wd * wd), A = wd * ht;
      if (Number.isInteger(wd) || !clear3sf(A)) continue;
      return W(`${what} is a rectangle. Its diagonal is ${dg} cm and its width is ${nstr(wd)} cm. Work out the area of the screen, correct to 3 significant figures.`, to3sf(A),
        [`Height: √(${dg}² − ${nstr(wd)}²) = ${full(ht)} cm`, `Area: ${nstr(wd)} × ${full(ht)} = ${full(A)} = ${to3sf(A)} cm²`],
        {suf: ' cm²', sf3: A, sol: {shape: {k: 'pm', words: `A rectangle ${nstr(wd)} cm wide with a diagonal of ${dg} cm`, it: [{t: 'poly', p: [[0, 0], [wd, 0], [wd, ht], [0, ht]], lab: [`${nstr(wd)} cm`, null, null, null]}, {t: 'line', a: [0, 0], b: [wd, ht]}, {t: 'text', at: [wd / 2, ht / 2], s: `${dg} cm`, dx: -10, dy: -10, anc: 'end', of: [[0, 0], [wd, ht]]}]}},
          wrongs: miss(to3sf(A), [[to3sf(wd * dg), 'Find the height first: the diagonal is not a side.'], [to3sf(wd * Math.hypot(dg, wd)), 'The diagonal is the longest side, so take the squares away to find the height.']])});
    }
  }});

/* ---- Level 5: surds, no calculator ---- */
T({id: 'py-5a', type: 5, needs: ['PY9', 'SR1'], areas: ['GY', 'NR'], skel: 'exact-diagonal-simplest-surd', ctx: 'building', style: 'cam', cur: '', marks: 3,
  desc: 'a patio, a garden or a sheet of card: a straight cut or path from corner to corner; its exact length as a surd in its simplest form',
  gen: () => {
    for (;;) {
      const a = ri(2, 12), b = ri(2, 12), s = a * a + b * b, [k, m] = pySurd(s);
      if (a >= b || k === 1 || m === 1) continue;
      const [what, u, act] = pick([['A rectangular patio', 'm', 'A straight line of tiles goes'], ['A rectangular vegetable garden', 'm', 'A straight path goes'], ['A rectangular sheet of card', 'cm', 'A straight cut goes'], ['A rectangular play area', 'm', 'A straight fence goes'], ['A rectangular rug', 'm', 'A straight stripe goes']]);
      return W(`${what} is ${a} ${u} by ${b} ${u}. ${act} from one corner to the opposite corner. Work out its exact length. Give your answer as a surd in its simplest form.`, `√${s} = ${k}√${m} ${u}`,
        [], {kind: 'self', ticks: [`${a}² + ${b}² = ${s}`, `√${s} = √(${k * k} × ${m})`, `= ${k}√${m} ${u}, in its simplest form`], sol: {shape: {k: 'pm', words: `A rectangle ${a} ${u} by ${b} ${u} with a diagonal`, it: [{t: 'poly', p: [[0, 0], [b, 0], [b, a], [0, a]], lab: [`${b} ${u}`, `${a} ${u}`, null, null]}, {t: 'line', a: [0, 0], b: [b, a]}]}}});
    }
  }});

T({id: 'py-5b', type: 5, needs: ['PY9', 'SR1'], areas: ['GY'], skel: 'two-sides-both-possible-third-sides', ctx: 'school', style: 'cam', cur: '', marks: 4, hub: 'ext',
  desc: 'in parts: two sides of a right-angled triangle are given but not which is the longest: the third side if both are the shorter sides, then if the longer one is the hypotenuse, as surds',
  gen: () => {
    for (;;) {
      const a = ri(2, 11), b = ri(a + 1, 12), s1 = a * a + b * b, s2 = b * b - a * a, who = nm();
      if (pySurd(s1)[1] === 1 && pySurd(s2)[1] === 1) continue;
      const [what] = pick([['frame'], ['sail'], ['shelf bracket'], ['ramp'], ['kite']]);
      return P(`${who} is making a ${what} in the shape of a right-angled triangle. Two of its sides are ${a} cm and ${b} cm.`, [
        W(`Work out the third side if ${a} cm and ${b} cm are the two shorter sides. Give your answer as an exact value, in its simplest form.`, `${pyShow(s1)} cm`, [], {kind: 'self', marks: 2, ticks: [`${a}² + ${b}² = ${s1}`, `${pyShow(s1)} cm`]}),
        W(`Work out the third side if ${b} cm is the longest side. Give your answer as an exact value, in its simplest form.`, `${pyShow(s2)} cm`, [], {kind: 'self', marks: 2, ticks: [`${b}² − ${a}² = ${s2} (the longest side squared, take away)`, `${pyShow(s2)} cm`]})]);
    }
  }});
