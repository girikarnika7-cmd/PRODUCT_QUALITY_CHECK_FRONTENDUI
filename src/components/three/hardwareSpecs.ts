export type HardwareModelId = 'model-a' | 'model-b' | 'model-c' | 'model-d';

export interface HoleCoordinate {
  id: string;
  x: number;
  z: number;
  radius: number;
  countersunk?: boolean;
  label: string;
}

export interface ExplodedCalloutSpec {
  id: string;
  label: string;
  spec: string;
  sourceClass: 'verified' | 'illustrative';
  threshold: number;
  side: 'left' | 'right';
  topPct: number;
}

export interface HardwareModelSpec {
  id: HardwareModelId;
  code: string;
  shortLabel: string;
  title: string;
  geometrySummary: string;
  shapeClass: 'round' | 'irregular';
  peripheralHoleCount: number;
  centralBoreCount: number;
  fastenerCount: number;
  verifiedFeatures: string[];
  illustrativeLayers: string[];
  holes: HoleCoordinate[];
  callouts: ExplodedCalloutSpec[];
}

function build18HoleFlangeCoordinates(
  pcdR: number,
  notchCenterRad: number,
): HoleCoordinate[] {
  // 3 clusters × 6 holes = 18 peripheral holes matching photo1, photo4, photo7, photo8:
  // Notch sits at notchCenterRad; 2 un-drilled radial lug-pocket gaps sit at +120° and +240°.
  // Within each cluster: 4 standard clearance holes, 1 smaller tapped hole, 1 clearance hole.
  const clusterOffsetsDeg = [
    [25, 42, 59, 76, 92, 107],
    [140, 157, 174, 191, 207, 222],
    [254, 271, 288, 305, 321, 336],
  ];
  const holes: HoleCoordinate[] = [];
  let idx = 1;
  clusterOffsetsDeg.forEach((cluster) => {
    cluster.forEach((degFromNotch, posInCluster) => {
      const theta = notchCenterRad + (degFromNotch * Math.PI) / 180;
      const isSmallTapped = posInCluster === 4;
      const r = isSmallTapped ? 0.058 : 0.088;
      holes.push({
        id: `H${idx}`,
        x: Math.cos(theta) * pcdR,
        z: Math.sin(theta) * pcdR,
        radius: r,
        countersunk: !isSmallTapped && posInCluster % 2 === 0,
        label: isSmallTapped
          ? `Tapped Hole ${idx} (small)`
          : `Clearance Hole ${idx}`,
      });
      idx += 1;
    });
  });
  return holes;
}

function build4HoleCollarCoordinates(pcdR: number): HoleCoordinate[] {
  // Exact 4 peripheral hole positions derived from photo6.jpeg:
  // Upper-left notch spans ~2.25..2.98 rad; holes sit at 1.92 (countersunk), 1.25, 5.12, and 3.44 rad.
  const angles: { rad: number; countersunk: boolean }[] = [
    { rad: 1.92, countersunk: true },
    { rad: 1.25, countersunk: false },
    { rad: 5.12, countersunk: false },
    { rad: 3.44, countersunk: false },
  ];
  return angles.map((item, i) => ({
    id: `H${i + 1}`,
    x: Math.cos(item.rad) * pcdR,
    z: Math.sin(item.rad) * pcdR,
    radius: item.countersunk ? 0.084 : 0.068,
    countersunk: item.countersunk,
    label: item.countersunk ? `Countersunk Hole H${i + 1}` : `Mounting Hole H${i + 1}`,
  }));
}

function buildBracket2HoleCoordinates(): HoleCoordinate[] {
  // Exact 2 upper circular mounting holes visible in photo3.jpeg flanking the square cutout window.
  return [
    {
      id: 'H1',
      x: -0.84,
      z: -0.64,
      radius: 0.095,
      countersunk: true,
      label: 'Upper-Left Mounting Hole H1',
    },
    {
      id: 'H2',
      x: 0.44,
      z: -0.64,
      radius: 0.095,
      countersunk: true,
      label: 'Upper-Right Mounting Hole H2',
    },
  ];
}

