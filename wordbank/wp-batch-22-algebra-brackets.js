/* BATCH 22: Algebra basics (6) and Brackets (7) (set 22, question-sets.md). Thirteen questions, no calculator. Written by Claude Duet, 30 Dec 2026, on Matt's ask.
   Levels of problem 2/2/4/3/2. br-4b (factorising in pairs) added on Matt's ask, 30 Dec. Five join another area (perimeter and area 4, angles 1). Two are in parts: br-4a (Core) and br-5a (Extended), plus al-5a (Extended).
   Types from the 0607 catalogue (Papers 2 and 4, skills "expand", "indices", "algfrac", "subject"), commonest first, kept to what the
   Algebra basics and Brackets levels teach: powers of terms (multiplying and dividing), algebraic fractions as one fraction, expanding two brackets,
   taking out a common factor, factorising a quadratic, a shape's area or border in algebra, collecting like terms, substituting, expanding one bracket.
   Changing the subject is set 23 (Formulae). Difference of two squares and factorising in pairs are left for set 23's six Brackets questions.
   Algebra answers use ex: true (checkEx in word-problems-check.js). Guide: word-problems-fill-guide.md. Helpers: var, prefix ab. */
var abV = v => `_${v}_`;                                                        // a letter in italics
var abT = (c, v) => c === 1 ? v : `${c}${v}`;                                   // 3x, x
var abTi = (c, v) => c === 1 ? abV(v) : `${c}${abV(v)}`;                       // 3_x_, _x_
var abK = k => k < 0 ? `-${-k}` : `+${k}`;                                       // typed answer: +5, -5
var abKi = k => k < 0 ? ` − ${-k}` : ` + ${k}`;                                 // shown: + 5, − 5
var abSq = '²';

/* ---- Level 1 ---- */
T({id: 'al-1a', type: 1, needs: ['AL2'], areas: ['LN'], skel: 'substitute-into-a-rule-in-words', ctx: 'leisure', style: 'plain', cur: '', marks: 1,
  desc: 'a rule written with a letter (a plant growing, a chicken cooking, a stack of cups, tables in a row): work out its value for a whole number',
  gen: () => {
    const S = pick([
      () => { const a = ri(2, 5), b = ri(10, 30), n = ri(3, 9); return [a, b, n, `A plant is ${abTi(a, 'w')} + ${b} cm tall after ${abV('w')} weeks. Work out its height after ${n} weeks.`, ' cm']; },
      () => { const a = pick([30, 35, 40, 45]), b = pick([15, 20, 25]), n = ri(2, 5); return [a, b, n, `A chicken needs ${a} minutes in the oven for each kilogram, plus ${b} minutes. So a chicken of ${abV('k')} kg needs ${abTi(a, 'k')} + ${b} minutes. Work out the time for a ${n} kg chicken.`, ' minutes']; },
      () => { const a = ri(2, 4), b = ri(6, 12), n = ri(5, 12); return [a, b, n, `A stack of ${abV('n')} cups is ${abTi(a, 'n')} + ${b} cm tall. Work out the height of a stack of ${n} cups.`, ' cm']; },
      () => { const a = ri(2, 4), b = 2, n = ri(5, 12); return [a, b, n, `${abV('t')} tables in a row seat ${abTi(a, 't')} + ${b} people. Work out how many people ${n} tables in a row seat.`, '']; },
      () => { const a = ri(20, 25), b = ri(10, 20), n = ri(3, 9); return [a, b, n, `A train with ${abV('c')} carriages is ${abTi(a, 'c')} + ${b} m long. Work out the length, in m, of a train with ${n} carriages.`, ' m']; }]);
    const [a, b, n, q, suf] = S(), ans = a * n + b;
    return W(q, ans, [`${a} × ${n} = ${a * n}`, `${a * n} + ${b} = ${ans}`], {suf,
      wrongs: miss(ans, [[String(+`${a}${n}` + b), `You wrote ${a} and ${n} side by side. ${a} next to a letter means ${a} ×.`], [String((a + b) * n), `You added first. Multiply first, then add ${b}.`], [String(a * n), `You forgot to add the ${b}.`]])});
  }});

