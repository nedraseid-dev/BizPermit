import React, { useState } from 'react';
import { ChevronRight, Languages, Loader2, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';

interface AuthPageProps {
  onLogin: (role: 'admin' | 'clerk' | 'owner', email?: string) => void;
  onBackToLanding?: () => void;
}

export default function AuthPage({ onLogin, onBackToLanding }: AuthPageProps) {
  const { language, setLanguage, t } = useLanguage();
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [activeRole, setActiveRole] = useState<'admin' | 'clerk' | 'owner'>('admin');
  const [isLoading, setIsLoading] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      const email = emailInput || roles.find((r) => r.id === activeRole)?.email || '';
      onLogin(activeRole, email);
      setIsLoading(false);
    }, 1200);
  };

  const roles: { id: 'admin' | 'clerk' | 'owner'; label: string; email: string }[] = [
    { id: 'admin', label: 'System Admin', email: 'admin@addisababa.gov.et' },
    { id: 'clerk', label: 'Municipal Clerk', email: 'clerk.bole@aaca.gov.et' },
    { id: 'owner', label: 'Business Owner', email: 'dawit.bekele@habesha.com' },
  ];

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#E5C158] flex flex-col justify-between items-center p-4 sm:p-6 md:p-8 relative overflow-hidden font-sans">
      {/* Top Header Bar */}
      <header className="w-full max-w-5xl flex items-center justify-between py-4 px-2">
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={onBackToLanding}>
          <svg
            viewBox="0 0 256 256"
            fill="currentColor"
            className="w-6 h-6 text-[#D4AF37] flex-shrink-0"
          >
            <path d="M 144 256 L 27.598 256 L 144 139.598 Z" />
            <path d="M 256 207.5 L 200 256 L 200 56 L 0 56 L 48 0 L 256 0 Z" />
            <path d="M 0 204.402 L 0 112 L 92.402 112 Z" />
          </svg>
          <span className="font-semibold text-base tracking-tight text-[#E5C158]">
            Boomerang
          </span>
        </div>

        {onBackToLanding && (
          <button
            onClick={onBackToLanding}
            className="flex items-center gap-1.5 text-xs text-[#A39171] hover:text-[#E5C158] font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            Back to Landing
          </button>
        )}
      </header>

      {/* Main Centered Card Container */}
      <div className="w-full max-w-md my-auto">
        <div className="bg-[#141414] border border-[#C5A059]/30 rounded-3xl p-8 sm:p-10 shadow-2xl shadow-black/90">
          {/* Card Header & Language Toggle */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="font-serif text-3xl font-normal tracking-tight text-[#E5C158]">
                {authMode === 'login' ? t('login') : 'Create Account'}
              </h2>
              <p className="text-xs text-[#A39171] font-medium mt-1">
                {authMode === 'login'
                  ? 'Welcome back to your financial platform'
                  : 'Start building conversational AI agents'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#C5A059]/30 bg-[#1A1A1A] hover:bg-[#222222] text-xs font-medium text-[#E5C158] transition-colors cursor-pointer"
            >
              <Languages size={13} />
              {language === 'en' ? 'አማርኛ' : 'English'}
            </button>
          </div>

          {/* Login / Sign Up Tab Switcher */}
          <div className="flex bg-[#1A1A1A] p-1 rounded-xl mb-6 border border-[#C5A059]/20">
            <button
              type="button"
              onClick={() => setAuthMode('login')}
              className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                authMode === 'login'
                  ? 'bg-[#C5A059] text-[#0C0C0C] font-semibold shadow-sm'
                  : 'text-[#A39171] hover:text-[#E5C158]'
              }`}
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('signup')}
              className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                authMode === 'signup'
                  ? 'bg-[#C5A059] text-[#0C0C0C] font-semibold shadow-sm'
                  : 'text-[#A39171] hover:text-[#E5C158]'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Role Selector */}
          <div className="mb-6">
            <label className="text-[11px] uppercase tracking-[0.15em] text-[#C5A059] font-medium block mb-2">
              SELECT PORTAL ROLE
            </label>
            <div className="grid grid-cols-3 gap-1.5 bg-[#1A1A1A] p-1 rounded-xl border border-[#C5A059]/20">
              {roles.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => {
                    setActiveRole(role.id);
                    setEmailInput(role.email);
                  }}
                  className={`py-2 px-2 text-[11px] font-medium rounded-lg transition-all truncate cursor-pointer text-center ${
                    activeRole === role.id
                      ? 'bg-[#141414] text-[#D4AF37] border border-[#C5A059]/40 shadow-sm font-semibold'
                      : 'text-[#A39171] hover:text-[#E5C158]'
                  }`}
                >
                  {role.label}
                </button>
              ))}
            </div>
          </div>

          {/* Auth Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-1.5">
              <Label className="text-[11px] uppercase tracking-[0.15em] text-[#C5A059] font-medium">
                Email Address
              </Label>
              <Input
                type="email"
                required
                disabled={isLoading}
                value={emailInput || roles.find((r) => r.id === activeRole)?.email}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="name@company.com"
                className="rounded-xl px-4 py-3 bg-[#1A1A1A] border-[#C5A059]/30 text-[#E5C158] placeholder:text-[#A39171]/50 focus:bg-[#141414] focus:border-[#D4AF37] focus:outline-none transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label className="text-[11px] uppercase tracking-[0.15em] text-[#C5A059] font-medium">
                  Password
                </Label>
                {authMode === 'login' && (
                  <a
                    href="#forgot"
                    className="text-xs text-[#A39171] hover:text-[#E5C158] transition-colors"
                  >
                    Forgot?
                  </a>
                )}
              </div>
              <Input
                type="password"
                required
                disabled={isLoading}
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••"
                className="rounded-xl px-4 py-3 bg-[#1A1A1A] border-[#C5A059]/30 text-[#E5C158] placeholder:text-[#A39171]/50 focus:bg-[#141414] focus:border-[#D4AF37] focus:outline-none transition-all"
              />
            </div>

            <div className="pt-3">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#C5A059] hover:bg-[#D4AF37] text-[#0C0C0C] rounded-xl py-3.5 font-bold text-sm cursor-pointer transition-colors flex items-center justify-center gap-2 shadow-xl shadow-[#C5A059]/20"
              >
                <AnimatePresence mode="wait">
                  {isLoading ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="flex items-center gap-2"
                    >
                      <Loader2 size={16} className="animate-spin text-[#0C0C0C]" />
                      <span>Authenticating...</span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="submit"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="flex items-center gap-1.5"
                    >
                      {authMode === 'login' ? 'Log In' : 'Create Account'}
                      <ChevronRight size={16} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>
            </div>
          </form>

          {/* Footer note inside card */}
          <div className="mt-6 pt-5 border-t border-[#C5A059]/15 text-center">
            <p className="text-xs text-[#A39171] font-normal">
              {authMode === 'login' ? (
                <>
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthMode('signup')}
                    className="font-medium text-[#E5C158] underline underline-offset-2 hover:opacity-80"
                  >
                    Sign up
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className="font-medium text-[#E5C158] underline underline-offset-2 hover:opacity-80"
                  >
                    Log in
                  </button>
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-4 text-center">
        <p className="text-xs text-[#8E8066] font-medium">
          Boomerang Conversational AI Platform • Secure Financial Access
        </p>
      </footer>
    </div>
  );
}