export const HARDWARE_MODEL_SPECS: Record<HardwareModelId, HardwareModelSpec> = {
  'model-a': {
    id: 'model-a',
    code: 'PRECISION FLANGE · 18-HOLE GEOMETRY',
    shortLabel: 'Precision Flange · 18-Hole Geometry',
    title: 'Circular Machined Flange with 18 Peripheral Holes & Rim Notch',
    geometrySummary:
      'Derived from repository circular flange geometry: central through bore, concentric stepped recessed channel with 3 internal lug pockets, 18 peripheral through-holes in 3×6 clusters (15 clearance + 3 smaller tapped), and wide outer-rim notch.',
    shapeClass: 'round',
    peripheralHoleCount: 18,
    centralBoreCount: 1,
    fastenerCount: 18,
    verifiedFeatures: [
      '1 central circular through-bore',
      '18 peripheral holes (3 clusters × 6)',
      '3 smaller tapped holes (1 per cluster)',
      '1 wide outer-rim indexing notch',
      'Stepped annular channel + 3 internal lug pockets',
    ],
    illustrativeLayers: [
      '18 socket-cap bolts & washers (illustrative)',
      '18 cylindrical spacer sleeves (illustrative)',
      'Stepped seal shim & lower datum ring (illustrative)',
    ],
    holes: build18HoleFlangeCoordinates(1.82, Math.PI * 0.85),
    callouts: [
      {
        id: 'fasteners',
        label: '18 Socket-Cap Bolts & Washers',
        spec: '18 fasteners matched to 3×6 cluster pattern',
        sourceClass: 'illustrative',
        threshold: 0.14,
        side: 'left',
        topPct: 10,
      },
      {
        id: 'spacers',
        label: '18 Alignment Spacer Sleeves',
        spec: 'Illustrative exploded layer at 18 hole coords',
        sourceClass: 'illustrative',
        threshold: 0.26,
        side: 'right',
        topPct: 16,
      },
      {
        id: 'hub',
        label: 'Raised Annular Hub & Central Bore',
        spec: 'Central circular through-bore + chamfered lip',
        sourceClass: 'verified',
        threshold: 0.38,
        side: 'left',
        topPct: 36,
      },
      {
        id: 'shim',
        label: 'Phosphor-Bronze Sealing Shim',
        spec: 'Illustrative internal assembly gasket',
        sourceClass: 'illustrative',
        threshold: 0.48,
        side: 'right',
        topPct: 44,
      },
      {
        id: 'channel',
        label: 'Stepped Channel & 3 Internal Lug Pockets',
        spec: 'Recessed annular ring · 3 internal pockets',
        sourceClass: 'verified',
        threshold: 0.56,
        side: 'left',
        topPct: 60,
      },
      {
        id: 'rim',
        label: '18-Hole Outer Rim & Wide Indexing Notch',
        spec: '15 clearance + 3 tapped holes · 1 wide notch',
        sourceClass: 'verified',
        threshold: 0.64,
        side: 'right',
        topPct: 68,
      },
    ],
  },
  'model-b': {
    id: 'model-b',
    code: 'MODEL B · 4-HOLE NOTCHED COLLAR',
    shortLabel: 'Model B · Notched Collar (4H)',
    title: 'Compact Circular Collar with Central Bore, Rim Notch & 4 Holes',
    geometrySummary:
      'Derived from compact collar geometry: circular outer collar with deep square-shouldered indexing notch, raised double-step concentric hub ring, central through bore, and 4 asymmetric peripheral holes (1 countersunk + 3 plain).',
    shapeClass: 'round',
    peripheralHoleCount: 4,
    centralBoreCount: 1,
    fastenerCount: 4,
    verifiedFeatures: [
      '1 central circular through-bore',
      '4 peripheral holes (1 countersunk, 3 plain)',
      'Deep square-shouldered rim notch',
      'Double-stepped central concentric collar',
    ],
    illustrativeLayers: [
      '4 socket-cap bolts & flat washers (illustrative)',
      'Internal seating gasket ring (illustrative)',
      'Lower datum collar support (illustrative)',
    ],
    holes: build4HoleCollarCoordinates(1.44),
    callouts: [
      {
        id: 'fasteners',
        label: '4 Mounting Bolts & Washers',
        spec: '4 fasteners strictly matched to 4 collar holes',
        sourceClass: 'illustrative',
        threshold: 0.14,
        side: 'left',
        topPct: 12,
      },
      {
        id: 'hub',
        label: 'Double-Stepped Hub Collar & Bore',
        spec: 'Central circular bore + raised concentric step',
        sourceClass: 'verified',
        threshold: 0.34,
        side: 'right',
        topPct: 26,
      },
      {
        id: 'notch',
        label: 'Square-Shouldered Rim Indexing Notch',
        spec: 'Radial rim cutout verified from reference',
        sourceClass: 'verified',
        threshold: 0.48,
        side: 'left',
        topPct: 50,
      },
      {
        id: 'holes4',
        label: '4 Asymmetric Peripheral Holes',
        spec: '1 countersunk chamfered hole + 3 plain bores',
        sourceClass: 'verified',
        threshold: 0.62,
        side: 'right',
        topPct: 66,
      },
    ],
  },
  'model-c': {
    id: 'model-c',
    code: 'MODEL C · IRREGULAR BRACKET',
    shortLabel: 'Model C · Irregular Bracket (2H + Window)',
    title: 'Irregular Sheet-Metal Bracket with Rectangular Opening & 2 Upper Holes',
    geometrySummary:
      'Derived from asymmetric sheet-metal bracket geometry: curved upper-left ear lobe, straight top lip, rounded upper-right lobe, chamfered lower-right leg, central rectangular through window, 2 upper mounting holes, and raised boss pin.',
    shapeClass: 'irregular',
    peripheralHoleCount: 2,
    centralBoreCount: 0,
    fastenerCount: 2,
    verifiedFeatures: [
      'Asymmetric stamped sheet-metal outer silhouette',
      '1 central rectangular/square through opening',
      '2 small upper circular mounting holes',
      '1 raised cylindrical locating boss pin',
    ],
    illustrativeLayers: [
      '2 upper cap screws & washers (illustrative)',
      'Die-cut insulating backing frame (illustrative)',
      'Lower datum fixture plate (illustrative)',
    ],
    holes: buildBracket2HoleCoordinates(),
    callouts: [
      {
        id: 'fasteners2',
        label: '2 Upper Mounting Screws & Washers',
        spec: '2 fasteners aligned strictly to 2 upper holes',
        sourceClass: 'illustrative',
        threshold: 0.14,
        side: 'left',
        topPct: 14,
      },
      {
        id: 'boss',
        label: 'Raised Cylindrical Boss Pin',
        spec: 'Upper-right locating stud verified from reference',
        sourceClass: 'verified',
        threshold: 0.32,
        side: 'right',
        topPct: 24,
      },
      {
        id: 'window',
        label: 'Central Rectangular Through Opening',
        spec: 'Four-edge extruded window cutout (no painted rect)',
        sourceClass: 'verified',
        threshold: 0.46,
        side: 'left',
        topPct: 48,
      },
      {
        id: 'contour',
        label: 'Asymmetric Lobe & Chamfer Profile',
        spec: 'Irregular sheet-metal outer contour + 2 holes',
        sourceClass: 'verified',
        threshold: 0.62,
        side: 'right',
        topPct: 66,
      },
    ],
  },
  'model-d': {
    id: 'model-d',
    code: 'MODEL D · CONCENTRIC GROOVE FLANGE',
    shortLabel: 'Model D · Concentric Flange (18H)',
    title: 'Precision Flange with Deep Concentric Grooves & 18 Peripheral Holes',
    geometrySummary:
      'Derived from top-down precision flange geometry: multi-stepped concentric lathe grooves with dark outer channel trough, central circular bore, 3 internal lug pockets (1 drilled), wide upper-left notch, and 18 peripheral through-holes.',
    shapeClass: 'round',
    peripheralHoleCount: 18,
    centralBoreCount: 1,
    fastenerCount: 18,
    verifiedFeatures: [
      '1 central circular through-bore',
      '18 peripheral holes (3×6 cluster layout)',
      'High-contrast dual concentric lathe grooves',
      '3 internal lug pockets (1 with boss hole)',
      'Wide upper-left outer rim notch',
    ],
    illustrativeLayers: [
      '18 precision fasteners & washers (illustrative)',
      'Dual concentric seal ring pack (illustrative)',
      'Lower datum seating plate (illustrative)',
    ],
    holes: build18HoleFlangeCoordinates(1.84, Math.PI * 1.24),
    callouts: [
      {
        id: 'fasteners',
        label: '18 Socket-Cap Fasteners',
        spec: '18 bolts matching 18 verified outer holes',
        sourceClass: 'illustrative',
        threshold: 0.14,
        side: 'left',
        topPct: 10,
      },
      {
        id: 'grooves',
        label: 'Dual Stepped Concentric Grooves',
        spec: 'Machined inner & outer concentric trough rings',
        sourceClass: 'verified',
        threshold: 0.28,
        side: 'right',
        topPct: 20,
      },
      {
        id: 'pockets',
        label: '3 Internal Lug Pockets (1 Drilled)',
        spec: '120°-spaced recessed pockets inside trough wall',
        sourceClass: 'verified',
        threshold: 0.44,
        side: 'left',
        topPct: 44,
      },
      {
        id: 'seal',
        label: 'Illustrative Compression Gasket',
        spec: 'Hidden assembly layer (illustrative design)',
        sourceClass: 'illustrative',
        threshold: 0.54,
        side: 'right',
        topPct: 54,
      },
      {
        id: 'notch',
        label: 'Upper-Left Wide Rim Notch & 18 Holes',
        spec: 'Extruded through-holes with chamfer bevels',
        sourceClass: 'verified',
        threshold: 0.66,
        side: 'left',
        topPct: 72,
      },
    ],
  },
};
