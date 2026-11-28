import { motion } from 'motion/react';
import { Download, FileJson, Printer } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PartInspectionCanvas } from '../components/PartInspectionCanvas';
import { FeatureStatusChip, VerdictBadge } from '../components/StatusBadge';
import {
  buildCsvReport,
  buildJsonReport,
  triggerBlobDownload,
} from '../lib/exportUtils';
import { SPRING_TRANSITION } from '../lib/motion';

export function ReportsPage() {
  const { t, activeCase, activeCaseId, setActiveCaseId, allCases } = useApp();

  const handleExportCsv = () => {
    const csv = buildCsvReport(activeCase);
    triggerBlobDownload(
      csv,
      `${activeCase.id}_demo_report.csv`,
      'text/csv;charset=utf-8;',
    );
  };

  const handleExportJson = () => {
    const json = buildJsonReport(activeCase);
    triggerBlobDownload(
      json,
      `${activeCase.id}_demo_report.json`,
      'application/json;charset=utf-8;',
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_TRANSITION}
      className="space-y-6"
    >
      {/* Toolbar */}
      <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-[#087E8B] font-semibold">
            DEMO REPORT OUTPUT · GENERATED LOCALLY FROM SAMPLE DATA
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D] mt-1">
            {t.inspection.reportsTitle}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Select inspection report"
            value={activeCaseId}
            onChange={(e) => setActiveCaseId(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] text-xs font-medium text-[#17232D]"
          >
            {Object.values(allCases).map((c) => (
              <option key={c.id} value={c.id}>
                {c.id} — {c.partName}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.inspection.exportCsv}</span>
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] text-xs font-semibold text-[#17232D] hover:bg-[#E9EFF2]"
          >
            <FileJson className="w-3.5 h-3.5 text-[#087E8B]" />
            <span>{t.inspection.exportJson}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] text-xs font-semibold text-[#17232D] hover:bg-[#E9EFF2]"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{t.inspection.printReport}</span>
          </button>
        </div>
      </div>

      {/* Print-Friendly Summary Sheet */}
      <div className="p-6 sm:p-8 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#DCE3E8]">
          <div>
            <div className="text-xs font-mono text-[#647586]">
              PRODUCT QUALITY CHECK · ILLUSTRATIVE DEMO SUMMARY
            </div>
            <h2 className="font-display text-xl font-bold text-[#17232D] mt-1">
              {activeCase.partName} ({activeCase.id})
            </h2>
            <div className="text-xs text-[#647586] mt-1">
              Drawing: {activeCase.drawingCode ?? 'Drawing-Free'} · Timestamp:{' '}
              {activeCase.timestamp} · Mode: {activeCase.mode}
            </div>
          </div>
          <VerdictBadge verdict={activeCase.verdict} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5">
            <PartInspectionCanvas
              inspection={activeCase}
              viewMode="annotated"
              selectedFeatureId={null}
            />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="p-4 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8] text-xs text-[#455563] leading-relaxed">
              <div className="font-semibold text-[#17232D] mb-1">
                Summary Assessment
              </div>
              {activeCase.summaryReason}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-lg border border-[#DCE3E8]">
                <div className="text-[#647586]">Dimensional Tol</div>
                <div className="font-mono font-semibold text-[#17232D] mt-0.5 tabular-nums">
                  ±{activeCase.dimensionalToleranceMm.toFixed(2)} mm
                </div>
              </div>
              <div className="p-3 rounded-lg border border-[#DCE3E8]">
                <div className="text-[#647586]">Base Uncertainty</div>
                <div className="font-mono font-semibold text-[#17232D] mt-0.5 tabular-nums">
                  ±{activeCase.baseUncertaintyMm.toFixed(3)} mm
                </div>
              </div>
              <div className="p-3 rounded-lg border border-[#DCE3E8]">
                <div className="text-[#647586]">Alignment Transform</div>
                <div className="font-mono font-semibold text-[#17232D] mt-0.5 tabular-nums">
                  {activeCase.alignmentMetrics.rotationDeg}° (
                  {activeCase.alignmentMetrics.scaleFactor}×)
                </div>
              </div>
              <div className="p-3 rounded-lg border border-[#DCE3E8]">
                <div className="text-[#647586]">Outline Overlap</div>
                <div className="font-mono font-semibold text-[#087E8B] mt-0.5 tabular-nums">
                  {activeCase.alignmentMetrics.outlineOverlapPct}%
                </div>
              </div>
              <div className="p-3 rounded-lg border border-[#DCE3E8]">
                <div className="text-[#647586]">Hole Agreement</div>
                <div className="font-mono font-semibold text-[#17232D] mt-0.5 tabular-nums">
                  {activeCase.alignmentMetrics.holeAgreementPct}%
                </div>
              </div>
              <div className="p-3 rounded-lg border border-[#DCE3E8]">
                <div className="text-[#647586]">Pixel Scale</div>
                <div className="font-mono font-semibold text-[#17232D] mt-0.5 tabular-nums">
                  {activeCase.pixelSizeMm.toFixed(3)} mm/px
                </div>
              </div>
            </div>

            {activeCase.warnings.length > 0 && (
              <div className="space-y-1.5 text-xs">
                <div className="font-semibold text-[#17232D]">
                  Warnings &amp; Unknown Features
                </div>
                {activeCase.warnings.map((w, i) => (
                  <div
                    key={i}
                    className="px-3 py-2 rounded bg-[#DC5454]/8 border border-[#DC5454]/25 text-[#17232D]"
                  >
                    {w}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Feature-level table */}
        <div className="overflow-x-auto pt-2">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#DCE3E8] text-[#647586]">
                <th className="py-2 pr-3 font-medium">ID</th>
                <th className="py-2 pr-3 font-medium">Feature</th>
                <th className="py-2 pr-3 font-medium text-right">Nominal</th>
                <th className="py-2 pr-3 font-medium text-right">Measured</th>
                <th className="py-2 pr-3 font-medium text-right">Deviation</th>
                <th className="py-2 pr-3 font-medium text-right">Uncertainty</th>
                <th className="py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9EFF2]">
              {activeCase.features.map((f) => (
                <tr key={f.id}>
                  <td className="py-2.5 pr-3 font-mono font-semibold text-[#17232D]">
                    {f.id}
                  </td>
                  <td className="py-2.5 pr-3 text-[#17232D]">{f.label}</td>
                  <td className="py-2.5 pr-3 text-right font-mono tabular-nums">
                    {f.nominalMm !== null ? `${f.nominalMm.toFixed(2)} mm` : '—'}
                  </td>
                  <td className="py-2.5 pr-3 text-right font-mono tabular-nums">
                    {f.measuredMm !== null ? `${f.measuredMm.toFixed(2)} mm` : '—'}
                  </td>
                  <td className="py-2.5 pr-3 text-right font-mono tabular-nums">
                    {f.deviationMm !== null
                      ? `${f.deviationMm >= 0 ? '+' : ''}${f.deviationMm.toFixed(3)} mm`
                      : '—'}
                  </td>
                  <td className="py-2.5 pr-3 text-right font-mono tabular-nums">
                    ±{f.uncertaintyMm.toFixed(3)} mm
                  </td>
                  <td className="py-2.5">
                    <FeatureStatusChip status={f.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
