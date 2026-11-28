import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SPRING_TRANSITION } from '../lib/motion';

export function LoginPage() {
  const { t, loginDemo } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [forgotNotice, setForgotNotice] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (password.trim().length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    loginDemo(trimmedEmail);
    navigate('/app');
  };

  const handleQuickDemo = () => {
    loginDemo('qa.lead@apexprecision.example');
    navigate('/app');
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
            {t.auth.loginTitle}
          </h1>
          <p className="text-xs text-[#647586] mt-1">{t.auth.loginSubtitle}</p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 px-3.5 py-2.5 rounded-lg border border-[#DC5454]/40 bg-[#DC5454]/10 text-xs font-medium text-[#DC5454]"
          >
            {error}
          </div>
        )}

        {forgotNotice && (
          <div className="mb-4 px-3.5 py-2.5 rounded-lg border border-[#3985D6]/40 bg-[#3985D6]/10 text-xs text-[#17232D]">
            Demo environment: use &ldquo;{t.auth.demoLoginButton}&rdquo; below or any 6+ character password.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="block text-xs font-medium text-[#17232D] mb-1.5"
            >
              {t.auth.emailLabel}
            </label>
            <div className="relative">
              <Mail
                className="w-4 h-4 text-[#647586] absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="inspector@company.com"
                className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-sm text-[#17232D] focus:outline-none focus:border-[#087E8B] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-medium text-[#17232D] mb-1.5"
            >
              {t.auth.passwordLabel}
            </label>
            <div className="relative">
              <Lock
                className="w-4 h-4 text-[#647586] absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="w-full pl-9 pr-10 py-2.5 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-sm text-[#17232D] focus:outline-none focus:border-[#087E8B] focus:bg-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#647586] hover:text-[#17232D]"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="inline-flex items-center gap-2 text-[#455563] cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="accent-[#087E8B]"
              />
              <span>{t.auth.rememberMe}</span>
            </label>

            <button
              type="button"
              onClick={() => setForgotNotice(true)}
              className="text-[#087E8B] hover:underline font-medium"
            >
              {t.auth.forgotPassword}
            </button>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-lg bg-[#087E8B] text-white text-sm font-semibold hover:bg-[#066875] transition-colors"
          >
            {t.auth.loginButton}
          </button>
        </form>

        <div className="mt-3">
          <button
            type="button"
            onClick={handleQuickDemo}
            className="w-full py-2.5 px-4 rounded-lg border border-[#DCE3E8] bg-[#F2F5F7] text-sm font-semibold text-[#17232D] hover:bg-[#E9EFF2] transition-colors"
          >
            {t.auth.demoLoginButton}
          </button>
        </div>

        <div className="mt-6 pt-4 border-t border-[#DCE3E8] flex items-center justify-between text-xs text-[#647586]">
          <span>{t.auth.noAccount}</span>
          <Link to="/signup" className="text-[#087E8B] font-semibold hover:underline">
            Create Account
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
