import React, { useState } from 'react';
import { 
  Building2, 
  FileText, 
  Bell, 
  ShieldCheck, 
  Clock, 
  Plus, 
  Download, 
  LogOut, 
  Languages,
  ArrowRight,
  TrendingUp,
  MapPin,
  ChevronRight,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { BUSINESSES, PERMITS } from '../data/mockData';

interface OwnerPortalProps {
  onLogout: () => void;
}

export default function OwnerPortal({ onLogout }: OwnerPortalProps) {
  const { language, setLanguage, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'overview' | 'permits' | 'notifications'>('overview');

  // Simulate logged in owner (Dawit Bekele)
  const myBusiness = BUSINESSES.find(b => b.owner === 'Dawit Bekele');
  const myPermits = PERMITS.filter(p => p.owner === 'Dawit Bekele');

  if (!myBusiness) return <div className="p-20 text-center font-bold text-slate-400">Account not linked to any business record.</div>;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-slate-900 text-white px-8 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <ShieldCheck size={24} />
           </div>
           <div>
             <h1 className="font-black text-lg tracking-tight leading-none mb-0.5">My Business <span className="text-blue-500">Portal</span></h1>
             <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{myBusiness.name}</p>
           </div>
        </div>

        <div className="flex items-center gap-6">
           <button 
            onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 text-blue-200 rounded-xl text-xs font-bold hover:bg-white/10 transition-all cursor-pointer"
           >
             <Languages size={16} />
             {language === 'en' ? 'አማርኛ' : 'English'}
           </button>
           <div className="h-8 w-px bg-white/10" />
           <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                 <p className="text-sm font-bold text-white">Dawit Bekele</p>
                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Primary Owner</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-white shadow-lg">DB</div>
           </div>
           <button 
            onClick={onLogout}
            className="p-2.5 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
           >
             <LogOut size={20} />
           </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-8 py-12 space-y-12">
        {/* Welcome Section */}
        <section className="bg-white rounded-[40px] p-12 border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full -mr-48 -mt-48 blur-3xl opacity-50" />
           
           <div className="relative z-10 space-y-8 flex-1">
              <div>
                <span className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-black uppercase tracking-widest">Digital Ethiopia 2025</span>
                <h2 className="text-4xl font-black text-slate-900 mt-6 tracking-tight">Good morning, Dawit.</h2>
                <p className="text-slate-500 font-medium text-lg mt-2">Manage your municipal licenses and certifications from one place.</p>
              </div>

              <div className="flex flex-wrap gap-4">
                 <div className="bg-slate-50 px-6 py-4 rounded-2xl border border-slate-100 flex items-center gap-3">
                    <CheckCircle2 size={24} className="text-emerald-500" />
                    <div>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Compliance Status</p>
                       <p className="text-sm font-bold text-slate-900 uppercase">Fully Compliant</p>
                    </div>
                 </div>
                 <div className="bg-slate-50 px-6 py-4 rounded-2xl border border-slate-100 flex items-center gap-3">
                    <AlertCircle size={24} className="text-blue-500" />
                    <div>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Active Permits</p>
                       <p className="text-sm font-bold text-slate-900 uppercase">{myPermits.length} Active</p>
                    </div>
                 </div>
              </div>
           </div>

           <div className="relative z-10 w-full md:w-80 bg-slate-900 rounded-[32px] p-8 text-white space-y-6 shadow-2xl">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                 <Building2 size={28} />
              </div>
              <div>
                 <h3 className="text-xl font-bold uppercase tracking-tight">{myBusiness.name}</h3>
                 <p className="text-xs font-medium text-slate-400 mt-1">TIN: {myBusiness.tin}</p>
              </div>
              <div className="space-y-3 pt-6 border-t border-white/10">
                 <div className="flex items-center gap-3 text-xs text-slate-400">
                    <MapPin size={16} />
                    <span>{myBusiness.subCity}, Addis Ababa</span>
                 </div>
                 <div className="flex items-center gap-3 text-xs text-slate-400">
                    <TrendingUp size={16} />
                    <span>{myBusiness.sector}</span>
                 </div>
              </div>
              <button className="w-full py-3.5 bg-blue-600 rounded-2xl font-bold text-sm hover:bg-blue-700 transition-all cursor-pointer">
                 View Company File
              </button>
           </div>
        </section>

        {/* Tabbed content */}
        <section className="space-y-8">
           <div className="flex items-center justify-between border-b border-slate-200">
              <div className="flex">
                 {['Overview', 'Permits', 'Notifications'].map((tab) => (
                   <button
                    key={tab}
                    onClick={() => setActiveTab(tab.toLowerCase() as any)}
                    className={`px-8 py-4 text-xs font-black uppercase tracking-widest transition-all cursor-pointer border-b-2 ${
                      activeTab === tab.toLowerCase() ? 'border-blue-600 text-slate-900' : 'border-transparent text-slate-400 hover:text-slate-600'
                    }`}
                   >
                     {tab}
                   </button>
                 ))}
              </div>
           </div>

           <AnimatePresence mode="wait">
             <motion.div
               key={activeTab}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -10 }}
               className="grid grid-cols-1 lg:grid-cols-3 gap-8"
             >
                {activeTab === 'overview' && (
                  <>
                    <div className="lg:col-span-2 space-y-8">
                       <h3 className="text-2xl font-bold text-slate-900">{t('activeLicenses')}</h3>
                       <div className="space-y-4">
                          {myPermits.map((permit) => (
                            <div key={permit.id} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-8 group hover:shadow-xl transition-all">
                               <div className="flex items-center gap-6">
                                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                                     <FileText size={32} />
                                  </div>
                                  <div>
                                     <h4 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors uppercase">{permit.type}</h4>
                                     <p className="text-xs font-black text-slate-400 uppercase tracking-widest mt-1">NO: {permit.permitNumber}</p>
                                  </div>
                               </div>
                               <div className="flex gap-4">
                                  <div className="text-right px-6 border-r border-slate-100">
                                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('expiryDate')}</p>
                                     <p className="text-sm font-bold text-slate-900">{permit.expiryDate}</p>
                                  </div>
                                  <button className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:bg-blue-50 hover:text-blue-600 transition-all cursor-pointer">
                                     <Download size={24} />
                                  </button>
                               </div>
                            </div>
                          ))}
                       </div>
                    </div>

                    <div className="space-y-8">
                       <h3 className="text-2xl font-bold text-slate-900">Action Center</h3>
                       <div className="bg-slate-900 rounded-[32px] p-10 text-white space-y-8 relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl -mr-16 -mt-16" />
                          <div className="space-y-2">
                             <h4 className="text-xl font-bold">Annual Renewal</h4>
                             <p className="text-sm text-slate-400 leading-relaxed font-medium">Your primary trade license expires in 82 days. Start renewal now to avoid penalties.</p>
                          </div>
                          <button className="w-full py-4 bg-white text-slate-900 rounded-2xl font-bold text-sm hover:bg-slate-100 transition-all cursor-pointer">
                             Start Renewal Application
                          </button>
                       </div>

                       <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm space-y-6">
                          <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Help & Support</h4>
                          <div className="space-y-4">
                             {[
                               'How to update business sector',
                               'Tax clearance requirements',
                               'Download QR sticker guide'
                             ].map((help, i) => (
                               <button key={i} className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-2xl text-sm font-bold text-slate-700 hover:bg-slate-100 transition-all cursor-pointer group">
                                  {help}
                                  <ChevronRight size={16} className="text-slate-300 group-hover:text-blue-600" />
                               </button>
                             ))}
                          </div>
                       </div>
                    </div>
                  </>
                )}

                {activeTab === 'permits' && (
                  <div className="lg:col-span-3 space-y-8">
                     <div className="flex items-center justify-between">
                        <h3 className="text-2xl font-bold text-slate-900">{t('allPermits')}</h3>
                        <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20">
                           <Plus size={16} /> Apply for New
                        </button>
                     </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {myPermits.map((permit) => (
                          <div key={permit.id} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition-all relative overflow-hidden group">
                             <div className={`absolute top-0 left-0 w-full h-1 ${permit.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                             <div className="flex items-center justify-between mb-4">
                                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                                   <FileText size={20} />
                                </div>
                                <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                                   permit.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                                }`}>
                                   {permit.status}
                                </span>
                             </div>
                             <h4 className="font-bold text-slate-900 uppercase truncate">{permit.type}</h4>
                             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">NO: {permit.permitNumber}</p>
                             <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                   Valid Until: <span className="text-slate-900">{permit.expiryDate}</span>
                                </div>
                                <button className="text-blue-600 hover:scale-110 transition-transform"><Download size={16} /></button>
                             </div>
                          </div>
                        ))}
                     </div>
                  </div>
                )}

                {activeTab === 'notifications' && (
                  <div className="lg:col-span-3 space-y-8">
                     <h3 className="text-2xl font-bold text-slate-900">{t('notifications')}</h3>
                     <div className="space-y-4">
                        {[
                          { id: 1, title: 'Permit Renewal Notice', msg: 'Your Trade License (BP-2024-0012) will expire in 82 days.', time: '2h ago', type: 'ALERT' },
                          { id: 2, title: 'System Maintenance', msg: 'The municipal database will be offline for maintenance on Sunday at 2:00 AM.', time: '1d ago', type: 'INFO' },
                          { id: 3, title: 'Compliance Check Passed', msg: 'Your latest hygiene inspection for Habesha Restaurant was successful.', time: '3d ago', type: 'SUCCESS' }
                        ].map((notif) => (
                          <div key={notif.id} className="bg-white p-6 rounded-[32px] border border-slate-100 flex items-center gap-6 hover:bg-slate-50 transition-colors">
                             <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                                notif.type === 'ALERT' ? 'bg-rose-50 text-rose-500' :
                                notif.type === 'SUCCESS' ? 'bg-emerald-50 text-emerald-500' : 'bg-blue-50 text-blue-500'
                             }`}>
                                {notif.type === 'ALERT' ? <AlertCircle size={24} /> : notif.type === 'SUCCESS' ? <CheckCircle2 size={24} /> : <Bell size={24} />}
                             </div>
                             <div className="flex-1">
                                <div className="flex justify-between items-center mb-1">
                                   <h4 className="font-bold text-slate-900">{notif.title}</h4>
                                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{notif.time}</span>
                                </div>
                                <p className="text-sm font-medium text-slate-500">{notif.msg}</p>
                             </div>
                          </div>
                        ))}
                     </div>
                  </div>
                )}
             </motion.div>
           </AnimatePresence>
        </section>
      </main>
    </div>
  );
}
