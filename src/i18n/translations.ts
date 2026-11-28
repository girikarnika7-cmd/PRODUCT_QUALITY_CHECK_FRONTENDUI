import type { LanguageCode } from '../types/inspection';

export interface TranslationDictionary {
  brand: string;
  nav: {
    home: string;
    features: string;
    howItWorks: string;
    technology: string;
    about: string;
    login: string;
    getStarted: string;
    langEnglish: string;
    langKannada: string;
    langHindi: string;
  };
  sidebar: {
    menuTitle: string;
    hideMenu: string;
    openMenu: string;
    closeSidebarAria: string;
    openNavAria: string;
    closeNavAria: string;
    backToPrefix: string;
    localUiTag: string;
    overview: string;
    newInspection: string;
    cameraInspection: string;
    partsAndDrawings: string;
    drawingLibrary: string;
    historyAndReports: string;
    inspectionHistory: string;
    analysis: string;
    reports: string;
    settings: string;
    publicSite: string;
    logout: string;
  };
  header: {
    alertsTitle: string;
    noAlerts: string;
    previewEmptyDataset: string;
    alertsAria: string;
    profileAria: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    bullet1: string;
    bullet2: string;
    bullet3: string;
  };
  landing: {
    challengeTitle: string;
    challengeBody: string;
    challengeCards: { title: string; body: string }[];
    modesTitle: string;
    mode1Eyebrow: string;
    drawingBasedTitle: string;
    drawingBasedDesc: string;
    drawingBasedBullets: string[];
    drawingBasedCta: string;
    mode2Eyebrow: string;
    drawingFreeTitle: string;
    drawingFreeDesc: string;
    drawingFreeBullets: string[];
    drawingFreeCta: string;
    explodedEyebrow: string;
    explodedTitle: string;
    explodedSubtitle: string;
    primarySpecEyebrow: string;
    verifiedFeaturesHeading: string;
    peripheralHolesLabel: string;
    centralBoreLabel: string;
    alignmentTitle: string;
    alignmentSubtitle: string;
    scanTitle: string;
    scanSubtitle: string;
    pipelineTitle: string;
    pipelineSubtitle: string;
    pipelineStages: { num: string; title: string; detail: string }[];
    featureDetectionTitle: string;
    featureDetectionSubtitle: string;
    featureFamilies: { title: string; detail: string }[];
    techDetailsToggle: string;
    techSources: { key: string; detail: string }[];
    statusesTitle: string;
    statusesSubtitle: string;
    metrologyEyebrow: string;
    toleranceTitle: string;
    toleranceSubtitle: string;
    guardBandScaleTitle: string;
    guardBandNominal: string;
    guardBandLabel: string;
    guardBandFail: string;
    toleranceCards: { title: string; formula?: string; body: string }[];
    reportsTitle: string;
    reportCards: { title: string; body: string }[];
    finalCtaTitle: string;
    finalCtaSubtitle: string;
    finalCtaButton: string;
    footerTagline: string;
    footerWorkspace: string;
    footerDocs: string;
    footerLangContact: string;
    footerDemoLogin: string;
    footerDemoSignup: string;
    footerContactNote: string;
  };
  threeD: {
    machinedProfileNote: string;
    irregularProfileNote: string;
    centralBoreHeader: string;
    centralOpeningHeader: string;
    centralBoreSub: string;
    centralOpeningSub: string;
    peripheralHolesHeader: string;
    clusterSub: string;
    collarSub: string;
    bracketSub: string;
    orbitHint: string;
    modelFromRefHint: string;
    webglUnavailable: string;
    explodedTopLeft: string;
    explodedTopRight: string;
    explodedBanner: string;
    axialOffset: string;
    verifiedBadge: string;
    illustrativeBadge: string;
    assemblySeparation: string;
    explodeLayers: string;
    reformAssembly: string;
    syncToScroll: string;
    heatmapEmptyTitle: string;
    heatmapEmptyDesc: string;
    heatmapHeader: string;
    heatmapPhysicalHoles: string;
    heatmapMarkersHint: string;
    heatmapDeviatesUnk: string;
    heatmapDemoGeom: string;
    heatmapWebglFallback: string;
  };
  alignmentDemo: {
    bannerLeft: string;
    bannerRight: string;
    viewportHeader: string;
    footerLeft: string;
    footerAligned: string;
    footerSolving: string;
    stagePrefix: string;
    ofWord: string;
    pause: string;
    play: string;
    disclaimer: string;
    stages: { id: string; title: string; detail: string }[];
  };
  scanDemo: {
    bannerLeft: string;
    bannerRight: string;
    viewportHeader: string;
    replay: string;
    footerLeft: string;
    footerRight: string;
    readoutsHeader: string;
    checkedSuffix: string;
    simulatedVerdict: string;
    targets: { id: string; label: string; dim: string }[];
  };
  statuses: {
    okLabel: string;
    okDesc: string;
    detectedLabel: string;
    detectedDesc: string;
    deviatesLabel: string;
    deviatesDesc: string;
    missingLabel: string;
    missingDesc: string;
    notMeasuredLabel: string;
    notMeasuredDesc: string;
  };
  verdicts: {
    perfect: string;
    notConfirmed: string;
    mismatch: string;
    unknownPart: string;
    pending: string;
  };
  modes: {
    drawingBased: string;
    drawingFree: string;
  };
  shapes: {
    round: string;
    rectangular: string;
    polygon: string;
    irregular: string;
    unknown: string;
  };
  auth: {
    loginTitle: string;
    loginSubtitle: string;
    signupTitle: string;
    signupSubtitle: string;
    emailLabel: string;
    passwordLabel: string;
    confirmPasswordLabel: string;
    fullNameLabel: string;
    companyNameLabel: string;
    rememberMe: string;
    forgotPassword: string;
    loginButton: string;
    demoLoginButton: string;
    createAccountButton: string;
    noAccount: string;
    hasAccount: string;
    termsText: string;
    invalidEmailError: string;
    shortPasswordError: string;
    forgotDemoNotice: string;
    nameRequiredError: string;
    companyRequiredError: string;
    passwordMismatchError: string;
    acceptTermsError: string;
    workspaceReadyTitle: string;
    workspaceReadyDesc: string;
    openDashboardBtn: string;
  };
  dashboard: {
    eyebrowDemo: string;
    eyebrowEmpty: string;
    welcomeTitle: string;
    signedInAs: string;
    previewEmptyBtn: string;
    restoreDemoBtn: string;
    demoNotice: string;
    totalInspections: string;
    perfectResults: string;
    notConfirmedResults: string;
    mismatchResults: string;
    passRate: string;
    kpiDemoRecords: string;
    kpiNoRecords: string;
    kpiWithinTol: string;
    kpiGuardBand: string;
    kpiDeviatesMissing: string;
    kpiComputed: string;
    kpiNotAvailable: string;
    emptyTitle: string;
    emptyBody: string;
    emptyCta: string;
    loadingLabel: string;
    errorTitle: string;
    retryBtn: string;
    heatmapEyebrow: string;
    activeCasePrefix: string;
    resultsBtn: string;
    opticalPreviewTitle: string;
    opticalPreviewSubSuffix: string;
    viewOriginal: string;
    viewAnnotated: string;
    viewOverlay: string;
    toleranceAnalysisTitle: string;
    measuredDevVs: string;
    limitSuffix: string;
    uncalibratedScale: string;
    measuredCountSuffix: string;
    noMeasuredDeviations: string;
    deviationSeriesLabel: string;
    qcBreakdownTitle: string;
    totalCountSuffix: string;
    errorLogTitle: string;
    entriesSuffix: string;
    noErrorLog: string;
    startDrawingBased: string;
    startDrawingFree: string;
    recentActivity: string;
    recentReports: string;
    openHistoryAnalysis: string;
    openReports: string;
    colInspectionId: string;
    colPart: string;
    colDrawing: string;
    colMode: string;
    colFeatures: string;
    colVerdict: string;
    colAction: string;
    okWord: string;
    inspectBtn: string;
    drawingFreeBadge: string;
  };
  newInspection: {
    eyebrow: string;
    subtitle: string;
    cameraSectionTitle: string;
    cameraSectionDesc: string;
    cameraInputChip: string;
    captureGuidanceDefault: string;
    cameraUnavailableMsg: string;
    cameraDeniedMsg: string;
    enableCameraBtn: string;
    startingCameraBtn: string;
    stopCameraBtn: string;
    captureFrameBtn: string;
    retakePhotoBtn: string;
    resetZoomBtn: string;
    removeBtn: string;
    previewUnavailable: string;
    cadSectionTitle: string;
    cadSectionDesc: string;
    dxfLabel: string;
    uploadDxfBtn: string;
    replaceDxfBtn: string;
    noDxfAttached: string;
    stepLabel: string;
    uploadStepBtn: string;
    replaceStepBtn: string;
    optionalStepHint: string;
    demoFixtureLabel: string;
    simulateErrorToggle: string;
    previewDemoResultsBtn: string;
    errNoPhoto: string;
    errNoDxf: string;
    stageCapturedReady: string;
    stageCadValidated: string;
    stageStaging: string;
    stageSimulatedError: string;
    simulatedErrorDetail: string;
    stageWalkingThrough: string;
    retryBtn: string;
  };
  process: {
    eyebrow: string;
    inputPrefix: string;
    drawingPrefix: string;
    notSelected: string;
    previewErrorBtn: string;
    clearErrorBtn: string;
    interruptedTitle: string;
    interruptedBody: string;
    retryWalkthroughBtn: string;
    backToNewBtn: string;
    allStagesDone: string;
    stageActivePrefix: string;
    ofWord: string;
    completeBadge: string;
    processingBadge: string;
    statusDone: string;
    statusActive: string;
    statusQueued: string;
    replayBtn: string;
    viewResultsBtn: string;
    steps: { id: number; title: string; desc: string }[];
  };
  results: {
    demoDataResult: string;
    inspectionResult: string;
    featuresInPayload: string;
    stateActive: string;
    statePartial: string;
    stateLoading: string;
    stateProcessing: string;
    stateError: string;
    returnToActiveBtn: string;
    loadingPayloadTitle: string;
    processingJobTitle: string;
    waitingPayloadDesc: string;
    errorRetrievalTitle: string;
    errorRetrievalDesc: string;
    noCaseTitle: string;
    noCaseDesc: string;
    openReportBtn: string;
    drawingMatch: string;
    noneDrawingFree: string;
    partShapeClass: string;
    dimensionalTol: string;
    photoUncertainty: string;
    alignmentFit: string;
    outlineSuffix: string;
    pixelScale: string;
    tabOriginal: string;
    tabAnnotated: string;
    tabOverlay: string;
    clickMarkerHint: string;
    selectedFeaturePrefix: string;
    nominal: string;
    measured: string;
    guardBandUncertainty: string;
    detectionThresholds: string;
    positionLabel: string;
    noFeatureSelected: string;
    warningsTitle: string;
    unknownFeaturePrefix: string;
    sizeLabel: string;
    atLabel: string;
    unknownPos: string;
    skippedTitle: string;
    tableTitle: string;
    shownSuffix: string;
    tableSubtitle: string;
    colFeature: string;
    colNominal: string;
    colMeasured: string;
    colDeviation: string;
    colDimTol: string;
    colPosition: string;
    colMethod: string;
    colStatus: string;
    noFeaturesMatch: string;
    estSuffix: string;
    chartTitle: string;
    chartSubtitlePrefix: string;
    chartNoTol: string;
    chartNoDeviations: string;
    guideTitle: string;
    compactBtn: string;
    expandDetailsBtn: string;
    guideP1: string;
    guideP2: string;
    guideP3: string;
  };
  history: {
    eyebrow: string;
    tabHistory: string;
    tabAnalysis: string;
    tabReports: string;
    emptyTitle: string;
    emptyBody: string;
    searchPlaceholder: string;
    allVerdicts: string;
    allModes: string;
    noMatchingRecords: string;
    colIdTime: string;
    colPart: string;
    colDrawing: string;
    colFeatures: string;
    colVerdict: string;
    selectedCasePrefix: string;
    noSummary: string;
    rotation: string;
    scale: string;
    outlineFit: string;
    openFullResults: string;
    openReport: string;
    volChartTitle: string;
    volChartSub: string;
    distChartTitle: string;
    recordsInDataset: string;
    statusDistTitle: string;
    aggregatedPrefix: string;
    aggregatedSuffix: string;
    featuresSeries: string;
    devDistTitle: string;
    devDistSub: string;
    noNumericDev: string;
    reportCaseLabel: string;
    noReportArtifacts: string;
    demoReportSummary: string;
    inspectionReport: string;
    drawingLabel: string;
    timestampLabel: string;
    modeLabel: string;
    summaryAssessment: string;
    baseUncertainty: string;
    evaluatedFeatures: string;
  };
  camera: {
    eyebrow: string;
    optimalBtn: string;
    tiltedBtn: string;
    frameCaptured: string;
    livePreview: string;
    tiltPrefix: string;
    kstPrefix: string;
    refFrameBadge: string;
    manualCaptureNote: string;
    retakeBtn: string;
    sendToPipelineBtn: string;
    manualCaptureBtn: string;
    checksTitle: string;
    passSuffix: string;
    guidanceTitle: string;
    guidanceBullets: string[];
    checks: { id: string; label: string; target: string; okValue: string; warnValue: string }[];
  };
  settings: {
    eyebrow: string;
    savedNotice: string;
    profileSectionTitle: string;
    inspectorNameLabel: string;
    companyNameLabel: string;
    workEmailLabel: string;
    interfaceLangLabel: string;
    notifTitle: string;
    notifMismatch: string;
    notifGuardBand: string;
    notifSoftWall: string;
    notifDailyDigest: string;
    displayTitle: string;
    showFeatureIds: string;
    reduceMotion: string;
    previewEmptyDataset: string;
    themeNote: string;
    aboutTitle: string;
    aboutBody: string;
  };
  canvasOverlay: {
    originalPhoto: string;
    annotatedInspection: string;
    alignedOverlay: string;
    demoSuffix: string;
    scaleRef: string;
    pxScaleNa: string;
    uncertaintyNa: string;
    unknownTag: string;
  };
  inspection: {
    newTitle: string;
    cameraTitle: string;
    processTitle: string;
    resultsTitle: string;
    partsTitle: string;
    libraryTitle: string;
    historyReportsTitle: string;
    historyTitle: string;
    analysisTitle: string;
    reportsTitle: string;
    settingsTitle: string;
    runSimulation: string;
    exportCsv: string;
    exportJson: string;
    printReport: string;
  };
  common: {
    demoTag: string;
    searchPlaceholder: string;
    allStatuses: string;
    save: string;
    cancel: string;
    reset: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    brand: 'PRODUCT QUALITY CHECK',
    nav: {
      home: 'Home',
      features: 'Features',
      howItWorks: 'How It Works',
      technology: 'Technology',
      about: 'About',
      login: 'Login',
      getStarted: 'Start Inspection',
      langEnglish: 'English (Default)',
      langKannada: 'ಕನ್ನಡ (Kannada)',
      langHindi: 'हिन्दी (Hindi)',
    },
    sidebar: {
      menuTitle: 'Workspace Menu',
      hideMenu: 'Hide Menu',
      openMenu: 'Open Menu',
      closeSidebarAria: 'Close sidebar',
      openNavAria: 'Open navigation menu',
      closeNavAria: 'Close navigation menu',
      backToPrefix: 'Back to',
      localUiTag: 'Local UI',
      overview: 'Dashboard',
      newInspection: 'New Inspection',
      cameraInspection: 'Camera Inspection',
      partsAndDrawings: 'Parts & Drawings',
      drawingLibrary: 'Parts & Drawings',
      historyAndReports: 'History & Reports',
      inspectionHistory: 'History & Reports',
      analysis: 'Analysis',
      reports: 'Reports',
      settings: 'Settings',
      publicSite: 'Home Page',
      logout: 'Exit Demo Session',
    },
    header: {
      alertsTitle: 'Inspection Alerts',
      noAlerts: 'No active alerts or mismatches in current dataset.',
      previewEmptyDataset: 'Preview empty dataset',
      alertsAria: 'Inspection alerts and notifications',
      profileAria: 'User profile and workspace data menu',
    },
    hero: {
      eyebrow: 'INDUSTRIAL MACHINE-VISION INSPECTION',
      headline: 'Precision You Can See. Quality You Can Trust.',
      subheadline:
        'Verify machined and sheet-metal parts against engineering drawings from ordinary top-down photographs—with dimensional tolerance checks, guard-band uncertainty, and complete reporting.',
      primaryCta: 'Start Inspection',
      secondaryCta: 'Explore the Technology',
      bullet1: 'Top-down photograph workflow',
      bullet2: 'Drawing-based & drawing-free modes',
      bullet3: 'Guard-band uncertainty aware',
    },
    landing: {
      challengeTitle: 'Why Manual Part Verification Falls Behind',
      challengeBody:
        'Measuring every bore, bolt circle, notch, and window with calipers across high-mix batches is slow, repetitive, and difficult to standardise across shifts. Top-down machine vision turns an ordinary shop-floor photograph into a repeatable dimensional check.',
      challengeCards: [
        {
          title: 'Repetitive Manual Checks',
          body: 'Checking multi-hole bolt circles, bores, and rim notches one by one with manual calipers introduces operator fatigue across high-mix production batches.',
        },
        {
          title: 'Shift-to-Shift Variance',
          body: 'Consistent optical rules verify every visible feature at its exact engineering drawing coordinate with explicit guard-band uncertainty thresholds.',
        },
        {
          title: 'Traceable Documentation',
          body: 'Every inspected photograph leaves a calibrated annotated image, structured CSV spreadsheet, JSON geometry payload, and verification summary.',
        },
      ],
      modesTitle: 'Two Inspection Modes Built for Real Shop Floors',
      mode1Eyebrow: 'MODE 01 · DRAWING COMPARISON',
      drawingBasedTitle: 'Drawing-Based Inspection',
      drawingBasedDesc:
        'Matches the photographed part against your engineering drawing library, aligns orientation and perspective, and verifies every feature against ± dimensional tolerance.',
      drawingBasedBullets: [
        'Matches photograph to the right engineering drawing or flags UNKNOWN PART',
        'Evaluates ± dimensional tolerance and detection thresholds separately',
        'Flags missing features, extra unknown features, and soft hole walls',
      ],
      drawingBasedCta: 'Try Drawing-Based Demo',
      mode2Eyebrow: 'MODE 02 · REFERENCE-FREE GEOMETRY',
      drawingFreeTitle: 'Drawing-Free Measurement',
      drawingFreeDesc:
        'Measures visible outlines, holes, notches, and openings without a drawing—reporting in pixels, or estimated mm from one known reference dimension.',
      drawingFreeBullets: [
        'Measures outlines, holes, hole patterns, notches, rings, and openings',
        'Outputs exact pixel measurements when no reference size is supplied',
        'Converts geometry to estimated mm from a single known reference dimension',
      ],
      drawingFreeCta: 'View Sample Results',
      explodedEyebrow: 'SCROLL-CONTROLLED 3D ASSEMBLY · SINGLE PRIMARY HARDWARE MODEL',
      explodedTitle: '3D Hardware Architecture Explorer',
      explodedSubtitle:
        'Scroll through the precision flange assembly to inspect how outer rims, central bores, bolt circles, counterbores, and indexing notches separate for multi-feature verification.',
      primarySpecEyebrow: 'PRIMARY SHOWCASE HARDWARE SPECIFICATION',
      verifiedFeaturesHeading: 'VERIFIED GEOMETRY FEATURES',
      peripheralHolesLabel: 'PERIPHERAL HOLES',
      centralBoreLabel: 'CENTRAL BORE',
      alignmentTitle: 'Drawing-to-Photo Alignment',
      alignmentSubtitle:
        'Watch how an engineering drawing rotates, scales, mirrors for opposite faces, and applies perspective correction before snapping feature markers onto the physical part.',
      scanTitle: 'Machine-Vision Feature Scanning',
      scanSubtitle:
        'A top-down sweep illuminates part boundaries, fits circles and four-edge lines, evaluates guard-band uncertainty, and assigns verified feature statuses.',
      pipelineTitle: 'Six-Stage Inspection Pipeline',
      pipelineSubtitle:
        'Photos and engineering drawings move through six deterministic verification stages—from CAD dimension extraction and silhouette segmentation to perspective alignment and guard-band reporting.',
      pipelineStages: [
        {
          num: '01',
          title: 'Read Drawing',
          detail:
            'Extracts expected outlines, bores, bolt circles, and cutouts in millimetres from your DXF/CAD drawing and ranks features by geometric prominence for reliable matching.',
        },
        {
          num: '02',
          title: 'Find the Part',
          detail:
            'Segments and isolates the physical machined or sheet-metal part silhouette from the shop-floor photograph backdrop, filtering lighting glare and stage noise.',
        },
        {
          num: '03',
          title: 'Match Photo to Drawing',
          detail:
            'Runs an outline shape classifier followed by full geometric checks across shortlisted drawing candidates—or explicitly reports UNKNOWN PART when no match qualifies.',
        },
        {
          num: '04',
          title: 'Align Drawing to Photo',
          detail:
            'Applies optimal rotation, uniform scaling, opposite-face mirroring checks, and projective keystone perspective correction before snapping drawing overlays.',
        },
        {
          num: '05',
          title: 'Check Every Feature',
          detail:
            'Verifies presence, diameter/width, and centre-to-centre coordinates against ± dimensional tolerance, detection thresholds, and photograph guard-band uncertainty.',
        },
        {
          num: '06',
          title: 'Generate Outputs',
          detail:
            'Produces one high-contrast annotated inspection image per photograph alongside structured CSV, machine-readable JSON, and print-ready summary reports.',
        },
      ],
      featureDetectionTitle: 'Comprehensive Feature Detection',
      featureDetectionSubtitle:
        'Outline shape classification automatically determines whether round families (bore, round_rim, bolt_circle, rim_notches, rings) or general hole/pattern families apply to the photographed component.',
      featureFamilies: [
        {
          title: 'Holes & Bolt Circles',
          detail:
            'Circular through-holes, blind recesses, and concentric bolt-circle patterns fitted via sub-pixel circle estimation, distinguishing sharp edges from chamfer glare.',
        },
        {
          title: 'Openings, Windows & Pockets',
          detail:
            'Rectangular cutouts and internal pockets fitted via four-edge line estimation to reject ragged surface scratches and report true edge-to-edge spans.',
        },
        {
          title: 'Pins, Bosses & Notches',
          detail:
            'Raised locating bosses, dowel pins, and outer-rim indexing notches verified at expected angular coordinates relative to the primary datum bore.',
        },
        {
          title: 'Outlines, Bores & Rings',
          detail:
            'Classifies outer silhouettes as round, rectangular, polygon, or irregular to automatically apply the appropriate geometric feature families.',
        },
      ],
      techDetailsToggle: 'Technical Details: Candidate Detection Sources & Geometric Fitting',
      techSources: [
        {
          key: 'background',
          detail:
            'Regions matching backdrop colour inside the part silhouette—effective for through-holes and openings over a lit stage.',
        },
        {
          key: 'surface',
          detail:
            'Regions measurably darker or brighter than surrounding machined metal—effective for blind holes and recessed pockets.',
        },
        {
          key: 'edges',
          detail:
            'Regions enclosed by sharp intensity gradients—effective for shadowed windows, pins, and bosses. Round candidates use circle fitting; rectangular candidates use four-edge line fitting to reject ragged scratches.',
        },
      ],
      statusesTitle: 'Five Explicit Inspection Statuses',
      statusesSubtitle:
        'Every feature status pairs an explicit written label and icon with its dedicated colour—never relying on hue alone.',
      metrologyEyebrow: 'METROLOGY RIGOR',
      toleranceTitle: 'Tolerance, Guard Band & Uncertainty Confidence',
      toleranceSubtitle:
        'Rather than guessing near a borderline limit, PRODUCT QUALITY CHECK separates dimensional acceptance from feature detection and applies a per-photograph guard band computed from pixel calibration and edge scatter.',
      guardBandScaleTitle: 'ILLUSTRATIVE GUARD-BAND DECISION SCALE (±0.15 mm SAMPLE)',
      guardBandNominal: 'NOMINAL 0.00',
      guardBandLabel: 'GUARD BAND',
      guardBandFail: 'FAIL',
      toleranceCards: [
        {
          title: '1. Dimensional Tolerance',
          formula: 'tolerance.default_mm / --tol',
          body: 'Determines whether the measured size and centre-to-centre coordinates meet the engineering drawing specification.',
        },
        {
          title: '2. Detection Tolerance',
          formula: 'pos: max(1.0 mm, ½ size) · size: max(1.5 mm, ½ size)',
          body: 'Determines how far a feature may be offset in position or size and still count as the same feature rather than missing or extra.',
        },
        {
          title: 'Guard-Band Uncertainty',
          body: 'Computed per photograph from pixel scale and measured edge scatter. Deviations falling within measurement uncertainty of the limit report NOT CONFIRMED instead of guessing.',
        },
        {
          title: 'Soft Hole Walls',
          body: 'A hole wall noticeably wider than the photograph’s own sharp walls (due to chamfer glare or shadow) widens its diameter uncertainty and flags “Soft wall detected — diameter uncertainty increased.”',
        },
      ],
      reportsTitle: 'Traceable Engineering Outputs',
      reportCards: [
        {
          title: 'Annotated Image',
          body: 'One high-contrast visual overlay per inspected photograph showing OK, DETECTED, DEVIATES, MISSING, and UNKNOWN markers.',
        },
        {
          title: 'Feature CSV',
          body: 'Spreadsheet-ready nominal, measured, deviation, uncertainty, method, and status columns for SPC workflows.',
        },
        {
          title: 'Structured JSON',
          body: 'Machine-readable alignment transform, feature coordinates, warnings, and overall verdict payload.',
        },
        {
          title: 'Inspection Summary',
          body: 'Print-ready verification verdict (PERFECT, NOT CONFIRMED, MISMATCH, or UNKNOWN PART) with mismatch reasons.',
        },
      ],
      finalCtaTitle: 'Bring Precision Into Every Inspection.',
      finalCtaSubtitle:
        'Explore the interactive frontend workspace with sample flange, collar, bracket, and drawing-free inspections.',
      finalCtaButton: 'Open Inspection Workspace',
      footerTagline: 'Industrial machine-vision and dimensional part inspection frontend prototype.',
      footerWorkspace: 'Workspace',
      footerDocs: 'Documentation',
      footerLangContact: 'Language & Contact',
      footerDemoLogin: 'Demo Login',
      footerDemoSignup: 'Demo Signup',
      footerContactNote:
        'Contact placeholder — configure enterprise contact details upon deployment.',
    },
    threeD: {
      machinedProfileNote: 'Machined aluminium · Rim notch profile',
      irregularProfileNote: 'Asymmetric stamped sheet-metal profile',
      centralBoreHeader: 'CENTRAL BORE · 1 THROUGH-BORE',
      centralOpeningHeader: 'CENTRAL OPENING · 1 RECT WINDOW',
      centralBoreSub: 'Clean circular bore · Raised hub ring',
      centralOpeningSub: 'Four-edge punched cutout + boss pin',
      peripheralHolesHeader: 'PERIPHERAL HOLES · {count} EXTRUDED',
      clusterSub: '3 × 6 clusters (15 clearance + 3 tapped)',
      collarSub: '1 countersunk + 3 plain · Rim notch',
      bracketSub: '2 upper holes · No central circular bore',
      orbitHint: 'Drag to orbit · Move pointer to tilt',
      modelFromRefHint: 'Illustrative 3D model from reference geometry',
      webglUnavailable: '3D WebGL Preview Unavailable',
      explodedTopLeft: 'CIRCULAR MACHINED FLANGE · 18 PERIPHERAL HOLES · 1 CENTRAL BORE',
      explodedTopRight: '18 MATCHED FASTENERS · SCROLL OR DRAG SLIDER TO EXPLODE',
      explodedBanner: '3D EXPLODED ASSEMBLY · VERIFIED GEOMETRY VS ILLUSTRATIVE LAYERS',
      axialOffset: 'AXIAL OFFSET',
      verifiedBadge: 'VERIFIED FROM REFERENCE',
      illustrativeBadge: 'ILLUSTRATIVE ASSEMBLY LAYER',
      assemblySeparation: 'Assembly Separation',
      explodeLayers: 'Explode Layers',
      reformAssembly: 'Re-form Assembly',
      syncToScroll: 'Sync to Scroll',
      heatmapEmptyTitle: 'No inspection selected for 3D deviation heatmap',
      heatmapEmptyDesc:
        'Run or select an inspection case to project feature deviation markers onto the hardware geometry.',
      heatmapHeader: '3D DEVIATION HEATMAP',
      heatmapPhysicalHoles: '18 physical holes · ',
      heatmapMarkersHint: 'inspection markers · Drag to orbit',
      heatmapDeviatesUnk: 'DEVIATES / UNK',
      heatmapDemoGeom: 'DEMO CASE GEOMETRY',
      heatmapWebglFallback:
        '3D WebGL context unavailable — use the adjacent optical inspection canvas to inspect markers.',
    },
    alignmentDemo: {
      bannerLeft: 'CAD ALIGNMENT SEQUENCE · CIRCULAR 18-HOLE FLANGE (ILLUSTRATIVE DEMO)',
      bannerRight: 'STAGE {current} / {total} · SPRING KINEMATICS',
      viewportHeader: 'DRAWING ↔ FLANGE ALIGNMENT · 18 PERIPHERAL HOLES',
      footerLeft: 'OUTLINE + HOLE-PAIR + PROJECTIVE FIT',
      footerAligned: 'FEATURE MARKERS ALIGNED',
      footerSolving: 'SOLVING TRANSFORM...',
      stagePrefix: 'STAGE',
      ofWord: 'OF',
      pause: 'Pause',
      play: 'Play',
      disclaimer:
        'Explanatory frontend animation illustrating drawing read, rotation/scale, mirror check, keystone correction, and feature snap.',
      stages: [
        {
          id: 'slide',
          title: '01. Drawing Read & Side Identification',
          detail: 'Reads nominal bore, outer rim, indexing notch, and 18 peripheral hole coordinates.',
        },
        {
          id: 'rotate-scale',
          title: '02. Rotation & Scale Fit',
          detail: 'Rotates and scales CAD contour uniformly to lock outer rim and datum center.',
        },
        {
          id: 'mirror',
          title: '03. Opposite-Face Mirror Check',
          detail: 'Tests mirrored orientation (scaleX -1) to detect flipped shop-floor parts.',
        },
        {
          id: 'perspective',
          title: '04. Perspective Correction',
          detail: 'Compensates camera tilt keystone using hole-pair and rim projective fit.',
        },
        {
          id: 'snap',
          title: '05. Feature Overlay & Marker Alignment',
          detail: 'Locks expected CAD drawing wireframes and datum markers onto every physical feature.',
        },
      ],
    },
    scanDemo: {
      bannerLeft: 'SCAN SIMULATION · CIRCULAR 18-HOLE FLANGE · ILLUSTRATIVE DEMO DATA',
      bannerRight: 'POINT-TO-POINT LASER PROBE · 5 EXPLICIT STATUSES',
      viewportHeader: 'MACHINE-VISION LASER SWEEP · ALL 5 EXPLICIT STATUSES',
      replay: 'Replay',
      footerLeft: 'OUTLINE · HOLES · NOTCHES · RINGS',
      footerRight: 'DEMO GUARD-BAND SIMULATION',
      readoutsHeader: 'Feature Inspection Readouts (Demo)',
      checkedSuffix: 'checked',
      simulatedVerdict: 'Simulated Verdict',
      targets: [
        { id: 'RIM', label: 'OUTER BOUNDARY + NOTCH', dim: 'Circular rim + indexing notch' },
        { id: 'BORE', label: 'CENTRAL BORE', dim: 'Through-bore concentric datum' },
        { id: 'H1-H6', label: 'CLUSTER 1 HOLES (H1–H6)', dim: 'Bolt-circle pitch verified (demo)' },
        { id: 'H11', label: 'TAPPED HOLE H11 (SOFT WALL)', dim: 'Soft chamfer edge · uncertainty widened' },
        { id: 'H14', label: 'HOLE H14 (OVERSIZE)', dim: 'Exceeds demo deviation band' },
        { id: 'H18', label: 'HOLE H18 (OCCLUDED)', dim: 'Not detected at coordinate' },
        { id: 'RING-1', label: 'CONCENTRIC STEPPED RING', dim: 'Hidden under flange shoulder' },
      ],
    },
    statuses: {
      okLabel: 'OK',
      okDesc:
        'Feature found, and both size and position lie cleanly inside the ± dimensional tolerance and guard band.',
      detectedLabel: 'DETECTED',
      detectedDesc:
        'Feature is found where the drawing places it, but is outside ± dimensional tolerance or too close to the limit to confirm from this photograph.',
      deviatesLabel: 'DEVIATES',
      deviatesDesc:
        'A feature is present, but offset in position or size beyond the detection tolerance threshold.',
      missingLabel: 'MISSING',
      missingDesc:
        'Nothing is detected at the expected coordinate defined in the engineering drawing.',
      notMeasuredLabel: 'NOT MEASURED',
      notMeasuredDesc:
        'Listed in the drawing, such as a blind counterbore ring, but not measurable from a top-down view.',
    },
    verdicts: {
      perfect: 'PERFECT',
      notConfirmed: 'NOT CONFIRMED',
      mismatch: 'MISMATCH',
      unknownPart: 'UNKNOWN PART',
      pending: 'PENDING',
    },
    modes: {
      drawingBased: 'Drawing-Based',
      drawingFree: 'Drawing-Free',
    },
    shapes: {
      round: 'Round',
      rectangular: 'Rectangular',
      polygon: 'Polygon',
      irregular: 'Irregular',
      unknown: 'Not available',
    },
    auth: {
      loginTitle: 'Sign In to Inspection Workspace',
      loginSubtitle:
        'Frontend demo authentication — no real credentials are sent or stored.',
      signupTitle: 'Create Demo Quality Team Account',
      signupSubtitle:
        'Configure a local demonstration workspace for your inspection team.',
      emailLabel: 'Work Email',
      passwordLabel: 'Password',
      confirmPasswordLabel: 'Confirm Password',
      fullNameLabel: 'Full Name',
      companyNameLabel: 'Company Name',
      rememberMe: 'Remember demo session',
      forgotPassword: 'Forgot password?',
      loginButton: 'Login',
      demoLoginButton: 'Enter Demo Workspace',
      createAccountButton: 'Create Account',
      noAccount: 'Need a workspace?',
      hasAccount: 'Already have an account?',
      termsText: 'I acknowledge this is a frontend-only demonstration environment.',
      invalidEmailError: 'Please enter a valid work email address.',
      shortPasswordError: 'Password must be at least 6 characters.',
      forgotDemoNotice:
        'Demo environment: use the quick demo login button below or any 6+ character password.',
      nameRequiredError: 'Please enter your full name.',
      companyRequiredError: 'Please enter your company name.',
      passwordMismatchError: 'Passwords do not match.',
      acceptTermsError: 'Please acknowledge the frontend-only demo terms.',
      workspaceReadyTitle: 'Demo Workspace Ready',
      workspaceReadyDesc: 'Local session configured. No credentials were transmitted.',
      openDashboardBtn: 'Open Inspection Dashboard',
    },
    dashboard: {
      eyebrowDemo: 'DEMO DATA · COMPUTED FROM LOCAL PROVIDER FIXTURES',
      eyebrowEmpty: 'EMPTY DATASET PREVIEW · ZERO RECORDS LOADED',
      welcomeTitle: 'Quality Inspection Overview',
      signedInAs: 'Signed in as',
      previewEmptyBtn: 'Preview Empty State',
      restoreDemoBtn: 'Restore Demo Dataset',
      demoNotice: 'Demo data — illustrative frontend simulation only',
      totalInspections: 'Total Inspections',
      perfectResults: 'PERFECT Results',
      notConfirmedResults: 'NOT CONFIRMED Results',
      mismatchResults: 'MISMATCH Results',
      passRate: 'Demo Verification Rate',
      kpiDemoRecords: 'Demo dataset records',
      kpiNoRecords: 'No records',
      kpiWithinTol: 'Within dimensional tol',
      kpiGuardBand: 'Guard-band review',
      kpiDeviatesMissing: 'Deviates / Missing',
      kpiComputed: 'Computed from available records',
      kpiNotAvailable: 'Not available',
      emptyTitle: 'No Inspection Data Available',
      emptyBody:
        'Capture a part frame and attach a DXF engineering drawing or STEP model in New Inspection to preview workflow results.',
      emptyCta: 'Start New Inspection',
      loadingLabel: 'Loading dashboard',
      errorTitle: 'Unable to Load Dashboard Data',
      retryBtn: 'Retry',
      heatmapEyebrow: '3D DEVIATION HEATMAP',
      activeCasePrefix: 'Active Case:',
      resultsBtn: 'Results',
      opticalPreviewTitle: 'Optical Inspection Preview',
      opticalPreviewSubSuffix: 'Click markers to inspect',
      viewOriginal: 'Original',
      viewAnnotated: 'Annotated',
      viewOverlay: 'Overlay',
      toleranceAnalysisTitle: 'Feature Tolerance Analysis',
      measuredDevVs: 'Measured deviation (mm) vs',
      limitSuffix: 'limit',
      uncalibratedScale: 'uncalibrated scale',
      measuredCountSuffix: 'measured',
      noMeasuredDeviations: 'No measured numeric deviations recorded for this case.',
      deviationSeriesLabel: 'Deviation (mm)',
      qcBreakdownTitle: 'QC Feature Breakdown',
      totalCountSuffix: 'total',
      errorLogTitle: 'Error & Mismatch Log',
      entriesSuffix: 'entries',
      noErrorLog: 'No mismatches or warnings logged across loaded cases.',
      startDrawingBased: 'New Drawing-Based Inspection',
      startDrawingFree: 'New Drawing-Free Measurement',
      recentActivity: 'Recent Inspection Activity',
      recentReports: 'Recent Sample Reports',
      openHistoryAnalysis: 'Open History & Analysis',
      openReports: 'Open Reports',
      colInspectionId: 'Inspection ID',
      colPart: 'Part',
      colDrawing: 'Drawing',
      colMode: 'Mode',
      colFeatures: 'Features',
      colVerdict: 'Verdict',
      colAction: 'Action',
      okWord: 'OK',
      inspectBtn: 'Inspect',
      drawingFreeBadge: 'Drawing-Free',
    },
    newInspection: {
      eyebrow: 'DRAWING-BASED INSPECTION · CAMERA CAPTURE & CAD WORKFLOW',
      subtitle:
        'Capture a top-down part frame with your camera, attach separate 2D .dxf and 3D .step/.stp engineering files, and run the inspection pipeline.',
      cameraSectionTitle: '1. Camera Capture (Part Frame)',
      cameraSectionDesc: 'Capture a live top-down photograph directly from your station camera',
      cameraInputChip: 'Camera Input',
      captureGuidanceDefault:
        'Enable station camera to capture a top-down part frame over the reference platen.',
      cameraUnavailableMsg:
        'Live browser camera capture is unavailable in this environment. You can still attach DXF/STEP files and preview demo case results.',
      cameraDeniedMsg:
        'Camera access unavailable. Retry camera permissions or preview a demo inspection case.',
      enableCameraBtn: 'Enable Camera',
      startingCameraBtn: 'Starting Camera...',
      stopCameraBtn: 'Stop Camera',
      captureFrameBtn: 'Capture Frame to Inspection',
      retakePhotoBtn: 'Retake Photo',
      resetZoomBtn: 'Reset Zoom',
      removeBtn: 'Remove',
      previewUnavailable: 'Captured frame preview unavailable',
      cadSectionTitle: '2. Engineering Drawing & 3D CAD Files',
      cadSectionDesc:
        'Upload your 2D engineering drawing (.dxf) and optional 3D CAD model (.step / .stp).',
      dxfLabel: '2D Engineering Drawing (.dxf only)',
      uploadDxfBtn: 'Upload DXF',
      replaceDxfBtn: 'Replace DXF',
      noDxfAttached: 'No .dxf file attached yet.',
      stepLabel: '3D CAD Model (.step / .stp only)',
      uploadStepBtn: 'Upload STEP',
      replaceStepBtn: 'Replace STEP',
      optionalStepHint: 'Optional 3D .step or .stp reference model.',
      demoFixtureLabel: 'Demo Outcome Fixture (For Illustrative Simulation)',
      simulateErrorToggle: 'Simulate upload/processing failure state (for retry verification)',
      previewDemoResultsBtn: 'Preview Demo Case Results',
      errNoPhoto:
        'Capture a part frame using Camera Capture, or click "Preview Demo Case Results" below.',
      errNoDxf:
        'Attach a 2D engineering drawing (.dxf) for drawing-based inspection, or click "Preview Demo Case Results".',
      stageCapturedReady: 'Captured part image ready for inspection',
      stageCadValidated: 'Engineering drawing / CAD asset validated locally',
      stageStaging: 'Staging captured frame and CAD/DXF metadata...',
      stageSimulatedError: 'Simulated processing failure',
      simulatedErrorDetail:
        'Backend inspection service is not connected in this frontend-only build. Captured frame and DXF/STEP files are preserved — retry or inspect a demo fixture.',
      stageWalkingThrough: 'Running frontend stage walkthrough...',
      retryBtn: 'Retry',
    },
    process: {
      eyebrow: 'INSPECTION STAGE WALKTHROUGH · NO BACKEND EXECUTION',
      inputPrefix: 'Input:',
      drawingPrefix: 'Drawing:',
      notSelected: 'Not selected',
      previewErrorBtn: 'Preview Error State',
      clearErrorBtn: 'Clear Error Preview',
      interruptedTitle: 'Processing Interrupted (Error State Preview)',
      interruptedBody:
        'Backend processing service is unavailable in this frontend prototype. Captured frame and DXF/STEP selections remain preserved so you can retry safely.',
      retryWalkthroughBtn: 'Retry Walkthrough',
      backToNewBtn: 'Back to New Inspection',
      allStagesDone: 'All 6 inspection stages illustrated',
      stageActivePrefix: 'Stage',
      ofWord: 'of',
      completeBadge: 'COMPLETE',
      processingBadge: 'PROCESSING',
      statusDone: 'Complete',
      statusActive: 'Active',
      statusQueued: 'Queued',
      replayBtn: 'Replay Walkthrough',
      viewResultsBtn: 'View Inspection Results',
      steps: [
        {
          id: 1,
          title: '1. Read Drawing',
          desc: 'Extract nominal features in millimetres and rank by geometric prominence.',
        },
        {
          id: 2,
          title: '2. Find the Part',
          desc: 'Segment and locate the physical part silhouette in the photograph.',
        },
        {
          id: 3,
          title: '3. Match Photo to Drawing',
          desc: 'Quick shape screen followed by full checks of shortlisted drawing candidates (or report UNKNOWN PART).',
        },
        {
          id: 4,
          title: '4. Align Drawing to Photo',
          desc: 'Apply rotation, scale, opposite-face mirroring, and perspective correction.',
        },
        {
          id: 5,
          title: '5. Check Every Feature',
          desc: 'Locate expected features, fit circles/four-edge lines, and evaluate tolerance & guard band.',
        },
        {
          id: 6,
          title: '6. Generate Outputs',
          desc: 'Produce annotated inspection image, CSV, JSON, and verification summary.',
        },
      ],
    },
    results: {
      demoDataResult: 'DEMO DATA RESULT',
      inspectionResult: 'INSPECTION RESULT',
      featuresInPayload: 'features in payload',
      stateActive: 'State: Active',
      statePartial: 'State: Partial Data',
      stateLoading: 'State: Loading',
      stateProcessing: 'State: Processing',
      stateError: 'State: Error',
      returnToActiveBtn: 'Return to Active Results',
      loadingPayloadTitle: 'Loading Inspection Result Payload...',
      processingJobTitle: 'Inspection Job Still Processing...',
      waitingPayloadDesc:
        'Waiting for backend feature measurements and annotated image assets. No metrics are fabricated before the response completes.',
      errorRetrievalTitle: 'Inspection Result Retrieval Failed',
      errorRetrievalDesc:
        'Unable to retrieve full inspection results from the service boundary. Retry to re-fetch or switch case selection.',
      noCaseTitle: 'No Inspection Case Selected',
      noCaseDesc:
        'Run a new inspection or restore the demo dataset to review feature measurements and tolerance deviations.',
      openReportBtn: 'Open Report',
      drawingMatch: 'Drawing Match',
      noneDrawingFree: 'NONE (Drawing-Free)',
      partShapeClass: 'Part Shape Class',
      dimensionalTol: 'Dimensional Tol',
      photoUncertainty: 'Photo Uncertainty',
      alignmentFit: 'Alignment Fit',
      outlineSuffix: 'outline',
      pixelScale: 'Pixel Scale',
      tabOriginal: 'Original Photo',
      tabAnnotated: 'Annotated Inspection',
      tabOverlay: 'Drawing Overlay',
      clickMarkerHint: 'Click any marker or table row to highlight',
      selectedFeaturePrefix: 'SELECTED FEATURE',
      nominal: 'Nominal',
      measured: 'Measured',
      guardBandUncertainty: 'Guard-Band Uncertainty',
      detectionThresholds: 'Detection Thresholds',
      positionLabel: 'Position:',
      noFeatureSelected: 'No feature selected or returned in payload.',
      warningsTitle: 'Inspection Warnings & Unknown Features',
      unknownFeaturePrefix: 'UNKNOWN Feature',
      sizeLabel: 'Size:',
      atLabel: 'At',
      unknownPos: 'Unknown position',
      skippedTitle: 'Skipped for This Part Shape',
      tableTitle: 'Feature-by-Feature Measurement Table',
      shownSuffix: 'shown',
      tableSubtitle:
        'Supports variable feature counts cleanly. Selecting any row highlights its mapped overlay marker.',
      colFeature: 'Feature',
      colNominal: 'Nominal',
      colMeasured: 'Measured',
      colDeviation: 'Deviation',
      colDimTol: 'Dim. Tol',
      colPosition: 'Position',
      colMethod: 'Method',
      colStatus: 'Status',
      noFeaturesMatch: 'No features match your current filter.',
      estSuffix: '(est.)',
      chartTitle: 'Measured Feature Deviation vs Dimensional Tolerance',
      chartSubtitlePrefix: 'Dashed lines show dimensional tolerance limit:',
      chartNoTol: 'Dimensional tolerance limit not available.',
      chartNoDeviations: 'No measured numeric deviations in this case payload.',
      guideTitle: 'Tolerance & Guard-Band Guide',
      compactBtn: 'Compact',
      expandDetailsBtn: 'Expand Details',
      guideP1: 'Dimensional tolerance (tolerance.default_mm / --tol) checks whether a feature passes drawing size and spacing limits.',
      guideP2: 'Detection tolerance (pos max(1.0 mm, ½ size), size max(1.5 mm, ½ size)) determines if a candidate still corresponds to the expected feature.',
      guideP3: 'When a deviation falls within measurement uncertainty of the limit—or when a soft hole wall widens diameter uncertainty relative to sharp walls in the same photograph—the feature reports DETECTED and the verdict becomes NOT CONFIRMED rather than guessing.',
    },
    history: {
      eyebrow: 'UNIFIED AUDIT LOG · COMPUTED ANALYTICS · EXPORTABLE REPORTS',
      tabHistory: 'History & Details',
      tabAnalysis: 'Analysis',
      tabReports: 'Reports & Export',
      emptyTitle: 'No Inspection History Available',
      emptyBody:
        'Completed inspection records, tolerance trends, and downloadable CSV/JSON reports will appear here once inspections are available.',
      searchPlaceholder: 'Search inspection ID, part name, drawing...',
      allVerdicts: 'All Verdicts',
      allModes: 'All Modes',
      noMatchingRecords: 'No inspection records match your current filters.',
      colIdTime: 'ID & Time',
      colPart: 'Part',
      colDrawing: 'Drawing',
      colFeatures: 'Features',
      colVerdict: 'Verdict',
      selectedCasePrefix: 'SELECTED CASE DETAIL',
      noSummary: 'No summary commentary returned.',
      rotation: 'Rotation',
      scale: 'Scale',
      outlineFit: 'Outline Fit',
      openFullResults: 'Open Full Results',
      openReport: 'Open Report',
      volChartTitle: 'Inspection Volume by Date & Verdict',
      volChartSub: 'Computed strictly from available inspection history records',
      distChartTitle: 'Overall Verdict Distribution',
      recordsInDataset: 'total records in active dataset',
      statusDistTitle: 'Feature Status Distribution (All Loaded Cases)',
      aggregatedPrefix: 'Aggregated across',
      aggregatedSuffix: 'inspection case payloads',
      featuresSeries: 'Features',
      devDistTitle: 'Dimensional Deviation Distribution (mm)',
      devDistSub: 'Spread of measured dimensional offsets across evaluated features',
      noNumericDev: 'No numeric feature deviations available.',
      reportCaseLabel: 'Report Case:',
      noReportArtifacts: 'Report artifacts are not available for the current selection.',
      demoReportSummary: 'DEMO REPORT SUMMARY',
      inspectionReport: 'INSPECTION REPORT',
      drawingLabel: 'Drawing:',
      timestampLabel: 'Timestamp:',
      modeLabel: 'Mode:',
      summaryAssessment: 'Summary Assessment',
      baseUncertainty: 'Base Uncertainty',
      evaluatedFeatures: 'Evaluated Features',
    },
    camera: {
      eyebrow: 'CAMERA READINESS PREVIEW · SIMULATION',
      optimalBtn: 'Simulated Optimal Frame',
      tiltedBtn: 'Simulated Tilted Frame',
      frameCaptured: 'SIMULATED FRAME CAPTURED',
      livePreview: 'SIMULATED LIVE PREVIEW · A4 (210 × 297 mm)',
      tiltPrefix: 'TILT',
      kstPrefix: 'KST',
      refFrameBadge: 'A4 REFERENCE FRAME (210 × 297 mm)',
      manualCaptureNote: 'Manual capture & retake operate on local preview state only.',
      retakeBtn: 'Retake',
      sendToPipelineBtn: 'Send to Pipeline',
      manualCaptureBtn: 'Manual Capture (Simulated)',
      checksTitle: 'Simulated Frame Readiness Checks',
      passSuffix: 'pass',
      guidanceTitle: 'Documented Capture Guidance',
      guidanceBullets: [
        'Keep the A4 reference frame (210 × 297 mm) fully visible with a small clear margin.',
        'Hold camera square-on; documented target tilt is at most 2°.',
        'Keep opposite-side perspective keystone difference at most 2.5%.',
        'Frame should occupy at least 12% of the view and provide at least 2 px/mm.',
        'Ensure even lighting without harsh chamfer glare so hole walls stay sharp.',
      ],
      checks: [
        { id: 'frame-found', label: 'A4 Reference Frame Found', target: '210 × 297 mm border', okValue: 'Detected', warnValue: 'Partial' },
        { id: 'four-edges', label: 'All Four Edges', target: '4/4 edges closed', okValue: '4 / 4 Clear', warnValue: '3 / 4 Occluded' },
        { id: 'fully-visible', label: 'Fully Visible Margin', target: 'Margin around A4', okValue: 'Inside Margin', warnValue: 'Clipped Edge' },
        { id: 'aspect', label: 'A4 Aspect Check', target: '1 : 1.414 ratio', okValue: '1.412 (Pass)', warnValue: '1.338 (Skew)' },
        { id: 'tilt', label: 'Camera Angle / Tilt', target: '≤ 2.0° target', okValue: '0.8° (Square)', warnValue: '4.6° (Too Tilted)' },
        { id: 'perspective', label: 'Perspective / Keystone', target: '≤ 2.5% diff', okValue: '1.1% diff', warnValue: '5.8% diff' },
        { id: 'frame-size', label: 'Reference Frame Size', target: '≥ 12% view · ≥ 2 px/mm', okValue: '38% · 4.2 px/mm', warnValue: '32% · 2.4 px/mm' },
        { id: 'lighting', label: 'Even Lighting', target: 'Low glare variance', okValue: 'Uniform', warnValue: 'Edge Glare' },
        { id: 'steady', label: 'Steady-Frame Lock', target: 'Multi-frame stability', okValue: '3 / 3 Stable', warnValue: 'Motion Drift' },
        { id: 'sharpness', label: 'Focus Sharpness', target: 'Crisp hole walls', okValue: 'Sharp', warnValue: 'Soft Edges' },
      ],
    },
    settings: {
      eyebrow: 'WORKSPACE PREFERENCES · INDUSTRIAL PRECISION',
      savedNotice: 'Workspace profile preferences updated locally.',
      profileSectionTitle: 'Inspector Profile & Company Details',
      inspectorNameLabel: 'Inspector Name (Demo)',
      companyNameLabel: 'Company Name (Editable Demo)',
      workEmailLabel: 'Work Email (Demo)',
      interfaceLangLabel: 'Interface Language',
      notifTitle: 'Notification Preferences (Local UI)',
      notifMismatch: 'Highlight MISMATCH inspection verdicts',
      notifGuardBand: 'Show guard-band NOT CONFIRMED notices',
      notifSoftWall: 'Display soft hole wall uncertainty advisories',
      notifDailyDigest: 'Include daily batch summary reminder (Demo)',
      displayTitle: 'Display & Dataset Preferences',
      showFeatureIds: 'Show feature IDs on annotated overlays',
      reduceMotion: 'Reduce 3D motion intensity',
      previewEmptyDataset: 'Preview empty dataset state (hide demo records)',
      themeNote:
        'Theme: Industrial Precision Light across the landing site and inspection workspace, with dark metrology frames for 3D, optical, and camera viewports.',
      aboutTitle: 'About PRODUCT QUALITY CHECK',
      aboutBody:
        'PRODUCT QUALITY CHECK inspects machined and sheet-metal hardware against engineering drawings using top-down camera frames, checking nominal dimensions, positional alignment, guard-band uncertainty, and soft hole walls. This frontend uses isolated demo fixtures and typed service boundaries ready for backend integration.',
    },
    canvasOverlay: {
      originalPhoto: 'ORIGINAL PHOTOGRAPH',
      annotatedInspection: 'ANNOTATED INSPECTION',
      alignedOverlay: 'ALIGNED DRAWING OVERLAY',
      demoSuffix: ' (DEMO)',
      scaleRef: '0 — 20 mm SCALE REF',
      pxScaleNa: 'px scale N/A',
      uncertaintyNa: 'uncertainty N/A',
      unknownTag: 'UNK',
    },
    inspection: {
      newTitle: 'New Inspection',
      cameraTitle: 'Camera Capture Guidance',
      processTitle: 'Six-Stage Inspection Pipeline',
      resultsTitle: 'Inspection Results & Feature Verification',
      partsTitle: 'Parts & Drawings',
      libraryTitle: 'Parts & Drawings',
      historyReportsTitle: 'History & Reports',
      historyTitle: 'History & Reports',
      analysisTitle: 'Analysis',
      reportsTitle: 'Reports',
      settingsTitle: 'Settings',
      runSimulation: 'Run Inspection Preview (Demo)',
      exportCsv: 'Export CSV',
      exportJson: 'Export JSON',
      printReport: 'Print Summary',
    },
    common: {
      demoTag: 'Demo Data',
      searchPlaceholder: 'Search by part, drawing ID, or feature...',
      allStatuses: 'All Statuses',
      save: 'Save Changes',
      cancel: 'Cancel',
      reset: 'Reset',
    },
  },

