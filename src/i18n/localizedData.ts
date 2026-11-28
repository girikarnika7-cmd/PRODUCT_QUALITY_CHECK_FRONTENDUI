import type {
  FeatureStatus,
  HistoryRow,
  InspectionCase,
  InspectionMode,
  LanguageCode,
  OverallVerdict,
  PartShapeClass,
} from '../types/inspection';
import type { HardwareModelId, HardwareModelSpec } from '../components/three/hardwareSpecs';
import { TRANSLATIONS } from './translations';

interface CaseTranslation {
  partName: string;
  summaryReason: string;
  warnings: string[];
  skippedReasons: Record<string, string>;
  features: Record<
    string,
    {
      label: string;
      positionText: string;
      warningText?: string;
    }
  >;
  unknownFeatures: Record<
    string,
    {
      label: string;
      positionText: string;
      note: string;
    }
  >;
  assetLabels: Record<string, string>;
}

const CASE_TRANSLATIONS: Record<
  Exclude<LanguageCode, 'en'>,
  Record<string, CaseTranslation>
> = {
  kn: {
    'INSP-2026-0842': {
      partName: 'ನಿಖರ ಕಪ್ಲಿಂಗ್ ಫ್ಲೇಂಜ್ 140mm',
      summaryReason:
        'ಡೆಮೊ ಡೇಟಾ: ವೈಶಿಷ್ಟ್ಯ H3 ಪತ್ತೆ ಮಿತಿಯನ್ನು ಮೀರಿ (+1.85 mm) ವಿಚಲನೆಯಾಗಿದೆ ಮತ್ತು ನಿರೀಕ್ಷಿತ ಬೋಲ್ಟ್-ವೃತ್ತ ಕೋನ 300 deg ನಲ್ಲಿ H6 ಕಾಣೆಯಾಗಿದೆ. H4 ಮೇಲೆ ಮೃದು ಗೋಡೆಯು ಅನಿಶ್ಚಿತತೆಯನ್ನು ಹೆಚ್ಚಿಸಿದೆ.',
      warnings: [
        'H4 ಮೇಲೆ ಮೃದು ಗೋಡೆ ಪತ್ತೆಯಾಗಿದೆ — ವ್ಯಾಸ ಅನಿಶ್ಚಿತತೆಯು ±0.038 mm ನಿಂದ ±0.118 mm ಗೆ ಹೆಚ್ಚಾಗಿದೆ.',
        'DWG-FLG-140-A ನಲ್ಲಿಲ್ಲದ ಅಜ್ಞಾತ ವೈಶಿಷ್ಟ್ಯ U1 (Ø 5.40 mm) (+31.2, -18.4) mm ನಲ್ಲಿ ಪತ್ತೆಯಾಗಿದೆ.',
      ],
      skippedReasons: {
        holes: 'ಈ ಭಾಗದ ಆಕೃತಿಗೆ ಬಿಡಲಾಗಿದೆ (ಸಕ್ರಿಯ ಬೋಲ್ಟ್-ವೃತ್ತ ಹೊಂದಿರುವ ವೃತ್ತಾಕಾರ ಫ್ಲೇಂಜ್)',
        patterns: 'ಈ ಭಾಗದ ಆಕೃತಿಗೆ ಬಿಡಲಾಗಿದೆ (ಬೋಲ್ಟ್-ವೃತ್ತ ಮಾದರಿಯಿಂದ ಆವರಿಸಲ್ಪಟ್ಟಿದೆ)',
      },
      features: {
        'OUT-1': { label: 'ಹೊರ ಫ್ಲೇಂಜ್ ರಿಮ್', positionText: 'ಕೇಂದ್ರ (0.0, 0.0) mm' },
        'BORE-1': { label: 'ಕೇಂದ್ರ ಥ್ರೂ ಬೋರ್', positionText: 'ಕೇಂದ್ರ (0.0, 0.0) mm' },
        'CB-1': {
          label: 'ಮೆಟ್ಟಿಲು ಕೌಂಟರ್‌ಬೋರ್ ರಿಂಗ್',
          positionText: 'ಆಳ Z -4.2 mm (ಮೇಲಿನ ನೋಟದಿಂದ ಅಳೆಯಲಾಗದು)',
        },
        H1: { label: 'ಬೋಲ್ಟ್ ರಂಧ್ರ H1 (0°)', positionText: 'PCD Ø104 mm · 0° (+52.0, 0.0) mm' },
        H2: { label: 'ಬೋಲ್ಟ್ ರಂಧ್ರ H2 (60°)', positionText: 'PCD Ø104 mm · 60° (+26.0, +45.0) mm' },
        H3: {
          label: 'ಬೋಲ್ಟ್ ರಂಧ್ರ H3 (120°)',
          positionText: 'PCD Ø104 mm · 120° (-26.0, +45.0) mm',
          warningText: '±0.15 mm ಹಾಗೂ ಪತ್ತೆ ಮಿತಿಯ ಹೊರಗಿರುವ ದೊಡ್ಡ ಬೋರ್ (+1.85 mm).',
        },
        H4: {
          label: 'ಬೋಲ್ಟ್ ರಂಧ್ರ H4 (180°)',
          positionText: 'PCD Ø104 mm · 180° (-52.0, 0.0) mm',
          warningText: 'ಮೃದು ಗೋಡೆ ಪತ್ತೆಯಾಗಿದೆ — ವ್ಯಾಸ ಅನಿಶ್ಚಿತತೆ ಹೆಚ್ಚಾಗಿದೆ.',
        },
        H5: { label: 'ಬೋಲ್ಟ್ ರಂಧ್ರ H5 (240°)', positionText: 'PCD Ø104 mm · 240° (-26.0, -45.0) mm' },
        H6: {
          label: 'ಬೋಲ್ಟ್ ರಂಧ್ರ H6 (300°)',
          positionText: 'PCD Ø104 mm · 300° (+26.0, -45.0) mm',
          warningText: '300° ನಲ್ಲಿ ನಿರೀಕ್ಷಿತ ಬೋಲ್ಟ್ ರಂಧ್ರ ಪತ್ತೆಯಾಗಿಲ್ಲ.',
        },
        N1: { label: 'ಇಂಡೆಕ್ಸಿಂಗ್ ರಿಮ್ ನಾಚ್', positionText: 'ರಿಮ್ 90° (0.0, +70.0) mm' },
      },
      unknownFeatures: {
        U1: {
          label: 'ಪಟ್ಟಿ ಮಾಡದ ಪೈಲಟ್ ರಂಧ್ರ',
          positionText: '(+31.2, -18.4) mm',
          note: 'DWG-FLG-140-A ನಲ್ಲಿ ನಿರ್ದಿಷ್ಟಪಡಿಸದ ಹೆಚ್ಚುವರಿ ರಂಧ್ರ ಫ್ಲೇಂಜ್ ಮುಖದಲ್ಲಿ ಪತ್ತೆಯಾಗಿದೆ.',
        },
      },
      assetLabels: {
        'orig-0842': 'ಮೂಲ ಛಾಯಾಚಿತ್ರ (ಪ್ರಕ್ರಿಯಾ ಡೆಮೊ)',
        'ann-0842': 'ಟಿಪ್ಪಣಿ ಪರಿಶೀಲನೆ (ಡೆಮೊ)',
        'ovl-0842': 'ಸಂಯೋಜಿತ ರೇಖಾಚಿತ್ರ ಓವರ್‌ಲೇ (ಡೆಮೊ)',
      },
    },
    'INSP-2026-0841': {
      partName: 'ವಾಲ್ವ್ ಮ್ಯಾನಿಫೋಲ್ಡ್ ಕಾಲರ್',
      summaryReason:
        'ಡೆಮೊ ಡೇಟಾ: ಅಳೆಯಬಹುದಾದ ಎಲ್ಲಾ ವೈಶಿಷ್ಟ್ಯಗಳು ಮತ್ತು ಕೇಂದ್ರ-ದಿಂದ-ಕೇಂದ್ರ ದೂರಗಳು ±0.10 mm ಸಹಿಷ್ಣುತೆ ಮತ್ತು ಗಾರ್ಡ್ ಬ್ಯಾಂಡ್ ಒಳಗೆ ಕಟ್ಟುನಿಟ್ಟಾಗಿವೆ.',
      warnings: [],
      skippedReasons: {
        holes: 'ಈ ಭಾಗದ ಆಕೃತಿಗೆ ಬಿಡಲಾಗಿದೆ (ಬೋಲ್ಟ್-ವೃತ್ತ ಹೊಂದಿರುವ ವೃತ್ತಾಕಾರ ಕಾಲರ್)',
      },
      features: {
        'OUT-1': { label: 'ಹೊರ ಕಾಲರ್ ರಿಮ್', positionText: 'ಕೇಂದ್ರ (0.0, 0.0) mm' },
        'BORE-1': { label: 'ಕೇಂದ್ರ ವಾಲ್ವ್ ಬೋರ್', positionText: 'ಕೇಂದ್ರ (0.0, 0.0) mm' },
        H1: { label: 'ಮೌಂಟಿಂಗ್ ರಂಧ್ರ H1 (0°)', positionText: 'PCD Ø68 mm · 0°' },
        H2: { label: 'ಮೌಂಟಿಂಗ್ ರಂಧ್ರ H2 (90°)', positionText: 'PCD Ø68 mm · 90°' },
        H3: { label: 'ಮೌಂಟಿಂಗ್ ರಂಧ್ರ H3 (180°)', positionText: 'PCD Ø68 mm · 180°' },
        H4: { label: 'ಮೌಂಟಿಂಗ್ ರಂಧ್ರ H4 (270°)', positionText: 'PCD Ø68 mm · 270°' },
      },
      unknownFeatures: {},
      assetLabels: {
        'orig-0841': 'ಮೂಲ ಛಾಯಾಚಿತ್ರ (ಪ್ರಕ್ರಿಯಾ ಡೆಮೊ)',
        'ann-0841': 'ಟಿಪ್ಪಣಿ ಪರಿಶೀಲನೆ (ಡೆಮೊ)',
        'ovl-0841': 'ಸಂಯೋಜಿತ ರೇಖಾಚಿತ್ರ ಓವರ್‌ಲೇ (ಡೆಮೊ)',
      },
    },
    'INSP-2026-0840': {
      partName: 'ಆಕ್ಚುಯೇಟರ್ ಮೌಂಟಿಂಗ್ ಪ್ಲೇಟ್',
      summaryReason:
        'ಡೆಮೊ ಡೇಟಾ: ಕಿಟಕಿ W1 ವಿಚಲನೆ (+0.17 mm) ಛಾಯಾಚಿತ್ರ ಅನಿಶ್ಚಿತತೆ ಗಾರ್ಡ್ ಬ್ಯಾಂಡ್ (±0.20 mm ಮಿತಿಯ ಸುತ್ತ ±0.052 mm) ಒಳಗಿದೆ. ಈ ಫೋಟೋದಿಂದ ಸರಿ ಅಥವಾ ಮಿತಿಮೀರಿದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಲಾಗುವುದಿಲ್ಲ.',
      warnings: [
        'W1 ಮೇಲೆ ಗಾರ್ಡ್-ಬ್ಯಾಂಡ್ ಅನಿಶ್ಚಿತತೆ ಪ್ರಚೋದಿತವಾಗಿದೆ: ±0.052 mm ಅನಿಶ್ಚಿತತೆಯೊಂದಿಗೆ ±0.20 mm ಮಿತಿಗೆ ವಿರುದ್ಧವಾಗಿ +0.17 mm ಅಳೆಯಲಾಗಿದೆ.',
        'H2 ಮೇಲೆ ಮೃದು ಗೋಡೆ ಪತ್ತೆಯಾಗಿದೆ — ಚಾಂಫರ್ ಹೊಳಪು ಅಂಚಿನ ಗೋಡೆಯನ್ನು ವಿಸ್ತರಿಸಿದೆ; ವ್ಯಾಸ ಅನಿಶ್ಚಿತತೆ ಹೆಚ್ಚಾಗಿದೆ.',
      ],
      skippedReasons: {
        bore: 'ಈ ಭಾಗದ ಆಕೃತಿಗೆ ಬಿಡಲಾಗಿದೆ (ಆಯತಾಕಾರ ಪ್ಲೇಟ್)',
        bolt_circle: 'ಈ ಭಾಗದ ಆಕೃತಿಗೆ ಬಿಡಲಾಗಿದೆ (ಆಯತಾಕಾರ ಪ್ಲೇಟ್ ರಂಧ್ರ/ಮಾದರಿಗಳನ್ನು ಬಳಸುತ್ತದೆ)',
      },
      features: {
        'OUT-1': { label: 'ಪ್ಲೇಟ್ ಹೊರ ಅಗಲ', positionText: 'ಹೊರ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್' },
        W1: {
          label: 'ಕೇಂದ್ರ ಆಯತಾಕಾರ ಕಿಟಕಿ W1',
          positionText: 'ಕೇಂದ್ರ (0.0, 0.0) mm',
          warningText: '±0.052 mm ಗಾರ್ಡ್ ಬ್ಯಾಂಡ್ ಅಡಿಯಲ್ಲಿ ±0.20 mm ಸಹಿಷ್ಣುತೆ ಮಿತಿಗೆ ತುಂಬಾ ಹತ್ತಿರದಲ್ಲಿದೆ.',
        },
        H1: { label: 'ಮೂಲೆ ಸ್ಲಾಟ್ ರಂಧ್ರ H1', positionText: '(-72.0, +42.0) mm' },
        H2: {
          label: 'ಮೂಲೆ ಸ್ಲಾಟ್ ರಂಧ್ರ H2',
          positionText: '(+72.0, +42.0) mm',
          warningText: 'ಮೃದು ಗೋಡೆ ಪತ್ತೆಯಾಗಿದೆ — ವ್ಯಾಸ ಅನಿಶ್ಚಿತತೆ ಹೆಚ್ಚಾಗಿದೆ.',
        },
        H3: { label: 'ಮೂಲೆ ಸ್ಲಾಟ್ ರಂಧ್ರ H3', positionText: '(-72.0, -42.0) mm' },
        H4: { label: 'ಮೂಲೆ ಸ್ಲಾಟ್ ರಂಧ್ರ H4', positionText: '(+72.0, -42.0) mm' },
      },
      unknownFeatures: {},
      assetLabels: {
        'orig-0840': 'ಮೂಲ ಛಾಯಾಚಿತ್ರ (ಪ್ರಕ್ರಿಯಾ ಡೆಮೊ)',
        'ann-0840': 'ಟಿಪ್ಪಣಿ ಪರಿಶೀಲನೆ (ಡೆಮೊ)',
        'ovl-0840': 'ಸಂಯೋಜಿತ ರೇಖಾಚಿತ್ರ ಓವರ್‌ಲೇ (ಡೆಮೊ)',
      },
    },
    'INSP-2026-0839': {
      partName: 'ಹೊಂದಾಣಿಕೆಯಾಗದ ಸ್ಟಾಂಪ್ಡ್ ಬ್ರಾಕೆಟ್ (ರೇಖಾಚಿತ್ರ-ರಹಿತ)',
      summaryReason:
        'ಡೆಮೊ ಡೇಟಾ: ಗ್ರಂಥಾಲಯದಲ್ಲಿರುವ ಯಾವುದೇ ರೇಖಾಚಿತ್ರವು ಬಾಹ್ಯರೇಖೆ ಮತ್ತು ರಂಧ್ರ-ಹೊಂದಾಣಿಕೆ ಮಿತಿಯನ್ನು ತಲುಪಲಿಲ್ಲ. 120.0 mm ಉಲ್ಲೇಖ ಅಗಲವನ್ನು ಬಳಸಿ ಪಿಕ್ಸೆಲ್ ಮತ್ತು ಅಂದಾಜು mm ನಲ್ಲಿ ಅಳೆದ ದೃಶ್ಯ ಜ್ಯಾಮಿತಿಯನ್ನು ಪ್ರದರ್ಶಿಸಲಾಗುತ್ತಿದೆ.',
      warnings: [
        'ಅಜ್ಞಾತ ಭಾಗ: ಕಿರುಪಟ್ಟಿ ಅಭ್ಯರ್ಥಿಗಳು ಕನಿಷ್ಠ ಬಾಹ್ಯರೇಖೆ ಅತಿಕ್ರಮಣ ಮತ್ತು ರಂಧ್ರ-ಹೊಂದಾಣಿಕೆ ಅಂಕಕ್ಕಿಂತ ಕಡಿಮೆ ಇದ್ದವು.',
        'ರೇಖಾಚಿತ್ರ-ರಹಿತ ಮಾಪನ ಕ್ರಮದಿಂದ ದೃಶ್ಯ ಜ್ಯಾಮಿತಿಯನ್ನು ಪ್ರದರ್ಶಿಸಲಾಗುತ್ತಿದೆ.',
      ],
      skippedReasons: {
        bolt_circle: 'ಈ ಭಾಗದ ಆಕೃತಿಗೆ ಬಿಡಲಾಗಿದೆ (ಅನಿಯಮಿತ ಬಾಹ್ಯರೇಖೆ)',
      },
      features: {
        G1: { label: 'ಪತ್ತೆಯಾದ ಹೊರ ಬಾಹ್ಯರೇಖೆ ವ್ಯಾಪ್ತಿ', positionText: 'ಉಲ್ಲೇಖ ವ್ಯಾಪ್ತಿ' },
        G2: { label: 'ದೃಶ್ಯ ತೆರೆಯುವಿಕೆ O1', positionText: '(-18.0, +4.2) mm ಅಂದಾಜು' },
        G3: { label: 'ದೃಶ್ಯ ಥ್ರೂ ರಂಧ್ರ H1', positionText: '(+36.5, -21.0) mm ಅಂದಾಜು' },
      },
      unknownFeatures: {},
      assetLabels: {
        'orig-0839': 'ಮೂಲ ಛಾಯಾಚಿತ್ರ (ಪ್ರಕ್ರಿಯಾ ಡೆಮೊ)',
        'ann-0839': 'ಟಿಪ್ಪಣಿ ಜ್ಯಾಮಿತಿ (ಡೆಮೊ)',
      },
    },
  },
  hi: {
    'INSP-2026-0842': {
      partName: 'सटीक कपलिंग फ्लैंज 140mm',
      summaryReason:
        'डेमो डेटा: फ़ीचर H3 पहचान सीमा से अधिक (+1.85 mm) विचलित है और अपेक्षित बोल्ट-सर्कल कोण 300 deg पर H6 अनुपस्थित है। H4 पर नरम दीवार ने अनिश्चितता बढ़ाई।',
      warnings: [
        'H4 पर नरम दीवार पाई गई — व्यास अनिश्चितता ±0.038 mm से बढ़कर ±0.118 mm हो गई।',
        'DWG-FLG-140-A में अनुपस्थित अज्ञात फ़ीचर U1 (Ø 5.40 mm) (+31.2, -18.4) mm पर पाया गया।',
      ],
      skippedReasons: {
        holes: 'इस भाग के आकार के लिए छोड़ा गया (सक्रिय बोल्ट-सर्कल वाला गोल फ्लैंज)',
        patterns: 'इस भाग के आकार के लिए छोड़ा गया (बोल्ट-सर्कल पैटर्न द्वारा कवर)',
      },
      features: {
        'OUT-1': { label: 'बाहरी फ्लैंज रिम', positionText: 'केंद्र (0.0, 0.0) mm' },
        'BORE-1': { label: 'केंद्रीय थ्रू बोर', positionText: 'केंद्र (0.0, 0.0) mm' },
        'CB-1': {
          label: 'स्टेप्ड काउंटरबोर रिंग',
          positionText: 'गहराई Z -4.2 mm (शीर्ष दृश्य से मापनीय नहीं)',
        },
        H1: { label: 'बोल्ट छिद्र H1 (0°)', positionText: 'PCD Ø104 mm · 0° (+52.0, 0.0) mm' },
        H2: { label: 'बोल्ट छिद्र H2 (60°)', positionText: 'PCD Ø104 mm · 60° (+26.0, +45.0) mm' },
        H3: {
          label: 'बोल्ट छिद्र H3 (120°)',
          positionText: 'PCD Ø104 mm · 120° (-26.0, +45.0) mm',
          warningText: '±0.15 mm तथा पहचान सीमा से बाहर बड़ा बोर (+1.85 mm)।',
        },
        H4: {
          label: 'बोल्ट छिद्र H4 (180°)',
          positionText: 'PCD Ø104 mm · 180° (-52.0, 0.0) mm',
          warningText: 'नरम दीवार पाई गई — व्यास अनिश्चितता बढ़ गई।',
        },
        H5: { label: 'बोल्ट छिद्र H5 (240°)', positionText: 'PCD Ø104 mm · 240° (-26.0, -45.0) mm' },
        H6: {
          label: 'बोल्ट छिद्र H6 (300°)',
          positionText: 'PCD Ø104 mm · 300° (+26.0, -45.0) mm',
          warningText: '300° पर अपेक्षित बोल्ट छिद्र नहीं मिला।',
        },
        N1: { label: 'इंडेक्सिंग रिम नॉच', positionText: 'रिम 90° (0.0, +70.0) mm' },
      },
      unknownFeatures: {
        U1: {
          label: 'असूचीबद्ध पायलट छिद्र',
          positionText: '(+31.2, -18.4) mm',
          note: 'फ्लैंज सतह के भीतर अतिरिक्त छिद्र मिला जो DWG-FLG-140-A में निर्दिष्ट नहीं है।',
        },
      },
      assetLabels: {
        'orig-0842': 'मूल फ़ोटो (प्रोसीजरल डेमो)',
        'ann-0842': 'एनोटेटेड निरीक्षण (डेमो)',
        'ovl-0842': 'संरेखित ड्रॉइंग ओवरले (डेमो)',
      },
    },
    'INSP-2026-0841': {
      partName: 'वाल्व मैनिफोल्ड कॉलर',
      summaryReason:
        'डेमो डेटा: सभी मापने योग्य फ़ीचर और केंद्र-से-केंद्र दूरियाँ ±0.10 mm सहनशीलता और गार्ड बैंड के भीतर हैं।',
      warnings: [],
      skippedReasons: {
        holes: 'इस भाग के आकार के लिए छोड़ा गया (बोल्ट-सर्कल वाला गोल कॉलर)',
      },
      features: {
        'OUT-1': { label: 'बाहरी कॉलर रिम', positionText: 'केंद्र (0.0, 0.0) mm' },
        'BORE-1': { label: 'केंद्रीय वाल्व बोर', positionText: 'केंद्र (0.0, 0.0) mm' },
        H1: { label: 'माउंटिंग छिद्र H1 (0°)', positionText: 'PCD Ø68 mm · 0°' },
        H2: { label: 'माउंटिंग छिद्र H2 (90°)', positionText: 'PCD Ø68 mm · 90°' },
        H3: { label: 'माउंटिंग छिद्र H3 (180°)', positionText: 'PCD Ø68 mm · 180°' },
        H4: { label: 'माउंटिंग छिद्र H4 (270°)', positionText: 'PCD Ø68 mm · 270°' },
      },
      unknownFeatures: {},
      assetLabels: {
        'orig-0841': 'मूल फ़ोटो (प्रोसीजरल डेमो)',
        'ann-0841': 'एनोटेटेड निरीक्षण (डेमो)',
        'ovl-0841': 'संरेखित ड्रॉइंग ओवरले (डेमो)',
      },
    },
    'INSP-2026-0840': {
      partName: 'एक्चुएटर माउंटिंग प्लेट',
      summaryReason:
        'डेमो डेटा: विंडो W1 का विचलन (+0.17 mm) फ़ोटो अनिश्चितता गार्ड बैंड (±0.20 mm सीमा के चारों ओर ±0.052 mm) के भीतर है। इस फ़ोटो से ठीक या सीमा से बाहर की पुष्टि नहीं हो सकती।',
      warnings: [
        'W1 पर गार्ड-बैंड अनिश्चितता सक्रिय: ±0.052 mm अनिश्चितता के साथ ±0.20 mm सीमा के विरुद्ध +0.17 mm मापा गया।',
        'H2 पर नरम दीवार पाई गई — चैम्फर चमक ने किनारे की दीवार चौड़ी की; व्यास अनिश्चितता बढ़ी।',
      ],
      skippedReasons: {
        bore: 'इस भाग के आकार के लिए छोड़ा गया (आयताकार प्लेट)',
        bolt_circle: 'इस भाग के आकार के लिए छोड़ा गया (आयताकार प्लेट छिद्र/पैटर्न उपयोग करती है)',
      },
      features: {
        'OUT-1': { label: 'प्लेट बाहरी चौड़ाई', positionText: 'बाहरी बाउंडिंग बॉक्स' },
        W1: {
          label: 'केंद्रीय आयताकार विंडो W1',
          positionText: 'केंद्र (0.0, 0.0) mm',
          warningText: '±0.052 mm गार्ड बैंड के तहत ±0.20 mm सहनशीलता सीमा के बहुत निकट।',
        },
        H1: { label: 'कोने का स्लॉट छिद्र H1', positionText: '(-72.0, +42.0) mm' },
        H2: {
          label: 'कोने का स्लॉट छिद्र H2',
          positionText: '(+72.0, +42.0) mm',
          warningText: 'नरम दीवार पाई गई — व्यास अनिश्चितता बढ़ी।',
        },
        H3: { label: 'कोने का स्लॉट छिद्र H3', positionText: '(-72.0, -42.0) mm' },
        H4: { label: 'कोने का स्लॉट छिद्र H4', positionText: '(+72.0, -42.0) mm' },
      },
      unknownFeatures: {},
      assetLabels: {
        'orig-0840': 'मूल फ़ोटो (प्रोसीजरल डेमो)',
        'ann-0840': 'एनोटेटेड निरीक्षण (डेमो)',
        'ovl-0840': 'संरेखित ड्रॉइंग ओवरले (डेमो)',
      },
    },
    'INSP-2026-0839': {
      partName: 'बेमेल स्टैम्प्ड ब्रैकेट (ड्रॉइंग-रहित)',
      summaryReason:
        'डेमो डेटा: पुस्तकालय में कोई भी ड्रॉइंग रूपरेखा और छिद्र-सहमति मिलान सीमा तक नहीं पहुँची। 120.0 mm संदर्भ चौड़ाई का उपयोग करके पिक्सेल और अनुमानित mm में मापी गई दृश्य ज्यामिति प्रदर्शित की जा रही है।',
      warnings: [
        'अज्ञात भाग: शॉर्टलिस्ट उम्मीदवार न्यूनतम रूपरेखा ओवरलैप और छिद्र-सहमति स्कोर से नीचे रहे।',
        'ड्रॉइंग-रहित मापन मोड से दृश्य ज्यामिति प्रदर्शित की जा रही है।',
      ],
      skippedReasons: {
        bolt_circle: 'इस भाग के आकार के लिए छोड़ा गया (अनियमित रूपरेखा)',
      },
      features: {
        G1: { label: 'ज्ञात बाहरी रूपरेखा विस्तार', positionText: 'संदर्भ विस्तार' },
        G2: { label: 'दृश्य ओपनिंग O1', positionText: '(-18.0, +4.2) mm अनुमानित' },
        G3: { label: 'दृश्य थ्रू छिद्र H1', positionText: '(+36.5, -21.0) mm अनुमानित' },
      },
      unknownFeatures: {},
      assetLabels: {
        'orig-0839': 'मूल फ़ोटो (प्रोसीजरल डेमो)',
        'ann-0839': 'एनोटेटेड ज्यामिति (डेमो)',
      },
    },
  },
};

