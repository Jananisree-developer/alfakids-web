import React from 'react';

export function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-3xl p-6 max-w-md w-full relative shadow-2xl">
        {title && <h3 className="text-lg font-bold mb-4 text-slate-800">{title}</h3>}
        {children}
      </div>
    </div>
  );
}

export default Modal;
