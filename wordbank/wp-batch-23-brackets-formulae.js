/* BATCH 23: Brackets (6) and Formulae (6) (set 23, question-sets.md). Twelve questions, no calculator. Written by Claude Duet, 30 Dec 2026, on Matt's ask.
   Levels of problem 2/2/2/3/3. Four join another area (speed 2, area 1, equations 1). In parts: fo-4b (Core) and fo-5a (Extended).
   Types from the 0607 catalogue (Papers 2 and 4), counted. Skill "subject" (53 parts): changing the subject 43 (with a square or root 14,
   a plain formula 12, the letter twice 11, a fraction 6), substituting 5, writing a formula 3, finding the other letter 2. The Formulae levels
   (FO1 to FO4) teach plain formulas, so the subject changes here are those; squares, roots and a letter twice wait for harder levels.
   Skill "expand", after set 22: cancelling after factorising 17, difference of two squares 13, factorising a harder quadratic 11,
   a quadratic from a shape 10, two brackets with one taken away; a common factor as the Core first step.
   Guide: word-problems-fill-guide.md. Helpers: var, prefix bf. */
var bfV = v => `_${v}_`;
var bfT = (c, v) => c === 1 ? v : `${c}${v}`;
var bfTi = (c, v) => c === 1 ? bfV(v) : `${c}${bfV(v)}`;
var bfK = k => k < 0 ? `-${-k}` : `+${k}`;
var bfKi = k => k < 0 ? ` − ${-k}` : ` + ${k}`;

/* ---- Level 1 ---- */
T({id: 'fo-1a', type: 1, needs: ['FO1'], areas: ['LF'], skel: 'use-a-cost-formula', ctx: 'money', style: 'plain', cur: '', marks: 1,
  desc: 'a cost formula with a fixed charge and a price for each hour, day or km (plumber, bike hire, taxi, gym): the cost for one number',
  gen: () => {
    const [who, a, b, v, unit] = pick([['A plumber charges', pick([30, 35, 40, 45]), pick([20, 25, 30]), 'h', 'hours of work'], ['A bike shop charges', pick([4, 5, 6, 8]), pick([10, 12, 15]), 'd', 'days of hire'],
      ['A taxi charges', pick([2, 3]), pick([4, 5, 6]), 'k', 'km'], ['A gym charges', pick([15, 20, 25]), pick([30, 40, 50]), 'm', 'months'], ['A boat hire company charges', pick([12, 15, 20]), pick([10, 20]), 'h', 'hours of hire']]);
    const n = ri(2, 9), ans = a * n + b;
    return W(`${who} _C_ dollars for ${bfV(v)} ${unit}, where _C_ = ${bfTi(a, v)} + ${b}. Work out _C_ when ${bfV(v)} = ${n}.`, ans, [`_C_ = ${a} × ${n} + ${b}`, `= ${a * n} + ${b} = ${ans}`], {
      wrongs: miss(ans, [[String((a + b) * n), `Multiply first: ${a} × ${n}, then add ${b}.`], [String(a * n), `Add the ${b} as well.`], [String(+`${a}${n}` + b), `${a}${bfV(v)} means ${a} × ${bfV(v)}, not ${a} next to ${n}.`]])});
  }});

T({id: 'bk-1a', type: 1, needs: ['BR4'], areas: ['LB'], skel: 'one-side-or-share-by-taking-out-a-factor', ctx: 'people', style: 'plain', cur: '', marks: 1,
  desc: 'a square, equilateral triangle or regular pentagon with its perimeter as an expression, a bill shared equally, or a ribbon cut into equal pieces: an expression for one',
  gen: () => {
    const k = ri(1, 12), v = pick(['x', 'n', 'y']), x = bfV(v), n = ri(2, 6), who = nm();
    const [q, m] = pick([[(m) => `A square has a perimeter of ${m}${x} + ${m * k} cm. Write an expression for the length of one side.`, 4],
      [(m) => `An equilateral triangle has a perimeter of ${m}${x} + ${m * k} cm. Write an expression for the length of one side.`, 3],
      [(m) => `A regular pentagon has a perimeter of ${m}${x} + ${m * k} cm. Write an expression for the length of one side.`, 5],
      [(m) => `${m} friends share a bill of ${m}${x} + ${m * k} dollars equally. Write an expression for the amount each friend pays, in dollars.`, n],
      [(m) => `${who} cuts a ribbon ${m}${x} + ${m * k} cm long into ${m} equal pieces. Write an expression for the length of one piece.`, n]]);
    return W(q(m), `${v}+${k}`, [`${m}${x} + ${m * k} = ${m}(${x} + ${k})`, `One of the ${m}: ${x} + ${k}`], {ex: true, need: 'collect'});
  }});

