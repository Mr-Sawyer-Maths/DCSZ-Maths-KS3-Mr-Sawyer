/* BATCH 33: Shapes and symmetry (set 33, question-sets.md). Twelve questions, no calculator. Written by Claude Duet, 30 Dec 2026, on Matt's ask.
   Levels of problem 2/2/3/3/2. Three join another area (angles 2, perimeter 1). Two are in parts: sh-4c (Core) and sh-5a (Extended).
   Types from the 0607 catalogue (Papers 2 and 4, skill "angles", the parts on shapes rather than angle sums), commonest first: name a shape from
   its symmetry or other facts (by far the most), name the shape that pieces make, count lines of symmetry and the order of rotational symmetry,
   triangles by their sides or angles, regular polygons (with angles, in a tiling). Solids, nets and "always, sometimes, never" are the Core steps
   up to them, as the levels teach. Angle sums in polygons belong to Angles (sets 17 and 38); here they only join in.
   Shapes are drawn at levels 1 to 3; at 4 and 5 a simple shape is words only, with the diagram in the solution. Guide: word-problems-fill-guide.md. Helpers: var, prefix sy. */
var syReg = (n, r = 3) => Array.from({length: n}, (_, k) => { const t = Math.PI / 2 + Math.PI / n + 2 * Math.PI * k / n; return [Math.round(r * Math.cos(t) * 1000) / 1000, Math.round(r * Math.sin(t) * 1000) / 1000]; });
var sySh = {      // [sides, lines of symmetry, order of rotational symmetry, a drawing]
  'square': [4, 4, 4, [[0, 0], [4, 0], [4, 4], [0, 4]]], 'rectangle': [4, 2, 2, [[0, 0], [6, 0], [6, 3.5], [0, 3.5]]], 'rhombus': [4, 2, 2, [[0, 0], [4, 0], [6.4, 3.2], [2.4, 3.2]]],
  'parallelogram': [4, 0, 2, [[0, 0], [5, 0], [7, 3], [2, 3]]], 'kite': [4, 1, 1, [[3, 0], [6, 4], [3, 6], [0, 4]]], 'isosceles trapezium': [4, 1, 1, [[0, 0], [7, 0], [5.5, 3], [1.5, 3]]],
  'isosceles triangle': [3, 1, 1, [[0, 0], [5, 0], [2.5, 5]]], 'equilateral triangle': [3, 3, 3, syReg(3)], 'scalene triangle': [3, 0, 1, [[0, 0], [7, 0], [2, 4]]],
  'regular pentagon': [5, 5, 5, syReg(5)], 'regular hexagon': [6, 6, 6, syReg(6)], 'regular octagon': [8, 8, 8, syReg(8)]};
var syA = s => (/^[aeiou]/.test(s) ? 'an ' : 'a ') + s;
var syLines = n => n === 0 ? 'no lines of symmetry' : n === 1 ? '1 line of symmetry' : `${n} lines of symmetry`;
var syFig = (s, words) => ({shape: {k: 'pm', words, it: [{t: 'poly', p: sySh[s][3]}], nonote: true}});
var syThing = () => pick(['a badge', 'a tile', 'a logo', 'a window', 'a sign', 'a mat', 'a coaster', 'a kite for a festival', 'a sticker', 'a mirror']);
var syIntro = (th, s) => pick([`The diagram shows ${th} in the shape of ${syA(s)}.`, `${nm()} designs ${th} in the shape of ${syA(s)}, as shown.`, `${nm()} cuts out ${th} in the shape of ${syA(s)}, as shown.`, `This is ${th}. It is the shape of ${syA(s)}.`, `${nm()} draws ${th} shaped like ${syA(s)}, as shown.`]);

