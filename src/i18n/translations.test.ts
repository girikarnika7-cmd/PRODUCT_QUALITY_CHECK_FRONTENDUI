import test from 'node:test';
import assert from 'node:assert/strict';
import { TRANSLATIONS } from './translations';
import {
  getModeLabel,
  getShapeLabel,
  getStatusLabel,
  getVerdictLabel,
  localizeHardwareSpec,
  localizeHistoryRow,
  localizeInspectionCase,
} from './localizedData';
import { DEMO_HISTORY_ROWS, DEMO_INSPECTION_CASES } from '../mocks/inspectionFixtures';
import { HARDWARE_MODEL_SPECS } from '../components/three/hardwareSpecs';
import type { LanguageCode } from '../types/inspection';

function assertNonEmptyStrings(obj: unknown, path: string): void {
  if (typeof obj === 'string') {
    assert.ok(obj.trim().length > 0, `Empty translation string at ${path}`);
    return;
  }
  if (Array.isArray(obj)) {
    assert.ok(obj.length > 0, `Empty translation array at ${path}`);
    obj.forEach((item, idx) => assertNonEmptyStrings(item, `${path}[${idx}]`));
    return;
  }
  if (obj && typeof obj === 'object') {
    for (const [key, val] of Object.entries(obj)) {
      assertNonEmptyStrings(val, `${path}.${key}`);
    }
  }
}

test('all language dictionaries contain complete non-empty entries', () => {
  const languages: LanguageCode[] = ['en', 'kn', 'hi'];
  for (const lang of languages) {
    assertNonEmptyStrings(TRANSLATIONS[lang], lang);
  }
});

test('Kannada and Hindi localizations translate case data while preserving numeric measurements', () => {
  const baseCase = DEMO_INSPECTION_CASES['INSP-2026-0842'];
  const knCase = localizeInspectionCase(baseCase, 'kn');
  const hiCase = localizeInspectionCase(baseCase, 'hi');

  assert.notEqual(knCase.partName, baseCase.partName);
  assert.notEqual(hiCase.partName, baseCase.partName);
  assert.notEqual(knCase.summaryReason, baseCase.summaryReason);
  assert.notEqual(hiCase.summaryReason, baseCase.summaryReason);

  assert.equal(knCase.features.length, baseCase.features.length);
  assert.equal(hiCase.features.length, baseCase.features.length);
  assert.equal(knCase.features[5].deviationMm, baseCase.features[5].deviationMm);
  assert.equal(hiCase.features[5].deviationMm, baseCase.features[5].deviationMm);

  assert.notEqual(knCase.features[0].label, baseCase.features[0].label);
  assert.notEqual(hiCase.features[0].label, baseCase.features[0].label);
});

test('history rows, hardware specs, and enum display labels localize per language', () => {
  const row = DEMO_HISTORY_ROWS[3];
  const knRow = localizeHistoryRow(row, 'kn');
  const hiRow = localizeHistoryRow(row, 'hi');

  assert.notEqual(knRow.partName, row.partName);
  assert.notEqual(hiRow.partName, row.partName);
  assert.equal(knRow.okCount, row.okCount);
  assert.equal(hiRow.featureCount, row.featureCount);

  const enSpec = localizeHardwareSpec(HARDWARE_MODEL_SPECS['model-a'], 'en');
  const knSpec = localizeHardwareSpec(HARDWARE_MODEL_SPECS['model-a'], 'kn');
  const hiSpec = localizeHardwareSpec(HARDWARE_MODEL_SPECS['model-a'], 'hi');
  assert.equal(enSpec.code, 'PRECISION FLANGE · 18-HOLE GEOMETRY');
  assert.notEqual(knSpec.title, enSpec.title);
  assert.notEqual(hiSpec.title, enSpec.title);
  assert.equal(knSpec.peripheralHoleCount, 18);
  assert.equal(hiSpec.peripheralHoleCount, 18);

  assert.notEqual(getStatusLabel('OK', 'kn'), 'OK');
  assert.notEqual(getStatusLabel('OK', 'hi'), 'OK');
  assert.notEqual(getVerdictLabel('MISMATCH', 'kn'), 'MISMATCH');
  assert.notEqual(getVerdictLabel('MISMATCH', 'hi'), 'MISMATCH');
  assert.notEqual(getModeLabel('drawing-based', 'kn'), 'Drawing-Based');
  assert.notEqual(getShapeLabel('round', 'hi'), 'Round');
});
