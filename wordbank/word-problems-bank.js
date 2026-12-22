/* WORD PROBLEM BANK for Maths Practice.  One entry per template. Read claude/word-problems-fill-guide.md before editing.
   An entry is one of three things:
     in the app : E(...) lines. The generator already lives in the app's WP object; only its labels are kept here.
     todo       : T({... spec: '...'}) with no gen. A slot waiting to be written.
     written    : T({... gen: () => W(...)}) A slot that has been filled. Run word-problems-check.js after every change.
   Labels (the check script lists the allowed values):
     type  1 one step, told what to do · 2 one step, choose the operation · 3 two steps · 4 several steps or a hidden step · 5 reasoning, working backwards
     needs the app levels a student must have done before seeing it (level ids, e.g. 'N11')
     areas the practice areas it counts for (track ids, e.g. 'NP')
     skel  the maths skeleton, with the context stripped away. Two entries with the same type, needs and skel are the same problem in different clothes.
     ctx   the setting · style whose wording it follows · cur '£', '$', 'both' (picks one at random) or '' (no money) · marks shown by the app, never typed into the question */
const BANK = [];
const T = o => BANK.push(o);
const E = (lvl, i, type, needs, areas, skel, ctx, cur, desc, x = {}) => T({id: `w${lvl}-${i + 1}`, ref: [lvl, i], type, needs, areas, skel, ctx, style: 'plain', cur, desc, ...x});

