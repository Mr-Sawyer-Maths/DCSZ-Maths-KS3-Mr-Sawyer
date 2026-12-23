/* BATCH 14: Multi-part questions, Core tier, round 2. 9 slots, one per hub topic. Guide: claude/word-problems-fill-guide.md, sections
   "Multi-part questions and tables" and "Non-calculator". Batch 9 (claude/wp-batch-9-multi-part.js) is the pattern: read one of its slots first.
   What is new in this round: every question has one part that is not "work out another number": a choice (pick), a mistake to find, or working
   backwards. That part is never part (a). Each P(...) has 3 parts; the parts' marks add up to the entry's marks; hub: 'core'.
   Part (a) is level 1 or 2 with no twist. Shared helpers: declare with var and the prefix mq (mqClock ...), as the queue's notes say.
   Written by Claude Duet, 22 Dec 2026, for a Word problems chat to check, show Matt and join (question-sets.md, "Duet"). */
var mqN = v => v < 0 ? '−' + (-v) : String(v);      // a number with a proper minus sign
var mqR1 = v => Number(v.toPrecision(1));      // round to 1 significant figure
var mqLcm = (a, b) => a * b / gcd(a, b);
var mqMults = (a, upTo) => { const out = []; for (let k = a; k <= upTo; k += a) out.push(k); return out.join(', '); };      // multiples of a up to upTo
var mqFactors = n => { const out = []; for (let k = 1; k <= n; k++) if (n % k === 0) out.push(k); return out.join(', '); };
T({id: 'mq-whole-2', type: 4, needs: ['M12', 'WD1', 'N5'], areas: ['M', 'D', 'NW'], skel: 'school-show-tickets-rows-decide', ctx: 'school', style: 'cam', cur: '$', marks: 6, hub: 'core', tw: ['interpret'],
  desc: 'school show: money from tickets, rows needed for the students (always round up), single tickets or family tickets and singles for a group: which costs less and by how much',
  gen: () => {
    for (;;) {
      const r = pick([15, 18, 24]), p = pick([4, 5, 6]), n = ri(20, 99), s = ri(100, 12 * r + r - 1), g = pick([6, 7, 9, 10, 11]);
      if (s % r === 0 || n % 10 === 0) continue;
      const q = Math.floor(s / r), k = q + 1, d = ri(1, p - 1), up = Math.random() < .5, f = up ? 4 * p + d : 4 * p - d;
      const nf = Math.floor(g / 4), rest = g % 4, single = g * p, fam = nf * f + rest * p;
      if (single === fam) continue;
      const famWins = fam < single, diff = Math.abs(single - fam), show = pick(['the school show', 'the school play', 'the school concert']);
      const famSteps = [nf === 1 ? `${g} = 4 + ${rest}` : `${g} = ${nf} × 4 + ${rest}`, ...(nf === 1 ? [] : [`${nf} × ${f} = ${nf * f}`]), ...(rest === 1 ? [] : [`${rest} × ${p} = ${rest * p}`]), `Family tickets and singles: ${nf * f} + ${rest * p} = ${fam}`];
      return P(`Tickets are on sale for ${show}. The hall has rows of ${r} seats.`, [
        W(`A ticket costs ${mon(p, '$')}. The school sells ${n} tickets on the first day. Work out the money taken.`, n * p, [`${n} × ${p} = ${n * p}`], {pre: '$', marks: 1}),
        W(`${s} students come to watch. The students fill full rows from the front. Work out how many rows the students need.`, k,
          [`${s} ÷ ${r} = ${q} remainder ${s % r}`, `${q} rows is not enough, so ${k} rows`], {marks: 2}),
        W(`A family ticket lets 4 people in for ${mon(f, '$')}. A group of ${g} friends can buy single tickets, or as many family tickets as possible and single tickets for the rest. Which costs less? Work out how much less.`, diff,
          [`Single tickets: ${g} × ${p} = ${single}`, ...famSteps, `${Math.max(single, fam)} − ${Math.min(single, fam)} = ${diff}`, `${famWins ? 'Family tickets and singles' : 'Single tickets'} cost less`],
          {pre: '$', marks: 3, pick: {opts: ['Single tickets', 'Family tickets and singles'], a: famWins ? 'Family tickets and singles' : 'Single tickets'}})]);
    }
  }});
