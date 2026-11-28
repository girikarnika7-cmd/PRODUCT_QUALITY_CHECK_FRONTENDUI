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
import { ReferenceModel3DViewer } from '../components/three/ReferencePartModels';
import {
  HARDWARE_MODEL_SPECS,
  type HardwareModelId,
} from '../components/three/hardwareSpecs';
import { AlignmentDemo } from '../components/animations/AlignmentDemo';
import { InspectionScanDemo } from '../components/animations/InspectionScanDemo';
import { FeatureStatusChip } from '../components/StatusBadge';
import { useApp } from '../context/AppContext';
import { SPRING_TRANSITION } from '../lib/motion';
import type { FeatureStatus, LanguageCode } from '../types/inspection';

const MODEL_IDS: HardwareModelId[] = ['model-a', 'model-b', 'model-c', 'model-d'];

const PIPELINE_STAGES = [
  {
    num: '01',
    title: 'Read Drawing',
    detail: 'Extract features in millimetres and rank by geometric prominence.',
  },
  {
    num: '02',
    title: 'Find the Part',
    detail: 'Segment and isolate the physical part boundary in the photograph.',
  },
  {
    num: '03',
    title: 'Match Photo to Drawing',
    detail:
      'Run a quick shape screen followed by full checks of shortlisted candidates or flag UNKNOWN PART.',
  },
  {
    num: '04',
    title: 'Align Drawing to Photo',
    detail:
      'Apply rotation, scale, opposite-face mirroring, and perspective correction.',
  },
  {
    num: '05',
    title: 'Check Every Feature',
    detail:
      'Verify presence, size, and centre-to-centre position against tolerance and guard band.',
  },
  {
    num: '06',
    title: 'Generate Outputs',
    detail:
      'Produce one annotated image per photograph alongside CSV, JSON, and summary files.',
  },
];

const FEATURE_FAMILIES = [
  {
    title: 'Holes & Bolt Circles',
    detail:
      'Circular through-holes, blind holes, and concentric bolt-circle patterns fitted via circle estimation.',
  },
  {
    title: 'Openings, Windows & Pockets',
    detail:
      'Rectangular cutouts and internal pockets fitted via four-edge line fitting, rejecting ragged scratch texture.',
  },
  {
    title: 'Pins, Bosses & Notches',
    detail:
      'Raised bosses, locating pins, and outer rim indexing notches verified at expected angular positions.',
  },
  {
    title: 'Outlines, Bores & Rings',
    detail:
      'Classifies part geometry as round, rectangular, polygon, or irregular to select applicable feature families.',
  },
];

