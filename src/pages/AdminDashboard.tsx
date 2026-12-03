import React from 'react';
import {
  FileCheck,
  Clock,
  Hourglass,
  AlertCircle,
  FileText,
  Plus,
  BarChart2,
  ArrowUpRight,
  Building2,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAppData } from '../contexts/AppDataContext';
import { calculatePermitKPIs } from '../lib/permitLogic';
import { REVENUE_DATA, PERMIT_DISTRIBUTION, EXPIRY_TIMELINE } from '../data/mockData';

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
  onSelectBusiness?: (id: string) => void;
  onSelectPermit?: (id: string) => void;
}

export default function AdminDashboard({
  onNavigate,
  onSelectBusiness,
  onSelectPermit,
}: AdminDashboardProps) {
  const { t } = useLanguage();
  const { permits, businesses, auditLogs } = useAppData();

  const kpiStats = calculatePermitKPIs(permits);

  const kpis = [
    {
      label: t('totalActive'),
      value: String(kpiStats.totalActive),
      sub: `${kpiStats.complianceRate}% Compliance Rate`,
      icon: FileCheck,
      accent: '#16A34A',
      action: () => onNavigate('permits'),
    },
    {
      label: t('expiringSoon'),
      value: String(kpiStats.expiringSoon),
      sub: '30-Day Renewal Window',
      icon: Clock,
      accent: '#D97706',
      action: () => onNavigate('permits'),
    },
    {
      label: t('pendingApproval'),
      value: String(kpiStats.pendingApproval),
      sub: 'Awaiting Officer Review',
      icon: Hourglass,
      accent: '#1D1612',
      action: () => onNavigate('permits'),
    },
    {
      label: t('overdue'),
      value: String(kpiStats.overdueOrRevoked),
      sub: 'Expired or Revoked',
      icon: AlertCircle,
      accent: '#DC2626',
      action: () => onNavigate('permits'),
    },
  ];

  const maxRev = Math.max(...REVENUE_DATA.map((d) => d.revenue), 1);
  const maxExp = Math.max(...EXPIRY_TIMELINE.map((d) => d.count), 1);

  return (
    <div className="space-y-8 pb-12">
      {/* Top Executive Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2DBD0]">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#6E6258] mb-1">
            <span>Addis Ababa City Administration</span>
            <span aria-hidden="true">·</span>
            <span>Bole Sub-City Woreda 03</span>
          </div>
          <h1 className="text-3xl font-display font-light text-[#1D1612] tracking-tight">
            {t('welcome')}, Lidya Girma
          </h1>
          <p className="text-xs text-[#6E6258] mt-1">{t('districtOverview')}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('businesses')}
            className="px-4 py-2.5 bg-[#FAF8F4] border border-[#D5CEC2] hover:border-[#1D1612] text-xs font-medium text-[#1D1612] flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Building2 size={14} />
            <span>{t('registerBusiness')}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('permits')}
            className="px-4 py-2.5 bg-[#E0522D] hover:bg-[#C84320] text-white text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus size={14} />
            <span>{t('issuePermit')}</span>
          </button>
        </div>
      </div>

      {/* 4-Column KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <button
            key={kpi.label}
            type="button"
            onClick={kpi.action}
            className="bg-[#FAF8F4] border border-[#D5CEC2] hover:border-[#1D1612] p-6 text-left transition-colors cursor-pointer group"
          >
            <div className="flex items-center justify-between text-xs text-[#6E6258] mb-4">
              <span>{kpi.label}</span>
              <kpi.icon size={16} style={{ color: kpi.accent }} />
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-display font-semibold text-[#1D1612] font-mono tabular-nums">
                {kpi.value}
              </span>
              <span className="text-[11px] text-[#6E6258] group-hover:text-[#1D1612] transition-colors">
                {kpi.sub}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Charts Layer 1: Issuance Trend & Sector Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Monthly Permit Issuance Trend (SVG Area & Line) */}
        <div className="lg:col-span-7 bg-[#FAF8F4] border border-[#D5CEC2] p-6 sm:p-8 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-[#E2DBD0]">
            <div>
              <h2 className="text-base font-display font-semibold text-[#1D1612]">
                {t('permitIssuancesChart')}
              </h2>
              <p className="text-xs text-[#6E6258] mt-0.5">
                Monthly license deployments & tariff collections across 11 sub-cities
              </p>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#574C44] shrink-0 whitespace-nowrap">
              <span>Issued Licenses</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#16A34A]">+18.4% YoY</span>
            </div>
          </div>

          <div className="pt-6">
            <svg
              viewBox="0 0 560 210"
              className="w-full h-52 overflow-visible"
              role="img"
              aria-label="Monthly permit issuances chart"
            >
              <defs>
                <linearGradient id="dashIssuanceFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E0522D" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#E0522D" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {[0, 0.25, 0.5, 0.75, 1].map((tStep, idx) => {
                const y = 20 + tStep * 150;
                return (
                  <line
                    key={idx}
                    x1={32}
                    y1={y}
                    x2={540}
                    y2={y}
                    stroke="#E2DBD0"
                    strokeDasharray="2 3"
                  />
                );
              })}

              {(() => {
                const pts = REVENUE_DATA.map((d, i) => {
                  const x = 45 + (i * 480) / Math.max(REVENUE_DATA.length - 1, 1);
                  const y = 170 - (d.revenue / maxRev) * 140;
                  return { x, y, ...d };
                });
                const linePath = pts
                  .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
                  .join(' ');
                const areaPath = `${linePath} L ${pts[pts.length - 1].x} 170 L ${pts[0].x} 170 Z`;

                return (
                  <>
                    <path d={areaPath} fill="url(#dashIssuanceFill)" />
                    <path
                      d={linePath}
                      fill="none"
                      stroke="#E0522D"
                      strokeWidth="2.2"
                    />
                    {pts.map((p) => (
                      <g key={p.month}>
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r="3.5"
                          fill="#FAF8F4"
                          stroke="#1D1612"
                          strokeWidth="2"
                        />
                        <text
                          x={p.x}
                          y={p.y - 10}
                          textAnchor="middle"
                          className="font-mono text-[10px] fill-[#1D1612]"
                        >
                          {p.revenue}
                        </text>
                        <text
                          x={p.x}
                          y={192}
                          textAnchor="middle"
                          className="font-mono text-[10px] fill-[#6E6258]"
                        >
                          {p.month}
                        </text>
                      </g>
                    ))}
                  </>
                );
              })()}
            </svg>
          </div>
        </div>

        {/* Sector Distribution Breakdown */}
        <div className="lg:col-span-5 bg-[#FAF8F4] border border-[#D5CEC2] p-6 sm:p-8 flex flex-col justify-between">
          <div className="pb-6 border-b border-[#E2DBD0]">
            <h2 className="text-base font-display font-semibold text-[#1D1612]">
              {t('sectorTitle')}
            </h2>
            <p className="text-xs text-[#6E6258] mt-0.5">
              Registered commercial entities by primary industry classification
            </p>
          </div>

          <div className="space-y-4 py-6">
            {PERMIT_DISTRIBUTION.map((sector, idx) => (
              <div key={sector.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#1D1612]">
                    0{idx + 1}. {sector.name}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#1D1612] tabular-nums">
                    {sector.value}%
                  </span>
                </div>
                <div className="h-2 bg-[#EFECE4] overflow-hidden">
                  <div
                    className={idx === 0 ? 'h-full bg-[#E0522D]' : 'h-full bg-[#1D1612]'}
                    style={{ width: `${sector.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E2DBD0] flex items-center justify-between text-xs text-[#6E6258]">
            <span>Total Registered Businesses: {businesses.length}</span>
            <button
              type="button"
              onClick={() => onNavigate('reports')}
              className="text-[#1D1612] font-medium hover:text-[#E0522D] transition-colors cursor-pointer"
            >
              Full Analytics →
            </button>
          </div>
        </div>
      </div>

      {/* Layer 2: Live Permit Ledger & Recent Relational Audit Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Live Operational Permits Table */}
        <div className="lg:col-span-7 bg-[#FAF8F4] border border-[#D5CEC2] p-6 sm:p-8">
          <div className="flex items-center justify-between pb-5 border-b border-[#E2DBD0]">
            <div>
              <h2 className="text-base font-display font-semibold text-[#1D1612]">
                Recent Operational Licenses
              </h2>
              <p className="text-xs text-[#6E6258] mt-0.5">
                Click any permit record to inspect its bilingual certificate or log an inspection
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('permits')}
              className="text-xs font-medium text-[#1D1612] hover:text-[#E0522D] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('viewAll')} →
            </button>
          </div>

          <div className="overflow-x-auto pt-3">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2DBD0] text-[10px] font-mono text-[#7D7065] uppercase">
                  <th className="py-2.5 pr-3">Permit ID</th>
                  <th className="py-2.5 px-3">Business Entity</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Expiry</th>
                  <th className="py-2.5 pl-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE4] text-xs">
                {permits.slice(0, 6).map((p) => (
                  <tr
                    key={p.id}
                    onClick={() =>
                      onSelectPermit ? onSelectPermit(p.id) : onNavigate('permits')
                    }
                    className="hover:bg-white transition-colors cursor-pointer"
                  >
                    <td className="py-3 pr-3 font-mono text-[#E0522D] font-medium tabular-nums">
                      {p.permitNumber}
                    </td>
                    <td className="py-3 px-3 font-medium text-[#1D1612]">
                      {p.businessName}
                    </td>
                    <td className="py-3 px-3 text-[#6E6258]">{p.type}</td>
                    <td className="py-3 px-3 font-mono text-[#574C44] tabular-nums">
                      {p.expiryDate}
                    </td>
                    <td className="py-3 pl-3 text-right font-mono">
                      <span
                        className={
                          p.status === 'Active'
                            ? 'text-[#16A34A] font-semibold'
                            : p.status === 'Pending'
                            ? 'text-[#D97706] font-semibold'
                            : 'text-[#DC2626] font-semibold'
                        }
                      >
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Expiry Timeline & Recent Audit Feed */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Weekly Expiry Bar Strip */}
          <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#E2DBD0]">
              <h2 className="text-sm font-display font-semibold text-[#1D1612]">
                {t('expiryTimeline')}
              </h2>
              <span className="font-mono text-[11px] text-[#6E6258]">90-Day Window</span>
            </div>
            <div className="grid grid-cols-4 gap-3 items-end h-28 pt-4">
              {EXPIRY_TIMELINE.map((item) => {
                const hPct = Math.round((item.count / maxExp) * 100);
                return (
                  <div
                    key={item.day}
                    className="flex flex-col items-center justify-end h-full gap-1.5"
                  >
                    <span className="font-mono text-[10px] text-[#1D1612] tabular-nums">
                      {item.count}
                    </span>
                    <div className="w-full bg-[#EFECE4] h-16 flex items-end">
                      <div
                        className="w-full bg-[#1D1612] hover:bg-[#E0522D] transition-colors"
                        style={{ height: `${hPct}%` }}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-[#7D7065]">
                      {item.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Audit Activity */}
          <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-6 flex-1">
            <div className="flex items-center justify-between pb-4 border-b border-[#E2DBD0]">
              <h2 className="text-sm font-display font-semibold text-[#1D1612]">
                {t('recentActivity')}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('audit')}
                className="text-xs font-medium text-[#1D1612] hover:text-[#E0522D] transition-colors cursor-pointer"
              >
                {t('viewAll')} →
              </button>
            </div>
            <div className="divide-y divide-[#EFECE4] pt-2">
              {auditLogs.slice(0, 4).map((log) => (
                <div
                  key={log.id}
                  onClick={() => onNavigate('audit')}
                  className="py-3 flex items-center justify-between gap-3 cursor-pointer hover:bg-white px-2 -mx-2 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-mono font-semibold text-[#1D1612] truncate">
                      {log.action}
                    </p>
                    <p className="text-[11px] text-[#6E6258] truncate">
                      {log.user} · {log.target}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-[#8C7F73] shrink-0">
                    {log.timestamp}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3 Quick Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            num: '01',
            title: t('registerBusiness'),
            desc: 'Enroll a commercial entity with 10-digit Federal TIN and Woreda address.',
            icon: Building2,
            onClick: () => onNavigate('businesses'),
          },
          {
            num: '02',
            title: t('issuePermit'),
            desc: 'Generate a cryptographically signed operational license and QR payload.',
            icon: FileText,
            onClick: () => onNavigate('permits'),
          },
          {
            num: '03',
            title: t('generateReport'),
            desc: 'Export municipal revenue collections and sub-city compliance metrics.',
            icon: BarChart2,
            onClick: () => onNavigate('reports'),
          },
        ].map((action) => (
          <button
            key={action.num}
            type="button"
            onClick={action.onClick}
            className="bg-[#FAF8F4] border border-[#D5CEC2] hover:border-[#1D1612] p-6 text-left flex flex-col justify-between gap-4 transition-colors cursor-pointer group"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#E0522D]">{action.num}.</span>
              <ArrowUpRight
                size={16}
                className="text-[#6E6258] group-hover:text-[#1D1612] transition-colors"
              />
            </div>
            <div>
              <h3 className="text-base font-display font-semibold text-[#1D1612]">
                {action.title}
              </h3>
              <p className="text-xs text-[#6E6258] mt-1 leading-relaxed">
                {action.desc}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}