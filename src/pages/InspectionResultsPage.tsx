import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowUpDown,
  FileSpreadsheet,
  Info,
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

export function InspectionResultsPage() {
  const {
    t,
    activeCase,
    activeCaseId,
    setActiveCaseId,
    allCases,
    displayPrefs,
    pendingInspection,
  } = useApp();

  const [viewMode, setViewMode] = useState<
    'original' | 'annotated' | 'overlay'
  >('annotated');
  const [selectedFeatureId, setSelectedFeatureId] = useState<string | null>(
    activeCase.features[0]?.id ?? null,
  );
  const [statusFilter, setStatusFilter] = useState<FeatureStatus | 'ALL'>(
    'ALL',
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('id');
  const [sortAsc, setSortAsc] = useState(true);
  const [showToleranceGuide, setShowToleranceGuide] = useState(false);

  const filteredFeatures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = activeCase.features.filter((f) => {
      if (statusFilter !== 'ALL' && f.status !== statusFilter) return false;
      if (
        q &&
        !f.id.toLowerCase().includes(q) &&
        !f.label.toLowerCase().includes(q) &&
        !f.family.toLowerCase().includes(q)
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
  }, [activeCase.features, searchQuery, statusFilter, sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((a) => !a);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const chartData = activeCase.features
    .filter((f) => f.deviationMm !== null)
    .map((f) => ({
      id: f.id,
      deviation: f.deviationMm ?? 0,
      status: f.status,
      color: FEATURE_STATUS_STYLES[f.status].color,
    }));

  const selectedFeature =
    activeCase.features.find((f) => f.id === selectedFeatureId) ??
    activeCase.features[0];

  const hasSoftWall = activeCase.features.some((f) => f.softWallDetected);
  const isDrawingFree = activeCase.mode === 'drawing-free';
  const refMmNum =
    pendingInspection.referenceDimensionMm &&
    Number(pendingInspection.referenceDimensionMm) > 0
      ? Number(pendingInspection.referenceDimensionMm)
      : activeCase.referenceDimensionMm;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_TRANSITION}
      className="space-y-6"
    >
      {/* Top Scenario Switcher & Verdict Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#087E8B] font-semibold">
            <span>ILLUSTRATIVE RESULT · DEMO DATA ONLY</span>
            <span aria-hidden="true">·</span>
            <span>{activeCase.id}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 mt-1.5">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D]">
              {activeCase.partName}
            </h1>
            <VerdictBadge verdict={activeCase.verdict} />
          </div>
          <p className="text-xs sm:text-sm text-[#455563] mt-1 max-w-3xl">
            {activeCase.summaryReason}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
          <label htmlFor="case-preset-select" className="sr-only">
            Switch sample inspection case
          </label>
          <select
            id="case-preset-select"
            value={activeCaseId}
            onChange={(e) => {
              const nextId = e.target.value;
              setActiveCaseId(nextId);
              setSelectedFeatureId(
                allCases[nextId]?.features[0]?.id ?? null,
              );
            }}
            className="w-full sm:w-auto max-w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] text-xs font-medium text-[#17232D]"
          >
            {Object.values(allCases).map((c) => (
              <option key={c.id} value={c.id}>
                {c.id} · {c.verdict} — {c.partName}
              </option>
            ))}
          </select>

          <Link
            to="/app/reports"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875] whitespace-nowrap"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Open Report</span>
          </Link>
        </div>
      </div>

      {/* Metrology Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="text-[11px] text-[#647586]">Drawing Match</div>
          <div className="text-xs font-mono font-semibold text-[#17232D] mt-1">
            {activeCase.drawingCode ?? 'NONE (Drawing-Free)'}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="text-[11px] text-[#647586]">Part Shape Class</div>
          <div className="text-xs font-mono font-semibold text-[#17232D] mt-1 capitalize">
            {activeCase.shapeClass}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="text-[11px] text-[#647586]">Dimensional Tol</div>
          <div className="text-xs font-mono font-semibold text-[#17232D] mt-1 tabular-nums">
            ±{activeCase.dimensionalToleranceMm.toFixed(2)} mm
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="text-[11px] text-[#647586]">
            Photo Uncertainty (Demo)
          </div>
          <div className="text-xs font-mono font-semibold text-[#087E8B] mt-1 tabular-nums">
            ±{activeCase.baseUncertaintyMm.toFixed(3)} mm
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="text-[11px] text-[#647586]">Alignment Fit</div>
          <div className="text-xs font-mono font-semibold text-[#17232D] mt-1 tabular-nums">
            {activeCase.alignmentMetrics.outlineOverlapPct}% outline
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="text-[11px] text-[#647586]">Pixel Scale</div>
          <div className="text-xs font-mono font-semibold text-[#17232D] mt-1 tabular-nums">
            {activeCase.pixelSizeMm.toFixed(3)} mm/px
          </div>
        </div>
      </div>

      {/* Main Split: Image Panel + Warnings / Selected Feature Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 p-4 sm:p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex p-1 rounded-lg bg-[#E9EFF2] border border-[#DCE3E8]">
              {(
                [
                  { key: 'original', label: 'Original Photo' },
                  { key: 'annotated', label: 'Annotated Inspection' },
                  { key: 'overlay', label: 'Drawing Overlay' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setViewMode(tab.key)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                    viewMode === tab.key
                      ? 'bg-white text-[#17232D] shadow-sm'
                      : 'text-[#455563] hover:text-[#17232D]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <span className="text-[11px] text-[#647586]">
              Click any marker or table row to lock reticle
            </span>
          </div>

          <PartInspectionCanvas
            inspection={activeCase}
            viewMode={viewMode}
            selectedFeatureId={selectedFeatureId}
            onSelectFeature={(id) => setSelectedFeatureId(id)}
            showFeatureIds={displayPrefs.showFeatureIdsOnOverlay}
            customPhotoUrl={pendingInspection.partPreviewUrl}
          />
        </div>

        {/* Right Side: Selected Feature Card, Warnings, Unknown Features, Skipped Families */}
        <div className="lg:col-span-5 space-y-4">
          {selectedFeature && (
            <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-mono text-[#087E8B] font-semibold">
                    SELECTED FEATURE · {selectedFeature.id}
                  </div>
                  <h2 className="text-base font-bold text-[#17232D]">
                    {selectedFeature.label}
                  </h2>
                </div>
                <FeatureStatusChip status={selectedFeature.status} />
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-[#E9EFF2]">
                <div>
                  <span className="text-[#647586]">Nominal</span>
                  <div className="font-mono font-semibold text-[#17232D] tabular-nums">
                    {selectedFeature.nominalMm !== null
                      ? `${selectedFeature.nominalMm.toFixed(2)} mm`
                      : 'Drawing-free'}
                  </div>
                </div>
                <div>
                  <span className="text-[#647586]">Measured</span>
                  <div className="font-mono font-semibold text-[#17232D] tabular-nums">
                    {selectedFeature.measuredMm !== null
                      ? `${selectedFeature.measuredMm.toFixed(2)} mm`
                      : '—'}
                  </div>
                </div>
                <div>
                  <span className="text-[#647586]">Guard-Band Uncertainty</span>
                  <div className="font-mono font-semibold text-[#17232D] tabular-nums">
                    ±{selectedFeature.uncertaintyMm.toFixed(3)} mm
                  </div>
                </div>
                <div>
                  <span className="text-[#647586]">Detection Thresholds</span>
                  <div className="font-mono text-[#455563] tabular-nums">
                    pos {selectedFeature.detectPosTolMm} / size{' '}
                    {selectedFeature.detectSizeTolMm} mm
                  </div>
                </div>
              </div>

              <div className="text-xs text-[#455563] pt-1">
                <span className="font-medium text-[#17232D]">Position:</span>{' '}
                {selectedFeature.positionText} ·{' '}
                <span className="font-mono">{selectedFeature.method}</span> (
                {selectedFeature.candidateSource})
              </div>

              {selectedFeature.warningText && (
                <div className="p-2.5 rounded-lg bg-[#E5A12A]/12 border border-[#E5A12A]/40 text-xs text-[#17232D]">
                  {selectedFeature.warningText}
                </div>
              )}
            </div>
          )}

          {/* Warnings & Unknown Features */}
          {(activeCase.warnings.length > 0 ||
            activeCase.unknownFeatures.length > 0 ||
            hasSoftWall) && (
            <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#17232D]">
                <ShieldAlert className="w-4 h-4 text-[#DC5454]" />
                <span>Inspection Warnings &amp; Unknown Features</span>
              </div>

              <ul className="space-y-2 text-xs text-[#455563]">
                {activeCase.warnings.map((w, idx) => (
                  <li
                    key={idx}
                    className="p-2.5 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8] flex items-start gap-2"
                  >
                    <AlertTriangle className="w-3.5 h-3.5 text-[#E5A12A] shrink-0 mt-0.5" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>

              {activeCase.unknownFeatures.map((unk) => (
                <div
                  key={unk.id}
                  className="p-3 rounded-lg bg-[#DC5454]/10 border border-[#DC5454]/35 text-xs"
                >
                  <div className="font-semibold text-[#DC5454]">
                    UNKNOWN Feature {unk.id} — {unk.label}
                  </div>
                  <div className="text-[#17232D] mt-1 font-mono tabular-nums">
                    Size: {unk.measuredMm?.toFixed(2)} mm · At {unk.positionText}
                  </div>
                  <p className="text-[#455563] mt-1">{unk.note}</p>
                </div>
              ))}
            </div>
          )}

          {/* Skipped Feature Families */}
          {activeCase.skippedFamilies.length > 0 && (
            <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-2">
              <div className="text-xs font-semibold text-[#17232D]">
                Skipped for This Part Shape ({activeCase.shapeClass})
              </div>
              {activeCase.skippedFamilies.map((s) => (
                <div key={s.family} className="text-xs text-[#647586]">
                  <span className="font-mono text-[#17232D]">{s.family}</span> —{' '}
                  {s.reason}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Interactive Feature Table */}
      <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#17232D]">
              Feature-by-Feature Measurement Table
            </h2>
            <p className="text-xs text-[#647586]">
              Selecting any row highlights its corresponding marker in the inspection image.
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
                aria-label="Filter features by ID or label"
                className="pl-8 pr-3 py-1.5 rounded-lg border border-[#DCE3E8] bg-[#F2F5F7] text-xs text-[#17232D]"
              />
            </div>

            <select
              aria-label="Filter by feature status"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as FeatureStatus | 'ALL')
              }
              className="px-2.5 py-1.5 rounded-lg border border-[#DCE3E8] bg-[#F2F5F7] text-xs font-medium text-[#17232D]"
            >
              <option value="ALL">{t.common.allStatuses}</option>
              <option value="OK">OK</option>
              <option value="DETECTED">DETECTED</option>
              <option value="DEVIATES">DEVIATES</option>
              <option value="MISSING">MISSING</option>
              <option value="NOT MEASURED">NOT MEASURED</option>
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
                    <span>Feature</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-2.5 pr-3 font-medium text-right">
                  <button
                    type="button"
                    onClick={() => toggleSort('nominal')}
                    className="inline-flex items-center gap-1 hover:text-[#17232D]"
                  >
                    <span>Nominal</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-2.5 pr-3 font-medium text-right">
                  <button
                    type="button"
                    onClick={() => toggleSort('measured')}
                    className="inline-flex items-center gap-1 hover:text-[#17232D]"
                  >
                    <span>Measured</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-2.5 pr-3 font-medium text-right">
                  <button
                    type="button"
                    onClick={() => toggleSort('deviation')}
                    className="inline-flex items-center gap-1 hover:text-[#17232D]"
                  >
                    <span>Deviation</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-2.5 pr-3 font-medium text-right">
                  Dim. Tol
                </th>
                <th className="py-2.5 pr-3 font-medium">Position</th>
                <th className="py-2.5 pr-3 font-medium">Method</th>
                <th className="py-2.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9EFF2]">
              {filteredFeatures.map((feat) => {
                const selected = feat.id === selectedFeatureId;
                const dfDisplay =
                  isDrawingFree && feat.measuredPx !== undefined
                    ? formatDrawingFreeMeasurement(feat.measuredPx, refMmNum)
                    : null;

                return (
                  <tr
                    key={feat.id}
                    onClick={() => setSelectedFeatureId(feat.id)}
                    className={`cursor-pointer transition-colors ${
                      selected
                        ? 'bg-[#087E8B]/8'
                        : 'hover:bg-[#F2F5F7]'
                    }`}
                  >
                    <td className="py-3 pr-3">
                      <div className="font-mono font-semibold text-[#17232D]">
                        {feat.id}
                      </div>
                      <div className="text-[11px] text-[#647586]">
                        {feat.label}
                      </div>
                    </td>
                    <td className="py-3 pr-3 text-right font-mono tabular-nums text-[#17232D]">
                      {feat.nominalMm !== null
                        ? `${feat.nominalMm.toFixed(2)} mm`
                        : '—'}
                    </td>
                    <td className="py-3 pr-3 text-right font-mono tabular-nums text-[#17232D]">
                      {dfDisplay
                        ? `${dfDisplay.value} ${dfDisplay.unit}${dfDisplay.isEstimated ? ' (est.)' : ''}`
                        : feat.measuredMm !== null
                          ? `${feat.measuredMm.toFixed(2)} mm`
                          : '—'}
                    </td>
                    <td className="py-3 pr-3 text-right font-mono tabular-nums">
                      {feat.deviationMm !== null ? (
                        <span
                          className={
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
                      ±{feat.dimensionalTolMm.toFixed(2)} mm
                    </td>
                    <td className="py-3 pr-3 text-[#455563]">
                      {feat.positionText}
                    </td>
                    <td className="py-3 pr-3 font-mono text-[#647586]">
                      {feat.method}
                    </td>
                    <td className="py-3">
                      <FeatureStatusChip status={feat.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredFeatures.length === 0 && (
            <div className="py-8 text-center text-xs text-[#647586]">
              No features match your current filter.
            </div>
          )}
        </div>
      </div>

      {/* Tolerance / Deviation Chart + Guard-Band Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <h2 className="text-sm font-semibold text-[#17232D]">
            Measured Feature Deviation vs Dimensional Tolerance (Demo)
          </h2>
          <p className="text-xs text-[#647586] mb-4">
            Dashed lines show ±{activeCase.dimensionalToleranceMm.toFixed(2)} mm dimensional tolerance.
          </p>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9EFF2" />
                <XAxis dataKey="id" tick={{ fontSize: 11, fill: '#647586' }} />
                <YAxis tick={{ fontSize: 11, fill: '#647586' }} />
                <Tooltip />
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
                <Bar dataKey="deviation" name="Deviation (mm)">
                  {chartData.map((entry) => (
                    <Cell key={entry.id} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#17232D]">
              <Info className="w-4 h-4 text-[#087E8B]" />
              <span>Tolerance &amp; Guard-Band Guide</span>
            </div>
            <button
              type="button"
              onClick={() => setShowToleranceGuide((v) => !v)}
              className="text-xs font-semibold text-[#087E8B] hover:underline"
            >
              {showToleranceGuide ? 'Compact' : 'Expand Details'}
            </button>
          </div>

          <div className="text-xs text-[#455563] space-y-2 leading-relaxed">
            <p>
              <strong>Dimensional tolerance</strong> (
              <code className="font-mono">tolerance.default_mm</code> /{' '}
              <code className="font-mono">--tol</code>) checks whether a feature passes drawing size and spacing limits.
            </p>
            <p>
              <strong>Detection tolerance</strong> (pos{' '}
              <code className="font-mono">max(1.0 mm, ½ size)</code>, size{' '}
              <code className="font-mono">max(1.5 mm, ½ size)</code>) determines if a candidate still corresponds to the expected feature.
            </p>
            {showToleranceGuide && (
              <p>
                When a deviation falls within this photograph&apos;s measurement uncertainty of the limit—or when a soft hole wall widens diameter uncertainty relative to sharp walls in the same photograph—the feature reports <strong>DETECTED</strong> and the verdict becomes <strong>NOT CONFIRMED</strong> rather than guessing.
              </p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
