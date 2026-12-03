import React, { useState } from 'react';
import {
  ArrowLeft,
  Phone,
  Mail,
  Send,
  Edit3,
  ShieldAlert,
  FileText,
  Bell,
  History,
  FileUp,
  Plus,
  ChevronRight,
  AlertCircle,
} from 'lucide-react';
import { SUB_CITIES, SECTORS, PERMIT_TYPES } from '../data/mockData';
import { useLanguage } from '../contexts/LanguageContext';
import { useAppData } from '../contexts/AppDataContext';
import Modal from '../components/Modal';

interface BusinessDetailProps {
  businessId: string;
  onBack: () => void;
  onSelectPermit: (id: string) => void;
}

export default function BusinessDetail({
  businessId,
  onBack,
  onSelectPermit,
}: BusinessDetailProps) {
  const { t, language } = useLanguage();
  const {
    businesses,
    permits,
    auditLogs,
    updateBusiness,
    toggleBusinessStatus,
    issuePermit,
  } = useAppData();

  const [activeTab, setActiveTab] = useState<
    'permits' | 'notifications' | 'documents' | 'audit'
  >('permits');
  const [isSuspendModalOpen, setIsSuspendModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [newPermitType, setNewPermitType] = useState(PERMIT_TYPES[0]);
  const [newPermitYears, setNewPermitYears] = useState(1);

  const business = businesses.find((b) => b.id === businessId) || businesses[0];
  const businessPermits = permits.filter((p) => p.businessId === business?.id);

  const [editFormData, setEditFormData] = useState({
    name: business?.name || '',
    tin: business?.tin || '',
    owner: business?.owner || '',
    sector: business?.sector || SECTORS[0],
    subCity: business?.subCity || SUB_CITIES[0],
    woreda: business?.woreda || '03',
  });

  if (!business) {
    return <div className="p-8 text-xs text-[#6E6258]">Business record not found.</div>;
  }

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateBusiness(business.id, editFormData);
    setIsEditModalOpen(false);
  };

  const handleToggleSuspend = () => {
    toggleBusinessStatus(business.id);
    setIsSuspendModalOpen(false);
  };

  const handleIssuePermit = (e: React.FormEvent) => {
    e.preventDefault();
    issuePermit({
      businessId: business.id,
      type: newPermitType,
      durationYears: newPermitYears,
    });
    setIsIssueModalOpen(false);
  };

  const tabs = [
    { id: 'permits', label: `${t('permits')} (${businessPermits.length})`, icon: FileText },
    { id: 'notifications', label: t('notifications'), icon: Bell },
    {
      id: 'documents',
      label: language === 'en' ? 'Document Vault' : 'ሰነዶች',
      icon: FileUp,
    },
    { id: 'audit', label: t('audit'), icon: History },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2DBD0]">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Business Registry"
            className="p-2.5 bg-[#FAF8F4] border border-[#D5CEC2] hover:border-[#1D1612] text-[#1D1612] transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <div className="flex items-center gap-2 text-xs text-[#6E6258]">
              <span>{t('businesses')}</span>
              <span>/</span>
              <span className="font-mono text-[#1D1612]">TIN {business.tin}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-light text-[#1D1612] tracking-tight mt-0.5">
              {business.name}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setEditFormData({
                name: business.name,
                tin: business.tin,
                owner: business.owner,
                sector: business.sector,
                subCity: business.subCity,
                woreda: business.woreda,
              });
              setIsEditModalOpen(true);
            }}
            className="px-4 py-2 bg-[#FAF8F4] border border-[#D5CEC2] hover:border-[#1D1612] text-xs font-medium text-[#1D1612] flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Edit3 size={14} />
            <span>{t('editBusiness')}</span>
          </button>
          <button
            type="button"
            onClick={() => setIsSuspendModalOpen(true)}
            className={`px-4 py-2 border text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer ${
              business.status === 'Suspended'
                ? 'bg-[#16A34A] text-white border-[#16A34A]'
                : 'bg-[#FEF2F2] text-[#DC2626] border-[#FECACA] hover:border-[#DC2626]'
            }`}
          >
            <ShieldAlert size={14} />
            <span>
              {business.status === 'Suspended' ? 'Reinstate Entity' : t('suspendBusiness')}
            </span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Dossier Summary Card */}
        <div className="lg:col-span-4 bg-[#FAF8F4] border border-[#D5CEC2] p-6 space-y-6">
          <div className="flex items-start justify-between pb-5 border-b border-[#E2DBD0]">
            <div>
              <p className="text-xs text-[#6E6258]">Amharic Title</p>
              <p className="text-base font-semibold text-[#1D1612] mt-0.5">
                {business.amharicName || business.name}
              </p>
            </div>
            <span
              className={`font-mono text-xs font-semibold ${
                business.status === 'Active' ? 'text-[#16A34A]' : 'text-[#DC2626]'
              }`}
            >
              {business.status}
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1.5 border-b border-[#EFECE4]">
              <span className="text-[#6E6258]">Primary Owner</span>
              <span className="font-medium text-[#1D1612]">{business.owner}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#EFECE4]">
              <span className="text-[#6E6258]">Federal TIN</span>
              <span className="font-mono font-semibold text-[#1D1612] tabular-nums">
                {business.tin}
              </span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#EFECE4]">
              <span className="text-[#6E6258]">Industry Sector</span>
              <span className="font-medium text-[#1D1612]">{business.sector}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#EFECE4]">
              <span className="text-[#6E6258]">Jurisdiction</span>
              <span className="font-medium text-[#1D1612]">
                {business.subCity}, Woreda {business.woreda}
              </span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-[#6E6258]">Registered Date</span>
              <span className="font-mono text-[#1D1612] tabular-nums">
                {business.registrationDate}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E2DBD0] space-y-2.5 text-xs">
            <p className="font-mono text-[10px] text-[#7D7065] uppercase">
              Registered Channels
            </p>
            <div className="flex items-center gap-2.5 text-[#4A4039]">
              <Phone size={13} className="text-[#7D7065]" />
              <span className="font-mono">{business.phone || '+251 911 223 344'}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#4A4039]">
              <Mail size={13} className="text-[#7D7065]" />
              <span>{business.email || 'compliance@entity.et'}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#4A4039]">
              <Send size={13} className="text-[#E0522D]" />
              <span className="font-mono">{business.telegram || '@aaca_business'}</span>
            </div>
          </div>
        </div>

        {/* Right Tabbed Workspace */}
        <div className="lg:col-span-8 space-y-4">
          {/* Segmented Tab Bar */}
          <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-1 flex flex-wrap gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-2.5 px-3 text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#1D1612] text-white font-semibold'
                    : 'text-[#6E6258] hover:text-[#1D1612]'
                }`}
              >
                <tab.icon size={14} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Panel Content */}
          <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-6 sm:p-8 min-h-[420px]">
            {activeTab === 'permits' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#E2DBD0]">
                  <div>
                    <h2 className="text-base font-display font-semibold text-[#1D1612]">
                      Operational Permits
                    </h2>
                    <p className="text-xs text-[#6E6258] mt-0.5">
                      Active and historical municipal licenses linked to TIN {business.tin}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsIssueModalOpen(true)}
                    className="px-4 py-2 bg-[#E0522D] hover:bg-[#C84320] text-white text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>{t('issuePermit')}</span>
                  </button>
                </div>

                {businessPermits.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#E2DBD0] text-[10px] font-mono text-[#7D7065] uppercase">
                          <th className="py-2.5 pr-3">Permit #</th>
                          <th className="py-2.5 px-3">Category</th>
                          <th className="py-2.5 px-3">Issued</th>
                          <th className="py-2.5 px-3">Expires</th>
                          <th className="py-2.5 px-3">Status</th>
                          <th className="py-2.5 pl-3 text-right">Certificate</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EFECE4] text-xs">
                        {businessPermits.map((permit) => (
                          <tr
                            key={permit.id}
                            onClick={() => onSelectPermit(permit.id)}
                            className="hover:bg-white transition-colors cursor-pointer"
                          >
                            <td className="py-3.5 pr-3 font-mono font-semibold text-[#E0522D] tabular-nums">
                              {permit.permitNumber}
                            </td>
                            <td className="py-3.5 px-3 font-medium text-[#1D1612]">
                              {permit.type}
                            </td>
                            <td className="py-3.5 px-3 font-mono text-[#6E6258] tabular-nums">
                              {permit.issueDate}
                            </td>
                            <td className="py-3.5 px-3 font-mono text-[#1D1612] tabular-nums">
                              {permit.expiryDate}
                            </td>
                            <td className="py-3.5 px-3 font-mono">
                              <span
                                className={
                                  permit.status === 'Active'
                                    ? 'text-[#16A34A] font-semibold'
                                    : 'text-[#DC2626] font-semibold'
                                }
                              >
                                {permit.status}
                              </span>
                            </td>
                            <td className="py-3.5 pl-3 text-right">
                              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1D1612]">
                                <span>Inspect</span>
                                <ChevronRight size={13} />
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="py-12 text-center space-y-3">
                    <p className="text-xs text-[#6E6258]">
                      No operational permits have been issued to this entity yet.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsIssueModalOpen(true)}
                      className="px-4 py-2 bg-[#1D1612] text-white text-xs font-medium cursor-pointer"
                    >
                      Issue First Permit
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-4">
                <h2 className="text-base font-display font-semibold text-[#1D1612] pb-3 border-b border-[#E2DBD0]">
                  Dispatched Alerts & Renewal Notices
                </h2>
                {[
                  {
                    trigger: '30-Day Renewal Window Alert',
                    channel: 'Telegram Bot',
                    date: '15 Jan 2026',
                    status: 'Delivered',
                  },
                  {
                    trigger: 'Annual Tariff Settlement Receipt',
                    channel: 'SMS Gateway',
                    date: '10 Jan 2026',
                    status: 'Verified',
                  },
                  {
                    trigger: 'Woreda 03 Sanitary Inspection Notice',
                    channel: 'Official Email',
                    date: '04 Jan 2026',
                    status: 'Acknowledged',
                  },
                ].map((n, i) => (
                  <div
                    key={i}
                    className="p-4 bg-white border border-[#E2DBD0] flex items-center justify-between"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#1D1612]">{n.trigger}</p>
                      <p className="text-[11px] text-[#6E6258] mt-0.5">
                        {n.channel} · {n.status}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#6E6258] tabular-nums">
                      {n.date}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'documents' && (
              <div className="space-y-4">
                <h2 className="text-base font-display font-semibold text-[#1D1612] pb-3 border-b border-[#E2DBD0]">
                  Verified Compliance Attachments
                </h2>
                {[
                  {
                    name: `TIN_Clearance_${business.tin}.pdf`,
                    size: '1.2 MB',
                    date: '12 Jan 2026',
                  },
                  {
                    name: 'Articles_of_Incorporation_AACA.pdf',
                    size: '840 KB',
                    date: '05 Jan 2026',
                  },
                  {
                    name: 'Woreda_Premises_Lease_Agreement.pdf',
                    size: '2.1 MB',
                    date: '03 Jan 2026',
                  },
                ].map((d) => (
                  <div
                    key={d.name}
                    className="p-4 bg-white border border-[#E2DBD0] flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <FileText size={16} className="text-[#E0522D]" />
                      <div>
                        <p className="text-xs font-medium text-[#1D1612]">{d.name}</p>
                        <p className="text-[11px] font-mono text-[#7D7065]">
                          {d.size} · {d.date}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-[#16A34A]">Verified ✓</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'audit' && (
              <div className="space-y-4">
                <h2 className="text-base font-display font-semibold text-[#1D1612] pb-3 border-b border-[#E2DBD0]">
                  Relational Entity Audit Trail
                </h2>
                <div className="divide-y divide-[#EFECE4]">
                  {auditLogs.slice(0, 6).map((log) => (
                    <div
                      key={log.id}
                      className="py-3 flex items-center justify-between text-xs"
                    >
                      <div>
                        <p className="font-mono font-semibold text-[#1D1612]">
                          {log.action}
                        </p>
                        <p className="text-[#6E6258] mt-0.5">
                          Actor: {log.user} · {log.target}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-[#7D7065]">
                        {log.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Issue Permit Modal */}
      <Modal
        isOpen={isIssueModalOpen}
        onClose={() => setIsIssueModalOpen(false)}
        title={`Issue Permit · ${business.name}`}
      >
        <form onSubmit={handleIssuePermit} className="space-y-4">
          <div>
            <label
              htmlFor="detail-permit-type"
              className="block text-xs font-medium text-[#4A4039] mb-1"
            >
              {t('licenseCategory')}
            </label>
            <select
              id="detail-permit-type"
              value={newPermitType}
              onChange={(e) => setNewPermitType(e.target.value)}
              className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612]"
            >
              {PERMIT_TYPES.map((pt) => (
                <option key={pt} value={pt}>
                  {pt}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="detail-permit-years"
              className="block text-xs font-medium text-[#4A4039] mb-1"
            >
              {t('validityDuration')}
            </label>
            <select
              id="detail-permit-years"
              value={newPermitYears}
              onChange={(e) => setNewPermitYears(Number(e.target.value))}
              className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612]"
            >
              <option value={1}>{t('oneYear')}</option>
              <option value={2}>{t('twoYears')}</option>
              <option value={5}>{t('fiveYears')}</option>
            </select>
          </div>
          <div className="pt-4 border-t border-[#E2DBD0] flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsIssueModalOpen(false)}
              className="px-4 py-2 bg-[#EFECE4] text-xs font-medium text-[#1D1612] cursor-pointer"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#E0522D] text-white text-xs font-medium cursor-pointer"
            >
              {t('generatePermit')}
            </button>
          </div>
        </form>
      </Modal>

      {/* Suspend / Reinstate Modal */}
      <Modal
        isOpen={isSuspendModalOpen}
        onClose={() => setIsSuspendModalOpen(false)}
        title={
          business.status === 'Suspended' ? 'Reinstate Entity' : t('confirmSuspension')
        }
      >
        <div className="space-y-5">
          <div className="p-4 bg-[#FEF2F2] border border-[#FECACA] flex gap-3 text-xs text-[#991B1B]">
            <AlertCircle size={18} className="shrink-0 text-[#DC2626]" />
            <p>
              {business.status === 'Suspended'
                ? `Reinstating ${business.name} will restore its active standing in the Addis Ababa municipal registry.`
                : t('suspendWarning')}
            </p>
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsSuspendModalOpen(false)}
              className="px-4 py-2 bg-[#EFECE4] text-xs font-medium text-[#1D1612] cursor-pointer"
            >
              {t('cancel')}
            </button>
            <button
              type="button"
              onClick={handleToggleSuspend}
              className="px-5 py-2 bg-[#DC2626] text-white text-xs font-medium cursor-pointer"
            >
              {business.status === 'Suspended'
                ? 'Confirm Reinstatement'
                : t('suspendBusiness')}
            </button>
          </div>
        </div>
      </Modal>

      {/* Edit Business Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title={t('editBusiness')}
      >
        <form onSubmit={handleEditSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#4A4039] mb-1">
                {t('businessLegalName')}
              </label>
              <input
                type="text"
                required
                value={editFormData.name}
                onChange={(e) =>
                  setEditFormData({ ...editFormData, name: e.target.value })
                }
                className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#4A4039] mb-1">
                {t('tinNumber')}
              </label>
              <input
                type="text"
                required
                value={editFormData.tin}
                onChange={(e) =>
                  setEditFormData({ ...editFormData, tin: e.target.value })
                }
                className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs font-mono text-[#1D1612]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#4A4039] mb-1">
                {t('ownerFullName')}
              </label>
              <input
                type="text"
                required
                value={editFormData.owner}
                onChange={(e) =>
                  setEditFormData({ ...editFormData, owner: e.target.value })
                }
                className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#4A4039] mb-1">
                {t('businessSector')}
              </label>
              <select
                value={editFormData.sector}
                onChange={(e) =>
                  setEditFormData({ ...editFormData, sector: e.target.value })
                }
                className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612]"
              >
                {SECTORS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="pt-4 border-t border-[#E2DBD0] flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsEditModalOpen(false)}
              className="px-4 py-2 bg-[#EFECE4] text-xs font-medium text-[#1D1612] cursor-pointer"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#E0522D] text-white text-xs font-medium cursor-pointer"
            >
              {t('saveBusiness')}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}