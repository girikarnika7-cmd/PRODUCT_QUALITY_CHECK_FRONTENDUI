import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { HARDWARE_MODEL_SPECS, type HardwareModelId } from '../three/hardwareSpecs';
import { POINT_TO_POINT_SPRING } from '../../lib/motion';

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
    detail: 'Reads nominal bore/opening, outline contour, notch, and exact hole coordinates.',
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
    detail: 'Compensates camera tilt keystone using hole-pair and corner projective fit.',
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

type AlignSampleId = 'model-a' | 'model-b' | 'model-c';

const ALIGN_SAMPLES: { id: AlignSampleId; label: string }[] = [
  { id: 'model-a', label: 'Model A · Circular Flange (18H)' },
  { id: 'model-b', label: 'Model B · Notched Collar (4H)' },
  { id: 'model-c', label: 'Model C · Irregular Bracket (2H + Window)' },
];

export function AlignmentDemo() {
  const [stageIdx, setStageIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [sampleId, setSampleId] = useState<AlignSampleId>('model-a');

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStageIdx((prev) => (prev + 1) % ALIGNMENT_STAGES.length);
    }, 1900);
    return () => window.clearInterval(timer);
  }, [playing]);

  const stage = ALIGNMENT_STAGES[stageIdx];
  const spec = HARDWARE_MODEL_SPECS[sampleId];

  // Map 3D coordinate system (radius ~2.16) into SVG viewport around (220, 165)
  const scaleCoord = sampleId === 'model-c' ? 42 : 34;

  return (
    <div className="rounded-xl border border-[#DCE3E8] bg-[#FFFFFF] overflow-hidden">
      <div className="px-5 py-3 bg-[#F8FAFB] border-b border-[#DCE3E8] flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-mono font-semibold text-[#087E8B]">
          PROCEDURAL HARDWARE ALIGNMENT · {spec.code} (ILLUSTRATIVE DEMO)
        </span>
        <div className="inline-flex flex-wrap gap-1.5">
          {ALIGN_SAMPLES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setSampleId(s.id);
                setStageIdx(0);
              }}
              className={`px-2.5 py-1 rounded text-[11px] font-medium border transition-colors ${
                sampleId === s.id
                  ? 'bg-[#087E8B] border-[#087E8B] text-white'
                  : 'bg-[#FFFFFF] border-[#DCE3E8] text-[#455563] hover:bg-[#E9EFF2]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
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
              CAD DRAWING ↔ PROCEDURAL PART ALIGNMENT · SPRING KINEMATICS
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
                {sampleId === 'model-c' ? 'IRREGULAR SHEET' : 'CIRCULAR PROFILE'}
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
                  PART | {sampleId.toUpperCase()}
                </text>
              </g>
            </g>

            {/* Right Alignment Stage: Procedural Machined Metallic Part + Spring CAD Wireframe */}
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

              {/* Procedural Physical Hardware Render */}
              <motion.g
                initial={false}
                animate={{ opacity: stage.partOpacity }}
                transition={POINT_TO_POINT_SPRING}
              >
                {sampleId === 'model-c' ? (
                  <g transform="translate(220, 165)">
                    <path
                      d="M -78 -16 A 24 24 0 0 1 -56 -42 L 56 -42 A 24 24 0 0 1 75 -16 L 62 46 Q 55 56 32 56 L -34 56 Q -48 56 -48 42 L -48 8 Q -70 4 -78 -16 Z"
                      fill="url(#alignMetalPlate)"
                      stroke="#DCE3E8"
                      strokeWidth="1.8"
                    />
                    <rect
                      x="-26"
                      y="-14"
                      width="50"
                      height="46"
                      fill="#0F171E"
                      stroke="#94A3B3"
                      strokeWidth="1.6"
                    />
                    <circle cx="57" cy="-18" r="9.5" fill="#DCE3E8" stroke="#647586" strokeWidth="1.5" />
                    {spec.holes.map((h) => (
                      <circle
                        key={h.id}
                        cx={h.x * scaleCoord}
                        cy={h.z * scaleCoord}
                        r={h.radius * scaleCoord}
                        fill="#0F171E"
                        stroke="#DCE3E8"
                        strokeWidth="1.2"
                      />
                    ))}
                  </g>
                ) : sampleId === 'model-b' ? (
                  <g transform="translate(220, 165)">
                    <path
                      d="M -46 -44 L -38 -36 A 56 56 0 1 0 -55 -22 L -63 -30 A 66 66 0 1 1 -46 -44 Z"
                      fill="url(#alignMetalPlate)"
                      stroke="#DCE3E8"
                      strokeWidth="1.6"
                    />
                    <circle cx="0" cy="0" r="64" fill="url(#alignMetalPlate)" stroke="#94A3B3" strokeWidth="1.4" />
                    {/* Notch cutout mask at upper-left */}
                    <path d="M -64 -26 L -44 -20 L -36 -40 L -48 -52 Z" fill="#0F171E" />
                    <circle cx="0" cy="0" r="34" fill="#CBD6E0" stroke="#7A8B9C" strokeWidth="1.5" />
                    <circle cx="0" cy="0" r="17" fill="#0F171E" stroke="#94A3B3" strokeWidth="1.8" />
                    {spec.holes.map((h) => (
                      <circle
                        key={h.id}
                        cx={h.x * scaleCoord}
                        cy={h.z * scaleCoord}
                        r={h.radius * scaleCoord * 1.15}
                        fill="#0F171E"
                        stroke={h.countersunk ? '#E2EBF3' : '#94A3B3'}
                        strokeWidth={h.countersunk ? '2' : '1.2'}
                      />
                    ))}
                  </g>
                ) : (
                  <g transform="translate(220, 165)">
                    <circle cx="0" cy="0" r="74" fill="url(#alignMetalPlate)" stroke="#DCE3E8" strokeWidth="1.5" />
                    {/* Wide indexing notch at upper-left/lower-left corresponding to model-a */}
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
                )}
              </motion.g>

              {/* Engineering CAD Wireframe Overlay transformed via spring physics */}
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
                {sampleId === 'model-c' ? (
                  <g transform="translate(220, 165)">
                    <path
                      d="M -78 -16 A 24 24 0 0 1 -56 -42 L 56 -42 A 24 24 0 0 1 75 -16 L 62 46 Q 55 56 32 56 L -34 56 Q -48 56 -48 42 L -48 8 Q -70 4 -78 -16 Z"
                      fill="none"
                      stroke="#35D0BE"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                    />
                    <rect
                      x="-26"
                      y="-14"
                      width="50"
                      height="46"
                      fill="rgba(53,208,190,0.08)"
                      stroke="#35D0BE"
                      strokeWidth="2"
                    />
                    <circle cx="57" cy="-18" r="10.5" fill="none" stroke="#16A36A" strokeWidth="1.8" />
                    {spec.holes.map((h, i) => (
                      <motion.circle
                        key={h.id}
                        cx={h.x * scaleCoord}
                        cy={h.z * scaleCoord}
                        r={h.radius * scaleCoord + 1.5}
                        fill={stage.snapMarkers ? 'rgba(22,163,106,0.28)' : 'none'}
                        stroke="#E5A12A"
                        strokeWidth="1.8"
                        initial={false}
                        animate={{ scale: stage.snapMarkers ? 1.15 : 1 }}
                        transition={{ ...POINT_TO_POINT_SPRING, delay: i * 0.05 }}
                      />
                    ))}
                  </g>
                ) : sampleId === 'model-b' ? (
                  <g transform="translate(220, 165)">
                    <circle cx="0" cy="0" r="64" fill="none" stroke="#35D0BE" strokeWidth="2.1" strokeDasharray="7 4" />
                    <circle cx="0" cy="0" r="34" fill="none" stroke="#8AB4F8" strokeWidth="1.4" strokeDasharray="4 4" />
                    <circle cx="0" cy="0" r="17" fill="none" stroke="#16A36A" strokeWidth="2" />
                    <path d="M -64 -26 L -44 -20 L -36 -40 L -48 -52" fill="none" stroke="#E5A12A" strokeWidth="2.4" />
                    {spec.holes.map((h, i) => (
                      <motion.circle
                        key={h.id}
                        cx={h.x * scaleCoord}
                        cy={h.z * scaleCoord}
                        r={h.radius * scaleCoord * 1.35}
                        fill={stage.snapMarkers ? 'rgba(22,163,106,0.25)' : 'none'}
                        stroke={stage.snapMarkers ? '#16A36A' : '#35D0BE'}
                        strokeWidth="1.8"
                        initial={false}
                        animate={{ scale: stage.snapMarkers ? 1.1 : 1 }}
                        transition={{ ...POINT_TO_POINT_SPRING, delay: i * 0.05 }}
                      />
                    ))}
                  </g>
                ) : (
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
                )}

                {/* Datum Center Crosshairs */}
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
                  ILLUSTRATIVE ALIGN FIT · {spec.peripheralHoleCount} HOLES
                </text>
              </motion.g>
            </g>
          </svg>

          <div className="relative z-20 flex items-center justify-between text-[11px] font-mono text-[#8495A5]">
            <span>OUTLINE + HOLE-PAIR + PROJECTIVE FIT</span>
            <span className="text-[#35D0BE]">
              {stage.snapMarkers ? 'FEATURE MARKERS ALIGNED' : 'SOLVING TRANSFORM...'}
            </span>
          </div>
        </div>

        {/* Step timeline & controls */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between bg-[#FFFFFF]">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-xs font-mono text-[#087E8B] font-semibold">
                STAGE {stageIdx + 1} OF {ALIGNMENT_STAGES.length}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#DCE3E8] text-xs font-medium text-[#17232D] hover:bg-[#E9EFF2] transition-colors"
                >
                  {playing ? (
                    <>
                      <Pause className="w-3.5 h-3.5" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" /> Play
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
                    <div className="text-xs font-semibold">{item.title}</div>
                    <div className="text-xs text-[#647586] mt-0.5">
                      {item.detail}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#DCE3E8] text-[11px] text-[#647586]">
            Explanatory frontend animation illustrating drawing read, rotation/scale, mirror check, keystone correction, and feature snap.
          </div>
        </div>
      </div>
    </div>
  );
}
