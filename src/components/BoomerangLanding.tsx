import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  QrCode,
  Building2,
  FileText,
  Lock,
} from 'lucide-react';
import { PortalRole } from '../pages/AuthPage';

interface BoomerangLandingProps {
  onNavigateToAuth?: (role?: PortalRole) => void;
  onBookDemo?: () => void;
  onNavigateToApp?: () => void;
  onNavigateToVerify?: (permitNumber?: string) => void;
}

const SUB_CITIES_STRIP = [
  'BOLE SUB-CITY',
  'KIRKOS SUB-CITY',
  'ARADA SUB-CITY',
  'YEKA SUB-CITY',
  'LIDETA SUB-CITY',
  'NIFAS SILK-LAFTO',
];

const WORKFLOW_STEPS = [
  {
    id: '01',
    tag: 'REGISTRY & TIN VERIFICATION',
    title: 'Instant Federal TIN & Sub-City Woreda Onboarding',
    description:
      'Cross-verify 10-digit Taxpayer Identification Numbers with the Ministry of Revenues and assign spatial Woreda jurisdiction in under 90 seconds.',
    metricLabel: 'Verification latency',
    metricValue: '1.4 sec',
    samplePermit: 'BP-2024-0012',
    roleTarget: 'clerk' as PortalRole,
    bullets: [
      'Bilingual English & Amharic legal entity registration',
      'Automated duplicate TIN detection across 11 sub-cities',
      'Direct Woreda plot & GIS coordinate binding',
    ],
  },
  {
    id: '02',
    tag: 'AUTOMATED COMPLIANCE & LICENSING',
    title: 'Multi-Category Permit Issuance & Tariff Calculation',
    description:
      'Issue Trade Licenses, Health Certificates, Fire Safety Clearances, and Signage Permits with automated 30-day renewal dispatches via Telegram and SMS.',
    metricLabel: 'On-time renewal rate',
    metricValue: '98.4%',
    samplePermit: 'BP-2024-0045',
    roleTarget: 'admin' as PortalRole,
    bullets: [
      'Rule-driven expiry horizon alerts at 30, 15, and 7 days',
      'One-click digital tariff settlement & renewal workflow',
      'Role-segregated approvals for Clerks and Senior Officers',
    ],
  },
  {
    id: '03',
    tag: 'CRYPTOGRAPHIC FIELD ENFORCEMENT',
    title: 'Tamper-Proof QR Seals & Mobile Field Verification',
    description:
      'Every certificate embeds a deterministic cryptographic signature verifiable in real time by municipal inspectors or citizens without proprietary hardware.',
    metricLabel: 'Forgery reduction',
    metricValue: '100%',
    samplePermit: 'BP-2024-0089',
    roleTarget: 'owner' as PortalRole,
    bullets: [
      'Instant public QR verification portal with live revocation status',
      'On-site field inspection logging with GPS coordinate audit',
      'Immutable security audit trail with officer IP attribution',
    ],
  },
];