interface HardwareTextTranslation {
  code: string;
  shortLabel: string;
  title: string;
  geometrySummary: string;
  verifiedFeatures: string[];
  callouts: Record<string, { label: string; spec: string }>;
}

const HARDWARE_SPEC_TRANSLATIONS: Record<
  Exclude<LanguageCode, 'en'>,
  Record<HardwareModelId, HardwareTextTranslation>
> = {
  kn: {
    'model-a': {
      code: 'ನಿಖರ ಫ್ಲೇಂಜ್ · 18-ರಂಧ್ರ ಜ್ಯಾಮಿತಿ',
      shortLabel: 'ನಿಖರ ಫ್ಲೇಂಜ್ · 18-ರಂಧ್ರ ಜ್ಯಾಮಿತಿ',
      title: '18 ಪರಿಧೀಯ ರಂಧ್ರಗಳು ಮತ್ತು ರಿಮ್ ನಾಚ್ ಹೊಂದಿರುವ ವೃತ್ತಾಕಾರ ಯಂತ್ರ ಫ್ಲೇಂಜ್',
      geometrySummary:
        'ರೆಪೊಸಿಟರಿ ವೃತ್ತಾಕಾರ ಫ್ಲೇಂಜ್ ಜ್ಯಾಮಿತಿಯಿಂದ ಪಡೆಯಲಾಗಿದೆ: ಕೇಂದ್ರ ಥ್ರೂ ಬೋರ್, 3 ಆಂತರಿಕ ಲಗ್ ಪಾಕೆಟ್‌ಗಳೊಂದಿಗೆ ಮೆಟ್ಟಿಲು ಚಾನಲ್, 3×6 ಗುಂಪುಗಳಲ್ಲಿ 18 ಪರಿಧೀಯ ರಂಧ್ರಗಳು (15 ಕ್ಲಿಯರೆನ್ಸ್ + 3 ಸಣ್ಣ ಟ್ಯಾಪ್ಡ್), ಮತ್ತು ಅಗಲ ಹೊರ-ರಿಮ್ ನಾಚ್.',
      verifiedFeatures: [
        '1 ಕೇಂದ್ರ ವೃತ್ತಾಕಾರ ಥ್ರೂ-ಬೋರ್',
        '18 ಪರಿಧೀಯ ರಂಧ್ರಗಳು (3 ಗುಂಪು × 6)',
        '3 ಸಣ್ಣ ಟ್ಯಾಪ್ಡ್ ರಂಧ್ರಗಳು (ಪ್ರತಿ ಗುಂಪಿಗೆ 1)',
        '1 ಅಗಲ ಹೊರ-ರಿಮ್ ಇಂಡೆಕ್ಸಿಂಗ್ ನಾಚ್',
        'ಮೆಟ್ಟಿಲು ವೃತ್ತಾಕಾರ ಚಾನಲ್ + 3 ಆಂತರಿಕ ಲಗ್ ಪಾಕೆಟ್‌ಗಳು',
      ],
      callouts: {
        fasteners: {
          label: '18 ಸಾಕೆಟ್-ಕ್ಯಾಪ್ ಬೋಲ್ಟ್‌ಗಳು ಮತ್ತು ವಾಷರ್‌ಗಳು',
          spec: '3×6 ಗುಂಪು ಮಾದರಿಗೆ ಹೊಂದಿಕೆಯಾಗುವ 18 ಫಾಸ್ಟನರ್‌ಗಳು',
        },
        spacers: {
          label: '18 ಅಲೈನ್‌ಮೆಂಟ್ ಸ್ಪೇಸರ್ ಸ್ಲೀವ್‌ಗಳು',
          spec: '18 ರಂಧ್ರ ನಿರ್ದೇಶಾಂಕಗಳಲ್ಲಿ ವಿವರಣಾತ್ಮಕ ವಿಭಜಿತ ಪದರ',
        },
        hub: {
          label: 'ಉಬ್ಬಿದ ಹಬ್ ಮತ್ತು ಕೇಂದ್ರ ಬೋರ್',
          spec: 'ಕೇಂದ್ರ ವೃತ್ತಾಕಾರ ಥ್ರೂ-ಬೋರ್ + ಚಾಂಫರ್ ಅಂಚು',
        },
        shim: {
          label: 'ಫಾಸ್ಫರ್-ಕಂಚಿನ ಸೀಲಿಂಗ್ ಶಿಮ್',
          spec: 'ವಿವರಣಾತ್ಮಕ ಆಂತರಿಕ ಜೋಡಣೆ ಗ್ಯಾಸ್ಕೆಟ್',
        },
        channel: {
          label: 'ಮೆಟ್ಟಿಲು ಚಾನಲ್ ಮತ್ತು 3 ಆಂತರಿಕ ಲಗ್ ಪಾಕೆಟ್‌ಗಳು',
          spec: 'ಒಳಪದರ ವೃತ್ತಾಕಾರ ರಿಂಗ್ · 3 ಆಂತರಿಕ ಪಾಕೆಟ್‌ಗಳು',
        },
        rim: {
          label: '18-ರಂಧ್ರ ಹೊರ ರಿಮ್ ಮತ್ತು ಅಗಲ ಇಂಡೆಕ್ಸಿಂಗ್ ನಾಚ್',
          spec: '15 ಕ್ಲಿಯರೆನ್ಸ್ + 3 ಟ್ಯಾಪ್ಡ್ ರಂಧ್ರಗಳು · 1 ಅಗಲ ನಾಚ್',
        },
      },
    },
    'model-b': {
      code: 'ಮಾದರಿ B · 4-ರಂಧ್ರ ನಾಚ್ಡ್ ಕಾಲರ್',
      shortLabel: 'ಮಾದರಿ B · ನಾಚ್ಡ್ ಕಾಲರ್ (4H)',
      title: 'ಕೇಂದ್ರ ಬೋರ್, ರಿಮ್ ನಾಚ್ ಮತ್ತು 4 ರಂಧ್ರಗಳ ವೃತ್ತಾಕಾರ ಕಾಲರ್',
      geometrySummary:
        'ಸಂಕ್ಷಿಪ್ತ ಕಾಲರ್ ಜ್ಯಾಮಿತಿಯಿಂದ ಪಡೆಯಲಾಗಿದೆ: ಆಳವಾದ ಇಂಡೆಕ್ಸಿಂಗ್ ನಾಚ್, ಎರಡು-ಹಂತದ ಕೇಂದ್ರ ಹಬ್ ರಿಂಗ್, ಕೇಂದ್ರ ಥ್ರೂ ಬೋರ್ ಮತ್ತು 4 ಪರಿಧೀಯ ರಂಧ್ರಗಳು.',
      verifiedFeatures: [
        '1 ಕೇಂದ್ರ ವೃತ್ತಾಕಾರ ಥ್ರೂ-ಬೋರ್',
        '4 ಪರಿಧೀಯ ರಂಧ್ರಗಳು',
        'ಆಳವಾದ ರಿಮ್ ನಾಚ್',
        'ಎರಡು-ಹಂತದ ಕೇಂದ್ರ ಕಾಲರ್',
      ],
      callouts: {},
    },
    'model-c': {
      code: 'ಮಾದರಿ C · ಅನಿಯಮಿತ ಬ್ರಾಕೆಟ್',
      shortLabel: 'ಮಾದರಿ C · ಅನಿಯಮಿತ ಬ್ರಾಕೆಟ್',
      title: 'ಆಯತಾಕಾರ ತೆರೆಯುವಿಕೆ ಮತ್ತು 2 ಮೇಲ್ಭಾಗದ ರಂಧ್ರಗಳ ಅನಿಯಮಿತ ಶೀಟ್-ಮೆಟಲ್ ಬ್ರಾಕೆಟ್',
      geometrySummary:
        'ಅಸಮ್ಮಿತ ಶೀಟ್-ಮೆಟಲ್ ಬ್ರಾಕೆಟ್ ಜ್ಯಾಮಿತಿಯಿಂದ ಪಡೆಯಲಾಗಿದೆ: ಕೇಂದ್ರ ಆಯತಾಕಾರ ಕಿಟಕಿ, 2 ಮೇಲ್ಭಾಗದ ಮೌಂಟಿಂಗ್ ರಂಧ್ರಗಳು ಮತ್ತು ಉಬ್ಬಿದ ಬಾಸ್ ಪಿನ್.',
      verifiedFeatures: [
        'ಅಸಮ್ಮಿತ ಶೀಟ್-ಮೆಟಲ್ ಬಾಹ್ಯರೇಖೆ',
        '1 ಕೇಂದ್ರ ಆಯತಾಕಾರ ತೆರೆಯುವಿಕೆ',
        '2 ಮೇಲ್ಭಾಗದ ವೃತ್ತಾಕಾರ ಮೌಂಟಿಂಗ್ ರಂಧ್ರಗಳು',
        '1 ಉಬ್ಬಿದ ಸಿಲಿಂಡರಾಕಾರ ಲೊಕೇಟಿಂಗ್ ಬಾಸ್ ಪಿನ್',
      ],
      callouts: {},
    },
    'model-d': {
      code: 'ಮಾದರಿ D · ಏಕಕೇಂದ್ರ ಗ್ರೂವ್ ಫ್ಲೇಂಜ್',
      shortLabel: 'ಮಾದರಿ D · ಏಕಕೇಂದ್ರ ಫ್ಲೇಂಜ್ (18H)',
      title: 'ಆಳವಾದ ಏಕಕೇಂದ್ರ ಗ್ರೂವ್‌ಗಳು ಮತ್ತು 18 ಪರಿಧೀಯ ರಂಧ್ರಗಳ ನಿಖರ ಫ್ಲೇಂಜ್',
      geometrySummary:
        'ಮೆಟ್ಟಿಲು ಏಕಕೇಂದ್ರ ಲೇಥ್ ಗ್ರೂವ್‌ಗಳು, ಕೇಂದ್ರ ಬೋರ್, 3 ಆಂತರಿಕ ಲಗ್ ಪಾಕೆಟ್‌ಗಳು ಮತ್ತು 18 ಪರಿಧೀಯ ರಂಧ್ರಗಳು.',
      verifiedFeatures: [
        '1 ಕೇಂದ್ರ ವೃತ್ತಾಕಾರ ಥ್ರೂ-ಬೋರ್',
        '18 ಪರಿಧೀಯ ರಂಧ್ರಗಳು (3×6 ಗುಂಪು ವಿನ್ಯಾಸ)',
        'ದ್ವಿ ಏಕಕೇಂದ್ರ ಲೇಥ್ ಗ್ರೂವ್‌ಗಳು',
      ],
      callouts: {},
    },
  },
  hi: {
    'model-a': {
      code: 'सटीक फ्लैंज · 18-छिद्र ज्यामिति',
      shortLabel: 'सटीक फ्लैंज · 18-छिद्र ज्यामिति',
      title: '18 परिधीय छिद्रों और रिम नॉच वाला गोलाकार मशीनीकृत फ्लैंज',
      geometrySummary:
        'रिपॉजिटरी गोलाकार फ्लैंज ज्यामिति से प्राप्त: केंद्रीय थ्रू बोर, 3 आंतरिक लग पॉकेट के साथ स्टेप्ड चैनल, 3×6 समूहों में 18 परिधीय थ्रू-होल (15 क्लीयरेंस + 3 छोटे टैप्ड), और चौड़ा बाहरी-रिम नॉच।',
      verifiedFeatures: [
        '1 केंद्रीय गोलाकार थ्रू-बोर',
        '18 परिधीय छिद्र (3 समूह × 6)',
        '3 छोटे टैप्ड छिद्र (प्रति समूह 1)',
        '1 चौड़ा बाहरी-रिम इंडेक्सिंग नॉच',
        'स्टेप्ड वलयाकार चैनल + 3 आंतरिक लग पॉकेट',
      ],
      callouts: {
        fasteners: {
          label: '18 सॉकेट-कैप बोल्ट और वॉशर',
          spec: '3×6 क्लस्टर पैटर्न से मेल खाते 18 फास्टनर',
        },
        spacers: {
          label: '18 संरेखण स्पेसर स्लीव',
          spec: '18 छिद्र निर्देशांकों पर उदाहरणात्मक विघटित परत',
        },
        hub: {
          label: 'उभरा वलयाकार हब और केंद्रीय बोर',
          spec: 'केंद्रीय गोलाकार थ्रू-बोर + चैम्फर किनारे',
        },
        shim: {
          label: 'फॉस्फर-ब्रॉन्ज़ सीलिंग शिम',
          spec: 'उदाहरणात्मक आंतरिक असेंबली गैस्केट',
        },
        channel: {
          label: 'स्टेप्ड चैनल और 3 आंतरिक लग पॉकेट',
          spec: 'धँसी वलयाकार रिंग · 3 आंतरिक पॉकेट',
        },
        rim: {
          label: '18-छिद्र बाहरी रिम और चौड़ा इंडेक्सिंग नॉच',
          spec: '15 क्लीयरेंस + 3 टैप्ड छिद्र · 1 चौड़ा नॉच',
        },
      },
    },
    'model-b': {
      code: 'मॉडल B · 4-छिद्र नॉच्ड कॉलर',
      shortLabel: 'मॉडल B · नॉच्ड कॉलर (4H)',
      title: 'केंद्रीय बोर, रिम नॉच और 4 छिद्रों वाला कॉम्पैक्ट गोलाकार कॉलर',
      geometrySummary:
        'कॉम्पैक्ट कॉलर ज्यामिति से प्राप्त: गहरा इंडेक्सिंग नॉच, दो-चरणीय संकेंद्रित हब रिंग, केंद्रीय थ्रू बोर और 4 परिधीय छिद्र।',
      verifiedFeatures: [
        '1 केंद्रीय गोलाकार थ्रू-बोर',
        '4 परिधीय छिद्र',
        'गहरा रिम नॉच',
        'दो-चरणीय केंद्रीय संकेंद्रित कॉलर',
      ],
      callouts: {},
    },
    'model-c': {
      code: 'मॉडल C · अनियमित ब्रैकेट',
      shortLabel: 'मॉडल C · अनियमित ब्रैकेट',
      title: 'आयताकार ओपनिंग और 2 ऊपरी छिद्रों वाला अनियमित शीट-मेटल ब्रैकेट',
      geometrySummary:
        'असममित शीट-मेटल ब्रैकेट ज्यामिति से प्राप्त: केंद्रीय आयताकार विंडो, 2 ऊपरी माउंटिंग छिद्र और उभरा बॉस पिन।',
      verifiedFeatures: [
        'असममित शीट-मेटल बाहरी रूपरेखा',
        '1 केंद्रीय आयताकार ओपनिंग',
        '2 ऊपरी गोलाकार माउंटिंग छिद्र',
        '1 उभरा बेलनाकार लोकेटिंग बॉस पिन',
      ],
      callouts: {},
    },
    'model-d': {
      code: 'मॉडल D · संकेंद्रित ग्रूव फ्लैंज',
      shortLabel: 'मॉडल D · संकेंद्रित फ्लैंज (18H)',
      title: 'गहरे संकेंद्रित ग्रूव और 18 परिधीय छिद्रों वाला सटीक फ्लैंज',
      geometrySummary:
        'मल्टी-स्टेप्ड संकेंद्रित लेथ ग्रूव, केंद्रीय गोलाकार बोर, 3 आंतरिक लग पॉकेट और 18 परिधीय थ्रू-होल।',
      verifiedFeatures: [
        '1 केंद्रीय गोलाकार थ्रू-बोर',
        '18 परिधीय छिद्र (3×6 क्लस्टर लेआउट)',
        'दोहरे संकेंद्रित लेथ ग्रूव',
      ],
      callouts: {},
    },
  },
};

