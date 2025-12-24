
import React, { useState } from 'react';
import { generateAuditInsight } from '../services/geminiService';

export const AuditAI: React.FC = () => {
  const [finding, setFinding] = useState('');
  const [insight, setInsight] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!finding.trim()) return;
    setLoading(true);
    const result = await generateAuditInsight(finding);
    setInsight(result);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.456-2.455l.259-1.036.259 1.036a3.375 3.375 0 002.455 2.456l1.036.259-1.036.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-800">مساعد المراجعة الذكي (Gemini)</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">صف الملاحظة أو النقص الرقابي:</label>
          <textarea
            className="w-full h-32 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            placeholder="مثال: لوحظ عدم وجود فصل واضح في المهام بين موظف إدخال المشتريات وموظف اعتماد المدفوعات..."
            value={finding}
            onChange={(e) => setFinding(e.target.value)}
          />
        </div>

        <button
          onClick={handleAnalyze}
          disabled={loading || !finding}
          className={`flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition-colors w-full md:w-auto ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {loading ? 'جاري التحليل...' : 'توليد توصيات COSO'}
        </button>

        {insight && (
          <div className="mt-6 p-5 bg-slate-50 border border-indigo-100 rounded-lg whitespace-pre-wrap text-slate-700 leading-relaxed shadow-inner animate-in fade-in duration-500">
            <div className="flex items-center gap-2 text-indigo-700 font-bold mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              التوصيات المقترحة:
            </div>
            {insight}
          </div>
        )}
      </div>
    </div>
  );
};