/* ---------- In the app now (40). needs is a first pass: check each against the generator's numbers when it is next edited. ---------- */
E(1, 0, 1, ['N5'], ['S', 'X'], 'sub-result-unknown', 'shopping', '£', 'money left after spending');
E(1, 1, 1, ['WS'], ['S', 'NW'], 'sub-result-unknown', 'school', '', 'pages left to read');
E(1, 2, 1, ['N5'], ['A', 'X'], 'add-total', 'school', '', 'total of three classes');
E(1, 3, 1, ['WA'], ['A', 'NW'], 'add-total', 'travel', '', 'total distance walked');
E(1, 4, 2, ['N5'], ['S', 'X'], 'compare-difference', 'people', '', 'difference in heights');
E(1, 5, 1, ['N13'], ['NN'], 'neg-rise-from-negative', 'nature', '', 'temperature rising from a negative');
E(2, 0, 1, ['N21'], ['M'], 'mult-equal-groups', 'shopping', '', 'boxes of pencils');
E(2, 1, 1, ['N21'], ['M'], 'mult-price', 'leisure', '£', 'cost of several tickets');
E(2, 2, 1, ['KX'], ['D'], 'div-sharing', 'food', '', 'sharing sweets equally');
E(2, 3, 1, ['WM3'], ['M'], 'mult-array', 'school', '', 'rows of chairs');
E(2, 4, 1, ['N21'], ['M'], 'mult-rate', 'work', '£', 'hourly pay');
E(2, 5, 1, ['WD1'], ['D'], 'div-grouping', 'food', '', 'packing eggs into boxes of 6');
E(3, 0, 3, ['M8', 'N5'], ['M', 'S'], 'mult-then-sub', 'shopping', '£', 'buying several items and getting change');
E(3, 1, 3, ['N5'], ['A', 'S', 'X'], 'sub-then-add', 'travel', '', 'bus passengers getting off and on');
E(3, 2, 3, ['M12', 'N5'], ['M', 'S', 'NM'], 'mult-then-sub', 'shopping', '£', 'saving weekly then spending');
E(3, 3, 2, ['WD1'], ['D', 'NW'], 'div-remainder-round-up', 'travel', '', 'how many minibuses');
E(3, 4, 3, ['M12', 'N5'], ['M', 'A', 'NM'], 'two-products-add', 'school', '', 'two kinds of packs');
E(3, 5, 3, ['M12', 'N5'], ['M', 'A', 'NM'], 'two-products-add', 'leisure', '£', 'cinema tickets for adults and children');
E(3, 6, 1, ['WM4'], ['NW'], 'mult-array', 'sport', '', 'long multiplication: stadium seats');
E(4, 0, 1, ['F4'], ['FF'], 'frac-of-amount', 'school', '', 'fraction of a group of students');
E(4, 1, 1, ['F8'], ['FP'], 'pct-of-amount', 'shopping', '£', 'size of a percentage discount');
E(4, 2, 1, ['F17'], ['FP', 'FE'], 'amount-as-pct', 'school', '', 'test score as a percentage');
E(4, 3, 1, ['F4'], ['FF'], 'frac-of-amount', 'food', '', 'fraction of a bag of flour');
E(4, 4, 1, ['F8'], ['FP'], 'pct-of-amount', 'leisure', '', 'percentage of seats sold');
E(4, 5, 1, ['F15'], ['FD'], 'dec-sub-result-unknown', 'measures', '', 'cutting a length');
E(4, 6, 1, ['WD2'], ['NW', 'FD'], 'div-sharing-decimal', 'food', '£', 'sharing a bill equally');
E(5, 0, 3, ['F18'], ['FP'], 'pct-decrease', 'shopping', '£', 'sale price after a discount');
E(5, 1, 3, ['F4'], ['FF'], 'frac-of-then-rest', 'school', '', 'fraction are girls, find the boys');
E(5, 2, 3, ['KX'], ['D', 'M'], 'ratio-share-total', 'people', '£', 'sharing money in a ratio', {topic: 'ratio'});
E(5, 3, 4, ['F18', 'F16'], ['FP', 'FD'], 'pct-increase-then-mult', 'work', '£', 'pay rise then pay for some hours');
E(5, 4, 4, ['F1', 'N5'], ['FF'], 'two-fracs-of-then-rest', 'shopping', '£', 'two fractions spent, how much left');
E(5, 5, 3, ['KX'], ['D', 'M'], 'unitary-scale', 'food', '', 'scaling a recipe', {topic: 'ratio'});
E(5, 6, 3, ['KX'], ['D', 'M'], 'unitary-scale', 'travel', '', 'same speed, different time', {topic: 'ratio'});
E(5, 7, 3, ['NX1'], ['NX'], 'power-then-mult', 'nature', '', 'repeated doubling');
E(6, 0, 5, ['F20'], ['FP'], 'pct-reverse', 'shopping', '£', 'original price before a sale');
E(6, 1, 5, ['F8'], ['FP'], 'compare-two-offers', 'shopping', '£', 'percentage off against money off');
E(6, 2, 4, ['F8'], ['FP'], 'simple-interest', 'money', '£', 'simple interest over several years');
E(6, 3, 4, ['F4', 'F8'], ['FF', 'FP'], 'frac-then-pct-of-rest', 'school', '', 'fraction, then percentage of the rest');
E(6, 4, 4, ['KX'], ['D', 'M'], 'ratio-share-difference', 'people', '£', 'ratio with a known difference', {topic: 'ratio'});
E(6, 5, 3, ['F18'], ['FP'], 'pct-increase-then-decrease', 'shopping', '£', 'increase then decrease');

/* ---------- PILOT AREA: Place value, rounding and estimating (NP). 12 slots: all written. ---------- */
T({id: 'np-1a', type: 1, needs: ['N11'], areas: ['NP'], skel: 'convert-large-to-small', ctx: 'measures', style: 'plain', cur: '', marks: 1,
  desc: 'metric conversion, larger unit to smaller',
  gen: () => {
    const [thing, big, small, k] = pick([['A footpath is', 'km', 'm', 1000], ['A fence is', 'm', 'cm', 100], ['A parcel weighs', 'kg', 'g', 1000], ['A rope is', 'm', 'cm', 100]]);
    let m = ri(12, 98); if (m % 10 === 0) m++;
    const x = nstr(m / 10), ans = m * k / 10;
    return W(`${thing} ${x} ${big}${big === 'kg' ? '' : ' long'}. Work out ${big === 'kg' ? 'its mass' : 'its length'} in ${small}.`, ans, [`1 ${big} = ${k} ${small}`, `${x} × ${k} = ${ans} ${small}`], {suf: ' ' + small});
  }});
