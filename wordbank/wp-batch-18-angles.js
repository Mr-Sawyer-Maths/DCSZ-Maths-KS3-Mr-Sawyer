/* BATCH 18 (set 17 in question-sets.md): Angles. 13 questions, 24 Dec 2026. Guide: word-problems-fill-guide.md.
   The diagrams are described in fig (the kinds are listed above checkFig in word-problems-check.js) and drawn by the app.
   Core is types 1 to 3 in a board's style, Extended is 4 and 5. Helpers: var, prefix an. */
var anA = (lo, hi) => { for (;;) { const a = ri(lo, hi); if (Math.abs(a - 90) > 6 && a !== 60) return a; } };      // an angle that can't be mistaken for a right angle
var anB = v => String(v).padStart(3, '0');      // a bearing with three figures
var anReg = {3: 'equilateral triangle', 4: 'square', 5: 'regular pentagon', 6: 'regular hexagon', 8: 'regular octagon', 9: 'regular nonagon', 10: 'regular decagon', 12: 'regular 12-sided polygon'};
var anInt = n => 180 - 360 / n;      // one inside angle of a regular polygon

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
