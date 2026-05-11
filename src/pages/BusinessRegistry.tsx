import React, { useState } from 'react';
import { 
  Building2, 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  Hash, 
  Plus,
  Download,
  CheckCircle2,
  AlertCircle,
  MoreVertical,
  ChevronRight,
  ChevronDown,
  Globe,
  User,
  Phone,
  Mail
} from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESSES, SUB_CITIES, SECTORS } from '../data/mockData';
import { useLanguage } from '../contexts/LanguageContext';
import Modal from '../components/Modal';

interface BusinessRegistryProps {
  onSelectBusiness: (id: string) => void;
}

export default function BusinessRegistry({ onSelectBusiness }: BusinessRegistryProps) {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubCity, setFilterSubCity] = useState('');
  const [filterSector, setFilterSector] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    tin: '',
    owner: '',
    sector: SECTORS[0],
    subCity: SUB_CITIES[0],
    woreda: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsModalOpen(false);
        setIsSuccess(false);
        setFormData({ name: '', tin: '', owner: '', sector: SECTORS[0], subCity: SUB_CITIES[0], woreda: '' });
      }, 2000);
    }, 1500);
  };

  const filteredBusinesses = BUSINESSES.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         b.tin.includes(searchTerm);
    const matchesSubCity = !filterSubCity || b.subCity === filterSubCity;
    const matchesSector = !filterSector || b.sector === filterSector;
    return matchesSearch && matchesSubCity && matchesSector;
  });

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{t('businesses')}</h1>
          <p className="text-slate-500 font-medium">{t('manageVerifySubtitle')}</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-all cursor-pointer shadow-sm">
            <Download size={16} /> {t('exportCSV')}
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all cursor-pointer shadow-lg shadow-blue-500/20"
          >
            <Plus size={18} /> {t('registerBusiness')}
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
             <Building2 size={24} />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('registeredEntities')}</p>
            <p className="text-2xl font-black text-slate-900">1,248</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
             <Hash size={24} />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('activeTINs')}</p>
            <p className="text-2xl font-black text-slate-900">1,192</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
             <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('pendingVerification')}</p>
            <p className="text-2xl font-black text-slate-900">56</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder={t('searchBusiness')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-12 pr-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500"
          />
        </div>
        <div className="flex gap-4">
          <div className="relative group">
            <select 
              value={filterSubCity}
              onChange={(e) => setFilterSubCity(e.target.value)}
              className="bg-slate-50 border border-slate-100 rounded-xl pl-4 pr-10 py-3 text-xs font-bold text-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 appearance-none cursor-pointer transition-all"
            >
              <option value="">{t('allSubCities')}</option>
              {SUB_CITIES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
          <div className="relative group">
            <select 
              value={filterSector}
              onChange={(e) => setFilterSector(e.target.value)}
              className="bg-slate-50 border border-slate-100 rounded-xl pl-4 pr-10 py-3 text-xs font-bold text-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500/10 focus:border-blue-500 appearance-none cursor-pointer transition-all"
            >
              <option value="">{t('allSectors')}</option>
              {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredBusinesses.map((business, i) => (
          <motion.div
            key={business.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onSelectBusiness(business.id)}
            className="bg-white rounded-3xl border border-slate-200 p-6 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group relative overflow-hidden"
          >
            <div className={`absolute top-0 left-0 w-1.5 h-full ${
              business.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'
            }`} />
            
            <div className="flex items-start justify-between mb-6">
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center font-black text-xl text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors uppercase">
                {business.name.charAt(0)}
              </div>
              <button className="p-2 text-slate-300 hover:text-slate-600 rounded-lg transition-colors cursor-pointer">
                <MoreVertical size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate uppercase">
                  {business.name}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <Hash size={12} className="text-slate-400" />
                  <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase">TIN: {business.tin}</span>
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-50">
                 <div className="flex items-center gap-3 text-slate-500">
                    <MapPin size={14} className="flex-shrink-0" />
                    <span className="text-xs font-medium truncate">{business.subCity}, Woreda 03</span>
                 </div>
                 <div className="flex items-center gap-3 text-slate-500">
                    <Calendar size={14} className="flex-shrink-0" />
                    <span className="text-xs font-medium italic">Reg: {business.registrationDate}</span>
                 </div>
              </div>

              <div className="flex items-center justify-between pt-4">
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                  business.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                }`}>
                  {business.status}
                </span>
                <div className="flex items-center gap-1 text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  Details <ChevronRight size={14} />
                </div>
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
        title={t('registerBusiness')}
      >
        {isSuccess ? (
          <div className="py-12 flex flex-col items-center text-center animate-in fade-in zoom-in duration-500">
            <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/10">
              <CheckCircle2 size={48} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-2">{t('registrationComplete')}</h3>
            <p className="text-slate-500 font-medium max-w-sm">
              {t('registrationSuccessText')}
            </p>
          </div>
        ) : (
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('businessLegalName')}</label>
                <div className="relative group">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-[20px] pl-12 pr-4 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-300" 
                    placeholder={t('placeholderBusinessName')} 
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
                    value={formData.tin}
                    onChange={(e) => setFormData({...formData, tin: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-[20px] pl-12 pr-4 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-300" 
                    placeholder={t('placeholderTIN')} 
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
                    value={formData.owner}
                    onChange={(e) => setFormData({...formData, owner: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-[20px] pl-12 pr-4 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-300" 
                    placeholder={t('placeholderOwnerName')} 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('businessSector')}</label>
                <div className="relative group">
                  <select 
                    value={formData.sector}
                    onChange={(e) => setFormData({...formData, sector: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-[20px] px-6 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                  >
                    {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <ChevronDown size={18} className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 pointer-events-none transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('subCity')}</label>
                <div className="relative group">
                  <select 
                    value={formData.subCity}
                    onChange={(e) => setFormData({...formData, subCity: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-[20px] px-6 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                  >
                    {SUB_CITIES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <ChevronDown size={18} className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 pointer-events-none transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('woreda')}</label>
                <div className="relative group">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                  <input 
                    required
                    type="text" 
                    value={formData.woreda}
                    onChange={(e) => setFormData({...formData, woreda: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-[20px] pl-12 pr-4 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-300" 
                    placeholder={t('placeholderWoreda')} 
                  />
                </div>
              </div>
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
                  t('completeRegistration')
                )}
              </button>
            </div>
          </form>
        )}
      </Modal>

      {filteredBusinesses.length === 0 && (
        <div className="py-32 text-center bg-white rounded-[40px] border border-slate-200 border-dashed">
          <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-slate-300">
            <Filter size={40} />
          </div>
          <h3 className="text-xl font-bold text-slate-900">{t('noBusinessesFound')}</h3>
          <p className="text-slate-500 mt-2 font-medium">{t('adjustFilters')}</p>
        </div>
      )}
    </div>
  );
}