/* ---- Level 2 ---- */
T({id: 'fo-2a', type: 2, needs: ['FO2'], areas: ['LF'], skel: 'write-a-cost-formula-from-words', ctx: 'travel', style: 'cam', cur: '$', marks: 2,
  desc: 'a fixed charge plus a price for each km, hour or day: write the formula for the cost',
  gen: () => {
    const [what, a, b, v, per] = pick([['A taxi', ri(2, 4), ri(3, 8), 'k', 'km travelled'], ['A tool hire shop', ri(8, 15), ri(10, 25), 'd', 'day of hire'], ['An electrician', ri(30, 50), ri(20, 40), 'h', 'hour of work'],
      ['A kayak club', ri(6, 12), ri(5, 15), 'h', 'hour on the water'], ['A phone company', ri(2, 5), ri(10, 20), 'g', 'GB of data']]);
    const V = bfV(v), many = {k: 'km', d: 'days', h: 'hours', g: 'GB'}[v];
    return W(`${what} charges $${b}, plus $${a} for each ${per}. Write a formula for the cost, _C_ dollars, for ${V} ${many}.`, `${a}${v}+${b}`,
      [`For each ${per.split(' ')[0]}: ${a} × ${V} = ${a}${V}`, `Add the $${b} paid once: _C_ = ${a}${V} + ${b}`], {ex: true, pre: 'C = ', alts: [`${b}+${a}${v}`]});
  }});

T({id: 'bk-2a', type: 2, needs: ['BR2'], areas: ['LB'], skel: 'how-many-more-two-brackets-one-taken-away', ctx: 'school', style: 'aqa', cur: '', marks: 2,
  desc: 'one person buys a big boxes of x + p, another b smaller boxes of x − q: how many more the first has (a(x + p) − b(x − q)), expanded and simplified',
  gen: () => {
    const a = ri(3, 8), b = ri(2, a - 1), p = ri(1, 9), q = ri(1, 9), x = bfV('x'), K = a * p + b * q, [p1, p2] = two();
    const [box, things] = pick([['boxes', 'pencils'], ['bags', 'marbles'], ['packs', 'cards'], ['tins', 'biscuits'], ['jars', 'sweets']]);
    return W(`${p1} buys ${a} ${box} with ${x} + ${p} ${things} in each. ${p2} buys ${b} smaller ${box} with ${x} − ${q} ${things} in each. How many more ${things} does ${p1} have than ${p2}? Simplify your answer.`,
      `${bfT(a - b, 'x')}+${K}`, [`${a}(${x} + ${p}) − ${b}(${x} − ${q})`, `= ${a}${x} + ${a * p} − ${b}${x} + ${b * q}`, `= ${bfTi(a - b, 'x')} + ${K}`], {ex: true, need: 'expand'});
  }});

