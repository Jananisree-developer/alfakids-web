import React, { useState } from 'react';
import SEO from '../../components/SEO/SEO';
import { ArrowRight, User, Mail, Lock } from 'lucide-react';

export function RegisterPage({ onRegister, onSwitchToLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onRegister) onRegister({ name, email, password });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <SEO 
        title="Register"
        description="Join AlfaKidz today! Create a kid creator profile and start engaging in fun, educational challenges."
        noIndex={true}
      />
      <div className="bg-white rounded-3xl p-8 shadow-xl max-w-md w-full space-y-6 border border-slate-100">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-gradient-to-tr from-[#7C3AED] to-[#5B5FEF] rounded-2xl mx-auto flex items-center justify-center text-white font-black text-2xl shadow-md">
            ✨
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Join AlfaKidz!</h2>
          <p className="text-xs text-slate-500 font-medium">Create your creator profile and start winning rewards.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">Kid's Name or Handle</label>
            <div className="relative">
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="SuperKid99"
                className="w-full bg-slate-50 border-2 border-slate-100 focus:border-[#5B5FEF] text-xs font-semibold p-3.5 pl-10 rounded-2xl outline-none"
              />
              <User size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">Parent's Email</label>
            <div className="relative">
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="parent@example.com"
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
            <span>Create Profile</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 font-medium">
          Already have an account?{' '}
          <button onClick={onSwitchToLogin} className="text-[#5B5FEF] font-extrabold hover:underline cursor-pointer">
            Log In
          </button>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;