T({id: 'br-1a', type: 1, needs: ['BR1'], areas: ['LB'], skel: 'expand-one-bracket-for-equal-groups', ctx: 'school', style: 'plain', cur: '', marks: 1,
  desc: 'equal boxes, bags or rows that each hold x + k things: an expression without brackets for several of them',
  gen: () => {
    const k = ri(2, 9), m = ri(2, 9), v = pick(['x', 'n', 'p']), V = abV(v);
    const q = pick([`A box holds ${V} + ${k} pens. Write an expression for the number of pens in ${m} boxes. Do not use brackets.`,
      `A bag holds ${V} + ${k} sweets. Write an expression for the number of sweets in ${m} bags. Do not use brackets.`,
      `Each row in a hall has ${V} + ${k} chairs. Write an expression for the number of chairs in ${m} rows. Do not use brackets.`,
      `A packet has ${V} + ${k} stickers. Write an expression for the number of stickers in ${m} packets. Do not use brackets.`]);
    return W(q, `${m}${v}+${m * k}`, [`${m} lots of ${V} + ${k} is ${m}(${V} + ${k})`, `= ${m}${V} + ${m * k}`], {ex: true, need: 'expand', alts: [`${m * k}+${m}${v}`]});
  }});

/* ---- Level 2 ---- */
T({id: 'al-2a', type: 2, needs: ['AL1', 'AL4'], areas: ['LN'], skel: 'two-shoppers-two-items-collect-like-terms', ctx: 'shopping', style: 'cam', cur: '', marks: 2,
  desc: 'two people buy different amounts of two things priced with letters: the total as an expression, like terms collected',
  gen: () => {
    const [A, B, place, a, b] = pick([['tea', 'cake', 'a café', 't', 'c'], ['pen', 'ruler', 'a shop', 'p', 'r'], ['apple', 'banana', 'a market', 'a', 'b'], ['bread roll', 'drink', 'a canteen', 'r', 'd'], ['notebook', 'glue stick', 'a school shop', 'n', 'g']]);
    const [p1, p2] = two(), m1 = ri(1, 5), n1 = ri(1, 5), m2 = ri(1, 5), n2 = ri(1, 5), M = m1 + m2, N = n1 + n2;
    const say = (m, X) => `${m} ${X}${m === 1 ? '' : 's'}`, tx = (m, n) => `${abTi(m, a)} + ${abTi(n, b)}`;
    return W(`At ${place}, ${/^[aeiou]/.test(A) ? 'an' : 'a'} ${A} costs ${abV(a)} cents and a ${B} costs ${abV(b)} cents. ${p1} buys ${say(m1, A)} and ${say(n1, B)}. ${p2} buys ${say(m2, A)} and ${say(n2, B)}. Write an expression for the total cost, in cents. Simplify your answer.`,
      `${abT(M, a)}+${abT(N, b)}`, [`${p1}: ${tx(m1, n1)}`, `${p2}: ${tx(m2, n2)}`, `Total: ${tx(M, N)}`], {ex: true, need: 'collect', alts: [`${abT(N, b)}+${abT(M, a)}`]});
  }});