/* ---- Level 3 ---- */
T({id: 'fo-3a', type: 3, needs: ['FO3'], areas: ['LF'], skel: 'find-the-other-letter-in-a-formula', ctx: 'science', style: 'cam', cur: '$', marks: 2, tw: ['back'],
  desc: 'a formula with all but one value given (v = u + at, a cost formula, P = 2l + 2w): work out the letter that is left',
  gen: () => {
    const k = ri(0, 4);
    if (k === 3) { const a = pick([20, 30, 40]), b = pick([20, 25, 30, 40]), m = ri(2, 6), T_ = a + b * m;
      return W(`A turkey of _m_ kg needs _T_ minutes in the oven, where _T_ = ${a} + ${b}_m_. A turkey needs ${T_} minutes. Work out its mass.`, m, [`${T_} = ${a} + ${b}_m_`, `${b}_m_ = ${T_ - a}`, `_m_ = ${m} kg`], {suf: ' kg',
        wrongs: miss(m, [[String(T_ - a), `That is ${b}_m_. Divide by ${b}.`]])}); }
    if (k === 4) { const a = pick([20, 25, 30, 40]), b = pick([12, 15, 20, 25]), n = ri(2, 12), C = a + b * n, who = nm();
      return W(`A gym costs _C_ dollars for _n_ months, where _C_ = ${a} + ${b}_n_. ${who} pays $${C} in all. Work out how many months ${who} paid for.`, n, [`${C} = ${a} + ${b}_n_`, `${b}_n_ = ${C - a}`, `_n_ = ${n}`],
        {wrongs: miss(n, [[String(C - a), `That is ${b}_n_. Divide by ${b}.`]])}); }
    if (k === 0) { const u = ri(2, 15), a = ri(2, 6), t = ri(2, 9), v = u + a * t;
      return W(`The speed of a cyclist is given by _v_ = _u_ + _at_. Work out _a_ when _v_ = ${v}, _u_ = ${u} and _t_ = ${t}.`, a, [`${v} = ${u} + ${t}_a_`, `${t}_a_ = ${v - u}`, `_a_ = ${a}`],
        {wrongs: miss(a, [[String(v - u), `That is ${t}_a_. Divide by ${t}.`]])}); }
    if (k === 1) { const b = ri(3, 9), m = ri(3, 9), n = ri(3, 12), C = b + m * n;
      return W(`A taxi fare, _C_ dollars, for _k_ km is _C_ = ${b} + ${m}_k_. A fare is $${C}. Work out how far the taxi went.`, n, [`${C} = ${b} + ${m}_k_`, `${m}_k_ = ${C - b}`, `_k_ = ${n} km`], {suf: ' km',
        wrongs: miss(n, [[String(C - b), `That is ${m}_k_. Divide by ${m}.`]])}); }
    const l = ri(5, 15), w = ri(2, l - 1), P_ = 2 * l + 2 * w;
    return W(`The perimeter of a rectangle is _P_ = 2_l_ + 2_w_. Work out _w_ when _P_ = ${P_} cm and _l_ = ${l} cm.`, w, [`${P_} = ${2 * l} + 2_w_`, `2_w_ = ${2 * w}`, `_w_ = ${w} cm`], {suf: ' cm',
      wrongs: miss(w, [[String(P_ - l), `The length counts twice: 2 × ${l} = ${2 * l}.`], [String(2 * w), 'That is 2_w_. Halve it.']])});
  }});

T({id: 'bk-3a', type: 3, needs: ['BR12', 'PA5'], areas: ['LB', 'GP'], skel: 'square-with-a-square-cut-out-difference-of-two-squares', ctx: 'building', style: 'ocr', cur: '', marks: 2,
  desc: 'a square of side x with a square of side a cut from it: the area left, factorised as a difference of two squares',
  gen: () => {
    const a = ri(2, 12), v = pick(['x', 'y', 'n']), x = bfV(v), [big, small, u] = pick([['card', 'hole', 'cm'], ['garden', 'pond', 'm'], ['sheet of metal', 'piece', 'cm'], ['tile', 'piece', 'cm'], ['field', 'pen', 'm'], ['patio', 'flower bed', 'm']]);
    const q = pick([`A square ${big} has sides ${x} ${u} long. A square ${small} with sides ${a} ${u} long is cut out of it. Write the area left as an expression, then factorise it.`,
      `A square ${small} with sides ${a} ${u} long is taken out of a square ${big} with sides ${x} ${u} long. Write an expression for the area that is left, and factorise it.`]);
    return W(q, `(${v}+${a})(${v}-${a})`, [`Area left: ${x}² − ${a * a}`, `${a * a} = ${a}², so it is a difference of two squares`, `(${x} + ${a})(${x} − ${a})`], {ex: true, need: 'factor', alts: [`(${v}-${a})(${v}+${a})`]});
  }});

