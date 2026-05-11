import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Send, 
  Calendar, 
  Edit3, 
  ShieldAlert, 
  FileText,
  Bell,
  History,
  FileUp,
  Download,
  Plus,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Hash,
  User,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESSES, PERMITS, SUB_CITIES, SECTORS } from '../data/mockData';
import { useLanguage } from '../contexts/LanguageContext';
import Modal from '../components/Modal';

interface BusinessDetailProps {
  businessId: string;
  onBack: () => void;
  onSelectPermit: (id: string) => void;
}

export default function BusinessDetail({ businessId, onBack, onSelectPermit }: BusinessDetailProps) {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'permits' | 'notifications' | 'documents' | 'audit'>('permits');
  const [isSuspendModalOpen, setIsSuspendModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const business = BUSINESSES.find(b => b.id === businessId);
  const businessPermits = PERMITS.filter(p => p.businessId === businessId);

  const [editFormData, setEditFormData] = useState({
    name: business?.name || '',
    tin: business?.tin || '',
    owner: business?.owner || '',
    sector: business?.sector || SECTORS[0],
    subCity: business?.subCity || SUB_CITIES[0],
    woreda: business?.woreda || ''
  });

  if (!business) return <div>Business not found</div>;

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsEditModalOpen(false);
    }, 1000);
  };

  const handleSuspend = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuspendModalOpen(false);
    }, 1000);
  };

  const tabs = [
    { id: 'permits', label: t('permits'), icon: FileText },
    { id: 'notifications', label: t('notifications'), icon: Bell },
    { id: 'documents', label: language === 'en' ? 'Documents' : 'ሰነዶች', icon: FileUp },
    { id: 'audit', label: t('audit'), icon: History },
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onBack}
          className="p-2.5 bg-white border border-slate-200 text-slate-500 rounded-xl hover:bg-slate-50 transition-all cursor-pointer shadow-sm"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
            <span>{t('businesses')}</span>
            <ChevronRight size={10} />
            <span className="text-blue-500">{business.name}</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{business.name}</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Profile Column */}
        <div className="space-y-6">
          <div className="bg-white rounded-[32px] border border-slate-200 overflow-hidden shadow-sm">
            <div className="h-24 bg-gradient-to-r from-blue-600 to-indigo-700 p-8 flex justify-end">
               <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-black text-white uppercase tracking-widest border border-white/20">
                 {business.status}
               </span>
            </div>
            <div className="px-8 pb-8 -mt-12 text-center">
              <div className="w-24 h-24 bg-white rounded-3xl p-1 shadow-xl mx-auto mb-6">
                <div className="w-full h-full bg-slate-50 rounded-2xl flex items-center justify-center font-black text-3xl text-slate-400 border border-slate-100 uppercase">
                  {business.name.charAt(0)}
                </div>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2 uppercase">{business.name}</h2>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-100 text-slate-600 rounded-full text-xs font-bold leading-none mb-8">
                TIN: {business.tin}
              </div>

              <div className="space-y-6 text-left border-t border-slate-50 pt-8">
                <div className="space-y-4">
                   <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Contact Details</h3>
                   <div className="space-y-3">
                     <ContactRow icon={Phone} label={business.phone || 'N/A'} />
                     <ContactRow icon={Mail} label={business.email || 'N/A'} />
                     <ContactRow icon={Send} label={business.telegram || 'N/A'} isTelegram />
                   </div>
                </div>

                <div className="space-y-4">
                   <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Location</h3>
                   <div className="space-y-3">
                     <ContactRow icon={MapPin} label={`${business.subCity}, Woreda ${business.woreda}`} />
                     <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center gap-2 text-slate-400">
                        <MapPin size={24} />
                        <p className="text-[10px] font-bold uppercase tracking-widest">Map View (Placeholder)</p>
                     </div>
                   </div>
                </div>

                <div className="space-y-4">
                   <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">System Info</h3>
                   <div className="space-y-3">
                     <ContactRow icon={Calendar} label={`Registered: ${business.registrationDate}`} />
                     <ContactRow icon={Edit3} label="Modified: 1w ago" />
                   </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-10 pt-8 border-t border-slate-50">
                <button 
                  onClick={() => setIsEditModalOpen(true)}
                  className="py-3.5 bg-slate-100 text-slate-600 rounded-2xl font-bold text-xs hover:bg-slate-200 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Edit3 size={14} /> {language === 'en' ? 'Edit' : 'አርትዕ'}
                </button>
                <button 
                  onClick={() => setIsSuspendModalOpen(true)}
                  className="py-3.5 border border-rose-100 text-rose-500 rounded-2xl font-bold text-xs hover:bg-rose-50 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <ShieldAlert size={14} /> {language === 'en' ? 'Suspend' : 'አግድ'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[32px] border border-slate-200 p-2 flex gap-1 shadow-sm overflow-x-auto no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`
                  flex-1 min-w-[120px] flex items-center justify-center gap-2 py-4 rounded-3xl text-xs font-black uppercase tracking-widest transition-all cursor-pointer
                  ${activeTab === tab.id ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}
                `}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-[32px] border border-slate-200 p-10 shadow-sm min-h-[500px]"
            >
              {activeTab === 'permits' && (
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-slate-900">Registered Permits</h3>
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 cursor-pointer">
                      <Plus size={16} /> {t('issuePermit')}
                    </button>
                  </div>

                  <div className="overflow-x-auto -mx-10 px-10">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-slate-100">
                          <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Permit #</th>
                          <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Type</th>
                          <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Expiry</th>
                          <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                          <th className="pb-4 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {businessPermits.map((permit) => (
                          <tr key={permit.id} className="group hover:bg-slate-50/50 transition-colors">
                            <td className="py-5">
                              <span className="text-sm font-bold text-slate-900 font-mono">{permit.permitNumber}</span>
                            </td>
                            <td className="py-5">
                              <span className="text-sm font-medium text-slate-600">{permit.type}</span>
                            </td>
                            <td className="py-5">
                              <div className="space-y-1">
                                <p className="text-sm font-bold text-slate-900">{permit.expiryDate}</p>
                                <p className="text-[10px] font-black text-emerald-500 uppercase">312 Days Left</p>
                              </div>
                            </td>
                            <td className="py-5">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                permit.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                              }`}>
                                {permit.status}
                              </span>
                            </td>
                            <td className="py-5 text-right">
                              <button 
                                onClick={() => onSelectPermit(permit.id)}
                                className="p-2 text-slate-300 hover:text-blue-600 transition-colors cursor-pointer"
                              >
                                <ChevronRight size={20} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div className="space-y-8">
                  <h3 className="text-xl font-bold text-slate-900">Communication History</h3>
                  <div className="space-y-4">
                    {[
                      { trigger: '90 Day Warning', channel: 'Telegram', date: '15 Jan 2025', status: 'Delivered' },
                      { trigger: 'Renewal Confirmation', channel: 'SMS', date: '30 Dec 2024', status: 'Delivered' },
                      { trigger: 'Payment Alert', channel: 'Email', date: '28 Dec 2024', status: 'Opened' }
                    ].map((n, i) => (
                      <div key={i} className="flex items-center gap-6 p-6 rounded-2xl border border-slate-100 hover:border-slate-200 transition-all bg-slate-50/50">
                        <div className="w-12 h-12 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400">
                          <Bell size={20} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-slate-900">{n.trigger}</p>
                          <p className="text-xs font-medium text-slate-400">{n.channel} • {n.status}</p>
                        </div>
                        <div className="text-right">
                           <p className="text-sm font-bold text-slate-600">{n.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'documents' && (
                <div className="space-y-8">
                  <h3 className="text-xl font-bold text-slate-900">Document Vault</h3>
                  <div className="border-2 border-dashed border-slate-200 rounded-[32px] p-12 text-center space-y-4 hover:border-blue-300 transition-colors cursor-pointer bg-slate-50/30">
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm mx-auto flex items-center justify-center text-slate-300">
                       <FileUp size={32} />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-slate-900">Upload New Document</p>
                      <p className="text-sm font-medium text-slate-400">Drag & drop or browse your files (Max 20MB)</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {[
                      { name: 'TIN_Certificate_Digital.pdf', size: '1.2 MB', date: '12 Jan 2024' },
                      { name: 'Trade_License_Archived.pdf', size: '840 KB', date: '05 Jan 2023' }
                    ].map((d, i) => (
                      <div key={i} className="flex items-center gap-4 p-5 rounded-2xl border border-slate-200 bg-white">
                        <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-rose-500">
                           <FileText size={20} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-slate-900">{d.name}</p>
                          <p className="text-[10px] font-black text-slate-400 uppercase">{d.size} • {d.date}</p>
                        </div>
                        <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors cursor-pointer">
                          <Download size={20} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'audit' && (
                <div className="space-y-8">
                  <h3 className="text-xl font-bold text-slate-900">Relational Audit Log</h3>
                  <div className="space-y-8 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                    {[
                      { action: 'Permit Issued', user: 'Lidya Girma', time: '15 Jan 2024, 10:45 AM', type: 'SUCCESS' },
                      { action: 'Business Register Updated', user: 'Kassahun Tadesse', time: '12 Jan 2024, 02:15 PM', type: 'INFO' },
                      { action: 'Document Uploaded (TIN Cert)', user: 'Dawit Bekele', time: '10 Jan 2024, 09:30 AM', type: 'SUCCESS' }
                    ].map((a, i) => (
                      <div key={i} className="pl-10 relative">
                         <div className={`absolute left-1.5 top-1 w-3 h-3 rounded-full border-2 border-white ring-4 ring-white shadow-sm ${
                           a.type === 'SUCCESS' ? 'bg-emerald-500' : 'bg-blue-500'
                         }`} />
                         <div className="p-5 bg-slate-50 border border-slate-100 rounded-2xl">
                           <div className="flex items-center justify-between mb-2">
                             <p className="text-sm font-bold text-slate-900">{a.action}</p>
                             <span className="text-[10px] font-black text-slate-400 uppercase">{a.time}</span>
                           </div>
                           <div className="flex items-center gap-2">
                              <div className="w-5 h-5 bg-white rounded-md flex items-center justify-center text-slate-400">
                                 <Plus size={10} />
                              </div>
                              <p className="text-xs font-bold text-slate-500">{a.user}</p>
                           </div>
                         </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      
      {/* Suspend Confirmation Modal */}
      <Modal 
        isOpen={isSuspendModalOpen} 
        onClose={() => !isSubmitting && setIsSuspendModalOpen(false)} 
        title={t('confirmSuspension')}
      >
        <div className="space-y-6">
          <div className="p-6 bg-rose-50 rounded-2xl border border-rose-100 flex gap-4">
            <AlertCircle size={24} className="text-rose-500 shrink-0" />
            <p className="text-sm font-medium text-rose-800 leading-relaxed">
              {t('suspendWarning')}
            </p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setIsSuspendModalOpen(false)}
              className="flex-1 py-4 bg-slate-50 text-slate-500 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all cursor-pointer"
            >
              {t('cancel')}
            </button>
            <button 
              onClick={handleSuspend}
              disabled={isSubmitting}
              className="flex-1 py-4 bg-rose-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-rose-700 transition-all shadow-xl shadow-rose-500/20 cursor-pointer flex items-center justify-center gap-2"
            >
              {isSubmitting ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : t('suspendBusiness')}
            </button>
          </div>
        </div>
      </Modal>

      {/* Edit Business Modal */}
      <Modal 
        isOpen={isEditModalOpen} 
        onClose={() => !isSubmitting && setIsEditModalOpen(false)} 
        title={t('editBusiness')}
      >
        <form onSubmit={handleEditSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('businessLegalName')}</label>
              <div className="relative group">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  required
                  type="text" 
                  value={editFormData.name}
                  onChange={(e) => setEditFormData({...editFormData, name: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-[20px] pl-12 pr-4 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('tinNumber')}</label>
              <div className="relative group">
                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  required
                  type="text" 
                  value={editFormData.tin}
                  onChange={(e) => setEditFormData({...editFormData, tin: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-[20px] pl-12 pr-4 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('ownerFullName')}</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  required
                  type="text" 
                  value={editFormData.owner}
                  onChange={(e) => setEditFormData({...editFormData, owner: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-[20px] pl-12 pr-4 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('businessSector')}</label>
              <select 
                value={editFormData.sector}
                onChange={(e) => setEditFormData({...editFormData, sector: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-[20px] px-6 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer"
              >
                {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('subCity')}</label>
              <select 
                value={editFormData.subCity}
                onChange={(e) => setEditFormData({...editFormData, subCity: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-[20px] px-6 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer"
              >
                {SUB_CITIES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('woreda')}</label>
              <div className="relative group">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  required
                  type="text" 
                  value={editFormData.woreda}
                  onChange={(e) => setEditFormData({...editFormData, woreda: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-[20px] pl-12 pr-4 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" 
                />
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-100 flex gap-4">
            <button 
              type="button"
              disabled={isSubmitting}
              onClick={() => setIsEditModalOpen(false)}
              className="flex-1 py-4 bg-slate-50 text-slate-500 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all cursor-pointer"
            >
              {t('cancel')}
            </button>
            <button 
              type="submit"
              disabled={isSubmitting}
              className="flex-[2] py-4 bg-blue-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/25 cursor-pointer flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : t('saveBusiness')}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

function ContactRow({ icon: Icon, label, isTelegram }: { icon: any; label: string; isTelegram?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isTelegram ? 'bg-blue-50 text-blue-500' : 'bg-slate-50 text-slate-400'}`}>
        <Icon size={14} />
      </div>
      <p className={`text-sm font-bold ${isTelegram ? 'text-blue-600' : 'text-slate-600'} truncate`}>{label}</p>
    </div>
  );
}