T({id: 'br-2a', type: 2, needs: ['BR4'], areas: ['LB'], skel: 'length-from-area-by-taking-out-a-factor', ctx: 'building', style: 'cam', cur: '', marks: 2,
  desc: 'a rectangle whose area is an expression and whose width is a number (or a number and x): an expression for its length',
  gen: () => {
    for (;;) {
      const lettered = Math.random() < .4, h = lettered ? ri(2, 5) : ri(2, 9), a = ri(1, 5), b = ri(1, 9), what = pick(['A rectangular sticker', 'A rectangular photo', 'A rectangular label', 'A rectangular ticket', 'A rectangular tile']);
      if (gcd(a, b) !== 1 || (lettered && a === 1 && b === 1)) continue;
      if (!lettered) return W(`${what} has an area of ${abTi(h * a, 'x')} + ${h * b} cm². Its width is ${h} cm. Write an expression for its length.`, `${abT(a, 'x')}+${b}`,
        [`Area = width × length`, `${abTi(h * a, 'x')} + ${h * b} = ${h}(${abTi(a, 'x')} + ${b})`, `Length = ${abTi(a, 'x')} + ${b}`], {ex: true, need: 'collect'});
      return W(`${what} has an area of ${h * a}${abV('x')}² + ${abTi(h * b, 'x')} cm². Its width is ${abTi(h, 'x')} cm. Write an expression for its length.`, `${abT(a, 'x')}+${b}`,
        [`Area = width × length`, `${h * a}${abV('x')}² + ${abTi(h * b, 'x')} = ${abTi(h, 'x')}(${abTi(a, 'x')} + ${b})`, `Length = ${abTi(a, 'x')} + ${b}`], {ex: true, need: 'collect'});
    }
  }});

/* ---- Level 3 ---- */
T({id: 'al-3a', type: 3, needs: ['AL3'], areas: ['LN'], skel: 'substitute-negatives-decimals-two-letters', ctx: 'science', style: 'edexcel', cur: '', marks: 2, neg: true,
  desc: 'a rule with two letters: the temperature up a mountain (a negative answer), a car slowing down (a negative number in), or a perimeter with decimals',
  gen: () => {
    const k = ri(0, 4), h_ = abV('h'), a_ = abV('a'), t_ = abV('t'), u_ = abV('u'), l_ = abV('l'), w_ = abV('w');
    if (k === 0) {
      const t0 = ri(8, 20), c = pick([6, 7]), h = ri(3, 5), ans = t0 - c * h;
      return W(`The temperature, in °C, at a height of ${h_} km up a mountain is ${t0} − ${c}${h_}. Work out the temperature at a height of ${h} km.`, ans,
        [`${c} × ${h} = ${c * h}`, `${t0} − ${c * h} = ${ans}`], {suf: '°C',
        wrongs: miss(ans, [[String((t0 - c) * h), `Multiply ${c} by ${h} first, then take it away from ${t0}.`], [String(t0 + c * h), `It gets colder going up: take ${c * h} away from ${t0}.`]])});
    }
    if (k === 3) {
      const t = ri(5, 8), r = pick([4, 5, 6]), t0 = ri(15, 20), ans = t0 - r * t;
      if (ans >= 0) return W(`A freezer is switched on. Its temperature, in °C, after ${t_} hours is ${t0} − ${r}${t_}. Work out its temperature after ${t + 2} hours.`, t0 - r * (t + 2), [`${r} × ${t + 2} = ${r * (t + 2)}`, `${t0} − ${r * (t + 2)} = ${t0 - r * (t + 2)}`], {suf: '°C'});
      return W(`A freezer is switched on. Its temperature, in °C, after ${t_} hours is ${t0} − ${r}${t_}. Work out its temperature after ${t} hours.`, ans, [`${r} × ${t} = ${r * t}`, `${t0} − ${r * t} = ${ans}`], {suf: '°C',
        wrongs: miss(ans, [[String(r * t - t0), `Start at ${t0} and take ${r * t} away: ${t0} − ${r * t}.`]])});
    }
    if (k === 4) {
      const c = ri(2, 8), w = ri(c + 1, 12), ans = 3 * c - 2 * w, c_ = abV('c'), w2 = abV('w'), who = nm();
      return W(`In a quiz, a team's score is 3${c_} − 2${w2}. ${c_} is the number of right answers and ${w2} is the number of wrong answers. ${who}'s team has ${c} right and ${w} wrong. Work out their score.`, ans,
        [`3 × ${c} = ${3 * c}`, `2 × ${w} = ${2 * w}`, `${3 * c} − ${2 * w} = ${ans}`], {});
    }
    if (k === 1) {
      const a = ri(2, 4), t = ri(2, 6), u = ri(Math.max(15, a * t + 2), 30), ans = u - a * t;
      return W(`A car is slowing down. Its speed, in metres per second, is ${u_} + ${abV('at')}. Work out its speed when ${u_} = ${u}, ${a_} = −${a} and ${t_} = ${t}.`, ans,
        [`${abV('at')} = −${a} × ${t} = −${a * t}`, `${u} + (−${a * t}) = ${ans}`], {
        wrongs: miss(ans, [[String(u + a * t), `${a_} is −${a}, so ${abV('at')} is −${a * t}: the speed goes down.`], [String((u - a) * t), `Multiply ${a_} by ${t_} first, then add ${u_}.`]])});
    }
    for (;;) {
      const L = ri(21, 69), Wd = ri(11, 49);
      if (L % 10 === 0 || Wd % 10 === 0 || L === Wd) continue;
      const l = L / 10, w = Wd / 10, P_ = (2 * L + 2 * Wd) / 10;
      return W(`The perimeter of a rectangle is 2${l_} + 2${w_}. Work out the perimeter when ${l_} = ${nstr(l)} cm and ${w_} = ${nstr(w)} cm.`, P_,
        [`2 × ${nstr(l)} = ${nstr(2 * L / 10)}`, `2 × ${nstr(w)} = ${nstr(2 * Wd / 10)}`, `${nstr(2 * L / 10)} + ${nstr(2 * Wd / 10)} = ${nstr(P_)} cm`], {suf: ' cm',
        wrongs: miss(P_, [[nstr((L + Wd) / 10), `That is one length and one width. 2${l_} + 2${w_} uses each twice.`]])});
    }
  }});