export function LandingPage() {
  const { t, language, setLanguage, displayPrefs } = useApp();
  const [techExpanded, setTechExpanded] = useState(false);
  const [heroModelId, setHeroModelId] = useState<HardwareModelId>('model-a');
  const [explodedModelId, setExplodedModelId] = useState<HardwareModelId>('model-a');
  const [activeModelId, setActiveModelId] = useState<HardwareModelId>('model-c');

  const activeSpec = HARDWARE_MODEL_SPECS[activeModelId];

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

      {/* HERO SECTION */}
      <section className="border-b border-[#DCE3E8] bg-[#FFFFFF]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING_TRANSITION}
            className="lg:col-span-5 space-y-6"
          >
            <div className="text-xs font-mono tracking-wide text-[#087E8B] font-semibold">
              INDUSTRIAL MACHINE-VISION INSPECTION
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

            <p className="text-base sm:text-lg text-[#455563] leading-relaxed max-w-xl">
              {t.hero.subheadline}
            </p>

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
              <span>Top-down photograph workflow</span>
              <span aria-hidden="true">·</span>
              <span>Drawing-based &amp; drawing-free modes</span>
              <span aria-hidden="true">·</span>
              <span>Guard-band uncertainty aware</span>
            </div>
          </motion.div>

          <div className="lg:col-span-7 space-y-3">
            <HeroFlange3D
              modelId={heroModelId}
              reducedMotion={displayPrefs.reducedMotionOverride}
            />
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <span className="text-[11px] font-mono text-[#647586]">
                ACTIVE 3D MODEL:
              </span>
              <div className="inline-flex flex-wrap gap-1.5">
                {MODEL_IDS.map((id) => {
                  const compactLabels: Record<HardwareModelId, string> = {
                    'model-a': 'Model A · 18H Flange',
                    'model-b': 'Model B · 4H Collar',
                    'model-c': 'Model C · Bracket (2H)',
                    'model-d': 'Model D · Groove (18H)',
                  };
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setHeroModelId(id)}
                      className={`px-2.5 py-1 rounded text-[11px] font-medium border transition-colors whitespace-nowrap shrink-0 ${
                        heroModelId === id
                          ? 'bg-[#087E8B] border-[#087E8B] text-white'
                          : 'bg-[#F2F5F7] border-[#DCE3E8] text-[#455563] hover:bg-[#E9EFF2]'
                      }`}
                    >
                      {compactLabels[id]}
                    </button>
                  );
                })}
              </div>
            </div>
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
            <p className="text-base text-[#455563] leading-relaxed">
              {t.landing.challengeBody}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-lg bg-[#FFFFFF] border border-[#DCE3E8]">
                <div className="text-sm font-semibold text-[#17232D]">
                  Repetitive Manual Checks
                </div>
                <p className="text-xs text-[#647586] mt-1 leading-relaxed">
                  Checking multi-hole patterns and notches one by one introduces operator fatigue.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#FFFFFF] border border-[#DCE3E8]">
                <div className="text-sm font-semibold text-[#17232D]">
                  Shift-to-Shift Variance
                </div>
                <p className="text-xs text-[#647586] mt-1 leading-relaxed">
                  Consistent digital rules verify every feature at its exact drawing coordinate.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#FFFFFF] border border-[#DCE3E8]">
                <div className="text-sm font-semibold text-[#17232D]">
                  Traceable Documentation
                </div>
                <p className="text-xs text-[#647586] mt-1 leading-relaxed">
                  Every inspected photograph leaves an annotated image, CSV, JSON, and summary.
                </p>
              </div>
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
                  <span>MODE 01 · DRAWING COMPARISON</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#17232D]">
                  {t.landing.drawingBasedTitle}
                </h3>
                <p className="text-sm text-[#455563] mt-2 leading-relaxed">
                  {t.landing.drawingBasedDesc}
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-[#455563]">
                  <li>• Matches photograph to the right engineering drawing or flags UNKNOWN PART</li>
                  <li>• Evaluates ± dimensional tolerance and detection thresholds separately</li>
                  <li>• Flags missing features, extra unknown features, and soft hole walls</li>
                </ul>
              </div>
              <div className="mt-6">
                <Link
                  to="/app/new"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087E8B] hover:text-[#066875]"
                >
                  <span>Try Drawing-Based Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-xl border border-[#DCE3E8] bg-[#F2F5F7] flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#087E8B] font-semibold mb-3">
                  <Ruler className="w-4 h-4" aria-hidden="true" />
                  <span>MODE 02 · REFERENCE-FREE GEOMETRY</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#17232D]">
                  {t.landing.drawingFreeTitle}
                </h3>
                <p className="text-sm text-[#455563] mt-2 leading-relaxed">
                  {t.landing.drawingFreeDesc}
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-[#455563]">
                  <li>• Measures outlines, holes, hole patterns, notches, rings, and openings</li>
                  <li>• Outputs exact pixel measurements when no reference size is supplied</li>
                  <li>• Converts geometry to estimated mm from a single known reference dimension</li>
                </ul>
              </div>
              <div className="mt-6">
                <Link
                  to="/app/new?mode=drawing-free"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087E8B] hover:text-[#066875]"
                >
                  <span>Try Drawing-Free Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HARDWARE EXPLORER: SCROLL-CONTROLLED EXPLODED 3D SECTION + GEOMETRY MODELS */}
      <section id="technology" className="py-14 lg:py-20 border-b border-[#DCE3E8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="space-y-6">
            <div className="max-w-3xl">
              <div className="text-xs font-mono text-[#087E8B] font-semibold mb-2">
                SCROLL-CONTROLLED 3D ASSEMBLY
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D]">
                {t.landing.explodedTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#455563] mt-2 leading-relaxed">
                {t.landing.explodedSubtitle}
              </p>
            </div>

            <ExplodedFlange3D
              modelId={explodedModelId}
              onModelChange={setExplodedModelId}
              reducedMotion={displayPrefs.reducedMotionOverride}
            />
          </div>

          {/* 3D Component Variant Explorer — Exact Hole Counts & Geometry Breakdown */}
          <div className="p-6 rounded-xl border border-[#DCE3E8] bg-[#FFFFFF] space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-[#087E8B] font-semibold">
                  3D HARDWARE ARCHITECTURE EXPLORER · CIRCULAR &amp; IRREGULAR COMPONENTS
                </div>
                <h3 className="font-display text-xl font-bold text-[#17232D] mt-1">
                  Separate 3D Models for Flanges, Collars &amp; Irregular Brackets
                </h3>
                <p className="text-xs sm:text-sm text-[#455563] mt-1">
                  Procedural 3D models built with genuine extruded through-holes, indexing notches, concentric grooves, and irregular contours derived from component geometry specs.
                </p>
              </div>

              <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-lg bg-[#E9EFF2] border border-[#DCE3E8]">
                {MODEL_IDS.map((mId) => (
                  <button
                    key={mId}
                    type="button"
                    onClick={() => setActiveModelId(mId)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      activeModelId === mId
                        ? 'bg-[#FFFFFF] text-[#17232D] shadow-sm font-semibold'
                        : 'text-[#455563] hover:text-[#17232D]'
                    }`}
                  >
                    {HARDWARE_MODEL_SPECS[mId].shortLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7">
                <ReferenceModel3DViewer
                  modelId={activeModelId}
                  reducedMotion={displayPrefs.reducedMotionOverride}
                />
              </div>

              <div className="lg:col-span-5 space-y-4">
                {/* Verified Geometry Telemetry Strip */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8]">
                    <div className="text-[10px] font-mono text-[#647586]">PERIPHERAL HOLES</div>
                    <div className="text-xl font-bold font-mono text-[#17232D] mt-0.5 tabular-nums">
                      {activeSpec.peripheralHoleCount}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8]">
                    <div className="text-[10px] font-mono text-[#647586]">CENTRAL BORES</div>
                    <div className="text-xl font-bold font-mono text-[#17232D] mt-0.5 tabular-nums">
                      {activeSpec.centralBoreCount}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-[#F2F5F7] border border-[#DCE3E8]">
                    <div className="text-[10px] font-mono text-[#647586]">FASTENERS</div>
                    <div className="text-xl font-bold font-mono text-[#087E8B] mt-0.5 tabular-nums">
                      {activeSpec.fastenerCount}
                    </div>
                  </div>
                </div>

                {/* Verified Reference Features vs Illustrative Layers */}
                <div className="p-4 rounded-lg bg-[#F8FAFB] border border-[#DCE3E8] space-y-3">
                  <div>
                    <div className="text-[11px] font-mono font-semibold text-[#087E8B] mb-1.5">
                      VERIFIED REFERENCE GEOMETRY
                    </div>
                    <ul className="space-y-1">
                      {activeSpec.verifiedFeatures.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs text-[#17232D]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#16A36A] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2.5 border-t border-[#DCE3E8]">
                    <div className="text-[11px] font-mono font-semibold text-[#B47814] mb-1.5">
                      ILLUSTRATIVE ASSEMBLY LAYERS (EXPLODED VIEW)
                    </div>
                    <ul className="space-y-1 text-xs text-[#455563]">
                      {activeSpec.illustrativeLayers.map((layer) => (
                        <li key={layer}>• {layer}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link
                  to={`/app/new?model=${activeModelId}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875] transition-colors"
                >
                  <span>Open {activeSpec.shortLabel} in Inspection Workspace</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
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
              <p className="text-sm sm:text-base text-[#455563] mt-2">
                {t.landing.alignmentSubtitle}
              </p>
            </div>
            <AlignmentDemo />
          </div>

          <div>
            <div className="max-w-2xl mb-6">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D]">
                {t.landing.scanTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#455563] mt-2">
                {t.landing.scanSubtitle}
              </p>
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
            <p className="text-sm sm:text-base text-[#455563] mt-2">
              Photos and engineering drawings move through six deterministic verification stages.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PIPELINE_STAGES.map((stage) => (
              <div
                key={stage.num}
                className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]"
              >
                <div className="text-xs font-mono font-semibold text-[#087E8B] mb-2">
                  {stage.num}. {stage.title}
                </div>
                <p className="text-sm text-[#455563] leading-relaxed">
                  {stage.detail}
                </p>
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
            <p className="text-sm text-[#455563] mt-2">
              Outline shape classification automatically determines whether round families (bore, round_rim, bolt_circle, rim_notches, rings) or general hole/pattern families apply.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURE_FAMILIES.map((item, idx) => (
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
                  <p className="text-xs text-[#455563] mt-2 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Expandable technical explanation for candidate detection sources */}
          <div className="mt-6 rounded-xl border border-[#DCE3E8] bg-[#F2F5F7]">
            <button
              type="button"
              onClick={() => setTechExpanded((v) => !v)}
              aria-expanded={techExpanded}
              className="w-full px-5 py-3.5 flex items-center justify-between text-left text-sm font-semibold text-[#17232D] hover:bg-[#E9EFF2] rounded-xl transition-colors"
            >
              <span>Technical Details: Candidate Detection Sources &amp; Geometric Fitting</span>
              {techExpanded ? (
                <ChevronUp className="w-4 h-4 text-[#087E8B]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#087E8B]" />
              )}
            </button>

            {techExpanded && (
              <div className="px-5 pb-5 pt-2 grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-[#DCE3E8] text-xs text-[#455563] leading-relaxed">
                <div>
                  <div className="font-mono font-semibold text-[#17232D] mb-1">
                    background
                  </div>
                  Regions matching backdrop colour inside the part silhouette—effective for through-holes and openings over a lit stage.
                </div>
                <div>
                  <div className="font-mono font-semibold text-[#17232D] mb-1">
                    surface
                  </div>
                  Regions measurably darker or brighter than surrounding machined metal—effective for blind holes and recessed pockets.
                </div>
                <div>
                  <div className="font-mono font-semibold text-[#17232D] mb-1">
                    edges
                  </div>
                  Regions enclosed by sharp intensity gradients—effective for shadowed windows, pins, and bosses. Round candidates use circle fitting; rectangular candidates use four-edge line fitting to reject ragged scratches.
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. FIVE INSPECTION STATUSES */}
      <section className="py-14 lg:py-20 border-b border-[#DCE3E8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D]">
              {t.landing.statusesTitle}
            </h2>
            <p className="text-sm text-[#455563] mt-2">
              Every feature status pairs an explicit written label and icon with its dedicated colour—never relying on hue alone.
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
                <span>METROLOGY RIGOR</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D]">
                {t.landing.toleranceTitle}
              </h2>
              <p className="text-sm text-[#455563] mt-3 leading-relaxed">
                Rather than guessing near a borderline limit, PRODUCT QUALITY CHECK separates dimensional acceptance from feature detection and applies a per-photograph guard band.
              </p>
            </div>

            {/* Visual Guard-Band Decision Scale Diagram */}
            <div className="p-4 rounded-xl bg-[#17232D] border border-[#2C3C4A] text-white">
              <div className="text-[11px] font-mono text-[#35D0BE] mb-2">
                GUARD-BAND DECISION SCALE (±0.15 mm NOMINAL · ±0.038 mm UNCERTAINTY)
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
                  NOMINAL 0.00
                </text>
                <text x="283" y="13" textAnchor="middle" fill="#DCE3E8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  +0.15
                </text>

                <text x="190" y="68" textAnchor="middle" fill="#16A36A" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                  OK (±0.112 mm)
                </text>
                <text x="97" y="68" textAnchor="middle" fill="#A3B832" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  GUARD BAND
                </text>
                <text x="283" y="68" textAnchor="middle" fill="#A3B832" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  GUARD BAND
                </text>
                <text x="45" y="68" textAnchor="middle" fill="#DC5454" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  FAIL
                </text>
                <text x="335" y="68" textAnchor="middle" fill="#DC5454" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  FAIL
                </text>
              </svg>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl border border-[#DCE3E8] bg-[#F2F5F7]">
              <h3 className="text-sm font-semibold text-[#17232D]">
                1. Dimensional Tolerance
              </h3>
              <p className="text-xs font-mono text-[#087E8B] mt-1">
                tolerance.default_mm / --tol
              </p>
              <p className="text-xs text-[#455563] mt-2 leading-relaxed">
                Determines whether the measured size and centre-to-centre coordinates meet the engineering drawing specification.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-[#DCE3E8] bg-[#F2F5F7]">
              <h3 className="text-sm font-semibold text-[#17232D]">
                2. Detection Tolerance
              </h3>
              <p className="text-xs font-mono text-[#087E8B] mt-1">
                pos: max(1.0 mm, ½ size) · size: max(1.5 mm, ½ size)
              </p>
              <p className="text-xs text-[#455563] mt-2 leading-relaxed">
                Determines how far a feature may be offset in position or size and still count as the same feature rather than missing or extra.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-[#DCE3E8] bg-[#F2F5F7]">
              <h3 className="text-sm font-semibold text-[#17232D]">
                Guard-Band Uncertainty
              </h3>
              <p className="text-xs text-[#455563] mt-2 leading-relaxed">
                Computed per photograph from pixel scale and measured edge scatter. Deviations falling within measurement uncertainty of the limit report NOT CONFIRMED instead of guessing.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-[#DCE3E8] bg-[#F2F5F7]">
              <h3 className="text-sm font-semibold text-[#17232D]">
                Soft Hole Walls
              </h3>
              <p className="text-xs text-[#455563] mt-2 leading-relaxed">
                A hole wall noticeably wider than the photograph&apos;s own sharp walls (due to chamfer glare or shadow) widens its diameter uncertainty and flags “Soft wall detected — diameter uncertainty increased.”
              </p>
            </div>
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
            <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
              <ImageIcon className="w-5 h-5 text-[#087E8B] mb-3" />
              <h3 className="text-sm font-semibold text-[#17232D]">
                Annotated Image
              </h3>
              <p className="text-xs text-[#455563] mt-1.5 leading-relaxed">
                One high-contrast visual overlay per inspected photograph showing OK, DETECTED, DEVIATES, MISSING, and UNKNOWN markers.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
              <FileSpreadsheet className="w-5 h-5 text-[#087E8B] mb-3" />
              <h3 className="text-sm font-semibold text-[#17232D]">
                Feature CSV
              </h3>
              <p className="text-xs text-[#455563] mt-1.5 leading-relaxed">
                Spreadsheet-ready nominal, measured, deviation, uncertainty, method, and status columns for SPC workflows.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
              <ScanLine className="w-5 h-5 text-[#087E8B] mb-3" />
              <h3 className="text-sm font-semibold text-[#17232D]">
                Structured JSON
              </h3>
              <p className="text-xs text-[#455563] mt-1.5 leading-relaxed">
                Machine-readable alignment transform, feature coordinates, warnings, and overall verdict payload.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8]">
              <FileText className="w-5 h-5 text-[#087E8B] mb-3" />
              <h3 className="text-sm font-semibold text-[#17232D]">
                Inspection Summary
              </h3>
              <p className="text-xs text-[#455563] mt-1.5 leading-relaxed">
                Print-ready verification verdict (PERFECT, NOT CONFIRMED, MISMATCH, or UNKNOWN PART) with mismatch reasons.
              </p>
            </div>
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
              Explore the interactive frontend workspace with sample flange, collar, bracket, and drawing-free inspections.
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
              PRODUCT QUALITY CHECK
            </div>
            <p className="mt-2 text-[#647586] leading-relaxed">
              Industrial machine-vision and dimensional part inspection frontend prototype.
            </p>
          </div>
          <div>
            <div className="font-semibold text-[#17232D] mb-2">Product</div>
            <ul className="space-y-1.5">
              <li>
                <Link to="/app" className="hover:text-[#087E8B]">
                  Workspace Overview
                </Link>
              </li>
              <li>
                <Link to="/app/new" className="hover:text-[#087E8B]">
                  New Inspection
                </Link>
              </li>
              <li>
                <Link to="/app/camera" className="hover:text-[#087E8B]">
                  Camera Guidance
                </Link>
              </li>
              <li>
                <Link to="/app/results" className="hover:text-[#087E8B]">
                  Inspection Results
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-[#17232D] mb-2">Documentation</div>
            <ul className="space-y-1.5">
              <li>
                <a href="#how-it-works" className="hover:text-[#087E8B]">
                  Six-Stage Pipeline
                </a>
              </li>
              <li>
                <a href="#technology" className="hover:text-[#087E8B]">
                  3D Hardware Explorer
                </a>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#087E8B]">
                  Demo Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-[#087E8B]">
                  Demo Signup
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-[#17232D] mb-2">
              Language &amp; Contact
            </div>
            <select
              aria-label="Footer language selector"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="px-2.5 py-1.5 rounded border border-[#DCE3E8] bg-[#F2F5F7] text-xs font-medium text-[#17232D] mb-2"
            >
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
              <option value="hi">हिन्दी (Hindi)</option>
            </select>
            <p className="text-[#647586]">
              Contact placeholder — configure enterprise contact details upon deployment.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
