import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BoomerangVideoBg } from './BoomerangVideoBg';

interface BoomerangLandingProps {
  onBookDemo?: () => void;
  onNavigateToApp?: () => void;
}

export const BoomerangLanding: React.FC<BoomerangLandingProps> = ({
  onBookDemo,
  onNavigateToApp,
}) => {
  const handleCtaClick = () => {
    if (onBookDemo) {
      onBookDemo();
    } else if (onNavigateToApp) {
      onNavigateToApp();
    }
  };

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#E5C158] font-sans antialiased overflow-x-auto scroll-smooth">
      {/* Fixed Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 sm:px-10 md:px-14 py-4 sm:py-5 flex items-center justify-between pointer-events-auto bg-[#0C0C0C]/90 backdrop-blur-md border-b border-[#C5A059]/20">
        {/* Left: Logo & Wordmark */}
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={onNavigateToApp}>
          <svg
            viewBox="0 0 256 256"
            fill="currentColor"
            className="w-6 h-6 text-[#D4AF37] flex-shrink-0"
          >
            <path d="M 144 256 L 27.598 256 L 144 139.598 Z" />
            <path d="M 256 207.5 L 200 256 L 200 56 L 0 56 L 48 0 L 256 0 Z" />
            <path d="M 0 204.402 L 0 112 L 92.402 112 Z" />
          </svg>
          <span className="font-semibold text-base tracking-tight text-[#E5C158]">
            Boomerang
          </span>
        </div>

        {/* Center Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#problem-solution"
            className="text-sm text-[#A39171] hover:text-[#E5C158] transition-colors duration-200"
          >
            Problem & Solution
          </a>
          <a
            href="#architecture"
            className="text-sm text-[#A39171] hover:text-[#E5C158] transition-colors duration-200"
          >
            State Machine
          </a>
          <a
            href="#roles"
            className="text-sm text-[#A39171] hover:text-[#E5C158] transition-colors duration-200"
          >
            7 User Roles
          </a>
          <a
            href="#spec"
            className="text-sm text-[#A39171] hover:text-[#E5C158] transition-colors duration-200"
          >
            BRS / SRS Spec
          </a>
        </nav>

        {/* Right CTA */}
        <div>
          <button
            onClick={handleCtaClick}
            className="px-5 py-2.5 bg-[#C5A059] text-[#0C0C0C] text-sm font-semibold rounded-lg hover:bg-[#D4AF37] transition-all duration-200 cursor-pointer shadow-lg shadow-[#C5A059]/10"
          >
            Book A Demo
          </button>
        </div>
      </header>

      {/* Hero Section (full viewport) */}
      <section className="relative flex flex-col items-center overflow-hidden min-h-screen">
        {/* Video background layer */}
        <BoomerangVideoBg />

        {/* Hero content layer */}
        <div className="relative z-10 w-full flex flex-col items-center h-full pt-24 sm:pt-26 md:pt-32 px-4 sm:px-6 min-h-screen">
          {/* Centered Copy Block */}
          <div className="text-center flex flex-col items-center">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tighter text-[#E5C158] font-normal drop-shadow-md">
              Build lasting
              <br />
              relationships.
            </h1>
            <p className="max-w-sm sm:max-w-md mt-5 sm:mt-6 md:mt-8 text-sm md:text-base text-[#A39171] leading-relaxed font-medium">
              Conversational AI platform for modern financial institutions — agents that handle the full borrower lifecycle across email, SMS, and voice.
            </p>
            <button
              onClick={handleCtaClick}
              className="mt-6 sm:mt-8 md:mt-10 px-6 sm:px-8 py-3 sm:py-3.5 bg-[#C5A059] text-[#0C0C0C] text-sm font-semibold rounded-lg hover:bg-[#D4AF37] transition-all duration-200 cursor-pointer shadow-xl shadow-[#C5A059]/20"
            >
              Book A Demo
            </button>
          </div>

          {/* Bottom Info Panel (sits flush to bottom of hero viewport) */}
          <div className="mt-auto w-full max-w-5xl px-4 sm:px-6 pt-12">
            <div className="bg-[#141414]/95 backdrop-blur-md border border-[#C5A059]/25 border-b-0 pt-8 sm:pt-12 md:pt-16 px-5 sm:px-8 md:px-12 pb-0 shadow-2xl shadow-black/80">
              {/* Row 1 — 2 cols */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-16">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#C5A059] font-medium block">
                    WHAT DO WE DO?
                  </span>
                  <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-serif font-normal leading-tight tracking-tight text-[#E5C158]">
                    Conversations that
                    <br className="hidden sm:inline" /> build momentum
                  </h2>
                </div>
                <div className="flex items-end">
                  <p className="text-sm md:text-[15px] text-[#A39171] leading-relaxed">
                    Conversational AI built for regulated financial institutions. Agents that hold a real conversation, plug into the systems you run, and show their work.
                  </p>
                </div>
              </div>

              {/* Hairline Divider */}
              <div className="mt-6 sm:mt-8 md:mt-10 h-px bg-[#C5A059]/20 w-full" />

              {/* Row 2 — 3 interactive rows */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 py-4 sm:py-5">
                {[
                  { num: '01', label: 'Conversational' },
                  { num: '02', label: 'Connected' },
                  { num: '03', label: 'Compliant' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    onClick={onNavigateToApp}
                    className="group bg-[#1A1A1A] hover:bg-[#222222] border border-[#C5A059]/15 hover:border-[#C5A059]/40 transition-all duration-200 cursor-pointer px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between"
                  >
                    <div className="flex items-center text-sm sm:text-base text-[#E5C158]">
                      <span className="text-[#C5A059]/60">{item.num}</span>
                      <span className="mx-2 text-[#C5A059]/30">/</span>
                      <span className="font-medium text-[#E5C158]">{item.label}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-0.5 transition-all duration-200" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: Problem & Solution */}
      <section id="problem-solution" className="bg-[#080808] py-24 sm:py-32 px-6 sm:px-10 md:px-14 border-t border-[#C5A059]/20">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C5A059] font-medium block">
              BIZPERMIT ETHIOPIA
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-serif font-normal leading-tight tracking-tight text-[#E5C158]">
              Digitizing Ethiopia's Multi-Tier Government Licensing Pipeline
            </h2>
            <p className="mt-4 text-base md:text-lg text-[#A39171] max-w-2xl leading-relaxed">
              Replacing manual paper trails with a structured, transparent, and accountable digital workflow across all administrative tiers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* The Problem */}
            <div className="bg-[#141414] rounded-3xl p-8 sm:p-10 border border-[#C5A059]/20 shadow-xl flex flex-col justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-amber-500 font-medium block mb-4">
                  01 / THE PROBLEM
                </span>
                <h3 className="text-2xl font-serif font-normal text-[#E5C158] mb-4">
                  Opaque & Manual Administrative Layers
                </h3>
                <p className="text-sm md:text-base text-[#A39171] leading-relaxed">
                  Business licensing in Ethiopia moves through multiple layers of government — from local kebele offices up through woreda, sub-city, and city-level administration — with each tier responsible for a different stage of approval.
                </p>
                <p className="mt-4 text-sm md:text-base text-[#A39171] leading-relaxed">
                  In practice, this process is largely manual, paper-based, and opaque. Applicants often don't know where their application is in the pipeline, officials at each tier lack a unified system to track incoming requests, and the language barrier (English vs. Amharic) adds another layer of friction for a huge portion of the population trying to formalize a business.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#C5A059]/15 flex items-center text-xs font-medium text-[#A39171]">
                <span>Legacy Paper Pipeline Friction</span>
              </div>
            </div>

            {/* The Solution */}
            <div className="bg-gradient-to-br from-[#181818] to-[#121212] text-[#E5C158] rounded-3xl p-8 sm:p-10 border border-[#D4AF37]/40 shadow-2xl flex flex-col justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-medium block mb-4">
                  02 / THE SOLUTION
                </span>
                <h3 className="text-2xl font-serif font-normal text-[#D4AF37] mb-4">
                  Structured Digital Permit Pipeline
                </h3>
                <p className="text-sm md:text-base text-[#E5C158]/90 leading-relaxed">
                  BizPermit is a full-stack platform that digitizes the entire business licensing pipeline — modeling Ethiopia's real government hierarchy as a structured, trackable workflow instead of a black box.
                </p>
                <p className="mt-4 text-sm md:text-base text-[#E5C158]/90 leading-relaxed">
                  It replaces paper trails with a system where every application has a visible status, a clear next step, and an accountable owner at each stage.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#D4AF37]/20 flex items-center justify-between text-xs font-medium text-[#C5A059]">
                <span>Accountable & Transparent Workflow</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Core Architecture - Permit State Machine */}
      <section id="architecture" className="bg-[#0C0C0C] py-24 sm:py-32 px-6 sm:px-10 md:px-14 border-t border-[#C5A059]/20">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C5A059] font-medium block">
              03 / CORE ARCHITECTURE
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-serif font-normal leading-tight tracking-tight text-[#E5C158]">
              The Permit State Machine
            </h2>
            <p className="mt-4 text-base md:text-lg text-[#A39171] max-w-3xl leading-relaxed">
              At the heart of BizPermit is a state machine that mirrors the actual bureaucratic approval flow — an application moves through defined states (e.g., submitted → under review → approved at tier → escalated → issued, or rejected with reason) rather than existing as a static record.
            </p>
          </div>

          {/* Interactive State Flow Visualizer */}
          <div className="bg-[#141414] rounded-3xl p-8 sm:p-12 mb-12 border border-[#C5A059]/25 shadow-xl">
            <div className="text-xs uppercase tracking-[0.2em] font-medium text-[#C5A059] mb-6">
              RECURSIVE APPROVAL STATE LIFECYCLE
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { step: '01', title: 'Submitted', desc: 'Applicant files digital dossier & registry data' },
                { step: '02', title: 'Under Review', desc: 'Kebele & Woreda compliance verification' },
                { step: '03', title: 'Tier Approved', desc: 'Sub-city endorsement & regional check' },
                { step: '04', title: 'Escalated', desc: 'City-level executive authorization' },
                { step: '05', title: 'Issued / Signed', desc: 'Cryptographically signed digital permit' },
              ].map((st, i) => (
                <div key={i} className="bg-[#1A1A1A] p-5 rounded-2xl border border-[#C5A059]/20 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-[#C5A059] block mb-1">{st.step}</span>
                    <h4 className="font-semibold text-base text-[#E5C158] mb-2">{st.title}</h4>
                    <p className="text-xs text-[#A39171] leading-relaxed">{st.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#C5A059]/15 flex items-center justify-between text-[11px] text-[#D4AF37] font-medium">
                    <span>Enforced State</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'No Step Skipping',
                desc: 'No application can skip a required approval step; transitions strictly follow protocol rules.',
              },
              {
                title: 'Auditable Log Trails',
                desc: 'Every transition is timestamped, logged, and permanently auditable across all administrative tiers.',
              },
              {
                title: 'Tier-Scoped Visibility',
                desc: 'Officials only see applications that are actually at their tier, in the state relevant to their role.',
              },
              {
                title: 'Smart Rejection Routing',
                desc: 'Rejections/returns route back to the correct previous stage rather than dead-ending.',
              },
            ].map((pillar, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-[#C5A059]/20 bg-[#141414] hover:border-[#D4AF37] transition-all">
                <span className="text-xs font-mono text-[#C5A059] block mb-2">0{idx + 1}</span>
                <h4 className="font-semibold text-lg text-[#E5C158] mb-2">{pillar.title}</h4>
                <p className="text-xs text-[#A39171] leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Role-Based Access Across Seven User Types */}
      <section id="roles" className="bg-[#080808] py-24 sm:py-32 px-6 sm:px-10 md:px-14 border-t border-[#C5A059]/20">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C5A059] font-medium block">
              04 / GRANULAR SECURITY
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-serif font-normal leading-tight tracking-tight text-[#E5C158]">
              Role-Based Access Across Seven User Types
            </h2>
            <p className="mt-4 text-base md:text-lg text-[#A39171] max-w-3xl leading-relaxed">
              Unlike a typical two-role system (admin/user), BizPermit was built around seven distinct roles reflecting the real actors in the licensing process — from the citizen applicant, to officials at each government tier, up to a top-level administrator.
            </p>
          </div>

          {/* Seven Roles Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              {
                role: 'Citizen Applicant',
                scope: 'Public Access',
                desc: 'Submits new business permit applications, uploads required business registration documents, and tracks application state in real-time.',
              },
              {
                role: 'Kebele Officer',
                scope: 'Tier 1 Local',
                desc: 'Verifies neighborhood physical location, zoning compliance, and local identification before endorsing to Woreda.',
              },
              {
                role: 'Woreda Desk Officer',
                scope: 'Tier 2 Municipal',
                desc: 'Reviews commercial registration documentation, computes licensing fees, and performs primary approval verification.',
              },
              {
                role: 'Sub-City Administrator',
                scope: 'Tier 3 Sub-City',
                desc: 'Handles regional administrative oversight, resolves disputed applications, and manages sub-city municipal registries.',
              },
              {
                role: 'City Level Official',
                scope: 'Tier 4 Executive',
                desc: 'Final authorization authority for high-value permits, issuing cryptographically signed digital business permits.',
              },
              {
                role: 'Auditor & Compliance Inspector',
                scope: 'Oversight',
                desc: 'Read-only access across all administrative tiers to inspect full audit logs, SLA compliance times, and processing history.',
              },
              {
                role: 'System Administrator',
                scope: 'Platform Core',
                desc: 'Manages user identities, API security boundaries, system configuration, and administrative tier definitions.',
              },
            ].map((r, i) => (
              <div key={i} className="bg-[#141414] rounded-2xl p-6 border border-[#C5A059]/20 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-[#C5A059]">ROLE 0{i + 1}</span>
                    <span className="text-[10px] font-medium uppercase tracking-wider bg-[#1A1A1A] text-[#D4AF37] border border-[#C5A059]/30 px-2.5 py-1 rounded-full">
                      {r.scope}
                    </span>
                  </div>
                  <h4 className="font-semibold text-lg text-[#E5C158] mb-2">{r.role}</h4>
                  <p className="text-xs text-[#A39171] leading-relaxed">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Key Engineering Decision Quote */}
          <div className="bg-[#141414] text-[#E5C158] rounded-3xl p-8 sm:p-10 border border-[#D4AF37]/30 shadow-2xl">
            <h4 className="font-serif text-xl sm:text-2xl font-normal text-[#D4AF37] mb-3">
              Architectural Reflection
            </h4>
            <p className="text-sm sm:text-base text-[#A39171] leading-relaxed">
              “This was one of the harder architectural decisions in the project — balancing enough granularity to reflect real government structure without over-engineering the permission system into something unmaintainable.”
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: Bilingual by Design & Built to Spec (BRS/SRS) */}
      <section id="spec" className="bg-[#0C0C0C] py-24 sm:py-32 px-6 sm:px-10 md:px-14 border-t border-[#C5A059]/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {/* Bilingual */}
            <div className="space-y-6">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#C5A059] font-medium block">
                05 / INCLUSIVITY & LOCALIZATION
              </span>
              <h3 className="text-3xl font-serif font-normal text-[#E5C158]">
                Bilingual by Design (English & Amharic)
              </h3>
              <p className="text-sm md:text-base text-[#A39171] leading-relaxed">
                Since the platform serves everyday citizens, not just tech-literate officials, full bilingual support (English and Amharic) was a core requirement from day one — not an afterthought bolted on later.
              </p>
              <p className="text-sm md:text-base text-[#A39171] leading-relaxed">
                This meant designing the UI and data layer to handle language switching cleanly across every role's dashboard, not just marketing pages.
              </p>
              <div className="bg-[#141414] p-5 rounded-2xl border border-[#C5A059]/25 text-xs text-[#E5C158] font-medium flex items-center justify-between">
                <span className="text-[#A39171]">Live Translation Engine</span>
                <span className="font-serif text-[#D4AF37]">English • አማርኛ</span>
              </div>
            </div>

            {/* Built to Spec */}
            <div className="space-y-6">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#C5A059] font-medium block">
                06 / ENGINEERING GOVERNANCE
              </span>
              <h3 className="text-3xl font-serif font-normal text-[#E5C158]">
                Built to Spec (BRS / SRS)
              </h3>
              <p className="text-sm md:text-base text-[#A39171] leading-relaxed">
                BizPermit was developed against formal Business Requirements Specifications and Software Requirements Specifications documents — closer to how a real government contract or enterprise project would be scoped, rather than an open-ended personal project.
              </p>
              <p className="text-sm md:text-base text-[#A39171] leading-relaxed">
                This included a full codebase rebuild at one point to properly align the implementation with the finalized SRS, which was a valuable lesson in requirements-driven development versus building first and figuring out structure later.
              </p>
              <div className="bg-[#141414] p-5 rounded-2xl border border-[#C5A059]/25 text-xs text-[#E5C158] font-medium flex items-center justify-between">
                <span className="text-[#A39171]">Formal Enterprise Compliance</span>
                <span className="text-[#D4AF37]">SRS / BRS Aligned</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Deliverables Checklist & Final CTA */}
      <section className="bg-[#080808] text-[#E5C158] py-24 sm:py-32 px-6 sm:px-10 md:px-14 border-t border-[#C5A059]/20">
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#C5A059] font-medium block mb-4">
            SUMMARY OF DELIVERABLES
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif font-normal leading-tight text-[#E5C158] mb-8">
            What I Built
          </h2>

          <div className="w-full max-w-3xl space-y-4 text-left mb-12">
            {[
              'Full permit state machine covering the multi-tier approval lifecycle',
              'Role-based access control and dashboards for seven distinct user roles',
              'Bilingual (English/Amharic) interface across the entire application',
              'Data models reflecting Ethiopia\'s actual four-tier government administrative structure',
              'A complete rebuild of the system to match finalized BRS/SRS documentation',
            ].map((item, idx) => (
              <div key={idx} className="bg-[#141414] border border-[#C5A059]/25 rounded-2xl p-5 flex items-center gap-4 hover:border-[#D4AF37] transition-colors">
                <div className="w-6 h-6 rounded-full bg-[#C5A059] text-[#0C0C0C] flex items-center justify-center font-bold text-xs shrink-0">
                  ✓
                </div>
                <p className="text-sm sm:text-base text-[#E5C158] font-medium">{item}</p>
              </div>
            ))}
          </div>

          <button
            onClick={handleCtaClick}
            className="px-8 py-4 bg-[#C5A059] text-[#0C0C0C] text-base font-semibold rounded-xl hover:bg-[#D4AF37] transition-all duration-200 cursor-pointer flex items-center gap-3 shadow-2xl shadow-[#C5A059]/20"
          >
            <span>Access Platform & Launch Demo</span>
            <ArrowRight className="w-5 h-5 text-[#0C0C0C]" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050505] text-[#8E8066] py-12 px-6 sm:px-10 md:px-14 border-t border-[#C5A059]/20 text-xs">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <svg viewBox="0 0 256 256" fill="currentColor" className="w-5 h-5 text-[#D4AF37]">
              <path d="M 144 256 L 27.598 256 L 144 139.598 Z" />
              <path d="M 256 207.5 L 200 256 L 200 56 L 0 56 L 48 0 L 256 0 Z" />
              <path d="M 0 204.402 L 0 112 L 92.402 112 Z" />
            </svg>
            <span className="font-medium text-[#E5C158]">BizPermit Ethiopia • Boomerang AI</span>
          </div>
          <p>© 2026 BizPermit Ethiopia. All rights reserved. Multi-Tier Licensing Infrastructure.</p>
        </div>
      </footer>
    </div>
  );
};