/* ---- Level 1 ---- */
T({id: 'sh-1a', type: 1, needs: ['SH5'], areas: ['GS'], skel: 'count-lines-of-symmetry-of-a-named-shape', ctx: 'school', style: 'plain', cur: '', marks: 1,
  desc: 'a badge, tile or logo in the shape of a named quadrilateral, triangle or regular polygon, drawn: how many lines of symmetry',
  gen: () => {
    const s = pick(Object.keys(sySh).filter(x => sySh[x][1] > 0)), [, L] = sySh[s], th = syThing();
    const why = {rectangle: [[4, 'The diagonals of a rectangle are not lines of symmetry: fold along one and the halves don\'t match.']], rhombus: [[4, 'Only the diagonals of a rhombus are lines of symmetry. The lines across the middle are not.']],
      kite: [[2, 'Only one diagonal of a kite is a line of symmetry. Fold along the other and the halves don\'t match.']], 'isosceles trapezium': [[2, 'Only the line down the middle works. A line across the middle doesn\'t.']],
      'isosceles triangle': [[3, 'Only two of the sides are equal, so only one line works: down the middle, between the equal sides.']], square: [[2, 'The diagonals of a square are lines of symmetry too.']],
      'equilateral triangle': [[1, 'Each corner has its own line of symmetry, so there are three.']], 'regular pentagon': [[10, 'Each line goes through a corner and the middle of the side opposite it. Count each line once.']],
      'regular hexagon': [[3, 'Count the lines through the middles of the sides as well as the lines through the corners.']], 'regular octagon': [[4, 'Count the lines through the middles of the sides as well as the lines through the corners.']]}[s];
    return W(`${syIntro(th, s)} How many lines of symmetry does it have?`, L, [`${syA(s)[0].toUpperCase() + syA(s).slice(1)} has ${syLines(L)}`],
      {fig: syFig(s, th.replace(/^an? /, "").replace(/^./, c => c.toUpperCase())), wrongs: miss(L, why)});
  }});

T({id: 'sh-1b', type: 1, needs: ['SH6'], areas: ['GS'], skel: 'order-of-rotational-symmetry-of-a-named-shape', ctx: 'school', style: 'plain', cur: '', marks: 1,
  desc: 'a badge, tile or logo in the shape of a named quadrilateral, triangle or regular polygon, drawn: its order of rotational symmetry',
  gen: () => {
    const s = pick(Object.keys(sySh).filter(x => x !== 'scalene triangle')), [, , O] = sySh[s], th = syThing();
    const why = O === 1 ? [[2, `${syA(s)[0].toUpperCase() + syA(s).slice(1)} looks the same only once in a full turn: when it gets back to the start. The order is 1.`]]
      : O === 2 ? [[4, `${syA(s)[0].toUpperCase() + syA(s).slice(1)} fits onto itself twice in a full turn: after a half turn and a full turn.`]]
      : [[O / 2 === Math.floor(O / 2) ? O / 2 : O * 2, `Count every position in one full turn where it looks the same: there are ${O}.`]];
    return W(`${syIntro(th, s)} What is its order of rotational symmetry?`, O, [`In one full turn it looks the same ${O === 1 ? 'only once, so the order is 1' : O + ' times'}`],
      {fig: syFig(s, th.replace(/^an? /, "").replace(/^./, c => c.toUpperCase())), wrongs: miss(O, why)});
  }});