T({id: 'al-3b', type: 3, needs: ['AL5', 'PA5'], areas: ['LN', 'GP'], skel: 'area-of-a-rectangle-from-terms', ctx: 'building', style: 'ocr', cur: '', marks: 2,
  desc: 'a rectangle or square whose sides are terms like 3x, 2y or 4x²: an expression for its area',
  gen: () => {
    const what = pick(['A rectangular photo', 'A rectangular card', 'A rectangular table top', 'A rectangular poster', 'A rectangular sticker']), k = ri(0, 2);
    if (k === 0) {
      const a = ri(2, 9), b = ri(2, 9);
      return W(`${what} is ${abTi(a, 'x')} cm long and ${abTi(b, 'y')} cm wide. Write an expression for its area, in cm².`, `${a * b}xy`,
        [`Area = length × width`, `${abTi(a, 'x')} × ${abTi(b, 'y')} = ${a} × ${b} × ${abV('x')} × ${abV('y')}`, `= ${a * b}${abV('xy')}`], {ex: true, need: 'power'});
    }
    if (k === 1) {
      const a = ri(2, 6), b = ri(2, 6);
      return W(`${what} is ${a}${abV('x')}² cm long and ${abTi(b, 'x')} cm wide. Write an expression for its area, in cm².`, `${a * b}x^3`,
        [`Area = length × width`, `${a}${abV('x')}² × ${abTi(b, 'x')} = ${a} × ${b} × ${abV('x')}² × ${abV('x')}`, `= ${a * b}${abV('x')}³`], {ex: true, need: 'power'});
    }
    const a = ri(2, 9), sq = pick(['A square tile', 'A square window', 'A square photo', 'A square chess board']);
    return W(`${sq} has sides ${abTi(a, 'x')} cm long. Write an expression for its area, in cm².`, `${a * a}x^2`,
      [`Area = side × side`, `${abTi(a, 'x')} × ${abTi(a, 'x')} = ${a} × ${a} × ${abV('x')} × ${abV('x')}`, `= ${a * a}${abV('x')}²`], {ex: true, need: 'power'});
  }});

