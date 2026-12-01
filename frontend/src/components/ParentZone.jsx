import { useState } from 'react';
import { currentUser } from '../data';
import { Award, BookOpen, Brain, Sparkles, TrendingUp, Users, Calendar, ArrowRight, Heart } from 'lucide-react';

export default function ParentZone() {
  const [activeTab, setActiveTab] = useState('report');

  const learningStats = [
    { name: "Coding & STEM", value: 85, color: "bg-blue-500", icon: Brain },
    { name: "Public Speaking", value: 70, color: "bg-green-500", icon: Users },
    { name: "Creative Arts", value: 92, color: "bg-purple-500", icon: Sparkles },
    { name: "Problem Solving", value: 65, color: "bg-yellow-500", icon: Award }
  ];

  const expertSessions = [
    {
      title: "Nurturing Digital Creativity in Kids",
      expert: "Dr. Clara Evans (Harvard Edu)",
      date: "July 15, 6:00 PM",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=150&auto=format&fit=crop&q=80",
      tag: "Parenting"
    },
    {
      title: "Introduction to Game Design for Ages 8-12",
      expert: "Markus Persson (Game Dev)",
      date: "July 22, 4:00 PM",
      image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=150&auto=format&fit=crop&q=80",
      tag: "Technology"
    }
  ];

  return (
    <div className="p-4 max-w-lg mx-auto pb-24 bg-[#F8FAFC]">
      {/* Parent Zone Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden mb-6">
        <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 opacity-10">
          <Award size={150} />
        </div>
        <span className="bg-white/20 text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wider">Parent Control Portal</span>
        <h1 className="text-2xl font-bold mt-2">Hello, Parent! 👋</h1>
        <p className="text-white/80 text-sm mt-1">Track and guide {currentUser.name}'s learning journey & screen-time achievements.</p>
        
        <div className="mt-4 pt-4 border-t border-white/20 grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-white/70">Focus Time Today</div>
            <div className="text-xl font-bold">42 mins</div>
          </div>
          <div>
            <div className="text-xs text-white/70">Skill Points Earned</div>
            <div className="text-xl font-bold text-yellow-300">⭐ 850 pts</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100 gap-1 mb-6">
        <button
          onClick={() => setActiveTab('report')}
          className={`flex-1 py-3 text-xs font-semibold rounded-xl transition-all ${
            activeTab === 'report' ? 'bg-[#5B5FEF] text-white shadow-md' : 'text-[#6B7280] hover:bg-slate-50'
          }`}
        >
          Learning Report
        </button>
        <button
          onClick={() => setActiveTab('skills')}
          className={`flex-1 py-3 text-xs font-semibold rounded-xl transition-all ${
            activeTab === 'skills' ? 'bg-[#5B5FEF] text-white shadow-md' : 'text-[#6B7280] hover:bg-slate-50'
          }`}
        >
          Future Skills
        </button>
        <button
          onClick={() => setActiveTab('career')}
          className={`flex-1 py-3 text-xs font-semibold rounded-xl transition-all ${
            activeTab === 'career' ? 'bg-[#5B5FEF] text-white shadow-md' : 'text-[#6B7280] hover:bg-slate-50'
          }`}
        >
          Expert Advice
        </button>
      </div>

      {/* Learning Report Tab */}
      {activeTab === 'report' && (
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-4">
              <TrendingUp className="text-purple-500" size={20} />
              Weekly Progress Focus
            </h2>
            
            <div className="space-y-4">
              {learningStats.map((stat, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                      <stat.icon className="text-slate-400" size={16} />
                      {stat.name}
                    </div>
                    <span className="text-xs font-bold text-slate-500">{stat.value}% Mastery</span>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${stat.color} rounded-full transition-all duration-1000`} style={{ width: `${stat.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-3xl">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-500 text-white rounded-2xl">
                <Sparkles size={20} />
              </div>
              <div>
                <h3 className="font-bold text-emerald-900">Parent Recommendation</h3>
                <p className="text-xs text-emerald-800/90 mt-1 leading-relaxed">
                  Alex is excelling in <strong>Creative Arts</strong>! To balance their profile, we recommend encouraging the <strong>Science Magic</strong> or <strong>Python Coding</strong> challenge today.
                </p>
                <button className="text-xs font-bold text-emerald-700 flex items-center gap-1 mt-3">
                  Assign Coding Goal <ArrowRight size={12} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Future Skills Tab */}
      {activeTab === 'skills' && (
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Brain className="text-indigo-500" size={20} />
              Cognitive Profile Builder
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Based on the challenges and educational reels Alex interacts with, their cognitive skill map is shifting towards technology and expression.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100">
                <div className="text-2xl mb-1">🦾</div>
                <div className="text-sm font-bold text-indigo-900">Tech Savvy</div>
                <div className="text-xs text-slate-500 mt-0.5">High adaptability to digital toolsets and logic.</div>
              </div>
              <div className="p-4 rounded-2xl bg-pink-50/50 border border-pink-100">
                <div className="text-2xl mb-1">🎭</div>
                <div className="text-sm font-bold text-pink-900">Artistic Fluidity</div>
                <div className="text-xs text-slate-500 mt-0.5">Vibrant expression of visual and kinetic skills.</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-sm font-bold text-slate-800 mb-3 uppercase tracking-wider">Future Career Match</h2>
            <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-2xl">
              <div className="text-3xl">🎮</div>
              <div>
                <div className="text-sm font-bold text-slate-800">UI/UX & Game Designer</div>
                <p className="text-xs text-slate-500">Perfect intersection of coding logic and creative graphic art.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Expert Advice Tab */}
      {activeTab === 'career' && (
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-lg font-bold text-slate-800 mb-2">Live Masterclasses</h2>
            <p className="text-xs text-slate-500 mb-4">Register for parent-exclusive expert sessions on childhood digital growth.</p>

            <div className="space-y-4">
              {expertSessions.map((session, i) => (
                <div key={i} className="flex gap-4 p-3 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-all">
                  <img src={session.image} alt={session.expert} className="w-16 h-16 rounded-2xl object-cover shadow-sm" />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-semibold">{session.tag}</span>
                    <h3 className="text-sm font-bold text-slate-800 mt-1 truncate">{session.title}</h3>
                    <p className="text-xs text-slate-500">{session.expert}</p>
                    <p className="text-[11px] text-[#5B5FEF] font-semibold mt-1 flex items-center gap-1">
                      <Calendar size={12} /> {session.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-purple-50 p-4 rounded-3xl border border-purple-100 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-purple-900">Need 1-on-1 Help?</h3>
              <p className="text-xs text-purple-800/80 mt-0.5">Schedule a 15-minute guidance session with an expert.</p>
            </div>
            <button className="bg-purple-600 text-white text-xs px-4 py-2.5 rounded-2xl font-bold shadow-md hover:bg-purple-700 active:scale-95 transition-all">
              Book Call
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
