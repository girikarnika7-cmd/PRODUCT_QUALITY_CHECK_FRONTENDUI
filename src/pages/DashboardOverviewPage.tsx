import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  Layers,
  RefreshCw,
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
import { getModeLabel, getVerdictLabel } from '../i18n/localizedData';
import { SPRING_TRANSITION } from '../lib/motion';
import {
  buildWorkspaceAlerts,
  computeFeatureStatusCounts,
  computeOverviewStats,
} from '../lib/analyticsHelpers';
import { DashboardHeatmap3D } from '../components/three/DashboardHeatmap3D';
import { PartInspectionCanvas } from '../components/PartInspectionCanvas';
import {
  FEATURE_STATUS_STYLES,
  FeatureStatusChip,
  VerdictBadge,
} from '../components/StatusBadge';

export function DashboardOverviewPage() {
  const {
    t,
    language,
    profile,
    history,
    allCases,
    activeCase,
    activeCaseId,
    setActiveCaseId,
    displayPrefs,
    emptyModePreview,
    setEmptyModePreview,
    dataLoading,
    dataError,
    reloadProviderData,
  } = useApp();

  const navigate = useNavigate();
  const [selectedFeatureId, setSelectedFeatureId] = useState<string | null>(
    activeCase?.features[0]?.id ?? null,
  );
  const [opticalViewMode, setOpticalViewMode] = useState<
    'original' | 'annotated' | 'overlay'
  >('annotated');

  useEffect(() => {
    if (activeCase?.features.length) {
      const exists = activeCase.features.some((f) => f.id === selectedFeatureId);
      if (!exists) {
        setSelectedFeatureId(activeCase.features[0]?.id ?? null);
      }
    } else {
      setSelectedFeatureId(null);
    }
  }, [activeCase, selectedFeatureId]);

  const stats = useMemo(() => computeOverviewStats(history), [history]);
  const allCaseList = useMemo(() => Object.values(allCases), [allCases]);
  const featureStatusCounts = useMemo(
    () => computeFeatureStatusCounts(activeCase ? [activeCase] : []),
    [activeCase],
  );
  const alerts = useMemo(
    () => buildWorkspaceAlerts(allCaseList, language),
    [allCaseList, language],
  );

  const toleranceChartData = useMemo(() => {
    if (!activeCase) return [];
    return activeCase.features
      .filter((f) => f.deviationMm !== null && f.deviationMm !== undefined)
      .map((f) => ({
        id: f.id,
        deviation: Number((f.deviationMm ?? 0).toFixed(3)),
        color: FEATURE_STATUS_STYLES[f.status ?? 'NOT MEASURED'].color,
      }));
  }, [activeCase]);

  const activeCaseFeatureTotal = activeCase?.features.length ?? 0;

  if (dataLoading) {
    return (
      <div className="space-y-5" aria-busy="true" aria-label={t.dashboard.loadingLabel}>
        <div className="h-20 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] animate-pulse" />
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          {Array.from({ length: 5 }).map((_, idx) => (
            <div
              key={idx}
              className="h-24 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] animate-pulse"
            />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 h-96 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] animate-pulse" />
          <div className="lg:col-span-5 h-96 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] animate-pulse" />
        </div>
      </div>
    );
  }

  if (dataError) {
    return (
      <div className="p-8 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] text-center space-y-3">
        <AlertTriangle className="w-8 h-8 text-[#DC5454] mx-auto" />
        <h1 className="font-display text-xl font-bold text-[#991B1B]">
          {t.dashboard.errorTitle}
        </h1>
        <p className="text-xs text-[#7F1D1D] max-w-md mx-auto">{dataError}</p>
        <button
          type="button"
          onClick={() => void reloadProviderData()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875]"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{t.dashboard.retryBtn}</span>
        </button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_TRANSITION}
      className="space-y-6"
    >
      {/* Top Industrial Header + Quick Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#087E8B] font-semibold">
            <span>
              {emptyModePreview
                ? t.dashboard.eyebrowEmpty
                : t.dashboard.eyebrowDemo}
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D] mt-1">
            {t.dashboard.welcomeTitle}
          </h1>
          <p className="text-xs text-[#455563] mt-1">
            {t.dashboard.signedInAs} {profile.fullName} · {profile.companyName}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setEmptyModePreview(!emptyModePreview)}
            className="px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] hover:bg-[#E9EFF2] text-xs font-medium text-[#17232D] transition-colors"
          >
            {emptyModePreview ? t.dashboard.restoreDemoBtn : t.dashboard.previewEmptyBtn}
          </button>

          <Link
            to="/app/new"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875] transition-colors"
          >
            <Layers className="w-4 h-4" />
            <span>{t.dashboard.startDrawingBased}</span>
          </Link>
        </div>
      </div>

      {/* Computed KPI Strip (Zero Hardcoded Counts) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="text-xs text-[#647586]">{t.dashboard.totalInspections}</div>
          <div
            data-testid="kpi-total-inspections"
            className="font-display text-2xl font-bold text-[#17232D] mt-1 tabular-nums"
          >
            {stats.totalInspections > 0 ? stats.totalInspections : '—'}
          </div>
          <div className="text-[11px] font-mono text-[#647586] mt-0.5">
            {stats.totalInspections > 0 ? t.dashboard.kpiDemoRecords : t.dashboard.kpiNoRecords}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="text-xs text-[#647586]">{t.dashboard.perfectResults}</div>
          <div className="font-display text-2xl font-bold text-[#16A36A] mt-1 tabular-nums">
            {stats.totalInspections > 0 ? stats.perfectCount : '—'}
          </div>
          <div className="text-[11px] font-mono text-[#647586] mt-0.5">
            {t.dashboard.kpiWithinTol}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="text-xs text-[#647586]">{t.dashboard.notConfirmedResults}</div>
          <div className="font-display text-2xl font-bold text-[#C88412] mt-1 tabular-nums">
            {stats.totalInspections > 0 ? stats.notConfirmedCount : '—'}
          </div>
          <div className="text-[11px] font-mono text-[#647586] mt-0.5">
            {t.dashboard.kpiGuardBand}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="text-xs text-[#647586]">{t.dashboard.mismatchResults}</div>
          <div className="font-display text-2xl font-bold text-[#DC5454] mt-1 tabular-nums">
            {stats.totalInspections > 0 ? stats.mismatchCount : '—'}
          </div>
          <div className="text-[11px] font-mono text-[#647586] mt-0.5">
            {t.dashboard.kpiDeviatesMissing}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] col-span-2 sm:col-span-1">
          <div className="text-xs text-[#647586]">{t.dashboard.passRate}</div>
          <div className="font-display text-2xl font-bold text-[#087E8B] mt-1 tabular-nums">
            {stats.verificationRatePct !== null ? `${stats.verificationRatePct}%` : '—'}
          </div>
          <div className="text-[11px] font-mono text-[#647586] mt-0.5">
            {stats.verificationRatePct !== null
              ? t.dashboard.kpiComputed
              : t.dashboard.kpiNotAvailable}
          </div>
        </div>
      </div>

      {/* Empty State when no inspections are loaded */}
      {history.length === 0 || !activeCase ? (
        <div
          data-testid="dashboard-empty-state"
          className="p-10 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] text-center space-y-4"
        >
          <Layers className="w-10 h-10 text-[#087E8B] mx-auto" />
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-[#17232D]">
              {t.dashboard.emptyTitle}
            </h2>
            <p className="text-xs text-[#455563] max-w-md mx-auto">
              {t.dashboard.emptyBody}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              to="/app/new"
              className="px-4 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875]"
            >
              {t.dashboard.emptyCta}
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Main Dual-Panel: 3D Deviation Heatmap + Optical Camera Inspection Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left 7 cols: 3D Deviation Heatmap */}
            <div className="lg:col-span-7 p-4 sm:p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono text-[#087E8B] font-semibold">
                    {t.dashboard.heatmapEyebrow} · {activeCase.partName}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-0.5">
                    <h2 className="text-sm font-semibold text-[#17232D]">
                      {t.dashboard.activeCasePrefix} {activeCase.id}
                    </h2>
                    {activeCase.verdict && <VerdictBadge verdict={activeCase.verdict} />}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <label htmlFor="dash-case-select" className="sr-only">
                    Select active inspection case
                  </label>
                  <select
                    id="dash-case-select"
                    value={activeCaseId}
                    onChange={(e) => setActiveCaseId(e.target.value)}
                    className="px-2.5 py-1.5 rounded-md border border-[#DCE3E8] bg-[#E9EFF2] text-xs text-[#17232D]"
                  >
                    {allCaseList.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.id} · {c.verdict ? getVerdictLabel(c.verdict, language) : t.verdicts.pending}
                      </option>
                    ))}
                  </select>
                  <Link
                    to="/app/results"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875] whitespace-nowrap"
                  >
                    <span>{t.dashboard.resultsBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <DashboardHeatmap3D
                inspection={activeCase}
                selectedFeatureId={selectedFeatureId}
                onSelectFeature={(id) => setSelectedFeatureId(id)}
                reducedMotion={displayPrefs.reducedMotionOverride}
              />
            </div>

            {/* Right 5 cols: Optical Inspection Preview Panel */}
            <div className="lg:col-span-5 p-4 sm:p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] flex flex-col justify-between space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Camera className="w-4 h-4 text-[#087E8B]" />
                  <div>
                    <h2 className="text-sm font-semibold text-[#17232D]">
                      {t.dashboard.opticalPreviewTitle}
                    </h2>
                    <p className="text-[11px] text-[#647586]">
                      {activeCase.drawingCode ?? t.dashboard.drawingFreeBadge} · {t.dashboard.opticalPreviewSubSuffix}
                    </p>
                  </div>
                </div>

                <div className="inline-flex p-0.5 rounded-md bg-[#E9EFF2] border border-[#DCE3E8]">
                  {(
                    [
                      { key: 'original', label: t.dashboard.viewOriginal },
                      { key: 'annotated', label: t.dashboard.viewAnnotated },
                      { key: 'overlay', label: t.dashboard.viewOverlay },
                    ] as const
                  ).map(({ key, label }) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setOpticalViewMode(key)}
                      className={`px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                        opticalViewMode === key
                          ? 'bg-[#087E8B] text-white'
                          : 'text-[#455563] hover:text-[#17232D]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <PartInspectionCanvas
                inspection={activeCase}
                viewMode={opticalViewMode}
                selectedFeatureId={selectedFeatureId}
                onSelectFeature={(id) => setSelectedFeatureId(id)}
                showFeatureIds={displayPrefs.showFeatureIdsOnOverlay}
              />
            </div>
          </div>

          {/* Middle Row: Feature Tolerance Analysis Chart + QC Status Summary + Live Error Log */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Feature Tolerance Analysis */}
            <div className="lg:col-span-5 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-[#17232D]">
                    {t.dashboard.toleranceAnalysisTitle}
                  </h2>
                  <p className="text-xs text-[#647586]">
                    {t.dashboard.measuredDevVs}{' '}
                    {activeCase.dimensionalToleranceMm !== null
                      ? `±${activeCase.dimensionalToleranceMm.toFixed(2)} mm ${t.dashboard.limitSuffix}`
                      : t.dashboard.uncalibratedScale}
                  </p>
                </div>
                <span className="text-[11px] font-mono text-[#087E8B] font-semibold">
                  {toleranceChartData.length} {t.dashboard.measuredCountSuffix}
                </span>
              </div>

              {toleranceChartData.length === 0 ? (
                <div className="h-[220px] flex items-center justify-center text-xs text-[#647586]">
                  {t.dashboard.noMeasuredDeviations}
                </div>
              ) : (
                <div className="h-[220px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={toleranceChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#DCE3E8" />
                      <XAxis dataKey="id" tick={{ fontSize: 10, fill: '#647586' }} />
                      <YAxis tick={{ fontSize: 10, fill: '#647586' }} />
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
                        {toleranceChartData.map((entry) => (
                          <Cell key={entry.id} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            {/* QC Status Summary (Computed dynamically from activeCase) */}
            <div className="lg:col-span-3 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[#17232D]">
                  {t.dashboard.qcBreakdownTitle}
                </h2>
                <span className="text-[11px] font-mono text-[#647586] tabular-nums">
                  {activeCaseFeatureTotal} {t.dashboard.totalCountSuffix}
                </span>
              </div>

              <div className="space-y-2.5 pt-1">
                {featureStatusCounts.map((item) => {
                  const pct =
                    activeCaseFeatureTotal > 0
                      ? Math.round((item.count / activeCaseFeatureTotal) * 100)
                      : 0;
                  return (
                    <div key={item.status} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <FeatureStatusChip status={item.status} />
                        <span className="font-mono text-[#17232D] tabular-nums">
                          {item.count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#E9EFF2] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Live Error & Mismatch Log (Derived from provider records) */}
            <div className="lg:col-span-4 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3 flex flex-col">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#DC5454]" />
                  <h2 className="text-sm font-semibold text-[#17232D]">
                    {t.dashboard.errorLogTitle}
                  </h2>
                </div>
                <span className="text-[11px] font-mono text-[#647586]">
                  {alerts.length} {t.dashboard.entriesSuffix}
                </span>
              </div>

              {alerts.length === 0 ? (
                <div className="flex-1 flex items-center justify-center text-xs text-[#647586] py-8">
                  {t.dashboard.noErrorLog}
                </div>
              ) : (
                <div className="space-y-2 overflow-y-auto max-h-[225px] pr-1">
                  {alerts.map((al) => (
                    <button
                      key={al.id}
                      type="button"
                      onClick={() => {
                        setActiveCaseId(al.caseId);
                        navigate('/app/results');
                      }}
                      className="w-full text-left p-2.5 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8] hover:border-[#087E8B] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                        <span
                          className={
                            al.severity === 'error'
                              ? 'text-[#DC5454] font-semibold'
                              : 'text-[#B45309] font-semibold'
                          }
                        >
                          {al.caseId}
                        </span>
                        <span className="text-[#647586]">{al.timestamp}</span>
                      </div>
                      <div className="text-xs text-[#455563] mt-1 line-clamp-2">
                        {al.message}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Bottom Row: Recent Inspections Table */}
          <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[#17232D]">
                {t.dashboard.recentActivity}
              </h2>
              <div className="flex items-center gap-3 text-xs">
                <Link
                  to="/app/history"
                  className="text-[#087E8B] hover:underline font-medium"
                >
                  {t.dashboard.openHistoryAnalysis}
                </Link>
                <Link
                  to="/app/history?tab=reports"
                  className="text-[#087E8B] hover:underline font-medium"
                >
                  {t.dashboard.openReports}
                </Link>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#DCE3E8] text-[#647586]">
                    <th className="py-2 pr-3 font-medium">{t.dashboard.colInspectionId}</th>
                    <th className="py-2 pr-3 font-medium">{t.dashboard.colPart}</th>
                    <th className="py-2 pr-3 font-medium">{t.dashboard.colDrawing}</th>
                    <th className="py-2 pr-3 font-medium">{t.dashboard.colMode}</th>
                    <th className="py-2 pr-3 font-medium">{t.dashboard.colFeatures}</th>
                    <th className="py-2 pr-3 font-medium">{t.dashboard.colVerdict}</th>
                    <th className="py-2 font-medium text-right">{t.dashboard.colAction}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9EFF2]">
                  {history.map((row) => (
                    <tr key={row.id} className="hover:bg-[#F2F5F7] transition-colors">
                      <td className="py-2.5 pr-3 font-mono font-semibold text-[#087E8B]">
                        {row.caseId}
                      </td>
                      <td className="py-2.5 pr-3 text-[#17232D] font-medium">
                        {row.partName}
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-[#455563]">
                        {row.drawingCode ?? t.dashboard.drawingFreeBadge}
                      </td>
                      <td className="py-2.5 pr-3 text-[#455563]">
                        {getModeLabel(row.mode, language)}
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-[#17232D] tabular-nums">
                        {row.okCount}/{row.featureCount} {t.dashboard.okWord}
                      </td>
                      <td className="py-2.5 pr-3">
                        {row.verdict ? <VerdictBadge verdict={row.verdict} /> : '—'}
                      </td>
                      <td className="py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveCaseId(row.caseId);
                            navigate('/app/results');
                          }}
                          className="text-[#087E8B] hover:underline font-medium"
                        >
                          {t.dashboard.inspectBtn}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
}
