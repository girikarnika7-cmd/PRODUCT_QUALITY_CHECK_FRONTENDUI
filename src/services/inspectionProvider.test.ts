import test from 'node:test';
import assert from 'node:assert/strict';
import { validateSelectedFile } from '../lib/fileValidation';
import { MockInspectionProvider } from './inspectionProvider';

test('validateSelectedFile strictly validates DXF, STEP/STP, and image extensions', () => {
  assert.equal(
    validateSelectedFile({ name: 'flange.dxf', size: 1200, type: '' }, 'dxf').valid,
    true,
  );
  assert.equal(
    validateSelectedFile({ name: 'flange.png', size: 1200, type: 'image/png' }, 'dxf').valid,
    false,
  );

  assert.equal(
    validateSelectedFile({ name: 'housing.step', size: 2400, type: '' }, 'step').valid,
    true,
  );
  assert.equal(
    validateSelectedFile({ name: 'housing.STP', size: 2400, type: '' }, 'step').valid,
    true,
  );
  assert.equal(
    validateSelectedFile({ name: 'housing.dxf', size: 2400, type: '' }, 'step').valid,
    false,
  );

  assert.equal(
    validateSelectedFile({ name: 'photo.webp', size: 5000, type: 'image/webp' }, 'image').valid,
    true,
  );
  assert.equal(
    validateSelectedFile({ name: 'empty.jpg', size: 0, type: 'image/jpeg' }, 'image').valid,
    false,
  );
});

test('MockInspectionProvider creates local unparsed part records and validates required name', async () => {
  const provider = new MockInspectionProvider();
  const initialParts = await provider.listParts();
  assert.ok(initialParts.length >= 4);

  await assert.rejects(
    provider.createPart({
      name: '   ',
      code: 'X-1',
      revision: 'A',
      description: '',
      partType: 'round',
      material: '',
      dxfFile: null,
      stepFile: null,
      referenceImage: null,
      outerDiameterOrSizeMm: null,
      defaultTolMm: null,
    }),
  );

  const created = await provider.createPart({
    name: 'Test Collar',
    code: 'TC-90',
    revision: 'Rev 2',
    description: 'Local test part',
    partType: 'round',
    material: 'Al 6061',
    dxfFile: null,
    stepFile: null,
    referenceImage: null,
    outerDiameterOrSizeMm: 90,
    defaultTolMm: 0.12,
  });

  assert.equal(created.code, 'TC-90');
  assert.equal(created.processingState, 'local-unparsed');
});
