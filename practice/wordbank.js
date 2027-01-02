/* The word and exam question bank for Maths Practice. Made by wordbank/join.js: don't edit this file, edit the batches in wordbank/
   and join again. Loaded by practice/index.html; if it is missing, the word problems fall back to the 40 inside the app. */
window.MP_WORDS = ({ri, pick, shuf, gcd, nstr, F, fs, sup, NAMES, nm, two, mon, cur2, to1dp, to3sf, clear1dp, clear3sf, full, miss, W, P}) => {
const BANK = [], PATCH = [], T = e => BANK.push(e), X = (id, o) => PATCH.push([id, o]);
// word-problems-bank.js
(() => {
const E = (lvl, i, type, needs, areas, skel, ctx, cur, desc, x = {}) => T({id: `w${lvl}-${i + 1}`, ref: [lvl, i], type, needs, areas, skel, ctx, style: 'plain', cur, desc, ...x});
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
    const want5 = Math.random() < .3;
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
      if ((n * p <= B) !== enough) continue;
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

})();
// wp-batch-0-one-each.js
(() => {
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
T({id: 'one-gc-3a', type: 3, needs: ['CI5', 'N11'], areas: ['GC'], skel: 'wheel-turns-distance', ctx: 'travel', style: 'edexcel', cur: '', marks: 3, tw: ['convert'],
  desc: 'a wheel of known diameter (or radius) turns a number of times: how far it travels, in metres, in terms of π (non-calculator since 31 Dec 2026, Matt: at level 4 with a calculator it was not the same kind of question as the others there)',
  gen: () => {
    for (;;) {
      const [w, lo, hi] = pick([['The wheel of a bike', 50, 70], ['The wheel of a wheelchair', 55, 65], ['The wheel of a scooter', 16, 24], ['The wheel of a pram', 18, 30], ['The wheel of a shopping trolley', 10, 16], ['The wheel of a wheelbarrow', 30, 42]]);
      const d = 2 * ri(Math.ceil(lo / 2), Math.floor(hi / 2)), r = d / 2, byR = Math.random() < .35, n = pick([10, 20, 25, 50, 100, 200]), k = d * n / 100;
      if (!Number.isInteger(k) || byR && k % 2) continue;
      return W(`${w} has a ${byR ? 'radius' : 'diameter'} of ${byR ? r : d} cm. The wheel makes ${n} complete turns without slipping. Work out how far it travels. Give your answer in metres, in terms of π.`, k,
        [...(byR ? [`Diameter: 2 × ${r} = ${d} cm`] : []), `One turn is the circumference: π × ${d} = ${d}π cm`, `${n} turns: ${d} × ${n} = ${d * n}, so ${d * n}π cm`, `÷ 100 = ${nstr(k)}π m`],
        {suf: 'π m', fig: {shape: {k: 'circle', r, show: byR ? 'r' : 'd', lab: byR ? {r: `${r} cm`} : {d: `${d} cm`}}},
          wrongs: miss(k, [[nstr(byR ? k / 2 : 2 * k), byR ? 'Circumference is π × diameter. You were given the radius.' : 'You were given the diameter, so don\'t double it: circumference is π × diameter.'], [String(d * n), 'That is in centimetres. Change it to metres.'], [nstr(d * n / 10), 'There are 100 cm in a metre.'], [nstr(r * r * n / 100), 'That uses the area. The wheel rolls along its edge, so use the circumference.']])});
    }
  }});
T({id: 'one-gy-4a', type: 4, needs: ['PY2'], areas: ['GY'], skel: 'two-legs-then-straight-back-total', ctx: 'travel', style: 'cam', cur: '', marks: 4, calc: true,
  desc: 'two legs at right angles, then straight back to the start: the total distance',
  gen: () => {
    for (;;) {
      const [who, from, go, u, lens] = pick([['A boat', 'harbour', 'sails', 'km', () => ri(6, 36) / 2], ['A drone', 'base', 'flies', 'm', () => ri(6, 45) * 20], ['A walker', 'campsite', 'walks', 'km', () => ri(4, 14) / 2], ['A helicopter', 'airfield', 'flies', 'km', () => ri(12, 90)], ['A robot lawnmower', 'charging point', 'drives', 'm', () => ri(5, 38)]]);
      const a = lens(), b = lens(), h = Math.hypot(a, b), v = a + b + h;
      if (a === b || Math.min(a, b) / Math.max(a, b) < .35 || Math.abs(h - Math.round(h * 2) / 2) < 1e-6 || !clear3sf(v)) continue;
      const up = Math.random() < .5 ? 1 : -1, right = Math.random() < .5 ? 1 : -1, first = Math.random() < .5, V_ = `${b} ${u} due ${up > 0 ? 'north' : 'south'}`, H_ = `${a} ${u} due ${right > 0 ? 'east' : 'west'}`;
      const sx = first ? right : -right, sy = first ? -up : up;
      return W(`${who} leaves ${/^A robot|^A drone/.test(who) ? "its" : "a"}${from === "airfield" ? "n" : ""} ${from}, ${go} ${first ? V_ : H_}, then ${first ? H_ : V_}, then goes straight back to the ${from}. Work out the total length of the journey. Give your answer correct to 3 significant figures.`, to3sf(v),
        ['The last part is the hypotenuse of a right-angled triangle', `x² = ${a}² + ${b}² = ${nstr(a * a + b * b)}`, `x = √${nstr(a * a + b * b)} = ${full(h)}`, `${a} + ${b} + ${full(h)} = ${full(v)}`, `= ${to3sf(v)} ${u} (3 s.f.)`],
        {suf: ' ' + u, sf3: v, sol: {shape: {k: 'rt', a, b, rot: sy > 0 ? 0 : 180, flip: sy > 0 ? sx < 0 : sx > 0, lab: {s0: `${a} ${u}`, s1: 'x', s2: `${b} ${u}`}}},
          wrongs: miss(to3sf(v), [[to3sf(h), 'That is only the last part of the journey. The question asks for all of it.'], [to3sf(a + b + a * a + b * b), 'Adding the squares gives x². Take the square root.'], [nstr(a + b), 'That leaves out the way back.'], [to3sf(a + b + Math.sqrt(Math.abs(a * a - b * b))), 'The way back is the longest side, so add the squares.']])});
    }
  }});
var onQ = {
  parallelogram: [[[0, 0], [5, 0], [7, 3], [2, 3]], [['Its opposite sides are parallel, but it has no lines of symmetry.', 'Opposite sides parallel: a parallelogram, rhombus, rectangle or square', 'No lines of symmetry leaves only the parallelogram'], ['It has rotational symmetry of order 2, but no lines of symmetry.', 'A rectangle and a rhombus also have order 2, but they have two lines of symmetry', 'So it is a parallelogram']]],
  rhombus: [[[0, 0], [5, 0], [8, 4], [3, 4]], [['All four sides are equal, but it has no right angles.', 'Four equal sides: a square or a rhombus', 'No right angles, so it is a rhombus'], ['Its diagonals cross at right angles, and it has exactly two lines of symmetry.', 'Diagonals that cross at right angles: a square, rhombus or kite', 'A square has four lines of symmetry and a kite has one, so it is a rhombus']]],
  kite: [[[3, 0], [6, 4], [3, 6], [0, 4]], [['It has two pairs of equal sides, but no parallel sides.', 'No parallel sides: a kite, or a shape with no special name', 'Two pairs of equal sides, next to each other, so it is a kite'], ['One of its diagonals is a line of symmetry. The other is not.', 'A diagonal is a line of symmetry in a square, a rhombus or a kite', 'In a square and a rhombus both diagonals are, so it is a kite']]],
  trapezium: [[[0, 0], [7, 0], [5, 3], [1, 3]], [['It has exactly one pair of parallel sides.', 'Parallelograms, rhombuses, rectangles and squares have two pairs. A kite has none', 'One pair, so it is a trapezium'], ['Two of its sides are parallel. The other two are not.', 'So it has just one pair of parallel sides', 'That makes it a trapezium']]],
  rectangle: [[[0, 0], [7, 0], [7, 4], [0, 4]], [['All its angles are equal, but its sides are not all equal.', 'Four equal angles are 90° each: a rectangle or a square', 'The sides are not all equal, so it is a rectangle'], ['Its diagonals are equal, and it has exactly two lines of symmetry.', 'Equal diagonals and two lines of symmetry: a rectangle', 'A square also has equal diagonals, but four lines of symmetry']]],
  square: [[[0, 0], [5, 0], [5, 5], [0, 5]], [['It has four lines of symmetry.', 'A rectangle and a rhombus have two lines of symmetry, and a kite has one', 'Four lines of symmetry, so it is a square'], ['It has rotational symmetry of order 4.', 'It fits onto itself four times in a full turn, so its sides and angles are all equal', 'So it is a square']]]};
var onNo = {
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
var onIn = P_ => P_.every(p => Math.abs(p[0]) <= 5 && Math.abs(p[1]) <= 5), onM = v => String(v).replace('-', '−'), onP = p => `(${onM(p[0])}, ${onM(p[1])})`;
T({id: 'one-gt-4a', type: 4, needs: ['TF3', 'TF10'], areas: ['GT'], skel: 'reflect-a-corner-then-describe-fully', ctx: 'school', style: 'cam', cur: '', marks: 5,
  desc: 'a triangle on a grid: where a corner goes in a reflection, then describe fully a rotation or an enlargement',
  gen: () => {
    for (;;) {
      const rot = Math.random() < .6, [p, q_] = rot ? pick([[1, 2], [1, 3], [2, 3], [2, 1], [3, 1], [3, 2]]) : pick([[1, 2], [2, 1], [1, 3], [3, 1]]), sx = pick([1, -1]), sy = pick([1, -1]), A = [ri(-5, 5), ri(-5, 5)];
      const P_ = [A, [A[0] + p * sx, A[1]], [A[0], A[1] + q_ * sy]], c = [ri(-3, 3), ri(-3, 3)], cw = Math.random() < .5, k = 2;
      const f = ([x, y]) => { const u = x - c[0], v = y - c[1]; return rot ? (cw ? [c[0] + v, c[1] - u] : [c[0] - v, c[1] + u]) : [c[0] + k * u, c[1] + k * v]; };
      const I = P_.map(f), box = S => [0, 1].map(i => [Math.min(...S.map(t => t[i])), Math.max(...S.map(t => t[i]))]), [X1, Y1] = box(P_), [X2, Y2] = box(I);
      if (!onIn(P_) || !onIn(I) || !(X1[1] < X2[0] || X2[1] < X1[0] || Y1[1] < Y2[0] || Y2[1] < Y1[0])) continue;
      if (P_.some(t => t[0] === c[0] && t[1] === c[1] || I.some(u => Math.max(Math.abs(t[0] - u[0]), Math.abs(t[1] - u[1])) < 2))) continue;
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
T({id: 'one-sa-4a', type: 4, needs: ['AV2', 'AV10'], areas: ['SA'], skel: 'median-range-then-compare', ctx: 'people', style: 'cam', cur: '', marks: 5,
  desc: 'one group as a list, the other as its median and range: find both for the list, then compare the groups',
  gen: () => {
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
})();
// wp-batch-2-negatives.js
(() => {
var COLD = ['Oslo', 'Moscow', 'Helsinki', 'Toronto', 'Winnipeg', 'Edinburgh', 'Reykjavik', 'Chicago', 'Warsaw', 'Beijing', 'Calgary'], WARM = ['Rome', 'Cairo', 'Madrid', 'Sydney'];
var cityFor = (t, not) => { let c; do { c = pick(t < 0 ? COLD : COLD.concat(WARM)); } while (c === not); return c; };
T({id: 'nn-1a', type: 1, needs: ['N13'], areas: ['NN'], skel: 'neg-fall-through-zero', ctx: 'nature', style: 'plain', cur: '', marks: 1, neg: true,
  desc: 'evening temperature falls overnight to below zero',
  gen: () => {
    const t = ri(1, 9), f = t + ri(1, 9), ans = t - f, city = pick(COLD);
    return W(pick([`At 10 pm the temperature in ${city} was ${t}°C. Overnight it fell by ${f} degrees. Work out the temperature in the morning.`,
      `The temperature in ${city} was ${t}°C in the evening. It fell by ${f} degrees overnight. Work out the temperature in the morning.`]), ans,
      [`${t} − ${t} = 0, and ${f - t} more to fall`, `${t} − ${f} = −${f - t}`], {suf: '°C'});
  }});
T({id: 'nn-1b', type: 1, needs: ['N13'], areas: ['NN'], skel: 'neg-floors-up-or-down', ctx: 'building', style: 'cam', cur: '', marks: 1, neg: true,
  desc: 'lift moves up from a basement floor or down past the ground floor',
  gen: () => {
    const n = v => v < 0 ? '−' + (-v) : String(v);
    const intro = 'A building has basement floors −1, −2 and −3. The ground floor is floor 0.';
    if (Math.random() < .5) {
      let s, u; do { s = ri(1, 3); u = ri(1, 6); } while (u === s);
      return W(`${intro} A lift is on floor ${n(-s)}. It goes up ${u} floor${u > 1 ? 's' : ''}. Which floor is the lift on now?`, u - s, [`Start at ${n(-s)}`, `${n(-s)} + ${u} = ${n(u - s)}`]);
    }
    const f = ri(1, 5), d = f + ri(1, 3);
    return W(`${intro} A lift is on floor ${f}. It goes down ${d} floors. Which floor is the lift on now?`, f - d, [`Start at ${f}`, `${f} − ${d} = ${n(f - d)}`]);
  }});
T({id: 'nn-2a', type: 2, needs: ['N13'], areas: ['NN'], skel: 'neg-difference-between', ctx: 'nature', style: 'cam', cur: '', marks: 1,
  desc: 'difference between two city temperatures, at least one negative',
  gen: () => {
    const n = v => v < 0 ? '−' + (-v) : String(v), p = v => v < 0 ? `(${n(v)})` : String(v);
    let a, b;
    do { a = -ri(1, 15); b = Math.random() < .5 ? ri(1, 20) : -ri(1, 12); } while (a === b);
    const [t1, t2] = Math.random() < .5 ? [a, b] : [b, a], c1 = cityFor(t1), c2 = cityFor(t2, c1), hi = Math.max(a, b), lo = Math.min(a, b), diff = hi - lo;
    return W(`The temperature in ${c1} is ${n(t1)}°C. The temperature in ${c2} is ${n(t2)}°C. Work out the difference between these two temperatures.`, diff,
      [`Higher − lower = ${n(hi)} − ${p(lo)}`, `${n(hi)} + ${-lo} = ${diff}`], {suf: '°C'});
  }});
T({id: 'nn-2b', type: 2, needs: ['N13'], areas: ['NN'], skel: 'neg-start-unknown', ctx: 'money', style: 'plain', cur: 'both', marks: 1,
  desc: 'balance before a payment, when the balance after is negative',
  gen: () => {
    const cu = cur2(), name = nm(), b0 = ri(5, 60), p = b0 + ri(3, 40), owed = p - b0;
    return W(`${name} has a bank balance of −${mon(owed, cu)}. A negative balance means ${name} owes the bank money. A payment of ${mon(p, cu)} has just gone out. What was the balance before the payment?`, b0,
      [`Balance before = balance after + payment`, `−${mon(owed, cu)} + ${mon(p, cu)} = ${mon(b0, cu)}`], {pre: cu});
  }});
T({id: 'nn-2c', type: 2, needs: ['N14'], areas: ['NN'], skel: 'neg-repeated-change-total', ctx: 'science', style: 'plain', cur: '', marks: 1, neg: true,
  desc: 'the same fall repeated several times, written as a negative total',
  gen: () => {
    const k = pick(['freezer', 'tea', 'dive', 'sub']);
    if (k === 'freezer') { const d = ri(2, 6), h = ri(3, 9); return W(`A freezer cools food by ${d}°C every hour. It cools the food for ${h} hours. Write the total change in temperature as a negative number.`, -d * h, [`${h} hours, each a change of −${d}`, `${h} × (−${d}) = −${d * h}`], {suf: '°C'}); }
    if (k === 'tea') { const d = ri(2, 6), m = ri(3, 9); return W(`A cup of tea cools by ${d}°C every minute. It cools for ${m} minutes. Write the total change in temperature as a negative number.`, -d * m, [`${m} minutes, each a change of −${d}`, `${m} × (−${d}) = −${d * m}`], {suf: '°C'}); }
    if (k === 'dive') { const d = ri(2, 6), m = ri(3, 8); return W(`A diver goes down ${d} m every minute. The diver keeps going for ${m} minutes. Write the total change in the diver's height as a negative number.`, -d * m, [`${m} minutes, each a change of −${d}`, `${m} × (−${d}) = −${d * m}`], {suf: ' m'}); }
    const d = pick([10, 20, 25, 30]), m = ri(3, 8);
    return W(`A submarine goes down ${d} m every minute. It keeps going for ${m} minutes. Write the total change in the submarine's height as a negative number.`, -d * m, [`${m} minutes, each a change of −${d}`, `${m} × (−${d}) = −${d * m}`], {suf: ' m'});
  }});
T({id: 'nn-3a', type: 3, needs: ['N13'], areas: ['NN'], skel: 'neg-two-changes', ctx: 'nature', style: 'plain', cur: '', marks: 2, neg: true,
  desc: 'start below zero, rise, then fall: find the final temperature',
  gen: () => {
    const n = v => v < 0 ? '−' + (-v) : String(v);
    let s, r, f, mid, fin;
    do { s = -ri(1, 10); r = ri(2, 12); f = ri(2, 12); mid = s + r; fin = mid - f; } while (fin === 0 || mid === 0);
    const city = pick(COLD);
    return W(`In ${city}, the temperature at 6 am was ${n(s)}°C. By noon it had risen by ${r} degrees. By midnight it had then fallen by ${f} degrees. Work out the temperature at midnight.`, fin,
      [`${n(s)} + ${r} = ${n(mid)}`, `${n(mid)} − ${f} = ${n(fin)}`], {suf: '°C'});
  }});
T({id: 'nn-3b', type: 3, needs: ['N14', 'N13'], areas: ['NN'], skel: 'neg-repeated-fall-from-start', ctx: 'science', style: 'cam', cur: '', marks: 2, neg: true,
  desc: 'a liquid cools by the same amount each minute and ends below zero',
  gen: () => {
    let T0, c, m; do { T0 = ri(4, 25); c = ri(3, 8); m = ri(3, 8); } while (c * m <= T0);
    const liq = pick(['A bottle of water', 'A carton of juice', 'A jug of milk', 'A bowl of soup']), ans = T0 - c * m;
    return W(`${liq} at ${T0}°C is put in a freezer. The temperature falls by ${c}°C every minute. Work out the temperature after ${m} minutes.`, ans,
      [`${m} × ${c} = ${c * m}`, `${T0} − ${c * m} = −${c * m - T0}`], {suf: '°C'});
  }});
T({id: 'nn-3c', type: 3, needs: ['N15', 'M12'], areas: ['NN', 'M'], skel: 'fixed-charge-plus-rate', ctx: 'travel', style: 'cam', cur: '$', marks: 2,
  desc: 'fixed charge plus a charge per unit, multiplication done first',
  gen: () => {
    const [f, r, k, q] = pick([
      () => { const f = ri(2, 6), r = ri(2, 5), k = ri(3, 12); return [f, r, k, `A taxi charges $${f} plus $${r} for each kilometre. Work out the cost of a journey of ${k} kilometres.`]; },
      () => { const f = ri(3, 8), r = ri(3, 6), k = ri(2, 8); return [f, r, k, `Bike hire costs $${f} plus $${r} for each hour. Work out the cost of hiring a bike for ${k} hours.`]; },
      () => { const f = ri(3, 6), r = ri(2, 4), k = ri(3, 10); return [f, r, k, `A go-kart track charges $${f} to enter plus $${r} for each lap. Work out the cost of ${k} laps.`]; }])();
    return W(q, f + r * k, [`${f} + ${r} × ${k}`, `Multiplication first: ${f} + ${r * k}`, `${f} + ${r * k} = $${f + r * k}`], {pre: '$'});
  }});
T({id: 'nn-4a', type: 4, needs: ['N13'], areas: ['NN'], skel: 'neg-two-results-then-difference', ctx: 'nature', style: 'cam', cur: '', marks: 3,
  desc: 'noon and midnight temperatures from a negative 6 am start, then their difference',
  gen: () => {
    const n = v => v < 0 ? '−' + (-v) : String(v), p = v => v < 0 ? `(${n(v)})` : String(v);
    const s = -ri(2, 9), r = ri(4, 14), d = ri(2, 8), noon = s + r, mid = s - d, diff = noon - mid, city = pick(COLD);
    return W(`The temperature in ${city} at 6 am was ${n(s)}°C. By noon it had risen by ${r} degrees. At midnight it was ${d} degrees lower than at 6 am. Work out the difference between the temperature at noon and the temperature at midnight.`, diff,
      [`Noon: ${n(s)} + ${r} = ${n(noon)}`, `Midnight: ${n(s)} − ${d} = ${n(mid)}`, `Difference: ${n(noon)} − ${p(mid)} = ${n(noon)} + ${-mid} = ${diff}`], {suf: '°C'});
  }});
T({id: 'nn-4b', type: 4, needs: ['N15', 'M12'], areas: ['NN', 'M'], skel: 'group-cost-brackets-minus-voucher', ctx: 'leisure', style: 'plain', cur: 'both', marks: 3,
  desc: 'group pays for two things each, then a voucher comes off the total',
  gen: () => {
    const cu = cur2(), [place, w1, w2, ra, rb] = pick([['a climbing wall', 'entry', 'a locker', [6, 14], [1, 3]], ['a football match', 'a ticket', 'a programme', [8, 20], [2, 5]], ['a skate park', 'entry', 'helmet hire', [5, 12], [2, 4]]]);
    const n = ri(3, 12), a = ri(ra[0], ra[1]), b = ri(rb[0], rb[1]), x = a + b, y = n * x, c = ri(2, Math.min(10, y - 1));
    return W(`A group of ${n} friends go to ${place}. Each person pays ${mon(a, cu)} for ${w1} and ${mon(b, cu)} for ${w2}. A voucher takes ${mon(c, cu)} off the total. Work out how much they pay altogether.`, y - c,
      [`${n} × (${a} + ${b}) − ${c}`, `Brackets first: ${a} + ${b} = ${x}`, `${n} × ${x} = ${y}`, `${y} − ${c} = ${mon(y - c, cu)}`], {pre: cu});
  }});
T({id: 'nn-5a', type: 5, needs: ['N13'], areas: ['NN'], skel: 'neg-which-is-colder-by', ctx: 'nature', style: 'aqa', cur: '', marks: 2,
  desc: 'which of two cities is colder, and by how many degrees',
  gen: () => {
    const n = v => v < 0 ? '−' + (-v) : String(v), p = v => v < 0 ? `(${n(v)})` : String(v);
    let a, b; do { a = ri(-15, 12); b = ri(-15, 12); } while (a === b || (a >= 0 && b >= 0));
    const c1 = cityFor(a), c2 = cityFor(b, c1);
    const diff = Math.abs(a - b), cold = a < b ? c1 : c2, hi = Math.max(a, b), lo = Math.min(a, b);
    return W(`The temperature in ${c1} is ${n(a)}°C. The temperature in ${c2} is ${n(b)}°C. Which city is colder? How many degrees colder is it?`, diff,
      [`${n(lo)} is lower than ${n(hi)}, so ${cold} is colder`, `${n(hi)} − ${p(lo)} = ${diff}`], {suf: '°C', pick: {opts: [c1, c2], a: cold}});
  }});
T({id: 'nn-5b', type: 5, needs: ['N15'], areas: ['NN'], skel: 'order-of-ops-find-the-error', ctx: 'school', style: 'aqa', cur: '', marks: 2,
  desc: 'a student gets the order of operations wrong in one of three ways (an addition or subtraction before the multiplication, or the sign of the last number): say what went wrong, then find the correct answer',
  gen: () => {
    const name = nm(), plus = Math.random() < .5, k = ri(0, 2);
    for (;;) {
      const a = plus ? ri(2, 12) : ri(20, 60), b = ri(2, 6), c = ri(3, 8), d = ri(2, c - 1);
      const right = plus ? a + b * c - d : a - b * c + d;
      const mis = plus
        ? [['Did the addition before the multiplication', (a + b) * c - d, `${name} did ${a} + ${b} first`],
           ['Did the subtraction before the multiplication', a + b * (c - d), `${name} did ${c} − ${d} first`],
           ['Added the last number instead of taking it away', a + b * c + d, `${name} added ${d} instead of taking it away`]]
        : [['Did the subtraction before the multiplication', (a - b) * c + d, `${name} did ${a} − ${b} first`],
           ['Did the addition before the multiplication', a - b * (c + d), `${name} did ${c} + ${d} first`],
           ['Took away the last number instead of adding it', a - b * c - d, `${name} took away ${d} instead of adding it`]];
      const ws = mis.map(m => m[1]);
      if (right <= 0 || ws.some(w => w <= 0 || w === right) || new Set(ws).size < 3) continue;
      const expr = plus ? `${a} + ${b} × ${c} − ${d}` : `${a} − ${b} × ${c} + ${d}`, [good, wrong, said] = mis[k];
      const steps = [said, `Multiplication first: ${b} × ${c} = ${b * c}`, plus ? `${a} + ${b * c} − ${d} = ${a + b * c} − ${d} = ${right}` : `${a} − ${b * c} + ${d} = ${a - b * c} + ${d} = ${right}`];
      return W(`${name} works out ${expr}. ${name}'s answer is ${wrong}. ${name} is wrong. What did ${name} do wrong? Work out the correct answer.`, right, steps,
        {pick: {opts: shuf(mis.map(m => m[0])), a: good}});
    }
  }});
})();
// wp-batch-3-powers.js
(() => {
var nxCom = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
var nxFactors = n => { const f = []; for (let i = 1; i <= n; i++) if (n % i === 0) f.push(i); return f; };
var nxMults = (k, upTo) => { const m = []; for (let i = k; i <= upTo; i += k) m.push(i); return m; };
var nxLcm = (a, b) => a / gcd(a, b) * b;
var nxMant = () => { let m; do { m = ri(11, 99); } while (m % 10 === 0); return m; };
T({id: 'nx-1a', type: 1, needs: ['N18'], areas: ['NX'], skel: 'square-area-to-side', ctx: 'building', style: 'plain', cur: '', marks: 1,
  desc: 'a square covered by a square number of 1 m slabs: find the side',
  gen: () => {
    const n = ri(4, 15), N = n * n, name = nm();
    const [place, items, one] = pick([['patio', 'slabs', 'slab'], ['lawn', 'squares of turf', 'square of turf'], ['floor', 'tiles', 'tile'], ['playground', 'paving slabs', 'paving slab'], ['yard', 'paving stones', 'paving stone']]);
    return W(`${name} covers a square ${place} with ${N} ${items}. Each ${one} measures 1 m by 1 m. Work out the length of one side of the ${place}.`, n,
      [`${n} × ${n} = ${N}`, `The square root of ${N} is ${n}`, `One side is ${n} m`], {suf: ' m'});
  }});
T({id: 'nx-1b', type: 1, needs: ['N18'], areas: ['NX'], skel: 'cube-count-small-cubes', ctx: 'building', style: 'cam', cur: '', marks: 1,
  desc: 'a large cube built from small cubes: count them from the edge length',
  gen: () => {
    const n = pick([2, 3, 4, 5, 10]), name = nm(), ans = n * n * n, obj = pick(['toy bricks', 'sugar cubes', 'wooden blocks', 'foam cubes', 'dice']);
    return W(`${name} builds a large cube out of ${obj}. There are ${n} ${obj} along each edge of the large cube. Work out the number of ${obj} used.`, ans,
      [`${n} × ${n} × ${n}`, `${n * n} × ${n} = ${ans}`]);
  }});
T({id: 'nx-1c', type: 1, needs: ['NX4'], areas: ['NX'], skel: 'standard-form-to-ordinary', ctx: 'science', style: 'cam', cur: '', marks: 1,
  desc: 'write a standard form number as an ordinary number',
  gen: () => {
    const m = nxMant(), x = nstr(m / 10);
    const [lo, hi, f] = pick([[3, 6, p => [`A spacecraft travels ${x} × 10${sup(p)} km. Write this distance as an ordinary number.`, ' km']],
      [5, 6, p => [`A planet is ${x} × 10${sup(p)} km from its star. Write this distance as an ordinary number.`, ' km']],
      [5, 6, p => [`A city has a population of ${x} × 10${sup(p)}. Write this number as an ordinary number.`, '']],
      [3, 6, p => [`A scientist counts ${x} × 10${sup(p)} cells in a sample. Write this number as an ordinary number.`, '']]]);
    const p = ri(lo, hi), [q, suf] = f(p), ans = m * 10 ** (p - 1);
    return W(q, ans, [`10${sup(p)} = ${nxCom(10 ** p)}`, `${x} × ${nxCom(10 ** p)} = ${nxCom(ans)}`], suf ? {suf} : {});
  }});
T({id: 'nx-2a', type: 2, needs: ['N19'], areas: ['NX'], skel: 'lcm-events-coincide', ctx: 'travel', style: 'edexcel', cur: '', marks: 2,
  desc: 'two things repeat at different intervals: when do they next happen together',
  gen: () => {
    for (;;) {
      const a = ri(4, 20), b = ri(4, 20);
      if (a === b) continue;
      const lo = Math.min(a, b), hi = Math.max(a, b), L = nxLcm(a, b);
      if (L >= 100 || (hi % lo === 0 && Math.random() > .1)) continue;
      const [p, q, r] = pick([['Two buses leave a bus station at the same time. One bus leaves every ' + a + ' minutes. The other bus leaves every ' + b + ' minutes.', 'they next leave', 'at the same time'],
        ['Two trains leave a station at the same time. One train leaves every ' + a + ' minutes. The other train leaves every ' + b + ' minutes.', 'they next leave', 'at the same time'],
        ['Two church bells ring together. One bell rings every ' + a + ' minutes. The other bell rings every ' + b + ' minutes.', 'they next ring', 'together'],
        ['Two lights flash together. One light flashes every ' + a + ' minutes. The other light flashes every ' + b + ' minutes.', 'they next flash', 'together']]);
      return W(`${p} After how many minutes will ${q} ${r}?`, L,
        [`Multiples of ${hi}: ${nxMults(hi, L).join(', ')}`, `Multiples of ${lo}: ${nxMults(lo, L).join(', ')}`, `The first number in both lists is ${L}`], {suf: ' minutes'});
    }
  }});
T({id: 'nx-2b', type: 2, needs: ['N19'], areas: ['NX'], skel: 'hcf-largest-equal-groups', ctx: 'food', style: 'plain', cur: '', marks: 2,
  desc: 'two amounts shared into identical bags with nothing left over: greatest number of bags',
  gen: () => {
    for (;;) {
      const h = ri(2, 12), p = ri(2, 9), q = ri(2, 9);
      if (p === q || gcd(p, q) !== 1 || h * Math.max(p, q) > 100) continue;
      const x = h * p, y = h * q, name = nm(), [i1, i2] = pick([['apples', 'oranges'], ['red pens', 'blue pens'], ['biscuits', 'cakes'], ['pencils', 'rubbers'], ['sandwiches', 'pies'], ['carrots', 'potatoes']]);
      return W(`${name} has ${x} ${i1} and ${y} ${i2}. ${name} shares them into bags. Every bag has the same number of ${i1} and the same number of ${i2}. Nothing is left over. Work out the greatest number of bags that can be made.`, h,
        [`Factors of ${x}: ${nxFactors(x).join(', ')}`, `Factors of ${y}: ${nxFactors(y).join(', ')}`, `The biggest number in both lists is ${h}`]);
    }
  }});
T({id: 'nx-2c', type: 2, needs: ['N18'], areas: ['NX'], skel: 'square-or-root-choose', ctx: 'building', style: 'plain', cur: '', marks: 1,
  desc: 'square floor of square tiles: given one side find the total, or given the total find one side',
  gen: () => {
    const n = ri(4, 15), N = n * n, name = nm();
    if (Math.random() < .5) return W(`${name} covers a square floor with square tiles. There are ${n} tiles along each side of the floor. No tiles are cut. Work out how many tiles ${name} uses.`, N, [`${n} × ${n} = ${N}`]);
    return W(`${name} covers a square floor with ${N} square tiles. No tiles are cut. Work out how many tiles there are along each side of the floor.`, n, [`${n} × ${n} = ${N}`, `The square root of ${N} is ${n}`]);
  }});
T({id: 'nx-3a', type: 3, needs: ['N18', 'WM1'], areas: ['NX', 'NW'], skel: 'square-then-multiply-cost', ctx: 'building', style: 'plain', cur: 'both', marks: 2,
  desc: 'area of a square from its side, then the cost at a price per square metre',
  gen: () => {
    const c = cur2(), s = ri(4, 12), p = ri(2, 9), A = s * s, ans = A * p, name = nm();
    const [place, mat, verb] = pick([['lawn', 'Turf', 'cover the lawn with turf'], ['bedroom floor', 'Carpet', 'carpet the bedroom floor'], ['patio', 'Paving', 'pave the patio'], ['hall floor', 'Wooden flooring', 'cover the hall floor with wooden flooring']]);
    return W(`${name} wants to ${verb}. The ${place} is a square with sides of ${s} m. ${mat} costs ${mon(p, c)} for each square metre. Work out the total cost.`, ans,
      [`${s} × ${s} = ${A} square metres`, `${A} × ${mon(p, c)} = ${mon(ans, c)}`], {pre: c});
  }});
T({id: 'nx-3b', type: 3, needs: ['NX4', 'N11'], areas: ['NX', 'NP'], skel: 'standard-form-then-scale', ctx: 'work', style: 'cam', cur: '', marks: 2,
  desc: 'standard form daily output scaled up to 10 or 100 days, answer as an ordinary number',
  gen: () => {
    const m = nxMant(), x = nstr(m / 10), k = ri(3, 5), days = pick([10, 100]), daily = m * 10 ** (k - 1), ans = daily * days, item = pick(['bottles', 'biscuits', 'screws', 'bricks', 'pencils', 'sweets']);
    return W(`A factory makes ${x} × 10${sup(k)} ${item} each day. Work out how many ${item} the factory makes in ${days} days. Give your answer as an ordinary number.`, ans,
      [`${x} × 10${sup(k)} = ${nxCom(daily)}`, `${nxCom(daily)} × ${days} = ${nxCom(ans)}`]);
  }});
T({id: 'nx-4a', type: 4, needs: ['N19'], areas: ['NX'], skel: 'lcm-equal-numbers-of-packs', ctx: 'food', style: 'edexcel', cur: '', marks: 3,
  desc: 'items sold in different pack sizes: packs needed to get exactly equal numbers',
  gen: () => {
    for (;;) {
      const a = ri(3, 12), b = ri(3, 12);
      if (a === b || a % b === 0 || b % a === 0) continue;
      const L = nxLcm(a, b);
      if (L > 60) continue;
      const name = nm(), [i1, i2] = pick([['bread rolls', 'burgers'], ['hot dog rolls', 'sausages'], ['paper plates', 'paper cups'], ['party hats', 'balloons'], ['pens', 'notebooks'], ['sandwiches', 'cakes']]);
      const first = Math.random() < .5, ask = first ? i1 : i2, size = first ? a : b;
      return W(`${i1[0].toUpperCase() + i1.slice(1)} are sold in packs of ${a}. ${i2[0].toUpperCase() + i2.slice(1)} are sold in packs of ${b}. ${name} wants exactly the same number of ${i1} and ${i2}. Work out the smallest number of packs of ${ask} that ${name} needs to buy.`, L / size,
        [`Multiples of ${a}: ${nxMults(a, L).join(', ')}`, `Multiples of ${b}: ${nxMults(b, L).join(', ')}`, `The smallest number in both lists is ${L}`, `${L} ÷ ${size} = ${L / size}`]);
    }
  }});
T({id: 'nx-4b', type: 4, needs: ['N18', 'N5'], areas: ['NX', 'X'], skel: 'difference-of-two-squares-area', ctx: 'school', style: 'plain', cur: '', marks: 3,
  desc: 'a small square stuck on a larger square: area still showing',
  gen: () => {
    for (;;) {
      const a = ri(4, 13), b = ri(a + 2, 15);
      if ((b - a) % 2) continue;
      const name = nm(), [small, big] = pick([['photo', 'card'], ['picture', 'board'], ['sticker', 'sheet of paper'], ['mirror', 'wooden panel']]);
      return W(`${name} sticks a square ${small} onto the middle of a square ${big}. The ${small} has sides of ${a} cm. The ${big} has sides of ${b} cm. How many square centimetres of the ${big} can still be seen?`, b * b - a * a,
        [`${b} × ${b} = ${b * b}`, `${a} × ${a} = ${a * a}`, `${b * b} − ${a * a} = ${b * b - a * a}`]);
    }
  }});
T({id: 'nx-5a', type: 5, needs: ['N18', 'N5'], areas: ['NX', 'X'], skel: 'largest-square-remainder', ctx: 'building', style: 'aqa', cur: '', marks: 2,
  desc: 'a non-square number of tiles makes the biggest possible square: how many are left over',
  gen: () => {
    let T0; do { T0 = ri(20, 220); } while (Number.isInteger(Math.sqrt(T0)));
    const k = Math.floor(Math.sqrt(T0)), left = T0 - k * k, name = nm(), obj = pick(['square tiles', 'square paving slabs', 'square stickers', 'square floor mats']);
    return W(`${name} has ${T0} ${obj}. ${name} makes the largest square that is possible with them. Work out how many ${obj} are left over.`, left,
      [`${k} × ${k} = ${k * k}, which is less than ${T0}`, `${k + 1} × ${k + 1} = ${(k + 1) ** 2}, which is more than ${T0}`, `${T0} − ${k * k} = ${left}`]);
  }});
T({id: 'nx-5b', type: 5, needs: ['NX1', 'N5'], areas: ['NX', 'X'], skel: 'powers-compare-which-larger', ctx: 'money', style: 'plain', cur: 'both', marks: 3,
  desc: 'two prizes written as powers with base and index swapped: which is worth more and by how much',
  gen: () => {
    const [p, q] = pick([[2, 5], [2, 6], [2, 7], [3, 4], [3, 5], [2, 3], [4, 5]]), c = cur2(), name = nm(), swap = Math.random() < .5;
    const a = swap ? [q, p] : [p, q], b = swap ? [p, q] : [q, p];
    const va = a[0] ** a[1], vb = b[0] ** b[1], big = va > vb ? 'Prize A' : 'Prize B', diff = Math.abs(va - vb);
    const ex = ([base, i], v) => `${base}${sup(i)} = ${Array(i).fill(base).join(' × ')} = ${v}`;
    return W(`${name} can choose one of two prizes. Prize A is ${c}${a[0]}${sup(a[1])}. Prize B is ${c}${b[0]}${sup(b[1])}. Which prize is worth more? How much more is it worth?`, diff,
      [ex(a, va), ex(b, vb), `${big} is worth more`, `${c}${Math.max(va, vb)} − ${c}${Math.min(va, vb)} = ${c}${diff}`], {pre: c, pick: {opts: ['Prize A', 'Prize B'], a: big}});
  }});
})();
// wp-batch-4-equivalence-percentages.js
(() => {
var eqFracs = (() => { const L = []; [2, 4, 5, 10, 20, 25, 50].forEach(d => { for (let n = 1; n < d; n++) if (gcd(n, d) === 1) L.push([n, d]); }); return L; })();
var eqEighths = [[1, 8], [3, 8]];
var eqSteps = (n, d) => { const k = 100 / d; return [`100 ÷ ${d} = ${nstr(k)}`, `${n} × ${nstr(k)} = ${nstr(n * k)}`]; };
T({id: 'fe-1a', type: 1, needs: ['F6'], areas: ['FE'], skel: 'fraction-to-pct', ctx: 'school', style: 'plain', cur: '', marks: 1,
  desc: 'a fraction of a group does something: write the fraction as a percentage',
  gen: () => {
    const [n, d] = pick(eqFracs.concat(eqEighths)), ans = n * 100 / d;
    const [grp, v] = pick([['of the students in a class', 'walk to school'], ['of the pupils in a year group', 'play a musical instrument'], ['of the members of a club', 'are boys'], ['of the students in a school', 'have a pet'], ['of the students in a class', 'bring a packed lunch']]);
    return W(`${F(n, d)} ${grp} ${v}. Write this fraction as a percentage.`, ans, [...eqSteps(n, d), `${n}/${d} = ${nstr(ans)}%`], {suf: '%'});
  }});
T({id: 'fe-1b', type: 1, needs: ['F6'], areas: ['FE'], skel: 'decimal-to-pct', ctx: 'science', style: 'cam', cur: '', marks: 1,
  desc: 'a reading given as a decimal of the full amount: write it as a percentage',
  gen: () => {
    let m; const kind = pick(['one', 'two', 'low']);
    if (kind === 'one') m = ri(1, 9) * 10; else if (kind === 'low') m = ri(1, 9); else do { m = ri(11, 99); } while (m % 10 === 0);
    const x = nstr(m / 100);
    const q = pick([`A phone battery has ${x} of its full charge left.`, `A water tank is ${x} full.`, `A download is ${x} complete.`, `A fuel tank is ${x} full.`, `A jar is ${x} full of sweets.`, `A bath is ${x} full of water.`]);
    return W(`${q} Write this as a percentage.`, m, [`${x} × 100 = ${m}`, `${x} = ${m}%`], {suf: '%'});
  }});
T({id: 'fe-3a', type: 3, needs: ['F6'], areas: ['FE'], skel: 'fraction-to-pct-then-rest', ctx: 'leisure', style: 'plain', cur: '', marks: 2,
  desc: 'a fraction of seats or places is taken: percentage still free',
  gen: () => {
    const [n, d] = pick(eqFracs), p = n * 100 / d, ans = 100 - p;
    const q = pick([`${F(n, d)} of the seats in a theatre are taken. What percentage of the seats are still free?`, `${F(n, d)} of the places on a coach trip are booked. What percentage of the places are still free?`,
      `${F(n, d)} of the spaces in a car park are in use. What percentage of the spaces are still free?`, `${F(n, d)} of the tickets for a concert have been sold. What percentage of the tickets are still available?`]);
    return W(q, ans, [...eqSteps(n, d), `${n}/${d} = ${p}%`, `100 − ${p} = ${ans}`], {suf: '%'});
  }});
T({id: 'fe-3b', type: 3, needs: ['F6'], areas: ['FE'], skel: 'fraction-plus-pct-total', ctx: 'school', style: 'cam', cur: '', marks: 2,
  desc: 'one part as a fraction and another as a percentage: percentage for the two together',
  gen: () => {
    for (;;) {
      const [n, d] = pick(eqFracs), f = n * 100 / d, p = ri(1, 14) * 5, tot = f + p;
      if (tot >= 100) continue;
      const [stem, o1, o2, tail] = pick([['travel to school by', 'bus', 'car', ''], ['travel to school by', 'bike', 'foot', ''], ['play', 'football', 'netball', ' at lunch'], ['have', 'a packed lunch', 'a school lunch', '']]);
      const fracFirst = Math.random() < .5, a = fracFirst ? F(n, d) : p + '%', b = fracFirst ? p + '%' : F(n, d);
      return W(`In a survey, ${a} of the students ${stem} ${o1}${tail} and ${b} of the students ${stem} ${o2}${tail}. Work out the percentage of the students who ${stem} ${o1} or ${o2}${tail}.`, tot,
        [...eqSteps(n, d), `${n}/${d} = ${f}%`, `${f} + ${p} = ${tot}`], {suf: '%'});
    }
  }});
T({id: 'fe-5a', type: 5, needs: ['F17', 'F9'], areas: ['FE', 'FP'], skel: 'compare-score-out-of-with-pct', ctx: 'school', style: 'aqa', cur: '', marks: 3,
  desc: 'a score out of a total against a percentage score: who is higher and by how many points',
  gen: () => {
    const [a, b] = two(), d = pick([20, 25, 40, 50]);
    const n = d === 20 ? ri(8, 19) : d === 25 ? ri(10, 24) : d === 40 ? 2 * ri(8, 19) : ri(20, 48), p1 = n * 100 / d;
    let p2; do { p2 = ri(40, 98); } while (p2 === p1);
    const [s1, s2] = pick([['maths', 'science'], ['English', 'history'], ['French', 'geography'], ['science', 'maths']]), hi = p1 > p2 ? a : b, diff = Math.abs(p1 - p2);
    return W(`${a} scored ${n} out of ${d} in a ${s1} test. ${b} scored ${p2}% in a ${s2} test. Who got the higher percentage? By how many percentage points?`, diff,
      [`${n}/${d} = ${p1}%`, `${a} got ${p1}% and ${b} got ${p2}%`, `${hi} got the higher percentage`, `${Math.max(p1, p2)} − ${Math.min(p1, p2)} = ${diff}`], {suf: '%', pick: {opts: [a, b], a: hi}});
  }});
T({id: 'fe-5b', type: 5, needs: ['F9', 'F8'], areas: ['FE', 'FP'], skel: 'compare-fraction-off-with-pct-off', ctx: 'shopping', style: 'plain', cur: 'both', marks: 3,
  desc: 'one shop takes a fraction off, another a percentage off the same price: which takes more and by how much',
  gen: () => {
    for (;;) {
      const c = cur2(), price = 20 * ri(2, 15), [n, d] = pick([[1, 4], [1, 5], [3, 10], [2, 5]]), p = ri(2, 10) * 5, item = pick(['jacket', 'pair of trainers', 'bike', 'tablet', 'coat', 'games console']);
      const offF = price * n / d, offP = price * p / 100;
      if (offF === offP) continue;
      const fracIsA = Math.random() < .5, offA = fracIsA ? offF : offP, offB = fracIsA ? offP : offF, big = offA > offB ? 'Shop A' : 'Shop B', diff = Math.abs(offA - offB);
      const tA = fracIsA ? `${F(n, d)} off` : `${p}% off`, tB = fracIsA ? `${p}% off` : `${F(n, d)} off`;
      const sA = fracIsA ? `${n}/${d} of ${mon(price, c)} = ${mon(offA, c)}` : `${p}% of ${mon(price, c)} = ${mon(offA, c)}`, sB = fracIsA ? `${p}% of ${mon(price, c)} = ${mon(offB, c)}` : `${n}/${d} of ${mon(price, c)} = ${mon(offB, c)}`;
      return W(`A ${item} costs ${mon(price, c)} in two shops. Shop A takes ${tA} the price. Shop B takes ${tB} the price. Which shop takes more off? How much more money does it take off?`, diff,
        [`Shop A: ${sA}`, `Shop B: ${sB}`, `${big} takes more off`, `${mon(Math.max(offA, offB), c)} − ${mon(Math.min(offA, offB), c)} = ${mon(diff, c)}`], {pre: c, pick: {opts: ['Shop A', 'Shop B'], a: big}});
    }
  }});
T({id: 'fe-5c', type: 5, needs: ['F6', 'F9'], areas: ['FE'], skel: 'largest-of-three-forms', ctx: 'sport', style: 'cam', cur: '', marks: 2,
  desc: 'three players score from a fraction, a decimal and a percentage of their shots: who has the largest share',
  gen: () => {
    for (;;) {
      const [n, d] = pick(eqFracs), vf = n * 100 / d, vd = ri(30, 80), vp = ri(30, 80);
      if (vf < 30 || vf > 80 || new Set([vf, vd, vp]).size < 3) continue;
      const names = shuf(NAMES).slice(0, 3), forms = shuf([{t: F(n, d), v: vf, s: `${n}/${d} = ${vf}%`}, {t: nstr(vd / 100), v: vd, s: `${nstr(vd / 100)} = ${vd}%`}, {t: vp + '%', v: vp, s: `${vp}%`}]);
      const mx = Math.max(vf, vd, vp), hi = names[forms.findIndex(f => f.v === mx)], game = pick(['basketball', 'netball', 'hockey']);
      return W(`In a ${game} match, ${names[0]} scored with ${forms[0].t} of the shots taken. ${names[1]} scored with ${forms[1].t} of the shots taken. ${names[2]} scored with ${forms[2].t} of the shots taken. Who scored with the largest share of shots? Write that share as a percentage.`, mx,
        [...names.map((nme, i) => `${nme}: ${forms[i].s}`), `${hi} has the largest share: ${mx}%`], {suf: '%', pick: {opts: names, a: hi}});
    }
  }});
T({id: 'fp-2a', type: 2, needs: ['F8', 'F17'], areas: ['FP'], skel: 'pct-of-or-as-pct', ctx: 'school', style: 'plain', cur: '', marks: 1,
  desc: 'a percentage of a group is a number, or a number in a group is a percentage (random)',
  gen: () => {
    for (;;) {
      const N = pick([20, 40, 50, 60, 80, 120, 200]), p = pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 75, 80]), k = N * p / 100;
      if (!Number.isInteger(k) || k < 1) continue;
      const [intro, noun, pred] = pick([[`A club has ${N} members.`, 'members', 'are in Year 8'], [`${N} students were asked about their favourite lesson.`, 'students', 'chose maths'],
        [`A year group has ${N} students.`, 'students', 'walk to school'], [`${N} people took part in a survey.`, 'people', 'drink tea']]);
      if (Math.random() < .5) return W(`${intro} ${p}% of the ${noun} ${pred}. How many is that?`, k, [`${p}% of ${N} = ${p} ÷ 100 × ${N} = ${k}`]);
      return W(`${intro} ${k} of the ${noun} ${pred}. What percentage is that?`, p, [`${k} ÷ ${N} × 100 = ${p}`, `${p}%`], {suf: '%'});
    }
  }});
T({id: 'fp-2b', type: 2, needs: ['F18'], areas: ['FP'], skel: 'pct-change-direction-from-story', ctx: 'shopping', style: 'plain', cur: 'both', marks: 2,
  desc: 'a price changes by a percentage and the story says whether it goes up or down',
  gen: () => {
    const c = cur2(), P = 20 * ri(2, 15), name = nm(), s = mon(P, c), item = pick(['coat', 'bag', 'lamp', 'chair', 'game']);
    const [q, p, up] = pick([[`A parcel costs ${s} to buy. A delivery charge of 10% is added. Work out the price paid.`, 10, true],
      [`A shop gives club members 15% off. ${name} is a member and buys a ${item} for ${s}. Work out the price ${name} pays.`, 15, false],
      [`A meal costs ${s}. A service charge of 20% is added to the bill. Work out the price paid.`, 20, true],
      [`A damaged ${item} normally costs ${s}. It is sold for 25% less. Work out the price paid.`, 25, false]]);
    const chg = P * p / 100, ans = up ? P + chg : P - chg;
    return W(q, ans, [`${p}% of ${s} = ${mon(chg, c)}`, `${s} ${up ? '+' : '−'} ${mon(chg, c)} = ${mon(ans, c)}`], {pre: c});
  }});
T({id: 'fp-2c', type: 2, needs: ['F17'], areas: ['FP'], skel: 'part-as-pct-of-combined-total', ctx: 'sport', style: 'cam', cur: '', marks: 2,
  desc: 'two groups given separately: one group as a percentage of the combined total',
  gen: () => {
    for (;;) {
      const T0 = pick([20, 25, 40, 50]), x = ri(3, T0 - 3), y = T0 - x;
      if (T0 === 40 && x % 2) continue;
      const askX = Math.random() < .5, ask = askX ? x : y, ans = ask * 100 / T0;
      const [q1, q2] = pick([[`A club has ${x} boys and ${y} girls.`, [`What percentage of the members are boys?`, `What percentage of the members are girls?`]],
        [`A team won ${x} matches and lost ${y} matches.`, [`What percentage of the matches did the team win?`, `What percentage of the matches did the team lose?`]],
        [`A player took shots at goal. ${x} shots went in and ${y} shots missed.`, [`What percentage of the shots went in?`, `What percentage of the shots missed?`]]]);
      return W(`${q1} ${q2[askX ? 0 : 1]}`, ans, [`${x} + ${y} = ${T0}`, `${ask}/${T0} = ${ans}%`], {suf: '%'});
    }
  }});
T({id: 'fp-3a', type: 3, needs: ['F8'], areas: ['FP'], skel: 'pct-of-then-rest', ctx: 'leisure', style: 'edexcel', cur: '', marks: 2,
  desc: 'a percentage of the tickets or places are one kind: how many are not',
  gen: () => {
    const N = 20 * ri(4, 20), p = pick([10, 15, 20, 25, 30, 35, 40, 45, 60, 65, 70, 75, 80]), k = N * p / 100, ans = N - k;
    const q = pick([`${N} tickets were sold for a concert. ${p}% of the tickets were sold online. Work out the number of tickets that were not sold online.`,
      `A theatre has ${N} seats. ${p}% of the seats are in the balcony. Work out the number of seats that are not in the balcony.`,
      `A sports camp has ${N} places. ${p}% of the places are booked by girls. Work out the number of places that are not booked by girls.`,
      `A festival has ${N} tickets for sale. ${p}% of the tickets are for children. Work out the number of tickets that are not for children.`]);
    return W(q, ans, [`${p}% of ${N} = ${p} ÷ 100 × ${N} = ${k}`, `${N} − ${k} = ${ans}`]);
  }});
T({id: 'fp-5a', type: 5, needs: ['F18'], areas: ['FP'], skel: 'compare-two-pct-increases', ctx: 'work', style: 'plain', cur: 'both', marks: 3,
  desc: 'two jobs each get a different percentage pay rise: which pays more now and by how much a week',
  gen: () => {
    const c = cur2();
    for (;;) {
      const P1 = 20 * ri(10, 30), P2 = 20 * ri(10, 30), p1 = pick([5, 10, 20, 25]), p2 = pick([5, 10, 20, 25]);
      if (P1 === P2 || p1 === p2) continue;
      const r1 = P1 * p1 / 100, r2 = P2 * p2 / 100, n1 = P1 + r1, n2 = P2 + r2;
      if (n1 === n2) continue;
      if (Math.random() < .6 && (P1 < P2) === (n1 < n2)) continue;
      const big = n1 > n2 ? 'Job A' : 'Job B', diff = Math.abs(n1 - n2);
      return W(`Job A pays ${mon(P1, c)} a week. Job B pays ${mon(P2, c)} a week. Job A's pay goes up by ${p1}%. Job B's pay goes up by ${p2}%. Which job pays more after the rise? How much more does it pay each week?`, diff,
        [`Job A: ${p1}% of ${mon(P1, c)} = ${mon(r1, c)}, so ${mon(P1, c)} + ${mon(r1, c)} = ${mon(n1, c)}`, `Job B: ${p2}% of ${mon(P2, c)} = ${mon(r2, c)}, so ${mon(P2, c)} + ${mon(r2, c)} = ${mon(n2, c)}`,
          `${big} pays more`, `${mon(Math.max(n1, n2), c)} − ${mon(Math.min(n1, n2), c)} = ${mon(diff, c)}`], {pre: c, pick: {opts: ['Job A', 'Job B'], a: big}});
    }
  }});
})();
// wp-batch-5-decimals.js
(() => {
var fdD = h => nstr(h / 100);
var fdTwo = (lo, hi) => { let v; do { v = ri(lo, hi); } while (v % 10 === 0); return v; };
var fdOne = (lo, hi) => { let v; do { v = ri(lo, hi); } while (v % 10 === 0); return v * 10; };
T({id: 'fd-1a', type: 1, needs: ['F16'], areas: ['FD'], skel: 'dec-price-times-quantity', ctx: 'shopping', style: 'plain', cur: 'both', marks: 1,
  desc: 'price per metre or kilogram under 2.00 (one decimal place) times a whole number bought',
  gen: () => {
    const c = cur2(), name = nm(), n = ri(2, 9), h = fdOne(3, 19), p = h / 100, ans = h * n / 100;
    const [Cap, low, verb, per, pl] = pick([['Ribbon', 'ribbon', 'costs', 'a metre', 'metres'], ['String', 'string', 'costs', 'a metre', 'metres'], ['Rope', 'rope', 'costs', 'a metre', 'metres'],
      ['Apples', 'apples', 'cost', 'a kilogram', 'kilograms'], ['Carrots', 'carrots', 'cost', 'a kilogram', 'kilograms'], ['Potatoes', 'potatoes', 'cost', 'a kilogram', 'kilograms'],
      ['Bananas', 'bananas', 'cost', 'a kilogram', 'kilograms'], ['Onions', 'onions', 'cost', 'a kilogram', 'kilograms'], ['Rice', 'rice', 'costs', 'a kilogram', 'kilograms']]);
    return W(`${Cap} ${verb} ${mon(p, c)} ${per}. ${name} buys ${n} ${pl} of ${low}. Work out the cost.`, ans, [`${n} × ${mon(p, c)} = ${mon(ans, c)}`], {pre: c});
  }});
T({id: 'fd-2a', type: 2, needs: ['F15'], areas: ['FD'], skel: 'dec-start-unknown', ctx: 'measures', style: 'plain', cur: '', marks: 1,
  desc: 'some is taken away and some is left: find the amount at first (add), litres, m or kg',
  gen: () => {
    const a = fdTwo(11, 99), b = fdOne(11, 39), [x, y] = Math.random() < .5 ? [a, b] : [b, a];
    const out = fdD(x), left = fdD(y), ans = (x + y) / 100, name = nm();
    const kind = pick(['l', 'm', 'kg']), liq = pick(['water', 'juice', 'milk', 'paint']), stuff = pick(['rope', 'ribbon', 'string', 'wire']), food = pick(['rice', 'flour', 'sugar', 'pasta']);
    const q = kind === 'l' ? `${name} pours ${out} litres of ${liq} out of a jug. ${left} litres of ${liq} is left in the jug. Work out how much ${liq} was in the jug at first.`
      : kind === 'm' ? `${name} cuts ${out} m off a piece of ${stuff}. The piece that is left is ${left} m long. Work out how long the piece was at first.`
      : `${name} uses ${out} kg of ${food} for cooking. ${left} kg of ${food} is left in the bag. Work out how much ${food} was in the bag at first.`;
    return W(q, ans, [`${out} + ${left} = ${nstr(ans)}`], {suf: kind === 'l' ? ' litres' : kind === 'm' ? ' m' : ' kg'});
  }});
T({id: 'fd-2b', type: 2, needs: ['F15'], areas: ['FD'], skel: 'dec-compare-difference', ctx: 'sport', style: 'cam', cur: '', marks: 1,
  desc: 'two athletes with results of different decimal places: how much further, or how much longer in seconds',
  gen: () => {
    const [A, B] = two(), ev = pick([['jump', 300, 590], ['throw', 2000, 4500], ['race100', 1250, 1590], ['race200', 2600, 3400], ['swim', 3000, 4500]]);
    const t = fdTwo(ev[1] + 1, ev[2]), o = fdOne(ev[1] / 10, ev[2] / 10), [ha, hb] = Math.random() < .5 ? [t, o] : [o, t];
    const big = Math.max(ha, hb), small = Math.min(ha, hb), bigName = ha > hb ? A : B, smallName = ha > hb ? B : A, ans = (big - small) / 100;
    const xa = fdD(ha), xb = fdD(hb), kind = ev[0];
    let q, suf = '';
    if (kind === 'jump') { q = `In the long jump, ${A} jumps ${xa} m and ${B} jumps ${xb} m. Work out how much further ${bigName} jumps than ${smallName}.`; suf = ' m'; }
    else if (kind === 'throw') { q = `In the javelin, ${A} throws ${xa} m and ${B} throws ${xb} m. Work out how much further ${bigName} throws than ${smallName}.`; suf = ' m'; }
    else { const d = kind === 'race100' ? 'runs 100 m' : kind === 'race200' ? 'runs 200 m' : 'swims 50 m';
      q = `${A} ${d} in ${xa} seconds. ${B} ${d} in ${xb} seconds. Work out how much longer ${bigName} takes than ${smallName}.`; suf = ' seconds'; }
    return W(q, ans, [`${fdD(big)} − ${fdD(small)} = ${nstr(ans)}${suf}`], {suf});
  }});
T({id: 'fd-2c', type: 2, needs: ['F16', 'F46'], areas: ['FD'], skel: 'dec-multiply-or-divide-from-story', ctx: 'food', style: 'plain', cur: '', marks: 1,
  desc: 'random direction: amount for each times a number of items, or a total shared equally to find the amount for one',
  gen: () => {
    const name = nm(), [one, pl, stuff] = pick([['cake', 'cakes', 'flour'], ['loaf', 'loaves', 'flour'], ['pie', 'pies', 'flour'], ['jar', 'jars of jam', 'sugar']]);
    if (Math.random() < .5) {
      const u = ri(2, 6), n = ri(3, 9), ans = u * n / 10;
      return W(`${name} makes ${n} ${pl}. Each ${one} uses ${nstr(u / 10)} kg of ${stuff}. Work out how much ${stuff} ${name} uses altogether.`, ans, [`${nstr(u / 10)} × ${n} = ${nstr(ans)}`], {suf: ' kg'});
    }
    for (;;) {
      const n = pick([2, 4, 5, 8]), T10 = ri(8, 48), h = 10 * T10 / n;
      if (!Number.isInteger(h) || h < 10 || h > 60) continue;
      const ans = h / 100;
      return W(`${name} makes ${n} ${pl} with ${nstr(T10 / 10)} kg of ${stuff}. Each ${one} uses the same amount of ${stuff}. Work out how much ${stuff} each ${one} uses.`, ans, [`${nstr(T10 / 10)} ÷ ${n} = ${nstr(ans)}`], {suf: ' kg'});
    }
  }});
T({id: 'fd-3a', type: 3, needs: ['F15'], areas: ['FD'], skel: 'dec-add-then-change', ctx: 'shopping', style: 'plain', cur: 'both', marks: 2,
  desc: 'two items added, paid with a 5, 10 or 20 note: work out the change',
  gen: () => {
    const c = cur2(), name = nm(), ITEMS = [['a sandwich', 180, 450], ['a drink', 90, 260], ['a magazine', 250, 550], ['a notebook', 120, 380], ['a pencil case', 200, 600], ['a book', 350, 800], ['a cap', 450, 850], ['a poster', 300, 700]];
    for (;;) {
      const [i1, i2] = shuf(ITEMS).slice(0, 2), p1 = 5 * ri(i1[1] / 5, i1[2] / 5), p2 = 5 * ri(i2[1] / 5, i2[2] / 5), tot = p1 + p2;
      const notes = [5, 10, 20].filter(n => n * 100 > tot);
      if (!notes.length) continue;
      const note = pick(notes), ch = note * 100 - tot;
      return W(`${name} buys ${i1[0]} for ${mon(p1 / 100, c)} and ${i2[0]} for ${mon(p2 / 100, c)}. ${name} pays with a ${c}${note} note. Work out how much change ${name} gets.`, ch / 100,
        [`${mon(p1 / 100, c)} + ${mon(p2 / 100, c)} = ${mon(tot / 100, c)}`, `${c}${note} − ${mon(tot / 100, c)} = ${mon(ch / 100, c)}`], {pre: c});
    }
  }});
T({id: 'fd-3b', type: 3, needs: ['F16', 'F15'], areas: ['FD'], skel: 'dec-multiply-then-add', ctx: 'shopping', style: 'cam', cur: '$', marks: 2,
  desc: 'several of one item at a price like $1.20, plus one other item: total cost',
  gen: () => {
    const name = nm(), n = ri(2, 6), o = 5 * ri(45, 179); let u; do { u = 10 * ri(6, 24); } while (u % 100 === 0);
    const sub = n * u, tot = sub + o;
    const [pl] = pick([['notebooks'], ['pens'], ['folders'], ['rulers']]), other = pick(['a geometry set', 'a lunch box', 'a water bottle', 'a sports towel', 'a calculator']);
    return W(`${name} buys ${n} ${pl} at ${mon(u / 100, '$')} each and ${other} for ${mon(o / 100, '$')}. Work out the total cost.`, tot / 100,
      [`${n} × ${mon(u / 100, '$')} = ${mon(sub / 100, '$')}`, `${mon(sub / 100, '$')} + ${mon(o / 100, '$')} = ${mon(tot / 100, '$')}`], {pre: '$'});
  }});
T({id: 'fd-3c', type: 3, needs: ['F15'], areas: ['FD'], skel: 'dec-perimeter-of-rectangle', ctx: 'building', style: 'plain', cur: '', marks: 2,
  desc: 'perimeter of a rectangle with sides in metres, one with 1 d.p. and one with 2 d.p.',
  gen: () => {
    const [A, place, what] = pick([['A rectangular garden', 'garden', 'fencing'], ['A rectangular room', 'room', 'skirting board'], ['A rectangular play area', 'play area', 'fencing'], ['A rectangular vegetable patch', 'patch', 'edging strip']]);
    const a = fdTwo(210, 990), b = fdOne(21, 99), l = Math.max(a, b), w = Math.min(a, b), s = (l + w) / 100, p = 2 * s;
    return W(`${A} is ${fdD(l)} m long and ${fdD(w)} m wide. Work out the length of ${what} needed to go all the way round the ${place}.`, p, [`${fdD(l)} + ${fdD(w)} = ${nstr(s)}`, `${nstr(s)} + ${nstr(s)} = ${nstr(p)}`], {suf: ' m'});
  }});
T({id: 'fd-4a', type: 4, needs: ['F16', 'F15', 'F46', 'WD3'], areas: ['FD', 'NW'], skel: 'dec-total-cost-then-share', ctx: 'food', style: 'aqa', cur: '£', marks: 3,
  desc: 'some of one item and some of another, total cost shared equally between 2, 4 or 5 friends',
  gen: () => {
    const MAIN = [['pizza', 'pizzas', 650, 1250], ['burger', 'burgers', 450, 850], ['portion of fish and chips', 'portions of fish and chips', 700, 1150], ['sandwich', 'sandwiches', 350, 600]];
    const EXTRA = [['drink', 'drinks', 95, 250], ['milkshake', 'milkshakes', 225, 400], ['ice cream', 'ice creams', 150, 300], ['slice of cake', 'slices of cake', 220, 380]];
    const NUMW = {2: 'Two', 4: 'Four', 5: 'Five'};
    for (;;) {
      const n = pick([2, 4, 5]), m = pick(MAIN), x = pick(EXTRA), a = ri(2, 4), b = ri(2, 6), p1 = 5 * ri(m[2] / 5, m[3] / 5), p2 = 5 * ri(x[2] / 5, x[3] / 5);
      const c1 = a * p1, c2 = b * p2, T = c1 + c2;
      if (T % n !== 0 || T / n > 1500) continue;
      const sh = T / n;
      return W(`${NUMW[n]} friends go to a café. They buy ${a} ${m[1]} at ${mon(p1 / 100)} each and ${b} ${x[1]} at ${mon(p2 / 100)} each. They share the total cost equally. Work out how much each friend pays.`, sh / 100,
        [`${a} × ${mon(p1 / 100)} = ${mon(c1 / 100)}`, `${b} × ${mon(p2 / 100)} = ${mon(c2 / 100)}`, `${mon(c1 / 100)} + ${mon(c2 / 100)} = ${mon(T / 100)}`, `${mon(T / 100)} ÷ ${n} = ${mon(sh / 100)}`], {pre: '£'});
    }
  }});
T({id: 'fd-5a', type: 5, needs: ['F46', 'WD3'], areas: ['FD', 'NW'], skel: 'best-buy-unit-price', ctx: 'shopping', style: 'edexcel', cur: '£', marks: 3,
  desc: 'two pack sizes of the same item: which is better value, and how many pence cheaper is each one',
  gen: () => {
    const ITEMS = [['pens', 'pen', 30, 90], ['pencils', 'pencil', 10, 40], ['bottles of water', 'bottle', 30, 80], ['chocolate bars', 'bar', 40, 90], ['cans of cola', 'can', 40, 90], ['notebooks', 'notebook', 50, 95]];
    const PAIRS = [[4, 6], [3, 5], [2, 5], [5, 10], [4, 8], [6, 10], [3, 6], [10, 12], [2, 3], [6, 8]];
    const [pl, one, lo, hi] = pick(ITEMS), [n1, n2] = pick(PAIRS), d = ri(2, 12), uc = ri(lo, hi - d), up = uc + d, smallCheaper = Math.random() < .5;
    const u1 = smallCheaper ? uc : up, u2 = smallCheaper ? up : uc, T1 = n1 * u1, T2 = n2 * u2;
    const t1 = `${n1} ${pl} for ${mon(T1 / 100)}`, t2 = `${n2} ${pl} for ${mon(T2 / 100)}`;
    return W(`A shop sells ${pl} in two different packs. One pack has ${t1}. The other pack has ${t2}. Which pack is better value for money? How much cheaper is each ${one} in that pack? Give your answer in pence.`, d,
      [`${T1}p ÷ ${n1} = ${u1}p`, `${T2}p ÷ ${n2} = ${u2}p`, `${up}p − ${uc}p = ${d}p`], {suf: 'p', pick: {opts: [t1, t2], a: smallCheaper ? t1 : t2}});
  }});
T({id: 'fd-5b', type: 5, needs: ['F15'], areas: ['FD'], skel: 'dec-missing-part-of-total', ctx: 'measures', style: 'cam', cur: '', marks: 2,
  desc: 'a length cut into three pieces: two pieces given with different decimal places, find the third',
  gen: () => {
    const stuff = pick(['pipe', 'rope', 'cable', 'wire']), a = fdTwo(150, 450), b = fdOne(20, 49), [p1, p2] = Math.random() < .5 ? [a, b] : [b, a], c = ri(30, 350), tot = a + b + c, s = (a + b) / 100;
    return W(`${/^(8|11|18)/.test(fdD(tot)) ? 'An' : 'A'} ${fdD(tot)} m length of ${stuff} is cut into three pieces. The first piece is ${fdD(p1)} m long. The second piece is ${fdD(p2)} m long. Work out the length of the third piece.`, c / 100,
      [`${fdD(p1)} + ${fdD(p2)} = ${nstr(s)}`, `${fdD(tot)} − ${nstr(s)} = ${fdD(c)}`], {suf: ' m'});
  }});
})();
// wp-batch-6-fractions-mental.js
(() => {
X('w2-1', {areas: ['M', 'NM']});
X('w2-2', {areas: ['M', 'NM']});
X('w2-5', {areas: ['M', 'NM']});
var ffLcm = (a, b) => a * b / gcd(a, b);
var ffAns = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d === 1 ? {a: n} : n < d ? {a: `${n}/${d}`, form: 'simplest'} : {a: `${Math.floor(n / d)} ${n % d}/${d}`, form: 'mixed'}; };
var ffTwo = maxL => { for (;;) {
  const D = [2, 3, 4, 5, 6, 8, 10, 12], d1 = pick(D), d2 = pick(D); if (d1 === d2) continue;
  const L = ffLcm(d1, d2), n1 = ri(1, d1 - 1), n2 = ri(1, d2 - 1);
  if (L > maxL || gcd(n1, d1) !== 1 || gcd(n2, d2) !== 1) continue;
  return {n1, d1, n2, d2, L, a: n1 * L / d1, b: n2 * L / d2}; } };
var ffConv = f => [f.d1 === f.L ? '' : `${f.n1}/${f.d1} = ${f.a}/${f.L}`, f.d2 === f.L ? '' : `${f.n2}/${f.d2} = ${f.b}/${f.L}`].filter(Boolean).join(' and ');
T({id: 'ff-1a', type: 1, needs: ['F11'], areas: ['FF'], skel: 'frac-add-parts-of-whole', ctx: 'food', style: 'plain', cur: '', marks: 2,
  desc: 'two people each use a fraction of the same whole (different denominators): what fraction altogether, less than 1',
  gen: () => {
    const [A, B] = two(), [whole, verb, done] = pick([['pizza', 'eats', 'eaten'], ['cake', 'eats', 'eaten'], ['bar of chocolate', 'eats', 'eaten'], ['tin of paint', 'uses', 'used'], ['bag of flour', 'uses', 'used']]);
    let f; do { f = ffTwo(24); } while (f.a + f.b >= f.L);
    const s = f.a + f.b, ans = fs(s, f.L), steps = [ffConv(f), `${f.a}/${f.L} + ${f.b}/${f.L} = ${s}/${f.L}`];
    if (ans !== `${s}/${f.L}`) steps.push(`${s}/${f.L} = ${ans}`);
    return W(`${A} ${verb} ${F(f.n1, f.d1)} of a ${whole}. ${B} ${verb} ${F(f.n2, f.d2)} of the same ${whole}. Work out the fraction of the ${whole} that is ${done} altogether.`, ans, steps, {form: 'simplest'});
  }});
T({id: 'ff-2a', type: 2, needs: ['F11'], areas: ['FF'], skel: 'frac-add-or-subtract-from-story', ctx: 'measures', style: 'plain', cur: '', marks: 2,
  desc: 'random direction: a tank is a fraction full, then a fraction of a tank is added or used; what fraction is full now',
  gen: () => {
    const name = nm(), add = Math.random() < .5, [tank, liq] = pick([['A water tank', 'water'], ['A fuel tank', 'fuel'], ['A diesel tank', 'diesel']]);
    let f; for (;;) { f = ffTwo(24); if (add ? f.a + f.b < f.L : f.a > f.b) break; }
    const r = add ? f.a + f.b : f.a - f.b, ans = fs(r, f.L), steps = [ffConv(f), `${f.a}/${f.L} ${add ? '+' : '−'} ${f.b}/${f.L} = ${r}/${f.L}`];
    if (ans !== `${r}/${f.L}`) steps.push(`${r}/${f.L} = ${ans}`);
    return W(`${tank} is ${F(f.n1, f.d1)} full. ${name} ${add ? 'adds' : 'uses'} ${F(f.n2, f.d2)} of a tank of ${liq}. Work out the fraction of the tank that is full now.`, ans, steps, {form: 'simplest'});
  }});
T({id: 'ff-2b', type: 2, needs: ['F13', 'F14'], areas: ['FF'], skel: 'frac-multiply-or-divide-by-whole', ctx: 'food', style: 'plain', cur: '', marks: 2,
  desc: 'random direction: a fraction of a kg or litre per item times a whole number, or a fraction of a metre cut into equal pieces',
  gen: () => {
    const name = nm();
    if (Math.random() < .5) {
      const [one, pl, stuff, big, suf] = pick([['cake', 'cakes', 'sugar', 'kilogram', ' kg'], ['loaf', 'loaves', 'flour', 'kilogram', ' kg'], ['pot of soup', 'pots of soup', 'stock', 'litre', ' litres']]);
      for (;;) {
        const d = pick([2, 3, 4, 5, 6, 8]), n = ri(1, d - 1), k = ri(2, 8);
        if (gcd(n, d) !== 1 || (n * k) % d === 0) continue;
        const r = ffAns(n * k, d), steps = [`${n}/${d} × ${k} = ${n * k}/${d}`];
        if (r.a !== `${n * k}/${d}`) steps.push(`${n * k}/${d} = ${r.a}`);
        return W(`Each ${one} needs ${F(n, d)} of a ${big} of ${stuff}. ${name} makes ${k} ${pl}. Work out how much ${stuff} ${name} needs.`, r.a, steps, {form: r.form, suf});
      }
    }
    for (;;) {
      const d = pick([2, 3, 4, 5, 6]), n = ri(1, d - 1), k = ri(2, 6);
      if (gcd(n, d) !== 1) continue;
      const r = ffAns(n, d * k), steps = [`${n}/${d} ÷ ${k} = ${n}/${d * k}`], stuff = pick(['ribbon', 'string', 'rope']);
      if (r.a !== `${n}/${d * k}`) steps.push(`${n}/${d * k} = ${r.a}`);
      return W(`${name} has ${F(n, d)} of a metre of ${stuff}. ${name} cuts the ${stuff} into ${k} equal pieces. Work out the length of one piece.`, r.a, steps, {form: r.form, suf: ' m'});
    }
  }});
T({id: 'ff-2c', type: 2, needs: ['F3'], areas: ['FF'], skel: 'part-over-total-simplify', ctx: 'food', style: 'cam', cur: '', marks: 2,
  desc: 'two groups given separately: what fraction are one colour, in simplest form (make the total first)',
  gen: () => {
    const [cont, noun, c1, c2] = pick([['A jar has', 'sweets', 'red', 'blue'], ['A bag has', 'sweets', 'mint', 'fruit'], ['A tin has', 'biscuits', 'chocolate', 'plain'], ['A bowl has', 'grapes', 'green', 'red'], ['A box has', 'chocolates', 'milk', 'dark']]);
    for (;;) {
      const r = ri(5, 40), b = ri(5, 40), t = r + b, g = gcd(r, t);
      if (g < 2) continue;
      const first = Math.random() < .5, num = first ? r : b, colour = first ? c1 : c2, ans = fs(num, t);
      return W(`${cont} ${r} ${c1} ${noun} and ${b} ${c2} ${noun}. Work out the fraction of the ${noun} that are ${colour}. Give your answer in its simplest form.`, ans, [`${r} + ${b} = ${t}`, `${num}/${t} = ${ans}`], {form: 'simplest'});
    }
  }});
T({id: 'ff-3a', type: 3, needs: ['F11'], areas: ['FF'], skel: 'frac-two-parts-then-rest', ctx: 'money', style: 'edexcel', cur: '', marks: 2,
  desc: 'pocket money: two fractions spent (different denominators), the rest saved; what fraction is saved',
  gen: () => {
    const name = nm(), [x, y] = shuf(['a magazine', 'sweets', 'a computer game', 'a snack', 'a book', 'a phone case', 'a toy']).slice(0, 2);
    let f; do { f = ffTwo(24); } while (f.a + f.b >= f.L);
    const s = f.a + f.b, rest = f.L - s, ans = fs(rest, f.L), steps = [ffConv(f), `${f.a}/${f.L} + ${f.b}/${f.L} = ${s}/${f.L}`, `1 − ${s}/${f.L} = ${rest}/${f.L}`];
    if (ans !== `${rest}/${f.L}`) steps.push(`${rest}/${f.L} = ${ans}`);
    return W(`${name} gets some pocket money. ${name} spends ${F(f.n1, f.d1)} of the pocket money on ${x} and ${F(f.n2, f.d2)} of the pocket money on ${y}. ${name} saves the rest. Work out the fraction of the pocket money that ${name} saves. You must show all your working.`, ans, steps, {form: 'simplest'});
  }});
T({id: 'ff-3b', type: 3, needs: ['F4', 'M12'], areas: ['FF', 'M'], skel: 'frac-of-amount-then-multiply', ctx: 'leisure', style: 'plain', cur: 'both', marks: 2,
  desc: 'a fraction of a group goes on a trip and each pays a whole number up to 12: the total paid',
  gen: () => {
    const c = cur2(), [grp, trip] = pick([['students in Year 8', 'on a trip to the zoo'], ['members of a club', 'to see a film'], ['children in a class', 'to a theme park'], ['students in a choir', 'to a concert']]);
    for (;;) {
      const d = pick([3, 4, 5, 6, 8, 10]), n = Math.random() < .15 ? 1 : ri(2, d - 1), m = ri(2, 6), p = ri(3, 12), goers = n * m;
      if (gcd(n, d) !== 1 || goers > 36) continue;
      const g = d * m, total = goers * p;
      return W(`${F(n, d)} of the ${g} ${grp} go ${trip}. Each of them pays ${mon(p, c)}. Work out the total paid.`, total,
        [`${g} ÷ ${d} = ${m}`, ...(n === 1 ? [] : [`${m} × ${n} = ${goers}`]), `${goers} × ${mon(p, c)} = ${mon(total, c)}`], {pre: c});
    }
  }});
T({id: 'ff-5a', type: 5, needs: ['F4'], areas: ['FF'], skel: 'compare-fractions-of-different-amounts', ctx: 'money', style: 'plain', cur: 'both', marks: 3,
  desc: 'two people save different fractions of different amounts: who saves more, and how much more',
  gen: () => {
    const c = cur2(), [A, B] = two(), D = [2, 3, 4, 5, 6, 8, 10];
    for (;;) {
      const d1 = pick(D), d2 = pick(D), n1 = ri(1, d1 - 1), n2 = ri(1, d2 - 1), m1 = ri(3, 12), m2 = ri(3, 12);
      if (gcd(n1, d1) !== 1 || gcd(n2, d2) !== 1) continue;
      const a1 = d1 * m1, a2 = d2 * m2, s1 = n1 * m1, s2 = n2 * m2;
      if (s1 === s2 || a1 === a2 || n1 * d2 === n2 * d1 || a1 > 100 || a2 > 100) continue;
      const first = s1 > s2, diff = Math.abs(s1 - s2);
      return W(`${A} saves ${F(n1, d1)} of ${mon(a1, c)}. ${B} saves ${F(n2, d2)} of ${mon(a2, c)}. Who saves more money? How much more does that person save?`, diff,
        [`${A}: ${a1} ÷ ${d1} = ${m1}${n1 === 1 ? '' : `, ${m1} × ${n1} = ${s1}`}`, `${B}: ${a2} ÷ ${d2} = ${m2}${n2 === 1 ? '' : `, ${m2} × ${n2} = ${s2}`}`, `${mon(Math.max(s1, s2), c)} − ${mon(Math.min(s1, s2), c)} = ${mon(diff, c)}`],
        {pre: c, pick: {opts: [A, B], a: first ? A : B}});
    }
  }});
T({id: 'ff-5b', type: 5, needs: ['F4'], areas: ['FF'], skel: 'frac-find-the-whole', ctx: 'school', style: 'edexcel', cur: '', marks: 2,
  desc: 'a fraction of a book is a given number of pages: find the pages in the whole book (working backwards)',
  gen: () => {
    const name = nm(), what = pick(['book', 'novel', 'story book']);
    for (;;) {
      const d = pick([3, 4, 5, 6, 8, 10]), n = Math.random() < .15 ? 1 : ri(2, d - 1), part = ri(6, 30), whole = d * part, pages = n * part;
      if (gcd(n, d) !== 1 || whole < 60 || whole > 250) continue;
      const steps = n === 1 ? [`${d} × ${pages} = ${whole}`] : [`${pages} ÷ ${n} = ${part}`, `${part} × ${d} = ${whole}`];
      return W(`${name} has read ${F(n, d)} of a ${what}. This is ${pages} pages. Work out the number of pages in the whole ${what}. You must show all your working.`, whole, steps);
    }
  }});
T({id: 'nm-1a', type: 1, needs: ['N22'], areas: ['NM'], skel: 'near-hundred-subtract', ctx: 'shopping', style: 'plain', cur: 'both', marks: 1,
  desc: 'three-digit amount, buy something costing 99, 199 or 299: money left, by taking the round number then adding 1 back',
  gen: () => {
    const c = cur2(), name = nm(), cost = pick([99, 199, 299]), r = cost + 1;
    const item = pick({99: ['a pair of trainers', 'a jacket', 'a pair of headphones', 'a watch'], 199: ['a tablet', 'a bike', 'a scooter', 'a games console'], 299: ['a bike', 'a laptop', 'a sofa', 'a television']}[cost]);
    const have = Math.min(999, ri(cost + 21, cost + 420)), x = have - r, ans = have - cost;
    return W(`${name} has ${mon(have, c)}. ${name} buys ${item} for ${mon(cost, c)}. Work out how much money ${name} has left.`, ans, [`${mon(have, c)} − ${mon(r, c)} = ${mon(x, c)}`, `${mon(x, c)} + 1 = ${mon(ans, c)}`], {pre: c});
  }});
T({id: 'nm-1b', type: 1, needs: ['N12'], areas: ['NM'], skel: 'mult-multiples-of-ten', ctx: 'school', style: 'plain', cur: '', marks: 1,
  desc: 'equal groups where both numbers are multiples of 10 or 100: how many altogether, using the times-table fact',
  gen: () => {
    const x = ri(2, 9), y = ri(2, 9), big = Math.random() < .35;
    const [one, pl, verb, thing] = big ? pick([['pack', 'packs', 'has', 'sheets of paper'], ['lorry', 'lorries', 'carries', 'bricks'], ['box', 'boxes', 'holds', 'paper clips']])
      : pick([['box', 'boxes', 'holds', 'exercise books'], ['row', 'rows', 'has', 'seats'], ['pack', 'packs', 'contains', 'pencils'], ['shelf', 'shelves', 'holds', 'books'], ['crate', 'crates', 'holds', 'bottles']]);
    const a = x * 10, b = y * (big ? 100 : 10);
    return W(`There are ${a} ${pl}. Each ${one} ${verb} ${b} ${thing}. Work out how many ${thing} there are altogether.`, a * b, [`${x} × ${y} = ${x * y}`, `${a} × ${b} = ${a * b}`]);
  }});
T({id: 'nm-2a', type: 2, needs: ['N22'], areas: ['NM'], skel: 'near-hundred-start-unknown-or-compare', ctx: 'shopping', style: 'plain', cur: 'both', marks: 1,
  desc: 'random: start unknown after spending 29, 39, 99 or 199, or how much more one costs than a 29/39/99/199 item (round and adjust)',
  gen: () => {
    const c = cur2(), name = nm(), s = pick([29, 39, 99, 199]), r = s + 1, big = s > 50;
    if (Math.random() < .5) {
      const left = big ? ri(110, 520) : ri(31, 400), start = left + s;
      return W(`After spending ${mon(s, c)}, ${name} has ${mon(left, c)} left. Work out how much money ${name} had at first.`, start, [`${mon(left, c)} + ${mon(r, c)} = ${mon(left + r, c)}`, `${mon(left + r, c)} − 1 = ${mon(start, c)}`], {pre: c});
    }
    const [i1, i2] = pick(big ? [['bike', 'scooter'], ['laptop', 'tablet'], ['sofa', 'armchair'], ['television', 'radio']] : [['jacket', 'scarf'], ['pair of trainers', 'cap'], ['bag', 'purse']]);
    const X = s + (big ? ri(51, 350) : ri(21, 150)), diff = X - s;
    const art = w => /^[aeiou]/.test(w) ? 'an' : 'a';
    return W(`${art(i1) === 'an' ? 'An' : 'A'} ${i1} costs ${mon(X, c)} and ${art(i2)} ${i2} costs ${mon(s, c)}. Work out how much more the ${i1} costs.`, diff, [`${mon(X, c)} − ${mon(r, c)} = ${mon(X - r, c)}`, `${mon(X - r, c)} + 1 = ${mon(diff, c)}`], {pre: c});
  }});
T({id: 'nm-2b', type: 2, needs: ['N12'], areas: ['NM'], skel: 'scale-up-or-share-multiples-of-ten', ctx: 'school', style: 'plain', cur: '', marks: 1,
  desc: 'random direction: boxes times items in each box (multiples of 10 and 100), or a total packed equally to find the number in each',
  gen: () => {
    const x = ri(2, 9), y = ri(2, 9), big = Math.random() < .35;
    const [one, pl, thing] = big ? pick([['box', 'boxes', 'paper clips'], ['packet', 'packets', 'sheets of paper'], ['bag', 'bags', 'beads']]) : pick([['box', 'boxes', 'pencils'], ['bag', 'bags', 'marbles'], ['crate', 'crates', 'oranges'], ['tray', 'trays', 'cupcakes']]);
    const a = x * 10, b = y * (big ? 100 : 10), t = a * b;
    if (Math.random() < .5) return W(`A school has ${a} ${pl}. Each ${one} holds ${b} ${thing}. Work out how many ${thing} there are altogether.`, t, [`${x} × ${y} = ${x * y}`, `${a} × ${b} = ${t}`]);
    return W(`A school packs ${t} ${thing} equally into ${a} ${pl}. Work out how many ${thing} are in each ${one}.`, b, [`${x * y} ÷ ${x} = ${y}`, `${t} ÷ ${a} = ${b}`]);
  }});
})();
// wp-batch-7-whole-numbers-early.js
(() => {
var wnCarry = (a, b) => { let c = 0; while (a > 0 || b > 0 || c > 0) { const s = a % 10 + b % 10 + c; if (s >= 10) return true; c = 0; a = Math.floor(a / 10); b = Math.floor(b / 10); } return false; };
var wnBorrow = (a, b) => { let br = 0; while (a > 0 || b > 0) { if (a % 10 - br < b % 10) return true; br = 0; a = Math.floor(a / 10); b = Math.floor(b / 10); } return false; };
T({id: 'wn-1a', type: 1, needs: ['A7'], areas: ['A'], skel: 'add-two-small-amounts', ctx: 'school', style: 'plain', cur: '', marks: 1,
  desc: 'two amounts of 10 or less added: altogether (two colours) or now (some more)',
  gen: () => {
    const name = nm(), a = ri(3, 10), b = ri(3, 10);
    if (Math.random() < .5) {
      const [obj, c1, c2] = pick([['pens', 'red', 'blue'], ['balloons', 'red', 'green'], ['marbles', 'blue', 'yellow'], ['crayons', 'red', 'orange'], ['counters', 'black', 'white'], ['flowers', 'pink', 'white'], ['pencils', 'green', 'yellow']]);
      return W(`${name} has ${a} ${c1} ${obj} and ${b} ${c2} ${obj}. Work out how many ${obj} ${name} has altogether.`, a + b, [`${a} + ${b} = ${a + b}`]);
    }
    const obj = pick(['stickers', 'cards', 'stamps', 'shells', 'toy cars', 'badges', 'books', 'rulers']);
    return W(`${name} has ${a} ${obj}. ${name} gets ${b} more. Work out how many ${obj} ${name} has now.`, a + b, [`${a} + ${b} = ${a + b}`]);
  }});
T({id: 'wn-1b', type: 1, needs: ['S8'], areas: ['S'], skel: 'sub-within-20', ctx: 'food', style: 'plain', cur: '', marks: 1,
  desc: 'start from 11 to 20, take away 2 to 9 (eats, gives away, sells): how many are left',
  gen: () => {
    for (;;) {
      const name = nm(), n = ri(11, 20), k = ri(2, 9), food = pick(['apples', 'cupcakes', 'grapes', 'biscuits', 'strawberries', 'cherries', 'muffins', 'sweets']), verb = pick(['eats', 'gives away', 'sells']);
      if (n - k < 2) continue;
      return W(`${name} has ${n} ${food}. ${name} ${verb} ${k} of them. Work out how many ${food} are left.`, n - k, [`${n} − ${k} = ${n - k}`]);
    }
  }});
T({id: 'wn-1c', type: 1, needs: ['M5'], areas: ['M'], skel: 'mult-groups-of-2-5-10', ctx: 'shopping', style: 'plain', cur: '', marks: 1,
  desc: 'equal groups of 2, 5 or 10 bought: how many altogether',
  gen: () => {
    const name = nm(), n = ri(2, 10), [one, pl, thing, k] = pick([['pack', 'packs', 'pens', 5], ['bag', 'bags', 'apples', 5], ['box', 'boxes', 'eggs', 10], ['packet', 'packets', 'stickers', 10], ['pair', 'pairs', 'socks', 2], ['carton', 'cartons', 'pencils', 10], ['bunch', 'bunches', 'bananas', 5], ['tube', 'tubes', 'sweets', 10]]);
    return W(`${name} buys ${n} ${pl}. Each ${one} has ${k} ${thing}. Work out how many ${thing} ${name} buys altogether.`, n * k, [`${n} × ${k} = ${n * k}`]);
  }});
T({id: 'wn-1d', type: 1, needs: ['D5'], areas: ['D'], skel: 'div-share-by-2-5-10', ctx: 'food', style: 'plain', cur: '', marks: 1,
  desc: 'random: share equally between 2, 5 or 10, or put into groups of 2, 5 or 10 (a times-table total)',
  gen: () => {
    const name = nm(), k = pick([2, 5, 10]), m = ri(2, 10), t = k * m, food = pick(['sweets', 'grapes', 'strawberries', 'biscuits', 'cherries', 'slices of pizza']);
    if (Math.random() < .5) {
      const [pl, one] = pick([['friends', 'friend'], ['plates', 'plate'], ['bags', 'bag']]);
      return W(`${name} shares ${t} ${food} equally between ${k} ${pl}. Work out how many ${food} each ${one} gets.`, m, [`${t} ÷ ${k} = ${m}`]);
    }
    return W(`${name} puts ${t} ${food} into groups of ${k}. Work out how many groups there are.`, m, [`${t} ÷ ${k} = ${m}`]);
  }});
T({id: 'wn-2a', type: 2, needs: ['A7', 'S8'], areas: ['A', 'S'], skel: 'add-or-sub-within-20-from-story', ctx: 'leisure', style: 'plain', cur: '', marks: 1, tw: ['back'],
  desc: 'within 20, three versions: "more" then add, "fewer" then subtract, or the start unknown with "more" (subtract); steps say which and why',
  gen: () => {
    const [A, B] = two(), obj = pick(['marbles', 'cards', 'stickers', 'stamps', 'toy cars', 'shells']), v = pick(['add', 'sub', 'start']);
    if (v === 'add') {
      const a = ri(3, 14), b = ri(2, 20 - a);
      return W(`${A} has ${a} ${obj}. ${A} is given ${b} more. Work out how many ${obj} ${A} has now.`, a + b, [`More, so add: ${a} + ${b} = ${a + b}`]);
    }
    if (v === 'sub') {
      const a = ri(8, 20), b = ri(2, a - 2);
      return W(`${A} has ${a} ${obj}. ${B} has ${b} fewer ${obj} than ${A}. Work out how many ${obj} ${B} has.`, a - b, [`Fewer, so take away: ${a} − ${b} = ${a - b}`]);
    }
    const y = ri(8, 20), b = ri(2, y - 2);
    return W(`${A} had some ${obj}. ${A} was given ${b} more. Now ${A} has ${y}. Work out how many ${obj} ${A} had at first.`, y - b, [`${b} more were added, so take them away: ${y} − ${b} = ${y - b}`]);
  }});
T({id: 'wn-2b', type: 2, needs: ['N5'], areas: ['A', 'S', 'X'], skel: 'start-unknown-two-digit', ctx: 'money', style: 'plain', cur: 'both', marks: 1, tw: ['back'],
  desc: 'start unknown after spending, giving away or losing (sounds like subtraction, needs addition); half money, half objects',
  gen: () => {
    const name = nm(), s = ri(11, 60), l = ri(11, 99 - s), start = s + l;
    if (Math.random() < .5) {
      const c = cur2(), [verb, tail] = pick([['spends', ' on a game'], ['spends', ' on a present'], ['spends', ' on a toy'], ['gives away', ' to a charity']]);
      return W(`${name} ${verb} ${mon(s, c)}${tail}. ${name} has ${mon(l, c)} left. Work out how much money ${name} had at first.`, start, [`Add back the ${mon(s, c)}: ${mon(l, c)} + ${mon(s, c)} = ${mon(start, c)}`], {pre: c});
    }
    const [verb, thing, tail] = pick([['loses', 'cards', ''], ['gives away', 'stickers', ' to friends'], ['loses', 'points', ' in a quiz'], ['uses', 'tokens', ' at the arcade']]);
    return W(`${name} ${verb} ${s} ${thing}${tail}. ${name} has ${l} ${thing} left. Work out how many ${thing} ${name} had at first.`, start, [`Add back the ${s}: ${l} + ${s} = ${start}`]);
  }});
T({id: 'wn-2c', type: 2, needs: ['N5'], areas: ['A', 'X'], skel: 'fewer-than-means-add', ctx: 'sport', style: 'plain', cur: '', marks: 1,
  desc: 'random: "fewer than" where the answer is found by adding, or "more than" where the answer is found by subtracting',
  gen: () => {
    const [A, B] = two(), [verb, base, thing] = pick([['scored', 'score', 'points'], ['scored', 'score', 'runs'], ['did', 'do', 'press-ups'], ['did', 'do', 'sit-ups']]), d = ri(6, 25);
    if (Math.random() < .5) {
      const x = ri(20, 74), ans = x + d;
      return W(`${A} ${verb} ${d} fewer ${thing} than ${B}. ${A} ${verb} ${x} ${thing}. Work out how many ${thing} ${B} ${base === 'score' ? 'scored' : 'did'}.`, ans, [`${A} has fewer, so ${B} has more. Add: ${x} + ${d} = ${ans}`]);
    }
    const y = ri(35, 95), ans = y - d;
    return W(`${B} ${verb} ${d} more ${thing} than ${A}. ${B} ${verb} ${y} ${thing}. Work out how many ${thing} ${A} ${base === 'score' ? 'scored' : 'did'}.`, ans, [`${B} has more, so ${A} has fewer. Take away: ${y} − ${d} = ${ans}`]);
  }});
T({id: 'wn-2d', type: 2, needs: ['M5', 'D5'], areas: ['M', 'D'], skel: 'groups-total-or-count', ctx: 'school', style: 'plain', cur: '', marks: 1,
  desc: 'random: number of equal groups of 2, 5 or 10 given and the total asked, or the total given and the number of groups asked',
  gen: () => {
    const n = ri(2, 10), S = [
      {k: 5, mul: `There are ${n} teams. Each team has 5 players. Work out how many players there are altogether.`, div: t => `There are ${t} players. They make teams of 5. Work out how many teams there are.`},
      {k: 2, mul: `There are ${n} pairs of students. Work out how many students there are altogether.`, div: t => `${t} students work in pairs. Work out how many pairs there are.`},
      {k: 10, mul: `A hall has ${n} rows of 10 chairs. Work out how many chairs there are altogether.`, div: t => `A hall has ${t} chairs in rows of 10. Work out how many rows there are.`},
      {k: 5, mul: `A café has ${n} tables. Each table has 5 chairs. Work out how many chairs there are altogether.`, div: t => `A café has ${t} chairs. Each table has 5 chairs. Work out how many tables there are.`},
      {k: 10, mul: `A teacher has ${n} boxes of 10 pencils. Work out how many pencils there are altogether.`, div: t => `A teacher has ${t} pencils in boxes of 10. Work out how many boxes there are.`}], s = pick(S), t = n * s.k;
    if (Math.random() < .5) return W(s.mul, t, [`Equal groups, so multiply: ${n} × ${s.k} = ${t}`]);
    return W(s.div(t), n, [`Putting into equal groups, so divide: ${t} ÷ ${s.k} = ${n}`]);
  }});
T({id: 'wn-2e', type: 2, needs: ['KX'], areas: ['M', 'D'], skel: 'times-as-many', ctx: 'nature', style: 'plain', cur: '', marks: 1,
  desc: 'random: "times as many" to find the larger number (multiply) or the smaller number (divide)',
  gen: () => {
    const [place, a, b] = pick([['A pond', 'frogs', 'fish'], ['A farm', 'sheep', 'hens'], ['A zoo', 'lions', 'monkeys'], ['A park', 'ducks', 'pigeons'], ['A beach', 'crabs', 'shells'], ['A field', 'cows', 'sheep'], ['A garden', 'bees', 'butterflies']]);
    const s = ri(2, 12), m = ri(2, 9), t = s * m;
    if (Math.random() < .5) return W(`${place} has ${s} ${a}. It has ${m} times as many ${b} as ${a}. Work out how many ${b} it has.`, t, [`${m} times as many, so multiply: ${s} × ${m} = ${t}`]);
    return W(`${place} has ${t} ${b}. That is ${m} times as many as the number of ${a}. Work out how many ${a} there are.`, s, [`${m} times as many, so divide: ${t} ÷ ${m} = ${s}`]);
  }});
T({id: 'wn-2f', type: 2, needs: ['M12'], areas: ['M', 'D'], skel: 'cost-of-many-or-one', ctx: 'shopping', style: 'plain', cur: 'both', marks: 1,
  desc: 'random: cost of one (whole number 2 to 12) times a number of items, or the cost of several shared to find the cost of one',
  gen: () => {
    const c = cur2(), p = ri(2, 12), n = ri(2, 12), t = p * n, [one, pl] = pick([['notebook', 'notebooks'], ['ruler', 'rulers'], ['ticket', 'tickets'], ['magazine', 'magazines'], ['sandwich', 'sandwiches'], ['toy car', 'toy cars'], ['T-shirt', 'T-shirts']]);
    if (Math.random() < .5) return W(`One ${one} costs ${mon(p, c)}. Work out the cost of ${n} ${pl}.`, t, [`${n} × ${mon(p, c)} = ${mon(t, c)}`], {pre: c});
    return W(`${n} ${pl} cost ${mon(t, c)} altogether. Work out the cost of one ${one}.`, p, [`${mon(t, c)} ÷ ${n} = ${mon(p, c)}`], {pre: c});
  }});
T({id: 'wn-2g', type: 2, needs: ['WA', 'WS'], areas: ['NW'], skel: 'big-numbers-add-or-subtract', ctx: 'travel', style: 'plain', cur: '', marks: 1,
  desc: 'three- and four-digit numbers needing column methods: a total, a difference, or a whole when the part done and the part left are given',
  gen: () => {
    const kind = pick(['add', 'sub', 'start']), km = Math.random() < .7;
    if (kind === 'start') {
      let a, b; do { a = ri(1100, 5900); b = ri(1100, 5900); } while (!wnCarry(a, b));
      const [v, done, left] = pick([['plane', 'flown', 'fly'], ['ship', 'sailed', 'sail'], ['train', 'travelled', 'travel']]);
      return W(`A ${v} has ${done} ${a} km. It has ${b} km still to ${left}. Work out the length of the whole journey.`, a + b, [`Whole journey = part done + part left: ${a} + ${b} = ${a + b}`], {suf: ' km'});
    }
    if (kind === 'add') {
      let a, b; do { a = ri(1100, 6900); b = ri(300, 4900); } while (!wnCarry(a, b) || a + b > 9999);
      if (km) { const v = pick(['lorry', 'coach', 'train', 'ship']); return W(`A ${v} travels ${a} km in week one and ${b} km in week two. Work out how far the ${v} travels altogether.`, a + b, [`${a} + ${b} = ${a + b}`], {suf: ' km'}); }
      return W(`A railway station has ${a} passengers on Saturday and ${b} passengers on Sunday. Work out the total number of passengers.`, a + b, [`${a} + ${b} = ${a + b}`]);
    }
    let a, b; do { a = ri(2000, 9500); b = ri(500, a - 300); } while (!wnBorrow(a, b));
    if (km) { const [v1, v2] = pick([['lorry', 'coach'], ['train', 'bus'], ['ship', 'ferry']]); return W(`A ${v1} travels ${a} km. A ${v2} travels ${b} km. Work out how much further the ${v1} travels than the ${v2}.`, a - b, [`${a} − ${b} = ${a - b}`], {suf: ' km'}); }
    return W(`A ferry carries ${a} passengers in July and ${b} passengers in June. Work out how many more passengers it carries in July.`, a - b, [`${a} − ${b} = ${a - b}`]);
  }});
T({id: 'wn-2h', type: 2, needs: ['WD1'], areas: ['NW', 'D'], skel: 'div-remainder-round-down', ctx: 'food', style: 'plain', cur: '', marks: 2, tw: ['interpret'],
  desc: 'a total that does not divide exactly packed into boxes of 6, 8 or 12: how many full boxes (round down)',
  gen: () => {
    for (;;) {
      const t = ri(100, 400), k = pick([6, 8, 12]);
      if (t % k === 0) continue;
      const q = Math.floor(t / k), r = t % k, [thing, pack] = pick([['cupcakes', 'baker'], ['eggs', 'farmer'], ['cookies', 'baker'], ['muffins', 'baker'], ['oranges', 'shopkeeper']]);
      return W(`A ${pack} has ${t} ${thing}. The ${pack} packs them into boxes of ${k}. Work out how many full boxes the ${pack} can fill.`, q, [`${t} ÷ ${k} = ${q} remainder ${r}`, `Only full boxes count, so ${q} boxes`]);
    }
  }});
})();
// wp-batch-8-whole-numbers-twists.js
(() => {
var wtClock = (h, m) => String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
var wtSplit = (n, t) => { const tens = Math.floor(t / 10) * 10, u = t % 10; return `${n} × ${t} = ${n} × ${tens} + ${n} × ${u} = ${n * tens} + ${n * u} = ${n * t}`; };
T({id: 'wn-3a', type: 3, needs: ['N12', 'N5'], areas: ['NM', 'X'], skel: 'minutes-and-seconds-to-seconds', ctx: 'sport', style: 'cam', cur: '', marks: 2,
  desc: 'a time in minutes and seconds (a run, a song, a swim, a rowing session) written in seconds',
  gen: () => {
    const name = nm(), m = ri(2, 9), s = ri(5, 55), t = m * 60 + s, tx = `${m} minutes ${s} seconds`;
    const q = pick([`${name} runs a 3 km race in ${tx}.`, `A song lasts ${tx}.`, `${name} swims 400 m in ${tx}.`, `${name} does a rowing session that lasts ${tx}.`]);
    return W(`${q} Work out this time in seconds.`, t, [`${m} × 60 = ${m * 60}`, `${m * 60} + ${s} = ${t}`], {suf: ' seconds'});
  }});
T({id: 'wn-3b', type: 3, needs: ['N5'], areas: ['X', 'S'], skel: 'duration-between-clock-times', ctx: 'travel', style: 'plain', cur: '', marks: 2,
  desc: 'start and end clock times (24-hour) in the same morning or afternoon, crossing at least one hour: how many minutes',
  gen: () => {
    for (;;) {
      const sh = pick([6, 7, 8, 9, 10, 13, 14, 15, 16, 17]), sm = ri(1, 59), dur = ri(20, 170), end = sh * 60 + sm + dur, eh = Math.floor(end / 60), em = end % 60;
      if (eh <= sh || (sh < 12 && eh >= 12)) continue;
      const st = wtClock(sh, sm), en = wtClock(eh, em), next = wtClock(sh + 1, 0), p1 = 60 - sm, whole = eh - sh - 1, nums = [p1], steps = [`${st} to ${next} = ${p1} ${p1 === 1 ? 'minute' : 'minutes'}`];
      if (whole > 0) { steps.push(`${next} to ${wtClock(eh, 0)} = ${whole} ${whole === 1 ? 'hour' : 'hours'} = ${whole * 60} minutes`); nums.push(whole * 60); }
      if (em > 0) { steps.push(`${wtClock(eh, 0)} to ${en} = ${em} ${em === 1 ? 'minute' : 'minutes'}`); nums.push(em); }
      if (nums.length > 1) steps.push(`${nums.join(' + ')} = ${dur} minutes`);
      const q = pick([`A bus leaves the station at ${st} and arrives in town at ${en}. Work out how long the journey takes, in minutes.`, `A train leaves at ${st} and arrives at ${en}. Work out how long the journey takes, in minutes.`, `A film starts at ${st} and ends at ${en}. Work out how long the film lasts, in minutes.`, `A coach leaves school at ${st} and gets to the museum at ${en}. Work out how long the journey takes, in minutes.`]);
      return W(q, dur, steps, {suf: ' minutes'});
    }
  }});
T({id: 'wn-3c', type: 3, needs: ['WM2', 'WS'], areas: ['NW'], skel: 'mult-then-sub-big', ctx: 'work', style: 'edexcel', cur: '', marks: 2,
  desc: 'a stock of 1000 to 5000 items, some boxes of 3-digit size sent out: how many are left (multiply, then subtract)',
  gen: () => {
    let b, n, total;
    do { b = ri(3, 9); n = ri(101, 999); } while (n % 10 === 0 || b * n > 4900);
    total = b * n;
    const s = ri(Math.max(1000, total + 60), 5000), place = pick(['A warehouse', 'A school shop', 'A factory', 'A supplier']), item = pick(['pencils', 'notebooks', 'tins of beans', 'books', 'bottles of water', 'floor tiles']);
    return W(`${place} has ${s} ${item}. It sends out ${b} boxes. Each box has ${n} ${item}. Work out how many ${item} are left. You must show all your working.`, s - total, [`${b} × ${n} = ${total}`, `${s} − ${total} = ${s - total}`]);
  }});
T({id: 'wn-3d', type: 3, needs: ['N21', 'N5'], areas: ['NM', 'X'], skel: 'laps-total-seconds', ctx: 'sport', style: 'plain', cur: '', marks: 2,
  desc: 'laps of equal time in seconds (not a multiple of 10), then a rest: total time in seconds',
  gen: () => {
    const name = nm(), n = ri(3, 6), r = ri(15, 45);
    let t; do t = ri(41, 89); while (t % 10 === 0);
    const [verb, one] = pick([['swims', 'length of a pool'], ['cycles', 'lap of a track'], ['runs', 'lap of a track']]), lap = one.split(' ')[0];
    return W(`${name} ${verb} ${n} ${lap}s. Each ${lap} takes ${t} seconds. Then ${name} rests for ${r} seconds. Work out how long this takes altogether, in seconds.`, n * t + r,
      [wtSplit(n, t), `${n * t} + ${r} = ${n * t + r}`], {suf: ' seconds'});
  }});
T({id: 'wn-4a', type: 4, needs: ['N5', 'X6'], areas: ['A', 'S', 'X'], skel: 'sum-and-difference', ctx: 'people', style: 'plain', cur: '', marks: 3,
  desc: 'random: total and difference given; find the smaller amount (halve) or the larger amount (halve, then add the difference back)',
  gen: () => {
    const [A, B] = two(), thing = pick(['cards', 'stamps', 'stickers', 'marbles', 'points']), T2 = ri(24, 98);
    let d; do d = ri(2, Math.min(30, T2 - 8)); while ((T2 - d) % 2);
    const small = (T2 - d) / 2, large = small + d, steps = [`${T2} − ${d} = ${T2 - d}`, `${T2 - d} ÷ 2 = ${small}`];
    if (Math.random() < .5) return W(`${A} and ${B} have ${T2} ${thing} altogether. ${A} has ${d} more ${thing} than ${B}. Work out how many ${thing} ${B} has.`, small, steps);
    steps.push(`${small} + ${d} = ${large}`);
    return W(`${A} and ${B} have ${T2} ${thing} altogether. ${A} has ${d} more ${thing} than ${B}. Work out how many ${thing} ${A} has.`, large, steps);
  }});
T({id: 'wn-4b', type: 4, needs: ['N5'], areas: ['A', 'S', 'X'], skel: 'bus-several-stops', ctx: 'travel', style: 'plain', cur: '', marks: 3, tw: ['extra'],
  desc: 'a bus through three stops (some off, some on); one number is not needed: the departure time, the bus number or the number of seats',
  gen: () => {
    for (;;) {
      const start = ri(20, 45), offs = [], ons = [], counts = [start];
      let c = start, ok = true;
      for (let i = 0; i < 3; i++) {
        const off = ri(3, Math.min(15, c - 5)), on = ri(2, 15);
        offs.push(off); ons.push(on); c = c - off + on; counts.push(c);
        if (c < 5) { ok = false; break; }
      }
      if (!ok) continue;
      const seats = Math.max(...counts) + ri(5, 15), extra = pick(['time', 'number', 'seats']);
      const open = extra === 'time' ? `A bus leaves the station at ${wtClock(ri(6, 18), ri(0, 11) * 5)} with ${start} passengers.`
        : extra === 'number' ? `The number ${ri(11, 99)} bus leaves the station with ${start} passengers.` : `A bus with ${seats} seats leaves the station with ${start} passengers.`;
      const ord = ['first', 'second', 'third'], stops = [0, 1, 2].map(i => `At the ${ord[i]} stop, ${offs[i]} ${i === 0 ? 'passengers ' : ''}get off and ${ons[i]} get on.`).join(' ');
      return W(`${open} ${stops} Work out how many passengers are on the bus after the third stop.`, c, [0, 1, 2].map(i => `${counts[i]} − ${offs[i]} + ${ons[i]} = ${counts[i + 1]}`));
    }
  }});
T({id: 'wn-4c', type: 4, needs: ['WD1', 'N5'], areas: ['NW', 'D', 'X'], skel: 'how-many-more-to-fill', ctx: 'food', style: 'aqa', cur: '', marks: 3, tw: ['interpret'],
  desc: 'items packed in boxes of 6, 8 or 12 with a last box not full: how many more are needed to fill it',
  gen: () => {
    for (;;) {
      const n = ri(100, 300), k = pick([6, 8, 12]), r = n % k;
      if (r === 0) continue;
      const [thing, pack] = pick([['cupcakes', 'baker'], ['eggs', 'farmer'], ['cookies', 'baker'], ['muffins', 'baker'], ['oranges', 'shopkeeper']]);
      return W(`A ${pack} has ${n} ${thing}. The ${pack} packs them into boxes of ${k}. The last box is not full. Work out how many more ${thing} are needed to fill the last box. You must show your working.`, k - r,
        [`${n} ÷ ${k} = ${Math.floor(n / k)} remainder ${r}`, `${k} − ${r} = ${k - r}`]);
    }
  }});
T({id: 'wn-4d', type: 4, needs: ['WM3', 'WS'], areas: ['NW', 'M'], skel: 'two-products-then-change', ctx: 'leisure', style: 'cam', cur: '$', marks: 3,
  desc: 'two kinds of ticket (2-digit numbers, 2-digit whole-dollar prices, no multiples of 10) paid for with $500, $1000 or $2000: the change',
  gen: () => {
    const m10 = () => { let x; do x = ri(11, 49); while (x % 10 === 0); return x; }, n10 = () => { let x; do x = ri(11, 60); while (x % 10 === 0); return x; };
    for (;;) {
      const pay = pick([500, 1000, 2000]), a = n10(), b = n10(), p = m10(), q = m10();
      if (p <= q) continue;
      const t1 = a * p, t2 = b * q, t = t1 + t2;
      if (t > pay - 20 || t < pay * .5) continue;
      const [k1, k2, ev] = pick([['adult', 'child', 'show'], ['standard', 'premium', 'concert'], ['adult', 'junior', 'football match']]);
      const an = w => /^[aeiou]/.test(w) ? 'An' : 'A', lo = k1 === 'standard';
      const n1 = lo ? b : a, n2 = lo ? a : b, c1 = lo ? q : p, c2 = lo ? p : q;
      return W(`A club buys ${n1} ${k1} tickets and ${n2} ${k2} tickets for a ${ev}. ${an(k1)} ${k1} ticket costs ${mon(c1, '$')}. ${an(k2)} ${k2} ticket costs ${mon(c2, '$')}. The club pays with ${mon(pay, '$')}. Calculate how much change the club gets.`, pay - t,
        [`${n1} × ${c1} = ${n1 * c1}`, `${n2} × ${c2} = ${n2 * c2}`, `${n1 * c1} + ${n2 * c2} = ${t}`, `${pay} − ${t} = ${pay - t}`], {pre: '$'});
    }
  }});
T({id: 'wn-5a', type: 5, needs: ['M12', 'N5'], areas: ['M', 'S'], skel: 'multibuy-or-single-better', ctx: 'shopping', style: 'plain', cur: 'both', marks: 3,
  desc: 'single price or a "3 for" or "4 for" deal (cheaper about 3 times in 4, dearer otherwise); deals plus singles or all singles: which is cheaper, and by how much',
  gen: () => {
    const c = cur2(), name = nm(), p = ri(2, 12), d = pick([3, 4]), [one, pl] = pick([['pen', 'pens'], ['notebook', 'notebooks'], ['bottle of juice', 'bottles of juice'], ['T-shirt', 'T-shirts'], ['cake', 'cakes'], ['sandwich', 'sandwiches']]);
    let n; do n = ri(d + 1, 11); while (n % d === 0);
    const D = Math.random() < .75 ? d * p - ri(1, Math.min(p, 4)) : d * p + ri(1, 3), k = Math.floor(n / d), r = n % d, A = n * p, B = k * D + r * p, cheap = B < A ? 'Deals and singles' : 'All singly', hi = Math.max(A, B), lo = Math.min(A, B);
    const steps = [`All singly: ${n} × ${mon(p, c)} = ${mon(A, c)}`, `${k} ${k === 1 ? 'deal' : 'deals'}: ${k} × ${mon(D, c)} = ${mon(k * D, c)}`, `Singles left: ${r} × ${mon(p, c)} = ${mon(r * p, c)}`, `Deals and singles: ${mon(k * D, c)} + ${mon(r * p, c)} = ${mon(B, c)}`, `${mon(hi, c)} − ${mon(lo, c)} = ${mon(hi - lo, c)}`];
    return W(`A shop sells ${pl} for ${mon(p, c)} each, or ${d} for ${mon(D, c)}. ${name} needs ${n} ${pl}. ${name} can buy them all singly, or buy as many deals as possible and the rest singly. Which way is cheaper? Work out how much cheaper it is.`, hi - lo, steps,
      {pre: c, pick: {opts: ['All singly', 'Deals and singles'], a: cheap}});
  }});
T({id: 'wn-5b', type: 5, needs: ['KX', 'N5'], areas: ['M', 'D', 'X'], skel: 'think-of-a-number-reverse', ctx: 'school', style: 'plain', cur: '', marks: 2, tw: ['back'],
  desc: 'random: think of a number, multiply then add, multiply then subtract, or add then multiply; the result is given, find the number',
  gen: () => {
    const name = nm(), x = ri(2, 12), m = ri(2, 9), v = pick(['ma', 'ms', 'am']);
    if (v === 'ma') {
      const c = ri(2, 15), r = x * m + c;
      return W(`${name} thinks of a number. ${name} multiplies it by ${m}, then adds ${c}. The answer is ${r}. Work out the number ${name} thought of.`, x, [`${r} − ${c} = ${x * m}`, `${x * m} ÷ ${m} = ${x}`]);
    }
    if (v === 'ms') {
      const c = ri(2, Math.min(15, x * m - 1)), r = x * m - c;
      return W(`${name} thinks of a number. ${name} multiplies it by ${m}, then subtracts ${c}. The answer is ${r}. Work out the number ${name} thought of.`, x, [`${r} + ${c} = ${x * m}`, `${x * m} ÷ ${m} = ${x}`]);
    }
    const a = ri(2, 15), r = (x + a) * m;
    return W(`${name} thinks of a number. ${name} adds ${a}, then multiplies the answer by ${m}. The answer is ${r}. Work out the number ${name} thought of.`, x, [`${r} ÷ ${m} = ${x + a}`, `${x + a} − ${a} = ${x}`]);
  }});
T({id: 'wn-5c', type: 5, needs: ['N21', 'N5'], areas: ['NM', 'X'], skel: 'compare-two-race-times', ctx: 'sport', style: 'aqa', cur: '', marks: 3,
  desc: 'two runners, different numbers of laps (3 to 5) at different lap times in seconds: who takes less time altogether, and by how many seconds',
  gen: () => {
    const lt = () => { let t; do t = ri(45, 95); while (t % 10 === 0); return t; };
    for (;;) {
      const [A, B] = two(), n1 = ri(3, 5), n2 = ri(3, 5), t1 = lt(), t2 = lt();
      if (n1 === n2) continue;
      const T1 = n1 * t1, T2 = n2 * t2, diff = Math.abs(T1 - T2);
      if (diff < 4) continue;
      const quick = T1 < T2 ? A : B;
      return W(`${A} and ${B} are training on a track. ${A} runs ${n1} laps. Each of ${A}'s laps takes ${t1} seconds. ${B} runs ${n2} laps. Each of ${B}'s laps takes ${t2} seconds. Who takes less time altogether? Work out how many seconds less. You must show your working.`, diff,
        [`${A}: ${wtSplit(n1, t1)}`, `${B}: ${wtSplit(n2, t2)}`, `${Math.max(T1, T2)} − ${Math.min(T1, T2)} = ${diff}`], {suf: ' seconds', pick: {opts: shuf([A, B]), a: quick}});
    }
  }});
T({id: 'wn-5d', type: 5, needs: ['WS'], areas: ['NW', 'S'], skel: 'column-subtraction-find-the-error', ctx: 'school', style: 'aqa', cur: '', marks: 2, tw: ['error'],
  desc: 'a student subtracts 3-digit numbers in columns, taking the smaller digit from the larger instead of exchanging: say what went wrong, then find the correct answer',
  gen: () => {
    const name = nm(), dg = x => [x % 10, Math.floor(x / 10) % 10, Math.floor(x / 100)];
    for (;;) {
      const a = ri(301, 999), b = ri(101, a - 100), da = dg(a), db = dg(b);
      if (!(da[0] < db[0] || da[1] < db[1]) || da[2] <= db[2]) continue;
      const wrong = da.reduce((s, d, i) => s + Math.abs(d - db[i]) * Math.pow(10, i), 0), right = a - b;
      if (wrong === right) continue;
      const names = ['Units', 'Tens', 'Hundreds'], lines = [];
      let br = 0;
      for (let i = 0; i < 3; i++) { let top = da[i] - br; if (top < db[i]) { top += 10; br = 1; } else br = 0; lines.push(`${names[i]}: ${top} − ${db[i]} = ${top - db[i]}`); }
      const good = 'Took the smaller digit from the larger instead of exchanging';
      return W(`${name} works out ${a} − ${b}. ${name}'s answer is ${wrong}. ${name} is wrong. What did ${name} do wrong? Work out the correct answer. You must show your working.`, right,
        [`${name} took the smaller digit from the larger in each column`, ...lines, `${a} − ${b} = ${right}`],
        {pick: {opts: shuf([good, "Exchanged but didn't take 1 off the next column", 'Lined up the columns wrongly']), a: good}});
    }
  }});
})();
// wp-batch-9-multi-part.js
(() => {
var mpN = v => v < 0 ? '−' + (-v) : String(v);
var mpClock = (h, m) => String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
var mpHM = t => [Math.floor(t / 60), t % 60];
var mpGap = (h1, m1, h2, m2) => {
  const mins = h2 * 60 + m2 - h1 * 60 - m1, a = mpClock(h1, m1), b = mpClock(h2, m2);
  if (h1 === h2) return {mins, steps: [`${a} to ${b}: ${m2} − ${m1} = ${mins} minutes`]};
  const nums = [], steps = [];
  if (m1 > 0) { nums.push(60 - m1); steps.push(`${a} to ${mpClock(h1 + 1, 0)} = ${60 - m1} minutes`); }
  const whole = h2 - h1 - (m1 > 0 ? 1 : 0);
  if (whole > 0) { nums.push(whole * 60); steps.push(`${mpClock(m1 > 0 ? h1 + 1 : h1, 0)} to ${mpClock(h2, 0)} = ${whole} ${whole === 1 ? 'hour' : 'hours'} = ${whole * 60} minutes`); }
  if (m2 > 0) { nums.push(m2); steps.push(`${mpClock(h2, 0)} to ${b} = ${m2} minutes`); }
  if (nums.length > 1) steps.push(`${nums.join(' + ')} = ${mins} minutes`);
  return {mins, steps};
};
var mpBorrow = (a, b) => { let br = 0; while (a > 0 || b > 0) { if (a % 10 - br < b % 10) return true; br = 0; a = Math.floor(a / 10); b = Math.floor(b / 10); } return false; };
var mpCols = (a, b) => { const lines = []; let br = 0; ['Units', 'Tens', 'Hundreds', 'Thousands'].forEach((nme, i) => { const da = Math.floor(a / Math.pow(10, i)) % 10, db = Math.floor(b / Math.pow(10, i)) % 10; let top = da - br; if (top < db) { top += 10; br = 1; } else br = 0; lines.push(`${nme}: ${top} − ${db} = ${top - db}`); }); return lines; };
var mpP = p => '£' + (p / 100).toFixed(2);
T({id: 'mp-whole-1', type: 3, needs: ['M12', 'WD1', 'N5', 'WM2'], areas: ['M', 'D', 'NW'], skel: 'trip-tickets-coaches-total', ctx: 'school', style: 'cam', cur: '$', marks: 5, hub: 'core', tw: ['interpret'],
  desc: 'school trip: total people, coaches needed (always round up), total coach cost (uses the number of coaches)',
  gen: () => {
    for (;;) {
      const s = ri(60, 180), t = ri(4, 12), n = s + t, c = pick([45, 50, 52]), k = Math.ceil(n / c), q = Math.floor(n / c), p = ri(150, 400), place = pick(['the museum', 'the science centre', 'the zoo', 'a castle']);
      if (n % c === 0) continue;
      return P(`A school is taking ${s} students and ${t} teachers to ${place}.`, [
        W('Work out the total number of people going on the trip.', n, [`${s} + ${t} = ${n}`], {marks: 1}),
        W(`A coach holds ${c} people. Work out how many coaches are needed.`, k, [`${n} ÷ ${c} = ${q} remainder ${n % c}`, `${q} ${q === 1 ? 'coach is' : 'coaches are'} not enough, so ${k} coaches`], {marks: 2}),
        W(`Each coach costs ${mon(p, '$')} to hire. Work out the total cost of the coaches.`, k * p, [`${k} × ${p} = ${k * p}`], {pre: '$', marks: 2})]);
    }
  }});
T({id: 'mp-place-1', type: 3, needs: ['N16', 'NE', 'WS'], areas: ['NP', 'NW'], skel: 'festival-round-estimate-difference', ctx: 'leisure', style: 'edexcel', cur: '£', marks: 5, hub: 'core',
  desc: 'festival ticket sales: round Saturday to the nearest 1000, estimate Sunday money to 1 significant figure, exact difference with exchanging',
  gen: () => {
    const r1 = v => Number(v.toPrecision(1));
    for (;;) {
      const sat = ri(2000, 8999), sun = ri(1000, sat - 300), price = ri(11, 59);
      if (sat % 10 === 0 || sun % 10 === 0 || price % 5 === 0 || !mpBorrow(sat, sun)) continue;
      const satR = Math.round(sat / 1000) * 1000, h = Math.floor(sat / 100) % 10, est = r1(sun) * r1(price);
      return P(`A festival sold ${sat} tickets on Saturday and ${sun} tickets on Sunday.`, [
        W('Write the number of tickets sold on Saturday correct to the nearest thousand.', satR, [`The hundreds digit is ${h}, so round ${h >= 5 ? 'up' : 'down'}`, `${sat} = ${satR} to the nearest thousand`], {marks: 1}),
        W(`Each ticket costs £${price}. By rounding each number to 1 significant figure, estimate the money taken on Sunday. You must show all your working.`, est,
          [`${sun} is about ${r1(sun)}`, `${price} is about ${r1(price)}`, `${r1(sun)} × ${r1(price)} = £${est}`], {pre: '£', marks: 2}),
        W('Work out exactly how many more tickets were sold on Saturday than on Sunday.', sat - sun, [...mpCols(sat, sun), `${sat} − ${sun} = ${sat - sun}`], {marks: 2})]);
    }
  }});
T({id: 'mp-neg-1', type: 3, needs: ['N13'], areas: ['NN'], skel: 'city-temperatures-table', ctx: 'nature', style: 'cam', cur: '', marks: 4, hub: 'core', neg: true,
  desc: 'table of five city temperatures at midnight (2 or 3 below zero): the lowest, the difference between highest and lowest, a rise by midday',
  gen: () => {
    const cold = ['Moscow', 'Oslo', 'Helsinki', 'Edmonton', 'Reykjavik', 'Anchorage', 'Stockholm', 'Winnipeg', 'Warsaw'], warm = ['London', 'Paris', 'Sydney', 'Cairo', 'Madrid', 'Rome', 'Lima', 'Lisbon', 'Singapore'];
    const k = pick([2, 3]), negs = shuf([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]).slice(0, k).map(v => -v), poss = shuf([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 5 - k);
    const rows = shuf([...shuf(cold).slice(0, k).map((c, i) => [c, negs[i]]), ...shuf(warm).slice(0, 5 - k).map((c, i) => [c, poss[i]])]), vals = rows.map(r => r[1]);
    const lo = Math.min(...vals), hi = Math.max(...vals), lowCity = rows.find(r => r[1] === lo)[0], [city, t] = pick(rows), rise = ri(3, 15), ans = t + rise;
    return P('The table shows the temperature in five cities at midnight.', [
      W('Write down the lowest temperature.', lo, [`${lowCity} has the lowest temperature: ${mpN(lo)}`], {suf: '°C', marks: 1}),
      W('Work out the difference between the highest temperature and the lowest temperature.', hi - lo, [`${hi} − (${mpN(lo)}) = ${hi} + ${-lo} = ${hi - lo}`], {suf: '°C', marks: 2}),
      W(`By midday the temperature in ${city} has risen by ${rise} °C. Work out the temperature in ${city} at midday.`, ans, [`${mpN(t)} + ${rise} = ${mpN(ans)}`], {suf: '°C', marks: 1})],
    {table: [['City', 'Temperature (°C)'], ...rows.map(r => [r[0], mpN(r[1])])]});
  }});
T({id: 'mp-powers-1', type: 4, needs: ['N18', 'WD1', 'M12', 'WM3'], areas: ['NX', 'NW', 'M'], skel: 'square-patio-tiles-packs-cost', ctx: 'building', style: 'cam', cur: '$', marks: 5, hub: 'core', tw: ['interpret'],
  desc: 'square patio of n by n tiles: number of tiles (square), packs needed (round up), total cost (uses the packs)',
  gen: () => {
    for (;;) {
      const n = ri(6, 15), sq = n * n, k = pick([8, 10, 12]), packs = Math.ceil(sq / k), q = Math.floor(sq / k), p = ri(9, 25);
      if (sq % k === 0) continue;
      return P(`A square patio is covered with square tiles. There are ${n} tiles along each side.`, [
        W('Work out the number of tiles needed.', sq, [`${n}${sup(2)} = ${n} × ${n} = ${sq}`], {marks: 1}),
        W(`The tiles are sold in packs of ${k}. Work out how many packs must be bought.`, packs, [`${sq} ÷ ${k} = ${q} remainder ${sq % k}`, `${q} packs is not enough, so ${packs} packs`], {marks: 2}),
        W(`One pack costs ${mon(p, '$')}. Work out the total cost of the packs.`, packs * p, [`${packs} × ${p} = ${packs * p}`], {pre: '$', marks: 2})]);
    }
  }});
T({id: 'mp-frac-1', type: 3, needs: ['F4', 'F13', 'WM2'], areas: ['FF'], skel: 'fraction-of-fraction-of-crowd', ctx: 'sport', style: 'edexcel', cur: '', marks: 5, hub: 'core',
  desc: 'a crowd (multiple of 40): a fraction are children, a fraction of those are under 10, then the fraction of the whole crowd (simplest form)',
  gen: () => {
    for (;;) {
      const P0 = ri(5, 30) * 40, [a, b] = pick([[3, 8], [2, 5], [3, 5], [5, 8], [3, 4]]), [c, e] = pick([[1, 2], [1, 4], [1, 5], [2, 3], [1, 3], [3, 4], [2, 5]]), ch = P0 / b * a;
      if (ch % e !== 0) continue;
      const u = ch / e * c, ans = fs(u, P0), sport = pick(['football match', 'rugby match', 'basketball game']);
      const s1 = [`${P0} ÷ ${b} = ${P0 / b}`, `${P0 / b} × ${a} = ${ch}`], s2 = [`${ch} ÷ ${e} = ${ch / e}`];
      if (c > 1) s2.push(`${ch / e} × ${c} = ${u}`);
      const mult = Math.random() < .5, nu = mult ? a * c : u, de = mult ? b * e : P0, s3 = [mult ? `${a}/${b} × ${c}/${e} = ${nu}/${de}` : `${u} out of ${P0} = ${nu}/${de}`];
      if (ans !== `${nu}/${de}`) s3.push(`${nu}/${de} = ${ans}`);
      return P(`${P0} people watch a ${sport}.`, [
        W(`${F(a, b)} of the people are children. Work out the number of children. You must show all your working.`, ch, s1, {marks: 2}),
        W(`${F(c, e)} of the children are under 10. Work out the number of children who are under 10.`, u, s2, {marks: 2}),
        W('What fraction of all the people are children under 10? Give your answer in its simplest form.', ans, s3, {form: 'simplest', marks: 1})]);
    }
  }});
T({id: 'mp-dec-1', type: 4, needs: ['F15', 'F16', 'F47', 'WD3'], areas: ['FD', 'NW'], skel: 'cafe-menu-order-change-how-many', ctx: 'food', style: 'aqa', cur: '£', marks: 5, hub: 'core', tw: ['interpret'],
  desc: 'café price list in a table: total for two of one item and one of another, change from £10 or £20, how many of one item a round amount buys (round down)',
  gen: () => {
    for (;;) {
      const items = shuf([['coffee', 'coffees'], ['tea', 'teas'], ['muffin', 'muffins'], ['cookie', 'cookies'], ['sandwich', 'sandwiches'], ['juice', 'juices'], ['hot chocolate', 'hot chocolates'], ['soup', 'soups']]).slice(0, pick([4, 5]));
      const prices = []; while (prices.length < items.length) { const p = ri(17, 99) * 5; if (!prices.includes(p)) prices.push(p); }
      const [A, B] = two(), [i, j] = shuf(items.map((_, x) => x)).slice(0, 2), z = ri(0, items.length - 1), amt = ri(5, 12);
      prices[z] = pick([60, 75, 80, 120, 125, 150, 160, 175, 200, 225, 240, 250].filter(p => !prices.includes(p)));
      const total = 2 * prices[i] + prices[j], pay = total > 1000 ? 20 : (Math.random() < .7 ? 10 : 20), q = Math.floor(amt * 100 / prices[z]), r = amt * 100 % prices[z];
      if (r === 0 || q < 2 || q > 9) continue;
      return P('Here is part of a café price list.', [
        W(`${A} buys 2 ${items[i][1]} and 1 ${items[j][0]}. Work out the total cost. You must show your working.`, total / 100, [`2 × ${mpP(prices[i])} = ${mpP(2 * prices[i])}`, `${mpP(2 * prices[i])} + ${mpP(prices[j])} = ${mpP(total)}`], {pre: '£', marks: 2}),
        W(`${A} pays with a £${pay} note. Work out the change.`, (pay * 100 - total) / 100, [`£${pay} − ${mpP(total)} = ${mpP(pay * 100 - total)}`], {pre: '£', marks: 1}),
        W(`${B} has £${amt} to spend. ${B} only buys ${items[z][1]}. Work out the greatest number of ${items[z][1]} ${B} can buy.`, q, [`${q} × ${mpP(prices[z])} = ${mpP(q * prices[z])}`, `${q + 1} × ${mpP(prices[z])} = ${mpP((q + 1) * prices[z])}, which is more than £${amt}`, `Only whole items can be bought, so ${q}`], {marks: 2})],
      {table: [['Item', 'Price'], ...items.map((it, x) => [it[0][0].toUpperCase() + it[0].slice(1), mpP(prices[x])])]});
    }
  }});
T({id: 'mp-pct-1', type: 4, needs: ['F8', 'F18', 'M12', 'WM2'], areas: ['FP', 'M'], skel: 'tickets-child-adult-takings-rise', ctx: 'leisure', style: 'ocr', cur: '£', marks: 6, hub: 'core',
  desc: 'theatre tickets (multiple of 20): a percentage are child tickets, total money from child and adult prices, then a 5%, 10% or 20% rise',
  gen: () => {
    const T0 = ri(5, 20) * 20, pct = pick([15, 20, 25, 30, 35, 40]), child = T0 * pct / 100, adult = T0 - child, c = pick([4, 5, 6, 8]), a = pick([10, 12, 15]), total = child * c + adult * a, rise = pick([10, 5, 20]);
    const tenP = total * 10, incP = rise === 10 ? tenP : rise === 20 ? 2 * tenP : tenP / 2, newP = total * 100 + incP;
    const s3 = rise === 10 ? [`10% of £${total} = ${mon(tenP / 100, '£')}`] : rise === 20 ? [`10% of £${total} = ${mon(tenP / 100, '£')}`, `20% = 2 × ${mon(tenP / 100, '£')} = ${mon(incP / 100, '£')}`] : [`10% of £${total} = ${mon(tenP / 100, '£')}`, `5% = ${mon(tenP / 100, '£')} ÷ 2 = ${mon(incP / 100, '£')}`];
    s3.push(`£${total} + ${mon(incP / 100, '£')} = ${mon(newP / 100, '£')}`);
    return P(`A theatre sells ${T0} tickets for a show.`, [
      W(`${pct}% of the tickets are child tickets. Work out the number of child tickets.`, child, [`5% of ${T0} = ${T0} ÷ 20 = ${T0 / 20}`, `${pct}% = ${pct / 5} × 5%`, `${pct / 5} × ${T0 / 20} = ${child}`], {marks: 2}),
      W(`A child ticket costs £${c}. An adult ticket costs £${a}. Work out the total money taken.`, total, [`Adult tickets: ${T0} − ${child} = ${adult}`, `${child} × £${c} = £${child * c}`, `${adult} × £${a} = £${adult * a}`, `£${child * c} + £${adult * a} = £${total}`], {pre: '£', marks: 2}),
      W(`The next year, the total money taken goes up by ${rise}%. Find the new total.`, newP / 100, s3, {pre: '£', marks: 2})]);
  }});
T({id: 'mp-equiv-1', type: 5, needs: ['F6', 'F9', 'F17'], areas: ['FE', 'FP'], skel: 'three-test-scores-compare', ctx: 'school', style: 'aqa', cur: '', marks: 5, hub: 'core',
  desc: 'three students score "s out of t" on tests with different totals: first as a percentage, second as a simplest fraction, then who is highest and their percentage',
  gen: () => {
    for (;;) {
      const names = shuf(NAMES).slice(0, 3), ts = shuf([20, 25, 40, 50]).slice(0, 3), ss = ts.map(t => ri(Math.ceil(t * .45), t - 2)), pcts = ss.map((s, i) => s * 100 / ts[i]);
      if (gcd(ss[1], ts[1]) === 1 || new Set(pcts).size < 3) continue;
      const pc = (s, t) => [`100 ÷ ${t} = ${nstr(100 / t)}`, `${s} × ${nstr(100 / t)} = ${nstr(s * 100 / t)}%`], g = gcd(ss[1], ts[1]), top = pcts.indexOf(Math.max(...pcts));
      const raw = ss.indexOf(Math.max(...ss)); if (ss.filter(x => x === ss[raw]).length > 1 || raw === top) continue;
      return P('Three students take tests. The table shows their scores.', [
        W(`Write ${names[0]}'s score as a percentage.`, pcts[0], pc(ss[0], ts[0]), {suf: '%', marks: 1}),
        W(`Write ${names[1]}'s score as a fraction in its simplest form.`, fs(ss[1], ts[1]), [`${ss[1]}/${ts[1]}: divide the top and bottom by ${g}`, `${ss[1]}/${ts[1]} = ${fs(ss[1], ts[1])}`], {form: 'simplest', marks: 2}),
        W('Which student got the highest percentage? Write down that percentage. Give a reason for your answer.', pcts[top], [...names.map((n, i) => `${n}: ${ss[i]} out of ${ts[i]} = ${nstr(pcts[i])}%`), `${names[top]} has the highest percentage: ${nstr(pcts[top])}%`], {suf: '%', pick: {opts: shuf(names), a: names[top]}, marks: 2})],
      {table: [['Name', 'Score'], ...names.map((n, i) => [n, `${ss[i]} out of ${ts[i]}`])]});
    }
  }});
T({id: 'mp-time-1', type: 4, needs: ['N5', 'N12'], areas: ['X', 'NM'], skel: 'bus-timetable-journey-wait', ctx: 'travel', style: 'cam', cur: '', marks: 5, hub: 'core',
  desc: 'bus timetable in a table (two buses, four stops): journey time, how long a person waits for Bus 2, and Bus 2 running late',
  gen: () => {
    const stopsAll = ['Station', 'Library', 'Market Square', 'Park Road', 'Hospital', 'School', 'Town Hall', 'Harbour', 'Leisure Centre', 'Bridge Street'];
    for (;;) {
      const h0 = ri(7, 10), m0 = ri(1, 11) * 5, d = [ri(2, 5) * 5, ri(2, 5) * 5, ri(2, 5) * 5], off = [0, d[0], d[0] + d[1], d[0] + d[1] + d[2]], delta = ri(4, 10) * 5, late = pick([10, 12, 15]);
      const base = h0 * 60 + m0, b1 = off.map(o => mpHM(base + o)), b2 = off.map(o => mpHM(base + delta + o));
      if (b1[3][0] <= h0 || b2[3][0] <= b2[0][0]) continue;
      const stops = shuf(stopsAll).slice(0, 4), name = nm(), arr = base + off[1] + ri(2, delta - 5), A = mpHM(arr), tot = mpGap(b1[0][0], b1[0][1], b1[3][0], b1[3][1]), wait = mpGap(A[0], A[1], b2[1][0], b2[1][1]);
      const L = mpHM(base + delta + off[3] + late), lt = mpGap(b1[0][0], b1[0][1], L[0], L[1]);
      return P('Here is part of a bus timetable.', [
        W(`Work out how long, in minutes, Bus 1 takes to go from ${stops[0]} to ${stops[3]}.`, tot.mins, tot.steps, {suf: ' minutes', marks: 2}),
        W(`${name} arrives at ${stops[1]} at ${mpClock(A[0], A[1])}, after Bus 1 has left. Work out how many minutes ${name} waits for Bus 2.`, wait.mins, wait.steps, {suf: ' minutes', marks: 1}),
        W(`One day, Bus 2 is ${late} minutes late at every stop. Work out how many minutes after Bus 1 leaves ${stops[0]} that Bus 2 reaches ${stops[3]}.`, lt.mins, [`${mpClock(b2[3][0], b2[3][1])} + ${late} minutes = ${mpClock(L[0], L[1])}`, ...lt.steps], {suf: ' minutes', marks: 2})],
      {table: [['Stop', 'Bus 1', 'Bus 2'], ...stops.map((s, i) => [s, mpClock(b1[i][0], b1[i][1]), mpClock(b2[i][0], b2[i][1])])]});
    }
  }});
})();
// wp-batch-10-ratio.js
(() => {
var raPair = (lo, hi, maxSum) => { for (;;) { const a = ri(lo, hi), b = ri(lo, hi); if (a !== b && gcd(a, b) === 1 && a + b <= maxSum) return [a, b]; } };
var raLcm = (a, b) => a * b / gcd(a, b);
var raNames = n => shuf(NAMES).slice(0, n);
var raOne = (giv, gp, un) => gp === 1 ? `1 part = ${giv}${un}` : `${giv} ÷ ${gp} = ${giv / gp}${un} for one part`;
T({id: 'ra-1a', type: 1, needs: ['R2'], areas: ['RA'], skel: 'scale-a-mixture', ctx: 'food', style: 'plain', cur: '', marks: 1,
  desc: 'a mixture in a ratio; one amount is the ratio scaled by 2 to 9: work out the other amount',
  gen: () => {
    const [make, A, B, unit, rs, cap] = pick([['makes orange drink', 'squash', 'water', 'cups', [[1, 3], [1, 4], [1, 5], [2, 5], [2, 7], [3, 7]], 36],
      ['makes green paint', 'blue paint', 'yellow paint', 'litres', [[2, 3], [3, 4], [1, 2], [3, 5], [4, 5]], 30],
      ['makes pink paint', 'red paint', 'white paint', 'tins', [[1, 3], [2, 5], [1, 4], [3, 4]], 30],
      ['cooks rice for a party', 'rice', 'water', 'cups', [[1, 2], [2, 3], [2, 5]], 20],
      ['makes pancake batter', 'flour', 'milk', 'cups', [[2, 3], [3, 4], [3, 5]], 20],
      ['makes salad dressing', 'oil', 'vinegar', 'spoons', [[3, 1], [4, 1], [5, 2], [3, 2]], 20]]);
    const name = nm(), [a, b] = pick(rs), k = ri(2, Math.min(9, Math.floor(cap / Math.max(a, b)))), first = Math.random() < .5;
    const [gp, op, gx, ox] = first ? [a, b, A, B] : [b, a, B, A], giv = gp * k, ans = op * k;
    return W(`${name} ${make}. ${name} mixes ${A} and ${B} in the ratio ${a} : ${b}. ${name} uses ${giv} ${unit} of ${gx}. Work out how many ${unit} of ${ox} ${name} uses.`, ans,
      [`${gp} × ${k} = ${giv}`, `${op} × ${k} = ${ans} ${unit}`], unit === 'litres' ? {suf: ' litres'} : {});
  }});
T({id: 'ra-1b', type: 1, needs: ['R6'], areas: ['RA'], skel: 'share-in-ratio-one-share', ctx: 'money', style: 'plain', cur: 'both', marks: 2, topics: ['ratio', 'money'],
  desc: 'two people share an amount of money in a ratio: work out one share',
  gen: () => {
    const c = cur2(), [A, B] = two(), [a, b] = raPair(1, 7, 12), u = ri(2, 12) * pick([1, 5, 10]), first = Math.random() < .5;
    const tot = (a + b) * u, p = first ? a : b, ans = p * u;
    const what = pick([`${mon(tot, c)}`, `${mon(tot, c)} of prize money`, `${mon(tot, c)} they earned washing cars`, `a gift of ${mon(tot, c)}`, `${mon(tot, c)} from a cake sale`]);
    return W(`${A} and ${B} share ${what} in the ratio ${a} : ${b}. Work out how much ${first ? A : B} gets.`, ans,
      [`${a} + ${b} = ${a + b} parts`, `${mon(tot, c)} ÷ ${a + b} = ${mon(u, c)}`, `${p} × ${mon(u, c)} = ${mon(ans, c)}`], {pre: c});
  }});
T({id: 'ra-1c', type: 1, needs: ['R6'], areas: ['RA'], skel: 'share-objects-three-parts', ctx: 'school', style: 'cam', cur: '', marks: 2,
  desc: 'objects shared between three people in a three-part ratio: work out one share',
  gen: () => {
    for (;;) {
      const r = [ri(1, 6), ri(1, 6), ri(1, 6)], s = r[0] + r[1] + r[2];
      if (new Set(r).size < 3 || s > 12 || gcd(gcd(r[0], r[1]), r[2]) !== 1) continue;
      const names = raNames(3), u = ri(2, Math.floor(199 / s)), tot = s * u, i = ri(0, 2), ans = r[i] * u;
      const thing = pick(['counters', 'stickers', 'books', 'marbles', 'cards', 'pencils']);
      return W(`${names[0]}, ${names[1]} and ${names[2]} share ${tot} ${thing} in the ratio ${r.join(' : ')}. Work out how many ${thing} ${names[i]} gets.`, ans,
        [`${r.join(' + ')} = ${s} parts`, `${tot} ÷ ${s} = ${u}`, `${r[i]} × ${u} = ${ans}`]);
    }
  }});
T({id: 'ra-2a', type: 2, needs: ['R7'], areas: ['RA'], skel: 'one-part-given-find-other', ctx: 'food', style: 'plain', cur: '', marks: 2,
  desc: 'a recipe or a bag of sweets in a ratio; one amount is given (either part): work out the other',
  gen: () => {
    const [intro, A, B, rs, g] = pick([['A recipe for biscuits uses flour and butter in the ratio', 'flour', 'butter', [[5, 2], [3, 1], [5, 3], [2, 1], [7, 4]], true],
      ['A recipe for flapjacks uses oats and honey in the ratio', 'oats', 'honey', [[4, 1], [5, 2], [3, 1], [7, 2]], true],
      ['A recipe for a sponge cake uses sugar and flour in the ratio', 'sugar', 'flour', [[2, 3], [3, 5], [1, 2], [3, 4]], true],
      ['A snack mix has peanuts and raisins in the ratio', 'peanuts', 'raisins', [[3, 2], [4, 5], [5, 3], [2, 3]], true],
      ['A bag of sweets has red sweets and yellow sweets in the ratio', 'red sweets', 'yellow sweets', [[3, 5], [4, 7], [2, 5], [5, 3], [7, 4]], false]]);
    const [a, b] = pick(rs), first = Math.random() < .5, u = g ? pick([10, 15, 20, 25, 30, 40, 50, 60, 70, 80].filter(v => Math.min(a, b) * v >= 40)) : ri(2, 12);
    const [gp, op, gx, ox] = first ? [a, b, A, B] : [b, a, B, A], giv = gp * u, ans = op * u, un = g ? ' g' : '';
    const q = g ? `${intro} ${a} : ${b}. ${nm()} uses ${giv} g of ${gx}. Work out the mass of ${ox} needed.`
      : `${intro} ${a} : ${b}. There are ${giv} ${gx} in the bag. Work out how many ${ox} there are.`;
    return W(q, ans, [raOne(giv, gp, un), `${op} × ${u} = ${ans}${un}`], g ? {suf: ' g'} : {});
  }});
T({id: 'ra-2b', type: 2, needs: ['R7'], areas: ['RA'], skel: 'order-swapped-ratio', ctx: 'nature', style: 'plain', cur: '', marks: 2,
  desc: 'a ratio of two kinds of thing; the number of one kind (first or second in the ratio) is given: work out the other',
  gen: () => {
    const [place, X, Y] = pick([['In a park', 'dogs', 'cats'], ['On a lake', 'ducks', 'swans'], ['In a car park', 'cars', 'bikes'], ['In a choir', 'boys', 'girls'],
      ['On a farm', 'sheep', 'cows'], ['In a wood', 'oak trees', 'pine trees'], ['At a bird table', 'sparrows', 'robins'], ['In a field', 'horses', 'goats']]);
    const [a, b] = raPair(1, 9, 15), u = ri(2, 12), first = Math.random() < .5;
    const [gp, op, gx, ox] = first ? [a, b, X, Y] : [b, a, Y, X], giv = gp * u, ans = op * u;
    return W(`${place} the ratio of ${X} to ${Y} is ${a} : ${b}. There are ${giv} ${gx}. Work out how many ${ox} there are.`, ans,
      [raOne(giv, gp, ''), `${ox}: ${op} × ${u} = ${ans}`]);
  }});
T({id: 'ra-2c', type: 2, needs: ['R7'], areas: ['RA'], skel: 'one-part-given-find-total', ctx: 'school', style: 'edexcel', cur: '', marks: 2,
  desc: 'one part of a ratio is known: work out the total',
  gen: () => {
    const [X, Y, where, there, all] = pick([['boys', 'girls', 'in a club', 'in the club', 'students in the club'], ['adults', 'children', 'at a school play', 'at the play', 'people at the play'],
      ['fiction books', 'non-fiction books', 'on a shelf', 'on the shelf', 'books on the shelf'], ['red counters', 'blue counters', 'in a bag', 'in the bag', 'counters in the bag'],
      ['Year 7 students', 'Year 8 students', 'in a chess club', 'in the chess club', 'students in the chess club'], ['teachers', 'students', 'on a school trip', 'on the trip', 'people on the trip']]);
    const [a, b] = X === 'teachers' ? [1, ri(6, 12)] : raPair(1, 9, 15), u = ri(2, 12), first = X === 'teachers' ? Math.random() < .3 : Math.random() < .5;
    const gp = first ? a : b, giv = gp * u, s = a + b, ans = s * u;
    return W(`The ratio of ${X} to ${Y} ${where} is ${a} : ${b}. There are ${giv} ${first ? X : Y} ${there}. Work out the total number of ${all}.`, ans,
      [raOne(giv, gp, ''), `${a} + ${b} = ${s} parts`, `${s} × ${u} = ${ans}`]);
  }});
T({id: 'ra-3a', type: 3, needs: ['R9', 'F4'], areas: ['RA', 'FF'], skel: 'ratio-to-fraction-then-amount', ctx: 'school', style: 'cam', cur: '', marks: 2,
  desc: 'a year group split in a ratio: work out one group by finding its fraction of the total',
  gen: () => {
    const [X, Y] = pick([['walk to school', 'take the bus'], ['have a school lunch', 'bring a packed lunch'], ['cycle to school', 'come by car'],
      ['choose art', 'choose music'], ['play football', 'play basketball'], ['learn French', 'learn Spanish']]);
    for (;;) {
      const [a, b] = raPair(1, 9, 12), s = a + b, u = pick([10, 15, 20, 25, 30, 35, 40]), tot = s * u, first = Math.random() < .5, p = first ? a : b, ans = p * u, yr = ri(7, 11);
      if (tot < 90 || tot > 360) continue;
      return W(`There are ${tot} students in Year ${yr}. The ratio of students who ${X} to students who ${Y} is ${a} : ${b}. Work out how many students ${first ? X : Y}.`, ans,
        [`${a} + ${b} = ${s}`, `${first ? X : Y}: ${p}/${s} of the students`, `${tot} ÷ ${s} = ${u}`, `${p}/${s} of ${tot} = ${p} × ${u} = ${ans}`]);
    }
  }});
T({id: 'ra-3b', type: 3, needs: ['R6', 'N5'], areas: ['RA', 'X'], skel: 'share-then-difference', ctx: 'money', style: 'plain', cur: 'both', marks: 3, topics: ['ratio', 'money'],
  desc: 'two people share money in a ratio: work out how much more one gets than the other',
  gen: () => {
    const c = cur2(), [A, B] = two(), [a, b] = raPair(1, 7, 12), u = ri(2, 12) * pick([1, 10]), s = a + b, tot = s * u, sa = a * u, sb = b * u;
    const [big, small, bs, ss] = a > b ? [A, B, sa, sb] : [B, A, sb, sa];
    const what = pick([`${mon(tot, c)}`, `${mon(tot, c)} they won in a quiz`, `${mon(tot, c)} from selling cakes`, `${mon(tot, c)} they earned walking dogs`]);
    return W(`${A} and ${B} share ${what} in the ratio ${a} : ${b}. Work out how much more ${big} gets than ${small}.`, bs - ss,
      [`${a} + ${b} = ${s} parts`, `${mon(tot, c)} ÷ ${s} = ${mon(u, c)}`, `${A}: ${a} × ${mon(u, c)} = ${mon(sa, c)}`, `${B}: ${b} × ${mon(u, c)} = ${mon(sb, c)}`, `${mon(bs, c)} − ${mon(ss, c)} = ${mon(bs - ss, c)}`], {pre: c});
  }});
T({id: 'ra-4a', type: 4, needs: ['R4', 'R6'], areas: ['RA'], skel: 'mixed-units-then-share', ctx: 'measures', style: 'aqa', cur: '', marks: 3, tw: ['convert'],
  desc: 'a length in metres or a mass in kg shared in a ratio, answer asked in cm or g',
  gen: () => {
    for (;;) {
      const [a, b] = raPair(1, 9, 12), s = a + b, len = Math.random() < .5, longer = Math.random() < .5, p = longer ? Math.max(a, b) : Math.min(a, b);
      if (len) {
        const u = ri(2, 9) * 10, cm = s * u;
        if (cm <= 100 || cm >= 1000 || cm % 100 === 0) continue;
        const thing = pick(['A rope', 'A piece of ribbon', 'A length of wood', 'A piece of string', 'A metal pipe']), m = nstr(cm / 100);
        return W(`${thing} is ${m} m long. It is cut into two pieces in the ratio ${a} : ${b}. Work out the length of the ${longer ? 'longer' : 'shorter'} piece. Give your answer in centimetres.`, p * u,
          [`${m} m = ${cm} cm`, `${a} + ${b} = ${s}`, `${cm} ÷ ${s} = ${u}`, `${p} × ${u} = ${p * u} cm`], {suf: ' cm'});
      }
      const u = ri(2, 9) * 50, g = s * u;
      if (g <= 1000 || g >= 10000 || g % 1000 === 0) continue;
      const [stuff, into] = pick([['flour', 'tub'], ['rice', 'jar'], ['sugar', 'bowl'], ['soil', 'pot'], ['sand', 'bucket']]), kg = nstr(g / 1000), name = nm();
      return W(`${name} has ${kg} kg of ${stuff}. ${name} shares it between two ${into}s in the ratio ${a} : ${b}. Work out the mass of ${stuff} in the ${longer ? 'heavier' : 'lighter'} ${into}. Give your answer in grams.`, p * u,
        [`${kg} kg = ${g} g`, `${a} + ${b} = ${s}`, `${g} ÷ ${s} = ${u}`, `${p} × ${u} = ${p * u} g`], {suf: ' g'});
    }
  }});
T({id: 'ra-5a', type: 5, needs: ['R9'], areas: ['RA'], skel: 'which-mixture-is-stronger', ctx: 'food', style: 'aqa', cur: '', marks: 3,
  desc: 'two squash-to-water ratios: whose drink has the greater fraction of squash, and by how much',
  gen: () => {
    for (;;) {
      const mk = () => { for (;;) { const a = ri(1, 4), b = ri(2, 9); if (a < b && gcd(a, b) === 1 && a + b >= 3 && a + b <= 10) return [a, b]; } };
      const [a, b] = mk(), [c, d] = mk(), s1 = a + b, s2 = c + d, L = raLcm(s1, s2);
      if (s1 === s2 || L > 60) continue;
      const [A, B] = two(), x = a * L / s1, y = c * L / s2;
      if (x === y) continue;
      const win = x > y ? A : B, hi = Math.max(x, y), lo = Math.min(x, y), ans = fs(hi - lo, L);
      const conv = [[a, s1, x], [c, s2, y]].filter(([, s]) => s !== L).map(([n, s, m]) => `${n}/${s} = ${m}/${L}`).join(' and ');
      return W(`${A} makes orange drink by mixing squash and water in the ratio ${a} : ${b}. ${B} mixes squash and water in the ratio ${c} : ${d}. Whose drink has the greater fraction of squash? Give a reason for your answer. Work out the difference between the two fractions of squash.`, ans,
        [`${A}: squash is ${a}/${s1} of the drink`, `${B}: squash is ${c}/${s2} of the drink`, conv, `${hi}/${L} > ${lo}/${L}, so ${win}`, `${hi}/${L} − ${lo}/${L} = ${hi - lo}/${L}` + (ans !== `${hi - lo}/${L}` ? ` = ${ans}` : '')],
        {form: 'simplest', pick: {opts: [A, B], a: win}});
    }
  }});
T({id: 'ra-5b', type: 5, needs: ['R11'], areas: ['RA'], skel: 'combine-two-ratios-in-context', ctx: 'nature', style: 'cam', cur: '', marks: 3, hub: 'ext',
  desc: 'three kinds of thing linked by two ratios; the middle one is known: work out the first or the third',
  gen: () => {
    for (;;) {
      const [place, X, Y, Z] = pick([['In a nature reserve', 'ducks', 'geese', 'swans'], ['On a farm', 'sheep', 'cows', 'pigs'], ['In a garden', 'roses', 'tulips', 'daisies'],
        ['In a pond', 'frogs', 'newts', 'fish'], ['In a wood', 'oak trees', 'ash trees', 'beech trees'], ['In a wildlife park', 'deer', 'rabbits', 'foxes']]);
      const [a, b] = raPair(1, 9, 18), [c, d] = raPair(1, 9, 18), L = raLcm(b, c);
      if (b === c || L === b || L === c || L > 36) continue;
      const A = a * L / b, C = d * L / c, k = ri(2, 6), askX = Math.random() < .5, P_ = askX ? A : C, ans = P_ * k;
      if (A > 99 || C > 99 || k * L > 150 || k * A > 200 || k * C > 200) continue;
      return W(`${place}, the ratio of ${X} to ${Y} is ${a} : ${b}. The ratio of ${Y} to ${Z} is ${c} : ${d}. There are ${k * L} ${Y}. Work out the number of ${askX ? X : Z}.`, ans,
        [`${X} : ${Y} = ${a} : ${b} = ${A} : ${L}`, `${Y} : ${Z} = ${c} : ${d} = ${L} : ${C}`, `${X} : ${Y} : ${Z} = ${A} : ${L} : ${C}`, `${k * L} ÷ ${L} = ${k}`, `${P_} × ${k} = ${ans}`]);
    }
  }});
})();
// wp-batch-11-order-and-gaps.js
(() => {
var noN = v => v < 0 ? '−' + (-v) : String(v);
var noNum = {2: 'Two', 3: 'Three', 4: 'Four', 5: 'Five', 6: 'Six'};
T({id: 'no-1a', type: 1, needs: ['N15'], areas: ['NO'], skel: 'evaluate-a-given-calculation', ctx: 'leisure', style: 'plain', cur: '', marks: 1,
  desc: 'a score or total written as b + n × p (addition first): work it out by multiplying first',
  gen: () => {
    const name = nm(), b = ri(2, 10), p = ri(2, 5), n = ri(3, 12), ans = b + n * p;
    const q = pick([
      `In a quiz, each correct answer scores ${p} points and there is a ${b}-point bonus. ${name} gets ${n} answers right. ${name}'s score is ${b} + ${n} × ${p}. Work out ${name}'s score.`,
      `In a game, ${name} starts with ${b} points. Each coin collected is worth ${p} points. ${name} collects ${n} coins. ${name}'s total is ${b} + ${n} × ${p}. Work out ${name}'s total.`,
      `A sports team has ${b} points already. Each win adds ${p} points. The team wins ${n} more games. The new total is ${b} + ${n} × ${p}. Work out the new total.`,
      `${name} has ${b} stickers. ${name} buys ${n} packs with ${p} stickers in each pack. The number of stickers is now ${b} + ${n} × ${p}. Work out how many stickers ${name} has.`]);
    return W(q, ans, [`${n} × ${p} = ${n * p}`, `${b} + ${n * p} = ${ans}`]);
  }});
T({id: 'no-1b', type: 1, needs: ['N15'], areas: ['NO'], skel: 'evaluate-a-given-calculation-with-brackets', ctx: 'school', style: 'plain', cur: '', marks: 1,
  desc: 'a total written as n × (a + b) with brackets: work out the bracket first',
  gen: () => {
    const n = ri(2, 9), a = ri(2, 10), b = ri(2, 10), s = a + b, ans = n * s;
    const q = pick([
      [`Each of ${n} tables has ${a} children and ${b} adults. The number of people is ${n} × (${a} + ${b}). Work out the number of people.`],
      [`Each of ${n} bags has ${a} red sweets and ${b} green sweets. The number of sweets is ${n} × (${a} + ${b}). Work out the number of sweets.`],
      [`Each of ${n} rows has ${a} blue chairs and ${b} red chairs. The number of chairs is ${n} × (${a} + ${b}). Work out the number of chairs.`],
      [`Each of ${n} teams has ${a} players and ${b} helpers. The number of people is ${n} × (${a} + ${b}). Work out the number of people.`]])[0];
    return W(q, ans, [`${a} + ${b} = ${s}`, `${n} × ${s} = ${ans}`]);
  }});
T({id: 'no-2a', type: 2, needs: ['N15'], areas: ['NO'], skel: 'brackets-needed-or-not', ctx: 'shopping', style: 'plain', cur: '', marks: 2,
  desc: 'random: n packs each holding a of one thing and b of another (brackets), or n packs of a plus b loose ones (no brackets)',
  gen: () => {
    const [box, boxes, one, two_] = pick([['box', 'boxes', 'pens', 'pencils'], ['bag', 'bags', 'apples', 'oranges'], ['pack', 'packs', 'red cards', 'blue cards'], ['tray', 'trays', 'muffins', 'cookies'], ['crate', 'crates', 'books', 'magazines']]);
    const n = ri(2, 9), a = ri(2, 12), b = ri(2, 12);
    if (Math.random() < .5) {
      const s = a + b, ans = n * s;
      return W(`Each ${box} has ${a} ${one} and ${b} ${two_}. There are ${n} ${boxes}. Work out how many ${one} and ${two_} there are altogether.`, ans,
        [`${n} × (${a} + ${b})`, `${a} + ${b} = ${s}`, `${n} × ${s} = ${ans}`]);
    }
    const x = n * a, ans = x + b;
    return W(`There are ${n} ${boxes} with ${a} ${one} in each ${box}. There are also ${b} ${one} loose. Work out how many ${one} there are altogether.`, ans,
      [`${n} × ${a} + ${b}`, `${n} × ${a} = ${x}`, `${x} + ${b} = ${ans}`]);
  }});
T({id: 'no-2b', type: 2, needs: ['N15'], areas: ['NO'], skel: 'which-calculation-matches', ctx: 'school', style: 'aqa', cur: '', marks: 2,
  desc: 'a short story and three calculations with the same numbers: pick the one that matches, then work it out',
  gen: () => {
    for (;;) {
      const p = ri(2, 9), q = ri(2, 9), r = ri(2, 12), f = ri(0, 2);
      const calcs = [`${p} × ${q} + ${r}`, `${p} × (${q} + ${r})`, `${p} + ${q} × ${r}`], vals = [p * q + r, p * (q + r), p + q * r];
      if (new Set(vals).size < 3) continue;
      const [story, thing] = [
        [`There are ${p} bags with ${q} sweets in each bag. There are also ${r} loose sweets.`, 'sweets'],
        [`There are ${p} boxes. Each box has ${q} red pens and ${r} blue pens.`, 'pens'],
        [`A shelf has ${p} books. Then ${q} boxes of ${r} books each are put on the shelf.`, 'books']][f];
      const steps = [[`${p} × ${q} = ${p * q}`, `${p * q} + ${r} = ${vals[0]}`], [`${q} + ${r} = ${q + r}`, `${p} × ${q + r} = ${vals[1]}`], [`${q} × ${r} = ${q * r}`, `${p} + ${q * r} = ${vals[2]}`]][f];
      return W(`${story} Which calculation gives the total number of ${thing}? Work out the answer.`, vals[f], [`The calculation is ${calcs[f]}`, ...steps], {pick: {opts: shuf(calcs), a: calcs[f]}});
    }
  }});
T({id: 'no-3a', type: 3, needs: ['N15', 'KX'], areas: ['NO', 'D'], skel: 'share-the-cost-of-a-sum', ctx: 'food', style: 'plain', cur: 'both', marks: 2,
  desc: 'friends share the cost of two things equally: (a + b) ÷ n with a whole-number answer',
  gen: () => {
    const c = cur2(), n = ri(2, 6), k = ri(3, 12), t = n * k, a = ri(Math.ceil(t * .3), Math.floor(t * .7)), b = t - a;
    const [[i1, v1], [i2, v2]] = pick([[['a pizza', 'costs'], ['some drinks', 'cost']], [['a birthday cake', 'costs'], ['some balloons', 'cost']], [['a box of sandwiches', 'costs'], ['a bottle of juice', 'costs']], [['a big bag of popcorn', 'costs'], ['some sweets', 'cost']]]);
    return W(`${noNum[n]} friends share the cost of ${i1} and ${i2}. ${i1[0].toUpperCase() + i1.slice(1)} ${v1} ${mon(a, c)}. ${i2[0].toUpperCase() + i2.slice(1)} ${v2} ${mon(b, c)}. They share the total cost equally. Work out how much each friend pays.`, k,
      [`(${mon(a, c)} + ${mon(b, c)}) ÷ ${n}`, `${mon(a, c)} + ${mon(b, c)} = ${mon(t, c)}`, `${mon(t, c)} ÷ ${n} = ${mon(k, c)}`], {pre: c});
  }});
T({id: 'no-4a', type: 4, needs: ['N15', 'M12'], areas: ['NO', 'M'], skel: 'league-points-table', ctx: 'sport', style: 'ocr', cur: '', marks: 3,
  desc: 'league table of three teams (won, drawn, lost): how many more points one team has than another (3 for a win, 1 for a draw)',
  gen: () => {
    for (;;) {
      const teams = shuf(['Rovers', 'Wanderers', 'Rangers', 'Hornets', 'Falcons', 'Tigers', 'Eagles', 'Comets']).slice(0, 3), g = ri(10, 16);
      const rows = teams.map(t => { const w = ri(0, g), d = ri(0, g - w); return {t, w, d, l: g - w - d, pts: 3 * w + d}; });
      const [x, y] = shuf(rows).slice(0, 2);
      if (x.pts === y.pts || rows.some(r => r.w > 12)) continue;
      const [hi, lo] = x.pts > y.pts ? [x, y] : [y, x];
      return W(`The table shows the results of three teams. A win scores 3 points, a draw scores 1 point and a loss scores 0 points. Work out how many more points ${hi.t} have than ${lo.t}.`, hi.pts - lo.pts,
        [`${hi.t}: 3 × ${hi.w} + ${hi.d} = ${3 * hi.w} + ${hi.d} = ${hi.pts}`, `${lo.t}: 3 × ${lo.w} + ${lo.d} = ${3 * lo.w} + ${lo.d} = ${lo.pts}`, `${hi.pts} − ${lo.pts} = ${hi.pts - lo.pts}`],
        {table: [['Team', 'Won', 'Drawn', 'Lost'], ...rows.map(r => [r.t, r.w, r.d, r.l])]});
    }
  }});
T({id: 'no-5a', type: 5, needs: ['N15'], areas: ['NO'], skel: 'brackets-to-make-it-true', ctx: 'school', style: 'aqa', cur: '', marks: 2,
  desc: 'a student writes a calculation that needs brackets to be true: choose where the brackets go, then work out the value without them',
  gen: () => {
    const ev = (a, o, b) => o === '+' ? a + b : o === '−' ? a - b : o === '×' ? a * b : a / b;
    for (;;) {
      const [o1, o2] = pick([['+', '×'], ['×', '+'], ['−', '×'], ['+', '÷']]);
      let x = ri(2, 12), y = ri(2, 12), z = ri(2, 9);
      if (o1 === '−') { x = ri(12, 30); y = ri(2, 5); z = ri(2, 4); }
      if (o2 === '÷') { z = ri(2, 6); y = z * ri(1, 6); x = z * ri(1, 6); }
      const left = ev(ev(x, o1, y), o2, z), right = ev(x, o1, ev(y, o2, z));
      const plain = (o2 === '×' || o2 === '÷') && (o1 === '+' || o1 === '−') ? right : left;
      const claimed = plain === left ? right : left, needL = plain !== left;
      if (!Number.isInteger(plain) || !Number.isInteger(claimed) || plain <= 0 || claimed <= 0 || plain === claimed) continue;
      if (o1 === '−' && x <= y) continue;
      if (x === y || y === z) continue;
      const name = nm(), L = `(${x} ${o1} ${y}) ${o2} ${z}`, R = `${x} ${o1} (${y} ${o2} ${z})`, base = `${x} ${o1} ${y} ${o2} ${z}`;
      const right_ = needL ? L : R, first = needL ? `${x} ${o1} ${y}` : `${y} ${o2} ${z}`, firstV = needL ? ev(x, o1, y) : ev(y, o2, z);
      const withSteps = needL ? [`${first} = ${firstV}`, `${firstV} ${o2} ${z} = ${claimed}`] : [`${first} = ${firstV}`, `${x} ${o1} ${firstV} = ${claimed}`];
      const m = plain === right ? [`${y} ${o2} ${z} = ${ev(y, o2, z)}`, `${x} ${o1} ${ev(y, o2, z)} = ${plain}`] : [`${x} ${o1} ${y} = ${ev(x, o1, y)}`, `${ev(x, o1, y)} ${o2} ${z} = ${plain}`];
      return W(`${name} writes ${base} = ${claimed}. Where should the brackets go to make it true? Work out what ${base} really equals.`, plain,
        [`With ${right_}: ${withSteps.join(', ')}, so ${right_} = ${claimed}`, `Without brackets: ${m.join(', ')}`], {pick: {opts: shuf([L, R]), a: right_}});
    }
  }});
T({id: 'gap-x-1a', type: 1, needs: ['X5'], areas: ['X'], skel: 'add-or-take-tens', ctx: 'leisure', style: 'plain', cur: '', marks: 1,
  desc: 'a two-digit amount, then a whole number of tens added or taken away (only the tens digit changes)',
  gen: () => {
    const name = nm(), things = pick(['stickers', 'marbles', 'cards', 'stamps', 'shells', 'beads']), add = Math.random() < .5, t0 = ri(add ? 1 : 2, add ? 8 : 9), u = ri(0, 9);
    const k = add ? ri(1, 9 - t0) : ri(1, t0 - 1), s = t0 * 10 + u, ans = add ? s + k * 10 : s - k * 10;
    const q = add ? `${name} has ${s} ${things}. ${name} buys ${k * 10} more. Work out how many ${things} ${name} has now.` : `${name} has ${s} ${things}. ${name} gives away ${k * 10}. Work out how many ${things} ${name} has now.`;
    return W(q, ans, [`${s} ${add ? '+' : '−'} ${k * 10} = ${ans}`]);
  }});
T({id: 'gap-d-5a', type: 5, needs: ['KX'], areas: ['D'], skel: 'share-equally-check-a-claim', ctx: 'food', style: 'plain', cur: '', marks: 2,
  desc: 'someone claims a number of things can be shared equally with none left over: half right; the number answer is the remainder',
  gen: () => {
    const right = Math.random() < .5;
    for (;;) {
      const name = nm(), n = ri(3, 9), things = pick(['sweets', 'stickers', 'cards', 'pencils', 'biscuits']), who = pick(['friends', 'children', 'cousins']);
      const tot = right ? n * ri(Math.ceil(30 / n), Math.floor(100 / n)) : ri(30, 100);
      if (!right && tot % n === 0) continue;
      const q = Math.floor(tot / n), r = tot % n;
      return W(`${name} says that ${tot} ${things} can be shared equally between ${n} ${who} with none left over. Is ${name} right? Work out how many ${things} are left over.`, r,
        [`${tot} ÷ ${n} = ${q} remainder ${r}`, r === 0 ? 'The remainder is 0, so yes' : `The remainder is ${r}, so no`], {pick: {opts: ['Yes', 'No'], a: right ? 'Yes' : 'No'}});
    }
  }});
T({id: 'gap-nn-4a', type: 4, needs: ['N13', 'N14'], areas: ['NN'], skel: 'neg-repeated-rise-then-change', ctx: 'nature', style: 'cam', cur: '', marks: 3, neg: true,
  desc: 'a diver at a negative depth rises the same amount each minute, then dives further: the answer is still negative',
  gen: () => {
    for (;;) {
      const s = ri(20, 40), r = ri(2, 6), m = ri(2, 5), R = r * m, d = ri(3, 12);
      if (R >= s) continue;
      const mid = s - R, ans = mid + d;
      return W(`A diver is at a position of ${noN(-s)} m, where 0 m is the surface. The diver rises ${r} m each minute for ${m} minutes. Then the diver dives down a further ${d} m. Work out the position of the diver now.`, -ans,
        [`${r} × ${m} = ${R}`, `${noN(-s)} + ${R} = ${noN(-mid)}`, `${noN(-mid)} − ${d} = ${noN(-ans)}`], {suf: ' m'});
    }
  }});
T({id: 'gap-nn-5a', type: 5, needs: ['N13'], areas: ['NN'], skel: 'neg-two-changes-backwards', ctx: 'nature', style: 'plain', cur: '', marks: 2, neg: true, tw: ['back'],
  desc: 'working backwards: two changes in temperature (a fall and/or a rise) and the final temperature (negative): find the start',
  gen: () => {
    const where = pick(['In the mountains', 'On a winter night', 'In a freezer room', 'At the top of the hill']);
    const end = -ri(1, 12), c1 = ri(2, 12), c2 = ri(2, 12), d1 = Math.random() < .5 ? 1 : -1, d2 = Math.random() < .5 ? 1 : -1;
    const w = d => d > 0 ? 'rose' : 'fell', mid = end - d2 * c2, start = mid - d1 * c1;
    const un = (v, d, c) => `${noN(v)} ${d > 0 ? '−' : '+'} ${c} = ${noN(v - d * c)}`;
    return W(`${where}, the temperature ${w(d1)} by ${c1} degrees, then ${w(d2)} by ${c2} degrees. It is now ${noN(end)}°C. Work out the temperature at the start.`, start,
      [`Undo the second change: ${un(end, d2, c2)}`, `Undo the first change: ${un(mid, d1, c1)}`], {suf: '°C'});
  }});
})();
// wp-batch-12-upgrades-whole-numbers.js
(() => {
var uaN = v => v < 0 ? '−' + (-v) : String(v);
var uaP = v => v < 0 ? `(${uaN(v)})` : String(v);
var uaCom = v => v >= 10000 ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : String(v);
var uaCold = ['Oslo', 'Moscow', 'Helsinki', 'Toronto', 'Winnipeg', 'Edinburgh', 'Reykjavik', 'Chicago', 'Warsaw', 'Beijing', 'Calgary'], uaWarm = ['Rome', 'Cairo', 'Madrid', 'Sydney'];
var uaDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
var uaFactors = n => { const f = []; for (let i = 1; i <= n; i++) if (n % i === 0) f.push(i); return f; };
var uaLcm = (a, b) => a / gcd(a, b) * b;
var uaCarry = (a, b) => { let c = 0; while (a > 0 || b > 0 || c > 0) { const s = a % 10 + b % 10 + c; if (s >= 10) return true; c = 0; a = Math.floor(a / 10); b = Math.floor(b / 10); } return false; };
var uaBorrow = (a, b) => { let br = 0; while (a > 0 || b > 0) { if (a % 10 - br < b % 10) return true; br = 0; a = Math.floor(a / 10); b = Math.floor(b / 10); } return false; };
var uaWrongProd = (b, n) => { const ds = String(n).split('').reverse().map(Number); let w = 0; ds.forEach((d, i) => { const c = d * b; w += (i === ds.length - 1 ? c : c % 10) * 10 ** i; }); return w; };
var uaEarly = (b, n) => { const ds = String(n).split('').reverse().map(Number); let w = 0, k = 0; ds.forEach((d, i) => { const c = (d + k) * b; w += (i === ds.length - 1 ? c : c % 10) * 10 ** i; k = Math.floor(c / 10); }); return w; };
var uaTens = (b, n) => n * b - 9 * b * (Math.floor(n / 10) % 10);
var uaHubs = {London: [['Paris', 340], ['Madrid', 1260], ['Rome', 1430], ['Athens', 2390], ['Cairo', 3510], ['Dubai', 5470]],
  'New York': [['Chicago', 1150], ['Miami', 1760], ['Mexico City', 3360], ['Los Angeles', 3940], ['London', 5570]],
  Singapore: [['Bangkok', 1430], ['Hong Kong', 2590], ['Delhi', 4150], ['Tokyo', 5320], ['Sydney', 6300]],
  Sydney: [['Melbourne', 710], ['Auckland', 2160], ['Perth', 3290], ['Singapore', 6300]]};
var uaLegs = [['London', 'Dubai', 5470], ['Dubai', 'Delhi', 2190], ['Delhi', 'Singapore', 4150], ['Cairo', 'Dubai', 2400], ['Dubai', 'Singapore', 5840], ['New York', 'London', 5570], ['London', 'Paris', 340],
  ['Sydney', 'Perth', 3290], ['Perth', 'Singapore', 3900], ['London', 'Madrid', 1260], ['Madrid', 'New York', 5760]];
var uaChains = [['London', 'Dubai', 'Delhi'], ['Dubai', 'Delhi', 'Singapore'], ['Cairo', 'Dubai', 'Singapore'], ['New York', 'London', 'Paris'], ['Sydney', 'Perth', 'Singapore'], ['London', 'Madrid', 'New York']];
T({id: 'up-w3-1-extra', base: 'w3-1', type: 4, needs: ['M8', 'N5'], areas: ['M', 'S'], skel: 'mult-then-sub', ctx: 'shopping', style: 'edexcel', cur: '£', marks: 3, tw: ['extra'],
  desc: 'several items at one price, paid with a note, find the change; one extra number (opening time, items left on the shelf, or the price of something not bought)',
  gen: () => {
    for (;;) {
      const name = nm(), [shop, noun, pl, other, plo, phi] = pick([['a stationery shop', 'shop', 'notebooks', 'pencil case', 2, 6], ['a bakery', 'bakery', 'loaves of bread', 'cake', 2, 4], ['a corner shop', 'shop', 'cartons of milk', 'bottle of juice', 2, 4],
        ['a market stall', 'stall', 'jars of jam', 'jar of honey', 3, 6], ['a sports shop', 'shop', 'water bottles', 'football', 3, 8], ['a garden centre', 'garden centre', 'plant pots', 'watering can', 3, 9]]);
      const a = ri(3, 6), b = ri(plo, phi), cost = a * b;
      if (cost > 49) continue;
      const c = pick([10, 20, 50].filter(x => x > cost).slice(0, 2)), change = c - cost, kind = pick(['open', 'left', 'other']);
      let ex, note, extraNum;
      if (kind === 'open') { extraNum = 0; ex = `The ${noun} opens at ${pick(['07:30', '08:00', '08:30', '09:00', '09:30'])}.`; note = 'The opening time is not needed'; }
      else if (kind === 'left') { extraNum = ri(12, 48); ex = `There are ${extraNum} ${pl} left on the shelf.`; note = `The ${extraNum} ${pl} left on the shelf are not needed`; }
      else { extraNum = ri(2, 9); ex = `A ${other} costs £${extraNum}, but ${name} does not buy one.`; note = `The £${extraNum} price is not needed`; }
      if (kind !== 'open' && [a, b, cost, c, change].includes(extraNum)) continue;
      if (kind === 'other' && extraNum === b) continue;
      const q = kind === 'other'
        ? `${name} goes to ${shop}. ${name} buys ${a} ${pl} at £${b} each. ${ex} ${name} pays with a £${c} note. Work out how much change ${name} gets. You must show all your working.`
        : `${name} goes to ${shop}. ${ex} ${name} buys ${a} ${pl} at £${b} each and pays with a £${c} note. Work out how much change ${name} gets. You must show all your working.`;
      return W(q, change, [`${a} × ${b} = ${cost}`, `${c} − ${cost} = ${change}`, note], {pre: '£'});
    }
  }});
T({id: 'up-w3-6-table', base: 'w3-6', type: 4, needs: ['M12', 'N5'], areas: ['M', 'A'], skel: 'two-products-add', ctx: 'leisure', style: 'cam', cur: '$', marks: 3,
  desc: 'ticket prices in a table of three kinds, a group buys two of the kinds: total cost (the third price is not needed)',
  gen: () => {
    let pa, pc, ps;
    do { pa = ri(8, 12); pc = ri(4, 7); ps = ri(5, 9); } while (ps === pc || ps === pa);
    const price = {Adult: pa, Child: pc, Senior: ps}, [k1, k2] = shuf(['Adult', 'Child', 'Senior']).slice(0, 2);
    const m = ri(1, 3), n = ri(2, 4), venue = pick(['a cinema', 'a zoo', 'a museum', 'a theatre', 'a science centre', 'a wildlife park']), grp = pick(['family', 'group', 'club']);
    const t = (cnt, k) => `${cnt} ${k.toLowerCase()} ticket${cnt > 1 ? 's' : ''}`, e1 = m * price[k1], e2 = n * price[k2], tot = e1 + e2;
    return W(`The table shows the ticket prices at ${venue}. A ${grp} buys ${t(m, k1)} and ${t(n, k2)}. Calculate the total cost.`, tot,
      [`${t(m, k1)}: ${m} × ${price[k1]} = $${e1}`, `${t(n, k2)}: ${n} × ${price[k2]} = $${e2}`, `$${e1} + $${e2} = $${tot}`],
      {pre: '$', table: [['Ticket', 'Price'], ['Adult', `$${pa}`], ['Child', `$${pc}`], ['Senior', `$${ps}`]]});
  }});
T({id: 'up-wn-2g-table', base: 'wn-2g', type: 3, needs: ['WA', 'WS'], areas: ['NW'], skel: 'big-numbers-add-or-subtract', ctx: 'travel', style: 'plain', cur: '', marks: 2,
  desc: 'table of flight distances: how much further one flight is than another (exchanging), or the total of two flights joined end to end (carrying)',
  gen: () => {
    const head = ['From', 'To', 'Distance (km)'];
    if (Math.random() < .5) {
      for (;;) {
        const hub = pick(Object.keys(uaHubs)), rows = shuf(uaHubs[hub]).slice(0, ri(3, Math.min(4, uaHubs[hub].length)));
        const pairs = [];
        rows.forEach(x => rows.forEach(y => { if (x[1] > y[1] && uaBorrow(x[1], y[1])) pairs.push([x, y]); }));
        if (!pairs.length) continue;
        const [far, near] = pick(pairs), diff = far[1] - near[1];
        return W(`The table shows the distances of some flights from ${hub}. How much further is the flight to ${far[0]} than the flight to ${near[0]}?`, diff,
          [`${far[1]} − ${near[1]} = ${diff}`], {suf: ' km', table: [head, ...rows.map(r => [hub, r[0], String(r[1])])]});
      }
    }
    for (;;) {
      const [A, B, C] = pick(uaChains), d1 = uaLegs.find(l => l[0] === A && l[1] === B)[2], d2 = uaLegs.find(l => l[0] === B && l[1] === C)[2];
      if (!uaCarry(d1, d2)) continue;
      const others = shuf(uaLegs.filter(l => ![A, B].includes(l[0]) && !(l[0] === A && l[1] === B) && !(l[0] === B && l[1] === C))).slice(0, ri(1, 2));
      const rows = shuf([[A, B, d1], [B, C, d2], ...others]);
      return W(`The table shows the distances of some flights. A plane flies from ${A} to ${B} and then from ${B} to ${C}. Work out how far the plane flies altogether.`, d1 + d2,
        [`${d1} + ${d2} = ${d1 + d2}`], {suf: ' km', table: [head, ...rows.map(r => [r[0], r[1], String(r[2])])]});
    }
  }});
T({id: 'up-w2-2-convert', base: 'w2-2', type: 2, needs: ['N21', 'N11'], areas: ['M', 'NP'], skel: 'mult-price', ctx: 'shopping', style: 'aqa', cur: '£', marks: 2, tw: ['convert'],
  desc: 'items priced in pence, several bought: total cost, answer asked in pounds (pence first, then ÷ 100)',
  gen: () => {
    for (;;) {
      const name = nm(), n = ri(3, 9), p = ri(15, 95), tot = n * p;
      if (p % 10 === 0 || tot < 100) continue;
      const [pl, where] = pick([['pencils', 'the school shop'], ['stickers', 'a craft stall'], ['balloons', 'a party shop'], ['erasers', 'the school shop'], ['sweets', 'a corner shop'], ['party hats', 'a party shop'], ['raffle tickets', 'a school fair'], ['postcards', 'a gift shop']]);
      const q = pick([`${name} buys ${n} ${pl} at ${where}. Each one costs ${p}p. Work out the total cost. Give your answer in pounds (£).`,
        `At ${where}, ${pl} cost ${p}p each. ${name} buys ${n} of them. Work out the total cost. Give your answer in pounds (£).`]);
      return W(q, tot / 100, [`${n} × ${p} = ${tot}p`, `${tot} ÷ 100 = ${mon(tot / 100, '£')}`], {pre: '£'});
    }
  }});
T({id: 'up-wn-3c-error', base: 'wn-3c', type: 5, needs: ['WM2', 'WS'], areas: ['NW'], skel: 'mult-then-sub-big', ctx: 'work', style: 'aqa', cur: '', marks: 3, tw: ['error'],
  desc: 'stock minus boxes sent out, with a student\'s working shown where the multiplication is wrong (carries forgotten, carry added before multiplying, or tens digit used as ones): name the mistake, then the correct number left',
  gen: () => {
    for (;;) {
      const b = ri(3, 9), n = ri(101, 999);
      if (n % 10 === 0) continue;
      const total = b * n, W3 = {carry: uaWrongProd(b, n), early: uaEarly(b, n), tens: uaTens(b, n)}, kind = pick(['carry', 'early', 'tens']), wrong = W3[kind];
      if (new Set([total, ...Object.values(W3)]).size < 4 || Math.max(total, wrong) > 4900) continue;
      const s = ri(Math.max(1000, total + 60, wrong + 60), 5000), name = nm(), place = pick(['A warehouse', 'A school shop', 'A factory', 'A supplier']), item = pick(['pencils', 'notebooks', 'tins of beans', 'books', 'bottles of water', 'floor tiles']);
      const O = {carry: 'Forgot to add the carried digits', early: 'Added a carried digit before multiplying, not after', tens: 'Multiplied the tens digit as if it were ones'};
      return W(`${place} has ${s} ${item}. It sends out ${b} boxes. Each box has ${n} ${item}. ${name} works out how many ${item} are left. ${name}'s working is ${b} × ${n} = ${wrong}, then ${s} − ${wrong} = ${s - wrong}. ${name} is wrong. What did ${name} do wrong? Work out the correct number of ${item} left.`, s - total,
        [`${b} × ${n} = ${total}, not ${wrong}`, `${name} ${O[kind].charAt(0).toLowerCase() + O[kind].slice(1)}`, `${s} − ${total} = ${s - total}`],
        {pick: {opts: shuf([O.carry, O.early, O.tens]), a: O[kind]}});
    }
  }});
T({id: 'up-np-3a-decide', base: 'np-3a', type: 5, needs: ['NE'], areas: ['NP'], skel: 'estimate-product', ctx: 'leisure', style: 'edexcel', cur: '£', marks: 3,
  desc: 'estimate a total cost by rounding to 1 significant figure, then decide if the estimate is more or less than the exact cost (both numbers rounded the same way)',
  gen: () => {
    const r1 = v => Number(v.toPrecision(1)), ok = v => v % 10 !== 0 && v % 5 !== 0, up = Math.random() < .5, side = v => up ? r1(v) > v : r1(v) < v, name = nm();
    const C = [[(n, p) => `${name} is booking a trip to a theme park for ${n} people. Each ticket costs £${p}.`, 22, 49], [(n, p) => `${name} buys ${n} tickets for a concert. Each ticket costs £${p}.`, 32, 79],
      [(n, p) => `A club orders ${n} team shirts. Each shirt costs £${p}.`, 12, 29], [(n, p) => `${name} is organising a visit to a science museum for ${n} students. Each ticket costs £${p}.`, 11, 29],
      [(n, p) => `A school buys ${n} calculators. Each calculator costs £${p}.`, 11, 19], [(n, p) => `${name} books ${n} seats at the theatre. Each seat costs £${p}.`, 28, 68]];
    const [intro, lo, hi] = pick(C);
    for (;;) {
      const n = Math.random() < .45 ? ri(110, 490) : ri(12, 98), p = ri(lo, hi);
      if (!ok(n) || !ok(p) || !side(n) || !side(p)) continue;
      const est = r1(n) * r1(p), more = 'More than the exact cost', less = 'Less than the exact cost';
      return W(`${intro(n, p)} By rounding each number to 1 significant figure, estimate the total cost. Is your estimate more or less than the exact cost? Give a reason for your answer.`, est,
        [`${n} ≈ ${r1(n)} and ${p} ≈ ${r1(p)}`, `${r1(n)} × ${r1(p)} = £${est}`, `Both numbers were rounded ${up ? 'up' : 'down'}, so the estimate is ${up ? 'more' : 'less'} than the exact cost`],
        {pre: '£', pick: {opts: [more, less], a: up ? more : less}});
    }
  }});
T({id: 'up-np-2a-error', base: 'np-2a', type: 5, needs: ['N11'], areas: ['NP'], skel: 'convert-choose-direction', ctx: 'measures', style: 'aqa', cur: '', marks: 2, tw: ['error'],
  desc: 'a student converts a metric measurement wrongly (100 instead of 1000, divided instead of multiplied, or multiplied instead of divided): name the mistake, give the correct conversion',
  gen: () => {
    const name = nm(), [big, small, k] = pick([['km', 'm', 1000], ['kg', 'g', 1000], ['litres', 'ml', 1000], ['m', 'cm', 100]]), toSmall = Math.random() < .5;
    const kind = k === 1000 ? pick(['factor', 'dir']) : 'dir', from = toSmall ? big : small, to = toSmall ? small : big;
    let v, claim, truth, key;
    if (toSmall) {
      if (kind === 'factor') { do v = ri(21, 95); while (v % 10 === 0); v /= 10; truth = Math.round(v * k); claim = Math.round(v * 100); key = 'factor'; }
      else { v = k === 1000 ? ri(2, 9) : ri(12, 98); truth = v * k; claim = v / k; key = 'div'; }
    } else if (kind === 'factor') { v = ri(21, 95) * 100; truth = v / k; claim = v / 100; key = 'factor'; }
    else { do v = k === 1000 ? ri(21, 95) * 10 : ri(120, 980); while (k === 100 && v % 10 === 0); truth = v / k; claim = v * k; key = 'mul'; }
    const word = {km: 'kilometres', m: 'metres', cm: 'centimetres', kg: 'kilograms', g: 'grams', litres: 'litres', ml: 'millilitres'}, one = big === 'litres' ? 'litre' : big;
    const opts = {factor: k === 1000 ? 'Used 100 instead of 1000' : 'Used 1000 instead of 100', div: 'Divided instead of multiplying', mul: 'Multiplied instead of dividing'};
    const fmt = x => uaCom(Number(nstr(x).replace(/,/g, '')));
    const calc = toSmall ? `${nstr(v)} × ${k} = ${nstr(truth)} ${small}` : `${nstr(v)} ÷ ${k} = ${nstr(truth)} ${big}`;
    return W(`${name} changes ${nstr(v)} ${from} into ${word[to]}. ${name} says that ${nstr(v)} ${from} is ${fmt(claim)} ${to}. ${name} is wrong. What mistake did ${name} make? Work out the correct number of ${word[to]}.`, truth,
      [`1 ${one} = ${k} ${small}`, `${name}: ${opts[key].charAt(0).toLowerCase() + opts[key].slice(1)}`, calc], {suf: ' ' + to, pick: {opts: [opts.factor, opts.div, opts.mul], a: opts[key]}});
  }});
T({id: 'up-nn-1a-table', base: 'nn-1a', type: 4, needs: ['N13'], areas: ['NN'], skel: 'neg-fall-through-zero', ctx: 'nature', style: 'cam', cur: '', marks: 2, neg: true,
  desc: 'table of midday and midnight temperatures over five days (most midnights below zero): which day had the biggest fall, and how big was it',
  gen: () => {
    const city = pick(uaCold), start = ri(0, 2), days = uaDays.slice(start, start + 5);
    for (;;) {
      const rows = days.map(d => { const mid = ri(-4, 8), fall = ri(3, 14); return [d, mid, mid - fall, fall]; }), mx = Math.max(...rows.map(r => r[3]));
      if (rows.filter(r => r[3] === mx).length > 1 || rows.filter(r => r[2] < 0).length < 3) continue;
      const best = rows.find(r => r[3] === mx)[0];
      const nos = r => Math.abs(r[1] - Math.abs(r[2])), nmx = Math.max(...rows.map(nos));
      if (rows.filter(r => nos(r) === nmx).length > 1 || rows.find(r => nos(r) === nmx)[0] === best) continue;
      return W(`The table shows the midday and midnight temperatures in ${city} on five days. On which day did the temperature fall the most from midday to midnight? Work out that fall.`, mx,
        ['Fall = midday − midnight', ...rows.map(r => `${r[0]}: ${uaN(r[1])} − ${uaP(r[2])} = ${r[3]}`), `The biggest fall is ${mx} on ${best}`],
        {suf: '°C', pick: {opts: days, a: best}, table: [['Day', 'Midday (°C)', 'Midnight (°C)'], ...rows.map(r => [r[0], uaN(r[1]), uaN(r[2])])]});
    }
  }});
T({id: 'up-nn-2a-back', base: 'nn-2a', type: 3, needs: ['N13'], areas: ['NN'], skel: 'neg-difference-between', ctx: 'nature', style: 'cam', cur: '', marks: 2, neg: true, tw: ['back'],
  desc: 'one city is a number of degrees colder or warmer than another, one temperature given: find the other (cold city colder, warm city warmer)',
  gen: () => {
    const cold = pick(uaCold), warm = pick(uaWarm), askCold = Math.random() < .5, d = ri(5, 18), flip = Math.random() < .5;
    if (askCold) {
      let t; do t = ri(2, 14); while (t - d === 0);
      const ans = t - d, link = `${cold} is ${d} degrees colder than ${warm}.`, given = `The temperature in ${warm} is ${t}°C.`;
      return W(`${flip ? given + ' ' + link : link + ' ' + given} Work out the temperature in ${cold}.`, ans, [`Colder, so subtract`, `${t} − ${d} = ${uaN(ans)}`], {suf: '°C'});
    }
    let t; do t = -ri(2, 12); while (t + d < 1);
    const ans = t + d, link = `${warm} is ${d} degrees warmer than ${cold}.`, given = `The temperature in ${cold} is ${uaN(t)}°C.`;
    return W(`${flip ? given + ' ' + link : link + ' ' + given} Work out the temperature in ${warm}.`, ans, [`Warmer, so add`, `${uaN(t)} + ${d} = ${ans}`], {suf: '°C'});
  }});
T({id: 'up-nx-2a-time', base: 'nx-2a', type: 4, needs: ['N19'], areas: ['NX'], skel: 'lcm-events-coincide', ctx: 'travel', style: 'cam', cur: '', marks: 3, tw: ['interpret'],
  desc: 'two vehicles leave together on the hour and then every a and b minutes: how many times they leave together in a 2, 3 or 4 hour span, including the start and the end',
  gen: () => {
    for (;;) {
      const a = ri(4, 30), b = ri(4, 30);
      if (a === b || Math.max(a, b) % Math.min(a, b) === 0) continue;
      const L = uaLcm(a, b), spans = [2, 3, 4].filter(s => (s * 60) % L === 0);
      if (L < 20 || L > 60 || !spans.length) continue;
      const s = pick(spans), h0 = ri(6, 14), t0 = `${String(h0).padStart(2, '0')}:00`, t1 = `${String(h0 + s).padStart(2, '0')}:00`, k = s * 60 / L, ans = k + 1;
      const [pl, one, place] = pick([['buses', 'bus', 'a bus station'], ['trains', 'train', 'a station'], ['ferries', 'ferry', 'a harbour'], ['coaches', 'coach', 'a coach station']]);
      return W(`Two ${pl} leave ${place} together at ${t0}. One ${one} leaves every ${a} minutes. The other ${one} leaves every ${b} minutes. Work out how many times the two ${pl} leave together from ${t0} to ${t1}, including at ${t0} and at ${t1}.`, ans,
        [`LCM of ${a} and ${b} = ${L}`, `${t0} to ${t1} is ${s} hours = ${s * 60} minutes`, `${s * 60} ÷ ${L} = ${k}`, `${k} + 1 = ${ans}, to include ${t0}`]);
    }
  }});
T({id: 'up-nx-3a-table', base: 'nx-3a', type: 4, needs: ['N18', 'WM1', 'WM2'], areas: ['NX', 'NW'], skel: 'square-then-multiply-cost', ctx: 'building', style: 'cam', cur: '$', marks: 3,
  desc: 'square lawn from its side, a table of three turf prices per square metre, cost for the named turf (the other two rows are not needed)',
  gen: () => {
    const s = ri(4, 12), A = s * s, kinds = shuf(['Standard', 'Garden', 'Premium', 'Sports', 'Shade', 'Hardwearing']).slice(0, 3);
    let ps; do ps = [ri(3, 9), ri(3, 9), ri(3, 9)]; while (new Set(ps).size < 3);
    const i = ri(0, 2), p = ps[i], ans = A * p, place = pick(['lawn', 'garden', 'back garden', 'front garden']);
    return W(`A square ${place} has sides of ${s} m. The table shows the prices of three kinds of turf. The ${place} is covered with ${kinds[i]} turf. Calculate the cost.`, ans,
      [`${s} × ${s} = ${A} square metres`, `${A} × ${p} = $${ans}`], {pre: '$', table: [['Turf', 'Price per square metre'], ...kinds.map((k, j) => [k, `$${ps[j]}`])]});
  }});
T({id: 'up-nx-2b-extra', base: 'nx-2b', type: 3, needs: ['N19'], areas: ['NX'], skel: 'hcf-largest-equal-groups', ctx: 'food', style: 'edexcel', cur: '', marks: 3, tw: ['extra'],
  desc: 'two kinds of item shared into identical bags with none left over: greatest number of bags, plus a number not needed (bags in the cupboard, or the size of each bag)',
  gen: () => {
    for (;;) {
      const h = ri(2, 12), p = ri(2, 9), q = ri(2, 9);
      if (p === q || gcd(p, q) !== 1 || h * Math.max(p, q) > 100) continue;
      const x = h * p, y = h * q, name = nm(), [i1, i2] = pick([['apples', 'oranges'], ['red pens', 'blue pens'], ['biscuits', 'cakes'], ['pencils', 'rubbers'], ['sandwiches', 'pies'], ['carrots', 'potatoes']]);
      const cup = Math.random() < .5, e = ri(15, 40);
      if ([x, y, h].includes(e)) continue;
      const ex = cup ? `There are ${e} empty bags in the cupboard.` : `Each bag is ${e} cm tall.`, note = cup ? `The ${e} bags in the cupboard are not needed` : `The ${e} cm height of a bag is not needed`;
      return W(`${name} has ${x} ${i1} and ${y} ${i2}. ${ex} ${name} shares them equally into bags. Every bag has the same number of ${i1} and of ${i2}. Nothing is left over. Work out the greatest number of bags. You must show all your working.`, h,
        [`Factors of ${x}: ${uaFactors(x).join(', ')}`, `Factors of ${y}: ${uaFactors(y).join(', ')}`, `The biggest number in both lists is ${h}`, note]);
    }
  }});
})();
// wp-batch-13-upgrades-fdp-ratio.js
(() => {
var ubLcm = (a, b) => a * b / gcd(a, b);
var ubTwo = maxL => { for (;;) {
  const D = [2, 3, 4, 5, 6, 8, 10, 12], d1 = pick(D), d2 = pick(D); if (d1 === d2) continue;
  const L = ubLcm(d1, d2), n1 = ri(1, d1 - 1), n2 = ri(1, d2 - 1);
  if (L > maxL || gcd(n1, d1) !== 1 || gcd(n2, d2) !== 1) continue;
  return {n1, d1, n2, d2, L, a: n1 * L / d1, b: n2 * L / d2}; } };
var ubPair = (lo, hi, maxSum) => { for (;;) { const a = ri(lo, hi), b = ri(lo, hi); if (a !== b && gcd(a, b) === 1 && a + b <= maxSum) return [a, b]; } };
var ubOne = (giv, gp) => gp === 1 ? `1 part = ${giv}` : `${giv} ÷ ${gp} = ${giv / gp}`;
var ubOther = (...used) => { let s; do s = nm(); while (used.includes(s)); return s; };
var ubPence = p => mon(p / 100, '£');
var ubBag = p => p < 100 ? `${p}p` : mon(p / 100, '£');
var ubT = v => v % 10 === 0 ? (v / 100).toFixed(1) : (v / 100).toFixed(2);
var ubCell = p => '£' + (p / 100).toFixed(2);
T({id: 'up-w4-4-convert', base: 'w4-4', type: 2, needs: ['F4', 'N11'], areas: ['FF', 'NP'], skel: 'frac-of-amount', ctx: 'food', style: 'cam', cur: '', marks: 2, tw: ['convert'],
  desc: 'a fraction of a bag whose mass is in kilograms, answer asked in grams (convert first, then the fraction)',
  gen: () => {
    for (;;) {
      const kg = pick([1, 1.5, 2, 2.5]), g = kg * 1000, d = pick([4, 5, 8, 10]), n = ri(2, d - 1);
      if (gcd(n, d) !== 1 || g % d !== 0) continue;
      const u = g / d;
      if (u >= 100 && u % 10 !== 0) continue;
      const food = pick(['flour', 'rice', 'sugar', 'oats', 'potatoes']), who = pick(['A recipe uses', 'A cake uses', 'A baker uses']), ans = u * n;
      return W(`${who} ${F(n, d)} of a ${nstr(kg)} kg bag of ${food}. Work out how many grams of ${food} are used.`, ans,
        [`${nstr(kg)} kg = ${g} g`, `${g} ÷ ${d} = ${u}`, `${u} × ${n} = ${ans}`], {suf: ' g'});
    }
  }});
T({id: 'up-ff-1a-error', base: 'ff-1a', type: 5, needs: ['F11'], areas: ['FF'], skel: 'frac-add-parts-of-whole', ctx: 'food', style: 'aqa', cur: '', marks: 2, tw: ['error'],
  desc: 'two people use fractions of the same whole, a student adds them wrongly (tops and bottoms added, bottoms changed but tops kept, or tops added over one bottom): name the mistake, give the correct fraction',
  gen: () => {
    for (;;) {
      const [A, B] = two(), S = ubOther(A, B), [whole, verb, done] = pick([['pizza', 'eats', 'eaten'], ['cake', 'eats', 'eaten'], ['bar of chocolate', 'eats', 'eaten'], ['tin of paint', 'uses', 'used'], ['bag of flour', 'uses', 'used']]);
      let f; do f = ubTwo(24); while (f.a + f.b >= f.L);
      const s = f.a + f.b, ans = fs(s, f.L), kind = pick(['tops', 'common', 'one']), tops = f.n1 + f.n2, cd = kind === 'tops' ? f.d1 + f.d2 : kind === 'common' ? f.L : pick([f.d1, f.d2]);
      if (tops * f.L === s * cd || tops >= cd) continue;
      const O = {tops: 'Added the tops and added the bottoms', common: 'Changed the bottoms but not the tops', one: 'Added the tops and kept one of the bottoms'};
      const conv = [f.d1 === f.L ? '' : `${f.n1}/${f.d1} = ${f.a}/${f.L}`, f.d2 === f.L ? '' : `${f.n2}/${f.d2} = ${f.b}/${f.L}`].filter(Boolean).join(' and ');
      const steps = [conv, `${f.a}/${f.L} + ${f.b}/${f.L} = ${s}/${f.L}`]; if (ans !== `${s}/${f.L}`) steps.push(`${s}/${f.L} = ${ans}`);
      steps.push(`${S}: ${O[kind].charAt(0).toLowerCase() + O[kind].slice(1)}`);
      return W(`${A} ${verb} ${F(f.n1, f.d1)} of a ${whole}. ${B} ${verb} ${F(f.n2, f.d2)} of the same ${whole}. ${S} says that ${F(tops, cd)} of the ${whole} is ${done} altogether. ${S} is wrong. What mistake did ${S} make? Work out the correct fraction of the ${whole} that is ${done}.`, ans, steps,
        {form: 'simplest', pick: {opts: shuf([O.tops, O.common, O.one]), a: O[kind]}});
    }
  }});
T({id: 'up-ff-3b-extra', base: 'ff-3b', type: 3, needs: ['F4', 'M12'], areas: ['FF', 'M'], skel: 'frac-of-amount-then-multiply', ctx: 'leisure', style: 'plain', cur: 'both', marks: 2, tw: ['extra'],
  desc: 'a fraction of a group goes on a trip and each pays the same; plus a number not needed (cost of the coach, number of adults going, or the leaving time): the total paid',
  gen: () => {
    const c = cur2(), [grp, trip, adults, payer] = pick([['students in Year 8', 'on a trip to the zoo', 'teachers', 'school'], ['members of a club', 'to see a film', 'club leaders', 'club'], ['children in a class', 'to a theme park', 'teachers', 'school'], ['students in a choir', 'to a concert', 'teachers', 'school']]);
    for (;;) {
      const d = pick([3, 4, 5, 6, 8, 10]), n = Math.random() < .15 ? 1 : ri(2, d - 1), m = ri(2, 6), p = ri(3, 12), goers = n * m;
      if (gcd(n, d) !== 1 || goers > 36) continue;
      const g = d * m, total = goers * p, kind = pick(['coach', 'adults', 'time']), cost = 20 * ri(5, 20), t = ri(2, 5);
      if ((kind === 'adults' && [n, d, m, p, goers].includes(t)) || (kind === 'coach' && cost === total)) continue;
      const ex = kind === 'coach' ? `The coach costs ${mon(cost, c)}. The ${payer} pays for the coach.` : kind === 'adults' ? `${t} ${adults} also go.` : `The coach leaves at ${pick(['08:00', '08:30', '09:00', '09:30'])}.`;
      const note = kind === 'coach' ? `The cost of the coach is not needed` : kind === 'adults' ? `The number of ${adults} is not needed` : 'The leaving time is not needed';
      return W(`${F(n, d)} of the ${g} ${grp} go ${trip}. ${ex} Each of the ${grp.split(' ')[0]} who go pays ${mon(p, c)}. Work out the total paid by them.`, total,
        [`${g} ÷ ${d} = ${m}`, ...(n === 1 ? [] : [`${m} × ${n} = ${goers}`]), `${goers} × ${mon(p, c)} = ${mon(total, c)}`, note], {pre: c});
    }
  }});
T({id: 'up-fd-3a-table', base: 'fd-3a', type: 3, needs: ['F15'], areas: ['FD'], skel: 'dec-add-then-change', ctx: 'shopping', style: 'aqa', cur: '£', marks: 2,
  desc: 'a price list table of 4 or 5 items: two are bought and paid for with a £5, £10 or £20 note, find the change (the other items are not needed)',
  gen: () => {
    const ITEMS = [['sandwich', 250, 495], ['bowl of soup', 220, 400], ['salad', 300, 495], ['slice of cake', 150, 350], ['cup of tea', 100, 220], ['glass of juice', 90, 260], ['muffin', 150, 300], ['cookie', 45, 150], ['toastie', 250, 450], ['flapjack', 120, 250]];
    for (;;) {
      const name = nm(), venue = pick(['a café', 'a snack bar', 'a school canteen']), rows = shuf(ITEMS).slice(0, ri(4, 5)).map(i => [i[0], 5 * ri(i[1] / 5, i[2] / 5)]);
      const [i1, i2] = shuf(rows).slice(0, 2), tot = i1[1] + i2[1], notes = [5, 10, 20].filter(n => n * 100 > tot);
      if (!notes.length || new Set(rows.map(r => r[1])).size < rows.length) continue;
      const note = pick(notes), ch = note * 100 - tot, a1 = /^[aeiou]/.test(i1[0]) ? 'an' : 'a', a2 = /^[aeiou]/.test(i2[0]) ? 'an' : 'a';
      return W(`The table shows some prices at ${venue}. ${name} buys ${a1} ${i1[0]} and ${a2} ${i2[0]}. ${name} pays with a £${note} note. Work out how much change ${name} gets.`, ch / 100,
        [`${ubPence(i1[1])} + ${ubPence(i2[1])} = ${ubPence(tot)}`, `£${note} − ${ubPence(tot)} = ${ubPence(ch)}`],
        {pre: '£', table: [['Item', 'Price'], ...rows.map(r => [r[0].charAt(0).toUpperCase() + r[0].slice(1), ubCell(r[1])])]});
    }
  }});
T({id: 'up-fd-2b-table', base: 'fd-2b', type: 3, needs: ['F15'], areas: ['FD'], skel: 'dec-compare-difference', ctx: 'sport', style: 'cam', cur: '', marks: 2,
  desc: 'a table of four runners\' times in seconds (one or two decimal places): the difference between the fastest and the slowest',
  gen: () => {
    const [ev, lo, hi] = pick([['a 100 m race', 1250, 1590], ['a 200 m race', 2600, 3400], ['a 50 m swim', 2800, 4200]]);
    for (;;) {
      const vals = Array.from({length: 4}, () => { const v = ri(lo, hi); return Math.random() < .5 ? Math.round(v / 10) * 10 : (v % 10 === 0 ? v + ri(1, 9) : v); });
      const ones = vals.filter(v => v % 10 === 0).length;
      if (new Set(vals).size < 4 || ones === 0 || ones === 4) continue;
      const names = []; while (names.length < 4) { const n = nm(); if (!names.includes(n)) names.push(n); }
      const mn = Math.min(...vals), mx = Math.max(...vals), nmn = names[vals.indexOf(mn)], nmx = names[vals.indexOf(mx)], diff = (mx - mn) / 100;
      const who = ev === 'a 50 m swim' ? 'swimmers' : 'runners';
      return W(`The table shows the times of four ${who} in ${ev}. Work out the difference between the fastest time and the slowest time.`, diff,
        [`Fastest: ${nmn}, ${ubT(mn)}. Slowest: ${nmx}, ${ubT(mx)}`, `${ubT(mx)} − ${ubT(mn)} = ${nstr(diff)} seconds`], {suf: ' seconds', table: [['Name', 'Time (seconds)'], ...names.map((n, i) => [n, ubT(vals[i])])]});
    }
  }});
T({id: 'up-fd-5a-convert', base: 'fd-5a', type: 5, needs: ['F46', 'WD3'], areas: ['FD', 'NW'], skel: 'best-buy-unit-price', ctx: 'shopping', style: 'edexcel', cur: '£', marks: 3, tw: ['convert'],
  desc: 'two bags of the same food, one priced in grams and one in kilograms: which is better value, and how many pence cheaper per 100 g',
  gen: () => {
    const [food, lo, hi] = pick([['rice', 15, 35], ['pasta', 18, 35], ['flour', 10, 25], ['sugar', 12, 25], ['oats', 15, 30], ['lentils', 20, 40]]);
    const g = pick([200, 300, 400, 500, 600, 800]), k = pick([1, 2, 3]), mg = g / 100, mk = k * 10, d = ri(2, 12), uc = ri(lo, hi - d), ud = uc + d, gCheaper = Math.random() < .5;
    const ug = gCheaper ? uc : ud, uk = gCheaper ? ud : uc, Tg = mg * ug, Tk = mk * uk, tg = `${g} g for ${ubBag(Tg)}`, tk = `${k} kg for ${ubBag(Tk)}`, gFirst = Math.random() < .5;
    const [b1, b2] = gFirst ? [tg, tk] : [tk, tg];
    return W(`A shop sells ${food} in two bags. One bag is ${b1}. The other bag is ${b2}. Which bag is better value for money? How much cheaper is that bag for each 100 g? Give your answer in pence.`, d,
      [`${k} kg = ${k * 1000} g`, `${Tg}p ÷ ${mg} = ${ug}p for 100 g`, `${Tk}p ÷ ${mk} = ${uk}p for 100 g`, `${ud}p − ${uc}p = ${d}p`], {suf: 'p', pick: {opts: [b1, b2], a: gCheaper ? tg : tk}});
  }});
T({id: 'up-w4-2-table', base: 'w4-2', type: 5, needs: ['F8'], areas: ['FP'], skel: 'pct-of-amount', ctx: 'shopping', style: 'ocr', cur: '£', marks: 3,
  desc: 'a sale table of three items with different prices and percentage discounts: which has the biggest saving, and how much is it (the biggest percentage is not always the biggest saving)',
  gen: () => {
    const wantMismatch = Math.random() < .5;
    for (;;) {
      const its = shuf(['jacket', 'trainers', 'backpack', 'headphones', 'watch', 'coat', 'tablet', 'hoodie']).slice(0, 3);
      const rows = its.map(it => { const p = 5 * ri(1, 8), price = (p % 10 === 0 ? 10 : 20) * ri(2, p % 10 === 0 ? 20 : 10); return {it, p, price, sav: price * p / 100}; });
      const sv = rows.map(r => r.sav), mxs = Math.max(...sv), ps = rows.map(r => r.p), mxp = Math.max(...ps);
      if (sv.filter(v => v === mxs).length > 1 || new Set(rows.map(r => r.price)).size < 3 || new Set(ps).size < 3) continue;
      const best = rows.find(r => r.sav === mxs), topPct = rows.find(r => r.p === mxp);
      if (wantMismatch && best === topPct) continue;
      return W(`The table shows three items in a sale at ${pick(['a sports shop', 'a department store', 'an online shop', 'a gift shop'])}. Which item has the biggest saving? Work out that saving.`, mxs,
        [...rows.map(r => `${r.p}% of £${r.price} = £${r.sav}`), `The biggest saving is £${mxs} on the ${best.it}`],
        {pre: '£', pick: {opts: its, a: best.it}, table: [['Item', 'Price', 'Discount'], ...rows.map(r => [r.it.charAt(0).toUpperCase() + r.it.slice(1), `£${r.price}`, `${r.p}%`])]});
    }
  }});
T({id: 'up-w5-1-extra', base: 'w5-1', type: 3, needs: ['F18'], areas: ['FP'], skel: 'pct-decrease', ctx: 'shopping', style: 'cam', cur: '$', marks: 2, tw: ['extra'],
  desc: 'a price reduced by a percentage, plus a number that is not needed (last year\'s price, the number left in the shop, or the date the sale ends): the sale price',
  gen: () => {
    for (;;) {
      const [item, shop, lo, hi] = pick([['coat', 'clothes shop', 2, 12], ['bike', 'bike shop', 5, 12], ['game', 'games shop', 1, 4], ['jacket', 'clothes shop', 2, 10], ['football', 'sports shop', 1, 3], ['backpack', 'sports shop', 2, 5]]);
      const A = ri(lo, hi) * 20, p = pick([10, 15, 20, 25, 30, 40]), off = A * p / 100, ans = A - off, kind = pick(['last', 'left', 'date']);
      let ex, note, e = 0;
      if (kind === 'last') { e = A + 10 * ri(1, 5); ex = `Last year the ${item} cost $${e}.`; note = `Last year's price is not needed`; }
      else if (kind === 'left') { e = ri(6, 30); ex = `There are ${e} ${item}s left in the ${shop}.`; note = `The number left in the shop is not needed`; }
      else { e = ri(10, 28); ex = `The sale ends on ${e} ${pick(['June', 'July', 'August', 'November', 'December'])}.`; note = 'The date the sale ends is not needed'; }
      if ([A, p, off, ans].includes(e)) continue;
      return W(`A ${item} costs $${A} in a ${shop}. ${ex} In a sale, the price of the ${item} is reduced by ${p}%. Calculate the sale price.`, ans,
        [`${p}% of ${A} = $${off}`, `${A} − ${off} = $${ans}`, note], {pre: '$'});
    }
  }});
T({id: 'up-fp-2b-error', base: 'fp-2b', type: 5, needs: ['F18'], areas: ['FP'], skel: 'pct-change-direction-from-story', ctx: 'shopping', style: 'aqa', cur: '£', marks: 2, tw: ['error'],
  desc: 'a price after a percentage added or taken off, a student gets it wrong (used the percentage as pounds, forgot to add or take it off, or went the wrong way): name the mistake, give the correct price',
  gen: () => {
    for (;;) {
      const [item, lo, hi] = pick([['coat', 2, 10], ['bag', 1, 6], ['lamp', 1, 5], ['chair', 2, 10], ['game', 1, 3], ['bike', 5, 15]]), S = nm();
      const [story, p, up, Pl, Ph] = pick([['A meal costs {s}. A service charge of 10% is added to the bill.', 10, true, 1, 6], ['A theatre ticket costs {s}. A booking fee of 15% is added.', 15, true, 1, 5], ['A phone costs {s}. A tax of 20% is added.', 20, true, 5, 20],
        [`A ${item} costs {s}. In a sale it is 25% cheaper.`, 25, false, lo, hi], [`A ${item} costs {s}. A shop takes 15% off the price.`, 15, false, lo, hi], [`A ${item} is priced at {s}. A student discount of 10% is given.`, 10, false, lo, hi]]);
      const P = 20 * ri(Pl, Ph), s = `£${P}`;
      const chg = P * p / 100, ans = up ? P + chg : P - chg, kind = pick(['pounds', 'forgot', 'way']);
      const claim = kind === 'pounds' ? (up ? P + p : P - p) : kind === 'forgot' ? chg : (up ? P - chg : P + chg);
      if (claim === ans) continue;
      const O = {pounds: 'Used the percentage as pounds', forgot: up ? 'Found the percentage but did not add it on' : 'Found the percentage but did not take it off', way: up ? 'Took the percentage off instead of adding it' : 'Added the percentage instead of taking it off'};
      return W(`${story.replace('{s}', s)} ${S} says that the price paid is £${claim}. ${S} is wrong. What mistake did ${S} make? Work out the correct price paid.`, ans,
        [`${p}% of ${s} = £${chg}`, `${s} ${up ? '+' : '−'} £${chg} = £${ans}`, `${S}: ${O[kind].charAt(0).toLowerCase() + O[kind].slice(1)}`], {pre: '£', pick: {opts: shuf([O.pounds, O.forgot, O.way]), a: O[kind]}});
    }
  }});
T({id: 'up-fe-3b-back', base: 'fe-3b', type: 5, needs: ['F6', 'F8'], areas: ['FE', 'FP'], skel: 'fraction-plus-pct-total', ctx: 'school', style: 'cam', cur: '', marks: 3, tw: ['back'],
  desc: 'a fraction and a percentage of a year group, the rest is a given number: work back to the whole year group (fraction to percentage, subtract from 100%, then up from 10% or 5%)',
  gen: () => {
    for (;;) {
      const d = pick([2, 4, 5, 10, 20]), n = ri(1, d - 1);
      if (gcd(n, d) !== 1) continue;
      const f = n * 100 / d, p = 5 * ri(1, 8), t = f + p, b = 100 - t, N = 20 * ri(5, 15);
      if (b < 10 || b > 60 || b % 5 !== 0 || f % 5 !== 0) continue;
      const B = N * b / 100, [o1, o2, o3, grp] = pick([['walk to school', 'cycle to school', 'come to school by bus', 'students in a year group'], ['have a school lunch', 'have a packed lunch', 'go home for lunch', 'students in a year group'], ['play football at lunch', 'play netball at lunch', 'do something else at lunch', 'students in a year group']]);
      const up = b % 10 === 0 ? (b === 10 ? [`10% = ${B}`] : [`${b}% = ${B}`, `10% = ${B} ÷ ${b / 10} = ${B / (b / 10)}`]) : [`${b}% = ${B}`, `5% = ${B} ÷ ${b / 5} = ${B / (b / 5)}`];
      const last = b % 10 === 0 ? `${B / (b / 10)} × 10 = ${N}` : `${B / (b / 5)} × 20 = ${N}`;
      return W(`${F(n, d)} of the ${grp} ${o1}. ${p}% of them ${o2}. The other ${B} ${o3}. Work out how many students are in the year group.`, N,
        [`${n}/${d} = ${f}%`, `${f}% + ${p}% = ${t}%`, `100% − ${t}% = ${b}%`, ...up, last]);
    }
  }});
T({id: 'up-ra-1b-convert', base: 'ra-1b', type: 3, needs: ['R6', 'N11'], areas: ['RA', 'NP'], skel: 'share-in-ratio-one-share', ctx: 'money', style: 'plain', cur: '£', marks: 2, tw: ['convert'], topics: ['ratio', 'money'],
  desc: 'two people share pounds and pence (like £2.40) in a ratio: how much one gets, answer in pence',
  gen: () => {
    for (;;) {
      const [A, B] = two(), [a, b] = ubPair(1, 7, 12), s = a + b, u = 5 * ri(2, 16), tot = s * u;
      if (tot < 150 || tot > 900 || tot % 100 === 0) continue;
      const first = Math.random() < .5, p = first ? a : b, ans = p * u;
      const what = pick(['of prize money', 'they earned washing cars', 'from a cake sale', 'of pocket money', 'they found in a jar']);
      return W(`${A} and ${B} share ${ubPence(tot)} ${what} in the ratio ${a} : ${b}. Work out how much ${first ? A : B} gets. Give your answer in pence.`, ans,
        [`${ubPence(tot)} = ${tot}p`, `${a} + ${b} = ${s} parts`, `${tot} ÷ ${s} = ${u}`, `${p} × ${u} = ${ans}p`], {suf: 'p'});
    }
  }});
T({id: 'up-ra-2b-error', base: 'ra-2b', type: 5, needs: ['R7'], areas: ['RA'], skel: 'order-swapped-ratio', ctx: 'nature', style: 'aqa', cur: '', marks: 2, tw: ['error'],
  desc: 'a ratio of two kinds of thing and the number of one kind given, with a student\'s wrong answer (ratio the wrong way round, same difference kept, or the number shared as if it were the total): name the mistake, give the correct number',
  gen: () => {
    const [place, X, Y] = pick([['In a park', 'dogs', 'cats'], ['On a lake', 'ducks', 'swans'], ['In a car park', 'cars', 'bikes'], ['In a choir', 'boys', 'girls'],
      ['On a farm', 'sheep', 'cows'], ['In a wood', 'oak trees', 'pine trees'], ['At a bird table', 'sparrows', 'robins'], ['In a field', 'horses', 'goats']]);
    const [a, b] = ubPair(2, 7, 12), first = Math.random() < .5, [gp, op, gx, ox] = first ? [a, b, X, Y] : [b, a, Y, X], S = nm(), kind = pick(['swap', 'diff', 'share']);
    const u = kind === 'swap' ? op * ri(1, 3) : kind === 'share' ? (a + b) * ri(1, 2) : ri(2, 12), giv = gp * u, ans = op * u;
    const claim = kind === 'swap' ? giv / op * gp : kind === 'diff' ? giv + op - gp : giv / (a + b) * op;
    const O = {swap: 'Used the ratio the wrong way round', diff: 'Kept the same difference, not the same ratio', share: `Shared ${giv} in the ratio, as if it were the total`};
    return W(`${place} the ratio of ${X} to ${Y} is ${a} : ${b}. There are ${giv} ${gx}. ${S} says that there are ${claim} ${ox}. ${S} is wrong. What mistake did ${S} make? Work out how many ${ox} there are.`, ans,
      [ubOne(giv, gp), `${ox}: ${op} × ${u} = ${ans}`, `${S} ${O[kind].charAt(0).toLowerCase() + O[kind].slice(1)}`],
      {pick: {opts: shuf([O.swap, O.diff, O.share]), a: O[kind]}});
  }});
})();
// wp-batch-14-multi-part-core.js
(() => {
var mqN = v => v < 0 ? '−' + (-v) : String(v);
var mqR1 = v => Number(v.toPrecision(1));
var mqLcm = (a, b) => a * b / gcd(a, b);
var mqMults = (a, upTo) => { const out = []; for (let k = a; k <= upTo; k += a) out.push(k); return out.join(', '); };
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
    const sets = [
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
})();
// wp-batch-15-multi-part-extended.js
(() => {
var mxN = v => v < 0 ? '−' + (-v) : String(v);
var mxS = v => v > 0 ? '+' + v : mxN(v);
var mxR1 = v => Number(v.toPrecision(1));
var mxLcm = (a, b) => a * b / gcd(a, b);
var mxSig = v => { const s = String(v).replace('.', '').replace(/^0+/, '').replace(/0+$/, ''); return Math.max(1, s.length); };
var mxClock = (h, m) => String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
var mxGap = (t1, t2) => {
  const h1 = Math.floor(t1 / 60), m1 = t1 % 60, h2 = Math.floor(t2 / 60), m2 = t2 % 60, mins = t2 - t1, a = mxClock(h1, m1), b = mxClock(h2, m2);
  if (h1 === h2) return {mins, steps: [m1 === 0 ? `${a} to ${b} = ${mins} minutes` : `${a} to ${b}: ${m2} − ${m1} = ${mins} minutes`]};
  const nums = [], steps = [];
  if (m1 > 0) { nums.push(60 - m1); steps.push(`${a} to ${mxClock(h1 + 1, 0)} = ${60 - m1} minutes`); }
  const whole = h2 - h1 - (m1 > 0 ? 1 : 0);
  if (whole > 0) { nums.push(whole * 60); steps.push(`${mxClock(m1 > 0 ? h1 + 1 : h1, 0)} to ${mxClock(h2, 0)} = ${whole} ${whole === 1 ? 'hour' : 'hours'} = ${whole * 60} minutes`); }
  if (m2 > 0) { nums.push(m2); steps.push(`${mxClock(h2, 0)} to ${b} = ${m2} minutes`); }
  if (nums.length > 1) steps.push(`${nums.join(' + ')} = ${mins} minutes`);
  return {mins, steps};
};
T({id: 'mx-whole-3', type: 5, needs: ['WM4', 'WD1', 'N5'], areas: ['NW', 'D'], skel: 'festival-budget-long-mult-division', ctx: 'leisure', style: 'cam', cur: '$', marks: 7, hub: 'ext', tw: ['interpret'],
  desc: 'music festival: money from tickets (3 figures × 2 figures), buses needed (long division by 48, 52 or 56, round up), the price of one bus from the total bill (uses (b))',
  gen: () => {
    const V = pick([{stem: pr => `A music festival sells weekend tickets for ${mon(pr, '$')} each.`, sell: t => `The festival sells ${t} weekend tickets.`, veh: 'bus', vehs: 'buses', cap: [48, 52, 56], go: n => `${n} people need a bus to the festival.`, payer: 'The festival'},
      {stem: pr => `A football club sells away-match tickets for ${mon(pr, '$')} each.`, sell: t => `The club sells ${t} tickets.`, veh: 'coach', vehs: 'coaches', cap: [48, 52, 56], go: n => `${n} supporters need a coach to the match.`, payer: 'The club'},
      {stem: pr => `A theme park charges ${mon(pr, '$')} for each school group ticket.`, sell: t => `The park sells ${t} group tickets in a week.`, veh: 'bus', vehs: 'buses', cap: [48, 52, 56], go: n => `${n} students need a bus to the park.`, payer: 'The schools'}]);
    for (;;) {
      const t = ri(120, 899), pr = ri(21, 89), c = pick(V.cap), n = ri(1000, c * 98), q = Math.floor(n / c), k = q + 1, bp = ri(45, 160), bill = k * bp;
      if (t % 10 === 0 || pr % 10 === 0 || n % c === 0 || k > 99 || bill < 1000 || bill > 9999) continue;
      const money = t * pr, tens = Math.floor(pr / 10) * 10, ones = pr % 10;
      return P(V.stem(pr), [
        W(`${V.sell(t)} Calculate the money taken.`, money, ones === 0 ? [`${t} × ${tens} = ${money}`] : [`${t} × ${tens} = ${t * tens}`, ...(ones === 1 ? [] : [`${t} × ${ones} = ${t * ones}`]), `${t * tens} + ${t * ones} = ${money}`], {pre: '$', marks: 2}),
        W(`Each ${V.veh} holds ${c} people. ${V.go(n)} Calculate how many ${V.vehs} are needed.`, k, [`${n} ÷ ${c} = ${q} remainder ${n % c}`, `${q} ${V.vehs} is not enough, so ${k} ${V.vehs}`], {marks: 2}),
        W(`${V.payer} paid ${mon(bill, '$')} for all the ${V.vehs} in part (b). Each ${V.veh} cost the same. Work out the price of one ${V.veh}.`, bp, [`${bill} ÷ ${k} = ${bp}`, `Check: ${k} × ${bp} = ${bill}`], {pre: '$', marks: 3})]);
    }
  }});
T({id: 'mx-place-3', type: 4, needs: ['NE', 'N17', 'F16', 'F24'], areas: ['NP', 'FD'], skel: 'estimate-division-of-decimals', ctx: 'science', style: 'edexcel', cur: '', marks: 5, hub: 'ext',
  desc: 'estimate (a × b) ÷ c with decimals: round a to 1 significant figure, estimate the whole calculation, a student\'s estimate with one of three mistakes (varies): name it, give the right estimate',
  gen: () => {
    const O = {small: 'Made the number being divided by ten times too small', mult: 'Multiplied by the last number instead of dividing by it', first: 'Made the first number ten times too small'};
    const who = pick(['A scientist uses this calculation in an experiment', 'An engineer uses this calculation to plan a bridge', 'A pilot uses this calculation to plan the fuel for a flight', 'A builder uses this calculation to order concrete']);
    for (;;) {
      const a = ri(110, 990) / 10, b = ri(150, 940) / 100, c = ri(16, 94) / 100, ra = mxR1(a), rb = mxR1(b), rc = mxR1(c);
      if (String(ra).length < 2 || Math.abs(a - ra) / ra > .12 || rb === 1 || rc === .1) continue;
      const top = ra * rb, est = top / rc;
      if (!Number.isInteger(est) || !Number.isInteger(top)) continue;
      const wrong = {small: top / (rc / 10), mult: top * rc, first: ra / 10 * rb / rc};
      if (![wrong.small, wrong.mult, wrong.first].every(v => Number.isInteger(+nstr(v)) && v > 0) || new Set([wrong.small, wrong.mult, wrong.first, est]).size < 4) continue;
      const kind = pick(Object.keys(O)), S = nm(), fmt = () => `(${nstr(a)} × ${nstr(b)}) ÷ ${nstr(c)}`;
      const askA = pick([`Write ${nstr(a)} correct to 1 significant figure.`, `Round ${nstr(a)} to 1 significant figure.`]);
      return P(`${who}: ${fmt()}.`, [
        W(askA, ra, [`${nstr(a)} = ${ra} to 1 significant figure`], {marks: 1}),
        W('Use rounding to 1 significant figure to estimate the value of the calculation. You must show all your working.', est,
          [`${nstr(a)} ≈ ${ra}, ${nstr(b)} ≈ ${rb}, ${nstr(c)} ≈ ${nstr(rc)}`, `${ra} × ${rb} = ${top}`, `${top} ÷ ${nstr(rc)} = ${est}`], {marks: 2}),
        W(`${S} says the estimate is ${nstr(wrong[kind])}. What mistake did ${S} make? Write down the correct estimate.`, est,
          [`(${ra} × ${rb}) ÷ ${nstr(rc)} = ${top} ÷ ${nstr(rc)} = ${est}`, `${S}: ${O[kind].charAt(0).toLowerCase() + O[kind].slice(1)}`], {marks: 2, pick: {opts: shuf(Object.values(O)), a: O[kind]}})]);
    }
  }});
T({id: 'mx-neg-3', type: 5, needs: ['N13', 'N14', 'N15'], areas: ['NN', 'NO'], skel: 'golf-scores-relative-to-par', ctx: 'sport', style: 'cam', cur: '', marks: 6, hub: 'ext', neg: true,
  desc: 'golf scores relative to par in a table: one player\'s total, which player wins (lowest total) and that total, a fourth player\'s total as k × (−s) + penalty',
  gen: () => {
    const V = pick([{intro: 'In golf, a score is written compared with par: −3 means 3 under par and +2 means 2 over par. The table shows the scores of three players.', col: 'Round', who: 'player', pen: p => `a ${p}-shot penalty added`, each: 'rounds', sc: 'Player'},
      {intro: 'In a ski race, each run\'s time is written compared with a target time, in seconds: −3 means 3 seconds faster than the target and +2 means 2 seconds slower. The table shows three skiers\' results.', col: 'Run', who: 'skier', pen: p => `a ${p}-second penalty added`, each: 'runs', sc: 'Skier'},
      {intro: 'In crazy golf, each score is written compared with par for the course: −3 means 3 under par and +2 means 2 over par. The table shows three players\' scores on three courses.', col: 'Course', who: 'player', pen: p => `${p} shots added for a lost ball`, each: 'courses', sc: 'Player'}]);
    for (;;) {
      const ps = two().concat(nm()).filter((v, i, arr) => arr.indexOf(v) === i);
      if (ps.length < 3) continue;
      const rows = ps.map(p => ({p, s: [ri(-6, 5), ri(-6, 5), ri(-6, 5)]}));
      rows.forEach(r => { r.t = r.s[0] + r.s[1] + r.s[2]; });
      const ts = rows.map(r => r.t), lo = Math.min(...ts);
      if (ts.filter(t => t === lo).length > 1 || new Set(ts).size < 3) continue;
      const A = pick(rows), win = rows.find(r => r.t === lo), k = pick([3, 4]), s = ri(1, 4), pen = ri(2, 4), ans = -k * s + pen, D = pick([`A fourth ${V.who}`, `Another ${V.who}`]);
      if (ans === 0) continue;
      const sumLine = r => `${mxN(r.s[0])} + ${r.s[1] < 0 ? '(' + mxN(r.s[1]) + ')' : r.s[1]} + ${r.s[2] < 0 ? '(' + mxN(r.s[2]) + ')' : r.s[2]} = ${mxN(r.t)}`;
      return P(V.intro, [
        W(`Work out ${A.p}'s total score.`, A.t, [`${A.p}: ${sumLine(A)}`], {marks: 1}),
        W(`The ${V.who} with the lowest total wins. Which ${V.who} wins? Work out the winner's total score.`, win.t, [...rows.map(r => `${r.p}: ${sumLine(r)}`), `${mxN(lo)} is the lowest`], {marks: 2, pick: {opts: ps.slice(), a: win.p}}),
        W(`${D} scored ${mxN(-s)} in each of ${k} ${V.each}, then had ${V.pen(pen)}. Work out this ${V.who}'s total, written as one calculation.`, ans,
          [`${k} × (${mxN(-s)}) + ${pen}`, `= ${mxN(-k * s)} + ${pen}`, `= ${mxN(ans)}`], {marks: 3})],
      {table: [[V.sc, `${V.col} 1`, `${V.col} 2`, `${V.col} 3`], ...rows.map(r => [r.p, ...r.s.map(mxS)])]});
    }
  }});
T({id: 'mx-powers-3', type: 5, needs: ['N19', 'NX5'], areas: ['NX'], skel: 'lighthouse-flashes-lcm-count', ctx: 'travel', style: 'cam', cur: '', marks: 5, hub: 'ext',
  desc: 'two lighthouses flash together at midnight: flashes of one in 2 minutes, seconds until they next flash together (LCM), how many times together in one hour',
  gen: () => {
    const story = pick(['light', 'bus', 'run']);
    for (;;) {
      if (story === 'light') {
        const a = pick([6, 8, 10, 12, 15, 20, 24, 30, 40]), b = pick([9, 12, 14, 15, 16, 18, 20, 24, 25, 30, 36, 45]), L = mxLcm(a, b), big = Math.max(a, b), small = Math.min(a, b);
        if (a === b || a % b === 0 || b % a === 0 || 3600 % L !== 0 || L / big > 10 || L / small > 12) continue;
        const n = 3600 / L; if (!((mxSig(n) === 1 && mxSig(L) <= 2) || (n <= 12 && mxSig(L) <= 2) || (mxSig(L) === 1 && mxSig(n) <= 2))) continue; const mults = []; for (let x = big; x <= L; x += big) mults.push(x);
        return P(`Two lighthouses flash together at midnight. The first flashes every ${a} seconds. The second flashes every ${b} seconds.`, [
          W('How many times does the first lighthouse flash in the 2 minutes after midnight?', 120 / a, ['2 minutes = 120 seconds', `120 ÷ ${a} = ${120 / a}`], {marks: 1}),
          W('Work out how many seconds after midnight the lighthouses next flash together.', L, [`Multiples of ${big}: ${mults.join(', ')}`, `${L / small} × ${small} = ${L}, so ${L} is also a multiple of ${small}`, `They flash together after ${L} seconds`], {suf: ' seconds', marks: 2}),
          W('How many times do they flash together in the hour after midnight? Do not count midnight.', n, ['1 hour = 3600 seconds', `${n} × ${L} = 3600`, `So ${n} times`], {marks: 2})]);
      }
      if (story === 'bus') {
        const a = pick([6, 9, 10, 12, 15, 18, 20, 30]), b = pick([8, 12, 15, 16, 18, 20, 24, 40, 45]), L = mxLcm(a, b), big = Math.max(a, b), small = Math.min(a, b);
        if (a === b || a % b === 0 || b % a === 0 || 720 % L !== 0 || L / big > 10 || L / small > 12) continue;
        const kk = ri(2, 5), n = 720 / L; if (!((mxSig(n) === 1 && mxSig(L) <= 2) || (n <= 12 && mxSig(L) <= 2) || (mxSig(L) === 1 && mxSig(n) <= 2))) continue; const mults = []; for (let x = big; x <= L; x += big) mults.push(x);
        return P(`Buses on two routes leave a bus station together at 07:00. On route A a bus leaves every ${a} minutes. On route B a bus leaves every ${b} minutes.`, [
          W(`The 07:00 bus is the 1st route A bus. How many minutes after 07:00 does the ${['', '', '3rd', '4th', '5th', '6th'][kk]} route A bus leave?`, kk * a, [`${kk} × ${a} = ${kk * a}`], {suf: ' minutes', marks: 1}),
          W('Work out how many minutes after 07:00 buses on both routes next leave together.', L, [`Multiples of ${big}: ${mults.join(', ')}`, `${L / small} × ${small} = ${L}, so ${L} is also a multiple of ${small}`, `They leave together after ${L} minutes`], {suf: ' minutes', marks: 2}),
          W('How many times do buses on both routes leave together between 07:00 and 19:00? Do not count 07:00.', n, ['12 hours = 720 minutes', `${n} × ${L} = 720`, `So ${n} times`], {marks: 2})]);
      }
      const kk = ri(3, 6), a = pick([60, 70, 75, 80, 90]), b = pick([64, 72, 80, 84, 90, 96]), L = mxLcm(a, b), big = Math.max(a, b), small = Math.min(a, b);
      if (a === b || a % b === 0 || b % a === 0 || L / big > 10 || L / small > 12) continue;
      const mults = []; for (let x = big; x <= L; x += big) mults.push(x);
      return P(`Two runners start together from the start line of a track and keep running laps. The first runner takes ${a} seconds for each lap. The second runner takes ${b} seconds for each lap.`, [
        W(`How many seconds does the first runner take to run ${kk} laps?`, kk * a, [`${kk} × ${a} = ${kk * a}`], {suf: ' seconds', marks: 1}),
        W('Work out how many seconds after the start the two runners are next on the start line together.', L, [`Multiples of ${big}: ${mults.join(', ')}`, `${L / small} × ${small} = ${L}, so ${L} is also a multiple of ${small}`, `Together after ${L} seconds`], {suf: ' seconds', marks: 2}),
        W('How many laps has the second runner finished at that moment?', L / b, [`${L / b} × ${b} = ${L}`, `So ${L / b} laps`], {marks: 2})]);
    }
  }});
T({id: 'mx-frac-3', type: 4, needs: ['F12', 'F13', 'F14'], areas: ['FF'], skel: 'recipe-mixed-numbers-scale-divide', ctx: 'food', style: 'aqa', cur: '', marks: 6, hub: 'ext',
  desc: 'recipe with a mixed number of cups of flour and a fraction of a cup of sugar: flour as an improper fraction, flour for several batches as a mixed number, full batches from a bag of sugar (divide by a fraction, round down)',
  gen: () => {
    const V = pick([{stem: (a, b) => `A recipe for one batch of biscuits uses ${a} cups of flour and ${b} of a cup of sugar.`, m1: 'flour', m2: 'sugar', unit: 'cups', one: 'cup', box: B => `A bag holds ${B} cups of sugar.`, thing: 'batches of biscuits'},
      {stem: (a, b) => `To make one batch of green paint, Sam mixes ${a} litres of yellow paint with ${b} of a litre of blue paint.`, m1: 'yellow paint', m2: 'blue paint', unit: 'litres', one: 'litre', box: B => `A tin holds ${B} litres of blue paint.`, thing: 'batches of green paint'},
      {stem: (a, b) => `One batch of mortar uses ${a} buckets of sand and ${b} of a bucket of cement.`, m1: 'sand', m2: 'cement', unit: 'buckets', one: 'bucket', box: B => `A bag holds ${B} buckets of cement.`, thing: 'batches of mortar'}]);
    for (;;) {
      const w = ri(1, 3), d = pick([2, 3, 4]), n = ri(1, d - 1), k = pick([2, 3, 4]), [sn, sd] = pick([[2, 3], [3, 4], [3, 5], [5, 8], [3, 8], [2, 5]]), B = pick([5, 6, 7, 9, 10]);
      if (gcd(n, d) !== 1) continue;
      const imp = w * d + n, big = imp * k, mixW = Math.floor(big / d), mixR = big % d;
      if (mixR === 0) continue;
      const g = gcd(mixR, d), mixed = `${mixW} ${mixR / g}/${d / g}`, tot = B * sd, full = Math.floor(tot / sn), rem = tot % sn;
      if (rem === 0) continue;
      const totW = Math.floor(tot / sn), gg = gcd(rem, sn);
      return P(V.stem(`{${w} ${n}/${d}}`, F(sn, sd)), [
        W(`Write the amount of ${V.m1} as an improper fraction.`, `${imp}/${d}`, [`${w} × ${d} + ${n} = ${imp}`, `${w} ${n}/${d} = ${imp}/${d}`], {form: 'improper', marks: 2}),
        W(`Work out the amount of ${V.m1} needed for ${k} batches. Give your answer as a mixed number.`, mixed, [`${imp}/${d} × ${k} = ${big}/${d}`, `${big}/${d} = ${mixed}`], {suf: '', form: 'mixed', marks: 2}),
        W(`${V.box(B)} Work out how many full ${V.thing} it makes.`, full,
          [`${B} ÷ ${sn}/${sd} = ${B} × ${sd}/${sn} = ${tot}/${sn}`, `${tot}/${sn} = ${totW} ${rem / gg}/${sn / gg}`, `${full} full batches`], {marks: 2})]);
    }
  }});
T({id: 'mx-dec-3', type: 5, needs: ['F46', 'WD3', 'N11'], areas: ['FD', 'NW', 'NP'], skel: 'three-sizes-best-buy-saving', ctx: 'shopping', style: 'edexcel', cur: '£', marks: 6, hub: 'ext', tw: ['convert'],
  desc: 'three bag sizes (500 g, 1 kg, 2.5 kg) in a table: price per 100 g of the smallest in pence, the best value (and its price per 100 g), the saving on 5 kg in the best-value size instead of the worst',
  gen: () => {
    for (;;) {
      const item = pick(['rice', 'pasta', 'porridge oats', 'flour', 'sugar']), name = nm(), u = [ri(14, 44), ri(12, 40), ri(10, 36)];
      if (new Set(u).size < 3) continue;
      const sizes = [['500 g', 5, 10], ['1 kg', 10, 5], ['2.5 kg', 25, 2]], price = sizes.map((s, i) => s[1] * u[i]);
      const bi = u.indexOf(Math.min(...u)), wi = u.indexOf(Math.max(...u)), save = 50 * (u[wi] - u[bi]);
      const g = p => mon(p / 100);
      return P(`A shop sells ${item} in three sizes.`, [
        W('Work out the price per 100 g of the 500 g bag. Give your answer in pence.', u[0], [`${g(price[0])} = ${price[0]}p`, '500 g = 5 × 100 g', `${price[0]} ÷ 5 = ${u[0]}`], {suf: 'p', marks: 2}),
        W('Which size is the best value? Give its price per 100 g in pence.', u[bi],
          [`500 g: ${price[0]} ÷ 5 = ${u[0]}p`, `1 kg = 1000 g = 10 × 100 g: ${price[1]} ÷ 10 = ${u[1]}p`, `2.5 kg = 2500 g = 25 × 100 g`, `${price[2]} × 4 = ${price[2] * 4}, and ${price[2] * 4} ÷ 100 = ${u[2]}p`, `${sizes[bi][0]} is the best value`],
          {suf: 'p', marks: 2, pick: {opts: sizes.map(s => s[0]), a: sizes[bi][0]}}),
        W(`${name} needs 5 kg of ${item}. Work out how much ${name} saves by buying it all in the best-value size instead of the worst-value size. Give your answer in pounds.`, save / 100,
          ['5 kg = 5000 g = 50 × 100 g', `Best: 50 × ${u[bi]}p = ${g(50 * u[bi])}`, `Worst: 50 × ${u[wi]}p = ${g(50 * u[wi])}`, `${g(50 * u[wi])} − ${g(50 * u[bi])} = ${g(save)}`], {pre: '£', marks: 2})],
      {table: [['Size', 'Price'], ...sizes.map((s, i) => [s[0], g(price[i])])]});
    }
  }});
T({id: 'mx-pct-3', type: 5, needs: ['F18', 'F20', 'F17'], areas: ['FP'], skel: 'reverse-then-increase-overall-change', ctx: 'shopping', style: 'ocr', cur: '£', marks: 6, hub: 'ext', tw: ['back'],
  desc: 'bike in a sale: original price from the sale price (reverse percentage), the sale price raised by 10% or 20%, the new price as a percentage of the original',
  gen: () => {
    for (;;) {
      const r = pick([10, 20, 25]), O = 100 * ri(2, 12), S = O * (100 - r) / 100, up = pick([10, 20]), N = S * (100 + up) / 100, pc = N / O * 100;
      if (!Number.isInteger(S) || !Number.isInteger(N) || S % 10 !== 0 || +nstr(pc) !== Math.round(pc * 10) / 10 || (r === 25 && mxSig(S / 3) > 2) || (up === 20 && mxSig(S / 10) > 2)) continue;
      const thing = pick(['bike', 'scooter', 'guitar', 'tent']), keep = 100 - r, part = r === 25 ? 3 : keep / 10, unitPct = r === 25 ? 25 : 10, unit = S / part;
      return P(`A shop has a sale on a ${thing}.`, [
        W(`The sale price is ${mon(S)} after ${r}% off. Work out the original price.`, O, [`${keep}% of the price = ${mon(S)}`, `${unitPct}% = ${S} ÷ ${part} = ${unit}`, `100% = ${unit} × ${100 / unitPct} = ${O}`], {pre: '£', marks: 2}),
        W(`After the sale, the shop increases the sale price by ${up}%. Work out the new price.`, N, [`10% of ${S} = ${S / 10}`, ...(up === 20 ? [`20% = 2 × ${S / 10} = ${S / 5}`] : []), `${S} + ${S * up / 100} = ${N}`], {pre: '£', marks: 2}),
        W('Work out the new price as a percentage of the original price.', pc, [`${N}/${O}`, `${O} ÷ ${O / 100} = 100 and ${N} ÷ ${O / 100} = ${nstr(pc)}`, `${N}/${O} = ${nstr(pc)}/100 = ${nstr(pc)}%`], {suf: '%', marks: 2})]);
    }
  }});
T({id: 'mx-ratio-3', type: 5, needs: ['R6', 'R8', 'R11'], areas: ['RA'], skel: 'three-way-ratio-difference-combine', ctx: 'money', style: 'cam', cur: '$', marks: 7, hub: 'ext', topics: ['ratio', 'money'],
  desc: 'three people share money: combine A : B and B : C, C\'s share from B\'s, the total; another time two people share in a ratio with a given difference: the total',
  gen: () => {
    const V = pick([{s: (A, B, C) => `${A}, ${B} and ${C} share some money.`, o: (E, H) => `Another time, ${E} and ${H} share some money`, tot: 'Work out the total amount of money shared.'},
      {s: (A, B, C) => `${A}, ${B} and ${C} run a cake stall and share the profit.`, o: (E, H) => `At the next fair, ${E} and ${H} run the stall and share the profit`, tot: 'Work out the total profit.'},
      {s: (A, B, C) => `${A}, ${B} and ${C} win a quiz and share the prize money.`, o: (E, H) => `In another quiz, ${E} and ${H} share the prize money`, tot: 'Work out the total prize money.'}]);
    for (;;) {
      const [A, B, C] = shuf(['Aisha', 'Ben', 'Chloe', 'Dev', 'Ella', 'Femi', 'Grace', 'Hamza', 'Isla', 'Kai', 'Maya', 'Noah']).slice(0, 3);
      const p = ri(1, 5), q = ri(2, 6), r = ri(2, 6), s = ri(2, 7);
      if (gcd(p, q) !== 1 || gcd(r, s) !== 1 || p === q || r === s || q === r) continue;
      const x = p * r, y = q * r, z = q * s, g = gcd(gcd(x, y), z), X = x / g, Y = y / g, Z = z / g, unit = pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 80, 90]), bAmt = Y * unit, cAmt = Z * unit, tot = (X + Y + Z) * unit;
      if (Y > 12 || X + Y + Z > 30 || tot > 2000) continue;
      const m = ri(2, 7), n = ri(m + 1, 9), part = pick([5, 10, 15, 20, 25, 30, 40, 50, 60]), d = (n - m) * part, t2 = part * (m + n), [E, H] = two();
      if (gcd(m, n) !== 1 || E === H) continue;
      const lcmStep = q === r ? '' : `${p} : ${q} = ${x} : ${y} and ${r} : ${s} = ${y} : ${z}`;
      return P(`${V.s(A, B, C)} ${A}'s share : ${B}'s share = ${p} : ${q}. ${B}'s share : ${C}'s share = ${r} : ${s}.`, [
        W(`${B} gets ${mon(bAmt, '$')}. Work out how much ${C} gets.`, cAmt,
          [lcmStep, `${A} : ${B} : ${C} = ${x} : ${y} : ${z}${g > 1 ? ` = ${X} : ${Y} : ${Z}` : ''}`, `One part = ${bAmt} ÷ ${Y} = ${unit}`, `${C}: ${Z} × ${unit} = ${cAmt}`].filter(Boolean), {pre: '$', marks: 2}),
        W(V.tot, tot, [`${X} + ${Y} + ${Z} = ${X + Y + Z} parts`, `${X + Y + Z} × ${unit} = ${tot}`], {pre: '$', marks: 2}),
        W(`${V.o(E, H)} in the ratio ${m} : ${n}. ${H} gets ${mon(d, '$')} more than ${E}. Work out the total amount ${E} and ${H} share.`, t2,
          [...(n - m === 1 ? [`${n} − ${m} = 1 part = ${d}`] : [`${n} − ${m} = ${n - m} parts = ${d}`, `One part = ${d} ÷ ${n - m} = ${part}`]), `${m} + ${n} = ${m + n} parts`, `${m + n} × ${part} = ${t2}`], {pre: '$', marks: 3})]);
    }
  }});
T({id: 'mx-time-3', type: 5, needs: ['N5', 'N12', 'WA'], areas: ['X', 'NM', 'NW'], skel: 'train-journey-two-changes', ctx: 'travel', style: 'cam', cur: '', marks: 6, hub: 'ext',
  desc: 'two trains in a table (leaves, arrives): first journey in minutes, wait between trains, early or late against a planned arrival time (never on time)',
  gen: () => {
    for (;;) {
      const name = nm(), l1 = ri(6 * 12, 15 * 12) * 5, d1 = ri(5, 30) * 5 + pick([0, 2, 3, 4]), a1 = l1 + d1, w = ri(1, 9) * 5 + pick([0, 2, 3]), l2 = a1 + w, d2 = ri(6, 24) * 5 + pick([0, 1, 4]), a2 = l2 + d2, off = (ri(2, 25)) * (Math.random() < .5 ? 1 : -1), plan = a2 - off;
      if (a2 > 22 * 60 || plan % 5 !== 0 || d1 < 25) continue;
      const g1 = mxGap(l1, a1), g2 = mxGap(a1, l2), late = a2 > plan, gap = late ? mxGap(plan, a2) : mxGap(a2, plan), [f1, f2, to] = pick([['Leeds', 'York', 'Newcastle'], ['Bristol', 'Reading', 'London'], ['Glasgow', 'Edinburgh', 'Aberdeen'], ['Cardiff', 'Swansea', 'Carmarthen'], ['Brighton', 'London', 'Oxford']]);
      const hm = t => mxClock(Math.floor(t / 60), t % 60);
      return P(`${name} travels from ${f1} to ${to} by two trains, changing at ${f2}. The table shows the times.`, [
        W('Work out how long the first train journey takes. Give your answer in minutes.', g1.mins, g1.steps, {suf: ' minutes', marks: 2}),
        W(`Work out how long ${name} waits at ${f2} between the trains.`, g2.mins, g2.steps, {suf: ' minutes', marks: 2}),
        W(`${name} planned to arrive in ${to} by ${hm(plan)}. Did ${name} arrive early or late? Work out how many minutes early or late.`, Math.abs(off),
          [`The second train arrives at ${hm(a2)}`, ...gap.steps, `${name} is ${late ? 'late' : 'early'}`], {suf: ' minutes', marks: 2, pick: {opts: ['Early', 'Late'], a: late ? 'Late' : 'Early'}})],
      {table: [['Train', 'Leaves', 'Arrives'], [`${f1} to ${f2}`, hm(l1), hm(a1)], [`${f2} to ${to}`, hm(l2), hm(a2)]]});
    }
  }});
})();
// wp-batch-16-proportion.js
(() => {
var prM = (pence, c) => pence < 100 ? (c === '£' ? `${pence}p` : `${pence} cents`) : mon(pence / 100, c);
var prRecipes = [
  ['pancakes', [['flour', 'g', 2000], ['milk', 'ml', 2000], ['eggs', '', 12]]], ['a crumble', [['apples', 'g', 2000], ['flour', 'g', 1200], ['butter', 'g', 800]]],
  ['flapjacks', [['oats', 'g', 1500], ['butter', 'g', 800], ['golden syrup', 'g', 800]]], ['soup', [['carrots', 'g', 2000], ['stock', 'ml', 2000], ['onions', '', 12]]],
  ['a smoothie', [['milk', 'ml', 2000], ['bananas', '', 12], ['yoghurt', 'g', 1200]]]];
var prIng = () => { const [dish, ings] = pick(prRecipes), [ing, unit, max] = pick(ings); return {dish, ing, unit, max}; };
var prAmt = (u, n) => u ? `${n} ${u}` : `${n}`;
var prHow = (u, ing) => u ? `how much ${ing} ${/s$/.test(ing) ? 'are' : 'is'} needed` : `how many ${ing} are needed`;
var prSig = v => { const s = String(v).replace('.', '').replace(/^0+/, '').replace(/0+$/, ''); return Math.max(1, s.length); };
var prPart = () => pick([20, 25, 30, 35, 40, 45, 50, 60, 70, 75, 80, 90, 100, 120, 150, 200, 250]);
T({id: 'pr-1a', type: 1, needs: ['P1'], areas: ['RP'], skel: 'unitary-cost-of-more', ctx: 'shopping', style: 'plain', cur: 'both', marks: 2, topics: ['proportion', 'money'],
  desc: 'n identical items cost a total: the cost of m of them, through the cost of one',
  gen: () => {
    const items = [['pens', 15, 95], ['cupcakes', 45, 95], ['bottles of water', 50, 95], ['packets of crisps', 35, 80], ['notebooks', 200, 450], ['cinema tickets', 600, 1200], ['bus tickets', 150, 350]];
    for (;;) {
      const c = cur2(), [it, lo, hi] = pick(items), one = 5 * ri(Math.ceil(lo / 5), Math.floor(hi / 5)), n = ri(2, 9), m = ri(2, 12);
      const tot = n * one, ans = m * one;
      if (m === n || ans < 100 || tot < 100 || prSig(one) > 2) continue;
      return W(`${n} ${it} cost ${prM(tot, c)}. Work out the cost of ${m} ${it}.`, ans / 100,
        [`One costs ${prM(tot, c)} ÷ ${n} = ${prM(one, c)}`, `${m} × ${prM(one, c)} = ${prM(ans, c)}`], {pre: c});
    }
  }});
T({id: 'pr-1b', type: 1, needs: ['P2'], areas: ['RP'], skel: 'recipe-scale-up-whole', ctx: 'food', style: 'plain', cur: '', marks: 1,
  desc: 'recipe for p people: one ingredient for 2, 3 or 4 times as many people',
  gen: () => {
    for (;;) {
      const {dish, ing, unit, max} = prIng(), p = pick([2, 3, 4, 6]), k = ri(2, 4), a = unit ? 5 * ri(4, 60) * (unit === 'ml' ? 2 : 1) : ri(2, 4), ans = a * k;
      if (ans > max || (unit && a % 10 !== 0 && a > 100)) continue;
      return W(`A recipe for ${dish} for ${p} people uses ${prAmt(unit, a)} ${unit ? 'of ' : ''}${ing}. Work out ${prHow(unit, ing)} for ${k * p} people.`, ans,
        [`${k * p} ÷ ${p} = ${k}, so ${k} times as much`, `${a} × ${k} = ${ans}`], unit ? {suf: ' ' + unit} : {});
    }
  }});
T({id: 'pr-1c', type: 1, needs: ['P1'], areas: ['RP'], skel: 'rate-per-minute', ctx: 'work', style: 'cam', cur: '', marks: 2,
  desc: 'a machine or person does an amount in some minutes: how much in a different number of minutes, through one minute',
  gen: () => {
    const R = [['A printer prints', 'pages', '', 10, 40], ['A tap fills a tank with', 'litres of water', ' litres', 5, 15], ['A machine fills', 'bottles', '', 8, 30], ['Sam types', 'words', '', 25, 60], ['A baker ices', 'cupcakes', '', 3, 8]];
    for (;;) {
      const [who, what, suf, lo, hi] = pick(R), r = ri(lo, hi), t = ri(2, 6), m = ri(3, 12), who2 = who.replace('Sam', nm());
      if (m === t || (r > 12 && m > 9 && r % 10 !== 0)) continue;
      return W(`${who2} ${r * t} ${what} in ${t} minutes. Work out how many ${what.split(' ')[0]} in ${m} minutes.`, r * m,
        [`In 1 minute: ${r * t} ÷ ${t} = ${r}`, `In ${m} minutes: ${r} × ${m} = ${r * m}`], suf ? {suf} : {});
    }
  }});
T({id: 'pr-2a', type: 2, needs: ['P1'], areas: ['RP'], skel: 'unitary-how-many-or-how-much', ctx: 'shopping', style: 'plain', cur: 'both', marks: 2, topics: ['proportion', 'money'],
  desc: 'n items cost a total; either the cost of m, or how many can be bought with an amount (random)',
  gen: () => {
    const items = [['bus tickets', 150, 350], ['cinema tickets', 600, 1200], ['packets of stickers', 50, 150], ['bags of sweets', 60, 150], ['swimming tickets', 250, 500]];
    for (;;) {
      const c = cur2(), [it, lo, hi] = pick(items), one = 5 * ri(Math.ceil(lo / 5), Math.floor(hi / 5)), n = ri(2, 9), tot = n * one, ask = Math.random() < .5, m = ri(3, 12);
      if (m === n || one % 25 !== 0 || prSig(one) > 2 || tot < 100) continue;
      if (ask) {
        const ans = m * one;
        if (ans < 100) continue;
        return W(`${n} ${it} cost ${prM(tot, c)}. How much do ${m} ${it} cost?`, ans / 100, [`One costs ${prM(tot, c)} ÷ ${n} = ${prM(one, c)}`, `${m} × ${prM(one, c)} = ${prM(ans, c)}`], {pre: c});
      }
      const have = m * one;
      if (have % 100 !== 0 && have % 50 !== 0) continue;
      return W(`${n} ${it} cost ${prM(tot, c)}. How many ${it} can you buy with ${prM(have, c)}?`, m,
        [`One costs ${prM(tot, c)} ÷ ${n} = ${prM(one, c)}`, `${m} × ${prM(one, c)} = ${prM(have, c)}`, `So ${m} ${it}`]);
    }
  }});
T({id: 'pr-2b', type: 2, needs: ['P2'], areas: ['RP'], skel: 'recipe-scale-up-or-down', ctx: 'food', style: 'plain', cur: '', marks: 2,
  desc: 'recipe for p people scaled to q people, fewer half the time and more (not a whole multiple) the other half, through a number of people that divides both',
  gen: () => {
    const down = [[6, 4], [9, 6], [10, 6], [12, 9], [6, 2], [8, 6]], up = [[4, 6], [6, 9], [6, 10], [9, 12], [4, 10], [6, 8]];
    for (;;) {
      const [p, q] = pick(Math.random() < .5 ? down : up), g = gcd(p, q), {dish, ing, unit, max} = prIng(), part = unit ? prPart() : ri(1, 3), a = part * p / g, ans = part * q / g;
      if (a > max || ans > max || q % p === 0) continue;
      return W(`A recipe for ${dish} for ${p} people uses ${prAmt(unit, a)} ${unit ? 'of ' : ''}${ing}. Work out ${prHow(unit, ing)} for ${q} people.`, ans,
        [`For ${g} ${g === 1 ? 'person' : 'people'}: ${a} ÷ ${p / g} = ${part}`, ...(q === g ? [] : [`For ${q} people: ${part} × ${q / g} = ${ans}`])], unit ? {suf: ' ' + unit} : {});
    }
  }});
T({id: 'pr-2c', type: 2, needs: ['P4'], areas: ['RP'], skel: 'proportion-table-missing-value', ctx: 'building', style: 'cam', cur: '', marks: 2,
  desc: 'table of two quantities in direct proportion with one missing value: find it with a multiplier from a known column',
  gen: () => {
    const Q = [['Bags of cement', 'Bricks laid', 50, 'bricks laid', 'bags of cement'], ['Tins of paint', 'Fence panels painted', 2, 'fence panels painted', 'tins of paint'], ['Loads of washing', 'Pegs used', 6, 'pegs used', 'loads of washing'], ['Boxes of tiles', 'Tiles', 12, 'tiles', 'boxes of tiles'], ['Rolls of wallpaper', 'Metres of wall covered', 2, 'metres of wall covered', 'rolls of wallpaper']];
    for (;;) {
      const [h1, h2, per, w2, w1] = pick(Q), base = pick([2, 4, 6, 8]), mult = pick([1.5, 2.5, 0.5, 0.75, 1.25, 2, 3]), x = base * mult;
      if (!Number.isInteger(x) || x === base) continue;
      const k = per * ri(1, 5), y0 = base * k, ans = x * k, light = [0.5, 1.5, 2.5, 1.25].includes(mult) ? true : mult === 0.75 ? (y0 <= 12 || prSig(y0) === 1) : prSig(y0) <= 2;
      if (!light) continue;
      const other = pick([1, 3, 5, 10, 12].filter(v => v !== base && v !== x)), cols = shuf([[base, y0], [other, other * k], [x, '□']]).slice(0, pick([2, 3]));
      if (!cols.some(c => c[0] === base)) cols.push([base, y0]);
      if (!cols.some(c => c[1] === '□')) cols.push([x, '□']);
      cols.sort((a, b) => a[0] - b[0]);
      return W(`The number of ${w2} is in direct proportion to the number of ${w1}. Work out the missing value in the table.`, ans,
        [`${base} × ${mult} = ${x}`, `${y0} × ${mult} = ${ans}`], {table: [[h1, ...cols.map(c => String(c[0]))], [h2, ...cols.map(c => String(c[1]))]]});
    }
  }});
T({id: 'pr-3a', type: 3, needs: ['P1', 'N11'], areas: ['RP', 'NP'], skel: 'price-per-100g-to-amount', ctx: 'shopping', style: 'edexcel', cur: '£', marks: 3, tw: ['convert'], topics: ['proportion', 'money'],
  desc: 'a food costs a whole number of pence per 100 g: the cost of an amount given in kg or g, answer in pounds',
  gen: () => {
    const amts = [['1.2 kg', 1200], ['800 g', 800], ['2.5 kg', 2500], ['1.5 kg', 1500], ['600 g', 600], ['900 g', 900], ['1.1 kg', 1100], ['2 kg', 2000]];
    for (;;) {
      const [food, verb] = pick([['Cheese', 'costs'], ['Nuts', 'cost'], ['Coffee beans', 'cost'], ['Pick and mix sweets', 'cost'], ['Ham', 'costs']]), per = 10 * ri(6, 24), [lab, g] = pick(amts), k = g / 100, pence = k * per;
      if (k > 12 && ![15, 20, 25].includes(k) && per % 100 !== 0) continue;
      return W(`${food} ${verb} ${prM(per, '£')} per 100 g. Work out the cost of ${lab}. Give your answer in pounds (£).`, pence / 100,
        [...(lab.includes('kg') ? [`${lab} = ${g} g`] : []), `${g} ÷ 100 = ${k}`, `${k} × ${per}p = ${pence}p = ${mon(pence / 100)}`], {pre: '£'});
    }
  }});
T({id: 'pr-3b', type: 3, needs: ['P2', 'F4'], areas: ['RP', 'FF'], skel: 'recipe-scale-by-fraction', ctx: 'food', style: 'plain', cur: '', marks: 2,
  desc: 'recipe for 4, 6 or 8 people made for half, a third, two thirds or one and a half times as many, through one person or a common number',
  gen: () => {
    const opts = [[6, 3], [6, 2], [6, 9], [6, 4], [4, 2], [4, 6], [8, 4], [8, 12], [9, 6], [9, 3]];
    for (;;) {
      const [p, q] = pick(opts), g = gcd(p, q), {dish, ing, unit, max} = prIng(), part = unit ? prPart() : ri(1, 4), a = part * p / g, ans = part * q / g;
      if (a > max || ans > max) continue;
      const how = q * 2 === p ? 'half' : q * 3 === p ? 'a third' : q * 2 === p * 3 ? '1½ times' : 'two thirds';
      return W(`A recipe for ${dish} for ${p} people uses ${prAmt(unit, a)} ${unit ? 'of ' : ''}${ing}. Work out ${prHow(unit, ing)} for ${q} people.`, ans,
        [`${q} people is ${how} as many as ${p}`, `For ${g} ${g === 1 ? 'person' : 'people'}: ${a} ÷ ${p / g} = ${part}`, ...(q === g ? [] : [`For ${q} people: ${part} × ${q / g} = ${ans}`])], unit ? {suf: ' ' + unit} : {});
    }
  }});
T({id: 'pr-4a', type: 4, needs: ['P2'], areas: ['RP'], skel: 'recipe-limiting-ingredient', ctx: 'food', style: 'aqa', cur: '', marks: 3, tw: ['interpret'],
  desc: 'recipe for 4 needs two ingredients; with what is in the cupboard, the greatest number of people in whole batches (the scarcer ingredient decides, and it varies)',
  gen: () => {
    const R = [['flour', 'g', [100, 200, 300], ['a cake', 'muffins', 'biscuits']], ['milk', 'ml', [100, 200, 300, 400, 500], ['pancakes', 'French toast']], ['sugar', 'g', [100, 200], ['a cake', 'meringues']]];
    for (;;) {
      const name = nm(), [ing, u, amts, dishes] = pick(R), F0 = pick(amts), E = pick([2, 3, 4]), dish = pick(dishes);
      const bf = ri(2, 6), be = ri(2, 6), have = F0 * bf + pick([0, 1, 2, 3]) * 10 + (F0 > 100 ? 50 : 0) * ri(0, 1), eggs = E * be + ri(0, E - 1);
      if (bf === be || have >= F0 * (bf + 1) || eggs > 24) continue;
      const nf = Math.floor(have / F0), ne = Math.floor(eggs / E), nb = Math.min(nf, ne);
      if (have % F0 === 0 && eggs % E === 0) continue;
      return W(`A recipe for ${dish} for 4 people needs ${F0} ${u} of ${ing} and ${E} eggs. ${name} has ${have} ${u} of ${ing} and ${eggs} eggs. ${name} makes whole batches of the recipe. What is the greatest number of people ${name} can make ${dish} for?`, nb * 4,
        [`${ing.charAt(0).toUpperCase() + ing.slice(1)}: ${have} ÷ ${F0} = ${nf}${have % F0 ? ' remainder ' + (have % F0) : ''}, so ${nf} batches`, `Eggs: ${eggs} ÷ ${E} = ${ne}${eggs % E ? ' remainder ' + (eggs % E) : ''}, so ${ne} batches`,
          `The smaller is ${nb} batches`, `${nb} × 4 = ${nb * 4} people`]);
    }
  }});
T({id: 'pr-4b', type: 4, needs: ['P3'], areas: ['RP'], skel: 'best-value-three-packs-table', ctx: 'shopping', style: 'cam', cur: '$', marks: 3, topics: ['proportion', 'money'],
  desc: 'table of three pack sizes of the same item: which pack is the best value, and the cost of one item in that pack (in dollars)',
  gen: () => {
    const items = [['batteries', 30, 95], ['pencils', 15, 45], ['eggs', 20, 50], ['cans of drink', 40, 95], ['tennis balls', 50, 95]];
    for (;;) {
      const [it, lo, hi] = pick(items), sizes = shuf([4, 6, 8, 10, 12, 20, 30]).slice(0, 3).sort((a, b) => a - b), u = sizes.map(() => 5 * ri(Math.ceil(lo / 5), Math.floor(hi / 5)));
      if (new Set(u).size < 3) continue;
      const names = ['Pack A', 'Pack B', 'Pack C'], price = sizes.map((s, i) => s * u[i]), bi = u.indexOf(Math.min(...u));
      return W(`A shop sells ${it} in three packs. Which pack is the best value? Work out the cost of one item in that pack. Give your answer in dollars.`, u[bi] / 100,
        [...sizes.map((s, i) => `${names[i]}: ${price[i]} ÷ ${s} = ${u[i]} cents`), `${names[bi]} is the best value`, `${u[bi]} cents = ${mon(u[bi] / 100, '$')}`],
        {pre: '$', pick: {opts: names.slice(), a: names[bi]}, table: [['Pack', 'Number', 'Price'], ...sizes.map((s, i) => [names[i], String(s), mon(price[i] / 100, '$')])]});
    }
  }});
T({id: 'pr-5a', type: 5, needs: ['P4'], areas: ['RP'], skel: 'proportion-additive-error', ctx: 'shopping', style: 'aqa', cur: '£', marks: 2, tw: ['error'], topics: ['proportion', 'money'],
  desc: 'n items cost an amount; a student gives a wrong cost for m items (added the same to both, multiplied by the difference, or priced only the extra items: varies): name the mistake, give the correct cost',
  gen: () => {
    const O = {add: 'Added the same amount to both instead of multiplying', diff: 'Multiplied by how many more items there are', extra: 'Worked out the cost of the extra items only'};
    for (;;) {
      const [it, lo, hi] = pick([['pens', 40, 150], ['cupcakes', 50, 150], ['bus tickets', 150, 350], ['notebooks', 150, 400], ['bottles of juice', 60, 180]]);
      const n = pick([2, 4, 6]), mult = pick([1.5, 2.5, 3]), m = n * mult, one = 5 * ri(Math.ceil(lo / 5), Math.floor(hi / 5)), tot = n * one, ans = m * one, S = nm();
      if (!Number.isInteger(m) || m - n === mult || tot % 50 !== 0 || prSig(tot) > 2) continue;
      const wrong = {add: tot + (m - n) * 100, diff: tot * (m - n), extra: one * (m - n)};
      if (new Set([wrong.add, wrong.diff, wrong.extra, ans]).size < 4) continue;
      const kind = pick(Object.keys(O)), g = v => mon(v / 100);
      return W(`${n} ${it} cost ${g(tot)}. ${S} says that ${m} ${it} cost ${g(wrong[kind])}. ${S} is wrong. What mistake did ${S} make? Work out the correct cost of ${m} ${it}.`, ans / 100,
        [`${n} × ${mult} = ${m}`, `${g(tot)} × ${mult} = ${g(ans)}`, `${S}: ${O[kind].charAt(0).toLowerCase() + O[kind].slice(1)}`], {pre: '£', pick: {opts: shuf(Object.values(O)), a: O[kind]}});
    }
  }});
T({id: 'pr-5b', type: 5, needs: ['P2'], areas: ['RP'], skel: 'recipe-backwards-how-many-people', ctx: 'food', style: 'cam', cur: '', marks: 3, tw: ['back'], topics: ['proportion'],
  desc: 'recipe for p people uses an amount of one ingredient; someone uses a different amount of it: how many people are they cooking for (working backwards, through a small group)',
  gen: () => {
    for (;;) {
      const {dish, ing, unit, max} = prIng(), S = nm(), p = pick([4, 6, 8, 12]), d = pick([2, 3, 4].filter(x => p % x === 0)), sz = p / d;
      const u = unit ? prPart() : ri(2, 3), k = ri(2, 9), a = u * d, b = u * k, ans = k * sz;
      if (k === d || a > max || b > max || ans > 30 || (unit && a / p < (['apples', 'carrots', 'milk', 'stock'].includes(ing) ? 50 : 25))) continue;
      const amt = v => unit ? `${v} ${unit} of ${ing}` : `${v} ${ing}`, grp = sz === 1 ? '1 person' : `${sz} people`;
      return W(`A recipe for ${dish} for ${p} people uses ${amt(a)}. ${S} follows the recipe and uses ${amt(b)}. How many people is ${S} making ${dish} for?`, ans,
        [`For ${grp}: ${a} ÷ ${d} = ${u}`, sz === 1 ? `${u} × ${k} = ${b}, so ${k} people` : `${u} × ${k} = ${b}, so ${k} lots of ${sz} people`, ...(sz === 1 ? [] : [`${k} × ${sz} = ${ans}`])]);
    }
  }});
})();
// wp-batch-17-time-compound-money.js
(() => {
var d6T = m => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
var d6HM = m => `${Math.floor(m / 60) ? Math.floor(m / 60) + (Math.floor(m / 60) === 1 ? ' hour' : ' hours') : ''}${Math.floor(m / 60) && m % 60 ? ' ' : ''}${m % 60 ? m % 60 + ' minutes' : ''}`;
var d6N = v => v < 0 ? '−' + (-v) : String(v);
var d6Gap = (t1, t2) => {
  const steps = [], parts = []; let t = t1;
  if (t % 60) { const n = Math.min(60 - t % 60, t2 - t); steps.push(`${d6T(t)} to ${d6T(t + n)} = ${n} minutes`); parts.push(n); t += n; }
  const h = Math.floor((t2 - t) / 60); if (h) { steps.push(`${d6T(t)} to ${d6T(t + 60 * h)} = ${h} hour${h > 1 ? 's' : ''} = ${60 * h} minutes`); parts.push(60 * h); t += 60 * h; }
  if (t2 > t) { steps.push(`${d6T(t)} to ${d6T(t2)} = ${t2 - t} minutes`); parts.push(t2 - t); }
  if (parts.length > 1) steps.push(`${parts.join(' + ')} = ${t2 - t1} minutes`); return steps;
};
var d6Ampm = m => { const h = Math.floor(m / 60), mm = String(m % 60).padStart(2, '0'); return `${h % 12 === 0 ? 12 : h % 12}:${mm} ${h < 12 ? 'am' : 'pm'}`; };
var D6_TZ = [['Paris', 1], ['Dubai', 4], ['Shanghai', 8], ['Tokyo', 9], ['Sydney', 10], ['Toronto', -5], ['New York', -5], ['Los Angeles', -8], ['Moscow', 3], ['Singapore', 8]];
var D6_STOPS = [['School', 'Market', 'Hospital', 'Airport'], ['Park Road', 'High St', 'Library', 'Station'], ['Harbour', 'Museum', 'Pool', 'Town Hall'], ['Bridge', 'Church', 'Park', 'Mall']];
var d6Table = (n, firstLo, firstHi) => { const st = pick(D6_STOPS), gaps = st.slice(1).map(() => ri(4, 18)), first = ri(firstLo, firstHi) * 5, every = pick([20, 25, 30, 35, 40]), deps = Array.from({length: n}, (_, i) => first + i * every);
  const at = (i, j) => deps[i] + gaps.slice(0, j).reduce((a, b) => a + b, 0); return {st, deps, at, every, table: [['', ...deps.map((_, i) => 'Bus ' + (i + 1))], ...st.map((s, j) => [s, ...deps.map((_, i) => d6T(at(i, j)))])]}; };
T({id: 'tm-c1', type: 1, needs: ['TM1'], areas: ['NT'], skel: 'clock-12-to-24', ctx: 'travel', style: 'cam', cur: '', marks: 1, hub: 'core',
  desc: 'a 12-hour departure time written in 24-hour time, then as minutes after midnight',
  gen: () => {
    const m = ri(13, 23) * 60 + ri(0, 11) * 5 - (Math.random() < .4 ? 12 * 60 : 0), what = pick(['A train leaves', 'A ferry leaves', 'A coach leaves', 'A flight leaves']);
    return W(`${what} at ${d6Ampm(m)}. Using the 24-hour clock, this is ${d6T(m)}. How many minutes after midnight is that?`, m, [`${Math.floor(m / 60)} × 60 = ${Math.floor(m / 60) * 60}`, `${Math.floor(m / 60) * 60} + ${m % 60} = ${m} minutes`], {suf: ' minutes'});
  }});
T({id: 'tm-c2', type: 2, needs: ['TM3'], areas: ['NT'], skel: 'clock-to-clock-minutes', ctx: 'food', style: 'aqa', cur: '', marks: 2, hub: 'core',
  desc: 'an oven (or slow cooker, bread maker, dishwasher) on and off at two 24-hour times: how many minutes',
  gen: () => {
    for (;;) { const a = ri(132, 228) * 5, d = ri(7, 30) * 5, b = a + d; if (a % 60 === 0 || Math.floor(a / 60) === Math.floor(b / 60) || b % 60 === 0) continue;
      const [thing, on, off] = pick([['An oven', 'switched on', 'switched off'], ['A slow cooker', 'switched on', 'switched off'], ['A bread maker', 'started', 'finished'], ['A dishwasher', 'started', 'finished'], ['A barbecue', 'lit', 'put out']]);
      const ask = pick(['For how many minutes was it on?', 'How many minutes is that?', 'Work out how long that is, in minutes.', 'How long was it going for, in minutes?']);
      return W(`${thing} is ${on} at ${d6T(a)} and ${off} at ${d6T(b)}. ${ask}`, d, d6Gap(a, b), {suf: ' minutes'}); }
  }});
T({id: 'tm-c3', type: 3, needs: ['TM4'], areas: ['NT'], skel: 'timetable-wait-and-ride', ctx: 'travel', style: 'edexcel', cur: '', marks: 3, hub: 'core',
  desc: 'a bus timetable: someone reaches the first stop between buses; minutes from reaching the stop to arriving at the last stop',
  gen: () => {
    const T2 = d6Table(3, 84, 100), k = ri(1, 2), arrive = T2.deps[k] - ri(3, Math.min(15, T2.every - 2)), last = T2.st.length - 1, end = T2.at(k, last), name = nm();
    const [gets, ask] = pick([['gets to', 'How many minutes is it from {n} getting to {a} until arriving at {b}?'], ['arrives at', 'How long is it, in minutes, from {n} arriving at {a} until reaching {b}?'], ['walks up to the stop at', 'Work out the time from {n} reaching {a} to getting to {b}, in minutes.'], ['is at', 'How many minutes after reaching {a} does {n} get to {b}?']]);
    return W(`Here is part of a bus timetable. ${name} ${gets} ${T2.st[0]} at ${d6T(arrive)} and catches the next bus. ${ask.replace('{n}', name).replace('{a}', T2.st[0]).replace('{b}', T2.st[last])}`, end - arrive,
      [`The next bus leaves ${T2.st[0]} at ${d6T(T2.deps[k])}`, `It gets to ${T2.st[last]} at ${d6T(end)}`, ...d6Gap(arrive, end)], {suf: ' minutes', table: T2.table});
  }});
T({id: 'tm-c4', type: 3, needs: ['TM2', 'TM3'], areas: ['NT'], skel: 'laps-total-minutes-seconds', ctx: 'sport', style: 'ocr', cur: '', marks: 3, hub: 'core',
  desc: 'a runner (swimmer, cyclist, rower) does several laps at the same time each: the total time in minutes and seconds',
  gen: () => {
    for (;;) { const [who, what] = pick([['A runner', 'lap of the track'], ['A swimmer', 'length of the pool'], ['A cyclist', 'lap of the course'], ['A rower', 'length of the lake'], ['A skater', 'lap of the rink']]), n = ri(3, 9), s = ri(12, 19) * 5, tot = n * s, m = Math.floor(tot / 60), r = tot % 60; if (!r || n * s > 999) continue;
      return Math.random() < .5 ? W(`${who} takes ${s} seconds for each ${what} and does ${n} of them. Work out the total time. Give your answer as □ minutes ${r} seconds.`, m, [`${n} × ${s} = ${tot} seconds`, `${m} × 60 = ${m * 60}, and ${tot} − ${m * 60} = ${r}`, `${m} minutes ${r} seconds`], {suf: ' minutes'})
        : W(`${who} takes ${s} seconds for each ${what} and does ${n} of them. Work out the total time in seconds.`, tot, [`${n} × ${s} = ${tot} seconds`], {suf: ' seconds'}); }
  }});
T({id: 'tm-e1', type: 4, needs: ['TM5'], areas: ['NT'], skel: 'meeting-across-zones', ctx: 'work', style: 'cam', cur: '', marks: 4, hub: 'ext',
  desc: 'two offices open 09:00 to 17:00 local time, in London and a city ahead or behind: hours both are open at once',
  gen: () => {
    for (;;) { const [city, h] = pick(D6_TZ), a1 = ri(7, 10), l1 = ri(7, 10), a2 = ri(7, 10), l2 = ri(7, 10), s = a2 - h, e = a2 + l2 - h, ov = Math.min(a1 + l1, e) - Math.max(a1, s); if (ov <= 0 || ov === Math.min(l1, l2)) continue;
      const what = pick(['A company has an office', 'A charity has an office', 'A bank has a help desk', 'A design firm has a studio']);
      return W(`${what} in London and one in ${city}. ${city} is ${Math.abs(h)} hour${Math.abs(h) > 1 ? 's' : ''} ${h > 0 ? 'ahead of' : 'behind'} London. The London one is open from ${d6T(a1 * 60)} to ${d6T((a1 + l1) * 60)}, and the ${city} one from ${d6T(a2 * 60)} to ${d6T((a2 + l2) * 60)}, both in local time. For how many hours are both open at the same time?`, ov,
        [`In London time, ${city} is open from ${d6T(s * 60)} to ${d6T(e * 60)}`, `London is open from ${d6T(a1 * 60)} to ${d6T((a1 + l1) * 60)}`, `Both open: ${d6T(Math.max(a1, s) * 60)} to ${d6T(Math.min(a1 + l1, e) * 60)} = ${ov} hours`], {suf: ' hours'}); }
  }});
T({id: 'tm-e2', type: 4, needs: ['TM6', 'TM3'], areas: ['NT'], skel: 'flight-with-stopover', ctx: 'travel', style: 'cam', cur: '', marks: 4, hub: 'ext',
  desc: 'two flights with a wait between them: the total journey time',
  gen: () => {
    for (;;) { const [via, to] = pick([['Dubai', 'Sydney'], ['Singapore', 'Auckland'], ['Doha', 'Perth'], ['New York', 'Mexico City'], ['Frankfurt', 'Cape Town']]), f1 = ri(10, 32) * 15, w = ri(3, 12) * 15, f2 = ri(10, 36) * 15, tot = f1 + w + f2;
      if (tot >= 24 * 60 || tot % 60 === 0) continue;
      const hh = Math.floor(tot / 60), mm = tot % 60, inMin = Math.random() < .35;
      return W(`A journey from London to ${to} has a flight of ${d6HM(f1)} to ${via}, a wait of ${d6HM(w)} at ${via}, then a flight of ${d6HM(f2)}. Work out the total journey time${inMin ? ' in minutes' : `. Give your answer as □ hours ${mm} minutes`}.`, inMin ? tot : hh,
        [`${d6HM(f1)} = ${f1} minutes, ${d6HM(w)} = ${w} minutes, ${d6HM(f2)} = ${f2} minutes`, `${f1} + ${w} + ${f2} = ${tot} minutes`, ...(inMin ? [] : [`${hh} × 60 = ${hh * 60}, and ${tot} − ${hh * 60} = ${mm}`])], {suf: inMin ? ' minutes' : ' hours'}); }
  }});
T({id: 'tm-e3', type: 5, needs: ['TM4', 'TM3'], areas: ['NT'], skel: 'timetable-latest-leave-home', ctx: 'school', style: 'edexcel', cur: '', marks: 5, hub: 'ext', tw: ['back'],
  desc: 'a train timetable in parts: one train\'s journey time, the latest train to arrive by a time, minutes from leaving home to arriving',
  gen: () => {
    const T2 = d6Table(3, 84, 96), last = T2.st.length - 1, i = ri(0, 2), k = ri(0, 1), need = T2.at(k, last) + ri(1, T2.every - 1), wlk = ri(8, 25), name = nm(), d = T2.at(k, last) - T2.deps[k];
    return P(`Here is part of a timetable for trains.`, [
      W(`How many minutes does the train that leaves ${T2.st[0]} at ${d6T(T2.deps[i])} take to get to ${T2.st[last]}?`, T2.at(i, last) - T2.deps[i], d6Gap(T2.deps[i], T2.at(i, last)), {suf: ' minutes', marks: 1}),
      W(`${name} must get to ${T2.st[last]} by ${d6T(need)}. Which is the latest train ${name} can catch from ${T2.st[0]}? How many minutes does that train take?`, d,
        [`Along the ${T2.st[last]} row, the last time before ${d6T(need)} is ${d6T(T2.at(k, last))}`, `That train leaves ${T2.st[0]} at ${d6T(T2.deps[k])}`, `${d6T(T2.deps[k])} to ${d6T(T2.at(k, last))} = ${d} minutes`], {suf: ' minutes', marks: 2, pick: {opts: T2.deps.map((_, j) => 'Train ' + (j + 1)), a: 'Train ' + (k + 1)}}),
      W(`It takes ${name} ${wlk} minutes to walk to ${T2.st[0]}, and ${name} leaves home just in time for that train. How many minutes is it from leaving home to arriving at ${T2.st[last]}?`, wlk + d, [`${wlk} + ${d} = ${wlk + d} minutes`], {suf: ' minutes', marks: 2})],
    {table: [['', ...T2.deps.map((_, j) => 'Train ' + (j + 1))], ...T2.table.slice(1)]});
  }});
T({id: 'tm-e4', type: 5, needs: ['TM2', 'TM3'], areas: ['NT'], skel: 'school-day-lessons-fit', ctx: 'school', style: 'aqa', cur: '', marks: 5, hub: 'ext', tw: ['interpret'],
  desc: 'a school (camp, training, conference) day in parts: its length in minutes, how many whole sessions with changes and a break fit, minutes left over',
  gen: () => {
    for (;;) { const a = ri(96, 108) * 5, len = ri(72, 90) * 5, b = a + len, L = pick([45, 50, 55, 60]), c = pick([5, 5, 10]), br = pick([20, 25, 30, 40, 45]), n = Math.floor((len - br + c) / (L + c)), left = len - br - n * L - (n - 1) * c;
      if (left <= 0 || left >= L) continue;
      const [day, sess, chg] = pick([['A school day', 'lesson', 'to change rooms'], ['A summer camp day', 'activity', 'to move between activities'], ['A training day at a sports club', 'session', 'to reset'], ['A conference day', 'talk', 'between talks'], ['A music course day', 'workshop', 'to swap rooms']]);
      return P(`${day} starts at ${d6T(a)} and ends at ${d6T(b)}.`, [
        W(`How many minutes long is the day?`, len, d6Gap(a, b), {suf: ' minutes', marks: 1}),
        W(`Each ${sess} is ${L} minutes, with ${c} minutes ${chg} after each one except the last. There is one break of ${br} minutes. How many whole ${sess === 'activity' ? 'activities' : sess + 's'} fit in the day?`, n,
          [`${len} − ${br} = ${len - br} minutes for ${sess === 'activity' ? 'activities' : sess + 's'} and changes`, `${n} of them and ${n - 1} changes: ${n} × ${L} + ${n - 1} × ${c} = ${n * L + (n - 1) * c}`, `${n + 1} would need ${(n + 1) * L + n * c}, too many`], {marks: 2}),
        W('How many minutes of the day are left over?', left, [`${len - br} − ${n * L + (n - 1) * c} = ${left} minutes`], {suf: ' minutes', marks: 2})]); }
  }});
T({id: 'tm-o1', type: 1, needs: ['TM2'], areas: ['NT'], skel: 'minutes-to-seconds', ctx: 'leisure', style: 'plain', cur: '', marks: 1,
  desc: 'a timer, song, video or microwave time in minutes (and some seconds): how many seconds',
  gen: () => {
    const k = ri(2, 12), x = pick([0, 0, 15, 30, 45]), s = k * 60 + x, what = pick(['A song lasts', 'A video lasts', 'A microwave is set for', 'An egg timer runs for', 'A plank exercise lasts', 'A podcast clip lasts', 'A fire drill lasts']);
    return W(`${what} ${k} minutes${x ? ` ${x} seconds` : ''}. How many seconds is that?`, s, [`${k} × 60 = ${k * 60}`, ...(x ? [`${k * 60} + ${x} = ${s} seconds`] : [])], {suf: ' seconds'});
  }});
T({id: 'tm-o2', type: 2, needs: ['TM3'], areas: ['NT'], skel: 'journey-clock-to-clock', ctx: 'travel', style: 'plain', cur: '', marks: 2,
  desc: 'a bus, ferry or car journey: leaves and arrives at 24-hour times; how many minutes it takes',
  gen: () => {
    for (;;) { const a = ri(84, 260) * 5, d = ri(4, 19) * 5, b = a + d; if (a % 60 === 0 || Math.floor(a / 60) === Math.floor(b / 60) || b % 60 === 0) continue;
      const what = pick(['A bus leaves the station', 'A ferry leaves the harbour', 'A car leaves home', 'A tram leaves the city centre', 'A school coach leaves']);
      return W(`${what} at ${d6T(a)} and arrives at ${d6T(b)}. How many minutes does the journey take?`, d, d6Gap(a, b), {suf: ' minutes'}); }
  }});
T({id: 'tm-o3', type: 2, needs: ['TM5'], areas: ['NT'], skel: 'time-difference-from-clocks', ctx: 'people', style: 'plain', cur: '', marks: 2,
  desc: 'a phone call: the time in London and in another city; how many hours ahead or behind',
  gen: () => {
    const [city, h] = pick(D6_TZ.filter(x => Number.isInteger(x[1]))), t = ri(6, 22) * 60 + pick([0, 15, 30, 45]), u = ((t + h * 60) % 1440 + 1440) % 1440, name = nm();
    return W(`${name} in London phones a friend in ${city}. It is ${d6T(t)} in London and ${d6T(u)} in ${city}${(t + h * 60) >= 1440 ? ', the next day' : (t + h * 60) < 0 ? ', the day before' : ''}. Is ${city} ahead of London or behind it, and by how many hours?`, Math.abs(h),
      [`From ${d6T(t)} to ${d6T(u)}${(t + h * 60) >= 1440 || (t + h * 60) < 0 ? ` across midnight` : ''} is ${Math.abs(h)} hour${Math.abs(h) > 1 ? 's' : ''} ${h > 0 ? 'later' : 'earlier'}`, `So ${city} is ${Math.abs(h)} hour${Math.abs(h) > 1 ? 's' : ''} ${h > 0 ? 'ahead' : 'behind'}`], {suf: ' hours', pick: {opts: ['Ahead', 'Behind'], a: h > 0 ? 'Ahead' : 'Behind'}});
  }});
T({id: 'tm-o4', type: 3, needs: ['TM1', 'TM3'], areas: ['NT'], skel: 'am-to-pm-interval', ctx: 'work', style: 'plain', cur: '', marks: 3,
  desc: 'a shift or opening hours in 12-hour times, am to pm: how long, in minutes or hours and minutes',
  gen: () => {
    for (;;) { const a = ri(84, 130) * 5, b = ri(156, 220) * 5; if (a % 60 === 0 || b % 60 === 0) continue; const d = b - a, what = pick([['A shop is open from', ''], ['A nurse\'s shift is from', ''], ['A library is open from', ''], ['A café is open from', '']])[0], inMin = Math.random() < .5;
      return W(`${what} ${d6Ampm(a)} to ${d6Ampm(b)}. ${inMin ? 'How long is that, in minutes?' : `How long is that? Give your answer as □ hours ${d % 60} minutes.`}`, inMin ? d : Math.floor(d / 60),
        [`${d6Ampm(a)} = ${d6T(a)} and ${d6Ampm(b)} = ${d6T(b)}`, ...d6Gap(a, b), ...(inMin ? [] : [`${d} minutes = ${d6HM(d)}`])], {suf: inMin ? ' minutes' : ' hours'}); }
  }});
var D6_VEH = [['A car', 40, 110], ['A coach', 50, 100], ['A train', 60, 200], ['A lorry', 40, 90], ['A van', 40, 100]];
T({id: 'rc-c1', type: 1, needs: ['RC1'], areas: ['RC'], skel: 'speed-from-distance-time', ctx: 'travel', style: 'cam', cur: '', marks: 1, hub: 'core',
  desc: 'a car, coach, train, lorry or van goes a distance in whole hours: its average speed in km/h',
  gen: () => {
    const [who, lo, hi] = pick(D6_VEH), s = ri(lo / 5, hi / 5) * 5, t = ri(2, 5), d = s * t;
    return W(`${who} travels ${d} km in ${t} hours. Work out its average speed in km/h.`, s, [`${d} ÷ ${t} = ${s} km/h`]);
  }});
T({id: 'rc-c2', type: 2, needs: ['RC2'], areas: ['RC'], skel: 'speed-from-minutes', ctx: 'sport', style: 'aqa', cur: '', marks: 2, hub: 'core',
  desc: 'a runner, cyclist, rower, skater or horse rider goes some km in 15, 20, 30, 40 or 45 minutes: the average speed in km/h',
  gen: () => {
    for (;;) { const [who, lo, hi] = pick([['A runner', 8, 18], ['A cyclist', 12, 36], ['A rower', 6, 15], ['A skater', 10, 24], ['A horse rider', 10, 30], ['A walker', 3, 6]]), m = pick([15, 20, 30, 40, 45]), s = ri(lo, hi), d = s * m / 60; if (!Number.isInteger(d)) continue;
      const [goes, ask] = pick([['goes', 'Work out the average speed in km/h.'], ['covers', 'What is the average speed, in km/h?'], ['travels', 'Find the average speed in km/h.'], ['goes', 'How fast is that, in km/h?']]);
      const steps = m === 45 ? [`45 minutes is 3 lots of 15 minutes: ${d} ÷ 3 = ${d / 3} km in 15 minutes`, `In 1 hour: ${d / 3} × 4 = ${s} km/h`] : m === 40 ? [`40 minutes is 2 lots of 20 minutes: ${d} ÷ 2 = ${d / 2} km in 20 minutes`, `In 1 hour: ${d / 2} × 3 = ${s} km/h`] : [`${m} minutes is ${F(1, 60 / m)} of an hour`, `In 1 hour: ${d} × ${60 / m} = ${s} km/h`];
      return W(`${who} ${goes} ${d} km in ${m} minutes. ${ask}`, s, steps); }
  }});
T({id: 'rc-c3', type: 3, needs: ['RC4'], areas: ['RC'], skel: 'two-stage-average-speed', ctx: 'travel', style: 'edexcel', cur: '', marks: 3, hub: 'core',
  desc: 'a journey in two stages, each a distance and a time: the average speed for the whole journey (not the mean of the speeds)',
  gen: () => {
    for (;;) { const t1 = ri(1, 3), t2 = ri(1, 3), s1 = ri(8, 22) * 5, s2 = ri(8, 22) * 5, D = s1 * t1 + s2 * t2, T2 = t1 + t2, A = D / T2; if (!Number.isInteger(A) || s1 === s2 || t1 === t2 || A === (s1 + s2) / 2) continue;
      const who = pick(['A coach', 'A car', 'A van']); return W(`${who} travels ${s1 * t1} km in ${t1} hour${t1 > 1 ? 's' : ''}, then ${s2 * t2} km in ${t2} hour${t2 > 1 ? 's' : ''}. Work out its average speed for the whole journey, in km/h.`, A,
        [`Total distance: ${s1 * t1} + ${s2 * t2} = ${D} km`, `Total time: ${t1} + ${t2} = ${T2} hours`, `${D} ÷ ${T2} = ${A} km/h`]); }
  }});
T({id: 'rc-c4', type: 3, needs: ['RC5'], areas: ['RC'], skel: 'density-of-a-block', ctx: 'science', style: 'ocr', cur: '', marks: 3, hub: 'core',
  desc: 'a cuboid block of a material with its mass: its density in g/cm³',
  gen: () => {
    for (;;) { const [mat, ds] = pick([['wood', [0.5, 0.6, 0.7, 0.8]], ['plastic', [1.2, 1.5, 2]], ['stone', [2.5, 3]], ['iron', [8]], ['glass', [2.5]]]), dn = pick(ds), a = ri(2, 9), b = ri(2, 9), c = ri(2, 6), V = a * b * c, m = Math.round(V * dn * 10) / 10;
      if (!Number.isInteger(m) || V > 400 || [m / a, m / a / b].some(x => Math.abs(Math.round(x * 10) - x * 10) > 1e-9)) continue;
      return W(`A block of ${mat} is a cuboid ${a} cm by ${b} cm by ${c} cm. Its mass is ${m} g. Work out the density of the ${mat} in g/cm³.`, dn, [`Volume: ${a} × ${b} × ${c} = ${V} cm³`, `Density is mass over volume: share the mass by ${a}, then ${b}, then ${c}`, `${m} ÷ ${a} = ${nstr(m / a)}, ${nstr(m / a)} ÷ ${b} = ${nstr(m / a / b)}, ${nstr(m / a / b)} ÷ ${c} = ${nstr(dn)} g/cm³`]); }
  }});
T({id: 'rc-e1', type: 4, needs: ['RC3', 'RC1'], areas: ['RC'], skel: 'which-is-faster-units', ctx: 'travel', style: 'cam', cur: '', marks: 4, hub: 'ext', tw: ['convert'],
  desc: 'one speed in m/s and one in km/h: which is faster, and its speed in km/h',
  gen: () => {
    for (;;) { const [A, B, vA, vB, lo, hi] = pick([['A cheetah', 'A racehorse', 'can run at', 'can run at', 4, 8], ['A train', 'A car', 'travels at', 'travels at', 4, 9], ['A cyclist', 'A runner', 'rides at', 'runs at', 1, 3], ['A speedboat', 'A ferry', 'goes at', 'goes at', 2, 6], ['A drone', 'A kite surfer', 'flies at', 'moves at', 2, 6], ['A lift', 'An escalator', 'moves at', 'moves at', 1, 2], ['A tram', 'A bus', 'runs at', 'runs at', 2, 5]]), k = ri(lo, hi), msA = 5 * k, kA = 18 * k, kB = kA + pick([-1, 1]) * ri(1, 4) * 9; if (kB <= 0 || (A === 'A cyclist' && kB > 40)) continue;
      const win = kA > kB ? A : B, first = Math.random() < .5;
      const q = first ? `${A} ${vA} ${msA} m/s. ${B} ${vB} ${kB} km/h.` : `${B} ${vB} ${kB} km/h. ${A} ${vA} ${msA} m/s.`;
      const ask = pick(['Which is faster? Give the faster speed in km/h.', 'Which one is quicker, and what is its speed in km/h?', 'Show which is faster, and give that speed in km/h.']);
      return W(`${q} ${ask}`, Math.max(kA, kB),
        [`5 m/s is 18 km/h (5 × 3600 = 18 000 m in an hour)`, `${msA} m/s = ${k} × 5 m/s, so ${k} × 18 = ${kA} km/h`, `${Math.max(kA, kB)} km/h is faster: ${win.replace(/^An? /, 'the ')}`], {pick: {opts: [A, B], a: win}}); }
  }});
T({id: 'rc-e2', type: 4, needs: ['RC6'], areas: ['RC'], skel: 'pressure-of-a-box', ctx: 'science', style: 'cam', cur: '', marks: 4, hub: 'ext',
  desc: 'a heavy box on two different faces: the pressure in N/m² on the face that gives the greater pressure',
  gen: () => {
    for (;;) { const F2 = ri(4, 40) * 50, x = pick([0.5, 1, 2, 3]), y = pick([1, 2, 3, 4]), z = pick([0.5, 1, 2, 3]), A1 = x * y, A2 = y * z; if (A1 === A2 || [A1, A2].includes(1.5)) continue;
      const p1 = F2 / A1, p2 = F2 / A2; if (!Number.isInteger(p1) || !Number.isInteger(p2)) continue; const big = p1 > p2 ? 'Face A' : 'Face B';
      const thing = pick(['A box', 'A crate', 'A stone block', 'A wooden chest', 'A filing cabinet']), ask = pick(['Which face gives the greater pressure on the floor? Work out that pressure in N/m².', 'Which way up presses harder on the floor, and what is that pressure in N/m²?', 'Find the greater of the two pressures in N/m², and say which face gives it.', 'On which face is the pressure greater? Give that pressure in N/m².']);
      return W(`${thing} has a weight of ${F2} N. It can stand on face A, ${nstr(x)} m by ${nstr(y)} m, or on face B, ${nstr(y)} m by ${nstr(z)} m. ${ask}`, Math.max(p1, p2),
        [`Face A: ${nstr(x)} × ${nstr(y)} = ${nstr(A1)} m², pressure ${F2} ÷ ${nstr(A1)} = ${p1} N/m²`, `Face B: ${nstr(y)} × ${nstr(z)} = ${nstr(A2)} m², pressure ${F2} ÷ ${nstr(A2)} = ${p2} N/m²`, `The smaller face gives the greater pressure: ${big}`], {pick: {opts: ['Face A', 'Face B'], a: big}}); }
  }});
T({id: 'rc-e3', type: 5, needs: ['RC4', 'RC2'], areas: ['RC'], skel: 'journey-with-stop-time-back', ctx: 'travel', style: 'edexcel', cur: '', marks: 5, hub: 'ext', tw: ['back'],
  desc: 'a van journey with a stop, in parts: the first stage\'s time, the whole journey\'s time from its average speed, the second stage\'s time',
  gen: () => {
    for (;;) { const s1 = pick([40, 48, 60, 80]), m1 = pick([30, 45, 60, 90]), d1 = s1 * m1 / 60, stop = pick([15, 30, 45]), A = pick([40, 45, 48, 50, 60]), tot = pick([120, 150, 180, 240]), D = A * tot / 60, d2 = D - d1, m2 = tot - m1 - stop;
      if (!Number.isInteger(d1) || !Number.isInteger(D) || d2 <= 10 || m2 < 20 || d2 * 60 / m2 > 110) continue;
      const [veh, drives, stopw] = pick([['A van', 'drives', 'It stops for'], ['A coach', 'travels', 'It stops at a service station for'], ['A delivery lorry', 'drives', 'It stops to unload for'], ['A family car', 'travels', 'The family stop for lunch for'], ['A minibus', 'drives', 'It waits at a hotel for']]);
      return P(`${veh} ${drives} ${d1} km at ${s1} km/h. ${stopw} ${stop} minutes. Then it ${drives} another ${d2} km.`, [
        W('How many minutes does the first part of the drive take?', m1, [`${d1} ÷ ${s1} = ${nstr(m1 / 60)} hours`, `${nstr(m1 / 60)} × 60 = ${m1} minutes`], {suf: ' minutes', marks: 1}),
        W(`The average speed for the whole journey, including the stop, is ${A} km/h. How many minutes does the whole journey take?`, tot, [`Total distance: ${d1} + ${d2} = ${D} km`, `${D} ÷ ${A} = ${nstr(tot / 60)} hours = ${tot} minutes`], {suf: ' minutes', marks: 2}),
        W('How many minutes does the second part of the drive take?', m2, [`${tot} − ${m1} − ${stop} = ${m2} minutes`], {suf: ' minutes', marks: 2})]); }
  }});
T({id: 'rc-e4', type: 5, needs: ['RC5'], areas: ['RC'], skel: 'density-of-a-mixture', ctx: 'science', style: 'aqa', cur: '', marks: 5, hub: 'ext',
  desc: 'two liquids, each a volume and a density, in parts: each mass, then the density of the mixture (not the mean of the densities)',
  gen: () => {
    for (;;) { const [n1, n2] = pick([['Liquid A', 'Liquid B'], ['Oil', 'Water'], ['Syrup', 'Water'], ['Milk', 'Juice']]), d1 = pick([0.8, 0.9, 1, 1.2, 1.4]), d2 = pick([1, 1.1, 1.2, 1.3]), v1 = ri(1, 5) * 100, v2 = ri(1, 5) * 100, m1 = Math.round(d1 * v1), m2 = Math.round(d2 * v2), dm = (m1 + m2) / (v1 + v2);
      if (d1 === d2 || v1 === v2 || Math.abs(Math.round(dm * 100) - dm * 100) > 1e-9 || Math.abs(dm - (d1 + d2) / 2) < 1e-9) continue;
      return P(`${n1} has a density of ${nstr(d1)} g/cm³. ${n2} has a density of ${nstr(d2)} g/cm³.`, [
        W(`Work out the mass of ${v1} cm³ of ${n1.replace('Liquid', 'liquid')}.`, m1, [`${nstr(d1)} × ${v1} = ${m1} g`], {suf: ' g', marks: 1}),
        W(`Work out the mass of ${v2} cm³ of ${n2.replace('Liquid', 'liquid')}.`, m2, [`${nstr(d2)} × ${v2} = ${m2} g`], {suf: ' g', marks: 1}),
        W('The two are mixed together. Work out the density of the mixture in g/cm³.', Math.round(dm * 100) / 100, [`Total mass: ${m1} + ${m2} = ${m1 + m2} g`, `Total volume: ${v1} + ${v2} = ${v1 + v2} cm³`, `${m1 + m2} ÷ ${v1 + v2} = ${nstr(Math.round(dm * 100) / 100)} g/cm³`], {marks: 3})]); }
  }});
T({id: 'rc-o1', type: 1, needs: ['RC0'], areas: ['RC'], skel: 'distance-in-one-hour', ctx: 'travel', style: 'plain', cur: '', marks: 1,
  desc: 'a walker, cyclist, boat, horse or train goes some km in 1 hour: its speed',
  gen: () => {
    const [who, lo, hi] = pick([['A walker', 3, 6], ['A cyclist', 12, 30], ['A boat', 10, 40], ['A horse', 10, 40], ['A train', 60, 200], ['A tractor', 10, 30], ['A ferry', 15, 45], ['A jogger', 6, 12]]), s = ri(lo, hi);
    return W(`${who} goes ${s} km in 1 hour. What is its speed in km/h?`, s, [`${s} km in 1 hour is ${s} km/h`]);
  }});
T({id: 'rc-o2', type: 2, needs: ['RC1'], areas: ['RC'], skel: 'time-from-distance-speed', ctx: 'people', style: 'plain', cur: '', marks: 2,
  desc: 'someone walks, cycles, drives or rides a distance at a speed: how many hours',
  gen: () => {
    const [how, lo, hi] = pick([['walks', 3, 6], ['cycles', 10, 25], ['drives', 40, 100], ['rides a horse', 10, 20], ['sails', 8, 20], ['runs', 8, 14]]), s = ri(lo, hi), t = ri(2, 6), name = nm();
    const ask = pick(['How many hours does it take?', 'How long does that take, in hours?', 'Work out the time taken in hours.', `How many hours is ${name} travelling for?`, 'Find the journey time in hours.']);
    return W(`${name} ${how} ${s * t} km at ${s} km/h. ${ask}`, t, [`Time = distance ÷ speed`, `${s * t} ÷ ${s} = ${t} hours`], {suf: ' hours'});
  }});
T({id: 'rc-o3', type: 2, needs: ['RC3'], areas: ['RC'], skel: 'kmh-to-ms', ctx: 'sport', style: 'plain', cur: '', marks: 2,
  desc: 'a speed changed between km/h and m/s, either way (18 km/h is 5 m/s)',
  gen: () => {
    for (;;) { const [who, lo, hi] = pick([['A cheetah', 8, 12], ['A car', 4, 14], ['A train', 8, 22], ['A cyclist', 2, 5], ['A horse', 2, 8], ['A sprinter', 3, 4], ['A boat', 2, 8], ['A swift (a bird)', 6, 14], ['A motorbike', 4, 14], ['A lift in a tall tower', 1, 3], ['A rollercoaster', 4, 12], ['A hot air balloon', 1, 4], ['A speedboat', 4, 12], ['A skier', 4, 10], ['A go-kart', 3, 8]]), h = ri(lo, hi), kmh = 9 * h, ms = 2.5 * h;
      return Math.random() < .5 ? W(`${who} goes at ${kmh} km/h. What is that in m/s?`, ms, [`18 km/h is 5 m/s, so 9 km/h is 2.5 m/s`, `${kmh} km/h = ${h} × 9 km/h`, `${h} × 2.5 = ${nstr(ms)} m/s`])
        : W(`${who} goes at ${nstr(ms)} m/s. What is that in km/h?`, kmh, [`5 m/s is 18 km/h, so 2.5 m/s is 9 km/h`, `${nstr(ms)} m/s = ${h} × 2.5 m/s`, `${h} × 9 = ${kmh} km/h`]); }
  }});
T({id: 'rc-o4', type: 3, needs: ['RC2'], areas: ['RC'], skel: 'distance-in-minutes', ctx: 'travel', style: 'plain', cur: '', marks: 3,
  desc: 'a bus, boat, cyclist, tram or runner at a speed for some minutes: how far',
  gen: () => {
    for (;;) { const [who, lo, hi] = pick([['A bus', 30, 60], ['A boat', 12, 36], ['A cyclist', 12, 30], ['A tram', 20, 40], ['A runner', 8, 15], ['A delivery van', 30, 60]]), s = ri(lo, hi), m = pick([10, 15, 20, 30, 40, 45]), d = s * m / 60; if (!Number.isInteger(d)) continue;
      const ask = pick(['How far does it go?', 'How many km is that?', 'Work out the distance travelled.', 'How far has it gone in that time?', 'Find the distance, in km.']);
      const g = gcd(m, 60), p = m / g, q2 = 60 / g;
      return W(`${who} travels at ${s} km/h for ${m} minutes. ${ask}`, d, [`${m} minutes = ${F(p, q2)} of an hour`, `${s} ÷ ${q2} = ${s / q2}${p > 1 ? `, and ${s / q2} × ${p} = ${d}` : ''} km`], {suf: ' km'}); }
  }});
var d6P = p => p < 100 ? `${p}p` : `£${(p / 100).toFixed(2)}`;
var d6L = p => `£${(p / 100).toFixed(2)}`;
T({id: 'mo-c1', type: 1, needs: ['MO2'], areas: ['FM'], skel: 'change-from-a-note', ctx: 'shopping', style: 'aqa', cur: '£', marks: 1, hub: 'core',
  desc: 'one item paid for with a £20 note: the change',
  gen: () => {
    for (;;) { const p = ri(201, 1899); if (p % 100 === 0) continue; const thing = pick(['a book', 'a T-shirt', 'a board game', 'a pair of gloves', 'a phone case', 'a football']), up = 100 - p % 100, ch = 2000 - p;
      const name = nm(); return W(`${name} buys ${thing} for ${d6P(p)} and pays with a £20 note. How much change should ${name} get?`, ch / 100, [`${d6P(p)} to £${Math.ceil(p / 100)}: ${up}p`, `£${Math.ceil(p / 100)} to £20: £${20 - Math.ceil(p / 100)}`, `Change: ${d6P(ch)}`], {pre: '£'}); }
  }});
T({id: 'mo-c2', type: 2, needs: ['MO5'], areas: ['FM'], skel: 'best-buy-two-packs', ctx: 'shopping', style: 'edexcel', cur: '£', marks: 2, hub: 'core',
  desc: 'two pack sizes of the same thing: which is better value, and its price per 100 g or ml in pence',
  gen: () => {
    for (;;) { const [thing, u] = pick([['cereal', 'g'], ['rice', 'g'], ['juice', 'ml'], ['shampoo', 'ml'], ['pasta', 'g']]), s1 = pick([200, 300, 400]), k = pick([2, 3]), s2 = s1 * k, c1 = ri(6, 30) * 10, per1 = c1 * 100 / s1, per2 = ri(Math.max(1, Math.round(per1 * .6)), Math.round(per1 * 1.3)), c2 = per2 * s2 / 100;
      if (s2 > 900 || !Number.isInteger(per1) || !Number.isInteger(c2) || per1 === per2 || c2 % 5) continue;
      const best = per1 < per2 ? 'Pack A' : 'Pack B';
      return W(`${thing[0].toUpperCase() + thing.slice(1)} comes in two packs. Pack A: ${s1} ${u} for ${d6P(c1)}. Pack B: ${s2} ${u} for ${d6P(c2)}. Which pack is better value? Give its price per 100 ${u}, in pence.`, Math.min(per1, per2),
        [`Pack A: ${c1}p ÷ ${s1 / 100} = ${per1}p per 100 ${u}`, `Pack B: ${c2}p ÷ ${s2 / 100} = ${per2}p per 100 ${u}`, `${best} costs less per 100 ${u}`], {suf: 'p', pick: {opts: ['Pack A', 'Pack B'], a: best}}); }
  }});
T({id: 'mo-c3', type: 3, needs: ['MO6'], areas: ['FM'], skel: 'how-many-and-change', ctx: 'leisure', style: 'ocr', cur: '£', marks: 3, hub: 'core', tw: ['interpret'],
  desc: 'a budget and a price each: how many can be bought, then the money left',
  gen: () => {
    for (;;) { const B = pick([5, 10]) * 100, p = ri(7, 19) * 5, n = Math.floor(B / p), left = B - n * p; if (n < 2 || n > 9 || left === 0) continue;
      const thing = pick(['tickets for a ride', 'cartons of juice', 'packs of stickers', 'go-kart laps', 'cookies']);
      const name = nm(); return W(`${name} has £${B / 100} to spend on ${thing}. Each costs ${d6P(p)}. ${name} buys as many as possible. How much money is left?`, left / 100,
        [`${n} × ${d6P(p)} = ${d6P(n * p)}`, `${n + 1} would cost ${d6P((n + 1) * p)}, more than £${B / 100}`, `£${B / 100} − ${d6P(n * p)} = ${d6L(left)}`], {pre: '£'}); }
  }});
T({id: 'mo-c4', type: 3, needs: ['MO3'], areas: ['FM'], skel: 'dollars-cents-shopping', ctx: 'shopping', style: 'cam', cur: '$', marks: 3, hub: 'core',
  desc: 'three items in dollars and cents (one in cents): the change from $20',
  gen: () => {
    for (;;) { const a = ri(150, 799), b = ri(150, 699), c = ri(35, 95); if (a + b + c >= 2000 || a % 100 === 0 || b % 100 === 0) continue; const [x, y, z] = pick([['a sandwich', 'a salad', 'a drink'], ['a notebook', 'a pen set', 'an eraser'], ['a magazine', 'a snack box', 'a bottle of water'], ['a cap', 'a pair of socks', 'a badge'], ['a bag of apples', 'a loaf of bread', 'a banana']]), tot = a + b + c;
      const [place, ask] = pick([['At a shop', 'How much change should be given?'], ['At a market', 'How much change is that?'], ['In a museum shop', 'Work out the change.'], ['At an airport café', 'How much change does the cashier give back?'], ['At a corner store', 'What is the change?']]);
      return W(`${place}, ${x} costs ${mon(a / 100, '$')}, ${y} costs ${mon(b / 100, '$')} and ${z} costs ${c} cents. ${nm()} buys all three and pays with a $20 note. ${ask}`, (2000 - tot) / 100,
        [`${c} cents = ${mon(c / 100, '$')}`, `${mon(a / 100, '$')} + ${mon(b / 100, '$')} + ${mon(c / 100, '$')} = ${mon(tot / 100, '$')}`, `$20 − ${mon(tot / 100, '$')} = ${mon((2000 - tot) / 100, '$')}`], {pre: '$'}); }
  }});
T({id: 'mo-e1', type: 4, needs: ['MO5', 'MO6', 'F16'], areas: ['FM', 'FD'], skel: 'best-buy-with-offer', ctx: 'shopping', style: 'aqa', cur: '£', marks: 4, hub: 'ext',
  desc: 'singles, a pack of 4, or "3 for the price of 2" on singles, for 12 items: the cheapest way and its cost',
  gen: () => {
    for (;;) { const thing = pick(['tins of soup', 'notebooks', 'bottles of water', 'tennis balls', 'pots of yoghurt']), p = ri(9, 30) * 5, q = ri(Math.round(p * 2.4 / 5), Math.round(p * 3.6 / 5)) * 5, single = 12 * p, pack = 3 * q, offer = 8 * p;
      const costs = {'Buy 12 singles': single, 'Buy 3 packs of 4': pack, 'Use the 3 for 2 offer': offer}, min = Math.min(pack, offer); if (pack === offer || Math.abs(pack - offer) < 10) continue;
      const best = pack < offer ? 'Buy 3 packs of 4' : 'Use the 3 for 2 offer';
      return W(`A shop sells ${thing} at ${d6P(p)} each, or in packs of 4 for ${d6P(q)}. Singles also have an offer: 3 for the price of 2. ${nm()} needs 12. What is the cheapest way to buy 12, and how much does it cost?`, min / 100,
        [`12 singles: 12 × ${d6P(p)} = ${d6P(single)}`, `3 packs: 3 × ${d6P(q)} = ${d6P(pack)}`, `Offer: pay for 8, so 8 × ${d6P(p)} = ${d6P(offer)}`, `Cheapest: ${d6P(min)}`], {pre: '£', pick: {opts: Object.keys(costs), a: best}}); }
  }});
T({id: 'mo-e2', type: 4, needs: ['MO4', 'F16', 'F46', 'WD3'], areas: ['FM', 'FD'], skel: 'split-bill-rounding', ctx: 'food', style: 'cam', cur: '$', marks: 4, hub: 'ext', tw: ['interpret'],
  desc: 'a bill shared equally, each share rounded up to the next 10 cents: how much more than the bill is collected',
  gen: () => {
    for (;;) { const n = pick([3, 6, 7, 9]), bill = ri(4000, 15000); if (bill % 10 || bill % n === 0) continue; const share = bill / n, up = Math.ceil(share / 10) * 10, extra = up * n - bill; if (up === share) continue;
      const [what, who] = pick([['A restaurant bill', 'friends'], ['The cost of a taxi', 'friends'], ['A pizza order', 'teammates'], ['The cost of a boat trip', 'cousins'], ['A gift for a teacher', 'students']]);
      const [rule, ask] = pick([['Each pays their share rounded up to the next 10 cents.', 'How much more than the cost do they pay altogether?'], ['To make it easy, each share is rounded up to the next 10 cents.', 'How much extra is collected?'], ['Each one pays their share rounded up to the nearest 10 cents above.', 'Work out how much more than the cost they pay in total.']]);
      return W(`${what} is ${mon(bill / 100, '$')}. ${n} ${who} share it equally. ${rule} ${ask}`, extra / 100,
        [`${mon(bill / 100, '$')} ÷ ${n} = $${(Math.floor(share) / 100).toFixed(2)}…`, `Rounded up to the next 10 cents: ${mon(up / 100, '$')}`, `${n} × ${mon(up / 100, '$')} = ${mon(up * n / 100, '$')}`, `${mon(up * n / 100, '$')} − ${mon(bill / 100, '$')} = ${mon(extra / 100, '$')}`], {pre: '$'}); }
  }});
T({id: 'mo-e3', type: 5, needs: ['MO6'], areas: ['FM'], skel: 'trip-budget-parts', ctx: 'school', style: 'aqa', cur: '£', marks: 5, hub: 'ext', tw: ['interpret'],
  desc: 'a school trip in parts: the cost for some students, how many can go on a budget, the money left',
  gen: () => {
    for (;;) { const c = ri(15, 40) * 20, t = ri(4, 9), n1 = ri(20, 40), B = ri(10, 30) * 100, n = Math.floor((B - c) / t), left = Math.round((B - c - n * t) * 100) / 100; if (n < 20 || n > 99 || left === 0 || t * n1 !== Math.round(t * n1)) continue;
      const place = pick(['a science museum', 'a zoo', 'a theatre', 'a castle', 'an adventure park']);
      return P(`A school is planning a trip to ${place}. The coach costs £${c} in total. Each student's ticket costs £${mon(t, '£').slice(1)}.`, [
        W(`Work out the total cost of the trip for ${n1} students.`, c + t * n1, [`${n1} × £${mon(t, '£').slice(1)} = £${mon(t * n1, '£').slice(1)}`, `£${mon(t * n1, '£').slice(1)} + £${c} = £${mon(c + t * n1, '£').slice(1)}`], {pre: '£', marks: 1}),
        W(`The school has a budget of £${B}. How many students can go on the trip?`, n, [`£${B} − £${c} = £${B - c} for tickets`, `£${B - c} ÷ £${mon(t, '£').slice(1)} = ${nstr(Math.floor((B - c) / t * 100) / 100)}…`, `So ${n} students (round down)`], {marks: 2}),
        W(`How much of the budget is left?`, left, [`${n} × £${mon(t, '£').slice(1)} = £${mon(n * t, '£').slice(1)}`, `£${B - c} − £${mon(n * t, '£').slice(1)} = £${mon(left, '£').slice(1)}`], {pre: '£', marks: 2})]); }
  }});
T({id: 'mo-e4', type: 5, needs: ['MO2', 'MO6', 'F46', 'WD3'], areas: ['FM', 'FD'], skel: 'price-from-change-back', ctx: 'shopping', style: 'edexcel', cur: '£', marks: 5, hub: 'ext', tw: ['back'],
  desc: 'some identical items and one other item, paid with £20 and change given: the price of one identical item',
  gen: () => {
    for (;;) { const n = ri(2, 6), p = ri(21, 59) * 5, o = ri(50, 500), tot = n * p + o; if (tot >= 2000 || tot < 600) continue; const ch = 2000 - tot, [things, other] = pick([['cans of paint', 'a brush'], ['notebooks', 'a pencil case'], ['plants', 'a bag of compost'], ['birthday cards', 'a roll of wrapping paper']]);
      const name = nm(); return W(`${name} buys ${n} ${things} and ${other}. ${other[0].toUpperCase() + other.slice(1)} costs ${d6P(o)}. The ${things} all cost the same. ${name} pays with a £20 note and gets ${d6P(ch)} change. Work out the price of one of the ${things}.`, p / 100,
        [`Total spent: £20 − ${d6P(ch)} = ${d6P(tot)}`, `${d6P(tot)} − ${d6P(o)} = ${d6P(n * p)}`, `${d6P(n * p)} ÷ ${n} = ${d6P(p)}`], {pre: '£'}); }
  }});
T({id: 'mo-o1', type: 1, needs: ['MO1'], areas: ['FM'], skel: 'pence-to-pounds-tag', ctx: 'shopping', style: 'plain', cur: '£', marks: 1,
  desc: 'a price written in pence on a sign: in pounds',
  gen: () => {
    const p = ri(105, 995), where = pick(['A café sign says', 'A bakery sign says', 'A stall sign says', 'A vending machine shows', 'A shop label says']), thing = pick(['a muffin', 'a smoothie', 'a sandwich', 'a toy', 'a candle']);
    return W(`${where} ${thing} costs ${p}p. Write the price in pounds (£).`, p / 100, [`${p}p = £${(p / 100).toFixed(2)}`], {pre: '£'});
  }});
T({id: 'mo-o2', type: 2, needs: ['MO2'], areas: ['FM'], skel: 'add-two-prices', ctx: 'food', style: 'plain', cur: 'both', marks: 2,
  desc: 'two items in £ or $, the pence crossing a pound: the total',
  gen: () => {
    for (;;) { const a = ri(105, 1299), b = ri(105, 999); if ((a % 100) + (b % 100) < 100) continue; const c = cur2(), [x, y] = pick([['a pizza', 'a drink'], ['a burger', 'some fries'], ['a coffee', 'a slice of cake'], ['a bowl of soup', 'a bread roll'], ['a smoothie', 'a wrap']]);
      return W(`${x[0].toUpperCase() + x.slice(1)} costs ${mon(a / 100, c)} and ${y} costs ${mon(b / 100, c)}. What is the total cost?`, (a + b) / 100, [`${c}${Math.floor(a / 100)} + ${c}${Math.floor(b / 100)} = ${c}${Math.floor(a / 100) + Math.floor(b / 100)}`, `${a % 100} + ${b % 100} = ${a % 100 + b % 100} hundredths: ${mon((a % 100 + b % 100) / 100, c)}`, `Total: ${mon((a + b) / 100, c)}`], {pre: c}); }
  }});
T({id: 'mo-o3', type: 2, needs: ['MO5', 'F16'], areas: ['FM', 'FD'], skel: 'price-per-kg', ctx: 'shopping', style: 'plain', cur: '£', marks: 2,
  desc: 'a 250 g or 500 g bag at a price: the price per kg',
  gen: () => {
    for (;;) { const g = pick([250, 500]), k = 1000 / g, per = ri(16, 120) * 10, p = per / k; if (!Number.isInteger(p)) continue; const thing = pick(['rice', 'nuts', 'grapes', 'cheese', 'coffee', 'lentils']);
      return W(`A ${g} g bag of ${thing} costs ${d6P(p)}. What is the price per kg, in pounds (£)?`, per / 100, [`1 kg = 1000 g = ${k} × ${g} g`, `${k} × ${d6P(p)} = ${d6P(per)}`], {pre: '£'}); }
  }});
T({id: 'mo-o4', type: 3, needs: ['MO6'], areas: ['FM'], skel: 'weeks-of-saving', ctx: 'money', style: 'plain', cur: '£', marks: 3, tw: ['interpret'],
  desc: 'saving a set amount each week with some saved already: weeks until an item can be bought (round up)',
  gen: () => {
    for (;;) { const s = pick([2, 3, 4, 5, 6, 8, 10, 20]) * 100, h = ri(0, 40) * 100, C = ri(30, 300) * 100, need = C - h, w = Math.ceil(need / s); if (need <= 0 || need % s === 0 || w > 30 || w < 3) continue;
      const thing = pick(['a bike', 'a games console', 'a guitar', 'a pair of trainers', 'a tablet']), name = nm();
      return W(`${name} wants to buy ${thing} that costs £${C / 100}. ${name} has £${h / 100} saved and saves ${mon(s / 100)} each week. How many weeks will it take until ${name} has enough?`, w,
        [`Still needed: £${C / 100} − £${h / 100} = £${need / 100}`, `£${need / 100} ÷ ${mon(s / 100)} = ${nstr(Math.floor(need / s * 100) / 100)}…`, `${w - 1} weeks is not enough, so ${w} weeks`]); }
  }});
})();
// wp-batch-18-angles.js
(() => {
var anA = (lo, hi) => { for (;;) { const a = ri(lo, hi); if (Math.abs(a - 90) > 6 && a !== 60) return a; } };
var anB = v => String(v).padStart(3, '0');
var anReg = {3: 'equilateral triangle', 4: 'square', 5: 'regular pentagon', 6: 'regular hexagon', 8: 'regular octagon', 9: 'regular nonagon', 10: 'regular decagon', 12: 'regular 12-sided polygon'};
var anInt = n => 180 - 360 / n;
T({id: 'an-1a', type: 1, needs: ['AN2'], areas: ['GA'], skel: 'angles-on-a-straight-line-context', ctx: 'building', style: 'cam', cur: '', marks: 1,
  desc: 'a straight road, shelf or fence with something meeting it: find the other angle (the fact is given)',
  gen: () => {
    const g = anA(25, 155), left = Math.random() < .5, x = 180 - g;
    const s = pick(['A straight path meets a straight road.', 'A wire is fixed to a flat roof.', 'A plank rests on a level floor, with its end on the floor.', 'A flagpole has been knocked so that it leans on flat ground.', 'A ramp starts on level ground.', 'A straight branch grows out of a straight trunk.']);
    return W(`${s} The angles on a straight line add up to 180°. One angle is ${g}°. Work out the size of angle x.`, x, [`180 − ${g} = ${x}`], {suf: '°', fig: {fan: left ? [g, x] : [x, g], labs: left ? [g + '°', 'x'] : ['x', g + '°']}});
  }});
T({id: 'an-2a', type: 2, needs: ['AN16'], areas: ['GA'], skel: 'back-bearing', ctx: 'travel', style: 'edexcel', cur: '', marks: 2,
  desc: 'the bearing one way is given: find the bearing to come back',
  gen: () => {
    let b; do { b = Math.random() < .5 ? ri(12, 168) : ri(282, 348); } while (b % 90 === 0);
    const back = b < 180 ? b + 180 : b - 180;
    const [who, from, to] = pick([['A ship sails in a straight line', 'harbour', 'lighthouse'], ['A walker goes in a straight line', 'car park', 'tower'], ['A drone flies in a straight line', 'base', 'barn'],
      ['A helicopter flies in a straight line', 'hospital', 'mountain hut'], ['A canoe travels in a straight line', 'jetty', 'island']]);
    const A = /^[aeiou]/.test(to) ? 'an' : 'a';
    return W(`${who} from the ${from} to ${A} ${to} on a bearing of ${anB(b)}°. Work out the bearing of the ${from} from the ${to}.`, back,
      [b < 180 ? 'Going back is the opposite direction: add 180°' : 'Going back is the opposite direction: take away 180°', `${anB(b)} ${b < 180 ? '+' : '−'} 180 = ${back}`], {suf: '°'});
  }});
T({id: 'an-2b', type: 2, needs: ['AN5'], areas: ['GA'], skel: 'compass-turn-degrees', ctx: 'leisure', style: 'plain', cur: '', marks: 1,
  desc: 'turning from one compass direction to another, clockwise or anticlockwise: how many degrees',
  gen: () => {
    const D = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'], a = ri(0, 7), k = ri(1, 7), cw = Math.random() < .5, b = (a + (cw ? k : 8 - k)) % 8;
    const who = pick(['A security camera is pointing', `${nm()} is standing on a school field, facing`, 'A weather vane points', 'A robot lawnmower is heading', 'A telescope on a viewing platform is pointing', 'A boat is heading']);
    return W(`${who} ${D[a]}. It turns ${cw ? 'clockwise' : 'anticlockwise'} until it faces ${D[b]}. How many degrees is the turn?`.replace('It turns', who.includes('standing') ? `${who.split(' ')[0]} turns` : 'It turns').replace('it faces', who.includes('standing') ? 'facing' : 'it faces'), k * 45,
      ['A full turn is 360°, so each step between these directions is 45°', `${k} × 45 = ${k * 45}`], {suf: '°'});
  }});
T({id: 'an-3a', type: 3, needs: ['AN8'], areas: ['GA'], skel: 'isosceles-frame-missing-angle', ctx: 'building', style: 'aqa', cur: '', marks: 2,
  desc: 'a frame shaped like an isosceles triangle: the top angle gives a bottom angle, or a bottom angle gives the top',
  gen: () => {
    let b; do { b = ri(22, 79); } while (b === 60 || Math.abs(180 - 2 * b - 90) < 6 || b === 45);
    const top = 180 - 2 * b, down = Math.random() < .5;
    const s = pick(['A roof frame', 'The side of a tent', 'The frame of a swing', 'A stepladder, seen from the side,', 'A road sign', 'The end of a greenhouse roof']);
    const t = `${s} makes an isosceles triangle. The dashes show the equal sides.`;
    return down ? W(`${t} The angle at the top is ${top}°. Work out the size of angle x.`, b, [`The two bottom angles are equal`, `180 − ${top} = ${180 - top}`, `${180 - top} ÷ 2 = ${b}`], {suf: '°', fig: {tri: [b, b, top], labs: ['x', '', top + '°'], iso: true}})
      : W(`${t} One of the bottom angles is ${b}°. Work out the size of angle x.`, top, [`The other bottom angle is also ${b}°`, `${b} + ${b} = ${2 * b}`, `180 − ${2 * b} = ${top}`], {suf: '°', fig: {tri: [b, b, top], labs: [b + '°', '', 'x'], iso: true}});
  }});
T({id: 'an-3b', type: 3, needs: ['AN10'], areas: ['GA'], skel: 'triangle-and-straight-line-chase', ctx: 'building', style: 'ocr', cur: '', marks: 3,
  desc: 'a triangle with one side carried on: outside angle from two inside angles, or an inside angle from the outside one',
  gen: () => {
    let a, b, c; do { a = ri(30, 80); c = ri(30, 85); b = 180 - a - c; } while (b < 28 || [a, b, c].some(v => Math.abs(v - 90) < 6));
    const out = 180 - b, find = Math.random() < .5;
    const s = pick(['A shelf bracket', 'Part of a crane', 'A bridge support', 'The frame of a bike', 'A climbing frame', 'Part of a roof']);
    return find ? W(`${s} includes a triangle. One side is carried straight on. Work out the size of angle x.`, out,
      [`Third angle of the triangle: 180 − ${a} − ${c} = ${b}`, `Angles on a straight line: 180 − ${b} = ${out}`], {suf: '°', fig: {tri: [a, b, c], labs: [a + '°', '', c + '°'], out: 'x'}})
      : W(`${s} includes a triangle. One side is carried straight on. Work out the size of angle x.`, c,
        [`Angle inside the triangle: 180 − ${out} = ${b}`, `Angles in a triangle: 180 − ${a} − ${b} = ${c}`], {suf: '°', fig: {tri: [a, b, c], labs: [a + '°', '', 'x'], out: out + '°'}});
  }});
T({id: 'an-3c', type: 3, needs: ['AN9'], areas: ['GA'], skel: 'quadrilateral-fourth-angle', ctx: 'nature', style: 'plain', cur: '', marks: 2,
  desc: 'a four-sided flower bed, field or panel: find the fourth angle',
  gen: () => {
    let a, b, c, d; do { a = anA(65, 115); b = anA(65, 115); c = anA(65, 115); d = 360 - a - b - c; } while (d < 60 || d > 130 || Math.abs(d - 90) < 6);
    const i = ri(0, 3), v = [a, b, c, d], rest = v.filter((_, j) => j !== i);
    const s = pick(['A flower bed', 'A small field', 'A glass panel', 'A car park', 'A play area', 'A patio']);
    return W(`${s} has four straight sides. Work out the size of angle x.`, v[i], ['The angles in a four-sided shape add up to 360°', `${rest.join(' + ')} = ${360 - v[i]}`, `360 − ${360 - v[i]} = ${v[i]}`],
      {suf: '°', fig: {quad: v, labs: v.map((u, j) => j === i ? 'x' : u + '°')}});
  }});
T({id: 'an-4a', type: 4, needs: ['AN3'], areas: ['GA'], skel: 'round-a-point-square-corner-equal-shares', ctx: 'food', style: 'cam', cur: '', marks: 3,
  desc: 'angles round a point with a square corner that carries no number, one given angle and equal angles to find',
  gen: () => {
    let a, k, x; do { k = pick([2, 3]); a = ri(30, 150); x = (270 - a) / k; } while (!Number.isInteger(x) || x < 30 || x > 130 || Math.abs(x - 90) < 4 || Math.abs(a - 90) < 6);
    const s = pick(['A round cake is cut from the centre into pieces.', 'A circular table top is made from wooden wedges.', 'A round garden is split into beds by straight paths from the centre.', 'A spinner is divided into sections from its centre.', 'A pizza is cut from its centre into slices.']);
    const fan = [90, a, ...Array(k).fill(x)];
    return W(`${s} The ${k} angles marked x are equal. Work out the size of angle x.`, x, ['The square corner is 90°, and angles round a point add up to 360°', `360 − 90 − ${a} = ${270 - a}`, `${270 - a} ÷ ${k} = ${x}`],
      {suf: '°', fig: {fan, labs: ['R', a + '°', ...Array(k).fill('x')]}});
  }});
T({id: 'an-4b', type: 4, needs: ['AN14', 'AN3'], areas: ['GA'], skel: 'tiles-meeting-at-a-point-gap', ctx: 'building', style: 'aqa', cur: '', marks: 4,
  desc: 'regular tiles meeting at a point: find the angle of the gap that is left',
  gen: () => {
    let n, m, gap; const two = Math.random() < .5;
    do { n = +pick(['3', '4', '5', '6', '8', '9', '10', '12']); m = +pick(['3', '4', '5', '6', '8', '9', '10', '12']); gap = 360 - (two ? 2 : 1) * anInt(n) - anInt(m); } while (n === m || gap < 24 || gap > 200);
    const s = pick(['A designer is laying tiles on a floor.', 'Some flat tiles are placed on a table.', 'A patio is being laid.', 'A mosaic is being made.', 'A wall is being tiled.', 'A badge is made from flat metal pieces.']);
    const first = two ? `Two ${anReg[n]}s and one ${anReg[m]}` : `${/^e/.test(anReg[n]) ? 'An' : 'A'} ${anReg[n]} and ${/^e/.test(anReg[m]) ? 'an' : 'a'} ${anReg[m]}`;
    const work = k => k === 3 ? 'Equilateral triangle: each angle is 60°' : k === 4 ? 'Square: each angle is 90°' : `Regular polygon with ${k} sides: 180 − (360 ÷ ${k}) = ${anInt(k)}`;
    return W(`${s} ${first} meet at one point without overlapping. Work out the size of the angle that is left around that point.`, gap,
      [work(n), work(m), `360 − ${two ? `${anInt(n)} − ` : ''}${anInt(n)} − ${anInt(m)} = ${gap}`], {suf: '°'});
  }});
T({id: 'an-4c', type: 4, needs: ['AN10', 'AN8'], areas: ['GA'], skel: 'outside-angle-isosceles-top', ctx: 'building', style: 'edexcel', cur: '', marks: 3,
  desc: 'isosceles triangle with the outside angle at the bottom: find the top angle',
  gen: () => {
    let b; do { b = ri(28, 80); } while (b === 60 || Math.abs(180 - 2 * b - 90) < 6);
    const out = 180 - b, top = 180 - 2 * b;
    const s = pick(['A roof', 'A bridge support', 'A wooden frame', 'A swing frame', 'A metal stand', 'A shelf support']);
    return W(`${s} is shaped like an isosceles triangle with its base carried straight on. The dashes show the equal sides. Work out the size of angle x.`, top,
      [`Angles on a straight line: 180 − ${out} = ${b}`, `The other bottom angle is also ${b}°`, `180 − ${b} − ${b} = ${top}`], {suf: '°', fig: {tri: [b, b, top], labs: ['', '', 'x'], out: out + '°', iso: true}});
  }});
T({id: 'an-4d', type: 4, needs: ['AN2', 'AN4'], areas: ['GA'], skel: 'crossing-paths-three-parts', ctx: 'travel', style: 'ocr', cur: '', marks: 5, hub: 'core',
  desc: 'two straight paths cross: the angle beside the given one, the angle opposite it, then a third path that splits an angle',
  gen: () => {
    let g, k; do { g = ri(28, 152); k = pick([2, 3, 4]); } while (Math.abs(g - 90) < 8 || (180 - g) % (k + 1));
    const x = 180 - g, small = x / (k + 1);
    const s = pick(['Two straight paths cross in a park.', 'Two straight roads cross on a map.', 'Two straight ropes cross on a climbing net.', 'Two straight cycle tracks cross.', 'Two straight seams cross on a tent.']);
    const often = {2: 'twice', 3: 'three times', 4: 'four times'}[k];
    return P(`${s} The lines split the space where they cross into four angles. One angle is ${g}°.`, [
      W('Angle x is next to it on the same straight line. Work out x.', x, [`180 − ${g} = ${x}`], {suf: '°', marks: 1, fig: {fan: [g, x, g, x], labs: [g + '°', 'x', '', '']}}),
      W('Angle y is opposite the angle you were given. Write down the size of angle y.', g, [`Vertically opposite angles are equal: y = ${g}`], {suf: '°', marks: 1, fig: {fan: [g, x, g, x], labs: [g + '°', 'x', 'y', '']}}),
      W(`Another line from the crossing splits angle x into two angles. One is ${often} as big as the other. Work out the smaller one.`, small,
        [`x = ${x}, split into ${k + 1} equal shares`, `${x} ÷ ${k + 1} = ${small}`], {suf: '°', marks: 3, fig: {fan: [g, x, g, x], labs: [g + '°', 'x', 'y', '']}})]);
  }});
T({id: 'an-5a', type: 5, needs: ['AN17', 'EQ3'], areas: ['GA', 'LE'], skel: 'straight-line-algebra-largest-angle', ctx: 'measures', style: 'cam', cur: '', marks: 4,
  desc: 'angles on a straight line written with x: form an equation, solve it, then give the largest angle',
  gen: () => {
    let k, m, c, x, p, q; for (;;) {
      k = ri(1, 4); m = ri(2, 5); c = pick([-1, 1]) * ri(5, 40); x = ri(12, 60); p = k * x; q = m * x + c;
      if (p + q === 180 && p >= 25 && q >= 25 && p !== q) break;
      c = 180 - (k + m) * x; q = m * x + c; if (c !== 0 && Math.abs(c) <= 60 && p >= 25 && q >= 25 && Math.abs(p - q) > 8) break;
    }
    const kx = (n) => n === 1 ? 'x' : n + 'x', e = `${kx(m)} ${c < 0 ? '−' : '+'} ${Math.abs(c)}`, big = Math.max(p, q), first = Math.random() < .5;
    const s = pick(['A straight fence has a post leaning against it.', 'A straight rail has a support fixed to it.', 'A straight road has a lane joining it.', 'A straight shelf has a bracket meeting it.', 'The diagram shows two angles on a straight line.']);
    const a1 = `${kx(k)}°`, a2 = `(${e})°`;
    return W(`${s} Work out the size of the larger angle.`, big, [`${kx(k)} + ${e} = 180`, `${kx(k + m)} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = 180`, `${kx(k + m)} = ${180 - c}, so x = ${x}`, `The angles are ${p}° and ${q}°`, `The larger is ${big}°`],
      {suf: '°', fig: {fan: first ? [p, q] : [q, p], labs: first ? [a1, a2] : [a2, a1], x}});
  }});
T({id: 'an-5b', type: 5, needs: ['AN14'], areas: ['GA'], skel: 'regular-polygon-walk-backwards', ctx: 'leisure', style: 'aqa', cur: '', marks: 4, tw: ['back'],
  desc: 'something goes round a regular polygon: the turn or the inside angle gives the number of sides, then the distance round',
  gen: () => {
    const n = pick([5, 6, 8, 9, 10, 12, 18, 30, 36]), side = n > 12 ? ri(2, 9) : ri(2, 15), ext = 360 / n, inside = 180 - ext, turn = Math.random() < .5;
    const [who, verb] = pick([['A robot', 'drives'], ['A remote-control car', 'drives'], [nm(), 'walks'], ['A security guard', 'walks'], ['A model boat', 'sails'], ['A drone', 'flies']]);
    const q = turn ? `${who} ${verb} ${side} m in a straight line, then turns ${ext}° to the left. This is repeated until the start is reached again. How far is travelled altogether?`
      : `${who} ${verb} once round a path shaped like a regular polygon. Each side is ${side} m long and each inside angle is ${inside}°. How far is travelled altogether?`;
    return W(q, n * side, [...(turn ? [] : [`Outside angle: 180 − ${inside} = ${ext}`]), `Number of sides: 360 ÷ ${ext} = ${n}`, `${n} × ${side} = ${n * side}`], {suf: ' m'});
  }});
T({id: 'an-5c', type: 5, needs: ['AN16', 'AN8'], areas: ['GA'], skel: 'bearings-isosceles-journey', ctx: 'travel', style: 'edexcel', cur: '', marks: 4,
  desc: 'two places the same distance from a third: use the bearings and the equal sides to find an angle of the triangle',
  gen: () => {
    let p, q, ang; do { p = ri(10, 170); q = ri(p + 30, 340); ang = q - p; } while (ang > 150 || ang < 30 || ang % 2 || Math.abs(ang - 90) < 1);
    const base = (180 - ang) / 2, d = ri(2, 9), [o, a, b] = pick([['lighthouse', 'yacht', 'ferry'], ['tower', 'farm', 'school'], ['base camp', 'lake', 'hut'], ['airport', 'glider', 'helicopter'], ['harbour', 'red buoy', 'green buoy']]);
    return W(`A ${a} is on a bearing of ${anB(p)}° from ${/^a/.test(o) ? 'an' : 'a'} ${o}. A ${b} is on a bearing of ${anB(q)}° from the ${o}. Both are ${d} km from the ${o}. Work out the angle at the ${a} in the triangle joining all three.`, base,
      [`Angle at the ${o}: ${q} − ${p} = ${ang}`, `Two sides are ${d} km, so the triangle is isosceles`, `180 − ${ang} = ${180 - ang}`, `${180 - ang} ÷ 2 = ${base}`], {suf: '°'});
  }});
})();
// wp-batch-19-expressions-equations.js
(() => {
var xeV = v => `_${v}_`;
var xeSum = (a, v, b) => `${a === 1 ? '' : a}${xeV(v)} ${b < 0 ? '−' : '+'} ${Math.abs(b)}`;
T({id: 'xe-1a', type: 1, needs: ['AL1'], areas: ['LN'], skel: 'write-cost-of-n-items', ctx: 'shopping', style: 'plain', cur: '', marks: 1,
  desc: 'write an expression for the total of n equal items',
  gen: () => {
    const k = ri(3, 95), v = pick(['n', 'p', 'k', 't', 'm', 'b']);
    const [one, unit, many] = pick([['A ruler costs', 'cents', 'rulers'], ['One bus ticket costs', 'pence', 'bus tickets'], ['Each box holds', 'eggs', 'boxes'], ['Each table seats', 'people', 'tables'],
      ['A spider has', 'legs', 'spiders'], ['Each shelf holds', 'books', 'shelves'], ['One lap of the track is', 'metres', 'laps'], ['Each bag weighs', 'grams', 'bags']]);
    const ask = {cents: `the cost, in cents, of ${xeV(v)} ${many}`, pence: `the cost, in pence, of ${xeV(v)} ${many}`, eggs: `the number of eggs in ${xeV(v)} ${many}`, people: `the number of people ${xeV(v)} ${many} can seat`,
      legs: `the number of legs on ${xeV(v)} ${many}`, books: `the number of books on ${xeV(v)} ${many}`, metres: `the distance, in metres, of ${xeV(v)} ${many}`, grams: `the weight, in grams, of ${xeV(v)} ${many}`}[unit];
    const amount = unit === 'legs' ? 8 : k;
    return W(`${one} ${amount} ${unit}. Write an expression for ${ask}.`, `${amount}${v}`, [`${amount} lots of ${xeV(v)} is ${amount}${xeV(v)}`], {ex: true});
  }});
T({id: 'xe-2a', type: 2, needs: ['AL1'], areas: ['LN'], skel: 'write-add-subtract-share', ctx: 'people', style: 'cam', cur: '', marks: 1,
  desc: 'write an expression: more than, less than or shared equally',
  gen: () => {
    const k = ri(2, 30), v = pick(['n', 'x', 'y', 'a', 'h', 'd']), who = nm(), other = pick(NAMES.filter(x => x !== who)), kind = ri(0, 2), age = ri(2, 8);
    const V = xeV(v);
    if (kind === 0) {
      const [q, d] = pick([`${who} is ${V} years old. ${other} is ${age} years older than ${who}. Write an expression for ${other}'s age.`,
      `${who} has ${V} stickers and then gets ${k} more. Write an expression for the number of stickers ${who} has now.`,
      `A plant is ${V} cm tall. It grows another ${k} cm. Write an expression for its height, in centimetres.`].map((t, i) => [t, i ? k : age]));
      return W(q, `${v}+${d}`, [`${d} more than ${V} is ${V} + ${d}`], {ex: true, alts: [`${d}+${v}`]});
    }
    if (kind === 1) {
      const [q, d] = pick([[`A plank is ${V} cm long. ${who} cuts ${k} cm off it. Write an expression for the length left, in centimetres.`, k],
        [`A bus has ${V} people on it. ${k} people get off. Write an expression for the number of people still on the bus.`, k],
        [`${who} is ${V} years old. ${other} is ${age} years younger. Write an expression for ${other}'s age.`, age]]);
      return W(q, `${v}-${d}`, [`${d} less than ${V} is ${V} − ${d}`], {ex: true});
    }
    const m = ri(2, 12);
    return W(pick([`${V} sweets are shared equally between ${m} people. Write an expression for the number of sweets each person gets.`,
      `A ribbon ${V} cm long is cut into ${m} equal pieces. Write an expression for the length of one piece, in centimetres.`,
      `A bill of ${V} dollars is split equally between ${m} friends. Write an expression for the number of dollars each friend pays.`]), `${v}/${m}`, [`Shared into ${m} equal parts: ${v}/${m}`], {ex: true});
  }});
T({id: 'xe-2b', type: 2, needs: ['EQ2'], areas: ['LE'], skel: 'one-step-equation-from-context', ctx: 'measures', style: 'aqa', cur: '', marks: 2,
  desc: 'equal items with a known total weight or length: solve for one item',
  gen: () => {
    const n = ri(3, 12), w = ri(3, 25), v = pick(['w', 'm', 'x']), [things, unit, verb] = pick([['identical boxes', 'kg', 'weigh'], ['identical bricks', 'kg', 'weigh'], ['identical tins', 'kg', 'weigh'],
      ['identical poles laid end to end', 'm', 'measure'], ['identical panels side by side', 'm', 'measure'], ['identical parcels', 'kg', 'weigh']]);
    return W(`${n} ${things} ${verb} ${n * w} ${unit} altogether. Each one ${verb}s ${xeV(v)} ${unit}. Write an equation and solve it to find ${xeV(v)}.`, w,
      [`${n}${xeV(v)} = ${n * w}`, `Divide both sides by ${n}`, `${xeV(v)} = ${n * w} ÷ ${n} = ${w}`], {pre: `${v} = `});
  }});
T({id: 'xe-3a', type: 3, needs: ['EQ7', 'EQ3'], areas: ['LE'], skel: 'fixed-charge-plus-rate-solve', ctx: 'work', style: 'edexcel', cur: '£', marks: 3,
  desc: 'a fixed charge and a price per hour: the bill is known, find the hours',
  gen: () => {
    const f = 5 * ri(3, 14), r = pick([8, 12, 15, 18, 20, 25, 30, 35, 40]), h = ri(2, 9), t = f + r * h;
    const [who, fee, per] = pick([['A plumber', 'to call out', 'hour'], ['A boat hire shop', 'to book', 'hour'], ['An electrician', 'to visit', 'hour'], ['A DJ', 'for setting up', 'hour'], ['A climbing centre', 'for a group booking', 'hour'], ['A gardener', 'for tools', 'hour']]);
    return W(`${who} charges ${mon(f)} ${fee}, plus ${mon(r)} for each ${per}. The total bill is ${mon(t)}. Work out the number of hours.`, h,
      [`${f} + ${r}_h_ = ${t}`, `${r}_h_ = ${t} − ${f} = ${r * h}`, `_h_ = ${r * h} ÷ ${r} = ${h}`], {suf: ' hours'});
  }});
T({id: 'xe-3b', type: 3, needs: ['AL1', 'AL4'], areas: ['LN'], skel: 'perimeter-expression-collect', ctx: 'building', style: 'ocr', cur: '', marks: 3,
  desc: 'sides written with x: an expression for the perimeter, in its simplest form',
  gen: () => {
    const a = ri(1, 6), b = ri(1, 12), v = pick(['x', 'y', 'a', 'n']), V = xeV(v), tri = Math.random() < .5;
    const s = pick(['A garden', 'A flag', 'A sign', 'A field', 'A rug', 'A window']);
    if (tri) {
      const c = ri(1, 6), d = ri(1, 12), A = a + c + 1, B = b + d;
      return W(`${s} is a triangle with sides ${xeSum(a, v, b)}, ${xeSum(c, v, d)} and ${V}, all in metres. Write an expression for its perimeter in its simplest form.`, `${A}${v}+${B}`,
        [`${xeSum(a, v, b)} + ${xeSum(c, v, d)} + ${V}`, `= ${A}${V} + ${B}`], {ex: true, need: 'collect'});
    }
    const c = ri(1, 4), A = 2 * (a + c), B = 2 * b;
    return W(`${s} is a rectangle with length ${xeSum(a, v, b)} and width ${c === 1 ? '' : c}${V}, both in metres. Write an expression for its perimeter in its simplest form.`, `${A}${v}+${B}`,
      [`Two lengths and two widths: 2 × (${xeSum(a, v, b)}) + 2 × ${c === 1 ? '' : c}${V}`, `= ${A}${V} + ${B}`], {ex: true, need: 'collect', alts: [`2(${a + c}${v}+${b})`]});
  }});
T({id: 'xe-3c', type: 3, needs: ['EQ3'], areas: ['LE'], skel: 'find-the-mistake-two-step-equation', ctx: 'school', style: 'plain', cur: '', marks: 2, tw: ['error'],
  desc: 'someone solves a two-step equation wrongly: find the right answer',
  gen: () => {
    const a = ri(2, 9), x = ri(2, 12), b = ri(2, 30), c = a * x + b, v = pick(['x', 'y', 'n', 't']), V = xeV(v), who = nm(), kind = ri(0, 2);
    const bad = [`${a}${V} = ${c} + ${b} = ${c + b}`, `${V} = ${c} − ${a} − ${b} = ${c - a - b}`, `${V} + ${b} = ${c} − ${a}`][kind];
    const ask = pick([`${who} is solving ${a}${V} + ${b} = ${c} and writes: ${bad}. This is wrong. Solve the equation correctly.`,
      `Here is a line of ${who}'s working for ${a}${V} + ${b} = ${c}: ${bad}. ${who} has made a mistake. What should ${V} be?`,
      `To solve ${a}${V} + ${b} = ${c}, ${who} starts with ${bad}. Find the mistake, then give the correct value of ${V}.`]);
    return W(ask, x, [`Take ${b} from both sides first: ${a}${V} = ${c} − ${b} = ${a * x}`, `${V} = ${a * x} ÷ ${a} = ${x}`], {pre: `${v} = `});
  }});
T({id: 'xe-4a', type: 4, needs: ['EQ6', 'EQ7'], areas: ['LE'], skel: 'unknowns-both-sides-from-story', ctx: 'leisure', style: 'cam', cur: '', marks: 3,
  desc: 'two people have the same total of equal packs and loose items: find how many in a pack',
  gen: () => {
    const x = ri(4, 30), a = ri(4, 9), b = ri(2, a - 2), c = ri(1, 15), d = (a - b) * x + c, [A, B] = two(), V = xeV('n');
    const [pack, item] = pick([['bags', 'marbles'], ['boxes', 'pencils'], ['packets', 'stickers'], ['tubs', 'counters'], ['jars', 'beads'], ['albums', 'photos']]);
    return W(`Some ${pack} all hold the same number of ${item}. ${A} has ${a} ${pack} and ${c} loose ${item}. ${B} has ${b} ${pack} and ${d} loose ${item}. They have the same total. How many ${item} are in each one?`, x,
      [`${a}${V} + ${c} = ${b}${V} + ${d}`, `${a - b}${V} = ${d} − ${c} = ${d - c}`, `${V} = ${d - c} ÷ ${a - b} = ${x}`], {});
  }});
T({id: 'xe-4b', type: 4, needs: ['BR2', 'AL4'], areas: ['LB', 'LN'], skel: 'tickets-expand-and-collect', ctx: 'leisure', style: 'aqa', cur: '', marks: 3,
  desc: 'prices written with x, several of each: expand the brackets and simplify the total',
  gen: () => {
    const m = ri(2, 6), n = ri(2, 6), k = ri(2, 9), V = xeV('x'), less = Math.random() < .5;
    const [place, big, small] = pick([['a cinema', 'adults', 'children'], ['a zoo', 'adults', 'children'], ['a theatre', 'adults', 'students'], ['a museum', 'adults', 'seniors'], ['a fun fair', 'riders', 'watchers'], ['a swimming pool', 'adults', 'children']]);
    const one = {adults: 'an adult', children: 'a child', students: 'a student', seniors: 'a senior', riders: 'a rider', watchers: 'a watcher'};
    const A = m + n, B = less ? -m * k : n * k, e = `${A}x${B < 0 ? '-' : '+'}${Math.abs(B)}`;
    const prices = less ? `A ticket for ${one[big]} costs ${V} dollars. A ticket for ${one[small]} costs ${V} − ${k} dollars.` : `A ticket for ${one[small]} costs ${V} dollars. A ticket for ${one[big]} costs ${V} + ${k} dollars.`;
    return W(`At ${place}, ${prices.replace(/^A/, 'a')} Write a simplified expression for the total cost of ${n} ${big} and ${m} ${small}.`, e,
      [less ? `${n}${V} + ${m}(${V} − ${k})` : `${n}(${V} + ${k}) + ${m}${V}`, less ? `= ${n}${V} + ${m}${V} − ${m * k}` : `= ${n}${V} + ${n * k} + ${m}${V}`, `= ${A}${V} ${B < 0 ? '−' : '+'} ${Math.abs(B)}`], {ex: true, need: 'expand'});
  }});
T({id: 'xe-5a', type: 5, needs: ['EQ7', 'EQ5'], areas: ['LE'], skel: 'perimeter-backwards-to-area', ctx: 'building', style: 'edexcel', cur: '', marks: 5, tw: ['back'],
  desc: 'a rectangle: how much longer than wide, and the perimeter, lead to the area',
  gen: () => {
    let w, d; do { w = ri(3, 12); d = ri(2, 15); } while (w + d > 25);
    const p = 4 * w + 2 * d, l = w + d, V = xeV('w'), times = Math.random() < .35, k = ri(2, 4), w2 = ri(3, 12), p2 = 2 * w2 * (k + 1);
    const s = pick(['A rectangular vegetable plot', 'A rectangular pool', 'A rectangular classroom', 'A rectangular lawn', 'A rectangular stage']);
    if (times) return W(`${s} is ${k} times as long as it is wide. Its perimeter is ${p2} m. Work out its area, in square metres.`, k * w2 * w2,
      [`2(${k}${V} + ${V}) = ${p2}`, `${2 * (k + 1)}${V} = ${p2}, so ${V} = ${w2}`, `Length ${k} × ${w2} = ${k * w2}`, `Area ${k * w2} × ${w2} = ${k * w2 * w2}`], {});
    return W(`${s} is ${d} m longer than it is wide. Its perimeter is ${p} m. Work out its area, in square metres.`, l * w,
      [`2(${V} + ${V} + ${d}) = ${p}`, `4${V} + ${2 * d} = ${p}`, `4${V} = ${p - 2 * d}, so ${V} = ${w}`, `Length ${w} + ${d} = ${l}`, `Area ${l} × ${w} = ${l * w}`], {});
  }});
T({id: 'xe-5b', type: 5, needs: ['EQ10'], areas: ['LE'], skel: 'two-orders-simultaneous', ctx: 'food', style: 'cam', cur: '$', marks: 4,
  desc: 'two orders of the same two things with their totals: find one price',
  gen: () => {
    let x, y, a, b, c, d; do { x = ri(2, 9); y = ri(1, 8); a = ri(2, 5); b = ri(1, 3); c = ri(1, 4); d = ri(2, 5); } while (x === y || a * d === b * c || a * d - b * c < 0 || b === d && a === c);
    const t1 = a * x + b * y, t2 = c * x + d * y, [p, q, one] = pick([['coffees', 'muffins', 'coffee'], ['pizzas', 'drinks', 'pizza'], ['burgers', 'salads', 'burger'], ['pies', 'juices', 'pie'], ['wraps', 'smoothies', 'wrap'], ['sandwiches', 'cakes', 'sandwich']]);
    const it = (n, w) => `${n} ${n === 1 ? (w === 'sandwiches' ? 'sandwich' : w === 'smoothies' ? 'smoothie' : w === 'pies' ? 'pie' : w.slice(0, -1)) : w}`, X = xeV('x'), Y = xeV('y'), cx = v => (v === 1 ? '' : v);
    return W(`${it(a, p)} and ${it(b, q)} cost ${mon(t1, '$')}. ${it(c, p)} and ${it(d, q)} cost ${mon(t2, '$')}. Find the cost of one ${one}.`, x,
      [`${cx(a)}${X} + ${cx(b)}${Y} = ${t1} and ${cx(c)}${X} + ${cx(d)}${Y} = ${t2}`, `Multiply the first by ${d} and the second by ${b}: ${a * d}${X} + ${b * d}${Y} = ${t1 * d}, ${b * c}${X} + ${b * d}${Y} = ${t2 * b}`,
        `Take away: ${cx(a * d - b * c)}${X} = ${t1 * d - t2 * b}`, `${X} = ${x}`], {pre: '$'});
  }});
T({id: 'xe-5c', type: 5, needs: ['EQ7', 'EQ3', 'AL4'], areas: ['LE', 'LN'], skel: 'consecutive-numbers-backwards', ctx: 'school', style: 'ocr', cur: '', marks: 3, tw: ['back'],
  desc: 'three consecutive whole, even or odd numbers with a known total: find the largest or smallest',
  gen: () => {
    const kind = pick(['whole', 'even', 'odd']), step = kind === 'whole' ? 1 : 2, first = kind === 'whole' ? ri(8, 90) : kind === 'even' ? 2 * ri(4, 45) : 2 * ri(4, 45) + 1;
    const total = 3 * first + 3 * step, big = Math.random() < .5, ans = big ? first + 2 * step : first, V = xeV('n');
    const s = pick(['', `${nm()} is thinking of numbers. `, 'A puzzle says: ', `${nm()} writes a list. `, 'On a quiz card: ']);
    return W(`${s}Three consecutive ${kind === 'whole' ? 'whole' : kind} numbers add up to ${total}. Find the ${big ? 'largest' : 'smallest'} of the three.`, ans,
      [`Call them ${V}, ${V} + ${step} and ${V} + ${2 * step}`, `3${V} + ${3 * step} = ${total}`, `3${V} = ${total - 3 * step}, so ${V} = ${first}`, ...(big ? [`Largest: ${first} + ${2 * step} = ${ans}`] : [`Smallest: ${ans}`])], {});
  }});
T({id: 'xe-4c', type: 4, needs: ['AL1', 'AL2', 'EQ7'], areas: ['LN', 'LE'], skel: 'hire-expression-substitute-solve', ctx: 'work', style: 'cam', cur: '$', marks: 5, hub: 'core', tw: ['back'],
  desc: 'hire with a fixed fee and a daily price: write the expression, work out a cost, then find the number of days',
  gen: () => {
    const f = 5 * ri(2, 12), r = pick([6, 8, 9, 12, 15, 20, 25]), n = ri(3, 9); let m; do { m = ri(4, 12); } while (m === n);
    const [shop, thing] = pick([['A hire shop', 'a floor sander'], ['A bike shop', 'a bike'], ['A garden centre', 'a lawnmower'], ['A sports shop', 'a kayak'], ['A music shop', 'a keyboard'], ['A camping shop', 'a tent']]);
    return P(`${shop} hires out ${thing}. It charges a fee of ${mon(f, '$')}, plus ${mon(r, '$')} for each day.`, [
      W(`Write an expression for the cost, in dollars, of hiring for ${xeV('d')} days.`, `${r}d+${f}`, [`${r} for each of ${xeV('d')} days, plus ${f}: ${r}${xeV('d')} + ${f}`], {ex: true, alts: [`${f}+${r}d`], marks: 2}),
      W(`Work out the cost, in dollars, of hiring for ${n} days.`, r * n + f, [`${r} × ${n} = ${r * n}`, `${r * n} + ${f} = ${r * n + f}`], {pre: '$', marks: 1}),
      W(`A customer pays ${mon(r * m + f, '$')}. Work out the number of days.`, m, [`${r}${xeV('d')} + ${f} = ${r * m + f}`, `${r}${xeV('d')} = ${r * m}`, `${r * m} ÷ ${r} = ${m}`], {marks: 2})]);
  }});
})();
// wp-batch-20-sequences.js
(() => {
var sqF = {L: [2, 1, 'tiles'], cross: [4, 1, 'tiles'], T: [3, 1, 'tiles'], rect: [2, 2, 'tiles'], H: [1, 6, 'tiles'], rows: [2, 2, 'counters'], V: [2, 1, 'dots'], dcross: [4, 1, 'dots'],
  squares: [3, 1, 'matchsticks'], wall: [3, 0, 'bricks'], sep: [4, 0, 'lolly sticks'], fence: [4, 2, 'pieces of fence'], diag: [4, 1, 'straws'], ladder2: [5, 2, 'matchsticks']};
var sqPick = () => { const id = pick(Object.keys(sqF)), [a, b, w] = sqF[id]; return {id, a, b, w}; };
var sqNth = (a, b) => `${a === 1 ? '' : a}_n_${b ? (b < 0 ? ' − ' : ' + ') + Math.abs(b) : ''}`;
var sqAns = (a, b) => `${a === 1 ? '' : a}n${b ? (b < 0 ? '-' : '+') + Math.abs(b) : ''}`;
var sqOrd = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
T({id: 'sq-1a', type: 1, needs: ['SQ2'], areas: ['LQ'], skel: 'adds-the-same-next-term', ctx: 'leisure', style: 'plain', cur: '', marks: 1,
  desc: 'numbers that go up or down by the same amount: the next one (the rule is pointed out)',
  gen: () => {
    const [start, ask, way] = pick([['The numbers of seats in the first four rows of a theatre are', 'How many seats are in the fifth row?', 0], ['The heights of a plant, in cm, on four Mondays are', 'What is its height on the fifth Monday?', 1],
      ['The numbers of tins in four layers of a stack are', 'How many tins are in the fifth layer?', 0], ['The numbers of pages Sam has left to read on four evenings are', 'How many pages are left on the fifth evening?', -1],
      ['The house numbers on one side of a street are', 'What is the next house number?', 0], ['The numbers of points in four levels of a game are', 'How many points are in the fifth level?', 1]]);
    const d = ri(2, 12), up = way ? way > 0 : Math.random() < .6, a = up ? ri(3, 60) : ri(4 * d + 3, 120), t = [0, 1, 2, 3].map(i => a + (up ? i : -i) * d), x = a + (up ? 4 : -4) * d;
    return W(`${start} ${t.join(', ')}. The numbers ${up ? 'go up' : 'go down'} by the same amount each time. ${ask}`, x, [`The numbers ${up ? 'go up' : 'go down'} in ${d}s`, `${t[3]} ${up ? '+' : '−'} ${d} = ${x}`], {});
  }});
T({id: 'sq-2a', type: 2, needs: ['SQ1'], areas: ['LQ'], skel: 'pattern-pictures-later-pattern', ctx: 'school', style: 'cam', cur: '', marks: 2,
  desc: 'pictures of the first patterns: how many pieces in a later one',
  gen: () => {
    const F = sqPick(), from = pick([1, 1, 2]), ns = [from, from + 1, from + 2], n = ri(from + 3, from + 5), c = k => F.a * k + F.b, more = Math.random() < .35, first = c(ns[0]);
    const q = more ? `How many more ${F.w} are in Pattern ${n} than in Pattern ${ns[2]}?` : pick([`How many ${F.w} are in Pattern ${n}?`, `Work out the number of ${F.w} needed for Pattern ${n}.`]);
    return W(`Here are Patterns ${ns[0]}, ${ns[1]} and ${ns[2]}. ${q}`, more ? c(n) - c(ns[2]) : c(n),
      [`Each pattern has ${F.a} more: ${first}, ${c(ns[1])}, ${c(ns[2])}`, `Pattern ${n} has ${c(n)}`, ...(more ? [`${c(n)} − ${c(ns[2])} = ${c(n) - c(ns[2])}`] : [])], {fig: {pats: F.id, ns}});
  }});
T({id: 'sq-2b', type: 2, needs: ['SQ5'], areas: ['LQ'], skel: 'use-nth-term-in-context', ctx: 'food', style: 'aqa', cur: '', marks: 2,
  desc: 'the nth term is given: work out a later term',
  gen: () => {
    const a = ri(2, 9), b = ri(1, 12), n = ri(9, 40);
    const s = pick([`The number of chairs round a row of _n_ tables is ${sqNth(a, b)}. How many chairs go round ${n} tables?`, `The number of posts in a fence with _n_ panels is ${sqNth(a, b)}. How many posts are in a fence with ${n} panels?`,
      `The number of beads in the ${'_n_'}th necklace of a set is ${sqNth(a, b)}. How many beads are in the ${sqOrd(n)} necklace?`, `The number of tiles in Pattern _n_ is ${sqNth(a, b)}. Work out the number of tiles in Pattern ${n}.`,
      `The _n_th term of a sequence is ${sqNth(a, b)}. Work out the ${sqOrd(n)} term.`]);
    return W(s, a * n + b, [`Put _n_ = ${n}: ${a} × ${n} + ${b}`, `= ${a * n} + ${b} = ${a * n + b}`], {});
  }});
T({id: 'sq-3a', type: 3, needs: ['SQ6'], areas: ['LQ'], skel: 'nth-term-from-patterns', ctx: 'building', style: 'edexcel', cur: '', marks: 2,
  desc: 'pictures of the first patterns: an expression for the number of pieces in Pattern n',
  gen: () => {
    const F = sqPick(), c = k => F.a * k + F.b, ns = pick([[1, 2, 3], [1, 2, 3, 4], [2, 3, 4]]), shown = ns.map(c);
    const q = pick([`Write an expression, in terms of _n_, for the number of ${F.w} in Pattern _n_.`, `Find an expression for the number of ${F.w} in the _n_th pattern.`, `How many ${F.w} are in Pattern _n_? Give your answer in terms of _n_.`,
      `Write down an expression for the number of ${F.w} needed to make Pattern _n_.`, `${nm()} wants to know how many ${F.w} Pattern _n_ needs. Write an expression in terms of _n_.`]);
    return W(`Here are Patterns ${ns.slice(0, -1).join(', ')} and ${ns[ns.length - 1]}. ${q}`, sqAns(F.a, F.b), [`The numbers are ${shown.join(', ')}: they go up in ${F.a}s`, `${F.a}_n_ gives ${ns.map(k => F.a * k).join(', ')}: ${F.b ? `add ${F.b}` : 'nothing to add'}`, sqNth(F.a, F.b)],
      {ex: true, fig: {pats: F.id, ns}});
  }});
T({id: 'sq-3b', type: 3, needs: ['SQ6', 'SQ5'], areas: ['LQ'], skel: 'find-rule-then-later-term', ctx: 'money', style: 'ocr', cur: '£', marks: 3,
  desc: 'savings that grow by the same amount each week: how much in a much later week',
  gen: () => {
    const a = ri(8, 60), d = ri(2, 9), n = ri(10, 30), who = nm(), t = [0, 1, 2].map(i => mon(a + i * d)), x = a + (n - 1) * d;
    const s = pick([[`A school shop has sold ${t[0]} of badges after day 1, ${t[1]} after day 2 and ${t[2]} after day 3, the same amount more each day. What is the total after day ${n}?`],
      [`${who} raises money on a sponsored reading challenge: ${t[0]} for 1 book, ${t[1]} for 2 books and ${t[2]} for 3 books, going up in the same way. How much is raised for ${n} books?`],
      [`${who} is saving. After week 1 there is ${t[0]} in the jar, after week 2 ${t[1]} and after week 3 ${t[2]}. The pattern carries on. How much is in the jar after week ${n}?`],
      [`A club's fund holds ${t[0]} after month 1, ${t[1]} after month 2 and ${t[2]} after month 3. It keeps growing in the same way. How much does it hold after month ${n}?`],
      [`A taxi driver's tin of tips holds ${t[0]} on day 1, ${t[1]} on day 2 and ${t[2]} on day 3. The pattern carries on. How much is in the tin on day ${n}?`]])[0];
    return W(s, x, [`It goes up by ${mon(d)} each time`, `From the 1st to the ${sqOrd(n)} there are ${n - 1} steps: ${n - 1} × ${d} = ${(n - 1) * d}`, `${a} + ${(n - 1) * d} = ${x}`], {pre: '£'});
  }});
T({id: 'sq-3c', type: 3, needs: ['SQ7'], areas: ['LQ'], skel: 'triangle-or-square-stack-total', ctx: 'shopping', style: 'plain', cur: '', marks: 2,
  desc: 'a stack in rows 1, 2, 3 … or square layers: the total in a stack of n',
  gen: () => {
    const sq = Math.random() < .4, thing = pick(['cans', 'logs', 'boxes', 'oranges', 'bricks', 'cups']), n = sq ? ri(4, 6) : ri(6, 20);
    if (sq) { const rows = Array.from({length: n}, (_, i) => (i + 1) ** 2), tot = rows.reduce((s, v) => s + v, 0);
      return W(`A pyramid of ${thing} has square layers. The top layer has 1, the next has 4, the next has 9, and so on. How many ${thing} are in a pyramid with ${n} layers?`, tot, [`The layers are the square numbers: ${rows.join(', ')}`, `${rows.join(' + ')} = ${tot}`], {}); }
    const rows = Array.from({length: n}, (_, i) => i + 1), tot = n * (n + 1) / 2;
    return W(`${pick(['A shop', nm(), 'A worker', 'A class'])} makes a stack of ${thing}. The top row has 1, the next row has 2, the next has 3, and so on. How many ${thing} are in a stack with ${n} rows?`, tot, [`Add the numbers from 1 to ${n}`, `${rows.join(' + ')} = ${tot}`], {});
  }});
T({id: 'sq-4a', type: 4, needs: ['SQ8'], areas: ['LQ'], skel: 'which-pattern-has-this-many', ctx: 'school', style: 'cam', cur: '', marks: 3, tw: ['back'],
  desc: 'pictures of the first patterns and a number of pieces: which pattern is it',
  gen: () => {
    const F = sqPick(), n = ri(12, 40), N = F.a * n + F.b;
    const q = pick([`One pattern uses exactly ${N} ${F.w}. Which pattern number is it?`, `Pattern _k_ has ${N} ${F.w}. Work out the value of _k_.`, `${nm()} makes one of these patterns with ${N} ${F.w}, using them all. Work out its pattern number.`]);
    return W(`Here are Patterns 1, 2 and 3. ${q}`, n, [`Pattern _n_ has ${sqNth(F.a, F.b)}`, `${sqNth(F.a, F.b)} = ${N}`, `${F.a === 1 ? '' : `${F.a}_n_ = ${N - F.b}, so `}_n_ = ${n}`], {fig: {pats: F.id, ns: [1, 2, 3]}});
  }});
T({id: 'sq-4b', type: 4, needs: ['SQ8'], areas: ['LQ'], skel: 'largest-pattern-from-a-supply', ctx: 'building', style: 'aqa', cur: '', marks: 4, tw: ['interpret'],
  desc: 'a supply of pieces: the largest pattern that can be made, and how many are left over',
  gen: () => {
    let F, n, r; do { F = sqPick(); n = ri(10, 30); r = ri(1, 4); } while (r >= F.a);
    const N = F.a * n + F.b + r, who = nm(), left = Math.random() < .5;
    return W(`Here are Patterns 1, 2 and 3. ${who} has ${N} ${F.w} and makes the largest single pattern possible. ${left ? `How many ${F.w} are left over?` : 'What is its pattern number?'}`, left ? r : n,
      [`Pattern _n_ uses ${sqNth(F.a, F.b)}`, `Pattern ${n} uses ${F.a * n + F.b}, Pattern ${n + 1} uses ${F.a * (n + 1) + F.b}`, left ? `${N} − ${F.a * n + F.b} = ${r} left over` : `The largest is Pattern ${n}`], {fig: {pats: F.id, ns: [1, 2, 3]}});
  }});
T({id: 'sq-5a', type: 5, needs: ['SQ6', 'SQ5'], areas: ['LQ'], skel: 'two-terms-far-apart-find-another', ctx: 'measures', style: 'edexcel', cur: '', marks: 4, tw: ['back'],
  desc: 'two terms that are not next to each other: find a later term',
  gen: () => {
    const p = ri(2, 6), q = p + ri(3, 5), d = ri(3, 9), a = ri(1, 15), m = ri(15, 30);
    const t = k => a + (k - 1) * d;
    const s = pick([`The ${sqOrd(p)} term of a sequence is ${t(p)} and the ${sqOrd(q)} term is ${t(q)}. The sequence goes up by the same amount each time. Work out the ${sqOrd(m)} term.`,
      `In a sequence that goes up in equal steps, term ${p} is ${t(p)} and term ${q} is ${t(q)}. What is term ${m}?`,
      `A theatre has the same number of extra seats in each row as you go back. Row ${p} has ${t(p)} seats and row ${q} has ${t(q)}. How many seats are in row ${m}?`]);
    return W(s, t(m), [`${t(q)} − ${t(p)} = ${t(q) - t(p)}, over ${q - p} steps`, `${t(q) - t(p)} ÷ ${q - p} = ${d} each step`, `${t(q)} + ${m - q} × ${d} = ${t(m)}`], {});
  }});
T({id: 'sq-5b', type: 5, needs: ['SQ7'], areas: ['LQ'], skel: 'add-the-two-before-backwards', ctx: 'nature', style: 'cam', cur: '', marks: 3, tw: ['back'],
  desc: 'each term is the sum of the two before: work back to the first term',
  gen: () => {
    const a = ri(1, 15), b = ri(1, 15), s = [a, b]; while (s.length < 6) s.push(s[s.length - 1] + s[s.length - 2]);
    const k = pick([3, 4]), shown = [s[k - 1], s[k]], first = Math.random() < .6;
    const intro = pick(['In this sequence, each term after the second is the sum of the two terms before it.', `${nm()} makes a sequence. From the third number on, each number is the two before it added together.`, 'Each term of a sequence, from the third onwards, is found by adding the previous two terms.']);
    const work = []; for (let i = k; i >= 2; i--) work.push(`Term ${i - 1}: ${s[i]} − ${s[i - 1]} = ${s[i - 2]}`);
    return W(`${intro} The ${sqOrd(k)} term is ${shown[0]} and the ${sqOrd(k + 1)} term is ${shown[1]}. Work out the ${first ? '1st' : '2nd'} term.`, first ? a : b, ['Work backwards: the term before is the difference', ...work, `The ${first ? '1st' : '2nd'} term is ${first ? a : b}`], {neg: true});
  }});
T({id: 'sq-4c', type: 4, needs: ['SQ1', 'SQ6', 'SQ8'], areas: ['LQ'], skel: 'patterns-count-nth-then-which', ctx: 'school', style: 'cam', cur: '', marks: 5, hub: 'core', tw: ['back'],
  desc: 'patterns in three parts: the next pattern, the nth term, then which pattern has a given number',
  gen: () => {
    const F = sqPick(), c = k => F.a * k + F.b, n = ri(15, 40), N = c(n);
    return P('Here are Patterns 1, 2 and 3.', [
      W(`How many ${F.w} are in Pattern 4?`, c(4), [`${c(3)} + ${F.a} = ${c(4)}`], {marks: 1}),
      W(`Write an expression, in terms of _n_, for the number of ${F.w} in Pattern _n_.`, sqAns(F.a, F.b), [`Goes up in ${F.a}s`, sqNth(F.a, F.b)], {ex: true, marks: 2}),
      W(`Which pattern uses exactly ${N} ${F.w}?`, n, [`${sqNth(F.a, F.b)} = ${N}`, `${F.a === 1 ? '' : `${F.a}_n_ = ${N - F.b}, so `}_n_ = ${n}`], {marks: 2})], {fig: {pats: F.id, ns: [1, 2, 3]}});
  }});
})();
// wp-batch-21-line-graphs.js
(() => {
var lgL = (sx, sy, j, k) => { const n = Math.min(8, Math.floor((10 - j) / k)); return {sx, sy, n, c: j * sy, m: k * sy / sx, at: i => j * sy + i * k * sy}; };
var lgFig = (xl, yl, L, lab) => ({graph: {x: [0, L.n * L.sx], y: [0, L.at(L.n)], sx: L.sx, sy: L.sy, xl, yl, lines: [{pts: [[0, L.c], [L.n * L.sx, L.at(L.n)]], ...(lab ? {lab} : {})}]}});
var lgTaxi = () => { let L; do { L = lgL(pick([1, 2, 5]), pick([2, 5, 10]), ri(1, 3), 1); } while (!Number.isInteger(L.m * 2) || L.m < 1 || L.m > 10); return L; };
var lgTank = () => { let L; do { L = lgL(pick([1, 2, 5]), pick([5, 10, 20]), ri(1, 4), 1); } while (!Number.isInteger(L.m)); return L; };
var lgHire = [['a taxi journey', 'Distance (km)', 'km', 'journey'], ['a motorbike taxi ride', 'Distance (km)', 'km', 'ride'], ['a delivery by van', 'Distance (km)', 'km', 'delivery'], ['a water taxi trip', 'Distance (km)', 'km', 'trip'], ['a ride in a horse and cart', 'Distance (km)', 'km', 'ride'], ['a parcel sent by courier', 'Distance (km)', 'km', 'delivery'], ['a ride in a minicab', 'Distance (km)', 'km', 'ride'], ['a tuk-tuk ride', 'Distance (km)', 'km', 'ride'], ['a tow truck call-out', 'Distance (km)', 'km', 'call-out']];
T({id: 'lg-1a', type: 1, needs: ['RG4'], areas: ['LR'], skel: 'read-cost-from-graph', ctx: 'travel', style: 'plain', cur: '$', marks: 1,
  desc: 'read the cost of a journey or a hire from its graph',
  gen: () => {
    const L = lgTaxi(), i = ri(1, L.n - 1), x = i * L.sx;
    if (Math.random() < .6) { const [what, xl, , noun] = pick(lgHire);
      return W(`The graph shows the cost, in dollars ($), of ${what}. Use the graph to find the cost of a ${noun} of ${x} km.`, L.at(i), [`Go up from ${x} km to the line, then across: $${L.at(i)}`], {pre: '$', fig: lgFig(xl, 'Cost ($)', L)}); }
    const [thing] = pick([['a bike'], ['a kayak'], ['a paddle board'], ['a pedal boat']]);
    return W(`The graph shows the cost, in dollars ($), of hiring ${thing}. Use the graph to find the cost of hiring it for ${x} hours.`, L.at(i), [`Go up from ${x} hours to the line, then across: $${L.at(i)}`], {pre: '$', fig: lgFig('Time (hours)', 'Cost ($)', L)});
  }});
T({id: 'lg-2a', type: 2, needs: ['RG4'], areas: ['LR'], skel: 'graph-fixed-charge-or-read-back', ctx: 'travel', style: 'cam', cur: '$', marks: 2,
  desc: 'a taxi graph: the charge before any distance, or the distance for a given cost',
  gen: () => {
    const L = lgTaxi(), i = ri(1, L.n - 1), fixed = Math.random() < .45, [what, xl, , noun] = pick(lgHire), y = L.at(i), x = i * L.sx;
    return fixed ? W(`The graph shows the cost, in dollars ($), of ${what}. There is a fixed charge before any distance is travelled. Write down the fixed charge.`, L.c, [`At 0 km the line is at $${L.c}`], {pre: '$', fig: lgFig(xl, 'Cost ($)', L)})
      : W(`The graph shows the cost, in dollars ($), of ${what}. A ${noun} costs $${y}. How far is it?`, x, [`Go across from $${y} to the line, then down: ${x} km`], {suf: ' km', fig: lgFig(xl, 'Cost ($)', L)});
  }});
T({id: 'lg-2b', type: 2, needs: ['RG4'], areas: ['LR'], skel: 'tank-graph-time-or-amount', ctx: 'measures', style: 'edexcel', cur: '', marks: 2,
  desc: 'a tank that already holds some water is filled: read the time to reach an amount, or the water added',
  gen: () => {
    const L = lgTank(), i = ri(2, L.n), back = Math.random() < .5, V = L.at(i), t = i * L.sx;
    const s = pick(['A water tank', 'A fish pond', 'A paddling pool', 'A water trough', 'A rain barrel', 'A hot tub']);
    return back ? W(`${s} is being filled with a hose. The graph shows the water in it. After how many minutes does it hold ${V} litres?`, t, [`Go across from ${V} to the line, then down: ${t}`], {suf: ' minutes', fig: lgFig('Time (minutes)', 'Water (litres)', L)})
      : W(`${s} is being filled with a hose. The graph shows the water in it. How much water is added in the first ${t} minutes?`, V - L.c, [`At the start: ${L.c} litres. After ${t} minutes: ${V} litres`, `${V} − ${L.c} = ${V - L.c}`], {suf: ' litres', fig: lgFig('Time (minutes)', 'Water (litres)', L)});
  }});
T({id: 'lg-3a', type: 3, needs: ['RG4', 'GR4'], areas: ['LR', 'LG'], skel: 'graph-cost-for-each-km', ctx: 'travel', style: 'aqa', cur: '£', marks: 3,
  desc: 'a taxi graph: the cost for each kilometre, on top of the fixed charge',
  gen: () => {
    const L = lgTaxi(), x = L.n * L.sx, y = L.at(L.n), [what, xl] = pick(lgHire);
    return W(`The graph shows the cost in pounds (£) of ${what}. There is a fixed charge, then a charge for each kilometre. Work out the charge for each kilometre.`, L.m,
      [`Fixed charge (at 0 km): £${L.c}`, `Cost of ${x} km on top of that: ${y} − ${L.c} = ${y - L.c}`, `${y - L.c} ÷ ${x} = ${L.m}, so £${mon(L.m).slice(1)} for each kilometre`], {pre: '£', fig: lgFig(xl, 'Cost (£)', L)});
  }});
T({id: 'lg-3b', type: 3, needs: ['RG3', 'GR4'], areas: ['LR', 'LG'], skel: 'tank-graph-rate', ctx: 'science', style: 'ocr', cur: '', marks: 3,
  desc: 'water in a container that did not start empty: how fast it is filling',
  gen: () => {
    const L = lgTank(), x = L.n * L.sx, y = L.at(L.n), s = pick(['a water tank', 'a fish pond', 'a paddling pool', 'a water trough', 'a rain barrel', 'a tank at a fire station', 'a fish tank', 'a water butt in a garden', 'a tank on a farm']);
    return W(`The graph shows the water in ${s} while it is being filled. Work out how many litres go in each minute.`, L.m,
      [`At the start: ${L.c} litres. After ${x} minutes: ${y} litres`, `${y} − ${L.c} = ${y - L.c}`, `${y - L.c} ÷ ${x} = ${L.m}`], {suf: ' litres', fig: lgFig('Time (minutes)', 'Water (litres)', L)});
  }});
T({id: 'lg-3c', type: 3, needs: ['RG3'], areas: ['LR'], skel: 'distance-time-speed-per-hour', ctx: 'sport', style: 'plain', cur: '', marks: 3, tw: ['convert'],
  desc: 'distance against minutes: the speed in kilometres per hour',
  gen: () => {
    let sx, sy, k, n, v; do { sx = pick([2, 3, 4, 5, 6, 10, 12, 15, 20, 30]); sy = pick([1, 2, 4, 5, 10]); k = pick([1, 2]); n = ri(4, Math.min(8, 10 / k)); v = k * sy * 60 / sx; } while (v < 4 || v > 120 || !Number.isInteger(v));
    const who = v <= 8 ? pick(['a walker', 'a hiker']) : v <= 16 ? pick(['a runner', 'a canoeist']) : v <= 32 ? pick(['a cyclist', 'a skier']) : v <= 60 ? pick(['a car', 'a bus']) : pick(['a car', 'a train']);
    const x = n * sx, y = n * k * sy;
    return W(`The graph shows the journey of ${who} travelling at a steady speed. Work out the speed in kilometres per hour (km/h).`, v,
      [`${y} km in ${x} minutes`, `In 1 square across, ${sx} minutes, the distance is ${k * sy} km`, `${60 / sx} lots of ${sx} minutes make an hour: ${60 / sx} × ${k * sy} = ${v}`], {fig: {graph: {x: [0, x], y: [0, y], sx, sy, xl: 'Time (minutes)', yl: 'Distance (km)', lines: [{pts: [[0, 0], [x, y]]}]}}});
  }});
T({id: 'lg-4a', type: 4, needs: ['RG4', 'GR4'], areas: ['LR', 'LG'], skel: 'graph-cost-beyond-the-grid', ctx: 'travel', style: 'edexcel', cur: '£', marks: 4,
  desc: 'a journey too long for the graph: find the rule and use it',
  gen: () => {
    const L = lgTaxi(), x = L.n * L.sx, y = L.at(L.n), far = Math.ceil(x * pick([2, 3, 4]) / 10) * 10 + pick([0, 10, 20]), cost = L.c + L.m * far, [what, xl, , noun] = pick(lgHire);
    return W(`The graph shows the cost in pounds (£) of ${what}. The charge carries on in the same way. Work out the cost of a ${noun} of ${far} km.`, cost,
      [`Fixed charge: £${L.c}`, `Each km: (${y} − ${L.c}) ÷ ${x} = £${mon(L.m).slice(1)}`, `${far} × ${L.m} = ${far * L.m}`, `${L.c} + ${far * L.m} = ${cost}`], {pre: '£', fig: lgFig(xl, 'Cost (£)', L)});
  }});
T({id: 'lg-4b', type: 4, needs: ['RG4'], areas: ['LR'], skel: 'two-plans-on-one-graph', ctx: 'money', style: 'cam', cur: '$', marks: 4,
  desc: 'two price plans on one graph: which is cheaper for a given use and by how much, or where they cost the same',
  gen: () => {
    let sy, jA, jB, kA, kB, cross, n; do { sy = pick([2, 5]); jA = ri(0, 2); jB = ri(3, 5); kA = 2; kB = 1; cross = jB - jA; n = Math.min(8, Math.floor((10 - jA) / kA), 10 - jB); } while (cross < 1 || cross >= n);
    const [what, xl, unit, sx] = pick([['two phone plans', 'Calls (minutes)', 'minutes', 50], ['two gym plans', 'Visits', 'visits', 2], ['two car park tickets', 'Time (hours)', 'hours', 1], ['two streaming plans', 'Films', 'films', 2], ['two printing services', 'Posters', 'posters', 10]]);
    const at = (j, k, i) => (j + k * i) * sy, line = (j, k, lab) => ({pts: [[0, j * sy], [n * sx, at(j, k, n)]], lab});
    const fig = {graph: {x: [0, n * sx], y: [0, Math.max(at(jA, kA, n), at(jB, kB, n))], sx, sy, xl, yl: 'Cost ($)', lines: [line(jA, kA, 'A'), line(jB, kB, 'B')]}};
    if (Math.random() < .35) return W(`The graph shows the costs, in dollars ($), of ${what}, A and B. For how many ${unit} do the two cost the same?`, cross * sx,
      [`The lines cross at ${cross * sx} ${unit}, where both cost $${at(jA, kA, cross)}`], {fig});
    let i; do { i = ri(1, n); } while (i === cross);
    const a = at(jA, kA, i), b = at(jB, kB, i);
    return W(`The graph shows the costs, in dollars ($), of ${what}, A and B. For ${i * sx} ${unit}, which is cheaper, and how much is saved by choosing it?`, Math.abs(a - b),
      [`A costs $${a}, B costs $${b}`, `${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}`, `${a < b ? 'A' : 'B'} is cheaper`], {pre: '$', pick: {opts: ['A', 'B'], a: a < b ? 'A' : 'B'}, fig});
  }});
T({id: 'lg-4c', type: 4, needs: ['RG4', 'GR5', 'FO2'], areas: ['LR', 'LG', 'LF'], skel: 'formula-from-a-graph', ctx: 'work', style: 'cam', cur: '', marks: 3,
  desc: 'write the formula for the cost from its graph',
  gen: () => {
    const L = lgTaxi(), trade = Math.random() < .5;
    const [who, xl, v, per] = trade ? pick([['a plumber', 'Time (hours)', 'h', 'hours'], ['an electrician', 'Time (hours)', 'h', 'hours'], ['a painter', 'Time (days)', 'd', 'days'], ['a tutor', 'Lessons', 'n', 'lessons'], ['a gardener', 'Time (hours)', 'h', 'hours'], ['a music teacher', 'Lessons', 'n', 'lessons']])
      : pick([['a taxi journey', 'Distance (km)', 'd', 'kilometres'], ['a delivery', 'Distance (km)', 'd', 'kilometres'], ['a car hire', 'Time (days)', 'd', 'days']]);
    const ans = `${L.m === 1 ? '' : L.m}${v}+${L.c}`;
    return W(`The graph shows the cost, _C_ dollars, of ${trade ? `hiring ${who}` : who} for _${v}_ ${per}. Write a formula for _C_ in terms of _${v}_.`, ans,
      [`The line starts at ${L.c}`, `Across ${L.n * L.sx}, up ${L.at(L.n) - L.c}: ${L.at(L.n) - L.c} ÷ ${L.n * L.sx} = ${L.m} for each one`, `_C_ = ${L.m === 1 ? '' : L.m}_${v}_ + ${L.c}`], {ex: true, pre: 'C = ', alts: [`${L.c}+${L.m === 1 ? '' : L.m}${v}`], fig: lgFig(xl, 'Cost ($)', L)});
  }});
T({id: 'lg-5a', type: 5, needs: ['GR4', 'GR6', 'FO2'], areas: ['LG', 'LF'], skel: 'two-bills-find-the-rule', ctx: 'work', style: 'aqa', cur: '£', marks: 4, tw: ['back'],
  desc: 'two hire bills for different lengths: find the fixed fee and the daily price, then another bill',
  gen: () => {
    const f = 5 * ri(2, 12), r = pick([6, 8, 9, 12, 15, 20]), a = ri(2, 4), b = a + ri(2, 4), c = ri(b + 1, 12);
    const [thing, per] = pick([['a digger', 'day'], ['a marquee', 'day'], ['a canoe', 'hour'], ['a generator', 'day'], ['a meeting room', 'hour'], ['a trailer', 'day']]);
    const bill = n => f + r * n;
    return W(`The cost of hiring ${thing} is a fixed fee plus the same amount for each ${per}. Hiring for ${a} ${per}s costs £${bill(a)}. Hiring for ${b} ${per}s costs £${bill(b)}. Work out the cost for ${c} ${per}s.`, bill(c),
      [`${b - a} more ${per}s cost ${bill(b)} − ${bill(a)} = ${r * (b - a)}`, `One ${per}: ${r * (b - a)} ÷ ${b - a} = ${r}`, `Fixed fee: ${bill(a)} − ${a} × ${r} = ${f}`, `${f} + ${c} × ${r} = ${bill(c)}`], {pre: '£'});
  }});
T({id: 'lg-3d', type: 3, needs: ['RG4', 'GR4'], areas: ['LR', 'LG'], skel: 'graph-three-part-hire', ctx: 'travel', style: 'ocr', cur: '£', marks: 5, hub: 'core',
  desc: 'a taxi graph in three parts: the fixed charge, a cost read off, then the charge for each kilometre',
  gen: () => {
    const L = lgTaxi(), i = ri(1, L.n - 1), x = i * L.sx, y = L.at(i), end = L.n * L.sx, top = L.at(L.n), [what, xl, , noun] = pick(lgHire);
    return P(`The graph shows the cost in pounds (£) of ${what}.`, [
      W('There is a fixed charge before any distance is travelled. Write down the fixed charge in pounds (£).', L.c, [`At 0 km the line is at £${L.c}`], {pre: '£', marks: 1}),
      W(`Find the cost of a ${noun} of ${x} km, in pounds (£).`, y, [`Go up from ${x} km and across: £${y}`], {pre: '£', marks: 1}),
      W('Work out the charge for each kilometre, in pounds (£).', L.m, [`${top} − ${L.c} = ${top - L.c} for ${end} km`, `${top - L.c} ÷ ${end} = ${L.m}`], {pre: '£', marks: 3})], {fig: lgFig(xl, 'Cost (£)', L)});
  }});
})();
// wp-batch-22-algebra-brackets.js
(() => {
var abV = v => `_${v}_`;
var abT = (c, v) => c === 1 ? v : `${c}${v}`;
var abTi = (c, v) => c === 1 ? abV(v) : `${c}${abV(v)}`;
var abK = k => k < 0 ? `-${-k}` : `+${k}`;
var abKi = k => k < 0 ? ` − ${-k}` : ` + ${k}`;
var abSq = '²';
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
})();
// wp-batch-23-brackets-formulae.js
(() => {
var bfV = v => `_${v}_`;
var bfT = (c, v) => c === 1 ? v : `${c}${v}`;
var bfTi = (c, v) => c === 1 ? bfV(v) : `${c}${bfV(v)}`;
var bfK = k => k < 0 ? `-${-k}` : `+${k}`;
var bfKi = k => k < 0 ? ` − ${-k}` : ` + ${k}`;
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
})();
// wp-batch-24-perimeter-area.js
(() => {
var paTri = pick => pick([[3, 4, 5], [6, 8, 10], [4, 3, 5], [8, 6, 10], [5, 12, 13], [9, 12, 15], [12, 5, 13]]);
var paUnits = u => [u, u + '²'];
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
})();
// wp-batch-25-circles.js
(() => {
var crCirc = (r, show, u) => ({shape: {k: 'circle', r, show, lab: show === 'r' ? {r: `${r} ${u}`} : {d: `${2 * r} ${u}`}}});
var crSemi = (r, u) => ({shape: {k: 'pm', words: 'A semicircle', it: [{t: 'arc', c: [0, 0], r, a0: 0, a1: 180}, {t: 'line', a: [-r, 0], b: [r, 0]}, {t: 'dot', c: [0, 0]}, {t: 'text', at: [0, 0], s: `${2 * r} ${u}`, dy: 16, anc: 'middle', of: [[-r, 0], [r, 0]]}]}});
var crSector = (r, ang, u, words) => ({shape: {k: 'pm', words, it: [{t: 'area', d: [[['L', [0, 0]], ['A', [0, 0], r, 0, ang]]], fill: false}, {t: 'dot', c: [0, 0]},
  {t: 'text', at: [r / 2, 0], s: `${r} ${u}`, dy: 14, anc: 'middle', of: [[0, 0], [r, 0]]}]}});
var crPi = k => k === 1 ? 'π' : `${nstr(k)}π`;
T({id: 'ci-1a', type: 1, needs: ['CI1'], areas: ['GC'], skel: 'radius-to-diameter-and-back', ctx: 'leisure', style: 'plain', cur: '', marks: 1,
  desc: 'a round table, pond, clock or trampoline with its radius or diameter given (drawn): the other one',
  gen: () => {
    const [what, lo, hi, u] = pick([['A round table', 30, 70, 'cm'], ['A circular pond', 2, 9, 'm'], ['A clock face', 10, 25, 'cm'], ['A round trampoline', 2, 5, 'm'], ['A round rug', 50, 90, 'cm'], ['A circular flower bed', 2, 8, 'm']]);
    const r = ri(lo, hi), toD = Math.random() < .5;
    return W(toD ? `${what} has a radius of ${r} ${u}. Work out its diameter.` : `${what} has a diameter of ${2 * r} ${u}. Work out its radius.`, toD ? 2 * r : r,
      [toD ? `Diameter = 2 × radius = 2 × ${r} = ${2 * r} ${u}` : `Radius = diameter ÷ 2 = ${2 * r} ÷ 2 = ${r} ${u}`], {suf: ' ' + u, fig: crCirc(r, toD ? 'r' : 'd', u),
        wrongs: miss(toD ? 2 * r : r, toD ? [[String(r / 2), 'The diameter goes right across: it is twice the radius.']] : [[String(4 * r), 'The radius is half the diameter: divide by 2.']])});
  }});
T({id: 'ci-1b', type: 1, needs: ['CI5'], areas: ['GC'], skel: 'circumference-in-terms-of-pi', ctx: 'travel', style: 'plain', cur: '', marks: 1,
  desc: 'a wheel, hoop, plate or track with its diameter or radius given (drawn): the circumference in terms of π',
  gen: () => {
    const [what, lo, hi, u] = pick([['A bike wheel', 25, 35, 'cm'], ['A hula hoop', 35, 50, 'cm'], ['A dinner plate', 10, 14, 'cm'], ['A round mirror', 15, 30, 'cm'], ['A circular running track', 30, 60, 'm'], ['A round clock', 10, 25, 'cm'],
      ['A circular pond', 2, 9, 'm'], ['A round table', 30, 60, 'cm'], ['A round badge', 2, 4, 'cm'], ['A circular flower bed', 2, 8, 'm']]), r = ri(lo, hi), byR = Math.random() < .4;
    return W(`${what} has a ${byR ? 'radius' : 'diameter'} of ${byR ? r : 2 * r} ${u}. Write its circumference in terms of π.`, 2 * r,
      byR ? [`Circumference = 2 × π × radius = 2 × π × ${r} = ${crPi(2 * r)} ${u}`] : [`Circumference = π × diameter = π × ${2 * r} = ${crPi(2 * r)} ${u}`], {suf: `π ${u}`, fig: crCirc(r, byR ? 'r' : 'd', u),
      wrongs: miss(2 * r, byR ? [[String(r), 'Circumference is 2 × π × radius: double the radius.'], [String(r * r), 'That is the area, πr². Circumference is 2πr.']] : [[String(r), 'Circumference is π × diameter, not π × radius.'], [String(4 * r), `π × ${2 * r}: don't double the diameter.`]])});
  }});
T({id: 'ci-2a', type: 2, needs: ['CI5', 'CI1'], areas: ['GC'], skel: 'area-from-diameter-in-terms-of-pi', ctx: 'food', style: 'aqa', cur: '', marks: 2,
  desc: 'a pizza, round rug, cake, pond or lawn with its diameter (or radius) given (drawn): the area in terms of π',
  gen: () => {
    const [what, lo, hi, u, verb] = pick([['A pizza', 8, 20, 'cm', 'the top of the pizza'], ['A round cake', 8, 15, 'cm', 'the top of the cake'], ['A round rug', 2, 4, 'm', 'the rug'], ['A circular pond', 2, 10, 'm', 'the surface of the pond'],
      ['A round table', 30, 70, 'cm', 'the table top'], ['A circular lawn', 3, 15, 'm', 'the lawn'], ['A round coaster', 4, 6, 'cm', 'the coaster'], ['A round mirror', 10, 35, 'cm', 'the mirror'], ['A round trampoline', 2, 5, 'm', 'the trampoline'], ['A circular play mat', 2, 3, 'm', 'the mat']]), r = ri(lo, hi), A = r * r, byR = Math.random() < .3;
    return W(`${what} has a ${byR ? 'radius' : 'diameter'} of ${byR ? r : 2 * r} ${u}. Work out the area of ${verb}. Give your answer in terms of π.`, A, [...(byR ? [] : [`Radius: ${2 * r} ÷ 2 = ${r} ${u}`]), `Area = π × ${r}² = ${crPi(A)} ${u}²`], {suf: `π ${u}²`, fig: crCirc(r, byR ? 'r' : 'd', u),
      wrongs: miss(A, [[String(4 * A), `Halve the diameter first: the radius is ${r} ${u}.`], [String(2 * r), 'That is the circumference. Area is πr².'], [String(r), `Square the radius: ${r}² = ${r} × ${r} = ${A}.`]])});
  }});
T({id: 'ci-2b', type: 2, needs: ['CI6', 'CI5'], areas: ['GC'], skel: 'semicircle-or-quarter-area-in-terms-of-pi', ctx: 'building', style: 'cam', cur: '', marks: 2,
  desc: 'a semicircular rug, window or stage (diameter given), or a quarter-circle lawn or shelf (radius given), drawn: its area in terms of π',
  gen: () => {
    const q = Math.random() < .4, n = q ? 4 : 2;
    const [what, u, lo, hi] = q ? pick([['A lawn', 'm', 2, 12], ['A corner shelf', 'cm', 20, 40], ['A patio', 'm', 2, 6], ['A flower bed', 'm', 2, 8], ['A sandpit', 'm', 2, 4]])
      : pick([['A rug', 'cm', 40, 80], ['A window', 'cm', 40, 80], ['A flower bed', 'm', 2, 6], ['A stage', 'm', 2, 8], ['A table top', 'cm', 40, 70], ['A sticker', 'cm', 2, 8], ['A badge', 'cm', 2, 6], ['A mirror', 'cm', 30, 60], ['A garden pond', 'm', 2, 6], ['A doormat', 'cm', 30, 50]]);
    const R = 2 * ri((q ? Math.max(lo, 4) : lo) / 2, hi / 2), AA = R * R / n, byR = !q && Math.random() < .3;
    const fig = q ? {shape: {k: 'pm', words: 'A quarter circle', it: [{t: 'area', d: [[['L', [0, 0]], ['A', [0, 0], R, 0, 90]]], fill: false}, {t: 'text', at: [R / 2, 0], s: `${R} ${u}`, dy: 14, anc: 'middle', of: [[0, 0], [R, 0]]}]}} : byR ? {shape: {k: 'pm', words: 'A semicircle', it: [{t: 'arc', c: [0, 0], r: R, a0: 0, a1: 180}, {t: 'line', a: [-R, 0], b: [R, 0]}, {t: 'dot', c: [0, 0]}, {t: 'line', a: [0, 0], b: [0, R], s: 'dash'}, {t: 'text', at: [0, R / 2], s: `${R} ${u}`, dx: 8, anc: 'start', of: [[0, 0], [0, R]]}]}} : crSemi(R, u);
    return W(q ? `${what} is a quarter of a circle with a radius of ${R} ${u}. Work out its area. Give your answer in terms of π.` : `${what} is a semicircle with a ${byR ? 'radius' : 'diameter'} of ${byR ? R : 2 * R} ${u}. Work out its area. Give your answer in terms of π.`, AA,
      [...(q || byR ? [] : [`Radius: ${2 * R} ÷ 2 = ${R} ${u}`]), `Whole circle: π × ${R}² = ${crPi(R * R)}`, `${q ? 'A quarter' : 'Half'} of it: ${R * R} ÷ ${n} = ${AA}, so ${crPi(AA)} ${u}²`],
      {suf: `π ${u}²`, fig, wrongs: miss(AA, [[String(R * R), `That is the whole circle. Divide by ${n}.`], ...(q ? [[nstr(R * R / 2), 'A quarter circle: divide by 4, not 2.']] : [[String(2 * R * R), 'Halve the diameter first, then halve the circle.']]), [nstr(2 * R / n), 'That uses the circumference. Area is πr².']])});
  }});
T({id: 'ci-3a', type: 3, needs: ['CI8', 'CI5'], areas: ['GC'], skel: 'ring-shaped-path-area-exact', ctx: 'nature', style: 'edexcel', cur: '', marks: 3,
  desc: 'a circular pond or fountain with a path of the same width all round: the area of the path (a ring), in terms of π',
  gen: () => {
    const [inner, outer, lo, hi, wmax] = pick([['circular pond', 'path', 2, 8, 2], ['round fountain', 'paved edge', 2, 6, 2], ['circular lawn', 'gravel path', 4, 12, 2], ['round flower bed', 'border of bark', 2, 6, 1], ['round swimming pool', 'tiled edge', 3, 8, 2], ['circular sandpit', 'grass strip', 2, 3, 1], ['round bandstand', 'brick path', 3, 6, 3]]), r = ri(lo, hi), w = ri(1, wmax), R = r + w, A = R * R - r * r;
    const out = Math.random() < .4;
    return W(out ? `A ${inner} has a ${outer} ${w} m wide all the way round it. The ${inner} and the ${outer} together make a circle with a diameter of ${2 * R} m. Work out the area of the ${outer}. Give your answer in terms of π.` : `A ${inner} has a radius of ${r} m. A ${outer} ${w} m wide goes all the way round it. Work out the area of the ${outer}. Give your answer in terms of π.`, A,
      [out ? `Outer radius: ${2 * R} ÷ 2 = ${R} m, ${inner} radius: ${R} − ${w} = ${r} m` : `Outer radius: ${r} + ${w} = ${R} m`, `Whole circle: π × ${R}² = ${crPi(R * R)}`, `${inner[0].toUpperCase() + inner.slice(1)}: π × ${r}² = ${crPi(r * r)}`, `${crPi(R * R)} − ${crPi(r * r)} = ${crPi(A)} m²`],
      {suf: 'π m²', fig: {shape: {k: 'pm', words: `Two circles with the same centre: radii ${r} m and ${R} m`, it: [{t: 'area', d: [[['A', [0, 0], R, 0, 360]]], fill: false}, {t: 'area', d: [[['A', [0, 0], r, 0, 360]]], fill: false}, {t: 'dot', c: [0, 0]},
        {t: 'line', a: [0, 0], b: [r, 0]}, {t: 'line', a: [r, 0], b: [R, 0], s: 'dash'}, {t: 'text', at: [r / 2, 0], s: `${r} m`, dy: -12, anc: 'middle', of: [[0, 0], [r, 0]]}, {t: 'text', at: [(r + R) / 2, 0], s: `${w} m`, dy: -12, anc: 'middle', of: [[r, 0], [R, 0]]}]}}, wrongs: miss(A, [[String(w * w), `Take the ${inner} away from the whole circle, not the width squared.`], [String(R * R), `That is the ${inner} and the ${outer} together. Take the ${inner} away.`], [String((r + 2 * w) ** 2 - r * r), `The ${outer} is ${w} m wide, so the outer radius is ${r} + ${w}, not ${r} + ${2 * w}.`]])});
  }});
T({id: 'ci-3b', type: 3, needs: ['CI1', 'CI5', 'CI6'], areas: ['GC'], skel: 'round-table-radius-circumference-area-half-exact', ctx: 'leisure', style: 'cam', cur: '', marks: 4, hub: 'core',
  desc: 'in parts: a round table top or trampoline: its radius, its circumference and its area in terms of π, then half of it',
  gen: () => {
    const [what, lo, hi, u] = pick([['round table top', 30, 60, 'cm'], ['round trampoline', 2, 5, 'm'], ['circular pond', 2, 8, 'm'], ['round rug', 2, 3, 'm']]), r = ri(lo, hi), name = nm();
    return P(`${name}'s ${what} has a diameter of ${2 * r} ${u}.`, [
      W('Write down its radius.', r, [`${2 * r} ÷ 2 = ${r} ${u}`], {suf: ' ' + u, marks: 1, wrongs: miss(r, [[String(4 * r), 'The radius is half the diameter.']])}),
      W('Work out its circumference. Give your answer in terms of π.', 2 * r, [`π × ${2 * r} = ${crPi(2 * r)} ${u}`], {suf: `π ${u}`, marks: 1, wrongs: miss(2 * r, [[String(r * r), 'That is the area. Circumference is π × diameter.']])}),
      W(`${name} covers half of it with a cloth. Work out the area of the cloth. Give your answer in terms of π.`, r * r / 2, [`Whole area: π × ${r}² = ${crPi(r * r)}`, `Half: ${crPi(r * r / 2)} ${u}²`], {suf: `π ${u}²`, marks: 2,
        wrongs: miss(r * r / 2, [[String(r * r), 'That is the whole circle. The cloth covers half.'], [String(2 * r * r), 'Use the radius, not the diameter, and then halve.']])})]);
  }});
T({id: 'ci-4a', type: 4, needs: ['CI2', 'MO6'], areas: ['GC', 'FM'], skel: 'fence-round-a-circle-whole-metres-cost', ctx: 'building', style: 'cam', cur: '$', marks: 3, calc: true, tw: ['interpret'],
  desc: 'a circular pond, pen or flower bed: its circumference, fencing bought in whole metres, then the cost',
  gen: () => {
    for (;;) {
      const [what, lo, hi] = pick([['a circular pond', 15, 60], ['a circular sheep pen', 30, 80], ['a circular flower bed', 15, 40], ['a round paddling pool', 12, 30], ['a round fire pit', 10, 20], ['a round vegetable patch', 15, 35]]), r = ri(lo, hi) / 10, C = 2 * Math.PI * r, m = Math.ceil(C), p = pick([4, 5, 6, 8, 9, 12, 15]);
      if (r * 10 % 10 === 0 || C - Math.floor(C) < .1 || Math.ceil(C) - C < .05) continue;
      return W(`A fence goes all the way round ${what} with a radius of ${nstr(r)} m. Fencing is sold in whole metres and costs $${p} a metre. Work out the cost of the fencing.`, m * p,
        [`Circumference: 2 × π × ${nstr(r)} = ${full(C)} m`, `Buy ${m} m (${m - 1} m is not enough)`, `${m} × ${p} = $${m * p}`], {pre: '$', sol: crCirc(r, 'r', 'm'),
          wrongs: miss(m * p, [[String((m - 1) * p), `${m - 1} m is not enough to go all the way round. Round up.`], [String(Math.ceil(Math.PI * r) * p), 'The circumference is 2 × π × radius, or π × diameter.'], [String(Math.ceil(Math.PI * r * r) * p), 'That uses the area. A fence goes round the edge.']])});
    }
  }});
T({id: 'ci-4b', type: 4, needs: ['CI3', 'P3'], areas: ['GC', 'RP'], skel: 'pizza-areas-better-value-calculator', ctx: 'food', style: 'aqa', cur: '£', marks: 3, calc: true,
  desc: 'two round pizzas (or cakes, or pies) of different sizes and prices: the area of the larger to 3 significant figures, and which is better value',
  gen: () => {
    for (;;) {
      const d1 = pick([20, 22, 24, 25, 26]), d2 = pick([30, 32, 35, 36, 40]), p1 = pick([5, 6, 7, 8]), p2 = pick([9, 10, 11, 12, 13, 14]), A1 = Math.PI * (d1 / 2) ** 2, A2 = Math.PI * (d2 / 2) ** 2;
      const u1 = A1 / p1, u2 = A2 / p2;
      if (Math.abs(u1 - u2) / Math.min(u1, u2) < .08 || !clear3sf(A2)) continue;
      const [food, s, L] = pick([['pizza', 'A small pizza', 'A large pizza'], ['cake', 'A small cake', 'A large cake'], ['pie', 'A small pie', 'A large pie'], ['tart', 'A small tart', 'A large tart'], ['quiche', 'A small quiche', 'A large quiche']]), best = u2 > u1 ? 'The large one' : 'The small one';
      const ask = pick([`Work out the area of the large ${food}, to 3 significant figures. Which is better value?`, `Find the area of the large ${food}, to 3 significant figures. Which gives more for each £1?`, `Work out the area of the large one, to 3 significant figures. Which ${food} is better value?`]);
      return W(`${s}: diameter ${d1} cm, £${p1}. ${L}: diameter ${d2} cm, £${p2}. ${ask}`, to3sf(A2),
        [`Radii: ${d2} ÷ 2 = ${nstr(d2 / 2)} cm and ${d1} ÷ 2 = ${nstr(d1 / 2)} cm`, `Large: π × ${nstr(d2 / 2)}² = ${full(A2)} = ${to3sf(A2)} cm²`, `Small: π × ${nstr(d1 / 2)}² = ${full(A1)} cm²`, `For each £1: large ${full(u2)} cm², small ${full(u1)} cm²`, `${best} gives more for each £1`],
        {suf: ' cm²', sf3: A2, pick: {opts: ['The small one', 'The large one'], a: best}, sol: crCirc(d2 / 2, 'd', 'cm'),
          wrongs: miss(to3sf(A2), [[to3sf(Math.PI * d2 * d2), 'Halve the diameter first: area is π × radius².'], [to3sf(Math.PI * d2), 'That is the circumference. Area is πr².']])});
    }
  }});
T({id: 'ci-4c', type: 4, needs: ['CI4', 'UM2'], areas: ['GC', 'NU'], skel: 'radius-back-from-area-or-distance-in-cm-calculator', ctx: 'nature', style: 'edexcel', cur: '', marks: 3, calc: true, tw: ['back', 'convert'],
  desc: 'a round rug, mat or pond with its area in m² (or a wheel that travels a distance in m in a number of turns): the radius in centimetres, to 3 significant figures',
  gen: () => {
    for (;;) {
      if (Math.random() < .5) {
        const [what, lo, hi] = pick([['A round rug', 10, 50], ['A round mat', 5, 20], ['A round table cloth', 10, 30], ['A circular pond', 30, 99], ['A round paddling pool', 20, 60]]), A = ri(lo, hi) / 10, r = Math.sqrt(A / Math.PI) * 100;
        if (A * 10 % 10 === 0 || !clear3sf(r)) continue;
        return W(`${what} has an area of ${nstr(A)} m². Work out its radius in centimetres. Give your answer correct to 3 significant figures.`, to3sf(r),
          [`π × r² = ${nstr(A)}`, `r² = ${nstr(A)} ÷ π = ${full(A / Math.PI)}`, `r = √${full(A / Math.PI)} = ${full(r / 100)} m`, `× 100 = ${full(r)} = ${to3sf(r)} cm`],
          {suf: ' cm', sf3: r, sol: {shape: {k: 'circle', r: 1, show: 'r', lab: {r: 'r'}}},
            wrongs: miss(to3sf(r), [[to3sf(r / 100), 'That is in metres. There are 100 cm in a metre.'], [to3sf(A / Math.PI * 100), 'That is r². Take the square root before changing to cm.'], [to3sf(Math.sqrt(A * 10000 / Math.PI) / 10), 'An area in m² changes to cm² by × 10 000, not × 100. Find r in metres first.']])});
      }
      const [what, lo, hi] = pick([['The wheel of a bike', 25, 35], ['The wheel of a scooter', 8, 12], ['The wheel of a pram', 9, 15], ['The wheel of a wheelchair', 27, 33]]), n = ri(10, 60), r0 = ri(lo * 10, hi * 10) / 10, d = Math.round(2 * Math.PI * r0 * n / 100 * 10) / 10, r = d * 100 / (2 * Math.PI * n);
      if (!clear3sf(r) || d * 10 % 10 === 0) continue;
      return W(`${what} turns ${n} times and travels ${nstr(d)} m. It does not slip. Work out the radius of the wheel in centimetres. Give your answer correct to 3 significant figures.`, to3sf(r),
        [`One turn: ${nstr(d)} ÷ ${n} = ${full(d / n)} m`, `× 100 = ${full(d * 100 / n)} cm, the circumference`, `r = ${full(d * 100 / n)} ÷ (2 × π) = ${full(r)} = ${to3sf(r)} cm`],
        {suf: ' cm', sf3: r, sol: {shape: {k: 'circle', r: 1, show: 'r', lab: {r: 'r'}}},
          wrongs: miss(to3sf(r), [[to3sf(r * 2), 'That is the diameter. Halve it.'], [to3sf(r / 100), 'That is in metres. There are 100 cm in a metre.'], [to3sf(d * 100 / n), 'That is the circumference of the wheel. Divide by 2 × π.']])});
    }
  }});
T({id: 'ci-4d', type: 4, needs: ['CI7', 'AN3'], areas: ['GC', 'GA'], skel: 'last-slice-angle-round-centre-then-sector', ctx: 'food', style: 'cam', cur: '', marks: 4, calc: true,
  desc: 'a round pizza, cake or pie cut from the centre: three slices with given angles are eaten; the angle of what is left, then its area or curved edge, to 3 significant figures',
  gen: () => {
    for (;;) {
      const ang = 5 * ri(5, 30), r = ri(4, 15), area = Math.random() < .55, v = area ? ang / 360 * Math.PI * r * r : ang / 360 * 2 * Math.PI * r;
      const e1 = 5 * ri(8, 24), e2 = 5 * ri(8, 24), e3 = 360 - ang - e1 - e2;
      if (e3 < 30 || e3 > 140 || new Set([e1, e2, e3, ang]).size < 4 || !clear3sf(v)) continue;
      const [food, u] = pick([['pizza', 'cm'], ['cake', 'cm'], ['pie', 'cm'], ['cheese', 'cm'], ['tart', 'cm']]);
      return W(`A round ${food} has a radius of ${r} ${u}. It is cut into slices from the centre. Three slices, with angles ${e1}°, ${e2}° and ${e3}°, are eaten. The rest of the ${food} is left in one piece. Work out ${area ? 'the area of the top of the piece that is left' : 'the length of the curved edge of the piece that is left'}. Give your answer correct to 3 significant figures.`, to3sf(v),
        [`Angles round the centre add to 360°: 360 − ${e1} − ${e2} − ${e3} = ${ang}°`, area ? `${ang}/360 × π × ${r}² = ${full(v)}` : `${ang}/360 × 2 × π × ${r} = ${full(v)}`, `= ${to3sf(v)} ${area ? u + '²' : u} (3 s.f.)`],
        {suf: area ? ` ${u}²` : ' ' + u, sf3: v, sol: crSector(r, ang, u, `The piece that is left: radius ${r} ${u}, angle ${ang}°`),
          wrongs: miss(to3sf(v), area ? [[to3sf(Math.PI * r * r), 'That is the whole top. Take the fraction that is left.'], [to3sf(ang / 360 * 2 * Math.PI * r), 'That is the curved edge. The area uses π × r².'], [to3sf((360 - ang) / 360 * Math.PI * r * r), 'That is the part that was eaten.']]
            : [[to3sf(2 * Math.PI * r), 'That is the whole edge. Take the fraction that is left.'], [to3sf(ang / 360 * Math.PI * r * r), 'That is the area. The curved edge uses 2 × π × r.']])});
    }
  }});
T({id: 'ci-5a', type: 5, needs: ['CI7', 'CI5', 'CI4'], areas: ['GC'], skel: 'sector-area-then-angle-back-then-radius-back', ctx: 'food', style: 'cam', cur: '', marks: 6, hub: 'ext', tw: ['back'],
  desc: 'in parts: slices of a round cake or pizza: a slice\'s area in terms of π, the angle of another slice from its area, then the radius of another cake from a slice\'s area and angle',
  gen: () => {
    for (;;) {
      const r = ri(6, 12), N = [3, 4, 5, 6, 8, 9, 10, 12], n1 = pick(N), n2 = pick(N), n3 = pick(N), R = ri(4, 12), k1 = r * r / n1, k2 = r * r / n2, k3 = R * R / n3;
      if (!Number.isInteger(k1) || !Number.isInteger(k2) || !Number.isInteger(k3) || n1 === n2 || R === r) continue;
      const a1 = 360 / n1, a2 = 360 / n2, a3 = 360 / n3, food = pick(['cake', 'pizza', 'pie', 'cheese']);
      return P(`A round ${food} has a radius of ${r} cm. It is cut into slices from the centre.`, [
        W(`One slice has an angle of ${a1}° at the centre. Work out the area of its top. Give your answer in terms of π.`, k1, [`${a1}° is 1/${n1} of 360°`, `Whole top: π × ${r}² = ${crPi(r * r)}`, `${r * r} ÷ ${n1} = ${k1}, so ${crPi(k1)} cm²`], {suf: 'π cm²', marks: 2,
          wrongs: miss(k1, [[nstr(2 * r / n1), 'That uses 2 × π × r, the circumference. Area uses π × r².'], [String(r * r), 'That is the whole top. Take the fraction of it.']])}),
        W(`Another slice has a top with an area of ${crPi(k2)} cm². Work out its angle at the centre.`, a2, [`Whole top: π × ${r}² = ${crPi(r * r)}`, `${r * r} ÷ ${k2} = ${n2}, so the slice is 1/${n2} of the ${food}`, `360 ÷ ${n2} = ${a2}°`], {suf: '°', marks: 2,
          wrongs: miss(a2, [[String(n2), `The slice is 1/${n2} of the ${food}. Find 1/${n2} of 360°.`], [nstr(360 * k2 / 100), 'Compare it with the whole top, π × r², not with 100.']])}),
        W(`A slice of a different round ${food} has an angle of ${a3}° and a top with an area of ${crPi(k3)} cm². Work out the radius of that ${food}.`, R, [`${a3}° is 1/${n3} of 360°`, `Whole top: ${k3} × ${n3} = ${R * R}, so ${crPi(R * R)}`, `r² = ${R * R}, r = ${R} cm`], {suf: ' cm', marks: 2,
          wrongs: miss(R, [[String(R * R), 'That is r². Take the square root.']])})]);
    }
  }});
T({id: 'ci-5b', type: 5, needs: ['CI6', 'CI8', 'CI5'], areas: ['GC'], skel: 'semicircle-logo-two-small-semicircles-cut-out-exact', ctx: 'school', style: 'aqa', cur: '', marks: 4,
  desc: 'a logo: a large semicircle with two small semicircles cut out along its straight edge, side by side: the area left, in terms of π',
  gen: () => {
    for (;;) {
      const [thing, verb, top] = pick([['logo', 'draws', 40], ['badge', 'designs', 12], ['card', 'cuts out', 24], ['sticker', 'designs', 16], ['stencil', 'cuts out', 30], ['logo', 'paints', 40]]), a = 2 * ri(2, 10), b = 2 * ri(2, 10), D = a + b, big = D * D / 8, s1 = a * a / 8, s2 = b * b / 8, A = big - s1 - s2, who = nm();
      if (a === b || D > top || D < 8 || !Number.isInteger(big) && D % 4) continue;
      const half = (d) => `radius ${d / 2}, π × ${d / 2}² ÷ 2 = ${crPi(d * d / 8)}`;
      return W(`${who} ${verb} a ${thing}. It starts as a semicircle with a diameter of ${D} cm. Two smaller semicircles, with diameters ${a} cm and ${b} cm, are cut out side by side along the straight edge. Work out the area of the ${thing} that is left. Give your answer in terms of π.`, A,
        [`Large semicircle: ${half(D)}`, `Small ones: ${half(a)} and ${half(b)}`, `${big} − ${s1} − ${s2} = ${A}, so ${crPi(A)} cm²`],
        {suf: 'π cm²', sol: {shape: {k: 'pm', words: `The ${thing}: a semicircle of diameter ${D} cm with semicircles of diameter ${a} cm and ${b} cm cut out along its straight edge`, it: [{t: 'area', d: [[['A', [0, 0], D / 2, 0, 180], ['A', [-D / 2 + a / 2, 0], a / 2, 180, 360], ['A', [D / 2 - b / 2, 0], b / 2, 180, 360]]], fill: false}]}},
          wrongs: miss(A, [[String(big - s1), 'There are two small semicircles to take away.'], [String(4 * A), 'Use the radius: half of each diameter.'], [String(big), 'Take the two small semicircles away.'], [String(2 * A), 'Each piece is a semicircle: halve each whole circle.']])});
    }
  }});
})();
// wp-batch-26-pythagoras.js
(() => {
var pyTri = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];
var pySurd = n => { let k = 1, m = n; for (let f = Math.floor(Math.sqrt(m)); f >= 2; f--) if (m % (f * f) === 0) { k = f; m = m / (f * f); break; } return [k, m]; };
var pyS = n => { const [k, m] = pySurd(n); return m === 1 ? String(k) : `${k === 1 ? '' : k}√${m}`; };
var pyEasy = (x, y) => { const z = n => { while (n % 10 === 0) n /= 10; return n; }; return Math.min(z(x), z(y)) < 10 && Math.max(z(x), z(y)) < 100; };
var pyShow = n => pyS(n) === '√' + n ? '√' + n : `√${n} = ${pyS(n)}`;
var pyRt = (a, b, labs) => ({shape: {k: 'rt', a, b, lab: labs}});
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
      const u = k >= 10 ? 'cm' : 'm', long = Math.max(a, b) / (u === 'cm' ? 100 : 1);
      const [who, thing] = pick([['A builder', 'the corner of a wall', 0, 50], ['A gardener', 'the corner of a vegetable bed', .8, 16], ['A carpenter', 'the corner of a table top', .6, 3], ['A painter', 'the corner of a mural', .8, 12], ['A teacher', 'the corner of a display board', .6, 3]].filter(t => long >= t[2] && long <= t[3]));
      const opts = ['Yes, it is a right angle', 'No, it is not a right angle'], ans = ok ? opts[0] : opts[1], s = a * a + b * b, cs = (a * a + b * b - C * C) / (2 * a * b);
      return W(`${who} measures ${thing}. The two sides are ${a} ${u} and ${b} ${u}, and the diagonal between their ends is ${C} ${u}. Is the corner a right angle?`, ans,
        [`${a}² + ${b}² = ${a * a} + ${b * b} = ${s}`, `${C}² = ${C * C}`, ok ? `They are the same, so it is a right angle` : `${s} is not ${C * C}, so it is not a right angle`],
        {kind: 'choice', opts, notes: {[opts[ok ? 1 : 0]]: ok ? `${a}² + ${b}² = ${s} and ${C}² = ${C * C}: they match.` : `${a}² + ${b}² = ${s} but ${C}² = ${C * C}: they don't match.`},
          fig: {shape: {k: 'pm', words: `Two sides of ${a} ${u} and ${b} ${u}, with a diagonal of ${C} ${u}`, it: [{t: 'poly', p: [[0, 0], [a, 0], [b * cs, b * Math.sqrt(1 - cs * cs)]], lab: [`${a} ${u}`, `${C} ${u}`, `${b} ${u}`]}]}}});
    }
  }});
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
      let [a, b, c] = pick(pyTri.slice(0, 5)); const k = pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]); a *= k; b *= k; c *= k;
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
})();
// wp-batch-31-units-measures.js
(() => {
var nuR = v => Math.round(v * 1e6) / 1e6;
var nuName = {mm: 'millimetres', cm: 'centimetres', m: 'metres', km: 'kilometres', g: 'grams', kg: 'kilograms', ml: 'millilitres', litres: 'litres'};
var nuOne = u => u === 'litres' ? 'litre' : u;
var nuQ = (v, u) => `${nstr(v)} ${v === 1 ? nuOne(u) : u}`;
var nuF = {cm: 10, m: 100, km: 1000, kg: 1000, litres: 1000};
var nuFact = (b, s) => `1 ${nuOne(b)} = ${nuF[b]} ${s}`;
var nuMix = (W, p, b, s) => `${W} ${W === 1 ? nuOne(b) : b} ${p} ${s}`;
var nuAmt = (f, lo, hi) => { for (;;) { const st = f === 10 || Math.random() < .55 ? f / 10 : f / 100, n = st * ri(Math.ceil(lo * f / st), Math.floor(hi * f / st)); if (n > 0 && n !== f && (n % f !== 0 || Math.random() < .08)) return n; } };
var nuPart = f => f === 1000 ? (Math.random() < .5 ? pick([ri(1, 9), ri(11, 99)]) : ri(11, 99) * 10 + pick([0, 5])) : (Math.random() < .4 ? ri(1, 9) : ri(11, 99));
var nuWr = (f, right, x, big, small) => [[nstr(nuR(x)), `You ${big ? 'divided' : 'multiplied'}. ${big ? 'The smaller unit has more of them: multiply' : 'The larger unit has fewer of them: divide'} by ${f}.`]];
var nuOff = (f, v, down, fact) => [10, 100, 1000].filter(x => x !== f).map(x => [nstr(nuR(down ? v * x : v / x)), `${fact}: ${down ? 'multiply' : 'divide'} by ${f}, not ${x}.`]);
T({id: 'nu-1a', type: 1, needs: ['UM2'], areas: ['NU'], skel: 'change-a-length-in-context', ctx: 'measures', style: 'plain', cur: '', marks: 1,
  desc: 'a length in context (ribbon, trail, pencil, beetle, shelf, rope, fence, river path): change it to the smaller unit or the larger one',
  gen: () => {
    const [what, b, s, lo, hi] = pick([['a ribbon', 'm', 'cm', 1, 6], ['a walking trail', 'km', 'm', 2, 15], ['a new pencil', 'cm', 'mm', 12, 19], ['a beetle', 'cm', 'mm', 1, 5],
      ['a shelf', 'm', 'cm', 1, 3], ['a skipping rope', 'm', 'cm', 2, 4], ['a garden fence', 'm', 'cm', 3, 12], ['a path along a river', 'km', 'm', 1, 9]]);
    const f = nuF[b], n = nuAmt(f, lo, hi), v = nuR(n / f), down = Math.random() < .5, fact = nuFact(b, s), It = what[0].toUpperCase() + what.slice(1);
    if (down) return W(`${It} is ${nuQ(v, b)} long. Write its length in ${nuName[s]}.`, n, [fact, `${nstr(v)} × ${f} = ${n} ${s}`],
      {suf: ' ' + s, wrongs: miss(n, [[nstr(nuR(v / f)), `You divided. ${nuName[s][0].toUpperCase() + nuName[s].slice(1)} are smaller, so there are more of them: multiply by ${f}.`], ...nuOff(f, v, true, fact)])});
    return W(`${It} is ${n} ${s} long. Write its length in ${nuName[b]}.`, v, [fact, `${n} ÷ ${f} = ${nstr(v)} ${b}`],
      {suf: ' ' + b, wrongs: miss(v, [[nstr(n * f), `You multiplied. ${nuName[b][0].toUpperCase() + nuName[b].slice(1)} are larger, so there are fewer of them: divide by ${f}.`], ...nuOff(f, n, false, fact)])});
  }});
T({id: 'nu-1b', type: 1, needs: ['UM3'], areas: ['NU'], skel: 'change-a-mass-or-capacity-in-context', ctx: 'food', style: 'plain', cur: '', marks: 1,
  desc: 'a mass or capacity in context (flour, suitcase, puppy, parcel, bottle, watering can, jug, bucket): kg and g, or litres and ml, both ways',
  gen: () => {
    const [say, b, s, lo, hi] = pick([[x => `A bag of flour has a mass of ${x}.`, 'kg', 'g', 1, 3], [x => `A suitcase has a mass of ${x}.`, 'kg', 'g', 12, 23], [x => `A puppy has a mass of ${x}.`, 'kg', 'g', 2, 9],
      [x => `A parcel has a mass of ${x}.`, 'kg', 'g', 1, 6], [x => `A bottle holds ${x} of water.`, 'litres', 'ml', 1, 2], [x => `A watering can holds ${x} of water.`, 'litres', 'ml', 4, 9],
      [x => `A jug holds ${x} of milk.`, 'litres', 'ml', 1, 3], [x => `A bucket holds ${x} of water.`, 'litres', 'ml', 5, 12]]);
    const f = nuF[b], n = nuAmt(f, lo, hi), v = nuR(n / f), down = Math.random() < .5, fact = nuFact(b, s), ask = u => b === 'kg' ? `Write the mass in ${nuName[u]}.` : `How many ${nuName[u]} is that?`;
    if (down) return W(`${say(nuQ(v, b))} ${ask(s)}`, n, [fact, `${nstr(v)} × ${f} = ${n} ${s}`],
      {suf: ' ' + s, wrongs: miss(n, [[nstr(nuR(v / f)), `You divided. ${nuName[s][0].toUpperCase() + nuName[s].slice(1)} are smaller, so there are more of them: multiply by ${f}.`], ...nuOff(f, v, true, fact)])});
    return W(`${say(`${n} ${s}`)} ${ask(b)}`, v, [fact, `${n} ÷ ${f} = ${nstr(v)} ${b}`],
      {suf: ' ' + b, wrongs: miss(v, [[nstr(n * f), `You multiplied. ${nuName[b][0].toUpperCase() + nuName[b].slice(1)} are larger, so there are fewer of them: divide by ${f}.`], ...nuOff(f, n, false, fact)])});
  }});
T({id: 'nu-2a', type: 2, needs: ['UM4'], areas: ['NU'], skel: 'mixed-units-to-a-decimal-and-back', ctx: 'building', style: 'cam', cur: '', marks: 1,
  desc: 'a measurement written in two units (2 kg 45 g, 3 m 8 cm): write it in the larger unit, or take a decimal apart again; half need zeros to hold the places',
  gen: () => {
    const [say, b, s, lo, hi] = pick([[x => `A plank of wood is ${x} long.`, 'm', 'cm', 1, 4], [x => `A bag of potatoes has a mass of ${x}.`, 'kg', 'g', 1, 5], [x => `A bottle holds ${x} of lemonade.`, 'litres', 'ml', 1, 3],
      [x => `A cycle route is ${x} long.`, 'km', 'm', 3, 25], [x => `A baby has a mass of ${x} at birth.`, 'kg', 'g', 2, 4], [x => `A curtain is ${x} long.`, 'm', 'cm', 1, 3], [x => `A fish tank holds ${x} of water.`, 'litres', 'ml', 8, 30]]);
    const f = nuF[b], Wh = ri(lo, hi), p = nuPart(f), v = nuR(Wh + p / f), slip = +`${Wh}.${p}`;
    if (Math.random() < .6) return W(`${say(nuMix(Wh, p, b, s))} Write this in ${nuName[b]}.`, v, [`${p} ${s} = ${p} ÷ ${f} = ${nstr(nuR(p / f))} ${b}`, `${Wh} + ${nstr(nuR(p / f))} = ${nstr(v)} ${b}`],
      {suf: ' ' + b, wrongs: miss(v, [[nstr(slip), `That is ${Wh} ${b} and ${nuR((slip - Wh) * f)} ${s}. Keep the zero${String(f).length - 1 - String(p).length > 1 ? 's' : ''} that hold the places: ${p} ${s} is ${nstr(nuR(p / f))} ${b}.`]])});
    return W(`${say(nuQ(v, b))} Complete this: ${nuQ(v, b)} = ${Wh} ${Wh === 1 ? nuOne(b) : b} and □ ${s}.`, p, [`${nstr(v)} − ${Wh} = ${nstr(nuR(p / f))} ${b}`, `${nstr(nuR(p / f))} × ${f} = ${p} ${s}`],
      {suf: ' ' + s, wrongs: miss(p, [[String(+String(v).split('.')[1]), `The digits after the point are ${b === 'm' ? 'hundredths' : 'thousandths'} of a ${nuOne(b) === 'litre' ? 'litre' : nuName[b].slice(0, -1)}: ${nstr(nuR(p / f))} × ${f} = ${p}.`]])});
  }});
T({id: 'nu-2b', type: 2, needs: ['UM5'], areas: ['NU'], skel: 'how-many-fit-after-a-unit-change', ctx: 'leisure', style: 'plain', cur: '', marks: 2, tw: ['convert'],
  desc: 'how many glasses, pieces, bags or pots come out of an amount given in the larger unit (the change of unit is not mentioned); always exact',
  gen: () => {
    const S = [[(p, T) => `A jug holds ${T} of juice. How many ${p} ml glasses can be filled from the jug?`, 'ml', 'litres', [100, 200, 300, 500]],
      [(p, T) => `A reel holds ${T} of ribbon. How many pieces of ribbon, each ${p} cm long, can be cut from the reel?`, 'cm', 'm', [20, 25, 40, 50, 60]],
      [(p, T) => `A sack holds ${T} of rice. How many ${p} g bags of rice can be filled from the sack?`, 'g', 'kg', [200, 500, 400]],
      [(p, T) => `A tin holds ${T} of paint. How many small pots, each holding ${p} ml, can be filled from the tin?`, 'ml', 'litres', [50, 100, 200, 75]],
      [(p, T) => `A box holds ${T} of nuts. How many ${p} g packets of nuts can be filled from the box?`, 'g', 'kg', [50, 100, 200, 25]],
      [(p, T) => `A ball of wool is ${T} long. How many lengths of ${p} cm can be cut from it?`, 'cm', 'm', [30, 40, 50, 75]]];
    for (;;) {
      const [say, s, b, ps] = pick(S), f = b === 'm' ? 100 : 1000, p = pick(ps), two = String(p).replace(/0+$/, '').length > 1, n = two ? ri(4, 12) : ri(4, 30), tot = n * p, T = nuR(tot / f);
      if (!Number.isInteger(nuR(T * 100)) || T < 1 || tot % f === 0 && Math.random() < .7) continue;
      return W(say(p, nuQ(T, b)), n, [`${nuQ(T, b)} = ${tot} ${s}`, `${tot} ÷ ${p} = ${n}`], {wrongs: miss(n, [[nstr(nuR(T / p)), `Change ${nuQ(T, b)} into ${s} first, so both amounts are in ${s}.`], [nstr(nuR(tot / 10 / p)), `${nuFact(b, s)}.`]])});
    }
  }});
T({id: 'nu-3a', type: 3, needs: ['P2', 'UM3'], areas: ['NU', 'RP'], skel: 'recipe-scaled-then-in-the-larger-unit', ctx: 'food', style: 'aqa', cur: '', marks: 3, tw: ['convert'],
  desc: 'a recipe for p people uses an amount in g or ml: the amount for more people, given in kg or litres',
  gen: () => {
    const R = [['pancakes', 'flour', 'g', [40, 50, 60]], ['pancakes', 'milk', 'ml', [100, 120, 150]], ['soup', 'stock', 'ml', [150, 200, 250]], ['a crumble', 'flour', 'g', [30, 40, 50]],
      ['risotto', 'rice', 'g', [60, 70, 75, 80]], ['pasta bake', 'pasta', 'g', [75, 80, 90, 100]], ['porridge', 'oats', 'g', [40, 50, 60]], ['a rice pudding', 'milk', 'ml', [150, 200, 250]], ['a curry', 'coconut milk', 'ml', [80, 100, 120]]];
    for (;;) {
      const [dish, ing, s, per] = pick(R), b = s === 'g' ? 'kg' : 'litres', p = pick([2, 4, 6, 8]), a = pick(per) * p, half = Math.random() < .3, k = half ? pick([1.5, 2.5]) : ri(2, 6), q = p * k, tot = nuR(a * k), T = nuR(tot / 1000);
      if (!Number.isInteger(q) || q > 40 || tot % 10 !== 0 || tot < 400 || a >= 1000 || String(a).replace(/0+$/, '').length > 2) continue;
      const nm_ = b === 'kg' ? 'kilograms' : 'litres', how = `the amount of ${ing} needed`;
      return W(`A recipe for ${dish} for ${p} people uses ${a} ${s} of ${ing}. Work out ${how} for ${q} people. Give your answer in ${nm_}.`, T,
        [`${q} ÷ ${p} = ${k}, so ${k} times as much`, `${a} × ${k} = ${tot} ${s}`, `${tot} ÷ 1000 = ${nstr(T)} ${b}`],
        {suf: ' ' + b, wrongs: miss(T, [[String(tot), `That is in ${s}. The question asks for ${nm_}: divide by 1000.`], [nstr(nuR(tot / 100)), `${nuFact(b, s)}: divide by 1000, not 100.`], [nstr(nuR(a / 1000 * q)), `That is for ${q} lots of ${p} people. Work out how many times as many people first: ${q} ÷ ${p} = ${k}.`]])});
    }
  }});
T({id: 'nu-3b', type: 3, needs: ['UM4', 'F15'], areas: ['NU', 'FD'], skel: 'which-is-more-and-by-how-much-mixed-units', ctx: 'travel', style: 'edexcel', cur: '', marks: 3,
  desc: 'two people\'s suitcases, ribbons, jugs, runs or parcels, one amount as a decimal and one in the smaller unit or in two units: who has more, and the difference in either unit',
  gen: () => {
    const S = [['suitcase', 'heavier', 'kg', 'g', 15, 23, (a, x) => `${a}'s suitcase has a mass of ${x}.`], ['ribbon', 'longer', 'm', 'cm', 1, 4, (a, x) => `${a} has a ribbon ${x} long.`],
      ['jug of water', 'more water', 'litres', 'ml', 1, 3, (a, x) => `${a}'s jug holds ${x} of water.`], ['run', 'longer', 'km', 'm', 2, 9, (a, x) => `${a} runs ${x}.`],
      ['parcel', 'heavier', 'kg', 'g', 1, 6, (a, x) => `${a}'s parcel has a mass of ${x}.`], ['plank', 'longer', 'm', 'cm', 1, 3, (a, x) => `${a} has a plank of wood ${x} long.`]];
    for (;;) {
      const [thing, more, b, s, lo, hi, say] = pick(S), f = nuF[b], [n1, n2] = two(), A = nuAmt(f, lo, hi), d = pick(f === 100 ? [5, 8, 12, 15, 20, 25, 35, 40] : [20, 45, 50, 80, 120, 150, 250, 300, 450]), B = A + (Math.random() < .5 ? d : -d);
      if (B <= 0 || B % f === 0) continue;
      const mixed = Math.random() < .4, Bw = Math.floor(B / f), Bp = B % f, xB = mixed && Bw > 0 ? nuMix(Bw, Bp, b, s) : `${B} ${s}`, xA = nuQ(nuR(A / f), b), big = Math.random() < .5, who = A > B ? n1 : n2;
      const ans = big ? nuR(d / f) : d, unit = big ? b : s;
      if (big && !Number.isInteger(nuR(ans * 1000))) continue;
      return W(`${say(n1, xA)} ${say(n2, xB)} Whose ${more === 'more water' ? 'jug holds more water' : thing + ' is ' + more}? Work out the difference in ${nuName[unit]}.`, ans,
        [`${xA} = ${A} ${s}`, ...(mixed && Bw > 0 ? [`${xB} = ${B} ${s}`] : []), `${Math.max(A, B)} − ${Math.min(A, B)} = ${d} ${s}`, ...(big ? [`${d} ${s} = ${nstr(ans)} ${b}`] : [])],
        {suf: ' ' + unit, pick: {opts: [n1, n2], a: who}, wrongs: miss(ans, big ? [[String(d), `That is in ${s}. Divide by ${f} for ${nuName[b]}.`]] : [[nstr(nuR(d / f)), `That is in ${b}. Multiply by ${f} for ${nuName[s]}.`]])});
    }
  }});
T({id: 'nu-3c', type: 3, needs: ['MO5', 'UM3'], areas: ['NU', 'FM'], skel: 'price-per-kg-buy-in-grams', ctx: 'shopping', style: 'ocr', cur: '£', marks: 2,
  desc: 'a price per kilogram (or per metre), buying an amount in grams (or centimetres): the cost, through 100 g, 250 g or 200 g',
  gen: () => {
    const S = [['Apples', 'kg', 'g', 120, 360, 'cost'], ['Cheese', 'kg', 'g', 600, 1200, 'costs'], ['Grapes', 'kg', 'g', 200, 480, 'cost'], ['Mixed nuts', 'kg', 'g', 800, 1600, 'cost'], ['Minced beef', 'kg', 'g', 500, 900, 'costs'],
      ['Fabric', 'm', 'cm', 400, 1200, 'costs'], ['Rope', 'm', 'cm', 120, 300, 'costs'], ['Carrots', 'kg', 'g', 60, 150, 'cost']];
    for (;;) {
      const [item, b, s, lo, hi, verb] = pick(S), f = nuF[b], way = pick([4, 5, 10]), part = f / way, k = ri(2, way - 1) + (Math.random() < .25 ? way : 0), price = 10 * ri(lo / 10, hi / 10);
      if (price % way !== 0 || k % way === 0 || k > 9) continue;
      const one = price / way, cost = one * k, amt = part * k, ask = cost < 100 ? 'in pence' : 'in pounds (£)';
      if (String(one).replace(/0+$/, '').length > 2 || k === 1) continue;
      const g = v => v < 100 ? `${v}p` : mon(v / 100);
      return W(`${item} ${verb} ${g(price)} per ${b === 'kg' ? 'kilogram' : 'metre'}. Work out the cost of ${amt} ${s} of ${item.toLowerCase()}. Give your answer ${ask}.`, cost < 100 ? cost : cost / 100,
        [`1 ${b} = ${f} ${s}, so ${part} ${s} costs ${g(price)} ÷ ${way} = ${g(one)}`, `${amt} ${s} is ${k} lots of ${part} ${s}: ${k} × ${g(one)} = ${g(cost)}`],
        {...(cost < 100 ? {suf: 'p'} : {pre: '£'}), wrongs: miss(cost < 100 ? cost : cost / 100, [[nstr(cost < 100 ? price * k : price * k / 100), `That uses the price of 1 ${b} for each ${part} ${s}. First find the cost of ${part} ${s}: ${g(price)} ÷ ${way}.`]])});
    }
  }});
T({id: 'nu-4a', type: 4, needs: ['UM4', 'F15'], areas: ['NU', 'FD'], skel: 'three-amounts-in-mixed-units-total-then-more', ctx: 'travel', style: 'cam', cur: '', marks: 5, hub: 'core',
  desc: 'in parts: three stages of a walk, three parcels or three pieces cut from a plank, each written differently: one in the larger unit, the total, then how much more (or how much is left) in the smaller unit',
  gen: () => {
    const name = nm(), St = pick([
      {b: 'km', s: 'm', lo: 1, hi: 3, stem: (x, y, z) => `${name} walks a route in three stages. The stages are ${x}, ${y} and ${z} long.`, tot: 'the total length of the route', c: (G) => `${name} wants to walk ${G} km in total. How many more metres does ${name} need to walk?`, more: true},
      {b: 'kg', s: 'g', lo: 1, hi: 4, stem: (x, y, z) => `${name} posts three parcels. Their masses are ${x}, ${y} and ${z}.`, tot: 'the total mass of the three parcels', c: (G) => `The three parcels go in a bag that can hold up to ${G} kg. How many more grams can go in the bag?`, more: true},
      {b: 'm', s: 'cm', lo: 1, hi: 2, stem: (x, y, z) => `${name} cuts three pieces from a plank of wood. The pieces are ${x}, ${y} and ${z} long.`, tot: 'the total length of the three pieces', c: (G) => `The plank was ${G} m long. How much of the plank is left? Give your answer in centimetres.`, more: false}]);
    for (;;) {
      const f = nuF[St.b], A = nuAmt(f, St.lo, St.hi), Bv = f === 1000 ? ri(21, 95) * 10 : ri(15, 85), Cw = ri(St.lo, St.hi), Cp = nuPart(f), C = Cw * f + Cp, tot = A + Bv + C;
      if (A % f === 0 || C % f === 0) continue;
      const G = Math.ceil(tot / f) + (Math.random() < .5 ? 0 : 1), left = G * f - tot;
      if (left <= 0 || left === f) continue;
      const xA = nuQ(nuR(A / f), St.b), xB = `${Bv} ${St.s}`, xC = nuMix(Cw, Cp, St.b, St.s), cB = nuR(C / f), T = nuR(tot / f), slip = +`${Cw}.${Cp}`;
      return P(St.stem(...shuf([xA, xB, xC])), [
        W(`Write ${xC} in ${nuName[St.b]}.`, cB, [`${Cp} ${St.s} = ${nstr(nuR(Cp / f))} ${St.b}`, `${Cw} + ${nstr(nuR(Cp / f))} = ${nstr(cB)} ${St.b}`], {suf: ' ' + St.b, marks: 1, wrongs: miss(cB, [[nstr(slip), `Keep the zeros that hold the places: ${Cp} ${St.s} is ${nstr(nuR(Cp / f))} ${St.b}.`]])}),
        W(`Work out ${St.tot}. Give your answer in ${nuName[St.b]}.`, T, [`${xB} = ${nstr(nuR(Bv / f))} ${St.b}`, `${nstr(nuR(A / f))} + ${nstr(nuR(Bv / f))} + ${nstr(cB)} = ${nstr(T)} ${St.b}`], {suf: ' ' + St.b, marks: 2, wrongs: miss(T, [[nstr(nuR(A / f + Bv + cB)), `${xB} is in ${St.s}. Change it into ${St.b} before you add.`]])}),
        W(St.c(G), left, [`${G} ${St.b} = ${G * f} ${St.s}`, `${nstr(T)} ${St.b} = ${tot} ${St.s}`, `${G * f} − ${tot} = ${left} ${St.s}`], {suf: ' ' + St.s, marks: 2, wrongs: miss(left, [[nstr(nuR(left / f)), `That is in ${St.b}. The question asks for ${nuName[St.s]}.`]])})]);
    }
  }});
T({id: 'nu-4b', type: 4, needs: ['P3', 'UM3'], areas: ['NU', 'RP'], skel: 'best-value-packs-in-different-units', ctx: 'shopping', style: 'aqa', cur: '£', marks: 3, tw: ['convert'],
  desc: 'two packs of the same thing, one in g (or ml) and one in kg (or litres): which is better value, and the cost of 100 g (or ml) in the better pack, or how much cheaper it is',
  gen: () => {
    const S = [['cereal', 'g', 'kg', 'box'], ['rice', 'g', 'kg', 'bag'], ['pasta', 'g', 'kg', 'bag'], ['dog food', 'g', 'kg', 'bag'], ['orange juice', 'ml', 'litres', 'carton'], ['washing-up liquid', 'ml', 'litres', 'bottle'], ['cola', 'ml', 'litres', 'bottle']];
    for (;;) {
      const [item, s, b, box] = pick(S), nA = pick([2, 3, 4, 5, 6, 7, 8, 9]), kB = pick([1, 2]), nB = kB * 10, uA = ri(8, 60), uB = ri(8, 60);
      if (Math.abs(uA - uB) < 3 || Math.abs(uA - uB) > 12) continue;
      const pA = uA * nA, pB = uB * nB, better = uA < uB ? 'A' : 'B', g = v => v < 100 ? `${v}p` : mon(v / 100), diffAsk = Math.random() < .4, ans = diffAsk ? Math.abs(uA - uB) : Math.min(uA, uB);
      if (pA < 50 || pB > 1500) continue;
      const tail = diffAsk ? `How much cheaper is 100 ${s} in the better pack? Give your answer in pence.` : `Work out the cost of 100 ${s} in the better pack, in pence.`;
      return W(`A shop sells ${item} in two sizes. Pack A is ${nA === 8 ? 'an' : 'a'} ${nA * 100} ${s} ${box} for ${g(pA)}. Pack B is a ${kB} ${nuOne(b)} ${box} for ${g(pB)}. Which pack is better value? ${tail}`, ans,
        [`Pack A: ${nA * 100} ${s} = ${nA} × 100 ${s}, ${g(pA)} ÷ ${nA} = ${uA}p for 100 ${s}`, `Pack B: ${kB} ${kB === 1 ? nuOne(b) : b} = ${nB * 100} ${s} = ${nB} × 100 ${s}, ${g(pB)} ÷ ${nB} = ${uB}p for 100 ${s}`, `${Math.min(uA, uB)}p is less than ${Math.max(uA, uB)}p, so Pack ${better} is better value`, ...(diffAsk ? [`${Math.max(uA, uB)} − ${Math.min(uA, uB)} = ${ans}p`] : [])],
        {suf: 'p', pick: {opts: ['Pack A', 'Pack B'], a: 'Pack ' + better}, wrongs: miss(ans, [[String(Math.round(pB / kB)), `That is the cost of 1 ${nuOne(b)}. Compare 100 ${s} with 100 ${s}.`]])});
    }
  }});
T({id: 'nu-4c', type: 4, needs: ['UM5', 'WD1'], areas: ['NU'], skel: 'full-ones-and-what-is-left', ctx: 'work', style: 'edexcel', cur: '', marks: 3, tw: ['convert', 'interpret'],
  desc: 'an amount in the larger unit shared into equal cups, pieces, bags or pots in the smaller unit: how much is left over, or how much more would make one more',
  gen: () => {
    const name = nm(), S = [
      [(T, p) => `A water cooler holds ${T} of water. Cups are filled with ${p} ml each until no more full cups can be filled.`, 'ml', 'litres', [200, 300, 400], 'full cups', 'cup'],
      [(T, p) => `A reel holds ${T} of ribbon. ${name} cuts as many pieces ${p} cm long as possible.`, 'cm', 'm', [30, 40, 60, 70, 80], 'pieces', 'piece'],
      [(T, p) => `A sack holds ${T} of flour. The flour is put into as many ${p} g bags as possible.`, 'g', 'kg', [200, 300, 400, 600], 'full bags', 'bag'],
      [(T, p) => `A tin holds ${T} of paint. ${name} fills as many ${p} ml pots as possible.`, 'ml', 'litres', [200, 300, 400, 600], 'full pots', 'pot'],
      [(T, p) => `A rope is ${T} long. ${name} cuts it into as many lengths of ${p} cm as possible.`, 'cm', 'm', [30, 40, 60, 70, 80, 90], 'lengths', 'length'],
      [(T, p) => `A bag holds ${T} of compost. Plant pots are filled with ${p} g each until no more pots can be filled.`, 'g', 'kg', [300, 400, 600, 700], 'full pots', 'pot']];
    for (;;) {
      const [say, s, b, ps, full, one] = pick(S), f = b === 'm' ? 100 : 1000, p = pick(ps), q = ri(5, 24), r = (f === 100 ? ri(1, p - 1) : 10 * ri(1, p / 10 - 1)), tot = q * p + r, T = nuR(tot / f);
      if (!Number.isInteger(nuR(T * 100)) || T < 1.5) continue;
      const more = Math.random() < .35, ans = more ? p - r : r;
      return W(`${say(nuQ(T, b), p)} ${more ? `How much more is needed for one more ${one}? Give your answer in ${nuName[s]}.` : `How much is left over? Give your answer in ${nuName[s]}.`}`, ans,
        [`${nuQ(T, b)} = ${tot} ${s}`, `${tot} ÷ ${p} = ${q} remainder ${r}`, `${q} ${full}, ${r} ${s} left over`, ...(more ? [`${p} − ${r} = ${ans} ${s}`] : [])],
        {suf: ' ' + s, wrongs: miss(ans, [[String(q), `${q} is the number of ${full}. The question asks how much ${more ? 'more is needed' : 'is left'}, in ${s}.`], ...(more ? [[String(r), `${r} ${s} is what is left. One more ${one} needs ${p} ${s}: ${p} − ${r}.`]] : [[String(p - r), `That is how much more would make one more ${one}. The question asks what is left.`]])])});
    }
  }});
T({id: 'nu-5a', type: 5, needs: ['UM5', 'F16', 'MO6'], areas: ['NU', 'FM'], skel: 'total-in-the-larger-unit-packs-needed-is-the-money-enough', ctx: 'school', style: 'cam', cur: '$', marks: 6, tw: ['interpret'],
  desc: 'in parts: juice for a party, edging for a path or flour for loaves: the total in the other unit, how many packs to buy (round up), and whether the money is enough (and by how much)',
  gen: () => {
    for (;;) {
      const St = pick([
        () => { const c = pick([200, 250]), per = 1000 / c, L = ri(5, 17), N = per * L, bs = pick([2, 3]), k = Math.ceil(L / bs), pr = pick([125, 150, 175, 185, 210, 240, 265]);
          if (L % bs === 0) return null;
          return {k, pr, stem: `A school buys juice for a party for ${N} students. Each student has one ${c} ml cup of juice. Juice is sold in ${bs} litre bottles costing ${mon(pr / 100, '$')} each.`,
            a: W('Work out the amount of juice needed, in litres.', L, [`${per} cups of ${c} ml make 1 litre`, `${N} ÷ ${per} = ${L} litres`], {suf: ' litres', marks: 1, wrongs: miss(L, [[String(N * c), `That is in ml. 1 litre = 1000 ml.`]])}),
            b: W('Work out how many bottles of juice the school needs to buy.', k, [`${L} ÷ ${bs} = ${Math.floor(L / bs)} remainder ${L % bs}`, `${Math.floor(L / bs)} bottles is not enough, so ${k} bottles`], {marks: 2, wrongs: miss(k, [[String(k - 1), `${k - 1} bottles hold only ${(k - 1) * bs} litres. Round up.`]])}), what: 'the juice', who: 'The school'}; },
        () => { const p = pick([50, 60, 80]), k = ri(6, 12), len = (k - 1) * p + ri(1, p - 1) + 0, Lm = nuR(len / 100), pr = pick([240, 275, 320, 350, 425, 460]);
          if (!Number.isInteger(nuR(Lm * 10)) && !Number.isInteger(nuR(Lm * 100))) return null;
          return {k, pr, stem: `${nm()} puts edging along a garden path ${nuQ(Lm, 'm')} long. Edging strips are ${p} cm long and cost ${mon(pr / 100, '$')} each.`,
            a: W('Write the length of the path in centimetres.', len, [`1 m = 100 cm`, `${nstr(Lm)} × 100 = ${len} cm`], {suf: ' cm', marks: 1, wrongs: miss(len, [[nstr(nuR(Lm * 10)), `1 m = 100 cm: multiply by 100, not 10.`]])}),
            b: W('Work out how many strips are needed to go along the whole path.', k, [`${len} ÷ ${p} = ${k - 1} remainder ${len - (k - 1) * p}`, `${k - 1} strips are not enough, so ${k} strips`], {marks: 2, wrongs: miss(k, [[String(k - 1), `${k - 1} strips cover only ${(k - 1) * p} cm. Round up.`]])}), what: 'the strips', who: 'The edging'}; },
        () => { const g = pick([300, 350, 400, 450, 500]), N = ri(3, 12), tot = g * N, T = nuR(tot / 1000), bg = pick([500, 1000, 2000]), k = Math.ceil(tot / bg), pr = bg === 500 ? pick([65, 80, 95, 110]) : pick([115, 140, 165, 190, 220, 345]);
          if (tot % bg === 0) return null;
          const bs = nuR(bg / 1000), bagW = bg === 500 ? '500 g' : `${bs} kg`;
          return {k, pr, stem: `A baker makes ${N} loaves of bread. Each loaf needs ${g} g of flour. Flour is sold in ${bagW} bags costing ${mon(pr / 100, '$')} each.`,
            a: W('Work out the total mass of flour needed, in kilograms.', T, [`${N} × ${g} = ${tot} g`, `${tot} ÷ 1000 = ${nstr(T)} kg`], {suf: ' kg', marks: 1, wrongs: miss(T, [[String(tot), 'That is in grams. Divide by 1000 for kilograms.']])}),
            b: W('Work out how many bags of flour the baker needs to buy.', k, [`${tot} ÷ ${bg} = ${k - 1} remainder ${tot - (k - 1) * bg}`, `${k - 1} bag${k - 1 === 1 ? ' is' : 's are'} not enough, so ${k} bags`], {marks: 2, wrongs: miss(k, [[String(k - 1), `${k - 1} bags hold only ${nstr(nuR((k - 1) * bs))} kg. Round up.`]])}), what: 'the flour', who: 'The baker'}; }]);
      const Q = St();
      if (!Q || Q.k > 12 || Q.k < 2) continue;
      const cost = Q.k * Q.pr, gap = pick([35, 50, 65, 80, 120, 150, 210]), ok = Math.random() < .5, budget = ok ? cost + gap : cost - gap;
      if (budget <= 0 || budget % 5 !== 0) continue;
      const B = mon(budget / 100, '$'), C = mon(cost / 100, '$');
      return P(Q.stem, [Q.a, Q.b,
        W(`${Q.who === 'The edging' ? 'There is' : Q.who + ' has'} ${B} to spend on ${Q.what}. Is this enough? Work out how much money would be left over, or how much more is needed.`, gap / 100,
          [`${Q.k} × ${mon(Q.pr / 100, '$')} = ${C}`, ok ? `${B} − ${C} = ${mon(gap / 100, '$')} left over, so yes` : `${C} − ${B} = ${mon(gap / 100, '$')} more is needed, so no`],
          {pre: '$', marks: 3, pick: {opts: ['Yes', 'No'], a: ok ? 'Yes' : 'No'}})]);
    }
  }});
T({id: 'nu-5b', type: 5, needs: ['UM4', 'F15'], areas: ['NU'], skel: 'find-the-mistake-adding-mixed-units', ctx: 'measures', style: 'aqa', cur: '', marks: 3, tw: ['error'],
  desc: 'a student adds (or takes away) an amount in the larger unit and one in the smaller unit and gets it wrong in one of four ways (varies): name the mistake, give the right answer',
  gen: () => {
    const O = {raw: 'Added the numbers without changing to the same unit', fact: 'Divided by the wrong number to change the units', sub: 'Took away instead of adding', small: 'Gave the answer in the smaller unit, not the larger one'};
    const S = [['kg', 'g', 1, 6, (a, x, y, t) => `${a} has two parcels. One has a mass of ${x} and the other has a mass of ${y}. ${a} works out their total mass in kilograms and writes ${t}.`],
      ['m', 'cm', 1, 4, (a, x, y, t) => `${a} has two pieces of ribbon, ${x} long and ${y} long. ${a} works out their total length in metres and writes ${t}.`],
      ['litres', 'ml', 1, 3, (a, x, y, t) => `${a} pours ${x} of water and then ${y} of water into a bucket. ${a} works out the total in litres and writes ${t}.`],
      ['km', 'm', 2, 9, (a, x, y, t) => `${a} walks ${x} and then ${y}. ${a} works out the total distance in kilometres and writes ${t}.`]];
    for (;;) {
      const [b, s, lo, hi, say] = pick(S), f = nuF[b], name = nm(), A = nuAmt(f, lo, hi), Bs = Math.random() < .45 ? pick(f === 100 ? [ri(2, 9)] : [ri(11, 99)]) : (f === 100 ? ri(11, 95) : ri(11, 95) * 10 + pick([0, 5])), right = nuR((A + Bs) / f), a = nuR(A / f);
      const fBad = f === 100 ? 10 : 100, wrong = {raw: nuR(a + Bs), fact: nuR(a + Bs / fBad), small: A + Bs};
      if (A > Bs) wrong.sub = nuR((A - Bs) / f);
      const keys = Object.keys(wrong).filter(k => wrong[k] !== right && Number.isFinite(wrong[k]));
      const vals = keys.map(k => wrong[k]);
      if (new Set(vals).size !== vals.length || keys.length < 3) continue;
      const kind = pick(keys), others = shuf(keys.filter(k => k !== kind)).slice(0, 2), shown = `${nstr(wrong[kind])} ${b}`;
      return W(`${say(name, nuQ(a, b), `${Bs} ${s}`, shown)} ${name} is wrong. What mistake did ${name} make? Work out the correct total in ${nuName[b]}.`, right,
        [`${Bs} ${s} = ${Bs} ÷ ${f} = ${nstr(nuR(Bs / f))} ${b}`, `${nstr(a)} + ${nstr(nuR(Bs / f))} = ${nstr(right)} ${b}`, `${name}: ${O[kind][0].toLowerCase() + O[kind].slice(1)}`],
        {suf: ' ' + b, pick: {opts: shuf([kind, ...others]).map(k => O[k]), a: O[kind]}});
    }
  }});
})();
// wp-batch-32-transformations.js
(() => {
var txM = v => String(v).replace('-', '−'), txP = p => `(${txM(p[0])}, ${txM(p[1])})`, txA = p => `(${p[0]},${p[1]})`, txV = (a, b) => `⟮${txM(a)}|${txM(b)}⟯`;
var txWords = (dx, dy) => [dx && `${Math.abs(dx)} ${dx > 0 ? 'right' : 'left'}`, dy && `${Math.abs(dy)} ${dy > 0 ? 'up' : 'down'}`].filter(Boolean).join(' and ');
var txMove = (a, b) => txWords(b[0] - a[0], b[1] - a[1]);
var txIn = S => S.every(p => Number.isInteger(p[0]) && Number.isInteger(p[1]) && Math.abs(p[0]) <= 5 && Math.abs(p[1]) <= 5);
var txSame = (S, T_) => S.every(p => T_.some(r => r[0] === p[0] && r[1] === p[1]));
var txGap = (p, r) => Math.max(Math.abs(p[0] - r[0]), Math.abs(p[1] - r[1]));
var txApart = (S, T_) => { const box = U => [0, 1].map(i => [Math.min(...U.map(t => t[i])), Math.max(...U.map(t => t[i]))]), [x1, y1] = box(S), [x2, y2] = box(T_);
  return (x1[1] < x2[0] || x2[1] < x1[0] || y1[1] < y2[0] || y2[1] < y1[0]) && S.every(p => T_.every(r => txGap(p, r) >= 2)); };
var txTri = (p, q_) => { if (!p) do { p = ri(1, 3); q_ = ri(1, 3); } while (p === q_); const A = [ri(-5, 5), ri(-5, 5)]; return [A, [A[0] + p * pick([1, -1]), A[1]], [A[0], A[1] + q_ * pick([1, -1])]]; };
var txShape = (S, lab) => ({p: S, lab: lab.split('')}), txImg = (S, lab) => ({p: S, lab: lab === "'" ? ['A′', 'B′', 'C′'] : lab.split(''), img: true});
var txT = (a, b) => ([x, y]) => [x + a, y + b];
var txRef = (v, m) => ([x, y]) => v ? [2 * m - x, y] : [x, 2 * m - y];
var txDiag = s => ([x, y]) => [s * y + 0, s * x + 0];
var txRot = (c, t) => ([x, y]) => { const u = x - c[0], v = y - c[1]; return t === 1 ? [c[0] - v, c[1] + u] : t === 2 ? [c[0] - u, c[1] - v] : [c[0] + v, c[1] - u]; };
var txEnl = (c, k) => ([x, y]) => [c[0] + k * (x - c[0]) + 0, c[1] + k * (y - c[1]) + 0];
var txTurn = t => t === 2 ? '180°' : t === 1 ? '90° anticlockwise' : '90° clockwise';
var txNotes = (right, list) => Object.fromEntries(list.filter(([p]) => String(p) !== String(right)).reverse().map(([p, n]) => [String(p), n]));
var txAt = P => P.map(p => p.join()).join(';'), txABC = (P, l) => P.map((p, i) => `${l[i]} ${txP(p)}`).join(', ');
var txDraw = (q_, I, lab, steps, fig, wrong, marks) => { const on = P => P.every(p => Number.isInteger(p[0]) && Number.isInteger(p[1]) && Math.abs(p[0]) <= 5 && Math.abs(p[1]) <= 5), same = P => P.every(p => I.some(r => String(r) === String(p)));
  const seen = new Set(), pnotes = wrong.filter(([P]) => on(P) && !same(P) && !seen.has(txAt(P)) && seen.add(txAt(P))).map(([P, n]) => [txAt(P), n]);
  const l = lab === "'" ? ['A′', 'B′', 'C′'] : lab.split('');
  return W(q_, txAt(I), steps, {kind: 'plot', poly: true, fig: {grid: {...fig, after: [{p: I, lab: l, img: true}]}}, pnotes, aTxt: txABC(I, l), ...(marks ? {marks} : {})}); };
var txK = k => k === .5 ? '{1/2}' : k === -.5 ? '−{1/2}' : txM(k);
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
})();
// wp-batch-33-shapes-symmetry.js
(() => {
var syReg = (n, r = 3) => Array.from({length: n}, (_, k) => { const t = Math.PI / 2 + Math.PI / n + 2 * Math.PI * k / n; return [Math.round(r * Math.cos(t) * 1000) / 1000, Math.round(r * Math.sin(t) * 1000) / 1000]; });
var sySh = {
  'square': [4, 4, 4, [[0, 0], [4, 0], [4, 4], [0, 4]]], 'rectangle': [4, 2, 2, [[0, 0], [6, 0], [6, 3.5], [0, 3.5]]], 'rhombus': [4, 2, 2, [[0, 0], [4, 0], [6.4, 3.2], [2.4, 3.2]]],
  'parallelogram': [4, 0, 2, [[0, 0], [5, 0], [7, 3], [2, 3]]], 'kite': [4, 1, 1, [[3, 0], [6, 4], [3, 6], [0, 4]]], 'isosceles trapezium': [4, 1, 1, [[0, 0], [7, 0], [5.5, 3], [1.5, 3]]],
  'isosceles triangle': [3, 1, 1, [[0, 0], [5, 0], [2.5, 5]]], 'equilateral triangle': [3, 3, 3, syReg(3)], 'scalene triangle': [3, 0, 1, [[0, 0], [7, 0], [2, 4]]],
  'regular pentagon': [5, 5, 5, syReg(5)], 'regular hexagon': [6, 6, 6, syReg(6)], 'regular octagon': [8, 8, 8, syReg(8)]};
var syA = s => (/^[aeiou]/.test(s) ? 'an ' : 'a ') + s;
var syLines = n => n === 0 ? 'no lines of symmetry' : n === 1 ? '1 line of symmetry' : `${n} lines of symmetry`;
var syFig = (s, words) => ({shape: {k: 'pm', words, it: [{t: 'poly', p: sySh[s][3]}], nonote: true}});
var syThing = () => pick(['a badge', 'a tile', 'a logo', 'a window', 'a sign', 'a mat', 'a coaster', 'a kite for a festival', 'a sticker', 'a mirror']);
var syIntro = (th, s) => pick([`The diagram shows ${th} in the shape of ${syA(s)}.`, `${nm()} designs ${th} in the shape of ${syA(s)}, as shown.`, `${nm()} cuts out ${th} in the shape of ${syA(s)}, as shown.`, `This is ${th}. It is the shape of ${syA(s)}.`, `${nm()} draws ${th} shaped like ${syA(s)}, as shown.`]);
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
T({id: 'sh-2a', type: 2, needs: ['SH2'], areas: ['GS'], skel: 'name-a-triangle-by-sides-or-angles', ctx: 'building', style: 'aqa', cur: '', marks: 1,
  desc: 'a roof frame, sail or garden bed shaped like a triangle, given its sides or its angles: the type of triangle',
  gen: () => {
    const what = pick(['A roof frame', 'A sail', 'A garden bed', 'A shelf bracket', 'A flag', 'A tent end']), cm = /bracket|flag/.test(what) ? 'cm' : 'm';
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
    const ans = pick(Object.keys(N)), wrong = shuf(Object.keys(N).filter(s => s !== ans)).slice(0, 3), who = nm(), thing = pick(['a box', 'a model', 'a gift box', 'a sweet box', 'a lampshade']);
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
T({id: 'sh-4a', type: 4, needs: ['SH10', 'SH5', 'SH6'], areas: ['GS'], skel: 'name-a-shape-from-its-symmetry-and-sides', ctx: 'school', style: 'cam', cur: '', marks: 2,
  desc: 'a shape described by its number of sides, its symmetry and one more fact: its most exact name',
  gen: () => {
    const C = {'An isosceles triangle': [3, 'It has exactly one line of symmetry.'], 'An equilateral triangle': [3, 'It has rotational symmetry of order 3.'], 'A scalene triangle': [3, 'It has no lines of symmetry.'],
      'A parallelogram': [4, 'It has rotational symmetry of order 2, but no lines of symmetry.'], 'A rhombus': [4, 'It has exactly two lines of symmetry, and all its sides are equal.'],
      'A rectangle': [4, 'It has exactly two lines of symmetry, and all its angles are 90°.'], 'A kite': [4, 'It has exactly one line of symmetry, and no parallel sides.'],
      'An isosceles trapezium': [4, 'It has exactly one line of symmetry, and one pair of parallel sides.'], 'A square': [4, 'It has four lines of symmetry.'],
    };
    const ans = pick(Object.keys(C)), [n, clue] = C[ans], key = s => s.replace(/^An? /, '').toLowerCase(), info = s => sySh[key(s)];
    const near = shuf(Object.keys(C).filter(s => s !== ans && C[s][0] === n)), wrong = near.slice(0, 3);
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
})();
// wp-batch-34-data-graphs.js
(() => {
var sgPart = (T, n, step) => { for (;;) { const c = Array.from({length: n - 1}, () => step * ri(1, Math.floor(T / step / n) + 1)), last = T - c.reduce((a, b) => a + b, 0); if (last >= step && last % step === 0 && new Set([...c, last]).size === n) return [...c, last]; } };
var sgCap = w => w[0].toUpperCase() + w.slice(1);
T({id: 'sg-1a', type: 1, needs: ['DG7'], areas: ['SG'], skel: 'pie-chart-number-or-total', ctx: 'school', style: 'plain', cur: '', marks: 2,
  desc: 'a pie chart of how pupils travel, their favourite fruit or pets (drawn, angles shown): the number in one sector from the total, or the total from one sector',
  gen: () => {
    const T_ = pick([18, 24, 30, 36, 40, 45, 60, 72, 90]), per = 360 / T_, [topic, cats] = pick([['how a class travels to school', ['Walk', 'Bus', 'Car', 'Bike']], ['the favourite fruit of a group', ['Apple', 'Banana', 'Grapes', 'Mango']], ['the pets owned by a group', ['Dog', 'Cat', 'Fish', 'Rabbit']], ['the sport a club likes best', ['Football', 'Netball', 'Tennis', 'Swimming']]]);
    const n = sgPart(T_, 4, 1), ang = n.map(v => v * per), i = ri(0, 3), back = [10, 20].includes(per) && Math.random() < .6;
    const q = back ? `The pie chart shows ${topic}. ${n[i]} chose ${cats[i]}. How many are in the group altogether?` : `The pie chart shows ${topic}. There are ${T_} altogether. How many chose ${cats[i]}?`;
    return W(q, back ? T_ : n[i], back ? [`${cats[i]}: ${ang[i]}° for ${n[i]}, so ${nstr(per)}° for each one`, `360 ÷ ${nstr(per)} = ${T_}`] : [`${ang[i]}° out of 360° is ${fs(ang[i], 360)}`, `${fs(ang[i], 360)} of ${T_} = ${n[i]}`],
      {fig: {chart: {type: 'pie', show: 'angles', sectors: cats.map((c, j) => [c, ang[j]])}}, wrongs: miss(back ? T_ : n[i], back ? [[String(n[i] * 4), 'The sectors are not all the same size. Use the angle out of 360°.']] : [[String(ang[i]), 'That is the angle. Find that fraction of the total.']])});
  }});
T({id: 'sg-1b', type: 1, needs: ['DG8'], areas: ['SG'], skel: 'line-graph-change-between-two-times', ctx: 'nature', style: 'plain', cur: '', marks: 1,
  desc: 'a line graph of temperature through a day, a plant\'s height over weeks or a dog\'s weight over months (drawn): how much it changed between two times',
  gen: () => {
    for (;;) {
      const [title, cats, step, u, lo] = pick([['the temperature in a garden', ['8 am', '10 am', '12 pm', '2 pm', '4 pm', '6 pm'], 2, '°C', 4], ['the height of a plant', ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'], 2, 'cm', 0], ['the weight of a puppy', ['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6'], 1, 'kg', 0], ['the number of people in a café', ['9 am', '10 am', '11 am', '12 pm', '1 pm', '2 pm'], 5, 'people', 0]]);
      const vals = [lo + step * ri(0, 2)]; for (let k = 1; k < 6; k++) vals.push(vals[k - 1] + step * ri(/plant|puppy/.test(title) ? 0 : -2, 3));
      const ymax = step * 10; if (vals.some(v => v < 0 || v > ymax)) continue;
      const a = ri(0, 3), b = ri(a + 2, 5), d = vals[b] - vals[a]; if (d <= 0 || vals[a] === 0) continue;
      return W(`The line graph shows ${title}. How much did it go up from ${cats[a]} to ${cats[b]}?`, d, [`${cats[a]}: ${vals[a]}, ${cats[b]}: ${vals[b]}`, `${vals[b]} − ${vals[a]} = ${d}`],
        {...(u === 'people' ? {} : {suf: ' ' + u}), fig: {chart: {type: 'line', cats, vals, ymax, step, yl: u === 'people' ? 'People' : `${title.includes('temperature') ? 'Temperature' : title.includes('height') ? 'Height' : 'Weight'} (${u})`}},
          wrongs: miss(d, [[String(vals[b]), `That is the value at ${cats[b]}. Take away the value at ${cats[a]}.`], [String(vals[b] + vals[a]), 'Take one from the other to find how much it went up.']])});
    }
  }});
T({id: 'sg-2a', type: 2, needs: ['DG6'], areas: ['SG'], skel: 'stacked-bar-read-the-top-part', ctx: 'school', style: 'aqa', cur: '', marks: 2,
  desc: 'a stacked bar chart of boys and girls in each class, or lunches and packed lunches each day (drawn): the size of the top part of one bar',
  gen: () => {
    const [cats, s1, s2, yl, unit] = pick([[['7A', '7B', '7C', '7D'], 'Boys', 'Girls', 'Pupils', 'girls'], [['Mon', 'Tue', 'Wed', 'Thu'], 'School lunch', 'Packed lunch', 'Pupils', 'packed lunches'], [['Sat', 'Sun', 'Mon', 'Tue'], 'Adults', 'Children', 'Visitors', 'children']]);
    const step = pick([2, 5]), A = cats.map(() => step * ri(2, 5)), B = cats.map(() => step * ri(2, 5)), i = ri(0, 3), ymax = step * 12;
    const what = unit === 'girls' ? `girls are in class ${cats[i]}` : unit === 'children' ? `children came on ${cats[i]}` : `packed lunches were there on ${cats[i]}`;
    return W(`The stacked bar chart shows ${s1.toLowerCase()} and ${s2.toLowerCase()} for each ${unit === 'girls' ? 'class' : 'day'}. How many ${what}?`, B[i],
      [`The whole bar for ${cats[i]} reaches ${A[i] + B[i]}`, `The ${s1.toLowerCase()} part reaches ${A[i]}`, `${A[i] + B[i]} − ${A[i]} = ${B[i]}`],
      {fig: {chart: {type: 'bar', stack: true, cats, series: [{name: s1, vals: A}, {name: s2, vals: B}], ymax, step, yl}}, wrongs: miss(B[i], [[String(A[i] + B[i]), `That is the top of the whole bar. Take away the ${s1.toLowerCase()} part.`], [String(A[i]), `That is the ${s1.toLowerCase()} part.`]])});
  }});
T({id: 'sg-2b', type: 2, needs: ['DG3'], areas: ['SG'], skel: 'two-way-table-missing-cell', ctx: 'school', style: 'edexcel', cur: '', marks: 2,
  desc: 'a two-way table (Year 7 and Year 8 by club, or boys and girls by lunch) with totals and some cells missing: one missing number',
  gen: () => {
    const [r1, r2, cols, who] = pick([['Year 7', 'Year 8', ['Art', 'Music', 'Sport'], 'pupils'], ['Boys', 'Girls', ['Hot lunch', 'Sandwich', 'Home'], 'pupils'], ['Adults', 'Children', ['Film', 'Bowling', 'Swimming'], 'people']]);
    const a = cols.map(() => ri(4, 25)), b = cols.map(() => ri(4, 25)), ta = a.reduce((x, y) => x + y), tb = b.reduce((x, y) => x + y), tc = a.map((v, i) => v + b[i]);
    const j = ri(0, 2), k = (j + 1) % 3;
    const table = [['', ...cols, 'Total'], [r1, ...a.map((v, i) => i === k ? '' : v), ta], [r2, ...b.map((v, i) => i === j ? '?' : v), ''], ['Total', ...tc, ta + tb]];
    return W(`The two-way table shows the choices of some ${who}. Work out the missing number marked ?.`, b[j], [`The ${cols[j]} column adds up to ${tc[j]}`, `${tc[j]} − ${a[j]} = ${b[j]}`],
      {table, wrongs: miss(b[j], [[String(tc[j] + a[j]), 'The column adds up to its total, so take away.'], [String(a[j]), `That is the ${r1} number. Use the column total.`]])});
  }});
T({id: 'sg-3a', type: 3, needs: ['DC1'], areas: ['SK'], skel: 'pie-chart-angle-from-a-table', ctx: 'school', style: 'cam', cur: '', marks: 2,
  desc: 'a frequency table (how pupils travel, favourite colour, holiday choice): the angle for one sector of a pie chart',
  gen: () => {
    const T_ = pick([30, 36, 40, 45, 60, 72, 90]), per = 360 / T_, [topic, cats] = pick([['How pupils travel', ['Walk', 'Bus', 'Car', 'Bike']], ['Favourite colour', ['Red', 'Blue', 'Green', 'Yellow']], ['Holiday choice', ['Beach', 'City', 'Camping', 'Skiing']], ['Favourite lesson', ['Maths', 'Art', 'PE', 'Music']]]);
    const n = sgPart(T_, 4, 1), big = [0, 1, 2, 3].filter(j => n[j] > 1), i = pick(big);
    return W(`The table shows ${topic.toLowerCase()} for ${T_} people. They are shown in a pie chart. Work out the angle for ${cats[i]}.`, n[i] * per, [`360° ÷ ${T_} = ${nstr(per)}° for each person`, `${n[i]} × ${nstr(per)} = ${n[i] * per}°`],
      {suf: '°', table: [[topic, 'Frequency'], ...cats.map((c, j) => [c, n[j]])], wrongs: miss(n[i] * per, [[String(n[i]), 'That is the number of people. Each person gets 360 ÷ the total degrees.'], [nstr(Math.round(n[i] * 100 / T_)), 'That is a percentage. A pie chart shares 360°.']])});
  }});
T({id: 'sg-3b', type: 3, needs: ['DG3', 'F17'], areas: ['SG', 'FP'], skel: 'two-way-table-then-percentage', ctx: 'school', style: 'aqa', cur: '', marks: 4, hub: 'core',
  desc: 'in parts: a two-way table of 50, 100 or 200 people (who own a pet, by year group or age): fill in one number, then write a group as a percentage of everyone',
  gen: () => {
    for (;;) {
      const T_ = pick([50, 100, 200]), [r1, r2, c1, c2, who, did] = pick([['Year 7', 'Year 8', 'Has a pet', 'No pet', 'pupils', 'have a pet'], ['Under 16', '16 and over', 'Cinema', 'Theatre', 'people', 'chose the cinema'], ['Boys', 'Girls', 'Walks', 'Does not walk', 'pupils', 'walk to school']]);
      const a = ri(5, T_ / 4), b = ri(5, T_ / 4), c = ri(5, T_ / 4), d = T_ - a - b - c; if (d < 5) continue;
      const pct = (a + c) * 100 / T_; if (!Number.isInteger(pct)) continue;
      return P(`${T_} ${who} were asked a question. The table shows the results.`, [
        W(`Work out the number missing from the table, marked ?.`, d, [`Everyone: ${T_}`, `${T_} − ${a} − ${b} − ${c} = ${d}`], {marks: 2, wrongs: miss(d, [[String(a + b + c), 'That is everyone else. Take them from the total.']])}),
        W(`What percentage of the ${who} ${did}?`, pct, [`${c1}: ${a} + ${c} = ${a + c}`, `${a + c} out of ${T_} = ${pct}%`], {suf: '%', marks: 2, wrongs: miss(pct, [[String(a + c), `That is how many. Write it out of ${T_}, then as a percentage.`]])})],
        {table: [['', c1, c2], [r1, a, b], [r2, c, '?']]});
    }
  }});
T({id: 'sg-4a', type: 4, needs: ['DC4', 'DG7'], areas: ['SK', 'SG'], skel: 'two-pie-charts-different-totals-who-has-more', ctx: 'school', style: 'cam', cur: '', marks: 3, tw: ['interpret'],
  desc: 'two schools\' pie charts of how pupils travel, with different totals: the walk sector angle on each; which school has more walkers, and how many more',
  gen: () => {
    for (;;) {
      const [T1, T2] = shuf([pick([120, 180, 240, 360]), pick([480, 600, 720, 900])]), a1 = pick([30, 45, 60, 90, 120, 150]), a2 = pick([30, 45, 60, 90, 120, 150]), n1 = a1 * T1 / 360, n2 = a2 * T2 / 360;
      if (n1 === n2 || a1 === a2 || (a1 > a2) === (n1 > n2) && Math.random() < .7) continue;
      const [g, A, B] = pick([['walk', 'Hill School', 'Park School'], ['cycle', 'North Academy', 'South Academy'], ['come by bus', 'Lake School', 'River School']]), more = n1 > n2 ? A : B;
      return W(`${A} has ${T1} pupils and ${B} has ${T2} pupils. On each school's pie chart of how pupils travel, the sector for pupils who ${g} is ${a1}° at ${A} and ${a2}° at ${B}. Which school has more pupils who ${g}, and how many more?`, Math.abs(n1 - n2),
        [`${A}: ${a1}/360 of ${T1} = ${n1}`, `${B}: ${a2}/360 of ${T2} = ${n2}`, `${more} has ${Math.abs(n1 - n2)} more`],
        {pick: {opts: [A, B], a: more}, wrongs: miss(Math.abs(n1 - n2), [[String(Math.abs(a1 - a2)), 'That compares the angles. The totals are different, so find each number first.']])});
    }
  }});
T({id: 'sg-4b', type: 4, needs: ['DG11'], areas: ['SG'], skel: 'correlation-in-words-from-a-table', ctx: 'science', style: 'edexcel', cur: '', marks: 2,
  desc: 'a table of pairs (temperature and ice creams, age and value of a car, hours of revision and score, shoe size and phone number digit): the correlation, described in words about the context',
  gen: () => {
    const [x, y, kind, pos, neg, back] = pick([['Temperature (°C)', 'Ice creams sold', 'pos', 'the hotter it is, the more ice creams are sold', '', 'selling more ice creams makes it hotter'], ['Hours of exercise a week', 'Resting heart rate', 'neg', '', 'the more exercise, the lower the heart rate'], ['Hours of revision', 'Test score', 'pos', 'the more revision, the higher the score', '', 'a high score makes people revise more'], ['Hours of TV', 'Minutes spent reading', 'neg', '', 'the more TV, the less reading'], ['Height (cm)', 'Last digit of phone number', 'none', '', '']]);
    const xs = Array.from({length: 5}, (_, i) => [12, 2, 1, 1, 150][['Temperature (°C)', 'Hours of exercise a week', 'Hours of revision', 'Hours of TV', 'Height (cm)'].indexOf(x)] + i * [3, 1, 1, 1, 4][['Temperature (°C)', 'Hours of exercise a week', 'Hours of revision', 'Hours of TV', 'Height (cm)'].indexOf(x)]);
    let ys; for (;;) { ys = kind === 'none' ? xs.map(() => ri(0, 9)) : null; if (!ys) break; const n = 5, mx = xs.reduce((p, q) => p + q) / n, my = ys.reduce((p, q) => p + q) / n, sxy = xs.reduce((p, x, i) => p + (x - mx) * (ys[i] - my), 0), sxx = xs.reduce((p, x) => p + (x - mx) ** 2, 0), syy = ys.reduce((p, y) => p + (y - my) ** 2, 0); if (syy && Math.abs(sxy / Math.sqrt(sxx * syy)) < .4) break; }
    if (!ys) ys = xs.map((_, i) => kind === 'pos' ? 20 + 6 * i + ri(-3, 3) : (/heart/.test(y) ? 80 - 4 * i + ri(-2, 2) : 30 - 3 * i + ri(-1, 1)));
    const O = {pos: `Positive correlation: ${pos || 'as one goes up, so does the other'}`, neg: `Negative correlation: ${neg || 'as one goes up, the other goes down'}`, none: 'No correlation: there is no link between them', cause: kind === 'pos' ? `Positive correlation: ${back}` : kind === 'neg' ? `Positive correlation: ${neg}` : 'Positive correlation: taller people have bigger digits'};
    const wrongNeg = kind === 'pos' ? `Negative correlation: ${pos}` : kind === 'neg' ? `Negative correlation: as one goes up, so does the other` : 'Negative correlation: taller people have smaller digits';
    const ans = O[kind], opts = shuf([...new Set([ans, kind === 'none' ? O.cause : O.none, wrongNeg, kind === 'none' ? 'Positive correlation: as one goes up, so does the other' : O.cause])]);
    const lc = w => w.replace(/ \(.*\)/, '').replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase());
    return W(`The table shows ${lc(x)} and ${lc(y)}. Which describes the correlation?`, ans,
      [kind === 'none' ? 'The values go up and down with no pattern' : `As ${lc(x)} goes up, ${lc(y)} ${kind === 'pos' ? 'mostly goes up' : 'mostly goes down'}`, `So: ${ans}`],
      {kind: 'choice', opts, table: [[x, ...xs], [y, ...ys]], notes: Object.fromEntries(opts.filter(o => o !== ans).map(o => [o, /makes|bigger digits|smaller digits/.test(o) ? 'Describe the pattern; a scatter graph cannot show that one thing causes the other.' : 'Look again at whether the second row goes up, goes down, or neither, as the first row goes up.']))});
  }});
T({id: 'sg-4c', type: 4, needs: ['DC5', 'DG5'], areas: ['SK', 'SG'], skel: 'misleading-bar-chart-scale-not-from-zero', ctx: 'shopping', style: 'aqa', cur: '', marks: 2,
  desc: 'a bar chart whose scale starts well above zero (drawn), and someone\'s claim that one bar is "two (or three) times" another: is the claim right, and why',
  gen: () => {
    for (;;) {
      const step = pick([2, 5, 10]), lo = step * ri(4, 8), cats = pick([['Jan', 'Feb', 'Mar', 'Apr'], ['Shop A', 'Shop B', 'Shop C', 'Shop D'], ['2023', '2024', '2025', '2026']]), vals = cats.map(() => lo + step * ri(1, 6));
      const i = vals.indexOf(Math.min(...vals)), j = vals.indexOf(Math.max(...vals)), r = Math.round((vals[j] - lo) / (vals[i] - lo)); if (i === j || r < 2 || r > 4) continue;
      const who = nm(), what = pick(['sales', 'visitors', 'cakes sold']);
      const ans = `No: the scale starts at ${lo}, so the bars look further apart than the numbers are`;
      const opts = shuf([ans, `Yes: the bar for ${cats[j]} is ${r} times as tall`, `No: ${cats[j]} is ${vals[j] - vals[i]} more, so it is ${vals[j] - vals[i]} times as many`, 'Yes: the bars are the same width, so the heights can be compared']);
      return W(`The bar chart shows ${what}. ${who} says ${cats[j]} had ${what === 'sales' ? `${r} times the sales of` : what === 'visitors' ? `${r} times as many visitors as` : `${r} times as many cakes sold as`} ${cats[i]}. Is ${who} right?`, ans,
        [`The scale starts at ${lo}, not 0`, `${cats[j]}: ${vals[j]}, ${cats[i]}: ${vals[i]}; ${vals[j]} is not ${r} × ${vals[i]}`],
        {kind: 'choice', opts, notes: Object.fromEntries(opts.filter(o => o !== ans).map(o => [o, `Read the numbers on the scale: ${vals[j]} and ${vals[i]}. Where does the scale start?`])),
          fig: {chart: {type: 'bar', cats, vals, ymin: lo, ymax: lo + step * 8, step, yl: sgCap(what)}}});
    }
  }});
T({id: 'sg-5a', type: 5, needs: ['DC3'], areas: ['SK'], skel: 'estimate-from-line-of-best-fit-and-is-it-safe', ctx: 'science', style: 'cam', cur: '', marks: 3, tw: ['interpret'],
  desc: 'a line of best fit drawn for data from x = a to x = b (hours of practice and score, temperature and drinks sold): an estimate inside the data, and whether an estimate far outside it is safe',
  gen: () => {
    for (;;) {
      const [xl, yl, sx, sy, xmax, ymax, c, m, from, to, ux] = pick([['Hours of practice', 'Score', 1, 10, 10, 100, 20, 7, 2, 8, 'hours'], ['Temperature (°C)', 'Drinks sold', 5, 20, 40, 200, 20, 4, 10, 30, '°C'], ['Age of car (years)', 'Value (£1000s)', 1, 2, 10, 20, 18, -1.6, 1, 8, 'years']]);
      const xa = ri(from, to), ya = c + m * xa; if (!Number.isInteger(ya * 2) || xa === from || xa === to) continue;
      const far = to + Math.round((xmax - to) * .7) || xmax, opts = ['Yes: it is on the line', `No: it is outside the data, which only goes up to ${to} ${ux}`], who = nm();
      return W(`The graph shows the line of best fit for some data. The data went from ${from} to ${to} ${ux}. Use the line to estimate the ${yl.replace(/ \(.*\)/, '').toLowerCase()} for ${xa} ${ux}. ${who} uses the line for ${far} ${ux} too. Is that safe?`, ya,
        [`Go up from ${xa} to the line, then across: ${nstr(ya)}`, `${far} ${ux} is outside the data, so the trend may not carry on`],
        {pick: {opts, a: opts[1]}, fig: {graph: {x: [0, xmax], y: [0, ymax], sx, sy, xl, yl, lines: [{pts: [[0, c], [xmax, c + m * xmax]]}]}},
          wrongs: miss(ya, [[nstr(c + m * (xa + 1)), 'Go straight up from the value on the bottom axis to the line, then straight across.']])});
    }
  }});
T({id: 'sg-5b', type: 5, needs: ['DC1', 'DC4', 'DG7'], areas: ['SK', 'SG'], skel: 'pie-angle-then-second-year-different-total', ctx: 'school', style: 'cam', cur: '', marks: 4, hub: 'ext',
  desc: 'in parts: a club\'s members by activity, as a pie chart: the angle for one activity; then next year\'s chart, with a different total, shows that activity at a given angle: how many more or fewer chose it',
  gen: () => {
    for (;;) {
      const T1 = pick([30, 36, 40, 45, 60]), T2 = pick([40, 45, 60, 72, 90, 120]), n1 = ri(3, T1 / 3), a2 = pick([30, 40, 45, 60, 72, 90, 120]), n2 = a2 * T2 / 360;
      if (T1 === T2 || !Number.isInteger(n2) || n1 === n2) continue;
      const [club, act] = pick([['A sports club', 'tennis'], ['A youth club', 'drama'], ['A swimming club', 'diving'], ['A music club', 'the guitar']]);
      return P(`${club} has ${T1} members this year. ${n1} of them chose ${act}.`, [
        W(`The club shows its members in a pie chart. Work out the angle for ${act}.`, n1 * 360 / T1, [`360 ÷ ${T1} = ${nstr(360 / T1)}° each`, `${n1} × ${nstr(360 / T1)} = ${n1 * 360 / T1}°`], {suf: '°', marks: 2, wrongs: miss(n1 * 360 / T1, [[String(n1), 'Each member gets 360 ÷ the total degrees.']])}),
        W(`Next year the club has ${T2} members, and the angle for ${act} is ${a2}°. How many ${n2 > n1 ? 'more' : 'fewer'} members chose ${act} next year?`, Math.abs(n2 - n1), [`${a2}/360 of ${T2} = ${n2}`, `${Math.max(n1, n2)} − ${Math.min(n1, n2)} = ${Math.abs(n2 - n1)}`], {marks: 2,
          wrongs: miss(Math.abs(n2 - n1), [[String(Math.abs(a2 - n1 * 360 / T1)), 'That compares the angles. The totals are different, so find the number first.']])})]);
    }
  }});
T({id: 'sg-5c', type: 5, needs: ['DG9', 'AV2'], areas: ['SG', 'SA'], skel: 'back-to-back-stem-and-leaf-compare-medians', ctx: 'sport', style: 'edexcel', cur: '', marks: 3, tw: ['interpret'],
  desc: 'a back-to-back stem-and-leaf diagram of two groups\' times or scores (drawn, 9 or 11 values each): the difference between the medians, and which group is more consistent',
  gen: () => {
    for (;;) {
      const n = pick([9, 11]), base = ri(12, 30), A = Array.from({length: n}, () => base + ri(0, 30)).sort((a, b) => a - b), B = Array.from({length: n}, () => base + ri(5, 45)).sort((a, b) => a - b);
      if ([...A, ...B].some(v => v > 99)) continue;
      const mA = A[(n - 1) / 2], mB = B[(n - 1) / 2], rA = A[n - 1] - A[0], rB = B[n - 1] - B[0]; if (mA === mB || rA === rB) continue;
      const [g1, g2, u, what] = pick([['Class A', 'Class B', 'seconds', 'times to run 100 m'], ['Team Red', 'Team Blue', 'points', 'scores in a quiz'], ['Year 7', 'Year 8', 'seconds', 'times to solve a puzzle']]), cons = rA < rB ? g1 : g2;
      return W(`The back-to-back stem-and-leaf diagram shows the ${what} for ${g1} (left) and ${g2} (right). Work out the difference between the two medians. Which group is more consistent?`, Math.abs(mA - mB),
        [`${n} values each, so the median is the ${(n + 1) / 2}th`, `${g1}: ${mA}; ${g2}: ${mB}; difference ${Math.abs(mA - mB)}`, `Ranges: ${g1} ${A[n - 1]} − ${A[0]} = ${rA}, ${g2} ${B[n - 1]} − ${B[0]} = ${rB}`, `${cons} has the smaller range, so is more consistent`],
        {...(u === 'points' ? {} : {suf: ' ' + u}), pick: {opts: [g1, g2], a: cons}, fig: {chart: {type: 'stem', unit: u, left: A, right: B, names: [g1, g2]}},
          wrongs: miss(Math.abs(mA - mB), [[String(Math.abs(rA - rB)), 'That compares the ranges. The median is the middle value of each group.']])});
    }
  }});
})();
// wp-batch-36-coordinate-geometry.js
(() => {
var lcM = v => String(v).replace('-', '−'), lcP = p => `(${lcM(p[0])},\u00a0${lcM(p[1])})`, lcA = p => `(${p[0]},${p[1]})`;
var lcBr = v => v < 0 ? `(${lcM(v)})` : String(v);
var lcAdd = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1]], lcSub = (a, b) => [a[0] - b[0], a[1] - b[1]];
var lcSame = (a, b) => a[0] === b[0] && a[1] === b[1];
var lcWay = (d, i) => `${Math.abs(d)} ${i ? (d > 0 ? 'up' : 'down') : (d > 0 ? 'right' : 'left')}`;
var lcMove = d => [d[0] && lcWay(d[0], 0), d[1] && lcWay(d[1], 1)].filter(Boolean).join(' and ');
var lcG = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d < 0 ? [-n + 0, -d] : [n, d]; }, lcOf = (A, B) => lcG(B[1] - A[1], B[0] - A[0]), lcPerp = m => lcG(-m[1], m[0]);
var lcGT = m => m[1] === 1 ? lcM(m[0]) : `${m[0] < 0 ? '−' : ''}{${Math.abs(m[0])}/${m[1]}}`;
var lcX = m => m[1] === 1 ? (Math.abs(m[0]) === 1 ? (m[0] < 0 ? '−' : '') : lcM(m[0])) + '_x_' : lcGT(m) + '_x_';
var lcC = c => c ? ` ${c < 0 ? '−' : '+'} ${Math.abs(c)}` : '';
var lcEq = (m, c) => `_y_ = ${lcX(m)}${lcC(c)}`.replace(/ /g, '\u00a0');
var lcTyped = (m, c) => { const n = Math.abs(m[0]), s = m[0] < 0 ? '-' : '', e = c ? (c < 0 ? '-' : '+') + Math.abs(c) : ''; return `y=${s}${n === 1 ? '' : n}x${m[1] > 1 ? '/' + m[1] : ''}${e}`; };
var lcEnd = (m, c) => m[1] === 1 ? lcEq(m, c) : `${lcEq(m, c)}, which is the same as _y_ = ${m[0] < 0 ? '−' : ''}${Math.abs(m[0]) === 1 ? '' : Math.abs(m[0])}_x_/${m[1]}${lcC(c)}`;
var lcCut = (m, P_) => P_[1] - m[0] * P_[0] / m[1];
var lcVec = (m, k) => [m[1] * k, m[0] * k];
var lcGrad = (A, B, n) => `Gradient of ${n}: (${lcM(B[1])} − ${lcBr(A[1])}) ÷ (${lcM(B[0])} − ${lcBr(A[0])}) = ${lcM(B[1] - A[1])} ÷ ${lcBr(B[0] - A[0])} = ${lcGT(lcOf(A, B))}`;
var lcPut = (m, P_, c) => !P_[0] ? `${lcP(P_)} is on the _y_-axis, so _c_ = ${lcM(c)}` : `Put in ${lcP(P_)}: ${lcM(P_[1])} = ${lcGT(m)} × ${lcBr(P_[0])} + _c_, so _c_ = ${lcM(c)}`;
var lcFit = P_ => { const r = i => { const v = P_.map(p => p[i]).concat(0); return [Math.min(Math.floor(Math.min(...v)) - 1, -1), Math.max(Math.ceil(Math.max(...v)) + 1, 1)]; }, x = r(0), y = r(1); return x[1] - x[0] > 14 || y[1] - y[0] > 14 ? null : {x, y}; };
var lcSeg = P_ => P_.slice(1).map((b, i) => ({a: P_[i], b, seg: true})), lcPts = (P_, L) => P_.map((p, i) => ({p, lab: L[i]}));
var lcLine = (m, c) => m[1] === 1 ? {m: m[0], c} : {m: m[0] / m[1], c};
var lcNotes = (right, list) => { const o = {}; for (const [p, why] of list) { const k = Array.isArray(p) ? p.join() : String(p); if ((Array.isArray(p) ? p : [p]).every(v => Number.isInteger(v)) && k !== (Array.isArray(right) ? right.join() : String(right)) && !(k in o)) o[k] = why; } return o; };
var lcWrong = (m, c, list) => { const got = new Set([lcTyped(m, c)]), out = []; for (const [g, P_, why] of list) { const k = lcCut(g, P_); if (!Number.isInteger(k)) continue; const t = lcTyped(g, k); if (!got.has(t)) { got.add(t); out.push([t, why]); } } return out; };
T({id: 'lc-1a', type: 1, needs: ['CG2'], areas: ['LC'], skel: 'midpoint-of-two-places', ctx: 'travel', style: 'cam', cur: '', marks: 2,
  desc: 'two places marked on a map: the coordinates of the place halfway between them',
  gen: () => {
    const [a, b, mid] = pick([['a school', 'a library', 'bus stop'], ['a café', 'a museum', 'fountain'], ['a campsite', 'a lake', 'water tap'], ['a harbour', 'an island', 'buoy'], ['a castle', 'a bridge', 'signpost'], ['a hotel', 'a beach', 'kiosk'], ['a farm', 'a windmill', 'gate']]);
    for (;;) {
      const A = [ri(-5, 5), ri(-5, 5)], B = [ri(-5, 5), ri(-5, 5)], d = lcSub(B, A); if (d[0] % 2 || d[1] % 2 || !d[0] || !d[1] || Math.abs(d[0]) + Math.abs(d[1]) < 6) continue;
      const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], half = 'That is half the distance between them. Start at A and move that far, or add the two numbers and halve.', S = {pts: lcPts([A, B], 'AB'), lines: lcSeg([A, B])};
      return W(`The map shows ${a} at A and ${b} at B. A ${mid} is exactly halfway between them. Write down the coordinates of the ${mid}.`, lcA(M),
        [`A is ${lcP(A)} and B is ${lcP(B)}`, `_x_: (${lcM(A[0])} + ${lcBr(B[0])}) ÷ 2 = ${lcM(M[0])}`, `_y_: (${lcM(A[1])} + ${lcBr(B[1])}) ÷ 2 = ${lcM(M[1])}`, `Halfway is ${lcP(M)}`],
        {kind: 'pair', fig: {grid: S}, sol: {grid: {...S, pts: [...S.pts, {p: M, lab: 'M'}]}}, notes: lcNotes(M, [[[d[0] / 2, d[1] / 2], half], [[-d[0] / 2, -d[1] / 2], half], [[A[0] + B[0], A[1] + B[1]], 'Halve both numbers as well.']])});
    }
  }});
T({id: 'lc-1b', type: 1, needs: ['CG1'], areas: ['LC'], skel: 'fourth-corner-of-a-shape', ctx: 'building', style: 'aqa', cur: '', marks: 2,
  desc: 'three corners of a rectangle, square or kite are marked: tap the fourth',
  gen: () => {
    const kind = pick(['rectangle', 'rectangle', 'square', 'kite', 'kite']);
    for (;;) {
      let P_;
      if (kind === 'rectangle') { const x = ri(-5, 3), y = ri(-5, 3), w = ri(2, 8), h = ri(2, 8); if (w === h) continue; P_ = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
      else if (kind === 'square') { const a = ri(1, 4), b = pick([-3, -2, -1, 1, 2, 3]), A = [ri(-5, 5), ri(-5, 5)]; P_ = [A, [A[0] + a, A[1] + b], [A[0] + a - b, A[1] + b + a], [A[0] - b, A[1] + a]]; }
      else { const x = ri(-3, 3), top = ri(1, 5), w = ri(1, 4), h1 = ri(1, 4), h2 = ri(2, 7); if (h1 === h2) continue; P_ = [[x, top], [x + w, top - h1], [x, top - h1 - h2], [x - w, top - h1]]; if (Math.random() < .5) P_ = P_.map(([a, b]) => [b, a]); }
      if (kind === 'kite') { if (Math.random() < .5) P_ = [P_[2], P_[1], P_[0], P_[3]]; if (Math.random() < .5) P_ = [P_[0], P_[3], P_[2], P_[1]]; } else { const s = ri(0, 3); P_ = P_.slice(s).concat(P_.slice(0, s)); if (Math.random() < .5) P_ = [P_[0], P_[3], P_[2], P_[1]]; }
      if (!P_.every(p => Math.abs(p[0]) <= 5 && Math.abs(p[1]) <= 5)) continue;
      const [A, B, C, D] = P_, thing = pick(kind === 'kite' ? ['badge', 'flower bed', 'logo', 'window', 'mosaic tile'] : ['garden pond', 'stage', 'sandpit', 'vegetable patch', 'swimming pool', 'patio']), step = lcSub(C, B);
      const order = 'Go round the shape in order: A, B, C, then D.', on = p => Math.abs(p[0]) <= 5 && Math.abs(p[1]) <= 5, seen = new Set([D.join()]);
      const pnotes = [[lcSub(lcAdd(A, B), C), order], [lcSub(lcAdd(B, C), A), order], [lcSub(lcAdd(A, C), B), 'That makes a parallelogram. In a kite, B and D are the same distance from the line AC, on opposite sides.']].filter(([p]) => on(p) && ![A, B, C].some(q_ => lcSame(p, q_)) && !seen.has(p.join()) && seen.add(p.join())).map(([p, n]) => [p.join(), n]);
      const up = A[0] === C[0], far = up ? B[0] - A[0] : B[1] - A[1], side = n => `${Math.abs(n)} square${Math.abs(n) > 1 ? 's' : ''} ${up ? (n > 0 ? 'to the right of' : 'to the left of') : (n > 0 ? 'above' : 'below')}`;
      const steps = kind === 'kite' ? [`AC is the line of symmetry, and B is ${side(far)} it`, `D is the same distance on the other side, ${side(-far)} it: ${lcP(D)}`]
        : [`From B to C is ${lcMove(step)}`, `From A to D is the same move: ${lcP(A)} goes to ${lcP(D)}`];
      return W(`The plan of a ${thing} is a ${kind} ABCD. ${kind === 'kite' ? 'AC is its line of symmetry. ' : ''}Corners A, B and C are marked. Tap the grid to mark corner D.`, D.join(), steps,
        {kind: 'plot', fig: {grid: {pts: lcPts([A, B, C], 'ABC'), lines: lcSeg([A, B, C]), after: [{p: P_, lab: ['', '', '', 'D'], img: true}]}}, pnotes, aTxt: `D ${lcP(D)}`});
    }
  }});
T({id: 'lc-2a', type: 2, needs: ['CG3'], areas: ['LC'], skel: 'other-end-from-the-middle', ctx: 'building', style: 'edexcel', cur: '', marks: 2, tw: ['back'],
  desc: 'one end and the middle of something straight: the coordinates of the other end',
  gen: () => {
    for (;;) {
      const A = [ri(-8, 8), ri(-8, 8)], d = [ri(-6, 6), ri(-6, 6)], M = lcAdd(A, d), B = lcAdd(M, d), g = lcFit([A, M, B]); if (!d[0] || !d[1] || Math.abs(d[0]) + Math.abs(d[1]) < 3 || !g || B.some(v => Math.abs(v) > 12)) continue;
      const a = lcP(A), m = lcP(M), say = pick([`AB is a diameter of a round pond. A is ${a} and the centre of the pond is M ${m}. Work out the coordinates of B.`, `A straight fence goes from A ${a} to B. Its gate, M ${m}, is exactly halfway along. Work out the coordinates of B.`,
        `A straight road goes from village A ${a} to village B. A petrol station is halfway, at M ${m}. Work out the coordinates of B.`, `On a plan, a seesaw turns about its middle, M ${m}. One end is at A ${a}. Work out the coordinates of the other end, B.`,
        `A swimmer goes straight across a lake from A ${a} to B. Halfway, the swimmer passes a buoy at M ${m}. Work out the coordinates of B.`, `On a plan, a straight hedge goes from A ${a} to B. A bird bath, M ${m}, is halfway along it. Work out the coordinates of B.`]);
      return W(say, lcA(B), [`From A to M is ${lcMove(d)}`, `Do the same again from M: B is ${lcP(B)}`],
        {kind: 'pair', sol: {grid: {...g, pts: lcPts([A, M, B], 'AMB'), lines: lcSeg([A, B])}},
          notes: lcNotes(B, [[[(A[0] + M[0]) / 2, (A[1] + M[1]) / 2], 'That is halfway from A to M. M is the middle, and B is on the other side of it.'], [d, 'That is the move from A to M. Make the same move again, starting from M.'], [lcAdd(A, d, -1), 'That goes the wrong way from A. Go from A to M, then on past M.'], [[A[0] + M[0], A[1] + M[1]], 'Don\'t add the two points. Find the move from A to M, then make it again from M.']])});
    }
  }});
T({id: 'lc-2b', type: 2, needs: ['CG4'], areas: ['LC'], skel: 'missing-coordinate-on-a-line', ctx: 'science', style: 'ocr', cur: '', marks: 2, neg: true,
  desc: 'something travels along a line with a given equation: the missing coordinate of a point on it',
  gen: () => {
    for (;;) { const m = pick([2, 3, 4, 5, -1, -2, -3]), c = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), x = pick([-1, 1]) * ri(2, 12); if (Math.abs(m * x + c) > 5) return lcOnLine(m, c, x); }
  }});
var lcOnLine = (m, c, x) => {
  const g = [m, 1], eq = lcEq(g, c), findX = Math.random() < .5, y = m * x + c, k = findX ? x : y, pt = findX ? `(_k_, ${lcM(y)})` : `(${lcM(x)}, _k_)`;
  const say = pick([`A ship follows the line ${eq} on a radar screen. It passes a buoy at the point ${pt}, off the edge of the screen. Work out the value of _k_.`, `A laser beam travels along the line ${eq}. It hits a mirror at the point ${pt}, off the edge of the diagram. Work out the value of _k_.`,
    `A straight tram track follows the line ${eq} on a map. There is a tram stop at the point ${pt}, off the edge of the map. Work out the value of _k_.`, `A rocket in a computer game flies along the line ${eq}. It hits a target at the point ${pt}, off the edge of the grid. Work out the value of _k_.`,
    `A water pipe follows the line ${eq} on a plan. It has a tap at the point ${pt}, off the edge of the plan. Work out the value of _k_.`]);
  const mul = Math.abs(m) === 1 ? '' : `${lcM(m)} × `, times = m === -1 ? `−${lcBr(x)}` : `${mul}${lcBr(x)}`;
  const steps = findX ? [`_k_ is the _x_ value, and ${lcM(y)} is the _y_ value`, `${lcM(y)} = ${lcX(g).replace('_x_', '_k_')}${lcC(c)}`, `${lcM(y - c)} = ${lcX(g).replace('_x_', '_k_')}`, `_k_ = ${lcM(x)}`] : [`_k_ is the _y_ value when _x_ = ${lcM(x)}`, `_k_ = ${times}${lcC(c)}`, ...(m === -1 ? [] : [`_k_ = ${lcM(m * x)}${lcC(c)}`]), `_k_ = ${lcM(y)}`];
  return W(say, k, steps, {pre: 'k = ', fig: {grid: {lines: [{m, c}]}},
    notes: lcNotes(k, findX ? [[m * y + c, `That puts ${lcM(y)} in place of _x_. Here ${lcM(y)} is the _y_ value.`], [y - c, `That is ${lcX(g).replace('_x_', '_k_')}. Now divide by ${lcM(m)}.`], [(y + c) / m, c > 0 ? `Take away the ${c}, because the line adds it.` : `Add the ${-c}, because the line takes it away.`]]
      : [[(x - c) / m, `That puts ${lcM(x)} in place of _y_. Here ${lcM(x)} is the _x_ value.`], [m * x, `Now ${c > 0 ? `add ${c}` : `take away ${-c}`}.`], [m * x - c, `Check the last step: the line ${c > 0 ? `adds ${c}` : `takes away ${-c}`}.`], [-m * x + c, 'Check the signs when you multiply.']])});
};
T({id: 'lc-3a', type: 3, needs: ['CG6', 'PY2'], areas: ['LC', 'GY'], skel: 'distance-on-a-map-with-a-scale', ctx: 'travel', style: 'cam', cur: '', marks: 3,
  desc: 'two points on a map with a scale: the straight-line distance, or how much further it is along the roads',
  gen: () => {
    const [places, who, goes, u, scales, other, drives] = pick([['two towns', 'drone', 'flies', 'km', [2, 3, 5], 'van', 'drives'], ['two hospitals', 'helicopter', 'flies', 'km', [2, 4, 5], 'ambulance', 'drives'], ['two harbours', 'ferry', 'sails', 'km', [2, 3, 4], 'car', 'drives'], ['two rooftops', 'pigeon', 'flies', 'm', [20, 50, 100]], ['two ski huts', 'cable car', 'travels', 'm', [100, 200]]]);
    for (;;) {
      const [a, b, h] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]), round = u === 'km' && Math.random() < .5, s = round ? 1 : pick(scales), sx = pick([-1, 1]), sy = pick([-1, 1]), A = [ri(-6, 6), ri(-6, 6)], B = [A[0] + sx * a, A[1] + sy * b]; if (B.some(v => Math.abs(v) > 6)) continue;
      const start = `The map shows ${places}, A and B. Each square is ${s} ${u} wide. A ${who} ${goes} in a straight line from A to B.`, sq = a * a + b * b, ans = round ? (a + b - h) * s : h * s;
      const steps = [`Across ${a} squares, ${sy > 0 ? 'up' : 'down'} ${b} squares`, `${a}² + ${b}² = ${a * a} + ${b * b} = ${sq}`, ...(round ? [`√${sq} = ${h} km`] : [`√${sq} = ${h} squares`, `${h} × ${s} = ${h * s} ${u}`])];
      return W(round ? `${start} ${other === 'ambulance' ? 'An' : 'A'} ${other} ${drives} due ${sx > 0 ? 'east' : 'west'}, then due ${sy > 0 ? 'north' : 'south'}, from A to B. Work out how much further the ${other} travels.` : `${start} Work out how far the ${who} ${goes}.`, ans,
        round ? [...steps, `The ${other}: ${a} + ${b} = ${a + b} km`, `${(a + b) * s} − ${h * s} = ${ans} ${u}`] : steps,
        {suf: ' ' + u, fig: {grid: {x: [-6, 6], y: [-6, 6], pts: lcPts([A, B], 'AB'), lines: lcSeg([A, B])}},
          wrongs: miss(ans, round ? [[h * s, `That is how far the ${who} goes. How much further is the ${other}'s way?`], [(a + b) * s, `That is how far the ${other} goes. Take away the ${who}'s distance.`]]
            : [[h, `That is in squares. Each square is ${s} ${u}.`], [(a + b) * s, 'That goes across and then up or down. The straight line is shorter: use Pythagoras.'], [sq, 'Take the square root, then use the scale.'], [sq * s, 'Take the square root before you use the scale.']])});
    }
  }});
T({id: 'lc-3b', type: 3, needs: ['CG5', 'PA8'], areas: ['LC', 'GP'], skel: 'triangle-on-a-plan-then-cost-or-bags', ctx: 'building', style: 'edexcel', cur: '£', marks: 3,
  desc: 'a triangle on a plan with one level or upright side: its area, then the cost of covering it or the number of bags needed',
  gen: () => {
    const [thing, stuff, costs, one, bag, covers] = pick([['flower bed', 'Bark', [3, 4, 5], 'bag', 'compost', [3, 4, 5, 6]], ['lawn', 'Turf', [4, 5, 6, 8], 'box', 'grass seed', [4, 5, 7, 8]], ['patio', 'Paving', [20, 25, 30], 'bag', 'sand', [2, 3, 4]], ['sail', 'Cloth', [6, 9, 12], 'tin', 'waterproof spray', [3, 4, 5]], ['play area', 'Rubber matting', [15, 20, 30], 'bag', 'wood chips', [2, 3, 4]], ['wall', 'Wallpaper', [3, 5, 6], 'tin', 'paint', [4, 6, 7, 9]]]);
    for (;;) {
      const w = ri(3, 9), h = ri(3, 9), o = ri(-1, w + 1), x = ri(-5, 5), y = ri(-5, 5), turn = Math.random() < .5, s = pick([1, -1]); if (w * h % 2) continue;
      let P_ = [[x, y], [x + w, y], [x + o, y + s * h]]; if (turn) P_ = P_.map(([a, b]) => [b, a]); if (!P_.every(p => Math.abs(p[0]) <= 5 && Math.abs(p[1]) <= 5)) continue;
      const A = w * h / 2, bags = Math.random() < .4, c = pick(bags ? covers : costs); if (A < 6 || bags && (A % c === 0 || A < 2 * c)) continue;
      const need = Math.ceil(A / c), start = `The plan shows a triangular ${thing} ABC. Each square is 1 m wide.`, steps = [`The base AB is ${w} m, and the height to C is ${h} m`, `${w} × ${h} ÷ 2 = ${A} m²`];
      if (bags) { const many = one === 'box' ? 'boxes' : one + 's';
        return W(`${start} One ${one} of ${bag} covers ${c} m². Work out how many ${many} are needed to cover the ${thing}.`, need, [...steps, `${A} ÷ ${c} = ${need - 1} remainder ${A % c}`, `${need - 1} ${many} is not enough, so ${need}`],
          {fig: {grid: {shapes: [{p: P_, lab: ['A', 'B', 'C']}]}}, wrongs: miss(need, [[need - 1, `${need - 1} ${many} would leave some of it uncovered. Round up.`], [Math.ceil(w * h / c), 'A triangle is half of base × height.'], [A, `That is the area. Each ${one} covers ${c} m².`]])}); }
      return W(`${start} ${stuff} costs £${c} for each square metre. Work out the total cost of the ${stuff.toLowerCase()} for this ${thing}.`, A * c, [...steps, `${A} × ${c} = £${A * c}`],
        {pre: '£', fig: {grid: {shapes: [{p: P_, lab: ['A', 'B', 'C']}]}}, wrongs: miss(A * c, [[w * h * c, 'A triangle is half of base × height.'], [A, 'That is the area. Now work out the cost.'], [(w + h) * c, 'Covering it needs the area: base × height ÷ 2.']])});
    }
  }});
T({id: 'lc-3c', type: 3, needs: ['CG1', 'CG2', 'GR4'], areas: ['LC', 'LG'], skel: 'parallelogram-corner-diagonals-gradient', ctx: 'building', style: 'aqa', cur: '', marks: 5, neg: true,
  desc: 'three corners of a parallelogram on a plan: the fourth, where the diagonals cross, and the gradient of a side',
  gen: () => {
    for (;;) {
      const m = pick([1, 2, 3, -1, -2, -3]), t = pick([1, 2, -1, -2]), u = [t, m * t], v = [ri(-5, 5), ri(-5, 5)], A = [ri(-5, 5), ri(-5, 5)], B = lcAdd(A, u), C = lcAdd(B, v), D = lcAdd(A, v), P_ = [A, B, C, D], cross = u[0] * v[1] - u[1] * v[0];
      if (!P_.every(p => Math.abs(p[0]) <= 5 && Math.abs(p[1]) <= 5) || Math.abs(cross) < 8 || !(u[0] * v[0] + u[1] * v[1]) || !v[0] || (A[0] + C[0]) % 2 || (A[1] + C[1]) % 2) continue;
      if (Math.abs(u[0] * v[0] + u[1] * v[1]) > .85 * Math.hypot(...u) * Math.hypot(...v)) continue;
      const E = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], order = 'Go round the shape in order: A, B, C, then D.', shown = {grid: {pts: lcPts([A, B, C], 'ABC'), lines: lcSeg([A, B, C])}}, all = {grid: {shapes: [{p: P_, lab: ['A', 'B', 'C', 'D']}], pts: [{p: E}], lines: [...lcSeg([A, C]), ...lcSeg([B, D])]}};
      const [stem, mid, side] = pick([['The plan of a park is a parallelogram ABCD. Corners A, B and C are marked on the grid.', 'A fountain stands where the diagonals AC and BD cross. Work out the coordinates of the fountain.', 'A path runs along the side AB. Work out its gradient.'],
        ['A car park has four corners, A, B, C and D. ABCD is a parallelogram. The grid shows A, B and C.', 'A lamp post is put where the diagonals AC and BD cross. Work out the coordinates of the lamp post.', 'Work out the gradient of the side AB.'],
        ['A courtyard ABCD is in the shape of a parallelogram. Three of its corners are shown on the grid.', 'A statue is placed where the diagonals AC and BD meet. Work out the coordinates of the statue.', 'A wall is built along the side AB. Work out the gradient of the line AB.'],
        ['A designer draws a parallelogram ABCD for a logo. The first three corners are on the grid.', 'A star goes where the diagonals AC and BD cross. Work out the coordinates of the star.', 'Work out the gradient of AB.']]);
      return P(stem, [
        W('Write down the coordinates of D.', lcA(D), [`From B to C is ${lcMove(v)}`, `From A to D is the same move: D is ${lcP(D)}`], {kind: 'pair', marks: 1, notes: lcNotes(D, [[lcSub(lcAdd(A, B), C), order], [lcSub(lcAdd(B, C), A), order]])}),
        W(mid, lcA(E), ['The diagonals cross at the midpoint of AC', `_x_: (${lcM(A[0])} + ${lcBr(C[0])}) ÷ 2 = ${lcM(E[0])}, _y_: (${lcM(A[1])} + ${lcBr(C[1])}) ÷ 2 = ${lcM(E[1])}`, `They cross at ${lcP(E)}`],
          {kind: 'pair', marks: 2, sol: all, notes: lcNotes(E, [[[(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], 'That is the middle of the side AB. The diagonals join opposite corners.'], [[(C[0] - A[0]) / 2, (C[1] - A[1]) / 2], 'That is half the move from A to C. Start at A, then make that move.'], [[A[0] + C[0], A[1] + C[1]], 'Halve both numbers as well.']])}),
        W(side, m, [`From A to B is ${lcMove(u)}`, `Gradient: ${lcM(u[1])} ÷ ${lcBr(u[0])} = ${lcM(m)}`], {marks: 2, notes: {...lcNotes(m, [[-m, m > 0 ? 'Going from left to right, the line goes up, so the gradient is positive.' : 'Going from left to right, the line goes down, so the gradient is negative.'], [u[1], 'That is only the change in _y_. Divide it by the change in _x_.']]), ...(Math.abs(m) > 1 ? {[`${m < 0 ? '-' : ''}1/${Math.abs(m)}`]: 'That is upside down. Gradient is the change in _y_ ÷ the change in _x_.'} : {})}})],
        {fig: shown});
    }
  }});
var lcSlopes = [[1, 1], [-1, 1], [2, 1], [-2, 1], [3, 1], [-3, 1], [1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [-2, 3], [3, 2], [-3, 2]];
var lcBis = () => { for (;;) { const m = pick(lcSlopes), p = lcPerp(m), M = [ri(-6, 6), ri(-6, 6)], d = lcVec(m, pick([1, 2, 3, -1, -2, -3])), A = lcSub(M, d), B = lcAdd(M, d), c = lcCut(p, M); if (Number.isInteger(c) && Math.abs(c) <= 12 && [...A, ...B].every(v => Math.abs(v) <= 9) && Math.abs(d[0]) + Math.abs(d[1]) >= 3) return {m, p, M, A, B, c}; } };
var lcBisSteps = S => [`Midpoint of AB: ((${lcM(S.A[0])} + ${lcBr(S.B[0])}) ÷ 2, (${lcM(S.A[1])} + ${lcBr(S.B[1])}) ÷ 2) = ${lcP(S.M)}`, lcGrad(S.A, S.B, 'AB'), `Perpendicular gradient: ${lcGT(S.p)}`, lcPut(S.p, S.M, S.c), lcEq(S.p, S.c)];
var lcFlip = m => lcG(m[1], m[0]), lcNeg = m => [-m[0], m[1]];
T({id: 'lc-4a', type: 4, needs: ['CG9'], areas: ['LC'], skel: 'equation-of-a-perpendicular-bisector', ctx: 'building', style: 'cam', cur: '', marks: 5,
  desc: 'two places on a plan, and something straight that is the perpendicular bisector of the line joining them: its equation',
  gen: () => {
    for (;;) {
      const S = lcBis(), {m, p, M, A, B, c} = S, g = lcFit([A, B, M]); if (!g) continue;
      const a = lcP(A), b = lcP(B), end = 'Give your answer in the form _y_\u00a0=\u00a0_mx_\u00a0+\u00a0_c_.';
      const say = pick([`Two lamp posts are at A ${a} and B ${b} on a plan. A path is the perpendicular bisector of AB. Find the equation of the path.`, `On a map, two villages are at A ${a} and B ${b}. The border between them is the perpendicular bisector of AB. Find the equation of the border.`,
        `Two trees are at A ${a} and B ${b} on the plan of a garden. A hedge is planted along the perpendicular bisector of AB. Find the equation of the hedge.`, `A designer joins A ${a} to B ${b}. The line of symmetry of the design is the perpendicular bisector of AB. Find the equation of the line of symmetry.`,
        `Two goalposts are at A ${a} and B ${b} on a plan. A white line is painted along the perpendicular bisector of AB. Find the equation of the white line.`]);
      return W(`${say} ${end}`, lcTyped(p, c), [...lcBisSteps(S).slice(0, -1), lcEnd(p, c)], {ex: true, sol: {grid: {...g, pts: [...lcPts([A, B], 'AB'), {p: M, lab: 'M'}], lines: [...lcSeg([A, B]), {...lcLine(p, c), dash: true}]}},
        enotes: lcWrong(p, c, [[p, A, 'That goes through A. A bisector goes through the midpoint.'], [p, B, 'That goes through B. A bisector goes through the midpoint.'], [m, M, 'That has the same gradient as AB. Perpendicular gradients multiply to −1.'], [lcNeg(m), M, 'Turn the gradient upside down as well as changing its sign.'], [lcFlip(m), M, 'Change the sign of the gradient as well as turning it upside down.']])});
    }
  }});
T({id: 'lc-4b', type: 4, needs: ['GR4', 'GR6', 'GR10', 'CG4'], areas: ['LC', 'LG'], skel: 'equation-of-the-next-side-of-a-rectangle', ctx: 'sport', style: 'edexcel', cur: '', marks: 7,
  desc: 'two corners of a rectangle: the gradient of one side, the equation of the next side, then a corner on it',
  gen: () => {
    for (;;) {
      const m = pick([[1, 1], [2, 1], [3, 1], [1, 2], [1, 3], [2, 3], [3, 2]]), p = lcPerp(m), A = [ri(-7, 7), ri(-7, 7)], B = lcAdd(A, lcVec(m, pick([1, 2, 3, -1, -2, -3]))), c = lcCut(p, B), C = lcAdd(B, lcVec(p, pick([1, 2, 3, -1, -2, -3]))), D = lcSub(lcAdd(A, C), B), g = lcFit([A, B, C, D]);
      if (!g || !Number.isInteger(c) || Math.abs(c) > 12 || !C[0] || [A, B, C, D].some(q_ => q_.some(v => Math.abs(v) > 11))) continue;
      const ab = Math.hypot(...lcSub(B, A)), bc = Math.hypot(...lcSub(C, B)); if (Math.abs(ab - bc) < .01 || Math.min(ab, bc) / Math.max(ab, bc) < .3) continue;
      const a = lcP(A), b = lcP(B), [stem, eq_] = pick([[`The plan of a tennis court is a rectangle ABCD. A is the point ${a} and B is the point ${b}.`, 'the side BC'], [`A swimming pool is drawn on a grid as a rectangle ABCD, with A at ${a} and B at ${b}.`, 'the line BC'], [`ABCD is a rectangle. It is the plan of a football pitch. A has coordinates ${a} and B has coordinates ${b}.`, 'the touchline BC'], [`A rectangular garden ABCD has corners at A ${a} and B ${b} on a plan.`, 'the fence BC']]);
      return P(stem, [
        W('Work out the gradient of AB.', m[1] === 1 ? m[0] : `${m[0]}/${m[1]}`, [lcGrad(A, B, 'AB')], {marks: 2, ...(m[1] === 1 ? {} : {form: 'grad'}), wrongs: miss(m[1] === 1 ? m[0] : `${m[0]}/${m[1]}`, [[m[0] === 1 ? m[1] : `${m[1]}/${m[0]}`, 'That is upside down. Gradient is the change in _y_ ÷ the change in _x_.']])}),
        W(`Find the equation of ${eq_}. Give your answer in the form _y_\u00a0=\u00a0_mx_\u00a0+\u00a0_c_.`, lcTyped(p, c), ['The angle at B is 90°, so BC is perpendicular to AB', `Gradient of BC: ${lcGT(p)}`, lcPut(p, B, c), lcEnd(p, c)],
          {ex: true, marks: 3, enotes: lcWrong(p, c, [[p, A, 'That goes through A. BC goes through B.'], [m, B, 'That has the same gradient as AB. BC is at right angles to it.'], [lcNeg(m), B, 'Turn the gradient upside down as well as changing its sign.'], [lcFlip(m), B, 'Change the sign of the gradient as well as turning it upside down.']])}),
        W(`The _x_-coordinate of C is ${lcM(C[0])}. Work out the coordinates of C.`, lcA(C), [`C is on BC, so put _x_ = ${lcM(C[0])} into ${lcEq(p, c)}`, `_y_ = ${lcGT(p)} × ${lcBr(C[0])}${lcC(c)} = ${lcM(C[1])}`, `C is ${lcP(C)}`],
          {kind: 'pair', marks: 2, sol: {grid: {...g, shapes: [{p: [A, B, C, D], lab: ['A', 'B', 'C', 'D']}]}}, notes: lcNotes(C, [[[C[0], -p[0] * C[0] / p[1] + c], 'Check the sign when you multiply.'], [[C[0], p[0] * C[0] / p[1]], `Now ${c > 0 ? `add ${c}` : `take away ${-c}`}.`]].filter(([, n]) => c || !n.startsWith('Now')))})]);
    }
  }});
T({id: 'lc-4c', type: 4, needs: ['CG7', 'R6'], areas: ['LC', 'RA'], skel: 'split-a-line-in-a-ratio-then-go-on', ctx: 'travel', style: 'cam', cur: '', marks: 6,
  desc: 'a point on a line in a given ratio: the fraction of the way, its coordinates, then the end of a longer line',
  gen: () => {
    for (;;) {
      const [r, s] = pick([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [1, 4], [4, 1]]), N = r + s, e = [ri(-3, 3), ri(-3, 3)], A = [ri(-8, 8), ri(-8, 8)], B = lcAdd(A, e, N), P_ = lcAdd(A, e, r); if (!e[0] || !e[1]) continue;
      const [v, w] = pick([[2, 1], [3, 1], [3, 2], [4, 1], [4, 3], [5, 1], [5, 2], [2, 3], [1, 2]]), f = [e[0] * N / v, e[1] * N / v]; if (!f.every(Number.isInteger) || v === r && w === s) continue;
      const C = lcAdd(B, f, w), g = lcFit([A, B, C]); if (!g || C.some(x => Math.abs(x) > 12)) continue;
      const a = lcP(A), b = lcP(B), AP = `AP\u00a0:\u00a0PB = ${r}\u00a0:\u00a0${s}`, AB = `AB\u00a0:\u00a0BC = ${v}\u00a0:\u00a0${w}`, d = lcSub(B, A), part = v === 1 ? 'part' : 'parts';
      const [stem, where, on] = pick([[`A straight cycle path goes from a car park at A ${a} to a café at B ${b}. There is a bench on the path at P, where ${AP}.`, 'the bench, P', 'The path carries on in the same straight line to a lake at C'], [`On a map, a zip wire goes in a straight line from a tower at A ${a} to a platform at B ${b}. A flag hangs from it at P, where ${AP}.`, 'the flag, P', 'A second wire carries on from B in the same straight line to another platform at C'],
        [`A straight railway joins station A ${a} to station B ${b}. A signal is beside the track at P, where ${AP}.`, 'the signal, P', 'The railway carries on in the same straight line to station C'], [`A straight pipe is laid from a pump at A ${a} to a house at B ${b}. There is a tap on the pipe at P, where ${AP}.`, 'the tap, P', 'The pipe is made longer, in the same straight line, to reach a barn at C']]);
      return P(stem, [
        W('What fraction of the way from A to B is P?', fs(r, N), [`${r} + ${s} = ${N} parts from A to B`, `AP is ${r} of them: ${r}/${N}`], {form: 'simplest', marks: 1, wrongs: miss(fs(r, N), [[fs(r, s), `That compares AP with PB. The whole of AB is ${N} parts.`], [fs(s, N), 'That is the fraction for PB. AP is the first number in the ratio.']])}),
        W(`Work out the coordinates of ${where}.`, lcA(P_), [`From A to B is ${lcMove(d)}`, `{${r}/${N}} of that is ${lcMove([e[0] * r, e[1] * r])}`, `Start from A: P is ${lcP(P_)}`], {kind: 'pair', marks: 2,
          notes: lcNotes(P_, [[[e[0] * r, e[1] * r], 'That is the move from A to P. Add it on to A.'], [lcAdd(A, e, s), 'That splits it the other way round. AP is the first number in the ratio.'], [[A[0] + d[0] * r / s, A[1] + d[1] * r / s], `There are ${N} parts altogether, so P is {${r}/${N}} of the way.`]])}),
        W(`${on}, where ${AB}. Work out the coordinates of C.`, lcA(C), [`AB is ${v} ${part}: ${lcMove(d)}`, ...(v === 1 ? [] : [`1 part is ${lcMove(f)}`]), `BC is ${w} ${w === 1 ? 'part' : 'parts'}: ${lcMove([f[0] * w, f[1] * w])}`, `Start from B: C is ${lcP(C)}`],
          {kind: 'pair', marks: 3, sol: {grid: {...g, pts: lcPts([A, P_, B, C], 'APBC'), lines: lcSeg([A, C])}}, notes: lcNotes(C, [[lcAdd(A, f, w), 'That starts from A. C is past B, so start from B.'], [lcAdd(B, d), 'That makes BC as long as AB. Use the ratio.'], [[f[0] * w, f[1] * w], 'That is the move from B to C. Add it on to B.'], [lcAdd(B, f, -w), 'That goes back towards A. The line carries on past B.'], [[B[0] + d[0] * w / (v + w), B[1] + d[1] * w / (v + w)], `AB on its own is ${v} ${part}, not ${v + w}.`]])})]);
    }
  }});
T({id: 'lc-5a', type: 5, needs: ['CG8'], areas: ['LC'], skel: 'right-angle-find-the-missing-coordinate', ctx: 'building', style: 'aqa', cur: '', marks: 4, neg: true, tw: ['back'],
  desc: 'three corners with a right angle at the middle one, and one coordinate missing: work back from the gradients',
  gen: () => {
    for (;;) {
      const m = pick(lcSlopes.filter(g => g[0] !== 1 || g[1] !== 1)), p = lcPerp(m), t = pick([1, 2, 3, -1, -2, -3]), A = [ri(-8, 8), ri(-8, 8)], B = lcAdd(A, lcVec(m, pick([1, 2, 3, -1, -2, -3]))), v = lcVec(p, t), C = lcAdd(B, v), g = lcFit([A, B, C]);
      if (!g || [...B, ...C].some(q_ => Math.abs(q_) > 11) || Math.hypot(...v) < 3) continue;
      const i = pick([0, 1]), k = C[i], known = v[1 - i], a = lcP(A), b = lcP(B), cc = i ? `(${lcM(C[0])}, _k_)` : `(_k_, ${lcM(C[1])})`;
      const say = pick([`Three corners of a rectangular field are at A ${a}, B ${b} and C ${cc} on a plan. The angle at B is a right angle.`, `A triangular sail has corners at A ${a}, B ${b} and C ${cc} on a plan. Angle ABC is 90°.`, `A road goes straight from A ${a} to B ${b}. It turns through a right angle at B, then goes straight to C ${cc}.`,
        `Two walls of a room meet at B ${b} at a right angle. One wall goes to A ${a} and the other to C ${cc}.`, `A robot moves in a straight line from A ${a} to B ${b}. It turns 90°, then moves straight to C ${cc}.`]);
      const at = (q_, i_) => { const d = q_[0] / q_[1], x = i_ ? B[1] + d * v[0] : B[0] + v[1] / d; return x; }, unit = lcMove([Math.sign(t) * p[1], Math.sign(t) * p[0]]), lots = Math.abs(t);
      return W(`${say} Work out the value of _k_.`, k, [lcGrad(A, B, 'AB'), `BC is perpendicular to AB, so its gradient is ${lcGT(p)}`, `A gradient of ${lcGT(p)} is ${unit}`, `From B to C is ${lcWay(known, 1 - i)}${lots === 1 ? '' : `, ${lots} lots of that`}, so it is ${lcWay(v[i], i)}`, `_k_ = ${lcM(B[i])} ${v[i] < 0 ? '−' : '+'} ${Math.abs(v[i])} = ${lcM(k)}`],
        {pre: 'k = ', sol: {grid: {...g, pts: lcPts([A, B, C], 'ABC'), lines: lcSeg([A, B, C])}},
          notes: lcNotes(k, [[at(m, i), 'That puts C on the line AB, so there is no right angle at B. Find the perpendicular gradient.'], [at(lcNeg(m), i), 'Turn the gradient upside down as well as changing its sign.'], [at(lcFlip(m), i), 'Change the sign of the gradient as well as turning it upside down.'], [v[i], `That is how far it is from B to C. Start from B ${lcP(B)}.`]])});
    }
  }});
T({id: 'lc-5b', type: 5, needs: ['CG9', 'GR8'], areas: ['LC', 'LG'], skel: 'same-distance-from-two-places-on-a-line', ctx: 'travel', style: 'cam', cur: '', marks: 6,
  desc: 'a place on a straight road that is the same distance from two towns: find where, using the perpendicular bisector',
  gen: () => {
    const kind = pick(['x', 'x', 'x', 'y', 'y', 'h', 'v']);
    for (;;) {
      const S = lcBis(), {m, p, M, A, B, c} = S, n = pick([-3, -2, 2, 3, 4]);
      const X = kind === 'x' ? [-c * p[1] / p[0] + 0, 0] : kind === 'y' ? [0, c] : kind === 'h' ? [(n - c) * p[1] / p[0] + 0, n] : [n, p[0] * n / p[1] + c]; if (!X.every(Number.isInteger) || [A, B, M].some(q_ => lcSame(q_, X)) || X.some(v => Math.abs(v) > 10)) continue;
      const i = kind === 'y' || kind === 'v' ? 0 : 1, at = X[i]; if (A[i] === at || B[i] === at) continue;
      const g = lcFit([A, B, X]); if (!g) continue;
      const road = kind === 'x' ? 'along the _x_-axis' : kind === 'y' ? 'along the _y_-axis' : `along the line ${i ? '_y_' : '_x_'} = ${lcM(n)}`, a = lcP(A), b = lcP(B);
      const say = pick([`On a map, two villages are at A ${a} and B ${b}. A straight road runs ${road}. A bus stop is put on the road, the same distance from A as from B. Work out the coordinates of the bus stop.`, `Two schools are at A ${a} and B ${b} on a map. A straight railway runs ${road}. A station is built on the railway, exactly as far from A as from B. Work out the coordinates of the station.`,
        `Two farms are at A ${a} and B ${b} on a map. A straight river runs ${road}. The farmers build a bridge over the river, the same distance from each farm. Work out the coordinates of the bridge.`, `Two campsites are at A ${a} and B ${b} on a map. A straight beach runs ${road}. A lifeguard stands on the beach, the same distance from both campsites. Work out the coordinates of the lifeguard.`,
        `Two offices are at A ${a} and B ${b} on a map. A straight cable runs ${road}. A phone mast goes on the cable, equally far from both offices. Work out the coordinates of the mast.`]);
      const last = i ? [`On the ${kind === 'x' ? '_x_-axis' : 'line'}, _y_ = ${lcM(at)}: ${lcM(at)} = ${lcX(p)}${lcC(c)}, so _x_ = ${lcM(X[0])}`] : [`On the ${kind === 'y' ? '_y_-axis' : 'line'}, _x_ = ${lcM(at)}: _y_ = ${at ? `${lcGT(p)} × ${lcBr(at)}${lcC(c)} = ` : ''}${lcM(X[1])}`];
      const ab = i ? [A[0] + (at - A[1]) * m[1] / m[0], at] : [at, A[1] + (at - A[0]) * m[0] / m[1]];
      return W(say, lcA(X), ['Every point the same distance from A and B is on the perpendicular bisector of AB', ...lcBisSteps(S), ...last, `It is at ${lcP(X)}`],
        {kind: 'pair', sol: {grid: {...g, pts: [...lcPts([A, B], 'AB'), {p: M, lab: 'M'}, {p: X, lab: 'P'}], lines: [...lcSeg([A, B]), {...lcLine(p, c), dash: true}, ...(kind === 'h' || kind === 'v' ? [{[i ? 'y' : 'x']: n}] : [])]}},
          notes: lcNotes(X, [[M, 'That is halfway between A and B, but it has to be on the line in the question.'], [ab, 'That is where AB crosses the line. It is not the same distance from A as from B.'], [i ? [M[0], at] : [at, M[1]], 'That is level with the midpoint. Go along the perpendicular bisector of AB instead.'], [i ? [0, c] : [-c * p[1] / p[0] + 0, 0], 'That is on the perpendicular bisector, but on the wrong line.']])});
    }
  }});
})();
// wp-batch-37-line-and-real-life-graphs.js
(() => {
var slM = v => String(v).replace('-', '−'), slP = p => `(${slM(p[0])},\u00a0${slM(p[1])})`, slA = p => `(${p[0]},${p[1]})`, slBr = v => v < 0 ? `(${slM(v)})` : String(v);
var slG = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d < 0 ? [-n + 0, -d] : [n, d]; }, slOf = (A, B) => slG(B[1] - A[1], B[0] - A[0]);
var slGT = m => m[1] === 1 ? slM(m[0]) : `${m[0] < 0 ? '−' : ''}{${Math.abs(m[0])}/${m[1]}}`;
var slX = m => m[1] === 1 ? (Math.abs(m[0]) === 1 ? (m[0] < 0 ? '−' : '') : slM(m[0])) + '_x_' : slGT(m) + '_x_';
var slC = c => c ? ` ${c < 0 ? '−' : '+'} ${Math.abs(c)}` : '';
var slEq = (m, c) => `_y_ = ${slX(m)}${slC(c)}`.replace(/ /g, '\u00a0');
var slTyped = (m, c) => { const n = Math.abs(m[0]); return `y=${m[0] < 0 ? '-' : ''}${n === 1 ? '' : n}x${m[1] > 1 ? '/' + m[1] : ''}${c ? (c < 0 ? '-' : '+') + Math.abs(c) : ''}`; };
var slEnd = (m, c) => m[1] === 1 ? slEq(m, c) : `${slEq(m, c)}, which is the same as _y_ = ${m[0] < 0 ? '−' : ''}${Math.abs(m[0]) === 1 ? '' : Math.abs(m[0])}_x_/${m[1]}${slC(c)}`;
var slCut = (m, p) => p[1] - m[0] * p[0] / m[1], slLine = (m, c) => ({m: m[0] / m[1], c});
var slGrad = (A, B, n) => `Gradient of ${n}: (${slM(B[1])} − ${slBr(A[1])}) ÷ (${slM(B[0])} − ${slBr(A[0])}) = ${slM(B[1] - A[1])} ÷ ${slBr(B[0] - A[0])} = ${slGT(slOf(A, B))}`;
var slPut = (m, p, c) => `Put in ${slP(p)}: ${slM(p[1])} = ${slGT(m)} × ${slBr(p[0])} + _c_, so _c_ = ${slM(c)}`;
var slForm = 'Give your answer in the form _y_\u00a0=\u00a0_mx_\u00a0+\u00a0_c_.';
var slFit = P_ => { const r = i => { const v = P_.map(p => p[i]).concat(0); return [Math.min(Math.floor(Math.min(...v)) - 1, -1), Math.max(Math.ceil(Math.max(...v)) + 1, 1)]; }, x = r(0), y = r(1); return x[1] - x[0] > 14 || y[1] - y[0] > 14 ? null : {x, y}; };
var slNotes = (right, list) => { const o = {}; for (const [p, why] of list) { const k = Array.isArray(p) ? p.join() : String(p); if ((Array.isArray(p) ? p : [p]).every(v => Number.isInteger(v)) && k !== (Array.isArray(right) ? right.join() : String(right)) && !(k in o)) o[k] = why; } return o; };
var slWrong = (m, c, list) => { const got = new Set([slTyped(m, c)]), out = []; for (const [g, k, why] of list) { if (!Number.isInteger(k) || !g[0]) continue; const t = slTyped(g, k); if (!got.has(t)) { got.add(t); out.push([t, why]); } } return out; };
var slGraph = (xl, yl, sx, nx, sy, ny, lines) => ({graph: {x: [0, nx * sx], y: [0, ny * sy], sx, sy, xl, yl, lines}});
T({id: 'ls-1a', type: 1, needs: ['GR3'], areas: ['LG'], skel: 'what-m-or-c-means-in-a-story', ctx: 'science', style: 'aqa', cur: '', marks: 1,
  desc: 'an equation y = mx + c about something real: what one of its numbers tells you',
  gen: () => {
    const S = pick([
      {say: e => `A plant is _y_ cm tall after _x_ weeks, where ${e}.`, m: [2, 3, 4, 5, 6], c: [7, 8, 9, 10, 12, 15, 18], C: 'Its height at the start', M: 'How much it grows each week', after: n => `Its height after ${n} weeks`, long: 'How many weeks it grows for'},
      {say: e => `Hiring a bike for _x_ hours costs _y_ dollars, where ${e}.`, m: [3, 4, 5, 6, 7], c: [8, 9, 10, 12, 15, 20], C: 'The fixed charge', M: 'The cost of each hour', after: n => `The cost of ${n} hours`, long: 'How many hours the hire lasts'},
      {say: e => `A tank holds _y_ litres of water after _x_ minutes, where ${e}.`, m: [5, 6, 7, 8, 9], c: [15, 20, 25, 30, 35, 40], C: 'The water in it at the start', M: 'How much water goes in each minute', after: n => `The water in it after ${n} minutes`, long: 'How many minutes it takes to fill'},
      {say: e => `A taxi journey of _x_ km costs _y_ pounds, where ${e}.`, m: [2, 3, 4, 5], c: [6, 7, 8, 9, 10], C: 'The charge before the taxi moves', M: 'The cost of each km', after: n => `The cost of ${n} km`, long: 'How many km the journey is'},
      {say: e => `There are _y_ coins in a jar after _x_ days, where ${e}.`, m: [2, 3, 4, 5, 6], c: [10, 12, 14, 18, 20, 25], C: 'The coins in it at the start', M: 'How many coins go in each day', after: n => `The coins in it after ${n} days`, long: 'How many days coins go in for'},
      {say: e => `Snow on a hill is _y_ cm deep after _x_ hours, where ${e}.`, m: [2, 3, 4, 5], c: [8, 9, 11, 14, 16, 20], C: 'Its depth at the start', M: 'How much deeper it gets each hour', after: n => `Its depth after ${n} hours`, long: 'How many hours it snows for'},
      {say: e => `A puppy has a mass of _y_ kg after _x_ months, where ${e}.`, m: [2, 3, 4], c: [5, 6, 7, 8, 9], C: 'Its mass at the start', M: 'How much mass it gains each month', after: n => `Its mass after ${n} months`, long: 'How many months it grows for'},
      {say: e => `A climber is _y_ metres up a cliff after _x_ minutes, where ${e}.`, m: [2, 3, 4, 5], c: [8, 10, 12, 15, 20, 30], C: 'The height at the start', M: 'How far up the climber goes each minute', after: n => `The height after ${n} minutes`, long: 'How many minutes the climb takes'}]);
    const m = pick(S.m), c = pick(S.c.filter(v => v !== m)), askM = Math.random() < .5, n = askM ? m : c, a = askM ? S.M : S.C;
    const notes = {[askM ? S.C : S.M]: askM ? `The start is where _x_ = 0. That gives _y_ = ${c}, not ${m}.` : `The change each time is the gradient, the number multiplying _x_. That is ${m}.`,
      [S.after(n)]: `To find that, put _x_ = ${n} into the equation. The ${n} itself is part of the rule.`, [S.long]: 'That is _x_, which can change. The numbers in the rule stay the same.'};
    return W(`${S.say(slEq([m, 1], c))} What does the number ${n} tell you?`, a, [askM ? `${m} is multiplied by _x_, so it is the gradient: the change each time` : `When _x_ = 0, _y_ = ${c}: that is the start`, a], {kind: 'choice', opts: shuf([a, ...Object.keys(notes)]), notes});
  }});
T({id: 'ls-1b', type: 1, needs: ['GR9'], areas: ['LG'], skel: 'read-where-two-lines-cross', ctx: 'travel', style: 'cam', cur: '', marks: 1,
  desc: 'two straight lines drawn on a map: the coordinates of the point where they cross',
  gen: () => {
    for (;;) {
      const G = [[1, 1], [2, 1], [-1, 1], [-2, 1], [1, 2], [-1, 2], [3, 1], [-3, 1]], m = pick(G), n = pick(G), X = [ri(-4, 4), ri(-4, 4)], c = slCut(m, X), d = slCut(n, X);
      if (m === n || !X[0] || !Number.isInteger(c) || !Number.isInteger(d) || Math.abs(c) > 5 || Math.abs(d) > 5 || Math.abs(Math.atan(m[0] / m[1]) - Math.atan(n[0] / n[1])) < .4) continue;
      const [things, what] = pick([['two straight roads', 'roads'], ['two straight footpaths', 'paths'], ['two railway lines', 'railway lines'], ['two water pipes', 'pipes'], ['two ski runs', 'ski runs'], ['two flight paths', 'flight paths'], ['two electric cables', 'cables']]);
      return W(`The map shows ${things}. Write down the coordinates of the point where the ${what} cross.`, slA(X), [`Across to ${slM(X[0])}, then ${X[1] < 0 ? 'down' : 'up'} to ${slM(X[1])}: ${slP(X)}`],
        {kind: 'pair', fig: {grid: {lines: [slLine(m, c), slLine(n, d)]}}, notes: slNotes(X, [[[0, c], 'That is where one of them crosses the _y_-axis. Look for where the two lines meet.'], [[0, d], 'That is where one of them crosses the _y_-axis. Look for where the two lines meet.'], [[-X[0], X[1]], 'Check the sign of the _x_ number.'], [[X[0], -X[1]], 'Check the sign of the _y_ number.']])});
    }
  }});
T({id: 'ls-2a', type: 2, needs: ['GR7', 'GR5'], areas: ['LG'], skel: 'parallel-line-through-an-intercept', ctx: 'travel', style: 'cam', cur: '', marks: 2,
  desc: 'something parallel to a line with a given equation, crossing the y-axis at a given point: its equation',
  gen: () => {
    const m = pick([[2, 1], [3, 1], [4, 1], [5, 1], [-1, 1], [-2, 1], [-3, 1], [-4, 1], [1, 2], [-1, 2], [3, 2], [2, 3]]), c = pick([-8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8].filter(v => v !== m[0])); let d; do { d = pick([-9, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 9]); } while (d === c || d === m[0]);
    const say = pick([`On a map, a railway follows the line ${slEq(m, c)}. A road is parallel to the railway. The road crosses the _y_-axis at ${slP([0, d])}. Write down the equation of the road.`, `One side of a street follows the line ${slEq(m, c)} on a plan. The other side is parallel to it and passes through ${slP([0, d])}. Write down the equation of the other side.`,
      `On a radar screen, a ship follows the line ${slEq(m, c)}. A second ship follows a parallel line through ${slP([0, d])}. Write down the equation of the second ship's line.`, `A designer draws the line ${slEq(m, c)}. The next line in the pattern is parallel to it and goes through ${slP([0, d])}. Write down the equation of the next line.`,
      `A fence follows the line ${slEq(m, c)} on a plan. A path is parallel to the fence. It crosses the _y_-axis at ${slP([0, d])}. Write down the equation of the path.`]);
    const perp = slG(-m[1], m[0]);
    return W(say, slTyped(m, d), [`Parallel lines have the same gradient: ${slGT(m)}`, `It crosses the _y_-axis at ${slM(d)}, so _c_ = ${slM(d)}`, slEnd(m, d)],
      {ex: true, enotes: slWrong(m, d, [[m, c, 'That is the first line again. The parallel line crosses the _y_-axis at a different point.'], [perp, d, 'That is a perpendicular line. Parallel lines have the same gradient.'], [[d, 1], m[1] === 1 ? m[0] : .5, 'The gradient goes with _x_, and the crossing on the _y_-axis goes on its own.'], [[-m[0], m[1]], d, 'Parallel lines have the same gradient, sign included.'], [m, -d, 'Check the sign of _c_.']])});
  }});
T({id: 'ls-2b', type: 2, needs: ['GR3'], areas: ['LG'], skel: 'gradient-when-y-is-not-on-its-own', ctx: 'travel', style: 'ocr', cur: '', marks: 2, neg: true,
  desc: 'something straight on a map with an equation like 3y = 6x + 12: rearrange to find its gradient',
  gen: () => {
    for (;;) {
      const a = ri(2, 6), way = pick(['on', 'on', 'add', 'take']), b = ri(1, 12), c = a * ri(1, 6); if (a === b) continue;
      const sg = way === 'add' ? -1 : 1, g = slG(sg * b, a); if (g[1] > 1 && (sg < 0 || g[1] > 5)) continue;
      const bx = `${b === 1 ? '' : b}_x_`, e = (way === 'on' ? `${a}_y_ = ${bx} + ${c}` : way === 'add' ? `${a}_y_ + ${bx} = ${c}` : `${a}_y_ − ${bx} = ${c}`).replace(/ /g, '\u00a0'), first = `${a}_y_ = ${sg < 0 ? '−' : ''}${bx} + ${c}`;
      const thing = pick([['A road', 'the road'], ['A railway', 'the railway'], ['A canal', 'the canal'], ['A footpath', 'the footpath'], ['A fence', 'the fence'], ['A pipe', 'the pipe'], ['A ski run', 'the ski run'], ['A river bank', 'the river bank']]), ans = g[1] === 1 ? g[0] : `${g[0]}/${g[1]}`;
      const wr = [[sg * b, `That is the number with _x_ while there is still ${a}_y_. Divide everything by ${a} first.`], [c / a, 'That is where the line crosses the _y_-axis. The gradient is the number with _x_.'], [-sg * b / a, way === 'on' ? 'Check the sign.' : 'The _x_ term changes sign when you move it to the other side.']];
      return W(`${thing[0]} follows the line ${e} on a map. Work out the gradient of ${thing[1]}.`, ans, [...(way === 'on' ? [] : [`Get _y_ on its own: ${first}`]), `Divide everything by ${a}: ${slEq(g, c / a)}`, `The gradient is ${g[1] === 1 ? slM(g[0]) : ans}`],
        {...(g[1] === 1 ? {} : {form: 'grad'}), notes: slNotes(ans, wr), wrongs: g[1] === 1 ? [] : miss(ans, [[fs(a, b), 'That is upside down. Divide the number with _x_ by the number with _y_.']])});
    }
  }});
T({id: 'ls-3a', type: 3, needs: ['GR6'], areas: ['LG'], skel: 'equation-through-two-points', ctx: 'travel', style: 'aqa', cur: '', marks: 3,
  desc: 'something straight that goes through two points on a map: its equation',
  gen: () => {
    for (;;) {
      const m = pick([[2, 1], [3, 1], [4, 1], [1, 1], [-1, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2], [3, 2], [1, 3]]), k = ri(2, 4), A = [ri(-6, 6), ri(-8, 8)], B = [A[0] + k * m[1], A[1] + k * m[0]], c = slCut(m, A), g = slFit([A, B, [0, c]]);
      if (!g || !Number.isInteger(c) || !c || Math.abs(c) > 10 || !A[0] || !B[0] || B.some(v => Math.abs(v) > 9)) continue;
      const a = slP(A), b = slP(B), say = pick([`A straight road goes through A ${a} and B ${b} on a map. Find the equation of the road.`, `A plane flies in a straight line on a radar screen. It passes through A ${a} and B ${b}. Find the equation of its path.`, `On a plan, a straight wall joins A ${a} to B ${b}. Find the equation of the line the wall follows.`,
        `A laser beam starts at A ${a} and hits a mirror at B ${b}. Find the equation of the beam.`, `A cable car runs in a straight line from A ${a} to B ${b} on a map. Find the equation of the line.`, `A straight canal passes through A ${a} and B ${b} on a map. Find the equation of the canal.`]);
      const up = slG(m[1], m[0]);
      return W(`${say} ${slForm}`, slTyped(m, c), [slGrad(A, B, 'AB'), slPut(m, A, c), slEnd(m, c)],
        {ex: true, sol: {grid: {...g, pts: [{p: A, lab: 'A'}, {p: B, lab: 'B'}], lines: [slLine(m, c)]}},
          enotes: slWrong(m, c, [[up, slCut(up, A), 'The gradient is upside down. It is the change in _y_ ÷ the change in _x_.'], [[-m[0], m[1]], slCut([-m[0], m[1]], A), 'Check the sign of the gradient. Take the points in the same order, top and bottom.'], [m, A[1], `${slM(A[1])} is the _y_ number of A. A is not on the _y_-axis, so put A into the equation to find _c_.`], [m, B[1], `${slM(B[1])} is the _y_ number of B. B is not on the _y_-axis, so put B into the equation to find _c_.`], [m, -c, 'Check the sign of _c_.']])});
    }
  }});
T({id: 'ls-5a', type: 5, needs: ['GR4', 'GR6', 'GR8', 'PA8'], areas: ['LG', 'GP'], skel: 'triangle-between-a-line-and-the-axes', ctx: 'building', style: 'cam', cur: '', marks: 7, neg: true,
  desc: 'a straight road through two points: its gradient, its equation, then the area between the road and the axes',
  gen: () => {
    for (;;) {
      const m = pick([[2, 1], [3, 1], [1, 1], [-1, 1], [-2, 1], [-3, 1], [1, 2], [1, 3], [3, 2], [2, 3]]), k = ri(2, 4), A = [ri(-8, 8), ri(-8, 8)], B = [A[0] + k * m[1], A[1] + k * m[0]], c = slCut(m, A), x0 = -c * m[1] / m[0] + 0;
      if (!Number.isInteger(c) || !Number.isInteger(x0) || Math.abs(c) < 2 || Math.abs(x0) < 2 || Math.abs(c) > 12 || Math.abs(x0) > 12 || [...A, ...B].some(v => !v || Math.abs(v) > 10)) continue;
      const g = slFit([A, B, [0, c], [x0, 0]]), area = Math.abs(c * x0) / 2; if (!g || !Number.isInteger(area) || area < 6) continue;
      const a = slP(A), b = slP(B), ga = m[1] === 1 ? m[0] : `${m[0]}/${m[1]}`, w = Math.abs(x0), h = Math.abs(c);
      const [stem, it, tri] = pick([[`On a plan, a straight road goes through A ${a} and B ${b}. Each unit on the plan is 1 m.`, 'the road', 'A triangular garden fills the space between the road, the _x_-axis and the _y_-axis. Work out the area of the garden.'],
        [`A straight fence passes through A ${a} and B ${b} on the plan of a farm. One unit on the plan is 1 m.`, 'the fence', 'A triangular pen is enclosed by the fence, the _x_-axis and the _y_-axis. Work out the area of the pen.'],
        [`The plan of a stage has a straight edge through A ${a} and B ${b}. Each unit is 1 m.`, 'the edge', 'The triangle between this edge, the _x_-axis and the _y_-axis is painted black. Work out the area that is painted.'],
        [`A straight path is drawn on a plan of a park. It goes through A ${a} and B ${b}. Each unit is 1 m.`, 'the path', 'The path and the two axes make a triangle, which is planted with flowers. Work out the area of the triangle.']]);
      return P(stem, [
        W('Work out the gradient of AB.', ga, [slGrad(A, B, 'AB').replace(/\{(\d+)\/(\d+)\}$/, '$1/$2')], {marks: 2, ...(m[1] === 1 ? {} : {form: 'grad'}), notes: slNotes(ga, [[-m[0] / m[1], 'Check the signs. Take the points in the same order, top and bottom.']]), wrongs: m[0] < 2 || m[0] === m[1] ? [] : miss(ga, [[`${m[1]}/${m[0]}`, 'That is upside down. Gradient is the change in _y_ ÷ the change in _x_.']])}),
        W(`Find the equation of ${it}. ${slForm}`, slTyped(m, c), [slPut(m, A, c), slEnd(m, c)], {ex: true, marks: 2, enotes: slWrong(m, c, [[m, A[1], `${slM(A[1])} is the _y_ number of A. A is not on the _y_-axis, so put A into the equation to find _c_.`], [m, B[1], `${slM(B[1])} is the _y_ number of B. B is not on the _y_-axis, so put B into the equation to find _c_.`], [m, -c, 'Check the sign of _c_.']])}),
        W(tri, area, [`On the _y_-axis, _x_ = 0: it crosses at ${slP([0, c])}`, `On the _x_-axis, _y_ = 0: 0 = ${slX(m)}${slC(c)}, so it crosses at ${slP([x0, 0])}`, `The triangle is ${w} m by ${h} m`, `${w} × ${h} ÷ 2 = ${area} m²`],
          {suf: ' m²', marks: 3, sol: {grid: {...g, shapes: [{p: [[0, 0], [x0, 0], [0, c]]}], pts: [{p: A, lab: 'A'}, {p: B, lab: 'B'}], lines: [slLine(m, c)]}}, wrongs: miss(area, [[w * h, 'That is a rectangle. A triangle is half of base × height.'], [w + h, 'For the area, multiply the base by the height, then halve.']])})]);
    }
  }});
T({id: 'ls-5b', type: 5, needs: ['GR6', 'CG4'], areas: ['LG', 'LC'], skel: 'is-a-third-point-on-the-line', ctx: 'travel', style: 'edexcel', cur: '', marks: 4, neg: true,
  desc: 'something moves in a straight line through two points: where it is at a later x, and whether it reaches a given point',
  gen: () => {
    for (;;) {
      const m = pick([[2, 1], [3, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2], [3, 2], [-3, 2], [1, 3], [2, 3]]), k = ri(1, 3), A = [ri(-8, 4), ri(-9, 9)], B = [A[0] + k * m[1], A[1] + k * m[0]], j = ri(2, 4), T_ = [B[0] + j * m[1], B[1] + j * m[0]], c = slCut(m, A), hit = Math.random() < .5, off = pick([-2, -1, 1, 2]);
      const Q = [T_[0], T_[1] + (hit ? 0 : off)], g = slFit([A, B, T_, Q]); if (!g || !Number.isInteger(c) || j === k || !A[0] || !B[0] || !Q[1] || [...T_, ...B].some(v => Math.abs(v) > 12)) continue;
      const a = slP(A), b = slP(B), t = slP(Q), kk = `(${slM(T_[0])},\u00a0_k_)`;
      const say = pick([`On a map, a drone flies in a straight line over A ${a} and B ${b}. It carries on in the same line to the point ${kk}. A tower is at ${t}. Work out the value of _k_. Does the drone fly over the tower?`, `On a radar screen, a ship sails in a straight line through A ${a} and B ${b}. It carries on in the same line to the point ${kk}. A buoy is at ${t}. Work out the value of _k_. Does the ship reach the buoy?`,
        `A laser beam goes in a straight line through A ${a} and B ${b}. It carries on in the same line to the point ${kk}. A mirror is at ${t}. Work out the value of _k_. Does the beam hit the mirror?`, `On a map, a straight tunnel is dug through A ${a} and B ${b}. It carries on in the same line to the point ${kk}. A station is at ${t}. Work out the value of _k_. Does the tunnel reach the station?`]);
      return W(say, T_[1], [slGrad(A, B, 'AB'), slPut(m, A, c), slEq(m, c), `When _x_ = ${slM(T_[0])}: _y_ = ${slGT(m)} × ${slBr(T_[0])}${slC(c)} = ${slM(T_[1])}`, hit ? `${t} is on the line, so yes` : `The line goes through ${slP(T_)}, not ${t}, so no`],
        {pick: {opts: ['Yes', 'No'], a: hit ? 'Yes' : 'No'}, sol: {grid: {...g, pts: [{p: A, lab: 'A'}, {p: B, lab: 'B'}, {p: Q, lab: 'T'}], lines: [slLine(m, c)]}},
          notes: slNotes(T_[1], [[B[1] + m[0] * k, 'That is one more move the same as A to B. Check how far across the third point is.'], [Q[1], `That is the point you were given. Use A and B to find where the line is when _x_ = ${slM(T_[0])}.`], [-m[0] * (T_[0] - A[0]) / m[1] + A[1], 'Check the sign of the gradient.'], [m[0] * T_[0] / m[1], 'That leaves out _c_. Find it by putting A into the equation.']])});
    }
  }});
T({id: 'rg-1a', type: 1, needs: ['RG1'], areas: ['LR'], skel: 'read-a-conversion-graph', ctx: 'measures', style: 'ocr', cur: '', marks: 1,
  desc: 'a graph that changes one unit into another: read it, in either direction',
  gen: () => {
    for (;;) {
      const [u, v, r, steps_] = pick([['miles', 'kilometres', 1.6, [5, 10]], ['inches', 'centimetres', 2.5, [2, 4]], ['feet', 'centimetres', 30, [1, 2]], ['cups', 'millilitres', 250, [1, 2]], ['teaspoons', 'millilitres', 5, [1, 2, 4]], ['gallons', 'litres', 4.5, [2, 4]], ['pounds', 'Thai baht', 40, [5, 10]]]);
      const sx = pick(steps_), k = pick([1, 2]), sy = r * sx / k, n = ri(5, k === 2 ? 6 : 10); if (!Number.isInteger(sy)) continue;
      const i = ri(1, n), x = i * sx, y = i * k * sy, back = Math.random() < .5, cap = s => s[0].toUpperCase() + s.slice(1), fig = slGraph(cap(u), cap(v), sx, n, sy, n * k, [{pts: [[0, 0], [n * sx, n * k * sy]]}]);
      const start = pick([`The graph changes ${u} into ${v}.`, `You can use this graph to change between ${u} and ${v}.`, `Here is a conversion graph for ${u} and ${v}.`]);
      return back ? W(`${start} Use the graph to change ${y} ${v} into ${u}.`, x, [`Go across from ${y} ${v} to the line, then down: ${x} ${u}`], {fig, wrongs: miss(x, [[y * r, `That starts on the ${u} axis. Find ${y} on the ${v} axis instead.`]].filter(([w]) => Number.isInteger(w) && y <= n * sx))})
        : W(`${start} Use the graph to change ${x} ${u} into ${v}.`, y, [`Go up from ${x} ${u} to the line, then across: ${y} ${v}`], {fig, wrongs: miss(y, [[x / r, `That starts on the ${v} axis. Find ${x} on the ${u} axis instead.`]].filter(([w]) => Number.isInteger(w)))});
    }
  }});
T({id: 'rg-3a', type: 3, needs: ['RG2', 'RG3', 'RC2'], areas: ['LR', 'RC'], skel: 'travel-graph-there-stop-back', ctx: 'travel', style: 'edexcel', cur: '', marks: 5, hub: 'core',
  desc: 'a distance-time graph of a trip there and back: how far, how long the stop is, and the speed on the way home',
  gen: () => {
    for (;;) {
      const sx = pick([5, 10, 15]), sy = pick([1, 2, 5]), a = ri(1, 5), s = ri(1, 4), b = ri(1, 6), h = ri(3, 8), n = a + s + b, d = h * sy, r = b * sx, v = d * 60 / r, u = d * 60 / (a * sx);
      if (n < 5 || n > 12 || 60 % r || a === b || a === s || s === b || !Number.isInteger(v) || u > 90 || v > 90) continue;
      const M = [[7, 'walks', ['the library', 'the park', 'the bakery']], [12, 'runs', ['the park', 'the beach', 'the sports hall']], [30, 'cycles', ['the beach', 'the swimming pool', 'the river', 'the skate park']], [90, 'drives', ['the airport', 'the garden centre', 'the dentist', 'the farm shop']]], lo = Math.min(u, v), hi = Math.max(u, v), way = M.find(([top], i) => hi <= top && lo >= (i ? [0, 7, 9, 24][i] : 3)); if (!way) continue;
      const [, goes, places] = way, place = pick(places), S = nm(), lots = 60 / r, fig = slGraph('Time (minutes)', 'Distance from home (km)', sx, n, sy, h + 1, [{pts: [[0, 0], [a * sx, d], [(a + s) * sx, d], [n * sx, 0]]}]);
      return P(`${S} ${goes} from home to ${place}, stops there, then ${goes} home. The graph shows the trip.`, [
        W(`How far is ${place} from home?`, d, [`The highest part of the graph is at ${d} km`], {suf: ' km', marks: 1}),
        W(`How long does ${S} stop at ${place}?`, s * sx, [`The line is flat from ${a * sx} to ${(a + s) * sx} minutes`, `${(a + s) * sx} − ${a * sx} = ${s * sx} minutes`], {suf: ' minutes', marks: 1, wrongs: miss(s * sx, [[(a + s) * sx, `That is when ${S} leaves. The stop starts when the line goes flat.`], [a * sx, `That is how long it takes to get there. The stop is the flat part.`], [s, `Each square across is ${sx} minutes.`]])}),
        W(`Work out ${S}'s speed on the way home, in kilometres per hour (km/h).`, v, [`${d} km in ${n * sx} − ${(a + s) * sx} = ${r} minutes`, r === 60 ? `${r} minutes is 1 hour, so the speed is ${v} km/h` : `${lots} lots of ${r} minutes make an hour: ${lots} × ${d} = ${v}`],
          {marks: 3, wrongs: miss(v, [[u, `That is the speed on the way there. Use the part of the line that comes back down.`], [d, r === 60 ? '' : `That is the distance. ${S} goes ${d} km in ${r} minutes, so how far in 60 minutes?`]].filter(([w, t]) => t && Number.isInteger(w)))})], {fig});
    }
  }});
T({id: 'rg-4a', type: 4, needs: ['RG4', 'GR4'], areas: ['LR', 'LG'], skel: 'graph-against-table-which-is-cheaper', ctx: 'money', style: 'edexcel', cur: '£', marks: 5,
  desc: 'one company\'s prices on a graph and another\'s in a table: which is cheaper for a longer hire, and by how much',
  gen: () => {
    for (;;) {
      const sx = pick([1, 1, 2]), sy = pick(sx === 2 ? [10, 20] : [5, 10]), j = ri(1, 2), n = ri(6, 8), m1 = sy / sx, c1 = j * sy, m2 = pick([4, 6, 7, 8, 9, 11, 12, 15, 18]), c2 = pick([10, 12, 15, 20, 25, 30, 35, 40, 45]), N = pick(sx === 2 ? [15, 20] : [9, 10, 11, 12, 20]), A = c1 + m1 * N, B = c2 + m2 * N, t = pick([[2, 4, 6], [2, 5, 8], [3, 5, 7], [4, 6, 8]]);
      if (m1 > 12 || m1 === m2 || (m1 - m2) * (c1 - c2) >= 0 || A === B || Math.abs(A - B) > 60 || Math.abs(A - B) < 3) continue;
      const [thing, per] = pick([['a tent', 'day'], ['a bike', 'day'], ['a kayak', 'day'], ['a projector', 'day'], ['a sound system', 'day'], ['a meeting room', 'hour'], ['a tennis court', 'hour'], ['a football pitch', 'hour']]), cheap = A < B ? 'A' : 'B';
      return W(`The graph and table show the cost of hiring ${thing} from companies A and B: a fixed fee, then the same amount for each ${per}. Which is cheaper for ${N} ${per}s, and by how much?`, Math.abs(A - B),
        [`A: fixed fee £${c1}, and (${c1 + n * sy} − ${c1}) ÷ ${n * sx} = £${m1} each ${per}`, `A for ${N} ${per}s: ${c1} + ${N} × ${m1} = £${A}`, `B: (${c2 + m2 * t[1]} − ${c2 + m2 * t[0]}) ÷ (${t[1]} − ${t[0]}) = £${m2} each ${per}`, `B: fixed fee ${c2 + m2 * t[0]} − ${t[0]} × ${m2} = £${c2}`, `B for ${N} ${per}s: ${c2} + ${N} × ${m2} = £${B}`, `${Math.max(A, B)} − ${Math.min(A, B)} = £${Math.abs(A - B)}, and ${cheap} is cheaper`],
        {pre: '£', pick: {opts: ['A', 'B'], a: cheap}, table: [[per === 'day' ? 'Days' : 'Hours', ...t.map(String)], ['Cost from B', ...t.map(i => `£${c2 + m2 * i}`)]], fig: slGraph(per === 'day' ? 'Time (days)' : 'Time (hours)', 'Cost from A (£)', sx, n, sy, j + n, [{pts: [[0, c1], [n * sx, c1 + n * sy]]}]),
          wrongs: miss(Math.abs(A - B), [[Math.abs(m1 - m2) * N, 'That leaves out the fixed fees. Add each one on.'], [Math.abs(m1 - m2), `That is the difference for one ${per}, without the fixed fees.`]])});
    }
  }});
T({id: 'rg-4b', type: 4, needs: ['RG3', 'RC4'], areas: ['LR', 'RC'], skel: 'average-speed-from-a-graph-find-the-mistake', ctx: 'travel', style: 'aqa', cur: '', marks: 4, tw: ['error'],
  desc: 'a distance-time graph with a stop, and a wrong average speed for the whole journey: name the mistake, then work it out',
  gen: () => {
    for (;;) {
      const sy = pick([5, 10, 15, 20, 30]), t1 = ri(1, 4), s = ri(1, 2), t2 = ri(1, 4), h1 = ri(1, 7), h2 = ri(1, 7), T_ = t1 + s + t2, D = (h1 + h2) * sy, v1 = h1 * sy / t1, v2 = h2 * sy / t2, v = D / T_; if (T_ < 4 || T_ > 8 || h1 + h2 < 4 || h1 + h2 > Math.min(6, T_ + 1) || v1 === v2) continue;
      const O = {stop: ['Left out the time for the stop', D / (t1 + t2)], mean: ['Added the two speeds and halved', (v1 + v2) / 2], first: ['Used only the part before the stop', v1]}, all = [v1, v2, v, ...Object.values(O).map(o => o[1])];
      if (!all.every(Number.isInteger) || new Set([v, ...Object.values(O).map(o => o[1])]).size < 4 || Math.max(v1, v2) > 90) continue;
      const top = Math.max(v1, v2), low = Math.min(v1, v2); let who = top <= 30 && low >= 8 ? pick(['a cyclist', 'a group of cyclists']) : low >= 10 && top <= 25 ? 'a canal boat' : low >= 20 ? pick(['a coach', 'a lorry', 'a car', 'a delivery van']) : null; if (!who) continue;
      const S = nm(), kind = pick(['stop', 'mean', 'first']);
      return W(`The graph shows the journey of ${who}. ${S} says, "The average speed for the whole journey is ${O[kind][1]} km/h." ${S} is wrong. What mistake did ${S} make? Work out the correct average speed, in km/h.`, v,
        [`Total distance: ${D} km`, `Total time, with the stop: ${T_} hours`, `${D} ÷ ${T_} = ${v} km/h`, `${S}: ${O[kind][0].charAt(0).toLowerCase() + O[kind][0].slice(1)}`],
        {pick: {opts: shuf(Object.values(O).map(o => o[0])), a: O[kind][0]}, fig: slGraph('Time (hours)', 'Distance (km)', 1, T_, sy, h1 + h2, [{pts: [[0, 0], [t1, h1 * sy], [t1 + s, h1 * sy], [T_, D]]}]),
          wrongs: miss(v, [[O.stop[1], 'The whole journey includes the stop. Use the total time.'], [O.mean[1], 'Use total distance ÷ total time, not the middle of the two speeds.'], [O.first[1], 'That is the speed before the stop. Use the whole journey.'], [v2, 'That is the speed after the stop. Use the whole journey.']])});
    }
  }});
T({id: 'rg-5a', type: 5, needs: ['RG6', 'PA10'], areas: ['LR', 'GP'], skel: 'top-speed-from-the-distance', ctx: 'travel', style: 'cam', cur: '', marks: 4, tw: ['back'],
  desc: 'speeds up, stays steady, slows to a stop, and the total distance is known: find the top speed',
  gen: () => {
    for (;;) {
      const [who, from, lo, hi] = pick([['A tram', 'one stop to the next', 8, 18], ['A train', 'one station to the next', 20, 40], ['A bus', 'one stop to the next', 6, 15], ['A tourist train', 'one stop to the next', 4, 10], ['An underground train', 'one station to the next', 12, 24], ['A car', 'one junction to the next', 10, 25]]);
      const t1 = 5 * ri(1, 6), t2 = 5 * ri(2, 14), t3 = 5 * ri(1, 6), T_ = t1 + t2 + t3, M = (T_ + t2) / 2, V = ri(lo, hi), D = M * V, sy = [4, 5, 6].map(k => V / k).find(Number.isInteger), sx = [5, 10, 15, 20].find(s_ => T_ / s_ <= 12 && T_ / s_ >= 4 && [t1, t1 + t2, T_].every(t => t % s_ === 0));
      if (!sy || !sx || V > 2 * Math.min(t1, t3) || t1 === t3 || !Number.isInteger(M) || !(M <= 12 || M % 10 === 0 && M <= 90)) continue;
      return W(`${who} goes from ${from}. It speeds up steadily from rest for ${t1} seconds. It then travels at its top speed for ${t2} seconds. Then it slows down steadily for ${t3} seconds and stops. It travels ${D} m altogether. Work out its top speed, in metres per second (m/s).`, V,
        ['On a speed–time graph, the area under the line is the distance', `The shape is a trapezium: ${t2} along the top and ${t1} + ${t2} + ${t3} = ${T_} along the bottom`, `(${t2} + ${T_}) ÷ 2 = ${M}, so ${M} × top speed = ${D}`, `${D} ÷ ${M} = ${V} m/s`],
        {sol: slGraph('Time (seconds)', 'Speed (m/s)', sx, T_ / sx, sy, V / sy, [{pts: [[0, 0], [t1, V], [t1 + t2, V], [T_, 0]]}]),
          wrongs: miss(V, [[D / T_, 'That is the average speed. The top speed is more, because it is slower at the start and the end.'], [D / t2, `That uses only the ${t2} seconds at top speed. Some of the distance is covered while speeding up and slowing down.`], [V / 2, 'The area of a trapezium is half of the two parallel sides added, times the height.']].filter(([w]) => Number.isInteger(w)))});
    }
  }});
T({id: 'rg-5b', type: 5, needs: ['RG2', 'RG3', 'RC2'], areas: ['LR', 'RC'], skel: 'catching-up-on-a-travel-graph', ctx: 'travel', style: 'ocr', cur: '', marks: 4,
  desc: 'one person\'s journey is drawn, a faster one sets off later along the same road: when, or where, the second catches up',
  gen: () => {
    for (;;) {
      const sx = pick([5, 10, 15, 20]), sy = pick([1, 2, 5]), a = pick([1, 1, 2]), b = ri(a + 1, 4), d = ri(1, 5), t = b * d / (b - a), n = Math.min(12, Math.floor(12 / a)), va = a * sy * 60 / sx, vb = b * sy * 60 / sx; if (!Number.isInteger(t) || t >= n || t < 3 || !Number.isInteger(va) || !Number.isInteger(vb)) continue;
      const nx = Math.max(6, Math.min(n, t + ri(1, 2))), ny = a * nx; if (ny < 4 || ny > 12) continue;
      const way = (v, first) => v >= 3 && v <= 6 ? ['walks', 'walking'] : v >= 8 && v <= 12 ? ['runs', 'running'] : v > 12 && v <= 30 ? ['cycles', 'cycling'] : v > 30 && v <= 80 ? ['drives', 'driving'] : null, wa = way(va), wb = way(vb); if (!wa || !wb) continue;
      const [A, B] = two(), where = Math.random() < .4, from = pick(['school', 'the station', 'the campsite', 'the village', 'the sports centre']), y = a * t * sy, end = Math.min(nx, d + ny / b), k = Math.floor(end - d);
      const say = `${A} ${wa[0]} along a straight road from ${from}, as the graph shows. ${B} leaves ${d * sx} minutes later and ${wb[0]} the same way at a steady ${vb} km/h.`;
      const steps = [`${vb} km in 60 minutes is ${b * sy} km in every ${sx} minutes`, `Draw ${B}'s line from (${d * sx}, 0), up ${b * sy} km for every ${sx} minutes`, `The lines cross at ${t * sx} minutes, ${y} km from ${from}`];
      const sol = slGraph('Time (minutes)', `Distance from ${from} (km)`, sx, nx, sy, ny, [{pts: [[0, 0], [nx * sx, ny * sy]]}, {pts: [[d * sx, 0], [(d + k) * sx, b * k * sy]]}]), fig = slGraph('Time (minutes)', `Distance from ${from} (km)`, sx, nx, sy, ny, [{pts: [[0, 0], [nx * sx, ny * sy]]}]); if (d + k < t) continue;
      return where ? W(`${say} How far from ${from} does ${B} catch up with ${A}?`, y, steps, {suf: ' km', fig, sol, wrongs: miss(y, [[a * d * sy, `That is how far ahead ${A} is when ${B} sets off. ${A} keeps moving.`]])})
        : W(`${say} How many minutes after ${A} sets off does ${B} catch up?`, t * sx, steps, {suf: ' minutes', fig, sol, wrongs: miss(t * sx, [[(t - d) * sx, `That is the time since ${B} set off. Count from when ${A} set off.`], [d * sx, `That is when ${B} sets off.`]])});
    }
  }});
})();
// wp-batch-46-inequalities.js
(() => {
var iqF = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(Math.abs(n), d); n /= g; d /= g; if (d === 1 || [2, 4, 5, 8, 10].includes(d)) return nstr(n / d); const w = Math.trunc(n / d), r = Math.abs(n - w * d); return `${n < 0 ? '−' : ''}${Math.abs(w) ? Math.abs(w) + ' ' : ''}${r}/${d}`; };
var iqCap = w => w[0].toUpperCase() + w.slice(1);
T({id: 'iq-1a', type: 1, needs: ['IQ1'], areas: ['LI'], skel: 'at-least-who-can-go-count', ctx: 'leisure', style: 'plain', cur: '', marks: 1,
  desc: 'a ride, a team or a film with an "at least" or "no more than" rule, and a table of five people: how many of them are allowed',
  gen: () => {
    for (;;) {
      const [rule, sign, lo, hi, u, col] = pick([['To go on a ride you must be at least {n} cm tall', 'ge', 110, 150, 'cm', 'Height (cm)'], ['A zip wire is for people who weigh no more than {n} kg', 'le', 60, 100, 'kg', 'Mass (kg)'], ['A junior club is for ages {n} and under', 'le', 10, 14, '', 'Age'], ['A film is for ages {n} and over', 'ge', 12, 15, '', 'Age']]);
      const n = ri(lo, hi), names = shuf(NAMES).slice(0, 5), vals = names.map(() => n + ri(-6, 6) * (u === 'cm' ? 2 : u === 'kg' ? 3 : 1)), ok = vals.filter(v => sign === 'ge' ? v >= n : v <= n).length;
      if (!vals.includes(n) || ok === 0 || ok === 5 || vals.some(v => v < 5)) continue;
      return W(`${rule.replace('{n}', n)}. The table shows five people. How many of them are allowed?`, ok, [`${sign === 'ge' ? 'At least' : 'No more than'} ${n} means ${n} is allowed too`, `Allowed: ${names.filter((_, i) => sign === 'ge' ? vals[i] >= n : vals[i] <= n).join(', ')}`, `${ok} people`],
        {table: [['Name', col], ...names.map((x, i) => [x, vals[i]])], wrongs: miss(ok, [[String(ok - 1), `${sign === 'ge' ? 'At least' : 'No more than'} ${n} includes exactly ${n}.`], [String(5 - ok), 'That counts the people who are not allowed.']])});
    }
  }});
T({id: 'iq-1b', type: 1, needs: ['IQ3'], areas: ['LI'], skel: 'between-two-numbers-count-whole-numbers', ctx: 'leisure', style: 'plain', cur: '', marks: 1,
  desc: 'a club for ages from a to b (one end kept, one left out), or a number of guests more than a and at most b: how many whole numbers fit',
  gen: () => {
    const kind = pick(['age', 'guests', 'marks']), a = kind === 'marks' ? ri(20, 60) : ri(2, 12), b = a + ri(3, 8);
    const q = kind === 'age' ? `A holiday club is for children aged at least ${a} and under ${b}. How many different whole-number ages can go?` : kind === 'guests' ? `A table for a party must have more than ${a} guests and at most ${b} guests. How many different numbers of guests are possible?` : `A grade C is for at least ${a} marks and fewer than ${b} marks. How many different whole-number marks get a grade C?`;
    const [first, last] = kind === 'guests' ? [a + 1, b] : [a, b - 1], n = last - first + 1;
    return W(q, n, [`The whole numbers that fit go from ${first} to ${last}`, `${last} − ${first} + 1 = ${n}`], {wrongs: miss(n, [[String(b - a + 1), `One end is left out: ${kind === 'guests' ? `more than ${a} does not include ${a}` : `under ${b} does not include ${b}`}.`], [String(b - a - 1), 'One end is kept in. Count it.']])});
  }});
T({id: 'iq-2a', type: 2, needs: ['IQ4', 'MO6'], areas: ['LI', 'FM'], skel: 'most-you-can-buy-with-a-fixed-fee', ctx: 'shopping', style: 'edexcel', cur: '£', marks: 2,
  desc: 'tickets, rides or downloads at a price each plus a booking fee, with no more than a given amount to spend: the most you can buy',
  gen: () => {
    for (;;) {
      const p = ri(2, 9), f = ri(1, 6), M = ri(15, 60), n = Math.floor((M - f) / p);
      if ((M - f) % p === 0 || n < 2 || n > 12) continue;
      const [item, fee] = pick([['cinema tickets', 'a booking fee'], ['rides at a fair', 'an entry fee'], ['swimming sessions', 'a joining fee'], ['games at a bowling alley', 'a shoe hire charge']]), who = nm();
      return W(`${who} has £${M} to spend. ${iqCap(item)} cost £${p} each, and there is ${fee} of £${f}. What is the most ${item.split(' at ')[0]} ${who} can pay for?`, n,
        [`${p}n + ${f} ≤ ${M}`, `${p}n ≤ ${M - f}`, `n ≤ ${iqF(M - f, p)}, so the most is ${n}`], {wrongs: miss(n, [[String(n + 1), `${n + 1} would cost £${p * (n + 1) + f}, more than £${M}. Round down.`], [String(Math.floor(M / p)), `Don't forget the £${f} ${fee.replace(/^an? /, '')}.`]])});
    }
  }});
T({id: 'iq-2b', type: 2, needs: ['IQ4'], areas: ['LI'], skel: 'fewest-to-reach-at-least', ctx: 'school', style: 'aqa', cur: '', marks: 2,
  desc: 'a target of at least T points or pages with some already done and so many for each extra one: the fewest more needed (round up)',
  gen: () => {
    for (;;) {
      const per = ri(3, 9), T_ = 5 * ri(8, 30), have = ri(5, T_ / 2), need = Math.ceil((T_ - have) / per);
      if ((T_ - have) % per === 0 || need < 2 || need > 12) continue;
      const [ctx, each, unit] = pick([[`To pass, ${'{w}'} needs at least ${T_} marks. ${'{w}'} has ${have} marks from part A. Each question in part B is worth ${per} marks.`, 'questions in part B', ''], [`A reading challenge needs at least ${T_} pages. {w} has read ${have} pages, and will now read ${per} pages a day.`, 'more days', ''], [`A charity walk needs at least ${T_} km of walking. {w} has walked ${have} km. Each walk on the list is ${per} km.`, 'more walks', '']]);
      const w = nm();
      return W(`${ctx.replace(/\{w\}/g, w)} What is the fewest ${each} ${w} needs?`, need, [`${have} + ${per}n ≥ ${T_}`, `${per}n ≥ ${T_ - have}`, `n ≥ ${iqF(T_ - have, per)}, so at least ${need}`],
        {wrongs: miss(need, [[String(need - 1), `${need - 1} gives ${have + per * (need - 1)}, which is not enough. Round up.`], [String(Math.ceil(T_ / per)), `${w} already has ${have}. Take that off first.`]])});
    }
  }});
T({id: 'iq-3a', type: 3, needs: ['IQ4', 'AL1'], areas: ['LI', 'LN'], skel: 'hire-cost-expression-then-most-hours', ctx: 'leisure', style: 'cam', cur: '$', marks: 4, hub: 'core',
  desc: 'in parts: hiring a bike, kayak or bouncy castle costs a fixed fee plus so much an hour: the cost of h hours as an expression, then the most whole hours for a budget',
  gen: () => {
    for (;;) {
      const f = ri(3, 15), r = ri(2, 9), B = ri(25, 80), h = Math.floor((B - f) / r);
      if ((B - f) % r === 0 || h < 2 || h > 12) continue;
      const thing = pick(['a bike', 'a kayak', 'a paddle board', 'a bouncy castle', 'a boat']), who = nm();
      return P(`Hiring ${thing} costs $${f} plus $${r} for each hour.`, [
        W('Write an expression for the cost, in dollars, of hiring it for h hours.', `${r}h+${f}`, [`$${r} for each of h hours, plus $${f}`, `${r}h + ${f}`], {ex: true, need: 'collect', marks: 2, alts: [`${f}+${r}h`]}),
        W(`${who} can spend no more than $${B}. What is the most whole hours ${who} can hire it for?`, h, [`${r}h + ${f} ≤ ${B}`, `${r}h ≤ ${B - f}`, `h ≤ ${iqF(B - f, r)}, so ${h} hours`], {marks: 2,
          wrongs: miss(h, [[String(h + 1), `${h + 1} hours would cost $${r * (h + 1) + f}. Round down.`], [String(Math.floor(B / r)), `Don't forget the $${f} fee.`]])})]);
    }
  }});
T({id: 'iq-3b', type: 3, needs: ['IQ5'], areas: ['LI'], skel: 'think-of-a-number-letter-both-sides', ctx: 'people', style: 'aqa', cur: '', marks: 3,
  desc: 'think of a whole number: a times it plus b is more than c times it plus d (letter on both sides, sometimes a bracket): the smallest (or largest) it can be',
  gen: () => {
    for (;;) {
      const a = ri(3, 7), c = ri(1, a - 1), b = ri(1, 9), d = ri(b + 1, 30), br = Math.random() < .4, k = br ? ri(2, 4) : 1, A = br ? k : a, B = br ? k * b : b;
      const lhsA = br ? k : a, x = (d - B) / (lhsA - c); if (lhsA <= c || Number.isInteger(x) || x < 1) continue;
      const big = Math.random() < .5, ans = big ? Math.ceil(x) : Math.floor(x), who = nm();
      if (!big && ans < 1) continue;
      const lhs = br ? `adding ${b} to it, then multiplying by ${k}, gives` : `multiplying it by ${a} and adding ${b} gives`, rhs = c === 1 ? `adding ${d} to it` : `multiplying it by ${c} and adding ${d}`;
      return W(`${who} thinks of a whole number. ${iqCap(lhs)} ${big ? 'more than' : 'less than'} ${rhs}. What is the ${big ? 'smallest' : 'largest'} number ${who} could be thinking of?`, ans,
        [`${br ? `${k}(n + ${b})` : `${a}n + ${b}`} ${big ? '>' : '<'} ${c === 1 ? '' : c}n + ${d}`, ...(br ? [`${k}n + ${k * b} ${big ? '>' : '<'} ${c === 1 ? '' : c}n + ${d}`] : []), `${lhsA - c}n ${big ? '>' : '<'} ${d - B}`, `n ${big ? '>' : '<'} ${iqF(d - B, lhsA - c)}, so ${ans}`],
        {wrongs: miss(ans, [[String(big ? ans - 1 : ans + 1), `n must be ${big ? 'more' : 'less'} than ${iqF(d - B, lhsA - c)}.`], [String(Math.round((d - B) / (lhsA + c))), `Take ${c === 1 ? 'n' : c + 'n'} from both sides; don't add it.`]])});
    }
  }});
T({id: 'iq-3c', type: 3, needs: ['IQ7'], areas: ['LI'], skel: 'two-sided-inequality-count-whole-numbers', ctx: 'school', style: 'edexcel', cur: '', marks: 3,
  desc: 'a whole number n with a < kn + b ≤ c (two-sided): how many whole numbers fit, and the largest',
  gen: () => {
    for (;;) {
      const k = ri(2, 5), b = ri(-6, 6), lo = ri(-15, 5), hi = lo + ri(8, 25), L = (lo - b) / k, H = (hi - b) / k, first = Math.floor(L) + 1, last = Math.floor(H), n = last - first + 1;
      if (n < 2 || n > 9 || Number.isInteger(L) && Math.random() < .5) continue;
      const bb = b < 0 ? `− ${-b}` : `+ ${b}`;
      return W(`n is a whole number and ${lo} < ${k}n ${bb} ≤ ${hi}. How many whole numbers could n be?`, n,
        [`${b < 0 ? 'Add' : 'Take'} ${Math.abs(b)} ${b < 0 ? 'to' : 'from'} all three: ${lo - b} < ${k}n ≤ ${hi - b}`, `Divide all three by ${k}: ${iqF(lo - b, k)} < n ≤ ${iqF(hi - b, k)}`, `n is ${first} to ${last}: ${n} whole numbers`],
        {wrongs: miss(n, [[String(n + 1), `n must be more than ${iqF(lo - b, k)}, so ${Math.floor(L)} is left out.`], [String(hi - lo), 'Solve for n first: do the same to all three parts.']])});
    }
  }});
T({id: 'iq-4a', type: 4, needs: ['IQ6'], areas: ['LI'], skel: 'something-goes-down-at-least-must-stay', ctx: 'nature', style: 'cam', cur: '', marks: 3,
  desc: 'a tank, a phone battery or a pond losing so much each minute, hour or day, with at least so much that must stay: the most whole minutes (an inequality where the sign turns round)',
  gen: () => {
    for (;;) {
      const [what, u, t, lo, hi] = pick([['A water tank holds {s} litres. It loses {r} litres a minute. At least {m} litres must stay in it.', 'L', 'minutes', 40, 200], ['A phone battery is at {s}%. It goes down {r}% an hour. It must not go below {m}%.', '%', 'hours', 60, 100], ['A pond has {s} cm of water. It loses {r} cm a day in hot weather. It must keep at least {m} cm for the fish.', 'cm', 'days', 40, 120]]);
      const s = ri(lo, hi), r = ri(2, 9), m = ri(5, s / 2), x = (s - m) / r, ans = Math.floor(x); if (Number.isInteger(x) || ans < 2 || ans > 15 || (t === 'hours' && s > 100)) continue;
      return W(`${what.replace('{s}', s).replace('{r}', r).replace('{m}', m)} For how many whole ${t} can it go on?`, ans,
        [`${s} − ${r}t ≥ ${m}`, `−${r}t ≥ ${m - s}`, `Divide by −${r} and turn the sign round: t ≤ ${iqF(s - m, r)}`, `So ${ans} ${t}`],
        {wrongs: miss(ans, [[String(ans + 1), `After ${ans + 1} ${t} there would be ${s - r * (ans + 1)}, less than ${m}. Round down.`], [String(Math.floor(s / r)), `At least ${m} must stay. Take it off first.`]])});
    }
  }});
T({id: 'iq-4b', type: 4, needs: ['IQ4', 'PA3', 'AL4'], areas: ['LI', 'GP'], skel: 'perimeter-less-than-largest-whole-side', ctx: 'building', style: 'edexcel', cur: '', marks: 3,
  desc: 'a rectangular pen or frame x long and x + a (or 2x − a) wide, made from no more than P metres of fencing or wood: the largest whole x',
  gen: () => {
    for (;;) {
      const two = Math.random() < .4, a = ri(1, 6), P_ = 2 * ri(10, 40), k = two ? 6 : 4, c = two ? -2 * a : 2 * a, x = (P_ - c) / k, ans = Math.floor(x);
      if (Number.isInteger(x) || ans < 3 || two && 2 * ans - a < 1) continue;
      const [what, u] = pick([['A rectangular sheep pen', 'm of fencing'], ...(P_ >= 50 ? [['A rectangular picture frame', 'cm of wood']] : []), ['A rectangular vegetable bed', 'm of edging'], ['A rectangular rabbit run', 'm of mesh']]), w = two ? `(2x − ${a})` : `(x + ${a})`, uu = u.split(' ')[0];
      return W(`${what} is x ${uu} long and ${w} ${uu} wide. It is made with no more than ${P_} ${u}, all the way round. x is a whole number. What is the largest x can be?`, ans,
        [`Perimeter: 2x + 2${w} = ${k}x ${c < 0 ? '−' : '+'} ${Math.abs(c)}`, `${k}x ${c < 0 ? '−' : '+'} ${Math.abs(c)} ≤ ${P_}`, `${k}x ≤ ${P_ - c}, x ≤ ${iqF(P_ - c, k)}`, `So x = ${ans}`],
        {sol: {shape: {k: 'rect', w: 6, h: 3.5, lab: {s0: 'x', s1: two ? '?' : '?'}}}, wrongs: miss(ans, [[String(ans + 1), `x = ${ans + 1} needs ${k * (ans + 1) + c} ${u}. Round down.`], [String(Math.floor((P_ - c) / (k / 2))), 'The perimeter goes all the way round: two lengths and two widths.']])});
    }
  }});
T({id: 'iq-5a', type: 5, needs: ['IQ7', 'MO6'], areas: ['LI', 'FM'], skel: 'taxi-fare-between-two-amounts-shortest-and-longest', ctx: 'travel', style: 'cam', cur: '$', marks: 4, hub: 'ext',
  desc: 'in parts: a taxi or delivery charges a fixed amount plus so much a km; a trip cost more than one amount and at most another: the shortest, then the longest whole number of km',
  gen: () => {
    for (;;) {
      const f = ri(2, 8), r = ri(2, 6), lo = ri(10, 30), hi = lo + ri(8, 30), L = (lo - f) / r, H = (hi - f) / r, first = Math.floor(L) + 1, last = Math.floor(H);
      if (L < 1 || last - first < 2) continue;
      const [what, a] = pick([['A taxi charges', 'trip'], ['A delivery company charges', 'delivery'], ['A minibus hire charges', 'trip']]);
      return P(`${what} $${f} plus $${r} for each km. A ${a} cost more than $${lo} and no more than $${hi}. The distance was a whole number of km.`, [
        W('What is the shortest the distance could be?', first, [`${lo} < ${r}d + ${f} ≤ ${hi}`, `${lo - f} < ${r}d ≤ ${hi - f}`, `${iqF(lo - f, r)} < d ≤ ${iqF(hi - f, r)}`, `Shortest: ${first} km`], {suf: ' km', marks: 2, wrongs: miss(first, [[String(Math.ceil(L) === first ? first - 1 : Math.floor(L)), `It cost more than $${lo}, so d must be more than ${iqF(lo - f, r)}.`]])}),
        W('What is the longest the distance could be?', last, [`d ≤ ${iqF(hi - f, r)}, so ${last} km`], {suf: ' km', marks: 2, wrongs: miss(last, [[String(last + 1), `${last + 1} km would cost $${r * (last + 1) + f}, more than $${hi}.`]])})]);
    }
  }});
T({id: 'iq-5b', type: 5, needs: ['IQ5', 'MO6'], areas: ['LI', 'FM'], skel: 'one-saves-one-spends-when-is-one-ahead', ctx: 'money', style: 'aqa', cur: '£', marks: 3,
  desc: 'one person has more money and spends so much a week, another has less and saves so much a week: after how many whole weeks does the second have more',
  gen: () => {
    for (;;) {
      const A = 10 * ri(6, 20), s = ri(3, 12), B = 5 * ri(1, 10), v = ri(3, 12), x = (A - B) / (s + v), ans = Math.floor(x) + 1;
      if (A <= B + 20 || Number.isInteger(x) || ans < 3 || ans > 15) continue;
      const [p, q] = [nm(), nm()]; if (p === q) continue;
      return W(`${p} has £${A} and spends £${s} each week. ${q} has £${B} and saves £${v} each week. After how many whole weeks will ${q} have more money than ${p}?`, ans,
        [`${B} + ${v}w > ${A} − ${s}w`, `${v + s}w > ${A - B}`, `w > ${iqF(A - B, s + v)}, so after ${ans} weeks`],
        {wrongs: miss(ans, [[String(ans - 1), `After ${ans - 1} weeks ${q} has £${B + v * (ans - 1)} and ${p} has £${A - s * (ans - 1)}: not more yet.`], [String(Math.ceil((A - B) / v)), `${p} is spending too, so the gap closes by £${v + s} a week.`]])});
    }
  }});
T({id: 'iq-5c', type: 5, needs: ['IQ5', 'IQ3'], areas: ['LI'], skel: 'two-inequalities-together-how-many-whole-numbers', ctx: 'people', style: 'edexcel', cur: '', marks: 4,
  desc: 'a whole number fits two rules at once (each a linear inequality, one with the letter on both sides): how many whole numbers fit both',
  gen: () => {
    for (;;) {
      const a = ri(2, 6), b = ri(1, 9), c = ri(b + 2, 40), L = (c - b) / a, p = ri(3, 6), q = ri(1, p - 1), d = ri(2, 30), H = d / (p - q), first = Math.floor(L) + 1, last = Number.isInteger(H) ? H : Math.floor(H), n = last - first + 1;
      if (n < 2 || n > 8 || Number.isInteger(L)) continue;
      const who = nm();
      return W(`${who} is thinking of a whole number n. Rule 1: ${a}n + ${b} > ${c}. Rule 2: ${p}n ≤ ${q === 1 ? '' : q}n + ${d}. How many whole numbers fit both rules?`, n,
        [`Rule 1: ${a}n > ${c - b}, n > ${iqF(c - b, a)}`, `Rule 2: ${p - q === 1 ? '' : p - q}n ≤ ${d}, n ≤ ${iqF(d, p - q)}`, `n is ${first} to ${last}: ${n} numbers`],
        {wrongs: miss(n, [[String(n + 1), `n must be more than ${iqF(c - b, a)}, so ${Math.floor(L)} does not fit.`], [String(n - 1), `n can equal ${last}: Rule 2 says "≤".`]])});
    }
  }});
})();
// word-problems-tags.js
(() => {
X('nn-3c', {areas: ['NO', 'M']});
X('nn-4b', {areas: ['NO', 'M']});
X('nn-5b', {areas: ['NO']});
X('w3-4', {tw: ['interpret']});
X('w6-1', {tw: ['back']});
X('w5-4', {tw: ['convert']});
X('np-1a', {tw: ['convert']});
X('np-2a', {tw: ['convert']});
X('np-3c', {tw: ['convert']});
X('np-4b', {tw: ['convert']});
X('np-5b', {tw: ['back']});
X('nn-2b', {tw: ['back']});
X('nn-5b', {tw: ['error']});
X('nx-4a', {tw: ['interpret']});
X('nx-5a', {tw: ['interpret']});
X('fd-2a', {tw: ['back']});
X('fd-5a', {tw: ['convert']});
X('fd-5b', {tw: ['back']});
X('nx-3a', {needs: ['N18', 'WM1', 'WM2']});
X('w5-3', {needs: ['R6'], areas: ['RA', 'D', 'M'], topics: ['ratio', 'money']});
X('w6-5', {needs: ['R8'], areas: ['RA', 'D', 'M'], topics: ['ratio', 'money']});
X('w5-6', {needs: ['P2'], areas: ['RP', 'D', 'M'], topics: ['proportion']});
X('w5-7', {needs: ['P1'], areas: ['RP', 'D', 'M'], topics: ['proportion', 'speed']});
})();
PATCH.forEach(([id, o]) => { const e = BANK.find(x => x.id === id); if (e) Object.assign(e, o); });
return BANK.filter(e => e.ref || typeof e.gen === 'function');
};
