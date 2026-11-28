import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpDown, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VerdictBadge } from '../components/StatusBadge';
import { SPRING_TRANSITION } from '../lib/motion';
import type { InspectionMode, OverallVerdict } from '../types/inspection';

export function InspectionHistoryPage() {
  const { t, history, setActiveCaseId } = useApp();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [verdictFilter, setVerdictFilter] = useState<'ALL' | OverallVerdict>('ALL');
  const [modeFilter, setModeFilter] = useState<'ALL' | InspectionMode>('ALL');
  const [sortNewestFirst, setSortNewestFirst] = useState(true);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = history.filter((r) => {
      if (verdictFilter !== 'ALL' && r.verdict !== verdictFilter) return false;
      if (modeFilter !== 'ALL' && r.mode !== modeFilter) return false;
      if (
        q &&
        !r.caseId.toLowerCase().includes(q) &&
        !r.partName.toLowerCase().includes(q) &&
        !r.drawingCode.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) =>
      sortNewestFirst
        ? b.timestamp.localeCompare(a.timestamp)
        : a.timestamp.localeCompare(b.timestamp),
    );
  }, [history, search, verdictFilter, modeFilter, sortNewestFirst]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_TRANSITION}
      className="space-y-6"
    >
      <div>
        <div className="text-xs font-mono text-[#087E8B] font-semibold">
          DEMO DATA · SAMPLE HISTORY LOG
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D] mt-1">
          {t.inspection.historyTitle}
        </h1>
      </div>

      {/* Filters */}
      <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#647586] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID, part, or drawing..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#F2F5F7] text-xs text-[#17232D]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by mode"
            value={modeFilter}
            onChange={(e) => setModeFilter(e.target.value as 'ALL' | InspectionMode)}
            className="px-2.5 py-2 rounded-lg border border-[#DCE3E8] bg-[#F2F5F7] text-xs font-medium text-[#17232D]"
          >
            <option value="ALL">All Modes</option>
            <option value="drawing-based">Drawing-Based</option>
            <option value="drawing-free">Drawing-Free</option>
          </select>

          <select
            aria-label="Filter by verdict"
            value={verdictFilter}
            onChange={(e) =>
              setVerdictFilter(e.target.value as 'ALL' | OverallVerdict)
            }
            className="px-2.5 py-2 rounded-lg border border-[#DCE3E8] bg-[#F2F5F7] text-xs font-medium text-[#17232D]"
          >
            <option value="ALL">All Verdicts</option>
            <option value="PERFECT">PERFECT</option>
            <option value="NOT CONFIRMED">NOT CONFIRMED</option>
            <option value="MISMATCH">MISMATCH</option>
            <option value="UNKNOWN PART">UNKNOWN PART</option>
          </select>

          <button
            type="button"
            onClick={() => setSortNewestFirst((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] text-xs font-medium text-[#17232D] hover:bg-[#E9EFF2]"
          >
            <ArrowUpDown className="w-3.5 h-3.5" />
            <span>{sortNewestFirst ? 'Newest First' : 'Oldest First'}</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#DCE3E8] text-[#647586]">
              <th className="py-2.5 pr-4 font-medium">Inspection ID</th>
              <th className="py-2.5 pr-4 font-medium">Part &amp; Drawing</th>
              <th className="py-2.5 pr-4 font-medium">Timestamp (Demo)</th>
              <th className="py-2.5 pr-4 font-medium">Mode</th>
              <th className="py-2.5 pr-4 font-medium text-right">Features</th>
              <th className="py-2.5 pr-4 font-medium">Status Summary</th>
              <th className="py-2.5 pr-4 font-medium">Verdict</th>
              <th className="py-2.5 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E9EFF2]">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-[#F2F5F7]">
                <td className="py-3 pr-4 font-mono font-semibold text-[#17232D]">
                  {row.caseId}
                </td>
                <td className="py-3 pr-4">
                  <div className="font-medium text-[#17232D]">{row.partName}</div>
                  <div className="text-[11px] font-mono text-[#647586]">
                    {row.drawingCode}
                  </div>
                </td>
                <td className="py-3 pr-4 font-mono tabular-nums text-[#647586]">
                  {row.timestamp}
                </td>
                <td className="py-3 pr-4 text-[#455563]">
                  {row.mode === 'drawing-based' ? 'Drawing-based' : 'Drawing-free'}
                </td>
                <td className="py-3 pr-4 text-right font-mono tabular-nums text-[#17232D]">
                  {row.featureCount}
                </td>
                <td className="py-3 pr-4 text-[#455563]">
                  {row.okCount} OK · {row.issueCount} Attention
                </td>
                <td className="py-3 pr-4">
                  <VerdictBadge verdict={row.verdict} />
                </td>
                <td className="py-3 text-right">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCaseId(row.caseId);
                      navigate('/app/results');
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-[#087E8B] hover:underline"
                  >
                    <span>Open Result</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {rows.length === 0 && (
          <div className="py-8 text-center text-xs text-[#647586]">
            No inspection history records match your filters.
          </div>
        )}
      </div>
    </motion.div>
  );
}
