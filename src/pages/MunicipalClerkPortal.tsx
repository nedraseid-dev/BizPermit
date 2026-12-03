import React, { useState } from 'react';
import {
  ClipboardCheck,
  FileText,
  Building2,
  QrCode,
  Plus,
  CheckCircle2,
  MapPin,
  Search,
  Send,
  LogOut,
  Languages,
  UserCheck,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAppData } from '../contexts/AppDataContext';
import { SUB_CITIES, SECTORS, PERMIT_TYPES } from '../data/mockData';
import { isValidTIN } from '../lib/permitLogic';
import Modal from '../components/Modal';

interface MunicipalClerkPortalProps {
  user: {
    name: string;
    roleLabel: string;
    email: string;
  };
  onLogout: () => void;
  onSwitchRolePortal: () => void;
  onVerifyPermit: (permitNumber: string) => void;
}

export default function MunicipalClerkPortal({
  user,
  onLogout,
  onSwitchRolePortal,
  onVerifyPermit,
}: MunicipalClerkPortalProps) {
  const { language, setLanguage, t } = useLanguage();
  const {
    businesses,
    permits,
    inspections,
    addBusiness,
    issuePermit,
    updatePermitStatus,
    addInspection,
    sendNotification,
  } = useAppData();

  const [activeTab, setActiveTab] = useState<
    'queue' | 'onboarding' | 'inspections' | 'dispatches'
  >('queue');
  const [searchQuery, setSearchQuery] = useState('');
  const [feedbackBanner, setFeedbackBanner] = useState('');

  const [isNewEntityModalOpen, setIsNewEntityModalOpen] = useState(false);
  const [isIssuePermitModalOpen, setIsIssuePermitModalOpen] = useState(false);
  const [isInspectionModalOpen, setIsInspectionModalOpen] = useState(false);

  const [entityError, setEntityError] = useState('');
  const [entityForm, setEntityForm] = useState({
    name: '',
    amharicName: '',
    tin: '',
    owner: '',
    sector: SECTORS[0],
    subCity: 'Bole',
    woreda: '03',
  });

  const [permitForm, setPermitForm] = useState({
    businessId: businesses[0]?.id || 'b1',
    type: PERMIT_TYPES[0],
    durationYears: 1,
  });

  const [inspectionForm, setInspectionForm] = useState({
    permitId: permits[0]?.id || 'p1',
    officer: user.name || 'Kassahun Tadesse',
    result: 'COMPLIANT' as 'COMPLIANT' | 'ISSUED' | 'NOTICE',
    notes: '',
  });

  const pendingPermits = permits.filter((p) => p.status === 'Pending');
  const expiringOrExpiredPermits = permits.filter(
    (p) => p.status === 'Expired' || p.status === 'Pending'
  );

  const filteredPermits = permits.filter((p) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.businessName.toLowerCase().includes(q) ||
      p.permitNumber.toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q) ||
      p.owner.toLowerCase().includes(q)
    );
  });

  const showToast = (msg: string) => {
    setFeedbackBanner(msg);
    setTimeout(() => setFeedbackBanner(''), 4000);
  };

  const handleApprovePermit = (permitId: string, permitNumber: string) => {
    updatePermitStatus(permitId, 'Active', user.name);
    showToast(
      `Clerk Approval Recorded: Permit ${permitNumber} is now Active with cryptographic QR seal.`
    );
  };

  const handleRejectPermit = (permitId: string, permitNumber: string) => {
    updatePermitStatus(permitId, 'Revoked', user.name);
    showToast(`Clerk Action Recorded: Permit ${permitNumber} marked Revoked.`);
  };

  const handleCreateEntity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!entityForm.name.trim()) {
      setEntityError('Legal entity name is required.');
      return;
    }
    if (!isValidTIN(entityForm.tin)) {
      setEntityError('Federal TIN must be an exact 10-digit number (e.g. 0012345678).');
      return;
    }
    if (!entityForm.owner.trim()) {
      setEntityError('Primary owner full legal name is required.');
      return;
    }
    setEntityError('');
    const created = addBusiness(entityForm);
    setIsNewEntityModalOpen(false);
    setEntityForm({
      name: '',
      amharicName: '',
      tin: '',
      owner: '',
      sector: SECTORS[0],
      subCity: 'Bole',
      woreda: '03',
    });
    showToast(
      `TIN Verified & Onboarded: ${created.name} (TIN ${created.tin}) added to Woreda ${created.woreda} ledger.`
    );
  };

  const handleIssuePermitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created = issuePermit(permitForm);
    setIsIssuePermitModalOpen(false);
    if (created) {
      showToast(
        `Issued Operational Permit ${created.permitNumber} (${created.type}) for ${created.businessName}.`
      );
    }
  };

  const handleLogInspectionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inspectionForm.notes.trim()) return;
    addInspection({
      permitId: inspectionForm.permitId,
      officer: inspectionForm.officer,
      result: inspectionForm.result,
      notes: inspectionForm.notes.trim(),
    });
    setIsInspectionModalOpen(false);
    setInspectionForm({
      ...inspectionForm,
      notes: '',
    });
    showToast('Field inspection report logged to municipal enforcement ledger.');
  };

  const handleDispatchRenewalNotice = (
    businessId: string,
    businessName: string,
    permitNumber: string
  ) => {
    sendNotification({
      recipient: businessId,
      subject: `Woreda 03 Renewal Directive · ${permitNumber}`,
      message: `Official reminder from Bole Sub-City Woreda 03 Clerk Desk: Please complete annual renewal for permit ${permitNumber}.`,
      channel: 'Telegram',
    });
    showToast(`Dispatched 30-day renewal advisory to ${businessName} via Telegram & SMS.`);
  };

  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#1D1612] flex flex-col font-sans">
      {/* Clerk Top Navigation Bar */}
      <header className="bg-[#1D1612] text-[#FAF8F4] border-b border-[#332720] px-6 lg:px-10 h-16 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <span className="grid grid-cols-3 gap-0.5 w-4 h-3.5" aria-hidden="true">
            <span className="bg-[#FAF8F4] w-1 h-1" />
            <span className="bg-[#FAF8F4] w-1 h-1" />
            <span className="bg-[#E0522D] w-1 h-1" />
            <span className="bg-[#FAF8F4] w-1 h-1" />
            <span className="bg-[#E0522D] w-1 h-1" />
            <span className="bg-[#FAF8F4] w-1 h-1" />
          </span>
          <span className="font-display font-semibold text-base">
            bizpermit · Municipal Clerk &amp; Inspector Desk
          </span>
          <span className="hidden md:inline-block font-mono text-[11px] text-[#E0522D] border-l border-[#332720] pl-3">
            BOLE SUB-CITY · WOREDA 03
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onVerifyPermit('BP-2024-0012')}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-[#2C211B] border border-[#45342B] hover:border-[#E0522D] text-xs font-medium text-[#FAF8F4] transition-colors cursor-pointer"
          >
            <QrCode size={14} className="text-[#E0522D]" />
            <span>QR Field Scanner</span>
          </button>
          <button
            type="button"
            onClick={onSwitchRolePortal}
            className="px-3 py-1.5 bg-[#2C211B] border border-[#45342B] hover:border-[#E0522D] text-xs font-medium text-[#FAF8F4] transition-colors cursor-pointer"
          >
            Switch Role / Sign In
          </button>
          <button
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2C211B] border border-[#45342B] text-xs font-medium text-[#FAF8F4] cursor-pointer"
          >
            <Languages size={14} />
            <span>{language === 'en' ? 'አማርኛ' : 'English'}</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            aria-label="Sign out of Municipal Clerk Desk"
            className="p-2 text-[#B8ADA3] hover:text-white transition-colors cursor-pointer"
          >
            <LogOut size={16} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-6 lg:px-10 py-8 space-y-8">
        {feedbackBanner && (
          <div
            role="status"
            className="p-3.5 bg-[#F0FDF4] border border-[#BBF7D0] text-xs text-[#16A34A] flex items-center justify-between"
          >
            <span>{feedbackBanner}</span>
            <CheckCircle2 size={15} />
          </div>
        )}

        {/* Clerk Identity & Woreda Desk Banner */}
        <section className="bg-[#FAF8F4] border border-[#D5CEC2] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#6E6258]">
              <span className="text-[#E0522D] font-semibold">WOREDA 03 LICENSING DESK</span>
              <span>·</span>
              <span>OFFICER: {user.name.toUpperCase()}</span>
              <span>·</span>
              <span>{user.email}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-light text-[#1D1612] tracking-tight">
              Municipal Clerk &amp; Field Verification Operations
            </h1>
            <p className="text-xs sm:text-sm text-[#4A4039] max-w-2xl leading-relaxed">
              Process incoming commercial permit applications, validate 10-digit Federal TINs, record physical premises inspections, and dispatch 30-day renewal directives for Bole Sub-City Woreda 03.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setEntityError('');
                  setIsNewEntityModalOpen(true);
                }}
                className="px-4 py-2.5 bg-[#1D1612] hover:bg-[#E0522D] text-white text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Building2 size={14} />
                <span>Onboard TIN Entity</span>
              </button>
              <button
                type="button"
                onClick={() => setIsIssuePermitModalOpen(true)}
                className="px-4 py-2.5 bg-[#E0522D] hover:bg-[#C84320] text-white text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Plus size={14} />
                <span>Issue Woreda Permit</span>
              </button>
              <button
                type="button"
                onClick={() => setIsInspectionModalOpen(true)}
                className="px-4 py-2.5 bg-white border border-[#D5CEC2] hover:border-[#1D1612] text-xs font-medium text-[#1D1612] flex items-center gap-2 transition-colors cursor-pointer"
              >
                <ClipboardCheck size={14} />
                <span>Log Field Inspection</span>
              </button>
            </div>
          </div>

          {/* Right 4-Col Clerk Daily Queue Metrics */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <div className="bg-[#F6F3EC] border border-[#D5CEC2] p-4">
              <p className="text-[11px] font-mono text-[#6E6258]">PENDING APPROVALS</p>
              <p className="text-2xl font-display font-semibold text-[#D97706] font-mono tabular-nums mt-1">
                {pendingPermits.length}
              </p>
              <p className="text-[11px] text-[#6E6258] mt-0.5">Awaiting clerk review</p>
            </div>
            <div className="bg-[#F6F3EC] border border-[#D5CEC2] p-4">
              <p className="text-[11px] font-mono text-[#6E6258]">INSPECTIONS LOGGED</p>
              <p className="text-2xl font-display font-semibold text-[#1D1612] font-mono tabular-nums mt-1">
                {inspections.length}
              </p>
              <p className="text-[11px] text-[#16A34A] mt-0.5">100% GPS anchored</p>
            </div>
            <div className="bg-[#F6F3EC] border border-[#D5CEC2] p-4">
              <p className="text-[11px] font-mono text-[#6E6258]">VERIFIED ENTITIES</p>
              <p className="text-2xl font-display font-semibold text-[#1D1612] font-mono tabular-nums mt-1">
                {businesses.length}
              </p>
              <p className="text-[11px] text-[#6E6258] mt-0.5">10-Digit TIN cleared</p>
            </div>
            <div className="bg-[#F6F3EC] border border-[#D5CEC2] p-4">
              <p className="text-[11px] font-mono text-[#6E6258]">RENEWAL ALERTS</p>
              <p className="text-2xl font-display font-semibold text-[#E0522D] font-mono tabular-nums mt-1">
                {expiringOrExpiredPermits.length}
              </p>
              <p className="text-[11px] text-[#6E6258] mt-0.5">Action required</p>
            </div>
          </div>
        </section>

        {/* Clerk Workspace Tabs */}
        <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-1 flex flex-wrap gap-1">
          {[
            {
              id: 'queue',
              label: `Permit Review & Issuance Queue (${permits.length})`,
              icon: FileText,
            },
            {
              id: 'onboarding',
              label: `TIN Verification & Entity Desk (${businesses.length})`,
              icon: UserCheck,
            },
            {
              id: 'inspections',
              label: `Field Inspection Ledger (${inspections.length})`,
              icon: ClipboardCheck,
            },
            {
              id: 'dispatches',
              label: `30-Day Renewal Advisories (${expiringOrExpiredPermits.length})`,
              icon: Send,
            },
          ].map((tab) => (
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

        {/* Tab 1: Permit Review & Issuance Queue */}
        {activeTab === 'queue' && (
          <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2DBD0]">
              <div>
                <h2 className="text-base font-display font-semibold text-[#1D1612]">
                  Woreda Operational Permit Queue
                </h2>
                <p className="text-xs text-[#6E6258] mt-0.5">
                  Approve pending applications, renew expired licenses, or launch public QR verification
                </p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7D7065]"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search permit # or business..."
                  className="w-full bg-white border border-[#D5CEC2] py-2 pl-8 pr-3 text-xs text-[#1D1612] focus:outline-none focus:border-[#1D1612]"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2DBD0] text-[10px] font-mono text-[#7D7065] uppercase">
                    <th className="py-3 pr-3">Permit ID</th>
                    <th className="py-3 px-3">Business Entity</th>
                    <th className="py-3 px-3">Category</th>
                    <th className="py-3 px-3">Expiry</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 pl-3 text-right">Clerk Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE4] text-xs">
                  {filteredPermits.map((permit) => (
                    <tr key={permit.id} className="hover:bg-white transition-colors">
                      <td className="py-3.5 pr-3 font-mono font-semibold text-[#E0522D] tabular-nums">
                        {permit.permitNumber}
                      </td>
                      <td className="py-3.5 px-3">
                        <p className="font-medium text-[#1D1612]">{permit.businessName}</p>
                        <p className="text-[11px] text-[#6E6258]">Holder: {permit.owner}</p>
                      </td>
                      <td className="py-3.5 px-3 text-[#4A4039]">{permit.type}</td>
                      <td className="py-3.5 px-3 font-mono text-[#6E6258] tabular-nums">
                        {permit.expiryDate}
                      </td>
                      <td className="py-3.5 px-3 font-mono">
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
                      </td>
                      <td className="py-3.5 pl-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          {permit.status !== 'Active' && (
                            <button
                              type="button"
                              onClick={() =>
                                handleApprovePermit(permit.id, permit.permitNumber)
                              }
                              className="px-2.5 py-1 bg-[#16A34A] text-white text-[11px] font-medium hover:bg-[#15803D] transition-colors cursor-pointer"
                            >
                              Approve / Activate
                            </button>
                          )}
                          {permit.status !== 'Revoked' && (
                            <button
                              type="button"
                              onClick={() =>
                                handleRejectPermit(permit.id, permit.permitNumber)
                              }
                              className="px-2.5 py-1 bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] text-[11px] font-medium hover:border-[#DC2626] transition-colors cursor-pointer"
                            >
                              Revoke
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onVerifyPermit(permit.permitNumber)}
                            className="px-2.5 py-1 bg-white border border-[#D5CEC2] hover:border-[#1D1612] text-[#1D1612] text-[11px] font-mono transition-colors cursor-pointer"
                          >
                            Verify QR
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: TIN Verification & Entity Onboarding */}
        {activeTab === 'onboarding' && (
          <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-6 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-[#E2DBD0]">
              <div>
                <h2 className="text-base font-display font-semibold text-[#1D1612]">
                  Woreda TIN Verification &amp; Commercial Registry
                </h2>
                <p className="text-xs text-[#6E6258] mt-0.5">
                  Verified 10-digit Federal Taxpayer Identification Numbers in Bole &amp; surrounding sub-cities
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEntityError('');
                  setIsNewEntityModalOpen(true);
                }}
                className="px-4 py-2 bg-[#E0522D] hover:bg-[#C84320] text-white text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Plus size={14} />
                <span>Register New TIN Dossier</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {businesses.map((b) => (
                <div
                  key={b.id}
                  className="bg-white border border-[#E2DBD0] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#6E6258]">
                      <span>TIN {b.tin}</span>
                      <span
                        className={
                          b.status === 'Active'
                            ? 'text-[#16A34A] font-semibold'
                            : 'text-[#D97706] font-semibold'
                        }
                      >
                        {b.status}
                      </span>
                    </div>
                    <h3 className="text-base font-display font-semibold text-[#1D1612]">
                      {b.name}
                    </h3>
                    <p className="text-xs text-[#6E6258]">
                      {b.amharicName || b.name} · {b.sector}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#EFECE4] flex items-center justify-between text-xs text-[#574C44]">
                    <span className="flex items-center gap-1">
                      <MapPin size={12} className="text-[#E0522D]" />
                      <span>
                        {b.subCity}, Woreda {b.woreda}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setPermitForm({ ...permitForm, businessId: b.id });
                        setIsIssuePermitModalOpen(true);
                      }}
                      className="text-xs font-mono font-semibold text-[#E0522D] hover:underline cursor-pointer"
                    >
                      + Issue Permit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Field Inspection Ledger */}
        {activeTab === 'inspections' && (
          <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-6 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-[#E2DBD0]">
              <div>
                <h2 className="text-base font-display font-semibold text-[#1D1612]">
                  Woreda Field Inspection &amp; Premises Audit Log
                </h2>
                <p className="text-xs text-[#6E6258] mt-0.5">
                  Physical verification of sanitary compliance, fire egress, and QR certificate display
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsInspectionModalOpen(true)}
                className="px-4 py-2 bg-[#1D1612] hover:bg-[#E0522D] text-white text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Plus size={14} />
                <span>New Field Inspection</span>
              </button>
            </div>

            <div className="space-y-3">
              {inspections.map((insp) => {
                const relatedPermit = permits.find((p) => p.id === insp.permitId);
                return (
                  <div
                    key={insp.id}
                    className="bg-white border border-[#E2DBD0] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono font-semibold text-[#E0522D]">
                          {relatedPermit?.permitNumber || 'BP-2024-0012'}
                        </span>
                        <span>·</span>
                        <span className="font-semibold text-[#1D1612]">
                          {relatedPermit?.businessName || 'Habesha Restaurant PLC'}
                        </span>
                        <span>·</span>
                        <span className="text-[#6E6258]">Inspector: {insp.officer}</span>
                      </div>
                      <p className="text-xs text-[#4A4039]">{insp.notes}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          insp.result === 'COMPLIANT'
                            ? 'text-[#16A34A]'
                            : insp.result === 'NOTICE'
                            ? 'text-[#DC2626]'
                            : 'text-[#D97706]'
                        }`}
                      >
                        {insp.result}
                      </span>
                      <span className="font-mono text-[11px] text-[#7D7065]">
                        {insp.date}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 4: 30-Day Renewal Advisories */}
        {activeTab === 'dispatches' && (
          <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-6 space-y-5">
            <div className="pb-4 border-b border-[#E2DBD0]">
              <h2 className="text-base font-display font-semibold text-[#1D1612]">
                30-Day Renewal &amp; Compliance Dispatch Queue
              </h2>
              <p className="text-xs text-[#6E6258] mt-0.5">
                Send official Telegram and SMS renewal directives to license holders requiring action
              </p>
            </div>

            <div className="space-y-3">
              {permits.map((p) => (
                <div
                  key={p.id}
                  className="bg-white border border-[#E2DBD0] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-[#E0522D]">
                        {p.permitNumber}
                      </span>
                      <span>·</span>
                      <span className="font-semibold text-[#1D1612]">
                        {p.businessName}
                      </span>
                      <span>·</span>
                      <span className="font-mono text-[11px] text-[#6E6258]">
                        Expires {p.expiryDate}
                      </span>
                    </div>
                    <p className="text-xs text-[#6E6258] mt-0.5">
                      Category: {p.type} · Holder: {p.owner}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleDispatchRenewalNotice(
                        p.businessId,
                        p.businessName,
                        p.permitNumber
                      )
                    }
                    className="px-3.5 py-2 bg-[#1D1612] hover:bg-[#E0522D] text-white text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer shrink-0"
                  >
                    <Send size={13} />
                    <span>Dispatch Renewal Alert</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Modal 1: Onboard TIN Entity */}
      <Modal
        isOpen={isNewEntityModalOpen}
        onClose={() => setIsNewEntityModalOpen(false)}
        title="Woreda Clerk · Onboard & Verify TIN Entity"
      >
        <form onSubmit={handleCreateEntity} className="space-y-4" noValidate>
          {entityError && (
            <div
              role="alert"
              className="p-3 bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#DC2626]"
            >
              {entityError}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#4A4039] mb-1">
                Business Legal Name *
              </label>
              <input
                type="text"
                required
                value={entityForm.name}
                onChange={(e) =>
                  setEntityForm({ ...entityForm, name: e.target.value })
                }
                placeholder="e.g. Bole Coffee Export PLC"
                className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#4A4039] mb-1">
                10-Digit Federal TIN *
              </label>
              <input
                type="text"
                required
                maxLength={10}
                value={entityForm.tin}
                onChange={(e) =>
                  setEntityForm({ ...entityForm, tin: e.target.value })
                }
                placeholder="0012345678"
                className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs font-mono text-[#1D1612]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#4A4039] mb-1">
                Primary Owner Full Name *
              </label>
              <input
                type="text"
                required
                value={entityForm.owner}
                onChange={(e) =>
                  setEntityForm({ ...entityForm, owner: e.target.value })
                }
                placeholder="e.g. Meron Tadesse"
                className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#4A4039] mb-1">
                Sector
              </label>
              <select
                value={entityForm.sector}
                onChange={(e) =>
                  setEntityForm({ ...entityForm, sector: e.target.value })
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
            <div>
              <label className="block text-xs font-medium text-[#4A4039] mb-1">
                Sub-City
              </label>
              <select
                value={entityForm.subCity}
                onChange={(e) =>
                  setEntityForm({ ...entityForm, subCity: e.target.value })
                }
                className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612]"
              >
                {SUB_CITIES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#4A4039] mb-1">
                Woreda
              </label>
              <input
                type="text"
                value={entityForm.woreda}
                onChange={(e) =>
                  setEntityForm({ ...entityForm, woreda: e.target.value })
                }
                className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs font-mono text-[#1D1612]"
              />
            </div>
          </div>
          <div className="pt-4 border-t border-[#E2DBD0] flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsNewEntityModalOpen(false)}
              className="px-4 py-2 bg-[#EFECE4] text-xs font-medium text-[#1D1612] cursor-pointer"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#E0522D] text-white text-xs font-medium cursor-pointer"
            >
              Verify TIN &amp; Onboard
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal 2: Issue Woreda Permit */}
      <Modal
        isOpen={isIssuePermitModalOpen}
        onClose={() => setIsIssuePermitModalOpen(false)}
        title="Woreda Clerk · Issue Operational Permit"
      >
        <form onSubmit={handleIssuePermitSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#4A4039] mb-1">
              Registered Business Entity
            </label>
            <select
              value={permitForm.businessId}
              onChange={(e) =>
                setPermitForm({ ...permitForm, businessId: e.target.value })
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
              <label className="block text-xs font-medium text-[#4A4039] mb-1">
                License Category
              </label>
              <select
                value={permitForm.type}
                onChange={(e) =>
                  setPermitForm({ ...permitForm, type: e.target.value })
                }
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
              <label className="block text-xs font-medium text-[#4A4039] mb-1">
                Validity Horizon
              </label>
              <select
                value={permitForm.durationYears}
                onChange={(e) =>
                  setPermitForm({
                    ...permitForm,
                    durationYears: Number(e.target.value),
                  })
                }
                className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612]"
              >
                <option value={1}>1 Year Standard</option>
                <option value={2}>2 Years Extended</option>
                <option value={5}>5 Years Industrial</option>
              </select>
            </div>
          </div>
          <div className="pt-4 border-t border-[#E2DBD0] flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsIssuePermitModalOpen(false)}
              className="px-4 py-2 bg-[#EFECE4] text-xs font-medium text-[#1D1612] cursor-pointer"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#E0522D] text-white text-xs font-medium cursor-pointer"
            >
              Generate &amp; Seal Permit
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal 3: Log Field Inspection */}
      <Modal
        isOpen={isInspectionModalOpen}
        onClose={() => setIsInspectionModalOpen(false)}
        title="Woreda Inspector · Log Physical Premises Audit"
      >
        <form onSubmit={handleLogInspectionSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#4A4039] mb-1">
              Target Operational Permit
            </label>
            <select
              value={inspectionForm.permitId}
              onChange={(e) =>
                setInspectionForm({ ...inspectionForm, permitId: e.target.value })
              }
              className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612]"
            >
              {permits.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.permitNumber} — {p.businessName}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#4A4039] mb-1">
                Inspecting Officer
              </label>
              <input
                type="text"
                required
                value={inspectionForm.officer}
                onChange={(e) =>
                  setInspectionForm({ ...inspectionForm, officer: e.target.value })
                }
                className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#4A4039] mb-1">
                Compliance Outcome
              </label>
              <select
                value={inspectionForm.result}
                onChange={(e) =>
                  setInspectionForm({
                    ...inspectionForm,
                    result: e.target.value as any,
                  })
                }
                className="w-full bg-white border border-[#D5CEC2] px-3 py-2 text-xs text-[#1D1612]"
              >
                <option value="COMPLIANT">COMPLIANT</option>
                <option value="ISSUED">ISSUED</option>
                <option value="NOTICE">COMPLIANCE NOTICE</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#4A4039] mb-1">
              Field Inspection Notes *
            </label>
            <textarea
              rows={3}
              required
              value={inspectionForm.notes}
              onChange={(e) =>
                setInspectionForm({ ...inspectionForm, notes: e.target.value })
              }
              placeholder="Document sanitation, fire safety egress, and public QR seal visibility..."
              className="w-full bg-white border border-[#D5CEC2] p-3 text-xs text-[#1D1612]"
            />
          </div>
          <div className="pt-4 border-t border-[#E2DBD0] flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsInspectionModalOpen(false)}
              className="px-4 py-2 bg-[#EFECE4] text-xs font-medium text-[#1D1612] cursor-pointer"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#E0522D] text-white text-xs font-medium cursor-pointer"
            >
              Record Inspection
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}