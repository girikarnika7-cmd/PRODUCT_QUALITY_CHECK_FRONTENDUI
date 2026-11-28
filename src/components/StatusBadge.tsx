import {
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  MinusCircle,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getStatusLabel, getVerdictLabel } from '../i18n/localizedData';
import type { FeatureStatus, OverallVerdict } from '../types/inspection';

export const FEATURE_STATUS_STYLES: Record<
  FeatureStatus,
  { color: string; bg: string; border: string; label: string }
> = {
  OK: {
    color: '#16A36A',
    bg: 'rgba(22, 163, 106, 0.10)',
    border: 'rgba(22, 163, 106, 0.30)',
    label: 'OK',
  },
  DETECTED: {
    color: '#7E911C',
    bg: 'rgba(163, 184, 50, 0.15)',
    border: 'rgba(163, 184, 50, 0.45)',
    label: 'DETECTED',
  },
  DEVIATES: {
    color: '#DC5454',
    bg: 'rgba(220, 84, 84, 0.10)',
    border: 'rgba(220, 84, 84, 0.35)',
    label: 'DEVIATES',
  },
  MISSING: {
    color: '#C0448A',
    bg: 'rgba(192, 68, 138, 0.10)',
    border: 'rgba(192, 68, 138, 0.35)',
    label: 'MISSING',
  },
  'NOT MEASURED': {
    color: '#647586',
    bg: 'rgba(132, 149, 165, 0.12)',
    border: 'rgba(132, 149, 165, 0.35)',
    label: 'NOT MEASURED',
  },
};

export function FeatureStatusChip({ status }: { status: FeatureStatus }) {
  const { language } = useApp();
  const cfg = FEATURE_STATUS_STYLES[status];
  const label = getStatusLabel(status, language);
  const Icon =
    status === 'OK'
      ? CheckCircle2
      : status === 'DETECTED'
        ? HelpCircle
        : status === 'DEVIATES'
          ? AlertTriangle
          : status === 'MISSING'
            ? XCircle
            : MinusCircle;

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-medium whitespace-nowrap shrink-0 border"
      style={{
        color: cfg.color,
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
      }}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function VerdictBadge({ verdict }: { verdict: OverallVerdict }) {
  const { language } = useApp();
  const map: Record<
    OverallVerdict,
    { color: string; bg: string; border: string; Icon: typeof CheckCircle2 }
  > = {
    PERFECT: {
      color: '#16A36A',
      bg: 'rgba(22, 163, 106, 0.10)',
      border: 'rgba(22, 163, 106, 0.32)',
      Icon: CheckCircle2,
    },
    'NOT CONFIRMED': {
      color: '#9A7010',
      bg: 'rgba(229, 161, 42, 0.14)',
      border: 'rgba(229, 161, 42, 0.42)',
      Icon: HelpCircle,
    },
    MISMATCH: {
      color: '#DC5454',
      bg: 'rgba(220, 84, 84, 0.10)',
      border: 'rgba(220, 84, 84, 0.35)',
      Icon: AlertTriangle,
    },
    'UNKNOWN PART': {
      color: '#647586',
      bg: 'rgba(132, 149, 165, 0.14)',
      border: 'rgba(132, 149, 165, 0.38)',
      Icon: MinusCircle,
    },
  };

  const { color, bg, border, Icon } = map[verdict];
  const label = getVerdictLabel(verdict, language);

  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 border"
      style={{ color, backgroundColor: bg, borderColor: border }}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
