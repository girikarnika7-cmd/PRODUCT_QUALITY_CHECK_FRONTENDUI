import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeDetectionTolerances,
  computeOverallVerdict,
  evaluateFeatureStatus,
  formatDrawingFreeMeasurement,
  getApplicableFeatureFamilies,
} from './inspectionLogic';

test('computeDetectionTolerances applies documented thresholds', () => {
  assert.deepEqual(computeDetectionTolerances(1.2), {
    detectPosTolMm: 1.0,
    detectSizeTolMm: 1.5,
  });
  assert.deepEqual(computeDetectionTolerances(10), {
    detectPosTolMm: 5.0,
    detectSizeTolMm: 5.0,
  });
});

test('evaluateFeatureStatus classifies OK, DETECTED (guard band / soft wall), DEVIATES, MISSING, NOT MEASURED', () => {
  const ok = evaluateFeatureStatus({
    found: true,
    measurableFromTopView: true,
    nominalMm: 12.0,
    measuredMm: 12.04,
    positionOffsetMm: 0.02,
    dimensionalTolMm: 0.15,
    baseUncertaintyMm: 0.04,
  });
  assert.equal(ok.status, 'OK');
  assert.equal(ok.guardBandTriggered, false);

  const guardBand = evaluateFeatureStatus({
    found: true,
    measurableFromTopView: true,
    nominalMm: 12.0,
    measuredMm: 12.13,
    positionOffsetMm: 0.03,
    dimensionalTolMm: 0.15,
    baseUncertaintyMm: 0.04,
  });
  assert.equal(guardBand.status, 'DETECTED');
  assert.equal(guardBand.guardBandTriggered, true);

  const softWall = evaluateFeatureStatus({
    found: true,
    measurableFromTopView: true,
    nominalMm: 12.0,
    measuredMm: 12.05,
    positionOffsetMm: 0.02,
    dimensionalTolMm: 0.15,
    baseUncertaintyMm: 0.04,
    softWallExtraMm: 0.12,
  });
  assert.equal(softWall.status, 'DETECTED');
  assert.equal(softWall.guardBandTriggered, true);

  const deviates = evaluateFeatureStatus({
    found: true,
    measurableFromTopView: true,
    nominalMm: 10.0,
    measuredMm: 16.0,
    positionOffsetMm: 0.1,
    dimensionalTolMm: 0.15,
    baseUncertaintyMm: 0.04,
  });
  assert.equal(deviates.status, 'DEVIATES');

  const missing = evaluateFeatureStatus({
    found: false,
    measurableFromTopView: true,
    nominalMm: 8.0,
    measuredMm: null,
    positionOffsetMm: null,
    dimensionalTolMm: 0.15,
    baseUncertaintyMm: 0.04,
  });
  assert.equal(missing.status, 'MISSING');

  const notMeasured = evaluateFeatureStatus({
    found: false,
    measurableFromTopView: false,
    nominalMm: 18.0,
    measuredMm: null,
    positionOffsetMm: null,
    dimensionalTolMm: 0.15,
    baseUncertaintyMm: 0.04,
  });
  assert.equal(notMeasured.status, 'NOT MEASURED');
});

test('getApplicableFeatureFamilies separates round vs rectangular rules', () => {
  const round = getApplicableFeatureFamilies('round', true);
  assert.ok(round.applicable.includes('bolt_circle'));
  assert.ok(round.skipped.includes('holes'));

  const rect = getApplicableFeatureFamilies('rectangular', false);
  assert.ok(rect.applicable.includes('holes'));
  assert.ok(rect.skipped.includes('bolt_circle'));
});

test('computeOverallVerdict selects PERFECT, NOT CONFIRMED, MISMATCH, UNKNOWN PART', () => {
  assert.equal(
    computeOverallVerdict({
      drawingMatched: false,
      features: [{ status: 'OK' }],
    }),
    'UNKNOWN PART',
  );
  assert.equal(
    computeOverallVerdict({
      drawingMatched: true,
      features: [{ status: 'OK' }, { status: 'MISSING' }],
    }),
    'MISMATCH',
  );
  assert.equal(
    computeOverallVerdict({
      drawingMatched: true,
      features: [{ status: 'OK' }, { status: 'DETECTED' }],
    }),
    'NOT CONFIRMED',
  );
  assert.equal(
    computeOverallVerdict({
      drawingMatched: true,
      features: [{ status: 'OK' }, { status: 'NOT MEASURED' }],
    }),
    'PERFECT',
  );
});

test('formatDrawingFreeMeasurement returns px without reference and mm with reference', () => {
  assert.deepEqual(formatDrawingFreeMeasurement(210), {
    value: '210',
    unit: 'px',
    isEstimated: false,
  });
  assert.deepEqual(formatDrawingFreeMeasurement(210, 120, 420), {
    value: '60.00',
    unit: 'mm',
    isEstimated: true,
  });
});
