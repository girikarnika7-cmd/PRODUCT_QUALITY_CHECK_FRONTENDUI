import { motion } from 'motion/react';
import {
  Area,
  AreaChart,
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
import {
  ANALYTICS_TREND_DATA,
  DEFECT_CATEGORY_DATA,
  DEVIATION_HISTOGRAM_DATA,
} from '../data/mockInspections';
import { SPRING_TRANSITION } from '../lib/motion';

const VERDICT_SERIES = [
  { name: 'PERFECT', value: 126, color: '#16A36A' },
  { name: 'NOT CONFIRMED', value: 23, color: '#E5A12A' },
  { name: 'MISMATCH', value: 13, color: '#DC5454' },
];

const FEATURE_STATUS_DIST = [
  { status: 'OK', count: 612, color: '#16A36A' },
  { status: 'DETECTED', count: 48, color: '#A3B832' },
  { status: 'DEVIATES', count: 19, color: '#DC5454' },
  { status: 'MISSING', count: 7, color: '#C0448A' },
  { status: 'NOT MEASURED', count: 84, color: '#8495A5' },
];

export function AnalysisPage() {
  const { t } = useApp();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_TRANSITION}
      className="space-y-6"
    >
      <div>
        <div className="text-xs font-mono text-[#087E8B] font-semibold">
          SAMPLE ANALYTICS · ILLUSTRATIVE DATA ONLY
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D] mt-1">
          {t.inspection.analysisTitle}
        </h1>
        <p className="text-sm text-[#455563] mt-1">
          Interactive Recharts visualisations summarising sample dimensional deviations, feature statuses, and guard-band outcomes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 1. Inspection Volume Trend */}
        <div className="lg:col-span-8 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <h2 className="text-sm font-semibold text-[#17232D]">
            Inspection Volume Trend (Sample Batch)
          </h2>
          <p className="text-xs text-[#647586] mb-4">
            Daily counts across PERFECT, NOT CONFIRMED, and MISMATCH verdicts
          </p>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ANALYTICS_TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9EFF2" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#647586' }} />
                <YAxis tick={{ fontSize: 12, fill: '#647586' }} />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="perfect"
                  name="PERFECT"
                  stroke="#16A36A"
                  fill="#16A36A"
                  fillOpacity={0.18}
                />
                <Area
                  type="monotone"
                  dataKey="notConfirmed"
                  name="NOT CONFIRMED"
                  stroke="#E5A12A"
                  fill="#E5A12A"
                  fillOpacity={0.18}
                />
                <Area
                  type="monotone"
                  dataKey="mismatch"
                  name="MISMATCH"
                  stroke="#DC5454"
                  fill="#DC5454"
                  fillOpacity={0.18}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. Verdict Distribution */}
        <div className="lg:col-span-4 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <h2 className="text-sm font-semibold text-[#17232D]">
            Overall Verdict Split
          </h2>
          <p className="text-xs text-[#647586] mb-2">
            162 sample inspection records
          </p>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={VERDICT_SERIES}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={52}
                  outerRadius={82}
                  paddingAngle={3}
                >
                  {VERDICT_SERIES.map((e) => (
                    <Cell key={e.name} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. Feature Status Distribution */}
        <div className="lg:col-span-6 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <h2 className="text-sm font-semibold text-[#17232D]">
            Feature Status Distribution (Sample)
          </h2>
          <p className="text-xs text-[#647586] mb-4">
            Counts across OK, DETECTED, DEVIATES, MISSING, and NOT MEASURED
          </p>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={FEATURE_STATUS_DIST}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9EFF2" />
                <XAxis dataKey="status" tick={{ fontSize: 11, fill: '#647586' }} />
                <YAxis tick={{ fontSize: 11, fill: '#647586' }} />
                <Tooltip />
                <Bar dataKey="count" name="Feature Count">
                  {FEATURE_STATUS_DIST.map((item) => (
                    <Cell key={item.status} fill={item.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 4. Dimensional Deviation Histogram */}
        <div className="lg:col-span-6 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <h2 className="text-sm font-semibold text-[#17232D]">
            Dimensional Deviation Distribution (mm)
          </h2>
          <p className="text-xs text-[#647586] mb-4">
            Most sample measurements cluster within ±0.05 mm of nominal
          </p>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DEVIATION_HISTOGRAM_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9EFF2" />
                <XAxis dataKey="bucket" tick={{ fontSize: 10, fill: '#647586' }} />
                <YAxis tick={{ fontSize: 11, fill: '#647586' }} />
                <Tooltip />
                <Bar dataKey="count" name="Measured Features" fill="#087E8B" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 5. Common Sample Defect Categories & Tolerance Analysis */}
        <div className="lg:col-span-7 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
          <h2 className="text-sm font-semibold text-[#17232D]">
            Common Sample Defect &amp; Advisory Categories
          </h2>
          <p className="text-xs text-[#647586] mb-4">
            Breakdown of sample alerts across soft hole walls, guard-band limits, and missing/unknown geometry
          </p>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DEFECT_CATEGORY_DATA} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E9EFF2" />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#647586' }} />
                <YAxis
                  type="category"
                  dataKey="category"
                  width={150}
                  tick={{ fontSize: 11, fill: '#17232D' }}
                />
                <Tooltip />
                <Bar dataKey="count" name="Occurrences" fill="#3985D6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-4">
          <h2 className="text-sm font-semibold text-[#17232D]">
            Tolerance &amp; Guard-Band Analysis (Sample)
          </h2>

          <div className="p-3.5 rounded-lg bg-[#17232D] border border-[#2C3C4A] relative overflow-hidden">
            <div className="text-[10px] font-mono text-[#35D0BE] mb-2">
              SHARP WALL (±0.038 mm) VS SOFT WALL (±0.118 mm)
            </div>
            <svg viewBox="0 0 320 76" className="w-full h-auto">
              {/* Sharp wall bar */}
              <text x="4" y="18" fill="#DCE3E8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                SHARP
              </text>
              <rect x="60" y="10" width="240" height="12" rx="2" fill="#233340" />
              <rect x="86" y="10" width="188" height="12" fill="#16A36A" opacity="0.85" />
              <rect x="68" y="10" width="18" height="12" fill="#A3B832" />
              <rect x="274" y="10" width="18" height="12" fill="#A3B832" />

              {/* Soft wall bar */}
              <text x="4" y="46" fill="#DCE3E8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                SOFT
              </text>
              <rect x="60" y="38" width="240" height="12" rx="2" fill="#233340" />
              <rect x="132" y="38" width="96" height="12" fill="#16A36A" opacity="0.85" />
              <rect x="68" y="38" width="64" height="12" fill="#A3B832" />
              <rect x="228" y="38" width="64" height="12" fill="#A3B832" />

              <line x1="180" y1="4" x2="180" y2="56" stroke="#35D0BE" strokeWidth="1" strokeDasharray="2 2" />
              <text x="180" y="68" textAnchor="middle" fill="#8495A5" fontSize="8" fontFamily="JetBrains Mono, monospace">
                NOMINAL 0.00 · GUARD BAND WIDENS ON EDGE GLARE
              </text>
            </svg>
          </div>

          <div className="space-y-3 text-xs text-[#455563]">
            <div className="p-3 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8]">
              <div className="font-semibold text-[#17232D]">
                Nominal ±0.15 mm Guard-Band Margin
              </div>
              <p className="mt-1">
                With illustrative base uncertainty ±0.038 mm, measurements inside ±0.112 mm confirm OK; measurements between 0.112 mm and 0.188 mm flag NOT CONFIRMED.
              </p>
            </div>
            <div className="p-3 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8]">
              <div className="font-semibold text-[#17232D]">
                Soft Wall Impact
              </div>
              <p className="mt-1">
                9 sample features exhibited wider edge walls than sharp reference holes in the same photograph, automatically widening diameter uncertainty.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
