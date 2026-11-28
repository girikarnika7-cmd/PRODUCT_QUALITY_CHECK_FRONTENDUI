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
import { HistoryAndReportsPage } from './pages/HistoryAndReportsPage';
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
            <Route path="history" element={<HistoryAndReportsPage />} />
            <Route path="settings" element={<SettingsPage />} />

            {/* Clean redirects from consolidated routes */}
            <Route
              path="analysis"
              element={<Navigate to="/app/history?tab=analysis" replace />}
            />
            <Route
              path="reports"
              element={<Navigate to="/app/history?tab=reports" replace />}
            />
            <Route path="*" element={<Navigate to="/app" replace />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
