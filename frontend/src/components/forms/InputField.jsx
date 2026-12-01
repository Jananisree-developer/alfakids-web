import React from 'react';

export function InputField({ label, error, helperText, className = '', ...props }) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
          {label}
        </label>
      )}
      <input 
        className={`w-full bg-slate-50 border-2 ${error ? 'border-rose-500 bg-rose-50/20' : 'border-slate-100 focus:border-[#5B5FEF]'} text-xs font-semibold p-3.5 rounded-2xl outline-none transition-all placeholder:text-slate-400 ${className}`}
        {...props}
      />
      {error && <p className="text-[10px] font-bold text-rose-500">{error}</p>}
      {helperText && !error && <p className="text-[10px] text-slate-400">{helperText}</p>}
    </div>
  );
}

export default InputField;
