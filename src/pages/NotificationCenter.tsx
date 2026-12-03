import React, { useState } from 'react';
import {
  Bell,
  Search,
  Mail,
  Send,
  Phone,
  Trash2,
  CheckCircle2,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAppData } from '../contexts/AppDataContext';
import Modal from '../components/Modal';

export default function NotificationCenter() {
  const { t } = useLanguage();
  const { notifications, businesses, sendNotification, deleteNotification } =
    useAppData();

  const [searchQuery, setSearchQuery] = useState('');
  const [channelFilter, setChannelFilter] = useState<string>('ALL');
  const [isComposeModalOpen, setIsComposeModalOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [formError, setFormError] = useState('');

  const [composeData, setComposeData] = useState({
    recipient: 'ALL',
    subject: '',
    message: '',
    channel: 'Telegram' as 'Telegram' | 'SMS' | 'Email',
  });

  const filteredNotis = notifications.filter((n) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      n.title.toLowerCase().includes(q) ||
      n.company.toLowerCase().includes(q) ||
      (n.message && n.message.toLowerCase().includes(q));
    const matchesChannel =
      channelFilter === 'ALL' || n.channel === channelFilter;
    return matchesSearch && matchesChannel;
  });

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composeData.subject.trim() || !composeData.message.trim()) {
      setFormError('Subject and message body are required.');
      return;
    }
    setFormError('');
    sendNotification({
      recipient: composeData.recipient,
      subject: composeData.subject,
      message: composeData.message,
      channel: composeData.channel,
    });
    setComposeData({
      recipient: 'ALL',
      subject: '',
      message: '',
      channel: 'Telegram',
    });
    setIsComposeModalOpen(false);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2DBD0]">
        <div>
          <h1 className="text-3xl font-display font-light text-[#1D1612] tracking-tight">
            {t('notifications')}
          </h1>
          <p className="text-xs text-[#6E6258] mt-1">
            Automated renewal dispatches across Telegram Bot, SMS Gateway, and Official Email
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setFormError('');
            setIsComposeModalOpen(true);
          }}
          className="px-4 py-2.5 bg-[#E0522D] hover:bg-[#C84320] text-white text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Send size={14} />
          <span>{t('composeMessage')}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Channel Filter Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-6 space-y-4">
            <h2 className="text-sm font-display font-semibold text-[#1D1612] pb-3 border-b border-[#E2DBD0]">
              Delivery Channels
            </h2>
            <div className="space-y-1.5">
              {[
                { id: 'ALL', label: 'All Dispatches', icon: Bell },
                { id: 'Telegram', label: 'Telegram Bot', icon: Send },
                { id: 'SMS', label: 'SMS Gateway', icon: Phone },
                { id: 'Email', label: 'Direct Email', icon: Mail },
              ].map((ch) => {
                const count =
                  ch.id === 'ALL'
                    ? notifications.length
                    : notifications.filter((n) => n.channel === ch.id).length;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setChannelFilter(ch.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                      channelFilter === ch.id
                        ? 'bg-[#1D1612] text-white font-semibold'
                        : 'bg-white border border-[#E2DBD0] text-[#4A4039] hover:border-[#1D1612]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <ch.icon size={14} />
                      <span>{ch.label}</span>
                    </span>
                    <span className="font-mono text-[11px] tabular-nums">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-[#23120B] text-[#FAF8F4] border border-[#3A2015] p-6 space-y-3">
            <p className="font-mono text-[11px] text-[#E0522D]">
              ::: BROADCAST ENGINE
            </p>
            <h3 className="text-base font-display font-medium text-white">
              Proactive 30-Day Renewal Sweep
            </h3>
            <p className="text-xs text-[#C8BEB4] leading-relaxed">
              Dispatches automated notices 30, 15, and 3 days prior to license expiration across all linked channels.
            </p>
          </div>
        </div>

        {/* Right Notification Stream */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-4">
            <div className="relative">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7D7065]"
                size={15}
              />
              <input
                type="text"
                aria-label="Search notifications"
                placeholder={t('searchNotifications')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-[#D5CEC2] py-2.5 pl-9 pr-4 text-xs text-[#1D1612] placeholder:text-[#8C7F73] focus:outline-none focus:border-[#1D1612]"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredNotis.map((n) => (
              <div
                key={n.id}
                className="bg-[#FAF8F4] border border-[#D5CEC2] p-5 flex items-start justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5">
                    {n.type === 'SUCCESS' ? (
                      <CheckCircle2 size={18} className="text-[#16A34A]" />
                    ) : n.type === 'WARNING' ? (
                      <Clock size={18} className="text-[#D97706]" />
                    ) : (
                      <Bell size={18} className="text-[#E0522D]" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#6E6258]">
                      <span>{n.channel}</span>
                      <span>·</span>
                      <span>{n.company}</span>
                      <span>·</span>
                      <span>{n.date}</span>
                    </div>
                    <h3 className="text-sm font-display font-semibold text-[#1D1612]">
                      {n.title}
                    </h3>
                    {n.message && (
                      <p className="text-xs text-[#4A4039] leading-relaxed">
                        {n.message}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setDeleteTargetId(n.id)}
                  aria-label={`Delete notification ${n.title}`}
                  className="p-1.5 text-[#8C7F73] hover:text-[#DC2626] transition-colors cursor-pointer shrink-0"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}

            {filteredNotis.length === 0 && (
              <div className="py-12 text-center bg-[#FAF8F4] border border-[#D5CEC2] text-xs text-[#6E6258]">
                No notifications match the current filter.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Compose Broadcast Modal */}
      <Modal
        isOpen={isComposeModalOpen}
        onClose={() => setIsComposeModalOpen(false)}
        title={t('composeMessage')}
      >
        <form onSubmit={handleComposeSubmit} className="space-y-4">
          {formError && (
            <div
              role="alert"
              className="p-3 bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#DC2626]"
            >
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="noti-recipient"
                className="block text-xs font-medium text-[#4A4039] mb-1"
              >
                {t('recipient')}
              </label>
              <select
                id="noti-recipient"
                value={composeData.recipient}
                onChange={(e) =>
                  setComposeData({ ...composeData, recipient: e.target.value })
                }
                className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612]"
              >
                <option value="ALL">{t('broadcastMessage')}</option>
                {businesses.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="noti-channel"
                className="block text-xs font-medium text-[#4A4039] mb-1"
              >
                Delivery Channel
              </label>
              <select
                id="noti-channel"
                value={composeData.channel}
                onChange={(e) =>
                  setComposeData({
                    ...composeData,
                    channel: e.target.value as any,
                  })
                }
                className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612]"
              >
                <option value="Telegram">Telegram Bot</option>
                <option value="SMS">SMS Gateway</option>
                <option value="Email">Official Email</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="noti-subject"
              className="block text-xs font-medium text-[#4A4039] mb-1"
            >
              {t('subject')} *
            </label>
            <input
              id="noti-subject"
              type="text"
              required
              value={composeData.subject}
              onChange={(e) =>
                setComposeData({ ...composeData, subject: e.target.value })
              }
              placeholder="e.g. 30-Day License Renewal Directive"
              className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612]"
            />
          </div>

          <div>
            <label
              htmlFor="noti-message"
              className="block text-xs font-medium text-[#4A4039] mb-1"
            >
              {t('message')} *
            </label>
            <textarea
              id="noti-message"
              rows={4}
              required
              value={composeData.message}
              onChange={(e) =>
                setComposeData({ ...composeData, message: e.target.value })
              }
              placeholder="Enter official municipal communication..."
              className="w-full bg-white border border-[#D5CEC2] p-3 text-xs text-[#1D1612]"
            />
          </div>

          <div className="pt-4 border-t border-[#E2DBD0] flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsComposeModalOpen(false)}
              className="px-4 py-2 bg-[#EFECE4] text-xs font-medium text-[#1D1612] cursor-pointer"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#E0522D] text-white text-xs font-medium cursor-pointer"
            >
              {t('sendMessage')}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Notification Modal */}
      <Modal
        isOpen={Boolean(deleteTargetId)}
        onClose={() => setDeleteTargetId(null)}
        title={t('deleteNotification')}
      >
        <div className="space-y-5">
          <div className="p-4 bg-[#FEF2F2] border border-[#FECACA] flex gap-3 text-xs text-[#991B1B]">
            <AlertCircle size={18} className="shrink-0 text-[#DC2626]" />
            <p>{t('deleteWarning')}</p>
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setDeleteTargetId(null)}
              className="px-4 py-2 bg-[#EFECE4] text-xs font-medium text-[#1D1612] cursor-pointer"
            >
              {t('cancel')}
            </button>
            <button
              type="button"
              onClick={() => {
                if (deleteTargetId) deleteNotification(deleteTargetId);
                setDeleteTargetId(null);
              }}
              className="px-5 py-2 bg-[#DC2626] text-white text-xs font-medium cursor-pointer"
            >
              {t('delete')}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}