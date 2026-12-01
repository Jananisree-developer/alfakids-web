import React from 'react';
import { CheckCircle, AlertTriangle, X } from 'lucide-react';

export function Toast({ message, type = 'success', onClose }) {
  if (!message) return null;

  const isSuccess = type === 'success';

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 p-4 rounded-2xl shadow-xl border ${
      isSuccess ? 'bg-emerald-900 text-white border-emerald-700' : 'bg-rose-900 text-white border-rose-700'
    }`}>
      {isSuccess ? <CheckCircle size={18} className="text-emerald-400" /> : <AlertTriangle size={18} className="text-rose-400" />}
      <span className="text-xs font-black">{message}</span>
      {onClose && (
        <button onClick={onClose} className="p-1 hover:opacity-80">
          <X size={14} />
        </button>
      )}
    </div>
  );
}

export default Toast;
