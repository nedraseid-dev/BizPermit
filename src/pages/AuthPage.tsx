import React, { useState } from 'react';
import { Shield, CheckCircle2, ChevronRight, Languages, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';

interface AuthPageProps {
  onLogin: (role: 'admin' | 'clerk' | 'owner') => void;
}

export default function AuthPage({ onLogin }: AuthPageProps) {
  const { language, setLanguage, t } = useLanguage();
  const [activeRole, setActiveRole] = useState<'admin' | 'clerk' | 'owner'>('admin');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      onLogin(activeRole);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Left Panel */}
      <div className="md:w-1/2 bg-slate-900 p-16 flex flex-col justify-between relative overflow-hidden text-white">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[140px] -mr-64 -mt-64" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[140px] -ml-64 -mb-64" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-24">
            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/40 rotate-3">
              <Shield size={32} className="text-white" />
            </div>
            <h1 className="text-lg font-black tracking-tighter text-blue-500">
              BIZPERMIT ETHIOPIA
            </h1>
          </div>

          <div className="space-y-8 max-w-xl">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-[9px] font-black uppercase tracking-[0.2em] text-blue-400">
                Official Government Portal
              </span>
              <h2 className="text-2xl lg:text-3xl font-bold leading-tight tracking-tight">
                {language === 'en' ? 'Digital Municipal Licensing.' : 'ዲጂታል የከተማ ፈቃድ።'}
              </h2>
              <p className="text-sm text-slate-400 font-medium leading-relaxed max-w-sm">
                Streamlining business growth across Addis Ababa with next-generation identity and permitting infrastructure.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 pt-6 border-t border-white/5">
              {[
                { en: 'Automated 90-day expiry triggers', am: 'ራስ-ሰር የ90 ቀን ማሳወቂያዎች' },
                { en: 'Transparent Audit Trails', am: 'ግልጽ የኦዲት መዝገቦች' },
                { en: 'Real-time Analytics Dashboard', am: 'የቀጥታ ትንታኔ ዳሽቦርድ' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-300 group">
                  <div className="w-8 h-8 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center group-hover:bg-blue-600/20 group-hover:border-blue-500/30 transition-all">
                    <CheckCircle2 size={14} className="text-blue-500 flex-shrink-0" />
                  </div>
                  <p className="text-xs font-semibold">{language === 'en' ? item.en : item.am}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">
          Digital Ethiopia 2025 • AACA Compliance
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-[40px] p-12 shadow-2xl shadow-slate-200/50 border border-slate-100">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h3 className="text-3xl font-bold text-slate-900 mb-2">{t('login')}</h3>
                <p className="text-slate-500 text-sm font-medium">Welcome back to your dashboard</p>
              </div>
              <button 
                onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
                className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-100 transition-all cursor-pointer border border-slate-100"
              >
                <Languages size={14} />
                {language === 'en' ? 'አማርኛ' : 'English'}
              </button>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-3">
                <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                <input 
                  type="email" 
                  disabled={isLoading}
                  defaultValue={activeRole === 'admin' ? 'admin@addisababa.gov.et' : activeRole === 'clerk' ? 'clerk.bole@aaca.gov.et' : 'dawit.bekele@habesha.com'}
                  className="w-full bg-slate-50 border border-slate-200 rounded-[20px] px-6 py-4.5 focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all font-semibold text-slate-900 placeholder:text-slate-400" 
                  placeholder="name@company.com"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">Password</label>
                <input 
                  type="password" 
                  disabled={isLoading}
                  defaultValue="••••••••"
                  className="w-full bg-slate-50 border border-slate-200 rounded-[20px] px-6 py-4.5 focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all font-semibold text-slate-900 placeholder:text-slate-400" 
                />
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="group relative w-full bg-blue-600 text-white rounded-[20px] py-5 font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/25 cursor-pointer overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <AnimatePresence mode="wait">
                    {isLoading ? (
                      <motion.div 
                        key="loading"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center justify-center gap-3"
                      >
                        <Loader2 size={18} className="animate-spin" />
                        <span>Verifying...</span>
                      </motion.div>
                    ) : (
                      <motion.div 
                        key="login"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center justify-center gap-2"
                      >
                        {t('login')}
                        <ChevronRight size={18} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </form>

            <div className="mt-10 pt-8 border-t border-slate-100 text-center">
              <p className="text-xs text-slate-400 font-medium">
                {language === 'en' ? 'Protected by Government Identity Services' : 'በመንግስት የማንነት አገልግሎት የተጠበቀ'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