/* ---- Level 2 ---- */
T({id: 'sh-2a', type: 2, needs: ['SH2'], areas: ['GS'], skel: 'name-a-triangle-by-sides-or-angles', ctx: 'building', style: 'aqa', cur: '', marks: 1,
  desc: 'a roof frame, sail or garden bed shaped like a triangle, given its sides or its angles: the type of triangle',
  gen: () => {
    const what = pick(['A roof frame', 'A sail', 'A garden bed', 'A shelf bracket', 'A flag', 'A tent end']), cm = /frame|bracket|flag/.test(what) ? 'cm' : 'm';
    if (Math.random() < .55) {
      const k = ri(0, 2); let s_;
      if (k === 0) { for (;;) { const a = ri(3, 12), b = ri(2, 2 * a - 1); if (b !== a) { s_ = shuf([a, a, b]); break; } } }
      else if (k === 1) { const a = ri(3, 12); s_ = [a, a, a]; }
      else { for (;;) { const t = [ri(3, 12), ri(3, 12), ri(3, 12)].sort((x, y) => x - y); if (t[0] + t[1] > t[2] && new Set(t).size === 3 && t[0] * t[0] + t[1] * t[1] !== t[2] * t[2]) { s_ = shuf(t); break; } } }
      const ans = ['Isosceles', 'Equilateral', 'Scalene'][k], all = ['Equilateral', 'Isosceles', 'Scalene'];
      const notes = {Equilateral: 'Equilateral means all three sides are equal.', Isosceles: k === 1 ? 'All three sides are equal, so there is a more exact name: equilateral.' : 'Isosceles means two sides are equal.', Scalene: 'Scalene means no sides are equal.'};
      return W(`${what} is a triangle with sides ${s_[0]} ${cm}, ${s_[1]} ${cm} and ${s_[2]} ${cm}. By its sides, what type of triangle is it?`, ans,
        [k === 0 ? 'Two sides are equal' : k === 1 ? 'All three sides are equal' : 'No two sides are equal', `So it is ${ans.toLowerCase()}`], {kind: 'choice', opts: all, notes: Object.fromEntries(all.filter(o => o !== ans).map(o => [o, notes[o]]))});
    }
    for (;;) {
      const k = ri(0, 2), a = k === 1 ? 90 : ri(4, 16) * 5, b = k === 2 ? ri(19, 26) * 5 : ri(4, 16) * 5, c = 180 - a - b;
      if (c < 15 || (k === 0 && Math.max(a, b, c) >= 90) || (k === 2 && Math.max(a, b, c) <= 90) || new Set([a, b, c]).size < 3) continue;
      const ans = ['Acute-angled', 'Right-angled', 'Obtuse-angled'][k], all = ['Acute-angled', 'Right-angled', 'Obtuse-angled'], ang = shuf([a, b, c]);
      const notes = {'Acute-angled': 'Acute-angled means every angle is less than 90°.', 'Right-angled': 'Right-angled means one angle is exactly 90°.', 'Obtuse-angled': 'Obtuse-angled means one angle is more than 90°.'};
      return W(`${what} is a triangle with angles ${ang[0]}°, ${ang[1]}° and ${ang[2]}°. By its angles, what type of triangle is it?`, ans,
        [k === 0 ? 'Every angle is less than 90°' : k === 1 ? 'One angle is 90°' : `One angle, ${Math.max(a, b, c)}°, is more than 90°`, `So it is ${ans.toLowerCase()}`], {kind: 'choice', opts: all, notes: Object.fromEntries(all.filter(o => o !== ans).map(o => [o, notes[o]]))});
    }
  }});

T({id: 'sh-2b', type: 2, needs: ['SH7'], areas: ['GS'], skel: 'faces-edges-vertices-of-a-solid-in-context', ctx: 'leisure', style: 'cam', cur: '', marks: 1,
  desc: 'a tent, box, tin or tower shaped like a named solid: how many faces, edges or vertices',
  gen: () => {
    const [solid, F, E, V, things] = pick([['cuboid', 6, 12, 8, ['A cereal box', 'A brick', 'A shoe box']], ['cube', 6, 12, 8, ['A dice', 'A sugar cube', 'A gift box']],
      ['triangular prism', 5, 9, 6, ['A tent', 'A chocolate box', 'A doorstop']], ['square-based pyramid', 5, 8, 5, ['A model of a pyramid', 'A paperweight', 'A roof']],
      ['hexagonal prism', 8, 18, 12, ['A pencil', 'A box of tea', 'A nut for a bolt']], ['pentagonal prism', 7, 15, 10, ['A gift box', 'A tin of sweets']], ['tetrahedron', 4, 6, 4, ['A dice for a game', 'A carton of milk']]]);
    const ask = pick(['faces', 'edges', 'vertices']), ans = {faces: F, edges: E, vertices: V}[ask], what = pick(things);
    const say = {faces: 'flat surfaces', edges: 'lines where two faces meet', vertices: 'corners'};
    return W(pick([`${what} is the shape of ${syA(solid)}. How many ${ask} does it have?`, `${nm()} has ${what.replace(/^A /, 'a ')}. It is the shape of ${syA(solid)}. How many ${ask} does it have?`, `${nm()} makes ${what.replace(/^A /, 'a ')} shaped like ${syA(solid)}. How many ${ask} does it have?`, `${what} is ${syA(solid)}. Write down the number of ${ask} it has.`]), ans, [`${ask[0].toUpperCase() + ask.slice(1)} are the ${say[ask]}`, `${syA(solid)[0].toUpperCase() + syA(solid).slice(1)} has ${ans} ${ask}`],
      {wrongs: miss(ans, [['faces', F], ['edges', E], ['vertices', V]].filter(([k, v]) => k !== ask && v !== ans).map(([k, v]) => [String(v), `That is the number of ${k} (${say[k]}). ${ask[0].toUpperCase() + ask.slice(1)} are the ${say[ask]}.`]))});
  }});

