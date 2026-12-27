/* BATCH 32: Transformations (set 32, 27 Dec 2026). Thirteen questions; with one-gt-4a in batch 0 the area has 14.
   Several are answered by tapping on the grid (kind 'plot', new in this set).
   Guide: word-problems-fill-guide.md, "Geometry and statistics questions". No calculator. Helpers: var, prefix tx. */

var txM = v => String(v).replace('-', '−'), txP = p => `(${txM(p[0])}, ${txM(p[1])})`, txA = p => `(${p[0]},${p[1]})`, txV = (a, b) => `⟮${txM(a)}|${txM(b)}⟯`;
var txWords = (dx, dy) => [dx && `${Math.abs(dx)} ${dx > 0 ? 'right' : 'left'}`, dy && `${Math.abs(dy)} ${dy > 0 ? 'up' : 'down'}`].filter(Boolean).join(' and ');
var txMove = (a, b) => txWords(b[0] - a[0], b[1] - a[1]);
var txIn = S => S.every(p => Number.isInteger(p[0]) && Number.isInteger(p[1]) && Math.abs(p[0]) <= 5 && Math.abs(p[1]) <= 5);
var txSame = (S, T_) => S.every(p => T_.some(r => r[0] === p[0] && r[1] === p[1]));
var txGap = (p, r) => Math.max(Math.abs(p[0] - r[0]), Math.abs(p[1] - r[1]));
// two shapes drawn together stay clear of each other, and no two corners are close enough for their letters to meet
var txApart = (S, T_) => { const box = U => [0, 1].map(i => [Math.min(...U.map(t => t[i])), Math.max(...U.map(t => t[i]))]), [x1, y1] = box(S), [x2, y2] = box(T_);
  return (x1[1] < x2[0] || x2[1] < x1[0] || y1[1] < y2[0] || y2[1] < y1[0]) && S.every(p => T_.every(r => txGap(p, r) >= 2)); };
// a right-angled triangle with the square corner at A, AB across and AC up or down: never isosceles, so only one transformation fits
var txTri = (p, q_) => { if (!p) do { p = ri(1, 3); q_ = ri(1, 3); } while (p === q_); const A = [ri(-5, 5), ri(-5, 5)]; return [A, [A[0] + p * pick([1, -1]), A[1]], [A[0], A[1] + q_ * pick([1, -1])]]; };
var txShape = (S, lab) => ({p: S, lab: lab.split('')}), txImg = (S, lab) => ({p: S, lab: lab === "'" ? ['A′', 'B′', 'C′'] : lab.split(''), img: true});
var txT = (a, b) => ([x, y]) => [x + a, y + b];
var txRef = (v, m) => ([x, y]) => v ? [2 * m - x, y] : [x, 2 * m - y];                                          // v: the line x = m, or y = m
var txDiag = s => ([x, y]) => [s * y + 0, s * x + 0];                                                             // s: 1 is y = x, −1 is y = −x
var txRot = (c, t) => ([x, y]) => { const u = x - c[0], v = y - c[1]; return t === 1 ? [c[0] - v, c[1] + u] : t === 2 ? [c[0] - u, c[1] - v] : [c[0] + v, c[1] - u]; };      // 1 anticlockwise, 2 half turn, 3 clockwise
var txEnl = (c, k) => ([x, y]) => [c[0] + k * (x - c[0]) + 0, c[1] + k * (y - c[1]) + 0];
var txTurn = t => t === 2 ? '180°' : t === 1 ? '90° anticlockwise' : '90° clockwise';
var txNotes = (right, list) => Object.fromEntries(list.filter(([p]) => String(p) !== String(right)).reverse().map(([p, n]) => [String(p), n]));
var txAt = P => P.map(p => p.join()).join(';'), txABC = (P, l) => P.map((p, i) => `${l[i]} ${txP(p)}`).join(', ');
// an answer drawn on the grid: the image's three corners, joined as they are tapped; wrong = [[points, the mistake]]
var txDraw = (q_, I, lab, steps, fig, wrong, marks) => { const on = P => P.every(p => Number.isInteger(p[0]) && Number.isInteger(p[1]) && Math.abs(p[0]) <= 5 && Math.abs(p[1]) <= 5), same = P => P.every(p => I.some(r => String(r) === String(p)));
  const seen = new Set(), pnotes = wrong.filter(([P]) => on(P) && !same(P) && !seen.has(txAt(P)) && seen.add(txAt(P))).map(([P, n]) => [txAt(P), n]);
  const l = lab === "'" ? ['A′', 'B′', 'C′'] : lab.split('');
  return W(q_, txAt(I), steps, {kind: 'plot', poly: true, fig: {grid: {...fig, after: [{p: I, lab: l, img: true}]}}, pnotes, aTxt: txABC(I, l), ...(marks ? {marks} : {})}); };
var txK = k => k === .5 ? '{1/2}' : k === -.5 ? '−{1/2}' : txM(k);

