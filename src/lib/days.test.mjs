import test from 'node:test';
import assert from 'node:assert/strict';
import { replayDays, istDay } from './engine.js';
import { groupBars, nextCandle } from './shapes.js';
const at = s => Date.parse(s + '+05:30') / 1000;
const bars = [14, 15, 16, 17, 18, 21, 22].map(d => [at(`2026-12-${d}T09:15:00`), 1, 1, 1, 1, 1]);
test('today becomes a past day only after it finishes', () => {
  const d22 = istDay(at('2026-12-22T10:00:00'));
  assert.ok(!replayDays(bars, at('2026-12-22T15:44:00')).includes(d22));
  assert.equal(replayDays(bars, at('2026-12-22T15:45:00'))[0], d22);
  assert.equal(replayDays(bars, at('2026-12-23T08:00:00'))[0], d22);
  assert.equal(replayDays(bars, at('2026-12-23T08:00:00')).length, 2); // five earlier days stay as history
});
test('ten-minute candles start at 9:15', () => {
  const t = at('2026-12-22T09:15:00'), g = groupBars([[t, 10, 12, 9, 11, 5], [t + 300, 11, 15, 10, 14, 5], [t + 600, 14, 14, 13, 13, 1]], 10);
  assert.deepEqual(g, [[t, 10, 15, 9, 14, 10], [t + 600, 14, 14, 13, 13, 1]]);
});
test('next candle counts', () => {
  const t = at('2026-12-22T09:15:00'), up = i => [t + i * 60, 1, 2, 1, 2, 1], dn = i => [t + i * 60, 2, 2, 1, 1, 1];
  const s = nextCandle([up(0), up(1), up(2), dn(3), up(4)]);
  assert.equal(s.afterGreen, 67); assert.equal(s.afterRed, 100); assert.equal(s.afterThree, 0); assert.equal(s.countThree, 1);
});