/* ---- Level 4 ---- */
T({id: 'fo-4a', type: 4, needs: ['FO4'], areas: ['LF'], skel: 'make-a-letter-the-subject-of-a-cost-or-time-formula', ctx: 'money', style: 'cam', cur: '', marks: 2,
  desc: 'a formula like C = a + bk (taxi, tickets, hire), T = a + bm (cooking), a perimeter (rectangle, isosceles triangle, kite) or v = u + at: make another letter the subject (D29, 31 Dec 2026: more perimeter and speed settings)',
  gen: () => {
    const k = ri(0, 4), a = ri(2, 9), b = ri(2, 9);
    if (k <= 2) { const [stem, L, R] = [[`A taxi fare, _C_ dollars, for _k_ km is _C_ = ${a} + ${b}_k_.`, 'C', 'k'], [`The cost, _C_ dollars, of _n_ concert tickets with a booking fee is _C_ = ${a} + ${b * 5}_n_.`, 'C', 'n'],
        [`A turkey of _m_ kg needs _T_ minutes in the oven, where _T_ = ${a * 5} + ${b * 5}_m_.`, 'T', 'm']][k], A = k === 2 ? a * 5 : a, B = k === 0 ? b : b * 5;
      return W(`${stem} Make _${R}_ the subject of the formula.`, `(${L}-${A})/${B}`, [`_${L}_ − ${A} = ${B}_${R}_`, `_${R}_ = (_${L}_ − ${A})/${B}`], {ex: true, pre: `${R} = `, alts: [`${L}/${B}-${A}/${B}`]}); }
    if (k === 3) {
      const [stem, R, ans, steps, alts] = pick([
        ['The perimeter of a rectangle is _P_ = 2_l_ + 2_w_, where _l_ is its length and _w_ its width. Make _w_ the subject of the formula.', 'w', '(P-2l)/2', ['_P_ − 2_l_ = 2_w_', '_w_ = (_P_ − 2_l_)/2'], ['P/2-l']],
        ['The perimeter of a rectangle is _P_ = 2_l_ + 2_w_, where _l_ is its length and _w_ its width. Make _l_ the subject of the formula.', 'l', '(P-2w)/2', ['_P_ − 2_w_ = 2_l_', '_l_ = (_P_ − 2_w_)/2'], ['P/2-w']],
        ['An isosceles triangle has two sides of length _s_ and a base of length _b_. Its perimeter is _P_ = 2_s_ + _b_. Make _s_ the subject of the formula.', 's', '(P-b)/2', ['_P_ − _b_ = 2_s_', '_s_ = (_P_ − _b_)/2'], ['P/2-b/2']],
        ['An isosceles triangle has two sides of length _s_ and a base of length _b_. Its perimeter is _P_ = 2_s_ + _b_. Make _b_ the subject of the formula.', 'b', 'P-2s', ['_P_ − 2_s_ = _b_', '_b_ = _P_ − 2_s_'], []],
        ['A kite has two short sides of length _a_ and two long sides of length _c_. Its perimeter is _P_ = 2_a_ + 2_c_. Make _c_ the subject of the formula.', 'c', '(P-2a)/2', ['_P_ − 2_a_ = 2_c_', '_c_ = (_P_ − 2_a_)/2'], ['P/2-a']],
        ['A picture frame is _w_ cm wide and _h_ cm high. The length of wood round it is _L_ = 2_w_ + 2_h_. Make _h_ the subject of the formula.', 'h', '(L-2w)/2', ['_L_ − 2_w_ = 2_h_', '_h_ = (_L_ − 2_w_)/2'], ['L/2-w']]]);
      return W(stem, ans, steps, {ex: true, pre: `${R} = `, alts});
    }
    const [stem, R, ans, steps, alts] = pick([
      ['A car starts at speed _u_ and speeds up by _a_ every second. After _t_ seconds its speed is _v_ = _u_ + _at_. Make _t_ the subject of the formula.', 't', '(v-u)/a', ['_v_ − _u_ = _at_', '_t_ = (_v_ − _u_)/_a_'], ['v/a-u/a']],
      ['A car starts at speed _u_ and speeds up by _a_ every second. After _t_ seconds its speed is _v_ = _u_ + _at_. Make _a_ the subject of the formula.', 'a', '(v-u)/t', ['_v_ − _u_ = _at_', '_a_ = (_v_ − _u_)/_t_'], ['v/t-u/t']],
      ['A car starts at speed _u_ and speeds up by _a_ every second. After _t_ seconds its speed is _v_ = _u_ + _at_. Make _u_ the subject of the formula.', 'u', 'v-at', ['_v_ − _at_ = _u_', '_u_ = _v_ − _at_'], []],
      ['A plant is _p_ cm tall when it is bought. It grows _g_ cm a week. After _w_ weeks its height is _H_ = _p_ + _gw_. Make _w_ the subject of the formula.', 'w', '(H-p)/g', ['_H_ − _p_ = _gw_', '_w_ = (_H_ − _p_)/_g_'], ['H/g-p/g']],
      ['A phone plan costs _f_ dollars a month plus _r_ dollars for each GB of data. For _d_ GB the bill is _B_ = _f_ + _rd_. Make _d_ the subject of the formula.', 'd', '(B-f)/r', ['_B_ − _f_ = _rd_', '_d_ = (_B_ − _f_)/_r_'], ['B/r-f/r']]]);
    return W(stem, ans, steps, {ex: true, pre: `${R} = `, alts});
  }});

