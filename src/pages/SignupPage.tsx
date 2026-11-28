import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SPRING_TRANSITION } from '../lib/motion';

export function SignupPage() {
  const { t, loginDemo } = useApp();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (companyName.trim().length < 2) {
      setError('Please enter your company name.');
      return;
    }
    if (!email.trim().includes('@')) {
      setError('Please enter a valid work email.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!acceptedTerms) {
      setError('Please acknowledge the frontend-only demo terms.');
      return;
    }

    loginDemo(email.trim(), fullName.trim(), companyName.trim());
    setSuccess(true);
  };

  return (
    <div className="min-h-screen bg-[#F2F5F7] precision-grid flex flex-col justify-center items-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SPRING_TRANSITION}
        className="w-full max-w-md bg-[#FFFFFF] border border-[#DCE3E8] rounded-xl p-6 sm:p-8"
      >
        <div className="mb-6">
          <div className="flex items-center justify-between gap-3">
            <Link
              to="/"
              className="font-display text-sm font-bold text-[#087E8B] tracking-tight"
            >
              {t.brand}
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#DCE3E8] bg-[#F2F5F7] hover:bg-[#E9EFF2] text-xs font-medium text-[#17232D] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#087E8B]" aria-hidden="true" />
              <span>{t.sidebar.publicSite}</span>
            </Link>
          </div>
          <h1 className="font-display text-2xl font-bold text-[#17232D] mt-3">
            {t.auth.signupTitle}
          </h1>
          <p className="text-xs text-[#647586] mt-1">{t.auth.signupSubtitle}</p>
        </div>

        {success ? (
          <div className="space-y-4">
            <div className="p-4 rounded-lg border border-[#16A36A]/35 bg-[#16A36A]/10 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#16A36A] shrink-0 mt-0.5" />
              <div className="text-xs text-[#17232D] leading-relaxed">
                <div className="font-semibold">Demo Workspace Ready</div>
                <p className="mt-1 text-[#455563]">
                  Local session configured for {fullName} ({companyName}). No credentials were transmitted.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app')}
              className="w-full py-2.5 px-4 rounded-lg bg-[#087E8B] text-white text-sm font-semibold hover:bg-[#066875] transition-colors"
            >
              Open Inspection Dashboard
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {error && (
              <div
                role="alert"
                className="px-3.5 py-2.5 rounded-lg border border-[#DC5454]/40 bg-[#DC5454]/10 text-xs font-medium text-[#DC5454]"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="signup-name"
                className="block text-xs font-medium text-[#17232D] mb-1"
              >
                {t.auth.fullNameLabel}
              </label>
              <input
                id="signup-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Rohan Kulkarni"
                className="w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-sm text-[#17232D] focus:outline-none focus:border-[#087E8B] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="signup-company"
                className="block text-xs font-medium text-[#17232D] mb-1"
              >
                {t.auth.companyNameLabel}
              </label>
              <input
                id="signup-company"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Precision Machining Works"
                className="w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-sm text-[#17232D] focus:outline-none focus:border-[#087E8B] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="signup-email"
                className="block text-xs font-medium text-[#17232D] mb-1"
              >
                {t.auth.emailLabel}
              </label>
              <input
                id="signup-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="rohan@company.com"
                className="w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-sm text-[#17232D] focus:outline-none focus:border-[#087E8B] focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="signup-pass"
                  className="block text-xs font-medium text-[#17232D] mb-1"
                >
                  {t.auth.passwordLabel}
                </label>
                <input
                  id="signup-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  className="w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-sm text-[#17232D] focus:outline-none focus:border-[#087E8B] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="signup-confirm"
                  className="block text-xs font-medium text-[#17232D] mb-1"
                >
                  {t.auth.confirmPasswordLabel}
                </label>
                <input
                  id="signup-confirm"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••"
                  className="w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-sm text-[#17232D] focus:outline-none focus:border-[#087E8B] focus:bg-white"
                />
              </div>
            </div>

            <label className="flex items-start gap-2 text-xs text-[#455563] pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 accent-[#087E8B]"
              />
              <span>{t.auth.termsText}</span>
            </label>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-[#087E8B] text-white text-sm font-semibold hover:bg-[#066875] transition-colors"
            >
              {t.auth.createAccountButton}
            </button>
          </form>
        )}

        <div className="mt-6 pt-4 border-t border-[#DCE3E8] flex items-center justify-between text-xs text-[#647586]">
          <span>{t.auth.hasAccount}</span>
          <Link to="/login" className="text-[#087E8B] font-semibold hover:underline">
            {t.auth.loginButton}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