/* ---- Level 3 ---- */
T({id: 'sh-3a', type: 3, needs: ['SH2', 'AN7', 'AN8'], areas: ['GS', 'GA'], skel: 'third-angle-then-type-by-sides', ctx: 'building', style: 'edexcel', cur: '', marks: 2,
  desc: 'two angles of a triangular frame, sail or ramp: the third angle, then whether the triangle is equilateral, isosceles or scalene',
  gen: () => {
    for (;;) {
      const k = Math.random() < .1 ? 2 : ri(0, 1); let a, b;
      if (k === 2) { a = 60; b = 60; }
      else if (k === 0) { a = ri(4, 16) * 5; b = Math.random() < .5 ? a : 180 - 2 * a; if (a === 60 || b <= 0 || b === a && 180 - 2 * a <= 0) continue; }
      else { a = ri(4, 22) * 5; b = ri(4, 22) * 5; }
      const c = 180 - a - b, set = new Set([a, b, c]);
      if (c <= 0 || (k === 1 && set.size < 3) || (k === 0 && set.size !== 2)) continue;
      const ans = ['Isosceles', 'Scalene', 'Equilateral'][k], what = pick(['A roof frame', 'A sail', 'A wooden ramp', 'A slice of cake', 'A road sign']);
      return W(`${what} is a triangle. Two of its angles are ${a}° and ${b}°. Work out the third angle. Then say what type of triangle it is.`, c,
        [`180 − ${a} − ${b} = ${c}°`, k === 2 ? 'All three angles are 60°, so all three sides are equal' : k === 0 ? 'Two angles are equal, so two sides are equal' : 'The angles are all different, so the sides are too', `It is ${ans.toLowerCase()}`],
        {suf: '°', pick: {opts: ['Equilateral', 'Isosceles', 'Scalene'], a: ans}, wrongs: miss(c, [[String(360 - a - b), 'The angles in a triangle add up to 180°, not 360°.'], [String(90 - a - b), 'The angles in a triangle add up to 180°.']])});
    }
  }});

T({id: 'sh-3b', type: 3, needs: ['SH8', 'SH7'], areas: ['GS'], skel: 'which-solid-from-the-faces-of-its-net', ctx: 'school', style: 'cam', cur: '', marks: 1,
  desc: 'a net described by its faces (6 squares, 2 triangles and 3 rectangles, ...): which solid it folds into',
  gen: () => {
    const N = {'A cube': ['6 squares', 'Six squares, all the same: a cube'], 'A cuboid': ['6 rectangles, in three matching pairs', 'Three pairs of matching rectangles: a cuboid'], 'A triangular prism': ['2 triangles and 3 rectangles', 'Two matching triangle ends joined by rectangles: a triangular prism'],
      'A square-based pyramid': ['1 square and 4 triangles', 'A square base with triangles meeting at a point: a square-based pyramid'], 'A tetrahedron': ['4 triangles', 'Four triangles: a triangle-based pyramid, a tetrahedron'],
      'A hexagonal prism': ['2 hexagons and 6 rectangles', 'Two matching hexagon ends joined by rectangles: a hexagonal prism'], 'A pentagonal prism': ['2 pentagons and 5 rectangles', 'Two matching pentagon ends joined by rectangles: a pentagonal prism']};
    const why = {'A cube': 'A cube has 6 square faces.', 'A cuboid': 'A cuboid has 6 rectangular faces.', 'A triangular prism': 'A triangular prism has 2 triangles and 3 rectangles.', 'A square-based pyramid': 'A square-based pyramid has 1 square and 4 triangles.',
      'A tetrahedron': 'A tetrahedron has 4 triangles.', 'A hexagonal prism': 'A hexagonal prism has 2 hexagons and 6 rectangles.', 'A pentagonal prism': 'A pentagonal prism has 2 pentagons and 5 rectangles.'};
    const ans = pick(Object.keys(N)), wrong = shuf(Object.keys(N).filter(s => s !== ans)).slice(0, 3), who = nm(), thing = pick(['a box', 'a model', 'a gift box', 'a sweet box', 'a dice']);
    return W(`${who} draws a net to make ${thing}. The net has ${N[ans][0]}. What solid does it fold into?`, ans, [N[ans][1]],
      {kind: 'choice', opts: shuf([ans, ...wrong]), notes: Object.fromEntries(wrong.map(s => [s, why[s] + ' This net has ' + N[ans][0] + '.']))});
  }});

