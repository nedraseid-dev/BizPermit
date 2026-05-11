import React, { useState } from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  History, 
  Download, 
  ShieldCheck, 
  ExternalLink,
  Building2,
  Clock,
  QrCode,
  Globe,
  Printer,
  ChevronRight,
  User,
  ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PERMITS, BUSINESSES } from '../data/mockData';
import { useLanguage } from '../contexts/LanguageContext';

interface PermitDetailProps {
  permitId: string;
  onBack: () => void;
  onSelectBusiness: (id: string) => void;
}

export default function PermitDetail({ permitId, onBack, onSelectBusiness }: PermitDetailProps) {
  const { t, language } = useLanguage();
  const [showQR, setShowQR] = useState(false);
  
  const permit = PERMITS.find(p => p.id === permitId);
  const business = BUSINESSES.find(b => b.id === permit?.businessId);

  if (!permit || !business) return <div className="p-12 text-center font-bold text-slate-500">Permit data not synchronized.</div>;

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2.5 bg-white border border-slate-200 text-slate-500 rounded-xl hover:bg-slate-50 transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
              <span>{t('permits')}</span>
              <ChevronRight size={10} />
              <span className="text-blue-500">{permit.permitNumber}</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Permit Intelligence File</h1>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-all cursor-pointer shadow-sm">
             <Printer size={16} /> Print License
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-500/20 cursor-pointer">
             <Download size={18} /> Download (PDF)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Main Certificate View */}
        <div className="lg:col-span-2 space-y-8">
           <div className="bg-white rounded-[40px] border-4 border-slate-100 p-1 relative overflow-hidden shadow-2xl">
              <div className="bg-white rounded-[36px] border border-slate-100 p-12 relative overflow-hidden">
                 {/* Decorative Background */}
                 <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 bg-opacity-30 rounded-full -mr-48 -mt-48 blur-3xl" />
                    <div className="absolute inset-0 border-[32px] border-slate-50/50 rounded-[36px]" />
                 </div>

                 {/* Certificate Header */}
                 <div className="relative z-10 flex flex-col items-center text-center mb-12">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-600/20 mb-6">
                       <ShieldCheck size={32} className="text-white" />
                    </div>
                    <h2 className="text-sm font-black text-blue-600 uppercase tracking-[0.2em] mb-2 font-mono">Official Operational License</h2>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-loose">
                      Federal Democratic Republic of Ethiopia<br/>
                      Addis Ababa City Administration
                    </p>
                 </div>

                 {/* Business Particulars */}
                 <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 py-12 border-y border-slate-100 mb-12">
                    <div className="space-y-8">
                       <div className="space-y-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Business Name (English)</p>
                          <h3 className="text-2xl font-black text-slate-900 group cursor-pointer hover:text-blue-600 transition-colors" onClick={() => onSelectBusiness(business.id)}>
                            {permit.businessName} <ExternalLink size={16} className="inline ml-1" />
                          </h3>
                       </div>
                       <div className="space-y-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Business Name (Amharic)</p>
                          <h3 className="text-2xl font-black text-slate-900 italic font-amharic ethiopic">{business.amharicName}</h3>
                       </div>
                       <div className="space-y-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">TIN ID</p>
                          <p className="text-xl font-bold text-slate-900 font-mono tracking-widest">{business.tin}</p>
                       </div>
                    </div>

                    <div className="flex flex-col items-center justify-center p-8 bg-slate-50 rounded-3xl border border-slate-100 relative group overflow-hidden">
                       <div className="relative w-48 h-48 bg-white p-4 rounded-2xl shadow-xl transition-transform group-hover:scale-105 duration-500">
                          <div className="w-full h-full border-2 border-slate-100 rounded-lg flex items-center justify-center relative">
                             <QrCode size={120} className="text-slate-900" />
                             <div className="absolute inset-x-0 bottom-0 bg-white/90 backdrop-blur-sm text-[8px] font-bold text-center py-1 border-t border-slate-100">
                               QR-VERIFIED • AACA
                             </div>
                          </div>
                       </div>
                       <button 
                        onClick={() => setShowQR(true)}
                        className="mt-6 text-xs font-black text-blue-600 uppercase tracking-widest hover:underline cursor-pointer"
                       >
                         Preview Public Verify View
                       </button>
                    </div>
                 </div>

                 {/* License Details */}
                 <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                    <LicenseField label="License Type" value={permit.type} />
                    <LicenseField label="Permit ID" value={permit.permitNumber} />
                    <LicenseField label="Issue Date" value="15 Jan 2024" />
                    <LicenseField label="Expiry Date" value={permit.expiryDate} isHighlight />
                 </div>

                 {/* Security Footer */}
                 <div className="relative z-10 flex items-center justify-between pt-8 border-t border-slate-50">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                          <Globe size={18} />
                       </div>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-loose">
                         Verification Portal<br/>
                         verify.aaca.gov.et
                       </p>
                    </div>
                    <div className="text-right">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-loose">
                         Digital Hash Key<br/>
                         0x821...9B2
                       </p>
                    </div>
                 </div>
              </div>
           </div>

           {/* Inspections & Enforcement Log */}
           <div className="bg-white rounded-[32px] border border-slate-200 p-10 shadow-sm space-y-8">
              <div className="flex items-center justify-between">
                 <h3 className="text-xl font-bold text-slate-900">Enforcement & Inspection History</h3>
                 <button className="text-xs font-black text-blue-600 uppercase tracking-widest hover:underline cursor-pointer">
                   Log New Activity
                 </button>
              </div>

              <div className="space-y-4">
                 {[
                   { date: '12 Feb 2024', officer: 'Tewodros Solomon', result: 'COMPLIANT', notes: 'Routine sanitation and safety check passed.' },
                   { date: '15 Jan 2024', officer: 'Lidya Girma', result: 'ISSUED', notes: 'Renewal permit approved after fee reconciliation.' }
                 ].map((log, i) => (
                   <div key={i} className="flex gap-6 p-6 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-slate-300 transition-all">
                      <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex-shrink-0 flex items-center justify-center text-slate-400">
                         <ShieldCheck size={20} />
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center justify-between">
                           <div className="flex items-center gap-3">
                              <span className="text-sm font-bold text-slate-900">{log.officer}</span>
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                log.result === 'COMPLIANT' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
                              }`}>
                                {log.result}
                              </span>
                           </div>
                           <span className="text-xs font-bold text-slate-400">{log.date}</span>
                        </div>
                        <p className="text-sm font-medium text-slate-600 leading-relaxed">{log.notes}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
           <div className="bg-white rounded-[32px] border border-slate-200 p-8 shadow-sm space-y-8">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Identity Profile</h4>
              
              <div className="flex items-center gap-4 bg-slate-50 p-6 rounded-2xl relative overflow-hidden group hover:bg-white transition-all border border-slate-100 cursor-pointer" onClick={() => onSelectBusiness(business.id)}>
                 <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center font-bold text-slate-400 group-hover:text-blue-600 transition-colors">
                    {permit.businessName.charAt(0)}
                 </div>
                 <div className="flex-1">
                    <p className="text-sm font-bold text-slate-900">{permit.businessName}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Woreda 03, Bole</p>
                 </div>
                 <ChevronRight size={16} className="text-slate-300 group-hover:text-blue-600" />
              </div>

              <div className="space-y-4">
                 <SidebarMetric icon={User} label="License Holder" value={permit.owner} />
                 <SidebarMetric icon={Clock} label="Renewal Window" value="Starts Dec 2024" isWarning />
                 <SidebarMetric icon={History} label="Last Audit" value="12 Feb 2024" />
              </div>

              <div className="pt-8 border-t border-slate-50 space-y-4">
                 <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm hover:bg-slate-800 transition-all cursor-pointer flex items-center justify-center gap-2">
                    Request Renewal
                 </button>
                 <button className="w-full py-4 border border-rose-100 text-rose-500 rounded-2xl font-bold text-sm hover:bg-rose-50 transition-all cursor-pointer flex items-center justify-center gap-2">
                    <ShieldAlert size={18} /> Revoke License
                 </button>
              </div>
           </div>

           <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[32px] p-8 text-white relative overflow-hidden shadow-xl shadow-blue-500/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
              <div className="relative z-10 space-y-6">
                 <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <ShieldCheck size={20} />
                 </div>
                 <div>
                    <h4 className="text-xl font-bold">AACA Compliance</h4>
                    <p className="text-sm font-medium text-blue-100/80 mt-2 leading-relaxed">This permit is protected by cryptographic integrity checks and is recognized by all federal ministries.</p>
                 </div>
                 <div className="pt-4">
                    <p className="text-[10px] font-black text-blue-200 uppercase tracking-[0.2em]">Verified Secure ✓</p>
                 </div>
              </div>
           </div>
        </div>
      </div>

      <AnimatePresence>
        {showQR && (
           <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowQR(false)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-white rounded-[40px] shadow-2xl p-10 max-w-sm w-full text-center space-y-8"
              >
                 <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl mx-auto flex items-center justify-center">
                    <QrCode size={40} />
                 </div>
                 <div>
                    <h3 className="text-2xl font-bold text-slate-900">QR Deep-Link</h3>
                    <p className="text-sm font-medium text-slate-500 mt-2 italic leading-relaxed">Scan to access the public verification portal for this license.</p>
                 </div>
                 <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest break-all gap-4">
                    <span>verify.aaca.gov.et/BP-2024-0012</span>
                    <button className="p-2 bg-white rounded-lg text-slate-900 shadow-sm cursor-pointer hover:bg-slate-100 transition-colors">
                       <ExternalLink size={14} />
                    </button>
                 </div>
                 <button 
                  onClick={() => setShowQR(false)}
                  className="w-full py-4 text-xs font-black text-slate-400 uppercase tracking-widest hover:text-slate-600 cursor-pointer"
                 >
                   Dismiss Preview
                 </button>
              </motion.div>
           </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LicenseField({ label, value, isHighlight }: { label: string; value: string; isHighlight?: boolean }) {
  return (
    <div className="space-y-1">
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
      <p className={`text-sm font-black ${isHighlight ? 'text-rose-500' : 'text-slate-900'}`}>{value}</p>
    </div>
  );
}

function SidebarMetric({ icon: Icon, label, value, isWarning }: { icon: any; label: string; value: string; isWarning?: boolean }) {
  return (
    <div className="flex items-center gap-4">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isWarning ? 'bg-amber-50 text-amber-600' : 'bg-slate-50 text-slate-400'}`}>
        <Icon size={18} />
      </div>
      <div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{label}</p>
        <p className={`text-sm font-bold ${isWarning ? 'text-amber-700' : 'text-slate-900'}`}>{value}</p>
      </div>
    </div>
  );
}
