import React from 'react';
import { History, Search, Filter, Download, User, Database, ShieldAlert, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { AUDIT_LOGS } from '../data/mockData';

export default function AuditLog() {
  const { t } = useLanguage();

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{t('audit')}</h1>
          <p className="text-slate-500 font-medium">Immutable system activity and relational change history.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 cursor-pointer">
           <Download size={16} /> Export Logs
        </button>
      </div>

      <div className="bg-white p-4 rounded-[32px] border border-slate-200 shadow-sm flex flex-col lg:flex-row gap-4 items-center">
         <div className="flex-1 relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="text" placeholder="Search by User, Target or Reference #..." className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 pl-12 pr-4 text-sm font-medium text-slate-400 placeholder:text-slate-400 focus:outline-none" />
         </div>
         <div className="flex items-center gap-4 w-full md:w-auto">
            <select className="bg-slate-50 border border-slate-100 rounded-xl px-6 py-3 text-xs font-black text-slate-600 uppercase tracking-widest outline-none cursor-pointer">
               <option>All Activities</option>
               <option>Security Events</option>
               <option>License Changes</option>
               <option>System Admin</option>
            </select>
            <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-slate-100 cursor-pointer">
               <Filter size={20} />
            </button>
         </div>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
               <th className="py-6 px-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Event Type</th>
               <th className="py-6 px-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Actor</th>
               <th className="py-6 px-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Target Reference</th>
               <th className="py-6 px-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Timestamp</th>
               <th className="py-6 px-8 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Access</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
             {AUDIT_LOGS.map((log, i) => (
               <motion.tr 
                 key={log.id}
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 transition={{ delay: i * 0.03 }}
                 className="group hover:bg-slate-50/50 transition-colors"
               >
                 <td className="py-6 px-8">
                    <div className="flex items-center gap-3">
                       <div className={`p-2 rounded-lg ${
                         log.type === 'SUCCESS' ? 'bg-emerald-50 text-emerald-600' :
                         log.type === 'ALERT' ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-600'
                       }`}>
                          {log.type === 'SUCCESS' ? <CheckCircle size={14} /> : log.type === 'ALERT' ? <ShieldAlert size={14} /> : <Database size={14} />}
                       </div>
                       <span className="text-sm font-bold text-slate-900">{log.action}</span>
                    </div>
                 </td>
                 <td className="py-6 px-8">
                    <div className="flex items-center gap-2">
                       <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center font-bold text-[10px] text-slate-500 border border-slate-200">
                          {log.user.charAt(0)}
                       </div>
                       <span className="text-sm font-medium text-slate-600">{log.user}</span>
                    </div>
                 </td>
                 <td className="py-6 px-8">
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{log.target}</span>
                 </td>
                 <td className="py-6 px-8">
                    <span className="text-xs font-bold text-slate-500">{log.timestamp}</span>
                 </td>
                 <td className="py-6 px-8 text-right">
                    <button className="p-2 text-slate-300 hover:text-blue-600 transition-colors cursor-pointer">
                       <History size={18} />
                    </button>
                 </td>
               </motion.tr>
             ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