// Level 1: draw a translation.
T({id: 'gt-1a', type: 1, needs: ['TF1'], areas: ['GT'], skel: 'draw-a-translation', ctx: 'school', style: 'cam', cur: '', marks: 2,
  desc: 'a triangle on a grid and a column vector: tap the corners of the image',
  gen: () => {
    for (;;) {
      const S = txTri(), dx = ri(-7, 7), dy = ri(-7, 7); if (!dx || !dy || Math.abs(dx) === Math.abs(dy)) continue;
      const I = S.map(txT(dx, dy)); if (!txIn(S) || !txIn(I) || !txApart(S, I)) continue;
      const v_ = txV(dx, dy), say = pick([`Triangle ABC is translated by the vector ${v_}. Draw the image: tap its three corners.`, `Translate triangle ABC by the vector ${v_}. Tap the corners of the image.`, `Draw the image of triangle ABC after a translation by ${v_}: tap the three corners.`, `The vector ${v_} translates triangle ABC. Tap the three corners of its image.`, `Move triangle ABC by the vector ${v_}. Tap where its corners go.`]);
      return txDraw(say, I, "'",
        [`${txV(dx, dy)} means ${txWords(dx, dy)}, for every corner`, `A ${txP(S[0])} goes to ${txP(I[0])}`], {shapes: [txShape(S, 'ABC')]},
        [[S.map(txT(dy, dx)), 'The top number is across. The bottom number is up or down.'], [S.map(txT(-dx, -dy)), 'That goes the wrong way. A positive top number is right, and a positive bottom number is up.'],
          [S.map(txT(dx, -dy)), 'Check up and down: a negative bottom number goes down.'], [S.map(txT(-dx, dy)), 'Check right and left: a negative top number goes left.']]);
    }
  }});

// Level 1: a turn about one of the triangle's own corners.
T({id: 'gt-1c', type: 1, needs: ['TF6'], areas: ['GT'], skel: 'turn-about-a-corner', ctx: 'school', style: 'edexcel', cur: '', marks: 2,
  desc: 'a quarter or half turn about one corner of the triangle: tap the corners of the image',
  gen: () => {
    const t = pick([1, 2, 3]);
    for (;;) {
      const S = txTri(), i = ri(0, 2), L = 'ABC'[i], c = S[i], I = S.map(txRot(c, t)); if (!txIn(S) || !txIn(I)) continue;
      const j = i === 0 ? 1 : 0, M = 'ABC'[j];
      return txDraw(`Triangle ABC is rotated ${txTurn(t)} about corner ${L}. Draw the image: tap its three corners.`, I, "'",
        [`${L} is the centre, so it stays at ${txP(c)}`, `From ${L} to ${M} is ${txMove(c, S[j])}`, `After the turn it is ${txMove(c, I[j])}: ${M}′ is ${txP(I[j])}`], {shapes: [txShape(S, 'ABC')]},
        [[S.map(txRot(c, t === 2 ? 1 : 4 - t)), t === 2 ? 'That is a turn of 90°. This one is 180°.' : 'That turns the other way. Clockwise is the way clock hands go.'],
          [S.map(txRot(S[j], t)), `That turns about corner ${M}. The centre is corner ${L}.`]]);
    }
  }});

// Level 1: write down the vector.
T({id: 'gt-1b', type: 1, needs: ['TF2'], areas: ['GT'], skel: 'write-the-vector-of-a-translation', ctx: 'school', style: 'edexcel', cur: '', marks: 2,
  desc: 'two triangles on a grid: the column vector that translates one onto the other',
  gen: () => {
    for (;;) {
      const S = txTri(), dx = ri(-7, 7), dy = ri(-7, 7); if (!dx || !dy || Math.abs(dx) === Math.abs(dy)) continue;
      const I = S.map(txT(dx, dy)); if (!txIn(S) || !txIn(I) || !txApart(S, I)) continue;
      const wide = i => Math.max(...S.map(p => p[i])) - Math.min(...S.map(p => p[i])), gap = (i, d) => Math.abs(d) > wide(i) ? d - Math.sign(d) * wide(i) : d;
      const g = 'That counts the gap between the triangles. Follow one corner: from A to D.';
      return W(pick(['Triangle ABC is translated onto triangle DEF. Write down the column vector of the translation.', 'A translation maps triangle ABC onto triangle DEF. Write down its column vector.', 'Triangle DEF is the image of triangle ABC after a translation. Write down the column vector.', 'Which column vector translates triangle ABC onto triangle DEF?', 'Triangle ABC slides onto triangle DEF. Write the translation as a column vector.']), `(${dx},${dy})`,
        [`A ${txP(S[0])} moves to D ${txP(I[0])}`, `That is ${txWords(dx, dy)}`, `The vector is ${txV(dx, dy)}`],
        {kind: 'pair', vec: true, xy: false, fig: {grid: {shapes: [txShape(S, 'ABC'), txImg(I, 'DEF')]}},
          notes: txNotes([dx, dy], [[[-dx, -dy], 'That goes from DEF back to ABC. Start on ABC.'], [[dy, dx], 'The top number is across. The bottom number is up or down.'], [[gap(0, dx), gap(1, dy)], g], [[gap(0, dx), dy], g], [[dx, gap(1, dy)], g]])});
    }
  }});

