
import React, { useState } from 'react';
import { COSO_DETAILS } from '../constants';

export const CosoFramework: React.FC = () => {
  const [selectedComponent, setSelectedComponent] = useState<typeof COSO_DETAILS[0] | null>(null);

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <header className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">مكونات إطار COSO</h2>
        <p className="text-slate-600">المراجعة والتقييم بناءً على المبادئ الخمسة للرقابة الداخلية المتكاملة.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {COSO_DETAILS.map((component, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">{component.icon}</div>
              <h3 className="font-bold text-slate-800 mb-3 text-lg leading-tight">{component.type}</h3>
              <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 mb-4">{component.description}</p>
            </div>
            
            <div className="pt-4 border-t border-slate-50 flex justify-between items-center mt-auto">
              <span className="text-[10px] font-black px-2 py-1 bg-indigo-50 text-indigo-600 rounded-lg uppercase tracking-wider">متوافق</span>
              <button 
                onClick={() => setSelectedComponent(component)}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 transition-colors"
              >
                <span>عرض التفاصيل</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Details Modal */}
      {selectedComponent && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="bg-indigo-600 p-8 text-white relative">
              <button 
                onClick={() => setSelectedComponent(null)}
                className="absolute top-6 left-6 p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <div className="flex items-center gap-4 mb-2">
                <span className="text-5xl">{selectedComponent.icon}</span>
                <h2 className="text-2xl font-black">{selectedComponent.type}</h2>
              </div>
              <p className="text-indigo-100 font-medium leading-relaxed max-w-lg">
                {selectedComponent.description}
              </p>
            </div>

            <div className="p-8 space-y-8 overflow-y-auto max-h-[60vh] custom-scrollbar">
              <section>
                <h4 className="flex items-center gap-2 font-black text-slate-800 mb-3 border-r-4 border-indigo-500 pr-3">
                  ماذا يعني هذا المكون؟
                </h4>
                <p className="text-slate-600 leading-relaxed text-sm bg-slate-50 p-4 rounded-2xl">
                  {(selectedComponent as any).details}
                </p>
              </section>

              <section>
                <h4 className="flex items-center gap-2 font-black text-slate-800 mb-4 border-r-4 border-indigo-500 pr-3">
                  المبادئ الأساسية للمكون (Principles):
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  {(selectedComponent as any).principles.map((principle: string, pIdx: number) => (
                    <div key={pIdx} className="flex items-start gap-3 p-4 bg-white border border-slate-100 rounded-2xl hover:border-indigo-200 hover:bg-indigo-50/30 transition-all duration-200">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-black text-xs">
                        {pIdx + 1}
                      </span>
                      <p className="text-sm text-slate-700 font-semibold">{principle}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button 
                onClick={() => setSelectedComponent(null)}
                className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-black transition-all shadow-lg active:scale-95"
              >
                فهمت، إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