T({id: 'mq-place-2', type: 5, needs: ['N16', 'NE'], areas: ['NP'], skel: 'marathon-round-estimate-back', ctx: 'sport', style: 'edexcel', cur: '', marks: 5, hub: 'core', tw: ['back'],
  desc: 'marathon: runners to the nearest thousand, estimate bottles of water to 1 significant figure, smallest number of finishers that rounds to a given hundred',
  gen: () => {
    for (;;) {
      const R = ri(11000, 48999), b = ri(2, 6), H = Math.round(R * pick([.8, .85, .9, .95]) / 100) * 100, city = pick(['London', 'Manchester', 'Edinburgh', 'Cardiff', 'Belfast', 'Bristol', 'Leeds']);
      if (R % 10 === 0 || Math.floor(R / 100) % 10 === 5) continue;
      const th = Math.round(R / 1000) * 1000, hd = Math.floor(R / 100) % 10, est = mqR1(R) * b;
      return P(`${R} runners started the ${city} marathon.`, [
        W('Write the number of runners correct to the nearest thousand.', th, [`The hundreds digit is ${hd}, so round ${hd >= 5 ? 'up' : 'down'}`, `${R} = ${th} to the nearest thousand`], {marks: 1}),
        W(`Each runner was given ${b} bottles of water. By rounding the number of runners to 1 significant figure, estimate the number of bottles needed. You must show all your working.`, est,
          [`${R} is about ${mqR1(R)}`, `${mqR1(R)} × ${b} = ${est}`], {marks: 2}),
        W(`The number of runners who finished was ${H}, correct to the nearest hundred. Write down the smallest possible number of runners who finished.`, H - 50,
          [`Numbers from ${H - 50} up to ${H + 49} round to ${H}`, `The smallest is ${H} − 50 = ${H - 50}`], {marks: 2})]);
    }
  }});
T({id: 'mq-order-2', type: 5, needs: ['N15', 'M12'], areas: ['NO', 'M'], skel: 'quiz-points-table-brackets', ctx: 'leisure', style: 'aqa', cur: '', marks: 6, hub: 'core',
  desc: 'quiz table (correct answers, bonus points): one team\'s score as b + n × c, a doubled final round 2 × (n × c + b), which team scored most and by how much more than the lowest',
  gen: () => {
    for (;;) {
      const c = pick([3, 4]), teams = shuf(['Lions', 'Owls', 'Foxes', 'Hawks', 'Bears', 'Wolves', 'Sharks', 'Eagles']).slice(0, 3);
      const rows = teams.map(t => ({t, n: ri(4, 12), b: ri(2, 9)}));
      rows.forEach(x => { x.s = x.b + x.n * c; });
      const sc = rows.map(x => x.s);
      if (new Set(sc).size < 3) continue;
      const A = rows[ri(0, 2)], B = pick(rows.filter(x => x !== A)), hi = rows.find(x => x.s === Math.max(...sc)), lo = rows.find(x => x.s === Math.min(...sc));
      return P(`In a quiz, each correct answer scores ${c} points. Every team also gets some bonus points. The table shows the first round.`, [
        W(`Work out the score of the ${A.t}.`, A.s, [`${A.b} + ${A.n} × ${c}`, `= ${A.b} + ${A.n * c} = ${A.s}`], {marks: 2}),
        W(`In the final round all points are doubled. The ${B.t} get the same correct answers and bonus points again. Their score is 2 × (${B.n} × ${c} + ${B.b}). Work out the ${B.t}' score in the final round.`, 2 * B.s,
          [`2 × (${B.n} × ${c} + ${B.b})`, `= 2 × (${B.n * c} + ${B.b})`, `= 2 × ${B.s} = ${2 * B.s}`], {marks: 2}),
        W('Which team scored the most points in the first round? Work out how many more points that team scored than the team with the fewest.', hi.s - lo.s,
          [...rows.map(x => `${x.t}: ${x.b} + ${x.n} × ${c} = ${x.s}`), `${hi.s} − ${lo.s} = ${hi.s - lo.s}`], {marks: 2, pick: {opts: teams.slice(), a: hi.t}})],
      {table: [['Team', 'Correct answers', 'Bonus points'], ...rows.map(x => [x.t, String(x.n), String(x.b)])]});
    }
  }});
