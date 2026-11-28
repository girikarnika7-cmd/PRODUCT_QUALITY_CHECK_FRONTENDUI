import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { FeatureStatusChip, VerdictBadge } from '../StatusBadge';
import { HARDWARE_MODEL_SPECS } from '../three/hardwareSpecs';
import { POINT_TO_POINT_SPRING, FAST_SPRING } from '../../lib/motion';
import type { FeatureStatus } from '../../types/inspection';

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

type ScanPartId = 'model-a' | 'model-b' | 'model-c';

const SCAN_PARTS: { id: ScanPartId; label: string }[] = [
  { id: 'model-a', label: 'Model A · 18-Hole Flange' },
  { id: 'model-b', label: 'Model B · 4-Hole Collar' },
  { id: 'model-c', label: 'Model C · Irregular Bracket' },
];

const TARGETS_BY_PART: Record<ScanPartId, ScanTarget[]> = {
  'model-a': [
    { id: 'RIM', x: 200, y: 165, r: 86, label: 'OUTER BOUNDARY + NOTCH', dim: 'Circular rim + indexing notch', status: 'OK' },
    { id: 'BORE', x: 200, y: 165, r: 22, label: 'CENTRAL BORE', dim: 'Through-bore concentric datum', status: 'OK' },
    { id: 'H1-H6', x: 148, y: 112, r: 10, label: 'CLUSTER 1 HOLES (H1–H6)', dim: 'Bolt-circle pitch verified (demo)', status: 'OK' },
    { id: 'H11', x: 266, y: 152, r: 10, label: 'TAPPED HOLE H11 (SOFT WALL)', dim: 'Soft chamfer edge · uncertainty widened', status: 'DETECTED' },
    { id: 'H14', x: 245, y: 214, r: 12, label: 'HOLE H14 (OVERSIZE)', dim: 'Exceeds demo deviation band', status: 'DEVIATES' },
    { id: 'H18', x: 142, y: 208, r: 10, label: 'HOLE H18 (OCCLUDED)', dim: 'Not detected at coordinate', status: 'MISSING' },
    { id: 'RING-1', x: 200, y: 165, r: 62, label: 'CONCENTRIC STEPPED RING', dim: 'Hidden under flange shoulder', status: 'NOT MEASURED' },
  ],
  'model-b': [
    { id: 'RIM', x: 200, y: 165, r: 78, label: 'OUTER BOUNDARY', dim: 'Compact circular outer collar', status: 'OK' },
    { id: 'NOTCH', x: 142, y: 120, r: 14, label: 'RIM INDEXING NOTCH', dim: 'Square-shouldered notch located', status: 'OK' },
    { id: 'BORE', x: 200, y: 165, r: 20, label: 'CENTRAL BORE', dim: 'Double-step collar bore', status: 'OK' },
    { id: 'H1', x: 180, y: 222, r: 11, label: 'H1 (COUNTERSUNK)', dim: 'Soft chamfer glare · guard band', status: 'DETECTED' },
    { id: 'H2', x: 218, y: 220, r: 10, label: 'H2 (OFFSET POSITION)', dim: 'Center offset beyond tol (demo)', status: 'DEVIATES' },
    { id: 'H3', x: 224, y: 110, r: 10, label: 'H3 (BOLT HOLE)', dim: 'Not detected at expected coord', status: 'MISSING' },
    { id: 'STEP', x: 200, y: 165, r: 41, label: 'CONCENTRIC COLLAR STEP', dim: 'Top-view step hidden by glare', status: 'NOT MEASURED' },
  ],
  'model-c': [
    { id: 'OUTLINE', x: 200, y: 165, r: 84, label: 'IRREGULAR OUTLINE', dim: 'Lobes + chamfered lower leg', status: 'OK' },
    { id: 'WIN-1', x: 198, y: 176, r: 28, label: 'RECTANGULAR OPENING', dim: 'Four-edge line fit complete', status: 'OK' },
    { id: 'H1', x: 158, y: 132, r: 9, label: 'UPPER HOLE H1', dim: 'Circular mounting hole verified', status: 'OK' },
    { id: 'BOSS', x: 266, y: 142, r: 12, label: 'RAISED BOSS PIN', dim: 'Shadowed edge · guard-band active', status: 'DETECTED' },
    { id: 'H2', x: 222, y: 132, r: 9, label: 'UPPER HOLE H2', dim: 'Diameter outside limit (demo)', status: 'DEVIATES' },
    { id: 'TAB', x: 146, y: 192, r: 10, label: 'LOWER LOCATING TAB', dim: 'Expected slot missing (demo)', status: 'MISSING' },
    { id: 'UNDER', x: 200, y: 176, r: 36, label: 'BACKSIDE CHAMFER', dim: 'Not visible in top-down view', status: 'NOT MEASURED' },
  ],
};

