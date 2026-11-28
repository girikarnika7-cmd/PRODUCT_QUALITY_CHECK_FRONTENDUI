import type { InspectionCase } from '../types/inspection';

export function buildCsvReport(inspection: InspectionCase): string {
  const header = [
    'Demo Flag',
    'Inspection ID',
    'Part Name',
    'Drawing Code',
    'Overall Verdict',
    'Feature ID',
    'Label',
    'Family',
    'Nominal (mm)',
    'Measured (mm)',
    'Deviation (mm)',
    'Dimensional Tol (mm)',
    'Detection Pos Tol (mm)',
    'Detection Size Tol (mm)',
    'Uncertainty (mm)',
    'Method',
    'Status',
    'Position',
  ].join(',');

  const rows = inspection.features.map((f) =>
    [
      'DEMO_DATA',
      inspection.id,
      `"${inspection.partName}"`,
      inspection.drawingCode ?? 'DRAWING_FREE',
      inspection.verdict,
      f.id,
      `"${f.label}"`,
      f.family,
      f.nominalMm ?? '',
      f.measuredMm ?? '',
      f.deviationMm ?? '',
      f.dimensionalTolMm,
      f.detectPosTolMm,
      f.detectSizeTolMm,
      f.uncertaintyMm,
      f.method,
      f.status,
      `"${f.positionText}"`,
    ].join(','),
  );

  return [header, ...rows].join('\n');
}

export function buildJsonReport(inspection: InspectionCase): string {
  return JSON.stringify(
    {
      notice: 'DEMO DATA / ILLUSTRATIVE RESULT — FRONTEND PROTOTYPE ONLY',
      generatedAt: new Date().toISOString(),
      inspection,
    },
    null,
    2,
  );
}

export function triggerBlobDownload(
  content: string,
  filename: string,
  mimeType: string,
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
