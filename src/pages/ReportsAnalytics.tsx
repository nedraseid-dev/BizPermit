import React, { useState } from 'react';
import { Download, TrendingUp, FileText, BarChart3 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import {
  REVENUE_DATA,
  REVENUE_WEEKLY,
  REVENUE_DAILY,
  REVENUE_ANNUAL,
  PERMIT_DISTRIBUTION,
  EXPIRY_TIMELINE,
} from '../data/mockData';

export default function ReportsAnalytics() {
  const { t } = useLanguage();
  const [timeframe, setTimeframe] = useState<
    'Daily' | 'Weekly' | 'Monthly' | 'Annual'
  >('Monthly');
  const [exportBanner, setExportBanner] = useState('');

  const chartData =
    timeframe === 'Daily'
      ? REVENUE_DAILY
      : timeframe === 'Weekly'
      ? REVENUE_WEEKLY
      : timeframe === 'Annual'
      ? REVENUE_ANNUAL
      : REVENUE_DATA;

  const maxRev = Math.max(...chartData.map((d) => d.revenue), 1);
  const maxExp = Math.max(...EXPIRY_TIMELINE.map((d) => d.count), 1);

  const handleExportReport = () => {
    const csv = [
      'Period,Revenue_ETB',
      ...chartData.map((r) => `${r.month},${r.revenue}`),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aaca-revenue-report-${timeframe.toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setExportBanner(`Exported ${timeframe} Municipal Revenue & Compliance CSV.`);
    setTimeout(() => setExportBanner(''), 3500);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E2DBD0]">
        <div>
          <h1 className="text-3xl font-display font-light text-[#1D1612] tracking-tight">
            {t('reports')}
          </h1>
          <p className="text-xs text-[#6E6258] mt-1">
            Sub-city licensing velocity, tariff settlement flows, and sector compliance telemetry
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-[#FAF8F4] border border-[#D5CEC2] p-1 flex gap-1">
            {(['Daily', 'Weekly', 'Monthly', 'Annual'] as const).map((range) => (
              <button
                key={range}
                type="button"
                onClick={() => setTimeframe(range)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  timeframe === range
                    ? 'bg-[#1D1612] text-white font-semibold'
                    : 'text-[#6E6258] hover:text-[#1D1612]'
                }`}
              >
                {range}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportReport}
            className="px-4 py-2.5 bg-[#E0522D] hover:bg-[#C84320] text-white text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download size={14} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {exportBanner && (
        <div
          role="status"
          className="p-3 bg-[#F0FDF4] border border-[#BBF7D0] text-xs text-[#16A34A]"
        >
          {exportBanner}
        </div>
      )}

      {/* Top 2-Column Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Municipal Revenue Flow Chart */}
        <div className="lg:col-span-7 bg-[#FAF8F4] border border-[#D5CEC2] p-6 sm:p-8 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-5 border-b border-[#E2DBD0]">
            <div>
              <h2 className="text-base font-display font-semibold text-[#1D1612]">
                Municipal Tariff & Licensing Flow ({timeframe})
              </h2>
              <p className="text-xs text-[#6E6258] mt-0.5">
                Cleared electronic settlements in ETB (thousands)
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-[#16A34A] flex items-center gap-1">
              <TrendingUp size={14} />
              <span>+18.4%</span>
            </span>
          </div>

          <div className="pt-6">
            <svg
              viewBox="0 0 560 220"
              className="w-full h-56 overflow-visible"
              role="img"
              aria-label={`Municipal revenue flow chart for ${timeframe}`}
            >
              <defs>
                <linearGradient id="reportAreaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1D1612" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#1D1612" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {[0, 0.25, 0.5, 0.75, 1].map((step, i) => {
                const y = 20 + step * 155;
                return (
                  <line
                    key={i}
                    x1={30}
                    y1={y}
                    x2={540}
                    y2={y}
                    stroke="#E2DBD0"
                    strokeDasharray="2 3"
                  />
                );
              })}

              {(() => {
                const pts = chartData.map((d, i) => {
                  const x = 45 + (i * 480) / Math.max(chartData.length - 1, 1);
                  const y = 175 - (d.revenue / maxRev) * 145;
                  return { x, y, ...d };
                });
                const linePath = pts
                  .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
                  .join(' ');
                const areaPath = `${linePath} L ${pts[pts.length - 1].x} 175 L ${pts[0].x} 175 Z`;

                return (
                  <>
                    <path d={areaPath} fill="url(#reportAreaFill)" />
                    <path
                      d={linePath}
                      fill="none"
                      stroke="#1D1612"
                      strokeWidth="2.2"
                    />
                    {pts.map((p) => (
                      <g key={p.month}>
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r="4"
                          fill="#E0522D"
                          stroke="#FAF8F4"
                          strokeWidth="1.5"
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
                          y={198}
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

        {/* Category Saturation Breakdown */}
        <div className="lg:col-span-5 bg-[#FAF8F4] border border-[#D5CEC2] p-6 sm:p-8 flex flex-col justify-between">
          <div className="pb-5 border-b border-[#E2DBD0]">
            <h2 className="text-base font-display font-semibold text-[#1D1612]">
              Sector Licensing Share
            </h2>
            <p className="text-xs text-[#6E6258] mt-0.5">
              Proportional distribution of active operational licenses
            </p>
          </div>

          <div className="space-y-4 py-6">
            {PERMIT_DISTRIBUTION.map((entry, index) => (
              <div key={entry.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#1D1612]">
                    0{index + 1}. {entry.name}
                  </span>
                  <span className="font-mono font-semibold text-[#1D1612] tabular-nums">
                    {entry.value}%
                  </span>
                </div>
                <div className="h-2 bg-[#EFECE4]">
                  <div
                    className={
                      index === 0 ? 'h-full bg-[#E0522D]' : 'h-full bg-[#1D1612]'
                    }
                    style={{ width: `${entry.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E2DBD0] flex items-center justify-between text-xs text-[#6E6258]">
            <span>Total Active Benchmark</span>
            <span className="font-mono font-semibold text-[#1D1612] tabular-nums">
              2,847 Licenses
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Row: KPI Cards + Weekly Renewal Velocity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-4 grid grid-cols-1 gap-4">
          {[
            {
              label: 'New Dossier Applications',
              value: '142',
              change: '+12% MoM',
              icon: FileText,
            },
            {
              label: 'On-Time Renewal Velocity',
              value: '94.2%',
              change: '+5.1% YoY',
              icon: TrendingUp,
            },
            {
              label: 'Median Issuance Turnaround',
              value: '18 mins',
              change: '-14 Days vs Paper',
              icon: BarChart3,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-[#FAF8F4] border border-[#D5CEC2] p-5 flex items-center justify-between"
            >
              <div>
                <p className="text-xs text-[#6E6258]">{stat.label}</p>
                <p className="text-2xl font-display font-semibold text-[#1D1612] font-mono tabular-nums mt-1">
                  {stat.value}
                </p>
              </div>
              <div className="text-right">
                <stat.icon size={16} className="text-[#E0522D] ml-auto mb-1" />
                <span className="font-mono text-[11px] text-[#16A34A]">
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-8 bg-[#FAF8F4] border border-[#D5CEC2] p-6 sm:p-8 flex flex-col justify-between">
          <div className="pb-5 border-b border-[#E2DBD0] flex items-center justify-between">
            <div>
              <h2 className="text-base font-display font-semibold text-[#1D1612]">
                Daily Renewal & Inspection Volume
              </h2>
              <p className="text-xs text-[#6E6258] mt-0.5">
                Completed permit evaluations by day of week
              </p>
            </div>
            <span className="font-mono text-xs text-[#6E6258]">Bole District</span>
          </div>

          <div className="grid grid-cols-7 gap-4 items-end h-44 pt-6">
            {EXPIRY_TIMELINE.map((item) => {
              const pct = Math.round((item.count / maxExp) * 100);
              return (
                <div
                  key={item.day}
                  className="flex flex-col items-center justify-end h-full gap-2"
                >
                  <span className="font-mono text-xs font-semibold text-[#1D1612] tabular-nums">
                    {item.count}
                  </span>
                  <div className="w-full bg-[#EFECE4] h-28 flex items-end">
                    <div
                      className="w-full bg-[#1D1612] hover:bg-[#E0522D] transition-colors"
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs text-[#6E6258]">
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}