export function localizeInspectionCase(
  item: InspectionCase,
  language: LanguageCode,
): InspectionCase {
  if (language === 'en') return item;
  const tr = CASE_TRANSLATIONS[language][item.id];
  if (!tr) return item;

  return {
    ...item,
    partName: tr.partName,
    summaryReason: tr.summaryReason,
    warnings: tr.warnings.length > 0 ? tr.warnings : item.warnings,
    skippedFamilies: item.skippedFamilies.map((sf) => ({
      ...sf,
      reason: tr.skippedReasons[String(sf.family)] ?? sf.reason,
    })),
    features: item.features.map((f) => {
      const fTr = tr.features[f.id];
      if (!fTr) return f;
      return {
        ...f,
        label: fTr.label,
        positionText: fTr.positionText,
        warningText: fTr.warningText ?? f.warningText,
      };
    }),
    unknownFeatures: item.unknownFeatures.map((u) => {
      const uTr = tr.unknownFeatures[u.id];
      if (!uTr) return u;
      return {
        ...u,
        label: uTr.label,
        positionText: uTr.positionText,
        note: uTr.note,
      };
    }),
    assets: (item.assets ?? []).map((a) => ({
      ...a,
      label: tr.assetLabels[a.id] ?? a.label,
    })),
  };
}

