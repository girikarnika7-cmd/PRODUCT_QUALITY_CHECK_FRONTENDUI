import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { HARDWARE_MODEL_SPECS } from '../three/hardwareSpecs';
import { POINT_TO_POINT_SPRING } from '../../lib/motion';
import { useApp } from '../../context/AppContext';

interface AlignmentStage {
  id: string;
  title: string;
  detail: string;
  translateX: number;
  translateY: number;
  rotation: number;
  scale: number;
  scaleX: number;
  skewX: number;
  skewY: number;
  partOpacity: number;
  drawingOpacity: number;
  snapMarkers: boolean;
  telemetry: { rot: string; scale: string; mirror: string; keystone: string };
}

const ALIGNMENT_STAGES: AlignmentStage[] = [
  {
    id: 'slide',
    title: '01. Drawing Read & Side Identification',
    detail: 'Reads nominal bore, outer rim, indexing notch, and 18 peripheral hole coordinates.',
    translateX: -44,
    translateY: 16,
    rotation: 26,
    scale: 0.78,
    scaleX: 1,
    skewX: 0,
    skewY: 0,
    partOpacity: 0.48,
    drawingOpacity: 1,
    snapMarkers: false,
    telemetry: { rot: '+26.0°', scale: '0.780×', mirror: 'CHECK', keystone: 'RAW' },
  },
  {
    id: 'rotate-scale',
    title: '02. Rotation & Scale Fit',
    detail: 'Rotates and scales CAD contour uniformly to lock outer rim and datum center.',
    translateX: 0,
    translateY: 0,
    rotation: 0,
    scale: 1,
    scaleX: 1,
    skewX: 0,
    skewY: 0,
    partOpacity: 0.76,
    drawingOpacity: 0.94,
    snapMarkers: false,
    telemetry: { rot: '0.0°', scale: '1.004×', mirror: 'OFF', keystone: '0.0%' },
  },
  {
    id: 'mirror',
    title: '03. Opposite-Face Mirror Check',
    detail: 'Tests mirrored orientation (scaleX -1) to detect flipped shop-floor parts.',
    translateX: 0,
    translateY: 0,
    rotation: 0,
    scale: 1,
    scaleX: -1,
    skewX: 0,
    skewY: 0,
    partOpacity: 0.85,
    drawingOpacity: 0.9,
    snapMarkers: false,
    telemetry: { rot: '0.0°', scale: '1.004×', mirror: 'TESTED', keystone: '0.0%' },
  },
  {
    id: 'perspective',
    title: '04. Perspective Correction',
    detail: 'Compensates camera tilt keystone using hole-pair and rim projective fit.',
    translateX: 0,
    translateY: 0,
    rotation: 0,
    scale: 1,
    scaleX: 1,
    skewX: -6.5,
    skewY: 2.4,
    partOpacity: 0.94,
    drawingOpacity: 0.88,
    snapMarkers: false,
    telemetry: { rot: '14.3°', scale: '1.004×', mirror: 'FRONT', keystone: '1.1%' },
  },
  {
    id: 'snap',
    title: '05. Feature Overlay & Marker Alignment',
    detail: 'Locks expected CAD drawing wireframes and datum markers onto every physical feature.',
    translateX: 0,
    translateY: 0,
    rotation: 0,
    scale: 1,
    scaleX: 1,
    skewX: 0,
    skewY: 0,
    partOpacity: 1,
    drawingOpacity: 0.86,
    snapMarkers: true,
    telemetry: { rot: 'LOCKED', scale: '1.004×', mirror: 'FRONT', keystone: '0.1%' },
  },
];