T({id: 'br-3a', type: 3, needs: ['BR2', 'PA7'], areas: ['LB', 'GP'], skel: 'two-rectangles-total-area-expand-and-simplify', ctx: 'building', style: 'aqa', cur: '', marks: 3,
  desc: 'two rectangles with sides m by (x + p) and n by (x − q): the total area, expanded and simplified',
  gen: () => {
    for (;;) {
      const m = ri(2, 6), n = ri(2, 6), p = ri(1, 9), q = ri(1, 9), K = m * p - n * q;
      if (m === n || K === 0) continue;
      const [two_, u] = pick([['Two lawns', 'm'], ['Two flower beds', 'm'], ['Two rugs', 'm'], ['Two posters', 'cm'], ['Two pieces of card', 'cm']]);
      const x = abV('x');
      return W(`${two_} are rectangles. One is ${m} ${u} by (${x} + ${p}) ${u}. The other is ${n} ${u} by (${x} − ${q}) ${u}. Write an expression for their total area, in ${u}². Give your answer in its simplest form.`,
        `${m + n}x${abK(K)}`, [`${m}(${x} + ${p}) + ${n}(${x} − ${q})`, `= ${m}${x} + ${m * p} + ${n}${x} − ${n * q}`, `= ${m + n}${x}${abKi(K)}`], {ex: true, need: 'expand'});
    }
  }});

T({id: 'br-3b', type: 3, needs: ['BR8'], areas: ['LB'], skel: 'area-of-a-rectangle-two-brackets', ctx: 'building', style: 'ocr', cur: '', marks: 2,
  desc: 'a rectangle (x + a) by (x + b) or (x − b), or a square (x + a): its area without brackets',
  gen: () => {
    for (;;) {
      const k = ri(0, 2), a = ri(1, 9), b = ri(1, 9), x = abV('x');
      const what = pick(['A rectangular photo', 'A rectangular mirror', 'A rectangular rug', 'A rectangular notice board', 'A rectangular placemat']);
      if (k === 0) {
        if (a === b) continue;
        return W(`${what} is (${x} + ${a}) cm long and (${x} + ${b}) cm wide. Write an expression for its area. Do not use brackets.`, `x^2+${a + b}x+${a * b}`,
          [`(${x} + ${a})(${x} + ${b}) = ${x}² + ${abTi(b, 'x')} + ${abTi(a, 'x')} + ${a * b}`, `= ${x}² + ${a + b}${x} + ${a * b}`], {ex: true, need: 'expand'});
      }
      if (k === 1) {
        if (a <= b) continue;
        return W(`${what} is (${x} + ${a}) cm long and (${x} − ${b}) cm wide. Write an expression for its area. Do not use brackets.`, `x^2+${abT(a - b, 'x')}-${a * b}`,
          [`(${x} + ${a})(${x} − ${b}) = ${x}² − ${abTi(b, 'x')} + ${abTi(a, 'x')} − ${a * b}`, `= ${x}² + ${abTi(a - b, 'x')} − ${a * b}`], {ex: true, need: 'expand'});
      }
      const sq = pick(['A square photo', 'A square mirror', 'A square rug', 'A square table cloth']);
      return W(`${sq} has sides (${x} + ${a}) cm long. Write an expression for its area. Do not use brackets.`, `x^2+${2 * a}x+${a * a}`,
        [`(${x} + ${a})(${x} + ${a}) = ${x}² + ${abTi(a, 'x')} + ${abTi(a, 'x')} + ${a * a}`, `= ${x}² + ${2 * a}${x} + ${a * a}`], {ex: true, need: 'expand'});
    }
  }});