export function localizeHistoryRow(
  row: HistoryRow,
  language: LanguageCode,
): HistoryRow {
  if (language === 'en') return row;
  const tr = CASE_TRANSLATIONS[language][row.caseId];
  return {
    ...row,
    partName: tr?.partName ?? row.partName,
    drawingCode:
      row.drawingCode === 'DRAWING-FREE'
        ? TRANSLATIONS[language].modes.drawingFree
        : row.drawingCode,
  };
}

export function localizeHardwareSpec(
  spec: HardwareModelSpec,
  language: LanguageCode,
): HardwareModelSpec {
  if (language === 'en') return spec;
  const tr = HARDWARE_SPEC_TRANSLATIONS[language][spec.id];
  if (!tr) return spec;
  return {
    ...spec,
    code: tr.code,
    shortLabel: tr.shortLabel,
    title: tr.title,
    geometrySummary: tr.geometrySummary,
    verifiedFeatures:
      tr.verifiedFeatures.length > 0 ? tr.verifiedFeatures : spec.verifiedFeatures,
    callouts: spec.callouts.map((c) => {
      const cTr = tr.callouts[c.id];
      return cTr ? { ...c, label: cTr.label, spec: cTr.spec } : c;
    }),
  };
}

export function getStatusLabel(
  status: FeatureStatus,
  language: LanguageCode,
): string {
  const s = TRANSLATIONS[language].statuses;
  switch (status) {
    case 'OK':
      return s.okLabel;
    case 'DETECTED':
      return s.detectedLabel;
    case 'DEVIATES':
      return s.deviatesLabel;
    case 'MISSING':
      return s.missingLabel;
    case 'NOT MEASURED':
      return s.notMeasuredLabel;
  }
}

export function getVerdictLabel(
  verdict: OverallVerdict,
  language: LanguageCode,
): string {
  const v = TRANSLATIONS[language].verdicts;
  switch (verdict) {
    case 'PERFECT':
      return v.perfect;
    case 'NOT CONFIRMED':
      return v.notConfirmed;
    case 'MISMATCH':
      return v.mismatch;
    case 'UNKNOWN PART':
      return v.unknownPart;
  }
}

export function getModeLabel(
  mode: InspectionMode,
  language: LanguageCode,
): string {
  const m = TRANSLATIONS[language].modes;
  return mode === 'drawing-based' ? m.drawingBased : m.drawingFree;
}

export function getShapeLabel(
  shape: PartShapeClass | null | undefined,
  language: LanguageCode,
): string {
  const s = TRANSLATIONS[language].shapes;
  switch (shape) {
    case 'round':
      return s.round;
    case 'rectangular':
      return s.rectangular;
    case 'polygon':
      return s.polygon;
    case 'irregular':
      return s.irregular;
    default:
      return s.unknown;
  }
}
