import React, { useState } from 'react';
import { Bell, Search, Filter, Mail, Send, Phone, Trash2, CheckCircle, Clock, Plus, User, AlertCircle, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { BUSINESSES } from '../data/mockData';
import Modal from '../components/Modal';

export default function NotificationCenter() {
  const { t } = useLanguage();
  const [isComposeModalOpen, setIsComposeModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedNoti, setSelectedNoti] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [composeData, setComposeData] = useState({
    recipient: '',
    subject: '',
    message: ''
  });

  const mockNotis = [
    { title: '90 Day Expiry Alert: Habesha trading', company: 'Habesha Trading PLC', date: 'Today, 10:45 AM', type: 'WARNING', channel: 'Telegram' },
    { title: 'Payment Confirmed: BP-2024-0012', company: 'Zelleke Steel', date: 'Yesterday, 02:15 PM', type: 'SUCCESS', channel: 'SMS' },
    { title: 'New Registration Submitted', company: 'Addis Tech Solutions', date: 'Yesterday, 11:30 AM', type: 'INFO', channel: 'System' },
    { title: 'Suspension Notice Sent', company: 'Oromia Coffee Exports', date: '2 days ago', type: 'DANGER', channel: 'Email' }
  ];

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsComposeModalOpen(false);
      setComposeData({ recipient: '', subject: '', message: '' });
    }, 1500);
  };

  const handleDelete = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsDeleteModalOpen(false);
      setSelectedNoti(null);
    }, 1000);
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{t('notifications')}</h1>
        <p className="text-slate-500 font-medium">Communication log for all business owners.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-80 space-y-6">
           <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm space-y-6">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Channels</h3>
              <div className="space-y-2">
                 {[
                   { label: 'Telegram Bot', icon: Send, count: 12, color: 'blue' },
                   { label: 'SMS Gateway', icon: Phone, count: 84, color: 'emerald' },
                   { label: 'Direct Email', icon: Mail, count: 21, color: 'indigo' }
                 ].map((c, i) => (
                   <button key={i} className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-2xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all cursor-pointer group">
                      <div className="flex items-center gap-3">
                         <c.icon size={16} className={`text-${c.color}-500`} />
                         <span>{c.label}</span>
                      </div>
                      <span className="bg-white px-2 py-0.5 rounded-full text-[10px] font-black border border-slate-200">{c.count}</span>
                   </button>
                 ))}
              </div>
           </div>
           
           <div className="bg-slate-900 rounded-[32px] p-8 text-white space-y-6 relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                 <Bell size={32} className="text-blue-500" />
                 <h4 className="text-lg font-bold">Broadcast Center</h4>
                 <p className="text-sm text-slate-400 font-medium leading-relaxed">Send manual alerts or reminders to all active business owners.</p>
                 <button 
                    onClick={() => setIsComposeModalOpen(true)}
                    className="w-full py-4 bg-white text-slate-900 rounded-2xl font-bold text-xs hover:bg-slate-100 transition-all cursor-pointer"
                 >
                    {t('composeMessage')}
                 </button>
              </div>
           </div>
        </div>

        <div className="flex-1 space-y-6">
           <div className="bg-white p-4 rounded-[32px] border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="flex-1 relative">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                 <input type="text" placeholder="Search notifications..." className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 pl-12 pr-4 text-sm font-medium text-slate-400 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/10" />
              </div>
              <button className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:bg-slate-100 cursor-pointer">
                 <Filter size={20} />
              </button>
           </div>

           <div className="space-y-4">
              {mockNotis.map((n, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm flex items-center gap-6 group hover:shadow-xl transition-all"
                >
                   <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                     n.type === 'SUCCESS' ? 'bg-emerald-50 text-emerald-600' :
                     n.type === 'WARNING' ? 'bg-amber-50 text-amber-600' :
                     n.type === 'DANGER' ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-600'
                   }`}>
                      {n.type === 'SUCCESS' ? <CheckCircle size={24} /> : n.type === 'WARNING' ? <Clock size={24} /> : <Bell size={24} />}
                   </div>
                   <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                         <h4 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight truncate">{n.title}</h4>
                         <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full text-[8px] font-black uppercase tracking-[0.2em]">{n.channel}</span>
                      </div>
                      <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">{n.company}</p>
                   </div>
                   <div className="text-right shrink-0">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{n.date}</p>
                      <button 
                        onClick={() => { setSelectedNoti(i); setIsDeleteModalOpen(true); }}
                        className="p-2 text-slate-200 hover:text-rose-500 transition-colors cursor-pointer"
                      >
                         <Trash2 size={18} />
                      </button>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>
      </div>
      
      {/* Compose Message Modal */}
      <Modal 
        isOpen={isComposeModalOpen} 
        onClose={() => !isSubmitting && setIsComposeModalOpen(false)} 
        title={t('composeMessage')}
      >
        <form onSubmit={handleComposeSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('recipient')}</label>
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
              <select 
                required
                value={composeData.recipient}
                onChange={(e) => setComposeData({...composeData, recipient: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-[20px] pl-12 pr-10 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer"
              >
                <option value="">{t('selectRecipient')}</option>
                <option value="ALL">{t('broadcastMessage')}</option>
                {BUSINESSES.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('subject')}</label>
            <input 
              required
              type="text" 
              value={composeData.subject}
              onChange={(e) => setComposeData({...composeData, subject: e.target.value})}
              placeholder="Enter subject"
              className="w-full bg-slate-50 border border-slate-200 rounded-[20px] px-6 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-300" 
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('message')}</label>
            <textarea 
              required
              rows={4}
              value={composeData.message}
              onChange={(e) => setComposeData({...composeData, message: e.target.value})}
              placeholder="Type your message here..."
              className="w-full bg-slate-50 border border-slate-200 rounded-[20px] px-6 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-300 resize-none"
            />
          </div>

          <div className="pt-4 flex gap-4">
            <button 
              type="button"
              disabled={isSubmitting}
              onClick={() => setIsComposeModalOpen(false)}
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
              ) : (
                <>
                  <Send size={16} />
                  {t('sendMessage')}
                </>
              )}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal 
        isOpen={isDeleteModalOpen} 
        onClose={() => !isSubmitting && setIsDeleteModalOpen(false)} 
        title={t('deleteNotification')}
      >
        <div className="space-y-6">
          <div className="p-6 bg-rose-50 rounded-2xl border border-rose-100 flex gap-4">
            <AlertCircle size={24} className="text-rose-500 shrink-0" />
            <p className="text-sm font-medium text-rose-800 leading-relaxed">
              {t('deleteWarning')}
            </p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setIsDeleteModalOpen(false)}
              className="flex-1 py-4 bg-slate-50 text-slate-500 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all cursor-pointer"
            >
              {t('cancel')}
            </button>
            <button 
              onClick={handleDelete}
              disabled={isSubmitting}
              className="flex-1 py-4 bg-rose-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-rose-700 transition-all shadow-xl shadow-rose-500/20 cursor-pointer flex items-center justify-center gap-2"
            >
              {isSubmitting ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : t('delete')}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