T({id: 'sh-3c', type: 3, needs: ['SH3', 'SH2'], areas: ['GS'], skel: 'two-right-angled-triangles-make-a-shape', ctx: 'school', style: 'ocr', cur: '', marks: 1,
  desc: 'two identical right-angled triangles put together along a side, drawn: the name of the shape they make',
  gen: () => {
    for (;;) {
      const a = ri(3, 7), b = ri(2, 6);
      if (a === b) continue;
      const T1 = [[0, 0], [a, 0], [0, b]], d = a * a + b * b, rx = Math.round(2 * a * b * b / d * 1000) / 1000, ry = Math.round(2 * a * a * b / d * 1000) / 1000;
      const C = pick([
        ['A rectangle', [[a, 0], [a, b], [0, b]], 'One triangle is turned round onto the other\'s long side: four right angles, opposite sides equal'],
        ['A kite', [[a, 0], [rx, ry], [0, b]], 'The long sides meet, and each triangle is the mirror image of the other: two pairs of equal sides next to each other'],
        ['An isosceles triangle', [[0, 0], [-a, 0], [0, b]], 'The upright sides meet, and the bottoms make one straight line: two equal sloping sides'],
        ['A parallelogram', [[0, b], [-a, b], [0, 0]], 'One triangle is turned round onto the upright side: two pairs of parallel sides, no right angles']]);
      const [ans, T2, why] = C, all = ['A rectangle', 'A kite', 'An isosceles triangle', 'A parallelogram', 'A rhombus'], wrong = shuf(all.filter(s => s !== ans)).slice(0, 3);
      const four = 'The shape has four sides, so it is not a triangle.', three = 'The bottoms make one straight line, so the shape has three sides, not four.';
      const no = {'A rectangle': {'A kite': 'A kite has no parallel sides. This shape has two pairs.', 'A parallelogram': 'A rectangle is a parallelogram too, but rectangle is more exact: it has four right angles.', 'A rhombus': 'A rhombus has four equal sides. Here the long and short sides are different.', 'An isosceles triangle': four},
        'A kite': {'A rectangle': 'A rectangle has four right angles. This shape has only two.', 'A parallelogram': 'A parallelogram has two pairs of parallel sides. This shape has none.', 'A rhombus': 'A rhombus has four equal sides. Here only the sides next to each other are equal.', 'An isosceles triangle': four},
        'An isosceles triangle': {'A kite': three, 'A rectangle': three, 'A parallelogram': three, 'A rhombus': three},
        'A parallelogram': {'A rectangle': 'A rectangle has four right angles. This shape has none.', 'A kite': 'A kite has no parallel sides. This shape has two pairs.', 'A rhombus': 'A rhombus has four equal sides. Here the long and short sides are different.', 'An isosceles triangle': four}}[ans];
      const who = nm(), mat = pick(['card', 'paper', 'wood', 'felt', 'plastic']);
      return W(pick([`Two identical right-angled triangles are put together as shown. What is the most exact name for the shape they make?`, `${who} cuts two identical right-angled triangles from ${mat} and puts them together as shown. What is the most exact name for the shape they make?`,
        `${who} joins two identical right-angled triangles along one side, as shown. What is the most exact name for the new shape?`, `The diagram shows two identical right-angled triangles made of ${mat}, put side by side. What is the most exact name for the shape they make together?`, `${who} puts two identical right-angled triangles together, as shown. Write down the most exact name for the shape ${who} makes.`]), ans, [why],
        {kind: 'choice', opts: shuf([ans, ...wrong]), notes: Object.fromEntries(wrong.map(s => [s, no[s]])),
          fig: {shape: {k: 'pm', words: 'Two triangles', it: [{t: 'poly', p: T1}, {t: 'poly', p: T2}], nonote: true}}});
    }
  }});