T({id: 'np-1b', type: 1, needs: ['N16'], areas: ['NP'], skel: 'round-to-nearest', ctx: 'sport', style: 'cam', cur: '', marks: 1,
  desc: 'round a 4- or 5-digit whole number to the nearest 10, 100 or 1000',
  gen: () => {
    const c = v => v >= 10000 ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : String(v);
    const [place, word, digitName] = pick([[10, 'ten', 'units'], [100, 'hundred', 'tens'], [1000, 'thousand', 'hundreds']]);
    const want5 = Math.random() < .3;                       // a 5 in the deciding place about 3 runs in 10, so rounding up from 5 appears
    for (;;) {
      const n = ri(1000, 99999), d = Math.floor(n / (place / 10)) % 10;
      if (n % place === 0 || (d === 5) !== want5) continue;
      const ans = Math.floor((n + place / 2) / place) * place;
      const s = pick([`The attendance at a football match was ${c(n)}.`, `${c(n)} spectators watched a rugby match.`, `A marathon had ${c(n)} runners.`,
        `A cricket ground held a crowd of ${c(n)}.`, `A swimming pool had ${c(n)} visitors last year.`, `A cycle race is ${c(n)} metres long.`, `A stadium sold ${c(n)} tickets for a final.`]);
      return W(`${s} Write this number correct to the nearest ${word}.`, ans,
        [`Look at the ${digitName} digit: ${d}`, d >= 5 ? `${d} is 5 or more, so round up` : `${d} is less than 5, so round down`, `${c(n)} to the nearest ${word} is ${c(ans)}`]);
    }
  }});
T({id: 'np-1c', type: 1, needs: ['N11'], areas: ['NP'], skel: 'div-by-10-100-1000', ctx: 'shopping', style: 'plain', cur: 'both', marks: 1,
  desc: 'cost of one from the cost of 10, 100 or 1000 identical items',
  gen: () => {
    const cu = cur2(), name = nm(), k = pick([10, 100, 1000]);
    const items = {
      10: [['pen', 'pens', 20, 150], ['notebook', 'notebooks', 60, 250], ['ruler', 'rulers', 30, 120], ['cupcake', 'cupcakes', 80, 250], ['birthday card', 'birthday cards', 90, 250]],
      100: [['sticker', 'stickers', 5, 40], ['balloon', 'balloons', 8, 35], ['paper cup', 'paper cups', 4, 20], ['pencil', 'pencils', 10, 50]],
      1000: [['sticker', 'stickers', 3, 9], ['bead', 'beads', 2, 8], ['plastic cup', 'plastic cups', 3, 9], ['balloon', 'balloons', 5, 12]]}[k];
    const [sg, pl, lo, hi] = pick(items), u = ri(lo, hi), total = u * k / 100, one = u / 100;
    const q = pick([`${name} buys ${k} identical ${pl} for ${mon(total, cu)}. Work out the cost of one ${sg}.`,
      `${k} ${pl} cost ${mon(total, cu)}. Each ${sg} costs the same. Work out the cost of one ${sg}.`,
      `A shop sells ${k} identical ${pl} for ${mon(total, cu)}. Calculate the cost of one ${sg}.`]);
    return W(q, one, [`Divide the total by ${k}`, `${mon(total, cu)} ÷ ${k} = ${mon(one, cu)}`], {pre: cu});
  }});