// Level 2: the equation of the mirror line.
T({id: 'gt-2a', type: 2, needs: ['TF5', 'TF9'], areas: ['GT'], skel: 'equation-of-the-mirror-line', ctx: 'school', style: 'aqa', cur: '', marks: 1,
  desc: 'a triangle and its reflection: choose the equation of the mirror line',
  gen: () => {
    for (;;) {
      const v = Math.random() < .5, m = ri(-2, 2), S = txTri(), c = v ? 0 : 1; if (!(S.every(p => p[c] < m) || S.every(p => p[c] > m))) continue;
      const I = S.map(txRef(v, m)); if (!txIn(S) || !txIn(I) || !txApart(S, I)) continue;
      const n = v ? 'x' : 'y', o = v ? 'y' : 'x', eq = (a, b) => `${a} = ${txM(b)}`, a = eq(n, m), halfway = 'The mirror line is halfway between A and D. Count the squares between them and halve.';
      return W(pick(['Triangle ABC is reflected onto triangle DEF. Which is the equation of the mirror line?', 'A reflection maps triangle ABC onto triangle DEF. What is the equation of the mirror line?', 'Triangle DEF is a reflection of triangle ABC. Which line is the mirror line?', 'In which line has triangle ABC been reflected to give triangle DEF?', 'Which mirror line takes triangle ABC onto triangle DEF?']), a,
        [`A is at ${txP(S[0])} and D is at ${txP(I[0])}`, `Halfway between ${n} = ${txM(S[0][c])} and ${n} = ${txM(I[0][c])} is ${a}`],
        {kind: 'choice', opts: shuf([a, eq(o, m), eq(n, m + 1), eq(n, m - 1)]), fig: {grid: {shapes: [txShape(S, 'ABC'), txImg(I, 'DEF')]}},
          sol: {grid: {shapes: [txShape(S, 'ABC'), txImg(I, 'DEF')], lines: [{[n]: m, dash: true}]}},
          notes: {[eq(o, m)]: 'x = a number goes up and down. y = a number goes across.', [eq(n, m + 1)]: halfway, [eq(n, m - 1)]: halfway}});
    }
  }});

// Level 2: draw a rotation about a marked point.
T({id: 'gt-2b', type: 2, needs: ['TF6'], areas: ['GT'], skel: 'draw-a-rotation-about-a-point', ctx: 'school', style: 'cam', cur: '', marks: 2,
  desc: 'a triangle, a centre and a turn: tap the corners of the image',
  gen: () => {
    const t = pick([1, 2, 3]);
    for (;;) {
      const S = txTri(), c = [ri(-2, 2), ri(-2, 2)], I = S.map(txRot(c, t));
      if (!txIn(S) || !txIn(I) || !txApart(S, I) || S.some(p => txGap(p, c) < 1)) continue;
      const n_ = txTurn(t), say = pick([`Triangle ABC is rotated ${n_} about the point P. Draw the image: tap its three corners.`, `Rotate triangle ABC ${n_} about the point P. Tap the corners of the image.`, `Draw the image of triangle ABC after a rotation of ${n_}, centre P: tap the three corners.`, `Triangle ABC turns ${n_} about P. Tap where its three corners end up.`, `Turn triangle ABC ${n_} about the point P. Tap the three corners of the new triangle.`]);
      return txDraw(say, I, "'",
        [`From P to A is ${txMove(c, S[0])}`, `After a turn of ${txTurn(t)}, from P it is ${txMove(c, I[0])}: A′ is ${txP(I[0])}`, 'Do the same for B and C'], {shapes: [txShape(S, 'ABC')], pts: [{p: c, cen: true, lab: 'P'}]},
        [[S.map(txRot(c, t === 2 ? 1 : 4 - t)), t === 2 ? 'That is a turn of 90°. This one is 180°.' : 'That turns the other way. Clockwise is the way clock hands go.'],
          [S.map(txRot([0, 0], t)), `That turns about (0, 0). The centre is P ${txP(c)}.`], [S.map(txRot(S[0], t)), 'That turns about corner A. The centre is P.']]);
    }
  }});

