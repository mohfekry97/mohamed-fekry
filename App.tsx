
import React, { useState, useMemo, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { CosoFramework } from './components/CosoFramework';
import { AuditAI } from './components/AuditAI';
import { RiskRegister } from './components/RiskRegister';
import { FollowUpTable } from './components/FollowUpTable';
import { AuditHistory } from './components/AuditHistory';
import { MOCK_RISKS } from './constants';
import { RiskItem, AuditSession } from './types';

const getTodayFormatted = () => {
  return new Date().toISOString().split('T')[0];
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'framework' | 'risks' | 'followup' | 'ai'>('dashboard');
  const [activeSessionId, setActiveSessionId] = useState<string | undefined>('1');
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const [sessions, setSessions] = useState<AuditSession[]>([
    {
      id: '1',
      department: 'المالية',
      auditDate: getTodayFormatted(),
      risks: [...MOCK_RISKS],
      complianceScore: 75
    },
    {
      id: '2',
      department: 'تقنية المعلومات',
      auditDate: getTodayFormatted(),
      risks: MOCK_RISKS.map(r => ({...r, id: Math.random().toString(), department: 'تقنية المعلومات'})),
      complianceScore: 60
    }
  ]);

  const navItems = [
    { id: 'dashboard', label: 'الرئيسية', icon: '📊' },
    { id: 'framework', label: 'إطار COSO', icon: '🏢' },
    { id: 'risks', label: 'الميداني', icon: '📝' },
    { id: 'followup', label: 'المتابعة', icon: '📋' },
    { id: 'ai', label: 'الذكاء الاصطناعي', icon: '✨' },
  ];

  const updateSessionRisks = (department: string, date: string, newRisks: RiskItem[], sessionId?: string) => {
    setSessions(prev => {
      const targetId = sessionId || activeSessionId;
      const existingIdx = prev.findIndex(s => s.id === targetId);

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = { ...updated[existingIdx], department, auditDate: date, risks: newRisks };
        return updated;
      } else {
        const newId = Math.random().toString(36).substr(2, 9);
        setActiveSessionId(newId);
        return [...prev, { id: newId, department, auditDate: date, risks: newRisks, complianceScore: 80 }];
      }
    });
  };

  const activeSession = useMemo(() => 
    sessions.find(s => s.id === activeSessionId) || sessions[0]
  , [activeSessionId, sessions]);

  return (
    <div className={`min-h-screen flex flex-col md:flex-row bg-[#f8fafc] dark:bg-slate-950 transition-colors duration-300`}>
      {/* Desktop Sidebar */}
      <aside className="w-64 bg-slate-900 dark:bg-slate-900 text-white fixed h-full z-40 hidden md:block">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <h1 className="text-xl font-black flex items-center gap-2">
            <span className="bg-indigo-600 p-1 rounded text-sm">COSO</span>
            Pro
          </h1>
        </div>
        <nav className="mt-8 px-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-bold text-sm">{item.label}</span>
            </button>
          ))}
        </nav>
        
        <div className="absolute bottom-20 w-full px-6">
           <button 
              onClick={() => setDarkMode(!darkMode)}
              className="w-full flex items-center justify-center gap-2 p-3 bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors"
           >
             {darkMode ? '☀️ الوضع النهاري' : '🌙 الوضع الليلي'}
           </button>
        </div>

        <div className="absolute bottom-0 w-full p-6 bg-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 border border-indigo-500/30">👤</div>
            <div>
              <p className="text-sm font-bold">المراجع الداخلي</p>
              <p className="text-[10px] text-slate-400">نظام COSO Pro</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:mr-64 transition-all pb-24 md:pb-12 overflow-x-hidden">
        <header className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 md:px-8 sticky top-0 z-30 transition-colors">
          <div className="flex items-center gap-3">
             <div className="md:hidden font-black text-slate-900 dark:text-white bg-indigo-600 text-white px-2 py-1 rounded text-xs">COSO</div>
             <div className="hidden md:flex items-center gap-4">
                <span className="text-slate-500 dark:text-slate-400 font-bold text-xs">منصة الامتثال {getTodayFormatted()}</span>
             </div>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="md:hidden p-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full transition-colors"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <div className="flex flex-col items-end">
               <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase">القسم النشط</span>
               <span className="text-xs font-black text-indigo-600 dark:text-indigo-400">{activeSession?.department}</span>
            </div>
            <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800"></div>
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-sm">🔔</div>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
          <div className={`${activeTab === 'risks' ? 'lg:col-span-9' : 'lg:col-span-12'} space-y-6`}>
            {activeTab === 'dashboard' && <Dashboard sessions={sessions} />}
            {activeTab === 'framework' && <CosoFramework />}
            {activeTab === 'risks' && (
              <RiskRegister 
                sessions={sessions} 
                activeSession={activeSession}
                onSaveRisks={(dept, date, risks) => updateSessionRisks(dept, date, risks, activeSession?.id)}
              />
            )}
            {activeTab === 'followup' && <FollowUpTable sessions={sessions} setSessions={setSessions} />}
            {activeTab === 'ai' && <AuditAI />}
          </div>

          {activeTab === 'risks' && (
            <div className="lg:col-span-3 space-y-4">
              <AuditHistory 
                sessions={sessions} 
                activeSessionId={activeSessionId}
                onSelectSession={(s) => setActiveSessionId(s.id)} 
              />
              <button 
                onClick={() => setActiveSessionId(undefined)}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm hover:bg-indigo-700 transition-all shadow-lg active:scale-95"
              >
                ➕ مراجعة جديدة اليوم
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex justify-around items-center p-3 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] transition-colors">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as any)}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === item.id ? 'text-indigo-600 scale-110' : 'text-slate-400 dark:text-slate-600'}`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-[10px] font-black">{item.label}</span>
            {activeTab === item.id && <span className="w-1 h-1 bg-indigo-600 rounded-full"></span>}
          </button>
        ))}
      </div>
    </div>
  );
};

export default App;