T({id: 'fo-4b', type: 4, needs: ['FO1', 'FO3'], areas: ['LF'], skel: 'temperature-formula-both-ways-then-compare', ctx: 'science', style: 'cam', cur: '', marks: 5, hub: 'core', neg: true,
  desc: 'in parts: F = 1.8C + 32 changes °C to °F: F from C, C from F, then which of two temperatures is hotter, and by how many °F',
  gen: () => {
    for (;;) {
      const c1 = ri(2, 8) * 5, c2 = ri(1, 8) * 5, f2 = 1.8 * c2 + 32, c3 = ri(1, 8) * 5, f3 = Math.round(1.8 * c3 + 32) + pick([-6, -4, 4, 6]);
      if (c1 === c2) continue;
      const f1 = Math.round(1.8 * c1 + 32), F3 = Math.round(1.8 * c3 + 32), hot = F3 > f3 ? `${c3}°C` : `${f3}°F`, diff = Math.abs(F3 - f3), place = pick(['Lisbon', 'Cairo', 'Denver', 'Perth', 'Lima']);
      return P(`The formula _F_ = 1.8_C_ + 32 changes a temperature in °C to °F.`, [
        W(`It is ${c1}°C in ${place}. Work out the temperature in °F.`, f1, [`1.8 is 9 ÷ 5: ${c1} ÷ 5 = ${c1 / 5}, and ${c1 / 5} × 9 = ${9 * c1 / 5}`, `${9 * c1 / 5} + 32 = ${f1}`], {suf: '°', marks: 1,
          wrongs: miss(f1, [[nstr(Math.round(1.8 * (c1 + 32) * 10) / 10), 'Multiply by 1.8 first, then add 32.']])}),
        W(`An oven dial says ${Math.round(f2)}°F. Work out the temperature in °C.`, c2, [`${Math.round(f2)} = 1.8_C_ + 32`, `1.8_C_ = ${Math.round(f2) - 32}`, `Dividing by 1.8 is × 5 ÷ 9: ${Math.round(f2) - 32} × 5 = ${(Math.round(f2) - 32) * 5}, and ${(Math.round(f2) - 32) * 5} ÷ 9 = ${c2}`], {suf: '°C', marks: 2,
          wrongs: miss(c2, [[nstr(Math.round((f2 / 1.8 - 32) * 10) / 10), 'Take away 32 first, then divide by 1.8.']])}),
        W(`Which is hotter, ${c3}°C or ${f3}°F? By how many °F?`, diff, [`${c3}°C: ${c3} ÷ 5 × 9 + 32 = ${F3}°F`, `${F3} − ${f3} = ${F3 - f3}`.replace(/= -(\d+)/, '= −$1'), `${hot} is hotter, by ${diff}°F`], {suf: '°', marks: 2,
          pick: {opts: [`${c3}°C`, `${f3}°F`], a: hot}})]);
    }
  }});

