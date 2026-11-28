import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SPRING_TRANSITION } from '../lib/motion';

export function InspectionProcessPage() {
  const { t, pendingInspection, activeCase, jobStatus, setJobStatus } = useApp();
  const navigate = useNavigate();

  const steps = t.process.steps;
  const [completedSteps, setCompletedSteps] = useState(0);
  const [simulatedError, setSimulatedError] = useState(false);

  useEffect(() => {
    if (simulatedError) return;
    setCompletedSteps(0);

    const stepTimer = window.setInterval(() => {
      setCompletedSteps((prev) => {
        if (prev >= steps.length) {
          window.clearInterval(stepTimer);
          return prev;
        }
        return prev + 1;
      });
    }, 480);

    return () => {
      window.clearInterval(stepTimer);
    };
  }, [activeCase?.id, simulatedError, steps.length]);

  useEffect(() => {
    if (completedSteps >= steps.length && !simulatedError) {
      setJobStatus((prev) => ({
        ...prev,
        state: 'success',
        stageLabel: t.process.allStagesDone,
        resultCaseId: activeCase?.id ?? prev.resultCaseId,
      }));
    }
  }, [completedSteps, simulatedError, activeCase?.id, setJobStatus, steps.length, t.process.allStagesDone]);

  const isFinished = completedSteps >= steps.length && !simulatedError;
  const serviceProgress = jobStatus.progressPct;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_TRANSITION}
      className="space-y-6 max-w-4xl mx-auto"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-[#087E8B] font-semibold">
            {t.process.eyebrow}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D] mt-1">
            {t.inspection.processTitle}
          </h1>
          <p className="text-xs text-[#455563] mt-1">
            {t.process.inputPrefix} {pendingInspection.partFileName ?? activeCase?.partName ?? t.process.notSelected} · {t.process.drawingPrefix}{' '}
            {pendingInspection.drawingFileName ?? activeCase?.drawingCode ?? 'DWG-FLG-140-A'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSimulatedError((v) => !v)}
          className="px-3 py-1.5 rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] text-xs font-medium text-[#17232D] hover:bg-[#E9EFF2] self-start sm:self-auto"
        >
          {simulatedError ? t.process.clearErrorBtn : t.process.previewErrorBtn}
        </button>
      </div>

      {simulatedError ? (
        <div
          role="alert"
          className="p-6 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] space-y-3"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-[#991B1B]">
            <AlertCircle className="w-5 h-5 text-[#DC5454]" />
            <span>{t.process.interruptedTitle}</span>
          </div>
          <p className="text-xs text-[#7F1D1D]">
            {t.process.interruptedBody}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setSimulatedError(false);
                setCompletedSteps(0);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875]"
            >
              <RotateCcw className="w-3.5 h-3.5" /> {t.process.retryWalkthroughBtn}
            </button>
            <Link
              to="/app/new"
              className="px-4 py-2 rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] text-xs font-semibold text-[#17232D] hover:bg-[#E9EFF2]"
            >
              {t.process.backToNewBtn}
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Indeterminate or Service-Supplied Progress Header */}
          <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="text-[#17232D]">
                {isFinished
                  ? t.process.allStagesDone
                  : `${t.process.stageActivePrefix} ${Math.min(completedSteps + 1, steps.length)} ${t.process.ofWord} ${steps.length}`}
              </span>
              <span className="font-mono text-[#087E8B] font-semibold">
                {serviceProgress !== null
                  ? `${serviceProgress}%`
                  : isFinished
                    ? t.process.completeBadge
                    : t.process.processingBadge}
              </span>
            </div>

            <div className="h-2 w-full rounded-full bg-[#E9EFF2] overflow-hidden relative">
              {serviceProgress !== null ? (
                <motion.div
                  className="h-full bg-[#087E8B]"
                  initial={{ width: '0%' }}
                  animate={{ width: `${serviceProgress}%` }}
                  transition={SPRING_TRANSITION}
                />
              ) : isFinished ? (
                <div className="h-full w-full bg-[#16A36A]" />
              ) : (
                <motion.div
                  className="h-full w-1/3 rounded-full bg-[#087E8B]"
                  animate={{ x: ['-100%', '350%'] }}
                  transition={{ duration: 1.35, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
            </div>

            <div className="text-[11px] font-mono text-[#647586] flex flex-wrap items-center justify-between gap-2">
              <span>
                {steps[Math.min(completedSteps, steps.length - 1)]?.title}
              </span>
              <span className="text-[#087E8B] font-medium">
                {activeCase?.drawingCode ?? 'DWG-FLG-140-A'}
              </span>
            </div>
          </div>

          {/* 6 Stages List */}
          <div className="space-y-3">
            {steps.map((step, idx) => {
              const done = idx < completedSteps;
              const active = idx === completedSteps && !isFinished;
              return (
                <div
                  key={step.id}
                  className={`p-4 rounded-xl border flex items-start justify-between gap-4 transition-colors ${
                    active
                      ? 'bg-[#FFFFFF] border-[#087E8B] ring-1 ring-[#087E8B]/20'
                      : done
                        ? 'bg-[#FFFFFF] border-[#DCE3E8]'
                        : 'bg-[#FFFFFF]/70 border-[#DCE3E8] opacity-70'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 shrink-0">
                      {done ? (
                        <CheckCircle2 className="w-5 h-5 text-[#16A36A]" />
                      ) : active ? (
                        <Loader2 className="w-5 h-5 text-[#087E8B] animate-spin" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-[#C7D2DA]" />
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#17232D]">
                        {step.title}
                      </div>
                      <p className="text-xs text-[#455563] mt-0.5">{step.desc}</p>
                    </div>
                  </div>

                  <div className="text-right text-[11px] font-mono shrink-0 hidden sm:block">
                    {done ? (
                      <span className="text-[#16A36A] font-semibold">{t.process.statusDone}</span>
                    ) : active ? (
                      <span className="text-[#087E8B] font-semibold">{t.process.statusActive}</span>
                    ) : (
                      <span className="text-[#647586]">{t.process.statusQueued}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => {
            setSimulatedError(false);
            setCompletedSteps(0);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] text-xs font-semibold text-[#17232D] hover:bg-[#E9EFF2]"
        >
          <RotateCcw className="w-3.5 h-3.5" /> {t.process.replayBtn}
        </button>

        <button
          type="button"
          onClick={() => navigate('/app/results')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#087E8B] text-white text-sm font-semibold hover:bg-[#066875] transition-colors"
        >
          <span>{t.process.viewResultsBtn}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
