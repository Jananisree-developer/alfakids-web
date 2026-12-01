import React from 'react';

export function Badge({ children, variant = 'indigo', className = '' }) {
  const variants = {
    indigo: "bg-indigo-50 text-indigo-700 border-indigo-200/60",
    amber: "bg-amber-50 text-amber-700 border-amber-200/60",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
    rose: "bg-rose-50 text-rose-700 border-rose-200/60",
    slate: "bg-slate-100 text-slate-700 border-slate-200"
  };

  return (
    <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border ${variants[variant] || variants.indigo} ${className}`}>
      {children}
    </span>
  );
}

export default Badge;