T({id: 'bk-4a', type: 4, needs: ['BR11'], areas: ['LB'], skel: 'other-side-from-a-quadratic-area-harder', ctx: 'building', style: 'edexcel', cur: '', marks: 3,
  desc: 'a rectangle with area ax² + bx + c and one side (ax + p): factorise to find the other side',
  gen: () => {
    for (;;) {
      const a = pick([2, 3]), p = ri(1, 5), q = ri(1, 6), x = bfV('x');
      if (p % a === 0 || p * q === 1) continue;
      const B = a * q + p, C = p * q, what = pick(['A rectangular garden', 'A rectangular car park', 'A rectangular playground', 'A rectangular field']);
      return W(pick([`${what} has an area of (${a}${x}² + ${B}${x} + ${C}) m². Its width is (${a}${x} + ${p}) m. Factorise ${a}${x}² + ${B}${x} + ${C} to find an expression for its length.`, `The area of ${what.replace(/^A /, 'a ')} is (${a}${x}² + ${B}${x} + ${C}) m², and one side is (${a}${x} + ${p}) m long. By factorising, find an expression for the other side.`]), `x+${q}`,
        [`${a} × ${C} = ${a * C}: two numbers that multiply to ${a * C} and add to ${B} are ${a * q} and ${p}`, `${a}${x}² + ${a * q}${x} + ${bfTi(p, 'x')} + ${C} = ${a}${x}(${x} + ${q}) + ${p}(${x} + ${q})`, `= (${a}${x} + ${p})(${x} + ${q}), so the length is ${x} + ${q}`],
        {ex: true, need: 'collect'});
    }
  }});

/* ---- Level 5 ---- */
T({id: 'fo-5a', type: 5, needs: ['FO4', 'FO1', 'RC1'], areas: ['LF', 'RC'], skel: 'speed-formula-subject-then-time-then-distance', ctx: 'travel', style: 'cam', cur: '', marks: 6, hub: 'ext',
  desc: 'in parts: v = u + at for a car speeding up: make t the subject, find t, then the distance from s = ½(u + v)t',
  gen: () => {
    for (;;) {
      const u = ri(2, 12), a = ri(2, 4), t = ri(2, 8), v = u + a * t, s = (u + v) * t / 2;
      if (!Number.isInteger(s) || v > 40) continue;
      const what = pick(['A car', 'A train', 'A motorbike', 'A cyclist going downhill']);
      return P(`${what} speeds up. Its speed, _v_ metres per second, after _t_ seconds is _v_ = _u_ + _at_.`, [
        W('Make _t_ the subject of the formula.', '(v-u)/a', ['_v_ − _u_ = _at_', '_t_ = (_v_ − _u_)/_a_'], {ex: true, pre: 't = ', alts: ['v/a-u/a'], marks: 2}),
        W(`It starts at ${u} metres per second and speeds up by ${a} metres per second every second. Work out how long it takes to reach ${v} metres per second.`, t,
          [`_t_ = (${v} − ${u}) ÷ ${a}`, `= ${v - u} ÷ ${a} = ${t}`], {suf: ' seconds', marks: 2, wrongs: miss(t, [[String(v - u), `Divide by ${a}, how much it speeds up each second.`]])}),
        W(`The distance, _s_ metres, it travels in that time is _s_ = ½(_u_ + _v_)_t_. Work out _s_.`, s, [`½ × (${u} + ${v}) × ${t}`, `= ½ × ${u + v} × ${t} = ${s}`], {suf: ' m', marks: 2,
          wrongs: miss(s, [[String((u + v) * t), 'Halve it: the formula has ½ at the front.']])})]);
    }
  }});