T({id: 'mq-neg-2', type: 5, needs: ['N13', 'N14'], areas: ['NN'], skel: 'diver-depths-back', ctx: 'nature', style: 'cam', cur: '', marks: 5, hub: 'core', neg: true, tw: ['back'],
  desc: 'diver below the sea surface (negative metres): swims down further, rises a few metres each minute, and a second diver whose start is found by working backwards',
  gen: () => {
    const S = pick([
      {intro: 'A diver\'s position is given in metres from the surface of the sea. A position below the surface is negative.', u: ' m', who: 'diver', who2: 'A second diver', at: v => `is at ${mqN(v)} m`, down: e => `swims down a further ${e} m`, rise: (u, k) => `then rises ${u} m each minute for ${k} minutes`, after: k => `after ${k} minutes`, up2: x => `rose ${x} m`, dn2: x => `then went down ${x} m`, uD: 'going down', uU: 'rising', now2: v => `is now at ${mqN(v)} m`, newQ: 'Write down the diver\'s new position.', posQ: k => `Work out the diver's position after ${k} minutes.`, startQ: 'Work out where the second diver started.', range: [8, 30]},
      {intro: 'The temperature inside a freezer is measured in °C.', u: '°C', who: 'freezer', who2: 'A second freezer', at: v => `is at ${mqN(v)} °C`, down: e => `cools by a further ${e} °C`, rise: (u, k) => `is then switched off and warms up by ${u} °C each hour for ${k} hours`, after: k => `after ${k} hours`, up2: x => `warmed up by ${x} °C`, dn2: x => `then cooled by ${x} °C`, uD: 'cooling by', uU: 'warming up by', now2: v => `is now at ${mqN(v)} °C`, newQ: 'Write down the new temperature.', posQ: k => `Work out the temperature after ${k} hours.`, startQ: 'Work out the temperature of the second freezer at the start.', range: [8, 24]},
      {intro: 'A lift in a mine shows its position in metres from the ground. A position below the ground is negative.', u: ' m', who: 'lift', who2: 'A second lift', at: v => `is at ${mqN(v)} m`, down: e => `goes down a further ${e} m`, rise: (u, k) => `then goes up ${u} m each second for ${k} seconds`, after: k => `after ${k} seconds`, up2: x => `went up ${x} m`, dn2: x => `then went down ${x} m`, uD: 'going down', uU: 'going up', now2: v => `is now at ${mqN(v)} m`, newQ: 'Write down the lift\'s new position.', posQ: k => `Work out the lift's position after ${k} seconds.`, startQ: 'Work out where the second lift started.', range: [8, 30]}]);
    for (;;) {
      const d = ri(4, 18), e = ri(3, 15), p1 = -(d + e), u = ri(2, 5), k = ri(2, 4), p2 = p1 + u * k;
      const rise = ri(6, 20), down = ri(3, 12), now = -ri(S.range[0], S.range[1]), start = now + down - rise;
      if (p2 >= -1 || start >= -2 || start + rise >= 0 || down === rise) continue;
      return P(S.intro, [
        W(`A ${S.who} ${S.at(-d)}. The ${S.who} ${S.down(e)}. ${S.newQ}`, p1, [`${mqN(-d)} − ${e} = ${mqN(p1)}`], {suf: S.u, marks: 1}),
        W(`The ${S.who} ${S.rise(u, k)}. ${S.posQ(k)}`, p2, [`${u} × ${k} = ${u * k}`, `${mqN(p1)} + ${u * k} = ${mqN(p2)}`], {suf: S.u, marks: 2}),
        W(`${S.who2} ${S.up2(rise)}, ${S.dn2(down)}. The second ${S.who} ${S.now2(now)}. ${S.startQ}`, start,
          [`Work backwards: undo ${S.uD} ${down}${S.u}`, `${mqN(now)} + ${down} = ${mqN(now + down)}`, `Undo ${S.uU} ${rise}${S.u}: ${mqN(now + down)} − ${rise} = ${mqN(start)}`], {suf: S.u, marks: 2})]);
    }
  }});
