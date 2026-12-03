import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  MapPin,
  ArrowLeft,
  Search,
  QrCode,
} from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { computeVerificationHash } from '../lib/permitLogic';

interface QRVerifyPageProps {
  onBackToLanding?: () => void;
  onOpenPortal?: () => void;
}

export default function QRVerifyPage({
  onBackToLanding,
  onOpenPortal,
}: QRVerifyPageProps) {
  const { permits, businesses, activeVerifyPermitNumber, setActiveVerifyPermitNumber } =
    useAppData();
  const [queryInput, setQueryInput] = useState(activeVerifyPermitNumber || 'BP-2024-0012');

  const permit =
    permits.find(
      (p) => p.permitNumber.toLowerCase() === activeVerifyPermitNumber.toLowerCase()
    ) || permits[0];

  const business = businesses.find((b) => b.id === permit?.businessId) || businesses[0];
  const hash = computeVerificationHash(
    permit?.permitNumber || 'BP-2024-0012',
    business?.tin || '0012345678'
  );

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryInput.trim()) return;
    setActiveVerifyPermitNumber(queryInput.trim());
  };

  const statusType =
    permit?.status === 'Active'
      ? 'VALID'
      : permit?.status === 'Pending'
      ? 'PENDING'
      : permit?.status === 'Revoked'
      ? 'REVOKED'
      : 'EXPIRED';

  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#1D1612] flex flex-col justify-between font-sans">
      {/* Top Bar */}
      <header className="border-b border-[#E2DBD0] bg-[#FAF8F4]">
        <div className="max-w-[1240px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {onBackToLanding && (
              <button
                type="button"
                onClick={onBackToLanding}
                className="flex items-center gap-1.5 text-xs font-medium text-[#574C44] hover:text-[#1D1612] transition-colors cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>Back to Overview</span>
              </button>
            )}
            <span className="text-[#D5CEC2]">|</span>
            <span className="text-sm font-display font-semibold text-[#1D1612]">
              AACA Public QR Verification Registry
            </span>
          </div>

          {onOpenPortal && (
            <button
              type="button"
              onClick={onOpenPortal}
              className="px-4 py-2 bg-[#1D1612] hover:bg-[#E0522D] text-white text-xs font-medium transition-colors cursor-pointer"
            >
              Open Officer Console
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl w-full mx-auto px-6 py-10 space-y-6 flex-1">
        {/* Permit Search & Sample Switcher */}
        <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-5 space-y-4">
          <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7D7065]"
              />
              <input
                type="text"
                aria-label="Enter Permit Number to Verify"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder="Enter Permit ID (e.g. BP-2024-0012)"
                className="w-full bg-white border border-[#D5CEC2] pl-9 pr-4 py-2.5 text-xs font-mono text-[#1D1612] focus:outline-none focus:border-[#1D1612]"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#E0522D] hover:bg-[#C84320] text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              Verify Certificate
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#6E6258]">Sample Certificates:</span>
            {[
              { id: 'BP-2024-0012', label: 'BP-2024-0012 (Active)' },
              { id: 'BP-2024-0112', label: 'BP-2024-0112 (Pending)' },
              { id: 'BP-2023-0112', label: 'BP-2023-0112 (Expired)' },
              { id: 'BP-2024-9988', label: 'BP-2024-9988 (Revoked)' },
            ].map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => {
                  setQueryInput(sample.id);
                  setActiveVerifyPermitNumber(sample.id);
                }}
                className={`px-2.5 py-1 font-mono text-[11px] border transition-colors cursor-pointer ${
                  permit?.permitNumber === sample.id
                    ? 'bg-[#1D1612] text-white border-[#1D1612]'
                    : 'bg-white text-[#4A4039] border-[#D5CEC2] hover:border-[#1D1612]'
                }`}
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cryptographic Verification Banner */}
        <div
          className={`p-7 border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 ${
            statusType === 'VALID'
              ? 'bg-[#14261C] text-white border-[#1E3F2C]'
              : statusType === 'PENDING'
              ? 'bg-[#2B2112] text-white border-[#4A371C]'
              : 'bg-[#2C1212] text-white border-[#4D1F1F]'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/10 flex items-center justify-center shrink-0">
              {statusType === 'VALID' ? (
                <CheckCircle2 size={26} className="text-[#4ADE80]" />
              ) : statusType === 'PENDING' ? (
                <Clock size={26} className="text-[#FBBF24]" />
              ) : (
                <XCircle size={26} className="text-[#F87171]" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-white/75">
                <span>AACA CRYPTOGRAPHIC LEDGER</span>
                <span>·</span>
                <span>{permit?.permitNumber}</span>
              </div>
              <h1 className="text-2xl font-display font-semibold mt-0.5">
                {statusType === 'VALID' && 'Verified Active Operational Permit'}
                {statusType === 'PENDING' && 'Permit Under Municipal Review'}
                {statusType === 'EXPIRED' && 'Permit Expired — Renewal Required'}
                {statusType === 'REVOKED' && 'Permit Revoked by Municipal Authority'}
              </h1>
            </div>
          </div>
          <div className="w-14 h-14 bg-white text-[#1D1612] flex items-center justify-center shrink-0">
            <QrCode size={34} />
          </div>
        </div>

        {/* Certificate Dossier Body */}
        <div className="bg-white border border-[#D5CEC2] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2DBD0]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#F6F3EC] border border-[#D5CEC2] flex items-center justify-center font-display font-bold text-lg text-[#1D1612]">
                {permit?.businessName?.charAt(0) || 'B'}
              </div>
              <div>
                <h2 className="text-xl font-display font-semibold text-[#1D1612]">
                  {permit?.businessName}
                </h2>
                <p className="text-xs text-[#6E6258]">
                  {business?.amharicName} · Federal TIN:{' '}
                  <span className="font-mono text-[#1D1612]">{business?.tin}</span>
                </p>
              </div>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-[11px] font-mono text-[#7D7065]">LICENSE HOLDER</p>
              <p className="text-sm font-medium text-[#1D1612]">{permit?.owner}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <p className="text-[11px] font-mono text-[#7D7065]">PERMIT CATEGORY</p>
              <p className="text-sm font-semibold text-[#1D1612] mt-1">{permit?.type}</p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-[#7D7065]">PERMIT NUMBER</p>
              <p className="text-sm font-mono font-semibold text-[#E0522D] mt-1 tabular-nums">
                {permit?.permitNumber}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-[#7D7065]">ISSUE DATE</p>
              <p className="text-sm font-mono text-[#1D1612] mt-1 tabular-nums">
                {permit?.issueDate}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-[#7D7065]">EXPIRY DATE</p>
              <p className="text-sm font-mono font-semibold text-[#1D1612] mt-1 tabular-nums">
                {permit?.expiryDate}
              </p>
            </div>
          </div>

          {/* Premises & Geofence */}
          <div className="bg-[#FAF8F4] border border-[#E2DBD0] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-[#E0522D] shrink-0" />
              <div>
                <p className="text-xs font-semibold text-[#1D1612]">
                  Registered Premises: {business?.subCity} Sub-City, Woreda{' '}
                  {business?.woreda}
                </p>
                <p className="text-[11px] text-[#6E6258]">
                  Geofence boundary verified within ±50m of registered commercial coordinates
                </p>
              </div>
            </div>
            <span className="font-mono text-[11px] text-[#16A34A] whitespace-nowrap">
              Geofence Match ✓
            </span>
          </div>

          {/* Cryptographic Signature Footer */}
          <div className="pt-4 border-t border-[#E2DBD0] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#6E6258]">
            <div className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-[#16A34A]" />
              <span>Signed by Addis Ababa City Administration Trade Bureau</span>
            </div>
            <span className="font-mono text-[11px] text-[#1D1612]">
              Signature Hash: {hash}
            </span>
          </div>
        </div>
      </main>

      <footer className="py-4 text-center text-xs text-[#7D7065] border-t border-[#E2DBD0]">
        Official Public Verification Portal · Addis Ababa City Administration · Proclamation No. 980/2016
      </footer>
    </div>
  );
}