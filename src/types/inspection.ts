export type LanguageCode = 'en' | 'kn' | 'hi';

export type FeatureStatus =
  | 'OK'
  | 'DETECTED'
  | 'DEVIATES'
  | 'MISSING'
  | 'NOT MEASURED';

export type OverallVerdict =
  | 'PERFECT'
  | 'NOT CONFIRMED'
  | 'MISMATCH'
  | 'UNKNOWN PART';

export type InspectionMode = 'drawing-based' | 'drawing-free';

export type PartShapeClass = 'round' | 'rectangular' | 'polygon' | 'irregular';

export type CandidateSource = 'background' | 'surface' | 'edges';

export type MeasurementMethod =
  | 'circle-fit'
  | 'four-edge-fit'
  | 'contour-fit'
  | 'not-applicable';

export type FeatureFamily =
  | 'part'
  | 'outline'
  | 'bore'
  | 'round_rim'
  | 'bolt_circle'
  | 'rim_notches'
  | 'rings'
  | 'holes'
  | 'patterns'
  | 'pockets'
  | 'scale'
  | 'ratios';

export type JobLifecycleState =
  | 'idle'
  | 'ready'
  | 'uploading'
  | 'processing'
  | 'success'
  | 'error'
  | 'partial';

export type UploadAssetKind = 'image' | 'dxf' | 'step';

export interface SelectedUploadFile {
  id: string;
  kind: UploadAssetKind;
  file: File | null;
  name: string;
  extension: string;
  mimeType: string;
  sizeBytes: number;
  sizeLabel: string;
  previewUrl: string | null;
  selectedAt: string;
  source: 'upload' | 'camera' | 'fixture';
}

export interface Point2D {
  x: number; // normalized 0..1000 canvas space
  y: number; // normalized 0..1000 canvas space
}

export interface FeatureRecord {
  id: string;
  label: string;
  family: FeatureFamily | string;
  nominalMm: number | null;
  measuredMm: number | null;
  measuredPx?: number;
  deviationMm: number | null;
  dimensionalTolMm: number | null;
  detectPosTolMm: number | null;
  detectSizeTolMm: number | null;
  uncertaintyMm: number | null;
  positionOffsetMm: number | null;
  positionText: string | null;
  method: MeasurementMethod | string | null;
  candidateSource: CandidateSource | string | null;
  status: FeatureStatus | null;
  softWallDetected?: boolean;
  warningText?: string;
  notes?: string;
  skippedForShape?: boolean;
  /** Optional normalized 0..1000 SVG inspection viewport coordinates */
  center?: Point2D | null;
  /** Optional visual radius or half-width in normalized 0..1000 viewport */
  radius?: number | null;
  shape?: 'circle' | 'rect' | 'ring';
  /** Optional marker identifier matching an annotated image overlay */
  markerId?: string;
}

export interface UnknownFeatureRecord {
  id: string;
  label: string;
  measuredMm: number | null;
  measuredPx: number | null;
  positionText: string | null;
  candidateSource: CandidateSource | string | null;
  center?: Point2D | null;
  radius?: number | null;
  note?: string;
}

export interface AnnotatedImageAsset {
  id: string;
  label: string;
  kind: 'original' | 'annotated' | 'overlay';
  url?: string | null;
  caption?: string;
}

export interface ReportArtifactRefs {
  csvAvailable?: boolean;
  jsonAvailable?: boolean;
  summaryAvailable?: boolean;
  csvUrl?: string | null;
  jsonUrl?: string | null;
  summaryUrl?: string | null;
}

export interface InspectionCase {
  id: string;
  partId?: string | null;
  partName: string;
  drawingId: string | null;
  drawingCode: string | null;
  shapeClass: PartShapeClass | null;
  mode: InspectionMode;
  verdict: OverallVerdict | null;
  timestamp: string;
  pixelSizeMm: number | null;
  baseUncertaintyMm: number | null;
  dimensionalToleranceMm: number | null;
  referenceDimensionMm?: number | null;
  summaryReason: string | null;
  warnings: string[];
  features: FeatureRecord[];
  unknownFeatures: UnknownFeatureRecord[];
  skippedFamilies: { family: FeatureFamily | string; reason: string }[];
  alignmentMetrics: {
    rotationDeg: number | null;
    scaleFactor: number | null;
    mirrored: boolean | null;
    perspectiveCorrectionPct: number | null;
    outlineOverlapPct: number | null;
    holeAgreementPct: number | null;
  } | null;
  assets?: AnnotatedImageAsset[];
  reportRefs?: ReportArtifactRefs;
  isDemoData?: boolean;
}

export interface PartModuleRecord {
  id: string;
  code: string;
  name: string;
  revision: string;
  description: string;
  partType: PartShapeClass;
  material: string;
  dxfFile: SelectedUploadFile | null;
  stepFile: SelectedUploadFile | null;
  referenceImage: SelectedUploadFile | null;
  addedDate: string;
  outerDiameterOrSizeMm: number | null;
  defaultTolMm: number | null;
  previewVariant: 'flange' | 'bracket' | 'housing' | 'plate';
  processingState: 'local-unparsed' | 'demo-fixture';
  isDemoData?: boolean;
}

export interface DrawingAsset {
  id: string;
  code: string;
  name: string;
  partType: PartShapeClass;
  material: string;
  featureCount: number;
  defaultTolMm: number;
  addedDate: string;
  outerDiameterOrSizeMm: number;
  previewVariant: 'flange' | 'bracket' | 'housing' | 'plate';
}

export interface HistoryRow {
  id: string;
  caseId: string;
  partId?: string | null;
  partName: string;
  drawingCode: string | null;
  timestamp: string;
  mode: InspectionMode;
  verdict: OverallVerdict | null;
  featureCount: number;
  okCount: number;
  issueCount: number;
  isDemoData?: boolean;
}

export interface InspectionJobSubmission {
  mode: InspectionMode;
  partImage: SelectedUploadFile | null;
  dxfFile: SelectedUploadFile | null;
  stepFile: SelectedUploadFile | null;
  selectedPartId: string | null;
  referenceDimensionMm: number | null;
  demoScenarioCaseId?: string;
}

export interface InspectionJobStatus {
  jobId: string;
  state: JobLifecycleState;
  stageLabel: string;
  progressPct: number | null; // only populated if supplied by service; never fabricated
  errorMessage: string | null;
  resultCaseId: string | null;
}
