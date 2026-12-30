/* BATCH 31: Units and measures (set 31, question-sets.md). Twelve questions, no calculator. Written by Claude Duet, 30 Dec 2026, on Matt's ask.
   Levels of problem 2/2/3/3/2. Six join another area (proportion 2, money 2, decimals 2). Two are in parts: nu-4a (Core) and nu-5a (Extended).
   Types from the 0607 catalogue (Papers 2 and 4, skill "units"): changing a metric unit is the commonest by far, then units inside another topic
   (a ratio, a capacity, a price). Area and volume units, speeds, time zones and currencies belong to other areas and sets (42 and the measures sets).
   Every change is × or ÷ by 10, 100 or 1000. Amounts are built in the small unit as whole numbers, then divided, so no decimal drifts.
   Guide: word-problems-fill-guide.md. Helpers: var, prefix nu. */
var nuR = v => Math.round(v * 1e6) / 1e6;
var nuName = {mm: 'millimetres', cm: 'centimetres', m: 'metres', km: 'kilometres', g: 'grams', kg: 'kilograms', ml: 'millilitres', litres: 'litres'};
var nuOne = u => u === 'litres' ? 'litre' : u;
var nuQ = (v, u) => `${nstr(v)} ${v === 1 ? nuOne(u) : u}`;                                  // 2.5 kg, 1 litre
var nuF = {cm: 10, m: 100, km: 1000, kg: 1000, litres: 1000};                                   // small units in one big unit (cm→mm, m→cm, km→m, kg→g, litres→ml)
var nuFact = (b, s) => `1 ${nuOne(b)} = ${nuF[b]} ${s}`;
var nuMix = (W, p, b, s) => `${W} ${W === 1 ? nuOne(b) : b} ${p} ${s}`;                         // 2 kg 45 g
// a number of small units for an amount between lo and hi big units: 1 or 2 decimal places in the big unit, rarely whole
var nuAmt = (f, lo, hi) => { for (;;) { const st = f === 10 || Math.random() < .55 ? f / 10 : f / 100, n = st * ri(Math.ceil(lo * f / st), Math.floor(hi * f / st)); if (n > 0 && n !== f && (n % f !== 0 || Math.random() < .08)) return n; } };
// the small part of a mixed amount: half the time it needs zeros to hold the places (45 g is 0.045 kg)
var nuPart = f => f === 1000 ? (Math.random() < .5 ? pick([ri(1, 9), ri(11, 99)]) : ri(11, 99) * 10 + pick([0, 5])) : (Math.random() < .4 ? ri(1, 9) : ri(11, 99));
var nuWr = (f, right, x, big, small) => [[nstr(nuR(x)), `You ${big ? 'divided' : 'multiplied'}. ${big ? 'The smaller unit has more of them: multiply' : 'The larger unit has fewer of them: divide'} by ${f}.`]];
var nuOff = (f, v, down, fact) => [10, 100, 1000].filter(x => x !== f).map(x => [nstr(nuR(down ? v * x : v / x)), `${fact}: ${down ? 'multiply' : 'divide'} by ${f}, not ${x}.`]);

/* ---- Level 1: one step, told what to do ---- */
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

/* ---- Level 2: one step, choose the operation ---- */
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

/* ---- Level 3: two steps ---- */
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
      return W(`${say(n1, xA)} ${say(n2, xB)} Whose ${thing} ${more === 'more water' ? 'holds more water' : 'is ' + more}? Work out the difference in ${nuName[unit]}.`, ans,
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

/* ---- Level 4: several steps or a hidden step ---- */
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

/* ---- Level 5: reasoning, a choice, a mistake ---- */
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
    const O = {raw: 'Added the numbers without changing to the same unit', fact: 'Used the wrong number of small units in one big unit', sub: 'Took away instead of adding', small: 'Gave the answer in the smaller unit, not the larger one'};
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
