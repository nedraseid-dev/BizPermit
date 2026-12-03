import React, { useState } from 'react';
import {
  ArrowLeft,
  History,
  Download,
  ShieldCheck,
  ExternalLink,
  Clock,
  QrCode,
  Printer,
  ChevronRight,
  User,
  ShieldAlert,
  Plus,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAppData } from '../contexts/AppDataContext';
import { computeVerificationHash } from '../lib/permitLogic';
import Modal from '../components/Modal';

interface PermitDetailProps {
  permitId: string;
  onBack: () => void;
  onSelectBusiness: (id: string) => void;
  onVerifyPermit?: (permitNumber: string) => void;
}

export default function PermitDetail({
  permitId,
  onBack,
  onSelectBusiness,
  onVerifyPermit,
}: PermitDetailProps) {
  const { t } = useLanguage();
  const {
    permits,
    businesses,
    inspections,
    updatePermitStatus,
    addInspection,
  } = useAppData();

  const [isInspectionModalOpen, setIsInspectionModalOpen] = useState(false);
  const [inspectionForm, setInspectionForm] = useState({
    officer: 'Tewodros Solomon',
    result: 'COMPLIANT' as 'COMPLIANT' | 'ISSUED' | 'NOTICE',
    notes: '',
  });
  const [statusFeedback, setStatusFeedback] = useState('');

  const permit = permits.find((p) => p.id === permitId) || permits[0];
  const business =
    businesses.find((b) => b.id === permit?.businessId) || businesses[0];

  if (!permit || !business) {
    return (
      <div className="p-8 text-xs text-[#6E6258]">Permit record not synchronized.</div>
    );
  }

  const hash = computeVerificationHash(permit.permitNumber, business.tin);
  const permitInspections = inspections.filter(
    (insp) => insp.permitId === permit.id || insp.permitId === 'p1'
  );

  const handleRenew = () => {
    updatePermitStatus(permit.id, 'Active');
    setStatusFeedback(`Permit ${permit.permitNumber} renewed and marked Active.`);
    setTimeout(() => setStatusFeedback(''), 3500);
  };

  const handleRevoke = () => {
    updatePermitStatus(permit.id, 'Revoked');
    setStatusFeedback(`Permit ${permit.permitNumber} has been marked Revoked.`);
    setTimeout(() => setStatusFeedback(''), 3500);
  };

  const handleLogInspection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inspectionForm.notes.trim()) return;
    addInspection({
      permitId: permit.id,
      officer: inspectionForm.officer,
      result: inspectionForm.result,
      notes: inspectionForm.notes.trim(),
    });
    setInspectionForm({
      officer: 'Tewodros Solomon',
      result: 'COMPLIANT',
      notes: '',
    });
    setIsInspectionModalOpen(false);
  };

  const handleDownloadCertificate = () => {
    const content = [
      'ADDIS ABABA CITY ADMINISTRATION — OFFICIAL OPERATIONAL LICENSE',
      `Permit Number: ${permit.permitNumber}`,
      `Status: ${permit.status}`,
      `Business Name: ${permit.businessName} (${business.amharicName || ''})`,
      `Federal TIN: ${business.tin}`,
      `License Category: ${permit.type}`,
      `Holder: ${permit.owner}`,
      `Issued: ${permit.issueDate} | Expires: ${permit.expiryDate}`,
      `Cryptographic Signature Hash: ${hash}`,
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${permit.permitNumber}-certificate.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E2DBD0]">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Permit Management"
            className="p-2.5 bg-[#FAF8F4] border border-[#D5CEC2] hover:border-[#1D1612] text-[#1D1612] transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <div className="flex items-center gap-2 text-xs text-[#6E6258]">
              <span>{t('permits')}</span>
              <span>/</span>
              <span className="font-mono text-[#E0522D]">{permit.permitNumber}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-light text-[#1D1612] tracking-tight mt-0.5">
              Official Operational Certificate
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 bg-[#FAF8F4] border border-[#D5CEC2] hover:border-[#1D1612] text-xs font-medium text-[#1D1612] transition-colors cursor-pointer"
          >
            <Printer size={14} />
            <span>Print Certificate</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadCertificate}
            className="flex items-center gap-2 px-4 py-2 bg-[#1D1612] hover:bg-[#E0522D] text-white text-xs font-medium transition-colors cursor-pointer"
          >
            <Download size={14} />
            <span>Download Record</span>
          </button>
        </div>
      </div>

      {statusFeedback && (
        <div
          role="status"
          className="p-3 bg-[#F0FDF4] border border-[#BBF7D0] text-xs text-[#16A34A]"
        >
          {statusFeedback}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8-Col Official Bilingual Operational License Document */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border-2 border-[#1D1612] p-6 sm:p-10 space-y-8">
            {/* Certificate Crest & Bilingual Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2DBD0]">
              <div className="space-y-1">
                <p className="font-mono text-[11px] text-[#E0522D] tracking-wider">
                  FEDERAL DEMOCRATIC REPUBLIC OF ETHIOPIA
                </p>
                <h2 className="text-xl font-display font-semibold text-[#1D1612]">
                  Addis Ababa City Administration · Trade Bureau
                </h2>
                <p className="text-xs text-[#6E6258]">
                  የአዲስ አበባ ከተማ አስተዳደር ንግድ ቢሮ ኦፊሴላዊ የሥራ ፈቃድ
                </p>
              </div>
              <div className="text-left sm:text-right">
                <span className="font-mono text-xs text-[#7D7065] block">STATUS</span>
                <span
                  className={`font-mono text-sm font-bold ${
                    permit.status === 'Active'
                      ? 'text-[#16A34A]'
                      : permit.status === 'Pending'
                      ? 'text-[#D97706]'
                      : 'text-[#DC2626]'
                  }`}
                >
                  {permit.status.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Bilingual Entity Particulars & QR Block */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-4 border-b border-[#E2DBD0]">
              <div className="md:col-span-8 space-y-4">
                <div>
                  <p className="text-[11px] font-mono text-[#7D7065]">
                    REGISTERED LEGAL ENTITY (ENGLISH)
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectBusiness(business.id)}
                    className="text-xl font-display font-semibold text-[#1D1612] hover:text-[#E0522D] flex items-center gap-1.5 transition-colors cursor-pointer mt-0.5"
                  >
                    <span>{permit.businessName}</span>
                    <ExternalLink size={14} />
                  </button>
                </div>

                <div>
                  <p className="text-[11px] font-mono text-[#7D7065]">
                    የንግድ ተቋም ህጋዊ ስም (AMHARIC)
                  </p>
                  <p className="text-lg font-semibold text-[#1D1612] mt-0.5">
                    {business.amharicName || permit.businessName}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div>
                    <p className="text-[11px] font-mono text-[#7D7065]">FEDERAL TIN</p>
                    <p className="font-mono text-sm font-semibold text-[#1D1612] tabular-nums">
                      {business.tin}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-mono text-[#7D7065]">JURISDICTION</p>
                    <p className="text-sm font-medium text-[#1D1612]">
                      {business.subCity}, Woreda {business.woreda}
                    </p>
                  </div>
                </div>
              </div>

              <div className="md:col-span-4 bg-[#FAF8F4] border border-[#D5CEC2] p-5 flex flex-col items-center text-center gap-3">
                <div className="w-28 h-28 bg-white border border-[#1D1612] flex items-center justify-center">
                  <QrCode size={84} className="text-[#1D1612]" />
                </div>
                <span className="font-mono text-[10px] text-[#6E6258]">
                  AACA · {permit.permitNumber}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onVerifyPermit && onVerifyPermit(permit.permitNumber)
                  }
                  className="w-full py-1.5 bg-[#1D1612] hover:bg-[#E0522D] text-white text-[11px] font-medium transition-colors cursor-pointer"
                >
                  Open Public QR Verify ↗
                </button>
              </div>
            </div>

            {/* 4-Column License Metadata */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <p className="text-[11px] font-mono text-[#7D7065]">LICENSE CATEGORY</p>
                <p className="text-xs font-semibold text-[#1D1612] mt-1">
                  {permit.type}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-mono text-[#7D7065]">PERMIT NUMBER</p>
                <p className="text-xs font-mono font-semibold text-[#E0522D] mt-1 tabular-nums">
                  {permit.permitNumber}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-mono text-[#7D7065]">ISSUE DATE</p>
                <p className="text-xs font-mono text-[#1D1612] mt-1 tabular-nums">
                  {permit.issueDate}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-mono text-[#7D7065]">EXPIRY DATE</p>
                <p className="text-xs font-mono font-semibold text-[#1D1612] mt-1 tabular-nums">
                  {permit.expiryDate}
                </p>
              </div>
            </div>

            {/* Cryptographic Hash Footer */}
            <div className="pt-4 border-t border-[#E2DBD0] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#6E6258]">
              <span>Verification Endpoint: verify.aaca.gov.et/{permit.permitNumber}</span>
              <span className="font-mono text-[11px] text-[#1D1612]">
                Hash: {hash}
              </span>
            </div>
          </div>

          {/* Field Enforcement & Inspection History */}
          <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#E2DBD0]">
              <div>
                <h3 className="text-base font-display font-semibold text-[#1D1612]">
                  Field Enforcement & Inspection Ledger
                </h3>
                <p className="text-xs text-[#6E6258] mt-0.5">
                  On-site sanitary, zoning, and QR display audits logged by Woreda inspectors
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsInspectionModalOpen(true)}
                className="px-3.5 py-2 bg-[#1D1612] hover:bg-[#E0522D] text-white text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus size={13} />
                <span>Log Field Inspection</span>
              </button>
            </div>

            <div className="space-y-3">
              {permitInspections.map((log) => (
                <div
                  key={log.id}
                  className="p-4 bg-white border border-[#E2DBD0] space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#1D1612]">
                        {log.officer}
                      </span>
                      <span>·</span>
                      <span
                        className={`font-mono text-[11px] font-semibold ${
                          log.result === 'COMPLIANT'
                            ? 'text-[#16A34A]'
                            : log.result === 'NOTICE'
                            ? 'text-[#DC2626]'
                            : 'text-[#E0522D]'
                        }`}
                      >
                        {log.result}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#7D7065]">
                      {log.date}
                    </span>
                  </div>
                  <p className="text-xs text-[#4A4039] leading-relaxed">{log.notes}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4-Col Lifecycle Actions Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-6 space-y-6">
            <h3 className="text-sm font-display font-semibold text-[#1D1612] pb-3 border-b border-[#E2DBD0]">
              License Lifecycle Controls
            </h3>

            <button
              type="button"
              onClick={() => onSelectBusiness(business.id)}
              className="w-full p-4 bg-white border border-[#D5CEC2] hover:border-[#1D1612] flex items-center justify-between text-left transition-colors cursor-pointer"
            >
              <div>
                <p className="text-xs font-semibold text-[#1D1612]">
                  {permit.businessName}
                </p>
                <p className="text-[11px] text-[#6E6258] mt-0.5">
                  {business.subCity}, Woreda {business.woreda}
                </p>
              </div>
              <ChevronRight size={15} className="text-[#6E6258]" />
            </button>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-[#EFECE4]">
                <span className="text-[#6E6258] flex items-center gap-2">
                  <User size={13} />
                  <span>License Holder</span>
                </span>
                <span className="font-medium text-[#1D1612]">{permit.owner}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-[#EFECE4]">
                <span className="text-[#6E6258] flex items-center gap-2">
                  <Clock size={13} />
                  <span>Renewal Window</span>
                </span>
                <span className="font-mono text-[#D97706]">30 Days Prior</span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-[#6E6258] flex items-center gap-2">
                  <History size={13} />
                  <span>Inspections Logged</span>
                </span>
                <span className="font-mono text-[#1D1612] tabular-nums">
                  {permitInspections.length}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2DBD0] space-y-2.5">
              <button
                type="button"
                onClick={handleRenew}
                className="w-full py-2.5 bg-[#1D1612] hover:bg-[#E0522D] text-white text-xs font-medium transition-colors cursor-pointer"
              >
                Approve / Renew License (+1 Year)
              </button>
              <button
                type="button"
                onClick={handleRevoke}
                className="w-full py-2.5 bg-[#FEF2F2] border border-[#FECACA] hover:border-[#DC2626] text-[#DC2626] text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShieldAlert size={14} />
                <span>Revoke Operational License</span>
              </button>
            </div>
          </div>

          <div className="bg-[#23120B] text-[#FAF8F4] border border-[#3A2015] p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-[#E0522D]">
              <ShieldCheck size={15} />
              <span>AACA CRYPTOGRAPHIC SEAL</span>
            </div>
            <p className="text-xs text-[#C8BEB4] leading-relaxed">
              This permit is anchored in the Addis Ababa municipal registry and verifiable in real time by field enforcement scanners.
            </p>
          </div>
        </div>
      </div>

      {/* Log Field Inspection Modal */}
      <Modal
        isOpen={isInspectionModalOpen}
        onClose={() => setIsInspectionModalOpen(false)}
        title={`Log Field Inspection · ${permit.permitNumber}`}
      >
        <form onSubmit={handleLogInspection} className="space-y-4">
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
                Inspection Outcome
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
              required
              rows={3}
              value={inspectionForm.notes}
              onChange={(e) =>
                setInspectionForm({ ...inspectionForm, notes: e.target.value })
              }
              placeholder="Document premises sanitation, fire safety egress, and QR signage placement..."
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
              Save Inspection Entry
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}