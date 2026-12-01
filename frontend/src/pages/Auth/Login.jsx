import React, { useState } from 'react';
import SEO from '../../components/SEO/SEO';
import { ArrowRight, Lock, Mail } from 'lucide-react';

export function LoginPage({ onLogin, onSwitchToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onLogin) onLogin({ email, password });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <SEO 
        title="Login"
        description="Log in to your AlfaKidz account to track challenges, earn XP, and continue learning."
        noIndex={true}
      />
      <div className="bg-white rounded-3xl p-8 shadow-xl max-w-md w-full space-y-6 border border-slate-100">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-gradient-to-tr from-[#7C3AED] to-[#5B5FEF] rounded-2xl mx-auto flex items-center justify-center text-white font-black text-2xl shadow-md">
            ⚡
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Welcome Back!</h2>
          <p className="text-xs text-slate-500 font-medium">Log in to continue your streak and earn daily XP stars.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">Email Address</label>
            <div className="relative">
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="kid@example.com"
                className="w-full bg-slate-50 border-2 border-slate-100 focus:border-[#5B5FEF] text-xs font-semibold p-3.5 pl-10 rounded-2xl outline-none"
              />
              <Mail size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">Password</label>
            <div className="relative">
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 border-2 border-slate-100 focus:border-[#5B5FEF] text-xs font-semibold p-3.5 pl-10 rounded-2xl outline-none"
              />
              <Lock size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-[#5B5FEF] hover:bg-indigo-600 text-white font-black text-xs py-4 rounded-2xl shadow-md active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Log In & Play</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 font-medium">
          New here?{' '}
          <button onClick={onSwitchToRegister} className="text-[#5B5FEF] font-extrabold hover:underline cursor-pointer">
            Create an Account
          </button>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
