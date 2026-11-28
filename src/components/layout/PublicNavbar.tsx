import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Menu, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { LanguageCode } from '../../types/inspection';

export function PublicNavbar() {
  const { language, setLanguage, t } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t.nav.home, href: '#top' },
    { label: t.nav.features, href: '#features' },
    { label: t.nav.howItWorks, href: '#how-it-works' },
    { label: t.nav.technology, href: '#technology' },
    { label: t.nav.about, href: '#about' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 border-b border-[#DCE3E8]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand wordmark (single clean text element) */}
        <Link
          to="/"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#17232D] whitespace-nowrap shrink-0"
        >
          {t.brand}
        </Link>

        {/* Zone 2: 5 single-line text navigation links */}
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

        {/* Zone 3: Language selector, Login, Primary CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <label htmlFor="public-lang-select" className="sr-only">
            Language
          </label>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#DCE3E8] bg-[#F2F5F7] text-xs text-[#17232D]">
            <Globe className="w-3.5 h-3.5 text-[#647586]" aria-hidden="true" />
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
            className="px-3 py-1.5 text-sm font-medium text-[#17232D] hover:text-[#087E8B] transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.login}
          </Link>

          <Link
            to="/app/new"
            className="px-4 py-2 rounded-md text-sm font-medium bg-[#087E8B] text-white hover:bg-[#066875] transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.getStarted}
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2 rounded-md border border-[#DCE3E8] text-[#17232D]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DCE3E8] bg-[#FFFFFF] px-4 py-4 space-y-3">
          <nav className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 px-2 text-sm font-medium text-[#17232D] hover:bg-[#F2F5F7] rounded"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#DCE3E8] flex flex-wrap items-center justify-between gap-3">
            <select
              aria-label="Mobile language selector"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="px-2.5 py-1.5 rounded-md border border-[#DCE3E8] bg-[#F2F5F7] text-xs font-medium text-[#17232D]"
            >
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
              <option value="hi">हिन्दी (Hindi)</option>
            </select>
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 text-sm font-medium text-[#17232D] border border-[#DCE3E8] rounded-md"
              >
                {t.nav.login}
              </Link>
              <Link
                to="/app/new"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2 text-sm font-medium bg-[#087E8B] text-white rounded-md"
              >
                {t.nav.getStarted}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
