
import React, { useState, useMemo, useEffect } from 'react';
import { RiskItem, AuditSession } from '../types';
import { DEPARTMENTS, COMPREHENSIVE_RISK_LIBRARY } from '../constants';

interface RiskRegisterProps {
  sessions: AuditSession[];
  activeSession?: AuditSession;
  onSaveRisks: (department: string, date: string, risks: RiskItem[]) => void;
}

export const RiskRegister: React.FC<RiskRegisterProps> = ({ sessions, activeSession, onSaveRisks }) => {
  const getSystemCurrentDate = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const [selectedDept, setSelectedDept] = useState<string>(activeSession?.department || DEPARTMENTS[0]);
  const [auditDate, setAuditDate] = useState<string>(activeSession?.auditDate || getSystemCurrentDate());
  const [currentRisks, setCurrentRisks] = useState<RiskItem[]>(activeSession?.risks || []);
  const [showLibrary, setShowLibrary] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  
  const [newRisk, setNewRisk] = useState<Partial<RiskItem>>({
    title: '',
    department: selectedDept,
    category: 'تشغيلي',
  });

  useEffect(() => {
    if (activeSession) {
      setSelectedDept(activeSession.department);
      setAuditDate(activeSession.auditDate);
      setCurrentRisks(activeSession.risks);
    } else {
      setCurrentRisks([]);
      setAuditDate(getSystemCurrentDate());
    }
  }, [activeSession]);

  const handleManualSave = () => {
    setSaveStatus('saving');
    onSaveRisks(selectedDept, auditDate, currentRisks);
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 600);
  };

  const handleAddFromLibrary = (libRisk: Partial<RiskItem>) => {
    if (currentRisks.some(r => r.title === libRisk.title)) return;
    const risk: RiskItem = {
      id: Math.random().toString(36).substr(2, 9),
      title: libRisk.title!,
      department: selectedDept,
      category: libRisk.category || 'تشغيلي',
      impact: libRisk.impact || 1,
      likelihood: libRisk.likelihood || 1,
      status: 'Open',
      completionPercentage: 0
    };
    const updated = [risk, ...currentRisks];
    setCurrentRisks(updated);
    onSaveRisks(selectedDept, auditDate, updated);
  };

  const updateRiskValue = (id: string, field: 'impact' | 'likelihood', value: number) => {
    const updated = currentRisks.map(r => r.id === id ? { ...r, [field]: value } : r);
    setCurrentRisks(updated);
    onSaveRisks(selectedDept, auditDate, updated);
  };

  const deleteRisk = (id: string) => {
    const updated = currentRisks.filter(r => r.id !== id);
    setCurrentRisks(updated);
    onSaveRisks(selectedDept, auditDate, updated);
  };

  const filteredLibrary = useMemo(() => {
    const lib = COMPREHENSIVE_RISK_LIBRARY[selectedDept] || [];
    return lib.filter(r => r.title?.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [selectedDept, searchTerm]);

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white dark:bg-slate-900 p-4 md:p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 transition-colors">
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-start">
             <div>
                <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white">سجل المراجعة</h2>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">رصد المخاطر الميدانية - تاريخ اليوم: {auditDate}</p>
             </div>
             <button 
                onClick={handleManualSave}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all shadow-md ${
                  saveStatus === 'saved' ? 'bg-emerald-500 text-white' : 'bg-slate-900 dark:bg-indigo-600 text-white'
                }`}
             >
               {saveStatus === 'saved' ? '✅ تم الحفظ' : '💾 حفظ'}
             </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase mr-1">القسم</label>
              <select 
                className="w-full p-3 bg-slate-50 dark:bg-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-2xl font-bold text-sm outline-none transition-colors"
                value={selectedDept}
                onChange={(e) => {
                  setSelectedDept(e.target.value);
                  onSaveRisks(e.target.value, auditDate, currentRisks);
                }}
              >
                {DEPARTMENTS.map(dept => <option key={dept} value={dept}>{dept}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase mr-1">التاريخ</label>
              <input 
                type="date"
                className="w-full p-3 bg-white dark:bg-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-2xl font-bold text-sm outline-none transition-colors"
                value={auditDate}
                onChange={(e) => {
                  setAuditDate(e.target.value);
                  onSaveRisks(selectedDept, e.target.value, currentRisks);
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {showLibrary && (
        <div className="bg-white dark:bg-slate-900 p-4 md:p-6 rounded-3xl border border-indigo-50 dark:border-slate-800 shadow-xl transition-colors">
          <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
            <h3 className="font-black text-slate-800 dark:text-slate-200">📚 مكتبة مخاطر {selectedDept}</h3>
            <input 
              type="text"
              placeholder="بحث في المكتبة..."
              className="p-3 bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-xl text-xs w-full md:w-64 outline-none dark:text-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[300px] overflow-y-auto pr-1 custom-scrollbar">
            {filteredLibrary.map((libRisk, idx) => {
              const exists = currentRisks.some(r => r.title === libRisk.title);
              return (
                <div 
                  key={idx} 
                  onClick={() => !exists && handleAddFromLibrary(libRisk)}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                    exists ? 'bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700 opacity-50' : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500'
                  }`}
                >
                  <p className="text-xs font-black text-slate-800 dark:text-slate-200 leading-snug line-clamp-2">{libRisk.title}</p>
                  <div className="mt-3 flex justify-between items-center">
                    <span className="text-[9px] font-black text-indigo-500 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded uppercase">{libRisk.category}</span>
                    {exists && <span className="text-[10px] text-green-600 font-bold">مضاف</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
        <div className="p-4 md:p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex justify-between items-center">
           <h3 className="font-black text-slate-800 dark:text-slate-200 text-sm">📋 الملاحظات المرصودة ({currentRisks.length})</h3>
           <span className="text-[10px] text-indigo-500 font-black px-2 py-0.5 bg-indigo-50 dark:bg-indigo-900/30 rounded uppercase">مزامنة نشطة</span>
        </div>
        
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-right min-w-[600px]">
            <thead className="bg-white dark:bg-slate-900 text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="px-6 py-4">الخطر</th>
                <th className="px-6 py-4 text-center">التصنيف</th>
                <th className="px-6 py-4 text-center w-24">الأثر</th>
                <th className="px-6 py-4 text-center w-24">الاحتمالية</th>
                <th className="px-6 py-4 text-center">الدرجة</th>
                <th className="px-6 py-4 text-center"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {currentRisks.map(risk => {
                const score = risk.impact * risk.likelihood;
                return (
                  <tr key={risk.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-800 dark:text-slate-200 text-xs leading-relaxed">{risk.title}</p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-[9px] font-black text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-lg">{risk.category}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <input type="number" min="1" max="5" value={risk.impact} onChange={e => updateRiskValue(risk.id, 'impact', Number(e.target.value))} className="w-10 p-1.5 bg-white dark:bg-slate-800 border dark:border-slate-700 rounded-lg text-center text-xs font-black dark:text-white" />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <input type="number" min="1" max="5" value={risk.likelihood} onChange={e => updateRiskValue(risk.id, 'likelihood', Number(e.target.value))} className="w-10 p-1.5 bg-white dark:bg-slate-800 border dark:border-slate-700 rounded-lg text-center text-xs font-black dark:text-white" />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg font-black text-xs ${score >= 15 ? 'bg-red-100 text-red-600' : score >= 10 ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                        {score}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button onClick={() => deleteRisk(risk.id)} className="text-slate-300 hover:text-red-500 transition-colors">🗑️</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {currentRisks.length === 0 && (
          <div className="p-20 text-center flex flex-col items-center gap-2">
            <span className="text-4xl">📭</span>
            <p className="text-slate-400 dark:text-slate-600 font-bold text-sm italic">لا توجد مخاطر مرصودة حالياً.</p>
          </div>
        )}
      </div>
    </div>
  );
};
