import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  BarChart3,
  Download,
  FileJson,
  FileSpreadsheet,
  FolderKanban,
  History,
  Printer,
  Search,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { getModeLabel, getStatusLabel, getVerdictLabel } from '../i18n/localizedData';
import { SPRING_TRANSITION } from '../lib/motion';
import {
  computeDeviationHistogram,
  computeFeatureStatusCounts,
  computeHistoryTrend,
  computeVerdictDistribution,
} from '../lib/analyticsHelpers';
import {
  buildCsvReport,
  buildJsonReport,
  triggerBlobDownload,
} from '../lib/exportUtils';
import { PartInspectionCanvas } from '../components/PartInspectionCanvas';
import { VerdictBadge } from '../components/StatusBadge';
import type { InspectionMode, OverallVerdict } from '../types/inspection';

type HistoryTab = 'history' | 'analysis' | 'reports';

export function HistoryAndReportsPage() {
  const {
    t,
    language,
    history,
    allCases,
    activeCaseId,
    setActiveCaseId,
    displayPrefs,
    globalSearchQuery,
  } = useApp();

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const rawTab = searchParams.get('tab');
  const activeTab: HistoryTab =
    rawTab === 'analysis' || rawTab === 'reports' ? rawTab : 'history';

  const setActiveTab = (tab: HistoryTab) => {
    setSearchParams({ tab }, { replace: true });
  };

  const [search, setSearch] = useState(globalSearchQuery);
  const [verdictFilter, setVerdictFilter] = useState<OverallVerdict | 'ALL'>('ALL');
  const [modeFilter, setModeFilter] = useState<InspectionMode | 'ALL'>('ALL');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [selectedRowId, setSelectedRowId] = useState<string>(
    activeCaseId || history[0]?.caseId || '',
  );

  useEffect(() => {
    if (globalSearchQuery) {
      setSearch(globalSearchQuery);
    }
  }, [globalSearchQuery]);

  useEffect(() => {
    if (history.length > 0 && !history.some((r) => r.caseId === selectedRowId)) {
      setSelectedRowId(history[0].caseId);
    }
  }, [history, selectedRowId]);

  const filteredHistory = useMemo(() => {
    const q = search.trim().toLowerCase();
    return history.filter((row) => {
      if (verdictFilter !== 'ALL' && row.verdict !== verdictFilter) return false;
      if (modeFilter !== 'ALL' && row.mode !== modeFilter) return false;
      const day = row.timestamp.slice(0, 10);
      if (fromDate && day < fromDate) return false;
      if (toDate && day > toDate) return false;
      if (
        q &&
        !row.caseId.toLowerCase().includes(q) &&
        !row.partName.toLowerCase().includes(q) &&
        !(row.drawingCode?.toLowerCase().includes(q) ?? false)
      ) {
        return false;
      }
      return true;
    });
  }, [history, search, verdictFilter, modeFilter, fromDate, toDate]);

  const caseList = useMemo(() => Object.values(allCases), [allCases]);
  const selectedCase =
    allCases[selectedRowId] ?? allCases[activeCaseId] ?? caseList[0] ?? null;

  const trendData = useMemo(() => computeHistoryTrend(history), [history]);
  const verdictSlices = useMemo(
    () =>
      computeVerdictDistribution(history).map((s) => ({
        ...s,
        displayName: getVerdictLabel(s.name as OverallVerdict, language),
      })),
    [history, language],
  );
  const featureStatusSummary = useMemo(
    () =>
      computeFeatureStatusCounts(caseList).map((entry) => ({
        ...entry,
        displayStatus: getStatusLabel(entry.status, language),
      })),
    [caseList, language],
  );
  const deviationBuckets = useMemo(
    () => computeDeviationHistogram(caseList),
    [caseList],
  );

  const canExport = Boolean(selectedCase && selectedCase.features.length > 0);

  const handleExportCsv = () => {
    if (!selectedCase) return;
    const csv = buildCsvReport(selectedCase);
    triggerBlobDownload(csv, `${selectedCase.id}-report.csv`, 'text/csv;charset=utf-8');
  };

  const handleExportJson = () => {
    if (!selectedCase) return;
    const json = buildJsonReport(selectedCase);
    triggerBlobDownload(json, `${selectedCase.id}-report.json`, 'application/json');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_TRANSITION}
      className="space-y-6"
    >
      {/* Header + Sub-View Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-[#087E8B] font-semibold">
            {t.history.eyebrow}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D] mt-1">
            {t.inspection.historyReportsTitle}
          </h1>
        </div>

        <div
          role="tablist"
          aria-label={t.inspection.historyReportsTitle}
          className="inline-flex p-1 rounded-lg bg-[#E9EFF2] border border-[#DCE3E8] self-start lg:self-auto"
        >
          {(
            [
              { id: 'history', label: t.history.tabHistory, Icon: History },
              { id: 'analysis', label: t.history.tabAnalysis, Icon: BarChart3 },
              { id: 'reports', label: t.history.tabReports, Icon: FileSpreadsheet },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === id
                  ? 'bg-[#087E8B] text-white'
                  : 'text-[#455563] hover:text-[#17232D]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Empty Dataset State */}
      {history.length === 0 ? (
        <div
          data-testid="history-empty-state"
          className="p-10 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] text-center space-y-3"
        >
          <FolderKanban className="w-9 h-9 text-[#087E8B] mx-auto" />
          <h2 className="text-base font-bold text-[#17232D]">
            {t.history.emptyTitle}
          </h2>
          <p className="text-xs text-[#455563] max-w-md mx-auto">
            {t.history.emptyBody}
          </p>
          <Link
            to="/app/new"
            className="inline-flex px-4 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875]"
          >
            {t.dashboard.emptyCta}
          </Link>
        </div>
      ) : (
        <>
          {/* TAB 1: HISTORY & SELECTED DETAIL */}
          {activeTab === 'history' && (
            <div className="space-y-5">
              {/* Filter Bar */}
              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <div className="relative lg:col-span-2">
                  <Search className="w-3.5 h-3.5 text-[#647586] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={t.history.searchPlaceholder}
                    aria-label={t.history.searchPlaceholder}
                    className="w-full pl-8 pr-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-xs text-[#17232D] placeholder:text-[#647586] focus:bg-white focus:outline-none focus:border-[#087E8B]"
                  />
                </div>

                <select
                  aria-label="Filter by verdict"
                  value={verdictFilter}
                  onChange={(e) =>
                    setVerdictFilter(e.target.value as OverallVerdict | 'ALL')
                  }
                  className="px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-xs text-[#17232D]"
                >
                  <option value="ALL">{t.history.allVerdicts}</option>
                  <option value="PERFECT">{getVerdictLabel('PERFECT', language)}</option>
                  <option value="NOT CONFIRMED">{getVerdictLabel('NOT CONFIRMED', language)}</option>
                  <option value="MISMATCH">{getVerdictLabel('MISMATCH', language)}</option>
                  <option value="UNKNOWN PART">{getVerdictLabel('UNKNOWN PART', language)}</option>
                </select>

                <select
                  aria-label="Filter by inspection mode"
                  value={modeFilter}
                  onChange={(e) =>
                    setModeFilter(e.target.value as InspectionMode | 'ALL')
                  }
                  className="px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-xs text-[#17232D]"
                >
                  <option value="ALL">{t.history.allModes}</option>
                  <option value="drawing-based">{t.modes.drawingBased}</option>
                  <option value="drawing-free">{t.modes.drawingFree}</option>
                </select>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="date"
                    aria-label="From date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    className="px-2 py-1.5 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-[11px] text-[#17232D]"
                  />
                  <input
                    type="date"
                    aria-label="To date"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    className="px-2 py-1.5 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-[11px] text-[#17232D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Table */}
                <div className="lg:col-span-7 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] overflow-x-auto">
                  {filteredHistory.length === 0 ? (
                    <div className="py-10 text-center text-xs text-[#647586]">
                      {t.history.noMatchingRecords}
                    </div>
                  ) : (
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-[#DCE3E8] text-[#647586]">
                          <th className="py-2 pr-3 font-medium">{t.history.colIdTime}</th>
                          <th className="py-2 pr-3 font-medium">{t.history.colPart}</th>
                          <th className="py-2 pr-3 font-medium">{t.history.colDrawing}</th>
                          <th className="py-2 pr-3 font-medium">{t.history.colFeatures}</th>
                          <th className="py-2 font-medium">{t.history.colVerdict}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E9EFF2]">
                        {filteredHistory.map((row) => {
                          const selected = row.caseId === selectedCase?.id;
                          return (
                            <tr
                              key={row.id}
                              onClick={() => {
                                setSelectedRowId(row.caseId);
                                setActiveCaseId(row.caseId);
                              }}
                              className={`cursor-pointer transition-colors ${
                                selected ? 'bg-[#087E8B]/10' : 'hover:bg-[#F2F5F7]'
                              }`}
                            >
                              <td className="py-3 pr-3">
                                <div className="font-mono font-semibold text-[#087E8B]">
                                  {row.caseId}
                                </div>
                                <div className="text-[11px] text-[#647586]">
                                  {row.timestamp}
                                </div>
                              </td>
                              <td className="py-3 pr-3 font-medium text-[#17232D]">
                                {row.partName}
                              </td>
                              <td className="py-3 pr-3 font-mono text-[#455563]">
                                {row.drawingCode ?? t.modes.drawingFree}
                              </td>
                              <td className="py-3 pr-3 font-mono text-[#17232D] tabular-nums">
                                {row.okCount}/{row.featureCount} {t.dashboard.okWord}
                              </td>
                              <td className="py-3">
                                {row.verdict ? <VerdictBadge verdict={row.verdict} /> : '—'}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}
                </div>

                {/* Selected Inspection Detail */}
                {selectedCase && (
                  <div className="lg:col-span-5 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-mono text-[#087E8B] font-semibold">
                          {t.history.selectedCasePrefix} · {selectedCase.id}
                        </div>
                        <h2 className="text-base font-bold text-[#17232D] mt-0.5">
                          {selectedCase.partName}
                        </h2>
                        <div className="text-xs font-mono text-[#647586]">
                          {selectedCase.drawingCode ?? t.modes.drawingFree} · {selectedCase.timestamp}
                        </div>
                      </div>
                      {selectedCase.verdict && (
                        <VerdictBadge verdict={selectedCase.verdict} />
                      )}
                    </div>

                    <p className="text-xs text-[#455563] leading-relaxed p-3 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8]">
                      {selectedCase.summaryReason ?? t.history.noSummary}
                    </p>

                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="p-2.5 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8]">
                        <div className="text-[#647586]">{t.history.rotation}</div>
                        <div className="font-mono font-semibold text-[#17232D] mt-0.5 tabular-nums">
                          {selectedCase.alignmentMetrics?.rotationDeg !== null &&
                          selectedCase.alignmentMetrics?.rotationDeg !== undefined
                            ? `${selectedCase.alignmentMetrics.rotationDeg}°`
                            : '—'}
                        </div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8]">
                        <div className="text-[#647586]">{t.history.scale}</div>
                        <div className="font-mono font-semibold text-[#17232D] mt-0.5 tabular-nums">
                          {selectedCase.alignmentMetrics?.scaleFactor !== null &&
                          selectedCase.alignmentMetrics?.scaleFactor !== undefined
                            ? `${selectedCase.alignmentMetrics.scaleFactor}×`
                            : '—'}
                        </div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8]">
                        <div className="text-[#647586]">{t.history.outlineFit}</div>
                        <div className="font-mono font-semibold text-[#17232D] mt-0.5 tabular-nums">
                          {selectedCase.alignmentMetrics?.outlineOverlapPct !== null &&
                          selectedCase.alignmentMetrics?.outlineOverlapPct !== undefined
                            ? `${selectedCase.alignmentMetrics.outlineOverlapPct}%`
                            : '—'}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveCaseId(selectedCase.id);
                          navigate('/app/results');
                        }}
                        className="flex-1 px-4 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875]"
                      >
                        {t.history.openFullResults}
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('reports')}
                        className="px-4 py-2 rounded-lg border border-[#DCE3E8] bg-[#F2F5F7] text-xs font-semibold text-[#17232D] hover:bg-[#E9EFF2]"
                      >
                        {t.history.openReport}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: COMPUTED ANALYSIS */}
          {activeTab === 'analysis' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Verdict Trend */}
              <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#17232D]">
                    {t.history.volChartTitle}
                  </h2>
                  <p className="text-xs text-[#647586]">
                    {t.history.volChartSub}
                  </p>
                </div>
                <div className="h-[240px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#DCE3E8" />
                      <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#647586' }} />
                      <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: '#647586' }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#FFFFFF',
                          borderColor: '#DCE3E8',
                          color: '#17232D',
                          fontSize: '12px',
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Bar dataKey="perfect" name={t.verdicts.perfect} stackId="v" fill="#16A36A" />
                      <Bar dataKey="notConfirmed" name={t.verdicts.notConfirmed} stackId="v" fill="#E5A12A" />
                      <Bar dataKey="mismatch" name={t.verdicts.mismatch} stackId="v" fill="#DC5454" />
                      <Bar dataKey="unknown" name={t.verdicts.unknownPart} stackId="v" fill="#647586" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Verdict Distribution */}
              <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#17232D]">
                    {t.history.distChartTitle}
                  </h2>
                  <p className="text-xs text-[#647586]">
                    {history.length} {t.history.recordsInDataset}
                  </p>
                </div>
                <div className="h-[240px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={verdictSlices}
                        dataKey="value"
                        nameKey="displayName"
                        innerRadius={52}
                        outerRadius={84}
                        paddingAngle={3}
                      >
                        {verdictSlices.map((s) => (
                          <Cell key={s.name} fill={s.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#FFFFFF',
                          borderColor: '#DCE3E8',
                          color: '#17232D',
                          fontSize: '12px',
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Feature Status Counts Across Cases */}
              <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#17232D]">
                    {t.history.statusDistTitle}
                  </h2>
                  <p className="text-xs text-[#647586]">
                    {t.history.aggregatedPrefix} {caseList.length} {t.history.aggregatedSuffix}
                  </p>
                </div>
                <div className="h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={featureStatusSummary}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#DCE3E8" />
                      <XAxis dataKey="displayStatus" tick={{ fontSize: 10, fill: '#647586' }} />
                      <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: '#647586' }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#FFFFFF',
                          borderColor: '#DCE3E8',
                          color: '#17232D',
                          fontSize: '12px',
                        }}
                      />
                      <Bar dataKey="count" name={t.history.featuresSeries}>
                        {featureStatusSummary.map((entry) => (
                          <Cell key={entry.status} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Deviation Histogram */}
              <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#17232D]">
                    {t.history.devDistTitle}
                  </h2>
                  <p className="text-xs text-[#647586]">
                    {t.history.devDistSub}
                  </p>
                </div>
                {deviationBuckets.length === 0 ? (
                  <div className="h-[220px] flex items-center justify-center text-xs text-[#647586]">
                    {t.history.noNumericDev}
                  </div>
                ) : (
                  <div className="h-[220px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={deviationBuckets}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#DCE3E8" />
                        <XAxis dataKey="bucket" tick={{ fontSize: 10, fill: '#647586' }} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: '#647586' }} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#FFFFFF',
                            borderColor: '#DCE3E8',
                            color: '#17232D',
                            fontSize: '12px',
                          }}
                        />
                        <Bar dataKey="count" name={t.history.featuresSeries} fill="#087E8B" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: REPORTS & EXPORT */}
          {activeTab === 'reports' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
                <div className="flex items-center gap-3">
                  <label htmlFor="report-case-select" className="text-xs font-medium text-[#17232D]">
                    {t.history.reportCaseLabel}
                  </label>
                  <select
                    id="report-case-select"
                    value={selectedCase?.id ?? ''}
                    onChange={(e) => {
                      setSelectedRowId(e.target.value);
                      setActiveCaseId(e.target.value);
                    }}
                    className="px-3 py-1.5 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-xs text-[#17232D]"
                  >
                    {caseList.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.id} — {c.partName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={!canExport}
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875] disabled:opacity-40"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.inspection.exportCsv}</span>
                  </button>
                  <button
                    type="button"
                    disabled={!canExport}
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#DCE3E8] bg-[#F2F5F7] text-xs font-semibold text-[#17232D] hover:bg-[#E9EFF2] disabled:opacity-40"
                  >
                    <FileJson className="w-3.5 h-3.5 text-[#087E8B]" />
                    <span>{t.inspection.exportJson}</span>
                  </button>
                  <button
                    type="button"
                    disabled={!canExport}
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#DCE3E8] bg-[#F2F5F7] text-xs font-semibold text-[#17232D] hover:bg-[#E9EFF2] disabled:opacity-40"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>{t.inspection.printReport}</span>
                  </button>
                </div>
              </div>

              {!selectedCase ? (
                <div className="p-8 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] text-center text-xs text-[#647586]">
                  {t.history.noReportArtifacts}
                </div>
              ) : (
                <div className="p-6 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#DCE3E8] pb-4">
                    <div>
                      <div className="text-xs font-mono text-[#087E8B] font-semibold">
                        {t.brand} · {selectedCase.isDemoData ? t.history.demoReportSummary : t.history.inspectionReport}
                      </div>
                      <h2 className="text-xl font-bold text-[#17232D] mt-1">
                        {selectedCase.partName} ({selectedCase.id})
                      </h2>
                      <div className="text-xs text-[#647586] mt-0.5">
                        {t.history.drawingLabel} {selectedCase.drawingCode ?? t.modes.drawingFree} · {t.history.timestampLabel}{' '}
                        {selectedCase.timestamp} · {t.history.modeLabel} {getModeLabel(selectedCase.mode, language)}
                      </div>
                    </div>
                    {selectedCase.verdict && (
                      <VerdictBadge verdict={selectedCase.verdict} />
                    )}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    <div className="lg:col-span-6">
                      <PartInspectionCanvas
                        inspection={selectedCase}
                        viewMode="annotated"
                        selectedFeatureId={selectedCase.features[0]?.id ?? null}
                        showFeatureIds={displayPrefs.showFeatureIdsOnOverlay}
                      />
                    </div>

                    <div className="lg:col-span-6 space-y-4">
                      <div className="p-4 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8]">
                        <div className="text-xs font-semibold text-[#17232D] mb-1">
                          {t.history.summaryAssessment}
                        </div>
                        <p className="text-xs text-[#455563] leading-relaxed">
                          {selectedCase.summaryReason ?? t.dashboard.kpiNotAvailable}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                        <div className="p-3 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8]">
                          <div className="text-[#647586]">{t.results.dimensionalTol}</div>
                          <div className="font-mono font-semibold text-[#17232D] mt-0.5 tabular-nums">
                            {selectedCase.dimensionalToleranceMm !== null
                              ? `±${selectedCase.dimensionalToleranceMm.toFixed(2)} mm`
                              : '—'}
                          </div>
                        </div>
                        <div className="p-3 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8]">
                          <div className="text-[#647586]">{t.history.baseUncertainty}</div>
                          <div className="font-mono font-semibold text-[#17232D] mt-0.5 tabular-nums">
                            {selectedCase.baseUncertaintyMm !== null
                              ? `±${selectedCase.baseUncertaintyMm.toFixed(3)} mm`
                              : '—'}
                          </div>
                        </div>
                        <div className="p-3 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8]">
                          <div className="text-[#647586]">{t.history.evaluatedFeatures}</div>
                          <div className="font-mono font-semibold text-[#17232D] mt-0.5 tabular-nums">
                            {selectedCase.features.length}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </motion.div>
  );
}
