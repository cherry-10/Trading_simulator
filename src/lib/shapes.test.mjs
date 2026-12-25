import test from 'node:test';
import assert from 'node:assert/strict';
import { heikinAshi, lineBreak } from './shapes.js';
import { riskPlan, orderError } from './engine.js';
const closes = a => a.map((c, i) => [i, c, c, c, c, 1]);
test('heikin ashi averages', () => {
  const h = heikinAshi([[0, 10, 14, 8, 12, 1], [1, 12, 16, 11, 15, 1]]);
  assert.equal(h[0][4], 11); assert.equal(h[0][1], 11);
  assert.equal(h[1][1], 11); assert.equal(h[1][4], 13.5); assert.equal(h[1][2], 16);
});
test('line break ignores small moves and reverses past three lines', () => {
  const l = lineBreak(closes([10, 11, 12, 13, 12.5, 10.5, 9.5, 9]));
  assert.deepEqual(l.map(x => [x[1], x[4]]), [[10, 11], [11, 12], [12, 13], [12, 9.5], [9.5, 9]]);
  assert.deepEqual(lineBreak([]), []);
});
test('risk plan is always a valid order', () => {
  const bars = closes([100, 101, 100, 101]);
  for (const side of ['buy', 'sell']) {
    const p = riskPlan(bars, 100, side, 2000, 1);
    assert.equal(orderError({ side, price: 100, cash: 2000, lev: 1, ...p }), null);
  }
});