/* ---- Level 4 ---- */
T({id: 'sh-4a', type: 4, needs: ['SH10', 'SH5', 'SH6'], areas: ['GS'], skel: 'name-a-shape-from-its-symmetry-and-sides', ctx: 'school', style: 'cam', cur: '', marks: 2,
  desc: 'a shape described by its number of sides, its symmetry and one more fact: its most exact name',
  gen: () => {
    const C = {'An isosceles triangle': [3, 'It has exactly one line of symmetry.'], 'An equilateral triangle': [3, 'It has rotational symmetry of order 3.'], 'A scalene triangle': [3, 'It has no lines of symmetry.'],
      'A parallelogram': [4, 'It has rotational symmetry of order 2, but no lines of symmetry.'], 'A rhombus': [4, 'It has exactly two lines of symmetry, and all its sides are equal.'],
      'A rectangle': [4, 'It has exactly two lines of symmetry, and all its angles are 90°.'], 'A kite': [4, 'It has exactly one line of symmetry, and no parallel sides.'],
      'An isosceles trapezium': [4, 'It has exactly one line of symmetry, and one pair of parallel sides.'], 'A square': [4, 'It has four lines of symmetry.'],
      'A regular pentagon': [5, 'It has five lines of symmetry.'], 'A regular hexagon': [6, 'It has rotational symmetry of order 6.'], 'A regular octagon': [8, 'It has eight lines of symmetry.']};
    const ans = pick(Object.keys(C)), [n, clue] = C[ans], key = s => s.replace(/^An? /, '').toLowerCase(), info = s => sySh[key(s)];
    const near = shuf(Object.keys(C).filter(s => s !== ans && C[s][0] === n)), far = shuf(Object.keys(C).filter(s => s !== ans && C[s][0] !== n)), wrong = [...near, ...far].slice(0, 3);
    const note = s => { const [k, L, O] = info(s); return `${s} has ${k} sides, ${syLines(L)} and rotational symmetry of order ${O}.`; };
    const words = {3: 'three', 4: 'four', 5: 'five', 6: 'six', 8: 'eight'}[n], th = pick(['a badge', 'a window', 'a garden pond', 'a table top', 'a logo']);
    return W(`${nm()} is designing ${th}. Its shape has ${words} straight sides. ${clue} What is the most exact name for the shape?`, ans, [`${words[0].toUpperCase() + words.slice(1)} sides: ${n === 3 ? 'a triangle' : n === 4 ? 'a quadrilateral' : 'a polygon with ' + n + ' sides'}`, note(ans)],
      {kind: 'choice', opts: shuf([ans, ...wrong]), notes: Object.fromEntries(wrong.map(s => [s, note(s)])), sol: syFig(key(ans), ans)});
  }});

T({id: 'sh-4b', type: 4, needs: ['SH4', 'SH3'], areas: ['GS'], skel: 'always-sometimes-never-with-a-reason', ctx: 'school', style: 'edexcel', cur: '', marks: 2,
  desc: 'a statement about quadrilaterals or triangles: always, sometimes or never true, with a reason, self-marked',
  gen: () => {
    const [st, ans, reason] = pick([
      ['A square is a rectangle.', 'Always', 'A square has four right angles and opposite sides equal, so it is a special rectangle'],
      ['A rhombus is a square.', 'Sometimes', 'A rhombus with right angles is a square, but most rhombuses have no right angles'],
      ['A rectangle has four lines of symmetry.', 'Sometimes', 'A square does, but a rectangle with two different side lengths has only two'],
      ['A parallelogram has a line of symmetry.', 'Sometimes', 'A rectangle or a rhombus does, but an ordinary parallelogram has none'],
      ['The diagonals of a rectangle are equal.', 'Always', 'Each diagonal goes across the same rectangle, from one corner to the opposite one, so they are the same length'],
      ['The diagonals of a parallelogram cross at right angles.', 'Sometimes', 'They do in a rhombus or a square, but not in an ordinary parallelogram or a rectangle'],
      ['A triangle has two right angles.', 'Never', 'Two right angles already add up to 180°, which leaves nothing for the third angle'],
      ['An isosceles triangle has a line of symmetry.', 'Always', 'The line down the middle, between the two equal sides, is a line of symmetry'],
      ['A trapezium has two lines of symmetry.', 'Never', 'A shape with two lines of symmetry and four sides has two pairs of parallel sides, so it is not a trapezium'],
      ['A kite has rotational symmetry of order 2.', 'Never', 'An ordinary kite looks the same only once in a full turn, so its order is 1'],
      ['A rectangle is a parallelogram.', 'Always', 'A rectangle has two pairs of parallel sides, so it is a special parallelogram'],
      ['An equilateral triangle is isosceles.', 'Always', 'It has three equal sides, so it certainly has two equal sides'],
      ['A triangle with two equal angles has two equal sides.', 'Always', 'The sides opposite the equal angles are equal: it is isosceles'],
      ['The diagonals of a rhombus are equal.', 'Sometimes', 'They are equal in a square, but in other rhombuses one diagonal is longer']]);
    const who = nm();
    return W(`${who} says, "${st}" Is ${who} always right, sometimes right or never right? Give a reason for your answer.`, `${ans} right. ${reason}.`, [],
      {kind: 'self', marks: 2, ticks: [`Says ${ans.toLowerCase()} right`, `Gives a reason, such as: ${reason.toLowerCase()}`]});
  }});

