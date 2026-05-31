import React, { useState } from 'react';
import { Shield, CheckCircle2, ChevronRight, Languages, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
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
    setTimeout(() => {
      onLogin(activeRole);
      setIsLoading(false);
    }, 1500);
  };

  const roles: { id: 'admin' | 'clerk' | 'owner'; label: string; email: string }[] = [
    { id: 'admin', label: 'System Admin', email: 'admin@addisababa.gov.et' },
    { id: 'clerk', label: 'Municipal Clerk', email: 'clerk.bole@aaca.gov.et' },
    { id: 'owner', label: 'Business Owner', email: 'dawit.bekele@habesha.com' },
  ];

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
            <h1 className="text-lg font-black tracking-tighter text-blue-500">BIZPERMIT ETHIOPIA</h1>
          </div>

          <div className="space-y-8 max-w-xl">
            <div className="space-y-4">
              <Badge variant="outline" className="border-blue-500/20 bg-blue-500/10 text-blue-400 text-[9px] font-black uppercase tracking-[0.2em] rounded-full px-3 py-1">
                Official Government Portal
              </Badge>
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
          <Card className="rounded-[40px] border-slate-100 shadow-2xl shadow-slate-200/50">
            <CardContent className="p-12">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-2">{t('login')}</h3>
                  <p className="text-slate-500 text-sm font-medium">Welcome back to your dashboard</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
                  className="flex items-center gap-2 rounded-xl text-xs font-bold cursor-pointer"
                >
                  <Languages size={14} />
                  {language === 'en' ? 'አማርኛ' : 'English'}
                </Button>
              </div>

              {/* Role Selector */}
              <div className="flex gap-2 mb-8 bg-slate-100 p-1 rounded-2xl">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => setActiveRole(role.id)}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeRole === role.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    {role.label}
                  </button>
                ))}
              </div>

              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <Label className="text-[11px] font-black text-slate-500 uppercase tracking-widest">
                    Email Address
                  </Label>
                  <Input
                    type="email"
                    disabled={isLoading}
                    value={roles.find(r => r.id === activeRole)?.email}
                    readOnly
                    className="rounded-2xl px-6 py-6 bg-slate-50 border-slate-200 font-semibold text-slate-900 focus-visible:ring-blue-500/20"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-[11px] font-black text-slate-500 uppercase tracking-widest">
                    Password
                  </Label>
                  <Input
                    type="password"
                    disabled={isLoading}
                    defaultValue="password"
                    className="rounded-2xl px-6 py-6 bg-slate-50 border-slate-200 font-semibold text-slate-900 focus-visible:ring-blue-500/20"
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-2xl py-6 font-black text-xs uppercase tracking-widest shadow-2xl shadow-blue-500/25 cursor-pointer transition-all"
                  >
                    <AnimatePresence mode="wait">
                      {isLoading ? (
                        <motion.div
                          key="loading"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="flex items-center gap-3"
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
                          className="flex items-center gap-2"
                        >
                          {t('login')}
                          <ChevronRight size={18} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Button>
                </div>
              </form>

              <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                <p className="text-xs text-slate-400 font-medium">
                  {language === 'en' ? 'Protected by Government Identity Services' : 'በመንግስት የማንነት አገልግሎት የተጠበቀ'}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}