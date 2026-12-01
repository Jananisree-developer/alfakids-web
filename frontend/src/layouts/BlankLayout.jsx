import React from 'react';

export function BlankLayout({ children }) {
  return <div className="min-h-screen bg-slate-50 flex items-center justify-center">{children}</div>;
}

export default BlankLayout;
