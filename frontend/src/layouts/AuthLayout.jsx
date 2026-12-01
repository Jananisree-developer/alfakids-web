import React from 'react';

export function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-8 shadow-xl max-w-md w-full space-y-6 border border-slate-100">
        {(title || subtitle) && (
          <div className="text-center space-y-2">
            <div className="w-14 h-14 bg-gradient-to-tr from-[#7C3AED] to-[#5B5FEF] rounded-2xl mx-auto flex items-center justify-center text-white font-black text-2xl shadow-md">
              ⚡
            </div>
            {title && <h2 className="text-2xl font-black text-slate-900 tracking-tight">{title}</h2>}
            {subtitle && <p className="text-xs text-slate-500 font-medium">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

export default AuthLayout;