T({id: 'sh-4c', type: 4, needs: ['SH5', 'SH6', 'PA3'], areas: ['GS', 'GP'], skel: 'regular-polygon-tile-symmetry-and-perimeter', ctx: 'building', style: 'cam', cur: '', marks: 4, hub: 'core',
  desc: 'in parts: a tile shaped like a regular pentagon, hexagon or octagon: its lines of symmetry, its order of rotational symmetry, then the edging round several tiles',
  gen: () => {
    const [s, n] = pick([['regular pentagon', 5], ['regular hexagon', 6], ['regular octagon', 8]]), side = ri(3, 12), k = ri(2, 9), th = pick(['tile', 'coaster', 'badge', 'sticker', 'place mat']);
    const u = 'cm', P_ = n * side, all = k * P_;
    return P(`A ${th} is the shape of ${syA(s)}. Each side is ${side} ${u} long.`, [
      W(`How many lines of symmetry does the ${th} have?`, n, [`A regular shape with ${n} sides has ${n} lines of symmetry`], {marks: 1, wrongs: miss(n, n % 2 ? [] : [[String(n / 2), 'Count the lines through the middles of the sides as well as through the corners.']])}),
      W(`What is the order of rotational symmetry of the ${th}?`, n, [`It looks the same ${n} times in one full turn`], {marks: 1}),
      W(`Gold edging goes once round each of ${k} ${th}s. Work out the total length of edging.`, all, [`One ${th}: ${n} × ${side} = ${P_} ${u}`, `${k} × ${P_} = ${all} ${u}`], {suf: ' ' + u, marks: 2,
        wrongs: miss(all, [[String(P_), `That is one ${th}. There are ${k}.`], [String(k * side), `Each ${th} has ${n} sides.`]])})],
      {sol: syFig(s, `The ${th}`)});
  }});

/* ---- Level 5 ---- */
T({id: 'sh-5a', type: 5, needs: ['SH5', 'AN14'], areas: ['GS', 'GA'], skel: 'regular-polygons-meeting-at-a-point-gap-filler', ctx: 'building', style: 'cam', cur: '', marks: 6, hub: 'ext',
  desc: 'in parts: a floor pattern of regular pentagons, octagons or 12-sided shapes: lines of symmetry, the angle inside, then the regular shape that fills the gap where two meet',
  gen: () => {
    const [n, nm_] = pick([[5, 'pentagon'], [8, 'octagon'], [12, '12-sided shape']]), ext = 360 / n, I = 180 - ext, gap = 360 - 2 * I, gext = 180 - gap, m = 360 / gext;
    const plural = nm_ === '12-sided shape' ? '12-sided shapes' : nm_ + 's', where = pick(['floor', 'wall', 'patio', 'bathroom floor', 'kitchen wall', 'quilt', 'game board']);
    return P(pick([`A ${where} pattern uses tiles shaped like regular ${plural}.`, `${nm()} designs a ${where} pattern with tiles shaped like regular ${plural}.`, `A pattern for a ${where} is made from tiles shaped like regular ${plural}.`]), [
      W(`How many lines of symmetry does one tile have?`, n, [`A regular shape with ${n} sides has ${n} lines of symmetry`], {marks: 1}),
      W(`Work out the size of one angle inside a tile.`, I, [`Outside angle: 360 ÷ ${n} = ${ext}°`, `Inside angle: 180 − ${ext} = ${I}°`], {suf: '°', marks: 2,
        wrongs: miss(I, [[String(ext), 'That is the outside angle. The inside angle is 180° take away it.'], [String(360 - ext), 'Inside and outside angles add to 180°, not 360°.']])}),
      W(pick([`Two tiles meet at a point. A tile of another regular shape fills the gap exactly. How many sides does it have?`, `At one point, two of the tiles meet and leave a gap. A different regular shape fits the gap exactly. How many sides does it have?`]), m, [`The gap: 360 − ${I} − ${I} = ${gap}°`, `Its outside angle: 180 − ${gap} = ${gext}°`, gext > 100 ? `${gext} × ${m} = 360, so ${m} sides` : `360 ÷ ${gext} = ${m} sides`], {marks: 3,
        wrongs: miss(m, [[String(Math.round(360 / gap)), `${gap}° is the angle inside the new shape. Find its outside angle first: 180 − ${gap}.`]])})],
      {sol: {shape: {k: 'pm', words: 'One tile', it: [{t: 'poly', p: syReg(n)}], nonote: true}}});
  }});

