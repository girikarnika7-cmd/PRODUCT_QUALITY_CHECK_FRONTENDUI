import type {
  FeatureFamily,
  FeatureRecord,
  FeatureStatus,
  OverallVerdict,
  PartShapeClass,
} from '../types/inspection';

/**
 * Documented detection thresholds:
 * Position tolerance = max(1.0 mm, half feature size)
 * Size tolerance = max(1.5 mm, half feature size)
 */
export function computeDetectionTolerances(nominalSizeMm: number): {
  detectPosTolMm: number;
  detectSizeTolMm: number;
} {
  const safeSize = Math.max(0, nominalSizeMm);
  return {
    detectPosTolMm: Number(Math.max(1.0, safeSize * 0.5).toFixed(2)),
    detectSizeTolMm: Number(Math.max(1.5, safeSize * 0.5).toFixed(2)),
  };
}

/**
 * Evaluates a single feature against dimensional tolerance, detection tolerance,
 * and guard-band measurement uncertainty (including soft hole wall widening).
 */
export function evaluateFeatureStatus(params: {
  found: boolean;
  measurableFromTopView: boolean;
  nominalMm: number | null;
  measuredMm: number | null;
  positionOffsetMm: number | null;
  dimensionalTolMm: number;
  baseUncertaintyMm: number;
  softWallExtraMm?: number;
}): {
  status: FeatureStatus;
  effectiveUncertaintyMm: number;
  deviationMm: number | null;
  guardBandTriggered: boolean;
} {
  const {
    found,
    measurableFromTopView,
    nominalMm,
    measuredMm,
    positionOffsetMm,
    dimensionalTolMm,
    baseUncertaintyMm,
    softWallExtraMm = 0,
  } = params;

  const effectiveUncertaintyMm = Number(
    (baseUncertaintyMm + softWallExtraMm).toFixed(3),
  );

  if (!measurableFromTopView) {
    return {
      status: 'NOT MEASURED',
      effectiveUncertaintyMm,
      deviationMm: null,
      guardBandTriggered: false,
    };
  }

  if (!found || measuredMm === null || nominalMm === null) {
    return {
      status: 'MISSING',
      effectiveUncertaintyMm,
      deviationMm: null,
      guardBandTriggered: false,
    };
  }

  const deviationMm = Number((measuredMm - nominalMm).toFixed(3));
  const absDev = Math.abs(deviationMm);
  const posOff = Math.abs(positionOffsetMm ?? 0);
  const { detectPosTolMm, detectSizeTolMm } =
    computeDetectionTolerances(nominalMm);

  // Outside detection thresholds -> DEVIATES (wrong position or size beyond detection limit)
  if (posOff > detectPosTolMm || absDev > detectSizeTolMm) {
    return {
      status: 'DEVIATES',
      effectiveUncertaintyMm,
      deviationMm,
      guardBandTriggered: false,
    };
  }

  // Guard band check: if deviation is within measurement uncertainty of the tolerance limit,
  // or soft wall widens uncertainty across the limit, report DETECTED ("can't verify").
  const innerLimit = Math.max(0, dimensionalTolMm - effectiveUncertaintyMm);
  const outerLimit = dimensionalTolMm + effectiveUncertaintyMm;

  if (absDev <= innerLimit && posOff <= innerLimit) {
    return {
      status: 'OK',
      effectiveUncertaintyMm,
      deviationMm,
      guardBandTriggered: false,
    };
  }

  if (absDev <= outerLimit || softWallExtraMm > 0) {
    return {
      status: 'DETECTED',
      effectiveUncertaintyMm,
      deviationMm,
      guardBandTriggered: true,
    };
  }

  // Confirmed out of dimensional tolerance, though still at expected location
  return {
    status: 'DETECTED',
    effectiveUncertaintyMm,
    deviationMm,
    guardBandTriggered: false,
  };
}

/**
 * Determines which feature families apply based on part outline shape and bolt-circle presence.
 */
export function getApplicableFeatureFamilies(
  shapeClass: PartShapeClass,
  hasBoltCircle = true,
): { applicable: FeatureFamily[]; skipped: FeatureFamily[] } {
  const always: FeatureFamily[] = [
    'part',
    'outline',
    'pockets',
    'scale',
    'ratios',
  ];
  const roundOnly: FeatureFamily[] = [
    'bore',
    'round_rim',
    'bolt_circle',
    'rim_notches',
    'rings',
  ];
  const nonRoundOrNoBoltCircle: FeatureFamily[] = ['holes', 'patterns'];

  if (shapeClass === 'round') {
    if (hasBoltCircle) {
      return {
        applicable: [...always, ...roundOnly],
        skipped: [...nonRoundOrNoBoltCircle],
      };
    }
    return {
      applicable: [...always, ...roundOnly, ...nonRoundOrNoBoltCircle],
      skipped: [],
    };
  }

  return {
    applicable: [...always, ...nonRoundOrNoBoltCircle],
    skipped: [...roundOnly],
  };
}

/**
 * Computes overall inspection verdict from evaluated features and drawing match status.
 */
export function computeOverallVerdict(params: {
  drawingMatched: boolean;
  features: Pick<FeatureRecord, 'status'>[];
}): OverallVerdict {
  if (!params.drawingMatched) {
    return 'UNKNOWN PART';
  }
  const hasMismatch = params.features.some(
    (f) => f.status === 'DEVIATES' || f.status === 'MISSING',
  );
  if (hasMismatch) {
    return 'MISMATCH';
  }
  const hasUnconfirmed = params.features.some((f) => f.status === 'DETECTED');
  if (hasUnconfirmed) {
    return 'NOT CONFIRMED';
  }
  return 'PERFECT';
}

/**
 * Formats pixel-only vs calibrated millimetre readout for drawing-free mode.
 */
export function formatDrawingFreeMeasurement(
  measuredPx: number,
  referenceMm?: number,
  referencePx = 420,
): { value: string; unit: 'mm' | 'px'; isEstimated: boolean } {
  if (referenceMm && referenceMm > 0 && referencePx > 0) {
    const mm = (measuredPx / referencePx) * referenceMm;
    return {
      value: mm.toFixed(2),
      unit: 'mm',
      isEstimated: true,
    };
  }
  return {
    value: Math.round(measuredPx).toString(),
    unit: 'px',
    isEstimated: false,
  };
}