// Level 3: describe fully, chosen from four full descriptions.
var txSay = {tr: (a, b) => `Translation by the vector ${txV(a, b)}`, ref: (v, m) => `Reflection in the line ${v ? 'x' : 'y'} = ${txM(m)}`, rot: (c, t) => `Rotation of ${txTurn(t)} about ${txP(c)}`, enl: (c, k) => `Enlargement, scale factor ${txK(k)}, centre ${txP(c)}`};
T({id: 'gt-3a', type: 3, needs: ['TF10'], areas: ['GT'], skel: 'describe-fully-choose-one', ctx: 'school', style: 'aqa', cur: '', marks: 3,
  desc: 'two triangles on a grid: choose the full description of the single transformation',
  gen: () => {
    const kind = pick(['tr', 'ref', 'rot', 'enl']);
    for (;;) {
      const c = [ri(-3, 3), ri(-3, 3)];
      let S = txTri(), right, wrong, why;
      if (kind === 'tr') {
        const dx = ri(-6, 6), dy = ri(-6, 6); if (!dx || !dy || Math.abs(dx) === Math.abs(dy)) continue;
        right = [txSay.tr(dx, dy), txT(dx, dy)];
        wrong = [[txSay.tr(-dx, -dy), txT(-dx, -dy), 'That vector goes from DEF back to ABC.'], [txSay.tr(dy, dx), txT(dy, dx), 'The top number is across. The bottom number is up or down.'], [txSay.tr(dx, -dy), txT(dx, -dy), 'Check up and down: a positive bottom number goes up.'], [txSay.ref(true, c[0]), txRef(true, c[0]), 'A reflection flips the shape over. This one has only slid.']];
        why = ['The triangle is the same way up, so it has only slid: a translation', `A to D is ${txWords(dx, dy)}`];
      } else if (kind === 'ref') {
        const v = Math.random() < .5, m = ri(-2, 2);
        right = [txSay.ref(v, m), txRef(v, m)];
        const half = v ? [m, S[0][1]] : [S[0][0], m];
        wrong = [[txSay.ref(!v, m), txRef(!v, m), 'x = a number goes up and down. y = a number goes across.'], [txSay.ref(v, m + 1), txRef(v, m + 1), 'The mirror line is halfway between each corner and its image.'], [txSay.ref(v, m - 1), txRef(v, m - 1), 'The mirror line is halfway between each corner and its image.'], [txSay.rot(half, 2), txRot(half, 2), 'A half turn does not flip the shape over. This one has been flipped.']];
        why = ['The triangle has been flipped over: a reflection', 'The mirror line is halfway between each corner and its image'];
      } else if (kind === 'rot') {
        const t = pick([1, 2, 3]);
        right = [txSay.rot(c, t), txRot(c, t)];
        const o = t === 2 ? pick([1, 3]) : 4 - t, c2 = c[0] || c[1] ? [0, 0] : [c[0] + 1, c[1]];
        wrong = [[txSay.rot(c, o), txRot(c, o), t === 2 ? 'A turn of 90° would leave the triangle on its side.' : 'That turns the other way.'], [txSay.rot(c2, t), txRot(c2, t), 'That is the right turn about the wrong centre.'], [txSay.rot([c[0], c[1] + 1], t), txRot([c[0], c[1] + 1], t), 'That is the right turn about the wrong centre.'], [txSay.ref(true, c[0]), txRef(true, c[0]), 'A reflection flips the shape over. This one has been turned.']];
        why = ['The triangle has turned: a rotation', `From ${txP(c)} to A is ${txMove(c, S[0])}, and to D is ${txMove(c, txRot(c, t)(S[0]))}`];
      } else {
        const k = pick([2, 2, 3]); S = txTri(...pick([[1, 2], [2, 1]]));
        right = [txSay.enl(c, k), txEnl(c, k)];
        const k2 = k === 2 ? 3 : 2;
        wrong = [[txSay.enl(c, k === 2 ? .5 : 2), txEnl(c, k === 2 ? .5 : 2), k === 2 ? 'Scale factor {1/2} takes DEF back to ABC. This one makes the triangle bigger.' : 'Compare the lengths: AB to DE.'], [txSay.enl(c, k2), txEnl(c, k2), 'Divide a side of DEF by the matching side of ABC.'], [txSay.enl([c[0] + 1, c[1]], k), txEnl([c[0] + 1, c[1]], k), 'Draw lines from D through A and from E through B: they meet at the centre.'], [txSay.enl([c[0], c[1] + 1], k), txEnl([c[0], c[1] + 1], k), 'Draw lines from D through A and from E through B: they meet at the centre.']];
        why = ['The size has changed: an enlargement', `The sides of DEF are ${k} times as long as the sides of ABC`];
      }
      const I = S.map(right[1]); if (!txIn(S) || !txIn(I) || !txApart(S, I)) continue;
      const bad = shuf(wrong.filter(([, f]) => { const J = S.map(f); return !(J.every((p, j) => String(p) === String(I[j]))); })).filter(([s], i, a) => s !== right[0] && a.findIndex(x => x[0] === s) === i).slice(0, 3); if (bad.length < 3) continue;
      return W(pick(['Which of these describes fully the single transformation that maps triangle ABC onto triangle DEF?', 'Choose the full description of the single transformation from triangle ABC to triangle DEF.', 'Triangle ABC is mapped onto triangle DEF. Which description of the transformation is complete and correct?', 'Which single transformation takes triangle ABC to triangle DEF?', 'Triangle DEF is the image of triangle ABC. Which of these describes the transformation fully?']), right[0], [...why, right[0]],
        {kind: 'choice', opts: shuf([right[0], ...bad.map(b => b[0])]), notes: Object.fromEntries(bad.map(([s, , n]) => [s, n])), fig: {grid: {shapes: [txShape(S, 'ABC'), txImg(I, 'DEF')]}}});
    }
  }});

