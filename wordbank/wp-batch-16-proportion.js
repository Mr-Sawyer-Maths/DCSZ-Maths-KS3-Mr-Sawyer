/* BATCH 16: Proportion (RP). 12 slots (pr-5b added 23 Dec 2026, Matt's ask, so level 5 meets its target of 2). Guide: claude/word-problems-fill-guide.md
   Proportion (core) went live on 18 Nov 2026 with these ids (claude/section-proportion-outline.md). Read its sections 2 and 5 before writing.
   Levels: P1 the unitary method · P2 recipes (halves and thirds too) · P3 best value · P4 direct proportion (tables and multipliers).
   The outline's own non-calculator rules hold here: divide by a single digit, 10, 12 or 100; multiply at most 2 digits by 1 digit, or money by a single digit.
   Money answers: £1 or more in pounds (pre: '£'); under £1 asked "in pence" with suf: 'p'. Two templates in the app (scaling a recipe, same speed
   different time) move to Proportion when it ships (word-problems-tags.js), so the grid needs 11 new ones.
   Written by Claude Duet, 22 Dec 2026, for a Word problems chat to check, show Matt and join (question-sets.md, "Duet"). */
var prM = (pence, c) => pence < 100 ? (c === '£' ? `${pence}p` : `${pence} cents`) : mon(pence / 100, c);      // money from pence: 60p, 60 cents, £4.20, $4.20
var prRecipes = [      // [dish, people it serves, [ingredient, amount for that many, unit, largest sensible amount]]
  ['pancakes', [['flour', 'g', 2000], ['milk', 'ml', 2000], ['eggs', '', 12]]], ['a crumble', [['apples', 'g', 2000], ['flour', 'g', 1200], ['butter', 'g', 800]]],
  ['flapjacks', [['oats', 'g', 1500], ['butter', 'g', 800], ['golden syrup', 'g', 800]]], ['soup', [['carrots', 'g', 2000], ['stock', 'ml', 2000], ['onions', '', 12]]],
  ['a smoothie', [['milk', 'ml', 2000], ['bananas', '', 12], ['yoghurt', 'g', 1200]]]];
var prIng = () => { const [dish, ings] = pick(prRecipes), [ing, unit, max] = pick(ings); return {dish, ing, unit, max}; };
var prAmt = (u, n) => u ? `${n} ${u}` : `${n}`;      // 450 g, 3 (eggs)
var prHow = (u, ing) => u ? `how much ${ing} ${/s$/.test(ing) ? 'are' : 'is'} needed` : `how many ${ing} are needed`;      // oats and carrots are plural: "how much oats are needed"      // grams and ml are "how much", eggs and bananas "how many"
var prSig = v => { const s = String(v).replace('.', '').replace(/^0+/, '').replace(/0+$/, ''); return Math.max(1, s.length); };      // significant figures, as the check counts them
var prPart = () => pick([20, 25, 30, 35, 40, 45, 50, 60, 70, 75, 80, 90, 100, 120, 150, 200, 250]);      // an amount for a few people with at most 2 significant figures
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
      if (k === d || a > max || b > max || ans > 30 || (unit && a / p < (['apples', 'carrots', 'milk', 'stock'].includes(ing) ? 50 : 25))) continue;      // a sensible amount per person
      const amt = v => unit ? `${v} ${unit} of ${ing}` : `${v} ${ing}`, grp = sz === 1 ? '1 person' : `${sz} people`;
      return W(`A recipe for ${dish} for ${p} people uses ${amt(a)}. ${S} follows the recipe and uses ${amt(b)}. How many people is ${S} making ${dish} for?`, ans,
        [`For ${grp}: ${a} ÷ ${d} = ${u}`, sz === 1 ? `${u} × ${k} = ${b}, so ${k} people` : `${u} × ${k} = ${b}, so ${k} lots of ${sz} people`, ...(sz === 1 ? [] : [`${k} × ${sz} = ${ans}`])]);
    }
  }});