T({id: 'np-2a', type: 2, needs: ['N11'], areas: ['NP'], skel: 'convert-choose-direction', ctx: 'measures', style: 'plain', cur: '', marks: 1,
  desc: 'metric conversion where the student chooses to multiply or divide',
  gen: () => {
    const P = [
      {big: 'km', small: 'm', bw: 'kilometres', sw: 'metres', k: 1000, what: 'length', lo: 5, hi: 95, slo: 300, shi: 9800, say: (v, u) => pick(['A footpath is', 'A cycle route is', 'A canal path is']) + ` ${v} ${u} long.`},
      {big: 'm', small: 'cm', bw: 'metres', sw: 'centimetres', k: 100, what: 'length', lo: 12, hi: 98, slo: 120, shi: 980, say: (v, u) => pick(['A rope is', 'A fence panel is', 'A shelf is']) + ` ${v} ${u} long.`},
      {big: 'kg', small: 'g', bw: 'kilograms', sw: 'grams', k: 1000, what: 'mass', lo: 2, hi: 99, slo: 200, shi: 9900, say: (v, u) => pick(['A bag of flour has a mass of', 'A parcel has a mass of', 'A bag of potatoes has a mass of']) + ` ${v} ${u}.`},
      {big: 'litres', small: 'ml', bw: 'litres', sw: 'millilitres', k: 1000, what: 'volume', lo: 3, hi: 45, slo: 250, shi: 4500, say: (v, u) => pick(['A bottle holds', 'A bucket holds', 'A jug holds']) + ` ${v} ${u}.`}];
    const p = pick(P), up = Math.random() < .5;
    if (up) {
      let m = ri(p.lo, p.hi); if (m % 10 === 0) m++;
      const x = nstr(m / 10), ans = m * p.k / 10;
      return W(`${p.say(x, p.big)} Write this ${p.what} in ${p.sw}.`, ans, [`1 ${p.big === 'litres' ? 'litre' : p.big} = ${p.k} ${p.small}`, `Changing to a smaller unit, so multiply`, `${x} × ${p.k} = ${ans} ${p.small}`], {suf: ' ' + p.small});
    }
    let v = ri(p.slo, p.shi); if (v % 10 === 0) v++;
    const ans = v / p.k;
    return W(`${p.say(v, p.small)} Write this ${p.what} in ${p.bw}.`, ans, [`1 ${p.big === 'litres' ? 'litre' : p.big} = ${p.k} ${p.small}`, `Changing to a bigger unit, so divide`, `${v} ÷ ${p.k} = ${nstr(ans)} ${p.big}`], {suf: ' ' + p.big});
  }});
T({id: 'np-2b', type: 2, needs: ['N11'], areas: ['NP'], skel: 'one-from-many-or-many-from-one', ctx: 'school', style: 'plain', cur: '', marks: 1,
  desc: 'size of 10, 100 or 1000 identical objects, or of one object, with decimals',
  gen: () => {
    const O = [
      {u: 'cm', ones: [0.4, 0.5, 0.6, 0.7, 0.8, 0.9], ks: [10, 100],
        A: (x, k) => `Each exercise book is ${x} cm thick. ${k} exercise books are stacked in a pile. Work out the height of the pile in cm.`,
        B: (s, k) => `A pile of ${k} identical exercise books is ${s} cm high. Work out the thickness of one book in cm.`},
      {u: 'cm', ones: [0.008, 0.009, 0.01, 0.011, 0.012], ks: [100, 1000],
        A: (x, k) => `Each sheet of paper is ${x} cm thick. ${k} sheets are stacked in a pile. Work out the height of the pile in cm.`,
        B: (s, k) => `A pile of ${k} identical sheets of paper is ${s} cm high. Work out the thickness of one sheet in cm.`},
      {u: 'cm', ones: [0.15, 0.17, 0.18, 0.2, 0.23, 0.25], ks: [10, 100],
        A: (x, k) => `Each coin is ${x} cm thick. ${k} coins are stacked in a pile. Work out the height of the pile in cm.`,
        B: (s, k) => `A pile of ${k} identical coins is ${s} cm high. Work out the thickness of one coin in cm.`},
      {u: 'cm', ones: [1.8, 2.1, 2.4, 2.7, 3.2, 3.5], ks: [10, 100],
        A: (x, k) => `Each textbook is ${x} cm thick. ${k} textbooks are put side by side on a shelf. Work out the length of shelf they take up, in cm.`,
        B: (s, k) => `${k} identical textbooks take up ${s} cm of shelf. Work out the thickness of one textbook in cm.`},
      {u: 'm', ones: [0.2, 0.25, 0.3, 0.4, 0.45, 0.6], ks: [10, 100],
        A: (x, k) => `Each floor tile is ${x} m wide. ${k} tiles are laid in a straight line. Work out the length of the line in m.`,
        B: (s, k) => `${k} identical floor tiles are laid in a straight line. The line is ${s} m long. Work out the width of one tile in m.`}];
    const o = pick(O), k = pick(o.ks), x = pick(o.ones), tot = +nstr(x * k);
    if (Math.random() < .5) return W(o.A(nstr(x), k), tot, [`${k} of them, so multiply by ${k}`, `${nstr(x)} × ${k} = ${nstr(tot)} ${o.u}`], {suf: ' ' + o.u});
    return W(o.B(nstr(tot), k), x, [`${k} of them, so divide by ${k} to find one`, `${nstr(tot)} ÷ ${k} = ${nstr(x)} ${o.u}`], {suf: ' ' + o.u});
  }});
