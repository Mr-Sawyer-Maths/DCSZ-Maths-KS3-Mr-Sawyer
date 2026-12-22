/* Labels added to templates after they were written. Loaded by word-problems-check.js every time it runs.
   X(id, {...}) changes the fields given and nothing else. The Word problems chat keeps this file; filling chats leave it alone.
   Started 17 Nov 2026 at checkpoint B. */

/* ---- Order of operations split from Negative numbers (17 Nov 2026): these three use no negatives ---- */
X('nn-3c', {areas: ['NO', 'M']});
X('nn-4b', {areas: ['NO', 'M']});
X('nn-5b', {areas: ['NO']});

/* ---- Twists the script can't find by itself (see TW in word-problems-check.js) ----
   back: start or change unknown, or a rounded number undone · extra: a number that isn't needed, the lower step (Matt, 5 Dec 2026) · shared: parts (a) and (b) share some numbers, with some used by only one part, the step after extra · convert: a unit change the question doesn't mention
   interpret: round up or down, whole items · error: find the mistake. Time, tables, choices, two topics and parts are found automatically. */
// in the app
X('w3-4', {tw: ['interpret']});
X('w6-1', {tw: ['back']});
X('w5-4', {tw: ['convert']});
// pilot
X('np-1a', {tw: ['convert']});
X('np-2a', {tw: ['convert']});
X('np-3c', {tw: ['convert']});
X('np-4b', {tw: ['convert']});
X('np-5b', {tw: ['back']});
// batch 2
X('nn-2b', {tw: ['back']});
X('nn-5b', {tw: ['error']});
// batch 3
X('nx-4a', {tw: ['interpret']});
X('nx-5a', {tw: ['interpret']});
// batch 5
X('fd-2a', {tw: ['back']});
X('fd-5a', {tw: ['convert']});
X('fd-5b', {tw: ['back']});

/* ---- Non-calculator check (17 Nov 2026, checkpoint C): written methods a template's working really uses ---- */
X('nx-3a', {needs: ['N18', 'WM1', 'WM2']});      // 144 × 9: a 3-digit number × 1 digit

/* ---- Ratio shipped 17 Nov 2026 (R1 to R11 in the app): the two ratio templates in the app now need the Ratio levels ---- */
X('w5-3', {needs: ['R6'], areas: ['RA', 'D', 'M'], topics: ['ratio', 'money']});
X('w6-5', {needs: ['R8'], areas: ['RA', 'D', 'M'], topics: ['ratio', 'money']});

/* ---- Proportion shipped 18 Nov 2026 (P1 to P4, area RP): the two proportion templates in the app now need the Proportion levels ---- */
X('w5-6', {needs: ['P2'], areas: ['RP', 'D', 'M'], topics: ['proportion']});      // scaling a recipe
X('w5-7', {needs: ['P1'], areas: ['RP', 'D', 'M'], topics: ['proportion', 'speed']});      // same speed, different time