export const BoomerangLanding: React.FC<BoomerangLandingProps> = ({
  onNavigateToAuth,
  onBookDemo,
}) => {
  const [activeWorkflowIndex, setActiveWorkflowIndex] = useState(0);
  const [quickVerifyInput, setQuickVerifyInput] = useState('BP-2024-0012');

  const goToAuth = (role: PortalRole = 'admin') => {
    if (onNavigateToAuth) {
      onNavigateToAuth(role);
    } else if (onBookDemo) {
      onBookDemo();
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQuickVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    goToAuth('clerk');
  };

  const activeWorkflow = WORKFLOW_STEPS[activeWorkflowIndex];

  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#1D1612] font-sans selection:bg-[#E0522D] selection:text-white">
      {/* 1. Architectural 3-Zone Top Navigation Bar */}
      <header className="w-full border-b border-[#E2DBD0] bg-[#F6F3EC]/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <a
              href="#top"
              className="flex items-center gap-2.5 text-lg font-display font-semibold tracking-tight text-[#1D1612] whitespace-nowrap"
            >
              <span className="grid grid-cols-3 gap-0.5 w-4 h-3.5" aria-hidden="true">
                <span className="bg-[#1D1612] w-1 h-1" />
                <span className="bg-[#1D1612] w-1 h-1" />
                <span className="bg-[#E0522D] w-1 h-1" />
                <span className="bg-[#1D1612] w-1 h-1" />
                <span className="bg-[#E0522D] w-1 h-1" />
                <span className="bg-[#1D1612] w-1 h-1" />
              </span>
              <span>bizpermit</span>
            </a>
            <span className="hidden xl:inline-block text-xs text-[#6E6258] border-l border-[#D5CEC2] pl-3">
              Addis Ababa Municipal Licensing Infrastructure
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-[#3A302A]">
            <button
              type="button"
              onClick={() => scrollToSection('architecture')}
              className="hover:text-[#E0522D] transition-colors cursor-pointer whitespace-nowrap"
            >
              Architecture
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('verification')}
              className="hover:text-[#E0522D] transition-colors cursor-pointer whitespace-nowrap"
            >
              QR Verification
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('telemetry')}
              className="hover:text-[#E0522D] transition-colors cursor-pointer whitespace-nowrap"
            >
              Sub-City Telemetry
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('governance')}
              className="hover:text-[#E0522D] transition-colors cursor-pointer whitespace-nowrap"
            >
              Role Portals
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => goToAuth('clerk')}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#1D1612] hover:text-[#E0522D] px-3 py-2 border border-[#D5CEC2] bg-[#FAF8F4] transition-colors cursor-pointer whitespace-nowrap"
            >
              <QrCode className="w-3.5 h-3.5 text-[#E0522D]" />
              <span>Clerk &amp; QR Portal</span>
            </button>
            <button
              type="button"
              onClick={() => goToAuth('owner')}
              className="text-xs font-medium text-[#3A302A] hover:text-[#1D1612] px-2.5 py-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              Sign In / Sign Up
            </button>
            <button
              type="button"
              onClick={() => goToAuth('admin')}
              className="inline-flex items-center gap-1.5 bg-[#E0522D] hover:bg-[#C84320] text-white text-xs font-medium px-4 py-2.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Open Municipal Portal</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* 2. Hero Visual Canvas */}
      <section id="top" className="w-full border-b border-[#E2DBD0]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-8 pb-12">
          <div className="relative w-full h-[360px] sm:h-[430px] overflow-hidden border border-[#D5CEC2] bg-[#231915]">
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 18% 82%, rgba(224, 82, 45, 0.72) 0%, rgba(164, 58, 32, 0.42) 38%, rgba(35, 25, 21, 0.96) 80%)',
              }}
            />

            <div
              className="absolute inset-0 opacity-45"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255, 237, 224, 0.55) 1px, transparent 1px)',
                backgroundSize: '6px 6px',
              }}
            />

            <svg
              className="absolute inset-0 w-full h-full opacity-35"
              viewBox="0 0 1200 440"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M-50 380 C 180 280, 320 420, 560 270 C 790 125, 960 240, 1260 90"
                stroke="#F6F3EC"
                strokeWidth="1.2"
                strokeDasharray="3 5"
              />
              <path
                d="M-30 310 C 220 190, 410 340, 650 185 C 860 55, 1020 165, 1250 35"
                stroke="#E0522D"
                strokeWidth="1.5"
              />
              <path
                d="M-20 430 C 260 330, 480 440, 740 310 C 940 205, 1080 280, 1260 175"
                stroke="#F6F3EC"
                strokeWidth="0.9"
                strokeOpacity="0.6"
              />
              <line x1="300" y1="0" x2="300" y2="440" stroke="#F6F3EC" strokeOpacity="0.14" />
              <line x1="600" y1="0" x2="600" y2="440" stroke="#F6F3EC" strokeOpacity="0.14" />
              <line x1="900" y1="0" x2="900" y2="440" stroke="#F6F3EC" strokeOpacity="0.14" />
              <line x1="0" y1="145" x2="1200" y2="145" stroke="#F6F3EC" strokeOpacity="0.14" />
              <line x1="0" y1="290" x2="1200" y2="290" stroke="#F6F3EC" strokeOpacity="0.14" />
              <circle cx="650" cy="185" r="5" fill="#E0522D" />
              <circle cx="650" cy="185" r="14" stroke="#E0522D" strokeOpacity="0.6" />
              <circle cx="300" cy="312" r="4" fill="#FAF8F4" />
              <circle cx="900" cy="145" r="4" fill="#FAF8F4" />
            </svg>

            <div className="relative z-10 p-6 sm:p-8 flex flex-col justify-between h-full">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="bg-[#1D1612]/85 backdrop-blur-md border border-[#4A3B32] px-3.5 py-1.5 text-[11px] font-mono text-[#E6DDD3] tracking-wider">
                  ADDIS ABABA MUNICIPAL REGISTRY · 9.0054° N, 38.7636° E
                </div>
                <div className="hidden sm:flex items-center gap-2 bg-[#1D1612]/85 backdrop-blur-md border border-[#4A3B32] px-3.5 py-1.5 text-[11px] font-mono text-[#E6DDD3]">
                  <span className="w-2 h-2 bg-[#22C55E]" />
                  <span>11 SUB-CITIES SYNCHRONIZED · HSM SEAL ACTIVE</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
                <div className="lg:col-span-7 bg-[#1D1612]/88 backdrop-blur-md border border-[#4A3B32] p-5 text-[#FAF8F4]">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#B5A698] mb-2">
                    <span>AUTHENTICATED CERTIFICATE &amp; PORTAL GATEWAY</span>
                    <span>SHA-256 MERKLE LEDGER</span>
                  </div>
                  <form
                    onSubmit={handleQuickVerifySubmit}
                    className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
                  >
                    <input
                      type="text"
                      value={quickVerifyInput}
                      onChange={(e) => setQuickVerifyInput(e.target.value)}
                      placeholder="Enter Permit ID (e.g. BP-2024-0012)"
                      aria-label="Enter Permit ID to verify"
                      className="flex-1 bg-[#2A201B] border border-[#524137] px-3.5 py-2 text-xs font-mono text-white placeholder:text-[#8C7D70] focus:outline-none focus:border-[#E0522D]"
                    />
                    <button
                      type="submit"
                      className="bg-[#E0522D] hover:bg-[#C84320] text-white text-xs font-medium px-4 py-2 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span>Sign In to Verify</span>
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                  <div className="bg-[#1D1612]/88 backdrop-blur-md border border-[#4A3B32] p-4 text-[#FAF8F4]">
                    <div className="text-[11px] font-mono text-[#B5A698]">ACTIVE LICENSES</div>
                    <div className="text-2xl font-display font-semibold mt-1 font-mono tabular-nums">
                      14,820
                    </div>
                    <div className="text-[11px] text-[#22C55E] mt-0.5">+18.4% YoY compliance</div>
                  </div>
                  <div className="bg-[#1D1612]/88 backdrop-blur-md border border-[#4A3B32] p-4 text-[#FAF8F4]">
                    <div className="text-[11px] font-mono text-[#B5A698]">AVG ISSUANCE SLA</div>
                    <div className="text-2xl font-display font-semibold mt-1 font-mono tabular-nums">
                      4.2 hrs
                    </div>
                    <div className="text-[11px] text-[#E6DDD3] mt-0.5">Down from 11.5 days</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 items-start">
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-display font-light tracking-[-0.025em] leading-[1.08] text-[#1D1612]">
                Municipal business registration &amp; digital permit infrastructure.
              </h1>
            </div>
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <p className="text-sm sm:text-base text-[#4A3F37] leading-relaxed">
                BizPermit unifies commercial entity registration, TIN validation, automated renewal
                dispatches, and tamper-proof QR certificate verification into three dedicated portals
                for System Admins, Municipal Clerks, and Business Owners.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => goToAuth('admin')}
                  className="inline-flex items-center gap-2 bg-[#E0522D] hover:bg-[#C84320] text-white text-xs font-medium px-5 py-3 transition-colors cursor-pointer"
                >
                  <span>Sign In · System Admin</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => goToAuth('clerk')}
                  className="inline-flex items-center gap-2 bg-[#1D1612] hover:bg-[#332822] text-white text-xs font-medium px-5 py-3 transition-colors cursor-pointer"
                >
                  <span>Sign In · Municipal Clerk</span>
                </button>
                <button
                  type="button"
                  onClick={() => goToAuth('owner')}
                  className="inline-flex items-center gap-2 bg-[#FAF8F4] hover:bg-[#EFEAE0] text-[#1D1612] border border-[#D5CEC2] text-xs font-medium px-5 py-3 transition-colors cursor-pointer"
                >
                  <span>Sign In · Business Owner</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E2DBD0] bg-[#EFECE4]">
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#6E6258]">
              DEPLOYED ACROSS ADDIS ABABA JURISDICTIONS
            </span>
            <div className="flex flex-wrap items-center gap-6 sm:gap-10">
              {SUB_CITIES_STRIP.map((city) => (
                <span
                  key={city}
                  className="text-xs font-mono font-semibold tracking-wider text-[#3A302A]"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Architectural Asymmetric Split */}
      <section id="architecture" className="w-full border-b border-[#E2DBD0]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="text-xs font-mono uppercase tracking-widest text-[#E0522D]">
                MUNICIPAL OPERATING ARCHITECTURE
              </div>
              <h2 className="text-2xl sm:text-4xl font-display font-light tracking-tight leading-[1.15] text-[#1D1612]">
                Engineered for high-throughput regulatory compliance.
              </h2>
              <p className="text-sm text-[#4A3F37] leading-relaxed">
                Replace fragmented paper dossiers with a deterministic registry that links every
                commercial TIN to verifiable operational permits and real-time field inspections.
              </p>

              <div className="border-t border-[#E2DBD0] pt-4 space-y-2">
                {WORKFLOW_STEPS.map((step, idx) => {
                  const isActive = idx === activeWorkflowIndex;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveWorkflowIndex(idx)}
                      className={`w-full text-left p-4 border transition-colors cursor-pointer flex items-center justify-between ${
                        isActive
                          ? 'bg-[#FAF8F4] border-[#1D1612] text-[#1D1612]'
                          : 'bg-transparent border-[#E2DBD0] text-[#574C44] hover:bg-[#FAF8F4]/60'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`text-xs font-mono ${
                            isActive ? 'text-[#E0522D] font-semibold' : 'text-[#8C7D70]'
                          }`}
                        >
                          {step.id}
                        </span>
                        <span className="text-xs font-mono uppercase tracking-wider font-medium">
                          {step.tag}
                        </span>
                      </div>
                      <ArrowRight
                        className={`w-3.5 h-3.5 ${
                          isActive ? 'text-[#E0522D]' : 'text-[#8C7D70]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#FAF8F4] border border-[#D5CEC2] p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E2DBD0]">
                <div>
                  <span className="text-xs font-mono text-[#E0522D] uppercase tracking-wider">
                    STAGE {activeWorkflow.id} · {activeWorkflow.tag}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-display font-medium text-[#1D1612] mt-1">
                    {activeWorkflow.title}
                  </h3>
                </div>
                <div className="bg-[#F6F3EC] border border-[#D5CEC2] px-4 py-2.5 text-right">
                  <div className="text-[11px] font-mono text-[#6E6258] uppercase">
                    {activeWorkflow.metricLabel}
                  </div>
                  <div className="text-lg font-mono font-semibold text-[#1D1612] tabular-nums">
                    {activeWorkflow.metricValue}
                  </div>
                </div>
              </div>

              <p className="text-sm text-[#4A3F37] leading-relaxed py-6">
                {activeWorkflow.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-8">
                {activeWorkflow.bullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="bg-[#F6F3EC] border border-[#E2DBD0] p-4 flex flex-col justify-between"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#E0522D] mb-3" />
                    <p className="text-xs text-[#2D241E] leading-relaxed">{bullet}</p>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-[#E2DBD0] flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs font-mono text-[#574C44]">
                  REFERENCE RECORD:{' '}
                  <span className="text-[#1D1612] font-semibold">
                    {activeWorkflow.samplePermit}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => goToAuth('clerk')}
                    className="text-xs font-medium text-[#1D1612] hover:text-[#E0522D] underline underline-offset-4 cursor-pointer"
                  >
                    Sign In as Clerk to Verify
                  </button>
                  <button
                    type="button"
                    onClick={() => goToAuth(activeWorkflow.roleTarget)}
                    className="inline-flex items-center gap-1.5 bg-[#1D1612] hover:bg-[#332822] text-white text-xs font-medium px-4 py-2 transition-colors cursor-pointer"
                  >
                    <span>Sign In to Portal</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dark Topographic Section */}
      <section id="verification" className="w-full bg-[#1D1612] text-[#FAF8F4] border-b border-[#332720]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs font-mono uppercase tracking-widest text-[#E0522D]">
                ZERO-FORGERY FIELD VERIFICATION
              </div>
              <h2 className="text-2xl sm:text-4xl font-display font-light tracking-tight leading-[1.12]">
                Every operational license carries a live cryptographic QR seal.
              </h2>
              <p className="text-sm text-[#C4B7AA] leading-relaxed">
                Inspectors, municipal clerks, and license holders can authenticate to verify active
                compliance status, TIN ownership, Woreda geofence coordinates, and physical
                inspection history.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="border border-[#332720] bg-[#261D18] p-4">
                  <div className="text-xs font-mono text-[#E0522D] mb-1">01 · INSTANT LOOKUP</div>
                  <p className="text-xs text-[#D5C9BD] leading-relaxed">
                    Real-time status resolution for Active, Pending, Expired, and Revoked licenses.
                  </p>
                </div>
                <div className="border border-[#332720] bg-[#261D18] p-4">
                  <div className="text-xs font-mono text-[#E0522D] mb-1">02 · GEOFENCE AUDIT</div>
                  <p className="text-xs text-[#D5C9BD] leading-relaxed">
                    Matches physical establishment coordinates against registered Woreda boundaries.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => goToAuth('clerk')}
                  className="inline-flex items-center gap-2 bg-[#E0522D] hover:bg-[#C84320] text-white text-xs font-medium px-5 py-3 transition-colors cursor-pointer"
                >
                  <QrCode className="w-4 h-4" />
                  <span>Sign In · Municipal Clerk Desk</span>
                </button>
                <button
                  type="button"
                  onClick={() => goToAuth('owner')}
                  className="inline-flex items-center gap-2 border border-[#4A3B32] hover:border-[#8C7D70] text-[#E6DDD3] text-xs font-medium px-4 py-3 transition-colors cursor-pointer"
                >
                  <span>Sign In · Business Owner Portal</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#FAF8F4] text-[#1D1612] border border-[#D5CEC2] p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E2DBD0]">
                  <div>
                    <div className="text-[11px] font-mono text-[#6E6258] uppercase">
                      ADDIS ABABA CITY ADMINISTRATION · TRADE BUREAU
                    </div>
                    <h3 className="text-lg font-display font-semibold mt-1">
                      Habesha Restaurant PLC (ሐበሻ ሬስቶራንት)
                    </h3>
                  </div>
                  <span className="bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC] px-2.5 py-1 text-[11px] font-mono font-semibold">
                    VALID · ACTIVE
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-5 border-b border-[#E2DBD0] text-xs">
                  <div>
                    <div className="text-[#6E6258] font-mono text-[11px]">PERMIT NUMBER</div>
                    <div className="font-mono font-semibold mt-0.5">BP-2024-0012</div>
                  </div>
                  <div>
                    <div className="text-[#6E6258] font-mono text-[11px]">FEDERAL TIN</div>
                    <div className="font-mono font-semibold mt-0.5">0012345678</div>
                  </div>
                  <div>
                    <div className="text-[#6E6258] font-mono text-[11px]">JURISDICTION</div>
                    <div className="font-medium mt-0.5">Bole · Woreda 03</div>
                  </div>
                  <div>
                    <div className="text-[#6E6258] font-mono text-[11px]">LICENSE CATEGORY</div>
                    <div className="font-medium mt-0.5">Trade License</div>
                  </div>
                  <div>
                    <div className="text-[#6E6258] font-mono text-[11px]">EXPIRY DATE</div>
                    <div className="font-mono font-medium mt-0.5">2026-05-12</div>
                  </div>
                  <div>
                    <div className="text-[#6E6258] font-mono text-[11px]">HSM SIGNATURE</div>
                    <div className="font-mono text-[#E0522D] font-semibold mt-0.5">
                      0x9F4A2C8E1B04
                    </div>
                  </div>
                </div>

                <div className="pt-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-[#4A3F37]">
                    <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
                    <span>Last inspected by Officer Tewodros Solomon · Compliant</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => goToAuth('owner')}
                    className="text-xs font-mono font-semibold text-[#E0522D] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    SIGN IN TO OPEN DOSSIER →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Data & Telemetry Section */}
      <section id="telemetry" className="w-full border-b border-[#E2DBD0]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="text-xs font-mono uppercase tracking-widest text-[#E0522D]">
                FISCAL &amp; LICENSING TELEMETRY
              </div>
              <h2 className="text-2xl sm:text-4xl font-display font-light tracking-tight leading-[1.15]">
                Measurable velocity across all 11 sub-cities.
              </h2>
              <p className="text-sm text-[#4A3F37] leading-relaxed">
                Real-time visibility into license issuances, upcoming 30-day renewal horizons, and
                sector-by-sector tariff collection performance.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-5">
                  <div className="text-[11px] font-mono text-[#6E6258]">ANNUAL TARIFF VOLUME</div>
                  <div className="text-2xl font-display font-semibold font-mono tabular-nums mt-1">
                    ETB 38.9M
                  </div>
                  <div className="text-xs text-[#16A34A] mt-1">+24.6% vs prior fiscal year</div>
                </div>
                <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-5">
                  <div className="text-[11px] font-mono text-[#6E6258]">RENEWAL AUTOMATION</div>
                  <div className="text-2xl font-display font-semibold font-mono tabular-nums mt-1">
                    94.2%
                  </div>
                  <div className="text-xs text-[#574C44] mt-1">Dispatched via Telegram &amp; SMS</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#FAF8F4] border border-[#D5CEC2] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E2DBD0]">
                <div>
                  <div className="text-xs font-mono text-[#6E6258] uppercase">
                    MONTHLY PERMIT ISSUANCE VELOCITY (FY 2025/26)
                  </div>
                  <div className="text-lg font-display font-medium text-[#1D1612] mt-0.5">
                    592 Operational Licenses Issued in April
                  </div>
                </div>
                <span className="text-xs font-mono text-[#16A34A] bg-[#DCFCE7] border border-[#86EFAC] px-2.5 py-1">
                  +18.4% YoY
                </span>
              </div>

              <div className="pt-6">
                <svg
                  viewBox="0 0 640 220"
                  className="w-full h-52 overflow-visible"
                  role="img"
                  aria-label="Monthly permit issuance trend chart"
                >
                  <defs>
                    <linearGradient id="landingAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#E0522D" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#E0522D" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <line x1="40" y1="20" x2="620" y2="20" stroke="#E2DBD0" strokeDasharray="3 3" />
                  <line x1="40" y1="75" x2="620" y2="75" stroke="#E2DBD0" strokeDasharray="3 3" />
                  <line x1="40" y1="130" x2="620" y2="130" stroke="#E2DBD0" strokeDasharray="3 3" />
                  <line x1="40" y1="185" x2="620" y2="185" stroke="#D5CEC2" />

                  <text x="0" y="24" className="fill-[#6E6258] text-[10px] font-mono">600</text>
                  <text x="0" y="79" className="fill-[#6E6258] text-[10px] font-mono">450</text>
                  <text x="0" y="134" className="fill-[#6E6258] text-[10px] font-mono">300</text>
                  <text x="0" y="189" className="fill-[#6E6258] text-[10px] font-mono">150</text>

                  <path
                    d="M 55 128 L 135 110 L 215 118 L 295 88 L 375 68 L 455 77 L 535 45 L 605 24 L 605 185 L 55 185 Z"
                    fill="url(#landingAreaGrad)"
                  />

                  <path
                    d="M 55 128 L 135 110 L 215 118 L 295 88 L 375 68 L 455 77 L 535 45 L 605 24"
                    fill="none"
                    stroke="#E0522D"
                    strokeWidth="2.2"
                  />

                  {[
                    { x: 55, y: 128, label: 'Sep', val: '310' },
                    { x: 135, y: 110, label: 'Oct', val: '365' },
                    { x: 215, y: 118, label: 'Nov', val: '340' },
                    { x: 295, y: 88, label: 'Dec', val: '420' },
                    { x: 375, y: 68, label: 'Jan', val: '475' },
                    { x: 455, y: 77, label: 'Feb', val: '448' },
                    { x: 535, y: 45, label: 'Mar', val: '530' },
                    { x: 605, y: 24, label: 'Apr', val: '592' },
                  ].map((pt) => (
                    <g key={pt.label}>
                      <circle cx={pt.x} cy={pt.y} r="3.5" fill="#FAF8F4" stroke="#E0522D" strokeWidth="2" />
                      <text
                        x={pt.x}
                        y="206"
                        textAnchor="middle"
                        className="fill-[#574C44] text-[10px] font-mono"
                      >
                        {pt.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Role-Based Governance Grid */}
      <section id="governance" className="w-full border-b border-[#E2DBD0]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#E0522D]">
                ROLE-SEGREGATED ACCESS CONTROL
              </div>
              <h2 className="text-2xl sm:text-4xl font-display font-light tracking-tight mt-2">
                Three dedicated consoles. One unified ledger.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => goToAuth('admin')}
              className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#1D1612] hover:text-[#E0522D] cursor-pointer"
            >
              <span>SIGN IN OR SIGN UP FOR ANY ROLE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#6E6258] mb-4">
                  <span>01 · SYSTEM ADMIN</span>
                  <Lock className="w-4 h-4 text-[#E0522D]" />
                </div>
                <h3 className="text-lg font-display font-medium text-[#1D1612] mb-2">
                  Trade Bureau &amp; Sub-City Directors
                </h3>
                <p className="text-xs text-[#4A3F37] leading-relaxed">
                  Full authority over city-wide entity registration, permit issuance, revocation,
                  fiscal analytics, and immutable security audit logs.
                </p>
              </div>
              <button
                type="button"
                onClick={() => goToAuth('admin')}
                className="mt-6 pt-4 border-t border-[#E2DBD0] text-xs font-mono font-semibold text-[#E0522D] hover:underline text-left cursor-pointer"
              >
                SIGN IN · SYSTEM ADMIN CONSOLE →
              </button>
            </div>

            <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#6E6258] mb-4">
                  <span>02 · MUNICIPAL CLERK &amp; INSPECTOR</span>
                  <FileText className="w-4 h-4 text-[#1D1612]" />
                </div>
                <h3 className="text-lg font-display font-medium text-[#1D1612] mb-2">
                  Woreda Licensing Officers
                </h3>
                <p className="text-xs text-[#4A3F37] leading-relaxed">
                  Dedicated Woreda 03 Clerk Desk to approve pending applications, verify 10-digit
                  TINs, log physical inspections, and dispatch 30-day renewal advisories.
                </p>
              </div>
              <button
                type="button"
                onClick={() => goToAuth('clerk')}
                className="mt-6 pt-4 border-t border-[#E2DBD0] text-xs font-mono font-semibold text-[#1D1612] hover:text-[#E0522D] text-left cursor-pointer"
              >
                SIGN IN · MUNICIPAL CLERK DESK →
              </button>
            </div>

            <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#6E6258] mb-4">
                  <span>03 · BUSINESS OWNER PORTAL</span>
                  <Building2 className="w-4 h-4 text-[#16A34A]" />
                </div>
                <h3 className="text-lg font-display font-medium text-[#1D1612] mb-2">
                  Commercial License Holders
                </h3>
                <p className="text-xs text-[#4A3F37] leading-relaxed">
                  Self-service portal for Dawit Bekele (Habesha Restaurant PLC) to apply for new
                  permits, renew expiring licenses, and download QR certificates.
                </p>
              </div>
              <button
                type="button"
                onClick={() => goToAuth('owner')}
                className="mt-6 pt-4 border-t border-[#E2DBD0] text-xs font-mono font-semibold text-[#1D1612] hover:text-[#E0522D] text-left cursor-pointer"
              >
                SIGN IN · BUSINESS OWNER PORTAL →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Architectural Footer */}
      <footer className="w-full bg-[#EFECE4] text-[#3A302A]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="grid grid-cols-3 gap-0.5 w-4 h-3.5" aria-hidden="true">
              <span className="bg-[#1D1612] w-1 h-1" />
              <span className="bg-[#1D1612] w-1 h-1" />
              <span className="bg-[#E0522D] w-1 h-1" />
              <span className="bg-[#1D1612] w-1 h-1" />
              <span className="bg-[#E0522D] w-1 h-1" />
              <span className="bg-[#1D1612] w-1 h-1" />
            </span>
            <span className="font-display font-semibold text-sm text-[#1D1612]">bizpermit</span>
            <span className="text-xs text-[#6E6258]">
              © 2026 Addis Ababa City Administration · Trade &amp; Licensing Bureau
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-mono">
            <button
              type="button"
              onClick={() => goToAuth('admin')}
              className="hover:text-[#E0522D] cursor-pointer"
            >
              SYSTEM ADMIN SIGN IN
            </button>
            <button
              type="button"
              onClick={() => goToAuth('clerk')}
              className="hover:text-[#E0522D] cursor-pointer"
            >
              MUNICIPAL CLERK SIGN IN
            </button>
            <button
              type="button"
              onClick={() => goToAuth('owner')}
              className="hover:text-[#E0522D] cursor-pointer"
            >
              BUSINESS OWNER SIGN IN
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};