T({id: 'np-3a', type: 3, needs: ['NE'], areas: ['NP'], skel: 'estimate-product', ctx: 'leisure', style: 'edexcel', cur: '£', marks: 2,
  desc: 'estimate the total cost of tickets by rounding to 1 significant figure',
  gen: () => {
    const r1 = v => Number(v.toPrecision(1)), ok = v => v % 10 !== 0 && v % 5 !== 0;
    const [place, lo, hi] = pick([['a theme park', 22, 49], ['the theatre', 28, 68], ['a concert', 32, 79], ['the cinema', 11, 19], ['a swimming gala', 12, 19], ['a science museum', 11, 29]]);
    let n, p;
    do { n = Math.random() < .45 ? ri(110, 490) : ri(12, 98); } while (!ok(n));
    do { p = ri(lo, hi); } while (!ok(p));
    const est = r1(n) * r1(p), name = nm();
    return W(`${name} is organising a trip to ${place} for ${n} people. Each ticket costs £${p}. By rounding each number to 1 significant figure, estimate the total cost of the tickets.`, est,
      [`${n} ≈ ${r1(n)} and ${p} ≈ ${r1(p)}`, `${r1(n)} × ${r1(p)} = £${est}`], {pre: '£'});
  }});
T({id: 'np-3b', type: 3, needs: ['WA', 'N16'], areas: ['NP', 'NW'], skel: 'add-then-round', ctx: 'sport', style: 'cam', cur: '', marks: 2,
  desc: 'add two or three attendances, then round the total to the nearest hundred or thousand',
  gen: () => {
    const c = v => v >= 10000 ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : String(v);
    const [place, word, digitName] = pick([[100, 'hundred', 'tens'], [1000, 'thousand', 'hundreds']]);
    for (;;) {
      const cnt = pick([2, 3]), xs = Array.from({length: cnt}, () => ri(1000, 6999)), tot = xs.reduce((a, b) => a + b, 0);
      if (tot % place === 0) continue;
      const ans = Math.floor((tot + place / 2) / place) * place, d = Math.floor(tot / (place / 10)) % 10;
      const list = cnt === 2 ? `${xs[0]} and ${xs[1]}` : `${xs[0]}, ${xs[1]} and ${xs[2]}`, w = cnt === 2 ? 'two' : 'three';
      const [intro, noun] = pick([[`The attendances at ${w} football matches were ${list}.`, 'attendance'], [`A tennis tournament had ${list} visitors on ${w} days.`, 'number of visitors'],
        [`A cricket ground had crowds of ${list} over ${w} matches.`, 'attendance'], [`A swimming pool had ${list} visitors in ${w} weeks.`, 'number of visitors']]);
      return W(`${intro} Work out the total ${noun}. Give your answer correct to the nearest ${word}.`, ans,
        [`${xs.join(' + ')} = ${c(tot)}`, `The ${digitName} digit is ${d}, so ${d >= 5 ? 'round up' : 'round down'}`, `${c(tot)} to the nearest ${word} is ${c(ans)}`]);
    }
  }});