// Level 3, in parts, Core: enlarge from a centre, then the area.
T({id: 'gt-3b', type: 3, needs: ['TF8', 'PA8'], areas: ['GT'], skel: 'enlarge-then-compare-areas', ctx: 'measures', style: 'edexcel', cur: '', marks: 5,
  desc: 'enlarge a triangle from a centre: where a corner goes, the new area, and how many times bigger',
  gen: () => {
    const k = pick([2, 2, 3]);
    for (;;) {
      const p = ri(1, 4), q_ = ri(1, 4); if (p === q_ || p * k > 8 || q_ * k > 8 || (k === 3 && p * q_ > 4)) continue;
      const S = txTri(p, q_), c = [ri(-5, 5), ri(-5, 5)], I = S.map(txEnl(c, k)); if (!txIn(S) || !txIn(I) || S.some(t => txGap(t, c) < 1)) continue;
      const a0 = p * q_ / 2, a1 = a0 * k * k, at = [{p: c, cen: true, lab: 'P'}], drawn = {grid: {shapes: [txShape(S, 'ABC'), txImg(I, "'")], pts: at}};
      return P(pick([`Triangle ABC is drawn on a centimetre grid. It is enlarged by scale factor ${k}, centre P, to give triangle A′B′C′.`, `On this centimetre grid, triangle ABC is enlarged with scale factor ${k} and centre P. The image is A′B′C′.`, `An enlargement with centre P and scale factor ${k} maps triangle ABC onto A′B′C′ on a centimetre grid.`]), [
        txDraw('Draw triangle A′B′C′: tap its three corners.', I, "'", [`From P to A is ${txMove(c, S[0])}`, `${k} times as far: ${txMove(c, I[0])}, so A′ is ${txP(I[0])}`, 'Do the same for B and C'],
          {shapes: [txShape(S, 'ABC')], pts: at}, [[S.map(txEnl([0, 0], k)), `That enlarges from (0, 0). The centre is P ${txP(c)}.`], [S.map(txEnl(S[0], k)), 'That enlarges from corner A. The centre is P.']], 2),
        W('Work out the area of triangle A′B′C′.', a1, [`A′B′ = ${p} × ${k} = ${p * k} cm`, `A′C′ = ${q_} × ${k} = ${q_ * k} cm`, `${p * k} × ${q_ * k} = ${p * k * q_ * k}`, `${p * k * q_ * k} ÷ 2 = ${nstr(a1)} cm²`],
          {suf: ' cm²', marks: 2, fig: drawn, wrongs: miss(a1, [[a0 * k, `Both sides are ${k} times as long, so the area is not just ${k} times as big.`], [p * k * q_ * k, 'A triangle is half of the rectangle round it.'], [a0, 'That is the area of ABC. Enlarge the sides first.']])}),
        W('How many times the area of triangle ABC is the area of triangle A′B′C′?', k * k, [`Area of ABC: ${p} × ${q_} ÷ 2 = ${nstr(a0)} cm²`, `${nstr(a1)} ÷ ${nstr(a0)} = ${k * k}`],
          {marks: 1, fig: drawn, wrongs: miss(k * k, [[k, `${k} is how many times longer each side is. The area uses two sides.`]])})],
        {fig: {grid: {shapes: [txShape(S, 'ABC')], pts: at}}});
    }
  }});

// Level 3, in parts: find a rotation, the turn and then the centre.
T({id: 'gt-3d', type: 3, needs: ['TF6', 'TF7'], areas: ['GT'], skel: 'find-the-turn-then-the-centre', ctx: 'school', style: 'edexcel', cur: '', marks: 3,
  desc: 'a triangle and its rotation: choose the angle and direction, then tap the centre',
  gen: () => {
    const t = pick([1, 2, 3]);
    for (;;) {
      const S = txTri(), c = [ri(-3, 3), ri(-3, 3)], I = S.map(txRot(c, t));
      if (!txIn(S) || !txIn(I) || !txApart(S, I)) continue;
      const fig = {grid: {shapes: [txShape(S, 'ABC'), txImg(I, 'DEF')]}}, right = txTurn(t), opts = ['90° clockwise', '90° anticlockwise', '180°'];
      const note = o => t === 2 ? 'A turn of 90° would leave the triangle on its side.' : o === '180°' ? 'A half turn would leave the triangle upside down, not on its side.' : 'Follow side AB to side DE. Which way has it turned?';
      const seen = new Set([c.join()]), pnotes = [...S.map(p => [p, 'A corner is the centre only if it does not move.']), [[0, 0], 'The centre is not always (0, 0). Test it: A must turn onto D.'], [[(S[0][0] + I[0][0]) / 2, (S[0][1] + I[0][1]) / 2], 'Halfway from A to D is the centre only for a half turn.']]
        .filter(([p]) => Number.isInteger(p[0]) && Number.isInteger(p[1]) && !seen.has(p.join()) && seen.add(p.join())).map(([p, n]) => [p.join(), n]);
      return P(pick(['Triangle ABC is rotated to give triangle DEF.', 'A rotation maps triangle ABC onto triangle DEF.', 'Triangle DEF is the image of triangle ABC after a rotation.']), [
        W('What are the angle and direction of the rotation?', right, ['Compare side AB with side DE to see how far the triangle has turned', `It is ${right}`], {kind: 'choice', opts, notes: Object.fromEntries(opts.filter(o => o !== right).map(o => [o, note(o)])), marks: 1}),
        W('Tap the centre of the rotation.', c.join(), [`From ${txP(c)} to A is ${txMove(c, S[0])}`, `After a turn of ${right} that is ${txMove(c, I[0])}, which is D`, `The centre is ${txP(c)}`],
          {kind: 'plot', fig, pnotes, aTxt: `the centre ${txP(c)}`, marks: 2})],
        {fig});
    }
  }});

