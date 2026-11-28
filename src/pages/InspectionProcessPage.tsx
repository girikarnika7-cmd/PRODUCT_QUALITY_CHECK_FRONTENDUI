import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Loader2, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SPRING_TRANSITION } from '../lib/motion';

const PIPELINE_STEPS = [
  {
    id: 1,
    title: '1. Read Drawing',
    desc: 'Extract features in millimetres and rank by geometric prominence.',
    sampleCount: '10 nominal features ranked (Demo)',
  },
  {
    id: 2,
    title: '2. Find the Part',
    desc: 'Segment and locate the physical part silhouette in the photograph.',
    sampleCount: '1 primary part contour segmented (Demo)',
  },
  {
    id: 3,
    title: '3. Match Photo to Drawing',
    desc: 'Quick shape screen followed by full checks of shortlisted drawing candidates (or report UNKNOWN PART).',
    sampleCount: 'Best match: DWG-FLG-140-A · 98.6% outline (Demo)',
  },
  {
    id: 4,
    title: '4. Align Drawing to Photo',
    desc: 'Apply rotation, scale, opposite-face mirroring, and perspective correction.',
    sampleCount: 'Rot 14.3° · Scale 1.004× · Keystone 1.1% (Demo)',
  },
  {
    id: 5,
    title: '5. Check Every Feature',
    desc: 'Locate expected features, fit circles/four-edge lines, and evaluate tolerance & guard band.',
    sampleCount: '10 expected + 1 unknown evaluated (Demo)',
  },
  {
    id: 6,
    title: '6. Generate Outputs',
    desc: 'Produce annotated inspection image, CSV, JSON, and verification summary.',
    sampleCount: '4 demo output artifacts ready',
  },
];