T({id: 'np-3c', type: 3, needs: ['N11', 'N5'], areas: ['NP', 'X'], skel: 'convert-then-subtract', ctx: 'measures', style: 'plain', cur: '', marks: 2,
  desc: 'length in metres, a number of centimetres cut off, centimetres left',
  gen: () => {
    const name = nm(), [obj, mat] = pick([['a roll of ribbon', 'ribbon'], ['a plank of wood', 'wood'], ['a ball of string', 'string'], ['a length of rope', 'rope'], ['a piece of cloth', 'cloth']]);
    let m = ri(12, 59); if (m % 10 === 0) m++;
    const x = nstr(m / 10), cm = m * 10, cut = ri(10, 95);
    const q = Math.random() < .5 ? `${name} has ${obj} that is ${x} m long. ${name} cuts off ${cut} cm. How many centimetres of ${mat} are left?`
      : `${name} cuts ${cut} cm from ${obj} that is ${x} m long. How many centimetres of ${mat} are left?`;
    return W(q, cm - cut, [`${x} m = ${cm} cm`, `${cm} − ${cut} = ${cm - cut} cm`], {suf: ' cm'});
  }});
T({id: 'np-4a', type: 4, needs: ['NE'], areas: ['NP'], skel: 'estimate-two-products-add', ctx: 'school', style: 'cam', cur: '$', marks: 3,
  desc: 'estimate the total cost of two kinds of item by rounding to 1 significant figure',
  gen: () => {
    const r1 = v => Number(v.toPrecision(1)), ok = v => v % 10 !== 0 && v % 5 !== 0;
    const [a, b] = shuf([['calculators', 11, 29], ['textbooks', 18, 48], ['art kits', 12, 39], ['dictionaries', 13, 28], ['football shirts', 14, 38], ['pairs of safety goggles', 11, 19]]).slice(0, 2);
    const qty = () => { let v; do { v = Math.random() < .25 ? ri(110, 490) : ri(12, 98); } while (!ok(v)); return v; };
    const price = it => { let v; do { v = ri(it[1], it[2]); } while (!ok(v)); return v; };
    const n1 = qty(), n2 = qty(), p1 = price(a), p2 = price(b);
    const e1 = r1(n1) * r1(p1), e2 = r1(n2) * r1(p2), est = e1 + e2;
    return W(`${pick(['A school buys', 'A school orders', 'A school club buys'])} ${n1} ${a[0]} at $${p1} each and ${n2} ${b[0]} at $${p2} each. By rounding each number to 1 significant figure, estimate the total cost.`, est,
      [`${n1} ≈ ${r1(n1)}, ${p1} ≈ ${r1(p1)}, ${n2} ≈ ${r1(n2)}, ${p2} ≈ ${r1(p2)}`, `${r1(n1)} × ${r1(p1)} = $${e1}`, `${r1(n2)} × ${r1(p2)} = $${e2}`, `$${e1} + $${e2} = $${est}`], {pre: '$'});
  }});
