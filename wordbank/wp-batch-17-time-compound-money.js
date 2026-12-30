/* Job D6 (duet.md): word and exam questions for Time (NT), Compound measures (RC) and Money (FM). 36 questions: 4 Core, 4 Extended
   and 4 others for each area. Specs agreed by Matt on 23 Dec 2026 (clock times stay out of answers). Written by Claude Duet, 23 Dec 2026.
   Batch 17 in the site's wordbank (the hub keeps it as wp-batch-d6-time-compound-money.js). Joined in job D8, when the check learnt NT, RC and FM.
   The bank's units list has no km/h, m/s, g/cm³ or N/m², so Compound measures questions say the unit in the question and have none on the answer.
   Helpers: var with the prefix d6. */
var d6T = m => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');      // minutes after midnight as 24-hour time
var d6HM = m => `${Math.floor(m / 60) ? Math.floor(m / 60) + (Math.floor(m / 60) === 1 ? ' hour' : ' hours') : ''}${Math.floor(m / 60) && m % 60 ? ' ' : ''}${m % 60 ? m % 60 + ' minutes' : ''}`;
var d6N = v => v < 0 ? '−' + (-v) : String(v);
var d6Gap = (t1, t2) => {      // counting on from one clock time to a later one, the way a student writes it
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

// ---- Time (NT) ----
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
      const what = pick(['A company has an office', 'A charity has an office', 'A bank has a help desk', 'A design firm has a studio']);      // s, e: the city's opening hours in London time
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

// ---- Compound measures (RC) ----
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

// ---- Money (FM) ----
var d6P = p => p < 100 ? `${p}p` : `£${(p / 100).toFixed(2)}`;      // pence as a price
var d6L = p => `£${(p / 100).toFixed(2)}`;      // pence as pounds, for an answer under £1 too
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