T({id: 'mq-powers-2', type: 4, needs: ['N19', 'M12'], areas: ['NX', 'M'], skel: 'party-packs-lcm-hcf-cost', ctx: 'food', style: 'edexcel', cur: '£', marks: 6, hub: 'core', tw: ['interpret'],
  desc: 'party: smallest number of packs of cups to match packs of plates (LCM), greatest number of identical party bags (HCF), the cost of the packs in (a)',
  gen: () => {
    const pairs = [[4, 6], [6, 4], [4, 10], [10, 4], [6, 8], [8, 6], [6, 10], [10, 6], [8, 10], [10, 8], [8, 12], [12, 8], [10, 12], [12, 10]];
    for (;;) {
      const name = nm(), [a, b] = pick(pairs), L = mqLcm(a, b), pa = L / a, pb = L / b;
      const h = ri(4, 12), m1 = ri(2, 6), m2 = ri(2, 7), x = h * m1, y = h * m2;
      if (gcd(m1, m2) !== 1 || m1 === m2 || x > 72 || y > 72) continue;
      const c = pick([2, 2.5, 3, 3.5, 4]), dd = pick([3, 3.5, 4, 4.5, 5, 6]), cc = pa * c, cd = pb * dd, tot = cc + cd;
      const [s1, s2] = pick([['toffees', 'lollipops'], ['chocolates', 'jelly sweets'], ['mints', 'toffees']]);
      return P(`${name} is planning a party.`, [
        W(`Cups come in packs of ${a}. Plates come in packs of ${b}. ${name} wants exactly the same number of cups and plates. Work out the smallest number of packs of cups ${name} needs.`, pa,
          [`Multiples of ${a}: ${mqMults(a, L)}`, `Multiples of ${b}: ${mqMults(b, L)}`, `The smallest common multiple is ${L}`, `${L} ÷ ${a} = ${pa} packs of cups`], {marks: 2}),
        W(`${name} makes identical party bags from ${x} ${s1} and ${y} ${s2}, using all of them. Work out the greatest number of party bags ${name} can make.`, h,
          [`Factors of ${x}: ${mqFactors(x)}`, `Factors of ${y}: ${mqFactors(y)}`, `The highest common factor is ${h}`], {marks: 2}),
        W(`A pack of cups costs ${mon(c)}. A pack of plates costs ${mon(dd)}. Work out the cost of the packs of cups and plates ${name} buys in part (a).`, tot,
          [`Packs of plates: ${L} ÷ ${b} = ${pb}`, `Cups: ${pa} × ${mon(c)} = ${mon(cc)}`, `Plates: ${pb} × ${mon(dd)} = ${mon(cd)}`, `${mon(cc)} + ${mon(cd)} = ${mon(tot)}`], {pre: '£', marks: 2})]);
    }
  }});
