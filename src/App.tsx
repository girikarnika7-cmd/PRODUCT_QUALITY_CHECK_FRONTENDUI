import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AppShell } from './components/layout/AppShell';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { DashboardOverviewPage } from './pages/DashboardOverviewPage';
import { NewInspectionPage } from './pages/NewInspectionPage';
import { CameraInspectionPage } from './pages/CameraInspectionPage';
import { InspectionProcessPage } from './pages/InspectionProcessPage';
import { InspectionResultsPage } from './pages/InspectionResultsPage';
import { DrawingLibraryPage } from './pages/DrawingLibraryPage';
import { InspectionHistoryPage } from './pages/InspectionHistoryPage';
import { AnalysisPage } from './pages/AnalysisPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          <Route path="/app" element={<AppShell />}>
            <Route index element={<DashboardOverviewPage />} />
            <Route path="new" element={<NewInspectionPage />} />
            <Route path="camera" element={<CameraInspectionPage />} />
            <Route path="process" element={<InspectionProcessPage />} />
            <Route path="results" element={<InspectionResultsPage />} />
            <Route path="library" element={<DrawingLibraryPage />} />
            <Route path="history" element={<InspectionHistoryPage />} />
            <Route path="analysis" element={<AnalysisPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
