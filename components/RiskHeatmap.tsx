
import React from 'react';
import { RiskItem } from '../types';

interface RiskHeatmapProps {
  risks: RiskItem[];
}

export const RiskHeatmap: React.FC<RiskHeatmapProps> = ({ risks }) => {
  // إنشاء مصفوفة 5x5 لتخزين عدد المخاطر في كل خلية
  const matrix = Array(5).fill(0).map(() => Array(5).fill(0));
  
  risks.forEach(risk => {
    const i = Math.min(5, Math.max(1, risk.impact)) - 1;
    const l = Math.min(5, Math.max(1, risk.likelihood)) - 1;
    matrix[i][l] += 1;
  });

  const getCellColor = (impact: number, likelihood: number) => {
    const score = (impact + 1) * (likelihood + 1);
    if (score >= 15) return 'bg-red-500/80 text-white';
    if (score >= 10) return 'bg-orange-400/80 text-white';
    if (score >= 5) return 'bg-yellow-400/80 text-slate-800';
    return 'bg-emerald-400/80 text-white';
  };

  const labels = ['1', '2', '3', '4', '5'];

  return (
    <div className="flex flex-col h-full">
      <h4 className="text-xs font-black text-slate-500 mb-4 flex items-center gap-2">
        <span className="w-2 h-2 bg-red-500 rounded-full"></span> مصفوفة المخاطر (Heatmap)
      </h4>
      
      <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-4">
        {/* Likelihood Axis Label (Vertical) */}
        <div className="hidden md:block -rotate-90 text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">
          الاحتمالية (Likelihood)
        </div>

        <div className="relative">
          {/* Matrix Grid */}
          <div className="grid grid-cols-5 gap-1.5 w-full max-w-[300px] md:max-w-[350px]">
            {/* We map from top to bottom (Impact 5 to 1) */}
            {[4, 3, 2, 1, 0].map((impactIdx) => (
              <React.Fragment key={`row-${impactIdx}`}>
                {labels.map((_, likelihoodIdx) => {
                  const count = matrix[impactIdx][likelihoodIdx];
                  return (
                    <div 
                      key={`${impactIdx}-${likelihoodIdx}`}
                      className={`aspect-square flex items-center justify-center rounded-lg text-sm font-black shadow-inner transition-transform hover:scale-105 cursor-default ${getCellColor(impactIdx, likelihoodIdx)}`}
                      title={`الأثر: ${impactIdx + 1}, الاحتمالية: ${likelihoodIdx + 1}`}
                    >
                      {count > 0 ? count : ''}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>

          {/* X Axis Labels */}
          <div className="grid grid-cols-5 gap-1.5 mt-2">
            {labels.map(l => (
              <div key={l} className="text-center text-[10px] font-bold text-slate-400">{l}</div>
            ))}
          </div>
          <div className="text-center text-[10px] font-black text-slate-400 mt-2 md:hidden">الاحتمالية ←</div>
        </div>

        {/* Impact Axis Label (Vertical representation on the side for mobile) */}
        <div className="flex flex-col gap-1.5 md:h-[calc(100%-24px)] md:justify-between order-first md:order-none">
           {[5, 4, 3, 2, 1].map(l => (
             <div key={l} className="text-[10px] font-bold text-slate-400 h-full flex items-center">{l}</div>
           ))}
        </div>
      </div>
      
      <div className="mt-4 flex justify-center gap-4 text-[9px] font-bold uppercase tracking-tighter">
        <div className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-emerald-400"></span> منخفض</div>
        <div className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-yellow-400"></span> متوسط</div>
        <div className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-orange-400"></span> مرتفع</div>
        <div className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-red-500"></span> حرج</div>
      </div>
    </div>
  );
};
