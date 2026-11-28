import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type {
  HistoryRow,
  InspectionCase,
  InspectionJobStatus,
  InspectionMode,
  LanguageCode,
  PartModuleRecord,
  SelectedUploadFile,
} from '../types/inspection';
import {
  defaultInspectionProvider,
  type CreatePartModuleInput,
} from '../services/inspectionProvider';
import { TRANSLATIONS, type TranslationDictionary } from '../i18n/translations';
import {
  localizeHistoryRow,
  localizeInspectionCase,
} from '../i18n/localizedData';

const LANG_STORAGE_KEY = 'pqc_lang';

function readStoredLanguage(): LanguageCode {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'kn' || saved === 'hi') {
        return saved;
      }
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'en';
}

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

export interface PendingInspectionConfig {
  mode: InspectionMode;
  partImage: SelectedUploadFile | null;
  dxfFile: SelectedUploadFile | null;
  stepFile: SelectedUploadFile | null;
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
  parts: PartModuleRecord[];
  addPartModule: (input: CreatePartModuleInput) => Promise<PartModuleRecord>;
  history: HistoryRow[];
  activeCaseId: string;
  setActiveCaseId: (caseId: string) => void;
  activeCase: InspectionCase | null;
  allCases: Record<string, InspectionCase>;
  pendingInspection: PendingInspectionConfig;
  setPendingInspection: React.Dispatch<
    React.SetStateAction<PendingInspectionConfig>
  >;
  jobStatus: InspectionJobStatus;
  setJobStatus: React.Dispatch<React.SetStateAction<InspectionJobStatus>>;
  globalSearchQuery: string;
  setGlobalSearchQuery: (q: string) => void;
  emptyModePreview: boolean;
  setEmptyModePreview: (empty: boolean) => void;
  dataLoading: boolean;
  dataError: string | null;
  reloadProviderData: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(() => readStoredLanguage());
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

  const [parts, setParts] = useState<PartModuleRecord[]>([]);
  const [history, setHistory] = useState<HistoryRow[]>([]);
  const [allCases, setAllCases] = useState<Record<string, InspectionCase>>({});
  const [activeCaseId, setActiveCaseId] = useState<string>('INSP-2026-0842');
  const [dataLoading, setDataLoading] = useState<boolean>(true);
  const [dataError, setDataError] = useState<string | null>(null);
  const [emptyModePreview, setEmptyModePreview] = useState<boolean>(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');

  const [jobStatus, setJobStatus] = useState<InspectionJobStatus>({
    jobId: 'idle',
    state: 'idle',
    stageLabel: '',
    progressPct: null,
    errorMessage: null,
    resultCaseId: null,
  });

  const [pendingInspection, setPendingInspection] =
    useState<PendingInspectionConfig>({
      mode: 'drawing-based',
      partImage: null,
      dxfFile: null,
      stepFile: null,
      partFileName: null,
      partPreviewUrl: null,
      drawingFileName: 'DWG-FLG-140-A.dxf',
      selectedDrawingId: 'drw-flange-01',
      referenceDimensionMm: '',
      targetCaseId: 'INSP-2026-0842',
    });

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(LANG_STORAGE_KEY, lang);
      }
    } catch {
      // Ignore storage write errors
    }
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  const reloadProviderData = async () => {
    setDataLoading(true);
    setDataError(null);
    try {
      const [loadedParts, loadedHistory, loadedCases] = await Promise.all([
        defaultInspectionProvider.listParts(),
        defaultInspectionProvider.listHistory(),
        defaultInspectionProvider.listCases(),
      ]);
      setParts(loadedParts);
      setHistory(loadedHistory);
      setAllCases(loadedCases);
    } catch (err) {
      setDataError(
        err instanceof Error
          ? err.message
          : 'Unable to load inspection data from provider.',
      );
    } finally {
      setDataLoading(false);
    }
  };

  useEffect(() => {
    void reloadProviderData();
  }, []);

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

  const addPartModule = async (input: CreatePartModuleInput) => {
    const created = await defaultInspectionProvider.createPart(input);
    setParts((prev) => [created, ...prev]);
    return created;
  };

  const effectiveParts = emptyModePreview ? [] : parts;

  const effectiveHistory = useMemo(
    () =>
      emptyModePreview
        ? []
        : history.map((row) => localizeHistoryRow(row, language)),
    [emptyModePreview, history, language],
  );

  const effectiveCases = useMemo(() => {
    if (emptyModePreview) return {};
    const localized: Record<string, InspectionCase> = {};
    for (const [key, item] of Object.entries(allCases)) {
      localized[key] = localizeInspectionCase(item, language);
    }
    return localized;
  }, [emptyModePreview, allCases, language]);

  const effectiveActiveCase = emptyModePreview
    ? null
    : effectiveCases[activeCaseId] ?? Object.values(effectiveCases)[0] ?? null;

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
        parts: effectiveParts,
        addPartModule,
        history: effectiveHistory,
        activeCaseId,
        setActiveCaseId,
        activeCase: effectiveActiveCase,
        allCases: effectiveCases,
        pendingInspection,
        setPendingInspection,
        jobStatus,
        setJobStatus,
        globalSearchQuery,
        setGlobalSearchQuery,
        emptyModePreview,
        setEmptyModePreview,
        dataLoading,
        dataError,
        reloadProviderData,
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
