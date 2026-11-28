import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Box,
  Camera,
  CheckCircle2,
  FileCode2,
  Layers,
  Loader2,
  Play,
  RefreshCw,
  RotateCcw,
  Trash2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getVerdictLabel } from '../i18n/localizedData';
import { SPRING_TRANSITION } from '../lib/motion';
import {
  buildSelectedUploadFile,
  revokeUploadPreview,
  validateSelectedFile,
} from '../lib/fileValidation';
import type { SelectedUploadFile, UploadAssetKind } from '../types/inspection';

export function NewInspectionPage() {
  const {
    t,
    language,
    allCases,
    setPendingInspection,
    setActiveCaseId,
    jobStatus,
    setJobStatus,
  } = useApp();

  const navigate = useNavigate();

  const [partImage, setPartImage] = useState<SelectedUploadFile | null>(null);
  const [dxfFile, setDxfFile] = useState<SelectedUploadFile | null>(null);
  const [stepFile, setStepFile] = useState<SelectedUploadFile | null>(null);
  const [demoCaseId, setDemoCaseId] = useState<string>(
    Object.keys(allCases)[0] ?? 'INSP-2026-0842',
  );

  useEffect(() => {
    const keys = Object.keys(allCases);
    if (keys.length > 0 && !allCases[demoCaseId]) {
      setDemoCaseId(keys[0]);
    }
  }, [allCases, demoCaseId]);

  const [zoom, setZoom] = useState<number>(1);
  const [dxfError, setDxfError] = useState<string | null>(null);
  const [stepError, setStepError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [simulateErrorNext, setSimulateErrorNext] = useState<boolean>(false);

  // Live Camera Capture state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraState, setCameraState] = useState<
    'idle' | 'starting' | 'active' | 'denied' | 'unavailable'
  >('idle');
  const [cameraNotice, setCameraNotice] = useState<string | null>(null);

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    return () => {
      stopCameraStream();
      revokeUploadPreview(partImage);
    };
  }, [partImage]);

  const startCamera = async () => {
    setCameraNotice(null);
    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getUserMedia !== 'function'
    ) {
      setCameraState('unavailable');
      setCameraNotice(t.newInspection.cameraUnavailableMsg);
      return;
    }

    setCameraState('starting');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraState('active');
    } catch (err) {
      const message = err instanceof Error ? err.message : '';
      setCameraState('denied');
      setCameraNotice(
        message
          ? `${t.newInspection.cameraDeniedMsg} (${message})`
          : t.newInspection.cameraDeniedMsg,
      );
    }
  };

  const captureCameraFrame = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const file = new File(
        [blob],
        `camera_capture_${new Date().toISOString().slice(11, 19).replace(/:/g, '-')}.png`,
        { type: 'image/png' },
      );
      const built = buildSelectedUploadFile(file, 'image', 'camera');
      revokeUploadPreview(partImage);
      setPartImage(built);
      setSubmitError(null);
      setZoom(1);
      stopCameraStream();
      setCameraState('idle');
      setJobStatus({
        jobId: 'staged',
        state: 'ready',
        stageLabel: t.newInspection.stageCapturedReady,
        progressPct: null,
        errorMessage: null,
        resultCaseId: null,
      });
    }, 'image/png');
  };

  const handleSelectCadFile = (file: File, kind: Exclude<UploadAssetKind, 'image'>) => {
    const check = validateSelectedFile(file, kind);
    if (!check.valid) {
      const localizedErr =
        language === 'en'
          ? check.error
          : language === 'kn'
            ? file.size <= 0
              ? `ಆಯ್ಕೆಮಾಡಿದ ಕಡತ "${file.name}" ಖಾಲಿಯಾಗಿದೆ (0 ಬೈಟ್‌ಗಳು).`
              : `${kind === 'dxf' ? t.newInspection.dxfLabel : t.newInspection.stepLabel} ಗೆ ಅಮಾನ್ಯ ಕಡತ "${file.name}".`
            : file.size <= 0
              ? `चयनित फ़ाइल "${file.name}" खाली है (0 बाइट्स)।`
              : `${kind === 'dxf' ? t.newInspection.dxfLabel : t.newInspection.stepLabel} के लिए अमान्य फ़ाइल "${file.name}"।`;
      if (kind === 'dxf') setDxfError(localizedErr);
      else setStepError(localizedErr);
      return;
    }

    const built = buildSelectedUploadFile(file, kind, 'upload');
    if (kind === 'dxf') {
      setDxfFile(built);
      setDxfError(null);
    } else {
      setStepFile(built);
      setStepError(null);
    }
    setSubmitError(null);
    setJobStatus({
      jobId: 'staged',
      state: 'ready',
      stageLabel: t.newInspection.stageCadValidated,
      progressPct: null,
      errorMessage: null,
      resultCaseId: null,
    });
  };

  const runJobWorkflow = (
    forceDemoOverride = false,
    allowSimulatedError = simulateErrorNext,
  ) => {
    setSubmitError(null);

    if (!forceDemoOverride && !partImage) {
      setSubmitError(t.newInspection.errNoPhoto);
      return;
    }

    if (!forceDemoOverride && !dxfFile) {
      setSubmitError(t.newInspection.errNoDxf);
      return;
    }

    const targetId = demoCaseId;

    setPendingInspection({
      mode: 'drawing-based',
      partImage,
      dxfFile,
      stepFile,
      partFileName: partImage?.name ?? t.common.demoTag,
      partPreviewUrl: partImage?.previewUrl ?? null,
      drawingFileName: dxfFile?.name ?? 'DWG-FLG-140-A.dxf',
      selectedDrawingId: '',
      referenceDimensionMm: '',
      targetCaseId: targetId,
    });
    setActiveCaseId(targetId);

    setJobStatus({
      jobId: `JOB-${Date.now().toString().slice(-5)}`,
      state: 'uploading',
      stageLabel: t.newInspection.stageStaging,
      progressPct: null,
      errorMessage: null,
      resultCaseId: null,
    });

    window.setTimeout(() => {
      if (allowSimulatedError) {
        setJobStatus({
          jobId: 'error-preview',
          state: 'error',
          stageLabel: t.newInspection.stageSimulatedError,
          progressPct: null,
          errorMessage: t.newInspection.simulatedErrorDetail,
          resultCaseId: null,
        });
        return;
      }

      setJobStatus({
        jobId: 'processing',
        state: 'processing',
        stageLabel: t.newInspection.stageWalkingThrough,
        progressPct: null,
        errorMessage: null,
        resultCaseId: targetId,
      });

      navigate('/app/process');
    }, 350);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_TRANSITION}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-[#087E8B] font-semibold">
            {t.newInspection.eyebrow}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D] mt-1">
            {t.inspection.newTitle}
          </h1>
          <p className="text-xs sm:text-sm text-[#455563] mt-1">
            {t.newInspection.subtitle}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FFFFFF] border border-[#DCE3E8] text-xs font-semibold text-[#17232D] self-start lg:self-auto">
          <Layers className="w-3.5 h-3.5 text-[#087E8B]" />
          <span>{t.landing.drawingBasedTitle}</span>
        </div>
      </div>

      {/* Explicit Job Lifecycle Banner */}
      {jobStatus.state !== 'idle' && (
        <div
          role="status"
          data-testid="job-lifecycle-banner"
          className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
            jobStatus.state === 'error'
              ? 'bg-[#FEF2F2] border-[#FCA5A5] text-[#991B1B]'
              : 'bg-[#FFFFFF] border-[#DCE3E8] text-[#17232D]'
          }`}
        >
          <div className="flex items-center gap-2.5 text-xs">
            {jobStatus.state === 'uploading' || jobStatus.state === 'processing' ? (
              <Loader2 className="w-4 h-4 text-[#087E8B] animate-spin shrink-0" />
            ) : jobStatus.state === 'error' ? (
              <AlertCircle className="w-4 h-4 text-[#DC5454] shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#16A36A] shrink-0" />
            )}
            <div>
              <span className="font-mono font-semibold uppercase mr-2">
                [{jobStatus.state}]
              </span>
              <span>{jobStatus.errorMessage ?? jobStatus.stageLabel}</span>
            </div>
          </div>

          {jobStatus.state === 'error' && (
            <button
              type="button"
              onClick={() => {
                setSimulateErrorNext(false);
                runJobWorkflow(true, false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875]"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{t.newInspection.retryBtn}</span>
            </button>
          )}
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="px-4 py-3 rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] text-xs text-[#991B1B] flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4 text-[#DC5454] shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 6 cols: Camera Capture Only */}
        <div className="lg:col-span-6 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-[#17232D]">
                {t.newInspection.cameraSectionTitle}
              </h2>
              <p className="text-xs text-[#647586]">
                {t.newInspection.cameraSectionDesc}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E9EFF2] border border-[#DCE3E8] text-xs font-medium text-[#087E8B]">
              <Camera className="w-3.5 h-3.5" />
              <span>{t.newInspection.cameraInputChip}</span>
            </span>
          </div>

          {partImage ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-mono text-[#17232D] truncate">
                  {partImage.name} ·{' '}
                  <span className="text-[#647586]">{partImage.sizeLabel}</span>
                </div>
                <div className="inline-flex items-center gap-1 rounded border border-[#DCE3E8] bg-[#E9EFF2] p-0.5">
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))
                    }
                    aria-label="Zoom out captured frame"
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
                      setZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))))
                    }
                    aria-label="Zoom in captured frame"
                    className="p-1 text-[#455563] hover:text-[#17232D]"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Dark optical viewport for crisp contrast of captured metallic part */}
              <div className="h-72 rounded-xl border border-[#283948] bg-[#0F171E] overflow-auto flex items-center justify-center p-2">
                {partImage.previewUrl ? (
                  <img
                    src={partImage.previewUrl}
                    alt={partImage.name}
                    style={{ transform: `scale(${zoom})` }}
                    className="max-h-full max-w-full object-contain transition-transform"
                  />
                ) : (
                  <span className="text-xs font-mono text-[#94A3B3]">
                    {t.newInspection.previewUnavailable}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    revokeUploadPreview(partImage);
                    setPartImage(null);
                    void startCamera();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#DCE3E8] bg-[#F2F5F7] text-xs font-medium text-[#17232D] hover:bg-[#E9EFF2]"
                >
                  <Camera className="w-3.5 h-3.5 text-[#087E8B]" />
                  <span>{t.newInspection.retakePhotoBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#DCE3E8] bg-[#F2F5F7] text-xs font-medium text-[#455563] hover:text-[#17232D]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.newInspection.resetZoomBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    revokeUploadPreview(partImage);
                    setPartImage(null);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#FCA5A5] bg-[#FEF2F2] text-xs font-medium text-[#DC5454] hover:bg-[#FEE2E2]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t.newInspection.removeBtn}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Dark metrology camera frame */}
              <div className="relative h-72 rounded-xl border border-[#283948] bg-[#0F171E] overflow-hidden flex items-center justify-center">
                <div
                  className="absolute inset-0 precision-grid-dark pointer-events-none opacity-60"
                  aria-hidden="true"
                />
                <video
                  ref={videoRef}
                  muted
                  playsInline
                  className={`relative z-10 w-full h-full object-contain ${
                    cameraState === 'active' ? 'block' : 'hidden'
                  }`}
                />
                {cameraState !== 'active' && (
                  <div className="relative z-10 p-6 text-center space-y-3 max-w-sm">
                    <Camera className="w-9 h-9 text-[#35D0BE] mx-auto" />
                    <div className="text-xs text-[#DCE3E8] leading-relaxed">
                      {cameraNotice ?? t.newInspection.captureGuidanceDefault}
                    </div>
                    <button
                      type="button"
                      onClick={() => void startCamera()}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875] transition-colors"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>
                        {cameraState === 'starting'
                          ? t.newInspection.startingCameraBtn
                          : t.newInspection.enableCameraBtn}
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {cameraState === 'active' && (
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      stopCameraStream();
                      setCameraState('idle');
                    }}
                    className="px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#F2F5F7] text-xs font-medium text-[#17232D] hover:bg-[#E9EFF2]"
                  >
                    {t.newInspection.stopCameraBtn}
                  </button>
                  <button
                    type="button"
                    onClick={captureCameraFrame}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875]"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>{t.newInspection.captureFrameBtn}</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right 6 cols: Separate DXF + STEP/STP Uploads + Run Actions */}
        <div className="lg:col-span-6 p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-5">
          <div>
            <h2 className="text-sm font-semibold text-[#17232D]">
              {t.newInspection.cadSectionTitle}
            </h2>
            <p className="text-xs text-[#647586] mt-0.5">
              {t.newInspection.cadSectionDesc}
            </p>
          </div>

          {/* Separate DXF Upload */}
          <div className="p-3.5 rounded-lg border border-[#DCE3E8] bg-[#F2F5F7] space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#17232D]">
                <FileCode2 className="w-4 h-4 text-[#087E8B]" />
                <span>{t.newInspection.dxfLabel}</span>
              </div>
              <label className="cursor-pointer text-xs font-semibold text-[#087E8B] hover:underline">
                {dxfFile ? t.newInspection.replaceDxfBtn : t.newInspection.uploadDxfBtn}
                <input
                  aria-label={t.newInspection.uploadDxfBtn}
                  type="file"
                  accept=".dxf"
                  onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    const f = e.target.files?.[0];
                    if (f) handleSelectCadFile(f, 'dxf');
                    e.target.value = '';
                  }}
                  className="sr-only"
                />
              </label>
            </div>
            {dxfFile ? (
              <div className="flex items-center justify-between text-xs font-mono text-[#17232D]">
                <span className="truncate">
                  {dxfFile.name} ({dxfFile.sizeLabel})
                </span>
                <button
                  type="button"
                  onClick={() => setDxfFile(null)}
                  className="text-[#DC5454] hover:underline ml-2 shrink-0"
                >
                  {t.newInspection.removeBtn}
                </button>
              </div>
            ) : (
              <div className="text-[11px] text-[#647586]">
                {t.newInspection.noDxfAttached}
              </div>
            )}
            {dxfError && (
              <p role="alert" className="text-[11px] text-[#DC5454]">
                {dxfError}
              </p>
            )}
          </div>

          {/* Separate STEP/STP Upload */}
          <div className="p-3.5 rounded-lg border border-[#DCE3E8] bg-[#F2F5F7] space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#17232D]">
                <Box className="w-4 h-4 text-[#087E8B]" />
                <span>{t.newInspection.stepLabel}</span>
              </div>
              <label className="cursor-pointer text-xs font-semibold text-[#087E8B] hover:underline">
                {stepFile ? t.newInspection.replaceStepBtn : t.newInspection.uploadStepBtn}
                <input
                  aria-label={t.newInspection.uploadStepBtn}
                  type="file"
                  accept=".step,.stp"
                  onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    const f = e.target.files?.[0];
                    if (f) handleSelectCadFile(f, 'step');
                    e.target.value = '';
                  }}
                  className="sr-only"
                />
              </label>
            </div>
            {stepFile ? (
              <div className="flex items-center justify-between text-xs font-mono text-[#17232D]">
                <span className="truncate">
                  {stepFile.name} ({stepFile.sizeLabel})
                </span>
                <button
                  type="button"
                  onClick={() => setStepFile(null)}
                  className="text-[#DC5454] hover:underline ml-2 shrink-0"
                >
                  {t.newInspection.removeBtn}
                </button>
              </div>
            ) : (
              <div className="text-[11px] text-[#647586]">
                {t.newInspection.optionalStepHint}
              </div>
            )}
            {stepError && (
              <p role="alert" className="text-[11px] text-[#DC5454]">
                {stepError}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="demo-scenario-select"
              className="block text-xs font-medium text-[#17232D] mb-1"
            >
              {t.newInspection.demoFixtureLabel}
            </label>
            <select
              id="demo-scenario-select"
              value={demoCaseId}
              onChange={(e) => setDemoCaseId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-xs text-[#17232D]"
            >
              {Object.values(allCases)
                .filter((c) => c.mode === 'drawing-based')
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.verdict ? getVerdictLabel(c.verdict, language) : t.common.demoTag} — {c.partName} ({c.id})
                  </option>
                ))}
            </select>
          </div>

          <div className="pt-3 border-t border-[#DCE3E8] space-y-3">
            <label className="flex items-center justify-between gap-2 text-xs text-[#455563] cursor-pointer">
              <span>{t.newInspection.simulateErrorToggle}</span>
              <input
                type="checkbox"
                checked={simulateErrorNext}
                onChange={(e) => setSimulateErrorNext(e.target.checked)}
                className="accent-[#087E8B]"
              />
            </label>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => runJobWorkflow(false)}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875] transition-colors"
              >
                <Play className="w-4 h-4" />
                <span>{t.inspection.runSimulation}</span>
              </button>

              <button
                type="button"
                onClick={() => runJobWorkflow(true)}
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-[#DCE3E8] bg-[#F2F5F7] text-[#17232D] text-xs font-semibold hover:bg-[#E9EFF2] transition-colors"
              >
                <span>{t.newInspection.previewDemoResultsBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