  kn: {
    brand: 'PRODUCT QUALITY CHECK',
    nav: {
      home: 'ಮುಖಪುಟ',
      features: 'ವೈಶಿಷ್ಟ್ಯಗಳು',
      howItWorks: 'ಕಾರ್ಯವಿಧಾನ',
      technology: 'ತಂತ್ರಜ್ಞಾನ',
      about: 'ನಮ್ಮ ಬಗ್ಗೆ',
      login: 'ಲಾಗಿನ್',
      getStarted: 'ತಪಾಸಣೆ ಪ್ರಾರಂಭಿಸಿ',
      langEnglish: 'English (ಇಂಗ್ಲಿಷ್)',
      langKannada: 'ಕನ್ನಡ (Kannada)',
      langHindi: 'हिन्दी (ಹಿಂದಿ)',
    },
    sidebar: {
      menuTitle: 'ಕಾರ್ಯಕ್ಷೇತ್ರ ಮೆನು',
      hideMenu: 'ಮೆನು ಮರೆಮಾಡಿ',
      openMenu: 'ಮೆನು ತೆರೆಯಿರಿ',
      closeSidebarAria: 'ಸೈಡ್‌ಬಾರ್ ಮುಚ್ಚಿ',
      openNavAria: 'ನ್ಯಾವಿಗೇಷನ್ ಮೆನು ತೆರೆಯಿರಿ',
      closeNavAria: 'ನ್ಯಾವಿಗೇಷನ್ ಮೆನು ಮುಚ್ಚಿ',
      backToPrefix: 'ಹಿಂದಕ್ಕೆ',
      localUiTag: 'ಸ್ಥಳೀಯ UI',
      overview: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      newInspection: 'ಹೊಸ ತಪಾಸಣೆ',
      cameraInspection: 'ಕ್ಯಾಮೆರಾ ತಪಾಸಣೆ',
      partsAndDrawings: 'ಭಾಗಗಳು ಮತ್ತು ಡ್ರಾಯಿಂಗ್‌ಗಳು',
      drawingLibrary: 'ಭಾಗಗಳು ಮತ್ತು ಡ್ರಾಯಿಂಗ್‌ಗಳು',
      historyAndReports: 'ಇತಿಹಾಸ ಮತ್ತು ವರದಿಗಳು',
      inspectionHistory: 'ಇತಿಹಾಸ ಮತ್ತು ವರದಿಗಳು',
      analysis: 'ವಿಶ್ಲೇಷಣೆ',
      reports: 'ವರದಿಗಳು',
      settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
      publicSite: 'ಮುಖಪುಟ',
      logout: 'ಡೆಮೊ ಸೆಷನ್ ನಿರ್ಗಮಿಸಿ',
    },
    header: {
      alertsTitle: 'ತಪಾಸಣೆ ಎಚ್ಚರಿಕೆಗಳು',
      noAlerts: 'ಪ್ರಸ್ತುತ ಡೇಟಾಸೆಟ್‌ನಲ್ಲಿ ಯಾವುದೇ ಸಕ್ರಿಯ ಎಚ್ಚರಿಕೆಗಳು ಅಥವಾ ವ್ಯತ್ಯಾಸಗಳಿಲ್ಲ.',
      previewEmptyDataset: 'ಖಾಲಿ ಡೇಟಾಸೆಟ್ ಪೂರ್ವವೀಕ್ಷಿಸಿ',
      alertsAria: 'ತಪಾಸಣೆ ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಅಧಿಸೂಚನೆಗಳು',
      profileAria: 'ಬಳಕೆದಾರರ ಪ್ರೊಫೈಲ್ ಮತ್ತು ಕಾರ್ಯಕ್ಷೇತ್ರ ಡೇಟಾ ಮೆನು',
    },
    hero: {
      eyebrow: 'ಕೈಗಾರಿಕಾ ಯಂತ್ರ-ದೃಷ್ಟಿ ತಪಾಸಣೆ',
      headline: 'ಕಾಣುವ ನಿಖರತೆ. ನಂಬಬಹುದಾದ ಗುಣಮಟ್ಟ.',
      subheadline:
        'ಸಾಮಾನ್ಯ ಮೇಲ್ಭಾಗದ ಛಾಯಾಚಿತ್ರಗಳನ್ನು ಬಳಸಿ ಯಂತ್ರ ಮತ್ತು ಶೀಟ್-ಮೆಟಲ್ ಭಾಗಗಳನ್ನು ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್‌ಗಳೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿ—ಆಯಾಮ ಸಹಿಷ್ಣುತೆ, ಗಾರ್ಡ್-ಬ್ಯಾಂಡ್ ಅನಿಶ್ಚಿತತೆ ಮತ್ತು ಸಂಪೂರ್ಣ ವರದಿಯೊಂದಿಗೆ.',
      primaryCta: 'ತಪಾಸಣೆ ಪ್ರಾರಂಭಿಸಿ',
      secondaryCta: 'ತಂತ್ರಜ್ಞಾನವನ್ನು ಅನ್ವೇಷಿಸಿ',
      bullet1: 'ಮೇಲ್ಭಾಗದ ಛಾಯಾಚಿತ್ರ ಕಾರ್ಯವಿಧಾನ',
      bullet2: 'ಡ್ರಾಯಿಂಗ್ ಆಧಾರಿತ ಮತ್ತು ಡ್ರಾಯಿಂಗ್-ರಹಿತ ವಿಧಾನಗಳು',
      bullet3: 'ಗಾರ್ಡ್-ಬ್ಯಾಂಡ್ ಅನಿಶ್ಚಿತತೆ ಸಹಿತ',
    },
    landing: {
      challengeTitle: 'ಕೈಯಾರೆ ಭಾಗ ಪರಿಶೀಲನೆ ಏಕೆ ನಿಧಾನವಾಗುತ್ತದೆ',
      challengeBody:
        'ಪ್ರತಿ ಬೋರ್, ಬೋಲ್ಟ್ ವೃತ್ತ, ನಾಚ್ ಮತ್ತು ಕಿಟಕಿಯನ್ನು ಕ್ಯಾಲಿಪರ್‌ಗಳಿಂದ ಅಳೆಯುವುದು ನಿಧಾನ, ಪುನರಾವರ್ತಿತ ಮತ್ತು ಶಿಫ್ಟ್‌ಗಳಲ್ಲಿ ಏಕರೂಪಗೊಳಿಸಲು ಕಷ್ಟಕರವಾಗಿದೆ. ಮೇಲ್ಭಾಗದ ಯಂತ್ರ ದೃಷ್ಟಿಯು ಸರಳ ಕಾರ್ಯಾಗಾರದ ಫೋಟೋವನ್ನು ಸ್ಥಿರವಾದ ಆಯಾಮ ಪರಿಶೀಲನೆಯನ್ನಾಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ.',
      challengeCards: [
        {
          title: 'ಪುನರಾವರ್ತಿತ ಕೈಯಾರೆ ತಪಾಸಣೆ',
          body: 'ಬಹು-ರಂಧ್ರ ಬೋಲ್ಟ್ ವೃತ್ತಗಳು, ಬೋರ್‌ಗಳು ಮತ್ತು ಅಂಚಿನ ನಾಚ್‌ಗಳನ್ನು ಕೈಯಾರೆ ಕ್ಯಾಲಿಪರ್‌ಗಳಿಂದ ಒಂದೊಂದಾಗಿ ಅಳೆಯುವುದು ಆಪರೇಟರ್ ಆಯಾಸವನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ.',
        },
        {
          title: 'ಶಿಫ್ಟ್-ಟು-ಶಿಫ್ಟ್ ವ್ಯತ್ಯಾಸ',
          body: 'ಸ್ಥಿರವಾದ ಆಪ್ಟಿಕಲ್ ನಿಯಮಗಳು ಪ್ರತಿ ಗೋಚರ ವೈಶಿಷ್ಟ್ಯವನ್ನು ಅದರ ನಿಖರ ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್ ನಿರ್ದೇಶಾಂಕದಲ್ಲಿ ಗಾರ್ಡ್-ಬ್ಯಾಂಡ್ ಅನಿಶ್ಚಿತತೆಯೊಂದಿಗೆ ಪರಿಶೀಲಿಸುತ್ತವೆ.',
        },
        {
          title: 'ಪತ್ತೆಹಚ್ಚಬಹುದಾದ ದಾಖಲೆಗಳು',
          body: 'ಪ್ರತಿ ತಪಾಸಣೆ ಮಾಡಿದ ಛಾಯಾಚಿತ್ರವು ಮಾಪನಾಂಕಿತ ಟಿಪ್ಪಣಿ ಚಿತ್ರ, ರಚನಾತ್ಮಕ CSV ಸ್ಪ್ರೆಡ್‌ಶೀಟ್, JSON ಜ್ಯಾಮಿತಿ ಮತ್ತು ಪರಿಶೀಲನಾ ಸಾರಾಂಶವನ್ನು ನೀಡುತ್ತದೆ.',
        },
      ],
      modesTitle: 'ನೈಜ ಕಾರ್ಯಾಗಾರಗಳಿಗಾಗಿ ಎರಡು ತಪಾಸಣೆ ವಿಧಾನಗಳು',
      mode1Eyebrow: 'ವಿಧಾನ 01 · ಡ್ರಾಯಿಂಗ್ ಹೋಲಿಕೆ',
      drawingBasedTitle: 'ಡ್ರಾಯಿಂಗ್ ಆಧಾರಿತ ತಪಾಸಣೆ',
      drawingBasedDesc:
        'ಛಾಯಾಚಿತ್ರದಲ್ಲಿನ ಭಾಗವನ್ನು ನಿಮ್ಮ ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್‌ಗೆ ಹೊಂದಿಸಿ, ದಿಕ್ಕು ಮತ್ತು ದೃಷ್ಟಿಕೋನವನ್ನು ಸರಿಪಡಿಸಿ ಪ್ರತಿ ವೈಶಿಷ್ಟ್ಯವನ್ನು ± ಆಯಾಮ ಸಹಿಷ್ಣುತೆಗೆ ಪರಿಶೀಲಿಸುತ್ತದೆ.',
      drawingBasedBullets: [
        'ಛಾಯಾಚಿತ್ರವನ್ನು ಸರಿಯಾದ ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್‌ಗೆ ಹೊಂದಿಸುತ್ತದೆ ಅಥವಾ ಅಜ್ಞಾತ ಭಾಗ ಎಂದು ಗುರುತಿಸುತ್ತದೆ',
        '± ಆಯಾಮ ಸಹಿಷ್ಣುತೆ ಮತ್ತು ಪತ್ತೆ ಮಿತಿಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಮೌಲ್ಯಮಾಪನ ಮಾಡುತ್ತದೆ',
        'ಕಾಣೆಯಾದ ವೈಶಿಷ್ಟ್ಯಗಳು, ಹೆಚ್ಚುವರಿ ಅಜ್ಞಾತ ರಂಧ್ರಗಳು ಮತ್ತು ಮೃದು ಗೋಡೆಗಳನ್ನು ಗುರುತಿಸುತ್ತದೆ',
      ],
      drawingBasedCta: 'ಡ್ರಾಯಿಂಗ್ ಆಧಾರಿತ ಡೆಮೊ ಪ್ರಯತ್ನಿಸಿ',
      mode2Eyebrow: 'ವಿಧಾನ 02 · ಉಲ್ಲೇಖ-ರಹಿತ ಜ್ಯಾಮಿತಿ',
      drawingFreeTitle: 'ಡ್ರಾಯಿಂಗ್-ರಹಿತ ಅಳತೆ',
      drawingFreeDesc:
        'ಡ್ರಾಯಿಂಗ್ ಇಲ್ಲದೆಯೇ ಗೋಚರಿಸುವ ಬಾಹ್ಯರೇಖೆಗಳು, ರಂಧ್ರಗಳು, ನಾಚ್‌ಗಳು ಮತ್ತು ತೆರೆಯುವಿಕೆಗಳನ್ನು ಪಿಕ್ಸೆಲ್‌ಗಳಲ್ಲಿ ಅಥವಾ ತಿಳಿದಿರುವ ಉಲ್ಲೇಖ ಅಳತೆಯಿಂದ ಅಂದಾಜು mm ನಲ್ಲಿ ಅಳೆಯುತ್ತದೆ.',
      drawingFreeBullets: [
        'ಬಾಹ್ಯರೇಖೆಗಳು, ರಂಧ್ರಗಳು, ರಂಧ್ರ ಮಾದರಿಗಳು, ನಾಚ್‌ಗಳು, ಉಂಗುರಗಳು ಮತ್ತು ಕಿಟಕಿಗಳನ್ನು ಅಳೆಯುತ್ತದೆ',
        'ಉಲ್ಲೇಖ ಅಳತೆ ನೀಡದಿದ್ದಾಗ ನಿಖರ ಪಿಕ್ಸೆಲ್ ಅಳತೆಗಳನ್ನು ನೀಡುತ್ತದೆ',
        'ಒಂದೇ ತಿಳಿದಿರುವ ಉಲ್ಲೇಖ ಅಳತೆಯಿಂದ ಜ್ಯಾಮಿತಿಯನ್ನು ಅಂದಾಜು mm ಗೆ ಪರಿವರ್ತಿಸುತ್ತದೆ',
      ],
      drawingFreeCta: 'ಮಾದರಿ ಫಲಿತಾಂಶಗಳನ್ನು ನೋಡಿ',
      explodedEyebrow: 'ಸ್ಕ್ರಾಲ್-ನಿಯಂತ್ರಿತ 3D ಜೋಡಣೆ · ಏಕೈಕ ಪ್ರಾಥಮಿಕ ಹಾರ್ಡ್‌ವೇರ್ ಮಾದರಿ',
      explodedTitle: '3D ಹಾರ್ಡ್‌ವೇರ್ ರಚನೆ ಅನ್ವೇಷಕ',
      explodedSubtitle:
        'ಹೊರಗಿನ ಅಂಚು, ಮಧ್ಯದ ಬೋರ್, ಬೋಲ್ಟ್ ವೃತ್ತ, ಕೌಂಟರ್‌ಬೋರ್ ಮತ್ತು ಇಂಡೆಕ್ಸಿಂಗ್ ನಾಚ್‌ಗಳು ಬಹು-ವೈಶಿಷ್ಟ್ಯ ಪರಿಶೀಲನೆಗಾಗಿ ಹೇಗೆ ಬೇರ್ಪಡುತ್ತವೆ ಎಂಬುದನ್ನು ಸ್ಕ್ರಾಲ್ ಮೂಲಕ ವೀಕ್ಷಿಸಿ.',
      primarySpecEyebrow: 'ಪ್ರಾಥಮಿಕ ಪ್ರದರ್ಶನ ಹಾರ್ಡ್‌ವೇರ್ ವಿವರಣೆ',
      verifiedFeaturesHeading: 'ಪರಿಶೀಲಿಸಿದ ಜ್ಯಾಮಿತಿ ವೈಶಿಷ್ಟ್ಯಗಳು',
      peripheralHolesLabel: 'ಪರಿಧಿಯ ರಂಧ್ರಗಳು',
      centralBoreLabel: 'ಮಧ್ಯದ ಬೋರ್',
      alignmentTitle: 'ಡ್ರಾಯಿಂಗ್‌ನಿಂದ ಫೋಟೋಗೆ ಹೊಂದಾಣಿಕೆ',
      alignmentSubtitle:
        'ಭೌತಿಕ ಭಾಗದ ಮೇಲೆ ವೈಶಿಷ್ಟ್ಯ ಗುರುತುಗಳನ್ನು ಕೂರಿಸುವ ಮೊದಲು ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್ ಹೇಗೆ ತಿರುಗುತ್ತದೆ, ಪ್ರಮಾಣಿತವಾಗುತ್ತದೆ, ವಿರುದ್ಧ ಮುಖಕ್ಕೆ ಪ್ರತಿಬಿಂಬಿಸುತ್ತದೆ ಮತ್ತು ದೃಷ್ಟಿಕೋನ ಸರಿಪಡಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ನೋಡಿ.',
      scanTitle: 'ಯಂತ್ರ ದೃಷ್ಟಿ ವೈಶಿಷ್ಟ್ಯ ಸ್ಕ್ಯಾನಿಂಗ್',
      scanSubtitle:
        'ಮೇಲ್ಭಾಗದ ಸ್ಕ್ಯಾನ್ ರೇಖೆಯು ಭಾಗದ ಅಂಚುಗಳನ್ನು ಬೆಳಗಿಸಿ, ವೃತ್ತ ಮತ್ತು ನಾಲ್ಕು-ಅಂಚಿನ ರೇಖೆಗಳನ್ನು ಅಳೆದು, ಗಾರ್ಡ್-ಬ್ಯಾಂಡ್ ಅನಿಶ್ಚಿತತೆಯನ್ನು ಮೌಲ್ಯಮಾಪನ ಮಾಡಿ ಪರಿಶೀಲಿಸಿದ ಸ್ಥಿತಿಗಳನ್ನು ನೀಡುತ್ತದೆ.',
      pipelineTitle: 'ಆರು-ಹಂತದ ತಪಾಸಣೆ ಪ್ರಕ್ರಿಯೆ',
      pipelineSubtitle:
        'ಛಾಯಾಚಿತ್ರಗಳು ಮತ್ತು ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್‌ಗಳು CAD ಆಯಾಮ ಹೊರತೆಗೆಯುವಿಕೆಯಿಂದ ದೃಷ್ಟಿಕೋನ ಹೊಂದಾಣಿಕೆ ಮತ್ತು ಗಾರ್ಡ್-ಬ್ಯಾಂಡ್ ವರದಿಯವರೆಗೆ ಆರು ನಿರ್ಧರಿತ ಹಂತಗಳ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತವೆ.',
      pipelineStages: [
        {
          num: '01',
          title: 'ಡ್ರಾಯಿಂಗ್ ಓದಿ',
          detail:
            'DXF/CAD ಡ್ರಾಯಿಂಗ್‌ನಿಂದ ನಿರೀಕ್ಷಿತ ಬಾಹ್ಯರೇಖೆಗಳು, ಬೋರ್‌ಗಳು, ಬೋಲ್ಟ್ ವೃತ್ತಗಳು ಮತ್ತು ಕಟೌಟ್‌ಗಳನ್ನು mm ನಲ್ಲಿ ಹೊರತೆಗೆಯುತ್ತದೆ.',
        },
        {
          num: '02',
          title: 'ಭಾಗವನ್ನು ಹುಡುಕಿ',
          detail:
            'ಕಾರ್ಯಾಗಾರದ ಛಾಯಾಚಿತ್ರ ಹಿನ್ನೆಲೆಯಿಂದ ಭೌತಿಕ ಯಂತ್ರ ಅಥವಾ ಶೀಟ್-ಮೆಟಲ್ ಭಾಗದ ಆಕೃತಿಯನ್ನು ಪ್ರತ್ಯೇಕಿಸುತ್ತದೆ.',
        },
        {
          num: '03',
          title: 'ಫೋಟೋವನ್ನು ಡ್ರಾಯಿಂಗ್‌ಗೆ ಹೊಂದಿಸಿ',
          detail:
            'ಬಾಹ್ಯರೇಖೆ ಆಕಾರ ವರ್ಗೀಕರಣ ಮತ್ತು ಜ್ಯಾಮಿತೀಯ ಪರಿಶೀಲನೆ ನಡೆಸಿ ಸೂಕ್ತ ಡ್ರಾಯಿಂಗ್ ಗುರುತಿಸುತ್ತದೆ ಅಥವಾ ಅಜ್ಞಾತ ಭಾಗ ಎಂದು ವರದಿ ಮಾಡುತ್ತದೆ.',
        },
        {
          num: '04',
          title: 'ಡ್ರಾಯಿಂಗ್ ಅನ್ನು ಫೋಟೋಗೆ ಜೋಡಿಸಿ',
          detail:
            'ಡ್ರಾಯಿಂಗ್ ಓವರ್‌ಲೇ ಕೂರಿಸುವ ಮೊದಲು ಅತ್ಯುತ್ತಮ ತಿರುಗುವಿಕೆ, ಪ್ರಮಾಣ, ಪ್ರತಿಬಿಂಬ ಮತ್ತು ಕೀಸ್ಟೋನ್ ದೃಷ್ಟಿಕೋನ ಸರಿಪಡಿಸುತ್ತದೆ.',
        },
        {
          num: '05',
          title: 'ಪ್ರತಿ ವೈಶಿಷ್ಟ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ',
          detail:
            '± ಆಯಾಮ ಸಹಿಷ್ಣುತೆ, ಪತ್ತೆ ಮಿತಿಗಳು ಮತ್ತು ಗಾರ್ಡ್-ಬ್ಯಾಂಡ್ ಅನಿಶ್ಚಿತತೆ ವಿರುದ್ಧ ವ್ಯಾಸ/ಅಗಲ ಮತ್ತು ಕೇಂದ್ರ ನಿರ್ದೇಶಾಂಕಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ.',
        },
        {
          num: '06',
          title: 'ಔಟ್‌ಪುಟ್ ರಚಿಸಿ',
          detail:
            'ಪ್ರತಿ ಛಾಯಾಚಿತ್ರಕ್ಕೆ ಟಿಪ್ಪಣಿ ಮಾಡಿದ ತಪಾಸಣೆ ಚಿತ್ರ, ರಚನಾತ್ಮಕ CSV, JSON ಪೇಲೋಡ್ ಮತ್ತು ಮುದ್ರಣ-ಸಿದ್ಧ ಸಾರಾಂಶ ವರದಿ ನೀಡುತ್ತದೆ.',
        },
      ],
      featureDetectionTitle: 'ಸಂಪೂರ್ಣ ವೈಶಿಷ್ಟ್ಯ ಪತ್ತೆ',
      featureDetectionSubtitle:
        'ಬಾಹ್ಯರೇಖೆ ಆಕಾರ ವರ್ಗೀಕರಣವು ವೃತ್ತಾಕಾರದ ಕುಟುಂಬಗಳು ಅಥವಾ ಸಾಮಾನ್ಯ ರಂಧ್ರ/ಮಾದರಿ ಕುಟುಂಬಗಳು ಅನ್ವಯವಾಗುತ್ತವೆಯೇ ಎಂಬುದನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನಿರ್ಧರಿಸುತ್ತದೆ.',
      featureFamilies: [
        {
          title: 'ರಂಧ್ರಗಳು ಮತ್ತು ಬೋಲ್ಟ್ ವೃತ್ತಗಳು',
          detail:
            'ಉಪ-ಪಿಕ್ಸೆಲ್ ವೃತ್ತ ಅಂದಾಜು ಮೂಲಕ ವೃತ್ತಾಕಾರದ ರಂಧ್ರಗಳು, ಕುಳಿಗಳು ಮತ್ತು ಏಕಕೇಂದ್ರ ಬೋಲ್ಟ್-ವೃತ್ತ ಮಾದರಿಗಳನ್ನು ಅಳೆಯಲಾಗುತ್ತದೆ.',
        },
        {
          title: 'ತೆರೆಯುವಿಕೆಗಳು, ಕಿಟಕಿಗಳು ಮತ್ತು ಪಾಕೆಟ್‌ಗಳು',
          detail:
            'ನಾಲ್ಕು-ಅಂಚಿನ ರೇಖೆ ಅಂದಾಜು ಮೂಲಕ ಆಯತಾಕಾರದ ಕಟೌಟ್‌ಗಳು ಮತ್ತು ಆಂತರಿಕ ಪಾಕೆಟ್‌ಗಳನ್ನು ಗೀರುಗಳಿಂದ ಬೇರ್ಪಡಿಸಿ ನಿಜವಾದ ಅಂತರವನ್ನು ವರದಿ ಮಾಡಲಾಗುತ್ತದೆ.',
        },
        {
          title: 'ಪಿನ್‌ಗಳು, ಬಾಸ್‌ಗಳು ಮತ್ತು ನಾಚ್‌ಗಳು',
          detail:
            'ಉಬ್ಬಿದ ಲೊಕೇಟಿಂಗ್ ಬಾಸ್‌ಗಳು, ಡೋವೆಲ್ ಪಿನ್‌ಗಳು ಮತ್ತು ಹೊರ-ಅಂಚಿನ ಇಂಡೆಕ್ಸಿಂಗ್ ನಾಚ್‌ಗಳನ್ನು ಪ್ರಾಥಮಿಕ ಬೋರ್‌ಗೆ ಅನುಗುಣವಾಗಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.',
        },
        {
          title: 'ಬಾಹ್ಯರೇಖೆಗಳು, ಬೋರ್‌ಗಳು ಮತ್ತು ಉಂಗುರಗಳು',
          detail:
            'ಸೂಕ್ತ ಜ್ಯಾಮಿತೀಯ ವೈಶಿಷ್ಟ್ಯ ಕುಟುಂಬಗಳನ್ನು ಅನ್ವಯಿಸಲು ಹೊರಗಿನ ಆಕೃತಿಯನ್ನು ವೃತ್ತಾಕಾರ, ಆಯತಾಕಾರ, ಬಹುಭುಜ ಅಥವಾ ಅನಿಯಮಿತ ಎಂದು ವರ್ಗೀಕರಿಸುತ್ತದೆ.',
        },
      ],
      techDetailsToggle: 'ತಾಂತ್ರಿಕ ವಿವರಗಳು: ಅಭ್ಯರ್ಥಿ ಪತ್ತೆ ಮೂಲಗಳು ಮತ್ತು ಜ್ಯಾಮಿತೀಯ ಫಿಟ್ಟಿಂಗ್',
      techSources: [
        {
          key: 'background',
          detail:
            'ಭಾಗದ ಆಕೃತಿಯ ಒಳಗಿನ ಹಿನ್ನೆಲೆ ಬಣ್ಣಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುವ ಪ್ರದೇಶಗಳು — ಪ್ರಕಾಶಿತ ವೇದಿಕೆಯ ಮೇಲಿನ ರಂಧ್ರಗಳು ಮತ್ತು ತೆರೆಯುವಿಕೆಗಳಿಗೆ ಪರಿಣಾಮಕಾರಿ.',
        },
        {
          key: 'surface',
          detail:
            'ಸುತ್ತಮುತ್ತಲಿನ ಯಂತ್ರ ಲೋಹಕ್ಕಿಂತ ಗಾಢ ಅಥವಾ ಪ್ರಕಾಶಮಾನ ಪ್ರದೇಶಗಳು — ಕುರುಡು ರಂಧ್ರಗಳು ಮತ್ತು ಒಳಪದರ ಪಾಕೆಟ್‌ಗಳಿಗೆ ಪರಿಣಾಮಕಾರಿ.',
        },
        {
          key: 'edges',
          detail:
            'ತೀಕ್ಷ್ಣ ತೀವ್ರತೆ ಗ್ರೇಡಿಯಂಟ್‌ಗಳಿಂದ ಆವೃತವಾದ ಪ್ರದೇಶಗಳು — ನೆರಳಿನ ಕಿಟಕಿಗಳು, ಪಿನ್‌ಗಳು ಮತ್ತು ಬಾಸ್‌ಗಳಿಗೆ ಸೂಕ್ತ. ವೃತ್ತ ಫಿಟ್ಟಿಂಗ್ ಮತ್ತು ನಾಲ್ಕು-ಅಂಚಿನ ರೇಖೆ ಫಿಟ್ಟಿಂಗ್ ಬಳಸುತ್ತದೆ.',
        },
      ],
      statusesTitle: 'ಐದು ಸ್ಪಷ್ಟ ತಪಾಸಣೆ ಸ್ಥಿತಿಗಳು',
      statusesSubtitle:
        'ಪ್ರತಿ ವೈಶಿಷ್ಟ್ಯದ ಸ್ಥಿತಿಯು ಸ್ಪಷ್ಟ ಬರಹದ ಲೇಬಲ್ ಮತ್ತು ಐಕಾನ್ ಅನ್ನು ಅದರ ಬಣ್ಣದೊಂದಿಗೆ ಜೋಡಿಸುತ್ತದೆ.',
      metrologyEyebrow: 'ಮಾಪನಶಾಸ್ತ್ರ ನಿಖರತೆ',
      toleranceTitle: 'ಸಹಿಷ್ಣುತೆ, ಗಾರ್ಡ್ ಬ್ಯಾಂಡ್ ಮತ್ತು ಅನಿಶ್ಚಿತತೆ ವಿಶ್ವಾಸ',
      toleranceSubtitle:
        'ಗಡಿ ಮಿತಿಯ ಹತ್ತಿರ ಊಹೆ ಮಾಡುವ ಬದಲು, PRODUCT QUALITY CHECK ಆಯಾಮದ ಸ್ವೀಕಾರವನ್ನು ವೈಶಿಷ್ಟ್ಯ ಪತ್ತೆಯಿಂದ ಪ್ರತ್ಯೇಕಿಸಿ ಪಿಕ್ಸೆಲ್ ಮಾಪನಾಂಕದಿಂದ ಗಾರ್ಡ್ ಬ್ಯಾಂಡ್ ಅನ್ವಯಿಸುತ್ತದೆ.',
      guardBandScaleTitle: 'ವಿವರಣಾತ್ಮಕ ಗಾರ್ಡ್-ಬ್ಯಾಂಡ್ ನಿರ್ಣಯ ಮಾಪಕ (±0.15 mm ಮಾದರಿ)',
      guardBandNominal: 'ನಾಮಮಾತ್ರ 0.00',
      guardBandLabel: 'ಗಾರ್ಡ್ ಬ್ಯಾಂಡ್',
      guardBandFail: 'ವಿಫಲ',
      toleranceCards: [
        {
          title: '1. ಆಯಾಮ ಸಹಿಷ್ಣುತೆ',
          formula: 'tolerance.default_mm / --tol',
          body: 'ಅಳೆದ ಗಾತ್ರ ಮತ್ತು ಕೇಂದ್ರ-ದಿಂದ-ಕೇಂದ್ರ ನಿರ್ದೇಶಾಂಕಗಳು ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್ ಮಿತಿಯನ್ನು ಪೂರೈಸುತ್ತವೆಯೇ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.',
        },
        {
          title: '2. ಪತ್ತೆ ಸಹಿಷ್ಣುತೆ',
          formula: 'pos: max(1.0 mm, ½ size) · size: max(1.5 mm, ½ size)',
          body: 'ಒಂದು ವೈಶಿಷ್ಟ್ಯವು ಸ್ಥಾನ ಅಥವಾ ಗಾತ್ರದಲ್ಲಿ ಎಷ್ಟು ದೂರದಲ್ಲಿದ್ದರೂ ಅದೇ ವೈಶಿಷ್ಟ್ಯವೆಂದು ಪರಿಗಣಿಸಬಹುದು ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.',
        },
        {
          title: 'ಗಾರ್ಡ್-ಬ್ಯಾಂಡ್ ಅನಿಶ್ಚಿತತೆ',
          body: 'ಪಿಕ್ಸೆಲ್ ಪ್ರಮಾಣ ಮತ್ತು ಅಂಚಿನ ಚದುರುವಿಕೆಯಿಂದ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತದೆ. ಅನಿಶ್ಚಿತತೆ ವ್ಯಾಪ್ತಿಯೊಳಗಿನ ವ್ಯತ್ಯಾಸಗಳಿಗೆ ಊಹಿಸುವ ಬದಲು ದೃಢೀಕರಿಸಲಾಗಿಲ್ಲ ಎಂದು ವರದಿ ಮಾಡುತ್ತದೆ.',
        },
        {
          title: 'ಮೃದು ರಂಧ್ರ ಗೋಡೆಗಳು',
          body: 'ಚಾಂಫರ್ ಹೊಳಪು ಅಥವಾ ನೆರಳಿನಿಂದ ರಂಧ್ರದ ಗೋಡೆ ಅಗಲವಾದಾಗ ವ್ಯಾಸದ ಅನಿಶ್ಚಿತತೆ ಹೆಚ್ಚಿಸಿ ಎಚ್ಚರಿಕೆ ನೀಡುತ್ತದೆ.',
        },
      ],
      reportsTitle: 'ಪತ್ತೆಹಚ್ಚಬಹುದಾದ ಎಂಜಿನಿಯರಿಂಗ್ ಔಟ್‌ಪುಟ್‌ಗಳು',
      reportCards: [
        {
          title: 'ಟಿಪ್ಪಣಿ ಮಾಡಿದ ಚಿತ್ರ',
          body: 'ಸರಿ, ಪತ್ತೆಯಾಗಿದೆ, ವ್ಯತ್ಯಾಸ, ಕಾಣೆಯಾಗಿದೆ ಮತ್ತು ಅಜ್ಞಾತ ಗುರುತುಗಳನ್ನು ತೋರಿಸುವ ಸ್ಪಷ್ಟ ದೃಶ್ಯ ಓವರ್‌ಲೇ.',
        },
        {
          title: 'ವೈಶಿಷ್ಟ್ಯ CSV',
          body: 'SPC ಕಾರ್ಯಪ್ರವಾಹಗಳಿಗಾಗಿ ನಾಮಮಾತ್ರ, ಅಳೆದ, ವ್ಯತ್ಯಾಸ, ಅನಿಶ್ಚಿತತೆ, ವಿಧಾನ ಮತ್ತು ಸ್ಥಿತಿ ಕಾಲಮ್‌ಗಳು.',
        },
        {
          title: 'ರಚನಾತ್ಮಕ JSON',
          body: 'ಜೋಡಣೆ ರೂಪಾಂತರ, ವೈಶಿಷ್ಟ್ಯ ನಿರ್ದೇಶಾಂಕಗಳು, ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಅಂತಿಮ ತೀರ್ಪಿನ ಡೇಟಾ.',
        },
        {
          title: 'ತಪಾಸಣೆ ಸಾರಾಂಶ',
          body: 'ವ್ಯತ್ಯಾಸದ ಕಾರಣಗಳೊಂದಿಗೆ ಮುದ್ರಣ-ಸಿದ್ಧ ಪರಿಶೀಲನಾ ತೀರ್ಪು (ಪರಿಪೂರ್ಣ, ದೃಢೀಕೃತವಲ್ಲ, ಅಸಮಂಜಸ, ಅಥವಾ ಅಜ್ಞಾತ ಭಾಗ).',
        },
      ],
      finalCtaTitle: 'ಪ್ರತಿ ತಪಾಸಣೆಗೂ ನಿಖರತೆಯನ್ನು ತನ್ನಿ.',
      finalCtaSubtitle:
        'ಮಾದರಿ ಫ್ಲೇಂಜ್, ಕಾಲರ್, ಬ್ರಾಕೆಟ್ ಮತ್ತು ಡ್ರಾಯಿಂಗ್-ರಹಿತ ತಪಾಸಣೆಗಳೊಂದಿಗೆ ಸಂವಾದಾತ್ಮಕ ಕಾರ್ಯಕ್ಷೇತ್ರವನ್ನು ಅನ್ವೇಷಿಸಿ.',
      finalCtaButton: 'ತಪಾಸಣೆ ಕಾರ್ಯಕ್ಷೇತ್ರ ತೆರೆಯಿರಿ',
      footerTagline: 'ಕೈಗಾರಿಕಾ ಯಂತ್ರ-ದೃಷ್ಟಿ ಮತ್ತು ಆಯಾಮ ಭಾಗ ತಪಾಸಣೆ ಫ್ರಂಟ್‌ಎಂಡ್ ಪ್ರೋಟೋಟೈಪ್.',
      footerWorkspace: 'ಕಾರ್ಯಕ್ಷೇತ್ರ',
      footerDocs: 'ದಾಖಲೆಗಳು',
      footerLangContact: 'ಭಾಷೆ ಮತ್ತು ಸಂಪರ್ಕ',
      footerDemoLogin: 'ಡೆಮೊ ಲಾಗಿನ್',
      footerDemoSignup: 'ಡೆಮೊ ಸೈನ್ ಅಪ್',
      footerContactNote: 'ಸಂಪರ್ಕ ಸ್ಥಳ — ನಿಯೋಜನೆಯ ಸಮಯದಲ್ಲಿ ಸಂಸ್ಥೆಯ ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ಸೇರಿಸಿ.',
    },
    threeD: {
      machinedProfileNote: 'ಯಂತ್ರ ಅಲ್ಯೂಮಿನಿಯಂ · ರಿಮ್ ನಾಚ್ ರಚನೆ',
      irregularProfileNote: 'ಅಸಮರೂಪ ಶೀಟ್-ಮೆಟಲ್ ಬ್ರಾಕೆಟ್ ರಚನೆ',
      centralBoreHeader: 'ಮಧ್ಯದ ಬೋರ್ · 1 ಥ್ರೂ-ಬೋರ್',
      centralOpeningHeader: 'ಮಧ್ಯದ ತೆರೆಯುವಿಕೆ · 1 ಆಯತಾಕಾರದ ಕಿಟಕಿ',
      centralBoreSub: 'ಸ್ವಚ್ಛ ವೃತ್ತಾಕಾರದ ಬೋರ್ · ಉಬ್ಬಿದ ಹಬ್ ಉಂಗುರ',
      centralOpeningSub: 'ನಾಲ್ಕು-ಅಂಚಿನ ಕಟೌಟ್ + ಬಾಸ್ ಪಿನ್',
      peripheralHolesHeader: 'ಪರಿಧಿಯ ರಂಧ್ರಗಳು · {count} ಎಕ್ಸ್‌ಟ್ರೂಡೆಡ್',
      clusterSub: '3 × 6 ಗುಂಪುಗಳು (15 ಕ್ಲಿಯರೆನ್ಸ್ + 3 ಟ್ಯಾಪ್ಡ್)',
      collarSub: '1 ಕೌಂಟರ್‌ಸಂಕ್ + 3 ಸರಳ · ರಿಮ್ ನಾಚ್',
      bracketSub: '2 ಮೇಲಿನ ರಂಧ್ರಗಳು · ಮಧ್ಯದ ವೃತ್ತ ಬೋರ್ ಇಲ್ಲ',
      orbitHint: 'ತಿರುಗಿಸಲು ಎಳೆಯಿರಿ · ಬಾಗಿಸಲು ಪಾಯಿಂಟರ್ ಚಲಿಸಿ',
      modelFromRefHint: 'ಉಲ್ಲೇಖ ಜ್ಯಾಮಿತಿಯಿಂದ ವಿವರಣಾತ್ಮಕ 3D ಮಾದರಿ',
      webglUnavailable: '3D WebGL ಪೂರ್ವವೀಕ್ಷಣೆ ಲಭ್ಯವಿಲ್ಲ',
      explodedTopLeft: 'ವೃತ್ತಾಕಾರದ ಯಂತ್ರ ಫ್ಲೇಂಜ್ · 18 ಪರಿಧಿಯ ರಂಧ್ರಗಳು · 1 ಮಧ್ಯದ ಬೋರ್',
      explodedTopRight: '18 ಹೊಂದಾಣಿಕೆಯ ಫಾಸ್ಟೆನರ್‌ಗಳು · ಬೇರ್ಪಡಿಸಲು ಸ್ಕ್ರಾಲ್ ಮಾಡಿ ಅಥವಾ ಸ್ಲೈಡರ್ ಎಳೆಯಿರಿ',
      explodedBanner: '3D ಬೇರ್ಪಟ್ಟ ಜೋಡಣೆ · ಪರಿಶೀಲಿಸಿದ ಜ್ಯಾಮಿತಿ ಮತ್ತು ವಿವರಣಾತ್ಮಕ ಪದರಗಳು',
      axialOffset: 'ಅಕ್ಷೀಯ ಅಂತರ',
      verifiedBadge: 'ಉಲ್ಲೇಖದಿಂದ ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
      illustrativeBadge: 'ವಿವರಣಾತ್ಮಕ ಜೋಡಣೆ ಪದರ',
      assemblySeparation: 'ಜೋಡಣೆ ಬೇರ್ಪಡಿಕೆ',
      explodeLayers: 'ಪದರಗಳನ್ನು ಬೇರ್ಪಡಿಸಿ',
      reformAssembly: 'ಜೋಡಣೆಯನ್ನು ಮರುಜೋಡಿಸಿ',
      syncToScroll: 'ಸ್ಕ್ರಾಲ್‌ಗೆ ಸಿಂಕ್ ಮಾಡಿ',
      heatmapEmptyTitle: '3D ವ್ಯತ್ಯಾಸ ಹೀಟ್‌ಮ್ಯಾಪ್‌ಗೆ ಯಾವುದೇ ತಪಾಸಣೆ ಆಯ್ಕೆಮಾಡಿಲ್ಲ',
      heatmapEmptyDesc:
        'ಹಾರ್ಡ್‌ವೇರ್ ಜ್ಯಾಮಿತಿಯ ಮೇಲೆ ವೈಶಿಷ್ಟ್ಯ ವ್ಯತ್ಯಾಸ ಗುರುತುಗಳನ್ನು ನೋಡಲು ತಪಾಸಣೆ ಪ್ರಕರಣವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      heatmapHeader: '3D ವ್ಯತ್ಯಾಸ ಹೀಟ್‌ಮ್ಯಾಪ್',
      heatmapPhysicalHoles: '18 ಭೌತಿಕ ರಂಧ್ರಗಳು · ',
      heatmapMarkersHint: 'ತಪಾಸಣೆ ಗುರುತುಗಳು · ತಿರುಗಿಸಲು ಎಳೆಯಿರಿ',
      heatmapDeviatesUnk: 'ವ್ಯತ್ಯಾಸ / ಅಜ್ಞಾತ',
      heatmapDemoGeom: 'ಡೆಮೊ ಪ್ರಕರಣ ಜ್ಯಾಮಿತಿ',
      heatmapWebglFallback:
        '3D WebGL ಲಭ್ಯವಿಲ್ಲ — ಗುರುತುಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಪಕ್ಕದ ಆಪ್ಟಿಕಲ್ ಕ್ಯಾನ್ವಾಸ್ ಬಳಸಿ.',
    },
    alignmentDemo: {
      bannerLeft: 'CAD ಜೋಡಣೆ ಕ್ರಮ · ವೃತ್ತಾಕಾರದ 18-ರಂಧ್ರ ಫ್ಲೇಂಜ್ (ಡೆಮೊ)',
      bannerRight: 'ಹಂತ {current} / {total} · ಸ್ಪ್ರಿಂಗ್ ಚಲನೆ',
      viewportHeader: 'ಡ್ರಾಯಿಂಗ್ ↔ ಫ್ಲೇಂಜ್ ಜೋಡಣೆ · 18 ಪರಿಧಿಯ ರಂಧ್ರಗಳು',
      footerLeft: 'ಬಾಹ್ಯರೇಖೆ + ರಂಧ್ರ-ಜೋಡಿ + ದೃಷ್ಟಿಕೋನ ಫಿಟ್',
      footerAligned: 'ವೈಶಿಷ್ಟ್ಯ ಗುರುತುಗಳು ಜೋಡಿಸಲ್ಪಟ್ಟಿವೆ',
      footerSolving: 'ರೂಪಾಂತರ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತಿದೆ...',
      stagePrefix: 'ಹಂತ',
      ofWord: '/',
      pause: 'ವಿರಾಮ',
      play: 'ಚಾಲನೆ',
      disclaimer:
        'ಡ್ರಾಯಿಂಗ್ ಓದು, ತಿರುಗುವಿಕೆ/ಪ್ರಮಾಣ, ಪ್ರತಿಬಿಂಬ ಪರಿಶೀಲನೆ, ಕೀಸ್ಟೋನ್ ಸರಿಪಡಿಸುವಿಕೆ ಮತ್ತು ವೈಶಿಷ್ಟ್ಯ ಜೋಡಣೆಯನ್ನು ತೋರಿಸುವ ವಿವರಣಾತ್ಮಕ ಅನಿಮೇಷನ್.',
      stages: [
        {
          id: 'slide',
          title: '01. ಡ್ರಾಯಿಂಗ್ ಓದು ಮತ್ತು ಬದಿ ಗುರುತಿಸುವಿಕೆ',
          detail: 'ನಾಮಮಾತ್ರ ಬೋರ್, ಹೊರ ಅಂಚು, ನಾಚ್ ಮತ್ತು 18 ಪರಿಧಿಯ ರಂಧ್ರ ನಿರ್ದೇಶಾಂಕಗಳನ್ನು ಓದುತ್ತದೆ.',
        },
        {
          id: 'rotate-scale',
          title: '02. ತಿರುಗುವಿಕೆ ಮತ್ತು ಪ್ರಮಾಣ ಫಿಟ್',
          detail: 'ಹೊರ ಅಂಚು ಮತ್ತು ಮಧ್ಯದ ಡೇಟಮ್ ಲಾಕ್ ಮಾಡಲು CAD ಆಕೃತಿಯನ್ನು ತಿರುಗಿಸಿ ಪ್ರಮಾಣಿಸುತ್ತದೆ.',
        },
        {
          id: 'mirror',
          title: '03. ವಿರುದ್ಧ-ಮುಖ ಪ್ರತಿಬಿಂಬ ಪರಿಶೀಲನೆ',
          detail: 'ತಿರುಗಿಸಿದ ಭಾಗಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಲು ಪ್ರತಿಬಿಂಬಿತ ದಿಕ್ಕನ್ನು (scaleX -1) ಪರೀಕ್ಷಿಸುತ್ತದೆ.',
        },
        {
          id: 'perspective',
          title: '04. ದೃಷ್ಟಿಕೋನ ಸರಿಪಡಿಸುವಿಕೆ',
          detail: 'ರಂಧ್ರ-ಜೋಡಿ ಮತ್ತು ಅಂಚಿನ ಫಿಟ್ ಬಳಸಿ ಕ್ಯಾಮೆರಾ ಓರೆಯ ಕೀಸ್ಟೋನ್ ಸರಿಪಡಿಸುತ್ತದೆ.',
        },
        {
          id: 'snap',
          title: '05. ವೈಶಿಷ್ಟ್ಯ ಓವರ್‌ಲೇ ಮತ್ತು ಗುರುತು ಜೋಡಣೆ',
          detail: 'ಪ್ರತಿ ಭೌತಿಕ ವೈಶಿಷ್ಟ್ಯದ ಮೇಲೆ ನಿರೀಕ್ಷಿತ CAD ಡ್ರಾಯಿಂಗ್ ರೇಖೆಗಳನ್ನು ಕೂರಿಸುತ್ತದೆ.',
        },
      ],
    },
    scanDemo: {
      bannerLeft: 'ಸ್ಕ್ಯಾನ್ ಸಿಮ್ಯುಲೇಶನ್ · 18-ರಂಧ್ರ ಫ್ಲೇಂಜ್ · ವಿವರಣಾತ್ಮಕ ಡೆಮೊ ಡೇಟಾ',
      bannerRight: 'ಬಿಂದು-ದಿಂದ-ಬಿಂದು ಲೇಸರ್ ಪ್ರೋಬ್ · 5 ಸ್ಪಷ್ಟ ಸ್ಥಿತಿಗಳು',
      viewportHeader: 'ಯಂತ್ರ-ದೃಷ್ಟಿ ಲೇಸರ್ ಸ್ವೀಪ್ · ಎಲ್ಲಾ 5 ಸ್ಥಿತಿಗಳು',
      replay: 'ಮರುಚಾಲನೆ',
      footerLeft: 'ಬಾಹ್ಯರೇಖೆ · ರಂಧ್ರಗಳು · ನಾಚ್ · ಉಂಗುರ',
      footerRight: 'ಡೆಮೊ ಗಾರ್ಡ್-ಬ್ಯಾಂಡ್ ಸಿಮ್ಯುಲೇಶನ್',
      readoutsHeader: 'ವೈಶಿಷ್ಟ್ಯ ತಪಾಸಣೆ ರೀಡೌಟ್‌ಗಳು (ಡೆಮೊ)',
      checkedSuffix: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
      simulatedVerdict: 'ಅನುಕರಿಸಿದ ತೀರ್ಪು',
      targets: [
        { id: 'RIM', label: 'ಹೊರ ಅಂಚು + ನಾಚ್', dim: 'ವೃತ್ತಾಕಾರದ ಅಂಚು + ಇಂಡೆಕ್ಸಿಂಗ್ ನಾಚ್' },
        { id: 'BORE', label: 'ಮಧ್ಯದ ಬೋರ್', dim: 'ಥ್ರೂ-ಬೋರ್ ಏಕಕೇಂದ್ರ ಡೇಟಮ್' },
        { id: 'H1-H6', label: 'ಗುಂಪು 1 ರಂಧ್ರಗಳು (H1–H6)', dim: 'ಬೋಲ್ಟ್-ವೃತ್ತ ಅಂತರ ಪರಿಶೀಲಿಸಲಾಗಿದೆ (ಡೆಮೊ)' },
        { id: 'H11', label: 'ಟ್ಯಾಪ್ಡ್ ರಂಧ್ರ H11 (ಮೃದು ಗೋಡೆ)', dim: 'ಮೃದು ಚಾಂಫರ್ ಅಂಚು · ಅನಿಶ್ಚಿತತೆ ಹೆಚ್ಚಾಗಿದೆ' },
        { id: 'H14', label: 'ರಂಧ್ರ H14 (ದೊಡ್ಡ ಗಾತ್ರ)', dim: 'ಡೆಮೊ ವ್ಯತ್ಯಾಸ ಮಿತಿಯನ್ನು ಮೀರಿದೆ' },
        { id: 'H18', label: 'ರಂಧ್ರ H18 (ಅಡಗಿದೆ)', dim: 'ನಿರ್ದೇಶಾಂಕದಲ್ಲಿ ಪತ್ತೆಯಾಗಿಲ್ಲ' },
        { id: 'RING-1', label: 'ಏಕಕೇಂದ್ರ ಮೆಟ್ಟಿಲು ಉಂಗುರ', dim: 'ಫ್ಲೇಂಜ್ ಭುಜದ ಕೆಳಗೆ ಮರೆಮಾಡಲಾಗಿದೆ' },
      ],
    },
    statuses: {
      okLabel: 'ಸರಿ',
      okDesc: 'ವೈಶಿಷ್ಟ್ಯ ಕಂಡುಬಂದಿದೆ ಮತ್ತು ಗಾತ್ರ ಹಾಗೂ ಸ್ಥಾನವು ± ಆಯಾಮ ಸಹಿಷ್ಣುತೆಯ ಒಳಗಿದೆ.',
      detectedLabel: 'ಪತ್ತೆಯಾಗಿದೆ',
      detectedDesc:
        'ವೈಶಿಷ್ಟ್ಯವು ನಿರೀಕ್ಷಿತ ಸ್ಥಳದಲ್ಲಿ ಕಂಡುಬಂದಿದೆ, ಆದರೆ ಸಹಿಷ್ಣುತೆ ಮಿತಿಯ ಹೊರಗಿದೆ ಅಥವಾ ಮಿತಿಗೆ ತುಂಬಾ ಹತ್ತಿರದಲ್ಲಿದೆ.',
      deviatesLabel: 'ವ್ಯತ್ಯಾಸ',
      deviatesDesc: 'ವೈಶಿಷ್ಟ್ಯವು ಇದ್ದರೂ, ಪತ್ತೆ ಸಹಿಷ್ಣುತೆಗಿಂತ ಹೆಚ್ಚು ಸ್ಥಾನ ಅಥವಾ ಗಾತ್ರ ವ್ಯತ್ಯಾಸ ಹೊಂದಿದೆ.',
      missingLabel: 'ಕಾಣೆಯಾಗಿದೆ',
      missingDesc: 'ಡ್ರಾಯಿಂಗ್‌ನಲ್ಲಿ ನಿರೀಕ್ಷಿತ ಸ್ಥಳದಲ್ಲಿ ಯಾವುದೇ ವೈಶಿಷ್ಟ್ಯ ಕಂಡುಬಂದಿಲ್ಲ.',
      notMeasuredLabel: 'ಅಳೆಯಲಾಗಿಲ್ಲ',
      notMeasuredDesc: 'ಡ್ರಾಯಿಂಗ್‌ನಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡಲಾಗಿದೆ, ಆದರೆ ಮೇಲ್ಭಾಗದ ನೋಟದಿಂದ ಅಳೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    },
    verdicts: {
      perfect: 'ಪರಿಪೂರ್ಣ',
      notConfirmed: 'ದೃಢೀಕೃತವಲ್ಲ',
      mismatch: 'ಹೊಂದಿಕೆಯಿಲ್ಲ',
      unknownPart: 'ಅಜ್ಞಾತ ಭಾಗ',
      pending: 'ಬಾಕಿ ಇದೆ',
    },
    modes: {
      drawingBased: 'ಡ್ರಾಯಿಂಗ್ ಆಧಾರಿತ',
      drawingFree: 'ಡ್ರಾಯಿಂಗ್-ರಹಿತ',
    },
    shapes: {
      round: 'ವೃತ್ತಾಕಾರದ',
      rectangular: 'ಆಯತಾಕಾರದ',
      polygon: 'ಬಹುಭುಜ',
      irregular: 'ಅನಿಯಮಿತ',
      unknown: 'ಲಭ್ಯವಿಲ್ಲ',
    },
    auth: {
      loginTitle: 'ತಪಾಸಣೆ ಕಾರ್ಯಕ್ಷೇತ್ರಕ್ಕೆ ಲಾಗಿನ್ ಮಾಡಿ',
      loginSubtitle: 'ಫ್ರಂಟ್‌ಎಂಡ್ ಡೆಮೊ ಲಾಗಿನ್ — ಯಾವುದೇ ನೈಜ ಪಾಸ್‌ವರ್ಡ್ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.',
      signupTitle: 'ಡೆಮೊ ಗುಣಮಟ್ಟ ತಂಡದ ಖಾತೆ ರಚಿಸಿ',
      signupSubtitle: 'ನಿಮ್ಮ ತಂಡಕ್ಕಾಗಿ ಸ್ಥಳೀಯ ಡೆಮೊ ಕಾರ್ಯಕ್ಷೇತ್ರವನ್ನು ಸಿದ್ಧಪಡಿಸಿ.',
      emailLabel: 'ಕೆಲಸದ ಇಮೇಲ್',
      passwordLabel: 'ಪಾಸ್‌ವರ್ಡ್',
      confirmPasswordLabel: 'ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ',
      fullNameLabel: 'ಪೂರ್ಣ ಹೆಸರು',
      companyNameLabel: 'ಕಂಪನಿಯ ಹೆಸರು',
      rememberMe: 'ಡೆಮೊ ಸೆಷನ್ ನೆನಪಿಡಿ',
      forgotPassword: 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿದ್ದೀರಾ?',
      loginButton: 'ಲಾಗಿನ್',
      demoLoginButton: 'ಡೆಮೊ ಕಾರ್ಯಕ್ಷೇತ್ರ ಪ್ರವೇಶಿಸಿ',
      createAccountButton: 'ಖಾತೆ ರಚಿಸಿ',
      noAccount: 'ಹೊಸ ಖಾತೆ ಬೇಕೇ?',
      hasAccount: 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?',
      termsText: 'ಇದು ಕೇವಲ ಫ್ರಂಟ್‌ಎಂಡ್ ಡೆಮೊ ಪರಿಸರ ಎಂದು ನಾನು ಒಪ್ಪುತ್ತೇನೆ.',
      invalidEmailError: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಕೆಲಸದ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.',
      shortPasswordError: 'ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳನ್ನು ಹೊಂದಿರಬೇಕು.',
      forgotDemoNotice:
        'ಡೆಮೊ ಪರಿಸರ: ಕೆಳಗಿನ ತ್ವರಿತ ಡೆಮೊ ಲಾಗಿನ್ ಬಟನ್ ಅಥವಾ ಯಾವುದೇ 6+ ಅಕ್ಷರಗಳ ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಿ.',
      nameRequiredError: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      companyRequiredError: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಕಂಪನಿಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      passwordMismatchError: 'ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಾಣಿಕೆಯಾಗುತ್ತಿಲ್ಲ.',
      acceptTermsError: 'ದಯವಿಟ್ಟು ಫ್ರಂಟ್‌ಎಂಡ್-ಮಾತ್ರ ಡೆಮೊ ನಿಯಮಗಳನ್ನು ಒಪ್ಪಿಕೊಳ್ಳಿ.',
      workspaceReadyTitle: 'ಡೆಮೊ ಕಾರ್ಯಕ್ಷೇತ್ರ ಸಿದ್ಧವಾಗಿದೆ',
      workspaceReadyDesc: 'ಸ್ಥಳೀಯ ಸೆಷನ್ ಸಿದ್ಧವಾಗಿದೆ. ಯಾವುದೇ ವಿವರಗಳನ್ನು ಕಳುಹಿಸಲಾಗಿಲ್ಲ.',
      openDashboardBtn: 'ತಪಾಸಣೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಿರಿ',
    },
    dashboard: {
      eyebrowDemo: 'ಡೆಮೊ ಡೇಟಾ · ಸ್ಥಳೀಯ ಪ್ರೊವೈಡರ್ ದಾಖಲೆಗಳಿಂದ ಲೆಕ್ಕಹಾಕಲಾಗಿದೆ',
      eyebrowEmpty: 'ಖಾಲಿ ಡೇಟಾಸೆಟ್ ಪೂರ್ವವೀಕ್ಷಣೆ · ಶೂನ್ಯ ದಾಖಲೆಗಳು ಲೋಡ್ ಆಗಿವೆ',
      welcomeTitle: 'ಗುಣಮಟ್ಟ ತಪಾಸಣೆ ಅವಲೋಕನ',
      signedInAs: 'ಲಾಗಿನ್ ಆಗಿರುವವರು:',
      previewEmptyBtn: 'ಖಾಲಿ ಸ್ಥಿತಿ ಪೂರ್ವವೀಕ್ಷಿಸಿ',
      restoreDemoBtn: 'ಡೆಮೊ ಡೇಟಾಸೆಟ್ ಮರುಸ್ಥಾಪಿಸಿ',
      demoNotice: 'ಡೆಮೊ ಡೇಟಾ — ವಿವರಣಾತ್ಮಕ ಫ್ರಂಟ್‌ಎಂಡ್ ಸಿಮ್ಯುಲೇಶನ್ ಮಾತ್ರ',
      totalInspections: 'ಒಟ್ಟು ತಪಾಸಣೆಗಳು',
      perfectResults: 'ಪರಿಪೂರ್ಣ ಫಲಿತಾಂಶಗಳು',
      notConfirmedResults: 'ದೃಢೀಕೃತವಲ್ಲ ಫಲಿತಾಂಶಗಳು',
      mismatchResults: 'ಹೊಂದಿಕೆಯಿಲ್ಲ ಫಲಿತಾಂಶಗಳು',
      passRate: 'ಡೆಮೊ ದೃಢೀಕರಣ ದರ',
      kpiDemoRecords: 'ಡೆಮೊ ಡೇಟಾಸೆಟ್ ದಾಖಲೆಗಳು',
      kpiNoRecords: 'ದಾಖಲೆಗಳಿಲ್ಲ',
      kpiWithinTol: 'ಆಯಾಮ ಸಹಿಷ್ಣುತೆಯ ಒಳಗೆ',
      kpiGuardBand: 'ಗಾರ್ಡ್-ಬ್ಯಾಂಡ್ ಪರಿಶೀಲನೆ',
      kpiDeviatesMissing: 'ವ್ಯತ್ಯಾಸ / ಕಾಣೆಯಾಗಿದೆ',
      kpiComputed: 'ಲಭ್ಯವಿರುವ ದಾಖಲೆಗಳಿಂದ ಲೆಕ್ಕಹಾಕಲಾಗಿದೆ',
      kpiNotAvailable: 'ಲಭ್ಯವಿಲ್ಲ',
      emptyTitle: 'ಯಾವುದೇ ತಪಾಸಣೆ ಡೇಟಾ ಲಭ್ಯವಿಲ್ಲ',
      emptyBody:
        'ಹೊಸ ತಪಾಸಣೆಯಲ್ಲಿ ಭಾಗದ ಫೋಟೋವನ್ನು ಸೆರೆಹಿಡಿದು DXF ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್ ಅಥವಾ STEP ಮಾದರಿಯನ್ನು ಲಗತ್ತಿಸಿ.',
      emptyCta: 'ಹೊಸ ತಪಾಸಣೆ ಪ್ರಾರಂಭಿಸಿ',
      loadingLabel: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಲೋಡ್ ಆಗುತ್ತಿದೆ',
      errorTitle: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಡೇಟಾ ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
      retryBtn: 'ಮರುಪ್ರಯತ್ನಿಸಿ',
      heatmapEyebrow: '3D ವ್ಯತ್ಯಾಸ ಹೀಟ್‌ಮ್ಯಾಪ್',
      activeCasePrefix: 'ಸಕ್ರಿಯ ಪ್ರಕರಣ:',
      resultsBtn: 'ಫಲಿತಾಂಶಗಳು',
      opticalPreviewTitle: 'ಆಪ್ಟಿಕಲ್ ತಪಾಸಣೆ ಪೂರ್ವವೀಕ್ಷಣೆ',
      opticalPreviewSubSuffix: 'ಪರಿಶೀಲಿಸಲು ಗುರುತುಗಳ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ',
      viewOriginal: 'ಮೂಲ',
      viewAnnotated: 'ಟಿಪ್ಪಣಿ',
      viewOverlay: 'ಓವರ್‌ಲೇ',
      toleranceAnalysisTitle: 'ವೈಶಿಷ್ಟ್ಯ ಸಹಿಷ್ಣುತೆ ವಿಶ್ಲೇಷಣೆ',
      measuredDevVs: 'ಅಳೆದ ವ್ಯತ್ಯಾಸ (mm) vs',
      limitSuffix: 'ಮಿತಿ',
      uncalibratedScale: 'ಅಳತೆ ಮಾಡದ ಪ್ರಮಾಣ',
      measuredCountSuffix: 'ಅಳೆಯಲಾಗಿದೆ',
      noMeasuredDeviations: 'ಈ ಪ್ರಕರಣಕ್ಕೆ ಯಾವುದೇ ಸಂಖ್ಯಾತ್ಮಕ ವ್ಯತ್ಯಾಸಗಳು ದಾಖಲಾಗಿಲ್ಲ.',
      deviationSeriesLabel: 'ವ್ಯತ್ಯಾಸ (mm)',
      qcBreakdownTitle: 'QC ವೈಶಿಷ್ಟ್ಯ ವಿಭಜನೆ',
      totalCountSuffix: 'ಒಟ್ಟು',
      errorLogTitle: 'ದೋಷ ಮತ್ತು ವ್ಯತ್ಯಾಸ ಲಾಗ್',
      entriesSuffix: 'ದಾಖಲೆಗಳು',
      noErrorLog: 'ಲೋಡ್ ಮಾಡಿದ ಪ್ರಕರಣಗಳಲ್ಲಿ ಯಾವುದೇ ವ್ಯತ್ಯಾಸಗಳು ಅಥವಾ ಎಚ್ಚರಿಕೆಗಳಿಲ್ಲ.',
      startDrawingBased: 'ಹೊಸ ಡ್ರಾಯಿಂಗ್ ಆಧಾರಿತ ತಪಾಸಣೆ',
      startDrawingFree: 'ಹೊಸ ಡ್ರಾಯಿಂಗ್-ರಹಿತ ಅಳತೆ',
      recentActivity: 'ಇತ್ತೀಚಿನ ತಪಾಸಣೆ ಚಟುವಟಿಕೆ',
      recentReports: 'ಇತ್ತೀಚಿನ ಮಾದರಿ ವರದಿಗಳು',
      openHistoryAnalysis: 'ಇತಿಹಾಸ ಮತ್ತು ವಿಶ್ಲೇಷಣೆ ತೆರೆಯಿರಿ',
      openReports: 'ವರದಿಗಳನ್ನು ತೆರೆಯಿರಿ',
      colInspectionId: 'ತಪಾಸಣೆ ID',
      colPart: 'ಭಾಗ',
      colDrawing: 'ಡ್ರಾಯಿಂಗ್',
      colMode: 'ವಿಧಾನ',
      colFeatures: 'ವೈಶಿಷ್ಟ್ಯಗಳು',
      colVerdict: 'ತೀರ್ಪು',
      colAction: 'ಕ್ರಿಯೆ',
      okWord: 'ಸರಿ',
      inspectBtn: 'ಪರಿಶೀಲಿಸಿ',
      drawingFreeBadge: 'ಡ್ರಾಯಿಂಗ್-ರಹಿತ',
    },
    newInspection: {
      eyebrow: 'ಡ್ರಾಯಿಂಗ್ ಆಧಾರಿತ ತಪಾಸಣೆ · ಕ್ಯಾಮೆರಾ ಸೆರೆಹಿಡಿಯುವಿಕೆ ಮತ್ತು CAD ಕಾರ್ಯವಿಧಾನ',
      subtitle:
        'ನಿಮ್ಮ ಕ್ಯಾಮೆರಾದಿಂದ ಮೇಲ್ಭಾಗದ ಭಾಗದ ಫೋಟೋ ಸೆರೆಹಿಡಿಯಿರಿ, ಪ್ರತ್ಯೇಕ 2D .dxf ಮತ್ತು 3D .step/.stp ಫೈಲ್‌ಗಳನ್ನು ಲಗತ್ತಿಸಿ ತಪಾಸಣೆ ಪ್ರಕ್ರಿಯೆ ಚಾಲನೆ ಮಾಡಿ.',
      cameraSectionTitle: '1. ಕ್ಯಾಮೆರಾ ಸೆರೆಹಿಡಿಯುವಿಕೆ (ಭಾಗದ ಫ್ರೇಮ್)',
      cameraSectionDesc: 'ನಿಮ್ಮ ಸ್ಟೇಷನ್ ಕ್ಯಾಮೆರಾದಿಂದ ನೇರವಾಗಿ ಮೇಲ್ಭಾಗದ ಛಾಯಾಚಿತ್ರವನ್ನು ಸೆರೆಹಿಡಿಯಿರಿ',
      cameraInputChip: 'ಕ್ಯಾಮೆರಾ ಇನ್‌ಪುಟ್',
      captureGuidanceDefault:
        'ಉಲ್ಲೇಖ ಪ್ಲೇಟನ್ ಮೇಲೆ ಭಾಗದ ಮೇಲ್ಭಾಗದ ಫೋಟೋ ಸೆರೆಹಿಡಿಯಲು ಕ್ಯಾಮೆರಾ ಸಕ್ರಿಯಗೊಳಿಸಿ.',
      cameraUnavailableMsg:
        'ಈ ಪರಿಸರದಲ್ಲಿ ಲೈವ್ ಬ್ರೌಸರ್ ಕ್ಯಾಮೆರಾ ಲಭ್ಯವಿಲ್ಲ. ನೀವು DXF/STEP ಫೈಲ್‌ಗಳನ್ನು ಲಗತ್ತಿಸಿ ಡೆಮೊ ಫಲಿತಾಂಶಗಳನ್ನು ಪೂರ್ವವೀಕ್ಷಿಸಬಹುದು.',
      cameraDeniedMsg:
        'ಕ್ಯಾಮೆರಾ ಪ್ರವೇಶ ಲಭ್ಯವಿಲ್ಲ. ಕ್ಯಾಮೆರಾ ಅನುಮತಿಯನ್ನು ಮರುಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಡೆಮೊ ಪ್ರಕರಣವನ್ನು ಪೂರ್ವವೀಕ್ಷಿಸಿ.',
      enableCameraBtn: 'ಕ್ಯಾಮೆರಾ ಸಕ್ರಿಯಗೊಳಿಸಿ',
      startingCameraBtn: 'ಕ್ಯಾಮೆರಾ ಪ್ರಾರಂಭವಾಗುತ್ತಿದೆ...',
      stopCameraBtn: 'ಕ್ಯಾಮೆರಾ ನಿಲ್ಲಿಸಿ',
      captureFrameBtn: 'ತಪಾಸಣೆಗೆ ಫ್ರೇಮ್ ಸೆರೆಹಿಡಿಯಿರಿ',
      retakePhotoBtn: 'ಮರು ಫೋಟೋ ತೆಗೆಯಿರಿ',
      resetZoomBtn: 'ಜೂಮ್ ಮರುಹೊಂದಿಸಿ',
      removeBtn: 'ತೆಗೆದುಹಾಕಿ',
      previewUnavailable: 'ಸೆರೆಹಿಡಿದ ಫ್ರೇಮ್ ಪೂರ್ವವೀಕ್ಷಣೆ ಲಭ್ಯವಿಲ್ಲ',
      cadSectionTitle: '2. ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್ ಮತ್ತು 3D CAD ಫೈಲ್‌ಗಳು',
      cadSectionDesc:
        'ನಿಮ್ಮ 2D ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್ (.dxf) ಮತ್ತು ಐಚ್ಛಿಕ 3D CAD ಮಾದರಿ (.step / .stp) ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
      dxfLabel: '2D ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್ (.dxf ಮಾತ್ರ)',
      uploadDxfBtn: 'DXF ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      replaceDxfBtn: 'DXF ಬದಲಾಯಿಸಿ',
      noDxfAttached: 'ಇನ್ನೂ ಯಾವುದೇ .dxf ಫೈಲ್ ಲಗತ್ತಿಸಿಲ್ಲ.',
      stepLabel: '3D CAD ಮಾದರಿ (.step / .stp ಮಾತ್ರ)',
      uploadStepBtn: 'STEP ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      replaceStepBtn: 'STEP ಬದಲಾಯಿಸಿ',
      optionalStepHint: 'ಐಚ್ಛಿಕ 3D .step ಅಥವಾ .stp ಉಲ್ಲೇಖ ಮಾದರಿ.',
      demoFixtureLabel: 'ಡೆಮೊ ಫಲಿತಾಂಶ ಮಾದರಿ (ವಿವರಣಾತ್ಮಕ ಸಿಮ್ಯುಲೇಶನ್‌ಗಾಗಿ)',
      simulateErrorToggle: 'ಅಪ್‌ಲೋಡ್/ಪ್ರಕ್ರಿಯೆ ವಿಫಲ ಸ್ಥಿತಿಯನ್ನು ಅನುಕರಿಸಿ (ಮರುಪ್ರಯತ್ನ ಪರಿಶೀಲನೆಗಾಗಿ)',
      previewDemoResultsBtn: 'ಡೆಮೊ ಪ್ರಕರಣ ಫಲಿತಾಂಶಗಳನ್ನು ನೋಡಿ',
      errNoPhoto:
        'ಕ್ಯಾಮೆರಾ ಮೂಲಕ ಭಾಗದ ಫೋಟೋ ಸೆರೆಹಿಡಿಯಿರಿ ಅಥವಾ ಕೆಳಗಿನ "ಡೆಮೊ ಪ್ರಕರಣ ಫಲಿತಾಂಶಗಳನ್ನು ನೋಡಿ" ಕ್ಲಿಕ್ ಮಾಡಿ.',
      errNoDxf:
        'ಡ್ರಾಯಿಂಗ್ ಆಧಾರಿತ ತಪಾಸಣೆಗಾಗಿ 2D ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್ (.dxf) ಲಗತ್ತಿಸಿ ಅಥವಾ ಡೆಮೊ ಫಲಿತಾಂಶಗಳನ್ನು ನೋಡಿ.',
      stageCapturedReady: 'ಸೆರೆಹಿಡಿದ ಭಾಗದ ಚಿತ್ರ ತಪಾಸಣೆಗೆ ಸಿದ್ಧವಾಗಿದೆ',
      stageCadValidated: 'ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್ / CAD ಫೈಲ್ ಸ್ಥಳೀಯವಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
      stageStaging: 'ಸೆರೆಹಿಡಿದ ಫ್ರೇಮ್ ಮತ್ತು CAD/DXF ವಿವರಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...',
      stageSimulatedError: 'ಅನುಕರಿಸಿದ ಪ್ರಕ್ರಿಯೆ ವಿಫಲತೆ',
      simulatedErrorDetail:
        'ಈ ಫ್ರಂಟ್‌ಎಂಡ್-ಮಾತ್ರ ಬಿಲ್ಡ್‌ನಲ್ಲಿ ಬ್ಯಾಕ್‌ಎಂಡ್ ತಪಾಸಣೆ ಸೇವೆ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ. ಸೆರೆಹಿಡಿದ ಫ್ರೇಮ್ ಮತ್ತು DXF/STEP ಫೈಲ್‌ಗಳು ಸುರಕ್ಷಿತವಾಗಿವೆ.',
      stageWalkingThrough: 'ಫ್ರಂಟ್‌ಎಂಡ್ ಹಂತಗಳ ಪ್ರಕ್ರಿಯೆ ನಡೆಯುತ್ತಿದೆ...',
      retryBtn: 'ಮರುಪ್ರಯತ್ನಿಸಿ',
    },
    process: {
      eyebrow: 'ತಪಾಸಣೆ ಹಂತಗಳ ವಾಕ್‌ಥ್ರೂ · ಬ್ಯಾಕ್‌ಎಂಡ್ ಕಾರ್ಯನಿರ್ವಹಣೆ ಇಲ್ಲ',
      inputPrefix: 'ಇನ್‌ಪುಟ್:',
      drawingPrefix: 'ಡ್ರಾಯಿಂಗ್:',
      notSelected: 'ಆಯ್ಕೆಮಾಡಿಲ್ಲ',
      previewErrorBtn: 'ದೋಷ ಸ್ಥಿತಿ ಪೂರ್ವವೀಕ್ಷಿಸಿ',
      clearErrorBtn: 'ದೋಷ ಪೂರ್ವವೀಕ್ಷಣೆ ತೆರವುಗೊಳಿಸಿ',
      interruptedTitle: 'ಪ್ರಕ್ರಿಯೆ ಸ್ಥಗಿತಗೊಂಡಿದೆ (ದೋಷ ಸ್ಥಿತಿ ಪೂರ್ವವೀಕ್ಷಣೆ)',
      interruptedBody:
        'ಈ ಫ್ರಂಟ್‌ಎಂಡ್ ಪ್ರೋಟೋಟೈಪ್‌ನಲ್ಲಿ ಬ್ಯಾಕ್‌ಎಂಡ್ ಪ್ರಕ್ರಿಯೆ ಸೇವೆ ಲಭ್ಯವಿಲ್ಲ. ನಿಮ್ಮ ಫ್ರೇಮ್ ಮತ್ತು DXF/STEP ಆಯ್ಕೆಗಳು ಸುರಕ್ಷಿತವಾಗಿವೆ.',
      retryWalkthroughBtn: 'ಪ್ರಕ್ರಿಯೆ ಮರುಪ್ರಯತ್ನಿಸಿ',
      backToNewBtn: 'ಹೊಸ ತಪಾಸಣೆಗೆ ಹಿಂತಿರುಗಿ',
      allStagesDone: 'ಎಲ್ಲಾ 6 ತಪಾಸಣೆ ಹಂತಗಳನ್ನು ವಿವರಿಸಲಾಗಿದೆ',
      stageActivePrefix: 'ಹಂತ',
      ofWord: '/',
      completeBadge: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
      processingBadge: 'ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿದೆ',
      statusDone: 'ಪೂರ್ಣ',
      statusActive: 'ಸಕ್ರಿಯ',
      statusQueued: 'ಸರದಿಯಲ್ಲಿದೆ',
      replayBtn: 'ಮರುಚಾಲನೆ ಮಾಡಿ',
      viewResultsBtn: 'ತಪಾಸಣೆ ಫಲಿತಾಂಶಗಳನ್ನು ನೋಡಿ',
      steps: [
        {
          id: 1,
          title: '1. ಡ್ರಾಯಿಂಗ್ ಓದಿ',
          desc: 'ನಾಮಮಾತ್ರ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಮಿಲಿಮೀಟರ್‌ಗಳಲ್ಲಿ ಹೊರತೆಗೆದು ಜ್ಯಾಮಿತೀಯ ಪ್ರಾಮುಖ್ಯತೆ ಪ್ರಕಾರ ಕ್ರಮಗೊಳಿಸಿ.',
        },
        {
          id: 2,
          title: '2. ಭಾಗವನ್ನು ಹುಡುಕಿ',
          desc: 'ಛಾಯಾಚಿತ್ರದಲ್ಲಿನ ಭೌತಿಕ ಭಾಗದ ಆಕೃತಿಯನ್ನು ಪ್ರತ್ಯೇಕಿಸಿ ಮತ್ತು ಪತ್ತೆ ಮಾಡಿ.',
        },
        {
          id: 3,
          title: '3. ಫೋಟೋವನ್ನು ಡ್ರಾಯಿಂಗ್‌ಗೆ ಹೊಂದಿಸಿ',
          desc: 'ತ್ವರಿತ ಆಕಾರ ತಪಾಸಣೆಯ ನಂತರ ಆಯ್ದ ಡ್ರಾಯಿಂಗ್ ಅಭ್ಯರ್ಥಿಗಳ ಸಂಪೂರ್ಣ ಪರಿಶೀಲನೆ ನಡೆಸಿ.',
        },
        {
          id: 4,
          title: '4. ಡ್ರಾಯಿಂಗ್ ಅನ್ನು ಫೋಟೋಗೆ ಜೋಡಿಸಿ',
          desc: 'ತಿರುಗುವಿಕೆ, ಪ್ರಮಾಣ, ವಿರುದ್ಧ-ಮುಖ ಪ್ರತಿಬಿಂಬ ಮತ್ತು ದೃಷ್ಟಿಕೋನ ಸರಿಪಡಿಸುವಿಕೆ ಅನ್ವಯಿಸಿ.',
        },
        {
          id: 5,
          title: '5. ಪ್ರತಿ ವೈಶಿಷ್ಟ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ',
          desc: 'ನಿರೀಕ್ಷಿತ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಪತ್ತೆ ಮಾಡಿ, ಸಹಿಷ್ಣುತೆ ಮತ್ತು ಗಾರ್ಡ್ ಬ್ಯಾಂಡ್ ಮೌಲ್ಯಮಾಪನ ಮಾಡಿ.',
        },
        {
          id: 6,
          title: '6. ಔಟ್‌ಪುಟ್ ರಚಿಸಿ',
          desc: 'ಟಿಪ್ಪಣಿ ಮಾಡಿದ ತಪಾಸಣೆ ಚಿತ್ರ, CSV, JSON ಮತ್ತು ಪರಿಶೀಲನಾ ಸಾರಾಂಶವನ್ನು ತಯಾರಿಸಿ.',
        },
      ],
    },
    results: {
      demoDataResult: 'ಡೆಮೊ ಡೇಟಾ ಫಲಿತಾಂಶ',
      inspectionResult: 'ತಪಾಸಣೆ ಫಲಿತಾಂಶ',
      featuresInPayload: 'ವೈಶಿಷ್ಟ್ಯಗಳು ಪೇಲೋಡ್‌ನಲ್ಲಿವೆ',
      stateActive: 'ಸ್ಥಿತಿ: ಸಕ್ರಿಯ',
      statePartial: 'ಸ್ಥಿತಿ: ಭಾಗಶಃ ಡೇಟಾ',
      stateLoading: 'ಸ್ಥಿತಿ: ಲೋಡಿಂಗ್',
      stateProcessing: 'ಸ್ಥಿತಿ: ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿದೆ',
      stateError: 'ಸ್ಥಿತಿ: ದೋಷ',
      returnToActiveBtn: 'ಸಕ್ರಿಯ ಫಲಿತಾಂಶಗಳಿಗೆ ಹಿಂತಿರುಗಿ',
      loadingPayloadTitle: 'ತಪಾಸಣೆ ಫಲಿತಾಂಶ ಪೇಲೋಡ್ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
      processingJobTitle: 'ತಪಾಸಣೆ ಕಾರ್ಯ ಇನ್ನೂ ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿದೆ...',
      waitingPayloadDesc:
        'ವೈಶಿಷ್ಟ್ಯ ಅಳತೆಗಳು ಮತ್ತು ಟಿಪ್ಪಣಿ ಚಿತ್ರದ ಸ್ವತ್ತುಗಳಿಗಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ.',
      errorRetrievalTitle: 'ತಪಾಸಣೆ ಫಲಿತಾಂಶ ಪಡೆಯಲು ವಿಫಲವಾಗಿದೆ',
      errorRetrievalDesc:
        'ಸೇವಾ ಗಡಿಯಿಂದ ಸಂಪೂರ್ಣ ತಪಾಸಣೆ ಫಲಿತಾಂಶಗಳನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮರುಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಪ್ರಕರಣ ಬದಲಾಯಿಸಿ.',
      noCaseTitle: 'ಯಾವುದೇ ತಪಾಸಣೆ ಪ್ರಕರಣ ಆಯ್ಕೆಮಾಡಿಲ್ಲ',
      noCaseDesc:
        'ವೈಶಿಷ್ಟ್ಯ ಅಳತೆಗಳು ಮತ್ತು ಸಹಿಷ್ಣುತೆ ವ್ಯತ್ಯಾಸಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಹೊಸ ತಪಾಸಣೆ ನಡೆಸಿ ಅಥವಾ ಡೆಮೊ ಡೇಟಾಸೆಟ್ ಮರುಸ್ಥಾಪಿಸಿ.',
      openReportBtn: 'ವರದಿ ತೆರೆಯಿರಿ',
      drawingMatch: 'ಡ್ರಾಯಿಂಗ್ ಹೊಂದಾಣಿಕೆ',
      noneDrawingFree: 'ಯಾವುದೂ ಇಲ್ಲ (ಡ್ರಾಯಿಂಗ್-ರಹಿತ)',
      partShapeClass: 'ಭಾಗದ ಆಕಾರ ವರ್ಗ',
      dimensionalTol: 'ಆಯಾಮ ಸಹಿಷ್ಣುತೆ',
      photoUncertainty: 'ಫೋಟೋ ಅನಿಶ್ಚಿತತೆ',
      alignmentFit: 'ಜೋಡಣೆ ಫಿಟ್',
      outlineSuffix: 'ಬಾಹ್ಯರೇಖೆ',
      pixelScale: 'ಪಿಕ್ಸೆಲ್ ಪ್ರಮಾಣ',
      tabOriginal: 'ಮೂಲ ಫೋಟೋ',
      tabAnnotated: 'ಟಿಪ್ಪಣಿ ತಪಾಸಣೆ',
      tabOverlay: 'ಡ್ರಾಯಿಂಗ್ ಓವರ್‌ಲೇ',
      clickMarkerHint: 'ಹೈಲೈಟ್ ಮಾಡಲು ಯಾವುದೇ ಗುರುತು ಅಥವಾ ಕೋಷ್ಟಕದ ಸಾಲನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ',
      selectedFeaturePrefix: 'ಆಯ್ದ ವೈಶಿಷ್ಟ್ಯ',
      nominal: 'ನಾಮಮಾತ್ರ',
      measured: 'ಅಳೆದದ್ದು',
      guardBandUncertainty: 'ಗಾರ್ಡ್-ಬ್ಯಾಂಡ್ ಅನಿಶ್ಚಿತತೆ',
      detectionThresholds: 'ಪತ್ತೆ ಮಿತಿಗಳು',
      positionLabel: 'ಸ್ಥಾನ:',
      noFeatureSelected: 'ಯಾವುದೇ ವೈಶಿಷ್ಟ್ಯ ಆಯ್ಕೆಮಾಡಿಲ್ಲ.',
      warningsTitle: 'ತಪಾಸಣೆ ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಅಜ್ಞಾತ ವೈಶಿಷ್ಟ್ಯಗಳು',
      unknownFeaturePrefix: 'ಅಜ್ಞಾತ ವೈಶಿಷ್ಟ್ಯ',
      sizeLabel: 'ಗಾತ್ರ:',
      atLabel: 'ಸ್ಥಳ:',
      unknownPos: 'ಅಜ್ಞಾತ ಸ್ಥಾನ',
      skippedTitle: 'ಈ ಭಾಗದ ಆಕಾರಕ್ಕಾಗಿ ಬಿಡಲಾಗಿದೆ',
      tableTitle: 'ವೈಶಿಷ್ಟ್ಯ-ವಾರು ಅಳತೆ ಕೋಷ್ಟಕ',
      shownSuffix: 'ತೋರಿಸಲಾಗಿದೆ',
      tableSubtitle:
        'ಬದಲಾಗುವ ವೈಶಿಷ್ಟ್ಯ ಸಂಖ್ಯೆಗಳನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ. ಯಾವುದೇ ಸಾಲನ್ನು ಆಯ್ಕೆಮಾಡುವುದರಿಂದ ಅದರ ಓವರ್‌ಲೇ ಗುರುತು ಹೈಲೈಟ್ ಆಗುತ್ತದೆ.',
      colFeature: 'ವೈಶಿಷ್ಟ್ಯ',
      colNominal: 'ನಾಮಮಾತ್ರ',
      colMeasured: 'ಅಳೆದದ್ದು',
      colDeviation: 'ವ್ಯತ್ಯಾಸ',
      colDimTol: 'ಆಯಾಮ ಸಹಿ.',
      colPosition: 'ಸ್ಥಾನ',
      colMethod: 'ವಿಧಾನ',
      colStatus: 'ಸ್ಥಿತಿ',
      noFeaturesMatch: 'ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಫಿಲ್ಟರ್‌ಗೆ ಯಾವುದೇ ವೈಶಿಷ್ಟ್ಯಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.',
      estSuffix: '(ಅಂದಾಜು)',
      chartTitle: 'ಅಳೆದ ವೈಶಿಷ್ಟ್ಯ ವ್ಯತ್ಯಾಸ vs ಆಯಾಮ ಸಹಿಷ್ಣುತೆ',
      chartSubtitlePrefix: 'ಡ್ಯಾಶ್ ರೇಖೆಗಳು ಆಯಾಮ ಸಹಿಷ್ಣುತೆ ಮಿತಿಯನ್ನು ತೋರಿಸುತ್ತವೆ:',
      chartNoTol: 'ಆಯಾಮ ಸಹಿಷ್ಣುತೆ ಮಿತಿ ಲಭ್ಯವಿಲ್ಲ.',
      chartNoDeviations: 'ಈ ಪ್ರಕರಣದಲ್ಲಿ ಅಳೆದ ಸಂಖ್ಯಾತ್ಮಕ ವ್ಯತ್ಯಾಸಗಳಿಲ್ಲ.',
      guideTitle: 'ಸಹಿಷ್ಣುತೆ ಮತ್ತು ಗಾರ್ಡ್-ಬ್ಯಾಂಡ್ ಮಾರ್ಗದರ್ಶಿ',
      compactBtn: 'ಸಂಕ್ಷಿಪ್ತ',
      expandDetailsBtn: 'ವಿವರಗಳನ್ನು ವಿಸ್ತರಿಸಿ',
      guideP1: 'ಆಯಾಮ ಸಹಿಷ್ಣುತೆ (tolerance.default_mm / --tol) ವೈಶಿಷ್ಟ್ಯವು ಡ್ರಾಯಿಂಗ್ ಗಾತ್ರ ಮತ್ತು ಅಂತರ ಮಿತಿಗಳನ್ನು ಪೂರೈಸುತ್ತದೆಯೇ ಎಂಬುದನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ.',
      guideP2: 'ಪತ್ತೆ ಸಹಿಷ್ಣುತೆ (pos max(1.0 mm, ½ size), size max(1.5 mm, ½ size)) ಅಭ್ಯರ್ಥಿಯು ನಿರೀಕ್ಷಿತ ವೈಶಿಷ್ಟ್ಯಕ್ಕೆ ಅನುಗುಣವಾಗಿದೆಯೇ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.',
      guideP3: 'ವ್ಯತ್ಯಾಸವು ಮಿತಿಯ ಅನಿಶ್ಚಿತತೆ ವ್ಯಾಪ್ತಿಯೊಳಗೆ ಬಿದ್ದಾಗ ಅಥವಾ ಮೃದು ರಂಧ್ರ ಗೋಡೆ ಕಂಡುಬಂದಾಗ, ಊಹಿಸುವ ಬದಲು ಪತ್ತೆಯಾಗಿದೆ ಎಂದು ವರದಿ ಮಾಡಿ ತೀರ್ಪನ್ನು ದೃಢೀಕೃತವಲ್ಲ ಎಂದು ನೀಡುತ್ತದೆ.',
    },
    history: {
      eyebrow: 'ಏಕೀಕೃತ ಆಡಿಟ್ ಲಾಗ್ · ಲೆಕ್ಕಹಾಕಿದ ವಿಶ್ಲೇಷಣೆ · ರಫ್ತು ಮಾಡಬಹುದಾದ ವರದಿಗಳು',
      tabHistory: 'ಇತಿಹಾಸ ಮತ್ತು ವಿವರಗಳು',
      tabAnalysis: 'ವಿಶ್ಲೇಷಣೆ',
      tabReports: 'ವರದಿಗಳು ಮತ್ತು ರಫ್ತು',
      emptyTitle: 'ಯಾವುದೇ ತಪಾಸಣೆ ಇತಿಹಾಸ ಲಭ್ಯವಿಲ್ಲ',
      emptyBody:
        'ತಪಾಸಣೆಗಳು ಲಭ್ಯವಾದ ನಂತರ ಪೂರ್ಣಗೊಂಡ ತಪಾಸಣೆ ದಾಖಲೆಗಳು, ಸಹಿಷ್ಣುತೆ ಪ್ರವೃತ್ತಿಗಳು ಮತ್ತು ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದಾದ CSV/JSON ವರದಿಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.',
      searchPlaceholder: 'ತಪಾಸಣೆ ID, ಭಾಗದ ಹೆಸರು, ಡ್ರಾಯಿಂಗ್ ಹುಡುಕಿ...',
      allVerdicts: 'ಎಲ್ಲಾ ತೀರ್ಪುಗಳು',
      allModes: 'ಎಲ್ಲಾ ವಿಧಾನಗಳು',
      noMatchingRecords: 'ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಫಿಲ್ಟರ್‌ಗಳಿಗೆ ಯಾವುದೇ ತಪಾಸಣೆ ದಾಖಲೆಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.',
      colIdTime: 'ID ಮತ್ತು ಸಮಯ',
      colPart: 'ಭಾಗ',
      colDrawing: 'ಡ್ರಾಯಿಂಗ್',
      colFeatures: 'ವೈಶಿಷ್ಟ್ಯಗಳು',
      colVerdict: 'ತೀರ್ಪು',
      selectedCasePrefix: 'ಆಯ್ದ ಪ್ರಕರಣದ ವಿವರ',
      noSummary: 'ಯಾವುದೇ ಸಾರಾಂಶ ವ್ಯಾಖ್ಯಾನ ಲಭ್ಯವಿಲ್ಲ.',
      rotation: 'ತಿರುಗುವಿಕೆ',
      scale: 'ಪ್ರಮಾಣ',
      outlineFit: 'ಬಾಹ್ಯರೇಖೆ ಫಿಟ್',
      openFullResults: 'ಸಂಪೂರ್ಣ ಫಲಿತಾಂಶಗಳನ್ನು ತೆರೆಯಿರಿ',
      openReport: 'ವರದಿ ತೆರೆಯಿರಿ',
      volChartTitle: 'ದಿನಾಂಕ ಮತ್ತು ತೀರ್ಪಿನ ಪ್ರಕಾರ ತಪಾಸಣೆ ಪ್ರಮಾಣ',
      volChartSub: 'ಲಭ್ಯವಿರುವ ತಪಾಸಣೆ ಇತಿಹಾಸ ದಾಖಲೆಗಳಿಂದ ಕಟ್ಟುನಿಟ್ಟಾಗಿ ಲೆಕ್ಕಹಾಕಲಾಗಿದೆ',
      distChartTitle: 'ಒಟ್ಟಾರೆ ತೀರ್ಪಿನ ವಿತರಣೆ',
      recordsInDataset: 'ಸಕ್ರಿಯ ಡೇಟಾಸೆಟ್‌ನಲ್ಲಿರುವ ಒಟ್ಟು ದಾಖಲೆಗಳು',
      statusDistTitle: 'ವೈಶಿಷ್ಟ್ಯ ಸ್ಥಿತಿ ವಿತರಣೆ (ಎಲ್ಲಾ ಲೋಡ್ ಮಾಡಿದ ಪ್ರಕರಣಗಳು)',
      aggregatedPrefix: 'ಒಟ್ಟು',
      aggregatedSuffix: 'ತಪಾಸಣೆ ಪ್ರಕರಣಗಳಿಂದ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ',
      featuresSeries: 'ವೈಶಿಷ್ಟ್ಯಗಳು',
      devDistTitle: 'ಆಯಾಮ ವ್ಯತ್ಯಾಸ ವಿತರಣೆ (mm)',
      devDistSub: 'ಮೌಲ್ಯಮಾಪನ ಮಾಡಿದ ವೈಶಿಷ್ಟ್ಯಗಳಲ್ಲಿ ಅಳೆದ ಆಯಾಮ ವ್ಯತ್ಯಾಸಗಳ ವ್ಯಾಪ್ತಿ',
      noNumericDev: 'ಯಾವುದೇ ಸಂಖ್ಯಾತ್ಮಕ ವೈಶಿಷ್ಟ್ಯ ವ್ಯತ್ಯಾಸಗಳು ಲಭ್ಯವಿಲ್ಲ.',
      reportCaseLabel: 'ವರದಿ ಪ್ರಕರಣ:',
      noReportArtifacts: 'ಪ್ರಸ್ತುತ ಆಯ್ಕೆಗೆ ವರದಿ ದಾಖಲೆಗಳು ಲಭ್ಯವಿಲ್ಲ.',
      demoReportSummary: 'ಡೆಮೊ ವರದಿ ಸಾರಾಂಶ',
      inspectionReport: 'ತಪಾಸಣೆ ವರದಿ',
      drawingLabel: 'ಡ್ರಾಯಿಂಗ್:',
      timestampLabel: 'ಸಮಯ ಮುದ್ರೆ:',
      modeLabel: 'ವಿಧಾನ:',
      summaryAssessment: 'ಸಾರಾಂಶ ಮೌಲ್ಯಮಾಪನ',
      baseUncertainty: 'ಮೂಲ ಅನಿಶ್ಚಿತತೆ',
      evaluatedFeatures: 'ಮೌಲ್ಯಮಾಪನ ಮಾಡಿದ ವೈಶಿಷ್ಟ್ಯಗಳು',
    },
    camera: {
      eyebrow: 'ಕ್ಯಾಮೆರಾ ಸಿದ್ಧತೆ ಪೂರ್ವವೀಕ್ಷಣೆ · ಸಿಮ್ಯುಲೇಶನ್',
      optimalBtn: 'ಅನುಕರಿಸಿದ ಸೂಕ್ತ ಫ್ರೇಮ್',
      tiltedBtn: 'ಅನುಕರಿಸಿದ ಓರೆ ಫ್ರೇಮ್',
      frameCaptured: 'ಅನುಕರಿಸಿದ ಫ್ರೇಮ್ ಸೆರೆಹಿಡಿಯಲಾಗಿದೆ',
      livePreview: 'ಅನುಕರಿಸಿದ ಲೈವ್ ಪೂರ್ವವೀಕ್ಷಣೆ · A4 (210 × 297 mm)',
      tiltPrefix: 'ಓರೆ',
      kstPrefix: 'KST',
      refFrameBadge: 'A4 ಉಲ್ಲೇಖ ಫ್ರೇಮ್ (210 × 297 mm)',
      manualCaptureNote: 'ಕೈಯಾರೆ ಸೆರೆಹಿಡಿಯುವಿಕೆ ಮತ್ತು ಮರು-ಫೋಟೋ ಸ್ಥಳೀಯ ಪೂರ್ವವೀಕ್ಷಣೆಯಲ್ಲಿ ಮಾತ್ರ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.',
      retakeBtn: 'ಮರು ತೆಗೆಯಿರಿ',
      sendToPipelineBtn: 'ಪೈಪ್‌ಲೈನ್‌ಗೆ ಕಳುಹಿಸಿ',
      manualCaptureBtn: 'ಕೈಯಾರೆ ಸೆರೆಹಿಡಿಯಿರಿ (ಅನುಕರಿಸಿದ)',
      checksTitle: 'ಅನುಕರಿಸಿದ ಫ್ರೇಮ್ ಸಿದ್ಧತೆ ಪರಿಶೀಲನೆಗಳು',
      passSuffix: 'ಉತ್ತೀರ್ಣ',
      guidanceTitle: 'ದಾಖಲಿತ ಸೆರೆಹಿಡಿಯುವಿಕೆ ಮಾರ್ಗದರ್ಶನ',
      guidanceBullets: [
        'A4 ಉಲ್ಲೇಖ ಫ್ರೇಮ್ (210 × 297 mm) ಸಣ್ಣ ಸ್ಪಷ್ಟ ಅಂಚಿನೊಂದಿಗೆ ಸಂಪೂರ್ಣವಾಗಿ ಗೋಚರಿಸುವಂತೆ ಇರಿಸಿ.',
        'ಕ್ಯಾಮೆರಾವನ್ನು ನೇರವಾಗಿ ಹಿಡಿಯಿರಿ; ಗುರಿ ಓರೆ ಗರಿಷ್ಠ 2° ಆಗಿರಬೇಕು.',
        'ವಿರುದ್ಧ-ಬದಿಯ ಕೀಸ್ಟೋನ್ ದೃಷ್ಟಿಕೋನ ವ್ಯತ್ಯಾಸವು ಗರಿಷ್ಠ 2.5% ಆಗಿರಲಿ.',
        'ಫ್ರೇಮ್ ನೋಟದ ಕನಿಷ್ಠ 12% ಭಾಗವನ್ನು ಆವರಿಸಿ ಕನಿಷ್ಠ 2 px/mm ನೀಡಬೇಕು.',
        'ರಂಧ್ರದ ಗೋಡೆಗಳು ತೀಕ್ಷ್ಣವಾಗಿರಲು ಕಠಿಣ ಹೊಳಪು ಇಲ್ಲದ ಸಮನಾದ ಬೆಳಕನ್ನು ಖಚಿತಪಡಿಸಿ.',
      ],
      checks: [
        { id: 'frame-found', label: 'A4 ಉಲ್ಲೇಖ ಫ್ರೇಮ್ ಕಂಡುಬಂದಿದೆ', target: '210 × 297 mm ಅಂಚು', okValue: 'ಪತ್ತೆಯಾಗಿದೆ', warnValue: 'ಭಾಗಶಃ' },
        { id: 'four-edges', label: 'ಎಲ್ಲಾ ನಾಲ್ಕು ಅಂಚುಗಳು', target: '4/4 ಅಂಚುಗಳು ಮುಚ್ಚಿವೆ', okValue: '4 / 4 ಸ್ಪಷ್ಟ', warnValue: '3 / 4 ಅಡಗಿವೆ' },
        { id: 'fully-visible', label: 'ಸಂಪೂರ್ಣ ಗೋಚರ ಅಂಚು', target: 'A4 ಸುತ್ತ ಅಂಚು', okValue: 'ಅಂಚಿನ ಒಳಗೆ', warnValue: 'ಕತ್ತರಿಸಿದ ಅಂಚು' },
        { id: 'aspect', label: 'A4 ಅನುಪಾತ ಪರಿಶೀಲನೆ', target: '1 : 1.414 ಅನುಪಾತ', okValue: '1.412 (ಸರಿ)', warnValue: '1.338 (ಓರೆ)' },
        { id: 'tilt', label: 'ಕ್ಯಾಮೆರಾ ಕೋನ / ಓರೆ', target: '≤ 2.0° ಗುರಿ', okValue: '0.8° (ನೇರ)', warnValue: '4.6° (ಹೆಚ್ಚು ಓರೆ)' },
        { id: 'perspective', label: 'ದೃಷ್ಟಿಕೋನ / ಕೀಸ್ಟೋನ್', target: '≤ 2.5% ವ್ಯತ್ಯಾಸ', okValue: '1.1% ವ್ಯತ್ಯಾಸ', warnValue: '5.8% ವ್ಯತ್ಯಾಸ' },
        { id: 'frame-size', label: 'ಉಲ್ಲೇಖ ಫ್ರೇಮ್ ಗಾತ್ರ', target: '≥ 12% ನೋಟ · ≥ 2 px/mm', okValue: '38% · 4.2 px/mm', warnValue: '32% · 2.4 px/mm' },
        { id: 'lighting', label: 'ಸಮನಾದ ಬೆಳಕು', target: 'ಕಡಿಮೆ ಹೊಳಪು ವ್ಯತ್ಯಾಸ', okValue: 'ಏಕರೂಪ', warnValue: 'ಅಂಚಿನ ಹೊಳಪು' },
        { id: 'steady', label: 'ಸ್ಥಿರ-ಫ್ರೇಮ್ ಲಾಕ್', target: 'ಬಹು-ಫ್ರೇಮ್ ಸ್ಥಿರತೆ', okValue: '3 / 3 ಸ್ಥಿರ', warnValue: 'ಚಲನೆ' },
        { id: 'sharpness', label: 'ಫೋಕಸ್ ತೀಕ್ಷ್ಣತೆ', target: 'ಸ್ಪಷ್ಟ ರಂಧ್ರ ಗೋಡೆಗಳು', okValue: 'ತೀಕ್ಷ್ಣ', warnValue: 'ಮೃದು ಅಂಚು' },
      ],
    },
    settings: {
      eyebrow: 'ಕಾರ್ಯಕ್ಷೇತ್ರ ಆದ್ಯತೆಗಳು · ಕೈಗಾರಿಕಾ ನಿಖರತೆ',
      savedNotice: 'ಕಾರ್ಯಕ್ಷೇತ್ರ ಪ್ರೊಫೈಲ್ ಆದ್ಯತೆಗಳನ್ನು ಸ್ಥಳೀಯವಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ.',
      profileSectionTitle: 'ತಪಾಸಕ ಪ್ರೊಫೈಲ್ ಮತ್ತು ಕಂಪನಿ ವಿವರಗಳು',
      inspectorNameLabel: 'ತಪಾಸಕರ ಹೆಸರು (ಡೆಮೊ)',
      companyNameLabel: 'ಕಂಪನಿಯ ಹೆಸರು (ಸಂಪಾದಿಸಬಹುದಾದ ಡೆಮೊ)',
      workEmailLabel: 'ಕೆಲಸದ ಇಮೇಲ್ (ಡೆಮೊ)',
      interfaceLangLabel: 'ಇಂಟರ್‌ಫೇಸ್ ಭಾಷೆ',
      notifTitle: 'ಅಧಿಸೂಚನೆ ಆದ್ಯತೆಗಳು (ಸ್ಥಳೀಯ UI)',
      notifMismatch: 'ಹೊಂದಿಕೆಯಿಲ್ಲ ತಪಾಸಣೆ ತೀರ್ಪುಗಳನ್ನು ಹೈಲೈಟ್ ಮಾಡಿ',
      notifGuardBand: 'ಗಾರ್ಡ್-ಬ್ಯಾಂಡ್ ದೃಢೀಕೃತವಲ್ಲ ಸೂಚನೆಗಳನ್ನು ತೋರಿಸಿ',
      notifSoftWall: 'ಮೃದು ರಂಧ್ರ ಗೋಡೆ ಅನಿಶ್ಚಿತತೆ ಸಲಹೆಗಳನ್ನು ಪ್ರದರ್ಶಿಸಿ',
      notifDailyDigest: 'ದೈನಂದಿನ ಬ್ಯಾಚ್ ಸಾರಾಂಶ ಜ್ಞಾಪನೆಯನ್ನು ಸೇರಿಸಿ (ಡೆಮೊ)',
      displayTitle: 'ಪ್ರದರ್ಶನ ಮತ್ತು ಡೇಟಾಸೆಟ್ ಆದ್ಯತೆಗಳು',
      showFeatureIds: 'ಟಿಪ್ಪಣಿ ಓವರ್‌ಲೇಗಳಲ್ಲಿ ವೈಶಿಷ್ಟ್ಯ ID ಗಳನ್ನು ತೋರಿಸಿ',
      reduceMotion: '3D ಚಲನೆಯ ತೀವ್ರತೆಯನ್ನು ಕಡಿಮೆ ಮಾಡಿ',
      previewEmptyDataset: 'ಖಾಲಿ ಡೇಟಾಸೆಟ್ ಸ್ಥಿತಿಯನ್ನು ಪೂರ್ವವೀಕ್ಷಿಸಿ (ಡೆಮೊ ದಾಖಲೆಗಳನ್ನು ಮರೆಮಾಡಿ)',
      themeNote:
        'ಥೀಮ್: ಲ್ಯಾಂಡಿಂಗ್ ಸೈಟ್ ಮತ್ತು ತಪಾಸಣೆ ಕಾರ್ಯಕ್ಷೇತ್ರದಾದ್ಯಂತ Industrial Precision Light, ಹಾಗೂ 3D, ಆಪ್ಟಿಕಲ್ ಮತ್ತು ಕ್ಯಾಮೆರಾ ವೀಕ್ಷಣೆಗಳಿಗೆ ಗಾಢ ಮಾಪನಶಾಸ್ತ್ರ ಫ್ರೇಮ್‌ಗಳು.',
      aboutTitle: 'PRODUCT QUALITY CHECK ಕುರಿತು',
      aboutBody:
        'PRODUCT QUALITY CHECK ಮೇಲ್ಭಾಗದ ಕ್ಯಾಮೆರಾ ಫ್ರೇಮ್‌ಗಳನ್ನು ಬಳಸಿಕೊಂಡು ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್‌ಗಳ ವಿರುದ್ಧ ಯಂತ್ರ ಮತ್ತು ಶೀಟ್-ಮೆಟಲ್ ಹಾರ್ಡ್‌ವೇರ್ ಅನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ; ನಾಮಮಾತ್ರ ಆಯಾಮಗಳು, ಸ್ಥಾನ ಜೋಡಣೆ, ಗಾರ್ಡ್-ಬ್ಯಾಂಡ್ ಅನಿಶ್ಚಿತತೆ ಮತ್ತು ಮೃದು ರಂಧ್ರ ಗೋಡೆಗಳನ್ನು ಪರೀಕ್ಷಿಸುತ್ತದೆ.',
    },
    canvasOverlay: {
      originalPhoto: 'ಮೂಲ ಛಾಯಾಚಿತ್ರ',
      annotatedInspection: 'ಟಿಪ್ಪಣಿ ತಪಾಸಣೆ',
      alignedOverlay: 'ಜೋಡಿಸಿದ ಡ್ರಾಯಿಂಗ್ ಓವರ್‌ಲೇ',
      demoSuffix: ' (ಡೆಮೊ)',
      scaleRef: '0 — 20 mm ಪ್ರಮಾಣ ಉಲ್ಲೇಖ',
      pxScaleNa: 'px ಪ್ರಮಾಣ ಲಭ್ಯವಿಲ್ಲ',
      uncertaintyNa: 'ಅನಿಶ್ಚಿತತೆ ಲಭ್ಯವಿಲ್ಲ',
      unknownTag: 'ಅಜ್ಞಾತ',
    },
    inspection: {
      newTitle: 'ಹೊಸ ತಪಾಸಣೆ',
      cameraTitle: 'ಕ್ಯಾಮೆರಾ ಸೆರೆಹಿಡಿಯುವ ಮಾರ್ಗದರ್ಶನ',
      processTitle: 'ಆರು-ಹಂತದ ತಪಾಸಣೆ ಪೈಪ್‌ಲೈನ್',
      resultsTitle: 'ತಪಾಸಣೆ ಫಲಿತಾಂಶಗಳು ಮತ್ತು ವೈಶಿಷ್ಟ್ಯ ಪರಿಶೀಲನೆ',
      partsTitle: 'ಭಾಗಗಳು ಮತ್ತು ಡ್ರಾಯಿಂಗ್‌ಗಳು',
      libraryTitle: 'ಭಾಗಗಳು ಮತ್ತು ಡ್ರಾಯಿಂಗ್‌ಗಳು',
      historyReportsTitle: 'ಇತಿಹಾಸ ಮತ್ತು ವರದಿಗಳು',
      historyTitle: 'ಇತಿಹಾಸ ಮತ್ತು ವರದಿಗಳು',
      analysisTitle: 'ವಿಶ್ಲೇಷಣೆ',
      reportsTitle: 'ವರದಿಗಳು',
      settingsTitle: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
      runSimulation: 'ತಪಾಸಣೆ ಪೂರ್ವವೀಕ್ಷಣೆ ಚಾಲನೆ ಮಾಡಿ (ಡೆಮೊ)',
      exportCsv: 'CSV ರಫ್ತು ಮಾಡಿ',
      exportJson: 'JSON ರಫ್ತು ಮಾಡಿ',
      printReport: 'ಸಾರಾಂಶ ಮುದ್ರಿಸಿ',
    },
    common: {
      demoTag: 'ಡೆಮೊ ಡೇಟಾ',
      searchPlaceholder: 'ಭಾಗ, ಡ್ರಾಯಿಂಗ್ ID ಅಥವಾ ವೈಶಿಷ್ಟ್ಯ ಹುಡುಕಿ...',
      allStatuses: 'ಎಲ್ಲಾ ಸ್ಥಿತಿಗಳು',
      save: 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
      cancel: 'ರದ್ದುಮಾಡಿ',
      reset: 'ಮರುಹೊಂದಿಸಿ',
    },
  },

  hi: {
    brand: 'PRODUCT QUALITY CHECK',
    nav: {
      home: 'होम',
      features: 'विशेषताएँ',
      howItWorks: 'कार्यप्रणाली',
      technology: 'तकनीक',
      about: 'परिचय',
      login: 'लॉगिन',
      getStarted: 'निरीक्षण शुरू करें',
      langEnglish: 'English (अंग्रेज़ी)',
      langKannada: 'ಕನ್ನಡ (कन्नड़)',
      langHindi: 'हिन्दी (Hindi)',
    },
    sidebar: {
      menuTitle: 'कार्यक्षेत्र मेनू',
      hideMenu: 'मेनू छिपाएँ',
      openMenu: 'मेनू खोलें',
      closeSidebarAria: 'साइडबार बंद करें',
      openNavAria: 'नेविगेशन मेनू खोलें',
      closeNavAria: 'नेविगेशन मेनू बंद करें',
      backToPrefix: 'वापस',
      localUiTag: 'स्थानीय UI',
      overview: 'डैशबोर्ड',
      newInspection: 'नया निरीक्षण',
      cameraInspection: 'कैमरा निरीक्षण',
      partsAndDrawings: 'पुर्जे और ड्राइंग',
      drawingLibrary: 'पुर्जे और ड्राइंग',
      historyAndReports: 'इतिहास और रिपोर्ट्स',
      inspectionHistory: 'इतिहास और रिपोर्ट्स',
      analysis: 'विश्लेषण',
      reports: 'रिपोर्ट्स',
      settings: 'सेटिंग्स',
      publicSite: 'होम पेज',
      logout: 'डेमो सत्र समाप्त करें',
    },
    header: {
      alertsTitle: 'निरीक्षण अलर्ट',
      noAlerts: 'वर्तमान डेटासेट में कोई सक्रिय अलर्ट या असंगति नहीं है।',
      previewEmptyDataset: 'खाली डेटासेट पूर्वावलोकन करें',
      alertsAria: 'निरीक्षण अलर्ट और सूचनाएँ',
      profileAria: 'उपयोगकर्ता प्रोफ़ाइल और कार्यक्षेत्र डेटा मेनू',
    },
    hero: {
      eyebrow: 'औद्योगिक मशीन-विज़न निरीक्षण',
      headline: 'सटीकता जो दिखे। गुणवत्ता जिस पर भरोसा हो।',
      subheadline:
        'सामान्य टॉप-डाउन तस्वीरों का उपयोग करके मशीनी और शीट-मेटल पुर्जों की जांच इंजीनियरिंग ड्राइंग के विरुद्ध करें—आयामी सहनशीलता, गार्ड-बैंड अनिश्चितता और पूर्ण रिपोर्टिंग के साथ।',
      primaryCta: 'निरीक्षण शुरू करें',
      secondaryCta: 'तकनीक देखें',
      bullet1: 'टॉप-डाउन फ़ोटोग्राफ़ कार्यप्रणाली',
      bullet2: 'ड्राइंग-आधारित और ड्राइंग-रहित मोड',
      bullet3: 'गार्ड-बैंड अनिश्चितता युक्त',
    },
    landing: {
      challengeTitle: 'मैनुअल पार्ट सत्यापन धीमा क्यों पड़ता है',
      challengeBody:
        'हर बोर, बोल्ट सर्कल, नॉच और विंडो को कैलिपर्स से मापना धीमा, दोहराव वाला और शिफ्टों में मानकीकृत करने में कठिन होता है। टॉप-डाउन मशीन विज़न एक साधारण शॉप-फ्लोर फोटो को सटीक आयामी जांच में बदलता है।',
      challengeCards: [
        {
          title: 'दोहराव वाली मैनुअल जांच',
          body: 'मल्टी-होल बोल्ट सर्कल, बोर और रिम नॉच को मैनुअल कैलिपर्स से एक-एक करके जांचने से ऑपरेटर की थकान बढ़ती है।',
        },
        {
          title: 'शिफ्ट-दर-शिफ्ट अंतर',
          body: 'सुसंगत ऑप्टिकल नियम हर दृश्य फीचर को स्पष्ट गार्ड-बैंड अनिश्चितता सीमाओं के साथ उसके सटीक इंजीनियरिंग ड्राइंग निर्देशांक पर सत्यापित करते हैं।',
        },
        {
          title: 'ट्रेसेबल दस्तावेज़ीकरण',
          body: 'हर निरीक्षित फोटो एक कैलिब्रेटेड एनोटेटेड छवि, संरचित CSV स्प्रेडशीट, JSON ज्यामिति डेटा और सत्यापन सारांश प्रदान करती है।',
        },
      ],
      modesTitle: 'वास्तविक शॉप फ्लोर के लिए दो निरीक्षण मोड',
      mode1Eyebrow: 'मोड 01 · ड्राइंग तुलना',
      drawingBasedTitle: 'ड्राइंग-आधारित निरीक्षण',
      drawingBasedDesc:
        'फोटो में मौजूद पुर्जे को आपकी इंजीनियरिंग ड्राइंग से मिलान करता है, घुमाव और परिप्रेक्ष्य को संरेखित करता है और हर फीचर की ± आयामी सहनशीलता जांचता है।',
      drawingBasedBullets: [
        'फोटो को सही इंजीनियरिंग ड्राइंग से मिलाता है या अज्ञात पुर्जा चिह्नित करता है',
        '± आयामी सहनशीलता और पहचान सीमाओं का अलग-अलग मूल्यांकन करता है',
        'अनुपलब्ध फीचर, अतिरिक्त अज्ञात छेद और नरम दीवारों को चिह्नित करता है',
      ],
      drawingBasedCta: 'ड्राइंग-आधारित डेमो आज़माएँ',
      mode2Eyebrow: 'मोड 02 · संदर्भ-रहित ज्यामिति',
      drawingFreeTitle: 'ड्राइंग-रहित मापन',
      drawingFreeDesc:
        'बिना ड्राइंग के दृश्य बाहरी रूपरेखा, छेद, नॉच और ओपनिंग्स को पिक्सेल में या एक ज्ञात संदर्भ आकार से अनुमानित mm में मापता है।',
      drawingFreeBullets: [
        'बाहरी रूपरेखा, छेद, छेद पैटर्न, नॉच, रिंग और ओपनिंग्स को मापता है',
        'संदर्भ आकार न देने पर सटीक पिक्सेल माप आउटपुट करता है',
        'एक ज्ञात संदर्भ आयाम से ज्यामिति को अनुमानित mm में परिवर्तित करता है',
      ],
      drawingFreeCta: 'नमूना परिणाम देखें',
      explodedEyebrow: 'स्क्रॉल-नियंत्रित 3D असेंबली · एकल प्राथमिक हार्डवेयर मॉडल',
      explodedTitle: '3D हार्डवेयर संरचना एक्सप्लोरर',
      explodedSubtitle:
        'स्क्रॉल करके देखें कि बाहरी रिम, केंद्रीय बोर, बोल्ट सर्कल, काउंटरबोर और इंडेक्सिंग नॉच बहु-फीचर सत्यापन के लिए कैसे अलग होते हैं।',
      primarySpecEyebrow: 'प्राथमिक प्रदर्शनी हार्डवेयर विनिर्देश',
      verifiedFeaturesHeading: 'सत्यापित ज्यामिति विशेषताएँ',
      peripheralHolesLabel: 'परिधीय छेद',
      centralBoreLabel: 'केंद्रीय बोर',
      alignmentTitle: 'ड्राइंग-से-फोटो संरेखण',
      alignmentSubtitle:
        'देखें कि भौतिक पुर्जे पर फीचर मार्कर बैठाने से पहले इंजीनियरिंग ड्राइंग कैसे घूमती है, स्केल होती है, विपरीत सतह के लिए मिरर होती है और परिप्रेक्ष्य सुधार लागू करती है।',
      scanTitle: 'मशीन-विज़न फीचर स्कैनिंग',
      scanSubtitle:
        'टॉप-डाउन स्कैन रेखा पुर्जे की सीमाओं को उजागर करती है, वृत्त और चार-किनारे फिट करती है, गार्ड-बैंड अनिश्चितता का मूल्यांकन करती है और सत्यापित स्थितियाँ देती है।',
      pipelineTitle: 'छह-चरणीय निरीक्षण पाइपलाइन',
      pipelineSubtitle:
        'फ़ोटो और इंजीनियरिंग ड्राइंग CAD आयाम निष्कर्षण और सिल्हूट विभाजन से लेकर परिप्रेक्ष्य संरेखण और गार्ड-बैंड रिपोर्टिंग तक छह चरणों से गुजरते हैं।',
      pipelineStages: [
        {
          num: '01',
          title: 'ड्राइंग पढ़ें',
          detail:
            'DXF/CAD ड्राइंग से अपेक्षित रूपरेखा, बोर, बोल्ट सर्कल और कटआउट को मिलीमीटर में निकालता है।',
        },
        {
          num: '02',
          title: 'पुर्जा खोजें',
          detail:
            'शॉप-फ्लोर फ़ोटो की पृष्ठभूमि से भौतिक मशीनी या शीट-मेटल पुर्जे की आकृति को अलग करता है।',
        },
        {
          num: '03',
          title: 'फोटो को ड्राइंग से मिलाएँ',
          detail:
            'आकार वर्गीकरण और पूर्ण ज्यामितीय जांच चलाता है—या कोई मिलान न होने पर अज्ञात पुर्जा रिपोर्ट करता है।',
        },
        {
          num: '04',
          title: 'ड्राइंग को फोटो से संरेखित करें',
          detail:
            'ड्राइंग ओवरले से पहले इष्टतम घुमाव, स्केल, विपरीत-सतह मिररिंग और कीस्टोन परिप्रेक्ष्य सुधार लागू करता है।',
        },
        {
          num: '05',
          title: 'हर फीचर की जांच करें',
          detail:
            '± आयामी सहनशीलता, पहचान सीमाओं और गार्ड-बैंड अनिश्चितता के विरुद्ध व्यास/चौड़ाई और केंद्र निर्देशांक सत्यापित करता है।',
        },
        {
          num: '06',
          title: 'आउटपुट जनरेट करें',
          detail:
            'हर फ़ोटो के लिए उच्च-कंट्रास्ट एनोटेटेड निरीक्षण छवि, संरचित CSV, JSON और प्रिंट-सक्षम सारांश रिपोर्ट तैयार करता है।',
        },
      ],
      featureDetectionTitle: 'व्यापक फीचर पहचान',
      featureDetectionSubtitle:
        'आकृति वर्गीकरण स्वचालित रूप से तय करता है कि गोल परिवार या सामान्य छेद/पैटर्न परिवार लागू होंगे।',
      featureFamilies: [
        {
          title: 'छेद और बोल्ट सर्कल',
          detail:
            'सब-पिक्सेल वृत्त अनुमान के माध्यम से थ्रू-होल, ब्लाइंड पॉकेट और संकेंद्रित बोल्ट-सर्कल पैटर्न फिट किए जाते हैं।',
        },
        {
          title: 'ओपनिंग्स, विंडो और पॉकेट्स',
          detail:
            'आयताकार कटआउट और आंतरिक पॉकेट्स को सतह की खरोंच से अलग करने के लिए चार-किनारे रेखा फिटिंग का उपयोग होता है।',
        },
        {
          title: 'पिन, बॉस और नॉच',
          detail:
            'उभरे हुए लोकेटिंग बॉस, डॉवेल पिन और बाहरी रिम इंडेक्सिंग नॉच की कोणीय स्थिति प्राथमिक डेटम बोर के सापेक्ष जांची जाती है।',
        },
        {
          title: 'रूपरेखा, बोर और रिंग',
          detail:
            'उपयुक्त ज्यामितीय फीचर परिवारों को लागू करने के लिए बाहरी आकृति को गोल, आयताकार, बहुभुज या अनियमित के रूप में वर्गीकृत करता है।',
        },
      ],
      techDetailsToggle: 'तकनीकी विवरण: उम्मीदवार पहचान स्रोत और ज्यामितीय फिटिंग',
      techSources: [
        {
          key: 'background',
          detail:
            'पुर्जे की आकृति के अंदर पृष्ठभूमि के रंग से मेल खाने वाले क्षेत्र — थ्रू-होल और ओपनिंग्स के लिए प्रभावी।',
        },
        {
          key: 'surface',
          detail:
            'आसपास की मशीनी धातु की तुलना में गहरे या चमकीले क्षेत्र — ब्लाइंड होल और धँसे हुए पॉकेट्स के लिए प्रभावी।',
        },
        {
          key: 'edges',
          detail:
            'तीव्र तीव्रता प्रवणता से घिरे क्षेत्र — छायांकित विंडो, पिन और बॉस के लिए उपयुक्त। वृत्त व चार-किनारे फिटिंग का उपयोग करता है।',
        },
      ],
      statusesTitle: 'पाँच स्पष्ट निरीक्षण स्थितियाँ',
      statusesSubtitle:
        'हर फीचर स्थिति केवल रंग पर निर्भर हुए बिना एक स्पष्ट लिखित लेबल और आइकन के साथ आती है।',
      metrologyEyebrow: 'मापविज्ञान सटीकता',
      toleranceTitle: 'सहनशीलता, गार्ड बैंड और अनिश्चितता विश्वास',
      toleranceSubtitle:
        'सीमा के पास अनुमान लगाने के बजाय, PRODUCT QUALITY CHECK आयामी स्वीकृति को पहचान से अलग करता है और पिक्सेल कैलिब्रेशन से गार्ड बैंड लागू करता है।',
      guardBandScaleTitle: 'उदाहरणात्मक गार्ड-बैंड निर्णय पैमाना (±0.15 mm नमूना)',
      guardBandNominal: 'मानक 0.00',
      guardBandLabel: 'गार्ड बैंड',
      guardBandFail: 'विफल',
      toleranceCards: [
        {
          title: '1. आयामी सहनशीलता',
          formula: 'tolerance.default_mm / --tol',
          body: 'तय करता है कि मापा गया आकार और केंद्र-से-केंद्र निर्देशांक इंजीनियरिंग ड्राइंग सीमाओं को पूरा करते हैं या नहीं।',
        },
        {
          title: '2. पहचान सहनशीलता',
          formula: 'pos: max(1.0 mm, ½ size) · size: max(1.5 mm, ½ size)',
          body: 'तय करता है कि कोई फीचर स्थिति या आकार में कितनी दूरी तक विचलित होने पर भी वही फीचर माना जाएगा।',
        },
        {
          title: 'गार्ड-बैंड अनिश्चितता',
          body: 'पिक्सेल पैमाने और किनारे के बिखराव से गणना की जाती है। अनिश्चितता क्षेत्र में आने वाले विचलन को अनुमान के बजाय पुष्टि नहीं रिपोर्ट किया जाता है।',
        },
        {
          title: 'नरम छेद दीवारें',
          body: 'चैम्फर चमक या छाया के कारण छेद की दीवार चौड़ी होने पर व्यास अनिश्चितता बढ़ जाती है और चेतावनी दिखाई जाती है।',
        },
      ],
      reportsTitle: 'ट्रेसेबल इंजीनियरिंग आउटपुट',
      reportCards: [
        {
          title: 'एनोटेटेड छवि',
          body: 'सही, पाया गया, विचलन, अनुपलब्ध और अज्ञात मार्कर दिखाने वाला स्पष्ट विज़ुअल ओवरले।',
        },
        {
          title: 'फीचर CSV',
          body: 'SPC कार्यप्रवाह के लिए मानक, मापा गया, विचलन, अनिश्चितता, विधि और स्थिति कॉलम।',
        },
        {
          title: 'संरचित JSON',
          body: 'संरेखण रूपांतरण, फीचर निर्देशांक, चेतावनियाँ और अंतिम निर्णय डेटा।',
        },
        {
          title: 'निरीक्षण सारांश',
          body: 'विचलन के कारणों सहित प्रिंट-सक्षम सत्यापन निर्णय (पूर्णतः सही, पुष्टि नहीं, असंगति या अज्ञात पुर्जा)।',
        },
      ],
      finalCtaTitle: 'हर निरीक्षण में सटीकता लाएँ।',
      finalCtaSubtitle:
        'नमूना फ्लैंज, कॉलर, ब्रैकेट और ड्राइंग-रहित निरीक्षणों के साथ इंटरैक्टिव कार्यक्षेत्र देखें।',
      finalCtaButton: 'निरीक्षण कार्यक्षेत्र खोलें',
      footerTagline: 'औद्योगिक मशीन-विज़न और आयामी पुर्जा निरीक्षण फ्रंटएंड प्रोटोटाइप।',
      footerWorkspace: 'कार्यक्षेत्र',
      footerDocs: 'दस्तावेज़',
      footerLangContact: 'भाषा और संपर्क',
      footerDemoLogin: 'डेमो लॉगिन',
      footerDemoSignup: 'डेमो साइनअप',
      footerContactNote: 'संपर्क प्लेसहोल्डर — परिनियोजन के समय उद्यम संपर्क विवरण जोड़ें।',
    },
    threeD: {
      machinedProfileNote: 'मशीनी एल्यूमिनियम · रिम नॉच प्रोफ़ाइल',
      irregularProfileNote: 'असममित स्टैम्प्ड शीट-मेटल प्रोफ़ाइल',
      centralBoreHeader: 'केंद्रीय बोर · 1 थ्रू-बोर',
      centralOpeningHeader: 'केंद्रीय ओपनिंग · 1 आयताकार विंडो',
      centralBoreSub: 'स्वच्छ वृत्ताकार बोर · उभरा हब रिंग',
      centralOpeningSub: 'चार-किनारे पंच्ड कटआउट + बॉस पिन',
      peripheralHolesHeader: 'परिधीय छेद · {count} एक्सट्रूडेड',
      clusterSub: '3 × 6 समूह (15 क्लियरेंस + 3 टैप्ड)',
      collarSub: '1 काउंटरसंक + 3 सादे · रिम नॉच',
      bracketSub: '2 ऊपरी छेद · कोई केंद्रीय वृत्ताकार बोर नहीं',
      orbitHint: 'घुमाने के लिए खींचें · झुकाने के लिए पॉइंटर हिलाएँ',
      modelFromRefHint: 'संदर्भ ज्यामिति से उदाहरणात्मक 3D मॉडल',
      webglUnavailable: '3D WebGL पूर्वावलोकन उपलब्ध नहीं है',
      explodedTopLeft: 'वृत्ताकार मशीनी फ्लैंज · 18 परिधीय छेद · 1 केंद्रीय बोर',
      explodedTopRight: '18 मिलान वाले फास्टनर · अलग करने के लिए स्क्रॉल करें या स्लाइडर खींचें',
      explodedBanner: '3D विस्फोटित असेंबली · सत्यापित ज्यामिति बनाम उदाहरणात्मक परतें',
      axialOffset: 'अक्षीय ऑफसेट',
      verifiedBadge: 'संदर्भ से सत्यापित',
      illustrativeBadge: 'उदाहरणात्मक असेंबली परत',
      assemblySeparation: 'असेंबली पृथक्करण',
      explodeLayers: 'परतें अलग करें',
      reformAssembly: 'असेंबली जोड़ें',
      syncToScroll: 'स्क्रॉल से सिंक करें',
      heatmapEmptyTitle: '3D विचलन हीटमैप के लिए कोई निरीक्षण चयनित नहीं है',
      heatmapEmptyDesc:
        'हार्डवेयर ज्यामिति पर फीचर विचलन मार्कर देखने के लिए एक निरीक्षण मामला चुनें।',
      heatmapHeader: '3D विचलन हीटमैप',
      heatmapPhysicalHoles: '18 भौतिक छेद · ',
      heatmapMarkersHint: 'निरीक्षण मार्कर · घुमाने के लिए खींचें',
      heatmapDeviatesUnk: 'विचलन / अज्ञात',
      heatmapDemoGeom: 'डेमो केस ज्यामिति',
      heatmapWebglFallback:
        '3D WebGL उपलब्ध नहीं है — मार्कर देखने के लिए बगल के ऑप्टिकल निरीक्षण कैनवास का उपयोग करें।',
    },
    alignmentDemo: {
      bannerLeft: 'CAD संरेखण अनुक्रम · वृत्ताकार 18-छेद फ्लैंज (डेमो)',
      bannerRight: 'चरण {current} / {total} · स्प्रिंग गतिकी',
      viewportHeader: 'ड्राइंग ↔ फ्लैंज संरेखण · 18 परिधीय छेद',
      footerLeft: 'रूपरेखा + छेद-जोड़ी + प्रक्षेप्य फिट',
      footerAligned: 'फीचर मार्कर संरेखित हैं',
      footerSolving: 'रूपांतरण गणना हो रही है...',
      stagePrefix: 'चरण',
      ofWord: '/',
      pause: 'रोकें',
      play: 'चलाएँ',
      disclaimer:
        'ड्राइंग पढ़ने, घुमाव/स्केल, मिरर जांच, कीस्टोन सुधार और फीचर स्नैप को दर्शाने वाला उदाहरणात्मक एनीमेशन।',
      stages: [
        {
          id: 'slide',
          title: '01. ड्राइंग रीड और साइड पहचान',
          detail: 'मानक बोर, बाहरी रिम, इंडेक्सिंग नॉच और 18 परिधीय छेद निर्देशांक पढ़ता है।',
        },
        {
          id: 'rotate-scale',
          title: '02. घुमाव और स्केल फिट',
          detail: 'बाहरी रिम और डेटम केंद्र को लॉक करने के लिए CAD आकृति को घुमाता और स्केल करता है।',
        },
        {
          id: 'mirror',
          title: '03. विपरीत-सतह मिरर जांच',
          detail: 'पलटे हुए शॉप-फ्लोर पुर्जों का पता लगाने के लिए मिरर दिशा (scaleX -1) जांचता है।',
        },
        {
          id: 'perspective',
          title: '04. परिप्रेक्ष्य सुधार',
          detail: 'छेद-जोड़ी और रिम फिट का उपयोग करके कैमरा झुकाव कीस्टोन को ठीक करता है।',
        },
        {
          id: 'snap',
          title: '05. फीचर ओवरले और मार्कर संरेखण',
          detail: 'हर भौतिक फीचर पर अपेक्षित CAD ड्राइंग वायरफ्रेम और डेटम मार्कर लॉक करता है।',
        },
      ],
    },
    scanDemo: {
      bannerLeft: 'स्कैन सिमुलेशन · वृत्ताकार 18-छेद फ्लैंज · उदाहरणात्मक डेमो डेटा',
      bannerRight: 'पॉइंट-टू-पॉइंट लेज़र प्रोब · 5 स्पष्ट स्थितियाँ',
      viewportHeader: 'मशीन-विज़न लेज़र स्वीप · सभी 5 स्पष्ट स्थितियाँ',
      replay: 'पुनः चलाएँ',
      footerLeft: 'रूपरेखा · छेद · नॉच · रिंग',
      footerRight: 'डेमो गार्ड-बैंड सिमुलेशन',
      readoutsHeader: 'फीचर निरीक्षण रीडआउट (डेमो)',
      checkedSuffix: 'जाँचे गए',
      simulatedVerdict: 'सिमुलेटेड निर्णय',
      targets: [
        { id: 'RIM', label: 'बाहरी सीमा + नॉच', dim: 'वृत्ताकार रिम + इंडेक्सिंग नॉच' },
        { id: 'BORE', label: 'केंद्रीय बोर', dim: 'थ्रू-बोर संकेंद्रित डेटम' },
        { id: 'H1-H6', label: 'समूह 1 छेद (H1–H6)', dim: 'बोल्ट-सर्कल पिच सत्यापित (डेमो)' },
        { id: 'H11', label: 'टैप्ड छेद H11 (नरम दीवार)', dim: 'नरम चैम्फर किनारा · अनिश्चितता बढ़ी' },
        { id: 'H14', label: 'छेद H14 (बड़ा आकार)', dim: 'डेमो विचलन सीमा से अधिक' },
        { id: 'H18', label: 'छेद H18 (छुपा हुआ)', dim: 'निर्देशांक पर नहीं मिला' },
        { id: 'RING-1', label: 'संकेंद्रित स्टेप्ड रिंग', dim: 'फ्लैंज शोल्डर के नीचे छुपा' },
      ],
    },
    statuses: {
      okLabel: 'सही',
      okDesc: 'फीचर मिला है, और आकार व स्थिति दोनों ± आयामी सहनशीलता के भीतर हैं।',
      detectedLabel: 'पाया गया',
      detectedDesc:
        'फीचर अपेक्षित स्थान पर मिला है, लेकिन ± सहनशीलता से बाहर है या पुष्टि के लिए सीमा के बहुत करीब है।',
      deviatesLabel: 'विचलन',
      deviatesDesc: 'फीचर मौजूद है, लेकिन स्थिति या आकार में पहचान सहनशीलता से अधिक विचलन है।',
      missingLabel: 'अनुपलब्ध',
      missingDesc: 'इंजीनियरिंग ड्राइंग में निर्धारित स्थान पर कुछ नहीं मिला।',
      notMeasuredLabel: 'मापा नहीं गया',
      notMeasuredDesc: 'ड्राइंग में सूचीबद्ध है, लेकिन टॉप-डाउन दृश्य से मापने योग्य नहीं है।',
    },
    verdicts: {
      perfect: 'पूर्णतः सही',
      notConfirmed: 'पुष्टि नहीं',
      mismatch: 'असंगति',
      unknownPart: 'अज्ञात पुर्जा',
      pending: 'लंबित',
    },
    modes: {
      drawingBased: 'ड्राइंग-आधारित',
      drawingFree: 'ड्राइंग-रहित',
    },
    shapes: {
      round: 'गोल',
      rectangular: 'आयताकार',
      polygon: 'बहुभुज',
      irregular: 'अनियमित',
      unknown: 'उपलब्ध नहीं',
    },
    auth: {
      loginTitle: 'निरीक्षण कार्यक्षेत्र में साइन इन करें',
      loginSubtitle: 'फ्रंटएंड डेमो लॉगिन — कोई वास्तविक पासवर्ड भेजा या संग्रहीत नहीं किया जाता।',
      signupTitle: 'डेमो गुणवत्ता टीम खाता बनाएँ',
      signupSubtitle: 'अपनी निरीक्षण टीम के लिए स्थानीय डेमो कार्यक्षेत्र सेट करें।',
      emailLabel: 'कार्य ईमेल',
      passwordLabel: 'पासवर्ड',
      confirmPasswordLabel: 'पासवर्ड की पुष्टि करें',
      fullNameLabel: 'पूरा नाम',
      companyNameLabel: 'कंपनी का नाम',
      rememberMe: 'डेमो सत्र याद रखें',
      forgotPassword: 'पासवर्ड भूल गए?',
      loginButton: 'लॉगिन',
      demoLoginButton: 'डेमो कार्यक्षेत्र में प्रवेश करें',
      createAccountButton: 'खाता बनाएँ',
      noAccount: 'नया कार्यक्षेत्र चाहिए?',
      hasAccount: 'पहले से खाता है?',
      termsText: 'मैं स्वीकार करता हूँ कि यह केवल एक फ्रंटएंड डेमो वातावरण है।',
      invalidEmailError: 'कृपया एक मान्य कार्य ईमेल पता दर्ज करें।',
      shortPasswordError: 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।',
      forgotDemoNotice:
        'डेमो वातावरण: नीचे त्वरित डेमो लॉगिन बटन या कोई भी 6+ अक्षरों का पासवर्ड उपयोग करें।',
      nameRequiredError: 'कृपया अपना पूरा नाम दर्ज करें।',
      companyRequiredError: 'कृपया अपनी कंपनी का नाम दर्ज करें।',
      passwordMismatchError: 'पासवर्ड मेल नहीं खाते।',
      acceptTermsError: 'कृपया फ्रंटएंड-केवल डेमो शर्तों को स्वीकार करें।',
      workspaceReadyTitle: 'डेमो कार्यक्षेत्र तैयार है',
      workspaceReadyDesc: 'स्थानीय सत्र कॉन्फ़िगर किया गया। कोई क्रेडेंशियल नहीं भेजा गया।',
      openDashboardBtn: 'निरीक्षण डैशबोर्ड खोलें',
    },
    dashboard: {
      eyebrowDemo: 'डेमो डेटा · स्थानीय प्रदाता रिकॉर्ड से गणना की गई',
      eyebrowEmpty: 'खाली डेटासेट पूर्वावलोकन · शून्य रिकॉर्ड लोड किए गए',
      welcomeTitle: 'गुणवत्ता निरीक्षण अवलोकन',
      signedInAs: 'लॉग इन उपयोगकर्ता:',
      previewEmptyBtn: 'खाली स्थिति देखें',
      restoreDemoBtn: 'डेमो डेटासेट पुनर्स्थापित करें',
      demoNotice: 'डेमो डेटा — केवल उदाहरणात्मक फ्रंटएंड सिमुलेशन',
      totalInspections: 'कुल निरीक्षण',
      perfectResults: 'पूर्णतः सही परिणाम',
      notConfirmedResults: 'पुष्टि नहीं परिणाम',
      mismatchResults: 'असंगति परिणाम',
      passRate: 'डेमो सत्यापन दर',
      kpiDemoRecords: 'डेमो डेटासेट रिकॉर्ड',
      kpiNoRecords: 'कोई रिकॉर्ड नहीं',
      kpiWithinTol: 'आयामी सहनशीलता के भीतर',
      kpiGuardBand: 'गार्ड-बैंड समीक्षा',
      kpiDeviatesMissing: 'विचलन / अनुपलब्ध',
      kpiComputed: 'उपलब्ध रिकॉर्ड से गणना की गई',
      kpiNotAvailable: 'उपलब्ध नहीं',
      emptyTitle: 'कोई निरीक्षण डेटा उपलब्ध नहीं है',
      emptyBody:
        'कार्यप्रवाह परिणाम देखने के लिए नया निरीक्षण में भाग की फ़ोटो कैप्चर करें और DXF या STEP फ़ाइल जोड़ें।',
      emptyCta: 'नया निरीक्षण शुरू करें',
      loadingLabel: 'डैशबोर्ड लोड हो रहा है',
      errorTitle: 'डैशबोर्ड डेटा लोड करने में असमर्थ',
      retryBtn: 'पुनः प्रयास करें',
      heatmapEyebrow: '3D विचलन हीटमैप',
      activeCasePrefix: 'सक्रिय मामला:',
      resultsBtn: 'परिणाम',
      opticalPreviewTitle: 'ऑप्टिकल निरीक्षण पूर्वावलोकन',
      opticalPreviewSubSuffix: 'जांचने के लिए मार्कर पर क्लिक करें',
      viewOriginal: 'मूल',
      viewAnnotated: 'एनोटेटेड',
      viewOverlay: 'ओवरले',
      toleranceAnalysisTitle: 'फीचर सहनशीलता विश्लेषण',
      measuredDevVs: 'मापा गया विचलन (mm) बनाम',
      limitSuffix: 'सीमा',
      uncalibratedScale: 'अमापित पैमाना',
      measuredCountSuffix: 'मापे गए',
      noMeasuredDeviations: 'इस मामले के लिए कोई संख्यात्मक विचलन दर्ज नहीं है।',
      deviationSeriesLabel: 'विचलन (mm)',
      qcBreakdownTitle: 'QC फीचर विवरण',
      totalCountSuffix: 'कुल',
      errorLogTitle: 'त्रुटि और असंगति लॉग',
      entriesSuffix: 'प्रविष्टियाँ',
      noErrorLog: 'लोड किए गए मामलों में कोई असंगति या चेतावनी दर्ज नहीं है।',
      startDrawingBased: 'नया ड्राइंग-आधारित निरीक्षण',
      startDrawingFree: 'नया ड्राइंग-रहित मापन',
      recentActivity: 'हाल की निरीक्षण गतिविधि',
      recentReports: 'हाल की नमूना रिपोर्ट्स',
      openHistoryAnalysis: 'इतिहास और विश्लेषण खोलें',
      openReports: 'रिपोर्ट्स खोलें',
      colInspectionId: 'निरीक्षण ID',
      colPart: 'पुर्जा',
      colDrawing: 'ड्राइंग',
      colMode: 'मोड',
      colFeatures: 'फीचर',
      colVerdict: 'निर्णय',
      colAction: 'कार्रवाई',
      okWord: 'सही',
      inspectBtn: 'जाँचें',
      drawingFreeBadge: 'ड्राइंग-रहित',
    },
    newInspection: {
      eyebrow: 'ड्राइंग-आधारित निरीक्षण · कैमरा कैप्चर और CAD कार्यप्रवाह',
      subtitle:
        'अपने कैमरे से टॉप-डाउन पुर्जा फ़्रेम कैप्चर करें, अलग 2D .dxf और 3D .step/.stp इंजीनियरिंग फ़ाइलें जोड़ें और निरीक्षण चलाएँ।',
      cameraSectionTitle: '1. कैमरा कैप्चर (पुर्जा फ़्रेम)',
      cameraSectionDesc: 'अपने स्टेशन कैमरे से सीधे लाइव टॉप-डाउन फ़ोटोग्राफ़ कैप्चर करें',
      cameraInputChip: 'कैमरा इनपुट',
      captureGuidanceDefault:
        'संदर्भ प्लेटन पर टॉप-डाउन पुर्जा फ़्रेम कैप्चर करने के लिए स्टेशन कैमरा सक्षम करें।',
      cameraUnavailableMsg:
        'इस वातावरण में लाइव ब्राउज़र कैमरा उपलब्ध नहीं है। आप अभी भी DXF/STEP फ़ाइलें जोड़कर डेमो परिणाम देख सकते हैं।',
      cameraDeniedMsg:
        'कैमरा एक्सेस उपलब्ध नहीं है। कैमरा अनुमति पुनः प्रयास करें या डेमो निरीक्षण मामला देखें।',
      enableCameraBtn: 'कैमरा सक्षम करें',
      startingCameraBtn: 'कैमरा शुरू हो रहा है...',
      stopCameraBtn: 'कैमरा रोकें',
      captureFrameBtn: 'निरीक्षण के लिए फ़्रेम कैप्चर करें',
      retakePhotoBtn: 'पुनः फ़ोटो लें',
      resetZoomBtn: 'ज़ूम रीसेट करें',
      removeBtn: 'हटाएँ',
      previewUnavailable: 'कैप्चर किया गया फ़्रेम पूर्वावलोकन उपलब्ध नहीं है',
      cadSectionTitle: '2. इंजीनियरिंग ड्राइंग और 3D CAD फ़ाइलें',
      cadSectionDesc:
        'अपनी 2D इंजीनियरिंग ड्राइंग (.dxf) और वैकल्पिक 3D CAD मॉडल (.step / .stp) अपलोड करें।',
      dxfLabel: '2D इंजीनियरिंग ड्राइंग (केवल .dxf)',
      uploadDxfBtn: 'DXF अपलोड करें',
      replaceDxfBtn: 'DXF बदलें',
      noDxfAttached: 'अभी तक कोई .dxf फ़ाइल संलग्न नहीं है।',
      stepLabel: '3D CAD मॉडल (केवल .step / .stp)',
      uploadStepBtn: 'STEP अपलोड करें',
      replaceStepBtn: 'STEP बदलें',
      optionalStepHint: 'वैकल्पिक 3D .step या .stp संदर्भ मॉडल।',
      demoFixtureLabel: 'डेमो परिणाम नमूना (उदाहरणात्मक सिमुलेशन के लिए)',
      simulateErrorToggle: 'अपलोड/प्रोसेसिंग विफल स्थिति का अनुकरण करें (पुनः प्रयास सत्यापन के लिए)',
      previewDemoResultsBtn: 'डेमो केस परिणाम देखें',
      errNoPhoto:
        'कैमरा कैप्चर का उपयोग करके पुर्जा फ़्रेम लें, या नीचे "डेमो केस परिणाम देखें" पर क्लिक करें।',
      errNoDxf:
        'ड्राइंग-आधारित निरीक्षण के लिए 2D इंजीनियरिंग ड्राइंग (.dxf) जोड़ें, या डेमो केस परिणाम देखें।',
      stageCapturedReady: 'कैप्चर की गई पुर्जा छवि निरीक्षण के लिए तैयार है',
      stageCadValidated: 'इंजीनियरिंग ड्राइंग / CAD फ़ाइल स्थानीय रूप से सत्यापित हो गई',
      stageStaging: 'कैप्चर किए गए फ़्रेम और CAD/DXF मेटाडेटा तैयार हो रहे हैं...',
      stageSimulatedError: 'सिमुलेटेड प्रोसेसिंग विफलता',
      simulatedErrorDetail:
        'इस फ्रंटएंड-केवल बिल्ड में बैकएंड निरीक्षण सेवा जुड़ी नहीं है। कैप्चर किया गया फ़्रेम और DXF/STEP फ़ाइलें सुरक्षित हैं।',
      stageWalkingThrough: 'फ्रंटएंड चरण वॉकथ्रू चल रहा है...',
      retryBtn: 'पुनः प्रयास करें',
    },
    process: {
      eyebrow: 'निरीक्षण चरण वॉकथ्रू · कोई बैकएंड निष्पादन नहीं',
      inputPrefix: 'इनपुट:',
      drawingPrefix: 'ड्राइंग:',
      notSelected: 'चयनित नहीं',
      previewErrorBtn: 'त्रुटि स्थिति देखें',
      clearErrorBtn: 'त्रुटि पूर्वावलोकन हटाएँ',
      interruptedTitle: 'प्रोसेसिंग बाधित (त्रुटि स्थिति पूर्वावलोकन)',
      interruptedBody:
        'इस फ्रंटएंड प्रोटोटाइप में बैकएंड सेवा उपलब्ध नहीं है। आपका फ़्रेम और DXF/STEP चयन सुरक्षित हैं।',
      retryWalkthroughBtn: 'वॉकथ्रू पुनः प्रयास करें',
      backToNewBtn: 'नया निरीक्षण पर वापस जाएँ',
      allStagesDone: 'सभी 6 निरीक्षण चरण दर्शाए गए',
      stageActivePrefix: 'चरण',
      ofWord: '/',
      completeBadge: 'पूर्ण',
      processingBadge: 'प्रोसेसिंग',
      statusDone: 'पूर्ण',
      statusActive: 'सक्रिय',
      statusQueued: 'कतार में',
      replayBtn: 'वॉकथ्रू पुनः चलाएँ',
      viewResultsBtn: 'निरीक्षण परिणाम देखें',
      steps: [
        {
          id: 1,
          title: '1. ड्राइंग पढ़ें',
          desc: 'मिलीमीटर में मानक फीचर निकालें और ज्यामितीय प्रमुखता के अनुसार क्रमबद्ध करें।',
        },
        {
          id: 2,
          title: '2. पुर्जा खोजें',
          desc: 'फ़ोटो में भौतिक पुर्जे की आकृति को विभाजित करें और पहचानें।',
        },
        {
          id: 3,
          title: '3. फोटो को ड्राइंग से मिलाएँ',
          desc: 'त्वरित आकार जांच के बाद चयनित ड्राइंग उम्मीदवारों की पूर्ण जांच करें।',
        },
        {
          id: 4,
          title: '4. ड्राइंग को फोटो से संरेखित करें',
          desc: 'घुमाव, स्केल, विपरीत-सतह मिररिंग और परिप्रेक्ष्य सुधार लागू करें।',
        },
        {
          id: 5,
          title: '5. हर फीचर की जांच करें',
          desc: 'अपेक्षित फीचर खोजें, वृत्त/चार-किनारे फिट करें और सहनशीलता व गार्ड बैंड जांचें।',
        },
        {
          id: 6,
          title: '6. आउटपुट जनरेट करें',
          desc: 'एनोटेटेड निरीक्षण छवि, CSV, JSON और सत्यापन सारांश तैयार करें।',
        },
      ],
    },
    results: {
      demoDataResult: 'डेमो डेटा परिणाम',
      inspectionResult: 'निरीक्षण परिणाम',
      featuresInPayload: 'फीचर पेलोड में',
      stateActive: 'स्थिति: सक्रिय',
      statePartial: 'स्थिति: आंशिक डेटा',
      stateLoading: 'स्थिति: लोडिंग',
      stateProcessing: 'स्थिति: प्रोसेसिंग',
      stateError: 'स्थिति: त्रुटि',
      returnToActiveBtn: 'सक्रिय परिणामों पर लौटें',
      loadingPayloadTitle: 'निरीक्षण परिणाम पेलोड लोड हो रहा है...',
      processingJobTitle: 'निरीक्षण कार्य अभी भी प्रोसेस हो रहा है...',
      waitingPayloadDesc:
        'फीचर माप और एनोटेटेड छवि संपत्तियों की प्रतीक्षा की जा रही है।',
      errorRetrievalTitle: 'निरीक्षण परिणाम प्राप्त करने में विफल',
      errorRetrievalDesc:
        'सेवा से पूर्ण निरीक्षण परिणाम प्राप्त करने में असमर्थ। पुनः प्रयास करें या मामला बदलें।',
      noCaseTitle: 'कोई निरीक्षण मामला चयनित नहीं है',
      noCaseDesc:
        'फीचर माप और विचलन देखने के लिए नया निरीक्षण चलाएँ या डेमो डेटासेट पुनर्स्थापित करें।',
      openReportBtn: 'रिपोर्ट खोलें',
      drawingMatch: 'ड्राइंग मिलान',
      noneDrawingFree: 'कोई नहीं (ड्राइंग-रहित)',
      partShapeClass: 'पुर्जे का आकार वर्ग',
      dimensionalTol: 'आयामी सहनशीलता',
      photoUncertainty: 'फोटो अनिश्चितता',
      alignmentFit: 'संरेखण फिट',
      outlineSuffix: 'रूपरेखा',
      pixelScale: 'पिक्सेल पैमाना',
      tabOriginal: 'मूल फ़ोटो',
      tabAnnotated: 'एनोटेटेड निरीक्षण',
      tabOverlay: 'ड्राइंग ओवरले',
      clickMarkerHint: 'हाइलाइट करने के लिए किसी भी मार्कर या तालिका पंक्ति पर क्लिक करें',
      selectedFeaturePrefix: 'चयनित फीचर',
      nominal: 'मानक',
      measured: 'मापा गया',
      guardBandUncertainty: 'गार्ड-बैंड अनिश्चितता',
      detectionThresholds: 'पहचान सीमाएँ',
      positionLabel: 'स्थिति:',
      noFeatureSelected: 'कोई फीचर चयनित नहीं है।',
      warningsTitle: 'निरीक्षण चेतावनियाँ और अज्ञात फीचर',
      unknownFeaturePrefix: 'अज्ञात फीचर',
      sizeLabel: 'आकार:',
      atLabel: 'स्थान:',
      unknownPos: 'अज्ञात स्थिति',
      skippedTitle: 'इस पुर्जे के आकार के लिए छोड़ा गया',
      tableTitle: 'फीचर-दर-फीचर माप तालिका',
      shownSuffix: 'प्रदर्शित',
      tableSubtitle:
        'परिवर्तनीय फीचर संख्या का समर्थन करता है। किसी पंक्ति को चुनने पर उसका ओवरले मार्कर हाइलाइट होता है।',
      colFeature: 'फीचर',
      colNominal: 'मानक',
      colMeasured: 'मापा गया',
      colDeviation: 'विचलन',
      colDimTol: 'आयामी सह.',
      colPosition: 'स्थिति',
      colMethod: 'विधि',
      colStatus: 'स्थिति',
      noFeaturesMatch: 'आपके वर्तमान फ़िल्टर से कोई फीचर मेल नहीं खाता।',
      estSuffix: '(अनुमानित)',
      chartTitle: 'मापा गया फीचर विचलन बनाम आयामी सहनशीलता',
      chartSubtitlePrefix: 'डैश रेखाएँ आयामी सहनशीलता सीमा दर्शाती हैं:',
      chartNoTol: 'आयामी सहनशीलता सीमा उपलब्ध नहीं है।',
      chartNoDeviations: 'इस मामले में कोई संख्यात्मक विचलन नहीं हैं।',
      guideTitle: 'सहनशीलता और गार्ड-बैंड मार्गदर्शिका',
      compactBtn: 'संक्षिप्त',
      expandDetailsBtn: 'विवरण फैलाएँ',
      guideP1: 'आयामी सहनशीलता (tolerance.default_mm / --tol) जांचती है कि फीचर ड्राइंग आकार और दूरी सीमाओं में है या नहीं।',
      guideP2: 'पहचान सहनशीलता (pos max(1.0 mm, ½ size), size max(1.5 mm, ½ size)) तय करती है कि कोई उम्मीदवार अपेक्षित फीचर से मेल खाता है या नहीं।',
      guideP3: 'जब विचलन अनिश्चितता सीमा में आता है या नरम छेद दीवार व्यास अनिश्चितता बढ़ाती है, तो अनुमान के बजाय पाया गया और निर्णय पुष्टि नहीं दिया जाता है।',
    },
    history: {
      eyebrow: 'एकीकृत ऑडिट लॉग · गणनात्मक विश्लेषण · निर्यात योग्य रिपोर्ट्स',
      tabHistory: 'इतिहास और विवरण',
      tabAnalysis: 'विश्लेषण',
      tabReports: 'रिपोर्ट्स और निर्यात',
      emptyTitle: 'कोई निरीक्षण इतिहास उपलब्ध नहीं है',
      emptyBody:
        'निरीक्षण उपलब्ध होने पर पूर्ण निरीक्षण रिकॉर्ड, सहनशीलता रुझान और डाउनलोड करने योग्य CSV/JSON रिपोर्ट यहाँ दिखाई देंगी।',
      searchPlaceholder: 'निरीक्षण ID, पुर्जे का नाम, ड्राइंग खोजें...',
      allVerdicts: 'सभी निर्णय',
      allModes: 'सभी मोड',
      noMatchingRecords: 'आपके वर्तमान फ़िल्टर से कोई निरीक्षण रिकॉर्ड मेल नहीं खाता।',
      colIdTime: 'ID और समय',
      colPart: 'पुर्जा',
      colDrawing: 'ड्राइंग',
      colFeatures: 'फीचर',
      colVerdict: 'निर्णय',
      selectedCasePrefix: 'चयनित मामला विवरण',
      noSummary: 'कोई सारांश टिप्पणी उपलब्ध नहीं है।',
      rotation: 'घुमाव',
      scale: 'स्केल',
      outlineFit: 'रूपरेखा फिट',
      openFullResults: 'पूर्ण परिणाम खोलें',
      openReport: 'रिपोर्ट खोलें',
      volChartTitle: 'दिनांक और निर्णय के अनुसार निरीक्षण मात्रा',
      volChartSub: 'उपलब्ध निरीक्षण इतिहास रिकॉर्ड से सख्ती से गणना की गई',
      distChartTitle: 'समग्र निर्णय वितरण',
      recordsInDataset: 'सक्रिय डेटासेट में कुल रिकॉर्ड',
      statusDistTitle: 'फीचर स्थिति वितरण (सभी लोड किए गए मामले)',
      aggregatedPrefix: 'कुल',
      aggregatedSuffix: 'निरीक्षण मामलों से एकत्रित',
      featuresSeries: 'फीचर',
      devDistTitle: 'आयामी विचलन वितरण (mm)',
      devDistSub: 'मूल्यांकित फीचर में मापे गए आयामी अंतर का प्रसार',
      noNumericDev: 'कोई संख्यात्मक फीचर विचलन उपलब्ध नहीं हैं।',
      reportCaseLabel: 'रिपोर्ट मामला:',
      noReportArtifacts: 'वर्तमान चयन के लिए रिपोर्ट कलाकृतियाँ उपलब्ध नहीं हैं।',
      demoReportSummary: 'डेमो रिपोर्ट सारांश',
      inspectionReport: 'निरीक्षण रिपोर्ट',
      drawingLabel: 'ड्राइंग:',
      timestampLabel: 'समय:',
      modeLabel: 'मोड:',
      summaryAssessment: 'सारांश मूल्यांकन',
      baseUncertainty: 'आधार अनिश्चितता',
      evaluatedFeatures: 'मूल्यांकित फीचर',
    },
    camera: {
      eyebrow: 'कैमरा तैयारी पूर्वावलोकन · सिमुलेशन',
      optimalBtn: 'सिमुलेटेड इष्टतम फ़्रेम',
      tiltedBtn: 'सिमुलेटेड झुका फ़्रेम',
      frameCaptured: 'सिमुलेटेड फ़्रेम कैप्चर किया गया',
      livePreview: 'सिमुलेटेड लाइव पूर्वावलोकन · A4 (210 × 297 mm)',
      tiltPrefix: 'झुकाव',
      kstPrefix: 'KST',
      refFrameBadge: 'A4 संदर्भ फ़्रेम (210 × 297 mm)',
      manualCaptureNote: 'मैनुअल कैप्चर और रीटेक केवल स्थानीय पूर्वावलोकन स्थिति पर काम करते हैं।',
      retakeBtn: 'पुनः लें',
      sendToPipelineBtn: 'पाइपलाइन में भेजें',
      manualCaptureBtn: 'मैनुअल कैप्चर (सिमुलेटेड)',
      checksTitle: 'सिमुलेटेड फ़्रेम तैयारी जांच',
      passSuffix: 'उत्तीर्ण',
      guidanceTitle: 'दस्तावेज़ित कैप्चर मार्गदर्शन',
      guidanceBullets: [
        'A4 संदर्भ फ़्रेम (210 × 297 mm) को छोटे स्पष्ट मार्जिन के साथ पूरी तरह दृश्यमान रखें।',
        'कैमरा सीधा रखें; लक्षित झुकाव अधिकतम 2° है।',
        'विपरीत दिशा का कीस्टोन अंतर अधिकतम 2.5% रखें।',
        'फ़्रेम को दृश्य के कम से कम 12% भाग को घेरना चाहिए और कम से कम 2 px/mm देना चाहिए।',
        'छेद की दीवारों को स्पष्ट रखने के लिए बिना तेज़ चमक के समान प्रकाश सुनिश्चित करें।',
      ],
      checks: [
        { id: 'frame-found', label: 'A4 संदर्भ फ़्रेम मिला', target: '210 × 297 mm बॉर्डर', okValue: 'पाया गया', warnValue: 'आंशिक' },
        { id: 'four-edges', label: 'सभी चार किनारे', target: '4/4 किनारे बंद', okValue: '4 / 4 स्पष्ट', warnValue: '3 / 4 ढके' },
        { id: 'fully-visible', label: 'पूर्ण दृश्य मार्जिन', target: 'A4 के चारों ओर मार्जिन', okValue: 'मार्जिन के भीतर', warnValue: 'कटा किनारा' },
        { id: 'aspect', label: 'A4 अनुपात जांच', target: '1 : 1.414 अनुपात', okValue: '1.412 (सही)', warnValue: '1.338 (तिरछा)' },
        { id: 'tilt', label: 'कैमरा कोण / झुकाव', target: '≤ 2.0° लक्ष्य', okValue: '0.8° (सीधा)', warnValue: '4.6° (अधिक झुका)' },
        { id: 'perspective', label: 'परिप्रेक्ष्य / कीस्टोन', target: '≤ 2.5% अंतर', okValue: '1.1% अंतर', warnValue: '5.8% अंतर' },
        { id: 'frame-size', label: 'संदर्भ फ़्रेम आकार', target: '≥ 12% दृश्य · ≥ 2 px/mm', okValue: '38% · 4.2 px/mm', warnValue: '32% · 2.4 px/mm' },
        { id: 'lighting', label: 'समान प्रकाश व्यवस्था', target: 'कम चमक अंतर', okValue: 'समान', warnValue: 'किनारे की चमक' },
        { id: 'steady', label: 'स्थिर-फ़्रेम लॉक', target: 'मल्टी-फ़्रेम स्थिरता', okValue: '3 / 3 स्थिर', warnValue: 'गति बहाव' },
        { id: 'sharpness', label: 'फोकस स्पष्टता', target: 'तीक्ष्ण छेद दीवारें', okValue: 'तीक्ष्ण', warnValue: 'नरम किनारे' },
      ],
    },
    settings: {
      eyebrow: 'कार्यक्षेत्र प्राथमिकताएँ · औद्योगिक सटीकता',
      savedNotice: 'कार्यक्षेत्र प्रोफ़ाइल प्राथमिकताएँ स्थानीय रूप से अपडेट की गईं।',
      profileSectionTitle: 'निरीक्षक प्रोफ़ाइल और कंपनी विवरण',
      inspectorNameLabel: 'निरीक्षक का नाम (डेमो)',
      companyNameLabel: 'कंपनी का नाम (संपादन योग्य डेमो)',
      workEmailLabel: 'कार्य ईमेल (डेमो)',
      interfaceLangLabel: 'इंटरफ़ेस भाषा',
      notifTitle: 'अधिसूचना प्राथमिकताएँ (स्थानीय UI)',
      notifMismatch: 'असंगति निरीक्षण निर्णयों को हाइलाइट करें',
      notifGuardBand: 'गार्ड-बैंड पुष्टि नहीं सूचनाएँ दिखाएँ',
      notifSoftWall: 'नरम छेद दीवार अनिश्चितता सलाह दिखाएँ',
      notifDailyDigest: 'दैनिक बैच सारांश अनुस्मारक शामिल करें (डेमो)',
      displayTitle: 'प्रदर्शन और डेटासेट प्राथमिकताएँ',
      showFeatureIds: 'एनोटेटेड ओवरले पर फीचर ID दिखाएँ',
      reduceMotion: '3D गति तीव्रता कम करें',
      previewEmptyDataset: 'खाली डेटासेट स्थिति पूर्वावलोकन करें (डेमो रिकॉर्ड छिपाएँ)',
      themeNote:
        'थीम: लैंडिंग साइट और निरीक्षण कार्यक्षेत्र में Industrial Precision Light, तथा 3D, ऑप्टिकल और कैमरा व्यूपोर्ट के लिए डार्क मेट्रोलॉजी फ़्रेम।',
      aboutTitle: 'PRODUCT QUALITY CHECK के बारे में',
      aboutBody:
        'PRODUCT QUALITY CHECK टॉप-डाउन कैमरा फ़्रेम का उपयोग करके इंजीनियरिंग ड्राइंग के विरुद्ध मशीनी और शीट-मेटल हार्डवेयर की जांच करता है; मानक आयाम, स्थिति संरेखण, गार्ड-बैंड अनिश्चितता और नरम छेद दीवारों का सत्यापन करता है।',
    },
    canvasOverlay: {
      originalPhoto: 'मूल फ़ोटोग्राफ़',
      annotatedInspection: 'एनोटेटेड निरीक्षण',
      alignedOverlay: 'संरेखित ड्राइंग ओवरले',
      demoSuffix: ' (डेमो)',
      scaleRef: '0 — 20 mm पैमाना संदर्भ',
      pxScaleNa: 'px पैमाना उपलब्ध नहीं',
      uncertaintyNa: 'अनिश्चितता उपलब्ध नहीं',
      unknownTag: 'अज्ञात',
    },
    inspection: {
      newTitle: 'नया निरीक्षण',
      cameraTitle: 'कैमरा कैप्चर मार्गदर्शन',
      processTitle: 'छह-चरणीय निरीक्षण पाइपलाइन',
      resultsTitle: 'निरीक्षण परिणाम और फीचर सत्यापन',
      partsTitle: 'पुर्जे और ड्राइंग',
      libraryTitle: 'पुर्जे और ड्राइंग',
      historyReportsTitle: 'इतिहास और रिपोर्ट्स',
      historyTitle: 'इतिहास और रिपोर्ट्स',
      analysisTitle: 'विश्लेषण',
      reportsTitle: 'रिपोर्ट्स',
      settingsTitle: 'सेटिंग्स',
      runSimulation: 'निरीक्षण पूर्वावलोकन चलाएँ (डेमो)',
      exportCsv: 'CSV निर्यात करें',
      exportJson: 'JSON निर्यात करें',
      printReport: 'सारांश प्रिंट करें',
    },
    common: {
      demoTag: 'डेमो डेटा',
      searchPlaceholder: 'पुर्जा, ड्राइंग ID या फीचर खोजें...',
      allStatuses: 'सभी स्थितियाँ',
      save: 'परिवर्तन सहेजें',
      cancel: 'रद्द करें',
      reset: 'रीसेट',
    },
  },
};
