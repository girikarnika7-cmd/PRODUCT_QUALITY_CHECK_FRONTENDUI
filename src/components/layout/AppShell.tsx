import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Bell,
  History,
  LayoutDashboard,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  PlusCircle,
  Search,
  Settings,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { buildWorkspaceAlerts } from '../../lib/analyticsHelpers';
import type { LanguageCode } from '../../types/inspection';

export function AppShell() {
  const {
    language,
    setLanguage,
    t,
    profile,
    logoutDemo,
    allCases,
    setActiveCaseId,
    globalSearchQuery,
    setGlobalSearchQuery,
    emptyModePreview,
    setEmptyModePreview,
  } = useApp();

  const navigate = useNavigate();
  const location = useLocation();
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Open on tablet/desktop by default, closed on narrow mobile; user can toggle open/close at any time.
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true,
  );

  // On mobile (< 768px), auto-close the slide-over drawer when navigating to a new route.
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  }, [location.pathname]);

  const navItems = [
    { to: '/app', label: t.sidebar.overview, icon: LayoutDashboard, end: true },
    { to: '/app/new', label: t.sidebar.newInspection, icon: PlusCircle },
    { to: '/app/history', label: t.sidebar.historyAndReports, icon: History },
    { to: '/app/settings', label: t.sidebar.settings, icon: Settings },
  ];

  const workspaceAlerts = useMemo(
    () => buildWorkspaceAlerts(Object.values(allCases), language),
    [allCases, language],
  );

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = globalSearchQuery.trim();
    if (!q) return;
    navigate('/app/history');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F5F7] text-[#17232D]">
      {/* Industrial Precision Light Top Header */}
      <header className="no-print sticky top-0 z-40 border-b border-[#DCE3E8] bg-[#FFFFFF]">
        <div className="w-full px-3 sm:px-5 h-16 flex items-center justify-between gap-2 lg:gap-4">
          {/* Left: Sidebar Open/Close Toggle + Back to Home Page Arrow + Brand */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((open) => !open)}
              aria-label={sidebarOpen ? t.sidebar.closeNavAria : t.sidebar.openNavAria}
              aria-expanded={sidebarOpen}
              aria-controls="workspace-left-sidebar"
              title={sidebarOpen ? t.sidebar.closeNavAria : t.sidebar.openNavAria}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#DCE3E8] bg-[#F2F5F7] hover:bg-[#E9EFF2] text-xs font-medium text-[#17232D] transition-colors shrink-0 whitespace-nowrap"
            >
              {sidebarOpen ? (
                <PanelLeftClose className="w-4 h-4 text-[#087E8B]" aria-hidden="true" />
              ) : (
                <PanelLeftOpen className="w-4 h-4 text-[#087E8B]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {sidebarOpen ? t.sidebar.hideMenu : t.sidebar.openMenu}
              </span>
            </button>

            <Link
              to="/"
              aria-label={`${t.sidebar.backToPrefix} ${t.sidebar.publicSite}`}
              title={`${t.sidebar.backToPrefix} ${t.sidebar.publicSite}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#DCE3E8] bg-[#F2F5F7] hover:bg-[#E9EFF2] text-xs font-medium text-[#17232D] transition-colors shrink-0 whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#087E8B]" aria-hidden="true" />
              <span className="hidden md:inline">{t.sidebar.publicSite}</span>
            </Link>

            <Link
              to="/app"
              className="font-display text-xs sm:text-sm font-bold tracking-tight text-[#17232D] truncate min-w-0"
            >
              {t.brand}
            </Link>
          </div>

          {/* Right Utilities: Search, Notifications, Language, User Profile */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <form onSubmit={handleSearchSubmit} className="hidden md:block relative">
              <Search
                className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#647586]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={globalSearchQuery}
                onChange={(e) => setGlobalSearchQuery(e.target.value)}
                placeholder={t.common.searchPlaceholder}
                aria-label="Search parts, drawings, or inspections"
                className="w-44 lg:w-56 pl-8 pr-2.5 py-1.5 rounded-md border border-[#DCE3E8] bg-[#E9EFF2] text-xs text-[#17232D] placeholder:text-[#647586] focus:bg-white focus:outline-none focus:border-[#087E8B]"
              />
            </form>

            {/* Notification Alerts Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setAlertsOpen((v) => !v);
                  setProfileOpen(false);
                }}
                aria-label={t.header.alertsAria}
                aria-expanded={alertsOpen}
                className="relative p-2 rounded-md border border-[#DCE3E8] bg-[#F2F5F7] text-[#17232D] hover:border-[#087E8B] transition-colors"
              >
                <Bell className="w-4 h-4 text-[#087E8B]" aria-hidden="true" />
                {workspaceAlerts.length > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#DC5454] text-white text-[10px] font-mono font-bold flex items-center justify-center">
                    {workspaceAlerts.length}
                  </span>
                )}
              </button>

              {alertsOpen && (
                <div
                  role="dialog"
                  aria-label={t.header.alertsTitle}
                  className="absolute right-0 mt-2 w-80 sm:w-96 rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] shadow-xl z-50 overflow-hidden"
                >
                  <div className="px-4 py-2.5 border-b border-[#DCE3E8] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#17232D]">
                      {t.header.alertsTitle} ({workspaceAlerts.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => setAlertsOpen(false)}
                      aria-label={t.sidebar.closeSidebarAria}
                      className="text-[#647586] hover:text-[#17232D]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-[#E9EFF2]">
                    {workspaceAlerts.length === 0 ? (
                      <div className="px-4 py-6 text-center text-xs text-[#647586]">
                        {t.header.noAlerts}
                      </div>
                    ) : (
                      workspaceAlerts.map((alert) => (
                        <button
                          key={alert.id}
                          type="button"
                          onClick={() => {
                            setActiveCaseId(alert.caseId);
                            setAlertsOpen(false);
                            navigate('/app/results');
                          }}
                          className="w-full text-left px-4 py-2.5 transition-colors flex items-start gap-2.5 hover:bg-[#F2F5F7]"
                        >
                          <AlertTriangle
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              alert.severity === 'error'
                                ? 'text-[#DC5454]'
                                : 'text-[#E5A12A]'
                            }`}
                          />
                          <div className="min-w-0">
                            <div className="text-[11px] font-mono truncate text-[#087E8B] font-semibold">
                              {alert.caseId} · {alert.partName}
                            </div>
                            <div className="text-xs mt-0.5 line-clamp-2 text-[#455563]">
                              {alert.message}
                            </div>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <select
              aria-label="Workspace language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="px-2 py-1.5 rounded-md border border-[#DCE3E8] bg-[#F2F5F7] text-xs font-medium text-[#17232D] cursor-pointer"
            >
              <option value="en">EN</option>
              <option value="kn">KN</option>
              <option value="hi">HI</option>
            </select>

            {/* User Profile Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((v) => !v);
                  setAlertsOpen(false);
                }}
                aria-label={t.header.profileAria}
                aria-expanded={profileOpen}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#DCE3E8] bg-[#F2F5F7] hover:border-[#087E8B] text-xs text-[#17232D] transition-colors"
              >
                <User className="w-3.5 h-3.5 text-[#087E8B]" aria-hidden="true" />
                <span className="hidden sm:inline max-w-[96px] truncate font-medium">
                  {profile.fullName.split(' ')[0]}
                </span>
              </button>

              {profileOpen && (
                <div
                  role="dialog"
                  aria-label={t.header.profileAria}
                  className="absolute right-0 mt-2 w-72 rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] shadow-xl z-50 p-4 space-y-3"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#17232D]">
                      {profile.fullName}
                    </div>
                    <div className="text-[11px] truncate text-[#647586]">
                      {profile.companyName}
                    </div>
                    <div className="text-[10px] font-mono mt-0.5 text-[#087E8B]">
                      {t.common.demoTag}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#DCE3E8] space-y-2">
                    <label className="flex items-center justify-between gap-2 text-xs cursor-pointer text-[#455563]">
                      <span>{t.header.previewEmptyDataset}</span>
                      <input
                        type="checkbox"
                        checked={emptyModePreview}
                        onChange={(e) => setEmptyModePreview(e.target.checked)}
                        className="accent-[#087E8B]"
                      />
                    </label>
                    <Link
                      to="/app/settings"
                      onClick={() => setProfileOpen(false)}
                      className="block w-full text-left px-2.5 py-1.5 rounded text-xs text-[#17232D] hover:bg-[#E9EFF2]"
                    >
                      {t.sidebar.settings}
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        logoutDemo();
                        navigate('/login');
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded text-xs text-[#DC5454] hover:bg-[#DC5454]/10"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>{t.sidebar.logout}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Body: Collapsible Left Vertical Sidebar + Workspace Content */}
      <div className="flex-1 flex min-w-0 relative">
        {/* Mobile Backdrop when drawer is open */}
        {sidebarOpen && (
          <div
            aria-hidden="true"
            onClick={() => setSidebarOpen(false)}
            className="md:hidden fixed inset-0 top-16 z-30 bg-[#17232D]/40 backdrop-blur-[1px]"
          />
        )}

        {/* Collapsible Left Vertical Sidebar */}
        {sidebarOpen && (
          <aside
            id="workspace-left-sidebar"
            aria-label="Workspace navigation"
            className="no-print fixed md:sticky top-16 left-0 z-30 h-[calc(100vh-4rem)] w-60 shrink-0 border-r border-[#DCE3E8] bg-[#FFFFFF] flex flex-col justify-between overflow-y-auto"
          >
            <div className="p-3 space-y-3">
              <div className="px-2.5 py-1 flex items-center justify-between">
                <span className="text-[11px] font-mono font-semibold tracking-wider text-[#647586] uppercase">
                  {t.sidebar.menuTitle}
                </span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label={t.sidebar.closeSidebarAria}
                  className="p-1 rounded text-[#647586] hover:text-[#17232D] hover:bg-[#E9EFF2]"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Primary workspace navigation" className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#087E8B] text-white'
                            : 'text-[#455563] hover:bg-[#E9EFF2] hover:text-[#17232D]'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </NavLink>
                  );
                })}
              </nav>
            </div>

            <div className="p-3 border-t border-[#DCE3E8] space-y-2">
              <Link
                to="/"
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-[#455563] hover:bg-[#E9EFF2] hover:text-[#17232D] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#087E8B] shrink-0" aria-hidden="true" />
                <span>{t.sidebar.publicSite}</span>
              </Link>
              <div className="px-3 text-[11px] font-mono text-[#647586]">
                {t.common.demoTag} · {t.sidebar.localUiTag}
              </div>
            </div>
          </aside>
        )}

        {/* Active Page Viewport (expands cleanly when left sidebar is closed) */}
        <main className="flex-1 min-w-0 overflow-x-hidden px-3 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="max-w-[1440px] mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
