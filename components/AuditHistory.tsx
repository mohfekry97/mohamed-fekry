
import React, { useState } from 'react';
import { AuditSession } from '../types';

interface AuditHistoryProps {
  sessions: AuditSession[];
  onSelectSession: (session: AuditSession) => void;
  activeSessionId?: string;
}

export const AuditHistory: React.FC<AuditHistoryProps> = ({ sessions, onSelectSession, activeSessionId }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSessions = sessions.filter(s => 
    s.department.includes(searchTerm) || s.auditDate.includes(searchTerm)
  ).sort((a, b) => new Date(b.auditDate).getTime() - new Date(a.auditDate).getTime());

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col h-[calc(100vh-200px)] animate-in slide-in-from-left duration-500">
      <div className="p-4 border-b border-slate-100">
        <h3 className="font-black text-slate-800 text-sm mb-3">🗄️ سجل المراجعات المحفوظة</h3>
        <div className="relative">
          <input 
            type="text" 
            placeholder="بحث في السجل..." 
            className="w-full p-2 pr-8 text-xs border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="absolute right-2.5 top-2 text-slate-400">🔍</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-2">
        {filteredSessions.map((session) => (
          <button
            key={session.id}
            onClick={() => onSelectSession(session)}
            className={`w-full text-right p-3 rounded-xl border transition-all flex flex-col gap-1 ${
              activeSessionId === session.id 
                ? 'bg-indigo-600 border-indigo-600 text-white shadow-md transform scale-[1.02]' 
                : 'bg-slate-50 border-slate-100 text-slate-600 hover:border-indigo-300 hover:bg-white'
            }`}
          >
            <div className="flex justify-between items-start">
              <span className="font-black text-xs">{session.department}</span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${activeSessionId === session.id ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-600'}`}>
                {session.risks.length} خطر
              </span>
            </div>
            <div className="flex justify-between items-end">
               <span className={`text-[10px] font-bold ${activeSessionId === session.id ? 'text-indigo-100' : 'text-slate-400'}`}>
                 📅 {session.auditDate}
               </span>
               <span className="text-[9px] font-black opacity-70">ID: {session.id.slice(0, 4)}</span>
            </div>
          </button>
        ))}

        {filteredSessions.length === 0 && (
          <div className="p-8 text-center text-slate-300 italic text-xs">
            لا توجد مراجعات تطابق البحث
          </div>
        )}
      </div>

      <div className="p-4 border-t border-slate-100 bg-slate-50/50 rounded-b-2xl">
        <p className="text-[10px] text-slate-400 font-bold text-center italic">يتم حفظ المراجعات تلقائياً عند التعديل</p>
      </div>
    </div>
  );
};
