import test from 'node:test';
import assert from 'node:assert/strict';
import {
  interpolatePointSpring,
  springEase,
  stepSpring,
} from './springPhysics';

test('springEase respects boundary endpoints 0 and 1', () => {
  assert.equal(springEase(0), 0);
  assert.equal(springEase(1), 1);
  assert.equal(springEase(-0.5), 0);
  assert.equal(springEase(1.5), 1);
});

test('springEase exhibits smooth underdamped spring curve progression', () => {
  const early = springEase(0.2);
  const mid = springEase(0.5);
  assert.ok(early > 0 && early < 1.2);
  assert.ok(mid > early);
});

test('stepSpring converges monotonically toward target over iterative frames', () => {
  let state = { value: 0, velocity: 0 };
  for (let i = 0; i < 180; i++) {
    state = stepSpring(state, 100, 1 / 60);
  }
  assert.ok(Math.abs(state.value - 100) < 0.05);
  assert.ok(Math.abs(state.velocity) < 0.05);
});

test('interpolatePointSpring moves point from origin to target', () => {
  const start = interpolatePointSpring({ x: 10, y: 20 }, { x: 110, y: 220 }, 0);
  const end = interpolatePointSpring({ x: 10, y: 20 }, { x: 110, y: 220 }, 1);
  assert.deepEqual(start, { x: 10, y: 20 });
  assert.deepEqual(end, { x: 110, y: 220 });
});
