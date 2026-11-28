import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { POINT_TO_POINT_SPRING, SPRING_TRANSITION } from '../lib/motion';

interface GuidanceCheck {
  id: string;
  label: string;
  target: string;
  okValue: string;
  warnValue: string;
  ok: boolean;
}

export function CameraInspectionPage() {
  const { t } = useApp();
  const navigate = useNavigate();

  const [scenario, setScenario] = useState<'aligned' | 'tilted'>('aligned');
  const [captured, setCaptured] = useState(false);
  const [helpOpen, setHelpOpen] = useState(true);

  const isAligned = scenario === 'aligned';

  const checks: GuidanceCheck[] = [
    {
      id: 'frame-found',
      label: 'A4 Reference Frame Found',
      target: '210 × 297 mm border',
      okValue: 'Detected',
      warnValue: 'Partial',
      ok: true,
    },
    {
      id: 'four-edges',
      label: 'All Four Edges',
      target: '4/4 edges closed',
      okValue: '4 / 4 Clear',
      warnValue: '3 / 4 Occluded',
      ok: isAligned,
    },
    {
      id: 'fully-visible',
      label: 'Fully Visible Margin',
      target: 'Margin around A4',
      okValue: 'Inside Margin',
      warnValue: 'Clipped Edge',
      ok: isAligned,
    },
    {
      id: 'aspect',
      label: 'A4 Aspect Check',
      target: '1 : 1.414 ratio',
      okValue: '1.412 (Pass)',
      warnValue: '1.338 (Skew)',
      ok: isAligned,
    },
    {
      id: 'tilt',
      label: 'Camera Angle / Tilt',
      target: '≤ 2.0° target',
      okValue: '0.8° (Square)',
      warnValue: '4.6° (Too Tilted)',
      ok: isAligned,
    },
    {
      id: 'perspective',
      label: 'Perspective / Keystone',
      target: '≤ 2.5% diff',
      okValue: '1.1% diff',
      warnValue: '5.8% diff',
      ok: isAligned,
    },
    {
      id: 'frame-size',
      label: 'Reference Frame Size',
      target: '≥ 12% view · ≥ 2 px/mm',
      okValue: '38% · 4.2 px/mm',
      warnValue: '32% · 2.4 px/mm',
      ok: true,
    },
    {
      id: 'lighting',
      label: 'Even Lighting',
      target: 'Low glare variance',
      okValue: 'Uniform',
      warnValue: 'Edge Glare',
      ok: isAligned,
    },
    {
      id: 'steady',
      label: 'Steady-Frame Lock',
      target: 'Multi-frame stability',
      okValue: '3 / 3 Stable',
      warnValue: 'Motion Drift',
      ok: isAligned,
    },
    {
      id: 'sharpness',
      label: 'Focus Sharpness',
      target: 'Crisp hole walls',
      okValue: 'Sharp',
      warnValue: 'Soft Edges',
      ok: isAligned,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_TRANSITION}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-[#087E8B] font-semibold">
            FRONTEND SIMULATION ONLY · NOT CONNECTED TO CAMERA SERVER
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D] mt-1">
            {t.inspection.cameraTitle}
          </h1>
        </div>

        <div className="inline-flex p-1 rounded-lg bg-[#E9EFF2] border border-[#DCE3E8]">
          <button
            type="button"
            onClick={() => {
              setScenario('aligned');
              setCaptured(false);
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
              isAligned ? 'bg-white text-[#17232D] shadow-sm' : 'text-[#455563]'
            }`}
          >
            Simulated Optimal Frame
          </button>
          <button
            type="button"
            onClick={() => {
              setScenario('tilted');
              setCaptured(false);
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
              !isAligned ? 'bg-white text-[#17232D] shadow-sm' : 'text-[#455563]'
            }`}
          >
            Simulated Tilted Frame
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Camera Preview Viewport */}
        <div className="lg:col-span-7 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] overflow-hidden">
          <div className="relative aspect-[4/3] bg-[#17232D] flex items-center justify-center p-6 overflow-hidden">
            <div className="absolute inset-0 precision-grid-dark pointer-events-none" aria-hidden="true" />

            <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded bg-[#17232D]/90 border border-[#324352] text-[11px] font-mono text-[#DCE3E8]">
              {captured
                ? 'SIMULATED FRAME CAPTURED'
                : 'SIMULATED LIVE PREVIEW · A4 (210 × 297 mm)'}
            </div>

            <div className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded bg-[#17232D]/90 border border-[#324352] text-[11px] font-mono tabular-nums">
              <span className={isAligned ? 'text-[#16A36A]' : 'text-[#E5A12A]'}>
                TILT {isAligned ? '0.8°' : '4.6°'} · KST {isAligned ? '1.1%' : '5.8%'}
              </span>
            </div>

            <motion.div
              initial={false}
              animate={{
                rotate: isAligned ? 0 : 4.6,
                skewX: isAligned ? 0 : -5,
                scale: captured ? 0.98 : 1,
              }}
              transition={POINT_TO_POINT_SPRING}
              className={`w-[78%] h-[82%] rounded border-2 relative z-10 ${
                isAligned ? 'border-[#16A36A]' : 'border-[#E5A12A]'
              } bg-[#E9EFF2]/8 flex items-center justify-center`}
            >
              {/* Corner A4 registration brackets */}
              <span className="absolute -top-5 left-0 text-[10px] font-mono text-[#35D0BE]">
                A4 REFERENCE FRAME (210 × 297 mm)
              </span>
              <span className="absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#35D0BE]" />
              <span className="absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#35D0BE]" />
              <span className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#35D0BE]" />
              <span className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#35D0BE]" />

              {/* Sample machined flange resting inside A4 mat */}
              <svg viewBox="0 0 220 220" className="w-44 h-44 sm:w-52 sm:h-52">
                <defs>
                  <radialGradient id="camFlangeMetal" cx="42%" cy="38%" r="65%">
                    <stop offset="0%" stopColor="#9EADB9" />
                    <stop offset="58%" stopColor="#5D6B78" />
                    <stop offset="100%" stopColor="#3B4854" />
                  </radialGradient>
                </defs>
                <circle
                  cx="110"
                  cy="110"
                  r="82"
                  fill="url(#camFlangeMetal)"
                  stroke="#DCE3E8"
                  strokeWidth="3"
                />
                <circle cx="110" cy="110" r="74" fill="none" stroke="#8999A8" strokeWidth="1" />
                <circle cx="110" cy="110" r="40" fill="none" stroke="#9EADB9" strokeWidth="1.2" />
                <circle
                  cx="110"
                  cy="110"
                  r="28"
                  fill="#17232D"
                  stroke="#DCE3E8"
                  strokeWidth="2"
                />
                <rect x="106" y="136" width="8" height="5" fill="#17232D" stroke="#B8C2CC" strokeWidth="1" />
                {[0, 60, 120, 180, 240, 300].map((d) => {
                  const rad = (d * Math.PI) / 180;
                  const bx = 110 + Math.cos(rad) * 58;
                  const by = 110 + Math.sin(rad) * 58;
                  return (
                    <g key={d}>
                      <circle cx={bx} cy={by} r="10.5" fill="#9AA9B8" opacity="0.35" />
                      <circle
                        cx={bx}
                        cy={by}
                        r="8"
                        fill="#17232D"
                        stroke="#DCE3E8"
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}
                <line x1="20" y1="110" x2="200" y2="110" stroke="#35D0BE" strokeWidth="0.8" opacity="0.35" />
                <line x1="110" y1="20" x2="110" y2="200" stroke="#35D0BE" strokeWidth="0.8" opacity="0.35" />
              </svg>
            </motion.div>
          </div>

          <div className="p-4 border-t border-[#DCE3E8] flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-[#647586]">
              Manual capture &amp; retake operate on local preview state only.
            </div>
            <div className="flex items-center gap-2">
              {captured ? (
                <>
                  <button
                    type="button"
                    onClick={() => setCaptured(false)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#DCE3E8] text-xs font-semibold text-[#17232D] hover:bg-[#E9EFF2]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Retake
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/app/process')}
                    className="px-4 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875]"
                  >
                    Send to Demo Pipeline
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setCaptured(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875]"
                >
                  <Camera className="w-4 h-4" />
                  <span>Manual Capture (Simulated)</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Simulated Status & Guidance Panel */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-[#17232D]">
                Simulated Frame Readiness Checks
              </h2>
              <span className="text-[11px] font-mono text-[#647586]">
                {checks.filter((c) => c.ok).length}/{checks.length} pass
              </span>
            </div>

            <div className="space-y-2">
              {checks.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between gap-2 py-1.5 border-b border-[#E9EFF2] last:border-0 text-xs"
                >
                  <div>
                    <div className="font-medium text-[#17232D]">{c.label}</div>
                    <div className="text-[11px] text-[#647586]">{c.target}</div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 font-mono text-[11px] font-medium whitespace-nowrap ${
                      c.ok ? 'text-[#16A36A]' : 'text-[#E5A12A]'
                    }`}
                  >
                    {c.ok ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5" />
                    )}
                    <span>{c.ok ? c.okValue : c.warnValue}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Collapsible Documented Guidance Panel */}
          <div className="rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
            <button
              type="button"
              onClick={() => setHelpOpen((o) => !o)}
              aria-expanded={helpOpen}
              className="w-full px-5 py-3.5 flex items-center justify-between text-xs font-semibold text-[#17232D]"
            >
              <span>Documented Capture Guidance</span>
              {helpOpen ? (
                <ChevronUp className="w-4 h-4 text-[#087E8B]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#087E8B]" />
              )}
            </button>

            {helpOpen && (
              <ul className="px-5 pb-4 pt-1 space-y-1.5 text-xs text-[#455563] border-t border-[#DCE3E8] leading-relaxed">
                <li>• Keep the A4 reference frame (210 × 297 mm) fully visible with a small clear margin.</li>
                <li>• Hold camera square-on; documented target tilt is at most 2°.</li>
                <li>• Keep opposite-side perspective keystone difference at most 2.5%.</li>
                <li>• Frame should occupy at least 12% of the view and provide at least 2 px/mm.</li>
                <li>• Ensure even lighting without harsh chamfer glare so hole walls stay sharp.</li>
                <li>• Automatic capture verifies multiple consecutive steady frames before locking.</li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
