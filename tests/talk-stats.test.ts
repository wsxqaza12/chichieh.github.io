// Node 22: node --experimental-strip-types --test tests/talk-stats.test.ts
import assert from 'node:assert/strict';
import test from 'node:test';
import { talkStats, type Talk } from '../src/data/experience.ts';

const records: Talk[] = [
  { date: '2027-03', event: 'Workshop series', count: 3 },
  { date: '2026-12-31', event: 'Conference', major: true },
  { date: '2025-09', event: 'Campus talks', count: 2 },
  { date: '2027-01-15', event: 'Meetup' },
];

test('a January 1 event moves out of upcoming at Taipei midnight on the build server', t => {
  const entries = [...records, { date: '2027-01-01', event: 'New Year workshop' }];
  t.mock.timers.enable({ apis: ['Date'], now: Date.parse('2026-12-31T15:59:59Z') });
  const before = talkStats(undefined, entries);
  assert.equal(before.annual?.year, 2026);
  assert.equal(before.upcoming[0].event, 'New Year workshop');
  t.mock.timers.tick(1000);
  const after = talkStats(undefined, entries);
  assert.equal(after.annual?.year, 2027);
  assert.equal(after.pastTotal, before.pastTotal + 1);
  assert.equal(after.scheduled, before.scheduled - 1);
});

test('New Year keeps past events and the most recent active year until the first talk', () => {
  for (const today of ['2026-12-31', '2027-01-01', '2027-01-14']) {
    const { past, pastTotal, annual, upcoming, scheduled } = talkStats(today, records);
    assert.equal(pastTotal, 3);
    assert.deepEqual(past.map(t => t.event), ['Conference', 'Campus talks']);
    assert.equal(annual?.year, 2026);
    assert.deepEqual(annual?.talks.map(t => t.event), ['Conference']);
    assert.equal(scheduled, 4);
    assert.deepEqual(upcoming.map(t => t.event), ['Meetup', 'Workshop series']);
  }
});

test('the first talk switches the chart year without counting scheduled sessions as completed', () => {
  const { pastTotal, annual, scheduled } = talkStats('2027-01-15', records);
  assert.equal(pastTotal, 4);
  assert.equal(scheduled, 3);
  assert.equal(annual?.year, 2027);
  assert.deepEqual(annual?.talks.map(t => t.date).sort(), ['2027-01-15', '2027-03']);
});

test('a gap of several years keeps the latest year with completed talks', () => {
  const { pastTotal, annual, scheduled } = talkStats('2030-01-01', records);
  assert.equal(pastTotal, 7);
  assert.equal(scheduled, 0);
  assert.equal(annual?.year, 2027);
});

test('no completed events means no annual chart, even with a full schedule', () => {
  const stats = talkStats('2025-01-01', records);
  assert.equal(stats.annual, null);
  assert.equal(stats.pastTotal, 0);
  assert.equal(stats.scheduled, 7);
  assert.equal(talkStats('2025-01-01', []).annual, null);
});
