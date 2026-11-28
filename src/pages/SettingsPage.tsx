import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SPRING_TRANSITION } from '../lib/motion';
import type { LanguageCode } from '../types/inspection';

export function SettingsPage() {
  const {
    t,
    language,
    setLanguage,
    profile,
    updateProfile,
    notifications,
    updateNotifications,
    displayPrefs,
    updateDisplayPrefs,
  } = useApp();

  const [fullName, setFullName] = useState(profile.fullName);
  const [companyName, setCompanyName] = useState(profile.companyName);
  const [email, setEmail] = useState(profile.email);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName: fullName.trim() || profile.fullName,
      companyName: companyName.trim() || profile.companyName,
      email: email.trim() || profile.email,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_TRANSITION}
      className="space-y-6 max-w-4xl"
    >
      <div>
        <div className="text-xs font-mono text-[#087E8B] font-semibold">
          LOCAL UI PREFERENCES · LIGHT THEME
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D] mt-1">
          {t.inspection.settingsTitle}
        </h1>
      </div>

      {savedNotice && (
        <div className="px-4 py-2.5 rounded-lg border border-[#16A36A]/35 bg-[#16A36A]/10 text-xs font-medium text-[#16A36A] inline-flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Demo profile preferences updated locally.</span>
        </div>
      )}

      {/* Profile & Company Details */}
      <form
        onSubmit={handleSaveProfile}
        className="p-6 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-4"
      >
        <h2 className="text-base font-semibold text-[#17232D]">
          Demo Profile &amp; Company Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="set-fullname"
              className="block text-xs font-medium text-[#17232D] mb-1"
            >
              Inspector Name (Demo)
            </label>
            <input
              id="set-fullname"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-sm text-[#17232D]"
            />
          </div>

          <div>
            <label
              htmlFor="set-company"
              className="block text-xs font-medium text-[#17232D] mb-1"
            >
              Company Name (Editable Demo)
            </label>
            <input
              id="set-company"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-sm text-[#17232D]"
            />
          </div>

          <div>
            <label
              htmlFor="set-email"
              className="block text-xs font-medium text-[#17232D] mb-1"
            >
              Work Email (Demo)
            </label>
            <input
              id="set-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-sm text-[#17232D]"
            />
          </div>

          <div>
            <label
              htmlFor="set-lang"
              className="block text-xs font-medium text-[#17232D] mb-1"
            >
              Interface Language
            </label>
            <select
              id="set-lang"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-sm text-[#17232D]"
            >
              <option value="en">English (Default)</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
              <option value="hi">हिन्दी (Hindi)</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875]"
        >
          {t.common.save}
        </button>
      </form>

      {/* Notification & Display Toggles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3">
          <h2 className="text-base font-semibold text-[#17232D]">
            Notification Preferences (Local UI)
          </h2>
          {(
            [
              {
                key: 'mismatchAlerts',
                label: 'Highlight MISMATCH inspection verdicts',
              },
              {
                key: 'guardBandWarnings',
                label: 'Show guard-band NOT CONFIRMED notices',
              },
              {
                key: 'softWallAdvisories',
                label: 'Display soft hole wall uncertainty advisories',
              },
              {
                key: 'dailyDigest',
                label: 'Include daily batch summary reminder (Demo)',
              },
            ] as const
          ).map((item) => (
            <label
              key={item.key}
              className="flex items-center justify-between gap-3 py-1.5 text-xs text-[#455563] cursor-pointer"
            >
              <span>{item.label}</span>
              <input
                type="checkbox"
                checked={notifications[item.key]}
                onChange={(e) =>
                  updateNotifications({ [item.key]: e.target.checked })
                }
                className="accent-[#087E8B]"
              />
            </label>
          ))}
        </div>

        <div className="p-6 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-3">
          <h2 className="text-base font-semibold text-[#17232D]">
            Display Preferences
          </h2>

          <label className="flex items-center justify-between gap-3 py-1.5 text-xs text-[#455563] cursor-pointer">
            <span>Show feature IDs on annotated overlays</span>
            <input
              type="checkbox"
              checked={displayPrefs.showFeatureIdsOnOverlay}
              onChange={(e) =>
                updateDisplayPrefs({
                  showFeatureIdsOnOverlay: e.target.checked,
                })
              }
              className="accent-[#087E8B]"
            />
          </label>

          <label className="flex items-center justify-between gap-3 py-1.5 text-xs text-[#455563] cursor-pointer">
            <span>Reduce 3D motion intensity</span>
            <input
              type="checkbox"
              checked={displayPrefs.reducedMotionOverride}
              onChange={(e) =>
                updateDisplayPrefs({
                  reducedMotionOverride: e.target.checked,
                })
              }
              className="accent-[#087E8B]"
            />
          </label>

          <div className="pt-2 border-t border-[#DCE3E8] text-xs text-[#647586]">
            Theme: Industrial Precision Light Theme (locked in this version).
          </div>
        </div>
      </div>

      {/* About PRODUCT QUALITY CHECK */}
      <div className="p-6 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] space-y-2">
        <h2 className="text-base font-semibold text-[#17232D]">
          About PRODUCT QUALITY CHECK
        </h2>
        <p className="text-xs text-[#455563] leading-relaxed">
          PRODUCT QUALITY CHECK inspects machined and sheet-metal hardware against engineering drawings using ordinary top-down photographs, as well as drawing-free geometry measurement in pixels or reference-calibrated millimetres. This frontend prototype uses local mock datasets and browser-local file previews ready for future backend integration.
        </p>
      </div>
    </motion.div>
  );
}
