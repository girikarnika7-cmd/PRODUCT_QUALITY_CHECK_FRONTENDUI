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

export interface Point2D {
  x: number; // normalized 0..1000 canvas space
  y: number; // normalized 0..1000 canvas space
}

export interface FeatureRecord {
  id: string;
  label: string;
  family: FeatureFamily;
  nominalMm: number | null;
  measuredMm: number | null;
  measuredPx?: number;
  deviationMm: number | null;
  dimensionalTolMm: number;
  detectPosTolMm: number;
  detectSizeTolMm: number;
  uncertaintyMm: number;
  positionOffsetMm: number | null;
  positionText: string;
  method: MeasurementMethod;
  candidateSource: CandidateSource;
  status: FeatureStatus;
  softWallDetected?: boolean;
  warningText?: string;
  skippedForShape?: boolean;
  /** Center point in normalized 0..1000 SVG inspection viewport */
  center: Point2D;
  /** Visual radius or half-width in normalized 0..1000 viewport */
  radius: number;
  shape: 'circle' | 'rect' | 'ring';
}

export interface UnknownFeatureRecord {
  id: string;
  label: string;
  measuredMm: number | null;
  measuredPx: number;
  positionText: string;
  candidateSource: CandidateSource;
  center: Point2D;
  radius: number;
  note: string;
}

export interface InspectionCase {
  id: string;
  partName: string;
  drawingId: string | null;
  drawingCode: string | null;
  shapeClass: PartShapeClass;
  mode: InspectionMode;
  verdict: OverallVerdict;
  timestamp: string;
  pixelSizeMm: number;
  baseUncertaintyMm: number;
  dimensionalToleranceMm: number;
  referenceDimensionMm?: number;
  summaryReason: string;
  warnings: string[];
  features: FeatureRecord[];
  unknownFeatures: UnknownFeatureRecord[];
  skippedFamilies: { family: FeatureFamily; reason: string }[];
  alignmentMetrics: {
    rotationDeg: number;
    scaleFactor: number;
    mirrored: boolean;
    perspectiveCorrectionPct: number;
    outlineOverlapPct: number;
    holeAgreementPct: number;
  };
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
  partName: string;
  drawingCode: string;
  timestamp: string;
  mode: InspectionMode;
  verdict: OverallVerdict;
  featureCount: number;
  okCount: number;
  issueCount: number;
}