// Level 3: what stays where it is.
T({id: 'gt-3c', type: 3, needs: ['TF3', 'TF6', 'TF8', 'GR1'], areas: ['GT'], skel: 'which-leaves-corners-unmoved', ctx: 'school', style: 'aqa', cur: '', marks: 2,
  desc: 'which transformation leaves one corner, or two, exactly where it was',
  gen: () => {
    for (;;) {
      const S = txTri(); if (!txIn(S)) continue;
      const two = Math.random() < .5, keep = two ? pick([[0, 1], [0, 2]]) : [ri(0, 2)], N = i => 'ABC'[i];
      const fixed = f => [0, 1, 2].filter(i => String(f(S[i])) === String(S[i]));
      const ref = (v, m) => [txSay.ref(v, m), txRef(v, m)], rot = (c, t) => [txSay.rot(c, t), txRot(c, t)], enl = c => [txSay.enl(c, 2), txEnl(c, 2)];
      const d = [pick([-3, -2, 2, 3]), pick([-3, -2, 2, 3])];
      const pool = [ref(true, S[0][0]), ref(false, S[0][1]), ref(true, S[1][0]), ref(false, S[2][1]), rot(S[0], pick([1, 2, 3])), rot(S[1], pick([1, 3])), rot(S[2], pick([1, 3])), enl(S[0]), enl(S[1]), enl(S[2]), [txSay.tr(...d), txT(...d)]];
      const fits = pool.filter(([, f]) => String(fixed(f)) === String(keep)), not = shuf(pool.filter(([, f]) => String(fixed(f)) !== String(keep)));
      if (!fits.length) continue;
      const right = pick(fits), bad = [];
      for (const o of not) if (bad.length < 3 && !bad.some(b => b[0] === o[0]) && !bad.some(b => b[0].split(' ')[0] === o[0].split(' ')[0] && String(fixed(b[1])) === String(fixed(o[1])))) bad.push(o);
      if (bad.length < 3) continue;
      const list = a => a.map(N).join(' and '), moved = [0, 1, 2].filter(i => !keep.includes(i));
      const why = f => { const k = fixed(f); return !k.length ? 'That moves all three corners.' : `That leaves ${list(k)} where ${k.length > 1 ? 'they are' : 'it is'}.`; };
      return W(`Which of these transformations leaves ${two ? 'corners' : 'corner'} ${list(keep)} of triangle ABC where ${two ? 'they are' : 'it is'}, but moves ${two ? '' : 'both '}${list(moved)}?`, right[0],
        [two ? `Points on a mirror line stay where they are, so the line goes through ${list(keep)}` : `Only the centre stays still in a rotation or an enlargement, so the centre is ${list(keep)}`, `${list(keep)}: ${keep.map(i => txP(S[i])).join(' and ')}`, right[0]],
        {kind: 'choice', opts: shuf([right[0], ...bad.map(b => b[0])]), notes: Object.fromEntries(bad.map(([s, f]) => [s, why(f)])), fig: {grid: {shapes: [txShape(S, 'ABC')]}}});
    }
  }});

// Level 4, in parts, Extended: two in a row, then the one transformation that does both.
T({id: 'gt-4b', type: 4, needs: ['TF3', 'TF6', 'TF11'], areas: ['GT'], skel: 'two-in-a-row-then-one', ctx: 'school', style: 'cam', cur: '', marks: 7,
  desc: 'two transformations one after the other, then describe the single one that does both',
  gen: () => {
    const type = pick(['half', 'half', 'slide', 'turn', 'diag']);
    for (;;) {
      const S = txTri(), v = Math.random() < .5, n = a => a ? 'x' : 'y';
      const line = (a, m) => m ? `reflected in the line ${n(a)} = ${txM(m)}` : `reflected in the ${a ? 'y' : 'x'}-axis`;
      let f, g, one, two, full, ticks;
      if (type === 'half') {
        const a = ri(-2, 2), b = ri(-2, 2), c = v ? [a, b] : [b, a];
        f = txRef(v, a); g = txRef(!v, b); one = line(v, a); two = line(!v, b);
        full = `A rotation of 180° about ${txP(c)}.`; ticks = ['A rotation (or an enlargement), and nothing else is mentioned', 'The angle is 180° (or the scale factor is −1)', `The centre is ${txP(c)}`];
      } else if (type === 'slide') {
        const a = ri(-2, 2), b = ri(-2, 2); if (a === b) continue; const d = 2 * (b - a), u = v ? [d, 0] : [0, d];
        f = txRef(v, a); g = txRef(v, b); one = line(v, a); two = line(v, b);
        full = `A translation by the vector ${txV(...u)}.`; ticks = ['It is a translation, and no other transformation is mentioned', `The top number is ${txM(u[0])}`, `The bottom number is ${txM(u[1])}`];
      } else if (type === 'turn') {
        const c = [ri(-2, 2), ri(-2, 2)], d = [2 * ri(-2, 2), 2 * ri(-2, 2)]; if (!d[0] && !d[1]) continue; const m = [c[0] + d[0] / 2, c[1] + d[1] / 2];
        f = txRot(c, 2); g = txT(...d); one = `rotated 180° about ${txP(c)}`; two = `translated by the vector ${txV(...d)}`;
        full = `A rotation of 180° about ${txP(m)}.`; ticks = ['A rotation (or an enlargement), and nothing else is mentioned', 'The angle is 180° (or the scale factor is −1)', `The centre is ${txP(m)}`];
      } else {
        const t = pick([1, 3]);
        f = txRef(v, 0); g = txRot([0, 0], t); one = line(v, 0); two = `rotated ${txTurn(t)} about (0, 0)`;
        const d = String(g(f([1, 0]))) === '0,1' ? 'x' : '−x';
        full = `A reflection in the line y = ${d}.`; ticks = ['It is a reflection, and no other transformation is mentioned', 'The mirror line is a diagonal through (0, 0)', `The line is y = ${d}`];
      }
      const M = S.map(f), J = M.map(g); if (!txIn(S) || !txIn(M) || !txIn(J) || !txApart(S, M) || !txApart(M, J) || !txApart(S, J) || String(M[0]) === String(S[0]) || String(J[0]) === String(M[0])) continue;
      const ABC = txShape(S, 'ABC'), DEF = {p: M, lab: ['D', 'E', 'F']}, GHJ = txImg(J, 'GHJ'), both = {grid: {shapes: [ABC, DEF, GHJ]}};
      return P('Triangle ABC is drawn on the grid.', [
        txDraw(`Triangle ABC is ${one} to give triangle DEF. Draw triangle DEF.`, M, 'DEF', [`Move each corner: A ${txP(S[0])} goes to D ${txP(M[0])}`, txABC(M, ['D', 'E', 'F'])], {shapes: [ABC]}, [], 2),
        txDraw(`Triangle DEF is then ${two} to give triangle GHJ. Draw triangle GHJ.`, J, 'GHJ', [`Start from DEF: D ${txP(M[0])} goes to G ${txP(J[0])}`, txABC(J, ['G', 'H', 'J'])], {shapes: [ABC, DEF]},
          [[S.map(g), 'That starts from ABC. The second move starts from DEF.']], 2),
        W('Describe fully the single transformation that maps triangle ABC onto triangle GHJ.', full, [], {kind: 'self', marks: 3, ticks, fig: {grid: {shapes: [ABC, GHJ]}}, sol: both})],
        {fig: {grid: {shapes: [ABC]}}});
    }
  }});

