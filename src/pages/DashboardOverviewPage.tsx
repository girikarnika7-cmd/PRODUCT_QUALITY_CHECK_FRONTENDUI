import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  Camera,
  FileSpreadsheet,
  Layers,
  Ruler,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ANALYTICS_TREND_DATA } from '../data/mockInspections';
import { VerdictBadge } from '../components/StatusBadge';
import { SPRING_TRANSITION } from '../lib/motion';

const VERDICT_DIST = [
  { name: 'PERFECT', value: 126, color: '#16A36A' },
  { name: 'NOT CONFIRMED', value: 23, color: '#E5A12A' },
  { name: 'MISMATCH', value: 13, color: '#DC5454' },
];

export function DashboardOverviewPage() {
  const { t, profile, history, setActiveCaseId } = useApp();
  const navigate = useNavigate();

  const kpis = [
    { label: t.dashboard.totalInspections, value: '162', note: 'Sample dataset' },
    { label: t.dashboard.perfectResults, value: '126', note: 'Within ± tol' },
    {
      label: t.dashboard.notConfirmedResults,
      value: '23',
      note: 'Guard-band review',
    },
    {
      label: t.dashboard.mismatchResults,
      value: '13',
      note: 'Deviates / Missing',
    },
    { label: t.dashboard.passRate, value: '77.8%', note: 'Sample rate only' },
  ];

  const openCase = (caseId: string) => {
    setActiveCaseId(caseId);
    navigate('/app/results');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_TRANSITION}
      className="space-y-6"
    >
      {/* Header & Quick Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-[#087E8B] font-semibold">
            {t.dashboard.demoNotice}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D] mt-1">
            {t.dashboard.welcomeTitle}
          </h1>
          <p className="text-sm text-[#455563] mt-1">
            Signed in as {profile.fullName} · {profile.companyName}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/app/new?mode=drawing-based"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#087E8B] text-white hover:bg-[#066875] transition-colors whitespace-nowrap shrink-0"
          >
            <Layers className="w-4 h-4" />
            <span>{t.dashboard.startDrawingBased}</span>
          </Link>
          <Link
            to="/app/new?mode=drawing-free"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border border-[#DCE3E8] bg-[#FFFFFF] text-[#17232D] hover:bg-[#E9EFF2] transition-colors whitespace-nowrap shrink-0"
          >
            <Ruler className="w-4 h-4 text-[#087E8B]" />
            <span>{t.dashboard.startDrawingFree}</span>
          </Link>
          <Link
            to="/app/camera"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-[#DCE3E8] bg-[#FFFFFF] text-[#455563] hover:bg-[#E9EFF2] transition-colors whitespace-nowrap shrink-0"
          >
            <Camera className="w-4 h-4" />
            <span>Camera Sim</span>
          </Link>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="p-4 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]"
          >
            <div className="text-xs font-medium text-[#647586]">{kpi.label}</div>
            <div className="text-2xl font-display font-bold text-[#17232D] tabular-nums mt-1.5">
              {kpi.value}
            </div>
            <div className="text-[11px] text-[#647586] mt-1">{kpi.note}</div>
          </div>
        ))}
      </div>

      {/* Metrology Calibration & Feature Status Strip */}
      <div className="p-4 rounded-xl bg-[#17232D] border border-[#2C3C4A] text-white relative overflow-hidden">
        <div className="absolute inset-0 precision-grid-dark opacity-70 pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 80 80" className="w-14 h-14 shrink-0">
              <circle cx="40" cy="40" r="32" fill="#465461" stroke="#35D0BE" strokeWidth="1.8" />
              <circle cx="40" cy="40" r="11" fill="#17232D" stroke="#DCE3E8" strokeWidth="1.5" />
              {[0, 60, 120, 180, 240, 300].map((d, i) => (
                <circle
                  key={d}
                  cx={40 + Math.cos((d * Math.PI) / 180) * 22}
                  cy={40 + Math.sin((d * Math.PI) / 180) * 22}
                  r="3.2"
                  fill="#17232D"
                  stroke={i === 2 ? '#DC5454' : i === 5 ? '#C0448A' : '#16A36A'}
                  strokeWidth="1.4"
                />
              ))}
            </svg>
            <div>
              <div className="text-[11px] font-mono text-[#35D0BE] font-semibold">
                ACTIVE CALIBRATION BASELINE · DWG-FLG-140-A
              </div>
              <div className="text-xs text-[#DCE3E8] mt-0.5">
                Top-down optical rig calibrated at 0.042 mm/px · Guard-band uncertainty ±0.038 mm
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 text-[#16A36A]">
              <span className="w-2 h-2 rounded-full bg-[#16A36A]" /> 612 OK
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#A3B832]">
              <span className="w-2 h-2 rounded-full bg-[#A3B832]" /> 48 DETECTED
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#DC5454]">
              <span className="w-2 h-2 rounded-full bg-[#DC5454]" /> 19 DEVIATES
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#C0448A]">
              <span className="w-2 h-2 rounded-full bg-[#C0448A]" /> 7 MISSING
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#B8C2CC]">
              <span className="w-2 h-2 rounded-full bg-[#8495A5]" /> 84 NOT MEASURED
            </span>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[#17232D]">
                7-Day Sample Inspection Trend
              </h2>
              <p className="text-xs text-[#647586]">
                Illustrative batch volume by overall verdict
              </p>
            </div>
            <Link
              to="/app/analysis"
              className="text-xs font-semibold text-[#087E8B] hover:underline"
            >
              Open Analysis
            </Link>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ANALYTICS_TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9EFF2" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#647586' }} />
                <YAxis tick={{ fontSize: 12, fill: '#647586' }} />
                <Tooltip />
                <Bar dataKey="perfect" name="PERFECT" stackId="a" fill="#16A36A" />
                <Bar
                  dataKey="notConfirmed"
                  name="NOT CONFIRMED"
                  stackId="a"
                  fill="#E5A12A"
                />
                <Bar
                  dataKey="mismatch"
                  name="MISMATCH"
                  stackId="a"
                  fill="#DC5454"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#17232D]">
              Verdict Distribution (Sample)
            </h2>
            <p className="text-xs text-[#647586]">
              162 simulated batch evaluations
            </p>
          </div>
          <div className="h-[190px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={VERDICT_DIST}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={76}
                  paddingAngle={3}
                >
                  {VERDICT_DIST.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 text-xs">
            {VERDICT_DIST.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#455563]">
                  <span
                    className="w-2.5 h-2.5 rounded-sm inline-block"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.name}
                </span>
                <span className="font-mono tabular-nums font-medium text-[#17232D]">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity & Recent Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-[#17232D]">
              {t.dashboard.recentActivity}
            </h2>
            <Link
              to="/app/history"
              className="text-xs font-semibold text-[#087E8B] hover:underline"
            >
              View All History
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#DCE3E8] text-[#647586]">
                  <th className="py-2.5 pr-3 font-medium">ID</th>
                  <th className="py-2.5 pr-3 font-medium">Part</th>
                  <th className="py-2.5 pr-3 font-medium">Mode</th>
                  <th className="py-2.5 pr-3 font-medium">Verdict</th>
                  <th className="py-2.5 text-right font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9EFF2]">
                {history.map((row) => (
                  <tr key={row.id} className="hover:bg-[#F2F5F7]">
                    <td className="py-3 pr-3 font-mono tabular-nums text-[#17232D]">
                      {row.caseId}
                    </td>
                    <td className="py-3 pr-3 font-medium text-[#17232D]">
                      <div>{row.partName}</div>
                      <div className="text-[11px] text-[#647586]">
                        {row.drawingCode} · {row.timestamp}
                      </div>
                    </td>
                    <td className="py-3 pr-3 text-[#455563]">
                      {row.mode === 'drawing-based'
                        ? 'Drawing-based'
                        : 'Drawing-free'}
                    </td>
                    <td className="py-3 pr-3">
                      <VerdictBadge verdict={row.verdict} />
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => openCase(row.caseId)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#087E8B] hover:underline"
                      >
                        <span>Inspect</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-4 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#17232D] mb-4">
              {t.dashboard.recentReports}
            </h2>
            <div className="space-y-2.5">
              {history.slice(0, 3).map((row) => (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => {
                    setActiveCaseId(row.caseId);
                    navigate('/app/reports');
                  }}
                  className="w-full text-left p-3 rounded-lg border border-[#DCE3E8] hover:border-[#087E8B] hover:bg-[#F2F5F7] transition-colors flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#17232D] truncate">
                      {row.caseId} · {row.partName}
                    </div>
                    <div className="text-[11px] text-[#647586] mt-0.5">
                      CSV · JSON · Annotated Summary (Demo)
                    </div>
                  </div>
                  <FileSpreadsheet className="w-4 h-4 text-[#087E8B] shrink-0" />
                </button>
              ))}
            </div>
          </div>

          <Link
            to="/app/reports"
            className="mt-4 inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-[#DCE3E8] text-xs font-semibold text-[#17232D] hover:bg-[#E9EFF2] transition-colors"
          >
            <span>Open Report Centre</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
