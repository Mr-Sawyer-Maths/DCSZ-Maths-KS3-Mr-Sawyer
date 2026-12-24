/* BATCH 20 (set 19 in question-sets.md): Sequences. 11 questions, 24 Dec 2026. Guide: word-problems-fill-guide.md.
   Pattern pictures are the app's own families (SQ_FAM in practice/index.html), named in fig: {pats, ns}. Family f has a*n + b pieces.
   Core is types 1 to 3 in a board's style, Extended is 4 and 5. Helpers: var, prefix sq. */
var sqF = {L: [2, 1, 'tiles'], cross: [4, 1, 'tiles'], T: [3, 1, 'tiles'], rect: [2, 2, 'tiles'], H: [1, 6, 'tiles'], rows: [2, 2, 'counters'], V: [2, 1, 'dots'], dcross: [4, 1, 'dots'],
  squares: [3, 1, 'matchsticks'], wall: [3, 0, 'bricks'], sep: [4, 0, 'lolly sticks'], fence: [4, 2, 'pieces of fence'], diag: [4, 1, 'straws'], ladder2: [5, 2, 'matchsticks']};      // id: [a, b, what they are]
var sqPick = () => { const id = pick(Object.keys(sqF)), [a, b, w] = sqF[id]; return {id, a, b, w}; };
var sqNth = (a, b) => `${a === 1 ? '' : a}_n_${b ? (b < 0 ? ' − ' : ' + ') + Math.abs(b) : ''}`;
var sqAns = (a, b) => `${a === 1 ? '' : a}n${b ? (b < 0 ? '-' : '+') + Math.abs(b) : ''}`;
var sqOrd = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');

T({id: 'sq-1a', type: 1, needs: ['SQ2'], areas: ['LQ'], skel: 'adds-the-same-next-term', ctx: 'leisure', style: 'plain', cur: '', marks: 1,
  desc: 'numbers that go up or down by the same amount: the next one (the rule is pointed out)',
  gen: () => {
    // [the start, the question, goes up (1), down (-1) or either (0)]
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
