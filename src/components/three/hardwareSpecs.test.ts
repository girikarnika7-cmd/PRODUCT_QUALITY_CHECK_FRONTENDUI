import test from 'node:test';
import assert from 'node:assert/strict';
import { HARDWARE_MODEL_SPECS } from './hardwareSpecs';

test('Primary flange matches PRECISION FLANGE · 18-HOLE GEOMETRY with 3x6 cluster arrangement', () => {
  const flange = HARDWARE_MODEL_SPECS['model-a'];
  assert.equal(flange.code, 'PRECISION FLANGE · 18-HOLE GEOMETRY');
  assert.equal(flange.peripheralHoleCount, 18);
  assert.equal(flange.holes.length, 18);
  assert.equal(flange.fastenerCount, 18);
  assert.equal(flange.centralBoreCount, 1);

  assert.equal(HARDWARE_MODEL_SPECS['model-d'].peripheralHoleCount, 18);
  assert.equal(HARDWARE_MODEL_SPECS['model-d'].holes.length, 18);
  assert.equal(HARDWARE_MODEL_SPECS['model-d'].fastenerCount, 18);
});

test('Model B matches the 4-hole compact notched collar specification', () => {
  assert.equal(HARDWARE_MODEL_SPECS['model-b'].peripheralHoleCount, 4);
  assert.equal(HARDWARE_MODEL_SPECS['model-b'].holes.length, 4);
  assert.equal(HARDWARE_MODEL_SPECS['model-b'].fastenerCount, 4);
  assert.equal(HARDWARE_MODEL_SPECS['model-b'].centralBoreCount, 1);
  assert.equal(
    HARDWARE_MODEL_SPECS['model-b'].holes.some((h) => h.countersunk === true),
    true,
  );
});

test('Model C matches the irregular bracket with 2 upper holes and 0 central bores', () => {
  assert.equal(HARDWARE_MODEL_SPECS['model-c'].shapeClass, 'irregular');
  assert.equal(HARDWARE_MODEL_SPECS['model-c'].peripheralHoleCount, 2);
  assert.equal(HARDWARE_MODEL_SPECS['model-c'].holes.length, 2);
  assert.equal(HARDWARE_MODEL_SPECS['model-c'].fastenerCount, 2);
  assert.equal(HARDWARE_MODEL_SPECS['model-c'].centralBoreCount, 0);
});

test('Every model fastener count equals its peripheral hole count (no forced 6-bolt assumption)', () => {
  for (const spec of Object.values(HARDWARE_MODEL_SPECS)) {
    assert.equal(spec.fastenerCount, spec.peripheralHoleCount);
    assert.equal(spec.holes.length, spec.peripheralHoleCount);
  }
});
