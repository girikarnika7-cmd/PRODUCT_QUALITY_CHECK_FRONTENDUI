import React, { createContext, useContext, useState } from 'react';
import type {
  DrawingAsset,
  HistoryRow,
  InspectionCase,
  InspectionMode,
  LanguageCode,
} from '../types/inspection';
import {
  INITIAL_DRAWINGS,
  INITIAL_HISTORY,
  SAMPLE_INSPECTION_CASES,
} from '../data/mockInspections';
import { TRANSLATIONS, type TranslationDictionary } from '../i18n/translations';

interface DemoProfile {
  fullName: string;
  companyName: string;
  email: string;
  role: string;
}

interface DemoNotifications {
  mismatchAlerts: boolean;
  guardBandWarnings: boolean;
  softWallAdvisories: boolean;
  dailyDigest: boolean;
}

interface DisplayPreferences {
  showFeatureIdsOnOverlay: boolean;
  reducedMotionOverride: boolean;
  defaultUnitLabel: 'mm' | 'px';
}

interface PendingInspectionConfig {
  mode: InspectionMode;
  partFileName: string | null;
  partPreviewUrl: string | null;
  drawingFileName: string | null;
  selectedDrawingId: string;
  referenceDimensionMm: string;
  targetCaseId: string;
}

interface AppContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationDictionary;
  isDemoAuthenticated: boolean;
  loginDemo: (email?: string, fullName?: string, companyName?: string) => void;
  logoutDemo: () => void;
  profile: DemoProfile;
  updateProfile: (next: Partial<DemoProfile>) => void;
  notifications: DemoNotifications;
  updateNotifications: (next: Partial<DemoNotifications>) => void;
  displayPrefs: DisplayPreferences;
  updateDisplayPrefs: (next: Partial<DisplayPreferences>) => void;
  drawings: DrawingAsset[];
  addDrawing: (drawing: DrawingAsset) => void;
  history: HistoryRow[];
  activeCaseId: string;
  setActiveCaseId: (caseId: string) => void;
  activeCase: InspectionCase;
  allCases: Record<string, InspectionCase>;
  pendingInspection: PendingInspectionConfig;
  setPendingInspection: React.Dispatch<
    React.SetStateAction<PendingInspectionConfig>
  >;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [isDemoAuthenticated, setIsDemoAuthenticated] = useState<boolean>(true);
  const [profile, setProfile] = useState<DemoProfile>({
    fullName: 'Ananya Deshmukh',
    companyName: 'Apex Precision Components Pvt. Ltd.',
    email: 'qa.lead@apexprecision.example',
    role: 'Lead Dimensional Inspector (Demo)',
  });
  const [notifications, setNotifications] = useState<DemoNotifications>({
    mismatchAlerts: true,
    guardBandWarnings: true,
    softWallAdvisories: true,
    dailyDigest: false,
  });
  const [displayPrefs, setDisplayPrefs] = useState<DisplayPreferences>({
    showFeatureIdsOnOverlay: true,
    reducedMotionOverride: false,
    defaultUnitLabel: 'mm',
  });

  const [drawings, setDrawings] = useState<DrawingAsset[]>(INITIAL_DRAWINGS);
  const [history] = useState<HistoryRow[]>(INITIAL_HISTORY);
  const [activeCaseId, setActiveCaseId] = useState<string>('INSP-2026-0842');
  const [pendingInspection, setPendingInspection] =
    useState<PendingInspectionConfig>({
      mode: 'drawing-based',
      partFileName: 'sample_flange_topdown.jpg',
      partPreviewUrl: null,
      drawingFileName: 'DWG-FLG-140-A.dxf',
      selectedDrawingId: 'drw-flange-01',
      referenceDimensionMm: '120',
      targetCaseId: 'INSP-2026-0842',
    });

  const loginDemo = (
    email?: string,
    fullName?: string,
    companyName?: string,
  ) => {
    setIsDemoAuthenticated(true);
    setProfile((prev) => ({
      ...prev,
      email: email || prev.email,
      fullName: fullName || prev.fullName,
      companyName: companyName || prev.companyName,
    }));
  };

  const logoutDemo = () => {
    setIsDemoAuthenticated(false);
  };

  const updateProfile = (next: Partial<DemoProfile>) => {
    setProfile((prev) => ({ ...prev, ...next }));
  };

  const updateNotifications = (next: Partial<DemoNotifications>) => {
    setNotifications((prev) => ({ ...prev, ...next }));
  };

  const updateDisplayPrefs = (next: Partial<DisplayPreferences>) => {
    setDisplayPrefs((prev) => ({ ...prev, ...next }));
  };

  const addDrawing = (drawing: DrawingAsset) => {
    setDrawings((prev) => [drawing, ...prev]);
  };

  const activeCase =
    SAMPLE_INSPECTION_CASES[activeCaseId] ??
    SAMPLE_INSPECTION_CASES['INSP-2026-0842'];

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t: TRANSLATIONS[language],
        isDemoAuthenticated,
        loginDemo,
        logoutDemo,
        profile,
        updateProfile,
        notifications,
        updateNotifications,
        displayPrefs,
        updateDisplayPrefs,
        drawings,
        addDrawing,
        history,
        activeCaseId,
        setActiveCaseId,
        activeCase,
        allCases: SAMPLE_INSPECTION_CASES,
        pendingInspection,
        setPendingInspection,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
