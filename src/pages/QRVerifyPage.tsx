import React from 'react';
import { CheckCircle2, XCircle, AlertTriangle, ShieldCheck, MapPin, Clock, Shield } from 'lucide-react';
import { motion } from 'motion/react';

export default function QRVerifyPage() {
  // Simple simulation based on URL or just mock for now
  const status: 'VALID' | 'EXPIRED' | 'REVOKED' = 'VALID';
  
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-4">
      <div className="w-full max-w-[480px] space-y-4">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 py-8">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <ShieldCheck size={20} className="text-white" />
          </div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">BizPermit <span className="text-blue-600">Verification</span></h1>
        </div>

        {/* Status Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-3xl p-8 text-center text-white relative overflow-hidden shadow-2xl ${
            status === 'VALID' ? 'bg-gradient-to-br from-emerald-500 to-teal-600' :
            status === 'EXPIRED' ? 'bg-gradient-to-br from-amber-500 to-orange-600' :
            'bg-gradient-to-br from-rose-500 to-red-600'
          }`}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
          <div className="relative z-10 flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
              {status === 'VALID' ? <CheckCircle2 size={32} /> : status === 'EXPIRED' ? <Clock size={32} /> : <XCircle size={32} />}
            </div>
            <div>
              <h2 className="text-3xl font-black uppercase tracking-widest leading-none mb-2">
                {status === 'VALID' ? 'Valid Permit' : status === 'EXPIRED' ? 'Permit Expired' : 'Permit Revoked'}
              </h2>
              <p className="text-white/80 font-bold text-sm tracking-wide">Digital Certificate Verified ✓</p>
            </div>
          </div>
        </motion.div>

        {/* Business Info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-8"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center font-bold text-xl text-slate-400">
              HB
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 uppercase">Habesha Restaurant PLC</h3>
              <p className="text-sm font-bold text-slate-400">TIN: 0021456789</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Permit Type</p>
              <p className="font-bold text-slate-900">Trade License</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Permit #</p>
              <p className="font-bold text-blue-600 font-mono">BP-2024-0012</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Issue Date</p>
              <p className="font-bold text-slate-900">15 Jan 2024</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Expiry Date</p>
              <p className="font-bold text-rose-500">15 Jan 2025</p>
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-2">
             <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
               <span>Time Elapsed</span>
               <span>85%</span>
             </div>
             <div className="h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-50">
               <div className="h-full bg-blue-600 rounded-full w-[85%]" />
             </div>
          </div>
        </motion.div>

        {/* Location Verification */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center gap-4"
        >
          <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
            <MapPin size={20} />
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold text-slate-900 italic">Location Match Verified</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Within Approved Boundary (±50m)</p>
          </div>
          <CheckCircle2 size={18} className="text-emerald-500" />
        </motion.div>

        {/* Security Warning (Fake) */}
        <div className="p-6 text-center space-y-2 opacity-50">
           <AlertTriangle size={16} className="mx-auto text-slate-400" />
           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
             Hash: 0x8192A...BF12999CBB0012
           </p>
        </div>

        <div className="py-8 text-center border-t border-slate-200">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-loose">
            Official Verification Service<br/>
            Addis Ababa City Administration<br/>
            © 2025
          </p>
        </div>
      </div>
    </div>
  );
}