T({id: 'mq-frac-2', type: 5, needs: ['F4', 'F11', 'F3'], areas: ['FF'], skel: 'school-fair-fractions-error', ctx: 'school', style: 'aqa', cur: '', marks: 5, hub: 'core', tw: ['error'],
  desc: 'raffle tickets: a unit fraction sold on Monday (how many), another fraction on Tuesday (fraction sold altogether), a student\'s wrong fraction not sold: name the mistake (varies), give the correct fraction',
  gen: () => {
    const V = pick([{stem: N => `A school fair sells ${N} raffle tickets.`, things: 'tickets', did: 'sold', not: 'not sold', d1: 'on Monday', d2: 'on Tuesday', q1: 'how many tickets are sold on Monday', both: 'on Monday and Tuesday altogether'},
      {stem: N => `A theatre has ${N} seats for a show.`, things: 'seats', did: 'booked', not: 'not booked', d1: 'in the first week', d2: 'in the second week', q1: 'how many seats are booked in the first week', both: 'in the two weeks altogether'},
      {stem: N => `A book has ${N} pages.`, things: 'pages', did: 'read', not: 'not read', d1: 'on Saturday', d2: 'on Sunday', q1: 'how many pages are read on Saturday', both: 'on Saturday and Sunday altogether'}]);
    const O = {tops: 'Added the tops and added the bottoms', common: 'Changed the bottoms but not the tops', sold: `Gave the fraction ${V.did}, not the fraction ${V.not}`, one: 'Added the tops and kept one of the bottoms'};
    for (;;) {
      const N = 24 * ri(5, 20), k = pick([3, 4, 6, 8]), j = pick([3, 4, 5, 6, 8, 10, 12]), m = ri(1, j - 1);
      if (j === k || gcd(m, j) !== 1) continue;
      const L = mqLcm(k, j), a = L / k, b = m * L / j, s = a + b;
      if (s >= L) continue;
      const sold = fs(s, L), left = fs(L - s, L), S = nm();
      const wrongOf = {tops: [k + j - 1 - m, k + j], common: [L - 1 - m, L], sold: [s, L], one: [j - 1 - m, j]};
      const val = w => w[0] > 0 && w[0] < w[1] ? fs(w[0], w[1]) : null;
      const kinds = Object.keys(O).filter(t => val(wrongOf[t]) && val(wrongOf[t]) !== left);
      if (kinds.length < 3) continue;
      const shown = shuf(kinds).slice(0, 3), kind = pick(shown), wv = val(wrongOf[kind]);
      if (new Set(shown.map(t => val(wrongOf[t]))).size < 3 || !wv.includes('/')) continue;
      const [wn, wd] = wv.split('/');
      const conv = [k === L ? '' : `1/${k} = ${a}/${L}`, j === L ? '' : `${m}/${j} = ${b}/${L}`].filter(Boolean).join(' and ');
      const sumSteps = [conv, `${a}/${L} + ${b}/${L} = ${s}/${L}`].filter(Boolean); if (sold !== `${s}/${L}`) sumSteps.push(`${s}/${L} = ${sold}`);
      const leftSteps = [`1 = ${L}/${L}`, `${L}/${L} − ${s}/${L} = ${L - s}/${L}`]; if (left !== `${L - s}/${L}`) leftSteps.push(`${L - s}/${L} = ${left}`);
      return P(V.stem(N), [
        W(`${F(1, k)} of the ${V.things} are ${V.did} ${V.d1}. Work out ${V.q1}.`, N / k, [`${N} ÷ ${k} = ${N / k}`], {marks: 1}),
        W(`${F(m, j)} of the ${V.things} are ${V.did} ${V.d2}. Work out the fraction of the ${V.things} ${V.did} ${V.both}.`, sold, sumSteps, {form: 'simplest', marks: 2}),
        W(`${S} says the fraction of ${V.things} ${V.not} is ${F(+wn, +wd)}. ${S} is wrong. What mistake did ${S} make? Work out the fraction of ${V.things} ${V.not}.`, left,
          [...leftSteps, `${S}: ${O[kind].charAt(0).toLowerCase() + O[kind].slice(1)}`], {form: 'simplest', marks: 2, pick: {opts: shown.map(t => O[t]), a: O[kind]}})]);
    }
  }});
