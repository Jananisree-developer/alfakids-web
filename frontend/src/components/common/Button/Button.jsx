import React from 'react';

export function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  const baseStyle = "font-black tracking-tight rounded-2xl transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-2 select-none";
  
  const variants = {
    primary: "bg-[#5B5FEF] hover:bg-indigo-600 text-white shadow-[0_4px_0_#4338ca] hover:shadow-[0_2px_0_#4338ca] hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none",
    secondary: "bg-slate-100 hover:bg-slate-200 text-slate-700 border-b-4 border-slate-300 hover:translate-y-[1px] active:translate-y-[3px] active:border-b-0",
    outline: "bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200",
    ghost: "text-slate-600 hover:bg-slate-100",
    danger: "bg-rose-500 hover:bg-rose-600 text-white shadow-[0_4px_0_#9f1239] hover:shadow-[0_2px_0_#9f1239] hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none",
    success: "bg-emerald-500 hover:bg-emerald-600 text-white shadow-[0_4px_0_#065f46] hover:shadow-[0_2px_0_#065f46] hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none"
  };

  const sizes = {
    sm: "text-[10px] px-3 py-1.5",
    md: "text-xs px-4 py-2.5",
    lg: "text-sm px-6 py-3.5"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export default Button;
