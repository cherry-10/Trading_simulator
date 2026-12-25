import test from 'node:test';
import assert from 'node:assert/strict';
import { settle, checkExit, orderError, vwap, stats, charges } from './engine.js';
const T = Date.parse('2026-12-24T10:00:00+05:30') / 1000;
const long = { side: 'buy', entry: 100, qty: 10, stop: 98, target: 104, time: T };
const short = { side: 'sell', entry: 100, qty: 10, stop: 102, target: 96, time: T };
test('profit and loss by direction', () => {
  assert.equal(settle(long, 105).gross, 50);
  assert.equal(settle(short, 105).gross, -50);
  assert.ok(settle(long, 100).net < 0);
});
test('charges near 0.1% for a small round trip', () => { const c = charges(2000, 2000); assert.ok(c > 1.8 && c < 2.6, c); });
test('exits', () => {
  assert.equal(checkExit(long, [T + 300, 100, 101, 99, 100, 0]), null);
  assert.deepEqual(checkExit(long, [T + 300, 100, 105, 97, 100, 0]), { price: 98, reason: 'Stop loss' });
  assert.equal(checkExit(long, [T + 300, 95, 96, 94, 95, 0]).price, 95);
  assert.equal(checkExit(short, [T + 300, 100, 101, 95, 96, 0]).price, 96);
  assert.equal(checkExit(short, [T + 300, 103, 104, 101, 103, 0]).price, 103);
  assert.equal(checkExit(long, [T + 18900, 101, 110, 90, 100, 0]).reason, 'Auto square-off');
  assert.equal(checkExit(long, [T + 86400, 101, 101, 101, 101, 0]).reason, 'Auto square-off');
});
test('order rules', () => {
  const o = { side: 'buy', qty: 5, price: 100, cash: 2000, lev: 1 };
  assert.equal(orderError(o), null);
  assert.match(orderError({ ...o, qty: 21 }), /most you can take is 20/);
  assert.equal(orderError({ ...o, qty: 21, lev: 5 }), null);
  assert.match(orderError({ ...o, qty: 1, price: 5000 }), /cheaper/);
  assert.match(orderError({ ...o, stop: 101 }), /below/);
  assert.match(orderError({ ...o, side: 'sell', target: 101 }), /below/);
});
test('vwap restarts daily; stats track drawdown', () => {
  assert.equal(vwap([[T, 1, 10, 10, 10, 5], [T + 86400, 1, 20, 20, 20, 5]])[1], 20);
  const s = stats([{ net: 10, fees: 1 }, { net: -30, fees: 1 }], 2000);
  assert.equal(s.dd, 30); assert.equal(s.winRate, 50);
});
