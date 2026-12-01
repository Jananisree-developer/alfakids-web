import React from 'react';

export function SignOutModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md cursor-pointer" onClick={onClose} />
      
      <div className="relative bg-white rounded-3xl w-full max-w-sm p-6 text-center space-y-5 shadow-2xl z-10">
        <div className="w-20 h-20 mx-auto bg-gradient-to-tr from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center text-4xl shadow-md">
          🐶
        </div>

        <div className="space-y-1">
          <h3 className="text-xl font-black text-slate-900">Leaving Already?</h3>
          <p className="text-xs text-slate-500 font-bold">Your streak fire 🔥 is waiting! Come back soon.</p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <button 
            onClick={onClose}
            className="bg-[#5B5FEF] text-white font-black text-xs py-3 rounded-2xl shadow-md active:scale-95 transition-all"
          >
            Stay & Learn 🚀
          </button>
          <button 
            onClick={onConfirm}
            className="bg-slate-100 text-slate-700 font-black text-xs py-3 rounded-2xl border border-slate-200 active:scale-95 transition-all"
          >
            Sign Out 👋
          </button>
        </div>
      </div>
    </div>
  );
}

export default SignOutModal;