T({id: 'mq-dec-2', type: 5, needs: ['F15', 'F16'], areas: ['FD'], skel: 'receipt-table-missing-price', ctx: 'shopping', style: 'ocr', cur: '£', marks: 5, hub: 'core', tw: ['back'],
  desc: 'receipt table with one cost missing and the total: cost of 3 at a price each (fills a row), change from £20, the missing cost from the total',
  gen: () => {
    const sets = [      // [item bought 3 of, its price range in pence], [second item, range], [third item, range]
      [['Pens', 45, 150], ['Notebook', 150, 450], ['Pencil case', 200, 600]], [['Bread rolls', 25, 60], ['Cheese', 180, 450], ['Apples', 90, 250]],
      [['Birthday cards', 95, 295], ['Wrapping paper', 150, 350], ['Ribbon', 60, 180]], [['Bottles of water', 45, 120], ['Sandwich', 220, 450], ['Crisps', 60, 150]],
      [['Tennis balls', 100, 250], ['Drink bottle', 300, 600], ['Sweatband', 150, 400]]];
    for (;;) {
      const [[i1, p0, p1], [i2, x0, x1], [i3, c0, c1r]] = pick(sets), name = nm(), p = 5 * ri(p0 / 5, p1 / 5), x = ri(x0, x1), q3 = pick([1, 2]), c3 = 5 * ri(Math.ceil(c0 / 5), Math.floor(c1r / 5)) * q3;
      if (p % 100 === 0 || x % 10 === 0) continue;
      const c1 = 3 * p, T = c1 + x + c3;
      if (T >= 1900 || T <= 400) continue;
      const g = v => mon(v / 100), sx = c1 + x;
      return P(`Here is ${name}'s receipt.`, [
        W(`${i1} cost ${g(p)} each. Work out the cost of 3 ${i1.toLowerCase()}.`, c1 / 100, [`3 × ${g(p)} = ${g(c1)}`], {pre: '£', marks: 2}),
        W(`${name} pays with a £20 note. Work out the change.`, (2000 - T) / 100, [`£20 − ${g(T)} = ${g(2000 - T)}`], {pre: '£', marks: 1}),
        W('Work out the missing cost, marked ? in the table.', c3 / 100, [`${g(c1)} + ${g(x)} = ${g(sx)}`, `${g(T)} − ${g(sx)} = ${g(c3)}`], {pre: '£', marks: 2})],
      {table: [['Item', 'Quantity', 'Cost'], [i1, '3', '(a)'], [i2, '1', g(x)], [i3, String(q3), '?'], ['Total', '', g(T)]]});
    }
  }});
T({id: 'mq-pct-2', type: 5, needs: ['F8', 'F18'], areas: ['FP'], skel: 'phone-deals-compare-rise', ctx: 'shopping', style: 'cam', cur: '$', marks: 6, hub: 'core',
  desc: 'same phone in two shops: a percentage off at Shop A, a fixed amount off at Shop B (which is cheaper and by how much), next year\'s full price after a 5% or 10% rise',
  gen: () => {
    for (;;) {
      const P0 = 20 * ri(10, 30), q = pick([10, 15, 20, 25, 30]), off = P0 * q / 100, A = P0 - off, B0 = 5 * ri(4, 30), B = P0 - B0, r = pick([5, 10]), nw = P0 * (100 + r) / 100;
      if (Math.abs(A - B) < 5) continue;
      const ten = P0 / 10, five = P0 / 20;
      const aSteps = q === 25 ? ['25% = 1/4', `${P0} ÷ 4 = ${off}`] : [`10% of ${P0} = ${ten}`, ...(q % 10 === 5 ? [`5% of ${P0} = ${five}`, `${q}% = ${ten * (q - 5) / 10} + ${five} = ${off}`] : q === 10 ? [] : [`${q}% = ${q / 10} × ${ten} = ${off}`])];
      const cheap = A < B ? 'Shop A' : 'Shop B', thing = pick(['phone', 'tablet', 'games console']);
      return P(`Two shops sell the same ${thing}. The full price in both shops is ${mon(P0, '$')}.`, [
        W(`Shop A takes ${q}% off the full price. Work out the price at Shop A.`, A, [...aSteps, `${P0} − ${off} = ${A}`], {pre: '$', marks: 2}),
        W(`Shop B takes ${mon(B0, '$')} off the full price. Which shop is cheaper? Work out how much cheaper.`, Math.abs(A - B),
          [`Shop B: ${P0} − ${B0} = ${B}`, `${Math.max(A, B)} − ${Math.min(A, B)} = ${Math.abs(A - B)}`, `${cheap} is cheaper`], {pre: '$', marks: 2, pick: {opts: ['Shop A', 'Shop B'], a: cheap}}),
        W(`Next year the full price rises by ${r}%. Work out the new full price.`, nw, [r === 10 ? `10% of ${P0} = ${ten}` : `10% of ${P0} = ${ten}, so 5% = ${five}`, `${P0} + ${r === 10 ? ten : five} = ${nw}`], {pre: '$', marks: 2})]);
    }
  }});
