import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { FeatureStatusChip, VerdictBadge } from '../StatusBadge';
import { HARDWARE_MODEL_SPECS } from '../three/hardwareSpecs';
import { POINT_TO_POINT_SPRING, FAST_SPRING } from '../../lib/motion';
import type { FeatureStatus } from '../../types/inspection';
import { useApp } from '../../context/AppContext';
import { getStatusLabel } from '../../i18n/localizedData';

interface ScanTarget {
  id: string;
  x: number;
  y: number;
  r: number;
  label: string;
  dim: string;
  status: FeatureStatus;
}

const STATUS_COLOR: Record<FeatureStatus, string> = {
  OK: '#16A36A',
  DETECTED: '#A3B832',
  DEVIATES: '#DC5454',
  MISSING: '#C0448A',
  'NOT MEASURED': '#8495A5',
};

const FLANGE_TARGETS: ScanTarget[] = [
  { id: 'RIM', x: 200, y: 165, r: 86, label: 'OUTER BOUNDARY + NOTCH', dim: 'Circular rim + indexing notch', status: 'OK' },
  { id: 'BORE', x: 200, y: 165, r: 22, label: 'CENTRAL BORE', dim: 'Through-bore concentric datum', status: 'OK' },
  { id: 'H1-H6', x: 148, y: 112, r: 10, label: 'CLUSTER 1 HOLES (H1–H6)', dim: 'Bolt-circle pitch verified (demo)', status: 'OK' },
  { id: 'H11', x: 266, y: 152, r: 10, label: 'TAPPED HOLE H11 (SOFT WALL)', dim: 'Soft chamfer edge · uncertainty widened', status: 'DETECTED' },
  { id: 'H14', x: 245, y: 214, r: 12, label: 'HOLE H14 (OVERSIZE)', dim: 'Exceeds demo deviation band', status: 'DEVIATES' },
  { id: 'H18', x: 142, y: 208, r: 10, label: 'HOLE H18 (OCCLUDED)', dim: 'Not detected at coordinate', status: 'MISSING' },
  { id: 'RING-1', x: 200, y: 165, r: 62, label: 'CONCENTRIC STEPPED RING', dim: 'Hidden under flange shoulder', status: 'NOT MEASURED' },
];