/* ---- Level 4 ---- */
T({id: 'al-4a', type: 4, needs: ['AL4', 'AN7', 'EQ2'], areas: ['LN', 'GA'], skel: 'triangle-angles-as-expressions-largest-angle', ctx: 'building', style: 'cam', cur: '', marks: 3,
  desc: 'the three angles of a triangle written with x: collect them, solve, then give the largest (or smallest) angle',
  gen: () => {
    for (;;) {
      const x = ri(10, 40), a = ri(2, 4), c = ri(1, 3), b = pick([5, 10, 15, 20, 25, 30]), S = 1 + a + c, d = S * x + b - 180;
      if (d <= 0 || d > 60 || d % 5) continue;
      const A2 = a * x + b, A3 = c * x - d, angs = [x, A2, A3];
      if (A3 <= 0 || new Set(angs).size < 3) continue;
      const big = Math.random() < .7, ans = big ? Math.max(...angs) : Math.min(...angs), X = abV('x'), e3 = c === 1 ? `(${X} − ${d})°` : `(${c}${X} − ${d})°`;
      const label = v => v === x ? `${X}` : v === A2 ? `${a}${X} + ${b}` : `${abTi(c, 'x')} − ${d}`;
      const K = b - d;
      const stem = pick([`The angles of a triangle are ${X}°, (${a}${X} + ${b})° and ${e3}.`, `A triangle has angles of ${X}°, (${a}${X} + ${b})° and ${e3}.`, `In triangle ABC, angle A is ${X}°, angle B is (${a}${X} + ${b})° and angle C is ${e3}.`]);
      return W(`${stem} Work out the size of the ${big ? 'largest' : 'smallest'} angle.`, ans,
        [`${X} + ${a}${X} + ${b} + ${abTi(c, 'x')} − ${d} = 180`, K === 0 ? `${S}${X} = 180` : `${S}${X}${abKi(K)} = 180, so ${S}${X} = ${180 - K}`, `${X} = ${x}`,
          `${big ? 'Largest' : 'Smallest'}: ${label(ans)} = ${ans}°`], {suf: '°',
        wrongs: miss(ans, [...(ans !== x ? [[String(x), `That is ${X}. Put it into each angle to find the ${big ? 'largest' : 'smallest'}.`]] : []), [String(big ? Math.min(...angs) : Math.max(...angs)), `That is the ${big ? 'smallest' : 'largest'} angle.`]])});
    }
  }});

T({id: 'br-4a', type: 4, needs: ['BR2', 'AL2', 'PA5'], areas: ['LB', 'GP'], skel: 'path-round-a-square-pond-area-in-algebra', ctx: 'building', style: 'cam', cur: '', marks: 5, hub: 'core',
  desc: 'in parts: a square pond (or photo, or lawn) with a path (or frame, or border) of the same width all round: the outer side, the area of the path as four strips without brackets (one bracket each, so Core), then its area for one size',
  gen: () => {
    const [inner, outer, u] = pick([['pond', 'path', 'm'], ['lawn', 'path', 'm'], ['photo', 'frame', 'cm'], ['painting', 'frame', 'cm'], ['patio', 'border', 'm'], ['picture', 'card mount', 'cm'], ['sandpit', 'path', 'm']]), w = ri(1, 3), n = ri(3, 12), x = abV('x');
    const A = 4 * w, B = 4 * w * w, val = A * n + B, outerArea = (n + 2 * w) * (n + 2 * w);
    return P(`A square ${inner} has sides ${x} ${u} long. A ${outer === 'border' && inner === 'patio' ? 'gravel border' : outer} ${w} ${u} wide goes all the way round it.`, [
      W(`Write an expression for the length of one side of the ${inner} and ${outer} together.`, `x+${2 * w}`, [`${w} ${u} on each side: ${x} + ${w} + ${w} = ${x} + ${2 * w}`], {ex: true, marks: 1}),
      W(`Write an expression for the area of the ${outer}. Do not use brackets.`, `${A}x+${B}`,
        [w === 1 ? `Top and bottom strips: 2(${x} + 2) = 2${x} + 4` : `Top and bottom strips: 2 × ${w}(${x} + ${2 * w}) = ${2 * w}${x} + ${4 * w * w}`, w === 1 ? `Two side strips: ${x} + ${x} = 2${x}` : `Two side strips: 2 × ${w}${x} = ${2 * w}${x}`, `${2 * w}${x} + ${4 * w * w} + ${2 * w}${x} = ${A}${x} + ${B}`], {ex: true, need: 'expand', marks: 3}),
      W(`Work out the area of the ${outer} when ${x} = ${n}.`, val, [`${A} × ${n} + ${B} = ${A * n} + ${B} = ${val} ${u}²`], {suf: ` ${u}²`, marks: 1,
        wrongs: miss(val, [[String(outerArea), `That is the ${inner} and the ${outer} together. Take away the ${inner}.`], [String(n * n), `That is the ${inner} only.`]])})]);
  }});