export function AlignmentDemo() {
  const { t } = useApp();
  const [stageIdx, setStageIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStageIdx((prev) => (prev + 1) % ALIGNMENT_STAGES.length);
    }, 1900);
    return () => window.clearInterval(timer);
  }, [playing]);

  const stage = ALIGNMENT_STAGES[stageIdx];
  const stageText = t.alignmentDemo.stages[stageIdx] ?? stage;
  const spec = HARDWARE_MODEL_SPECS['model-a'];
  const scaleCoord = 34;

  return (
    <div className="rounded-xl border border-[#DCE3E8] bg-[#FFFFFF] overflow-hidden">
      <div className="px-5 py-3 bg-[#F8FAFB] border-b border-[#DCE3E8] flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-mono font-semibold text-[#087E8B]">
          {t.alignmentDemo.bannerLeft}
        </span>
        <span className="text-[11px] font-mono text-[#647586]">
          {t.alignmentDemo.bannerRight
            .replace('{current}', String(stageIdx + 1))
            .replace('{total}', String(ALIGNMENT_STAGES.length))}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Visual viewport */}
        <div className="lg:col-span-7 relative bg-[#17232D] min-h-[380px] flex flex-col justify-between p-5 overflow-hidden">
          <div
            className="absolute inset-0 precision-grid-dark pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <span className="text-[#35D0BE] font-semibold">
              {t.alignmentDemo.viewportHeader}
            </span>
            <div className="flex items-center gap-2 text-[#B8C2CC] tabular-nums">
              <span>ROT {stage.telemetry.rot}</span>
              <span>·</span>
              <span>SCL {stage.telemetry.scale}</span>
              <span>·</span>
              <span>KST {stage.telemetry.keystone}</span>
            </div>
          </div>

          <svg
            viewBox="0 0 520 330"
            className="w-full max-w-[520px] mx-auto h-auto relative z-10 overflow-visible"
            aria-label="Drawing to part alignment animation"
          >
            <defs>
              <pattern
                id="cadHatch"
                width="8"
                height="8"
                patternTransform="rotate(45 0 0)"
                patternUnits="userSpaceOnUse"
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="8"
                  stroke="#35D0BE"
                  strokeWidth="1.2"
                  opacity="0.45"
                />
              </pattern>
              <radialGradient id="alignMetalPlate" cx="42%" cy="38%" r="68%">
                <stop offset="0%" stopColor="#D8E2EC" />
                <stop offset="52%" stopColor="#94A3B3" />
                <stop offset="100%" stopColor="#4F5E6D" />
              </radialGradient>
              <radialGradient id="alignRecessedChannel" cx="50%" cy="50%" r="65%">
                <stop offset="0%" stopColor="#26323E" />
                <stop offset="70%" stopColor="#3B4957" />
                <stop offset="100%" stopColor="#2A3744" />
              </radialGradient>
            </defs>

            {/* Left CAD Blueprint Reference Card */}
            <g opacity="0.86">
              <rect
                x="14"
                y="24"
                width="132"
                height="282"
                rx="4"
                fill="#111B23"
                stroke="#2C4152"
                strokeWidth="1.2"
              />
              <text
                x="24"
                y="42"
                fill="#35D0BE"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
              >
                SECTION A-A
              </text>
              <rect
                x="30"
                y="56"
                width="26"
                height="96"
                fill="url(#cadHatch)"
                stroke="#35D0BE"
                strokeWidth="1.2"
              />
              <rect
                x="104"
                y="56"
                width="26"
                height="96"
                fill="url(#cadHatch)"
                stroke="#35D0BE"
                strokeWidth="1.2"
              />
              <line
                x1="80"
                y1="48"
                x2="80"
                y2="162"
                stroke="#8495A5"
                strokeWidth="1"
                strokeDasharray="5 3"
              />
              <text
                x="24"
                y="174"
                fill="#DCE3E8"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
              >
                CIRCULAR FLANGE
              </text>
              <text
                x="24"
                y="188"
                fill="#8495A5"
                fontSize="8"
                fontFamily="JetBrains Mono, monospace"
              >
                {spec.peripheralHoleCount} HOLES · {spec.centralBoreCount} BORE
              </text>

              <g transform="translate(36, 232)">
                <line x1="0" y1="0" x2="28" y2="0" stroke="#35D0BE" strokeWidth="1.5" />
                <line x1="0" y1="0" x2="0" y2="-26" stroke="#16A36A" strokeWidth="1.5" />
                <line x1="0" y1="0" x2="-14" y2="12" stroke="#E5A12A" strokeWidth="1.5" />
                <text x="31" y="3" fill="#35D0BE" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  X
                </text>
                <text x="-3" y="-30" fill="#16A36A" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  Y
                </text>
              </g>

              <g transform="translate(22, 258)">
                <rect width="116" height="36" fill="#17232D" stroke="#2C4152" strokeWidth="1" />
                <line x1="0" y1="12" x2="116" y2="12" stroke="#2C4152" strokeWidth="1" />
                <line x1="0" y1="24" x2="116" y2="24" stroke="#2C4152" strokeWidth="1" />
                <text x="5" y="9" fill="#35D0BE" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  ALIGN | DEMO | STATE
                </text>
                <text x="5" y="21" fill="#DCE3E8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  MIRROR | {stage.telemetry.mirror}
                </text>
                <text x="5" y="33" fill="#DCE3E8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  PATTERN | 3×6 CLUSTER
                </text>
              </g>
            </g>

            {/* Right Alignment Stage: Single 18-Hole Flange + Spring CAD Wireframe */}
            <g transform="translate(122, 0)">
              <rect
                x="84"
                y="40"
                width="280"
                height="250"
                rx="8"
                fill="#0F171E"
                stroke="#2C4152"
                strokeWidth="1.5"
              />

              <motion.g
                initial={false}
                animate={{ opacity: stage.partOpacity }}
                transition={POINT_TO_POINT_SPRING}
              >
                <g transform="translate(220, 165)">
                  <circle cx="0" cy="0" r="74" fill="url(#alignMetalPlate)" stroke="#DCE3E8" strokeWidth="1.5" />
                  <path d="M -78 16 L -59 10 A 60 60 0 0 1 -55 44 L -68 50 Z" fill="#0F171E" />
                  <circle cx="0" cy="0" r="53" fill="url(#alignRecessedChannel)" stroke="#647586" strokeWidth="1.2" />
                  <circle cx="0" cy="0" r="36" fill="url(#alignMetalPlate)" stroke="#94A3B3" strokeWidth="1.5" />
                  <circle cx="0" cy="0" r="19" fill="#0F171E" stroke="#DCE3E8" strokeWidth="1.8" />
                  {spec.holes.map((h) => (
                    <circle
                      key={h.id}
                      cx={h.x * scaleCoord}
                      cy={h.z * scaleCoord}
                      r={h.radius * scaleCoord}
                      fill="#0F171E"
                      stroke="#DCE3E8"
                      strokeWidth="1.1"
                    />
                  ))}
                </g>
              </motion.g>

              <motion.g
                style={{ originX: '220px', originY: '165px' }}
                initial={false}
                animate={{
                  x: stage.translateX,
                  y: stage.translateY,
                  rotate: stage.rotation,
                  scale: stage.scale,
                  scaleX: stage.scaleX,
                  skewX: stage.skewX,
                  skewY: stage.skewY,
                  opacity: stage.drawingOpacity,
                }}
                transition={POINT_TO_POINT_SPRING}
              >
                <g transform="translate(220, 165)">
                  <circle cx="0" cy="0" r="74" fill="none" stroke="#35D0BE" strokeWidth="2.1" strokeDasharray="7 4" />
                  <circle cx="0" cy="0" r="53" fill="none" stroke="#8AB4F8" strokeWidth="1.3" strokeDasharray="4 4" />
                  <circle cx="0" cy="0" r="19" fill="none" stroke="#16A36A" strokeWidth="2" />
                  <path d="M -74 16 L -59 10 A 60 60 0 0 1 -55 44 L -68 50" fill="none" stroke="#E5A12A" strokeWidth="2.4" />
                  {spec.holes.map((h, i) => (
                    <motion.circle
                      key={h.id}
                      cx={h.x * scaleCoord}
                      cy={h.z * scaleCoord}
                      r={h.radius * scaleCoord + 1.2}
                      fill={stage.snapMarkers ? '#16A36A' : 'none'}
                      stroke={stage.snapMarkers ? '#16A36A' : '#35D0BE'}
                      strokeWidth="1.4"
                      initial={false}
                      animate={{
                        scale: stage.snapMarkers ? 1.05 : 0.9,
                        opacity: stage.snapMarkers ? 0.95 : 0.65,
                      }}
                      transition={{ ...POINT_TO_POINT_SPRING, delay: stage.snapMarkers ? i * 0.015 : 0 }}
                    />
                  ))}
                </g>

                <line x1="120" y1="165" x2="320" y2="165" stroke="#35D0BE" strokeWidth="0.9" opacity="0.45" />
                <line x1="220" y1="65" x2="220" y2="265" stroke="#35D0BE" strokeWidth="0.9" opacity="0.45" />
                <text
                  x="220"
                  y="32"
                  textAnchor="middle"
                  fill="#35D0BE"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  ILLUSTRATIVE ALIGN FIT · 18 HOLES
                </text>
              </motion.g>
            </g>
          </svg>

          <div className="relative z-20 flex items-center justify-between text-[11px] font-mono text-[#8495A5]">
            <span>{t.alignmentDemo.footerLeft}</span>
            <span className="text-[#35D0BE]">
              {stage.snapMarkers ? t.alignmentDemo.footerAligned : t.alignmentDemo.footerSolving}
            </span>
          </div>
        </div>

        {/* Step timeline & controls */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between bg-[#FFFFFF]">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-xs font-mono text-[#087E8B] font-semibold">
                {t.alignmentDemo.stagePrefix} {stageIdx + 1} {t.alignmentDemo.ofWord} {ALIGNMENT_STAGES.length}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#DCE3E8] text-xs font-medium text-[#17232D] hover:bg-[#E9EFF2] transition-colors"
                >
                  {playing ? (
                    <>
                      <Pause className="w-3.5 h-3.5" /> {t.alignmentDemo.pause}
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" /> {t.alignmentDemo.play}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStageIdx(0);
                    setPlaying(true);
                  }}
                  aria-label="Restart alignment animation"
                  className="p-1.5 rounded border border-[#DCE3E8] text-[#455563] hover:bg-[#E9EFF2] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {ALIGNMENT_STAGES.map((item, idx) => {
                const active = idx === stageIdx;
                const trStage = t.alignmentDemo.stages[idx] ?? item;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setStageIdx(idx);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors ${
                      active
                        ? 'bg-[#E9EFF2] border-[#087E8B] text-[#17232D]'
                        : 'bg-[#FFFFFF] border-[#DCE3E8] text-[#455563] hover:bg-[#F2F5F7]'
                    }`}
                  >
                    <div className="text-xs font-semibold">{trStage.title}</div>
                    <div className="text-xs text-[#647586] mt-0.5">
                      {trStage.detail}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#DCE3E8] text-[11px] text-[#647586]">
            {stageText.title} — {t.alignmentDemo.disclaimer}
          </div>
        </div>
      </div>
    </div>
  );
}
