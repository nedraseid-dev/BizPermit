import React from 'react';
import { 
  FileCheck, Clock, Hourglass, AlertCircle, TrendingUp, FileText, Plus, BarChart2
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, BarChart, Bar 
} from 'recharts';
import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { REVENUE_DATA, PERMIT_DISTRIBUTION, EXPIRY_TIMELINE, AUDIT_LOGS } from '../data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

export default function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const { t } = useLanguage();

  const kpis = [
    { label: t('totalActive'), value: '2,847', trend: '+12%', icon: FileCheck, color: 'emerald' },
    { label: t('expiringSoon'), value: '143', trend: '+5%', icon: Clock, color: 'amber' },
    { label: t('pendingApproval'), value: '38', trend: '-2%', icon: Hourglass, color: 'blue' },
    { label: t('overdue'), value: '67', trend: '+8%', icon: AlertCircle, color: 'rose' },
  ];

  const sectorColors = ['#1D4ED8', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#6366F1'];

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{t('welcome')}, Lidya</h1>
        <p className="text-slate-500 font-medium">{t('districtOverview')}</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className={`border-l-4 hover:shadow-xl transition-all ${
              kpi.color === 'emerald' ? 'border-l-emerald-500' :
              kpi.color === 'amber' ? 'border-l-amber-500' :
              kpi.color === 'blue' ? 'border-l-blue-500' : 'border-l-rose-500'
            }`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    kpi.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' :
                    kpi.color === 'amber' ? 'bg-amber-50 text-amber-600' :
                    kpi.color === 'blue' ? 'bg-blue-50 text-blue-600' : 'bg-rose-50 text-rose-600'
                  }`}>
                    <kpi.icon size={20} />
                  </div>
                  <Badge variant={kpi.trend.startsWith('+') ? 'default' : 'destructive'}
                    className={`text-[10px] font-black ${kpi.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-50' : 'bg-rose-50 text-rose-600 hover:bg-rose-50'}`}
                  >
                    <TrendingUp size={10} className={`mr-1 ${kpi.trend.startsWith('-') ? 'rotate-180' : ''}`} />
                    {kpi.trend}
                  </Badge>
                </div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-2">{kpi.label}</p>
                <h3 className="text-3xl font-black text-slate-900">{kpi.value}</h3>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Layer 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <Card className="lg:col-span-3 rounded-[32px]">
          <CardHeader className="p-8 pb-0">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl font-bold text-slate-900">{t('permitIssuancesChart')}</CardTitle>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-600" />
                  <span className="text-[10px] font-black text-slate-400 uppercase">{t('issued')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-black text-slate-400 uppercase">{t('renewed')}</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={REVENUE_DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} />
                  <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px', fontWeight: '700' }} />
                  <Line type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={4} dot={false} activeDot={{ r: 6, strokeWidth: 0 }} />
                  <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={4} dot={false} strokeDasharray="5 5" opacity={0.5} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 rounded-[32px]">
          <CardHeader className="p-8 pb-0">
            <CardTitle className="text-xl font-bold text-slate-900">{t('sectorTitle')}</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={PERMIT_DISTRIBUTION} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {PERMIT_DISTRIBUTION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={sectorColors[index % sectorColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              {PERMIT_DISTRIBUTION.slice(0, 4).map((entry, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: sectorColors[i] }} />
                  <span className="text-xs font-bold text-slate-600">{entry.name}</span>
                  <span className="text-[10px] font-black ml-auto">{entry.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Layer 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="rounded-[32px]">
          <CardHeader className="p-8 pb-0">
            <CardTitle className="text-xl font-bold text-slate-900">{t('expiryTimeline')}</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="h-[300px] w-full">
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
          </CardContent>
        </Card>

        <Card className="rounded-[32px] flex flex-col">
          <CardHeader className="p-8 pb-0">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl font-bold text-slate-900">{t('recentActivity')}</CardTitle>
              <Button variant="link" onClick={() => onNavigate('audit')} className="text-xs font-black text-blue-600 uppercase tracking-widest p-0 h-auto cursor-pointer">
                {t('viewAll')}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-8 flex-1">
            <div className="space-y-4">
              {AUDIT_LOGS.map((log, i) => (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer group"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs ${
                    log.type === 'SUCCESS' ? 'bg-emerald-50 text-emerald-600' :
                    log.type === 'ALERT' ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {log.action.split('_')[0].charAt(0)}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{log.action}</p>
                    <p className="text-xs font-medium text-slate-400">{log.user} • {log.target}</p>
                  </div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{log.timestamp}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <QuickActionCard title={t('registerBusiness')} icon={Plus} color="blue" onClick={() => onNavigate('businesses')} />
        <QuickActionCard title={t('issuePermit')} icon={FileText} color="indigo" onClick={() => onNavigate('permits')} />
        <QuickActionCard title={t('generateReport')} icon={BarChart2} color="teal" onClick={() => onNavigate('reports')} />
      </div>
    </div>
  );
}

function QuickActionCard({ title, icon: Icon, color, onClick }: { title: string; icon: any; color: string; onClick: () => void }) {
  const { t } = useLanguage();
  return (
    <Card onClick={onClick} className="group hover:shadow-xl hover:-translate-y-1 hover:border-blue-200 transition-all cursor-pointer overflow-hidden relative rounded-[32px]">
      <CardContent className="p-8">
        <div className={`absolute top-0 right-0 w-32 h-32 opacity-[0.03] -mr-16 -mt-16 rounded-full bg-${color}-600 group-hover:scale-150 transition-transform duration-500`} />
        <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center transition-all ${
          color === 'blue' ? 'bg-blue-50 text-blue-600' :
          color === 'indigo' ? 'bg-indigo-50 text-indigo-600' : 'bg-teal-50 text-teal-600'
        }`}>
          <Icon size={28} />
        </div>
        <h4 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{title}</h4>
        <p className="text-sm font-medium text-slate-400 mt-2">{t('quickActionDesc')}</p>
      </CardContent>
    </Card>
  );
}