export function InspectionProcessPage() {
  const { t, pendingInspection, activeCase } = useApp();
  const navigate = useNavigate();

  const [completedSteps, setCompletedSteps] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    setCompletedSteps(0);
    setElapsedMs(0);
    const start = performance.now();

    const stepTimer = window.setInterval(() => {
      setCompletedSteps((prev) => {
        if (prev >= PIPELINE_STEPS.length) {
          window.clearInterval(stepTimer);
          return prev;
        }
        return prev + 1;
      });
    }, 520);

    const clockTimer = window.setInterval(() => {
      setElapsedMs(Math.round(performance.now() - start));
    }, 80);

    return () => {
      window.clearInterval(stepTimer);
      window.clearInterval(clockTimer);
    };
  }, [activeCase.id]);

  useEffect(() => {
    if (completedSteps >= PIPELINE_STEPS.length) {
      // Stop updating elapsed clock once all 6 simulated stages finish
    }
  }, [completedSteps]);

  const progressPct = Math.round(
    (completedSteps / PIPELINE_STEPS.length) * 100,
  );
  const isFinished = completedSteps >= PIPELINE_STEPS.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_TRANSITION}
      className="space-y-6 max-w-4xl mx-auto"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-[#087E8B] font-semibold">
            DEMO SIMULATION · NO REAL BACKEND PROCESSING RUNNING
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D] mt-1">
            {t.inspection.processTitle}
          </h1>
          <p className="text-xs text-[#647586] mt-1">
            Input: {pendingInspection.partFileName ?? activeCase.partName} · Mode:{' '}
            {pendingInspection.mode}
          </p>
        </div>

        <div className="text-right font-mono">
          <div className="text-xs text-[#647586]">Demo Elapsed</div>
          <div className="text-xl font-bold text-[#17232D] tabular-nums">
            {(Math.min(elapsedMs, 3200) / 1000).toFixed(2)}s
          </div>
        </div>
      </div>

      {/* Animated Spring Progress Bar + Live Synchronized Stage Diagram */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        <div className="md:col-span-7 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between text-xs font-medium">
            <span className="text-[#17232D]">
              {isFinished
                ? 'Simulated inspection complete (Sample data ready)'
                : `Running simulated stage ${Math.min(completedSteps + 1, 6)} of 6...`}
            </span>
            <span className="font-mono tabular-nums text-[#087E8B] font-semibold">
              {progressPct}%
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-[#E9EFF2] overflow-hidden">
            <motion.div
              className="h-full bg-[#087E8B]"
              initial={{ width: '0%' }}
              animate={{ width: `${progressPct}%` }}
              transition={SPRING_TRANSITION}
            />
          </div>
          <div className="text-[11px] font-mono text-[#647586] flex flex-wrap items-center justify-between gap-2 pt-1">
            <span>
              STAGE {Math.min(completedSteps + 1, 6)}/6 ·{' '}
              {PIPELINE_STEPS[Math.min(completedSteps, 5)].title}
            </span>
            <span className="text-[#087E8B]">GUARD BAND ACTIVE</span>
          </div>
        </div>

        <div className="md:col-span-5 rounded-xl bg-[#17232D] border border-[#2C3C4A] relative overflow-hidden p-4 flex items-center justify-between gap-4">
          <div className="absolute inset-0 precision-grid-dark opacity-75 pointer-events-none" />
          <svg viewBox="0 0 140 120" className="w-28 h-24 shrink-0 relative z-10">
            <circle
              cx="70"
              cy="60"
              r="46"
              fill={completedSteps >= 2 ? '#52616E' : 'none'}
              stroke={completedSteps >= 3 ? '#35D0BE' : '#8495A5'}
              strokeWidth="2"
              strokeDasharray={completedSteps < 2 ? '4 3' : undefined}
            />
            <circle cx="70" cy="60" r="15" fill="#17232D" stroke="#DCE3E8" strokeWidth="1.5" />
            {[0, 60, 120, 180, 240, 300].map((d, i) => {
              const rad = (d * Math.PI) / 180;
              const strokeColor =
                completedSteps >= 5
                  ? i === 2
                    ? '#DC5454'
                    : i === 5
                      ? '#C0448A'
                      : '#16A36A'
                  : '#35D0BE';
              return (
                <circle
                  key={d}
                  cx={70 + Math.cos(rad) * 32}
                  cy={60 + Math.sin(rad) * 32}
                  r="5"
                  fill="#17232D"
                  stroke={strokeColor}
                  strokeWidth="1.6"
                  strokeDasharray={completedSteps >= 5 && i === 5 ? '2 2' : undefined}
                />
              );
            })}
            {completedSteps >= 4 && (
              <line x1="20" y1="60" x2="120" y2="60" stroke="#35D0BE" strokeWidth="1" opacity="0.65" />
            )}
          </svg>
          <div className="relative z-10 text-right font-mono space-y-1">
            <div className="text-[10px] text-[#8495A5]">LIVE PIPELINE STAGE</div>
            <div className="text-xs font-semibold text-[#35D0BE]">
              {completedSteps === 0
                ? 'PARSING CAD'
                : completedSteps === 1
                  ? 'READING MM'
                  : completedSteps === 2
                    ? 'SILHOUETTE FIT'
                    : completedSteps === 3
                      ? 'CANDIDATE MATCH'
                      : completedSteps === 4
                        ? 'KEYSTONE ALIGN'
                        : completedSteps === 5
                          ? 'TOLERANCE CHECK'
                          : 'ARTIFACTS READY'}
            </div>
            <div className="text-[10px] text-[#DCE3E8]">
              {activeCase.drawingCode ?? 'Drawing-Free'}
            </div>
          </div>
        </div>
      </div>

      {/* 6 Stages List */}
      <div className="space-y-3">
        {PIPELINE_STEPS.map((step, idx) => {
          const done = idx < completedSteps;
          const active = idx === completedSteps && !isFinished;
          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0.5, x: -6 }}
              animate={{
                opacity: done || active ? 1 : 0.45,
                x: 0,
              }}
              transition={SPRING_TRANSITION}
              className={`p-4 rounded-xl border flex items-start justify-between gap-4 ${
                active
                  ? 'bg-[#FFFFFF] border-[#087E8B]'
                  : done
                    ? 'bg-[#FFFFFF] border-[#DCE3E8]'
                    : 'bg-[#F2F5F7] border-[#DCE3E8]'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 shrink-0">
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-[#16A36A]" />
                  ) : active ? (
                    <Loader2 className="w-5 h-5 text-[#087E8B] animate-spin" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-[#AAB6C0]" />
                  )}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#17232D]">
                    {step.title}
                  </div>
                  <p className="text-xs text-[#455563] mt-0.5">{step.desc}</p>
                </div>
              </div>

              <div className="text-right text-[11px] font-mono text-[#647586] shrink-0 hidden sm:block">
                {done ? step.sampleCount : active ? 'Processing (Demo)...' : 'Queued'}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => {
            setCompletedSteps(0);
            setElapsedMs(0);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] text-xs font-semibold text-[#455563] hover:bg-[#E9EFF2]"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Replay Pipeline
        </button>

        <button
          type="button"
          onClick={() => navigate('/app/results')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#087E8B] text-white text-sm font-semibold hover:bg-[#066875] transition-colors"
        >
          <span>View Sample Inspection Results</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
