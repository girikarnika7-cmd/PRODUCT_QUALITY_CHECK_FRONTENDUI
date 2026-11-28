import { Link } from 'react-router-dom';
import { Globe } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { LanguageCode } from '../../types/inspection';

export function PublicNavbar() {
  const { language, setLanguage, t } = useApp();

  const navLinks = [
    { label: t.nav.home, href: '#top' },
    { label: t.nav.features, href: '#features' },
    { label: t.nav.howItWorks, href: '#how-it-works' },
    { label: t.nav.technology, href: '#technology' },
    { label: t.nav.about, href: '#about' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 border-b border-[#DCE3E8]">
      <div className="max-w-[1360px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Brand wordmark */}
        <Link
          to="/"
          className="font-display text-xs sm:text-lg font-bold tracking-tight text-[#17232D] truncate min-w-0"
        >
          {t.brand}
        </Link>

        {/* Zone 2: Desktop horizontal navigation (5 links max, no hamburger) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#455563]"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#087E8B] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#087E8B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language selector, Login, Start Inspection */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <label htmlFor="public-lang-select" className="sr-only">
            Language
          </label>
          <div className="inline-flex items-center gap-1 px-1.5 sm:px-2.5 py-1.5 rounded-md border border-[#DCE3E8] bg-[#F2F5F7] text-[11px] sm:text-xs text-[#17232D]">
            <Globe className="w-3.5 h-3.5 text-[#647586] hidden sm:block" aria-hidden="true" />
            <select
              id="public-lang-select"
              aria-label="Select language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="bg-transparent font-medium focus:outline-none cursor-pointer"
            >
              <option value="en">EN</option>
              <option value="kn">KN (ಕನ್ನಡ)</option>
              <option value="hi">HI (हिन्दी)</option>
            </select>
          </div>

          <Link
            to="/login"
            className="hidden sm:inline-block px-3 py-1.5 text-sm font-medium text-[#17232D] hover:text-[#087E8B] transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.login}
          </Link>

          <Link
            to="/app/new"
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-md text-[11px] sm:text-sm font-medium bg-[#087E8B] text-white hover:bg-[#066875] transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.getStarted}
          </Link>
        </div>
      </div>

      {/* Compact horizontally scrollable tab bar on mobile/tablet (no hamburger menu) */}
      <nav
        aria-label="Mobile section navigation"
        className="lg:hidden border-t border-[#E9EFF2] bg-[#F8FAFB] px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-medium text-[#455563]"
      >
        {navLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="whitespace-nowrap shrink-0 py-1 px-2 rounded hover:bg-[#E9EFF2] hover:text-[#087E8B] transition-colors"
          >
            {item.label}
          </a>
        ))}
        <Link
          to="/login"
          className="sm:hidden whitespace-nowrap shrink-0 py-1 px-2 rounded text-[#087E8B] font-semibold"
        >
          {t.nav.login}
        </Link>
      </nav>
    </header>
  );
}
