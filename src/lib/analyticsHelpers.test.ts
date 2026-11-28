import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWorkspaceAlerts,
  computeDeviationHistogram,
  computeFeatureStatusCounts,
  computeHistoryTrend,
  computeOverviewStats,
  computeVerdictDistribution,
} from './analyticsHelpers';
import { DEMO_HISTORY_ROWS, DEMO_INSPECTION_CASES } from '../mocks/inspectionFixtures';

test('computeOverviewStats computes exact counts and rate from supplied rows, and null rate when empty', () => {
  const emptyStats = computeOverviewStats([]);
  assert.equal(emptyStats.totalInspections, 0);
  assert.equal(emptyStats.perfectCount, 0);
  assert.equal(emptyStats.verificationRatePct, null);

  const demoStats = computeOverviewStats(DEMO_HISTORY_ROWS);
  assert.equal(demoStats.totalInspections, 4);
  assert.equal(demoStats.perfectCount, 1);
  assert.equal(demoStats.notConfirmedCount, 1);
  assert.equal(demoStats.mismatchCount, 1);
  assert.equal(demoStats.unknownPartCount, 1);
  assert.equal(demoStats.verificationRatePct, 25);
});

test('computeVerdictDistribution and computeHistoryTrend return empty arrays when no history exists', () => {
  assert.deepEqual(computeVerdictDistribution([]), []);
  assert.deepEqual(computeHistoryTrend([]), []);
  assert.equal(computeHistoryTrend(DEMO_HISTORY_ROWS).length, 2);
});

test('computeFeatureStatusCounts and computeDeviationHistogram derive strictly from supplied cases', () => {
  const emptyStatuses = computeFeatureStatusCounts([]);
  assert.equal(emptyStatuses.every((s) => s.count === 0), true);
  assert.deepEqual(computeDeviationHistogram([]), []);

  const cases = Object.values(DEMO_INSPECTION_CASES);
  const counts = computeFeatureStatusCounts(cases);
  const okItem = counts.find((c) => c.status === 'OK');
  assert.ok(okItem && okItem.count > 0);

  const histogram = computeDeviationHistogram(cases);
  assert.ok(histogram.length > 0);

  const alerts = buildWorkspaceAlerts(cases);
  assert.ok(alerts.length > 0);
});
