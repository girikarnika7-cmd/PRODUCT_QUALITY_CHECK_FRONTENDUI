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
  };
  sidebar: {
    overview: string;
    newInspection: string;
    cameraInspection: string;
    drawingLibrary: string;
    inspectionHistory: string;
    analysis: string;
    reports: string;
    settings: string;
    publicSite: string;
    logout: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
  };
  landing: {
    challengeTitle: string;
    challengeBody: string;
    modesTitle: string;
    drawingBasedTitle: string;
    drawingBasedDesc: string;
    drawingFreeTitle: string;
    drawingFreeDesc: string;
    explodedTitle: string;
    explodedSubtitle: string;
    alignmentTitle: string;
    alignmentSubtitle: string;
    scanTitle: string;
    scanSubtitle: string;
    pipelineTitle: string;
    featureDetectionTitle: string;
    statusesTitle: string;
    toleranceTitle: string;
    reportsTitle: string;
    finalCtaTitle: string;
    finalCtaButton: string;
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
  };
  dashboard: {
    welcomeTitle: string;
    demoNotice: string;
    totalInspections: string;
    perfectResults: string;
    notConfirmedResults: string;
    mismatchResults: string;
    passRate: string;
    startDrawingBased: string;
    startDrawingFree: string;
    recentActivity: string;
    recentReports: string;
  };
  inspection: {
    newTitle: string;
    cameraTitle: string;
    processTitle: string;
    resultsTitle: string;
    libraryTitle: string;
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
    },
    sidebar: {
      overview: 'Overview',
      newInspection: 'New Inspection',
      cameraInspection: 'Camera Inspection',
      drawingLibrary: 'Drawing Library',
      inspectionHistory: 'Inspection History',
      analysis: 'Analysis',
      reports: 'Reports',
      settings: 'Settings',
      publicSite: 'Public Website',
      logout: 'Exit Demo Session',
    },
    hero: {
      headline: 'Precision You Can See. Quality You Can Trust.',
      subheadline:
        'Verify machined and sheet-metal parts against engineering drawings from ordinary top-down photographs—with dimensional tolerance checks, guard-band uncertainty, and complete reporting.',
      primaryCta: 'Start Inspection',
      secondaryCta: 'Explore the Technology',
    },
    landing: {
      challengeTitle: 'Why Manual Part Verification Falls Behind',
      challengeBody:
        'Measuring every bore, bolt circle, notch, and window with calipers across high-mix batches is slow, repetitive, and difficult to standardise across shifts. Top-down machine vision turns an ordinary shop-floor photograph into a repeatable dimensional check.',
      modesTitle: 'Two Inspection Modes Built for Real Shop Floors',
      drawingBasedTitle: 'Drawing-Based Inspection',
      drawingBasedDesc:
        'Matches the photographed part against your engineering drawing library, aligns orientation and perspective, and verifies every feature against ± dimensional tolerance.',
      drawingFreeTitle: 'Drawing-Free Measurement',
      drawingFreeDesc:
        'Measures visible outlines, holes, notches, and openings without a drawing—reporting in pixels, or estimated mm from one known reference dimension.',
      explodedTitle: '3D Hardware Architecture Explorer',
      explodedSubtitle:
        'Scroll through the precision flange assembly to inspect how outer rims, central bores, bolt circles, counterbores, and indexing notches separate for multi-feature verification.',
      alignmentTitle: 'Drawing-to-Photo Alignment',
      alignmentSubtitle:
        'Watch how an engineering drawing rotates, scales, mirrors for opposite faces, and applies perspective correction before snapping feature markers onto the physical part.',
      scanTitle: 'Machine-Vision Feature Scanning',
      scanSubtitle:
        'A top-down sweep illuminates part boundaries, fits circles and four-edge lines, evaluates guard-band uncertainty, and assigns verified feature statuses.',
      pipelineTitle: 'Six-Stage Inspection Pipeline',
      featureDetectionTitle: 'Comprehensive Feature Detection',
      statusesTitle: 'Five Explicit Inspection Statuses',
      toleranceTitle: 'Tolerance, Guard Band & Uncertainty Confidence',
      reportsTitle: 'Traceable Engineering Outputs',
      finalCtaTitle: 'Bring Precision Into Every Inspection.',
      finalCtaButton: 'Open Inspection Workspace',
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
    },
    dashboard: {
      welcomeTitle: 'Quality Inspection Overview',
      demoNotice: 'Demo data — illustrative frontend simulation only',
      totalInspections: 'Total Inspections',
      perfectResults: 'PERFECT Results',
      notConfirmedResults: 'NOT CONFIRMED Results',
      mismatchResults: 'MISMATCH Results',
      passRate: 'Demo Verification Rate',
      startDrawingBased: 'New Drawing-Based Inspection',
      startDrawingFree: 'New Drawing-Free Measurement',
      recentActivity: 'Recent Inspection Activity',
      recentReports: 'Recent Sample Reports',
    },
    inspection: {
      newTitle: 'New Part Inspection',
      cameraTitle: 'Camera Capture Guidance (Simulated)',
      processTitle: 'Six-Stage Inspection Pipeline',
      resultsTitle: 'Inspection Results & Feature Verification',
      libraryTitle: 'Engineering Drawing Library',
      historyTitle: 'Inspection History',
      analysisTitle: 'Sample Quality Analytics',
      reportsTitle: 'Inspection Report Centre',
      settingsTitle: 'Workspace Settings',
      runSimulation: 'Run Inspection Simulation',
      exportCsv: 'Export CSV (Demo)',
      exportJson: 'Export JSON (Demo)',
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
    },
    sidebar: {
      overview: 'ಅವಲೋಕನ',
      newInspection: 'ಹೊಸ ತಪಾಸಣೆ',
      cameraInspection: 'ಕ್ಯಾಮೆರಾ ತಪಾಸಣೆ',
      drawingLibrary: 'ಡ್ರಾಯಿಂಗ್ ಲೈಬ್ರರಿ',
      inspectionHistory: 'ತಪಾಸಣೆ ಇತಿಹಾಸ',
      analysis: 'ವಿಶ್ಲೇಷಣೆ',
      reports: 'ವರದಿಗಳು',
      settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
      publicSite: 'ಸಾರ್ವಜನಿಕ ವೆಬ್‌ಸೈಟ್',
      logout: 'ಡೆಮೊ ಸೆಷನ್ ನಿರ್ಗಮಿಸಿ',
    },
    hero: {
      headline: 'ಕಾಣುವ ನಿಖರತೆ. ನಂಬಬಹುದಾದ ಗುಣಮಟ್ಟ.',
      subheadline:
        'ಸಾಮಾನ್ಯ ಮೇಲ್ಭಾಗದ ಛಾಯಾಚಿತ್ರಗಳನ್ನು ಬಳಸಿ ಯಂತ್ರ ಭಾಗಗಳನ್ನು ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್‌ಗಳೊಂದಿಗೆ ಹೋಲಿಸಿ—ಆಯಾಮ ಸಹಿಷ್ಣುತೆ ಮತ್ತು ಅನಿಶ್ಚಿತತೆ ಪರಿಶೀಲನೆಯೊಂದಿಗೆ.',
      primaryCta: 'ತಪಾಸಣೆ ಪ್ರಾರಂಭಿಸಿ',
      secondaryCta: 'ತಂತ್ರಜ್ಞಾನವನ್ನು ಅನ್ವೇಷಿಸಿ',
    },
    landing: {
      challengeTitle: 'ಕೈಯಾರೆ ಭಾಗ ಪರಿಶೀಲನೆ ಏಕೆ ನಿಧಾನವಾಗುತ್ತದೆ',
      challengeBody:
        'ಪ್ರತಿ ಬೋರ್, ಬೋಲ್ಟ್ ವೃತ್ತ, ನಾಚ್ ಮತ್ತು ಕಿಟಕಿಯನ್ನು ಕ್ಯಾಲಿಪರ್‌ಗಳಿಂದ ಅಳೆಯುವುದು ನಿಧಾನ ಮತ್ತು ಪುನರಾವರ್ತಿತ ಕೆಲಸವಾಗಿದೆ. ಮೇಲ್ಭಾಗದ ದೃಷ್ಟಿ ತಪಾಸಣೆಯು ಸರಳ ಫೋಟೋವನ್ನು ಸ್ಥಿರವಾದ ಆಯಾಮ ಪರಿಶೀಲನೆಯನ್ನಾಗಿ ಬದಲಾಯಿಸುತ್ತದೆ.',
      modesTitle: 'ನೈಜ ಕಾರ್ಯಾಗಾರಗಳಿಗಾಗಿ ಎರಡು ತಪಾಸಣೆ ವಿಧಾನಗಳು',
      drawingBasedTitle: 'ಡ್ರಾಯಿಂಗ್ ಆಧಾರಿತ ತಪಾಸಣೆ',
      drawingBasedDesc:
        'ಛಾಯಾಚಿತ್ರದಲ್ಲಿನ ಭಾಗವನ್ನು ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್‌ಗೆ ಹೊಂದಿಸಿ, ತಿರುಗುವಿಕೆ ಮತ್ತು ದೃಷ್ಟಿಕೋನವನ್ನು ಸರಿಪಡಿಸಿ ಪ್ರತಿ ವೈಶಿಷ್ಟ್ಯವನ್ನು ± ಸಹಿಷ್ಣುತೆಗೆ ಪರಿಶೀಲಿಸುತ್ತದೆ.',
      drawingFreeTitle: 'ಡ್ರಾಯಿಂಗ್-ರಹಿತ ಅಳತೆ',
      drawingFreeDesc:
        'ಡ್ರಾಯಿಂಗ್ ಇಲ್ಲದೆಯೇ ಗೋಚರಿಸುವ ರಂಧ್ರಗಳು, ಬಾಹ್ಯರೇಖೆಗಳು ಮತ್ತು ತೆರೆಯುವಿಕೆಗಳನ್ನು ಪಿಕ್ಸೆಲ್‌ಗಳಲ್ಲಿ ಅಥವಾ ತಿಳಿದಿರುವ ಉಲ್ಲೇಖ ಅಳತೆಯಿಂದ mm ನಲ್ಲಿ ಅಳೆಯುತ್ತದೆ.',
      explodedTitle: '3D ಹಾರ್ಡ್‌ವೇರ್ ರಚನೆ ಅನ್ವೇಷಕ',
      explodedSubtitle:
        'ಹೊರಗಿನ ಅಂಚು, ಮಧ್ಯದ ಬೋರ್, ಬೋಲ್ಟ್ ವೃತ್ತ ಮತ್ತು ನಾಚ್‌ಗಳು ಹೇಗೆ ಬೇರ್ಪಡುತ್ತವೆ ಎಂಬುದನ್ನು ಸ್ಕ್ರಾಲ್ ಮೂಲಕ ನೋಡಿ.',
      alignmentTitle: 'ಡ್ರಾಯಿಂಗ್‌ನಿಂದ ಫೋಟೋಗೆ ಹೊಂದಾಣಿಕೆ',
      alignmentSubtitle:
        'ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್ ತಿರುಗಿ, ಪ್ರಮಾಣಿತವಾಗಿ, ಪ್ರತಿಬಿಂಬಿಸಿ ಮತ್ತು ದೃಷ್ಟಿಕೋನ ಸರಿಪಡಿಸಿ ಭಾಗದ ಮೇಲೆ ಹೇಗೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ ಎಂಬುದನ್ನು ನೋಡಿ.',
      scanTitle: 'ಯಂತ್ರ ದೃಷ್ಟಿ ವೈಶಿಷ್ಟ್ಯ ಸ್ಕ್ಯಾನಿಂಗ್',
      scanSubtitle:
        'ಸ್ಕ್ಯಾನಿಂಗ್ ರೇಖೆಯು ಭಾಗದ ಅಂಚುಗಳನ್ನು ಗುರುತಿಸಿ, ವೃತ್ತ ಮತ್ತು ರೇಖೆಗಳನ್ನು ಅಳೆದು, ಸ್ಥಿತಿಗಳನ್ನು ನೀಡುತ್ತದೆ.',
      pipelineTitle: 'ಆರು-ಹಂತದ ತಪಾಸಣೆ ಪ್ರಕ್ರಿಯೆ',
      featureDetectionTitle: 'ಸಂಪೂರ್ಣ ವೈಶಿಷ್ಟ್ಯ ಪತ್ತೆ',
      statusesTitle: 'ಐದು ಸ್ಪಷ್ಟ ತಪಾಸಣೆ ಸ್ಥಿತಿಗಳು',
      toleranceTitle: 'ಸಹಿಷ್ಣುತೆ, ಗಾರ್ಡ್ ಬ್ಯಾಂಡ್ ಮತ್ತು ಅನಿಶ್ಚಿತತೆ ವಿಶ್ವಾಸ',
      reportsTitle: 'ಪತ್ತೆಹಚ್ಚಬಹುದಾದ ಎಂಜಿನಿಯರಿಂಗ್ ವರದಿಗಳು',
      finalCtaTitle: 'ಪ್ರತಿ ತಪಾಸಣೆಗೂ ನಿಖರತೆಯನ್ನು ತನ್ನಿ.',
      finalCtaButton: 'ತಪಾಸಣೆ ಕಾರ್ಯಕ್ಷೇತ್ರ ತೆರೆಯಿರಿ',
    },
    statuses: {
      okLabel: 'OK',
      okDesc: 'ವೈಶಿಷ್ಟ್ಯ ಕಂಡುಬಂದಿದೆ ಮತ್ತು ಗಾತ್ರ ಹಾಗೂ ಸ್ಥಾನವು ± ಆಯಾಮ ಸಹಿಷ್ಣುತೆಯ ಒಳಗಿದೆ.',
      detectedLabel: 'DETECTED',
      detectedDesc:
        'ವೈಶಿಷ್ಟ್ಯವು ನಿರೀಕ್ಷಿತ ಸ್ಥಳದಲ್ಲಿ ಕಂಡುಬಂದಿದೆ, ಆದರೆ ಸಹಿಷ್ಣುತೆಯ ಮಿತಿಯ ಹೊರಗಿದೆ ಅಥವಾ ಈ ಫೋಟೋದಿಂದ ಖಚಿತಪಡಿಸಲು ಮಿತಿಗೆ ತುಂಬಾ ಹತ್ತಿರದಲ್ಲಿದೆ.',
      deviatesLabel: 'DEVIATES',
      deviatesDesc: 'ವೈಶಿಷ್ಟ್ಯವು ಇದ್ದರೂ, ಪತ್ತೆ ಸಹಿಷ್ಣುತೆಗಿಂತ ಹೆಚ್ಚು ಸ್ಥಾನ ಅಥವಾ ಗಾತ್ರ ವ್ಯತ್ಯಾಸ ಹೊಂದಿದೆ.',
      missingLabel: 'MISSING',
      missingDesc: 'ಡ್ರಾಯಿಂಗ್‌ನಲ್ಲಿ ನಿರೀಕ್ಷಿತ ಸ್ಥಳದಲ್ಲಿ ಯಾವುದೇ ವೈಶಿಷ್ಟ್ಯ ಕಂಡುಬಂದಿಲ್ಲ.',
      notMeasuredLabel: 'NOT MEASURED',
      notMeasuredDesc: 'ಡ್ರಾಯಿಂಗ್‌ನಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡಲಾಗಿದೆ, ಆದರೆ ಮೇಲ್ಭಾಗದ ನೋಟದಿಂದ ಅಳೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    },
    verdicts: {
      perfect: 'PERFECT',
      notConfirmed: 'NOT CONFIRMED',
      mismatch: 'MISMATCH',
      unknownPart: 'UNKNOWN PART',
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
    },
    dashboard: {
      welcomeTitle: 'ಗುಣಮಟ್ಟ ತಪಾಸಣೆ ಅವಲೋಕನ',
      demoNotice: 'ಡೆಮೊ ಡೇಟಾ — ವಿವರಣಾತ್ಮಕ ಫ್ರಂಟ್‌ಎಂಡ್ ಸಿಮ್ಯುಲೇಶನ್ ಮಾತ್ರ',
      totalInspections: 'ಒಟ್ಟು ತಪಾಸಣೆಗಳು',
      perfectResults: 'PERFECT ಫಲಿತಾಂಶಗಳು',
      notConfirmedResults: 'NOT CONFIRMED ಫಲಿತಾಂಶಗಳು',
      mismatchResults: 'MISMATCH ಫಲಿತಾಂಶಗಳು',
      passRate: 'ಡೆಮೊ ದೃಢೀಕರಣ ದರ',
      startDrawingBased: 'ಹೊಸ ಡ್ರಾಯಿಂಗ್ ಆಧಾರಿತ ತಪಾಸಣೆ',
      startDrawingFree: 'ಹೊಸ ಡ್ರಾಯಿಂಗ್-ರಹಿತ ಅಳತೆ',
      recentActivity: 'ಇತ್ತೀಚಿನ ತಪಾಸಣೆ ಚಟುವಟಿಕೆ',
      recentReports: 'ಇತ್ತೀಚಿನ ಮಾದರಿ ವರದಿಗಳು',
    },
    inspection: {
      newTitle: 'ಹೊಸ ಭಾಗ ತಪಾಸಣೆ',
      cameraTitle: 'ಕ್ಯಾಮೆರಾ ಸೆರೆಹಿಡಿಯುವ ಮಾರ್ಗದರ್ಶನ (ಸಿಮ್ಯುಲೇಟೆಡ್)',
      processTitle: 'ಆರು-ಹಂತದ ತಪಾಸಣೆ ಪೈಪ್‌ಲೈನ್',
      resultsTitle: 'ತಪಾಸಣೆ ಫಲಿತಾಂಶಗಳು ಮತ್ತು ವೈಶಿಷ್ಟ್ಯ ಪರಿಶೀಲನೆ',
      libraryTitle: 'ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್ ಲೈಬ್ರರಿ',
      historyTitle: 'ತಪಾಸಣೆ ಇತಿಹಾಸ',
      analysisTitle: 'ಮಾದರಿ ಗುಣಮಟ್ಟ ವಿಶ್ಲೇಷಣೆ',
      reportsTitle: 'ತಪಾಸಣೆ ವರದಿ ಕೇಂದ್ರ',
      settingsTitle: 'ಕಾರ್ಯಕ್ಷೇತ್ರ ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
      runSimulation: 'ತಪಾಸಣೆ ಸಿಮ್ಯುಲೇಶನ್ ಚಾಲನೆ ಮಾಡಿ',
      exportCsv: 'CSV ರಫ್ತು ಮಾಡಿ (ಡೆಮೊ)',
      exportJson: 'JSON ರಫ್ತು ಮಾಡಿ (ಡೆಮೊ)',
      printReport: 'ಸಾರಾಂಶ ಮುದ್ರಿಸಿ',
    },
    common: {
      demoTag: 'ಡೆಮೊ ಡೇಟಾ',
      searchPlaceholder: 'ಭಾಗ, ಡ್ರಾಯಿಂಗ್ ID ಅಥವಾ ವೈಶಿಷ್ಟ್ಯ ಹುಡುಕಿ...',
      allStatuses: 'ಎಲ್ಲಾ ಸ್ಥಿತಿಗಳು',
      save: 'ಉಳಿಸಿ',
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
    },
    sidebar: {
      overview: 'अवलोकन',
      newInspection: 'नया निरीक्षण',
      cameraInspection: 'कैमरा निरीक्षण',
      drawingLibrary: 'ड्राइंग लाइब्रेरी',
      inspectionHistory: 'निरीक्षण इतिहास',
      analysis: 'विश्लेषण',
      reports: 'रिपोर्ट्स',
      settings: 'सेटिंग्स',
      publicSite: 'सार्वजनिक वेबसाइट',
      logout: 'डेमो सत्र समाप्त करें',
    },
    hero: {
      headline: 'सटीकता जो दिखे। गुणवत्ता जिस पर भरोसा हो।',
      subheadline:
        'सामान्य टॉप-डाउन तस्वीरों का उपयोग करके मशीनी और शीट-मेटल पुर्जों की जांच इंजीनियरिंग ड्राइंग के विरुद्ध करें—आयामी सहनशीलता और अनिश्चितता सत्यापन के साथ।',
      primaryCta: 'निरीक्षण शुरू करें',
      secondaryCta: 'तकनीक देखें',
    },
    landing: {
      challengeTitle: 'मैनुअल पार्ट सत्यापन धीमा क्यों पड़ता है',
      challengeBody:
        'हर बोर, बोल्ट सर्कल, नॉच और विंडो को कैलिपर्स से मापना धीमा, दोहराव वाला और शिफ्टों में मानकीकृत करने में कठिन होता है। टॉप-डाउन मशीन विज़न एक साधारण फोटो को सटीक जांच में बदलता है।',
      modesTitle: 'वास्तविक शॉप फ्लोर के लिए दो निरीक्षण मोड',
      drawingBasedTitle: 'ड्राइंग-आधारित निरीक्षण',
      drawingBasedDesc:
        'फोटो में मौजूद पुर्जे को इंजीनियरिंग ड्राइंग से मिलान करता है, घुमाव और परिप्रेक्ष्य को संरेखित करता है और हर फीचर की ± सहनशीलता जांचता है।',
      drawingFreeTitle: 'ड्राइंग-रहित मापन',
      drawingFreeDesc:
        'बिना ड्राइंग के दृश्य छेद, बाहरी रूपरेखा और ओपनिंग्स को पिक्सेल में या एक ज्ञात संदर्भ आकार से अनुमानित mm में मापता है।',
      explodedTitle: '3D हार्डवेयर संरचना एक्सप्लोरर',
      explodedSubtitle:
        'स्क्रॉल करके देखें कि बाहरी रिम, केंद्रीय बोर, बोल्ट सर्कल और इंडेक्सिंग नॉच सत्यापन के लिए कैसे अलग होते हैं।',
      alignmentTitle: 'ड्राइंग-से-फोटो संरेखण',
      alignmentSubtitle:
        'देखें कि इंजीनियरिंग ड्राइंग कैसे घूमती है, स्केल होती है, मिरर होती है और परिप्रेक्ष्य सुधार के साथ पुर्जे पर सटीक बैठती है।',
      scanTitle: 'मशीन-विज़न फीचर स्कैनिंग',
      scanSubtitle:
        'टॉप-डाउन स्कैन रेखा पुर्जे के किनारों को उजागर करती है, वृत्त और चार-किनारे फिट करती है, और सत्यापित स्थिति प्रदान करती है।',
      pipelineTitle: 'छह-चरणीय निरीक्षण पाइपलाइन',
      featureDetectionTitle: 'व्यापक फीचर पहचान',
      statusesTitle: 'पाँच स्पष्ट निरीक्षण स्थितियाँ',
      toleranceTitle: 'सहनशीलता, गार्ड बैंड और अनिश्चितता विश्वास',
      reportsTitle: 'ट्रेसेबल इंजीनियरिंग आउटपुट',
      finalCtaTitle: 'हर निरीक्षण में सटीकता लाएं।',
      finalCtaButton: 'निरीक्षण कार्यक्षेत्र खोलें',
    },
    statuses: {
      okLabel: 'OK',
      okDesc: 'फीचर मिला है, और आकार व स्थिति दोनों ± आयामी सहनशीलता के भीतर हैं।',
      detectedLabel: 'DETECTED',
      detectedDesc:
        'फीचर अपेक्षित स्थान पर मिला है, लेकिन ± सहनशीलता से बाहर है या इस फोटो से पुष्टि करने के लिए सीमा के बहुत करीब है।',
      deviatesLabel: 'DEVIATES',
      deviatesDesc: 'फीचर मौजूद है, लेकिन स्थिति या आकार में पहचान सहनशीलता से अधिक विचलन है।',
      missingLabel: 'MISSING',
      missingDesc: 'इंजीनियरिंग ड्राइंग में निर्धारित स्थान पर कुछ नहीं मिला।',
      notMeasuredLabel: 'NOT MEASURED',
      notMeasuredDesc: 'ड्राइंग में सूचीबद्ध है, जैसे काउंटरबोर रिंग, लेकिन टॉप-डाउन दृश्य से मापने योग्य नहीं है।',
    },
    verdicts: {
      perfect: 'PERFECT',
      notConfirmed: 'NOT CONFIRMED',
      mismatch: 'MISMATCH',
      unknownPart: 'UNKNOWN PART',
    },
    auth: {
      loginTitle: 'निरीक्षण कार्यक्षेत्र में साइन इन करें',
      loginSubtitle: 'फ्रंटएंड डेमो लॉगिन — कोई वास्तविक पासवर्ड भेजा या संग्रहीत नहीं किया जाता।',
      signupTitle: 'डेमो गुणवत्ता टीम खाता बनाएं',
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
      createAccountButton: 'खाता बनाएं',
      noAccount: 'नया कार्यक्षेत्र चाहिए?',
      hasAccount: 'पहले से खाता है?',
      termsText: 'मैं स्वीकार करता हूँ कि यह केवल एक फ्रंटएंड डेमो वातावरण है।',
    },
    dashboard: {
      welcomeTitle: 'गुणवत्ता निरीक्षण अवलोकन',
      demoNotice: 'डेमो डेटा — केवल उदाहरणात्मक फ्रंटएंड सिमुलेशन',
      totalInspections: 'कुल निरीक्षण',
      perfectResults: 'PERFECT परिणाम',
      notConfirmedResults: 'NOT CONFIRMED परिणाम',
      mismatchResults: 'MISMATCH परिणाम',
      passRate: 'डेमो सत्यापन दर',
      startDrawingBased: 'नया ड्राइंग-आधारित निरीक्षण',
      startDrawingFree: 'नया ड्राइंग-रहित मापन',
      recentActivity: 'हाल की निरीक्षण गतिविधि',
      recentReports: 'हाल की नमूना रिपोर्ट्स',
    },
    inspection: {
      newTitle: 'नया पुर्जा निरीक्षण',
      cameraTitle: 'कैमरा कैप्चर मार्गदर्शन (सिमुलेटेड)',
      processTitle: 'छह-चरणीय निरीक्षण पाइपलाइन',
      resultsTitle: 'निरीक्षण परिणाम और फीचर सत्यापन',
      libraryTitle: 'इंजीनियरिंग ड्राइंग लाइब्रेरी',
      historyTitle: 'निरीक्षण इतिहास',
      analysisTitle: 'नमूना गुणवत्ता विश्लेषण',
      reportsTitle: 'निरीक्षण रिपोर्ट केंद्र',
      settingsTitle: 'कार्यक्षेत्र सेटिंग्स',
      runSimulation: 'निरीक्षण सिमुलेशन चलाएं',
      exportCsv: 'CSV निर्यात करें (डेमो)',
      exportJson: 'JSON निर्यात करें (डेमो)',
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