T({id: 'bk-5a', type: 5, needs: ['BR12', 'BR7', 'PA7'], areas: ['LB', 'GP'], skel: 'square-minus-corner-square-rearranged-into-rectangle', ctx: 'school', style: 'aqa', cur: '', marks: 3,
  desc: 'a square sheet of side x with a square of side a cut from one corner; what is left is rearranged into a rectangle of width (x + a) or (x − a): its length, by the difference of two squares (D29, 31 Dec 2026: was a journey of (x² − a²) km)',
  gen: () => {
    const a = ri(2, 12), v = pick(['x', 'y', 't']), x = bfV(v), plus = Math.random() < .5, [sheet, u] = pick([['A square sheet of card', 'cm'], ['A square piece of felt', 'cm'], ['A square sheet of paper', 'cm'], ['A square piece of fabric', 'cm'], ['A square sheet of plywood', 'cm'], ['A square piece of wrapping paper', 'cm']]);
    const w = plus ? `(${x} + ${a})` : `(${x} − ${a})`, ans = plus ? `${v}-${a}` : `${v}+${a}`, left = plus ? `${x} − ${a}` : `${x} + ${a}`;
    const q = pick([`${sheet} has sides of ${x} ${u}. A square with sides of ${a} ${u} is cut from one corner. The piece that is left is cut up and rearranged, with no gaps, into a rectangle ${w} ${u} wide. Find an expression for the length of the rectangle, as simply as you can.`,
      `${sheet} measures ${x} ${u} by ${x} ${u}. A ${a} ${u} by ${a} ${u} square is cut out of one corner. The rest is rearranged, with no gaps or overlaps, into a rectangle with width ${w} ${u}. Write an expression for its length. Simplify your answer.`]);
    return W(q, ans, [`Area left: ${x}² − ${a * a} ${u}²`, `${x}² − ${a * a} = (${x} + ${a})(${x} − ${a})`, `Length = area ÷ width: ${left} ${u}`], {ex: true, need: 'collect',
      sol: {shape: {k: 'pm', words: `A square of side ${x} with a square of side ${a} cut from one corner`, it: [{t: 'poly', p: [[0, 0], [10, 0], [10, 10 - 3], [10 - 3, 10 - 3], [10 - 3, 10], [0, 10]]}], nonote: true}}});
  }});

T({id: 'bk-5b', type: 5, needs: ['BR8', 'EQ12'], areas: ['LB', 'LE'], skel: 'area-gives-a-quadratic-then-solve', ctx: 'building', style: 'cam', cur: '', marks: 4,
  desc: 'a rectangle (x + p) by (x − q) with a known area: form the quadratic, solve it, then give the length',
  gen: () => {
    for (;;) {
      const p = ri(1, 6), q = ri(1, 5), r = ri(q + 1, 9), A = (r + p) * (r - q), x = bfV('x');
      const B = p - q, C = -p * q - A, other = (() => { const s = -B, d = s * s - 4 * C; const z = (s - Math.sqrt(d)) / 2; return z; })();
      if (p === q || A > 99 || !Number.isInteger(other) || other === r) continue;
      const what = pick(['A rectangular flower bed', 'A rectangular rug', 'A rectangular photo', 'A rectangular tile']), u = what.includes('flower') || what.includes('rug') ? 'm' : 'cm';
      const quad = `${x}²${B === 0 ? '' : B > 0 ? ` + ${bfTi(B, 'x')}` : ` − ${bfTi(-B, 'x')}`} − ${-C} = 0`;
      return W(pick([`${what} is (${x} + ${p}) ${u} long and (${x} − ${q}) ${u} wide. Its area is ${A} ${u}². Work out its length.`, `The length of ${what.replace(/^A /, 'a ')} is (${x} + ${p}) ${u} and its width is (${x} − ${q}) ${u}. Its area is ${A} ${u}². Form an equation and solve it to find the length.`]), r + p,
        [`(${x} + ${p})(${x} − ${q}) = ${A}`, `${x}²${B === 0 ? '' : B > 0 ? ` + ${bfTi(B, 'x')}` : ` − ${bfTi(-B, 'x')}`} − ${p * q} = ${A}, so ${quad}`, `(${x} − ${r})(${x} + ${-other}) = 0, so ${x} = ${r} (a length can't come from ${x} = ${other})`, `Length: ${r} + ${p} = ${r + p} ${u}`],
        {suf: ' ' + u, wrongs: miss(r + p, [[String(r), `That is ${x}. The length is ${x} + ${p}.`], [String(r - q), 'That is the width.']])});
    }
  }});