T({id: 'br-4b', type: 4, needs: ['BR15', 'BR4'], areas: ['LB'], skel: 'factorise-four-terms-in-pairs-sides-of-a-rectangle', ctx: 'building', style: 'edexcel', cur: '', marks: 2,
  desc: 'a rectangle whose area has four terms (xy + bx + ay + ab): its length and width (factorising in pairs, which the question does not name; D29, 31 Dec 2026). No level teaches four-term grouping on its own yet; BR15 (splitting the middle, then pairs) is the nearest',
  gen: () => {
    for (;;) {
      const [u, v] = pick([['x', 'y'], ['a', 'b'], ['p', 'q'], ['s', 't']]), a = ri(2, 9), b = ri(2, 9), neg = Math.random() < .35, U = abV(u), V = abV(v);
      if (a === b) continue;
      const what = pick(['A rectangular card', 'A rectangular photo', 'A rectangular poster', 'A rectangular tray', 'A rectangular tile']), B = neg ? -b : b;
      const UV = abV(u + v), area = `${UV} ${neg ? '−' : '+'} ${b}${U} + ${a}${V} ${neg ? '−' : '+'} ${a * b}`;
      const ask = pick([`Its length and width are each a letter add or take away a number. Find them, and write the area as (length)(width).`, `Find expressions for its length and its width. Write your answer as (length)(width).`, `What could its length and width be? Write the area as (length)(width).`]);
      return W(`${what} has an area of (${area}) cm². ${ask}`, `(${u}+${a})(${v}${abK(B)})`,
        [`Pair the terms: ${UV} ${neg ? '−' : '+'} ${b}${U} = ${U}(${V} ${neg ? '−' : '+'} ${b}) and ${a}${V} ${neg ? '−' : '+'} ${a * b} = ${a}(${V} ${neg ? '−' : '+'} ${b})`, `${U}(${V} ${neg ? '−' : '+'} ${b}) + ${a}(${V} ${neg ? '−' : '+'} ${b}) = (${U} + ${a})(${V} ${neg ? '−' : '+'} ${b})`],
        {ex: true, need: 'factor', alts: [`(${v}${abK(B)})(${u}+${a})`]});
    }
  }});

