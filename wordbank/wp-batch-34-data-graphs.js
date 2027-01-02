/* BATCH 34: Data and graphs, no calculator (set 34, question-sets.md; topic plan "Sets 34 and 52" in ../topic-plans/averages-and-data.md). Written by Claude Duet,
   31 Dec 2026, on Matt's ask ("one more new batch"). Twelve questions, levels of problem 2/2/2/3/3; no calculator anywhere.
   Plan rows: 1 pie chart, number or total (sg-1a); 8 line graph change (sg-1b); 3 stacked bar (sg-2a); 4 two-way table (sg-2b, sg-3b with a percentage);
   2 pie chart angles (sg-3a); 12 two pie charts with different totals (sg-4a); 9 correlation in words (sg-4b); 6 what is wrong with this chart (sg-4c);
   10 estimate from a line of best fit, and is it safe (sg-5a); 5 dual bar chart is one-sg-3a, already live.
   Rows 7 (draw a stem-and-leaf) and 11 (the equation of the line) wait for DG9 and DC3 additions: saved for later. In their place sg-5b (pie angles, then a
   second year's chart, in parts) and sg-5c (a back-to-back stem-and-leaf, read and compared).
   Types from the 0607 catalogue (Papers 2 and 4: skill "scatter", and the chart parts of averages and percentages, 107 parts), commonest first: estimate from a
   line of best fit 30, plot or finish a scatter graph 20, correlation in words 20, pie charts 5, stem-and-leaf 3, two-way tables 1; 26 others need a graphics
   calculator (regression lines). Mixing: sg-3b (percentages), sg-4a, sg-4c and sg-5b (Data and graphs with Graph calculations), sg-5c (averages).
   In parts: sg-3b (Core), sg-5b (Extended). Guide: word-problems-fill-guide.md. Helpers: var, prefix sg. */
var sgPart = (T, n, step) => { for (;;) { const c = Array.from({length: n - 1}, () => step * ri(1, Math.floor(T / step / n) + 1)), last = T - c.reduce((a, b) => a + b, 0); if (last >= step && last % step === 0 && new Set([...c, last]).size === n) return [...c, last]; } };
var sgCap = w => w[0].toUpperCase() + w.slice(1);

/* ---- Level 1 ---- */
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

/* ---- Level 2 ---- */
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
    const j = ri(0, 2), k = (j + 1) % 3;      // missing: b[j] (find from column total), and a[k] (find from row total) is shown blank too
    const table = [['', ...cols, 'Total'], [r1, ...a.map((v, i) => i === k ? '' : v), ta], [r2, ...b.map((v, i) => i === j ? '?' : v), ''], ['Total', ...tc, ta + tb]];
    return W(`The two-way table shows the choices of some ${who}. Work out the missing number marked ?.`, b[j], [`The ${cols[j]} column adds up to ${tc[j]}`, `${tc[j]} − ${a[j]} = ${b[j]}`],
      {table, wrongs: miss(b[j], [[String(tc[j] + a[j]), 'The column adds up to its total, so take away.'], [String(a[j]), `That is the ${r1} number. Use the column total.`]])});
  }});

/* ---- Level 3 ---- */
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

/* ---- Level 4 ---- */
T({id: 'sg-4a', type: 4, needs: ['DC4', 'DG7'], areas: ['SK', 'SG'], skel: 'two-pie-charts-different-totals-who-has-more', ctx: 'school', style: 'cam', cur: '', marks: 3, tw: ['interpret'],
  desc: 'two schools\' pie charts of how pupils travel, with different totals: the walk sector angle on each; which school has more walkers, and how many more',
  gen: () => {
    for (;;) {
      const [T1, T2] = shuf([pick([120, 180, 240, 360]), pick([480, 600, 720, 900])]), a1 = pick([30, 45, 60, 90, 120, 150]), a2 = pick([30, 45, 60, 90, 120, 150]), n1 = a1 * T1 / 360, n2 = a2 * T2 / 360;
      if (n1 === n2 || a1 === a2 || (a1 > a2) === (n1 > n2) && Math.random() < .7) continue;      // usually the bigger angle is not the bigger number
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

/* ---- Level 5 ---- */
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
