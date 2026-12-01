import React, { useState } from 'react';
import SEO from '../../components/SEO/SEO';
import { Settings, Shield, Bell, Lock, User } from 'lucide-react';

export function SettingsPage({ activeUser }) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [screenTimeLimit, setScreenTimeLimit] = useState('60');

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <SEO 
        title="Settings"
        description="Manage your account preferences, safety settings, and profile options on AlfaKidz."
        keywords="settings, account preferences, safety, screen time limit, AlfaKidz"
        noIndex={true}
      />
      <div className="flex items-center gap-3">
        <div className="p-3 bg-slate-100 text-slate-700 rounded-2xl">
          <Settings size={20} />
        </div>
        <div>
          <h2 className="text-xl font-black text-slate-900">Account Settings</h2>
          <p className="text-xs text-slate-500 font-semibold">Manage preferences, notifications, and safety</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-xs space-y-6">
        <div className="space-y-4">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Bell size={14} /> Preferences
          </h3>

          <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl">
            <div>
              <div className="text-xs font-black text-slate-800">App Sound Effects</div>
              <div className="text-[10px] text-slate-500 font-medium">Play fun sounds on earning XP stars</div>
            </div>
            <input 
              type="checkbox" 
              checked={soundEnabled}
              onChange={(e) => setSoundEnabled(e.target.checked)}
              className="w-5 h-5 accent-[#5B5FEF] cursor-pointer"
            />
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-100">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Shield size={14} /> Safety & Time Limits
          </h3>

          <div className="space-y-2">
            <label className="text-xs font-black text-slate-800 block">Daily Screen Time Warning</label>
            <select 
              value={screenTimeLimit}
              onChange={(e) => setScreenTimeLimit(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-xs font-bold p-3 rounded-2xl"
            >
              <option value="30">30 Minutes / day</option>
              <option value="60">60 Minutes / day</option>
              <option value="120">2 Hours / day</option>
              <option value="unlimited">No Limit</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;
