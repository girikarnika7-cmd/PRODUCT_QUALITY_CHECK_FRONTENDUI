import { useEffect, useState, type ChangeEvent, type DragEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Eye,
  FileText,
  Image as ImageIcon,
  Layers,
  Play,
  RotateCcw,
  Ruler,
  ScanLine,
  Trash2,
  Upload,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SPRING_TRANSITION } from '../lib/motion';
import {
  HARDWARE_MODEL_SPECS,
  type HardwareModelId,
} from '../components/three/hardwareSpecs';
import type { InspectionMode } from '../types/inspection';

interface LocalFileInfo {
  name: string;
  sizeLabel: string;
  previewUrl: string | null;
  presetModelId?: HardwareModelId | null;
}

const SAMPLE_MODEL_ORDER: HardwareModelId[] = [
  'model-a',
  'model-b',
  'model-c',
  'model-d',
];

const MODEL_SUGGESTED_CASE: Record<HardwareModelId, string> = {
  'model-a': 'INSP-2026-0842',
  'model-b': 'INSP-2026-0841',
  'model-c': 'INSP-2026-0840',
  'model-d': 'INSP-2026-0842',
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function revokeIfBlob(url: string | null | undefined) {
  if (url && url.startsWith('blob:')) {
    URL.revokeObjectURL(url);
  }
}

function ProceduralPartSvg({
  modelId,
  showOverlay,
  scanning,
  zoom,
}: {
  modelId: HardwareModelId;
  showOverlay: boolean;
  scanning: boolean;
  zoom: number;
}) {
  const spec = HARDWARE_MODEL_SPECS[modelId];
  const scaleCoord = modelId === 'model-c' ? 54 : 46;

  return (
    <div className="w-full h-full overflow-auto flex items-center justify-center p-2">
      <svg
        viewBox="0 0 320 240"
        style={{ transform: `scale(${zoom})` }}
        className="w-full max-h-full transition-transform duration-200"
        aria-label={`Procedural sample diagram for ${spec.title}`}
      >
        <defs>
          <radialGradient id={`procPartMetal-${modelId}`} cx="42%" cy="38%" r="68%">
            <stop offset="0%" stopColor="#DCE5EE" />
            <stop offset="56%" stopColor="#8E9DAC" />
            <stop offset="100%" stopColor="#4A5866" />
          </radialGradient>
        </defs>

        <g transform="translate(160, 120)">
          {modelId === 'model-c' ? (
            <>
              <path
                d="M -98 -22 A 30 30 0 0 1 -70 -54 L 72 -54 A 30 30 0 0 1 95 -22 L 78 58 Q 68 72 42 72 L -44 72 Q -62 72 -62 52 L -62 12 Q -88 6 -98 -22 Z"
                fill={`url(#procPartMetal-${modelId})`}
                stroke={showOverlay ? '#35D0BE' : '#DCE3E8'}
                strokeWidth={showOverlay ? '2.2' : '1.4'}
              />
              <rect
                x="-34"
                y="-18"
                width="64"
                height="58"
                fill="#17232D"
                stroke={showOverlay ? '#16A36A' : '#94A3B3'}
                strokeWidth="2"
              />
              <circle
                cx="73"
                cy="-24"
                r="12"
                fill="#DCE5EE"
                stroke={showOverlay ? '#A3B832' : '#647586'}
                strokeWidth="1.8"
              />
              {spec.holes.map((h, i) => (
                <circle
                  key={h.id}
                  cx={h.x * scaleCoord}
                  cy={h.z * scaleCoord}
                  r={h.radius * scaleCoord}
                  fill="#17232D"
                  stroke={
                    showOverlay
                      ? i === 0
                        ? '#16A36A'
                        : '#DC5454'
                      : '#DCE3E8'
                  }
                  strokeWidth="2"
                />
              ))}
            </>
          ) : modelId === 'model-b' ? (
            <>
              <circle
                cx="0"
                cy="0"
                r="92"
                fill={`url(#procPartMetal-${modelId})`}
                stroke={showOverlay ? '#35D0BE' : '#DCE3E8'}
                strokeWidth={showOverlay ? '2.2' : '1.4'}
              />
              <path
                d="M -92 -34 L -62 -25 L -50 -56 L -68 -74 Z"
                fill="#17232D"
                stroke={showOverlay ? '#E5A12A' : '#94A3B3'}
                strokeWidth="1.8"
              />
              <circle
                cx="0"
                cy="0"
                r="48"
                fill="#CBD6E0"
                stroke={showOverlay ? '#8AB4F8' : '#7A8B9C'}
                strokeWidth="1.6"
                strokeDasharray={showOverlay ? '5 3' : undefined}
              />
              <circle
                cx="0"
                cy="0"
                r="23"
                fill="#17232D"
                stroke={showOverlay ? '#16A36A' : '#DCE3E8'}
                strokeWidth="2.2"
              />
              {spec.holes.map((h, i) => (
                <circle
                  key={h.id}
                  cx={h.x * scaleCoord}
                  cy={h.z * scaleCoord}
                  r={h.radius * scaleCoord * 1.15}
                  fill="#17232D"
                  stroke={
                    showOverlay
                      ? i === 0
                        ? '#A3B832'
                        : '#16A36A'
                      : h.countersunk
                        ? '#E2EBF3'
                        : '#94A3B3'
                  }
                  strokeWidth="2"
                />
              ))}
            </>
          ) : (
            <>
              <circle
                cx="0"
                cy="0"
                r="100"
                fill={`url(#procPartMetal-${modelId})`}
                stroke={showOverlay ? '#35D0BE' : '#DCE3E8'}
                strokeWidth={showOverlay ? '2.2' : '1.4'}
              />
              <path
                d="M -98 20 L -78 14 A 78 78 0 0 1 -73 56 L -86 62 A 100 100 0 0 1 -98 20 Z"
                fill="#17232D"
                stroke={showOverlay ? '#E5A12A' : '#647586'}
                strokeWidth="1.8"
              />
              <circle
                cx="0"
                cy="0"
                r="72"
                fill={modelId === 'model-d' ? '#25313D' : '#33414F'}
                stroke={showOverlay ? '#8AB4F8' : '#647586'}
                strokeWidth="1.5"
                strokeDasharray={showOverlay ? '5 4' : undefined}
              />
              <circle
                cx="0"
                cy="0"
                r="49"
                fill={`url(#procPartMetal-${modelId})`}
                stroke="#94A3B3"
                strokeWidth="1.4"
              />
              <circle
                cx="0"
                cy="0"
                r="26"
                fill="#17232D"
                stroke={showOverlay ? '#16A36A' : '#DCE3E8'}
                strokeWidth="2.2"
              />
              {spec.holes.map((h, idx) => (
                <circle
                  key={h.id}
                  cx={h.x * scaleCoord}
                  cy={h.z * scaleCoord}
                  r={h.radius * scaleCoord}
                  fill="#17232D"
                  stroke={
                    showOverlay
                      ? idx === 10
                        ? '#A3B832'
                        : idx === 13
                          ? '#DC5454'
                          : idx === 17
                            ? '#C0448A'
                            : '#16A36A'
                      : '#DCE3E8'
                  }
                  strokeWidth={showOverlay ? '2' : '1.1'}
                />
              ))}
            </>
          )}
        </g>

        {scanning && (
          <motion.line
            x1="20"
            x2="300"
            initial={{ y1: 20, y2: 20 }}
            animate={{ y1: [20, 220, 20], y2: [20, 220, 20] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            stroke="#35D0BE"
            strokeWidth="2.2"
          />
        )}
      </svg>
    </div>
  );
}

export function NewInspectionPage() {
  const { t, drawings, setPendingInspection, setActiveCaseId } = useApp();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialMode: InspectionMode =
    searchParams.get('mode') === 'drawing-free'
      ? 'drawing-free'
      : 'drawing-based';

  const modelParam = searchParams.get('model') as HardwareModelId | null;
  const initialModelId: HardwareModelId =
    modelParam && SAMPLE_MODEL_ORDER.includes(modelParam)
      ? modelParam
      : 'model-a';

  const initialSpec = HARDWARE_MODEL_SPECS[initialModelId];

  const [mode, setMode] = useState<InspectionMode>(initialMode);
  const [partFile, setPartFile] = useState<LocalFileInfo | null>(() => ({
    name: `${initialSpec.id}-sample.svg`,
    sizeLabel: `${initialSpec.peripheralHoleCount} holes · ${initialSpec.centralBoreCount} bore (Procedural Demo)`,
    previewUrl: null,
    presetModelId: initialModelId,
  }));
  const [drawingFile, setDrawingFile] = useState<LocalFileInfo | null>(null);
  const [selectedDrawingId, setSelectedDrawingId] = useState<string>(
    drawings[0]?.id ?? 'drw-flange-01',
  );
  const [referenceMm, setReferenceMm] = useState<string>('');
  const [sampleOutcome, setSampleOutcome] = useState<string>(
    MODEL_SUGGESTED_CASE[initialModelId],
  );
  const [dragActive, setDragActive] = useState(false);
  const [zoom, setZoom] = useState<number>(1);
  const [showOverlayPreview, setShowOverlayPreview] = useState<boolean>(false);
  const [simScanning, setSimScanning] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      revokeIfBlob(partFile?.previewUrl);
      revokeIfBlob(drawingFile?.previewUrl);
    };
  }, [partFile, drawingFile]);

  const activePresetModelId: HardwareModelId | null =
    partFile?.presetModelId ?? null;
  const activePresetSpec = activePresetModelId
    ? HARDWARE_MODEL_SPECS[activePresetModelId]
    : null;

  const assignPartFile = (file: File) => {
    revokeIfBlob(partFile?.previewUrl);
    const previewUrl = file.type.startsWith('image/')
      ? URL.createObjectURL(file)
      : null;
    setPartFile({
      name: file.name,
      sizeLabel: formatBytes(file.size),
      previewUrl,
      presetModelId: null,
    });
    setZoom(1);
    setShowOverlayPreview(false);
    setSimScanning(false);
    setError(null);
  };

  const assignDrawingFile = (file: File) => {
    revokeIfBlob(drawingFile?.previewUrl);
    const previewUrl = file.type.startsWith('image/')
      ? URL.createObjectURL(file)
      : null;
    setDrawingFile({
      name: file.name,
      sizeLabel: formatBytes(file.size),
      previewUrl,
    });
    setError(null);
  };

  const handleDropPart = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) assignPartFile(file);
  };

  const handleSelectModelPreset = (modelId: HardwareModelId) => {
    revokeIfBlob(partFile?.previewUrl);
    const spec = HARDWARE_MODEL_SPECS[modelId];
    setPartFile({
      name: `${modelId}-sample.svg`,
      sizeLabel: `${spec.peripheralHoleCount} holes · ${spec.centralBoreCount} bore (Procedural Demo)`,
      previewUrl: null,
      presetModelId: modelId,
    });
    setSampleOutcome(MODEL_SUGGESTED_CASE[modelId]);
    setZoom(1);
    setShowOverlayPreview(false);
    setSimScanning(false);
    setError(null);
  };

  const handleRunFrontendOverlaySim = () => {
    if (!partFile) return;
    setSimScanning(true);
    setShowOverlayPreview(true);
    window.setTimeout(() => {
      setSimScanning(false);
    }, 1800);
  };

  const handleStartSimulation = () => {
    setError(null);
    if (!partFile) {
      setError(
        'Select one of the 4 procedural sample component presets or upload a local part photograph before starting.',
      );
      return;
    }

    if (mode === 'drawing-based' && !drawingFile && !selectedDrawingId) {
      setError('Select an engineering drawing from the library or attach one locally.');
      return;
    }

    if (
      mode === 'drawing-free' &&
      referenceMm.trim() !== '' &&
      (Number.isNaN(Number(referenceMm)) || Number(referenceMm) <= 0)
    ) {
      setError('Known reference dimension must be a positive number in millimetres.');
      return;
    }

    const targetCaseId =
      mode === 'drawing-free' ? 'INSP-2026-0839' : sampleOutcome;

    setPendingInspection({
      mode,
      partFileName: partFile.name,
      partPreviewUrl: partFile.previewUrl,
      drawingFileName:
        mode === 'drawing-based'
          ? drawingFile?.name ??
            drawings.find((d) => d.id === selectedDrawingId)?.code ??
            'DWG-FLG-140-A'
          : null,
      selectedDrawingId,
      referenceDimensionMm: referenceMm.trim(),
      targetCaseId,
    });
    setActiveCaseId(targetCaseId);
    navigate('/app/process');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_TRANSITION}
      className="space-y-6"
    >
      <div>
        <div className="text-xs font-mono text-[#087E8B] font-semibold">
          ILLUSTRATIVE FRONTEND SIMULATION · NO BACKEND EXECUTION
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D] mt-1">
          {t.inspection.newTitle}
        </h1>
        <p className="text-sm text-[#455563] mt-1">
          Choose a procedural sample hardware preset below or upload a local photograph from your computer to preview simulated geometry markers.
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="inline-flex p-1 rounded-lg bg-[#E9EFF2] border border-[#DCE3E8]">
        <button
          type="button"
          onClick={() => {
            setMode('drawing-based');
            setError(null);
          }}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            mode === 'drawing-based'
              ? 'bg-[#FFFFFF] text-[#17232D] shadow-sm'
              : 'text-[#455563] hover:text-[#17232D]'
          }`}
        >
          <Layers className="w-4 h-4 text-[#087E8B]" />
          <span>{t.landing.drawingBasedTitle}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setMode('drawing-free');
            setError(null);
          }}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            mode === 'drawing-free'
              ? 'bg-[#FFFFFF] text-[#17232D] shadow-sm'
              : 'text-[#455563] hover:text-[#17232D]'
          }`}
        >
          <Ruler className="w-4 h-4 text-[#087E8B]" />
          <span>{t.landing.drawingFreeTitle}</span>
        </button>
      </div>

      {/* Procedural Sample Component Presets (Zero Raw Repository Photographs) */}
      <section
        aria-label="Try a Sample Inspection"
        className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-[#17232D]">
              Try a Sample Inspection (Procedural Component Models A–D)
            </h2>
            <p className="text-xs text-[#647586] mt-0.5">
              Select a circular flange, notched collar, or irregular sheet-metal bracket geometry preset, or upload your own local photograph below.
            </p>
          </div>
          <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#E9EFF2] border border-[#DCE3E8] text-[#455563]">
            Procedural Demo Preset · Local Browser Only
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SAMPLE_MODEL_ORDER.map((mId) => {
            const spec = HARDWARE_MODEL_SPECS[mId];
            const isSelected = partFile?.presetModelId === mId;
            return (
              <button
                key={mId}
                type="button"
                onClick={() => handleSelectModelPreset(mId)}
                className={`rounded-lg border p-3 text-left transition-all flex items-center gap-3 ${
                  isSelected
                    ? 'border-[#087E8B] ring-2 ring-[#087E8B]/20 bg-[#F2F9FA]'
                    : 'border-[#DCE3E8] bg-[#F8FAFB] hover:border-[#087E8B]/60'
                }`}
              >
                <div className="w-16 h-16 rounded-md bg-[#17232D] border border-[#2C3C4A] shrink-0 overflow-hidden">
                  <ProceduralPartSvg
                    modelId={mId}
                    showOverlay={false}
                    scanning={false}
                    zoom={1}
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono font-semibold text-[#087E8B] truncate">
                    {mId.toUpperCase()}
                  </div>
                  <div className="text-xs font-semibold text-[#17232D] truncate mt-0.5">
                    {mId === 'model-a'
                      ? 'Circular Flange'
                      : mId === 'model-b'
                        ? 'Notched Collar'
                        : mId === 'model-c'
                          ? 'Irregular Bracket'
                          : 'Concentric Flange'}
                  </div>
                  <div className="text-[11px] font-mono text-[#647586] mt-0.5 tabular-nums">
                    {spec.peripheralHoleCount} holes · {spec.centralBoreCount} bore
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {error && (
        <div
          role="alert"
          className="px-4 py-3 rounded-lg border border-[#DC5454]/40 bg-[#DC5454]/10 text-xs font-medium text-[#DC5454]"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Part Input & Interactive Preview */}
        <div className="lg:col-span-6 p-6 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-[#17232D]">
                1. Component Input Preview
              </h2>
              <p className="text-xs text-[#647586]">
                Zoom, reset, upload local image, or preview illustrative geometric markers
              </p>
            </div>
            {partFile && (
              <div className="inline-flex items-center gap-1 rounded-md border border-[#DCE3E8] bg-[#F2F5F7] p-1">
                <button
                  type="button"
                  onClick={() =>
                    setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))
                  }
                  aria-label="Zoom out preview"
                  className="p-1 text-[#455563] hover:text-[#17232D]"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="text-[11px] font-mono text-[#17232D] px-1 tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))
                  }
                  aria-label="Zoom in preview"
                  className="p-1 text-[#455563] hover:text-[#17232D]"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDropPart}
            className={`rounded-xl border-2 border-dashed p-4 text-center transition-colors ${
              dragActive
                ? 'border-[#087E8B] bg-[#087E8B]/5'
                : 'border-[#DCE3E8] bg-[#F2F5F7]'
            }`}
          >
            {partFile ? (
              <div className="space-y-3">
                <div className="relative h-72 sm:h-80 w-full rounded-lg border border-[#2C3C4A] bg-[#17232D] overflow-hidden">
                  {activePresetModelId ? (
                    <ProceduralPartSvg
                      modelId={activePresetModelId}
                      showOverlay={showOverlayPreview}
                      scanning={simScanning}
                      zoom={zoom}
                    />
                  ) : partFile.previewUrl ? (
                    <div className="w-full h-full overflow-auto flex items-center justify-center p-2">
                      <img
                        src={partFile.previewUrl}
                        alt="Uploaded part preview"
                        style={{ transform: `scale(${zoom})` }}
                        className="max-h-full max-w-full object-contain transition-transform"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs font-mono text-[#8495A5]">
                      Selected local file ({partFile.name})
                    </div>
                  )}

                  <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 rounded bg-[#17232D]/88 border border-[#2B3B48] px-2 py-0.5 text-[10px] font-mono text-[#35D0BE]">
                    {simScanning
                      ? 'SIMULATING OVERLAY SWEEP...'
                      : showOverlayPreview
                        ? 'ILLUSTRATIVE FEATURE MARKERS (DEMO ONLY)'
                        : 'PROCEDURAL SAMPLE INPUT PREVIEW'}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="font-medium text-[#17232D]">
                    <span className="font-mono font-semibold">{partFile.name}</span>{' '}
                    <span className="text-[#647586] font-mono">
                      · {partFile.sizeLabel}
                    </span>
                  </div>
                  {activePresetSpec && (
                    <span className="text-[11px] font-mono text-[#087E8B]">
                      {activePresetSpec.shapeClass === 'round'
                        ? 'Circular Profile'
                        : 'Irregular Stamped Profile'}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  {activePresetModelId && (
                    <button
                      type="button"
                      onClick={handleRunFrontendOverlaySim}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875] transition-colors"
                    >
                      <ScanLine className="w-3.5 h-3.5" />
                      <span>Simulate Illustrative Markers</span>
                    </button>
                  )}
                  {activePresetModelId && showOverlayPreview && (
                    <button
                      type="button"
                      onClick={() => setShowOverlayPreview((v) => !v)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#DCE3E8] bg-[#FFFFFF] text-xs font-medium text-[#17232D] hover:bg-[#E9EFF2]"
                    >
                      <Eye className="w-3.5 h-3.5" /> Hide Markers
                    </button>
                  )}
                  <label className="cursor-pointer px-3 py-1.5 rounded-md border border-[#DCE3E8] bg-[#FFFFFF] text-xs font-medium text-[#17232D] hover:bg-[#E9EFF2]">
                    Upload Local Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e: ChangeEvent<HTMLInputElement>) => {
                        const f = e.target.files?.[0];
                        if (f) assignPartFile(f);
                      }}
                      className="sr-only"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setZoom(1);
                      setShowOverlayPreview(false);
                      setSimScanning(false);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#DCE3E8] bg-[#FFFFFF] text-xs font-medium text-[#455563] hover:bg-[#E9EFF2]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset View
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      revokeIfBlob(partFile.previewUrl);
                      setPartFile(null);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#DCE3E8] bg-[#FFFFFF] text-xs font-medium text-[#DC5454] hover:bg-[#DC5454]/10"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3 py-10">
                <ImageIcon className="w-8 h-8 text-[#8495A5] mx-auto" />
                <div className="text-xs text-[#455563]">
                  Select any procedural preset above, drag and drop a local photograph, or upload locally.
                </div>
                <label className="inline-flex items-center gap-2 cursor-pointer px-4 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875]">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Select Local Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      const f = e.target.files?.[0];
                      if (f) assignPartFile(f);
                    }}
                    className="sr-only"
                  />
                </label>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel: Mode-specific Engineering Drawing OR Reference Dimension */}
        <div className="lg:col-span-6 p-6 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-5">
          {mode === 'drawing-based' ? (
            <>
              <div>
                <h2 className="text-sm font-semibold text-[#17232D]">
                  2. Engineering Drawing Reference
                </h2>
                <p className="text-xs text-[#647586] mt-0.5">
                  Choose a sample drawing from your library or select a local engineering drawing file.
                </p>
              </div>

              <div>
                <label
                  htmlFor="drawing-library-select"
                  className="block text-xs font-medium text-[#17232D] mb-1.5"
                >
                  Select Library Drawing
                </label>
                <select
                  id="drawing-library-select"
                  value={selectedDrawingId}
                  onChange={(e) => setSelectedDrawingId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-sm text-[#17232D]"
                >
                  {drawings.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.code} — {d.name} (±{d.defaultTolMm} mm)
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-4 rounded-lg border border-[#DCE3E8] bg-[#F2F5F7] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#17232D]">
                    Or attach local drawing file
                  </span>
                  <label className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-semibold text-[#087E8B] hover:underline">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Choose Drawing</span>
                    <input
                      type="file"
                      onChange={(e: ChangeEvent<HTMLInputElement>) => {
                        const f = e.target.files?.[0];
                        if (f) assignDrawingFile(f);
                      }}
                      className="sr-only"
                    />
                  </label>
                </div>
                {drawingFile ? (
                  <div className="flex items-center justify-between text-xs text-[#17232D] pt-1">
                    <span className="truncate font-mono">
                      {drawingFile.name} ({drawingFile.sizeLabel})
                    </span>
                    <button
                      type="button"
                      onClick={() => setDrawingFile(null)}
                      className="text-[#DC5454] hover:underline ml-2"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="text-[11px] text-[#647586]">
                    No local override selected — using library drawing{' '}
                    <span className="font-mono">
                      {drawings.find((d) => d.id === selectedDrawingId)?.code}
                    </span>
                    .
                  </div>
                )}
              </div>

              <div>
                <label
                  htmlFor="demo-scenario-select"
                  className="block text-xs font-medium text-[#17232D] mb-1.5"
                >
                  Illustrative Demo Outcome Preset
                </label>
                <select
                  id="demo-scenario-select"
                  value={sampleOutcome}
                  onChange={(e) => setSampleOutcome(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-sm text-[#17232D]"
                >
                  <option value="INSP-2026-0842">
                    MISMATCH — Flange with Deviating &amp; Missing Holes + Soft Wall + Unknown U1
                  </option>
                  <option value="INSP-2026-0841">
                    PERFECT — Valve Manifold Collar (All Features Within ±0.10 mm)
                  </option>
                  <option value="INSP-2026-0840">
                    NOT CONFIRMED — Actuator Plate (Guard-Band &amp; Soft Wall Triggered)
                  </option>
                  <option value="INSP-2026-0839">
                    UNKNOWN PART — Unmatched Geometry Fallback
                  </option>
                </select>
              </div>
            </>
          ) : (
            <>
              <div>
                <h2 className="text-sm font-semibold text-[#17232D]">
                  2. Drawing-Free Calibration (Optional)
                </h2>
                <p className="text-xs text-[#647586] mt-0.5">
                  Without a known reference size, measurements display in pixels. Supply one known feature or span in millimetres to estimate mm dimensions.
                </p>
              </div>

              <div>
                <label
                  htmlFor="ref-dim-input"
                  className="block text-xs font-medium text-[#17232D] mb-1.5"
                >
                  Known Reference Dimension (mm, optional)
                </label>
                <input
                  id="ref-dim-input"
                  type="number"
                  step="0.1"
                  min="0"
                  value={referenceMm}
                  onChange={(e) => setReferenceMm(e.target.value)}
                  placeholder="e.g. 120.0 (leave blank for px only)"
                  className="w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-sm font-mono text-[#17232D] focus:outline-none focus:border-[#087E8B] focus:bg-white"
                />
              </div>

              <div className="p-4 rounded-lg border border-[#DCE3E8] bg-[#F2F5F7] text-xs text-[#455563] leading-relaxed">
                <div className="font-semibold text-[#17232D] mb-1">
                  Output Mode Preview
                </div>
                {referenceMm.trim() ? (
                  <span>
                    Estimated millimetre mode active: pixel geometry will be scaled using{' '}
                    <span className="font-mono font-semibold text-[#087E8B]">
                      {referenceMm} mm
                    </span>{' '}
                    reference span.
                  </span>
                ) : (
                  <span>
                    Pixel-only mode active: outlines, holes, notches, and openings will be reported in exact{' '}
                    <span className="font-mono font-semibold text-[#17232D]">px</span>{' '}
                    units.
                  </span>
                )}
              </div>
            </>
          )}

          <div className="pt-2">
            <button
              type="button"
              onClick={handleStartSimulation}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#087E8B] text-white text-sm font-semibold hover:bg-[#066875] transition-colors"
            >
              <Play className="w-4 h-4" />
              <span>{t.inspection.runSimulation}</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
