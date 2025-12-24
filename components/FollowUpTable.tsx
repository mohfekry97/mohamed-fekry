
import React, { useState } from 'react';
import { AuditSession, RiskItem } from '../types';

interface FollowUpTableProps {
  sessions: AuditSession[];
  setSessions: React.Dispatch<React.SetStateAction<AuditSession[]>>;
}

export const FollowUpTable: React.FC<FollowUpTableProps> = ({ sessions, setSessions }) => {
  const [editingId, setEditingId] = useState<string | null>(null);

  const updateImplementation = (sessionId: string, riskId: string, updates: Partial<RiskItem>) => {
    setSessions(prev => prev.map(s => {
      if (s.id !== sessionId) return s;
      return {
        ...s,
        risks: s.risks.map(r => r.id === riskId ? { ...r, ...updates } : r)
      };
    }));
  };

  const allFollowUpRisks = sessions.flatMap(s => 
    s.risks.map(r => ({ ...r, sessionId: s.id, sessionDate: s.auditDate }))
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900">متابعة تنفيذ التوصيات</h2>
        <p className="text-slate-500 text-sm">مراقبة تقدم الإجراءات التصحيحية وضمان غلق الفجوات الرقابية.</p>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-right text-xs">
          <thead className="bg-slate-50 text-slate-400 font-black uppercase border-b border-slate-100">
            <tr>
              <th className="px-6 py-4">الخطر المرصود</th>
              <th className="px-6 py-4">القسم/التاريخ</th>
              <th className="px-6 py-4">الإجراء المقترح</th>
              <th className="px-6 py-4">تاريخ الاستحقاق</th>
              <th className="px-6 py-4 text-center">نسبة الإنجاز</th>
              <th className="px-6 py-4 text-center">الحالة</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {allFollowUpRisks.map((risk) => (
              <tr key={risk.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-bold text-slate-800">{risk.title}</p>
                  <span className="text-[9px] bg-indigo-50 text-indigo-500 px-1 rounded">{risk.category}</span>
                </td>
                <td className="px-6 py-4">
                  <p className="font-bold text-slate-600">{risk.department}</p>
                  <p className="text-[10px] text-slate-400">{risk.sessionDate}</p>
                </td>
                <td className="px-6 py-4">
                  <textarea 
                    className="w-full p-1 border rounded text-[10px] outline-none focus:ring-1 focus:ring-indigo-300 resize-none"
                    placeholder="اكتب الإجراء التصحيحي..."
                    value={risk.recommendation || ''}
                    onChange={(e) => updateImplementation(risk.sessionId, risk.id, { recommendation: e.target.value })}
                  />
                </td>
                <td className="px-6 py-4">
                  <input 
                    type="date"
                    className="p-1 border rounded text-[10px] outline-none"
                    value={risk.implementationDeadline || ''}
                    onChange={(e) => updateImplementation(risk.sessionId, risk.id, { implementationDeadline: e.target.value })}
                  />
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex flex-col items-center gap-1">
                    <input 
                      type="range" min="0" max="100" step="5"
                      className="w-20"
                      value={risk.completionPercentage || 0}
                      onChange={(e) => updateImplementation(risk.sessionId, risk.id, { completionPercentage: Number(e.target.value) })}
                    />
                    <span className="font-black text-indigo-600">{risk.completionPercentage || 0}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-3 py-1 rounded-full font-black text-[9px] ${
                    (risk.completionPercentage || 0) === 100 ? 'bg-green-100 text-green-700' :
                    (risk.completionPercentage || 0) > 0 ? 'bg-amber-100 text-amber-700' :
                    'bg-slate-100 text-slate-500'
                  }`}>
                    {(risk.completionPercentage || 0) === 100 ? 'تم التنفيذ' : 
                     (risk.completionPercentage || 0) > 0 ? 'جاري العمل' : 'معلق'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {allFollowUpRisks.length === 0 && (
          <div className="p-20 text-center text-slate-300 italic">لا توجد توصيات للمتابعة حالياً.</div>
        )}
      </div>
    </div>
  );
};
