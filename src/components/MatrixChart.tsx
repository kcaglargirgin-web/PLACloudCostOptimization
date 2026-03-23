import React from 'react';
import { BestPractice } from '../data';

export type MatrixCategory = 
  | 'High-Low' | 'High-Medium' | 'High-High'
  | 'Medium-Low' | 'Medium-Medium' | 'Medium-High'
  | 'Low-Low' | 'Low-Medium' | 'Low-High';

export const getPracticeCategory = (p: BestPractice): MatrixCategory => {
  return `${p.impact}-${p.effort}` as MatrixCategory;
};

interface MatrixChartProps {
  practices: BestPractice[];
  selectedCategory?: MatrixCategory | null;
  onSelectCategory?: (category: MatrixCategory | null) => void;
  interactive?: boolean;
}

const MatrixBox = ({ 
  impact, 
  effort, 
  count, 
  category, 
  selectedCategory, 
  onSelect, 
  interactive 
}: {
  impact: string;
  effort: string;
  count: number;
  category: MatrixCategory;
  selectedCategory?: MatrixCategory | null;
  onSelect?: (category: MatrixCategory | null) => void;
  interactive: boolean;
}) => {
  const isSelected = selectedCategory === category;
  const isDimmed = selectedCategory && selectedCategory !== category;
  
  let bgClass = '';
  let ringClass = '';
  let textClass = '';
  
  // Color coding matching the badges
  if (impact === 'High' && effort === 'Low') { bgClass = 'bg-emerald-100 border-emerald-200'; ringClass = 'ring-emerald-500'; textClass = 'text-emerald-800'; }
  else if (impact === 'High' && effort === 'Medium') { bgClass = 'bg-emerald-50 border-emerald-200'; ringClass = 'ring-emerald-400'; textClass = 'text-emerald-700'; }
  else if (impact === 'High' && effort === 'High') { bgClass = 'bg-blue-100 border-blue-200'; ringClass = 'ring-blue-500'; textClass = 'text-blue-800'; }
  else if (impact === 'Medium' && effort === 'Low') { bgClass = 'bg-teal-50 border-teal-200'; ringClass = 'ring-teal-400'; textClass = 'text-teal-700'; }
  else if (impact === 'Medium' && effort === 'Medium') { bgClass = 'bg-blue-50 border-blue-200'; ringClass = 'ring-blue-400'; textClass = 'text-blue-700'; }
  else if (impact === 'Medium' && effort === 'High') { bgClass = 'bg-amber-50 border-amber-200'; ringClass = 'ring-amber-400'; textClass = 'text-amber-700'; }
  else if (impact === 'Low' && effort === 'Low') { bgClass = 'bg-slate-100 border-slate-200'; ringClass = 'ring-slate-500'; textClass = 'text-slate-800'; }
  else if (impact === 'Low' && effort === 'Medium') { bgClass = 'bg-slate-50 border-slate-200'; ringClass = 'ring-slate-400'; textClass = 'text-slate-700'; }
  else if (impact === 'Low' && effort === 'High') { bgClass = 'bg-orange-100 border-orange-200'; ringClass = 'ring-orange-500'; textClass = 'text-orange-800'; }

  const cursor = interactive ? 'cursor-pointer hover:shadow-md transition-all' : '';
  const opacity = isDimmed ? 'opacity-40' : 'opacity-100';
  const ring = isSelected ? `ring-2 ring-offset-1 ${ringClass}` : '';
  
  return (
    <div 
      onClick={() => interactive && onSelect && onSelect(isSelected ? null : category)}
      className={`${bgClass} border rounded-lg p-2 flex flex-col justify-center shadow-sm ${cursor} ${opacity} ${ring}`}
    >
      <span className={`font-bold text-xl mb-0.5 ${textClass}`}>{count}</span>
      <span className={`${textClass} font-medium text-[10px] leading-tight opacity-80`}>
        {impact} Imp<br/>{effort} Eff
      </span>
    </div>
  );
};

export const MatrixChart = ({ practices, selectedCategory, onSelectCategory, interactive = false }: MatrixChartProps) => {
  const counts: Record<MatrixCategory, number> = {
    'High-Low': 0, 'High-Medium': 0, 'High-High': 0,
    'Medium-Low': 0, 'Medium-Medium': 0, 'Medium-High': 0,
    'Low-Low': 0, 'Low-Medium': 0, 'Low-High': 0,
  };

  practices.forEach(p => {
    counts[getPracticeCategory(p)]++;
  });

  return (
    <div className="mt-4">
      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
        Impact vs Effort Matrix {interactive && <span className="text-slate-400 lowercase normal-case font-normal">(Click to filter)</span>}
      </h4>
      <div className="grid grid-cols-3 gap-2 text-center">
        <MatrixBox impact="High" effort="Low" count={counts['High-Low']} category="High-Low" selectedCategory={selectedCategory} onSelect={onSelectCategory} interactive={interactive} />
        <MatrixBox impact="High" effort="Medium" count={counts['High-Medium']} category="High-Medium" selectedCategory={selectedCategory} onSelect={onSelectCategory} interactive={interactive} />
        <MatrixBox impact="High" effort="High" count={counts['High-High']} category="High-High" selectedCategory={selectedCategory} onSelect={onSelectCategory} interactive={interactive} />
        
        <MatrixBox impact="Medium" effort="Low" count={counts['Medium-Low']} category="Medium-Low" selectedCategory={selectedCategory} onSelect={onSelectCategory} interactive={interactive} />
        <MatrixBox impact="Medium" effort="Medium" count={counts['Medium-Medium']} category="Medium-Medium" selectedCategory={selectedCategory} onSelect={onSelectCategory} interactive={interactive} />
        <MatrixBox impact="Medium" effort="High" count={counts['Medium-High']} category="Medium-High" selectedCategory={selectedCategory} onSelect={onSelectCategory} interactive={interactive} />
        
        <MatrixBox impact="Low" effort="Low" count={counts['Low-Low']} category="Low-Low" selectedCategory={selectedCategory} onSelect={onSelectCategory} interactive={interactive} />
        <MatrixBox impact="Low" effort="Medium" count={counts['Low-Medium']} category="Low-Medium" selectedCategory={selectedCategory} onSelect={onSelectCategory} interactive={interactive} />
        <MatrixBox impact="Low" effort="High" count={counts['Low-High']} category="Low-High" selectedCategory={selectedCategory} onSelect={onSelectCategory} interactive={interactive} />
      </div>
    </div>
  );
};
