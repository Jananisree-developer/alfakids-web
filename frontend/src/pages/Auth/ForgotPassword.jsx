import React from 'react';

export function ForgotPassword({ onBack }) {
  return (
    <div className="p-6 max-w-md mx-auto text-center space-y-4">
      <h2 className="text-2xl font-bold text-slate-800">Forgot Password</h2>
      <p className="text-xs text-slate-500">Enter your email address to receive a password reset link.</p>
      <input type="email" placeholder="Email address" className="w-full p-3 border rounded-2xl text-xs font-semibold" />
      <button className="w-full bg-[#5B5FEF] text-white py-3.5 rounded-2xl font-extrabold text-xs shadow-md hover:bg-indigo-600 transition-all">
        Reset Password
      </button>
      {onBack && <button onClick={onBack} className="text-xs text-slate-500 hover:underline font-bold block mx-auto">Back to Login</button>}
    </div>
  );
}

export default ForgotPassword;
