// 2026/27 prices in CAD, checked 2026-12-21. Mountains change these, so update each season.

const AGE_ORDER = ['Adult', 'Young adult', 'Student', 'Youth', 'Child', 'Senior', 'Tot'];
const rank = (age) => AGE_ORDER.findIndex((a) => age.startsWith(a));

/** rows: [[type, pricesInAgeOrder]]. `early` is true or false for passes and null for tickets. */
const table = (early, ages, rows) =>
  rows.flatMap(([type, prices]) => prices.map((price, i) => ({ early, type, age: ages[i], price })));
const byAge = (...tables) => tables.flat().sort((a, b) => rank(a.age) - rank(b.age));

const GROUSE = ['Adult 19–64', 'Student 19+', 'Youth 13–18', 'Senior 65+', 'Child 5–12', 'Tot 3–4'];
const GROUSE_TICKET = ['Adult 19–64', 'Senior 65+', 'Youth 13–18', 'Child 5–12', 'Tot 3–4'];
const CYPRESS = ['Adult 26–64', 'Young adult 18–25', 'Youth 13–17', 'Child 6–12', 'Senior 65+'];
const CYPRESS_TICKET = ['Adult 19–64', 'Youth 13–18', 'Child 6–12', 'Senior 65+'];
const SEYMOUR = ['Adult 19–59', 'Youth 13–18', 'Child 5–12', 'Tot 0–4', 'Senior 60–74', 'Student'];

export const MOUNTAINS = {
  grouse: {
    name: 'Grouse',
    note: 'From grousemountain.com. Weekday passes skip Dec 19 to Jan 3.',
    pass: byAge(
      table(true, GROUSE, [['Unlimited', [699, 549, 549, 419, 289, 49]], ['Weekday', [469, 399, 399, 279, 199, 49]]]),
      table(false, GROUSE, [['Unlimited', [1049, 799, 799, 739, 459, 59]]]),
    ),
    ticket: byAge(table(null, GROUSE_TICKET, [['Day', [107, 79, 79, 49, 5]], ['Night', [74, 69, 69, 39, 5]]])),
  },
  cypress: {
    name: 'Cypress',
    note: 'From cypressmountain.com, before tax. Early-bird prices are adult only, from 604now.',
    pass: byAge(
      table(true, CYPRESS, [['Gold, spring', [719]], ['Silver, spring', [435]], ['Bronze, spring', [355]], ['Gold, later', [849]], ['Silver, later', [549]], ['Bronze, later', [389]]]),
      table(false, CYPRESS, [['Gold', [1149, 899, 839, 499, 859]], ['Silver', [699, 589, 519, 219, 529]], ['Bronze', [449, 429, 389, 169, 399]]]),
    ),
    ticket: byAge(table(null, CYPRESS_TICKET, [['Full day', [119, 85, 53, 87]], ['Afternoon', [97, 71, 46, 73]], ['Night owl', [75, 58, 43, 59]]])),
  },
  seymour: {
    name: 'Mt Seymour',
    note: 'Passes from mtseymour.ca. Ticket and early-bird prices are unconfirmed third-party reports.',
    pass: byAge(
      table(true, SEYMOUR, [['Full season (unconfirmed)', [579]]]),
      table(false, SEYMOUR, [['Full season', [849, 649, 299, 59, 649]], ['Value', [399, 289, 149, 49, 289, 289]]]),
    ),
    ticket: table(null, ['Adult'], [['Regular day (unconfirmed)', [65]], ['Peak day (unconfirmed)', [79]]]),
  },
  whistler: {
    name: 'Whistler Blackcomb',
    note: 'Pass sales have closed, so enter what you paid. Tickets are the holiday-week price and change daily.',
    pass: [],
    ticket: table(null, ['Adult 19–64', 'Child 7–12'], [['Holiday week', [317, 159]]]),
  },
};

export const tierKey = (t) => `${t.early === null ? 'ticket' : t.early ? 'early' : 'regular'}|${t.type}|${t.age}`;
export const findTier = (mountainId, kind, key) => MOUNTAINS[mountainId]?.[kind].find((t) => tierKey(t) === key);

/** The questions the menu asks, in order. */
export const facets = (t) => [
  ['Age', t.age],
  ...(t.early === null ? [] : [['Early bird?', t.early ? 'Early bird' : 'Regular price']]),
  [t.early === null ? 'Which ticket?' : 'Which pass?', t.type],
];