T({id: 'mq-ratio-2', type: 5, needs: ['R6', 'R7', 'R9'], areas: ['RA'], skel: 'paint-mixing-share-part-fraction', ctx: 'building', style: 'cam', cur: '', marks: 6, hub: 'core',
  desc: 'paint made from two colours in a ratio: one colour in an amount of the mix, one colour to go with an amount of the other, which of two mixes has the greater fraction of the first colour (and that fraction)',
  gen: () => {
    const R = [[3, 2], [2, 1], [3, 1], [4, 1], [5, 2], [5, 3], [4, 3], [3, 4], [2, 3], [1, 2], [1, 3], [2, 5]];
    for (;;) {
      const [a, b] = pick(R), [c, d] = pick(R), t1 = a + b, t2 = c + d;
      if (a * t2 === c * t1) continue;
      const G = t1 * ri(2, 12), blueG = G / t1 * a, y = b * ri(2, 9), blueY = y / b * a, L = mqLcm(t1, t2);
      if (G > 60 || y === G) continue;
      const firstWins = a * t2 > c * t1, ans = firstWins ? fs(a, t1) : fs(c, t2);
      const [col, c1, c2] = pick([['green', 'blue', 'yellow'], ['orange', 'red', 'yellow'], ['purple', 'blue', 'red']]);
      return P(`${col.charAt(0).toUpperCase() + col.slice(1)} paint is made by mixing ${c1} paint and ${c2} paint in the ratio ${c1} : ${c2} = ${a} : ${b}.`, [
        W(`Work out how many litres of ${c1} paint are in ${G} litres of ${col} paint.`, blueG, [`${a} + ${b} = ${t1} parts`, `${G} ÷ ${t1} = ${G / t1} litres for one part`, ...(a === 1 ? [] : [`${a} × ${G / t1} = ${blueG}`])], {suf: ' litres', marks: 2}),
        W(`Another tin of ${col} paint uses ${y} litres of ${c2} paint. Work out how many litres of ${c1} paint it needs.`, blueY, [b === 1 ? `${y} litres for one part` : `${y} ÷ ${b} = ${y / b} litres for one part`, ...(a === 1 ? [] : [`${a} × ${y / b} = ${blueY}`])], {suf: ' litres', marks: 2}),
        W(`A second mix uses ${c1} and ${c2} in the ratio ${c} : ${d}. Which mix has the greater fraction of ${c1} paint? Work out that fraction.`, ans,
          [`First mix: ${c1} is ${a}/${t1}`, `Second mix: ${c1} is ${c}/${t2}`, ...(t1 === t2 ? [] : [[t1 === L ? '' : `${a}/${t1} = ${a * L / t1}/${L}`, t2 === L ? '' : `${c}/${t2} = ${c * L / t2}/${L}`].filter(x => x).join(' and ')]), `${ans} is greater`],
          {form: 'simplest', marks: 2, pick: {opts: ['The first mix', 'The second mix'], a: firstWins ? 'The first mix' : 'The second mix'}})]);
    }
  }});