export function InspectionScanDemo() {
  const { t, language } = useApp();
  const [phase, setPhase] = useState(0); // 0..8
  const [activeIndex, setActiveIndex] = useState(0);

  const spec = HARDWARE_MODEL_SPECS['model-a'];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setPhase((prev) => {
        const next = (prev + 1) % (FLANGE_TARGETS.length + 2);
        if (next >= 1 && next <= FLANGE_TARGETS.length) {
          setActiveIndex(next - 1);
        }
        return next;
      });
    }, 1050);
    return () => window.clearInterval(interval);
  }, []);

  const sweepY = phase === 0 ? 32 : phase >= FLANGE_TARGETS.length + 1 ? 298 : 48 + phase * 32;
  const activeTarget = FLANGE_TARGETS[activeIndex % FLANGE_TARGETS.length];
  const revealedCount = Math.min(phase, FLANGE_TARGETS.length);
  const scanComplete = phase >= FLANGE_TARGETS.length;
  const scaleCoord = 39;

  return (
    <div className="rounded-xl border border-[#DCE3E8] bg-[#FFFFFF] overflow-hidden">
      <div className="px-5 py-3 bg-[#F8FAFB] border-b border-[#DCE3E8] flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-mono font-semibold text-[#087E8B]">
          {t.scanDemo.bannerLeft}
        </span>
        <span className="text-[11px] font-mono text-[#647586]">
          {t.scanDemo.bannerRight}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 relative bg-[#17232D] min-h-[410px] flex flex-col justify-between p-5 overflow-hidden">
          <div
            className="absolute inset-0 precision-grid-dark pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-20 flex items-center justify-between gap-2">
            <div className="text-[11px] font-mono text-[#35D0BE] font-semibold">
              {t.scanDemo.viewportHeader}
            </div>
            <button
              type="button"
              onClick={() => {
                setPhase(0);
                setActiveIndex(0);
              }}
              aria-label={t.scanDemo.replay}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#364959] bg-[#17232D]/90 text-[11px] font-medium text-[#DCE3E8] hover:bg-[#233340] transition-colors"
            >
              <RotateCcw className="w-3 h-3" /> {t.scanDemo.replay}
            </button>
          </div>

          <svg viewBox="0 0 420 330" className="w-full max-w-[430px] mx-auto h-auto relative z-10">
            <defs>
              <linearGradient id="laserGlowGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#35D0BE" stopOpacity="0" />
                <stop offset="50%" stopColor="#35D0BE" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#35D0BE" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="scanMetalPart" cx="42%" cy="38%" r="68%">
                <stop offset="0%" stopColor="#CFD9E3" />
                <stop offset="55%" stopColor="#8B9AA9" />
                <stop offset="100%" stopColor="#4A5866" />
              </radialGradient>
            </defs>

            <rect x="42" y="32" width="316" height="266" rx="8" fill="#0F171E" stroke="#283C4B" strokeWidth="1.5" />

            <g transform="translate(200, 165)">
              <circle
                cx="0"
                cy="0"
                r="86"
                fill="url(#scanMetalPart)"
                stroke={phase >= 1 ? '#16A36A' : '#94A3B3'}
                strokeWidth="2.2"
              />
              <path d="M -88 18 L -69 12 A 68 68 0 0 1 -64 50 L -78 58 Z" fill="#0F171E" stroke="#35D0BE" strokeWidth="1.5" />
              <circle cx="0" cy="0" r="62" fill="#293542" stroke={phase >= 7 ? '#8495A5' : '#8AB4F8'} strokeWidth="1.8" strokeDasharray="6 4" />
              <circle cx="0" cy="0" r="42" fill="url(#scanMetalPart)" stroke="#94A3B3" strokeWidth="1.4" />
              <circle cx="0" cy="0" r="22" fill="#0F171E" stroke={phase >= 2 ? '#16A36A' : '#DCE3E8'} strokeWidth="2.4" />
              {spec.holes.map((h, idx) => {
                const status: FeatureStatus =
                  idx === 10
                    ? 'DETECTED'
                    : idx === 13
                      ? 'DEVIATES'
                      : idx === 17
                        ? 'MISSING'
                        : 'OK';
                const revealed =
                  idx < 6
                    ? phase >= 3
                    : idx === 10
                      ? phase >= 4
                      : idx === 13
                        ? phase >= 5
                        : idx === 17
                          ? phase >= 6
                          : phase >= 3;
                return (
                  <circle
                    key={h.id}
                    cx={h.x * scaleCoord}
                    cy={h.z * scaleCoord}
                    r={h.radius * scaleCoord}
                    fill={status === 'MISSING' ? 'rgba(192,68,138,0.18)' : '#0F171E'}
                    stroke={revealed ? STATUS_COLOR[status] : '#DCE3E8'}
                    strokeWidth={revealed ? '2' : '1.2'}
                    strokeDasharray={status === 'MISSING' ? '3 2' : undefined}
                  />
                );
              })}
            </g>

            {/* Point-to-point spring probe tether & reticle */}
            <motion.line
              x1={200}
              y1={165}
              initial={false}
              animate={{ x2: activeTarget.x, y2: activeTarget.y }}
              transition={POINT_TO_POINT_SPRING}
              stroke="#35D0BE"
              strokeWidth="1.4"
              strokeDasharray="4 3"
              opacity="0.82"
            />
            <motion.g
              initial={false}
              animate={{ x: activeTarget.x, y: activeTarget.y }}
              transition={POINT_TO_POINT_SPRING}
            >
              <circle
                cx="0"
                cy="0"
                r={Math.min(28, activeTarget.r + 6)}
                fill="none"
                stroke="#35D0BE"
                strokeWidth="2"
              />
              <line x1="-15" y1="0" x2="-5" y2="0" stroke="#35D0BE" strokeWidth="1.5" />
              <line x1="5" y1="0" x2="15" y2="0" stroke="#35D0BE" strokeWidth="1.5" />
              <line x1="0" y1="-15" x2="0" y2="-5" stroke="#35D0BE" strokeWidth="1.5" />
              <line x1="0" y1="5" x2="0" y2="15" stroke="#35D0BE" strokeWidth="1.5" />

              {phase > 0 && (
                <g transform="translate(18, -11)">
                  <rect
                    width="112"
                    height="22"
                    rx="3"
                    fill="#111B23"
                    stroke={STATUS_COLOR[activeTarget.status]}
                    strokeWidth="1.2"
                  />
                  <text
                    x="6"
                    y="14"
                    fill="#FFFFFF"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    {activeTarget.id} · {getStatusLabel(activeTarget.status, language)}
                  </text>
                </g>
              )}
            </motion.g>

            {/* Laser Beam Sweep Bar */}
            <motion.g
              initial={false}
              animate={{ y: sweepY }}
              transition={POINT_TO_POINT_SPRING}
            >
              <rect x="44" y="-14" width="312" height="28" fill="url(#laserGlowGrad)" />
              <line x1="44" y1="0" x2="356" y2="0" stroke="#35D0BE" strokeWidth="2.2" />
              <circle cx="44" cy="0" r="3" fill="#35D0BE" />
              <circle cx="356" cy="0" r="3" fill="#35D0BE" />
            </motion.g>
          </svg>

          <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#8495A5]">
            <span>{t.scanDemo.footerLeft}</span>
            <span className="text-[#35D0BE] tabular-nums">
              {t.scanDemo.footerRight}
            </span>
          </div>
        </div>

        {/* Sequential status reveal */}
        <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between bg-[#FFFFFF]">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#17232D]">
                {t.scanDemo.readoutsHeader}
              </span>
              <span className="text-[11px] font-mono text-[#647586] tabular-nums">
                {revealedCount}/{FLANGE_TARGETS.length} {t.scanDemo.checkedSuffix}
              </span>
            </div>

            <div className="space-y-1.5">
              {FLANGE_TARGETS.map((item, idx) => {
                const revealed = idx < revealedCount;
                const isActive = idx === activeIndex && phase > 0;
                const trTarget = t.scanDemo.targets[idx] ?? item;
                return (
                  <motion.div
                    key={item.id}
                    initial={false}
                    animate={{
                      opacity: revealed ? 1 : 0.36,
                      x: revealed ? 0 : 8,
                    }}
                    transition={FAST_SPRING}
                    className={`flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg border ${
                      isActive
                        ? 'border-[#087E8B] bg-[#E9EFF2]'
                        : 'border-[#DCE3E8] bg-[#FFFFFF]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#17232D] truncate">
                        {trTarget.label}
                      </div>
                      <div className="text-[11px] font-mono tabular-nums text-[#647586] truncate">
                        {trTarget.dim}
                      </div>
                    </div>
                    <FeatureStatusChip status={item.status} />
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#DCE3E8] flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#455563]">
              {t.scanDemo.simulatedVerdict}
            </span>
            <motion.div
              initial={false}
              animate={{
                scale: scanComplete ? 1 : 0.94,
                opacity: scanComplete ? 1 : 0.45,
              }}
              transition={POINT_TO_POINT_SPRING}
            >
              <VerdictBadge verdict="MISMATCH" />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
