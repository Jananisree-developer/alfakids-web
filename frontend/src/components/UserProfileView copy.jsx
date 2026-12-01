import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { currentUser } from '../data';
import { Settings, Edit2, Award, Calendar, Flame, Eye, Video, Star, Sparkles, Heart, Bookmark, ChevronRight, User } from 'lucide-react';

export default function UserProfileView({ onGoToDesignSystem }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('videos');
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState(currentUser.name);
  const [profileHandle, setProfileHandle] = useState(currentUser.handle);

  const handleSettingsClick = () => {
    navigate('/settings');
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setEditingProfile(false);
    alert("🎉 Profile updated successfully!");
  };

  const userVideos = [
    { id: 1, views: "12.5K", likes: "1.2k", image: "https://images.unsplash.com/photo-1545601445-4d6a0a051a3a?w=300&auto=format&fit=crop&q=80", tag: "Sunrise Dance 🌅" },
    { id: 2, views: "8.4K", likes: "980", image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=300&auto=format&fit=crop&q=80", tag: "Art Explosion 🎨" },
    { id: 3, views: "15.7K", likes: "2.3k", image: "https://images.unsplash.com/photo-1547447134-cd3f5c716030?w=300&auto=format&fit=crop&q=80", tag: "Skate life! 🛹" }
  ];

  const userBadges = [
    { title: "Super Challenger", desc: "Level 12 reached", icon: "⚡", color: "bg-purple-100 text-purple-700" },
    { title: "Streak Master", desc: "12 Days Daily Streak", icon: "🔥", color: "bg-orange-100 text-orange-700" },
    { title: "Creative Artist", desc: "Art challenge win", icon: "🎨", color: "bg-pink-100 text-pink-700" },
    { title: "Elite Vocalist", desc: "3 singing tasks", icon: "🎤", color: "bg-blue-100 text-blue-700" }
  ];

  return (
    <div className="max-w-lg mx-auto pb-24 bg-[#F8FAFC]">
      
      {/* Cover and Avatar Section (Image 6 & 11) */}
      <div className="relative">
        <div className="h-44 bg-slate-200">
          <img src={currentUser.cover} alt="User cover" className="w-full h-full object-cover" />
        </div>
        
        {/* Profile Controls settings button */}
        <button 
          onClick={handleSettingsClick}
          className="absolute top-4 right-4 p-2 bg-black/40 text-white hover:bg-black/60 rounded-full backdrop-blur-xs transition-all cursor-pointer"
        >
          <Settings size={18} />
        </button>

        <div className="absolute -bottom-14 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
          <div className="relative">
            <img 
              src={currentUser.avatar} 
              alt="Alex Rivera" 
              className="w-28 h-28 rounded-full border-4 border-white object-cover shadow-lg" 
            />
            <button 
              onClick={() => setEditingProfile(true)}
              className="absolute bottom-0 right-0 p-2 bg-[#5B5FEF] text-white hover:bg-indigo-600 rounded-full shadow-md active:scale-95 transition-all"
            >
              <Edit2 size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* User Stats spacing spacer */}
      <div className="h-16" />

      {/* Profile info (Name and tags) */}
      <div className="text-center px-4 space-y-1">
        <h2 className="text-xl font-extrabold text-slate-800 flex items-center justify-center gap-1.5">
          {profileName}
          <span className="text-blue-500 text-sm">✓</span>
        </h2>
        <p className="text-xs text-slate-400 font-semibold">@{profileHandle} • AlfaKidz Creator</p>
        
        <div className="flex justify-center gap-2 pt-2">
          <button 
            onClick={() => setEditingProfile(true)}
            className="border-2 border-slate-200 hover:border-slate-300 text-slate-600 hover:bg-slate-50 text-xs font-bold py-2 px-4 rounded-2xl active:scale-95 transition-all shadow-xs"
          >
            Edit Profile
          </button>
          {/* <button 
            onClick={onGoToDesignSystem}
            className="bg-[#5B5FEF] hover:bg-indigo-600 text-white text-xs font-black py-2 px-4 rounded-2xl active:scale-95 transition-all shadow-md shadow-indigo-500/10 flex items-center gap-1 cursor-pointer"
          >
            🎨 UI Kit / Design System
          </button> */}
        </div>
      </div>

      {/* XP Progress Bar */}
      <div className="px-4 mt-6">
        <div className="bg-white border border-slate-100 rounded-3xl p-4 shadow-sm">
          <div className="flex justify-between items-center text-xs font-bold text-slate-600 mb-2">
            <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-bold">Level 12</span>
            <span>{currentUser.xpCurrent} / {currentUser.xpMax} XP</span>
          </div>
          <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#5B5FEF] to-[#7C3AED] rounded-full" style={{ width: `${(currentUser.xpCurrent / currentUser.xpMax) * 100}%` }} />
          </div>
          <p className="text-[10px] text-slate-400 mt-1.5 text-center font-semibold">⚡ Earn {(currentUser.xpMax - currentUser.xpCurrent)} more XP to level up to Level 13!</p>
        </div>
      </div>

      {/* Stats Counter Row (Image 6 & 11) */}
      <div className="grid grid-cols-3 gap-3 px-4 mt-4">
        <div className="bg-white p-3.5 rounded-3xl border border-slate-100 text-center shadow-xs">
          <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Videos</div>
          <div className="text-lg font-black text-slate-800 mt-1">{currentUser.videosCount}</div>
        </div>
        <div className="bg-white p-3.5 rounded-3xl border border-slate-100 text-center shadow-xs">
          <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Friends</div>
          <div className="text-lg font-black text-slate-800 mt-1">{currentUser.friendsCount}</div>
        </div>
        <div className="bg-white p-3.5 rounded-3xl border border-slate-100 text-center shadow-xs">
          <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Streak</div>
          <div className="text-lg font-black text-[#EF4444] mt-1 flex items-center justify-center gap-0.5">
            {currentUser.streakCount}🔥
          </div>
        </div>
      </div>

      {/* Points & Achievements (Image 11) */}
      <div className="px-4 mt-6">
        <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-5 rounded-3xl shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 transform translate-x-4 -translate-y-4 opacity-5">
            <Award size={140} />
          </div>

          <h3 className="font-extrabold text-sm mb-4 uppercase tracking-wider text-slate-300 flex items-center gap-1">
            🏆 Points & Achievements
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/10 p-3 rounded-2xl">
              <span className="text-[10px] text-slate-400">Total Points</span>
              <div className="text-lg font-black text-amber-400 mt-0.5">⭐ {currentUser.pointsTotal.toLocaleString()}</div>
            </div>
            <div className="bg-white/5 border border-white/10 p-3 rounded-2xl">
              <span className="text-[10px] text-slate-400">Unlocked Badges</span>
              <div className="text-lg font-black text-pink-400 mt-0.5">🏅 28 Badges</div>
            </div>
            <div className="bg-white/5 border border-white/10 p-3 rounded-2xl">
              <span className="text-[10px] text-slate-400">Challenges Won</span>
              <div className="text-lg font-black text-emerald-400 mt-0.5">⚡ 15 Wins</div>
            </div>
            <div className="bg-white/5 border border-white/10 p-3 rounded-2xl">
              <span className="text-[10px] text-slate-400">Perfect Scores</span>
              <div className="text-lg font-black text-purple-400 mt-0.5">💎 12 Perfect</div>
            </div>
          </div>
        </div>
      </div>

      {/* My Performance Grid (Image 11) */}
      <div className="px-4 mt-6">
        <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-xs">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center justify-between">
            📈 My Performance
            <span className="text-xs text-[#5B5FEF] font-bold cursor-pointer hover:underline">View Details</span>
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-100/50">
              <span className="text-[10px] text-emerald-800 uppercase font-bold">Challenges Accepted</span>
              <div className="text-xl font-extrabold text-emerald-900 mt-1">{currentUser.stats.challengesAccepted}</div>
            </div>
            <div className="p-3 bg-blue-50 rounded-2xl border border-blue-100/50">
              <span className="text-[10px] text-blue-800 uppercase font-bold">Videos Uploaded</span>
              <div className="text-xl font-extrabold text-blue-900 mt-1">{currentUser.stats.videosUploaded}</div>
            </div>
            <div className="p-3 bg-orange-50 rounded-2xl border border-orange-100/50">
              <span className="text-[10px] text-orange-800 uppercase font-bold">Streaks Completed</span>
              <div className="text-xl font-extrabold text-orange-900 mt-1">{currentUser.stats.streaksCompleted}</div>
            </div>
            <div className="p-3 bg-purple-50 rounded-2xl border border-purple-100/50">
              <span className="text-[10px] text-purple-800 uppercase font-bold">Max Video Views</span>
              <div className="text-xl font-extrabold text-purple-900 mt-1">{currentUser.stats.maxViews}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Badge slider/Achievements list */}
      {/* <div className="px-4 mt-6">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">🏅 Unlocked Badges</h3>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
          {userBadges.map((b, i) => (
            <div key={i} className="bg-white border border-slate-100 p-3 rounded-2xl shadow-xs shrink-0 flex items-center gap-2 min-w-[140px]">
              <span className="text-2xl">{b.icon}</span>
              <div>
                <h4 className="font-bold text-slate-800 text-xs">{b.title}</h4>
                <p className="text-[9px] text-slate-400">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div> */}

      {/* Media Tabs Selection list (Image 6 & 11) */}
      <div className="px-4 mt-6">
        <div className="flex bg-white p-1 rounded-2xl border border-slate-100 mb-4">
          <button
            onClick={() => setActiveTab('videos')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'videos' ? 'bg-[#5B5FEF] text-white' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            My Videos
          </button>
          <button
            onClick={() => setActiveTab('challenges')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'challenges' ? 'bg-[#5B5FEF] text-white' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Challenges
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'saved' ? 'bg-[#5B5FEF] text-white' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Saved
          </button>
        </div>

        {/* Media Thumbnail grid */}
        {activeTab === 'videos' && (
          <div className="grid grid-cols-2 gap-3">
            {userVideos.map((vid) => (
              <div key={vid.id} className="relative rounded-2xl overflow-hidden shadow-xs h-48 group cursor-pointer bg-slate-900 border border-slate-100">
                <img src={vid.image} alt="Video thumbnail" className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-all" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                
                <span className="absolute top-2 right-2 bg-rose-500 text-white rounded-full p-1 text-[10px] font-bold uppercase shadow-sm">
                  🔥
                </span>

                <div className="absolute bottom-2 left-2 text-white">
                  <p className="text-[10px] font-extrabold truncate max-w-[130px]">{vid.tag}</p>
                  <p className="text-[9px] text-slate-300 font-semibold mt-0.5">👁️ {vid.views} • ❤️ {vid.likes}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'challenges' && (
          <div className="space-y-3">
            <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-xs flex items-center justify-between">
              <div>
                <h4 className="font-extrabold text-slate-800 text-sm">Sunrise Dance 🌅</h4>
                <p className="text-xs text-[#5B5FEF] font-bold mt-0.5">Completed • Verified By Parent ✓</p>
              </div>
              <span className="text-xs font-bold bg-purple-100 text-purple-700 px-3 py-1 rounded-full">+200 XP</span>
            </div>
            <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-xs flex items-center justify-between">
              <div>
                <h4 className="font-extrabold text-slate-800 text-sm">Art Explosion 🎨</h4>
                <p className="text-xs text-amber-600 font-bold mt-0.5">Active Entry • Pending Votes ⏳</p>
              </div>
              <span className="text-xs font-bold bg-amber-100 text-amber-700 px-3 py-1 rounded-full">+500 XP</span>
            </div>
          </div>
        )}

        {activeTab === 'saved' && (
          <div className="text-center py-8 bg-white border border-slate-100 rounded-3xl">
            <Bookmark className="text-slate-300 mx-auto mb-2" size={32} />
            <p className="text-xs text-slate-400 font-semibold">No saved challenges or reels yet.</p>
          </div>
        )}
      </div>

      {/* Edit Profile overlay modal sheet */}
      {editingProfile && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm space-y-4 shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="font-extrabold text-lg text-slate-800">Edit Profile</h3>
            
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500">Display Name</label>
                <input 
                  type="text" 
                  value={profileName} 
                  onChange={(e) => setProfileName(e.target.value)} 
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-4 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500">Username handle</label>
                <input 
                  type="text" 
                  value={profileHandle} 
                  onChange={(e) => setProfileHandle(e.target.value)} 
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-4 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button 
                  type="button" 
                  onClick={() => setEditingProfile(false)}
                  className="flex-1 bg-slate-100 text-slate-600 font-bold text-xs py-3 rounded-2xl active:scale-95 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-[#5B5FEF] text-white font-bold text-xs py-3 rounded-2xl active:scale-95 transition-all shadow-md hover:bg-indigo-600"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