export function InspectionScanDemo() {
  const [phase, setPhase] = useState(0); // 0..8
  const [activeIndex, setActiveIndex] = useState(0);
  const [partId, setPartId] = useState<ScanPartId>('model-a');

  const targets = TARGETS_BY_PART[partId];
  const spec = HARDWARE_MODEL_SPECS[partId];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setPhase((prev) => {
        const next = (prev + 1) % (targets.length + 2);
        if (next >= 1 && next <= targets.length) {
          setActiveIndex(next - 1);
        }
        return next;
      });
    }, 1050);
    return () => window.clearInterval(interval);
  }, [targets.length]);

  const sweepY = phase === 0 ? 32 : phase >= targets.length + 1 ? 298 : 48 + phase * 32;
  const activeTarget = targets[activeIndex % targets.length];
  const revealedCount = Math.min(phase, targets.length);
  const scanComplete = phase >= targets.length;
  const scaleCoord = partId === 'model-c' ? 48 : 39;

  return (
    <div className="rounded-xl border border-[#DCE3E8] bg-[#FFFFFF] overflow-hidden">
      <div className="px-5 py-3 bg-[#F8FAFB] border-b border-[#DCE3E8] flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-mono font-semibold text-[#087E8B]">
          SCAN SIMULATION · {spec.code} · ILLUSTRATIVE DEMO DATA
        </span>
        <div className="inline-flex flex-wrap gap-1.5">
          {SCAN_PARTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setPartId(item.id);
                setPhase(0);
                setActiveIndex(0);
              }}
              className={`px-2.5 py-1 rounded text-[11px] font-medium border transition-colors ${
                partId === item.id
                  ? 'bg-[#087E8B] border-[#087E8B] text-white'
                  : 'bg-[#FFFFFF] border-[#DCE3E8] text-[#455563] hover:bg-[#E9EFF2]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 relative bg-[#17232D] min-h-[410px] flex flex-col justify-between p-5 overflow-hidden">
          <div
            className="absolute inset-0 precision-grid-dark pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-20 flex items-center justify-between gap-2">
            <div className="text-[11px] font-mono text-[#35D0BE] font-semibold">
              MACHINE-VISION LASER SWEEP · ALL 5 EXPLICIT STATUSES
            </div>
            <button
              type="button"
              onClick={() => {
                setPhase(0);
                setActiveIndex(0);
              }}
              aria-label="Replay scanning demonstration"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#364959] bg-[#17232D]/90 text-[11px] font-medium text-[#DCE3E8] hover:bg-[#233340] transition-colors"
            >
              <RotateCcw className="w-3 h-3" /> Replay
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

            {/* Procedural Machined Hardware Silhouette */}
            {partId === 'model-c' ? (
              <g transform="translate(200, 165)">
                <path
                  d="M -90 -18 A 28 28 0 0 1 -64 -48 L 64 -48 A 28 28 0 0 1 86 -18 L 70 52 Q 62 64 36 64 L -38 64 Q -54 64 -54 48 L -54 10 Q -80 5 -90 -18 Z"
                  fill="url(#scanMetalPart)"
                  stroke={phase >= 1 ? '#16A36A' : '#94A3B3'}
                  strokeWidth="2.4"
                />
                {/* Central rectangular through-window */}
                <rect
                  x="-30"
                  y="-16"
                  width="56"
                  height="52"
                  fill="#0F171E"
                  stroke={phase >= 2 ? '#16A36A' : '#35D0BE'}
                  strokeWidth="2.4"
                />
                {/* Raised boss pin */}
                <circle
                  cx="66"
                  cy="-22"
                  r="11"
                  fill="#DCE3E8"
                  stroke={phase >= 4 ? '#A3B832' : '#647586'}
                  strokeWidth="2.2"
                />
                {/* 2 Upper circular mounting holes */}
                {spec.holes.map((h, i) => (
                  <circle
                    key={h.id}
                    cx={h.x * scaleCoord}
                    cy={h.z * scaleCoord}
                    r={h.radius * scaleCoord}
                    fill="#0F171E"
                    stroke={i === 0 ? '#16A36A' : phase >= 5 ? '#DC5454' : '#94A3B3'}
                    strokeWidth="2.2"
                  />
                ))}
              </g>
            ) : partId === 'model-b' ? (
              <g transform="translate(200, 165)">
                <circle
                  cx="0"
                  cy="0"
                  r="78"
                  fill="url(#scanMetalPart)"
                  stroke={phase >= 1 ? '#16A36A' : '#94A3B3'}
                  strokeWidth="2.2"
                />
                {/* Rim notch at upper-left */}
                <path
                  d="M -78 -30 L -54 -23 L -44 -48 L -58 -62 Z"
                  fill="#0F171E"
                  stroke={phase >= 2 ? '#16A36A' : '#94A3B3'}
                  strokeWidth="2"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="41"
                  fill="#BDC8D4"
                  stroke={phase >= 7 ? '#8495A5' : '#8AB4F8'}
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="20"
                  fill="#0F171E"
                  stroke={phase >= 3 ? '#16A36A' : '#DCE3E8'}
                  strokeWidth="2.4"
                />
                {spec.holes.map((h, i) => {
                  const status: FeatureStatus =
                    i === 0 ? 'DETECTED' : i === 1 ? 'DEVIATES' : i === 2 ? 'MISSING' : 'OK';
                  return (
                    <circle
                      key={h.id}
                      cx={h.x * scaleCoord}
                      cy={h.z * scaleCoord}
                      r={h.radius * scaleCoord * 1.1}
                      fill="#0F171E"
                      stroke={phase >= i + 4 ? STATUS_COLOR[status] : '#DCE3E8'}
                      strokeWidth="2.2"
                      strokeDasharray={status === 'MISSING' ? '3 3' : undefined}
                    />
                  );
                })}
              </g>
            ) : (
              <g transform="translate(200, 165)">
                <circle
                  cx="0"
                  cy="0"
                  r="86"
                  fill="url(#scanMetalPart)"
                  stroke={phase >= 1 ? '#16A36A' : '#94A3B3'}
                  strokeWidth="2.2"
                />
                {/* Wide indexing notch */}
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
            )}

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
                    {activeTarget.id} · {activeTarget.status}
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
            <span>OUTLINE · HOLES · NOTCHES · OPENINGS · RINGS</span>
            <span className="text-[#35D0BE] tabular-nums">
              DEMO GUARD-BAND SIMULATION
            </span>
          </div>
        </div>

        {/* Sequential status reveal showing ALL 5 explicit statuses */}
        <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between bg-[#FFFFFF]">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#17232D]">
                Feature Inspection Readouts (Demo)
              </span>
              <span className="text-[11px] font-mono text-[#647586] tabular-nums">
                {revealedCount}/{targets.length} checked
              </span>
            </div>

            <div className="space-y-1.5">
              {targets.map((item, idx) => {
                const revealed = idx < revealedCount;
                const isActive = idx === activeIndex && phase > 0;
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
                        {item.label}
                      </div>
                      <div className="text-[11px] font-mono tabular-nums text-[#647586] truncate">
                        {item.dim}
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
              Simulated Verdict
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
