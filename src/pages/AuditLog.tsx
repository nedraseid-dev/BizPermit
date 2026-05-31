import React, { useState } from 'react';
import { History, Search, Filter, Download, Database, ShieldAlert, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { AUDIT_LOGS } from '../data/mockData';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';

export default function AuditLog() {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All Activities');

  const filtered = AUDIT_LOGS.filter(log => {
    const matchesSearch =
      log.action.toLowerCase().includes(search.toLowerCase()) ||
      log.user.toLowerCase().includes(search.toLowerCase()) ||
      log.target.toLowerCase().includes(search.toLowerCase());
    return matchesSearch;
  });

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'SUCCESS':
        return <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-emerald-200 gap-1"><CheckCircle size={10} /> Success</Badge>;
      case 'ALERT':
        return <Badge className="bg-rose-50 text-rose-700 hover:bg-rose-50 border-rose-200 gap-1"><ShieldAlert size={10} /> Alert</Badge>;
      default:
        return <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-50 border-blue-200 gap-1"><Database size={10} /> System</Badge>;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{t('audit')}</h1>
          <p className="text-slate-500 font-medium">Immutable system activity and relational change history.</p>
        </div>
        <Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg cursor-pointer gap-2">
          <Download size={16} /> Export Logs
        </Button>
      </div>

      {/* Search & Filter */}
      <Card className="rounded-[32px]">
        <CardContent className="p-4 flex flex-col lg:flex-row gap-4 items-center">
          <div className="flex-1 relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 z-10" size={18} />
            <Input
              type="text"
              placeholder="Search by User, Target or Reference #..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 rounded-2xl bg-slate-50 border-slate-100 font-medium text-slate-600"
            />
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="bg-slate-50 border border-slate-100 rounded-xl px-6 py-2.5 text-xs font-black text-slate-600 uppercase tracking-widest outline-none cursor-pointer"
            >
              <option>All Activities</option>
              <option>Security Events</option>
              <option>License Changes</option>
              <option>System Admin</option>
            </select>
            <Button variant="outline" size="icon" className="rounded-xl cursor-pointer">
              <Filter size={18} />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="rounded-[40px] overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/50 hover:bg-slate-50/50">
              <TableHead className="py-6 px-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Event Type</TableHead>
              <TableHead className="py-6 px-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Actor</TableHead>
              <TableHead className="py-6 px-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Target Reference</TableHead>
              <TableHead className="py-6 px-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</TableHead>
              <TableHead className="py-6 px-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Timestamp</TableHead>
              <TableHead className="py-6 px-8 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Access</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((log, i) => (
              <motion.tr
                key={log.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className="group hover:bg-slate-50/50 transition-colors border-b border-slate-50"
              >
                <TableCell className="py-5 px-8">
                  <span className="text-sm font-bold text-slate-900">{log.action}</span>
                </TableCell>
                <TableCell className="py-5 px-8">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center font-bold text-[10px] text-slate-500 border border-slate-200">
                      {log.user.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-slate-600">{log.user}</span>
                  </div>
                </TableCell>
                <TableCell className="py-5 px-8">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{log.target}</span>
                </TableCell>
                <TableCell className="py-5 px-8">
                  {getTypeBadge(log.type)}
                </TableCell>
                <TableCell className="py-5 px-8">
                  <span className="text-xs font-bold text-slate-500">{log.timestamp}</span>
                </TableCell>
                <TableCell className="py-5 px-8 text-right">
                  <Button variant="ghost" size="icon" className="text-slate-300 hover:text-blue-600 cursor-pointer">
                    <History size={18} />
                  </Button>
                </TableCell>
              </motion.tr>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-16 text-slate-400 font-medium">
                  No results found for "{search}"
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}