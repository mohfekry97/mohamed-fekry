
import React, { useState, useMemo } from 'react';
import { 
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis 
} from 'recharts';
import { DEPARTMENTS } from '../constants';
import { AuditSession } from '../types';
import { RiskHeatmap } from './RiskHeatmap';

interface DashboardProps {
  sessions: AuditSession[];
}

const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e'];
const CATEGORY_COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#fb923c', '#0ea5e9'];

export const Dashboard: React.FC<DashboardProps> = ({ sessions }) => {
  const [selectedDept, setSelectedDept] = useState<string>('الكل');

  const activeRisks = useMemo(() => {
    const filtered = selectedDept === 'الكل' ? sessions : sessions.filter(s => s.department === selectedDept);
    return filtered.flatMap(s => s.risks);
  }, [selectedDept, sessions]);

  const severityStats = useMemo(() => {
    const critical = activeRisks.filter(r => (r.impact * r.likelihood) >= 15).length;
    const high = activeRisks.filter(r => (r.impact * r.likelihood) >= 10 && (r.impact * r.likelihood) < 15).length;
    const medium = activeRisks.filter(r => (r.impact * r.likelihood) >= 5 && (r.impact * r.likelihood) < 10).length;
    const low = activeRisks.filter(r => (r.impact * r.likelihood) < 5).length;
    return [
      { name: 'حرج جداً', value: critical },
      { name: 'مرتفع', value: high },
      { name: 'متوسط', value: medium },
      { name: 'منخفض', value: low }
    ].filter(s => s.value > 0);
  }, [activeRisks]);

  const categoryStats = useMemo(() => {
    const counts: Record<string, number> = {};
    activeRisks.forEach(r => { counts[r.category] = (counts[r.category] || 0) + 1; });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [activeRisks]);

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between transition-colors">
        <h3 className="text-sm font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest">تصفية البيانات</h3>
        <select 
          className="p-3 bg-slate-50 dark:bg-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-2xl text-xs font-bold w-full md:w-64 outline-none"
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
        >
          <option value="الكل">جميع الأقسام</option>
          {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Severity Pie Chart */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm h-[350px] transition-colors">
          <h4 className="text-xs font-black text-slate-500 mb-6 flex items-center gap-2">
            <span className="w-2 h-2 bg-indigo-500 rounded-full"></span> مستويات الخطورة
          </h4>
          <ResponsiveContainer width="100%" height="80%">
            <PieChart>
              <Pie data={severityStats} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                {severityStats.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }}
                itemStyle={{ color: '#fff', fontSize: '10px', fontWeight: 'bold' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Heatmap (New Addition) */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm h-[350px] transition-colors overflow-hidden">
          <RiskHeatmap risks={activeRisks} />
        </div>

        {/* Category Bar Chart */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm h-[350px] transition-colors">
          <h4 className="text-xs font-black text-slate-500 mb-6 flex items-center gap-2">
            <span className="w-2 h-2 bg-pink-500 rounded-full"></span> تصنيف الفئات
          </h4>
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={categoryStats} layout="vertical">
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={70} tick={{ fontSize: 9, fontWeight: 'bold', fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={15}>
                {categoryStats.map((_, index) => <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
