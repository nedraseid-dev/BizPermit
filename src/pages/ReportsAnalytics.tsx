import React, { useState } from 'react';
import { BarChart3, Download, Filter, TrendingUp, DollarSign, FileText, PieChart as PieChartIcon } from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { REVENUE_DATA, REVENUE_WEEKLY, REVENUE_DAILY, REVENUE_ANNUAL, PERMIT_DISTRIBUTION, EXPIRY_TIMELINE } from '../data/mockData';

export default function ReportsAnalytics() {
  const { t } = useLanguage();
  const [timeframe, setTimeframe] = useState('Monthly');

  const getChartData = () => {
    switch (timeframe) {
      case 'Daily': return REVENUE_DAILY;
      case 'Weekly': return REVENUE_WEEKLY;
      case 'Annual': return REVENUE_ANNUAL;
      case 'Monthly':
      default: return REVENUE_DATA;
    }
  };

  const getXAxisKey = () => {
    if (timeframe === 'Annual') return 'month'; // In mock data it's month even for years
    return 'month';
  };

  const sectorColors = ['#1D4ED8', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#6366F1'];

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{t('reports')}</h1>
          <p className="text-slate-500 font-medium">Strategic intelligence and forecasting metrics.</p>
        </div>
        <div className="flex gap-4">
           <div className="flex p-1 bg-white border border-slate-200 rounded-xl shadow-sm">
              {['Daily', 'Weekly', 'Monthly', 'Annual'].map((range) => (
                <button 
                  key={range} 
                  onClick={() => setTimeframe(range)}
                  className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all cursor-pointer ${
                    timeframe === range ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {range}
                </button>
              ))}
           </div>
           <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 cursor-pointer">
              <Download size={16} /> Export Intelligence
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm space-y-8">
            <div className="flex items-center justify-between">
               <h3 className="text-xl font-bold text-slate-900 uppercase tracking-tight">Municipal Revenue Flow</h3>
               <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                  <TrendingUp size={16} /> +18.4%
               </div>
            </div>
            <div className="h-[300px]">
               <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={getChartData()}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} />
                    <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                    <Area type="monotone" dataKey="revenue" stroke="#8B5CF6" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
               </ResponsiveContainer>
            </div>
         </div>

         <div className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm space-y-8 relative">
            <h3 className="text-xl font-bold text-slate-900 uppercase tracking-tight">Category Saturation</h3>
            <div className="h-[300px] flex items-center justify-center">
               <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={PERMIT_DISTRIBUTION} innerRadius={80} outerRadius={110} paddingAngle={5} dataKey="value">
                      {PERMIT_DISTRIBUTION.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={sectorColors[index % sectorColors.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
               </ResponsiveContainer>
               <div className="absolute flex flex-col items-center">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Active</span>
                  <span className="text-3xl font-black text-slate-900">2.8K</span>
               </div>
            </div>
            
            {/* Legend */}
            <div className="grid grid-cols-2 gap-y-3 gap-x-6 px-4">
               {PERMIT_DISTRIBUTION.map((entry, index) => (
                  <div key={index} className="flex items-center gap-3">
                     <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: sectorColors[index % sectorColors.length] }} />
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest truncate">{entry.name}</span>
                     <span className="text-xs font-bold text-slate-900 ml-auto">{entry.value}%</span>
                  </div>
               ))}
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
         <div className="lg:col-span-1 space-y-6">
            <ReportStat label="New Applications" value="142" change="+12%" icon={FileText} />
            <ReportStat label="Renewal Velocity" value="89%" change="+5%" icon={TrendingUp} />
            <ReportStat label="Avg. Approval Time" value="4.2 Days" change="-1 Day" icon={BarChart3} />
         </div>
         <div className="lg:col-span-3 bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 uppercase tracking-tight mb-8">Quarterly Growth Forecast</h3>
            <div className="h-[300px]">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={EXPIRY_TIMELINE}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} />
                    <Tooltip cursor={{ fill: '#f8fafc' }} />
                    <Bar dataKey="count" fill="#2563EB" radius={[6, 6, 0, 0]} />
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>
      </div>
    </div>
  );
}

function ReportStat({ label, value, change, icon: Icon }: any) {
  return (
    <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm space-y-4 group hover:shadow-xl transition-all">
       <div className="flex items-center justify-between">
          <div className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
             <Icon size={20} />
          </div>
          <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
            change.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
          }`}>
             {change}
          </span>
       </div>
       <div>
         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
         <p className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">{value}</p>
       </div>
    </div>
  );
}
