import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Layers,
  Ruler,
  ScanLine,
  ShieldCheck,
} from 'lucide-react';
import { PublicNavbar } from '../components/layout/PublicNavbar';
import { HeroFlange3D } from '../components/three/HeroFlange3D';
import { ExplodedFlange3D } from '../components/three/ExplodedFlange3D';
import { HARDWARE_MODEL_SPECS } from '../components/three/hardwareSpecs';
import { AlignmentDemo } from '../components/animations/AlignmentDemo';
import { InspectionScanDemo } from '../components/animations/InspectionScanDemo';
import { ExpandableParagraph } from '../components/ExpandableParagraph';
import { FeatureStatusChip } from '../components/StatusBadge';
import { useApp } from '../context/AppContext';
import { localizeHardwareSpec } from '../i18n/localizedData';
import { SPRING_TRANSITION } from '../lib/motion';
import type { FeatureStatus, LanguageCode } from '../types/inspection';

export function LandingPage() {
  const { t, language, setLanguage, displayPrefs } = useApp();
  const [techExpanded, setTechExpanded] = useState(false);

  const primarySpec = localizeHardwareSpec(HARDWARE_MODEL_SPECS['model-a'], language);

  const statusCards: { status: FeatureStatus; label: string; desc: string }[] = [
    { status: 'OK', label: t.statuses.okLabel, desc: t.statuses.okDesc },
    {
      status: 'DETECTED',
      label: t.statuses.detectedLabel,
      desc: t.statuses.detectedDesc,
    },
    {
      status: 'DEVIATES',
      label: t.statuses.deviatesLabel,
      desc: t.statuses.deviatesDesc,
    },
    {
      status: 'MISSING',
      label: t.statuses.missingLabel,
      desc: t.statuses.missingDesc,
    },
    {
      status: 'NOT MEASURED',
      label: t.statuses.notMeasuredLabel,
      desc: t.statuses.notMeasuredDesc,
    },
  ];

  return (
    <div id="top" className="min-h-screen bg-[#F2F5F7] text-[#17232D]">
      <PublicNavbar />

      {/* HERO SECTION — Single 3D Hardware Model Only */}
      <section className="border-b border-[#DCE3E8] bg-[#FFFFFF]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING_TRANSITION}
            className="lg:col-span-5 space-y-6"
          >
            <div className="text-xs font-mono tracking-wide text-[#087E8B] font-semibold">
              {t.hero.eyebrow}
            </div>

            <h1
              className="font-display font-bold tracking-tight text-[#17232D] leading-[1.12]"
              style={{
                fontSize: 'clamp(2.15rem, 3.8vw, 3.35rem)',
                textWrap: 'balance',
              }}
            >
              {t.hero.headline}
            </h1>

            <ExpandableParagraph
              collapsedLines={3}
              className="text-base sm:text-lg text-[#455563] leading-relaxed max-w-xl"
            >
              {t.hero.subheadline}
            </ExpandableParagraph>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/app/new"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md text-sm font-semibold bg-[#087E8B] text-white hover:bg-[#066875] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="#technology"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md text-sm font-medium border border-[#DCE3E8] bg-[#F2F5F7] text-[#17232D] hover:bg-[#E9EFF2] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>

            <div className="pt-4 border-t border-[#DCE3E8] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#647586]">
              <span>{t.hero.bullet1}</span>
              <span aria-hidden="true">·</span>
              <span>{t.hero.bullet2}</span>
              <span aria-hidden="true">·</span>
              <span>{t.hero.bullet3}</span>
            </div>
          </motion.div>

          <div className="lg:col-span-7">
            <HeroFlange3D
              modelId="model-a"
              reducedMotion={displayPrefs.reducedMotionOverride}
            />
          </div>
        </div>
      </section>

      {/* 1. THE INSPECTION CHALLENGE */}
      <section className="py-14 lg:py-20 border-b border-[#DCE3E8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D] leading-tight">
              {t.landing.challengeTitle}
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <ExpandableParagraph
              collapsedLines={2}
              className="text-base text-[#455563] leading-relaxed"
            >
              {t.landing.challengeBody}
            </ExpandableParagraph>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {t.landing.challengeCards.map((card) => (
                <div key={card.title} className="p-4 rounded-lg bg-[#FFFFFF] border border-[#DCE3E8]">
                  <div className="text-sm font-semibold text-[#17232D]">
                    {card.title}
                  </div>
                  <ExpandableParagraph
                    collapsedLines={2}
                    className="text-xs text-[#647586] mt-1 leading-relaxed"
                  >
                    {card.body}
                  </ExpandableParagraph>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. TWO INSPECTION MODES */}
      <section id="features" className="py-14 lg:py-20 bg-[#FFFFFF] border-b border-[#DCE3E8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D]">
              {t.landing.modesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 sm:p-8 rounded-xl border border-[#DCE3E8] bg-[#F2F5F7] flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#087E8B] font-semibold mb-3">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  <span>{t.landing.mode1Eyebrow}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#17232D]">
                  {t.landing.drawingBasedTitle}
                </h3>
                <ExpandableParagraph
                  collapsedLines={2}
                  className="text-sm text-[#455563] mt-2 leading-relaxed"
                >
                  {t.landing.drawingBasedDesc}
                </ExpandableParagraph>
                <ul className="mt-4 space-y-1.5 text-xs text-[#455563]">
                  {t.landing.drawingBasedBullets.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-6">
                <Link
                  to="/app/new"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087E8B] hover:text-[#066875]"
                >
                  <span>{t.landing.drawingBasedCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-xl border border-[#DCE3E8] bg-[#F2F5F7] flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#087E8B] font-semibold mb-3">
                  <Ruler className="w-4 h-4" aria-hidden="true" />
                  <span>{t.landing.mode2Eyebrow}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#17232D]">
                  {t.landing.drawingFreeTitle}
                </h3>
                <ExpandableParagraph
                  collapsedLines={2}
                  className="text-sm text-[#455563] mt-2 leading-relaxed"
                >
                  {t.landing.drawingFreeDesc}
                </ExpandableParagraph>
                <ul className="mt-4 space-y-1.5 text-xs text-[#455563]">
                  {t.landing.drawingFreeBullets.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-6">
                <Link
                  to="/app/results"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087E8B] hover:text-[#066875]"
                >
                  <span>{t.landing.drawingFreeCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SINGLE 3D HARDWARE ARCHITECTURE EXPLORER */}
      <section id="technology" className="py-14 lg:py-20 border-b border-[#DCE3E8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-3xl">
            <div className="text-xs font-mono text-[#087E8B] font-semibold mb-2">
              {t.landing.explodedEyebrow}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D]">
              {t.landing.explodedTitle}
            </h2>
            <ExpandableParagraph
              collapsedLines={2}
              className="text-sm sm:text-base text-[#455563] mt-2 leading-relaxed"
            >
              {t.landing.explodedSubtitle}
            </ExpandableParagraph>
          </div>

          <ExplodedFlange3D
            reducedMotion={displayPrefs.reducedMotionOverride}
          />

          {/* Verified Geometry Summary Strip for the single 18-hole flange */}
          <div className="p-6 rounded-xl border border-[#DCE3E8] bg-[#FFFFFF] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-3">
              <div className="text-xs font-mono font-semibold text-[#087E8B]">
                {t.landing.primarySpecEyebrow}
              </div>
              <h3 className="font-display text-lg font-bold text-[#17232D]">
                {primarySpec.title}
              </h3>
              <ExpandableParagraph
                collapsedLines={2}
                className="text-xs sm:text-sm text-[#455563] leading-relaxed"
              >
                {primarySpec.geometrySummary}
              </ExpandableParagraph>
            </div>

            <div className="lg:col-span-4 space-y-2">
              <div className="text-[11px] font-mono font-semibold text-[#087E8B]">
                {t.landing.verifiedFeaturesHeading}
              </div>
              <ul className="space-y-1">
                {primarySpec.verifiedFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-xs text-[#17232D]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#16A36A] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8]">
                  <div className="text-[10px] font-mono text-[#647586]">{t.landing.peripheralHolesLabel}</div>
                  <div className="text-xl font-bold font-mono text-[#17232D] mt-0.5 tabular-nums">
                    {primarySpec.peripheralHoleCount}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8]">
                  <div className="text-[10px] font-mono text-[#647586]">{t.landing.centralBoreLabel}</div>
                  <div className="text-xl font-bold font-mono text-[#17232D] mt-0.5 tabular-nums">
                    {primarySpec.centralBoreCount}
                  </div>
                </div>
              </div>
              <Link
                to="/app/new"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875] transition-colors"
              >
                <span>{t.landing.finalCtaButton}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DRAWING-TO-PHOTO ALIGNMENT & MACHINE-VISION SCANNING */}
      <section className="py-14 lg:py-20 bg-[#FFFFFF] border-b border-[#DCE3E8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 space-y-12">
          <div>
            <div className="max-w-2xl mb-6">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D]">
                {t.landing.alignmentTitle}
              </h2>
              <ExpandableParagraph
                collapsedLines={2}
                className="text-sm sm:text-base text-[#455563] mt-2 leading-relaxed"
              >
                {t.landing.alignmentSubtitle}
              </ExpandableParagraph>
            </div>
            <AlignmentDemo />
          </div>

          <div>
            <div className="max-w-2xl mb-6">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D]">
                {t.landing.scanTitle}
              </h2>
              <ExpandableParagraph
                collapsedLines={2}
                className="text-sm sm:text-base text-[#455563] mt-2 leading-relaxed"
              >
                {t.landing.scanSubtitle}
              </ExpandableParagraph>
            </div>
            <InspectionScanDemo />
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS: SIX-STAGE PIPELINE */}
      <section id="how-it-works" className="py-14 lg:py-20 border-b border-[#DCE3E8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D]">
              {t.landing.pipelineTitle}
            </h2>
            <ExpandableParagraph
              collapsedLines={2}
              className="text-sm sm:text-base text-[#455563] mt-2 leading-relaxed"
            >
              {t.landing.pipelineSubtitle}
            </ExpandableParagraph>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.landing.pipelineStages.map((stage) => (
              <div
                key={stage.num}
                className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]"
              >
                <div className="text-xs font-mono font-semibold text-[#087E8B] mb-2">
                  {stage.num}. {stage.title}
                </div>
                <ExpandableParagraph
                  collapsedLines={2}
                  className="text-sm text-[#455563] leading-relaxed"
                >
                  {stage.detail}
                </ExpandableParagraph>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FEATURE DETECTION & CANDIDATE SOURCES */}
      <section className="py-14 lg:py-20 bg-[#FFFFFF] border-b border-[#DCE3E8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D]">
              {t.landing.featureDetectionTitle}
            </h2>
            <ExpandableParagraph
              collapsedLines={2}
              className="text-sm text-[#455563] mt-2 leading-relaxed"
            >
              {t.landing.featureDetectionSubtitle}
            </ExpandableParagraph>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.landing.featureFamilies.map((item, idx) => (
              <div
                key={item.title}
                className="p-5 rounded-xl border border-[#DCE3E8] bg-[#F2F5F7] flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="h-20 rounded-lg bg-[#17232D] border border-[#2C3C4A] mb-3.5 relative overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 precision-grid-dark opacity-70 pointer-events-none" />
                    <svg viewBox="0 0 160 72" className="w-full h-full relative z-10">
                      {idx === 0 && (
                        <g stroke="#35D0BE" fill="none" strokeWidth="1.5">
                          <circle cx="80" cy="36" r="24" strokeDasharray="3 3" opacity="0.7" />
                          <circle cx="80" cy="36" r="10" stroke="#B8C2CC" />
                          {[25, 50, 75, 145, 170, 195, 265, 290, 315].map((d) => (
                            <circle
                              key={d}
                              cx={80 + Math.cos((d * Math.PI) / 180) * 24}
                              cy={36 + Math.sin((d * Math.PI) / 180) * 24}
                              r="3"
                              fill="#17232D"
                              stroke="#16A36A"
                            />
                          ))}
                        </g>
                      )}
                      {idx === 1 && (
                        <g stroke="#35D0BE" fill="none" strokeWidth="1.5">
                          <rect x="34" y="14" width="92" height="44" rx="4" stroke="#B8C2CC" />
                          <rect x="56" y="24" width="48" height="24" rx="2" stroke="#35D0BE" />
                          <line x1="48" y1="24" x2="112" y2="24" stroke="#16A36A" strokeDasharray="3 2" />
                          <line x1="48" y1="48" x2="112" y2="48" stroke="#16A36A" strokeDasharray="3 2" />
                        </g>
                      )}
                      {idx === 2 && (
                        <g stroke="#35D0BE" fill="none" strokeWidth="1.5">
                          <path d="M 38 48 A 50 50 0 0 1 74 20 L 74 27 L 86 27 L 86 20 A 50 50 0 0 1 122 48" stroke="#B8C2CC" strokeWidth="2" />
                          <circle cx="80" cy="24" r="11" stroke="#35D0BE" strokeDasharray="3 2" />
                          <circle cx="54" cy="48" r="5" fill="#16A36A" fillOpacity="0.25" stroke="#16A36A" />
                          <circle cx="106" cy="48" r="5" fill="#16A36A" fillOpacity="0.25" stroke="#16A36A" />
                        </g>
                      )}
                      {idx === 3 && (
                        <g stroke="#35D0BE" fill="none" strokeWidth="1.4">
                          <circle cx="42" cy="36" r="16" stroke="#B8C2CC" />
                          <rect x="68" y="20" width="28" height="32" rx="3" stroke="#35D0BE" />
                          <polygon points="120,20 136,28 136,44 120,52 106,44 106,28" stroke="#16A36A" />
                        </g>
                      )}
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-[#17232D]">
                    {item.title}
                  </h3>
                  <ExpandableParagraph
                    collapsedLines={2}
                    className="text-xs text-[#455563] mt-2 leading-relaxed"
                  >
                    {item.detail}
                  </ExpandableParagraph>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-[#DCE3E8] bg-[#F2F5F7]">
            <button
              type="button"
              onClick={() => setTechExpanded((v) => !v)}
              aria-expanded={techExpanded}
              className="w-full px-5 py-3.5 flex items-center justify-between text-left text-sm font-semibold text-[#17232D] hover:bg-[#E9EFF2] rounded-xl transition-colors"
            >
              <span>{t.landing.techDetailsToggle}</span>
              {techExpanded ? (
                <ChevronUp className="w-4 h-4 text-[#087E8B]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#087E8B]" />
              )}
            </button>

            {techExpanded && (
              <div className="px-5 pb-5 pt-2 grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-[#DCE3E8] text-xs text-[#455563] leading-relaxed">
                {t.landing.techSources.map((src) => (
                  <div key={src.key}>
                    <div className="font-mono font-semibold text-[#17232D] mb-1">
                      {src.key}
                    </div>
                    {src.detail}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. FIVE INSPECTION STATUSES (Never collapse status badges/labels!) */}
      <section className="py-14 lg:py-20 border-b border-[#DCE3E8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D]">
              {t.landing.statusesTitle}
            </h2>
            <p className="text-sm text-[#455563] mt-2">
              {t.landing.statusesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {statusCards.map((item) => (
              <div
                key={item.status}
                className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] flex flex-col justify-between"
              >
                <div>
                  <FeatureStatusChip status={item.status} />
                  <p className="text-xs text-[#455563] mt-3 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TOLERANCE, GUARD BAND & UNCERTAINTY */}
      <section className="py-14 lg:py-20 bg-[#FFFFFF] border-b border-[#DCE3E8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#087E8B] font-semibold mb-2">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>{t.landing.metrologyEyebrow}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D]">
                {t.landing.toleranceTitle}
              </h2>
              <ExpandableParagraph
                collapsedLines={2}
                className="text-sm text-[#455563] mt-3 leading-relaxed"
              >
                {t.landing.toleranceSubtitle}
              </ExpandableParagraph>
            </div>

            <div className="p-4 rounded-xl bg-[#17232D] border border-[#2C3C4A] text-white">
              <div className="text-[11px] font-mono text-[#35D0BE] mb-2">
                {t.landing.guardBandScaleTitle}
              </div>
              <svg viewBox="0 0 380 86" className="w-full h-auto">
                <rect x="20" y="28" width="55" height="16" rx="2" fill="#DC5454" opacity="0.85" />
                <rect x="75" y="28" width="45" height="16" fill="#A3B832" opacity="0.85" />
                <rect x="120" y="28" width="140" height="16" fill="#16A36A" opacity="0.9" />
                <rect x="260" y="28" width="45" height="16" fill="#A3B832" opacity="0.85" />
                <rect x="305" y="28" width="55" height="16" rx="2" fill="#DC5454" opacity="0.85" />

                <line x1="97" y1="18" x2="97" y2="54" stroke="#DCE3E8" strokeWidth="1.5" strokeDasharray="3 2" />
                <line x1="190" y1="16" x2="190" y2="54" stroke="#FFFFFF" strokeWidth="1.5" />
                <line x1="283" y1="18" x2="283" y2="54" stroke="#DCE3E8" strokeWidth="1.5" strokeDasharray="3 2" />

                <text x="97" y="13" textAnchor="middle" fill="#DCE3E8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  -0.15
                </text>
                <text x="190" y="12" textAnchor="middle" fill="#35D0BE" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  {t.landing.guardBandNominal}
                </text>
                <text x="283" y="13" textAnchor="middle" fill="#DCE3E8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  +0.15
                </text>

                <text x="190" y="68" textAnchor="middle" fill="#16A36A" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                  {t.statuses.okLabel}
                </text>
                <text x="97" y="68" textAnchor="middle" fill="#A3B832" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  {t.landing.guardBandLabel}
                </text>
                <text x="283" y="68" textAnchor="middle" fill="#A3B832" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  {t.landing.guardBandLabel}
                </text>
                <text x="45" y="68" textAnchor="middle" fill="#DC5454" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  {t.landing.guardBandFail}
                </text>
                <text x="335" y="68" textAnchor="middle" fill="#DC5454" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  {t.landing.guardBandFail}
                </text>
              </svg>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.landing.toleranceCards.map((card) => (
              <div key={card.title} className="p-5 rounded-xl border border-[#DCE3E8] bg-[#F2F5F7]">
                <h3 className="text-sm font-semibold text-[#17232D]">
                  {card.title}
                </h3>
                {card.formula && (
                  <p className="text-xs font-mono text-[#087E8B] mt-1">
                    {card.formula}
                  </p>
                )}
                <ExpandableParagraph
                  collapsedLines={2}
                  className="text-xs text-[#455563] mt-2 leading-relaxed"
                >
                  {card.body}
                </ExpandableParagraph>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. REPORTS & OUTPUTS */}
      <section id="about" className="py-14 lg:py-20 border-b border-[#DCE3E8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D]">
              {t.landing.reportsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[ImageIcon, FileSpreadsheet, ScanLine, FileText].map((Icon, idx) => {
              const card = t.landing.reportCards[idx];
              if (!card) return null;
              return (
                <div key={card.title} className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
                  <Icon className="w-5 h-5 text-[#087E8B] mb-3" />
                  <h3 className="text-sm font-semibold text-[#17232D]">
                    {card.title}
                  </h3>
                  <ExpandableParagraph
                    collapsedLines={2}
                    className="text-xs text-[#455563] mt-1.5 leading-relaxed"
                  >
                    {card.body}
                  </ExpandableParagraph>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA & QUIET FOOTER */}
      <section className="py-16 bg-[#17232D] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              {t.landing.finalCtaTitle}
            </h2>
            <p className="text-sm text-[#B8C2CC] mt-2 max-w-xl">
              {t.landing.finalCtaSubtitle}
            </p>
          </div>
          <Link
            to="/app"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md text-sm font-semibold bg-[#087E8B] text-white hover:bg-[#35D0BE] hover:text-[#17232D] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.landing.finalCtaButton}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <footer className="bg-[#FFFFFF] border-t border-[#DCE3E8] py-10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs text-[#455563]">
          <div>
            <div className="font-display font-bold text-sm text-[#17232D]">
              {t.brand}
            </div>
            <p className="mt-2 text-[#647586] leading-relaxed">
              {t.landing.footerTagline}
            </p>
          </div>
          <div>
            <div className="font-semibold text-[#17232D] mb-2">{t.landing.footerWorkspace}</div>
            <ul className="space-y-1.5">
              <li>
                <Link to="/app" className="hover:text-[#087E8B]">
                  {t.sidebar.overview}
                </Link>
              </li>
              <li>
                <Link to="/app/new" className="hover:text-[#087E8B]">
                  {t.sidebar.newInspection}
                </Link>
              </li>
              <li>
                <Link to="/app/history" className="hover:text-[#087E8B]">
                  {t.sidebar.historyAndReports}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-[#17232D] mb-2">{t.landing.footerDocs}</div>
            <ul className="space-y-1.5">
              <li>
                <a href="#how-it-works" className="hover:text-[#087E8B]">
                  {t.landing.pipelineTitle}
                </a>
              </li>
              <li>
                <a href="#technology" className="hover:text-[#087E8B]">
                  {t.landing.explodedTitle}
                </a>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#087E8B]">
                  {t.landing.footerDemoLogin}
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-[#087E8B]">
                  {t.landing.footerDemoSignup}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-[#17232D] mb-2">
              {t.landing.footerLangContact}
            </div>
            <select
              aria-label="Footer language selector"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="px-2.5 py-1.5 rounded border border-[#DCE3E8] bg-[#F2F5F7] text-xs font-medium text-[#17232D] mb-2"
            >
              <option value="en">{t.nav.langEnglish}</option>
              <option value="kn">{t.nav.langKannada}</option>
              <option value="hi">{t.nav.langHindi}</option>
            </select>
            <p className="text-[#647586]">
              {t.landing.footerContactNote}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
