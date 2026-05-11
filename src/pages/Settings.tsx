import React, { useState } from 'react';
import { Settings, Shield, Bell, Languages, User, Database, Globe, Lock, ShieldCheck, Mail, Smartphone, Cloud, ArrowRight, History, HardDrive, FileText, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';

export default function SettingsPage() {
  const { t, language, setLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState('General Information');

  const tabs = [
    { label: t('generalInformation'), key: 'General Information', icon: Settings },
    { label: t('securityAndAuth'), key: 'Security & Auth', icon: Shield },
    { label: t('notificationsSettings'), key: 'Notifications', icon: Bell },
    { label: t('systemBackup'), key: 'System Backup', icon: Database },
    { label: t('cloudIntegration'), key: 'Cloud Integration', icon: Globe }
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{t('settings')}</h1>
        <p className="text-slate-500 font-medium">{t('configurePreferences')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
         <div className="lg:col-span-1 space-y-2">
            {tabs.map((item, i) => (
              <button 
                key={i} 
                onClick={() => setActiveTab(item.key)}
                className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-sm font-bold transition-all cursor-pointer ${
                  activeTab === item.key ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
                }`}
              >
                 <item.icon size={18} />
                 {item.label}
              </button>
            ))}
         </div>

         <div className="lg:col-span-3">
            <div className="bg-white rounded-[40px] border border-slate-200 p-10 shadow-sm space-y-12 min-h-[600px]">
               <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                     {activeTab === 'General Information' && (
                        <div className="space-y-12">
                           {/* Language Section */}
                           <section className="space-y-6">
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                                    <Languages size={20} />
                                 </div>
                                 <div className="flex-1">
                                    <h3 className="text-xl font-bold text-slate-900">{t('systemLanguage')}</h3>
                                    <p className="text-sm font-medium text-slate-400">{t('chooseLanguage')}</p>
                                 </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                 <button 
                                 onClick={() => setLanguage('en')}
                                 className={`p-6 rounded-3xl border-2 transition-all cursor-pointer text-left relative overflow-hidden ${
                                    language === 'en' ? 'border-blue-600 bg-blue-50/50' : 'border-slate-100 hover:border-slate-200'
                                 }`}
                                 >
                                    <span className="text-xl font-black text-slate-900">English</span>
                                    <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest leading-none">International Standard</p>
                                    {language === 'en' && <div className="absolute top-4 right-4 w-2 h-2 bg-blue-600 rounded-full" />}
                                 </button>
                                 <button 
                                 onClick={() => setLanguage('am')}
                                 className={`p-6 rounded-3xl border-2 transition-all cursor-pointer text-left relative overflow-hidden ${
                                    language === 'am' ? 'border-blue-600 bg-blue-50/50' : 'border-slate-100 hover:border-slate-200'
                                 }`}
                                 >
                                    <span className="text-xl font-black text-slate-900 ethiopic">አማርኛ</span>
                                    <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest leading-none">Federal Official</p>
                                    {language === 'am' && <div className="absolute top-4 right-4 w-2 h-2 bg-blue-600 rounded-full" />}
                                 </button>
                              </div>
                           </section>
                           {/* Profile Section */}
                           <section className="space-y-6">
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                                    <User size={20} />
                                 </div>
                                 <div>
                                    <h3 className="text-xl font-bold text-slate-900">{t('officerProfile')}</h3>
                                    <p className="text-sm font-medium text-slate-400">{t('updateCredentials')}</p>
                                 </div>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8 bg-slate-50 rounded-3xl border border-slate-100">
                                 <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('fullName')}</label>
                                    <input type="text" defaultValue="Lidya Girma" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500/10" />
                                 </div>
                                 <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('employeeId')}</label>
                                    <input type="text" defaultValue="AACA-OFF-2024-0012" disabled className="w-full bg-slate-100 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold text-slate-400 cursor-not-allowed" />
                                 </div>
                              </div>
                           </section>
                        </div>
                     )}

                     {activeTab === 'Security & Auth' && (
                        <div className="space-y-12">
                           <section className="space-y-6">
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center">
                                    <Lock size={20} />
                                 </div>
                                 <div>
                                    <h3 className="text-xl font-bold text-slate-900">{t('securityAndAuth')}</h3>
                                    <p className="text-sm font-medium text-slate-400">Manage how you access the municipal database.</p>
                                 </div>
                              </div>
                              <div className="space-y-4">
                                 <div className="p-6 rounded-3xl border border-slate-100 bg-slate-50 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                       <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100">
                                          <Smartphone className="text-slate-400" size={18} />
                                       </div>
                                       <div>
                                          <p className="text-sm font-bold text-slate-900">Two-Factor Authentication</p>
                                          <p className="text-xs font-medium text-slate-400">Add an extra layer of security to your account.</p>
                                       </div>
                                    </div>
                                    <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                                       <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                                    </div>
                                 </div>
                                 <div className="p-6 rounded-3xl border border-slate-100 bg-slate-50 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                       <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100">
                                          <ShieldCheck className="text-slate-400" size={18} />
                                       </div>
                                       <div>
                                          <p className="text-sm font-bold text-slate-900">Hardware Key Login</p>
                                          <p className="text-xs font-medium text-slate-400">Use a physical security key for logging in.</p>
                                       </div>
                                    </div>
                                    <button className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline cursor-pointer">Configure</button>
                                 </div>
                                 <div className="p-6 rounded-3xl border border-slate-100 bg-slate-50 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                       <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100">
                                          <History className="text-slate-400" size={18} />
                                       </div>
                                       <div>
                                          <p className="text-sm font-bold text-slate-900">{t('accessLogs')}</p>
                                          <p className="text-xs font-medium text-slate-400">Review recent sign-ins and system changes.</p>
                                       </div>
                                    </div>
                                    <button className="p-2 bg-white rounded-lg text-slate-400 hover:text-slate-900 transition-all border border-slate-100">
                                       <ArrowRight size={14} />
                                    </button>
                                 </div>
                              </div>
                           </section>
                        </div>
                     )}

                     {activeTab === 'Notifications' && (
                        <div className="space-y-12">
                           <section className="space-y-6">
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                                    <Bell size={20} />
                                 </div>
                                 <div>
                                    <h3 className="text-xl font-bold text-slate-900">{t('notifications')}</h3>
                                    <p className="text-sm font-medium text-slate-400">Choose how you want to be notified of system events.</p>
                                 </div>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                 {[
                                    { label: t('permitExpiring'), desc: 'Notify when a permit is within 30 days of expiry.', icon: FileText, enabled: true },
                                    { label: t('newRegistration'), desc: 'Alert for every new business submission.', icon: Mail, enabled: true },
                                    { label: t('auditAlerts'), desc: 'Warnings for irregular system activities.', icon: ShieldCheck, enabled: false },
                                    { label: t('systemUpdates'), desc: 'Maintenance and new feature announcements.', icon: Settings, enabled: true }
                                 ].map((notif, i) => (
                                    <div key={i} className="p-6 rounded-3xl border border-slate-100 bg-slate-50 space-y-4">
                                       <div className="flex items-center justify-between">
                                          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm text-slate-400">
                                             <notif.icon size={16} />
                                          </div>
                                          <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${notif.enabled ? 'bg-blue-600' : 'bg-slate-200'}`}>
                                             <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${notif.enabled ? 'right-0.5' : 'left-0.5'}`} />
                                          </div>
                                       </div>
                                       <div>
                                          <p className="text-sm font-bold text-slate-900">{notif.label}</p>
                                          <p className="text-[10px] font-medium text-slate-400 leading-relaxed mt-1">{notif.desc}</p>
                                       </div>
                                    </div>
                                 ))}
                              </div>
                           </section>
                        </div>
                     )}

                     {activeTab === 'System Backup' && (
                        <div className="space-y-12">
                           <section className="space-y-6">
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                                    <Database size={20} />
                                 </div>
                                 <div>
                                    <h3 className="text-xl font-bold text-slate-900">{t('systemBackup')}</h3>
                                    <p className="text-sm font-medium text-slate-400">Manage automated backups and data integrity.</p>
                                 </div>
                              </div>
                              <div className="p-8 rounded-[32px] border border-emerald-100 bg-emerald-50/50 flex flex-col md:flex-row items-center gap-8">
                                 <div className="w-20 h-20 bg-white rounded-[24px] flex items-center justify-center text-emerald-500 shadow-xl shadow-emerald-500/10">
                                    <ShieldCheck size={32} />
                                 </div>
                                 <div className="flex-1 text-center md:text-left">
                                    <p className="text-lg font-bold text-emerald-900">{t('protectionActive')}</p>
                                    <p className="text-sm font-medium text-emerald-700/80 mt-1">Last successful backup was 4 hours ago. All municipal records are cryptographically secured.</p>
                                 </div>
                                 <button className="px-6 py-3 bg-emerald-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-500/20">
                                    {t('manualSync')}
                                 </button>
                              </div>
                              <div className="space-y-3">
                                 <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('recentArchives')}</h4>
                                 {[
                                    { date: '11 May 2026, 04:00 AM', size: '1.2 GB', type: 'AUTOMATED' },
                                    { date: '10 May 2026, 08:00 PM', size: '1.18 GB', type: 'MANUAL' }
                                 ].map((archive, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl">
                                       <div className="flex items-center gap-3">
                                          <HardDrive size={16} className="text-slate-400" />
                                          <span className="text-xs font-bold text-slate-900">{archive.date}</span>
                                       </div>
                                       <div className="flex items-center gap-4">
                                          <span className="text-[10px] font-black text-slate-400">{archive.size}</span>
                                          <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"><Download size={14} /></button>
                                       </div>
                                    </div>
                                 ))}
                              </div>
                           </section>
                        </div>
                     )}

                     {activeTab === 'Cloud Integration' && (
                        <div className="space-y-12">
                           <section className="space-y-6">
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center">
                                    <Globe size={20} />
                                 </div>
                                 <div>
                                    <h3 className="text-xl font-bold text-slate-900">{t('cloudIntegration')}</h3>
                                    <p className="text-sm font-medium text-slate-400">Sync with Federal revenue and ID systems.</p>
                                 </div>
                              </div>
                              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                 {[
                                    { name: 'Revenue Authority', status: 'Connected', icon: Cloud, label: 'Real-time TIN Verify' },
                                    { name: 'National ID (Fayda)', status: 'Connected', icon: ShieldCheck, label: 'Identity Sync' },
                                    { name: 'Ministry of Trade', status: 'Maintenance', icon: Globe, label: 'License Index' },
                                    { name: 'Customs Commission', status: 'Inactive', icon: Settings, label: 'Import/Export Validation' }
                                 ].map((cloud, i) => (
                                    <div key={i} className="p-6 rounded-3xl border border-slate-100 bg-slate-50 group hover:border-blue-200 transition-all">
                                       <div className="flex items-center justify-between mb-4">
                                          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-slate-400 group-hover:text-blue-600 transition-colors">
                                             <cloud.icon size={20} />
                                          </div>
                                          <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest ${
                                             cloud.status === 'Connected' ? 'bg-emerald-50 text-emerald-600' : 
                                             cloud.status === 'Maintenance' ? 'bg-amber-50 text-amber-600' : 'bg-slate-200 text-slate-400'
                                          }`}>
                                             {cloud.status}
                                          </span>
                                       </div>
                                       <h4 className="font-bold text-slate-900">{cloud.name}</h4>
                                       <p className="text-[10px] font-medium text-slate-400 mt-0.5">{cloud.label}</p>
                                    </div>
                                 ))}
                              </div>
                           </section>
                        </div>
                     )}
                  </motion.div>
               </AnimatePresence>

               <div className="pt-8 border-t border-slate-100 flex justify-end gap-4">
                  <button className="px-8 py-3 bg-slate-50 text-slate-500 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-100 transition-all cursor-pointer">
                     Discard Changes
                  </button>
                  <button className="px-8 py-3 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 cursor-pointer">
                     Save Preferences
                  </button>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
