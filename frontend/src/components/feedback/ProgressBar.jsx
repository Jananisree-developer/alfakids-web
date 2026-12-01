import React from 'react';

export function ProgressBar({ progress = 50, color = 'bg-[#5B5FEF]', className = '' }) {
  return (
    <div className={`w-full bg-slate-100 rounded-full h-2.5 overflow-hidden border border-slate-200/60 ${className}`}>
      <div 
        className={`h-full ${color} rounded-full transition-all duration-500`}
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      />
    </div>
  );
}

export default ProgressBar;
