import React, { useState, useEffect } from 'react';
import { ArrowLeft, Languages } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export type PortalRole = 'admin' | 'clerk' | 'owner';

interface AuthPageProps {
  initialRole?: PortalRole;
  onLogin: (role: PortalRole, email?: string, fullName?: string) => void;
  onBackToLanding?: () => void;
}

const ROLES: {
  id: PortalRole;
  label: string;
  defaultName: string;
  email: string;
}[] = [
  {
    id: 'admin',
    label: 'System Admin',
    defaultName: 'Lidya Girma',
    email: 'admin@addisababa.gov.et',
  },
  {
    id: 'clerk',
    label: 'Municipal Clerk',
    defaultName: 'Kassahun Tadesse',
    email: 'clerk.bole@aaca.gov.et',
  },
  {
    id: 'owner',
    label: 'Business Owner',
    defaultName: 'Dawit Bekele',
    email: 'dawit.bekele@habesha.com',
  },
];

export default function AuthPage({
  initialRole = 'admin',
  onLogin,
  onBackToLanding,
}: AuthPageProps) {
  const { language, setLanguage } = useLanguage();
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [activeRole, setActiveRole] = useState<PortalRole>(initialRole);

  const currentRole = ROLES.find((r) => r.id === activeRole) || ROLES[0];

  const [fullNameInput, setFullNameInput] = useState(currentRole.defaultName);
  const [emailInput, setEmailInput] = useState(currentRole.email);
  const [passwordInput, setPasswordInput] = useState('••••••••••••');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const cfg = ROLES.find((r) => r.id === initialRole) || ROLES[0];
    setActiveRole(cfg.id);
    setFullNameInput(cfg.defaultName);
    setEmailInput(cfg.email);
    setPasswordInput('••••••••••••');
    setErrorMsg('');
  }, [initialRole]);

  const handleSelectRole = (roleId: PortalRole) => {
    const cfg = ROLES.find((r) => r.id === roleId) || ROLES[0];
    setActiveRole(roleId);
    setFullNameInput(cfg.defaultName);
    setEmailInput(cfg.email);
    setPasswordInput('••••••••••••');
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = emailInput.trim();
    if (authMode === 'signup' && !fullNameInput.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!passwordInput || passwordInput.trim().length < 4) {
      setErrorMsg('Password must be at least 4 characters.');
      return;
    }
    setErrorMsg('');
    onLogin(activeRole, trimmedEmail, fullNameInput.trim());
  };

  return (
    <div className="h-screen overflow-hidden bg-[#F6F3EC] text-[#1D1612] flex flex-col justify-between font-sans selection:bg-[#E0522D] selection:text-white">
      {/* Top Bar */}
      <header className="h-14 border-b border-[#E2DBD0] bg-[#FAF8F4] px-6 flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={onBackToLanding}
          className="flex items-center gap-2.5 text-base font-display font-semibold tracking-tight text-[#1D1612] cursor-pointer"
        >
          <span className="grid grid-cols-3 gap-0.5 w-4 h-3.5" aria-hidden="true">
            <span className="bg-[#1D1612] w-1 h-1" />
            <span className="bg-[#1D1612] w-1 h-1" />
            <span className="bg-[#E0522D] w-1 h-1" />
            <span className="bg-[#1D1612] w-1 h-1" />
            <span className="bg-[#E0522D] w-1 h-1" />
            <span className="bg-[#1D1612] w-1 h-1" />
          </span>
          <span>bizpermit</span>
        </button>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-[#F6F3EC] border border-[#D5CEC2] text-xs font-medium text-[#1D1612] hover:border-[#1D1612] transition-colors cursor-pointer"
          >
            <Languages size={13} />
            <span>{language === 'en' ? 'አማርኛ' : 'English'}</span>
          </button>
          {onBackToLanding && (
            <button
              type="button"
              onClick={onBackToLanding}
              className="flex items-center gap-1.5 text-xs font-medium text-[#574C44] hover:text-[#1D1612] transition-colors cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>Back</span>
            </button>
          )}
        </div>
      </header>

      {/* Centered Fixed Auth Card */}
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-[420px] bg-[#FAF8F4] border border-[#D5CEC2] p-7 sm:p-8">
          <h1 className="text-2xl font-display font-semibold text-[#1D1612] tracking-tight mb-5">
            {authMode === 'login' ? 'Sign In' : 'Sign Up'}
          </h1>

          {/* Sign In / Sign Up Switcher */}
          <div className="grid grid-cols-2 bg-[#EFECE4] p-1 border border-[#D5CEC2] mb-5">
            <button
              type="button"
              onClick={() => {
                setAuthMode('login');
                setErrorMsg('');
              }}
              className={`py-2 text-xs font-medium transition-colors cursor-pointer ${
                authMode === 'login'
                  ? 'bg-[#1D1612] text-white font-semibold'
                  : 'text-[#6E6258] hover:text-[#1D1612]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('signup');
                setErrorMsg('');
              }}
              className={`py-2 text-xs font-medium transition-colors cursor-pointer ${
                authMode === 'signup'
                  ? 'bg-[#1D1612] text-white font-semibold'
                  : 'text-[#6E6258] hover:text-[#1D1612]'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Role Selector */}
          <div className="mb-5">
            <label className="block text-[11px] font-mono uppercase tracking-wider text-[#6E6258] mb-1.5">
              Role
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {ROLES.map((r) => {
                const isSelected = activeRole === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleSelectRole(r.id)}
                    className={`py-2 px-2 border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#E0522D] border-[#E0522D] text-white font-semibold'
                        : 'bg-white border-[#D5CEC2] text-[#4A4039] hover:border-[#1D1612]'
                    }`}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mb-4 p-2.5 bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#DC2626]"
            >
              {errorMsg}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {authMode === 'signup' && (
              <div>
                <label
                  htmlFor="auth-fullname"
                  className="block text-xs font-medium text-[#4A4039] mb-1"
                >
                  Full Name
                </label>
                <input
                  id="auth-fullname"
                  type="text"
                  required
                  value={fullNameInput}
                  onChange={(e) => setFullNameInput(e.target.value)}
                  placeholder="Enter full name"
                  className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612] focus:outline-none focus:border-[#1D1612]"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-xs font-medium text-[#4A4039] mb-1"
              >
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="name@aaca.gov.et"
                className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs font-mono text-[#1D1612] focus:outline-none focus:border-[#1D1612]"
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="block text-xs font-medium text-[#4A4039] mb-1"
              >
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612] focus:outline-none focus:border-[#1D1612]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-[#E0522D] hover:bg-[#C84320] text-white text-xs font-semibold transition-colors cursor-pointer mt-2"
            >
              {authMode === 'login' ? 'Sign In' : 'Sign Up'}
            </button>
          </form>
        </div>
      </main>

      <footer className="h-10 flex items-center justify-center text-[11px] text-[#7D7065] border-t border-[#E2DBD0] bg-[#FAF8F4] shrink-0">
        © 2026 BizPermit
      </footer>
    </div>
  );
}