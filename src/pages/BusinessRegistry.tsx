import React, { useState } from 'react';
import {
  Building2,
  Search,
  MapPin,
  Hash,
  Plus,
  Download,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
} from 'lucide-react';
import { SUB_CITIES, SECTORS } from '../data/mockData';
import { useLanguage } from '../contexts/LanguageContext';
import { useAppData } from '../contexts/AppDataContext';
import { filterBusinesses, isValidTIN } from '../lib/permitLogic';
import Modal from '../components/Modal';

interface BusinessRegistryProps {
  onSelectBusiness: (id: string) => void;
}

export default function BusinessRegistry({ onSelectBusiness }: BusinessRegistryProps) {
  const { t } = useLanguage();
  const { businesses, addBusiness } = useAppData();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubCity, setFilterSubCity] = useState('');
  const [filterSector, setFilterSector] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState('');
  const [exportMessage, setExportMessage] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    amharicName: '',
    tin: '',
    owner: '',
    sector: SECTORS[0],
    subCity: SUB_CITIES[0],
    woreda: '03',
  });

  const filteredBusinesses = filterBusinesses(
    businesses,
    searchTerm,
    filterSubCity,
    filterSector
  );

  const activeCount = businesses.filter((b) => b.status === 'Active').length;
  const reviewOrSuspendedCount = businesses.length - activeCount;

  const handleExportCSV = () => {
    const headers = ['ID', 'Name', 'TIN', 'Owner', 'Sector', 'SubCity', 'Woreda', 'Status'];
    const rows = filteredBusinesses.map((b) =>
      [b.id, `"${b.name}"`, b.tin, `"${b.owner}"`, b.sector, b.subCity, b.woreda, b.status].join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'aaca-business-registry.csv';
    a.click();
    URL.revokeObjectURL(url);
    setExportMessage(`Exported ${filteredBusinesses.length} business records to CSV.`);
    setTimeout(() => setExportMessage(''), 3500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setFormError('Business legal name is required.');
      return;
    }
    if (!isValidTIN(formData.tin)) {
      setFormError('Federal TIN must be an exact 10-digit numeric identifier (e.g. 0012345678).');
      return;
    }
    if (!formData.owner.trim()) {
      setFormError('Primary owner full legal name is required.');
      return;
    }

    setFormError('');
    addBusiness({
      name: formData.name,
      amharicName: formData.amharicName,
      tin: formData.tin,
      owner: formData.owner,
      sector: formData.sector,
      subCity: formData.subCity,
      woreda: formData.woreda || '03',
    });

    setIsSuccess(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setIsSuccess(false);
      setFormData({
        name: '',
        amharicName: '',
        tin: '',
        owner: '',
        sector: SECTORS[0],
        subCity: SUB_CITIES[0],
        woreda: '03',
      });
    }, 1000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E2DBD0]">
        <div>
          <h1 className="text-3xl font-display font-light text-[#1D1612] tracking-tight">
            {t('businesses')}
          </h1>
          <p className="text-xs text-[#6E6258] mt-1">
            Addis Ababa Commercial Entity & Federal TIN Registry
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#FAF8F4] border border-[#D5CEC2] hover:border-[#1D1612] text-xs font-medium text-[#1D1612] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download size={14} />
            <span>{t('exportCSV')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setFormError('');
              setIsSuccess(false);
              setIsModalOpen(true);
            }}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#E0522D] hover:bg-[#C84320] text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus size={14} />
            <span>{t('registerBusiness')}</span>
          </button>
        </div>
      </div>

      {exportMessage && (
        <div
          role="status"
          className="p-3 bg-[#F0FDF4] border border-[#BBF7D0] text-xs text-[#16A34A]"
        >
          {exportMessage}
        </div>
      )}

      {/* 3-Column Summary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#6E6258]">Registered Entities</p>
            <p className="text-2xl font-display font-semibold text-[#1D1612] font-mono tabular-nums mt-1">
              {businesses.length}
            </p>
          </div>
          <Building2 size={20} className="text-[#1D1612]" />
        </div>
        <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#6E6258]">Active TINs</p>
            <p className="text-2xl font-display font-semibold text-[#16A34A] font-mono tabular-nums mt-1">
              {activeCount}
            </p>
          </div>
          <Hash size={20} className="text-[#16A34A]" />
        </div>
        <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#6E6258]">Review / Suspended</p>
            <p className="text-2xl font-display font-semibold text-[#D97706] font-mono tabular-nums mt-1">
              {reviewOrSuspendedCount}
            </p>
          </div>
          <AlertCircle size={20} className="text-[#D97706]" />
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-4 flex flex-col md:flex-row gap-3">
        <div className="flex-1 relative">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7D7065]"
            size={15}
          />
          <input
            type="text"
            aria-label={t('searchRegistryPlaceholder')}
            placeholder={t('searchRegistryPlaceholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-[#D5CEC2] py-2.5 pl-9 pr-4 text-xs text-[#1D1612] placeholder:text-[#8C7F73] focus:outline-none focus:border-[#1D1612]"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <select
            aria-label="Filter by Sub-City"
            value={filterSubCity}
            onChange={(e) => setFilterSubCity(e.target.value)}
            className="bg-white border border-[#D5CEC2] px-3.5 py-2.5 text-xs font-medium text-[#1D1612] focus:outline-none focus:border-[#1D1612] cursor-pointer"
          >
            <option value="">{t('allSubCities')}</option>
            {SUB_CITIES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter by Business Sector"
            value={filterSector}
            onChange={(e) => setFilterSector(e.target.value)}
            className="bg-white border border-[#D5CEC2] px-3.5 py-2.5 text-xs font-medium text-[#1D1612] focus:outline-none focus:border-[#1D1612] cursor-pointer"
          >
            <option value="">{t('allSectors')}</option>
            {SECTORS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Business Dossier Grid */}
      {filteredBusinesses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredBusinesses.map((business) => (
            <button
              key={business.id}
              type="button"
              onClick={() => onSelectBusiness(business.id)}
              className="bg-[#FAF8F4] border border-[#D5CEC2] hover:border-[#1D1612] p-6 text-left transition-colors cursor-pointer group flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#6E6258]">
                  <span>TIN {business.tin}</span>
                  <span
                    className={
                      business.status === 'Active'
                        ? 'text-[#16A34A] font-semibold'
                        : 'text-[#D97706] font-semibold'
                    }
                  >
                    {business.status}
                  </span>
                </div>

                <div>
                  <h2 className="text-lg font-display font-semibold text-[#1D1612] group-hover:text-[#E0522D] transition-colors">
                    {business.name}
                  </h2>
                  <p className="text-xs text-[#6E6258] mt-0.5">
                    {business.amharicName || business.name} · {business.sector}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2DBD0] space-y-2 text-xs text-[#574C44]">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={13} className="text-[#7D7065]" />
                    <span>
                      {business.subCity}, Woreda {business.woreda}
                    </span>
                  </span>
                  <span className="font-mono text-[11px] text-[#7D7065] tabular-nums">
                    {business.registrationDate}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[#6E6258]">Owner: {business.owner}</span>
                  <span className="text-xs font-medium text-[#1D1612] group-hover:text-[#E0522D] flex items-center gap-1">
                    <span>Dossier</span>
                    <ChevronRight size={13} />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="py-16 text-center bg-[#FAF8F4] border border-[#D5CEC2] space-y-3">
          <h3 className="text-base font-display font-semibold text-[#1D1612]">
            No Matching Registered Entities
          </h3>
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              setFilterSubCity('');
              setFilterSector('');
            }}
            className="px-4 py-2 bg-[#1D1612] text-white text-xs font-medium cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Register Business Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={t('registerBusiness')}
      >
        {isSuccess ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 size={36} className="text-[#16A34A] mx-auto" />
            <h4 className="text-lg font-display font-semibold text-[#1D1612]">
              {t('businessRegistered')}
            </h4>
            <p className="text-xs text-[#6E6258] max-w-sm mx-auto">
              {t('syncingRegistry')}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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
                  htmlFor="reg-biz-name"
                  className="block text-xs font-medium text-[#4A4039] mb-1"
                >
                  {t('businessLegalName')} *
                </label>
                <input
                  id="reg-biz-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g.Bole Coffee Export PLC"
                  className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612] focus:outline-none focus:border-[#1D1612]"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-biz-tin"
                  className="block text-xs font-medium text-[#4A4039] mb-1"
                >
                  {t('tinNumber')} (10 Digits) *
                </label>
                <input
                  id="reg-biz-tin"
                  type="text"
                  required
                  maxLength={10}
                  value={formData.tin}
                  onChange={(e) => setFormData({ ...formData, tin: e.target.value })}
                  placeholder="0012345678"
                  className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs font-mono text-[#1D1612] focus:outline-none focus:border-[#1D1612]"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-biz-owner"
                  className="block text-xs font-medium text-[#4A4039] mb-1"
                >
                  {t('ownerFullName')} *
                </label>
                <input
                  id="reg-biz-owner"
                  type="text"
                  required
                  value={formData.owner}
                  onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                  placeholder="Full Legal Name"
                  className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612] focus:outline-none focus:border-[#1D1612]"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-biz-sector"
                  className="block text-xs font-medium text-[#4A4039] mb-1"
                >
                  {t('businessSector')}
                </label>
                <select
                  id="reg-biz-sector"
                  value={formData.sector}
                  onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                  className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612] focus:outline-none focus:border-[#1D1612]"
                >
                  {SECTORS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="reg-biz-subcity"
                  className="block text-xs font-medium text-[#4A4039] mb-1"
                >
                  {t('subCity')}
                </label>
                <select
                  id="reg-biz-subcity"
                  value={formData.subCity}
                  onChange={(e) => setFormData({ ...formData, subCity: e.target.value })}
                  className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612] focus:outline-none focus:border-[#1D1612]"
                >
                  {SUB_CITIES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="reg-biz-woreda"
                  className="block text-xs font-medium text-[#4A4039] mb-1"
                >
                  {t('woreda')}
                </label>
                <input
                  id="reg-biz-woreda"
                  type="text"
                  required
                  value={formData.woreda}
                  onChange={(e) => setFormData({ ...formData, woreda: e.target.value })}
                  placeholder="03"
                  className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs font-mono text-[#1D1612] focus:outline-none focus:border-[#1D1612]"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2DBD0] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-[#EFECE4] text-xs font-medium text-[#1D1612] hover:bg-[#E2DBD0] transition-colors cursor-pointer"
              >
                {t('cancel')}
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#E0522D] hover:bg-[#C84320] text-white text-xs font-medium transition-colors cursor-pointer"
              >
                {t('completeRegistration')}
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}