T({id: 'sh-5b', type: 5, needs: ['SH10', 'SH3', 'CG1'], areas: ['GS'], skel: 'name-a-quadrilateral-from-points-on-a-grid-with-a-reason', ctx: 'school', style: 'cam', cur: '', marks: 2,
  desc: 'four points on a grid make a quadrilateral: name it, with a reason, self-marked',
  gen: () => {
    for (;;) {
      const k = pick(['square', 'rectangle', 'rhombus', 'kite', 'parallelogram', 'trapezium']), x0 = ri(-4, 0), y0 = ri(-4, 0); let P_;
      if (k === 'square') { const p = ri(1, 3), q = ri(1, 3); P_ = [[x0, y0], [x0 + p, y0 + q], [x0 + p - q, y0 + q + p], [x0 - q, y0 + p]]; }
      if (k === 'rectangle') { const p = ri(1, 2), q = ri(1, 2), r = 2; P_ = [[x0, y0], [x0 + p, y0 + q], [x0 + p - r * q, y0 + q + r * p], [x0 - r * q, y0 + r * p]]; }
      if (k === 'rhombus') { const a = ri(1, 3), b = ri(2, 4); if (a === b) continue; P_ = [[x0, y0 + b], [x0 + a, y0], [x0, y0 - b], [x0 - a, y0]]; }
      if (k === 'kite') { const a = ri(1, 3), t = ri(1, 2), d = ri(3, 5); P_ = [[x0, y0 + t], [x0 + a, y0], [x0, y0 - d], [x0 - a, y0]]; }
      if (k === 'parallelogram') { const p = ri(3, 5), s = ri(1, 2), h = ri(2, 4); P_ = [[x0, y0], [x0 + p, y0], [x0 + p + s, y0 + h], [x0 + s, y0 + h]]; }
      if (k === 'trapezium') { const a = ri(2, 3), c = ri(1, a - 1), h = ri(2, 4); P_ = [[x0 - a, y0], [x0 + a, y0], [x0 + c, y0 + h], [x0 - c, y0 + h]]; }
      if (!P_.every(([x, y]) => Math.abs(x) <= 5 && Math.abs(y) <= 5)) continue;
      const R = {square: 'all four sides are equal and every angle is 90°', rectangle: 'every angle is 90°, but the sides next to each other are not equal',
        rhombus: 'all four sides are equal, but the angles are not 90°', kite: 'it has two pairs of equal sides next to each other, and one line of symmetry',
        parallelogram: 'it has two pairs of parallel sides, but no right angles and no lines of symmetry', trapezium: 'it has exactly one pair of parallel sides'};
      const name = k === 'trapezium' ? 'an isosceles trapezium' : syA(k);
      return W(pick([`The points A, B, C and D are joined to make a quadrilateral. What special type of quadrilateral is ABCD? Give a reason for your answer.`, `${nm()} plots A, B, C and D and joins them in order. What special type of quadrilateral is ABCD? Give a reason for your answer.`,
        `The diagram shows quadrilateral ABCD on a grid. Write down its special name. Give a reason for your answer.`, `A garden plan shows a flower bed ABCD on a grid. What special type of quadrilateral is it? Give a reason for your answer.`, `Four posts, A, B, C and D, mark the corners of a pen. What special type of quadrilateral is ABCD? Give a reason for your answer.`]), `${name[0].toUpperCase() + name.slice(1)}, because ${R[k]}.`, [],
        {kind: 'self', marks: 2, ticks: [`Names it as ${name}${k === 'trapezium' ? ' (a trapezium is fine)' : ''}`, `Gives a reason, such as: ${R[k]}`],
          fig: {grid: {pts: P_.map((p, i) => ({p, lab: 'ABCD'[i]})), lines: [...P_.slice(1).map((b, i) => ({a: P_[i], b, seg: true})), {a: P_[3], b: P_[0], seg: true}]}}});
    }
  }});
