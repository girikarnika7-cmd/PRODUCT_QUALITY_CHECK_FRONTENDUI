import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowUpDown,
  FileSpreadsheet,
  FolderKanban,
  Info,
  Loader2,
  RefreshCw,
  Search,
  ShieldAlert,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { getShapeLabel, getStatusLabel, getVerdictLabel } from '../i18n/localizedData';
import { PartInspectionCanvas } from '../components/PartInspectionCanvas';
import {
  FEATURE_STATUS_STYLES,
  FeatureStatusChip,
  VerdictBadge,
} from '../components/StatusBadge';
import { SPRING_TRANSITION } from '../lib/motion';
import { formatDrawingFreeMeasurement } from '../lib/inspectionLogic';
import type { FeatureStatus } from '../types/inspection';

type SortKey = 'id' | 'nominal' | 'measured' | 'deviation';
type ResultsPreviewState = 'active' | 'loading' | 'processing' | 'error' | 'partial';

function formatNullableMm(value: number | null | undefined, decimals = 2): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return '—';
  return `${value.toFixed(decimals)} mm`;
}

export function InspectionResultsPage() {
  const {
    t,
    language,
    activeCase,
    activeCaseId,
    setActiveCaseId,
    allCases,
    displayPrefs,
    pendingInspection,
    reloadProviderData,
  } = useApp();

  const [viewMode, setViewMode] = useState<'original' | 'annotated' | 'overlay'>(
    'annotated',
  );
  const [selectedFeatureId, setSelectedFeatureId] = useState<string | null>(
    activeCase?.features[0]?.id ?? null,
  );
  const [statusFilter, setStatusFilter] = useState<FeatureStatus | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('id');
  const [sortAsc, setSortAsc] = useState(true);
  const [showToleranceGuide, setShowToleranceGuide] = useState(false);
  const [previewState, setPreviewState] = useState<ResultsPreviewState>('active');

  useEffect(() => {
    if (!activeCase?.features.length) {
      setSelectedFeatureId(null);
      return;
    }
    if (!activeCase.features.some((f) => f.id === selectedFeatureId)) {
      setSelectedFeatureId(activeCase.features[0]?.id ?? null);
    }
  }, [activeCase, selectedFeatureId]);

  const effectiveFeatures = useMemo(() => {
    if (!activeCase) return [];
    if (previewState === 'partial') {
      return activeCase.features
        .slice(0, Math.max(2, Math.ceil(activeCase.features.length / 2)))
        .map((f, idx) =>
          idx === 1
            ? {
                ...f,
                measuredMm: null,
                deviationMm: null,
                uncertaintyMm: null,
                status: 'NOT MEASURED' as const,
              }
            : f,
        );
    }
    return activeCase.features;
  }, [activeCase, previewState]);

  const filteredFeatures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = effectiveFeatures.filter((f) => {
      if (statusFilter !== 'ALL' && f.status !== statusFilter) return false;
      if (
        q &&
        !f.id.toLowerCase().includes(q) &&
        !f.label.toLowerCase().includes(q) &&
        !String(f.family).toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const dir = sortAsc ? 1 : -1;
      if (sortKey === 'id') return a.id.localeCompare(b.id) * dir;
      if (sortKey === 'nominal')
        return ((a.nominalMm ?? -999) - (b.nominalMm ?? -999)) * dir;
      if (sortKey === 'measured')
        return ((a.measuredMm ?? -999) - (b.measuredMm ?? -999)) * dir;
      return (
        (Math.abs(a.deviationMm ?? -999) - Math.abs(b.deviationMm ?? -999)) *
        dir
      );
    });
  }, [effectiveFeatures, searchQuery, statusFilter, sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((a) => !a);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  if (previewState === 'loading' || previewState === 'processing') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-xs font-mono text-[#087E8B] font-semibold">
            {previewState === 'loading' ? t.results.stateLoading : t.results.stateProcessing}
          </div>
          <button
            type="button"
            onClick={() => setPreviewState('active')}
            className="px-3 py-1.5 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875]"
          >
            {t.results.returnToActiveBtn}
          </button>
        </div>
        <div className="p-10 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] text-center space-y-3">
          <Loader2 className="w-8 h-8 text-[#087E8B] animate-spin mx-auto" />
          <h2 className="text-base font-bold text-[#17232D]">
            {previewState === 'loading'
              ? t.results.loadingPayloadTitle
              : t.results.processingJobTitle}
          </h2>
          <p className="text-xs text-[#455563] max-w-md mx-auto">
            {t.results.waitingPayloadDesc}
          </p>
        </div>
      </div>
    );
  }

  if (previewState === 'error') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-xs font-mono text-[#DC5454] font-semibold">
            {t.results.stateError}
          </div>
          <button
            type="button"
            onClick={() => setPreviewState('active')}
            className="px-3 py-1.5 rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] text-xs font-semibold text-[#17232D] hover:bg-[#E9EFF2]"
          >
            {t.results.returnToActiveBtn}
          </button>
        </div>
        <div
          role="alert"
          className="p-10 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] text-center space-y-3"
        >
          <AlertTriangle className="w-8 h-8 text-[#DC5454] mx-auto" />
          <h2 className="text-base font-bold text-[#991B1B]">
            {t.results.errorRetrievalTitle}
          </h2>
          <p className="text-xs text-[#7F1D1D] max-w-md mx-auto">
            {t.results.errorRetrievalDesc}
          </p>
          <button
            type="button"
            onClick={() => {
              setPreviewState('active');
              void reloadProviderData();
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875]"
          >
            <RefreshCw className="w-3.5 h-3.5" /> {t.dashboard.retryBtn}
          </button>
        </div>
      </div>
    );
  }

  if (!activeCase) {
    return (
      <div
        data-testid="results-empty-state"
        className="p-10 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] text-center space-y-3"
      >
        <FolderKanban className="w-9 h-9 text-[#087E8B] mx-auto" />
        <h1 className="text-lg font-bold text-[#17232D]">
          {t.results.noCaseTitle}
        </h1>
        <p className="text-xs text-[#455563] max-w-md mx-auto">
          {t.results.noCaseDesc}
        </p>
        <Link
          to="/app/new"
          className="inline-flex px-4 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875]"
        >
          {t.dashboard.emptyCta}
        </Link>
      </div>
    );
  }

  const effectiveCase = { ...activeCase, features: effectiveFeatures };
  const selectedFeature =
    effectiveFeatures.find((f) => f.id === selectedFeatureId) ??
    effectiveFeatures[0];

  const chartData = effectiveFeatures
    .filter((f) => f.deviationMm !== null && f.deviationMm !== undefined)
    .map((f) => ({
      id: f.id,
      deviation: f.deviationMm ?? 0,
      status: f.status,
      color: FEATURE_STATUS_STYLES[f.status ?? 'NOT MEASURED'].color,
    }));

  const hasSoftWall = effectiveFeatures.some((f) => f.softWallDetected);
  const isDrawingFree = activeCase.mode === 'drawing-free';
  const refMmNum =
    pendingInspection.referenceDimensionMm &&
    Number(pendingInspection.referenceDimensionMm) > 0
      ? Number(pendingInspection.referenceDimensionMm)
      : activeCase.referenceDimensionMm ?? null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_TRANSITION}
      className="space-y-6"
    >
      {/* Top Scenario Switcher & Verdict Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#087E8B] font-semibold">
            <span>
              {activeCase.isDemoData ? t.results.demoDataResult : t.results.inspectionResult}
            </span>
            <span aria-hidden="true">·</span>
            <span>{activeCase.id}</span>
            <span aria-hidden="true">·</span>
            <span>{effectiveFeatures.length} {t.results.featuresInPayload}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 mt-1.5">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D]">
              {activeCase.partName}
            </h1>
            {activeCase.verdict && <VerdictBadge verdict={activeCase.verdict} />}
          </div>
          <p className="text-xs sm:text-sm text-[#455563] mt-1 max-w-3xl">
            {activeCase.summaryReason ?? t.history.noSummary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Preview UI result state"
            value={previewState}
            onChange={(e) => setPreviewState(e.target.value as ResultsPreviewState)}
            className="px-2.5 py-2 rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] text-xs text-[#17232D]"
          >
            <option value="active">{t.results.stateActive}</option>
            <option value="partial">{t.results.statePartial}</option>
            <option value="loading">{t.results.stateLoading}</option>
            <option value="processing">{t.results.stateProcessing}</option>
            <option value="error">{t.results.stateError}</option>
          </select>

          <label htmlFor="case-preset-select" className="sr-only">
            {t.history.reportCaseLabel}
          </label>
          <select
            id="case-preset-select"
            value={activeCaseId}
            onChange={(e) => {
              const nextId = e.target.value;
              setActiveCaseId(nextId);
              setSelectedFeatureId(allCases[nextId]?.features[0]?.id ?? null);
            }}
            className="w-full sm:w-auto max-w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] text-xs font-medium text-[#17232D]"
          >
            {Object.values(allCases).map((c) => (
              <option key={c.id} value={c.id}>
                {c.id} · {c.verdict ? getVerdictLabel(c.verdict, language) : t.verdicts.pending} — {c.partName}
              </option>
            ))}
          </select>

          <Link
            to="/app/history?tab=reports"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875] whitespace-nowrap"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>{t.results.openReportBtn}</span>
          </Link>
        </div>
      </div>

      {/* Metrology Summary Strip (Null-safe) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="text-[11px] text-[#647586]">{t.results.drawingMatch}</div>
          <div className="text-xs font-mono font-semibold text-[#17232D] mt-1">
            {activeCase.drawingCode ?? t.results.noneDrawingFree}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="text-[11px] text-[#647586]">{t.results.partShapeClass}</div>
          <div className="text-xs font-mono font-semibold text-[#17232D] mt-1">
            {getShapeLabel(activeCase.shapeClass, language)}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="text-[11px] text-[#647586]">{t.results.dimensionalTol}</div>
          <div className="text-xs font-mono font-semibold text-[#17232D] mt-1 tabular-nums">
            {activeCase.dimensionalToleranceMm !== null
              ? `±${activeCase.dimensionalToleranceMm.toFixed(2)} mm`
              : '—'}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="text-[11px] text-[#647586]">{t.results.photoUncertainty}</div>
          <div className="text-xs font-mono font-semibold text-[#087E8B] mt-1 tabular-nums">
            {activeCase.baseUncertaintyMm !== null
              ? `±${activeCase.baseUncertaintyMm.toFixed(3)} mm`
              : '—'}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="text-[11px] text-[#647586]">{t.results.alignmentFit}</div>
          <div className="text-xs font-mono font-semibold text-[#17232D] mt-1 tabular-nums">
            {activeCase.alignmentMetrics?.outlineOverlapPct !== null &&
            activeCase.alignmentMetrics?.outlineOverlapPct !== undefined
              ? `${activeCase.alignmentMetrics.outlineOverlapPct}% ${t.results.outlineSuffix}`
              : '—'}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="text-[11px] text-[#647586]">{t.results.pixelScale}</div>
          <div className="text-xs font-mono font-semibold text-[#17232D] mt-1 tabular-nums">
            {activeCase.pixelSizeMm !== null
              ? `${activeCase.pixelSizeMm.toFixed(3)} mm/px`
              : '—'}
          </div>
        </div>
      </div>

      {/* Main Split: Image Panel + Selected Feature Detail / Warnings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 p-4 sm:p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex p-1 rounded-lg bg-[#E9EFF2] border border-[#DCE3E8]">
              {(
                [
                  { key: 'original', label: t.results.tabOriginal },
                  { key: 'annotated', label: t.results.tabAnnotated },
                  { key: 'overlay', label: t.results.tabOverlay },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setViewMode(tab.key)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                    viewMode === tab.key
                      ? 'bg-[#087E8B] text-white'
                      : 'text-[#455563] hover:text-[#17232D]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <span className="text-[11px] text-[#647586]">
              {t.results.clickMarkerHint}
            </span>
          </div>

          <PartInspectionCanvas
            inspection={effectiveCase}
            viewMode={viewMode}
            selectedFeatureId={selectedFeatureId}
            onSelectFeature={(id) => setSelectedFeatureId(id)}
            showFeatureIds={displayPrefs.showFeatureIdsOnOverlay}
            customPhotoUrl={pendingInspection.partPreviewUrl}
          />
        </div>

        <div className="lg:col-span-5 space-y-4">
          {selectedFeature ? (
            <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-mono text-[#087E8B] font-semibold">
                    {t.results.selectedFeaturePrefix} · {selectedFeature.id}
                  </div>
                  <h2 className="text-base font-bold text-[#17232D]">
                    {selectedFeature.label}
                  </h2>
                </div>
                {selectedFeature.status && (
                  <FeatureStatusChip status={selectedFeature.status} />
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-[#E9EFF2]">
                <div>
                  <span className="text-[#647586]">{t.results.nominal}</span>
                  <div className="font-mono font-semibold text-[#17232D] tabular-nums">
                    {selectedFeature.nominalMm !== null
                      ? formatNullableMm(selectedFeature.nominalMm)
                      : t.modes.drawingFree}
                  </div>
                </div>
                <div>
                  <span className="text-[#647586]">{t.results.measured}</span>
                  <div className="font-mono font-semibold text-[#17232D] tabular-nums">
                    {formatNullableMm(selectedFeature.measuredMm)}
                  </div>
                </div>
                <div>
                  <span className="text-[#647586]">{t.results.guardBandUncertainty}</span>
                  <div className="font-mono font-semibold text-[#17232D] tabular-nums">
                    {selectedFeature.uncertaintyMm !== null
                      ? `±${selectedFeature.uncertaintyMm.toFixed(3)} mm`
                      : '—'}
                  </div>
                </div>
                <div>
                  <span className="text-[#647586]">{t.results.detectionThresholds}</span>
                  <div className="font-mono text-[#455563] tabular-nums">
                    pos {selectedFeature.detectPosTolMm ?? '—'} / size{' '}
                    {selectedFeature.detectSizeTolMm ?? '—'} mm
                  </div>
                </div>
              </div>

              <div className="text-xs text-[#455563] pt-1">
                <span className="font-medium text-[#17232D]">{t.results.positionLabel}</span>{' '}
                {selectedFeature.positionText ?? t.dashboard.kpiNotAvailable} ·{' '}
                <span className="font-mono">{selectedFeature.method ?? '—'}</span> (
                {selectedFeature.candidateSource ?? '—'})
              </div>

              {selectedFeature.warningText && (
                <div className="p-2.5 rounded-lg bg-[#FFFBEB] border border-[#FCD34D] text-xs text-[#92400E]">
                  {selectedFeature.warningText}
                </div>
              )}
            </div>
          ) : (
            <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] text-xs text-[#647586]">
              {t.results.noFeatureSelected}
            </div>
          )}

          {(activeCase.warnings.length > 0 ||
            activeCase.unknownFeatures.length > 0 ||
            hasSoftWall) && (
            <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#17232D]">
                <ShieldAlert className="w-4 h-4 text-[#DC5454]" />
                <span>{t.results.warningsTitle}</span>
              </div>

              <ul className="space-y-2 text-xs text-[#455563]">
                {activeCase.warnings.map((w, idx) => (
                  <li
                    key={idx}
                    className="p-2.5 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8] flex items-start gap-2"
                  >
                    <AlertTriangle className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>

              {activeCase.unknownFeatures.map((unk) => (
                <div
                  key={unk.id}
                  className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FCA5A5] text-xs"
                >
                  <div className="font-semibold text-[#991B1B]">
                    {t.results.unknownFeaturePrefix} {unk.id} — {unk.label}
                  </div>
                  <div className="text-[#17232D] mt-1 font-mono tabular-nums">
                    {t.results.sizeLabel} {formatNullableMm(unk.measuredMm)} · {t.results.atLabel}{' '}
                    {unk.positionText ?? t.results.unknownPos}
                  </div>
                  {unk.note && <p className="text-[#455563] mt-1">{unk.note}</p>}
                </div>
              ))}
            </div>
          )}

          {activeCase.skippedFamilies.length > 0 && (
            <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-2">
              <div className="text-xs font-semibold text-[#17232D]">
                {t.results.skippedTitle} ({getShapeLabel(activeCase.shapeClass, language)})
              </div>
              {activeCase.skippedFamilies.map((s) => (
                <div key={String(s.family)} className="text-xs text-[#455563]">
                  <span className="font-mono text-[#087E8B] font-semibold">
                    {s.family}
                  </span>{' '}
                  — {s.reason}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Dynamic Variable-Length Feature Table */}
      <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#17232D]">
              {t.results.tableTitle} ({filteredFeatures.length} {t.results.shownSuffix})
            </h2>
            <p className="text-xs text-[#647586]">
              {t.results.tableSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#647586] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.common.searchPlaceholder}
                aria-label={t.common.searchPlaceholder}
                className="pl-8 pr-3 py-1.5 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-xs text-[#17232D] placeholder:text-[#647586] focus:bg-white focus:outline-none focus:border-[#087E8B]"
              />
            </div>

            <select
              aria-label="Filter by feature status"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as FeatureStatus | 'ALL')
              }
              className="px-2.5 py-1.5 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-xs font-medium text-[#17232D]"
            >
              <option value="ALL">{t.common.allStatuses}</option>
              <option value="OK">{getStatusLabel('OK', language)}</option>
              <option value="DETECTED">{getStatusLabel('DETECTED', language)}</option>
              <option value="DEVIATES">{getStatusLabel('DEVIATES', language)}</option>
              <option value="MISSING">{getStatusLabel('MISSING', language)}</option>
              <option value="NOT MEASURED">{getStatusLabel('NOT MEASURED', language)}</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#DCE3E8] text-[#647586]">
                <th className="py-2.5 pr-3 font-medium">
                  <button
                    type="button"
                    onClick={() => toggleSort('id')}
                    className="inline-flex items-center gap-1 hover:text-[#17232D]"
                  >
                    <span>{t.results.colFeature}</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-2.5 pr-3 font-medium text-right">
                  <button
                    type="button"
                    onClick={() => toggleSort('nominal')}
                    className="inline-flex items-center gap-1 hover:text-[#17232D]"
                  >
                    <span>{t.results.colNominal}</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-2.5 pr-3 font-medium text-right">
                  <button
                    type="button"
                    onClick={() => toggleSort('measured')}
                    className="inline-flex items-center gap-1 hover:text-[#17232D]"
                  >
                    <span>{t.results.colMeasured}</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-2.5 pr-3 font-medium text-right">
                  <button
                    type="button"
                    onClick={() => toggleSort('deviation')}
                    className="inline-flex items-center gap-1 hover:text-[#17232D]"
                  >
                    <span>{t.results.colDeviation}</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-2.5 pr-3 font-medium text-right">{t.results.colDimTol}</th>
                <th className="py-2.5 pr-3 font-medium">{t.results.colPosition}</th>
                <th className="py-2.5 pr-3 font-medium">{t.results.colMethod}</th>
                <th className="py-2.5 font-medium">{t.results.colStatus}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9EFF2]">
              {filteredFeatures.map((feat) => {
                const selected = feat.id === selectedFeatureId;
                const dfDisplay =
                  isDrawingFree && feat.measuredPx !== undefined
                    ? formatDrawingFreeMeasurement(feat.measuredPx, refMmNum ?? undefined)
                    : null;

                return (
                  <tr
                    key={feat.id}
                    onClick={() => setSelectedFeatureId(feat.id)}
                    className={`cursor-pointer transition-colors ${
                      selected ? 'bg-[#087E8B]/10' : 'hover:bg-[#F2F5F7]'
                    }`}
                  >
                    <td className="py-3 pr-3">
                      <div className="font-mono font-semibold text-[#087E8B]">
                        {feat.id}
                      </div>
                      <div className="text-[11px] text-[#647586]">{feat.label}</div>
                    </td>
                    <td className="py-3 pr-3 text-right font-mono tabular-nums text-[#17232D]">
                      {formatNullableMm(feat.nominalMm)}
                    </td>
                    <td className="py-3 pr-3 text-right font-mono tabular-nums text-[#17232D]">
                      {dfDisplay
                        ? `${dfDisplay.value} ${dfDisplay.unit}${dfDisplay.isEstimated ? ` ${t.results.estSuffix}` : ''}`
                        : formatNullableMm(feat.measuredMm)}
                    </td>
                    <td className="py-3 pr-3 text-right font-mono tabular-nums">
                      {feat.deviationMm !== null ? (
                        <span
                          className={
                            feat.dimensionalTolMm !== null &&
                            Math.abs(feat.deviationMm) > feat.dimensionalTolMm
                              ? 'text-[#DC5454] font-semibold'
                              : 'text-[#17232D]'
                          }
                        >
                          {feat.deviationMm >= 0 ? '+' : ''}
                          {feat.deviationMm.toFixed(3)} mm
                        </span>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="py-3 pr-3 text-right font-mono tabular-nums text-[#647586]">
                      {feat.dimensionalTolMm !== null
                        ? `±${feat.dimensionalTolMm.toFixed(2)} mm`
                        : '—'}
                    </td>
                    <td className="py-3 pr-3 text-[#455563]">
                      {feat.positionText ?? '—'}
                    </td>
                    <td className="py-3 pr-3 font-mono text-[#647586]">
                      {feat.method ?? '—'}
                    </td>
                    <td className="py-3">
                      {feat.status ? (
                        <FeatureStatusChip status={feat.status} />
                      ) : (
                        '—'
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredFeatures.length === 0 && (
            <div className="py-8 text-center text-xs text-[#647586]">
              {t.results.noFeaturesMatch}
            </div>
          )}
        </div>
      </div>

      {/* Tolerance / Deviation Chart + Guard-Band Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <h2 className="text-sm font-semibold text-[#17232D]">
            {t.results.chartTitle}
          </h2>
          <p className="text-xs text-[#647586] mb-4">
            {activeCase.dimensionalToleranceMm !== null
              ? `${t.results.chartSubtitlePrefix} ±${activeCase.dimensionalToleranceMm.toFixed(2)} mm`
              : t.results.chartNoTol}
          </p>
          {chartData.length === 0 ? (
            <div className="h-[220px] flex items-center justify-center text-xs text-[#647586]">
              {t.results.chartNoDeviations}
            </div>
          ) : (
            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#DCE3E8" />
                  <XAxis dataKey="id" tick={{ fontSize: 11, fill: '#647586' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#647586' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#DCE3E8',
                      color: '#17232D',
                      fontSize: '12px',
                    }}
                  />
                  {activeCase.dimensionalToleranceMm !== null && (
                    <>
                      <ReferenceLine
                        y={activeCase.dimensionalToleranceMm}
                        stroke="#087E8B"
                        strokeDasharray="4 4"
                      />
                      <ReferenceLine
                        y={-activeCase.dimensionalToleranceMm}
                        stroke="#087E8B"
                        strokeDasharray="4 4"
                      />
                    </>
                  )}
                  <Bar dataKey="deviation" name={t.dashboard.deviationSeriesLabel}>
                    {chartData.map((entry) => (
                      <Cell key={entry.id} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#17232D]">
              <Info className="w-4 h-4 text-[#087E8B]" />
              <span>{t.results.guideTitle}</span>
            </div>
            <button
              type="button"
              onClick={() => setShowToleranceGuide((v) => !v)}
              className="text-xs font-semibold text-[#087E8B] hover:underline"
            >
              {showToleranceGuide ? t.results.compactBtn : t.results.expandDetailsBtn}
            </button>
          </div>

          <div className="text-xs text-[#455563] space-y-2 leading-relaxed">
            <p>{t.results.guideP1}</p>
            <p>{t.results.guideP2}</p>
            {showToleranceGuide && (
              <p className="text-[#647586]">{t.results.guideP3}</p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
