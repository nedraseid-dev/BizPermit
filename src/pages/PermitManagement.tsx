import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Filter, 
  Plus,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  Download,
  Calendar,
  Building2,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { PERMITS } from '../data/mockData';
import { useLanguage } from '../contexts/LanguageContext';
import Modal from '../components/Modal';

interface PermitManagementProps {
  onSelectPermit: (id: string) => void;
}

export default function PermitManagement({ onSelectPermit }: PermitManagementProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'All' | 'Active' | 'Pending' | 'Expired'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    businessId: '',
    category: 'Commercial',
    duration: '1'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.businessId) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsModalOpen(false);
        setIsSuccess(false);
        setFormData({ businessId: '', category: 'Commercial', duration: '1' });
      }, 2000);
    }, 1500);
  };

  const filteredPermits = PERMITS.filter(p => {
    const matchesSearch = p.businessName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         p.permitNumber.includes(searchTerm);
    const matchesTab = activeTab === 'All' || p.status === activeTab;
    return matchesSearch && matchesTab;
  });

  const tabs = ['All', 'Active', 'Pending', 'Expired'];

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{t('permits')}</h1>
          <p className="text-slate-500 font-medium">{t('issuePermitSubtitle')}</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 cursor-pointer"
          >
            <Plus size={18} /> {t('issuePermit')}
          </button>
        </div>
      </div>

      {/* Stats Quick View */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
           <div className="flex items-center justify-between mb-2">
              <CheckCircle2 className="text-emerald-500" size={18} />
              <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">84% Valid</span>
           </div>
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('activeLicenses')}</p>
           <h3 className="text-2xl font-black text-slate-900">2,410</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
           <div className="flex items-center justify-between mb-2">
              <Clock className="text-amber-500" size={18} />
              <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">+12 Monthly</span>
           </div>
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('expiringSoonLabel')}</p>
           <h3 className="text-2xl font-black text-slate-900">143</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
           <div className="flex items-center justify-between mb-2">
              <AlertCircle className="text-rose-500" size={18} />
              <span className="text-[10px] font-black text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">High Priority</span>
           </div>
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('expired')}</p>
           <h3 className="text-2xl font-black text-slate-900">67</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm border-l-4 border-l-blue-500">
           <div className="flex items-center justify-between mb-2">
              <FileText className="text-blue-500" size={18} />
              <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">New</span>
           </div>
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('pendingReview')}</p>
           <h3 className="text-2xl font-black text-slate-900">38</h3>
        </div>
      </div>

      {/* List Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm flex overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`
                px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap
                ${activeTab === tab ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}
              `}
            >
              {tab === 'All' ? t('allPermits') : 
               tab === 'Active' ? t('active') : 
               tab === 'Pending' ? t('pending') : 
               tab === 'Expired' ? t('expired') : tab}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-3 ml-auto">
          <div className="relative group w-48 hidden md:block">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={16} />
             <input 
              type="text" 
              placeholder={t('searchPermits')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 shadow-sm transition-all"
             />
          </div>
          <button className="p-2.5 bg-white border border-slate-200 text-slate-400 rounded-xl hover:bg-slate-50 transition-all cursor-pointer shadow-sm">
             <Filter size={18} />
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPermits.map((permit, i) => (
          <motion.div
            key={permit.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onSelectPermit(permit.id)}
            className={`bg-white rounded-[32px] border border-slate-200 p-8 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer group relative overflow-hidden border-l-4 ${
              permit.status === 'Active' ? 'border-l-emerald-500' :
              permit.status === 'Pending' ? 'border-l-blue-500' : 'border-l-rose-500'
            }`}
          >
            <div className="flex items-start justify-between mb-8">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                permit.status === 'Active' ? 'bg-emerald-50 text-emerald-600' :
                permit.status === 'Pending' ? 'bg-blue-50 text-blue-600' : 'bg-rose-50 text-rose-600'
              }`}>
                <FileText size={24} />
              </div>
              <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                permit.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                permit.status === 'Pending' ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'bg-rose-50 text-rose-600 border border-rose-100'
              }`}>
                {permit.status === 'Active' ? t('active') : permit.status === 'Pending' ? t('pending') : t('expired')}
              </div>
            </div>

            <div className="space-y-4">
               <div>
                 <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate uppercase leading-tight mb-1">
                   {permit.businessName}
                 </h3>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest truncate">{t('owner')}: {permit.owner}</p>
               </div>

               <div className="grid grid-cols-2 gap-4 py-4 border-t border-slate-50">
                 <div className="space-y-1">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('permitType')}</p>
                   <p className="text-xs font-bold text-slate-700">{permit.type}</p>
                 </div>
                 <div className="space-y-1">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('permitId')}</p>
                   <p className="text-xs font-bold text-blue-600 font-mono">{permit.permitNumber}</p>
                 </div>
               </div>

               <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                 <div className="flex items-center gap-2 text-slate-400">
                    <Calendar size={14} />
                    <span className="text-[10px] font-black uppercase">{permit.expiryDate}</span>
                 </div>
                 <button className="p-2 bg-slate-50 rounded-xl text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-all cursor-pointer">
                    <ArrowUpRight size={18} />
                 </button>
               </div>
            </div>
          </motion.div>
        ))}
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => {
          if (!isSubmitting) {
            setIsModalOpen(false);
            setIsSuccess(false);
          }
        }} 
        title={t('issuePermit')}
      >
        {isSuccess ? (
          <div className="py-12 flex flex-col items-center text-center animate-in fade-in zoom-in duration-500">
            <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/10">
              <CheckCircle2 size={48} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-2">{t('permitIssued')}</h3>
            <p className="text-slate-500 font-medium max-w-sm">
              {t('permitSuccessText')}
            </p>
          </div>
        ) : (
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('selectBusinessEntity')}</label>
              <div className="relative group">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                <select 
                  required
                  value={formData.businessId}
                  onChange={(e) => setFormData({...formData, businessId: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-[20px] pl-12 pr-4 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                >
                  <option value="">{t('chooseBusiness')}</option>
                  {PERMITS.map(p => <option key={p.id} value={p.id}>{p.businessName}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('licenseCategory')}</label>
                <select 
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-[20px] px-6 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                >
                  <option value="Commercial">{t('commercialTrade')}</option>
                  <option value="Service">{t('publicService')}</option>
                  <option value="Industrial">{t('industrialManufacturing')}</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('validityDuration')}</label>
                <select 
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-[20px] px-6 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                >
                  <option value="1">{t('oneYear')}</option>
                  <option value="2">{t('twoYears')}</option>
                  <option value="5">{t('fiveYears')}</option>
                </select>
              </div>
            </div>

            <div className="bg-blue-50/50 rounded-[24px] p-6 border border-blue-100 flex gap-4">
               <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <ShieldCheck size={24} />
               </div>
               <p className="text-xs font-medium text-blue-800 leading-relaxed">
                  {t('permitDisclaimer')}
               </p>
            </div>
            
            <div className="pt-8 border-t border-slate-100 flex gap-4">
              <button 
                type="button"
                disabled={isSubmitting}
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-4 bg-slate-50 text-slate-500 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all cursor-pointer disabled:opacity-50"
              >
                {t('cancel')}
              </button>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="flex-[2] py-4 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/25 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {t('processing')}
                  </>
                ) : (
                  t('generatePermit')
                )}
              </button>
            </div>
          </form>
        )}
      </Modal>

      {filteredPermits.length === 0 && (
        <div className="py-32 text-center bg-white rounded-[40px] border border-slate-200 border-dashed">
          <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-slate-300">
            <Filter size={40} />
          </div>
          <h3 className="text-xl font-bold text-slate-900">{t('noMatchingPermits')}</h3>
          <p className="text-slate-500 mt-2 font-medium">{t('tryDifferentFilters')}</p>
        </div>
      )}
    </div>
  );
}