/* ---- Level 5 ---- */
T({id: 'al-5a', type: 5, needs: ['AL7', 'EQ11'], areas: ['LN'], skel: 'fractions-of-an-amount-spent-as-one-fraction-then-solve', ctx: 'money', style: 'cam', cur: '$', marks: 6, hub: 'ext',
  desc: 'in parts: x dollars, with 1/p and 1/q of it spent: the amount spent as one fraction, the amount left, then x from the amount left',
  gen: () => {
    for (;;) {
      const [p, q] = pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7], [4, 7]]), r = p * q - p - q, k = ri(2, 8), X = p * q * k;
      if (X > 200) continue;
      const who = nm(), [t1, t2] = pick([['a jacket', 'shoes'], ['a concert ticket', 'food'], ['books', 'a game'], ['a bike lock', 'a helmet'], ['paint', 'brushes']]), x = abV('x'), D = p * q;
      return P(`${who} has ${x} dollars. ${who} spends 1/${p} of it on ${t1} and 1/${q} of it on ${t2}.`, [
        W(`Write an expression for the amount ${who} spends. Give your answer as a single fraction.`, `${p + q}x/${D}`, [`${x}/${p} + ${x}/${q} = ${q}${x}/${D} + ${p}${x}/${D}`, `= ${p + q}${x}/${D}`], {ex: true, need: 'onefrac', marks: 2}),
        W(`Write an expression for the amount ${who} has left. Give your answer as a single fraction.`, `${r === 1 ? '' : r}x/${D}`, [`${x} = ${D}${x}/${D}`, `${D}${x}/${D} − ${p + q}${x}/${D} = ${r === 1 ? '' : r}${x}/${D}`], {ex: true, need: 'onefrac', marks: 2}),
        W(`${who} has $${r * k} left. Work out ${x}.`, X, [`${r === 1 ? '' : r}${x}/${D} = ${r * k}`, ...(r === 1 ? [] : [`${x}/${D} = ${r * k} ÷ ${r} = ${k}`]), `${x} = ${k} × ${D} = ${X}`], {pre: '$', marks: 2,
          wrongs: miss(X, [[String(r * k * r), `Divide by ${r}, don't multiply.`], [String(k), `That is ${x}/${D}. Multiply by ${D} to find ${x}.`]])})]);
    }
  }});

T({id: 'br-5a', type: 5, needs: ['BR9', 'EQ3', 'PA3'], areas: ['LB', 'GP'], skel: 'factorise-an-area-then-perimeter-then-solve', ctx: 'building', style: 'aqa', cur: '', marks: 6, hub: 'ext',
  desc: 'in parts: a rectangle with area x² + bx + c: factorise to find its sides, the perimeter as an expression, then the area from a given perimeter',
  gen: () => {
    for (;;) {
      const a = ri(1, 6), b = ri(2, 7), x0 = ri(2, 6), x = abV('x');
      if (a >= b || x0 + b > 12) continue;
      const B = a + b, C = a * b, Pk = 2 * (a + b), Pv = 4 * x0 + Pk, area = (x0 + a) * (x0 + b), what = pick(['A rectangular garden', 'A rectangular playground', 'A rectangular car park', 'A rectangular field']);
      return P(`${what} has an area of (${x}² + ${B}${x} + ${C}) m². Its length and width are both ${x} plus a whole number of metres.`, [
        W(`Factorise ${x}² + ${B}${x} + ${C}.`, `(x+${a})(x+${b})`, [`Two numbers that multiply to ${C} and add to ${B}: ${a} and ${b}`, `(${x} + ${a})(${x} + ${b})`], {ex: true, need: 'factor', marks: 2, alts: [`(x+${b})(x+${a})`]}),
        W(`Write an expression for the perimeter. Simplify your answer.`, `4x+${Pk}`, [`2(${x} + ${a}) + 2(${x} + ${b})`, `= 4${x} + ${Pk}`], {ex: true, need: 'collect', marks: 2}),
        W(`The perimeter is ${Pv} m. Work out the area.`, area, [`4${x} + ${Pk} = ${Pv}, so 4${x} = ${Pv - Pk} and ${x} = ${x0}`, `Sides: ${x0 + a} m and ${x0 + b} m`, `${x0 + a} × ${x0 + b} = ${area} m²`], {suf: ' m²', marks: 2,
          wrongs: miss(area, [[String(x0), `That is ${x}. Put it into each side, then multiply.`], [String(x0 * x0 + B * x0), `Add the ${C} as well: the area is ${x}² + ${B}${x} + ${C}.`]])})]);
    }
  }});