// Level 4, in parts, Extended: describe a fractional or negative enlargement, with areas.
T({id: 'gt-4c', type: 4, needs: ['TF8', 'TF11', 'PA8'], areas: ['GT'], skel: 'describe-enlargement-and-its-area', ctx: 'school', style: 'cam', cur: '', marks: 6,
  desc: 'area of a triangle, describe the enlargement (fraction or negative scale factor), area of the image',
  gen: () => {
    for (;;) {
      const k = pick([-2, -.5, .5]), [p, q_] = pick(Math.abs(k) < 1 ? [[2, 4], [4, 2], [4, 6], [6, 4]] : [[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]);
      const S = txTri(p, q_), c = [ri(-4, 4), ri(-4, 4)], I = S.map(txEnl(c, k)); if (!txIn(S) || !txIn(I) || !txApart(S, I)) continue;
      const a0 = p * q_ / 2, a1 = a0 * k * k;
      return P(pick(['Triangle ABC and triangle DEF are drawn on a centimetre grid.', 'A single transformation maps triangle ABC onto triangle DEF on this centimetre grid.', 'The centimetre grid shows triangle ABC and its image, triangle DEF.']), [
        W('Work out the area of triangle ABC.', a0, [`AB = ${p} cm and AC = ${q_} cm`, `${p} × ${q_} ÷ 2 = ${nstr(a0)} cm²`], {suf: ' cm²', marks: 2, wrongs: miss(a0, [[p * q_, 'A triangle is half of the rectangle round it.']])}),
        W('Describe fully the single transformation that maps triangle ABC onto triangle DEF.', `An enlargement, scale factor ${txK(k)}, centre ${txP(c)}.`, [],
          {kind: 'self', marks: 3, ticks: ['It is an enlargement, and no other transformation is mentioned', `The scale factor is ${txK(k)}`, `The centre is ${txP(c)}`],
            sol: {grid: {shapes: [txShape(S, 'ABC'), txImg(I, 'DEF')], pts: [{p: c, cen: true}], lines: S.map((t, j) => ({a: k < 0 ? t : k < 1 ? t : I[j], b: k < 0 ? I[j] : c, seg: true, dash: true}))}}}),
        W('Work out the area of triangle DEF.', a1, [Math.abs(k) < 1 ? 'Each length is halved, so the area is divided by 4' : 'Each length is doubled, so the area is 4 times as big', Math.abs(k) < 1 ? `${nstr(a0)} ÷ 4 = ${nstr(a1)} cm²` : `${nstr(a0)} × ${k * k} = ${nstr(a1)} cm²`],
          {suf: ' cm²', marks: 1, wrongs: miss(a1, [[a0 * Math.abs(k), 'Both sides change, so the area changes by the scale factor twice.']])})],
        {fig: {grid: {shapes: [txShape(S, 'ABC'), txImg(I, 'DEF')]}}});
    }
  }});

// Level 5: work back to the starting point.
T({id: 'gt-5a', type: 5, needs: ['TF1', 'TF4', 'TF6'], areas: ['GT'], skel: 'undo-two-transformations', ctx: 'school', style: 'aqa', cur: '', marks: 4, tw: ['back'],
  desc: 'a point is turned or reflected, then translated: given where it ends, find where it started',
  gen: () => {
    for (;;) {
      const type = pick(['cw', 'acw', 'yx', 'ymx', 'xk']), A = [ri(-5, 5), ri(-5, 5)], d = [ri(-4, 4), ri(-4, 4)], k = pick([-2, -1, 1, 2]);
      if (!d[0] || !d[1] || !A[0] || !A[1] || Math.abs(A[0]) === Math.abs(A[1])) continue;
      const [said, f, back, undo] = {cw: ['rotated 90° clockwise about (0, 0)', txRot([0, 0], 3), txRot([0, 0], 1), 'Undo the turn: rotate 90° anticlockwise about (0, 0)'], acw: ['rotated 90° anticlockwise about (0, 0)', txRot([0, 0], 1), txRot([0, 0], 3), 'Undo the turn: rotate 90° clockwise about (0, 0)'],
        yx: ['reflected in the line y = x', txDiag(1), txDiag(1), 'Undo the reflection: reflect in y = x again'], ymx: ['reflected in the line y = −x', txDiag(-1), txDiag(-1), 'Undo the reflection: reflect in y = −x again'], xk: [`reflected in the line x = ${txM(k)}`, txRef(true, k), txRef(true, k), `Undo the reflection: reflect in x = ${txM(k)} again`]}[type];
      const M = f(A), E = txT(...d)(M); if (!txIn([A, M, E]) || String(E) === String(A) || String(M) === String(A)) continue;
      const nd = [0 - d[0], 0 - d[1]];
      return W(`Point P is ${said}. Its image is then translated by the vector ${txV(...d)}. The final position is ${txP(E)}. Work out the coordinates of P.`, txA(A),
        [`Undo the translation: ${txP(E)} moves ${txWords(...nd)} to ${txP(M)}`, undo, `P is ${txP(A)}`],
        {kind: 'pair', xy: false, sol: {grid: {pts: [{p: A, lab: 'P'}, {p: M}, {p: E}], lines: [{a: M, b: E, seg: true, dash: true}]}},
          notes: txNotes(A, [[M, 'That only undoes the translation. Now undo the first move.'], [txT(...d)(f(E)), 'That does the moves again from the end. Work backwards: undo them.'], [txT(...nd)(back(E)), 'Undo the last move first: the translation.'], [f(M), 'To undo a turn, turn the other way.']])});
    }
  }});

// Level 5, in parts, Extended: the scale factor and centre from two points and their images.
T({id: 'gt-5b', type: 5, needs: ['TF8', 'TF11', 'GR1'], areas: ['GT'], skel: 'centre-and-factor-from-two-points', ctx: 'school', style: 'ocr', cur: '', marks: 4, tw: ['back'], neg: true,
  desc: 'two points and their images: the scale factor, then the centre of the enlargement',
  gen: () => {
    const k = pick([2, 3, -2, -2]);
    for (;;) {
      const c = [ri(-3, 3), ri(-3, 3)], v = Math.random() < .5, len = ri(1, 3), A = [ri(-5, 5), ri(-5, 5)], B = v ? [A[0], A[1] + len] : [A[0] + len, A[1]];
      const D = txEnl(c, k)(A), E = txEnl(c, k)(B), all = [A, B, D, E, c];
      if (!txIn(all) || all.some((p, i) => all.some((r, j) => j > i && txGap(p, r) < 1)) || (v ? A[0] === c[0] : A[1] === c[1])) continue;
      const way = v ? 'up' : 'right', de = k * len, back = k < 0 ? (v ? 'down' : 'left') : way;
      return P(`An enlargement maps point A ${txP(A)} onto D ${txP(D)}, and point B ${txP(B)} onto E ${txP(E)}.`, [
        W('Work out the scale factor of the enlargement.', k, [`From A to B is ${len} ${way}`, `From D to E is ${Math.abs(de)} ${back}`, k < 0 ? `It points the opposite way, so the scale factor is ${txM(k)}` : `${de} ÷ ${len} = ${k}`],
          {marks: 1, ...(k < 0 ? {wrongs: {[-k]: 'DE points the opposite way to AB, so the scale factor is negative.'}} : {wrongs: {[nstr(1 / k)]: 'That takes D and E back to A and B.'}})}),
        W('Work out the coordinates of the centre of the enlargement.', txA(c),
          [`From A to D is ${txMove(A, D)}`, k > 0 ? `From the centre, D is ${k} times as far as A, so A to D is ${k - 1} times the step from the centre to A` : `The centre is between A and D, so A to D is split in the ratio 1 : ${-k}`, `From the centre to A is ${txMove(c, A)}`, `The centre is ${txP(c)}`],
          {kind: 'pair', xy: false, marks: 3, sol: {grid: {pts: [{p: A, lab: 'A'}, {p: B, lab: 'B'}, {p: D, lab: 'D'}, {p: E, lab: 'E'}, {p: c, cen: true}], lines: [{a: k < 0 ? A : c, b: D, seg: true, dash: true}, {a: k < 0 ? B : c, b: E, seg: true, dash: true}]}},
            notes: txNotes(c, [[[(A[0] + D[0]) / 2, (A[1] + D[1]) / 2], 'The centre is not halfway from A to D. Use the scale factor.'], [[0, 0], 'The centre is not always (0, 0). Find where the lines through A and D, and B and E, meet.']])})]);
    }
  }});
