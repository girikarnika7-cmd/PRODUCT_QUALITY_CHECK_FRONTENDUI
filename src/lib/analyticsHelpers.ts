import type {
  FeatureStatus,
  HistoryRow,
  InspectionCase,
  LanguageCode,
  OverallVerdict,
} from '../types/inspection';
import { getVerdictLabel } from '../i18n/localizedData';

export interface ComputedOverviewStats {
  totalInspections: number;
  perfectCount: number;
  notConfirmedCount: number;
  mismatchCount: number;
  unknownPartCount: number;
  verificationRatePct: number | null;
}

export interface VerdictDistributionSlice {
  name: OverallVerdict;
  value: number;
  color: string;
}

export interface FeatureStatusSummaryItem {
  status: FeatureStatus;
  count: number;
  color: string;
}

export interface TrendBucket {
  day: string;
  perfect: number;
  notConfirmed: number;
  mismatch: number;
  unknown: number;
}

export interface DeviationBucket {
  bucket: string;
  count: number;
}

export interface WorkspaceAlertItem {
  id: string;
  caseId: string;
  partName: string;
  severity: 'error' | 'warning' | 'info';
  message: string;
  timestamp: string;
}

export function computeOverviewStats(history: HistoryRow[]): ComputedOverviewStats {
  const totalInspections = history.length;
  let perfectCount = 0;
  let notConfirmedCount = 0;
  let mismatchCount = 0;
  let unknownPartCount = 0;

  for (const row of history) {
    if (row.verdict === 'PERFECT') perfectCount += 1;
    else if (row.verdict === 'NOT CONFIRMED') notConfirmedCount += 1;
    else if (row.verdict === 'MISMATCH') mismatchCount += 1;
    else if (row.verdict === 'UNKNOWN PART') unknownPartCount += 1;
  }

  const verificationRatePct =
    totalInspections > 0
      ? Number(((perfectCount / totalInspections) * 100).toFixed(1))
      : null;

  return {
    totalInspections,
    perfectCount,
    notConfirmedCount,
    mismatchCount,
    unknownPartCount,
    verificationRatePct,
  };
}

export function computeVerdictDistribution(
  history: HistoryRow[],
): VerdictDistributionSlice[] {
  const stats = computeOverviewStats(history);
  const slices: VerdictDistributionSlice[] = [
    { name: 'PERFECT', value: stats.perfectCount, color: '#16A36A' },
    { name: 'NOT CONFIRMED', value: stats.notConfirmedCount, color: '#E5A12A' },
    { name: 'MISMATCH', value: stats.mismatchCount, color: '#DC5454' },
    { name: 'UNKNOWN PART', value: stats.unknownPartCount, color: '#647586' },
  ];
  return slices.filter((s) => s.value > 0);
}

export function computeHistoryTrend(history: HistoryRow[]): TrendBucket[] {
  if (history.length === 0) return [];
  const byDay = new Map<string, TrendBucket>();

  const sorted = [...history].sort((a, b) => a.timestamp.localeCompare(b.timestamp));
  for (const row of sorted) {
    const day = row.timestamp.slice(0, 10) || 'Unknown';
    const current = byDay.get(day) ?? {
      day,
      perfect: 0,
      notConfirmed: 0,
      mismatch: 0,
      unknown: 0,
    };
    if (row.verdict === 'PERFECT') current.perfect += 1;
    else if (row.verdict === 'NOT CONFIRMED') current.notConfirmed += 1;
    else if (row.verdict === 'MISMATCH') current.mismatch += 1;
    else if (row.verdict === 'UNKNOWN PART') current.unknown += 1;
    byDay.set(day, current);
  }

  return Array.from(byDay.values());
}

export function computeFeatureStatusCounts(
  cases: InspectionCase[],
): FeatureStatusSummaryItem[] {
  const counts: Record<FeatureStatus, number> = {
    OK: 0,
    DETECTED: 0,
    DEVIATES: 0,
    MISSING: 0,
    'NOT MEASURED': 0,
  };

  for (const item of cases) {
    for (const feat of item.features) {
      if (feat.status && feat.status in counts) {
        counts[feat.status] += 1;
      }
    }
  }

  return [
    { status: 'OK', count: counts.OK, color: '#16A36A' },
    { status: 'DETECTED', count: counts.DETECTED, color: '#A3B832' },
    { status: 'DEVIATES', count: counts.DEVIATES, color: '#DC5454' },
    { status: 'MISSING', count: counts.MISSING, color: '#C0448A' },
    { status: 'NOT MEASURED', count: counts['NOT MEASURED'], color: '#8495A5' },
  ];
}

export function computeDeviationHistogram(
  cases: InspectionCase[],
): DeviationBucket[] {
  const buckets: DeviationBucket[] = [
    { bucket: '< -0.15', count: 0 },
    { bucket: '-0.15 to -0.05', count: 0 },
    { bucket: '-0.05 to +0.05', count: 0 },
    { bucket: '+0.05 to +0.15', count: 0 },
    { bucket: '+0.15 to +0.30', count: 0 },
    { bucket: '> +0.30 mm', count: 0 },
  ];

  let anyMeasured = false;
  for (const c of cases) {
    for (const f of c.features) {
      if (f.deviationMm === null || f.deviationMm === undefined) continue;
      anyMeasured = true;
      const d = f.deviationMm;
      if (d < -0.15) buckets[0].count += 1;
      else if (d < -0.05) buckets[1].count += 1;
      else if (d <= 0.05) buckets[2].count += 1;
      else if (d <= 0.15) buckets[3].count += 1;
      else if (d <= 0.3) buckets[4].count += 1;
      else buckets[5].count += 1;
    }
  }

  return anyMeasured ? buckets : [];
}

export function buildWorkspaceAlerts(
  cases: InspectionCase[],
  language: LanguageCode = 'en',
): WorkspaceAlertItem[] {
  const alerts: WorkspaceAlertItem[] = [];
  for (const c of cases) {
    if (c.verdict === 'MISMATCH' || c.verdict === 'UNKNOWN PART') {
      const verdictText = getVerdictLabel(c.verdict, language);
      alerts.push({
        id: `verdict-${c.id}`,
        caseId: c.id,
        partName: c.partName,
        severity: 'error',
        message: `${verdictText}: ${c.summaryReason ?? 'Inspection flagged attention items.'}`,
        timestamp: c.timestamp,
      });
    } else if (c.verdict === 'NOT CONFIRMED') {
      const verdictText = getVerdictLabel(c.verdict, language);
      alerts.push({
        id: `verdict-${c.id}`,
        caseId: c.id,
        partName: c.partName,
        severity: 'warning',
        message: `${verdictText}: ${c.summaryReason ?? 'Guard-band check requires review.'}`,
        timestamp: c.timestamp,
      });
    }

    c.warnings.forEach((w, idx) => {
      alerts.push({
        id: `warn-${c.id}-${idx}`,
        caseId: c.id,
        partName: c.partName,
        severity:
          w.toLowerCase().includes('unknown') || w.includes('ಅಜ್ಞಾತ') || w.includes('अज्ञात')
            ? 'error'
            : 'warning',
        message: w,
        timestamp: c.timestamp,
      });
    });
  }
  return alerts;
}