T({id: 'np-4b', type: 4, needs: ['N11', 'M12'], areas: ['NP', 'M'], skel: 'mult-then-convert', ctx: 'sport', style: 'plain', cur: '', marks: 2,
  desc: 'repeated amount in a small unit, answer asked in the larger unit',
  gen: () => {
    const name = nm(), kind = pick(['lap', 'cup', 'meal']);
    if (kind === 'lap') {
      const n = ri(3, 12), size = pick([250, 300, 400]), [v, track] = pick([['runs', 'running track'], ['cycles', 'cycle track']]), tot = n * size;
      return W(`${name} ${v} ${n} laps of a ${size} m ${track}. How far does ${name} go, in kilometres?`, tot / 1000, [`${n} × ${size} = ${tot} m`, `${tot} ÷ 1000 = ${nstr(tot / 1000)} km`], {suf: ' km'});
    }
    if (kind === 'cup') {
      const n = ri(3, 12), size = pick([200, 250, 330]), tot = n * size;
      return W(`${name} fills ${n} cups with sports drink. Each cup holds ${size} ml. How much sports drink is used, in litres?`, tot / 1000, [`${n} × ${size} = ${tot} ml`, `${tot} ÷ 1000 = ${nstr(tot / 1000)} litres`], {suf: ' litres'});
    }
    const n = ri(5, 12), size = pick([120, 150, 200, 250]), tot = n * size;
    return W(`${name} cooks ${size} g of pasta for each of ${n} players. How much pasta is needed, in kilograms?`, tot / 1000, [`${n} × ${size} = ${tot} g`, `${tot} ÷ 1000 = ${nstr(tot / 1000)} kg`], {suf: ' kg'});
  }});
T({id: 'np-5a', type: 5, needs: ['NE'], areas: ['NP'], skel: 'estimate-is-it-enough', ctx: 'leisure', style: 'aqa', cur: '£', marks: 3,
  desc: 'use an estimate to decide whether there is enough money',
  gen: () => {
    const n5 = () => pick([1, 2, 3, 4, 6, 7, 8, 9]), r1 = v => Number(v.toPrecision(1));
    for (;;) {
      const name = nm(), n = ri(1, 4) * 10 + n5(), p = ri(1, 6) * 10 + n5(), est = r1(n) * r1(p), enough = Math.random() < .5;
      const gap = r1(est * pick([.2, .25, .3])), B = enough ? est + gap : est - gap;
      if ((n * p <= B) !== enough) continue;      // the exact cost must lead to the same decision as the estimate
      return W(`${name} has £${B} to spend on a school trip. ${name} needs ${n} tickets at £${p} each. By rounding each number to 1 significant figure, estimate the total cost. Does ${name} have enough money?`, est,
        [`${n} is about ${r1(n)} and ${p} is about ${r1(p)}`, `${r1(n)} × ${r1(p)} = £${est}`, `£${est} is ${enough ? 'less' : 'more'} than £${B}, so ${enough ? 'yes' : 'no'}`], {pre: '£', pick: {opts: ['Yes', 'No'], a: enough ? 'Yes' : 'No'}});
    }
  }});
T({id: 'np-5b', type: 5, needs: ['N16'], areas: ['NP'], skel: 'rounding-reverse-smallest', ctx: 'leisure', style: 'cam', cur: '', marks: 1,
  desc: 'smallest or largest whole number that rounds to a given value',
  gen: () => {
    const c = v => v >= 10000 ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : String(v);
    const [place, word] = pick([[10, 'ten'], [100, 'hundred'], [1000, 'thousand']]), h = place / 2;
    const v = place * (place === 10 ? ri(30, 990) : place === 100 ? ri(15, 99) : ri(3, 49)), small = Math.random() < .5;
    const [s, noun] = pick([['The number of people at a concert was', 'people'], ['The number of visitors to a fun fair was', 'visitors'], ['The number of runners in a fun run was', 'runners'],
      ['The number of fans at a festival was', 'fans'], ['The number of visitors to a theme park was', 'visitors']]);
    const q = `${s} ${c(v)}, correct to the nearest ${word}. Write down the ${small ? 'smallest' : 'largest'} possible number of ${noun}.`;
    if (small) return W(q, v - h, [`Half of ${place} is ${h}`, `${c(v)} − ${h} = ${c(v - h)}`, `${c(v - h)} rounds up to ${c(v)}, so the smallest is ${c(v - h)}`]);
    return W(q, v + h - 1, [`Half of ${place} is ${h}`, `${c(v)} + ${h} = ${c(v + h)}`, `${c(v + h)} rounds up to ${c(v + place)}, so the largest is ${c(v + h - 1)}`]);
  }});

if (typeof module !== 'undefined') module.exports = BANK;
