import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Building2, 
  FileText, 
  Bell, 
  BarChart3, 
  ShieldCheck, 
  Settings, 
  LogOut,
  Search,
  Languages,
  Menu,
  X,
  ChevronDown,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { BUSINESSES, PERMITS, AUDIT_LOGS } from '../data/mockData';

interface AdminShellProps {
  children: React.ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
  onLogout: () => void;
  user: { name: string; role: string; email: string };
}

export default function AdminShell({ children, currentPage, onPageChange, onLogout, user }: AdminShellProps) {
  const { language, setLanguage, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const searchResults = searchQuery.trim().length > 1 ? {
    businesses: BUSINESSES.filter(b => b.name.toLowerCase().includes(searchQuery.toLowerCase()) || b.tin.includes(searchQuery)).slice(0, 3),
    permits: PERMITS.filter(p => p.businessName.toLowerCase().includes(searchQuery.toLowerCase()) || p.permitNumber.includes(searchQuery)).slice(0, 3),
    logs: AUDIT_LOGS.filter(l => l.action.toLowerCase().includes(searchQuery.toLowerCase()) || l.target.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 3)
  } : null;

  const navItems = [
    { id: 'dashboard', label: t('dashboard'), icon: LayoutDashboard },
    { id: 'businesses', label: t('businesses'), icon: Building2 },
    { id: 'permits', label: t('permits'), icon: FileText },
    { id: 'notifications', label: t('notifications'), icon: Bell },
    { id: 'reports', label: t('reports'), icon: BarChart3 },
    { id: 'audit', label: t('audit'), icon: ShieldCheck },
    { id: 'profile', label: t('myProfile'), icon: User },
    { id: 'settings', label: t('settings'), icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#E5C158] flex overflow-hidden font-sans">
      {/* Sidebar - Gold & Dark Charcoal */}
      <aside 
        className="bg-[#080808] border-r border-[#C5A059]/20 text-[#E5C158] w-64 flex-shrink-0 relative z-50 flex flex-col"
      >
        <div className="p-8 border-b border-[#C5A059]/20 flex items-center gap-3 cursor-pointer" onClick={() => onPageChange('landing')}>
          <svg viewBox="0 0 256 256" fill="currentColor" className="w-6 h-6 text-[#D4AF37] flex-shrink-0">
            <path d="M 144 256 L 27.598 256 L 144 139.598 Z" />
            <path d="M 256 207.5 L 200 256 L 200 56 L 0 56 L 48 0 L 256 0 Z" />
            <path d="M 0 204.402 L 0 112 L 92.402 112 Z" />
          </svg>
          <div>
            <h1 className="font-semibold text-base tracking-tight text-[#E5C158] whitespace-nowrap">Boomerang</h1>
            <p className="text-[10px] font-medium text-[#C5A059] tracking-wider whitespace-nowrap uppercase">Financial AI Platform</p>
          </div>
        </div>

        <nav className="flex-1 py-8 px-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`
                w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium transition-all cursor-pointer group relative
                ${currentPage === item.id ? 'bg-[#C5A059]/15 text-[#E5C158] font-semibold' : 'text-[#A39171] hover:bg-[#141414] hover:text-[#E5C158]'}
              `}
            >
              {currentPage === item.id && (
                <motion.div layoutId="navIndicator" className="absolute left-0 w-1 h-6 bg-[#D4AF37] rounded-full" />
              )}
              <item.icon size={20} className={currentPage === item.id ? 'text-[#D4AF37]' : 'text-[#A39171] group-hover:text-[#E5C158]'} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[#C5A059]/20">
          <div className="bg-[#141414] border border-[#C5A059]/20 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#C5A059]/20 border border-[#C5A059]/30 flex items-center justify-center font-bold text-[#D4AF37] shadow-lg overflow-hidden">
               <User size={20} />
            </div>
            <div className="overflow-hidden">
              <p className="font-medium text-sm truncate text-[#E5C158]">{user.name}</p>
              <p className="text-[10px] font-medium text-[#C5A059] uppercase tracking-widest">{user.role}</p>
            </div>
            <button 
              onClick={onLogout}
              className="ml-auto p-2 text-[#A39171] hover:text-[#E5C158] transition-colors cursor-pointer"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative h-screen overflow-hidden bg-[#0C0C0C]">
        {/* Header */}
        <header className="h-20 bg-[#141414] border-b border-[#C5A059]/20 px-8 flex items-center justify-between z-40">
          <div className="flex items-center gap-8 flex-1">
            <div className="relative max-w-md w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C5A059]" size={18} />
              <input 
                type="text" 
                placeholder={t('searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearchResults(true);
                }}
                onFocus={() => setShowSearchResults(true)}
                className="w-full bg-[#1A1A1A] border border-[#C5A059]/20 py-3 pl-12 pr-4 rounded-xl text-sm font-medium text-[#E5C158] placeholder:text-[#A39171] focus:outline-none focus:border-[#D4AF37] transition-all"
              />

              {/* Search Results Dropdown */}
              <AnimatePresence>
                {showSearchResults && searchQuery.trim().length > 1 && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowSearchResults(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 z-50 max-h-[70vh] overflow-y-auto"
                    >
                      <div className="space-y-6">
                        {searchResults?.businesses.length ? (
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 px-2">Businesses</p>
                            <div className="space-y-1">
                              {searchResults.businesses.map(b => (
                                <button
                                  key={b.id}
                                  onClick={() => { setShowSearchResults(false); setSearchQuery(''); onPageChange('businesses'); }}
                                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-all text-left"
                                >
                                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs shrink-0">B</div>
                                  <div>
                                    <p className="text-sm font-bold text-slate-900 uppercase">{b.name}</p>
                                    <p className="text-[10px] text-slate-400 font-mono tracking-tighter">TIN: {b.tin}</p>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        ) : null}

                        {searchResults?.permits.length ? (
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 px-2">Permits</p>
                            <div className="space-y-1">
                              {searchResults.permits.map(p => (
                                <button
                                  key={p.id}
                                  onClick={() => { setShowSearchResults(false); setSearchQuery(''); onPageChange('permits'); }}
                                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-all text-left"
                                >
                                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs shrink-0">P</div>
                                  <div>
                                    <p className="text-sm font-bold text-slate-900 uppercase">License: {p.permitNumber}</p>
                                    <p className="text-[10px] text-slate-400 truncate">{p.businessName}</p>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        ) : null}

                        {searchResults?.logs.length ? (
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 px-2">Logs</p>
                            <div className="space-y-1">
                              {searchResults.logs.map(l => (
                                <button
                                  key={l.id}
                                  onClick={() => { setShowSearchResults(false); setSearchQuery(''); onPageChange('audit'); }}
                                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-all text-left"
                                >
                                  <div className="w-8 h-8 rounded-lg bg-slate-50 text-slate-400 flex items-center justify-center font-bold text-xs shrink-0">L</div>
                                  <div>
                                    <p className="text-xs font-bold text-slate-900 uppercase">{l.action}</p>
                                    <p className="text-[10px] text-slate-400">{l.target}</p>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        ) : null}

                        {!searchResults?.businesses.length && !searchResults?.permits.length && !searchResults?.logs.length && (
                          <div className="py-8 text-center">
                            <p className="text-sm font-bold text-slate-400">No results found for "{searchQuery}"</p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
              className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-100 transition-all cursor-pointer"
            >
              <Languages size={16} />
              {language === 'en' ? 'አማርኛ' : 'English'}
            </button>

            <div className="relative">
              <button className="p-2.5 text-slate-500 hover:bg-slate-50 rounded-xl transition-all relative cursor-pointer">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full" />
              </button>
            </div>

            <div className="h-8 w-[1px] bg-slate-200" />

            <div className="relative">
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-3 p-1.5 pr-3 hover:bg-slate-50 rounded-xl transition-all cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
                  {user.name.charAt(0)}
                </div>
                <div className="text-left hidden lg:block">
                  <p className="text-sm font-bold text-slate-900 leading-none mb-0.5">{user.name}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Bole Woreda 03</p>
                </div>
                <ChevronDown size={14} className={`text-slate-400 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 z-50 overflow-hidden"
                    >
                      <button 
                        onClick={() => { setIsProfileOpen(false); onPageChange('profile'); }}
                        className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 transition-all cursor-pointer flex items-center gap-3"
                      >
                        <User size={16} className="text-slate-400" />
                        <span className="text-sm font-bold text-slate-700">{t('accountProfile')}</span>
                      </button>
                      <button 
                        onClick={() => { setIsProfileOpen(false); onPageChange('settings'); }}
                        className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 transition-all cursor-pointer flex items-center gap-3"
                      >
                        <Settings size={16} className="text-slate-400" />
                        <span className="text-sm font-bold text-slate-700">{t('systemSettings')}</span>
                      </button>
                      <div className="my-2 border-t border-slate-50" />
                      <button 
                        onClick={() => { setIsProfileOpen(false); onLogout(); }}
                        className="w-full text-left px-4 py-3 rounded-xl hover:bg-rose-50 transition-all cursor-pointer flex items-center gap-3 group"
                      >
                        <LogOut size={16} className="text-slate-400 group-hover:text-rose-500" />
                        <span className="text-sm font-bold text-slate-700 group-hover:text-rose-600">{t('logout')}</span>
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Content Viewport */}
        <div className="flex-1 overflow-y-auto px-8 py-8 scroll-smooth">
          <div className="w-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
