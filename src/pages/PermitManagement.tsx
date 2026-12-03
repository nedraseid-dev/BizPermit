import React, { useState } from 'react';
import {
  FileText,
  Search,
  Plus,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  Calendar,
  ShieldCheck,
} from 'lucide-react';
import { PERMIT_TYPES } from '../data/mockData';
import { useLanguage } from '../contexts/LanguageContext';
import { useAppData } from '../contexts/AppDataContext';
import { filterPermits, calculatePermitKPIs } from '../lib/permitLogic';
import Modal from '../components/Modal';

interface PermitManagementProps {
  onSelectPermit: (id: string) => void;
}

export default function PermitManagement({ onSelectPermit }: PermitManagementProps) {
  const { t } = useLanguage();
  const { permits, businesses, issuePermit } = useAppData();

  const [activeTab, setActiveTab] = useState<
    'All' | 'Active' | 'Pending' | 'Expired' | 'Revoked'
  >('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  const [formData, setFormData] = useState({
    businessId: businesses[0]?.id || 'b1',
    type: PERMIT_TYPES[0],
    durationYears: 1,
  });

  const filteredPermits = filterPermits(permits, searchTerm, activeTab);
  const kpiStats = calculatePermitKPIs(permits);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.businessId) {
      setFormError('Please select a registered business entity.');
      return;
    }
    setFormError('');
    issuePermit({
      businessId: formData.businessId,
      type: formData.type,
      durationYears: formData.durationYears,
    });
    setIsSuccess(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setIsSuccess(false);
    }, 900);
  };

  const tabs: ('All' | 'Active' | 'Pending' | 'Expired' | 'Revoked')[] = [
    'All',
    'Active',
    'Pending',
    'Expired',
    'Revoked',
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E2DBD0]">
        <div>
          <h1 className="text-3xl font-display font-light text-[#1D1612] tracking-tight">
            {t('permits')}
          </h1>
          <p className="text-xs text-[#6E6258] mt-1">{t('issuePermitSubtitle')}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setFormError('');
            setIsSuccess(false);
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#E0522D] hover:bg-[#C84320] text-white text-xs font-medium transition-colors cursor-pointer self-start lg:self-auto whitespace-nowrap"
        >
          <Plus size={14} />
          <span>{t('issuePermit')}</span>
        </button>
      </div>

      {/* 4-Column KPI Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-5">
          <div className="flex items-center justify-between text-xs text-[#6E6258] mb-2">
            <span>{t('activeLicenses')}</span>
            <CheckCircle2 size={15} className="text-[#16A34A]" />
          </div>
          <p className="text-2xl font-display font-semibold text-[#1D1612] font-mono tabular-nums">
            {kpiStats.totalActive}
          </p>
        </div>

        <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-5">
          <div className="flex items-center justify-between text-xs text-[#6E6258] mb-2">
            <span>{t('expiringSoonLabel')}</span>
            <Clock size={15} className="text-[#D97706]" />
          </div>
          <p className="text-2xl font-display font-semibold text-[#D97706] font-mono tabular-nums">
            {kpiStats.expiringSoon}
          </p>
        </div>

        <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-5">
          <div className="flex items-center justify-between text-xs text-[#6E6258] mb-2">
            <span>{t('pendingReview')}</span>
            <FileText size={15} className="text-[#1D1612]" />
          </div>
          <p className="text-2xl font-display font-semibold text-[#1D1612] font-mono tabular-nums">
            {kpiStats.pendingApproval}
          </p>
        </div>

        <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-5">
          <div className="flex items-center justify-between text-xs text-[#6E6258] mb-2">
            <span>{t('expired')} / Revoked</span>
            <AlertCircle size={15} className="text-[#DC2626]" />
          </div>
          <p className="text-2xl font-display font-semibold text-[#DC2626] font-mono tabular-nums">
            {kpiStats.overdueOrRevoked}
          </p>
        </div>
      </div>

      {/* Filter Bar & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-1 flex flex-wrap gap-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-[#1D1612] text-white font-semibold'
                  : 'text-[#6E6258] hover:text-[#1D1612]'
              }`}
            >
              {tab === 'All'
                ? `${t('allPermits')} (${permits.length})`
                : tab === 'Active'
                ? t('active')
                : tab === 'Pending'
                ? t('pending')
                : tab === 'Expired'
                ? t('expired')
                : t('revoked')}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7D7065]"
            size={15}
          />
          <input
            type="text"
            aria-label={t('searchPermits')}
            placeholder={t('searchPermits')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#FAF8F4] border border-[#D5CEC2] py-2.5 pl-9 pr-4 text-xs text-[#1D1612] placeholder:text-[#8C7F73] focus:outline-none focus:border-[#1D1612]"
          />
        </div>
      </div>

      {/* Permits Grid */}
      {filteredPermits.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPermits.map((permit) => (
            <button
              key={permit.id}
              type="button"
              onClick={() => onSelectPermit(permit.id)}
              className="bg-[#FAF8F4] border border-[#D5CEC2] hover:border-[#1D1612] p-6 text-left transition-colors cursor-pointer group flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#6E6258]">
                  <span className="text-[#E0522D] font-semibold tabular-nums">
                    {permit.permitNumber}
                  </span>
                  <span
                    className={
                      permit.status === 'Active'
                        ? 'text-[#16A34A] font-semibold'
                        : permit.status === 'Pending'
                        ? 'text-[#D97706] font-semibold'
                        : 'text-[#DC2626] font-semibold'
                    }
                  >
                    {permit.status}
                  </span>
                </div>

                <div>
                  <h2 className="text-lg font-display font-semibold text-[#1D1612] group-hover:text-[#E0522D] transition-colors">
                    {permit.businessName}
                  </h2>
                  <p className="text-xs text-[#6E6258] mt-0.5">
                    {permit.type} · Holder: {permit.owner}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2DBD0] flex items-center justify-between text-xs text-[#574C44]">
                <span className="flex items-center gap-1.5 font-mono text-[11px] tabular-nums">
                  <Calendar size={13} className="text-[#7D7065]" />
                  <span>Expires {permit.expiryDate}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1D1612] group-hover:text-[#E0522D]">
                  <span>Certificate</span>
                  <ArrowUpRight size={13} />
                </span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="py-16 text-center bg-[#FAF8F4] border border-[#D5CEC2] space-y-3">
          <h3 className="text-base font-display font-semibold text-[#1D1612]">
            {t('noMatchingPermits')}
          </h3>
          <p className="text-xs text-[#6E6258]">{t('tryDifferentFilters')}</p>
        </div>
      )}

      {/* Issue Permit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={t('issuePermit')}
      >
        {isSuccess ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 size={36} className="text-[#16A34A] mx-auto" />
            <h4 className="text-lg font-display font-semibold text-[#1D1612]">
              {t('permitIssued')}
            </h4>
            <p className="text-xs text-[#6E6258] max-w-sm mx-auto">
              {t('permitSuccessText')}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {formError && (
              <div
                role="alert"
                className="p-3 bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#DC2626]"
              >
                {formError}
              </div>
            )}

            <div>
              <label
                htmlFor="issue-biz-select"
                className="block text-xs font-medium text-[#4A4039] mb-1"
              >
                {t('selectBusinessEntity')}
              </label>
              <select
                id="issue-biz-select"
                value={formData.businessId}
                onChange={(e) =>
                  setFormData({ ...formData, businessId: e.target.value })
                }
                className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612]"
              >
                {businesses.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} (TIN {b.tin})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="issue-type-select"
                  className="block text-xs font-medium text-[#4A4039] mb-1"
                >
                  {t('licenseCategory')}
                </label>
                <select
                  id="issue-type-select"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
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
                  htmlFor="issue-duration-select"
                  className="block text-xs font-medium text-[#4A4039] mb-1"
                >
                  {t('validityDuration')}
                </label>
                <select
                  id="issue-duration-select"
                  value={formData.durationYears}
                  onChange={(e) =>
                    setFormData({ ...formData, durationYears: Number(e.target.value) })
                  }
                  className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612]"
                >
                  <option value={1}>{t('oneYear')}</option>
                  <option value={2}>{t('twoYears')}</option>
                  <option value={5}>{t('fiveYears')}</option>
                </select>
              </div>
            </div>

            <div className="p-3.5 bg-[#EFECE4] border border-[#D5CEC2] flex gap-3 text-xs text-[#4A4039]">
              <ShieldCheck size={16} className="text-[#E0522D] shrink-0 mt-0.5" />
              <p className="leading-relaxed">{t('permitDisclaimer')}</p>
            </div>

            <div className="pt-4 border-t border-[#E2DBD0] flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-[#EFECE4] text-xs font-medium text-[#1D1612] cursor-pointer"
              >
                {t('cancel')}
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#E0522D] hover:bg-[#C84320] text-white text-xs font-medium cursor-pointer"
              >
                {t('generatePermit')}
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}