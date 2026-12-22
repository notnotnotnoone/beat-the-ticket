import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stats, parseQuips, pickQuip, seasonStart, closestThing, daysBetween, withPasses, totals, byPass, eligible } from '../logic.js';

const day = (date, runs = 10, hours = 5, price = 219) => ({ id: date, date, runs, hours, price });
const pass = (n) => ({
  mode: 'pass', passPrice: 949, ticketPrice: 219,
  days: ['2026-11-28', '2026-11-29', '2026-12-05', '2026-12-13', '2026-12-19', '2026-12-21'].slice(0, n).map((d) => day(d)),
});

test('pass holder before break even', () => {
  const s = stats(pass(2), '2026-12-21');
  assert.equal(s.ahead, -511);
  assert.equal(s.daysLeft, 3);
  assert.equal(s.perDay, 474.5);
  assert.equal(s.worth, false);
});

test('pass holder past break even', () => {
  const s = stats(pass(6), '2026-12-21');
  assert.equal(s.ahead, 365);
  assert.equal(s.daysLeft, 0);
  assert.equal(s.perRun.toFixed(2), '15.82');
  assert.deepEqual(s.days.map((d) => d.total).slice(3), [-73, 146, 365]);
});

test('no days gives no averages', () => {
  const s = stats(pass(0), '2026-12-21');
  assert.equal(s.perDay, null);
  assert.equal(s.perRun, null);
  assert.equal(s.daysLeft, 5);
});

test('ticket buyer: a pass wins after one more day', () => {
  const days = [1, 2, 3, 4].map((i) => day(`2026-12-0${i}`, 11, 5));
  const s = stats({ mode: 'tickets', passPrice: 949, ticketPrice: 219, days }, '2026-12-21');
  assert.equal(s.cost, 876);
  assert.equal(s.ahead, -73);
  assert.equal(s.daysLeft, 1);
  assert.equal(s.worth, false);
});

test('only the current season counts', () => {
  const state = pass(1);
  state.days.push(day('2026-02-01'));
  assert.equal(stats(state, '2026-12-21').count, 1);
  assert.equal(seasonStart('2027-03-01'), '2026-07-01');
});

test('days between survives a clock change', () => {
  assert.equal(daysBetween('2027-03-13', '2027-03-15'), 2);
});

const md = `## Numbers
### Worth, in things
| Thing | Price |
|---|---|
| burrito | $12 |
| lift beer | 9 |
|  |  |

- One run is a {thing}
### Momentum
-
- {runs} runs
- {nope} never
`;

test('parses quips and the price table, ignoring blanks', () => {
  const q = parseQuips(md);
  assert.deepEqual(q.pools['worth, in things'], ['One run is a {thing}']);
  assert.equal(q.pools.momentum.length, 2);
  assert.deepEqual(q.things, [{ name: 'burrito', price: 12 }, { name: 'lift beer', price: 9 }]);
  assert.equal(closestThing(q.things, 11.3), 'burrito');
});

test('every quip shows once before any repeats, unfillable ones are skipped', () => {
  const used = {};
  const pool = ['a {runs}', 'b', '{nope}'];
  const got = [1, 2, 3].map(() => pickQuip('m', pool, { runs: 4 }, used, () => 0));
  assert.deepEqual(got, ['a 4', 'b', 'a 4']);
  assert.equal(pickQuip('x', [], {}, used), '');
});

const two = [
  { id: 'a', mountain: 'Grouse', passPrice: 699, ticketPrice: 107 },
  { id: 'b', mountain: 'Cypress', passPrice: 1149, ticketPrice: 119 },
];

test('an older single-pass save becomes a list of one', () => {
  const s = withPasses({ mode: 'pass', mountain: 'Grouse', passPrice: 699, ticketPrice: 107, days: [day('2026-12-01')] });
  assert.equal(s.passes.length, 1);
  assert.equal(s.passes[0].passPrice, 699);
  assert.equal(s.days[0].passId, s.passes[0].id);
});

test('passes add up, and ticket buyers only compare against the first', () => {
  assert.deepEqual(totals('pass', two), { passPrice: 1848, ticketPrice: 113 });
  assert.deepEqual(totals('tickets', two), { passPrice: 699, ticketPrice: 107 });
});

test('each pass keeps its own score', () => {
  const days = [{ passId: 'b', price: 119 }, { passId: 'b', price: 119 }, { passId: 'a', price: 107 }, { passId: 'gone', price: 100 }];
  assert.deepEqual(byPass(days, two).map((p) => [p.mountain, p.count, p.ahead]), [['Grouse', 2, -492], ['Cypress', 2, -911]]);
});

test('preset quips show only while their condition is true', () => {
  const { pools, unreadable } = parseQuips([
    '### Momentum', '#### Money', '- free', '##### when days > 3 and total_runs >= 20', '- busy',
    '##### when per_day over 9000', '- typo', '#### Habits', '- also free',
  ].join('\n'));
  assert.deepEqual(eligible(pools.momentum, { days: 4, total_runs: 20 }), ['free', 'busy', 'also free']);
  assert.deepEqual(eligible(pools.momentum, { days: 4 }), ['free', 'also free']);
  assert.equal(unreadable.length, 1);
});

test('quips.md has no preset the app cannot read', () => {
  assert.deepEqual(parseQuips(readFileSync(new URL('../quips.md', import.meta.url), 'utf8')).unreadable, []);
});
