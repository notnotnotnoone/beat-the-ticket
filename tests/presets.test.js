import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MOUNTAINS, tierKey, findTier, facets } from '../presets.js';
import { stepFor } from '../dropdown.js';

test('every tier has a unique key and a real price', () => {
  for (const [id, m] of Object.entries(MOUNTAINS)) {
    for (const kind of ['pass', 'ticket']) {
      const keys = m[kind].map(tierKey);
      assert.equal(new Set(keys).size, keys.length, `${id} ${kind} has duplicates`);
      for (const t of m[kind]) assert.ok(t.age && t.price > 0, `${id} ${kind} ${t.type}`);
    }
  }
});

test('looks up the prices read from the mountains', () => {
  assert.equal(findTier('grouse', 'pass', 'early|Unlimited|Adult 19–64').price, 699);
  assert.equal(findTier('cypress', 'ticket', 'ticket|Full day|Youth 13–18').price, 85);
  assert.equal(findTier('whistler', 'pass', 'anything'), undefined);
});

const tiers = MOUNTAINS.cypress.pass.map((t) => ({ key: tierKey(t), price: t.price, facets: facets(t) }));

test('each answer narrows the next question', () => {
  const first = stepFor(tiers, []);
  assert.equal(first.title, 'Age');
  assert.deepEqual(first.choices.map((c) => c.label.split(' ')[0]), ['Adult', 'Young', 'Youth', 'Child', 'Senior']);
  assert.equal(first.choices[0].price, 355);
  const second = stepFor(tiers, ['Adult 26–64']);
  assert.deepEqual(second.choices.map((c) => c.label), ['Early bird', 'Regular price']);
  const third = stepFor(tiers, ['Adult 26–64', 'Regular price']);
  assert.deepEqual(third.choices.map((c) => [c.label, c.price]), [['Gold', 1149], ['Silver', 699], ['Bronze', 449]]);
});

test('questions with only one answer are skipped', () => {
  const youth = stepFor(tiers, ['Youth 13–17']);
  assert.equal(youth.title, 'Which pass?');
  assert.deepEqual(youth.crumbs.map((c) => c.label), ['Youth 13–17']);
});
