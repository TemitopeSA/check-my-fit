import test from 'node:test';
import assert from 'node:assert/strict';
import { RECORD } from './record.js';
import { scoreFit, searchRecord, tools } from './fit.js';

test('ids are unique', () => assert.equal(new Set(RECORD.map(({ id }) => id)).size, RECORD.length));

test('search finds the entry a hiring manager would expect', () => {
  assert.equal(searchRecord('user interviews')[0].id, 'hydrogen-discovery');
  assert.ok(searchRecord('shipped a consumer mobile app').some(({ id }) => id === 'limestone-consumer'));
  assert.equal(searchRecord('public API')[0].id, 'bayse-api');
});

test('search returns nothing for a skill the record does not show', () => assert.deepEqual(searchRecord('Hebrew'), []));

test('a met requirement needs evidence', () => {
  assert.match(scoreFit([{ requirement: 'Speaks Hebrew', verdict: 'met', evidence: [] }]).error, /no evidence/);
});

test('invented evidence is refused', () => {
  assert.match(scoreFit([{ requirement: 'AI', verdict: 'met', evidence: ['google-gemini'] }]).error, /not in the record/);
});

test('a gap is kept, and carries no evidence', () => {
  const { rows, summary } = scoreFit([{ requirement: 'Hebrew', verdict: 'not_shown', evidence: ['bayse-api'], note: 'Ask.' }]);
  assert.deepEqual(rows[0].evidence, []);
  assert.equal(summary.not_shown, 1);
});

test('a refused scorecard reaches the model as an error', async () => {
  await assert.rejects(tools.callTool('score_fit', { requirements: [] }), /at least one/);
});
