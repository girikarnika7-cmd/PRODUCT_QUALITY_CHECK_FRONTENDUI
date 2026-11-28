import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BarChart3,
  Camera,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  FolderKanban,
  History,
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
  Settings,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { LanguageCode } from '../../types/inspection';

export function AppShell() {
  const { language, setLanguage, t, profile, logoutDemo } = useApp();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const primarySidebarItems = [
    { to: '/app', label: t.sidebar.overview, icon: LayoutDashboard, end: true },
    { to: '/app/new', label: t.sidebar.newInspection, icon: PlusCircle },
    { to: '/app/camera', label: t.sidebar.cameraInspection, icon: Camera },
    { to: '/app/library', label: t.sidebar.drawingLibrary, icon: FolderKanban },
    { to: '/app/history', label: t.sidebar.inspectionHistory, icon: History },
    { to: '/app/analysis', label: t.sidebar.analysis, icon: BarChart3 },
    { to: '/app/reports', label: t.sidebar.reports, icon: FileSpreadsheet },
    { to: '/app/settings', label: t.sidebar.settings, icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F2F5F7] text-[#17232D] flex">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`no-print hidden md:flex flex-col border-r border-[#DCE3E8] bg-[#FFFFFF] transition-all duration-200 shrink-0 ${
          collapsed ? 'w-[72px]' : 'w-[250px]'
        }`}
      >
        <div className="h-16 px-4 border-b border-[#DCE3E8] flex items-center justify-between gap-2">
          {!collapsed && (
            <Link
              to="/"
              className="font-display text-sm font-bold tracking-tight text-[#17232D] truncate"
            >
              {t.brand}
            </Link>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="p-1.5 rounded-md border border-[#DCE3E8] text-[#455563] hover:bg-[#E9EFF2] shrink-0"
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1" aria-label="Workspace sidebar">
          {primarySidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#087E8B] text-white'
                      : 'text-[#455563] hover:bg-[#E9EFF2] hover:text-[#17232D]'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[#DCE3E8] space-y-1">
          <Link
            to="/"
            title={collapsed ? t.sidebar.publicSite : undefined}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-[#087E8B] hover:bg-[#E9EFF2] whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            {!collapsed && <span>{t.sidebar.publicSite}</span>}
          </Link>
          <button
            type="button"
            onClick={() => {
              logoutDemo();
              navigate('/login');
            }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-[#647586] hover:bg-[#E9EFF2] hover:text-[#17232D] whitespace-nowrap"
          >
            <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
            {!collapsed && <span>{t.sidebar.logout}</span>}
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="no-print h-16 bg-[#FFFFFF] border-b border-[#DCE3E8] px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle mobile navigation"
              className="md:hidden p-2 rounded-md border border-[#DCE3E8] text-[#17232D]"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>

            <Link
              to="/"
              aria-label={`Back to ${t.sidebar.publicSite}`}
              title={`Back to ${t.sidebar.publicSite}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#DCE3E8] bg-[#F2F5F7] hover:bg-[#E9EFF2] text-xs font-medium text-[#17232D] transition-colors shrink-0 whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#087E8B]" aria-hidden="true" />
              <span className="hidden sm:inline">{t.sidebar.publicSite}</span>
            </Link>

            <div className="flex items-center gap-2 text-xs text-[#647586] truncate">
              <span className="font-medium text-[#17232D] truncate">
                {profile.companyName}
              </span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden sm:inline text-[#087E8B] font-medium whitespace-nowrap">
                {t.common.demoTag}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <select
              aria-label="Workspace language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="px-2.5 py-1.5 rounded-md border border-[#DCE3E8] bg-[#F2F5F7] text-xs font-medium text-[#17232D] cursor-pointer"
            >
              <option value="en">EN</option>
              <option value="kn">KN (ಕನ್ನಡ)</option>
              <option value="hi">HI (हिन्दी)</option>
            </select>

            <Link
              to="/app/results"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#DCE3E8] text-xs font-medium text-[#17232D] hover:bg-[#E9EFF2] whitespace-nowrap shrink-0"
            >
              Latest Results
            </Link>

            <Link
              to="/app/new"
              className="px-3.5 py-1.5 rounded-md text-xs font-medium bg-[#087E8B] text-white hover:bg-[#066875] transition-colors whitespace-nowrap shrink-0"
            >
              {t.sidebar.newInspection}
            </Link>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="no-print md:hidden bg-[#FFFFFF] border-b border-[#DCE3E8] px-4 py-3 space-y-1">
            {primarySidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium ${
                      isActive
                        ? 'bg-[#087E8B] text-white'
                        : 'text-[#455563] hover:bg-[#E9EFF2]'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-[#087E8B] hover:bg-[#E9EFF2]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.sidebar.publicSite}</span>
            </Link>
          </div>
        )}

        {/* Active Page Viewport */}
        <main className="flex-1 min-w-0 overflow-x-hidden p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
